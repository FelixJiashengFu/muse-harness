/** Native Computer Use payload for the independent macOS desktop application. */
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { readCuaApplication } from './payload.ts'

type Arch = 'arm64' | 'x64'

function providerPath(root: string): string {
  return join(root, 'node_modules', '@deepseek-ai', 'dsh-cua-macos')
}

function payloadPath(root: string, arch: Arch): string {
  return join(providerPath(root), 'native', 'bin', `darwin-${arch}`)
}

/**
 * Validate the generation selected by the provider at its actual on-disk path.
 * @param root - Materialized dsh directory, outside ASAR.
 * @param arch - CPU of the target Electron binary.
 * @returns The verified application directory.
 */
export function verifyMuseComputerUse(root: string, arch: Arch): string {
  const directory = payloadPath(root, arch)
  if (!existsSync(join(directory, 'current.json'))) {
    throw new Error(`Muse Computer Use is missing its application receipt for ${arch} in ${directory}`)
  }
  const { application } = readCuaApplication(directory)
  const info = join(application, 'Contents', 'Info.plist')
  const identifier = execFileSync('/usr/libexec/PlistBuddy', ['-c', 'Print :CFBundleIdentifier', info], { encoding: 'utf8' }).trim()
  if (identifier !== 'io.github.felixjiashengfu.museharness.computer-use') {
    throw new Error(`Unexpected Muse Computer Use bundle identifier ${identifier}`)
  }
  for (const file of ['Contents/MacOS/dsh-cua-native', 'Contents/Helpers/dsh-app-cast-helper']) {
    execFileSync('/usr/bin/lipo', ['-verify_arch', arch === 'x64' ? 'x86_64' : 'arm64', join(application, file)])
  }
  execFileSync('/usr/bin/codesign', ['--verify', '--strict', '--deep', application])
  return application
}

/**
 * Stage a fresh ad-hoc signed helper in a disposable community build directory.
 * The separate signed release pipeline continues to verify its own notarized input.
 * @param root - This build's materialized runtime, before manifest calculation.
 * @param arch - Target Electron architecture.
 */
export function stageMuseComputerUse(root: string, arch: Arch): void {
  if (!existsSync(join(providerPath(root), 'package.json'))) throw new Error('macOS Computer Use provider missing')
  const scratch = mkdtempSync(join(tmpdir(), 'muse-computer-use-'))
  try {
    const output = join(scratch, 'payload')
    const source = resolve(import.meta.dirname, '../../packages/computer-use/cua-macos/native/build_app.py')
    execFileSync('/usr/bin/xcrun', [
      'python3', source, '--variant', 'release', '--identity', '-',
      '--arch', arch === 'x64' ? 'x86_64' : 'arm64',
      ...(process.env.MUSE_CUA_SWIFT_DRIVER ? ['--swift-driver', process.env.MUSE_CUA_SWIFT_DRIVER] : []),
      '--scratch-path', process.env.MUSE_CUA_SWIFT_SCRATCH || join(scratch, 'swift'), '--output-directory', output,
    ], { stdio: 'inherit' })
    readCuaApplication(output)
    const destination = payloadPath(root, arch)
    mkdirSync(dirname(destination), { recursive: true })
    // Never merge generation receipts. A checkout may already contain a local native build.
    rmSync(destination, { recursive: true, force: true })
    cpSync(output, destination, { recursive: true })
    verifyMuseComputerUse(root, arch)
  } finally {
    rmSync(scratch, { recursive: true, force: true })
  }
}
