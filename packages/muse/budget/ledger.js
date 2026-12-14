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
  r.input + r.output > 0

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

/** One SQLite database per Harness home, shared by every process and profile in the distribution. */
export class Ledger {
  #db
  #listeners = new Set()
  constructor(home) {
    this.emberReserveUsd = reserve(quote({ provider: 'meta', model: 'muse-ember-1.1' }))
    this.home = home
    mkdirSync(home, { recursive: true, mode: 0o700 })
    const file = join(home, 'muse-spend.sqlite')
    this.#db = new DatabaseSync(file)
    try {
      if (process.platform !== 'win32') chmodSync(file, 0o600)
      this.#db.exec('PRAGMA busy_timeout=5000; PRAGMA synchronous=FULL;')
      const version = this.#db.prepare('PRAGMA user_version').get().user_version
      if (version === 0)
        this.#write(() => {
          if (this.#db.prepare('PRAGMA user_version').get().user_version !== 0) return
          this.#db.exec(`
          CREATE TABLE settings (id INTEGER PRIMARY KEY CHECK(id=1), cap INTEGER CHECK(cap>=0),
            since INTEGER NOT NULL, revision INTEGER NOT NULL) STRICT;
          CREATE TABLE tickets (id TEXT PRIMARY KEY, pid INTEGER NOT NULL, amount INTEGER NOT NULL CHECK(amount>=0),
            label TEXT NOT NULL, priced INTEGER NOT NULL, started INTEGER NOT NULL) STRICT;
          CREATE TABLE totals (label TEXT PRIMARY KEY, cost INTEGER NOT NULL CHECK(cost>=0),
            uncertain INTEGER NOT NULL CHECK(uncertain>=0), calls INTEGER NOT NULL, unpriced INTEGER NOT NULL) STRICT;
          PRAGMA user_version=1;
        `)
          this.#db.prepare('INSERT INTO settings VALUES(1,?,?,0)').run(units(10), Date.now())
        })
      else if (version !== 1) throw new Error('无法读取此版本的 Muse Harness 账本。')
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
  #settle(ticket, actual) {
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
    this.#db.prepare('DELETE FROM tickets WHERE id=?').run(ticket.id)
  }
  #reap() {
    for (const ticket of this.#db.prepare('SELECT * FROM tickets WHERE pid<>?').all(process.pid)) {
      if (!alive(ticket.pid)) this.#settle(ticket, null)
    }
  }
  #read() {
    const config = this.#db.prepare('SELECT * FROM settings WHERE id=1').get()
    if (!config) throw new Error('缺少预算设置，已暂停调用。')
    const held = this.#db.prepare('SELECT coalesce(sum(amount),0) amount, count(*) active FROM tickets').get()
    const rows = this.#db.prepare('SELECT * FROM totals ORDER BY cost + uncertain DESC, label').all()
    const sum = (field) => rows.reduce((v, r) => v + r[field], 0)
    const total = sum('cost') + sum('uncertain')
    const left = config.cap === null ? null : Math.max(0, config.cap - total - held.amount)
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
      since: config.since,
      revision: config.revision,
      breakdown: rows.map((r) => ({ label: r.label, spentUsd: usd(r.cost + r.uncertain), calls: r.calls })),
    }
  }
  snapshot() {
    return this.#write(() => {
      this.#reap()
      return this.#read()
    })
  }
  setCap(cap) {
    if (
      cap !== null &&
      (!nonnegative(cap) || cap > 1_000_000 || Math.abs(cap * 100 - Math.round(cap * 100)) > 1e-6)
    )
      throw new BudgetError('请输入 0 至 1,000,000 美元，最多两位小数。')
    this.#write(() =>
      this.#db
        .prepare('UPDATE settings SET cap=?,revision=revision+1 WHERE id=1')
        .run(cap === null ? null : Math.round(cap * 100) * 10_000_000),
    )
    this.#changed()
    return this.snapshot()
  }
  reset() {
    this.#write(() => {
      this.#reap()
      if (this.#read().active > 0) throw new BudgetError('仍有请求在进行，请等待结束后重置。')
      this.#db.exec('DELETE FROM totals')
      this.#db.prepare('UPDATE settings SET since=?,revision=revision+1 WHERE id=1').run(Date.now())
    })
    this.#changed()
    return this.snapshot()
  }
  #admit(label, amount) {
    const s = this.#read()
    if (s.capUsd !== null) {
      if (s.locked) throw new BudgetError('已达到 Muse Harness 花费上限。请在预算面板调整上限。')
      if (amount === null || amount <= 0)
        throw new BudgetError('没有 ' + label + ' 的可靠价格。请改用已定价模型，或在预算面板确认关闭上限。')
      if (units(amount) > units(s.remainingUsd))
        throw new BudgetError(
          '余额不足。此请求需预留 $' +
            amount.toFixed(6) +
            '，可用 $' +
            s.remainingUsd.toFixed(6) +
            '。请调整花费上限。',
        )
    }
    const id = randomUUID()
    this.#db
      .prepare('INSERT INTO tickets VALUES(?,?,?,?,?,?)')
      .run(id, process.pid, amount === null ? 0 : units(amount), label, amount === null ? 0 : 1, Date.now())
    return id
  }
  hold(provider, model, amount) {
    const id = this.#write(() => {
      this.#reap()
      return this.#admit((provider + '/' + model).slice(0, 256), amount)
    })
    this.#changed()
    return id
  }
  /** Settle once, even when the caller receives more than one terminal event. */
  finish(id, actual) {
    this.#write(() => {
      const ticket = this.#db.prepare('SELECT * FROM tickets WHERE id=?').get(id)
      if (ticket) this.#settle(ticket, actual)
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
}
