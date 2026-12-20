/**
 * Read-only environment and configuration diagnostics for `dsh doctor`.
 * @module @deepseek-ai/dsh/doctor
 */

import { spawnSync } from 'node:child_process'
import { accessSync, constants, existsSync, readFileSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, dirname, join } from 'node:path'
import { Command, CommanderError } from 'commander'
import { resolveDshHome } from '@deepseek-ai/dsh-home-paths'
import { Ledger } from '@deepseek-ai/dsh-muse-budget/ledger'

/** Options for {@link runDoctor}. */
export interface DoctorCliOptions {
  /** Application version string shown in diagnostics. */
  version?: string
  /** Override stdout writer for tests. */
  stdout?: (chunk: string) => void
  /** Override stderr writer for tests. */
  stderr?: (chunk: string) => void
  /** Environment mapping used for credential and CLI discovery. */
  env?: Record<string, string | undefined>
  /** Override platform for tests. */
  platform?: NodeJS.Platform
}

/** Result of one read-only diagnostic check. */
export interface DoctorCheck {
  id: string
  label: string
  status: 'ok' | 'warn' | 'fail'
  detail: string
}

function checkNodeRuntime(version: string, platform: NodeJS.Platform): DoctorCheck {
  const [majorText, minorText, patchText] = process.versions.node.split('.')
  const major = Number(majorText ?? 0)
  const minor = Number(minorText ?? 0)
  const patch = Number(patchText ?? 0)
  const meetsFloor = major > 24 || (major === 24 && (minor > 22 || (minor === 22 && patch >= 3)))
  return {
    id: 'runtime',
    label: 'Node.js runtime',
    status: meetsFloor ? 'ok' : 'warn',
    detail: `Node ${process.version} on ${platform}-${process.arch} (Muse Harness ${version})`,
  }
}

function checkHomeDirectory(home: string): DoctorCheck {
  if (!existsSync(home)) {
    const parent = dirname(home)
    let parentWritable = false
    try {
      accessSync(parent, constants.W_OK)
      parentWritable = true
    } catch {
      parentWritable = false
    }
    return {
      id: 'home',
      label: 'Data home',
      status: parentWritable ? 'ok' : 'warn',
      detail: `${home} (not initialized yet; parent is ${parentWritable ? 'writable' : 'not writable'})`,
    }
  }
  try {
    const info = statSync(home)
    if (!info.isDirectory()) {
      return { id: 'home', label: 'Data home', status: 'fail', detail: `${home} exists but is not a directory` }
    }
    accessSync(home, constants.R_OK | constants.W_OK)
    return { id: 'home', label: 'Data home', status: 'ok', detail: `${home} (readable & writable)` }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return { id: 'home', label: 'Data home', status: 'fail', detail: `${home} is inaccessible: ${message}` }
  }
}

function checkLedger(home: string): DoctorCheck {
  const ledgerFile = join(home, 'muse-spend.sqlite')
  if (!existsSync(ledgerFile)) {
    return {
      id: 'ledger',
      label: 'Spending ledger',
      status: 'ok',
      detail: `${ledgerFile} (not initialized yet; $10.00 default cap applies on first request)`,
    }
  }
  let ledger: Ledger | undefined
  try {
    ledger = new Ledger(home)
    const diag = ledger.diagnostics()
    const snap = ledger.snapshot()
    const capText = snap.capUsd === null ? 'unlimited' : `$${snap.capUsd.toFixed(2)}`
    return {
      id: 'ledger',
      label: 'Spending ledger',
      status: 'ok',
      detail: `schema v${String(diag.schemaVersion)} (${String(diag.journalMode)}), cap=${capText}, spent=$${snap.spentUsd.toFixed(4)}, active=${String(diag.active)}, customRates=${String(diag.customRatesCount)}`,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return {
      id: 'ledger',
      label: 'Spending ledger',
      status: 'fail',
      detail: `Failed to open ${ledgerFile}: ${message}`,
    }
  } finally {
    ledger?.close()
  }
}

function fileDefinesMetaKey(path: string): boolean {
  if (!existsSync(path)) return false
  try {
    const text = readFileSync(path, 'utf8')
    return /^\s*META_API_KEY\s*[:=]\s*\S+/mu.test(text)
  } catch {
    return false
  }
}

function checkCredentials(home: string, env: Record<string, string | undefined>): DoctorCheck {
  const sources: string[] = []
  if (typeof env.META_API_KEY === 'string' && env.META_API_KEY.trim() !== '') {
    sources.push('env META_API_KEY')
  }
  if (fileDefinesMetaKey(join(home, '.credentials.yaml'))) {
    sources.push('~/.muse-harness/.credentials.yaml')
  }
  if (fileDefinesMetaKey(join(process.cwd(), '.env'))) {
    sources.push('workspace .env')
  }
  if (sources.length > 0) {
    return {
      id: 'credentials',
      label: 'Meta credential',
      status: 'ok',
      detail: `present (${sources.join(', ')})`,
    }
  }
  return {
    id: 'credentials',
    label: 'Meta credential',
    status: 'warn',
    detail: 'META_API_KEY not found in env or .credentials.yaml (configure in Settings -> Models -> Meta, or set META_API_KEY)',
  }
}

function probeMuseCli(env: Record<string, string | undefined>, platform: NodeJS.Platform): {
  found: boolean
  location: string
  authStored: boolean
} {
  const userHome = env.HOME || env.USERPROFILE || homedir()
  const candidates: string[] = []
  if (env.MUSE_BIN) candidates.push(env.MUSE_BIN)
  if (platform === 'win32') {
    const localAppData = env.LOCALAPPDATA || join(userHome, 'AppData', 'Local')
    const installDir = env.MUSE_INSTALL_DIR || join(localAppData, 'Programs', 'muse')
    candidates.push(join(installDir, 'muse.cmd'))
    for (const dir of (env.PATH ?? '').split(delimiter)) {
      if (!dir) continue
      candidates.push(join(dir, 'muse.exe'), join(dir, 'muse.cmd'))
    }
  } else {
    if (env.MUSE_INSTALL_DIR) candidates.push(join(env.MUSE_INSTALL_DIR, 'muse'))
    candidates.push(
      join(userHome, '.local', 'bin', 'muse'),
      '/opt/homebrew/bin/muse',
      '/usr/local/bin/muse',
      join(userHome, '.muse', 'bin', 'muse'),
    )
    for (const dir of (env.PATH ?? '').split(delimiter)) {
      if (dir) candidates.push(join(dir, 'muse'))
    }
  }
  const foundPath = candidates.find(candidate => candidate !== '' && existsSync(candidate))

  const authFiles = [
    ...(platform === 'win32'
      ? [
        env.APPDATA ? join(env.APPDATA, 'muse', 'auth.json') : '',
        env.LOCALAPPDATA ? join(env.LOCALAPPDATA, 'muse', 'auth.json') : '',
      ]
      : []),
    env.XDG_CONFIG_HOME ? join(env.XDG_CONFIG_HOME, 'muse', 'auth.json') : '',
    join(userHome, '.config', 'muse', 'auth.json'),
  ].filter(Boolean)

  let authStored = false
  for (const authFile of authFiles) {
    if (!existsSync(authFile)) continue
    try {
      const parsed = JSON.parse(readFileSync(authFile, 'utf8')) as { providers?: { meta?: unknown } }
      if (parsed.providers?.meta !== undefined && parsed.providers.meta !== null) {
        authStored = true
        break
      }
    } catch {
      authStored = false
    }
  }
  return {
    found: foundPath !== undefined,
    location: foundPath ?? 'not found on PATH or standard install dirs',
    authStored,
  }
}

function checkMuseCli(env: Record<string, string | undefined>, platform: NodeJS.Platform): DoctorCheck {
  const result = probeMuseCli(env, platform)
  if (!result.found) {
    return {
      id: 'muse-code-cli',
      label: 'Muse Code CLI',
      status: 'warn',
      detail: 'not installed (optional: main chat works without it; install Muse Code CLI for the side panel)',
    }
  }
  return {
    id: 'muse-code-cli',
    label: 'Muse Code CLI',
    status: 'ok',
    detail: `${result.location} (auth.json meta=${result.authStored ? 'present' : 'absent'})`,
  }
}

function checkComputerUse(platform: NodeJS.Platform): DoctorCheck {
  if (platform === 'win32') {
    const nativeHelper = join(process.cwd(), 'packages', 'computer-use', 'cua-windows', 'native', 'bin', 'win-x64', 'dsh-cua-windows.exe')
    if (existsSync(nativeHelper)) {
      return { id: 'computer-use', label: 'Computer Use', status: 'ok', detail: `Windows helper staged (${nativeHelper})` }
    }
    const dotnet = spawnSync('dotnet', ['--version'], { encoding: 'utf8', timeout: 5000 })
    if (dotnet.status === 0) {
      return {
        id: 'computer-use',
        label: 'Computer Use',
        status: 'ok',
        detail: `.NET SDK ${dotnet.stdout.trim()} available for building Windows CUA helper`,
      }
    }
    return {
      id: 'computer-use',
      label: 'Computer Use',
      status: 'warn',
      detail: 'Windows CUA helper not built yet and .NET SDK not found on PATH (optional for CLI/Web)',
    }
  }
  if (platform === 'darwin') {
    return {
      id: 'computer-use',
      label: 'Computer Use',
      status: 'ok',
      detail: 'macOS host supported (grant Accessibility & Screen Recording in System Settings when enabling plugin)',
    }
  }
  return {
    id: 'computer-use',
    label: 'Computer Use',
    status: 'ok',
    detail: 'native Desktop CUA helper is macOS/Windows only',
  }
}

/**
 * Run read-only environment, ledger, credential, and Muse CLI checks.
 * @param argv - Arguments following `doctor`.
 * @param options - Optional version, output, environment, and platform overrides.
 * @returns Exit code (`0` when no check failed, `1` if any check reported `fail`).
 */
export async function runDoctor(
  argv: readonly string[],
  options: DoctorCliOptions = {},
): Promise<number> {
  const writeOut = options.stdout ?? ((chunk: string) => { process.stdout.write(chunk) })
  const writeErr = options.stderr ?? ((chunk: string) => { process.stderr.write(chunk) })
  const env = options.env ?? process.env
  const platform = options.platform ?? process.platform
  const version = options.version ?? 'unknown'

  const program = new Command()
  program
    .name('dsh doctor')
    .description('Run read-only diagnostics for Muse Harness home, ledger, credentials, and Muse Code CLI.')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .helpOption('-h, --help', 'show this help')
    .exitOverride()
    .configureOutput({
      writeOut: (text) =>{  writeOut(text) },
      writeErr: (text) =>{  writeErr(text) },
    })

  let flags: { home?: string; json?: boolean } = {}
  program.action((parsed: { home?: string; json?: boolean }) => {
    flags = parsed
  })

  try {
    await program.parseAsync([...argv], { from: 'user' })
  } catch (error) {
    if (error instanceof CommanderError) {
      return error.exitCode
    }
    const message = error instanceof Error ? error.message : String(error)
    writeErr(`dsh doctor: ${message}\n`)
    return 1
  }

  const home = resolveDshHome(flags.home, env)
  const checks: DoctorCheck[] = [
    checkNodeRuntime(version, platform),
    checkHomeDirectory(home),
    checkLedger(home),
    checkCredentials(home, env),
    checkMuseCli(env, platform),
    checkComputerUse(platform),
  ]
  const ok = checks.every(c => c.status !== 'fail')
  if (flags.json) {
    writeOut(`${JSON.stringify({ ok, home, checks }, null, 2)}\n`)
  } else {
    writeOut(`Muse Harness Doctor (${home})\n`)
    for (const check of checks) {
      const tag = check.status.toUpperCase().padEnd(4)
      writeOut(`  [${tag}] ${check.label}: ${check.detail}\n`)
    }
  }
  return ok ? 0 : 1
}
