import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const src = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
test('the desktop product, URL protocol and userData identity cannot replace the upstream app', () => {
  const build = src('apps/desktop/scripts/electron-builder-config.mjs')
  assert.match(build, /productName: 'Muse Harness'/)
  assert.match(build, /schemes: \['muse-harness'\]/)
  assert.match(
    src('apps/desktop/scripts/desktop-package-environment.mjs'),
    /io.github.felixjiashengfu.museharness/,
  )
  assert.match(src('apps/desktop/src/main.ts'), /await enterWorkspace\(\)/)
  assert.match(src('apps/web/public/manifest.webmanifest'), /"name": "Muse Harness"/)
})
test('the startup key field is for Meta and native subscriber credentials remain separate', () => {
  assert.ok(src('packages/bundle/base/cordis.patch.yml').includes('apiKeyEnv: META_API_KEY'))
  assert.ok(
    src('packages/client/ui-settings-models/src/client/DeepSeekOnboardingDialog.tsx').includes("'meta'"),
  )
  assert.ok(src('packages/bundle/web-app/cordis.patch.yml').includes('enabled: false'))
})
test('Web, desktop, companion, hero and tray all use the sky blue mark', () => {
  for (const path of [
    'muse/mark.svg',
    'apps/desktop/resources/icon.svg',
    'apps/desktop/resources/icon-macos.svg',
    'apps/desktop/resources/icon-windows.svg',
    'apps/desktop/renderer/assets/welcome-brand.svg',
    'apps/web/public/favicon.svg',
    'apps/web/public/favicon-dark.svg',
    'packages/muse/code/icon.svg',
    'packages/client/ui-brand-official/src/client/Brand.tsx',
  ]) {
    assert.ok(src(path).includes('#38BDF8'), path)
  }
})
test('runtime metadata owns its Electron user profile, independently of npm package scopes', () => {
  const cfg = src('apps/desktop/scripts/electron-builder-config.mjs')
  assert.ok(/extraMetadata:\s*\{\s*name: 'muse-harness',\s*productName: 'Muse Harness'/.test(cfg))
})
test('Windows owns its own shell registration and uninstall data root', () => {
  const uninstaller = src('apps/desktop/installer/uninstall.nsh')
  assert.ok(uninstaller.includes('Software\\MuseHarness\\Command'))
  assert.ok(uninstaller.includes('Classes\\muse-harness'))
  assert.ok(src('apps/desktop/scripts/command-path.ps1').includes('Software\\MuseHarness\\Command'))
  assert.ok(src('apps/desktop/installer/uninstall-data.h').includes('~/.muse-harness'))
  assert.ok(!uninstaller.includes('ReadEnvStr $UnHome DSH_HOME'))
})
