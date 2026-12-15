/** Generate the macOS helper icon from the Muse Harness sky-blue mark. */
import { execFileSync } from 'node:child_process'
import { mkdtemp, mkdir, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

async function main() {
  const root = dirname(fileURLToPath(import.meta.url))
  const scratch = await mkdtemp(join(tmpdir(), 'dsh-cua-icon-'))
  try {
    const iconset = join(scratch, 'DSHComputerUse.iconset')
    await mkdir(iconset)
    const source = await readFile(join(root, '../../../../muse/mark.svg'))
    for (const points of [16, 32, 128, 256, 512]) {
      for (const scale of [1, 2]) {
        const pixels = points * scale
        await sharp(source).resize(pixels, pixels).png()
          .toFile(join(iconset, `icon_${points}x${points}${scale === 2 ? '@2x' : ''}.png`))
      }
    }
    execFileSync('/usr/bin/iconutil', ['--convert', 'icns', '--output', join(root, 'DSHComputerUse.icns'), iconset], { stdio: 'inherit' })
  } finally { await rm(scratch, { recursive: true, force: true }) }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
