/**
 * CLI command for inspecting and managing the shared Muse Harness spending ledger.
 * @module @deepseek-ai/dsh/budget
 */

import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { Command, CommanderError } from 'commander'
import { resolveDshHome } from '@deepseek-ai/dsh-home-paths'
import { BudgetError, Ledger, type BudgetSnapshot } from '@deepseek-ai/dsh-muse-budget/ledger'

/** Options for {@link runBudget}. */
export interface BudgetCliOptions {
  /** Override stdout writer for tests. */
  stdout?: (chunk: string) => void
  /** Override stderr writer for tests. */
  stderr?: (chunk: string) => void
  /** Environment mapping for home resolution. */
  env?: Record<string, string | undefined>
}

interface CommonBudgetFlags {
  home?: string
  json?: boolean
}

function formatMoney(value: number | null | undefined): string {
  if (value === null || value === undefined) return 'unlimited'
  if (value > 0 && value < 0.0001) return '<$0.0001'
  return Math.abs(value) < 0.01 && value !== 0 ? `$${value.toFixed(6)}` : `$${value.toFixed(2)}`
}

function parseCapInput(raw: string): number | null {
  const normalized = raw.trim().toLowerCase()
  if (normalized === 'off' || normalized === 'none' || normalized === 'unlimited') return null
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) {
    throw new BudgetError('Cap must be "off" or a non-negative number with up to 2 decimal places.')
  }
  const amount = Number(normalized)
  if (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000) {
    throw new BudgetError('Cap must be between 0 and 1,000,000 USD.')
  }
  return amount
}

function parseNonNegativeRate(raw: string, label: string): number {
  const amount = Number(raw)
  if (!Number.isFinite(amount) || amount < 0) {
    throw new BudgetError(`${label} must be a non-negative finite number.`)
  }
  return amount
}

function parsePositiveInt(raw: string, label: string): number {
  const parsed = Number(raw)
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    throw new BudgetError(`${label} must be a positive integer.`)
  }
  return parsed
}

function printSnapshot(home: string, snapshot: BudgetSnapshot, write: (chunk: string) => void): void {
  const lockLabel = snapshot.locked
    ? `LOCKED (${snapshot.lockedScope ?? 'total'})`
    : 'active'
  const lines = [
    `Muse Harness Budget (${home})`,
    `  Status:      ${lockLabel}`,
    `  Total cap:   ${formatMoney(snapshot.capUsd)} (spent ${formatMoney(snapshot.spentUsd)}, held ${formatMoney(snapshot.heldUsd)}, remaining ${formatMoney(snapshot.remainingUsd)})`,
    `  Daily cap:   ${formatMoney(snapshot.dailyCapUsd)} (today ${formatMoney(snapshot.dailySpentUsd)}, remaining ${formatMoney(snapshot.dailyRemainingUsd)})`,
    `  Monthly cap: ${formatMoney(snapshot.monthlyCapUsd)} (month ${formatMoney(snapshot.monthlySpentUsd)}, remaining ${formatMoney(snapshot.monthlyRemainingUsd)})`,
    `  Calls:       ${String(snapshot.calls)} (${String(snapshot.active)} active, ${String(snapshot.unpriced)} unpriced)`,
    `  Custom rates:${String(snapshot.customRates.length)}`,
  ]
  if (snapshot.breakdown.length > 0) {
    lines.push('  Models:')
    for (const item of snapshot.breakdown) {
      lines.push(`    - ${item.label}: ${formatMoney(item.spentUsd)} (${String(item.calls)} calls)`)
    }
  }
  write(`${lines.join('\n')}\n`)
}

function withLedger<T>(
  homeOverride: string | undefined,
  env: Record<string, string | undefined>,
  fn: (ledger: Ledger, home: string) => T,
): T {
  const home = resolveDshHome(homeOverride, env)
  const ledger = new Ledger(home)
  try {
    return fn(ledger, home)
  } finally {
    ledger.close()
  }
}

/**
 * Execute the `dsh budget` CLI subcommand against the shared Muse Harness ledger.
 * @param argv - Arguments following `budget`.
 * @param options - Optional stream and environment overrides.
 * @returns Exit code (`0` on success, non-zero on validation or ledger failure).
 */
export async function runBudget(
  argv: readonly string[],
  options: BudgetCliOptions = {},
): Promise<number> {
  const writeOut = options.stdout ?? ((chunk: string) => { process.stdout.write(chunk) })
  const writeErr = options.stderr ?? ((chunk: string) => { process.stderr.write(chunk) })
  const env = options.env ?? process.env
  let exitCode = 0
  let jsonRequested = argv.includes('--json')

  const program = new Command()
  program
    .name('dsh budget')
    .description('Inspect and configure the shared Muse Harness USD spending ledger.')
    .helpOption('-h, --help', 'show this help')
    .exitOverride()
    .configureOutput({
      writeOut: (text) =>{  writeOut(text) },
      writeErr: (text) =>{  writeErr(text) },
    })

  const runStatus = (flags: CommonBudgetFlags) => {
    jsonRequested = flags.json === true
    withLedger(flags.home, env, (ledger, home) => {
      const snapshot = ledger.snapshot()
      if (flags.json) writeOut(`${JSON.stringify({ ok: true, home, snapshot }, null, 2)}\n`)
      else printSnapshot(home, snapshot, writeOut)
    })
  }

  program
    .command('status', { isDefault: true })
    .description('show current spending, limits, and active reservations')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((flags: CommonBudgetFlags) => {
      runStatus(flags)
    })

  program
    .command('cap <amount>')
    .description('set the total USD spending cap, or "off" with --yes to remove it')
    .option('--yes', 'confirm removing the spending cap when passing "off"')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((rawAmount: string, flags: CommonBudgetFlags & { yes?: boolean }) => {
      jsonRequested = flags.json === true
      const cap = parseCapInput(rawAmount)
      if (cap === null && flags.yes !== true) {
        throw new BudgetError('Removing the spending cap requires --yes confirmation.')
      }
      withLedger(flags.home, env, (ledger, home) => {
        const snapshot = ledger.setCap(cap)
        if (flags.json) writeOut(`${JSON.stringify({ ok: true, home, snapshot }, null, 2)}\n`)
        else printSnapshot(home, snapshot, writeOut)
      })
    })

  program
    .command('pause')
    .description('pause all new guarded model requests by setting the total cap to $0')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((flags: CommonBudgetFlags) => {
      jsonRequested = flags.json === true
      withLedger(flags.home, env, (ledger, home) => {
        const snapshot = ledger.setCap(0)
        if (flags.json) writeOut(`${JSON.stringify({ ok: true, home, snapshot }, null, 2)}\n`)
        else printSnapshot(home, snapshot, writeOut)
      })
    })

  program
    .command('daily <amount>')
    .description('set the rolling daily USD spending cap, or "off" to clear it')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((rawAmount: string, flags: CommonBudgetFlags) => {
      jsonRequested = flags.json === true
      const cap = parseCapInput(rawAmount)
      withLedger(flags.home, env, (ledger, home) => {
        const snapshot = ledger.setDailyCap(cap)
        if (flags.json) writeOut(`${JSON.stringify({ ok: true, home, snapshot }, null, 2)}\n`)
        else printSnapshot(home, snapshot, writeOut)
      })
    })

  program
    .command('monthly <amount>')
    .description('set the rolling monthly USD spending cap, or "off" to clear it')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((rawAmount: string, flags: CommonBudgetFlags) => {
      jsonRequested = flags.json === true
      const cap = parseCapInput(rawAmount)
      withLedger(flags.home, env, (ledger, home) => {
        const snapshot = ledger.setMonthlyCap(cap)
        if (flags.json) writeOut(`${JSON.stringify({ ok: true, home, snapshot }, null, 2)}\n`)
        else printSnapshot(home, snapshot, writeOut)
      })
    })

  program
    .command('reset')
    .description('clear local spend totals and history (requires --yes; never alters provider bills)')
    .option('--yes', 'confirm clearing local spending totals')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((flags: CommonBudgetFlags & { yes?: boolean }) => {
      jsonRequested = flags.json === true
      if (flags.yes !== true) {
        throw new BudgetError('Resetting spend totals requires --yes confirmation.')
      }
      withLedger(flags.home, env, (ledger, home) => {
        const snapshot = ledger.reset()
        if (flags.json) writeOut(`${JSON.stringify({ ok: true, home, snapshot }, null, 2)}\n`)
        else printSnapshot(home, snapshot, writeOut)
      })
    })

  const rateCmd = program
    .command('rate')
    .description('manage custom USD pricing and free local-model allowlist entries')

  rateCmd
    .command('list')
    .description('list configured custom and free model rates')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((flags: CommonBudgetFlags) => {
      jsonRequested = flags.json === true
      withLedger(flags.home, env, (ledger, home) => {
        const rates = ledger.listCustomRates()
        if (flags.json) {
          writeOut(`${JSON.stringify({ ok: true, home, rates }, null, 2)}\n`)
          return
        }
        if (rates.length === 0) {
          writeOut('No custom rates configured.\n')
          return
        }
        for (const r of rates) {
          const pricing = r.free
            ? 'FREE ($0)'
            : `in=$${r.inputUsd}/1M out=$${r.outputUsd}/1M ctx=${String(r.contextWindow)} max=${String(r.maxTokens)}`
          writeOut(`${r.provider}/${r.model}: ${pricing}\n`)
        }
      })
    })

  rateCmd
    .command('set <provider> <model>')
    .description('configure custom per-1M-token USD pricing or mark a local/free route with --free')
    .option('--free', 'mark this route as free ($0 cost, allowed while non-zero caps are active)')
    .option('--input <usd>', 'input USD per 1M tokens', '0')
    .option('--output <usd>', 'output USD per 1M tokens', '0')
    .option('--cache-read <usd>', 'cache read USD per 1M tokens')
    .option('--cache-write <usd>', 'cache write USD per 1M tokens')
    .option('--context <tokens>', 'context window in tokens', '128000')
    .option('--max-tokens <tokens>', 'max output tokens', '16384')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((
      provider: string,
      model: string,
      flags: CommonBudgetFlags & {
        free?: boolean
        input: string
        output: string
        cacheRead?: string
        cacheWrite?: string
        context: string
        maxTokens: string
      },
    ) => {
      jsonRequested = flags.json === true
      const isFree = flags.free === true
      const inputUsd = isFree ? 0 : parseNonNegativeRate(flags.input, '--input')
      const outputUsd = isFree ? 0 : parseNonNegativeRate(flags.output, '--output')
      const cacheReadUsd = flags.cacheRead === undefined ? null : parseNonNegativeRate(flags.cacheRead, '--cache-read')
      const cacheWriteUsd = flags.cacheWrite === undefined ? null : parseNonNegativeRate(flags.cacheWrite, '--cache-write')
      const contextWindow = parsePositiveInt(flags.context, '--context')
      const maxTokens = parsePositiveInt(flags.maxTokens, '--max-tokens')
      withLedger(flags.home, env, (ledger, home) => {
        const rates = ledger.setCustomRate({
          provider,
          model,
          free: isFree,
          inputUsd,
          outputUsd,
          cacheReadUsd,
          cacheWriteUsd,
          contextWindow,
          maxTokens,
        })
        if (flags.json) {
          writeOut(`${JSON.stringify({ ok: true, home, rates }, null, 2)}\n`)
        } else {
          writeOut(`Saved rate for ${provider}/${model} (${isFree ? 'free' : `$${inputUsd}/$${outputUsd} per 1M`}).\n`)
        }
      })
    })

  rateCmd
    .command('remove <provider> <model>')
    .description('remove a custom or free model rate override')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((provider: string, model: string, flags: CommonBudgetFlags) => {
      jsonRequested = flags.json === true
      withLedger(flags.home, env, (ledger, home) => {
        const removed = ledger.removeCustomRate(provider, model)
        if (flags.json) {
          writeOut(`${JSON.stringify({ ok: true, home, removed }, null, 2)}\n`)
        } else {
          writeOut(removed ? `Removed rate for ${provider}/${model}.\n` : `No rate found for ${provider}/${model}.\n`)
        }
      })
    })

  program
    .command('history')
    .description('show recent daily spend aggregates and settled call events')
    .option('--days <n>', 'number of trailing days to include', '30')
    .option('--limit <n>', 'maximum individual events to include', '50')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .option('--json', 'output machine-readable JSON')
    .action((flags: CommonBudgetFlags & { days: string; limit: string }) => {
      jsonRequested = flags.json === true
      const days = parsePositiveInt(flags.days, '--days')
      const limit = parsePositiveInt(flags.limit, '--limit')
      withLedger(flags.home, env, (ledger, home) => {
        const result = ledger.history({ days, limit })
        if (flags.json) {
          writeOut(`${JSON.stringify({ ok: true, home, ...result }, null, 2)}\n`)
          return
        }
        if (result.daily.length === 0) {
          writeOut(`No recorded spending events in the last ${String(days)} days.\n`)
          return
        }
        writeOut(`Daily spend (last ${String(days)} days):\n`)
        for (const day of result.daily) {
          writeOut(`  ${day.day}: ${formatMoney(day.spentUsd)} (${String(day.calls)} calls, in=${String(day.inputTokens)} out=${String(day.outputTokens)})\n`)
        }
      })
    })

  program
    .command('export')
    .description('export ledger events and summary as CSV or JSON')
    .option('--format <type>', 'output format: csv or json', 'json')
    .option('--days <n>', 'restrict export to the last N days')
    .option('--out <path>', 'write exported bytes to a file instead of stdout')
    .option('--home <dir>', 'override the Muse Harness home directory')
    .action((flags: { format: string; days?: string; out?: string; home?: string }) => {
      const format = flags.format.trim().toLowerCase()
      if (format !== 'csv' && format !== 'json') {
        throw new BudgetError('--format must be "csv" or "json".')
      }
      const days = flags.days === undefined ? undefined : parsePositiveInt(flags.days, '--days')
      const exportOptions = days === undefined ? {} : { days }
      const payload = withLedger(flags.home, env, ledger => (
        format === 'csv' ? ledger.exportCsv(exportOptions) : `${ledger.exportJson(exportOptions)}\n`
      ))
      if (flags.out) {
        const target = resolve(flags.out)
        writeFileSync(target, payload, 'utf8')
        writeOut(`Exported ${format.toUpperCase()} ledger to ${target}\n`)
        return
      }
      writeOut(payload)
    })

  try {
    await program.parseAsync([...argv], { from: 'user' })
  } catch (error) {
    if (error instanceof CommanderError) {
      return error.exitCode
    }
    const message = error instanceof Error ? error.message : String(error)
    exitCode = 1
    if (jsonRequested) {
      writeOut(`${JSON.stringify({ ok: false, error: message }, null, 2)}\n`)
    } else {
      writeErr(`dsh budget: ${message}\n`)
    }
  }
  return exitCode
}
