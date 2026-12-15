// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { MainScriptRealm } from '../src/client/main-realm.ts'
import { createClientModuleSystem, type ClientModuleLoaderTarget } from '../src/client/index.ts'

function fixture(loadBundle?: (url: string) => Promise<void>) {
  const target: ClientModuleLoaderTarget = {
    mode: 'queue', pendingQueue: [], load: () => {},
    create: options => createClientModuleSystem(target, { id: 'bootstrap', exports: {} }, options),
  }
  const modules = target.create({
    boot: { rev: '1', entries: [{ id: 'a', url: '/a.js', rev: '1' }],
      batches: [{ phase: 'application', url: '/a.js', rev: '1', entries: ['a'] }] },
    staticModules: [], ...(loadBundle === undefined ? {} : { loadBundle }),
  })
  return { modules, target }
}

const registration = { id: 'a', factory: () => ({ marker: true }) }

describe('module-owned Main Realm', () => {
  it('binds a legacy factory without an id to the exact requested single-entry script', async () => {
    const { modules, target } = fixture()
    const active = vi.spyOn(document, 'currentScript', 'get')
    const append = vi.spyOn(document.head, 'append').mockImplementation((script) => {
      if (!(script instanceof HTMLScriptElement)) throw new Error('expected a script')
      active.mockReturnValue(script)
      Reflect.apply(target.load, target, [{ factory: registration.factory }])
      active.mockReturnValue(null)
      script.dispatchEvent(new Event('load'))
    })
    try {
      expect(await modules.import('a')).toEqual({ marker: true })
      expect(append).toHaveBeenCalledTimes(1)
    } finally {
      active.mockRestore()
      append.mockRestore()
      await modules.dispose()
    }
  })

  it('does not grant a lookalike script, a provided id or a chunk the pending entry', async () => {
    const { modules, target } = fixture()
    const active = vi.spyOn(document, 'currentScript', 'get')
    const append = vi.spyOn(document.head, 'append').mockImplementation((script) => {
      if (!(script instanceof HTMLScriptElement)) throw new Error('expected a script')
      const unrelated = document.createElement('script')
      unrelated.src = script.src
      active.mockReturnValue(unrelated)
      Reflect.apply(target.load, target, [{ factory: registration.factory }])
      active.mockReturnValue(script)
      Reflect.apply(target.load, target, [{ factory: registration.factory, provides: { second: registration.factory } }])
      Reflect.apply(target.load, target, [{ factory: registration.factory, chunk: 'other.js' }])
      active.mockReturnValue(null)
      script.dispatchEvent(new Event('load'))
    })
    try {
      await expect(modules.import('a')).rejects.toThrow(/without registering/)
    } finally {
      active.mockRestore()
      append.mockRestore()
      await modules.dispose()
    }
  })

  it('never guesses the owner of a batch and retries the single script with its own id', async () => {
    const target: ClientModuleLoaderTarget = {
      mode: 'queue', pendingQueue: [], load: () => {},
      create: opts => createClientModuleSystem(target, { id: 'bootstrap', exports: {} }, opts),
    }
    const modules = target.create({
      boot: { rev: '1', entries: [{ id: 'a', url: '/a.js', rev: '1' }, { id: 'b', url: '/b.js', rev: '1' }],
        batches: [{ phase: 'application', url: '/both.js', rev: '1', entries: ['a', 'b'] }] },
      staticModules: [],
    })
    const active = vi.spyOn(document, 'currentScript', 'get')
    const urls: string[] = []
    const append = vi.spyOn(document.head, 'append').mockImplementation((script) => {
      if (!(script instanceof HTMLScriptElement)) throw new Error('expected a script')
      const url = script.getAttribute('src')!
      urls.push(url)
      active.mockReturnValue(script)
      Reflect.apply(target.load, target, [{ factory: () => ({ url }) }])
      if (url === '/both.js') target.load({ id: 'b', factory: () => ({ url: 'explicit' }) })
      active.mockReturnValue(null)
      script.dispatchEvent(new Event('load'))
    })
    try {
      expect(await modules.import('a')).toEqual({ url: '/a.js' })
      expect(await modules.import('b')).toEqual({ url: 'explicit' })
      expect(urls).toEqual(['/both.js', '/a.js'])
    } finally {
      active.mockRestore()
      append.mockRestore()
      await modules.dispose()
    }
  })

  it('uses the page script transport immediately without a readiness handoff', async () => {
    const { modules, target } = fixture()
    const append = document.head.append.bind(document.head)
    const load = vi.spyOn(document.head, 'append').mockImplementation((...nodes) => {
      append(...nodes)
      target.load(registration)
      const script = nodes[0]
      if (typeof script === 'string' || script === undefined) throw new Error('expected a script node')
      script.dispatchEvent(new Event('load'))
    })
    try {
      expect(modules.mainRealm.id).toBe('main')
      expect(await modules.import('a')).toEqual({ marker: true })
      expect(load).toHaveBeenCalledTimes(1)
      expect(document.head.querySelector('script')).toBeNull()
    } finally {
      load.mockRestore()
      await modules.dispose()
    }
  })

  it('preserves the configured carrier and shares one transport across concurrent requests', async () => {
    const load = vi.fn(async (url: string) => { expect(url).toBe('/a.js'); target.load(registration) })
    const { modules, target } = fixture(load)
    const realm = modules.mainRealm
    await Promise.all([modules.prefetch('a'), modules.prefetch('a')])
    expect(load).toHaveBeenCalledTimes(1)
    expect(modules.mainRealm).toBe(realm)
    expect(await modules.import('a')).toEqual({ marker: true })
    await modules.dispose()
  })

  it('returns the carrier completion and failure without replacing them', async () => {
    const failure = new Error('carrier failed')
    const task = Promise.reject(failure)
    const load = vi.fn(() => task)
    const realm = new MainScriptRealm(load)
    expect(realm.execute({ url: 'carrier-script' })).toBe(task)
    await expect(task).rejects.toBe(failure)
    expect(load).toHaveBeenCalledWith('carrier-script')
    await realm.dispose()
  })

  it('waits for existing carrier work and rejects new execution after disposal starts', async () => {
    let finish!: () => void
    const pending = new Promise<void>((resolve) => { finish = resolve })
    const load = vi.fn(() => pending)
    const realm = new MainScriptRealm(load)
    const execution = realm.execute({ url: 'pending' })
    const disposal = realm.dispose()
    expect(realm.dispose()).toBe(disposal)
    let disposed = false
    void disposal.then(() => { disposed = true })
    await Promise.resolve()
    expect(disposed).toBe(false)
    await expect(realm.execute({ url: 'late' })).rejects.toThrow('disposed')
    expect(load).toHaveBeenCalledTimes(1)
    finish()
    await execution
    await disposal
    expect(disposed).toBe(true)
  })

  it('keeps synchronous carrier throws synchronous', async () => {
    const error = new Error('synchronous carrier failure')
    const realm = new MainScriptRealm(() => { throw error })
    expect(() => realm.execute({ url: 'invalid' })).toThrow(error)
    await realm.dispose()
  })
})
