/** Render the application mark for web manifests, Electron and the system tray. */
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
for (const [name, size] of [
  ['icon-192', 192],
  ['icon-512', 512],
  ['apple-touch-icon', 180],
  ['icon-maskable-512', 512],
]) {
  let pic = sharp(svg).resize(size)
  if (name.includes('maskable'))
    pic = sharp(svg)
      .resize(384)
      .extend({ top: 64, bottom: 64, left: 64, right: 64, background: '#38BDF8' })
      .flatten({ background: '#38BDF8' })
  await pic.png().toFile(root + 'apps/web/public/' + name + '.png')
}
for (const name of ['icon', 'icon-macos', 'icon-windows']) {
  const pic =
    name === 'icon-macos'
      ? sharp(svg).resize(848).extend({ top: 88, bottom: 88, left: 88, right: 88, background: '#00000000' })
      : sharp(svg)
  await pic.png().toFile(root + 'apps/desktop/resources/' + name + '.png')
}
