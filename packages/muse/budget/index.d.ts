/** Public surface of the directly shipped Node.js stream guard. */
import type { Context } from '@deepseek-ai/cordis'

export declare const name: 'muse-budget'
export declare const inject: string[]

/** The transaction methods the guard calls for a single model request. */
export interface StreamLedger {
  hold(provider: string, model: string, amountUsd: number | null): string
  finish(ticket: string, actualUsd: number | null): void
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
  ledger: StreamLedger, options: GuardOptions, next: () => AsyncIterable<T> | Iterable<T>,
): AsyncGenerator<T | BudgetStop, void, unknown>
export declare function apply(ctx: Context): void
