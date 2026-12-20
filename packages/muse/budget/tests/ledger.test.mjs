import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { Ledger, price, reserve, quote } from '../ledger.js'
import { guardStream } from '../index.js'

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'muse-test-'))
  const opened = []
  t.after(() => {
    opened.forEach((db) => db.close())
    rmSync(root, { recursive: true, force: true })
  })
  return {
    root,
    open() {
      const db = new Ledger(root)
      opened.push(db)
      return db
    },
  }
}
const route = { provider: 'meta', model: 'muse-ember-1.1', reasoningEffort: 'max' }
const finish = { type: 'finish', reason: { kind: 'stop' } }
const usage = { inputTokens: 1200, outputTokens: 740, cacheReadTokens: 175, reasoningTokens: 83 }
const collect = (stream) => Array.fromAsync(stream)

test('Ember max uses the published disjoint rates. Reasoning is included in output', () => {
  const q = quote(route)
  assert.equal(price(q, usage), 0.00034335)
  assert.ok(reserve(q) >= 0.2569 && reserve(q) < 0.258)
  assert.ok(reserve(quote({ ...route, maxTokens: 200 })) < reserve(q))
  assert.ok(quote({ provider: 'deepseek-official', model: 'deepseek-flash' }))
  assert.equal(quote({ ...route, provider: 'custom' }), null)
  assert.equal(
    price({ ...q, tiers: [{ inputTokensAbove: 1000, input: 1, output: 2, cacheRead: 0.2 }] }, usage),
    0.002715,
  )
})

test('the initial cap is $10. A decrease preserves spend, a raise unlocks, a restart retains both', (t) => {
  const f = fixture(t)
  const a = f.open()
  assert.equal(a.snapshot().capUsd, 10)
  const ticket = a.hold('meta', 'ember', 1.25)
  a.finish(ticket, 0.27)
  a.finish(ticket, 0.27)
  a.setCap(0.2)
  assert.equal(a.snapshot().spentUsd, 0.27)
  assert.equal(a.snapshot().locked, true)
  assert.throws(() => a.hold('meta', 'ember', 0.02), /上限/)
  a.setCap(18.37)
  a.close()
  const b = f.open()
  assert.equal(b.snapshot().capUsd, 18.37)
  assert.equal(b.snapshot().remainingUsd, 18.1)
  b.reset()
  assert.equal(b.snapshot().capUsd, 18.37)
  assert.equal(b.snapshot().spentUsd, 0)
  b.setCap(0)
  assert.equal(b.snapshot().locked, true)
  for (const cap of [-10, 0.001, 10.123, NaN, Infinity, '', undefined, true]) assert.throws(() => b.setCap(cap))
})

test('two processes share reservations; the last cent is exact and reset cannot erase a live request', (t) => {
  const f = fixture(t)
  const a = f.open()
  const b = f.open()
  a.setCap(0.3)
  const x = a.hold('meta', 'main', 0.1)
  assert.throws(() => b.hold('meta', 'child', 0.21), /预留/)
  const y = b.hold('meta', 'child', 0.2)
  assert.equal(a.snapshot().heldUsd, 0.3)
  assert.throws(() => a.reset(), /进行/)
  a.finish(x, 0.06)
  b.finish(y, 0.16)
  assert.equal(b.snapshot().remainingUsd, 0.08)
  assert.equal(a.snapshot().heldUsd, 0)
  const z = a.hold('meta', 'title', 0.08)
  b.setCap(0.05)
  a.finish(z, 0.01)
  assert.equal(b.snapshot().spentUsd, 0.23)
  assert.equal(b.snapshot().locked, true)
})

test('an interrupted host never releases unreported usage as free budget', (t) => {
  const f = fixture(t)
  const a = f.open()
  const script =
    'import { Ledger } from ' +
    JSON.stringify(new URL('../ledger.js', import.meta.url).href) +
    ';new Ledger(' +
    JSON.stringify(f.root) +
    ').hold("meta","orphan",1.5)'
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script])
  assert.equal(child.status, 0, String(child.stderr))
  assert.equal(a.snapshot().uncertainUsd, 1.5)
  assert.equal(a.snapshot().remainingUsd, 8.5)
  assert.equal(a.snapshot().heldUsd, 0)
})

test('damage never silently creates a clean ledger', (t) => {
  const f = fixture(t)
  writeFileSync(join(f.root, 'muse-spend.sqlite'), 'not sqlite')
  assert.throws(() => f.open())
})

test('a shared cap wraps a normal response, a retry and a denied call without contacting the provider', async (t) => {
  const db = fixture(t).open()
  let calls = 0
  const next = async function* () {
    calls++
    yield { type: 'usage', usage }
    yield finish
  }
  assert.equal((await collect(guardStream(db, route, next))).at(-1).reason.kind, 'stop')
  assert.equal(db.snapshot().spentUsd, price(quote(route), usage))
  db.setCap(0.01)
  assert.equal((await collect(guardStream(db, route, next)))[0].reason.failure.code, 'MUSE_BUDGET')
  assert.equal(calls, 1)
  db.setCap(10)
  await collect(guardStream(db, route, next))
  assert.equal(calls, 2)
  assert.equal(db.snapshot().spentUsd, 2 * price(quote(route), usage))
})

test('unpriced routes need explicit opt-out and are counted, never silently priced as free', async (t) => {
  const db = fixture(t).open()
  const other = { ...route, provider: 'gateway' }
  const next = async function* () {
    yield finish
  }
  const deny = await collect(guardStream(db, other, next))
  assert.equal(deny[0].reason.failure.code, 'MUSE_BUDGET')
  db.setCap(null)
  assert.deepEqual(await collect(guardStream(db, other, next)), [finish])
  assert.equal(db.snapshot().unpriced, 1)
  db.setCap(5)
  assert.equal(db.snapshot().capUsd, 5)
})

test('missing usage, interruption and preflight failures are distinct', async (t) => {
  const db = fixture(t).open()
  const noUsage = async function* () {
    yield finish
  }
  await collect(guardStream(db, route, noUsage))
  assert.equal(db.snapshot().uncertainUsd, reserve(quote(route)))
  const refused = async function* () {
    yield { type: 'finish', reason: { kind: 'error', failure: { code: 'AUTH', status: 401 } } }
  }
  await collect(guardStream(db, route, refused))
  assert.equal(db.snapshot().uncertainUsd, reserve(quote(route)))
  db.reset()
  const stream = guardStream(db, route, async function* () {
    yield { type: 'text-delta', text: 'hello', index: 0 }
    yield finish
  })
  await stream.next()
  await stream.return()
  assert.equal(db.snapshot().heldUsd, 0)
  assert.ok(db.snapshot().uncertainUsd > 0)
})

test('a missing API key and an already aborted request never use provider funds', async (t) => {
  const db = fixture(t).open()
  const none = async function* () {
    yield { type: 'finish', reason: { kind: 'error', failure: { code: 'MISSING_CREDENTIAL' } } }
  }
  await collect(guardStream(db, route, none))
  assert.equal(db.snapshot().spentUsd, 0)
  const aborted = await collect(
    guardStream(db, { ...route, signal: AbortSignal.abort() }, () => assert.fail('unexpected dispatch')),
  )
  assert.equal(aborted[0].reason.kind, 'aborted')
})

test('usage without a valid final report stays reserved; resetting never grants an active request extra funds', async (t) => {
  const db = fixture(t).open()
  const start = db.hold('meta', 'test', 0.1)
  db.setCap(0.02)
  assert.throws(() => db.reset(), /进行/)
  db.finish(start, null)
  assert.equal(db.snapshot().locked, true)
  assert.equal(db.snapshot().uncertainUsd, 0.1)
})

test('a broken ledger leaves a live deny-only budget in Cordis instead of removing the interceptor', async (t) => {
  const f = fixture(t)
  const path = join(f.root, 'muse-spend.sqlite')
  writeFileSync(path, 'corrupt')
  const { apply } = await import('../index.js')
  const services = new Map(),
    handlers = new Map()
  apply({
    dshHomePath: () => f.root,
    provide: (id, svc) => services.set(id, svc),
    on: (name, fn) => handlers.set(name, fn),
    logger: { warn() {} },
  })
  const db = services.get('museBudget')
  assert.equal(db.snapshot().fault, true)
  assert.equal(db.snapshot().locked, true)
  assert.throws(() => db.setCap(null), /账本/)
  assert.throws(() => db.setDailyCap(5), /账本/)
  assert.throws(() => db.setMonthlyCap(20), /账本/)
  assert.throws(() => db.setCustomRate({ provider: 'ollama', model: '*', free: true }), /账本/)
  assert.throws(() => db.reset(), /账本/)
  assert.equal(db.quote(route), null)
  assert.deepEqual(db.listCustomRates(), [])
  assert.deepEqual(db.history(), { daily: [], events: [] })
  db.finish('missing', null)
  db.release('missing')
  const result = await collect(
    handlers.get('llm/stream')(route, () => assert.fail('unexpected network dispatch')),
  )
  assert.equal(result[0].reason.failure.code, 'MUSE_BUDGET')
  handlers.get('dispose')()
})

test('WAL mode is active and migrates an existing v1 ledger cleanly to v2', async (t) => {
  const f = fixture(t)
  const { DatabaseSync } = await import('node:sqlite')
  const legacy = new DatabaseSync(join(f.root, 'muse-spend.sqlite'))
  legacy.exec(`
    CREATE TABLE settings (id INTEGER PRIMARY KEY CHECK(id=1), cap INTEGER CHECK(cap>=0),
      since INTEGER NOT NULL, revision INTEGER NOT NULL) STRICT;
    CREATE TABLE tickets (id TEXT PRIMARY KEY, pid INTEGER NOT NULL, amount INTEGER NOT NULL CHECK(amount>=0),
      label TEXT NOT NULL, priced INTEGER NOT NULL, started INTEGER NOT NULL) STRICT;
    CREATE TABLE totals (label TEXT PRIMARY KEY, cost INTEGER NOT NULL CHECK(cost>=0),
      uncertain INTEGER NOT NULL CHECK(uncertain>=0), calls INTEGER NOT NULL, unpriced INTEGER NOT NULL) STRICT;
    INSERT INTO settings VALUES(1, 5000000000, 1234567890, 3);
    INSERT INTO totals VALUES('meta/muse-ember-1.1', 120000000, 0, 2, 0);
    PRAGMA user_version=1;
  `)
  legacy.close()

  const db = f.open()
  const snap = db.snapshot()
  const diag = db.diagnostics()
  assert.equal(diag.schemaVersion, 2)
  assert.equal(diag.journalMode, 'wal')
  assert.equal(snap.capUsd, 5)
  assert.equal(snap.spentUsd, 0.12)
  assert.equal(snap.calls, 2)
  assert.equal(snap.dailyCapUsd, null)
  assert.equal(snap.monthlyCapUsd, null)
})

test('daily and monthly rolling caps enforce limits and reset automatically on period rollover', (t) => {
  const f = fixture(t)
  let clock = new Date('2026-12-20T10:00:00').getTime()
  const db = new Ledger(f.root, { now: () => clock })
  try {
    db.setCap(100)
    db.setDailyCap(0.5)
    db.setMonthlyCap(0.8)

    const t1 = db.hold('meta', 'muse-ember-1.1', 0.3)
    db.finish(t1, 0.3, { inputTokens: 100, outputTokens: 50 })
    assert.equal(db.snapshot().dailySpentUsd, 0.3)
    assert.equal(db.snapshot().dailyRemainingUsd, 0.2)
    assert.throws(() => db.hold('meta', 'muse-ember-1.1', 0.21), /预留/)

    const t2 = db.hold('meta', 'muse-ember-1.1', 0.2)
    db.finish(t2, 0.2, { inputTokens: 80, outputTokens: 40 })
    const dayLocked = db.snapshot()
    assert.equal(dayLocked.locked, true)
    assert.equal(dayLocked.lockedScope, 'daily')
    assert.throws(() => db.hold('meta', 'muse-ember-1.1', 0.01), /今日花费上限/)

    // Cross midnight -> daily spend resets, monthly still carries $0.50.
    clock = new Date('2026-12-21T00:05:00').getTime()
    const nextDay = db.snapshot()
    assert.equal(nextDay.locked, false)
    assert.equal(nextDay.dailySpentUsd, 0)
    assert.equal(nextDay.monthlySpentUsd, 0.5)
    assert.equal(nextDay.remainingUsd, 0.3)

    const t3 = db.hold('meta', 'muse-ember-1.1', 0.3)
    db.finish(t3, 0.3, { inputTokens: 90, outputTokens: 45 })
    const monthLocked = db.snapshot()
    assert.equal(monthLocked.locked, true)
    assert.equal(monthLocked.lockedScope, 'monthly')
    assert.throws(() => db.hold('meta', 'muse-ember-1.1', 0.01), /本月花费上限/)

    // Cross month -> both daily and monthly reset while total cap keeps cumulative spend.
    clock = new Date('2027-01-01T08:00:00').getTime()
    const nextMonth = db.snapshot()
    assert.equal(nextMonth.locked, false)
    assert.equal(nextMonth.dailySpentUsd, 0)
    assert.equal(nextMonth.monthlySpentUsd, 0)
    assert.equal(nextMonth.spentUsd, 0.8)
  } finally {
    db.close()
  }
})

test('custom model pricing and free local allowlist work under active caps while $0 still pauses', async (t) => {
  const db = fixture(t).open()
  const localRoute = { provider: 'ollama', model: 'qwen3-coder:32b' }
  const next = async function* () {
    yield { type: 'usage', usage: { inputTokens: 1000, outputTokens: 500 } }
    yield finish
  }

  // Unconfigured local route is blocked while cap is active.
  const denied = await collect(guardStream(db, localRoute, next))
  assert.equal(denied[0].reason.failure.code, 'MUSE_BUDGET')

  // Mark provider wildcard free -> allowed with $0 cost under $10 cap.
  db.setCustomRate({ provider: 'ollama', model: '*', free: true })
  const ok = await collect(guardStream(db, localRoute, next))
  assert.equal(ok.at(-1).reason.kind, 'stop')
  assert.equal(db.snapshot().spentUsd, 0)
  assert.equal(db.snapshot().calls, 1)

  // Explicit $0 pause still blocks free routes.
  db.setCap(0)
  const paused = await collect(guardStream(db, localRoute, next))
  assert.equal(paused[0].reason.failure.code, 'MUSE_BUDGET')

  // Custom paid rate for a relay model.
  db.setCap(10)
  db.setCustomRate({
    provider: 'openrouter',
    model: 'custom/pro',
    inputUsd: 2,
    outputUsd: 10,
    contextWindow: 100000,
    maxTokens: 10000,
  })
  const paid = await collect(
    guardStream(db, { provider: 'openrouter', model: 'custom/pro' }, next),
  )
  assert.equal(paid.at(-1).reason.kind, 'stop')
  // 1000 * 2 / 1e6 + 500 * 10 / 1e6 = 0.002 + 0.005 = 0.007
  assert.equal(db.snapshot().spentUsd, 0.007)

  assert.equal(db.removeCustomRate('ollama', '*'), true)
  assert.equal(db.removeCustomRate('ollama', '*'), false)
  const blockedAgain = await collect(guardStream(db, localRoute, next))
  assert.equal(blockedAgain[0].reason.failure.code, 'MUSE_BUDGET')
})

test('history and CSV/JSON export neutralize formula prefixes and preserve token counts', (t) => {
  const db = fixture(t).open()
  const ticket = db.hold('=cmd', 'evil,model"x', 0.5)
  db.finish(ticket, 0.05, { inputTokens: 1200, outputTokens: 300, cacheReadTokens: 200, cacheWriteTokens: 50 })

  const hist = db.history({ days: 7, limit: 10 })
  assert.equal(hist.daily.length, 1)
  assert.equal(hist.daily[0].inputTokens, 1200)
  assert.equal(hist.daily[0].outputTokens, 300)
  assert.equal(hist.events.length, 1)

  const csv = db.exportCsv()
  assert.ok(csv.startsWith('timestamp,day,label,cost_usd,'))
  assert.ok(csv.includes(`"'=cmd/evil,model""x"`), csv)
  const parsed = JSON.parse(db.exportJson())
  assert.equal(parsed.snapshot.spentUsd, 0.05)
  assert.equal(parsed.history.events.length, 1)
})
