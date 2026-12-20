import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Ledger } from '../ledger.js'
import { CompanionGuard } from '../../code/lib/shared-budget.js'

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'muse-native-'))
  writeFileSync(
    join(root, 'rates.json'),
    JSON.stringify({
      rows: [
        {
          model_id: 'muse-ember-1.1',
          cost: { input: '0.07', output: '0.35', cached: '0.002' },
          context_limit: 1000000,
          output_limit: 100000,
        },
      ],
    }),
  )
  const ledger = new Ledger(root)
  const guard = new CompanionGuard(ledger, { catalogDir: root })
  t.after(() => {
    ledger.close()
    rmSync(root, { force: true, recursive: true })
  })
  return { ledger, guard }
}
const modelId = 'muse-ember-1.1'
test('MSP reports are reconciled by the Rust core against the same main/child budget', (t) => {
  const { ledger, guard } = fixture(t)
  ledger.setCap(0.15)
  const r = guard.reserveFor(modelId)
  assert.ok(r > 0)
  guard.begin(modelId)
  assert.equal(ledger.snapshot().heldUsd, r)
  assert.throws(() => ledger.hold('meta', modelId, 0.1))
  guard.recordUsage({
    sessionId: 's',
    modelId,
    cumulative: { promptTokens: 1000, outputTokens: 100, cost: { usd: 0.01 } },
  })
  guard.recordTurnUsage({
    sessionId: 's',
    modelId,
    turnId: 't',
    usage: { inputTokens: 1000, outputTokens: 100, cost: { usd: 0.01 } },
  })
  assert.equal(ledger.snapshot().spentUsd, 0.01)
  assert.equal(ledger.snapshot().heldUsd, 0)
  guard.setCap(0.01)
  assert.equal(guard.locked, true)
  ledger.setCap(10)
  assert.equal(guard.locked, false)
  assert.equal(guard.snapshot().capUsd, 10)
  guard.reset()
  assert.equal(ledger.snapshot().spentUsd, 0)
})
test('MSP queues reserve independently and interrupted turns do not give free budget', (t) => {
  const { ledger, guard } = fixture(t)
  guard.begin(modelId)
  guard.begin(modelId)
  const r = guard.reserveFor(modelId)
  assert.equal(ledger.snapshot().heldUsd, 2 * r)
  guard.close()
  assert.equal(ledger.snapshot().uncertainUsd, 2 * r)
  assert.equal(ledger.snapshot().active, 0)
})
test('CompanionGuard propagates daily and monthly cap locks from the shared ledger', (t) => {
  const { ledger, guard } = fixture(t)
  guard.setDailyCap(0.05)
  const ticket = ledger.hold('meta', modelId, 0.05)
  ledger.finish(ticket, 0.05)
  assert.equal(guard.locked, true)
  assert.equal(guard.snapshot().lockedScope, 'daily')
  assert.equal(guard.evaluate(guard.reserveFor(modelId)).allowed, false)
  guard.setDailyCap(null)
  assert.equal(guard.locked, false)
})
