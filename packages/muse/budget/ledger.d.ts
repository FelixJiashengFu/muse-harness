/** SQLite spending ledger, pricing quotes, custom rates, rolling limits, and export helpers. */

/** Model pricing quote resolved from custom rates or built-in provider catalog. */
export interface ModelQuote {
  input: number
  output: number
  cacheRead?: number
  cacheWrite?: number
  tiers: Array<{
    inputTokensAbove: number
    input: number
    output: number
    cacheRead?: number
    cacheWrite?: number
  }>
  context: number
  outputLimit: number
  free?: boolean
  custom?: boolean
}

/** Custom or free local model rate configuration stored in the ledger. */
export interface CustomRate {
  provider: string
  model: string
  inputUsd: number
  outputUsd: number
  cacheReadUsd: number | null
  cacheWriteUsd: number | null
  contextWindow: number
  maxTokens: number
  free: boolean
  updated: number
}

/** Input options for {@link Ledger.setCustomRate}. */
export interface CustomRateInput {
  provider: string
  model: string
  inputUsd?: number | undefined
  outputUsd?: number | undefined
  cacheReadUsd?: number | null | undefined
  cacheWriteUsd?: number | null | undefined
  contextWindow?: number | undefined
  maxTokens?: number | undefined
  free?: boolean | undefined
}

/** Daily aggregated spend record. */
export interface DailySpendSummary {
  day: string
  spentUsd: number
  calls: number
}

/** Per-model accumulated spend summary. */
export interface ModelSpendSummary {
  label: string
  spentUsd: number
  calls: number
}

/** Point-in-time budget snapshot. */
export interface BudgetSnapshot {
  fault?: boolean
  lockedReason?: string
  capUsd: number | null
  spentUsd: number
  estimatedUsd: number
  uncertainUsd: number
  unpriced: number
  calls: number
  heldUsd: number
  active: number
  remainingUsd: number | null
  locked: boolean
  lockedScope: 'total' | 'daily' | 'monthly' | 'fault' | null
  since: number
  revision: number
  warnRatio: number
  dailyCapUsd: number | null
  dailySpentUsd: number
  dailyRemainingUsd: number | null
  monthlyCapUsd: number | null
  monthlySpentUsd: number
  monthlyRemainingUsd: number | null
  customRates: CustomRate[]
  dailyHistory: DailySpendSummary[]
  breakdown: ModelSpendSummary[]
}

/** Detailed spend history query result. */
export interface BudgetHistory {
  daily: Array<{
    day: string
    spentUsd: number
    estimatedUsd: number
    uncertainUsd: number
    calls: number
    inputTokens: number
    outputTokens: number
    cacheReadTokens: number
    cacheWriteTokens: number
  }>
  events: Array<{
    id: number
    ts: number
    day: string
    month: string
    label: string
    costUsd: number
    uncertainUsd: number
    priced: boolean
    inputTokens: number
    outputTokens: number
    cacheReadTokens: number
    cacheWriteTokens: number
  }>
}

/** Ledger health diagnostics for `muse doctor`. */
export interface BudgetDiagnostics {
  file: string
  schemaVersion: number | null
  journalMode: string | null
  active: number
  calls: number
  customRatesCount: number
}

export declare function quote(options: { provider: string; model: string; maxTokens?: number }): ModelQuote | null
export declare function reserve(q: ModelQuote | null): number | null
export declare function price(
  q: ModelQuote | null,
  usage?: {
    inputTokens: number
    outputTokens: number
    cacheReadTokens?: number
    cacheWriteTokens?: number
  },
): number | null

export declare class BudgetError extends Error {
  constructor(message: string)
}

export declare class Ledger {
  readonly emberReserveUsd: number
  readonly home: string
  readonly file: string
  constructor(home: string, options?: { now?: () => number })
  close(): void
  subscribe(fn: () => void): () => void
  snapshot(): BudgetSnapshot
  quote(options: { provider: string; model: string; maxTokens?: number }): ModelQuote | null
  listCustomRates(): CustomRate[]
  setCustomRate(input: CustomRateInput): CustomRate[]
  removeCustomRate(provider: string, model: string): boolean
  setCap(cap: number | null): BudgetSnapshot
  setDailyCap(cap: number | null): BudgetSnapshot
  setMonthlyCap(cap: number | null): BudgetSnapshot
  setWarnRatio(ratio: number): BudgetSnapshot
  reset(): BudgetSnapshot
  hold(provider: string, model: string, amount: number | null, options?: { free?: boolean }): string
  finish(
    id: string,
    actual: number | null,
    usage?: {
      inputTokens: number
      outputTokens: number
      cacheReadTokens?: number
      cacheWriteTokens?: number
    } | null,
  ): void
  reconcile(
    ticketId: string | undefined,
    model: string,
    actual: number | null,
    terminal: boolean,
    amount: number | null,
  ): string | undefined
  release(id: string): void
  history(options?: { days?: number | undefined; limit?: number | undefined }): BudgetHistory
  exportCsv(options?: { days?: number | undefined }): string
  exportJson(options?: { days?: number | undefined }): string
  diagnostics(): BudgetDiagnostics
}
