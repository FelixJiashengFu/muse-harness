/** Real web profile and Chromium. Only the provider and Muse subprocess are fixtures. */
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import { existsSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { Ledger } from '../packages/muse/budget/ledger.js'

const { chromium } = createRequire(new URL('../apps/web/package.json', import.meta.url))('playwright')
const root = resolve(import.meta.dirname, '..')
const scratch = mkdtempSync(join(tmpdir(), 'muse-verification-'))
const home = join(scratch, 'home')
const data = join(home, '.muse-harness')
const project = join(scratch, 'demo')
const documents = join(scratch, 'Documents')
const catalog = join(home, '.local', 'share', 'muse', 'model-catalog')
const patch = join(scratch, 'mock.patch.yml')
const target = process.env.MUSE_SCREENSHOTS
const requests = []
const errors = []
let host, browser, ledger
const mock = createServer(async (req, res) => {
  let raw = ''
  for await (const chunk of req) raw += chunk
  assert.equal(req.url, '/v1/responses')
  const body = JSON.parse(raw)
  // Do not log credentials, prompts or the launch URL.
  const tools = body.tools?.map((f) => f.name)
  const sdk = JSON.stringify([body.instructions, body.input])
  const bindings = Array.from(sdk.matchAll(/tools\.(\w+): \(args: /g), (match) => match[1])
  requests.push({ model: body.model, effort: body.reasoning?.effort, tools, bindings })
  const text = body.tools?.length
    ? '演示项目包含一份 README。可以从项目说明开始，再决定需要补充的测试。'
    : '了解演示项目'
  const id = 'msg_' + requests.length
  const item = {
    type: 'message',
    role: 'assistant',
    id,
    content: [{ type: 'output_text', text, annotations: [] }],
  }
  const frames = [
    { type: 'response.created', response: { id: 'resp_' + id } },
    { type: 'response.output_item.added', output_index: 0, item: { ...item, content: [] } },
    { type: 'response.output_text.delta', item_id: id, output_index: 0, content_index: 0, delta: text },
    { type: 'response.output_item.done', output_index: 0, item },
    {
      type: 'response.completed',
      response: {
        id: 'resp_' + id,
        status: 'completed',
        output: [item],
        usage: {
          input_tokens: 3200,
          input_tokens_details: { cached_tokens: 1000 },
          output_tokens: 150,
          total_tokens: 3350,
        },
      },
    },
  ]
  res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' })
  for (const f of frames) res.write('event: ' + f.type + '\ndata: ' + JSON.stringify(f) + '\n\n')
  res.end('data: [DONE]\n\n')
})

async function eventually(fn, title, ms = 30000) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    if (await fn()) return
    await wait(100)
  }
  throw new Error('Timed out: ' + title)
}
async function boot() {
  let log = ''
  host = spawn(
    process.execPath,
    [
      join(root, 'apps/cli/lib/bin.js'),
      'web',
      '--patch',
      patch,
      '--patch',
      join(root, 'apps/web/tests/pin-browse-picker.overlay.yml'),
      '--port',
      '0',
      '--no-open',
    ],
    {
      cwd: project,
      env: {
        HOME: home,
        USERPROFILE: home,
        XDG_CONFIG_HOME: join(home, '.config'),
        DSH_HOME: data,
        MUSE_HARNESS_HOME: data,
        PATH: process.env.PATH,
        LANG: 'zh_CN.UTF-8',
        MUSE_BIN: join(scratch, 'fixture-muse'),
        MUSE_NO_AUTO_UPDATE: '1',
        MUSE_FAKE_SERVE: '1',
        MUSE_FAKE_MODEL_ID: 'muse-ember-1.1',
        MUSE_FAKE_COST_USD: '0.0035',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  )
  for (const stream of [host.stdout, host.stderr])
    stream.on('data', (chunk) => {
      log += String(chunk)
    })
  const endpoint = () => log.match(/http:\/\/127\.0\.0\.1:\d+[^\s]*/)?.[0]
  await eventually(() => !!endpoint() || host.exitCode !== null, 'Harness startup', 60000)
  if (!endpoint()) throw new Error('Host exited before binding: ' + log.replace(/\?token=\S+/g, '').slice(-450))
  return endpoint()
}
async function stop() {
  if (!host || host.exitCode !== null || host.signalCode !== null) return
  const done = once(host, 'exit')
  host.kill('SIGTERM')
  const timer = setTimeout(() => host.kill('SIGKILL'), 10000)
  try {
    await done
  } finally {
    clearTimeout(timer)
  }
}

try {
  mock.listen(0, '127.0.0.1')
  await once(mock, 'listening')
  for (const dir of [catalog, project, data]) mkdirSync(dir, { recursive: true })
  if (target) mkdirSync(target, { recursive: true })
  writeFileSync(join(project, 'README.md'), 'Muse Harness demo\n')
  writeFileSync(
    join(catalog, 'model.json'),
    JSON.stringify({
      rows: [
        {
          model_id: 'muse-ember-1.1',
          is_default: true,
          context_limit: 1048576,
          output_limit: 524288,
          cost: { input: '0.07', cached: '0.002', output: '0.35' },
        },
      ],
    }),
  )
  writeFileSync(
    join(scratch, 'fixture-muse'),
    '#!/usr/bin/env node\nimport(' +
      JSON.stringify(new URL('../packages/muse/code/test/fake-muse-serve.mjs', import.meta.url).href) +
      ')\n',
    { mode: 0o700 },
  )
  writeFileSync(
    patch,
    `- id: workspace-controller
  config:
    documentsDirectory: ${JSON.stringify(documents)}
- id: llm-pi-ai
  config:
    providers:
      meta:
        baseURL: http://127.0.0.1:${mock.address().port}/v1
        apiKeyEnv: META_API_KEY
`,
  )
  const url = await boot()
  browser = await chromium.launch({
    headless: true,
    ...(process.env.MUSE_CHROMIUM ? { executablePath: process.env.MUSE_CHROMIUM } : {}),
  })
  const p = await browser.newPage({
    locale: 'zh-CN',
    colorScheme: 'light',
    reducedMotion: 'reduce',
    viewport: { width: 1360, height: 870 },
  })
  p.setDefaultTimeout(18000)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('response', (r) => {
    if (r.status() >= 500) errors.push('HTTP ' + r.status() + ' ' + new URL(r.url()).pathname)
  })
  const btn = (name) => p.getByRole('button', { name, exact: true }).first()
  const click = (name) => btn(name).click()
  const visible = (t) => p.getByText(t, { exact: true }).first().waitFor()
  const shot = async (name) => {
    if (!target) return
    await p.evaluate(() => document.fonts.ready)
    await wait(400)
    await p.screenshot({ path: join(target, name + '.png'), animations: 'disabled' })
  }
  const money = p.locator('[data-muse-budget]').first()
  const dialog = p.locator('.mh-budget[open]')
  const capInput = (scope) => scope.getByRole('textbox', { name: '上限（美元）', exact: true })
  const set = async (value) => {
    await money.click()
    await capInput(dialog).fill(value)
    await dialog.getByRole('button', { name: '保存上限' }).click()
    await dialog.getByText('已保存').waitFor()
    await p.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
  }
  const submit = async (text) => {
    await p.locator('[contenteditable=true]').first().fill(text)
    await click('发送消息')
  }
  try {
    await p.goto(url)
    await click('继续')
    await visible('连接 Muse')
    console.log('Meta credential editor presented')
    const key = p.locator('input[type=password]').first()
    await key.fill('local-test-fixture-only')
    await click('保存并继续')
    await key.waitFor({ state: 'hidden' })
    await money.waitFor()
    assert.ok(existsSync(join(documents, 'muse-harness', 'default-workspace')), 'isolated first-use workspace')
    assert.equal(existsSync(join(documents, 'deepseek-harness')), false)
    // Open the fixture through the real chooser, as on hosts without an XDG Documents folder.
    await click('添加工作区')
    const picker = p.getByRole('dialog', { name: '选择文件夹' })
    await picker.getByRole('button', { name: '编辑路径' }).click()
    const path = picker.getByRole('textbox', { name: '编辑路径' })
    await path.fill(project)
    await path.press('Enter')
    await picker.getByRole('button', { name: '编辑路径' }).waitFor()
    await picker.getByRole('button', { name: '打开', exact: true }).click()
    await picker.waitFor({ state: 'hidden' })
    await visible('demo')
    await p.locator('[data-composer-input][contenteditable=true]').first().waitFor()
    console.log('Independent workspace created and demo selected')
    await visible('Muse Ember 1.1')
    await visible('Max')
    assert.equal(await money.innerText(), '$10.00')
    await shot('home')
    await p.emulateMedia({ colorScheme: 'dark' })
    await shot('dark')
    await p.emulateMedia({ colorScheme: 'light' })
    await click('账号菜单')
    await p.getByText('设置', { exact: true }).last().click({ timeout: 3500 })
    await p.getByText('花费上限', { exact: true }).filter({ visible: true }).first().click({ timeout: 3500 })
    const inline = p.locator('.mh-settings')
    await capInput(inline).waitFor({ timeout: 3500 })
    await shot('settings')
    await capInput(inline).fill('15.67')
    await inline.locator('button[type=submit]').click()
    await p.keyboard.press('Escape')
    await eventually(async () => (await money.innerText()) === '$15.67', 'settings cap', 4000)
    await set('10')
    console.log('Settings and composer share the same budget')
    await p.keyboard.press('Escape')
    await money.click()
    await shot('budget')
    await p.keyboard.press('Escape')
    ledger = new Ledger(data)
    assert.equal(ledger.snapshot().capUsd, 10)
    await set('12.34')
    assert.equal(ledger.snapshot().capUsd, 12.34)
    await submit('请介绍这个演示项目，并给出检查建议。')
    await p
      .getByText(/演示项目包含一份/)
      .first()
      .waitFor()
    await eventually(() => requests.length >= 2 && ledger.snapshot().active === 0, 'main and title usage')
    const main = requests.find((r) => r.tools?.length)
    assert.equal(main.model, 'muse-ember-1.1')
    assert.equal(main.effort, 'max')
    assert.ok(main.tools.includes('run_code'), 'Agent mode must expose run_code')
    for (const tool of [
      'bash',
      'read',
      'subagent',
      'muse_open',
      'muse_prompt',
      'muse_interrupt',
      'muse_read',
      'muse_status',
    ])
      assert.ok(main.bindings.includes(tool), 'Missing run_code binding for ' + tool)
    console.log('Ember Max and ' + main.bindings.length + ' run_code bindings verified on the Responses request')
    assert.equal(ledger.snapshot().spentUsd, 0.000417)
    assert.equal(ledger.snapshot().calls, 2)
    await click('Muse')
    await p.locator('.mc-root textarea').first().waitFor()
    const msp = await p.evaluate(async () => {
      const state = await fetch('/plugins/dsh-muse-code/state').then((r) => r.json())
      const s = state.snapshot || state
      return { model: s.session?.modelId, requested: s.modelIdPref, effort: s.effort }
    })
    assert.deepEqual(msp, { model: 'muse-ember-1.1', requested: 'muse-ember-1.1', effort: 'max' })
    await p.locator('.mc-root textarea').first().fill('阅读演示项目。')
    await click('发送')
    await eventually(
      () => ledger.snapshot().active === 0 && ledger.snapshot().spentUsd === 0.003917,
      'shared MSP charge',
    )
    await shot('companion')
    await click('Muse')
    await p.locator('.mc-root textarea').first().waitFor({ state: 'hidden' })
    await set('0')
    const count = requests.length
    await submit('测试预算暂停。')
    const refusal = p.getByRole('status').filter({ hasText: '本地预算已拦截这次请求' })
    await refusal.getByText('本地预算已拦截这次请求，请在「花费上限」中检查额度和模型费率').waitFor()
    await refusal.getByRole('button', { name: '详情' }).click()
    await refusal.getByText('MUSE_BUDGET', { exact: true }).waitFor()
    await refusal.getByText(/已达到 Muse Harness 花费上限/).waitFor()
    await shot('paused')
    assert.equal(requests.length, count)
    console.log('Zero-dollar pause intercepted further calls')
    await set('27.45')
    await submit('测试恢复预算。')
    await eventually(() => requests.length > count && ledger.snapshot().active === 0, 'request after resume')
    await p.getByText(/演示项目包含一份/).nth(1).waitFor()
    await p.reload()
    await money.waitFor()
    await eventually(async () => (await money.innerText()) === '$27.45', 'cap after refresh')
    await money.click()
    await dialog.getByText('关闭上限', { exact: true }).click()
    await dialog.getByText('取消', { exact: true }).click()
    assert.equal(ledger.snapshot().capUsd, 27.45)
    await dialog.getByText('关闭上限', { exact: true }).click()
    await dialog.getByText('确认', { exact: true }).click()
    await eventually(() => ledger.snapshot().capUsd === null, 'explicit uncapped option')
    await p.keyboard.press('Escape')
    await set('10')
    await p.emulateMedia({ colorScheme: 'dark' })
    await money.click()
    for (const width of [1440, 1024, 768, 390, 320]) {
      await p.setViewportSize({ width, height: 740 })
      const b = await dialog.boundingBox()
      assert.ok(b && b.x >= 0 && b.x + b.width <= width && b.height <= 740, 'budget viewport ' + width)
      assert.ok(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth + 1), 'overflow ' + width)
      if (width === 390) await shot('compact')
    }
    assert.deepEqual(errors, [])
    console.log('Budget adjustment, persistence, opt-out and 5 viewport checks passed')
  } catch (error) {
    if (target) await shot('debug')
    console.error(
      (await p.locator('body').innerText({ timeout: 1800 })).slice(-510).replace(/https?:\/\/\S+/g, '[host]'),
    )
    throw error
  }
} finally {
  await browser?.close()
  await stop()
  mock.closeAllConnections()
  mock.close()
  ledger?.close()
  rmSync(scratch, { recursive: true, force: true, maxRetries: 4 })
}
