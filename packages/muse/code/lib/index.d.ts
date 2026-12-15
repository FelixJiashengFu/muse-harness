/** Public surface of the hand-authored Muse Code host. */
import type { Context } from '@deepseek-ai/cordis'
import type Schema from '@deepseek-ai/schemastery'

export declare const name: 'muse-code'
export declare const inject: string[]
export declare const MAX_BODY: number
export interface PanelOptions {
  /** Standalone ledger limit in USD. The integrated panel uses the shared ledger. */
  capUsd?: number
  /** Remaining share that changes the budget indicator. */
  warnRatio?: number
}
export declare const Config: Schema<PanelOptions>

/** Options supplied by the standalone main process only. */
export interface DesktopOptions {
  stateDir: string
  workspace?: string
  launch: { readonly argv: readonly string[] }
  validWorkspace(path: string | undefined): boolean
}

export declare function apply(ctx: Context, config?: PanelOptions): void
export declare function mountHost(ctx: Context, config?: PanelOptions, desktop?: DesktopOptions): Promise<void>
