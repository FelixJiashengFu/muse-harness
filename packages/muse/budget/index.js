/** Meter all model streams, including retries, title generation, compaction and subagents. */
import { join } from 'node:path'
import { Ledger, BudgetError, price, quote, reserve } from './ledger.js'

export const name = 'muse-budget'
export const inject = ['llm', 'dshHomePath']

function denied(error) {
  const message =
    error instanceof BudgetError ? error.message : '无法核实本地花费账本。请检查数据目录，调用已暂停。'
  return { type: 'finish', reason: { kind: 'error', failure: { code: 'MUSE_BUDGET', message } } }
}

/** Admission precedes iteration of the next adapter. Settle before publishing a terminal chunk. */
export async function* guardStream(db, options, next) {
  if (options.signal?.aborted) {
    yield {
      type: 'finish',
      reason: { kind: 'aborted', failure: { code: 'ABORTED', message: 'Request cancelled before dispatch.' } },
    }
    return
  }
  let ticket, rates
  try {
    rates = typeof db.quote === 'function' ? db.quote(options) : quote(options)
    const free = Boolean(rates?.free)
    ticket = db.hold(options.provider, options.model, reserve(rates), free ? { free: true } : undefined)
  } catch (error) {
    yield denied(error)
    return
  }
  let usage,
    generated = false
  const settle = (reason) => {
    if (ticket === undefined) return
    const failure = reason?.failure
    const refused =
      !generated &&
      failure &&
      ([400, 401, 402, 403, 404, 413, 422, 429].includes(failure.status) ||
        [
          'MISSING_CREDENTIAL',
          'INVALID_CREDENTIAL',
          'MISSING_API_KEY',
          'AUTHENTICATION_ERROR',
          'INVALID_API_KEY',
          'CREDENTIALS_MISSING',
          'NO_API_KEY',
        ].includes(failure.code))
    const actual = rates?.free && !refused ? 0 : price(rates, usage)
    if (actual === null && refused) db.release(ticket)
    else db.finish(ticket, actual, usage)
    ticket = undefined
  }
  try {
    for await (const chunk of next()) {
      if (chunk.type === 'usage') usage = chunk.usage
      else if (chunk.type === 'finish') settle(chunk.reason)
      else generated = true
      yield chunk
      if (chunk.type === 'finish') return
    }
  } finally {
    settle()
  }
}

// The host can keep running after a plugin fails to initialize. A damaged or
// inaccessible ledger must therefore leave the interceptor in place.
function openBudget(ctx) {
  const home = ctx.dshHomePath()
  try {
    return new Ledger(home)
  } catch (error) {
    const message =
      '无法读取本地预算账本 muse-spend.sqlite。已暂停请求。请保留原文件，检查数据目录和文件权限后重启。'
    ctx.logger?.warn?.('Muse Harness: spending unavailable (%s)', error.code ?? error.name)
    const reject = () => {
      throw new BudgetError(message)
    }
    return {
      home,
      file: join(home, 'muse-spend.sqlite'),
      emberReserveUsd: 0,
      hold: reject,
      finish() {},
      release() {},
      reconcile: reject,
      setCap: reject,
      setDailyCap: reject,
      setMonthlyCap: reject,
      setWarnRatio: reject,
      setCustomRate: reject,
      removeCustomRate: reject,
      reset: reject,
      quote: () => null,
      listCustomRates: () => [],
      history: () => ({ daily: [], events: [] }),
      exportCsv: () => '',
      exportJson: () => '{}',
      diagnostics: () => ({
        file: join(home, 'muse-spend.sqlite'),
        schemaVersion: null,
        journalMode: null,
        active: 0,
        calls: 0,
        customRatesCount: 0,
      }),
      subscribe: () => () => {},
      close() {},
      snapshot: () => ({
        fault: true,
        locked: true,
        lockedScope: 'fault',
        lockedReason: message,
        capUsd: 0,
        remainingUsd: 0,
        spentUsd: 0,
        heldUsd: 0,
        uncertainUsd: 0,
        estimatedUsd: 0,
        active: 0,
        calls: 0,
        unpriced: 0,
        warnRatio: 0.2,
        dailyCapUsd: null,
        dailySpentUsd: 0,
        dailyRemainingUsd: null,
        monthlyCapUsd: null,
        monthlySpentUsd: 0,
        monthlyRemainingUsd: null,
        customRates: [],
        dailyHistory: [],
        breakdown: [],
        since: 0,
      }),
    }
  }
}
export function apply(ctx) {
  const db = openBudget(ctx)
  ctx.provide('museBudget', db)
  ctx.on('llm/stream', (options, next) => guardStream(db, options, next))
  ctx.on('dispose', () => db.close())
}
