/** Build a portable archive of the complete unpacked Electron distribution for this host. */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  createReadStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { unpackedDesktopPaths, desktopTargetBuildPaths } from '../apps/desktop/scripts/desktop-build-paths.mjs'

const platform = process.platform
const target = { win32: 'win', linux: 'linux', darwin: 'mac' }[platform] + '-' + process.arch
const version = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version
const source = desktopTargetBuildPaths(target).unsignedArtifacts
const { executable, resources } = unpackedDesktopPaths(source, target)
const cli = join(resources, 'runtime', 'cli', 'bin', platform === 'win32' ? 'muse-harness.cmd' : 'muse-harness')
for (const f of [cli, executable, join(resources, 'app.asar')])
  if (!existsSync(f)) throw new Error('Missing ' + f)
const out = resolve('dist-muse')
mkdirSync(out, { recursive: true })
const dest = join(out, 'Muse-Harness-v' + version + '-' + target + (platform === 'linux' ? '.tar.gz' : '.zip'))
if (existsSync(dest)) throw new Error('Archive already exists at ' + dest)
const scratch = mkdtempSync(join(tmpdir(), 'mh-package-'))
try {
  const env = {
    ...process.env,
    HOME: scratch,
    USERPROFILE: scratch,
    DSH_HOME: scratch,
    MUSE_HARNESS_HOME: scratch,
  }
  const args = [
    '--expose-internals',
    join(resources, 'app.asar', 'dsh', 'node_modules', '@deepseek-ai', 'dsh-desktop-host', 'lib', 'cli.js'),
  ]
  const run = (argv) =>
    execFileSync(executable, [...args, ...argv], {
      env: { ...env, ELECTRON_RUN_AS_NODE: '1' },
      cwd: scratch,
      encoding: 'utf8',
      timeout: 120000,
      maxBuffer: 8 * 1024 * 1024,
    })
  if (!run(['--version']).includes(version)) throw new Error('Packaged CLI version mismatch')
  const profile = run(['web', '--dump-config'])
  for (const field of [
    'provider: meta',
    'model: muse-ember-1.1',
    'reasoningEffort: max',
    'id: muse-budget',
    'id: muse-code',
  ])
    if (!profile.includes(field)) throw new Error('Packaged profile is missing ' + field)
  if (platform === 'darwin') {
    const { verifyMuseComputerUse } = await import('../scripts/cua-helper/muse.ts')
    verifyMuseComputerUse(join(resources, 'app.asar.unpacked', 'dsh'), process.arch)
    console.log('Verified unpacked Muse Computer Use helper, app identity, architecture and signature')
    const app = resolve(resources, '../..')
    execFileSync('codesign', ['--verify', '--deep', '--strict', app], { stdio: 'inherit' })
    execFileSync('ditto', ['-c', '-k', '--sequesterRsrc', '--keepParent', app, dest], { stdio: 'inherit' })
    execFileSync('unzip', ['-tq', dest], { stdio: 'inherit' })
  } else if (platform === 'linux') {
    execFileSync(
      'tar',
      ['-czf', dest, '--transform=flags=r;s,^linux-unpacked,Muse-Harness,', 'linux-unpacked'],
      { cwd: source, stdio: 'inherit' },
    )
    execFileSync('gzip', ['-t', dest], { stdio: 'inherit' })
  } else {
    execFileSync('7z', ['a', '-tzip', '-mx=5', '-bso0', dest, '.'], {
      cwd: join(source, 'win-unpacked'),
      stdio: 'inherit',
    })
    execFileSync('7z', ['t', '-bso0', dest], { stdio: 'inherit' })
  }
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(dest)) hash.update(chunk)
  const line = hash.digest('hex') + '  ' + dest.slice(out.length + 1) + '\n'
  writeFileSync(dest + '.sha256', line)
  console.log('Verified packaged CLI, Muse profile, archive and SHA-256\n' + line.trim())
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
