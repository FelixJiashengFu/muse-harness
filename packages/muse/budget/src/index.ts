/** Source entry for the shared Muse Harness budget. The package ships its JavaScript host directly. */
import type { Context } from '@deepseek-ai/cordis'
import { apply as activate } from '../index.js'
export { guardStream, name } from '../index.js'

/** Both the stream hook and the configured data directory are required to enforce one cap. */
export const inject = ['llm', 'dshHomePath']

/**
 * Install the same ledger and model interceptor used by the packaged host.
 * @param ctx - Cordis context with the model adapter and home directory services.
 */
export function apply(ctx: Context): void {
  activate(ctx)
}
