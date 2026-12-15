/** Initial execution environment supplied by the module system's startup carrier. */
import type { ScriptRealm } from '@deepseek-ai/dsh-client-script-realm/client'

/** Existing browser transport used when the carrier supplies no load hook. */
const loadPageBundle = (url: string, tracked: WeakMap<Element, string>): Promise<void> => new Promise((resolve, reject) => {
  const el = document.createElement('script')
  el.async = true
  el.src = url
  tracked.set(el, url)
  el.addEventListener('load', () => {
    tracked.delete(el)
    el.remove()
    resolve()
  }, { once: true })
  el.addEventListener('error', () => {
    tracked.delete(el)
    el.remove()
    reject(new Error(`client-modules: bundle script ${url} failed to load`))
  }, { once: true })
  document.head.append(el)
})

/** Owns execution requests without assuming the carrier has a browser document. */
export class MainScriptRealm implements Pick<ScriptRealm, 'id' | 'execute' | 'dispose'> {
  readonly id = 'main' as ScriptRealm['id']
  private readonly pending = new Set<Promise<void>>()
  private closed = false
  private disposal: Promise<void> | undefined

  /** @param loadBundle - Carrier execution hook; absent selects the existing page transport. */
  constructor(private readonly loadBundle?: (url: string) => Promise<void>) {}

  private readonly scripts = new WeakMap<Element, string>()

  /**
   * Identify the executing script by its DOM element, even when another element has the same URL.
   * @returns The requested URL during evaluation of a script inserted by this realm.
   */
  currentPageBundle(): string | undefined {
    const script = typeof document === 'undefined' ? null : document.currentScript
    return script ? this.scripts.get(script) : undefined
  }

  /** @param script - Script requested by Modules. @returns The carrier's execution completion. */
  execute(script: Parameters<ScriptRealm['execute']>[0]): Promise<void> {
    if (this.closed) return Promise.reject(new Error('client-modules: Main Realm is disposed'))
    const task = this.loadBundle ? this.loadBundle(script.url) : loadPageBundle(script.url, this.scripts)
    this.pending.add(task)
    void task.then(() => { this.pending.delete(task) }, () => { this.pending.delete(task) })
    return task
  }

  /** Stop accepting requests and await existing carrier operations without cancelling them. */
  dispose(): Promise<void> {
    if (this.disposal !== undefined) return this.disposal
    this.closed = true
    this.disposal = Promise.allSettled([...this.pending]).then(() => {})
    return this.disposal
  }
}
