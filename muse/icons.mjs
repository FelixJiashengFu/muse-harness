/** Render the application mark for web manifests, Electron and the system tray. */
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const require = createRequire(new URL('../apps/desktop/package.json', import.meta.url))
const sharp = require('sharp')
const root = fileURLToPath(new URL('../', import.meta.url))
const svg = readFileSync(root + 'muse/mark.svg')
for (const f of [
  'apps/web/public/favicon',
  'apps/web/public/favicon-dark',
  'apps/desktop/resources/icon',
  'apps/desktop/resources/icon-windows',
  'apps/desktop/resources/icon-macos',
  'apps/desktop/renderer/assets/welcome-brand',
  'packages/muse/code/icon',
])
  writeFileSync(root + f + '.svg', svg)
// Share the platform-specific crop rules with the web and tray build scripts.
for (const script of ['apps/web/scripts/render-app-icons.ts', 'apps/desktop/scripts/render-tray-icon.ts']) {
  execFileSync(process.execPath, [require.resolve('tsx/cli'), root + script], { cwd: root, stdio: 'inherit' })
}
for (const name of ['icon', 'icon-macos', 'icon-windows']) {
  const pic =
    name === 'icon-macos'
      ? sharp(svg).resize(848).extend({ top: 88, bottom: 88, left: 88, right: 88, background: '#00000000' })
      : sharp(svg)
  await pic.png().toFile(root + 'apps/desktop/resources/' + name + '.png')
}
// Optional NSIS art must also identify the independent app on HiDPI displays.
const assets = root + 'apps/desktop/installer/assets/'
for (const mode of ['light', 'dark']) {
  for (const scale of [1, 2]) {
    const suffix = (mode === 'dark' ? '-dark' : '') + (scale === 2 ? '-2x' : '')
    const wordmark = Buffer.from(
      `<svg width="${600 * scale}" height="${196 * scale}" viewBox="0 0 600 196" xmlns="http://www.w3.org/2000/svg"><text x="327" y="111" font-size="39" font-weight="bold" text-anchor="middle" fill="${mode === 'dark' ? '#f4faff' : '#102a42'}" font-family="Arial, sans-serif">Muse Harness</text></svg>`,
    )
    await sharp(wordmark)
      .composite([
        {
          input: await sharp(svg)
            .resize(60 * scale)
            .png()
            .toBuffer(),
          top: 68 * scale,
          left: 121 * scale,
        },
      ])
      .png()
      .toFile(assets + 'brand' + suffix + '.png')
  }
}
await sharp({ create: { width: 164, height: 314, channels: 4, background: '#e5f6ff' } })
  .composite([{ input: await sharp(svg).resize(84).png().toBuffer(), top: 44, left: 40 }])
  .png()
  .toFile(assets + 'uninstaller-sidebar.png')
