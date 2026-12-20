/** Local USD estimates. Only amounts, route labels and in-flight ticket owners reach disk. */
import { randomUUID } from 'node:crypto'
import { chmodSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { getBuiltinModel } from '@earendil-works/pi-ai/providers/all'

// Integer nanodollars preserve sub-cent requests without allowing a floating-point
// comparison to grant one more call. A positive fractional unit always rounds up.
const SCALE = 1_000_000_000
const usd = (n) => n / SCALE
const nonnegative = (n) => Number.isFinite(n) && n >= 0
const units = (n) => {
  const scaled = Math.ceil(n * SCALE - 1e-7)
  if (!nonnegative(n) || !Number.isSafeInteger(scaled)) throw new Error('无效的美元金额。')
  return scaled
}
const ids = { 'deepseek-official': 'deepseek', 'deepseek-account': 'deepseek' }
const validRate = (r) =>
  r &&
  nonnegative(r.input) &&
  nonnegative(r.output) &&
  nonnegative(r.cacheRead ?? r.input) &&
  nonnegative(r.cacheWrite ?? r.input) &&
  (r.free === true || r.input + r.output > 0)

const pad2 = (n) => String(n).padStart(2, '0')
const dayKey = (ms) => {
  const d = new Date(ms)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}
const sanitizeTokenCount = (n) => (Number.isSafeInteger(n) && n >= 0 ? n : 0)
const csvCell = (value) => {
  const text = String(value ?? '')
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return /[",\n\r]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe
}

function normalizeProvider(provider) {
  const value = typeof provider === 'string' ? provider.trim() : ''
  if (!/^[A-Za-z0-9._-]{1,64}$/.test(value)) {
    throw new BudgetError('提供商名称格式无效（仅支持字母、数字、点、下划线和连字符）。')
  }
  return value
}

function normalizeModel(model) {
  const value = typeof model === 'string' ? model.trim() : ''
  if (value !== '*' && !/^[A-Za-z0-9._:/-]{1,160}$/.test(value)) {
    throw new BudgetError('模型名称格式无效（支持 * 通配符或字母、数字、点、下划线、冒号、斜杠、连字符）。')
  }
  return value
}

function validateCap(cap) {
  if (
    cap !== null &&
    (!nonnegative(cap) || cap > 1_000_000 || Math.abs(cap * 100 - Math.round(cap * 100)) > 1e-6)
  ) {
    throw new BudgetError('请输入 0 至 1,000,000 美元，最多两位小数。')
  }
  return cap === null ? null : Math.round(cap * 100) * 10_000_000
}

/** Resolve a shipped model only on its own route. A similarly named relay may charge differently. */
export function quote({ provider, model, maxTokens }) {
  const id = Object.hasOwn(ids, provider) ? ids[provider] : provider
  const item = getBuiltinModel(id, model)
  if (
    !item ||
    !validRate(item.cost) ||
    !Number.isSafeInteger(item.contextWindow) ||
    item.contextWindow < 1 ||
    !Number.isSafeInteger(item.maxTokens) ||
    item.maxTokens < 1
  )
    return null
  const tiers = item.cost.tiers ?? []
  if (!tiers.every((t) => nonnegative(t.inputTokensAbove) && validRate(t))) return null
  return {
    ...item.cost,
    tiers,
    context: item.contextWindow,
    outputLimit:
      Number.isSafeInteger(maxTokens) && maxTokens > 0 ? Math.min(item.maxTokens, maxTokens) : item.maxTokens,
  }
}

/** Bound the request using the most expensive applicable published tier. */
export function reserve(q) {
  if (!q) return null
  if (q.free === true) return 0
  const rates = [q, ...q.tiers]
  const input = Math.max(...rates.flatMap((r) => [r.input, r.cacheRead ?? 0, r.cacheWrite ?? 0]))
  const output = Math.max(...rates.map((r) => r.output))
  return usd(units((q.context * input + q.outputLimit * output) / 1e6))
}

/** Usage input, cache and output counters are disjoint. Output already includes reasoning. */
export function price(q, usage) {
  if (!q || !usage) return null
  const {
    inputTokens: input,
    outputTokens: output,
    cacheReadTokens: read = 0,
    cacheWriteTokens: write = 0,
  } = usage
  if (![input, output, read, write].every((n) => Number.isSafeInteger(n) && n >= 0)) return null
  if (q.free === true) return 0
  const prompt = input + read + write
  if (prompt + output === 0) return null
  const rate = q.tiers
    .filter((t) => prompt > t.inputTokensAbove)
    .reduce((r, t) => ((r.inputTokensAbove ?? -1) < t.inputTokensAbove ? t : r), q)
  return usd(
    units(
      (input * rate.input +
        read * (rate.cacheRead ?? rate.input) +
        write * (rate.cacheWrite ?? rate.input) +
        output * rate.output) /
        1e6,
    ),
  )
}

export class BudgetError extends Error {
  constructor(message) {
    super(message)
    this.name = 'BudgetError'
  }
}

function alive(pid) {
  if (pid === process.pid) return true
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    return error.code !== 'ESRCH'
  }
}

const V2_TABLES_SQL = `
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    day TEXT NOT NULL,
    month TEXT NOT NULL,
    label TEXT NOT NULL,
    cost INTEGER NOT NULL CHECK(cost>=0),
    uncertain INTEGER NOT NULL CHECK(uncertain>=0),
    priced INTEGER NOT NULL CHECK(priced IN (0,1)),
    input_tokens INTEGER NOT NULL DEFAULT 0 CHECK(input_tokens>=0),
    output_tokens INTEGER NOT NULL DEFAULT 0 CHECK(output_tokens>=0),
    cache_read_tokens INTEGER NOT NULL DEFAULT 0 CHECK(cache_read_tokens>=0),
    cache_write_tokens INTEGER NOT NULL DEFAULT 0 CHECK(cache_write_tokens>=0)
  ) STRICT;
  CREATE INDEX IF NOT EXISTS events_day_idx ON events(day);
  CREATE INDEX IF NOT EXISTS events_month_idx ON events(month);
  CREATE INDEX IF NOT EXISTS events_ts_idx ON events(ts);
  CREATE TABLE IF NOT EXISTS custom_rates (
    provider TEXT NOT NULL,
    model TEXT NOT NULL,
    input_usd REAL NOT NULL CHECK(input_usd>=0),
    output_usd REAL NOT NULL CHECK(output_usd>=0),
    cache_read_usd REAL CHECK(cache_read_usd IS NULL OR cache_read_usd>=0),
    cache_write_usd REAL CHECK(cache_write_usd IS NULL OR cache_write_usd>=0),
    context_window INTEGER NOT NULL CHECK(context_window>=1),
    max_tokens INTEGER NOT NULL CHECK(max_tokens>=1),
    free INTEGER NOT NULL DEFAULT 0 CHECK(free IN (0,1)),
    updated INTEGER NOT NULL,
    PRIMARY KEY (provider, model)
  ) STRICT;
`

/** One SQLite database per Harness home, shared by every process and profile in the distribution. */
export class Ledger {
  #db
  #now
  #listeners = new Set()
  constructor(home, options = {}) {
    this.#now = typeof options?.now === 'function' ? options.now : Date.now
    this.emberReserveUsd = reserve(quote({ provider: 'meta', model: 'muse-ember-1.1' }))
    this.home = home
    mkdirSync(home, { recursive: true, mode: 0o700 })
    const file = join(home, 'muse-spend.sqlite')
    this.file = file
    this.#db = new DatabaseSync(file)
    try {
      if (process.platform !== 'win32') chmodSync(file, 0o600)
      this.#db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;')
      const version = this.#db.prepare('PRAGMA user_version').get().user_version
      if (version === 0) {
        this.#write(() => {
          if (this.#db.prepare('PRAGMA user_version').get().user_version !== 0) return
          this.#db.exec(`
          CREATE TABLE settings (
            id INTEGER PRIMARY KEY CHECK(id=1),
            cap INTEGER CHECK(cap>=0),
            since INTEGER NOT NULL,
            revision INTEGER NOT NULL,
            daily_cap INTEGER CHECK(daily_cap IS NULL OR daily_cap>=0),
            monthly_cap INTEGER CHECK(monthly_cap IS NULL OR monthly_cap>=0),
            warn_ratio REAL NOT NULL DEFAULT 0.2 CHECK(warn_ratio>0 AND warn_ratio<1)
          ) STRICT;
          CREATE TABLE tickets (id TEXT PRIMARY KEY, pid INTEGER NOT NULL, amount INTEGER NOT NULL CHECK(amount>=0),
            label TEXT NOT NULL, priced INTEGER NOT NULL, started INTEGER NOT NULL) STRICT;
          CREATE TABLE totals (label TEXT PRIMARY KEY, cost INTEGER NOT NULL CHECK(cost>=0),
            uncertain INTEGER NOT NULL CHECK(uncertain>=0), calls INTEGER NOT NULL, unpriced INTEGER NOT NULL) STRICT;
          ${V2_TABLES_SQL}
          PRAGMA user_version=2;
        `)
          this.#db.prepare('INSERT INTO settings VALUES(1,?,?,0,NULL,NULL,0.2)').run(units(10), this.#now())
        })
      } else if (version === 1) {
        this.#write(() => {
          if (this.#db.prepare('PRAGMA user_version').get().user_version !== 1) return
          this.#db.exec(`
          ALTER TABLE settings ADD COLUMN daily_cap INTEGER CHECK(daily_cap IS NULL OR daily_cap>=0);
          ALTER TABLE settings ADD COLUMN monthly_cap INTEGER CHECK(monthly_cap IS NULL OR monthly_cap>=0);
          ALTER TABLE settings ADD COLUMN warn_ratio REAL NOT NULL DEFAULT 0.2 CHECK(warn_ratio>0 AND warn_ratio<1);
          ${V2_TABLES_SQL}
          PRAGMA user_version=2;
        `)
        })
      } else if (version !== 2) {
        throw new Error('无法读取此版本的 Muse Harness 账本。')
      }
      this.snapshot()
    } catch (error) {
      this.close()
      throw error
    }
  }
  close() {
    if (this.#db.isOpen) this.#db.close()
  }
  subscribe(fn) {
    this.#listeners.add(fn)
    return () => this.#listeners.delete(fn)
  }
  #write(fn) {
    this.#db.exec('BEGIN IMMEDIATE')
    let value
    try {
      value = fn()
      this.#db.exec('COMMIT')
    } catch (error) {
      if (this.#db.isTransaction) this.#db.exec('ROLLBACK')
      throw error
    }
    return value
  }
  #changed() {
    for (const fn of this.#listeners) {
      try {
        fn()
      } catch (error) {
        console.warn('Muse Harness: budget observer failed', error.message)
      }
    }
  }
  #settle(ticket, actual, usage = null) {
    // A missing final usage report after dispatch may still be billed.
    const unknown = actual === null && ticket.priced === 1 ? ticket.amount : 0
    const cost = actual === null ? 0 : units(actual)
    this.#db
      .prepare(
        `INSERT INTO totals VALUES(?,?,?,1,?)
      ON CONFLICT(label) DO UPDATE SET cost=cost+excluded.cost, uncertain=uncertain+excluded.uncertain,
      calls=calls+1, unpriced=unpriced+excluded.unpriced`,
      )
      .run(ticket.label, cost, unknown, 1 - ticket.priced)
    const ts = this.#now()
    const day = dayKey(ts)
    const month = day.slice(0, 7)
    this.#db
      .prepare('INSERT INTO events VALUES(NULL,?,?,?,?,?,?,?,?,?,?,?)')
      .run(
        ts,
        day,
        month,
        ticket.label,
        cost,
        unknown,
        ticket.priced,
        sanitizeTokenCount(usage?.inputTokens),
        sanitizeTokenCount(usage?.outputTokens),
        sanitizeTokenCount(usage?.cacheReadTokens),
        sanitizeTokenCount(usage?.cacheWriteTokens),
      )
    this.#db.prepare('DELETE FROM tickets WHERE id=?').run(ticket.id)
  }
  #reap() {
    for (const ticket of this.#db.prepare('SELECT * FROM tickets WHERE pid<>?').all(process.pid)) {
      if (!alive(ticket.pid)) this.#settle(ticket, null)
    }
  }
  #hasOrphanTickets() {
    const rows = this.#db.prepare('SELECT pid FROM tickets WHERE pid<>?').all(process.pid)
    return rows.some((row) => !alive(row.pid))
  }
  #listCustomRates() {
    return this.#db
      .prepare('SELECT * FROM custom_rates ORDER BY provider ASC, model ASC')
      .all()
      .map((r) => ({
        provider: r.provider,
        model: r.model,
        inputUsd: r.input_usd,
        outputUsd: r.output_usd,
        cacheReadUsd: r.cache_read_usd,
        cacheWriteUsd: r.cache_write_usd,
        contextWindow: r.context_window,
        maxTokens: r.max_tokens,
        free: r.free === 1,
        updated: r.updated,
      }))
  }
  #read() {
    const config = this.#db.prepare('SELECT * FROM settings WHERE id=1').get()
    if (!config) throw new Error('缺少预算设置，已暂停调用。')
    const held = this.#db.prepare('SELECT coalesce(sum(amount),0) amount, count(*) active FROM tickets').get()
    const rows = this.#db.prepare('SELECT * FROM totals ORDER BY cost + uncertain DESC, label').all()
    const sum = (field) => rows.reduce((v, r) => v + r[field], 0)
    const total = sum('cost') + sum('uncertain')
    const today = dayKey(this.#now())
    const thisMonth = today.slice(0, 7)
    const dailyRow = this.#db
      .prepare('SELECT coalesce(sum(cost + uncertain), 0) total FROM events WHERE day=?')
      .get(today)
    const monthlyRow = this.#db
      .prepare('SELECT coalesce(sum(cost + uncertain), 0) total FROM events WHERE month=?')
      .get(thisMonth)
    const dailyTotal = dailyRow.total
    const monthlyTotal = monthlyRow.total
    const totalLeft = config.cap === null ? null : Math.max(0, config.cap - total - held.amount)
    const dailyLeft = config.daily_cap === null ? null : Math.max(0, config.daily_cap - dailyTotal - held.amount)
    const monthlyLeft =
      config.monthly_cap === null ? null : Math.max(0, config.monthly_cap - monthlyTotal - held.amount)
    const caps = [totalLeft, dailyLeft, monthlyLeft].filter((n) => n !== null)
    const left = caps.length === 0 ? null : Math.min(...caps)
    let lockedScope = null
    if (totalLeft === 0) lockedScope = 'total'
    else if (dailyLeft === 0) lockedScope = 'daily'
    else if (monthlyLeft === 0) lockedScope = 'monthly'
    const dailyHistory = this.#db
      .prepare('SELECT day, sum(cost + uncertain) spent, count(*) calls FROM events GROUP BY day ORDER BY day DESC LIMIT 14')
      .all()
      .map((r) => ({ day: r.day, spentUsd: usd(r.spent), calls: r.calls }))
    return {
      capUsd: config.cap === null ? null : usd(config.cap),
      spentUsd: usd(total),
      estimatedUsd: usd(sum('cost')),
      uncertainUsd: usd(sum('uncertain')),
      unpriced: sum('unpriced'),
      calls: sum('calls'),
      heldUsd: usd(held.amount),
      active: held.active,
      remainingUsd: left === null ? null : usd(left),
      locked: left === 0,
      lockedScope,
      since: config.since,
      revision: config.revision,
      warnRatio: config.warn_ratio ?? 0.2,
      dailyCapUsd: config.daily_cap === null ? null : usd(config.daily_cap),
      dailySpentUsd: usd(dailyTotal),
      dailyRemainingUsd: dailyLeft === null ? null : usd(dailyLeft),
      monthlyCapUsd: config.monthly_cap === null ? null : usd(config.monthly_cap),
      monthlySpentUsd: usd(monthlyTotal),
      monthlyRemainingUsd: monthlyLeft === null ? null : usd(monthlyLeft),
      customRates: this.#listCustomRates(),
      dailyHistory,
      breakdown: rows.map((r) => ({ label: r.label, spentUsd: usd(r.cost + r.uncertain), calls: r.calls })),
    }
  }
  snapshot() {
    if (this.#hasOrphanTickets()) {
      return this.#write(() => {
        this.#reap()
        return this.#read()
      })
    }
    return this.#read()
  }
  quote({ provider, model, maxTokens }) {
    const p = typeof provider === 'string' ? provider.trim() : ''
    const m = typeof model === 'string' ? model.trim() : ''
    if (p && m) {
      const row =
        this.#db.prepare('SELECT * FROM custom_rates WHERE provider=? AND model=?').get(p, m) ??
        this.#db.prepare("SELECT * FROM custom_rates WHERE provider=? AND model='*'").get(p)
      if (row) {
        return {
          input: row.input_usd,
          output: row.output_usd,
          cacheRead: row.cache_read_usd ?? row.input_usd,
          cacheWrite: row.cache_write_usd ?? row.input_usd,
          tiers: [],
          context: row.context_window,
          outputLimit:
            Number.isSafeInteger(maxTokens) && maxTokens > 0 ? Math.min(row.max_tokens, maxTokens) : row.max_tokens,
          free: row.free === 1,
          custom: true,
        }
      }
    }
    return quote({ provider, model, maxTokens })
  }
  listCustomRates() {
    return this.#listCustomRates()
  }
  setCustomRate({
    provider,
    model,
    inputUsd = 0,
    outputUsd = 0,
    cacheReadUsd = null,
    cacheWriteUsd = null,
    contextWindow = 128_000,
    maxTokens = 16_384,
    free = false,
  }) {
    const p = normalizeProvider(provider)
    const m = normalizeModel(model)
    if (!Number.isSafeInteger(contextWindow) || contextWindow < 1 || contextWindow > 100_000_000) {
      throw new BudgetError('上下文窗口必须是 1 到 100,000,000 之间的整数。')
    }
    if (!Number.isSafeInteger(maxTokens) || maxTokens < 1 || maxTokens > 100_000_000) {
      throw new BudgetError('最大输出长度必须是 1 到 100,000,000 之间的整数。')
    }
    const isFree = free === true
    const inRate = isFree ? 0 : Number(inputUsd)
    const outRate = isFree ? 0 : Number(outputUsd)
    const crRate = isFree ? 0 : cacheReadUsd === null || cacheReadUsd === undefined ? null : Number(cacheReadUsd)
    const cwRate = isFree ? 0 : cacheWriteUsd === null || cacheWriteUsd === undefined ? null : Number(cacheWriteUsd)
    if (!isFree) {
      if (!nonnegative(inRate) || !nonnegative(outRate) || inRate + outRate <= 0) {
        throw new BudgetError('非免费模型必须提供大于 0 的输入或输出费率（美元/百万 tokens）。')
      }
      if ((crRate !== null && !nonnegative(crRate)) || (cwRate !== null && !nonnegative(cwRate))) {
        throw new BudgetError('缓存读写费率不能为负数。')
      }
      const preview = reserve({
        input: inRate,
        output: outRate,
        cacheRead: crRate ?? inRate,
        cacheWrite: cwRate ?? inRate,
        tiers: [],
        context: contextWindow,
        outputLimit: maxTokens,
        free: false,
      })
      if (!(preview > 0)) {
        throw new BudgetError('自定义费率与上下文窗口的组合预留金额过小，无法计费。')
      }
    }
    this.#write(() => {
      this.#db
        .prepare(
          `INSERT INTO custom_rates VALUES(?,?,?,?,?,?,?,?,?,?)
           ON CONFLICT(provider, model) DO UPDATE SET
             input_usd=excluded.input_usd,
             output_usd=excluded.output_usd,
             cache_read_usd=excluded.cache_read_usd,
             cache_write_usd=excluded.cache_write_usd,
             context_window=excluded.context_window,
             max_tokens=excluded.max_tokens,
             free=excluded.free,
             updated=excluded.updated`,
        )
        .run(p, m, inRate, outRate, crRate, cwRate, contextWindow, maxTokens, isFree ? 1 : 0, this.#now())
      this.#db.prepare('UPDATE settings SET revision=revision+1 WHERE id=1').run()
    })
    this.#changed()
    return this.listCustomRates()
  }
  removeCustomRate(provider, model) {
    const p = normalizeProvider(provider)
    const m = normalizeModel(model)
    const removed = this.#write(() => {
      const result = this.#db.prepare('DELETE FROM custom_rates WHERE provider=? AND model=?').run(p, m)
      if (result.changes > 0) this.#db.prepare('UPDATE settings SET revision=revision+1 WHERE id=1').run()
      return result.changes > 0
    })
    if (removed) this.#changed()
    return removed
  }
  setCap(cap) {
    const scaled = validateCap(cap)
    this.#write(() => this.#db.prepare('UPDATE settings SET cap=?,revision=revision+1 WHERE id=1').run(scaled))
    this.#changed()
    return this.snapshot()
  }
  setDailyCap(cap) {
    const scaled = validateCap(cap)
    this.#write(() => this.#db.prepare('UPDATE settings SET daily_cap=?,revision=revision+1 WHERE id=1').run(scaled))
    this.#changed()
    return this.snapshot()
  }
  setMonthlyCap(cap) {
    const scaled = validateCap(cap)
    this.#write(() => this.#db.prepare('UPDATE settings SET monthly_cap=?,revision=revision+1 WHERE id=1').run(scaled))
    this.#changed()
    return this.snapshot()
  }
  setWarnRatio(ratio) {
    if (!Number.isFinite(ratio) || ratio < 0.05 || ratio > 0.9) {
      throw new BudgetError('提醒比例必须在 0.05 至 0.9 之间。')
    }
    this.#write(() => this.#db.prepare('UPDATE settings SET warn_ratio=?,revision=revision+1 WHERE id=1').run(ratio))
    this.#changed()
    return this.snapshot()
  }
  reset() {
    this.#write(() => {
      this.#reap()
      if (this.#read().active > 0) throw new BudgetError('仍有请求在进行，请等待结束后重置。')
      this.#db.exec('DELETE FROM totals; DELETE FROM events;')
      this.#db.prepare('UPDATE settings SET since=?,revision=revision+1 WHERE id=1').run(this.#now())
    })
    this.#changed()
    return this.snapshot()
  }
  #admit(label, amount, { free = false } = {}) {
    const s = this.#read()
    const hasCap = s.capUsd !== null || s.dailyCapUsd !== null || s.monthlyCapUsd !== null
    if (hasCap) {
      if (s.locked) {
        if (s.lockedScope === 'daily') {
          throw new BudgetError('已达到 Muse Harness 今日花费上限。请在预算面板调整日上限或等待次日重置。')
        }
        if (s.lockedScope === 'monthly') {
          throw new BudgetError('已达到 Muse Harness 本月花费上限。请在预算面板调整月上限。')
        }
        throw new BudgetError('已达到 Muse Harness 花费上限。请在预算面板调整上限。')
      }
      if (!free && (amount === null || amount <= 0)) {
        throw new BudgetError('没有 ' + label + ' 的可靠价格。请改用已定价模型、配置自定义费率，或在预算面板确认关闭上限。')
      }
      if (!free && units(amount) > units(s.remainingUsd)) {
        throw new BudgetError(
          '余额不足。此请求需预留 $' +
            amount.toFixed(6) +
            '，可用 $' +
            s.remainingUsd.toFixed(6) +
            '。请调整花费上限。',
        )
      }
    }
    const id = randomUUID()
    const storedAmount = free || amount === null ? 0 : units(amount)
    const priced = free || amount !== null ? 1 : 0
    this.#db
      .prepare('INSERT INTO tickets VALUES(?,?,?,?,?,?)')
      .run(id, process.pid, storedAmount, label, priced, this.#now())
    return id
  }
  hold(provider, model, amount, options = {}) {
    const id = this.#write(() => {
      this.#reap()
      return this.#admit((provider + '/' + model).slice(0, 256), amount, options)
    })
    this.#changed()
    return id
  }
  /** Settle once, even when the caller receives more than one terminal event. */
  finish(id, actual, usage = null) {
    this.#write(() => {
      const ticket = this.#db.prepare('SELECT * FROM tickets WHERE id=?').get(id)
      if (ticket) this.#settle(ticket, actual, usage)
    })
    this.#changed()
  }
  /** Charge a reported MSP increment and reserve its next step in the same write transaction. */
  reconcile(ticketId, model, actual, terminal, amount) {
    const id = this.#write(() => {
      const ticket = ticketId ? this.#db.prepare('SELECT * FROM tickets WHERE id=?').get(ticketId) : undefined
      if (actual === 0 && terminal) {
        if (ticket) this.#db.prepare('DELETE FROM tickets WHERE id=?').run(ticket.id)
      } else if (ticket || actual > 0) {
        this.#settle(ticket ?? { id: '', label: 'muse-code/' + model, amount: 0, priced: 1 }, actual)
      }
      if (!terminal) {
        try {
          return this.#admit('muse-code/' + model, amount)
        } catch (error) {
          // Keep the previous charge even when the next call has to be denied.
          if (!(error instanceof BudgetError)) throw error
        }
      }
    })
    this.#changed()
    return id
  }
  /** Release an unused reservation, e.g. when Muse finishes without a further step. */
  release(id) {
    this.#write(() => this.#db.prepare('DELETE FROM tickets WHERE id=? AND pid=?').run(id, process.pid))
    this.#changed()
  }
  history({ days = 30, limit = 100 } = {}) {
    const safeDays = Number.isSafeInteger(days) && days > 0 ? days : 30
    const safeLimit = Number.isSafeInteger(limit) && limit > 0 ? Math.min(limit, 10_000) : 100
    const cutoff = this.#now() - safeDays * 86_400_000
    const daily = this.#db
      .prepare(
        `SELECT day, sum(cost) estimated, sum(uncertain) uncertain, count(*) calls,
                sum(input_tokens) input_tokens, sum(output_tokens) output_tokens,
                sum(cache_read_tokens) cache_read_tokens, sum(cache_write_tokens) cache_write_tokens
         FROM events WHERE ts>=? GROUP BY day ORDER BY day DESC`,
      )
      .all(cutoff)
      .map((r) => ({
        day: r.day,
        spentUsd: usd(r.estimated + r.uncertain),
        estimatedUsd: usd(r.estimated),
        uncertainUsd: usd(r.uncertain),
        calls: r.calls,
        inputTokens: r.input_tokens,
        outputTokens: r.output_tokens,
        cacheReadTokens: r.cache_read_tokens,
        cacheWriteTokens: r.cache_write_tokens,
      }))
    const events = this.#db
      .prepare('SELECT * FROM events WHERE ts>=? ORDER BY id DESC LIMIT ?')
      .all(cutoff, safeLimit)
      .map((r) => ({
        id: r.id,
        ts: r.ts,
        day: r.day,
        month: r.month,
        label: r.label,
        costUsd: usd(r.cost),
        uncertainUsd: usd(r.uncertain),
        priced: r.priced === 1,
        inputTokens: r.input_tokens,
        outputTokens: r.output_tokens,
        cacheReadTokens: r.cache_read_tokens,
        cacheWriteTokens: r.cache_write_tokens,
      }))
    return { daily, events }
  }
  exportCsv({ days } = {}) {
    const cutoff = Number.isSafeInteger(days) && days > 0 ? this.#now() - days * 86_400_000 : 0
    const rows = this.#db.prepare('SELECT * FROM events WHERE ts>=? ORDER BY id ASC').all(cutoff)
    const header =
      'timestamp,day,label,cost_usd,uncertain_usd,priced,input_tokens,output_tokens,cache_read_tokens,cache_write_tokens'
    const lines = rows.map((r) =>
      [
        new Date(r.ts).toISOString(),
        r.day,
        csvCell(r.label),
        usd(r.cost).toFixed(9),
        usd(r.uncertain).toFixed(9),
        r.priced === 1 ? 'true' : 'false',
        r.input_tokens,
        r.output_tokens,
        r.cache_read_tokens,
        r.cache_write_tokens,
      ].join(','),
    )
    return [header, ...lines].join('\n') + '\n'
  }
  exportJson({ days } = {}) {
    const snapshot = this.snapshot()
    const history = this.history({
      days: Number.isSafeInteger(days) && days > 0 ? days : 3650,
      limit: 10_000,
    })
    return JSON.stringify(
      {
        exportedAt: new Date(this.#now()).toISOString(),
        snapshot,
        history,
      },
      null,
      2,
    )
  }
  diagnostics() {
    const schemaVersion = this.#db.prepare('PRAGMA user_version').get().user_version
    const journalMode = this.#db.prepare('PRAGMA journal_mode').get().journal_mode
    const active = this.#db.prepare('SELECT count(*) n FROM tickets').get().n
    const calls = this.#db.prepare('SELECT coalesce(sum(calls), 0) n FROM totals').get().n
    const customRatesCount = this.#db.prepare('SELECT count(*) n FROM custom_rates').get().n
    return {
      file: this.file,
      schemaVersion,
      journalMode,
      active,
      calls,
      customRatesCount,
    }
  }
}
