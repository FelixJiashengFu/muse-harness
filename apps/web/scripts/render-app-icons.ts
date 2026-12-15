/**
 * Build web installation images from the Muse Harness desktop mark. Generic
 * launchers get a rounded tile. Apple and maskable launchers require a fully
 * opaque square. Only the M is inset for circular launcher masks.
 *
 * Run `pnpm --dir apps/web run render:app-icons` to regenerate the PNG files.
 * @module render-app-icons
 */
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { assertNever } from '@deepseek-ai/dsh-util-values'

/** The master mark uses a 100-unit artwork grid inside a 1024-unit canvas. */
export const TILE_SOURCE = fileURLToPath(new URL('../../desktop/resources/icon.svg', import.meta.url))

/** Directory the generated PNGs are committed to. */
export const ICON_OUTPUT_DIRECTORY = fileURLToPath(new URL('../public/', import.meta.url))

/** Tile edge in source units; every render density is expressed against it. */
const TILE_EDGE = 1024

/** Density at which the source's own 1:1 scale renders. */
const SOURCE_DENSITY = 72

/** Samples per output pixel along each axis before reduction. */
const RENDER_SCALE = 4

/** Fits the white M inside the 40% radius retained by maskable launchers. */
export const MASKABLE_ARTWORK_SCALE = 0.82

/** Radius a platform mask guarantees, as a fraction of the icon edge. */
export const MASKABLE_SAFE_RADIUS_RATIO = 0.4

const SKY_RECT = /<rect\b[^>]*\bfill="url\(#sky\)"[^>]*\/>/u
const ARTWORK = '<g id="tray-glyph">'

/** One committed install icon: the manifest or link member it serves and its edge in pixels. */
export interface AppIconVariant {
  /** File name inside `public/`. */
  readonly file: string
  /** Square edge in pixels. */
  readonly size: number
  /** Target rendering; `tile` is an opaque square for system masking. */
  readonly kind: 'rounded' | 'tile' | 'maskable'
}

/**
 * Install icons the Web application ships. Chrome requires the 192px and 512px
 * raster pair to offer installation. Platforms that apply their own masks
 * receive a separate opaque maskable icon; Safari prefers the linked Apple touch icon.
 */
export const APP_ICON_VARIANTS: readonly AppIconVariant[] = [
  { file: 'icon-192.png', size: 192, kind: 'rounded' },
  { file: 'icon-512.png', size: 512, kind: 'rounded' },
  { file: 'icon-maskable-512.png', size: 512, kind: 'maskable' },
  { file: 'apple-touch-icon.png', size: 180, kind: 'tile' },
]

/**
 * Extend the desktop tile to the canvas edge without changing the glyph
 * geometry or gradient. Keep unrelated groups and definitions intact.
 */
function background(source: string, rounded: boolean): string {
  if (!/^<svg\b/u.test(source.trimStart())) throw new Error('app icons: the tile source has no root element')
  const tile = SKY_RECT.exec(source)?.[0]
  if (!tile) throw new Error('app icons: the tile source has no sky tile')
  if (!source.includes(ARTWORK)) throw new Error('app icons: the tile source has no artwork group')
  if (!/<linearGradient\b[^>]*\bid="sky"/u.test(source)) throw new Error('app icons: the tile source has no sky gradient')
  const radius = /\brx="([0-9.]+)"/u.exec(tile)?.[1]
  if (!radius) throw new Error('app icons: the desktop tile has no corner radius')
  const corners = rounded ? ` rx="${radius}"` : ''
  return source.replace(SKY_RECT, `<rect width="100" height="100"${corners} fill="url(#sky)"/>`)
}

/** Opaque edge-to-edge Apple icon. */
export function tileDocument(source: string): string {
  return background(source, false)
}

/** Generic installation tile with rounded corners and full-size artwork. */
export function roundedDocument(source: string): string {
  return background(source, true)
}

/** Opaque background with only the M scaled about the centre of its design grid. */
export function maskableDocument(source: string): string {
  return tileDocument(source).replace(ARTWORK,
    `<g id="tray-glyph" transform="translate(50 50) scale(${MASKABLE_ARTWORK_SCALE}) translate(-50 -50)">`)
}

/**
 * Rasterize one rewritten document at a square edge.
 * @param document - output of {@link tileDocument}, {@link roundedDocument} or {@link maskableDocument}.
 * @param size - square edge in pixels.
 * @returns the PNG bytes.
 */
async function renderPng(document: string, size: number): Promise<Buffer> {
  const { default: sharp } = await import('sharp')
  const renderSize = Math.max(TILE_EDGE, size * RENDER_SCALE)
  // A separate raster preserves the source's filters at full resolution and
  // prevents SVG resize optimizations from bypassing the downsampling step.
  const raster = await sharp(Buffer.from(document), { density: SOURCE_DENSITY * renderSize / TILE_EDGE })
    .png()
    .toBuffer()
  return sharp(raster)
    .resize(size, size, { kernel: 'lanczos3' })
    .png()
    .toBuffer()
}

function documentForVariant(source: string, kind: AppIconVariant['kind']): string {
  switch (kind) {
    case 'rounded': return roundedDocument(source)
    case 'tile': return tileDocument(source)
    case 'maskable': return maskableDocument(source)
    default: return assertNever(kind)
  }
}

/**
 * Render every install icon from the tile source.
 * @param source - complete `icon.svg` document.
 * @returns one PNG per {@link APP_ICON_VARIANTS} entry, in declaration order.
 */
export async function renderAppIcons(source: string): Promise<readonly { variant: AppIconVariant; png: Buffer }[]> {
  return Promise.all(APP_ICON_VARIANTS.map(async variant => ({
    variant,
    png: await renderPng(
      documentForVariant(source, variant.kind),
      variant.size,
    ),
  })))
}

async function main(): Promise<void> {
  const icons = await renderAppIcons(await readFile(TILE_SOURCE, 'utf8'))
  await Promise.all(icons.map(async ({ variant, png }) => {
    await writeFile(resolve(ICON_OUTPUT_DIRECTORY, variant.file), png)
  }))
  console.info(`app icons: wrote ${icons.map(icon => icon.variant.file).join(', ')} to ${ICON_OUTPUT_DIRECTORY}`)
}

if (process.argv[1] !== undefined && import.meta.filename === resolve(process.argv[1])) await main()
