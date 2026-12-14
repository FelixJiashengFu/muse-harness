import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { defaultDshHome, resolveDshHome } from '../packages/util/home-paths/src/index.ts'

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
test('a fresh home is isolated and explicit overrides work', () => {
  assert.equal(defaultDshHome(), join(homedir(), '.muse-harness'))
  assert.equal(
    resolveDshHome(undefined, { MUSE_HARNESS_HOME: join(homedir(), 'custom') }),
    join(homedir(), 'custom'),
  )
})
test('shipped profiles select Ember/max, meter streams and offer the native companion', () => {
  const base = read('packages/bundle/base/cordis.patch.yml')
  assert.ok(
    /id: agent-default-model[^]*?provider: meta\s+model: muse-ember-1\.1\s+reasoningEffort: max\s/.test(base),
  )
  assert.ok(/id: llm-pi-ai[^]*?providers:\s+meta:/.test(base))
  assert.ok(base.includes("name: '@deepseek-ai/dsh-muse-budget'"))
  assert.ok(read('packages/bundle/web-app/cordis.patch.yml').includes("name: '@deepseek-ai/dsh-muse-code'"))
})

test('ACP explicitly passes the initial model to editor sessions; standalone profiles meter their routes', () => {
  const acp = read('packages/bundle/acp-app/cordis.patch.yml')
  assert.ok(/provider: meta\s+model: muse-ember-1\.1\s+reasoningEffort: max/.test(acp))
  const minimal = read('packages/bundle/sdk-minimal/cordis.patch.yml')
  assert.ok(minimal.includes('id: muse-budget'))
  assert.ok(minimal.includes('apiKeyEnv: META_API_KEY'))
})
