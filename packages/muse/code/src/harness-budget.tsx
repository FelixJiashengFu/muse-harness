import { useRef, useState, useEffect } from 'react'
import { BASE, get, post, store, useSnapshot } from './store'
import { Icon } from './icons'

type Snapshot = {
  fault?: boolean
  lockedReason?: string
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
  breakdown: { label: string; spentUsd: number; calls: number }[]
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
    detail: '按模型查看',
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
    detail: 'By model',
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
  },
}
function money(n: number, precise = false) {
  const digits = precise ? 6 : 2
  if (n > 0 && n < 10 ** -digits) return '<$' + (10 ** -digits).toFixed(digits)
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: digits })
}

/** The budget is available even with no local Muse executable or active conversation. */
function strings() {
  return (document.documentElement.lang || navigator.language || 'en').toLowerCase().startsWith('zh')
    ? copy.zh
    : copy.en
}

export function budgetLabel() {
  return strings().title
}

/** Settings remains accessible even if there is no workspace and the native panel is closed. */
export function BudgetSettings() {
  const current = useSnapshot()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let subscribed = true
    get(BASE + '/budget')
      .then((result) => {
        if (!subscribed) return
        if (!result.budget) {
          setFailed(true)
          return
        }
        store.patch({ budget: result.budget })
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

export function HarnessBudget({ value, inline = false }: { value: Snapshot; inline?: boolean }) {
  const modal = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState(String(value.capUsd ?? 10))
  const editVersion = useRef(0)
  const [error, setError] = useState('')
  const [pending, setPending] = useState<'reset' | 'uncapped' | null>(null)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const t = strings()
  const { capUsd: cap, spentUsd: used, heldUsd: held, remainingUsd: left } = value
  const asInput = (s: Snapshot) => String(s.capUsd ?? 10)
  const status = cap === null ? t.noCap : cap === 0 ? t.paused : money(cap)
  const change = (s: string) => {
    editVersion.current++
    setDraft(s)
    setError('')
    setSaved(false)
    setPending(null)
  }
  const open = async () => {
    change(asInput(value))
    const opened = editVersion.current
    modal.current?.showModal()
    try {
      const response = await get(BASE + '/budget')
      if (!response?.budget) throw new Error()
      if (opened === editVersion.current) change(asInput(response.budget))
      store.patch({ budget: response.budget })
    } catch {
      setError(t.read)
    }
  }
  const submit = async (action: 'set-cap' | 'uncapped' | 'reset') => {
    if (busy) return
    const amount = Number(draft)
    if (action === 'set-cap' && (!/^\d+(?:\.\d{1,2})?$/.test(draft.trim()) || amount > 1_000_000)) {
      setError(t.invalid)
      return
    }
    setBusy(true)
    setError('')
    try {
      const result = await post(
        BASE + '/budget',
        action === 'set-cap' ? { action, capUsd: amount } : { action, confirm: true },
      )
      store.patch({ budget: result.budget })
      change(asInput(result.budget))
      setSaved(true)
    } catch (e) {
      setError(e instanceof Error ? e.message : t.read)
    } finally {
      setBusy(false)
    }
  }
  const ratio = cap === null || cap === 0 ? 0 : Math.min(100, (used * 100) / cap)
  const reserve = cap === null || cap === 0 ? 0 : Math.min(100 - ratio, (held * 100) / cap)
  const contents = value.fault ? (
    <section className="mh-inner">
      <header>
        <h2>{t.title}</h2>
        {!inline && (
          <button type="button" aria-label={t.close} onClick={() => modal.current?.close()}>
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
          <button type="button" aria-label={t.close} onClick={() => modal.current?.close()}>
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
          <i style={{ width: ratio + '%' }} />
          <b style={{ width: reserve + '%' }} />
        </div>
        <div className="mh-split">
          <span>
            {t.held} {money(held, true)}
          </span>
          <span>
            {t.left} {left === null ? '∞' : money(left, true)}
          </span>
        </div>
      </div>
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
              onChange={e => change(e.target.value)}
              inputMode="decimal"
              aria-label={t.limit}
              disabled={busy}
              onFocus={e => e.currentTarget.select()}
            />
            <button type="submit" className="mh-primary" disabled={busy}>
              {busy ? t.saving : saved ? t.done : t.save}
            </button>
          </div>
        </label>
        <div className="mh-presets">
          {[1, 5, 10, 25, 50, 100].map(v => (
            <button type="button" key={v} aria-pressed={draft === String(v)} onClick={() => change(String(v))}>
              {'$' + v}
            </button>
          ))}
        </div>
      </form>
      {error && (
        <p className="mh-note" role="alert">
          {error}
        </p>
      )}
      <p>{t.scope}</p>
      {value.emberReserveUsd > 0 && cap !== null && (
        <p className={left !== null && left < value.emberReserveUsd ? 'mh-note' : ''}>
          {t.ember} {money(value.emberReserveUsd, true)}
          {left !== null && left < value.emberReserveUsd ? ' · ' + t.low : ''}
        </p>
      )}
      {value.calls > 0 && (
        <details>
          <summary>
            {t.detail} · {value.calls} {t.count}
          </summary>
          {value.breakdown.map(r => (
            <div className="mh-split" key={r.label}>
              <span>
                {r.label} × {r.calls}
              </span>
              <span>{money(r.spentUsd, true)}</span>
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
            <button type="button" onClick={() => setPending(null)}>
              {t.cancel}
            </button>
            <button type="button" className="mh-danger" disabled={busy} onClick={() => void submit(pending)}>
              {t.confirm}
            </button>
          </div>
        </div>
      ) : (
        <footer className="mh-actions">
          <button type="button" disabled={busy || value.active > 0} onClick={() => setPending('reset')}>
            {t.reset}
          </button>
          {cap !== null && (
            <button type="button" disabled={busy} onClick={() => setPending('uncapped')}>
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
        onClick={() => void open()}
      >
        <Icon name="budget" size={15} />
        <span>{status}</span>
      </button>
      <dialog
        ref={modal}
        className="mh-budget"
        aria-label={t.title}
        onCancel={() => setPending(null)}
        onClick={(event) => {
          if (event.target === modal.current) modal.current.close()
        }}
      >
        {contents}
      </dialog>
    </>
  )
}
