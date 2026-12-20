/** Public surface of the directly shipped Node.js stream guard. */
import type { Context } from '@deepseek-ai/cordis'
import type { ModelQuote } from './ledger.js'

export declare const name: 'muse-budget'
export declare const inject: string[]

/** Usage counters passed at settlement time. */
export interface UsageCounters {
  inputTokens: number
  outputTokens: number
  cacheReadTokens?: number
  cacheWriteTokens?: number
}

/** The transaction methods the guard calls for a single model request. */
export interface StreamLedger {
  quote?(options: GuardOptions): ModelQuote | null
  hold(provider: string, model: string, amountUsd: number | null, options?: { free?: boolean }): string
  finish(ticket: string, actualUsd: number | null, usage?: UsageCounters): void
  release(ticket: string): void
}

/** Pricing inputs copied from the adapter call. */
export interface GuardOptions {
  provider: string
  model: string
  maxTokens?: number
  signal?: AbortSignal
}

/** Terminal event emitted before a rejected request reaches the provider. */
export interface BudgetStop {
  type: 'finish'
  reason: {
    kind: 'error' | 'aborted'
    failure: { code: 'MUSE_BUDGET' | 'ABORTED'; message: string }
  }
}

export declare function guardStream<T extends { type: string }>(
  ledger: StreamLedger,
  options: GuardOptions,
  next: () => AsyncIterable<T> | Iterable<T>,
): AsyncGenerator<T | BudgetStop, void, unknown>
export declare function apply(ctx: Context): void
