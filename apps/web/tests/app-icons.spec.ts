/** Committed install icon dimensions and the generator's SVG crop and safe-zone scale. */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  APP_ICON_VARIANTS, ICON_OUTPUT_DIRECTORY, MASKABLE_ARTWORK_SCALE, TILE_SOURCE,
  maskableDocument, roundedDocument, tileDocument,
} from '../scripts/render-app-icons.ts'
import { pngSize } from './png-size.ts'

describe('web install icons', () => {
  it('ships every declared variant at its declared edge', async () => {
    for (const variant of APP_ICON_VARIANTS) {
      expect(pngSize(await readFile(join(ICON_OUTPUT_DIRECTORY, variant.file))))
        .toEqual([variant.size, variant.size])
    }
  })

  it('keeps the entire sky gradient and scales only the M for maskable launchers', async () => {
    const source = await readFile(TILE_SOURCE, 'utf8')
    const tile = tileDocument(source)
    const maskable = maskableDocument(source)
    expect(tile).toContain('viewBox="0 0 1024 1024"')
    expect(tile).toContain('<rect width="100" height="100" fill="url(#sky)"/>')
    expect(tile).toContain('<g id="tray-glyph">')
    expect(tile).toContain('stop-color="#38BDF8"')
    expect(tile).toContain(source.match(/<path\b[^>]*>/u)![0])
    expect(tile).toContain(source.match(/<defs>[\s\S]*<\/defs>/u)![0])
    expect(maskable).toEqual(tile.replace('<g id="tray-glyph">',
      `<g id="tray-glyph" transform="translate(50 50) scale(${MASKABLE_ARTWORK_SCALE}) translate(-50 -50)">`))
  })

  it('rounds the full tile using the desktop radius without shrinking the glyph', async () => {
    const source = await readFile(TILE_SOURCE, 'utf8')
    const rounded = roundedDocument(source)
    const macos = await readFile(new URL('../../desktop/resources/icon-macos.svg', import.meta.url), 'utf8')
    const primary = await readFile(new URL('../../../muse/mark.svg', import.meta.url), 'utf8')
    expect(source).toBe(macos)
    expect(source).toBe(primary)
    const radius = macos.match(/<rect\b[^>]*\brx="([^"]+)"/u)![1]
    expect(rounded).toContain(`<rect width="100" height="100" rx="${radius}" fill="url(#sky)"/>`)
    expect(rounded).not.toContain(`scale(${MASKABLE_ARTWORK_SCALE})`)
    expect(rounded.slice(rounded.indexOf('<g id="tray-glyph">'))).toBe(source.slice(source.indexOf('<g id="tray-glyph">')))
  })

  it('targets the sky background when another group precedes it', async () => {
    const source = await readFile(TILE_SOURCE, 'utf8')
    const preceding = '<g><rect width="1" height="1"/></g>'
    const rounded = roundedDocument(source.replace('<rect ', preceding + '<rect '))
    expect(rounded).toContain(preceding + '<rect width="100" height="100" rx="26" fill="url(#sky)"/>')
  })

  it('preserves attributes on the source definitions', async () => {
    const source = await readFile(TILE_SOURCE, 'utf8')
    expect(roundedDocument(source.replace('<defs>', '<defs id="tile-definitions">')))
      .toContain('<defs id="tile-definitions"><linearGradient id="sky"')
  })

  it('rejects a source without the sky gradient or artwork', async () => {
    const source = await readFile(TILE_SOURCE, 'utf8')
    expect(() => roundedDocument(source.replace(/<defs>[\s\S]*<\/defs>/u, ''))).toThrow(/no sky gradient/)
    expect(() => maskableDocument(source.replace('id="tray-glyph"', 'id="other"'))).toThrow(/no artwork group/)
  })

  it('rejects non-PNG bytes and incomplete image headers', () => {
    expect(() => pngSize(Buffer.from('<svg/>'))).toThrow(/PNG IHDR/)
    expect(() => pngSize(Buffer.alloc(33))).toThrow(/PNG IHDR/)
  })

  it('fails loudly on a source without the tile it transforms', () => {
    expect(() => tileDocument('')).toThrow(/no root element/)
    expect(() => tileDocument('<svg></svg>')).toThrow(/no sky tile/)
  })
})
