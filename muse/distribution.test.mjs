import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  localUnsignedPackageEnvironment,
  validateDesktopPackageEnvironment,
} from '../apps/desktop/scripts/desktop-package-environment.mjs'
import { unpackedDesktopPaths } from '../apps/desktop/scripts/desktop-build-paths.mjs'

for (const [name, platform, arch] of [
  ['win-x64', 'win32', 'x64'],
  ['mac-arm64', 'darwin', 'arm64'],
  ['mac-x64', 'darwin', 'x64'],
  ['linux-x64', 'linux', 'x64'],
]) {
  test('independent ' + name + ' build needs no official download credentials', () => {
    const env = localUnsignedPackageEnvironment({
      DSH_DESKTOP_APP_ID: 'com.example.other',
      DOWNLOAD_PROD_ORIGIN: 'https://example.invalid',
      DSH_DESKTOP_AUTO_UPDATE_ENV: 'production',
    })
    validateDesktopPackageEnvironment(env, { name, platform, arch }, { unsigned: true })
    assert.equal(env.DSH_DESKTOP_APP_ID, 'io.github.felixjiashengfu.museharness')
    assert.equal(env.DOWNLOAD_PROD_ORIGIN, undefined)
    assert.match(unpackedDesktopPaths('out', name).executable, /muse[ -]harness/i)
  })
}
