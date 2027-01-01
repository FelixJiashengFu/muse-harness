/** Check the packaged Computer Use switch in a temporary profile without granting permissions or sending prompts. */
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import assert from 'node:assert/strict'
import { verifyMuseComputerUse } from '../scripts/cua-helper/muse.ts'

const { _electron } = createRequire(new URL('../apps/web/package.json', import.meta.url))('playwright')
if (process.platform !== 'darwin' || !process.argv[2]) {
  throw new Error('Use node muse/verify-macos.mjs "/path/to/Muse Harness.app" on macOS')
}
const bundle = resolve(process.argv[2])
const arch = process.argv[3] ?? process.arch
if (arch !== 'x64' && arch !== 'arm64') throw new Error('Unsupported architecture')
verifyMuseComputerUse(join(bundle, 'Contents/Resources/app.asar.unpacked/dsh'), arch)
// Electron canonicalizes /var/folders to /private/var/folders on macOS.
const home = realpathSync(mkdtempSync(join(tmpdir(), 'muse-opt-in-')))
const data = join(home, 'data')
const profile = join(data, 'profiles', 'desktop')
const documents = join(home, 'Documents')
const userData = join(home, 'electron')
const env = {
  HOME: home, USERPROFILE: home, XDG_CONFIG_HOME: join(home, '.config'), TMPDIR: home,
  MUSE_HARNESS_HOME: data, DSH_HOME: data, LANG: 'zh_CN.UTF-8', PATH: process.env.PATH,
  META_API_KEY: 'offline-check-only', MUSE_NO_AUTO_UPDATE: '1',
}

async function checkSwitch(phase) {
  const app = await _electron.launch({
    executablePath: join(bundle, 'Contents/MacOS/Muse Harness'),
    cwd: home, env, args: ['--user-data-dir=' + userData, '--lang=zh-CN'], timeout: 90000,
  })
  try {
    const path = await app.evaluate(({ app }) => app.getPath('userData'))
    assert.equal(path, userData)
    const navigation = window => window.getByRole('navigation', { name: '全局面板' })
    const candidate = async window => {
      await navigation(window).waitFor({ timeout: 60000 })
      return window
    }
    const initial = app.windows()
    const page = await Promise.any([
      ...initial.map(candidate),
      app.waitForEvent('window', { timeout: 60000 }).then(candidate),
    ])
    page.setDefaultTimeout(45000)
    await navigation(page).getByRole('button', { name: '插件', exact: true }).click()
    const plugins = page.locator('[data-plugin-panel]')
    const card = plugins.locator('[data-mine-group="builtin"] [data-plugin-item="ui-cua"]')
    await card.getByRole('button', { name: '自动电脑操作', exact: true }).click()
    const detail = plugins.locator('[data-plugin-item-detail="ui-cua"]')
    const toggle = detail.getByRole('switch', { name: '启用自动电脑操作', exact: true })
    const checked = on => toggle.and(page.locator('[aria-checked="' + String(on) + '"]'))
    const error = detail.getByRole('alert')
    await checked(phase === 'disable').waitFor()
    if (phase === 'confirm') return
    if (phase === 'disable') {
      const input = detail.getByRole('switch', { name: '允许请求使用系统鼠标和键盘', exact: true })
      await input.and(page.locator('[aria-checked="false"]')).waitFor()
    }
    await toggle.click()
    await checked(phase === 'enable').or(error).first().waitFor()
    assert.equal(await error.count(), 0, 'Computer Use preference did not save')
    if (phase === 'enable') {
      const setup = page.getByRole('dialog', { name: '配置自动电脑操作' })
      // An already-authorized test machine has no prompt. No button in this
      // script opens System Settings, grants access or performs computer actions.
      const later = setup.getByRole('button', { name: '稍后', exact: true })
      if (await later.waitFor({ timeout: 12000 }).then(() => true, () => false)) {
        assert.doesNotMatch(await setup.innerText(), /暂时无法检查/)
        await later.click()
      }
    }
    await checked(phase === 'enable').waitFor()
  } finally {
    await app.close().catch(() => app.process().kill('SIGTERM'))
  }
}

try {
  mkdirSync(profile, { recursive: true })
  writeFileSync(join(profile, 'cordis.patch.yml'),
    '- id: workspace-controller\n  config:\n    documentsDirectory: ' + JSON.stringify(documents) + '\n')
  for (const phase of ['enable', 'disable', 'confirm']) await checkSwitch(phase)
  console.log('PASS packaged Computer Use activation, persistence across launches and deactivation')
} finally {
  rmSync(home, { recursive: true, force: true, maxRetries: 5 })
}
