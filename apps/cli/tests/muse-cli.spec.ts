import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { Ledger } from '@deepseek-ai/dsh-muse-budget/ledger'
import { runBudget } from '../src/budget.ts'
import { runDoctor } from '../src/doctor.ts'

const temps: string[] = []

function makeHome(): string {
  const dir = mkdtempSync(join(tmpdir(), 'muse-cli-spec-'))
  temps.push(dir)
  return dir
}

afterEach(() => {
  while (temps.length > 0) {
    const dir = temps.pop()
    if (dir) rmSync(dir, { recursive: true, force: true })
  }
})

function parseBudgetResponse(text: string): BudgetJsonResponse {
  return JSON.parse(text) as BudgetJsonResponse
}

interface BudgetJsonResponse {
  ok: boolean
  snapshot: {
    capUsd: number | null
    dailyCapUsd: number | null
    monthlyCapUsd: number | null
    spentUsd: number
    locked: boolean
  }
  rates?: unknown[]
  events?: unknown[]
  removed?: boolean
}

function captureStreams() {
  let out = ''
  let err = ''
  return {
    stdout: (chunk: string) => { out += chunk },
    stderr: (chunk: string) => { err += chunk },
    getOut: () => out,
    getErr: () => err,
  }
}

describe('dsh budget CLI', () => {
  it('prints help cleanly with exit code 0', async () => {
    const io = captureStreams()
    const code = await runBudget(['--help'], { stdout: io.stdout, stderr: io.stderr })
    expect(code).toBe(0)
    expect(io.getOut()).toContain('Usage: dsh budget')
  })

  it('manages caps, rolling limits, custom/free rates, history, export, and reset', async () => {
    const home = makeHome()

    const io1 = captureStreams()
    expect(await runBudget(['status', '--home', home, '--json'], { stdout: io1.stdout, stderr: io1.stderr })).toBe(0)
    expect(parseBudgetResponse(io1.getOut()).snapshot.capUsd).toBe(10)

    const io2 = captureStreams()
    expect(await runBudget(['cap', '25.5', '--home', home, '--json'], { stdout: io2.stdout, stderr: io2.stderr })).toBe(0)
    expect(parseBudgetResponse(io2.getOut()).snapshot.capUsd).toBe(25.5)

    // Removing cap without --yes fails closed.
    const ioDeny = captureStreams()
    expect(await runBudget(['cap', 'off', '--home', home], { stdout: ioDeny.stdout, stderr: ioDeny.stderr })).toBe(1)
    expect(ioDeny.getErr()).toContain('--yes')

    const ioDaily = captureStreams()
    expect(await runBudget(['daily', '4.5', '--home', home, '--json'], { stdout: ioDaily.stdout, stderr: ioDaily.stderr })).toBe(0)
    expect(parseBudgetResponse(ioDaily.getOut()).snapshot.dailyCapUsd).toBe(4.5)

    const ioMonthly = captureStreams()
    expect(await runBudget(['monthly', '40', '--home', home, '--json'], { stdout: ioMonthly.stdout, stderr: ioMonthly.stderr })).toBe(0)
    expect(parseBudgetResponse(ioMonthly.getOut()).snapshot.monthlyCapUsd).toBe(40)

    const ioRate = captureStreams()
    expect(await runBudget(['rate', 'set', 'ollama', '*', '--free', '--home', home, '--json'], { stdout: ioRate.stdout, stderr: ioRate.stderr })).toBe(0)
    expect(parseBudgetResponse(ioRate.getOut()).rates).toHaveLength(1)

    const ledger = new Ledger(home)
    const ticket = ledger.hold('meta', 'muse-ember-1.1', 0.25)
    ledger.finish(ticket, 0.04, { inputTokens: 100, outputTokens: 20 })
    ledger.close()

    const csvPath = join(home, 'out.csv')
    const ioExport = captureStreams()
    expect(await runBudget(['export', '--format', 'csv', '--out', csvPath, '--home', home], { stdout: ioExport.stdout, stderr: ioExport.stderr })).toBe(0)
    expect(readFileSync(csvPath, 'utf8')).toContain('meta/muse-ember-1.1')

    const ioHist = captureStreams()
    expect(await runBudget(['history', '--home', home, '--json'], { stdout: ioHist.stdout, stderr: ioHist.stderr })).toBe(0)
    expect(parseBudgetResponse(ioHist.getOut()).events).toHaveLength(1)

    const ioPause = captureStreams()
    expect(await runBudget(['pause', '--home', home, '--json'], { stdout: ioPause.stdout, stderr: ioPause.stderr })).toBe(0)
    expect(parseBudgetResponse(ioPause.getOut()).snapshot.locked).toBe(true)

    const ioRm = captureStreams()
    expect(await runBudget(['rate', 'remove', 'ollama', '*', '--home', home, '--json'], { stdout: ioRm.stdout, stderr: ioRm.stderr })).toBe(0)
    expect(parseBudgetResponse(ioRm.getOut()).removed).toBe(true)

    const ioResetDeny = captureStreams()
    expect(await runBudget(['reset', '--home', home], { stdout: ioResetDeny.stdout, stderr: ioResetDeny.stderr })).toBe(1)

    const ioResetOk = captureStreams()
    expect(await runBudget(['reset', '--yes', '--home', home, '--json'], { stdout: ioResetOk.stdout, stderr: ioResetOk.stderr })).toBe(0)
    expect(parseBudgetResponse(ioResetOk.getOut()).snapshot.spentUsd).toBe(0)
  })

  it('returns exit code 1 when ledger is corrupted', async () => {
    const home = makeHome()
    writeFileSync(join(home, 'muse-spend.sqlite'), 'corrupted-bytes')
    const io = captureStreams()
    expect(await runBudget(['status', '--home', home, '--json'], { stdout: io.stdout, stderr: io.stderr })).toBe(1)
    expect(parseBudgetResponse(io.getOut()).ok).toBe(false)
  })
})

describe('dsh doctor CLI', () => {
  it('reports healthy checks without leaking META_API_KEY values', async () => {
    const home = makeHome()
    const secret = 'meta-secret-token-should-never-appear-12345'
    const io = captureStreams()
    const code = await runDoctor(['--home', home, '--json'], {
      version: '0.3.0-rc.2',
      stdout: io.stdout,
      stderr: io.stderr,
      env: { ...process.env, META_API_KEY: secret },
    })
    expect(code).toBe(0)
    expect(io.getOut()).not.toContain(secret)
    expect(io.getErr()).not.toContain(secret)
    const report = JSON.parse(io.getOut()) as { ok: boolean; checks: Array<{ id: string; status: string }> }
    expect(report.ok).toBe(true)
    expect(report.checks.find(c => c.id === 'credentials')?.status).toBe('ok')
  })

  it('fails when the spending ledger is unreadable', async () => {
    const home = makeHome()
    writeFileSync(join(home, 'muse-spend.sqlite'), 'broken')
    const io = captureStreams()
    const code = await runDoctor(['--home', home, '--json'], {
      version: '0.3.0-rc.2',
      stdout: io.stdout,
      stderr: io.stderr,
      env: { ...process.env, META_API_KEY: undefined },
    })
    expect(code).toBe(1)
    const report = JSON.parse(io.getOut()) as { ok: boolean; checks: Array<{ id: string; status: string }> }
    expect(report.ok).toBe(false)
    expect(report.checks.find(c => c.id === 'ledger')?.status).toBe('fail')
  })
})
