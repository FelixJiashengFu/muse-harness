import { useRef, useState, useEffect } from 'react'
import { BASE, get, post, store, useSnapshot } from './store'
import { Icon } from './icons'

type CustomRate = {
  provider: string
  model: string
  inputUsd: number
  outputUsd: number
  cacheReadUsd: number | null
  cacheWriteUsd: number | null
  contextWindow: number
  maxTokens: number
  free: boolean
}

type DailySummary = {
  day: string
  spentUsd: number
  calls: number
}

type Snapshot = {
  fault?: boolean
  shared?: boolean
  since?: number
  lockedReason?: string
  lockedScope?: 'total' | 'daily' | 'monthly' | 'fault' | null
  spentUsd: number
  capUsd: number | null
  heldUsd: number
  remainingUsd: number | null
  uncertainUsd: number
  locked: boolean
  active: number
  unpriced: number
  calls: number
  emberReserveUsd: number
  dailyCapUsd?: number | null
  dailySpentUsd?: number
  dailyRemainingUsd?: number | null
  monthlyCapUsd?: number | null
  monthlySpentUsd?: number
  monthlyRemainingUsd?: number | null
  customRates?: CustomRate[]
  dailyHistory?: DailySummary[]
  breakdown: { label: string; spentUsd: number; calls: number }[]
}

interface BudgetApiResponse {
  budget?: Snapshot
}

interface StoreHandle {
  patch: (patch: { budget: Snapshot }) => void
}

function readBudgetSnapshot(): Promise<BudgetApiResponse> {
  return (get as (path: string) => Promise<BudgetApiResponse>)(`${BASE}/budget`)
}

function postBudgetAction(body: Record<string, unknown>): Promise<BudgetApiResponse> {
  return (post as (path: string, body: Record<string, unknown>) => Promise<BudgetApiResponse>)(
    `${BASE}/budget`,
    body,
  )
}

function patchBudgetStore(budget: Snapshot): void {
  ;(store as StoreHandle).patch({ budget })
}

function useBudgetState(): { budget?: Snapshot } {
  return (useSnapshot as () => { budget?: Snapshot })()
}

const copy = {
  zh: {
    title: '花费上限',
    ember: 'Ember 1.1 的单次最大预留',
    low: '可用余额低于这笔预留，新的完整请求可能会被暂停。',
    label: '管理花费上限',
    used: '累计估算',
    held: '已预留',
    left: '可用余额',
    limit: '上限（美元）',
    save: '保存上限',
    done: '已保存',
    saving: '保存中…',
    close: '关闭',
    scope: '主对话、子任务、后台请求和 Muse Code 侧栏共用此设备上的预算。0 美元可暂停新调用。',
    detail: '按模型与按日查看',
    count: '次',
    reset: '重置记录',
    uncap: '关闭上限',
    noCap: '无上限',
    paused: '已暂停',
    disabled: '关闭上限后，调用可能产生不受限制的费用。确定继续吗？',
    remove: '清空本机估算和待核实金额？已产生的服务商账单不会改变。',
    cancel: '取消',
    confirm: '确认',
    invalid: '请输入 0 至 1,000,000 之间的金额，最多两位小数。',
    read: '暂时无法读取账本，请稍后重试。',
    uncertain: '有请求未收到用量，暂按预留额计入',
    unknown: '次请求缺少计价信息',
    fine: '已发出的请求仍可能计费，以服务商账单为准。',
    guard: '请求前先预留最高估算费用，余额不足时暂停新请求。',
    periodBtn: '周期限额',
    ratesBtn: '自定义费率',
    exportCsv: '导出 CSV',
    exportJson: '导出 JSON',
    dailyLabel: '今日花费',
    monthlyLabel: '本月花费',
    dailyCapLabel: '每日上限（美元）',
    monthlyCapLabel: '每月上限（美元）',
    applyPeriod: '应用',
    clearCap: '清除',
    freeBadge: '免费',
    rateProvider: '提供商（如 ollama）',
    rateModel: '模型名或 *',
    rateFree: '本地/免费模型（开启上限时放行，计 $0）',
    rateInput: '输入 $/1M tokens',
    rateOutput: '输出 $/1M tokens',
    addRate: '保存费率',
    deleteRate: '删除',
    noRates: '暂无自定义或本地免费模型费率。',
    dailyLock: '已达到今日花费上限，可在下方调整日上限。',
    monthlyLock: '已达到本月花费上限，可在下方调整月上限。',
    dailySection: '最近每日汇总',
    modelSection: '按模型累计',
    invalidRate: '请填写有效的提供商、模型名和非负费率。',
    exportFailed: '导出失败，请重试。',
  },
  en: {
    title: 'Spending limit',
    ember: 'Maximum reserve for Ember 1.1',
    low: 'Your available balance may be too low for another full request.',
    label: 'Manage spending limit',
    used: 'Estimated spend',
    held: 'Reserved',
    left: 'Available',
    limit: 'Limit in USD',
    save: 'Save limit',
    done: 'Saved',
    saving: 'Saving…',
    close: 'Close',
    scope:
      'Chats, subagents, background requests and the Muse Code panel share this local budget. Set $0 to pause new calls.',
    detail: 'By model & day',
    count: 'calls',
    reset: 'Reset totals',
    uncap: 'Remove limit',
    noCap: 'No limit',
    paused: 'Paused',
    disabled: 'Removing the limit allows unrestricted charges. Continue?',
    remove: 'Clear local estimates and uncertain charges? This will not change your provider bill.',
    cancel: 'Cancel',
    confirm: 'Confirm',
    invalid: 'Use a number between 0 and 1,000,000 with up to two decimal places.',
    read: 'Could not read the ledger. Try again.',
    uncertain: 'Usage missing. Reserved amount included',
    unknown: 'unpriced requests',
    fine: 'In-flight requests may still incur charges. Your provider determines the final bill.',
    guard:
      'Each request reserves its maximum estimated cost. Calls pause when the remaining balance cannot cover this amount.',
    periodBtn: 'Daily / Monthly',
    ratesBtn: 'Custom rates',
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    dailyLabel: 'Today',
    monthlyLabel: 'This month',
    dailyCapLabel: 'Daily limit (USD)',
    monthlyCapLabel: 'Monthly limit (USD)',
    applyPeriod: 'Apply',
    clearCap: 'Clear',
    freeBadge: 'Free',
    rateProvider: 'Provider (e.g. ollama)',
    rateModel: 'Model or *',
    rateFree: 'Free/local model (allowed under active caps, $0 cost)',
    rateInput: 'Input $/1M tokens',
    rateOutput: 'Output $/1M tokens',
    addRate: 'Save rate',
    deleteRate: 'Remove',
    noRates: 'No custom or free local model rates configured.',
    dailyLock: 'Daily limit reached. Raise or clear the daily cap below.',
    monthlyLock: 'Monthly limit reached. Raise or clear the monthly cap below.',
    dailySection: 'Recent days',
    modelSection: 'By model',
    invalidRate: 'Enter a valid provider, model name, and non-negative rates.',
    exportFailed: 'Export failed. Try again.',
  },
}

type Translation = typeof copy.zh

function money(n: number, precise = false): string {
  const digits = precise ? 6 : 2
  if (n > 0 && n < 10 ** -digits) return `<$${(10 ** -digits).toFixed(digits)}`
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: digits })}`
}

function formatCapStatus(cap: number | null, t: Translation): string {
  if (cap === null) return t.noCap
  if (cap === 0) return t.paused
  return money(cap)
}

function computeBarPercents(value: Snapshot): { ratio: number; reserve: number } {
  const candidates: number[] = []
  if (value.capUsd !== null && value.capUsd > 0) {
    candidates.push(Math.min(100, (value.spentUsd * 100) / value.capUsd))
  }
  if (value.dailyCapUsd !== null && value.dailyCapUsd !== undefined && value.dailyCapUsd > 0) {
    candidates.push(Math.min(100, ((value.dailySpentUsd ?? 0) * 100) / value.dailyCapUsd))
  }
  if (value.monthlyCapUsd !== null && value.monthlyCapUsd !== undefined && value.monthlyCapUsd > 0) {
    candidates.push(Math.min(100, ((value.monthlySpentUsd ?? 0) * 100) / value.monthlyCapUsd))
  }
  if (candidates.length === 0) return { ratio: 0, reserve: 0 }
  const ratio = Math.max(...candidates)
  const capCandidates = [value.capUsd, value.dailyCapUsd, value.monthlyCapUsd].filter(
    (n): n is number => n !== null && n !== undefined && n > 0,
  )
  const tightestCap = Math.min(...capCandidates)
  const reserve = Math.min(100 - ratio, (value.heldUsd * 100) / tightestCap)
  return { ratio, reserve }
}

function isValidUsdInput(raw: string): number | null {
  const trimmed = raw.trim()
  if (!/^\d+(?:\.\d{1,2})?$/.test(trimmed)) return null
  const amount = Number(trimmed)
  if (!Number.isFinite(amount) || amount > 1_000_000) return null
  return amount
}

/** The budget is available even with no local Muse executable or active conversation. */
function strings(): Translation {
  return (document.documentElement.lang || navigator.language || 'en').toLowerCase().startsWith('zh')
    ? copy.zh
    : copy.en
}

export function budgetLabel(): string {
  return strings().title
}

/** Settings remains accessible even if there is no workspace and the native panel is closed. */
export function BudgetSettings() {
  const current = useBudgetState()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let subscribed = true
    readBudgetSnapshot()
      .then((result) => {
        if (!subscribed) return
        if (!result.budget) {
          setFailed(true)
          return
        }
        patchBudgetStore(result.budget)
      })
      .catch(() => {
        if (subscribed) setFailed(true)
      })
    return () => {
      subscribed = false
    }
  }, [])
  if (failed) return <p role="alert">{strings().read}</p>
  return current.budget?.shared ? (
    <HarnessBudget value={current.budget} inline key={current.budget.since} />
  ) : null
}

function downloadBlob(filename: string, text: string, mime: string): void {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => { URL.revokeObjectURL(url) }, 1000)
}

export function HarnessBudget({ value, inline = false }: { value: Snapshot; inline?: boolean }) {
  const modal = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState(String(value.capUsd ?? 10))
  const editVersion = useRef(0)
  const [error, setError] = useState('')
  const [pending, setPending] = useState<'reset' | 'uncapped' | null>(null)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [subPanel, setSubPanel] = useState<'limits' | 'rates' | null>(null)
  const [dailyDraft, setDailyDraft] = useState(
    value.dailyCapUsd === null || value.dailyCapUsd === undefined ? '' : String(value.dailyCapUsd),
  )
  const [monthlyDraft, setMonthlyDraft] = useState(
    value.monthlyCapUsd === null || value.monthlyCapUsd === undefined ? '' : String(value.monthlyCapUsd),
  )
  const [rateProvider, setRateProvider] = useState('ollama')
  const [rateModel, setRateModel] = useState('*')
  const [rateFree, setRateFree] = useState(true)
  const [rateInput, setRateInput] = useState('0')
  const [rateOutput, setRateOutput] = useState('0')

  const t = strings()
  const { capUsd: cap, spentUsd: used, heldUsd: held, remainingUsd: left } = value
  const asInput = (s: Snapshot) => String(s.capUsd ?? 10)
  const status = formatCapStatus(cap, t)

  const syncPeriodDrafts = (s: Snapshot) => {
    setDailyDraft(s.dailyCapUsd === null || s.dailyCapUsd === undefined ? '' : String(s.dailyCapUsd))
    setMonthlyDraft(s.monthlyCapUsd === null || s.monthlyCapUsd === undefined ? '' : String(s.monthlyCapUsd))
  }

  const change = (s: string) => {
    editVersion.current++
    setDraft(s)
    setError('')
    setSaved(false)
    setPending(null)
  }

  const open = async () => {
    change(asInput(value))
    syncPeriodDrafts(value)
    const opened = editVersion.current
    modal.current?.showModal()
    try {
      const response = await readBudgetSnapshot()
      if (!response.budget) throw new Error('missing budget')
      if (opened === editVersion.current) {
        change(asInput(response.budget))
        syncPeriodDrafts(response.budget)
      }
      patchBudgetStore(response.budget)
    } catch {
      setError(t.read)
    }
  }

  const mutate = async (payload: Record<string, unknown>, onSuccess?: (budget: Snapshot) => void) => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const result = await postBudgetAction(payload)
      if (!result.budget) throw new Error(t.read)
      patchBudgetStore(result.budget)
      onSuccess?.(result.budget)
    } catch (e) {
      setError(e instanceof Error ? e.message : t.read)
    } finally {
      setBusy(false)
    }
  }

  const submit = async (action: 'set-cap' | 'uncapped' | 'reset') => {
    const amount = isValidUsdInput(draft)
    if (action === 'set-cap' && amount === null) {
      setError(t.invalid)
      return
    }
    const payload = action === 'set-cap' ? { action, capUsd: amount } : { action, confirm: true }
    await mutate(payload, (budget) => {
      change(asInput(budget))
      syncPeriodDrafts(budget)
      setSaved(true)
    })
  }

  const applyPeriodCap = async (kind: 'set-daily-cap' | 'set-monthly-cap', raw: string | null) => {
    if (raw === null) {
      await mutate({ action: kind, capUsd: null }, syncPeriodDrafts)
      return
    }
    const amount = isValidUsdInput(raw)
    if (amount === null) {
      setError(t.invalid)
      return
    }
    await mutate({ action: kind, capUsd: amount }, syncPeriodDrafts)
  }

  const saveCustomRate = async () => {
    const p = rateProvider.trim()
    const m = rateModel.trim()
    const inputNum = rateFree ? 0 : Number(rateInput)
    const outputNum = rateFree ? 0 : Number(rateOutput)
    if (
      p === '' ||
      m === '' ||
      !Number.isFinite(inputNum) ||
      !Number.isFinite(outputNum) ||
      inputNum < 0 ||
      outputNum < 0 ||
      (!rateFree && inputNum + outputNum <= 0)
    ) {
      setError(t.invalidRate)
      return
    }
    await mutate({
      action: 'set-rate',
      provider: p,
      model: m,
      free: rateFree,
      inputUsd: inputNum,
      outputUsd: outputNum,
    })
  }

  const handleExport = async (format: 'csv' | 'json') => {
    setError('')
    try {
      const response = await fetch(`${BASE}/budget/export?format=${format}`, {
        credentials: 'same-origin',
        cache: 'no-store',
      })
      if (!response.ok) throw new Error(t.exportFailed)
      const text = await response.text()
      const mime = format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8'
      downloadBlob(`muse-spend.${format}`, text, mime)
    } catch (e) {
      setError(e instanceof Error ? e.message : t.exportFailed)
    }
  }

  const { ratio, reserve } = computeBarPercents(value)
  const dailyHasInfo =
    (value.dailyCapUsd !== null && value.dailyCapUsd !== undefined) || (value.dailySpentUsd ?? 0) > 0
  const monthlyHasInfo =
    (value.monthlyCapUsd !== null && value.monthlyCapUsd !== undefined) || (value.monthlySpentUsd ?? 0) > 0
  const rates = value.customRates ?? []
  const dailyHistory = value.dailyHistory ?? []
  const hasAnyCap =
    cap !== null ||
    (value.dailyCapUsd !== null && value.dailyCapUsd !== undefined) ||
    (value.monthlyCapUsd !== null && value.monthlyCapUsd !== undefined)

  let submitButtonLabel = t.save
  if (busy) submitButtonLabel = t.saving
  else if (saved) submitButtonLabel = t.done

  const contents = value.fault ? (
    <section className="mh-inner">
      <header>
        <h2>{t.title}</h2>
        {!inline && (
          <button type="button" aria-label={t.close} onClick={() => { modal.current?.close() }}>
            ×
          </button>
        )}
      </header>
      <p className="mh-note" role="alert">
        {value.lockedReason ?? t.read}
      </p>
    </section>
  ) : (
    <section className="mh-inner">
      <header>
        <h2>{t.title}</h2>
        {!inline && (
          <button type="button" aria-label={t.close} onClick={() => { modal.current?.close() }}>
            ×
          </button>
        )}
      </header>
      <div className="mh-balance">
        <div>{t.used}</div>
        <div className="mh-total">
          <strong>{money(used, true)}</strong>
          <span>/ {status}</span>
        </div>
        <div className="mh-track">
          <i style={{ width: `${String(ratio)}%` }} />
          <b style={{ width: `${String(reserve)}%` }} />
        </div>
        <div className="mh-split">
          <span>
            {t.held} {money(held, true)}
          </span>
          <span>
            {t.left} {left === null ? '∞' : money(left, true)}
          </span>
        </div>
        {(dailyHasInfo || monthlyHasInfo) && (
          <div className="mh-periods">
            <span>
              {t.dailyLabel}: {money(value.dailySpentUsd ?? 0)}
              {value.dailyCapUsd !== null && value.dailyCapUsd !== undefined
                ? ` / ${formatCapStatus(value.dailyCapUsd, t)}`
                : ''}
            </span>
            <span>
              {t.monthlyLabel}: {money(value.monthlySpentUsd ?? 0)}
              {value.monthlyCapUsd !== null && value.monthlyCapUsd !== undefined
                ? ` / ${formatCapStatus(value.monthlyCapUsd, t)}`
                : ''}
            </span>
          </div>
        )}
      </div>
      {value.lockedScope === 'daily' && (
        <p className="mh-note" role="alert">
          {t.dailyLock}
        </p>
      )}
      {value.lockedScope === 'monthly' && (
        <p className="mh-note" role="alert">
          {t.monthlyLock}
        </p>
      )}
      {value.uncertainUsd > 0 ? (
        <p className="mh-note">
          {t.uncertain} {money(value.uncertainUsd, true)}
        </p>
      ) : null}
      {value.unpriced > 0 ? (
        <p className="mh-note">
          {value.unpriced} {t.unknown}
        </p>
      ) : null}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void submit('set-cap')
        }}
      >
        <label>
          {t.limit}
          <div className="mh-row">
            <span className="mh-dollar">$</span>
            <input
              value={draft}
              onChange={(e) => { change(e.target.value) }}
              inputMode="decimal"
              aria-label={t.limit}
              disabled={busy}
              onFocus={(e) => { e.currentTarget.select() }}
            />
            <button type="submit" className="mh-primary" disabled={busy}>
              {submitButtonLabel}
            </button>
          </div>
        </label>
        <div className="mh-presets">
          {[1, 5, 10, 25, 50, 100].map(v => (
            <button type="button" key={v} aria-pressed={draft === String(v)} onClick={() => { change(String(v)) }}>
              {`$${String(v)}`}
            </button>
          ))}
        </div>
      </form>
      <div className="mh-tools">
        <button
          type="button"
          aria-pressed={subPanel === 'limits'}
          onClick={() => { setSubPanel(subPanel === 'limits' ? null : 'limits') }}
        >
          {t.periodBtn}
        </button>
        <button
          type="button"
          aria-pressed={subPanel === 'rates'}
          onClick={() => { setSubPanel(subPanel === 'rates' ? null : 'rates') }}
        >
          {t.ratesBtn}
          {rates.length > 0 ? ` (${String(rates.length)})` : ''}
        </button>
        <button type="button" onClick={() => { void handleExport('csv') }}>
          {t.exportCsv}
        </button>
        <button type="button" onClick={() => { void handleExport('json') }}>
          {t.exportJson}
        </button>
      </div>
      {subPanel === 'limits' && (
        <div className="mh-subpanel">
          <div className="mh-period-row">
            <span className="mh-period-name">{t.dailyCapLabel}</span>
            <input
              value={dailyDraft}
              onChange={(e) => { setDailyDraft(e.target.value) }}
              inputMode="decimal"
              placeholder={t.noCap}
              aria-label={t.dailyCapLabel}
              disabled={busy}
            />
            <button type="button" disabled={busy} onClick={() => { void applyPeriodCap('set-daily-cap', dailyDraft) }}>
              {t.applyPeriod}
            </button>
            <button type="button" disabled={busy} onClick={() => { void applyPeriodCap('set-daily-cap', null) }}>
              {t.clearCap}
            </button>
          </div>
          <div className="mh-period-row">
            <span className="mh-period-name">{t.monthlyCapLabel}</span>
            <input
              value={monthlyDraft}
              onChange={(e) => { setMonthlyDraft(e.target.value) }}
              inputMode="decimal"
              placeholder={t.noCap}
              aria-label={t.monthlyCapLabel}
              disabled={busy}
            />
            <button type="button" disabled={busy} onClick={() => { void applyPeriodCap('set-monthly-cap', monthlyDraft) }}>
              {t.applyPeriod}
            </button>
            <button type="button" disabled={busy} onClick={() => { void applyPeriodCap('set-monthly-cap', null) }}>
              {t.clearCap}
            </button>
          </div>
        </div>
      )}
      {subPanel === 'rates' && (
        <div className="mh-subpanel">
          {rates.length === 0 ? (
            <p>{t.noRates}</p>
          ) : (
            <div className="mh-rate-list">
              {rates.map(r => (
                <div className="mh-split" key={`${r.provider}/${r.model}`}>
                  <span>
                    {r.provider}/{r.model}{' '}
                    {r.free ? `[${t.freeBadge}]` : `($${String(r.inputUsd)} / $${String(r.outputUsd)})`}
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => { void mutate({ action: 'remove-rate', provider: r.provider, model: r.model }) }}
                  >
                    {t.deleteRate}
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mh-rate-grid">
            <input
              value={rateProvider}
              onChange={(e) => { setRateProvider(e.target.value) }}
              placeholder={t.rateProvider}
              aria-label={t.rateProvider}
              disabled={busy}
            />
            <input
              value={rateModel}
              onChange={(e) => { setRateModel(e.target.value) }}
              placeholder={t.rateModel}
              aria-label={t.rateModel}
              disabled={busy}
            />
          </div>
          <label className="mh-check">
            <input
              type="checkbox"
              checked={rateFree}
              onChange={(e) => { setRateFree(e.target.checked) }}
              disabled={busy}
            />
            <span>{t.rateFree}</span>
          </label>
          {!rateFree && (
            <div className="mh-rate-grid">
              <input
                value={rateInput}
                onChange={(e) => { setRateInput(e.target.value) }}
                inputMode="decimal"
                placeholder={t.rateInput}
                aria-label={t.rateInput}
                disabled={busy}
              />
              <input
                value={rateOutput}
                onChange={(e) => { setRateOutput(e.target.value) }}
                inputMode="decimal"
                placeholder={t.rateOutput}
                aria-label={t.rateOutput}
                disabled={busy}
              />
            </div>
          )}
          <button type="button" className="mh-primary" disabled={busy} onClick={() => { void saveCustomRate() }}>
            {t.addRate}
          </button>
        </div>
      )}
      {error && (
        <p className="mh-note" role="alert">
          {error}
        </p>
      )}
      <p>{t.scope}</p>
      {value.emberReserveUsd > 0 && hasAnyCap && (
        <p className={left !== null && left < value.emberReserveUsd ? 'mh-note' : ''}>
          {t.ember} {money(value.emberReserveUsd, true)}
          {left !== null && left < value.emberReserveUsd ? ' · ' + t.low : ''}
        </p>
      )}
      {(value.calls > 0 || dailyHistory.length > 0) && (
        <details>
          <summary>
            {t.detail} · {value.calls} {t.count}
          </summary>
          {value.breakdown.length > 0 && <div className="mh-subhead">{t.modelSection}</div>}
          {value.breakdown.map(r => (
            <div className="mh-split" key={r.label}>
              <span>
                {r.label} × {r.calls}
              </span>
              <span>{money(r.spentUsd, true)}</span>
            </div>
          ))}
          {dailyHistory.length > 0 && <div className="mh-subhead">{t.dailySection}</div>}
          {dailyHistory.map(d => (
            <div className="mh-split" key={d.day}>
              <span>
                {d.day} × {d.calls}
              </span>
              <span>{money(d.spentUsd, true)}</span>
            </div>
          ))}
        </details>
      )}
      <p>
        {t.guard} {t.fine}
      </p>
      {pending ? (
        <div role="alert">
          <p>{pending === 'reset' ? t.remove : t.disabled}</p>
          <div className="mh-actions">
            <button type="button" onClick={() => { setPending(null) }}>
              {t.cancel}
            </button>
            <button type="button" className="mh-danger" disabled={busy} onClick={() => { void submit(pending) }}>
              {t.confirm}
            </button>
          </div>
        </div>
      ) : (
        <footer className="mh-actions">
          <button type="button" disabled={busy || value.active > 0} onClick={() => { setPending('reset') }}>
            {t.reset}
          </button>
          {cap !== null && (
            <button type="button" disabled={busy} onClick={() => { setPending('uncapped') }}>
              {t.uncap}
            </button>
          )}
        </footer>
      )}
    </section>
  )
  if (inline)
    return (
      <div className="mh-budget mh-settings" aria-label={t.title}>
        {contents}
      </div>
    )
  return (
    <>
      <button
        className="mh-money"
        type="button"
        data-muse-budget
        data-locked={value.locked}
        aria-label={t.label}
        title={t.label + ' · ' + money(used, true) + ' / ' + status}
        onClick={() => { void open() }}
      >
        <Icon name="budget" size={15} />
        <span>{status}</span>
      </button>
      <dialog
        ref={modal}
        className="mh-budget"
        aria-label={t.title}
        onCancel={() => { setPending(null) }}
        onClick={(event) => {
          if (event.target === modal.current) modal.current.close()
        }}
      >
        {contents}
      </dialog>
    </>
  )
}
