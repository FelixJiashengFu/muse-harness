/** Source aliases and packaged plugins must expose the same names, services and host APIs. */
import assert from 'node:assert/strict'
import { test } from 'node:test'

for (const [name, entry] of [['budget', 'index.js'], ['code', 'lib/index.js']]) {
  test('source and runtime agree on the Muse ' + name + ' plugin', async () => {
    const source = await import('../packages/muse/' + name + '/src/index.ts')
    const shipped = await import('../packages/muse/' + name + '/' + entry)
    assert.equal(source.name, 'muse-' + name)
    assert.deepEqual(Object.keys(source), Object.keys(shipped))
    assert.deepEqual(source.inject, shipped.inject)
    for (const key of Object.keys(source)) {
      if (key !== 'apply' && key !== 'inject') assert.equal(source[key], shipped[key], key)
    }
    assert.equal(typeof source.apply, 'function')
  })
}

test('the bundle registers the installed package and identifies the shared cap', async () => {
  const { readFile } = await import('node:fs/promises')
  const read = (file) => readFile(new URL('../packages/muse/code/' + file, import.meta.url), 'utf8')
  const manifest = JSON.parse(await read('package.json'))
  const patch = await read('cordis.patch.yml')
  assert.ok(patch.includes("name: '" + manifest.name + "'"))
  assert.match(patch, /共享/)
})
