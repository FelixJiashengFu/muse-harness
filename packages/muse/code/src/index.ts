/** Source entry for the built-in Muse Code panel. Both entry points use the same host and Wasm core. */
import type { Context } from '@deepseek-ai/cordis'
import { apply as activate } from '../lib/index.js'
export { Config, MAX_BODY, mountHost, name } from '../lib/index.js'

/** The built-in panel shares the host's ledger, including when tools drive the session. */
export const inject = ['tools', 'webServer', 'museBudget']

/** Optional values accepted by the Muse Code plugin. */
export interface MuseCodeConfig {
  /** Legacy standalone cap in USD. A Muse Harness session always follows the shared ledger. */
  capUsd?: number
  /** Remaining fraction that triggers the low-budget indicator. Defaults to 0.2. */
  warnRatio?: number
}

/**
 * Install the panel, its HTTP handlers and the five Muse Code tools.
 * @param ctx - Cordis context supplying the tool registry, web server and budget.
 * @param config - Panel options validated by the runtime schema.
 */
export function apply(ctx: Context, config: MuseCodeConfig = {}): void {
  activate(ctx, config)
}
