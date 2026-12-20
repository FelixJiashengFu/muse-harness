/** Boot each shipped profile and enforce a budget across separate command invocations.
 * Set MUSE_CLI to the path of an installed POSIX launcher to test a packaged distribution.
 */
import { tmpdir } from 'node:os'
import { createServer } from 'node:http'
import { execFile, spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { promisify } from 'node:util'
import { once } from 'node:events'
import { join, resolve } from 'node:path'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { Ledger } from '../packages/muse/budget/ledger.js'
import assert from 'node:assert/strict'

const path = mkdtempSync(join(tmpdir(), 'muse-cli-test-')),
  project = join(path, 'project')
const repo = resolve(import.meta.dirname, '..')
mkdirSync(project)
const env = {
  HOME: path,
  USERPROFILE: path,
  LANG: 'en_US.UTF-8',
  PATH: process.env.PATH,
  META_API_KEY: 'synthetic-local-only',
  ...(process.platform === 'win32'
    ? {
        SystemRoot: process.env.SystemRoot,
        LOCALAPPDATA: join(path, 'Local'),
        APPDATA: join(path, 'Roaming'),
        TEMP: path,
        TMP: path,
      }
    : {}),
}
const old = join(path, '.dsh')
mkdirSync(old)
writeFileSync(join(old, 'control.txt'), 'untouched')
const args = process.env.MUSE_CLI ? [] : [join(repo, 'apps/cli/lib/bin.js')]
const binary = process.env.MUSE_CLI ?? process.execPath
const reqs = []
const mock = createServer(async (req, res) => {
  let raw = ''
  for await (const part of req) raw += part
  const b = JSON.parse(raw)
  const i = reqs.length
  reqs.push({ path: req.url, model: b.model, effort: b.reasoning?.effort, tools: b.tools?.length ?? 0 })
  const item = {
    type: 'message',
    id: 'msg_' + i,
    role: 'assistant',
    content: [{ type: 'output_text', text: 'MUSE_LOCAL_OK', annotations: [] }],
  }
  const frames = [
    { type: 'response.created', response: { id: 'resp_' + i } },
    { type: 'response.output_item.added', output_index: 0, item },
    { type: 'response.output_item.done', output_index: 0, item },
    {
      type: 'response.completed',
      response: {
        id: 'resp_' + i,
        status: 'completed',
        output: [item],
        usage: { input_tokens: 400, output_tokens: 3, total_tokens: 403 },
      },
    },
  ]
  res.writeHead(200, { 'content-type': 'text/event-stream' })
  for (const frame of frames) res.write('event: ' + frame.type + '\ndata: ' + JSON.stringify(frame) + '\n\n')
  res.end('data: [DONE]\n\n')
})
mock.listen(0, '127.0.0.1')
await once(mock, 'listening')
const patch = join(path, 'local.yml')
writeFileSync(
  patch,
  '- id: llm-pi-ai\n  config:\n    providers:\n      meta:\n        apiKeyEnv: META_API_KEY\n        baseURL: http://127.0.0.1:' +
    mock.address().port +
    '/v1\n',
)
const run = (argv) =>
  promisify(execFile)(binary, [...args, ...argv], {
    env,
    cwd: project,
    timeout: 50000,
    maxBuffer: 8 * 1024 * 1024,
  })

async function verifyEditor() {
  const child = spawn(binary, [...args, 'acp', '--patch', patch], { cwd: project, env, stdio: 'pipe' })
  const pending = new Map()
  const exit = once(child, 'exit')
  let counter = 0,
    diagnostics = ''
  child.stderr.on('data', (b) => {
    diagnostics += String(b)
  })
  const reader = createInterface({ input: child.stdout })
  reader.on('line', (line) => {
    const msg = JSON.parse(line)
    if (!pending.has(msg.id)) return
    const { ok, fail } = pending.get(msg.id)
    pending.delete(msg.id)
    if (msg.error) fail(new Error(msg.error.message + ' ' + JSON.stringify(msg.error.data ?? '')))
    else ok(msg.result)
  })
  const call = (method, params) =>
    new Promise((resolve, reject) => {
      const id = ++counter
      const deadline = setTimeout(
        () => reject(new Error('Timed out in ' + method + ': ' + diagnostics.slice(-250))),
        20000,
      )
      pending.set(id, {
        ok: (r) => {
          clearTimeout(deadline)
          resolve(r)
        },
        fail: (e) => {
          clearTimeout(deadline)
          reject(e)
        },
      })
      child.stdin.write(JSON.stringify({ id, jsonrpc: '2.0', method, params }) + '\n')
    })
  try {
    await call('initialize', { protocolVersion: 1, clientCapabilities: {} })
    const session = await call('session/new', { cwd: project, mcpServers: [] })
    console.log(
      'Editor choices',
      session.configOptions?.map((o) => [o.id, o.currentValue]),
    )
    const before = reqs.length
    await call('session/prompt', {
      sessionId: session.sessionId,
      prompt: [{ type: 'text', text: 'Reply LOCAL_OK' }],
    })
    const event = reqs.slice(before)[0]
    assert.equal(event?.model, 'muse-ember-1.1')
    assert.equal(event?.effort, 'max')
    console.log('PASS editor ACP prompt used Ember 1.1 max')
  } finally {
    child.stdin.end()
    const timeout = setTimeout(() => child.kill('SIGTERM'), 4000)
    await exit
    clearTimeout(timeout)
    reader.close()
  }
}

async function verifySdk() {
  if (process.env.MUSE_CLI) return
  const { DeepSeekHarness } = await import('../packages/sdk/client/lib/index.js')
  for (const profile of ['sdk', 'sdk-minimal']) {
    const first = reqs.length
    const sdk = new DeepSeekHarness({
      profile,
      env,
      cwd: project,
      processCwd: project,
      dshBin: args[0],
      patches: [patch],
      initializeTimeoutMs: 30000,
    })
    try {
      const output = await sdk.run('Reply LOCAL_OK')
      assert.ok(output.finalResponse.includes('MUSE_LOCAL_OK'), output.finalResponse.slice(0, 160))
    } finally {
      await sdk.close()
    }
    const call = reqs.slice(first)[0]
    assert.equal(call?.model, 'muse-ember-1.1')
    assert.equal(call?.effort, 'max')
    console.log('PASS TypeScript ' + profile + ' ran on Ember 1.1 max')
  }
  if (!process.env.MUSE_TEST_PYTHON) return
  const first = reqs.length
  await promisify(execFile)(
    process.env.MUSE_TEST_PYTHON,
    [
      '-c',
      [
        'import sys',
        'from deepseek_harness import DeepSeekHarness',
        'with DeepSeekHarness(cwd=sys.argv[1],dsh_bin=sys.argv[2],patches=(sys.argv[3],),dsh_home=sys.argv[4]) as sdk:',
        '    result = sdk.run("Reply LOCAL_OK")',
        '    assert "MUSE_LOCAL_OK" in result.final_response',
      ].join('\n'),
      project,
      args[0],
      patch,
      join(path, '.muse-harness'),
    ],
    { env: { ...env, PYTHONPATH: join(repo, 'python/sdk/src') }, cwd: project, timeout: 65000 },
  )
  const call = reqs.slice(first)[0]
  assert.equal(call?.model, 'muse-ember-1.1')
  assert.equal(call?.effort, 'max')
  console.log('PASS Python SDK ran on Ember 1.1 max')
}

let db
try {
  for (const mode of ['headless', 'web', 'sdk', 'acp']) {
    const cfg = (await run([mode, '--dump-config'])).stdout
    for (const str of ['provider: meta', 'model: muse-ember-1.1', 'reasoningEffort: max', 'id: muse-budget'])
      assert.ok(cfg.includes(str), mode + ' missing ' + str)
    console.log(mode, 'profile OK')
  }
  await verifyEditor()
  await verifySdk()
  const task = ['headless', '--patch', patch, 'Reply LOCAL_OK']
  const first = await run(task)
  assert.ok(first.stdout.includes('MUSE_LOCAL_OK'))
  console.log('Recorded local Responses requests', reqs)
  assert.equal(reqs.find((r) => r.tools)?.model, 'muse-ember-1.1')
  assert.equal(reqs.find((r) => r.tools)?.effort, 'max')
  const ledger = join(path, '.muse-harness')
  assert.ok(existsSync(join(ledger, 'muse-spend.sqlite')))
  db = new Ledger(ledger)
  assert.equal(db.snapshot().calls, reqs.length)
  assert.ok(Math.abs(db.snapshot().spentUsd - 0.00002905 * reqs.length) < 1e-10)
  assert.equal(db.snapshot().active, 0)
  const n = reqs.length
  db.setCap(0)
  let denied = false
  try {
    await run(task)
  } catch (e) {
    denied = /MUSE_BUDGET|花费上限/.test(e.stdout + e.stderr)
  }
  assert.ok(denied)
  assert.equal(n, reqs.length)
  db.setCap(12.34)
  await run(task)
  if (!process.env.MUSE_CLI) {
    assert.ok(reqs.length > n)
  }
  assert.equal(readFileSync(join(old, 'control.txt'), 'utf8'), 'untouched')
  assert.ok(!existsSync(join(old, 'profiles')))
  const budgetStatus = JSON.parse((await run(['budget', 'status', '--json'])).stdout)
  assert.equal(budgetStatus.ok, true)
  assert.equal(budgetStatus.snapshot.capUsd, 12.34)
  assert.equal(budgetStatus.snapshot.calls, reqs.length)
  const doctor = JSON.parse((await run(['doctor', '--json'])).stdout)
  assert.equal(doctor.ok, true)
  assert.equal(doctor.checks.find((c) => c.id === 'ledger')?.status, 'ok')
  assert.ok(!JSON.stringify(doctor).includes('synthetic-local-only'))
  console.log('PASS budget and doctor CLI subcommands')
  console.log('PASS independent home, CLI headless, resume and budget enforcement')
  db.close()
  const count = reqs.length
  writeFileSync(join(ledger, 'muse-spend.sqlite'), 'invalid file')
  await assert.rejects(run(task))
  assert.equal(reqs.length, count, 'a corrupted spending database must prevent model dispatch')
  console.log('PASS corrupted ledger stopped the host before dispatch')
} catch (error) {
  console.error((error.stack + ' ' + (error.stderr ?? '')).replace(/https?:\/\/[^\s]+/g, '[url]').slice(-1800))
  process.exitCode = 1
} finally {
  db?.close()
  mock.closeAllConnections()
  mock.close()
  rmSync(path, { recursive: true, force: true, maxRetries: 4 })
}
