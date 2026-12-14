import { SpendGuard } from './budget.js'

/** Rust owns MSP de-duplication and model prices. SQLite owns the single Harness cap. */
export class CompanionGuard {
	#native
	#ledger
	#queue = []
	#lastError
	#near
	constructor(ledger, options) {
		this.#ledger = ledger
		this.#near = options.nearRatio ?? 0.2
		this.#native = new SpendGuard({ ...options, inMemory: true, capUsd: 100000 })
	}
	get catalogOk() { return this.#native.catalogOk }
	reloadCatalog() { this.#native.reloadCatalog() }
	reserveFor(id) { return this.#native.reserveFor(id) }
	get locked() { return this.snapshot().locked }
	get spentUsd() { return this.#ledger.snapshot().spentUsd }
	get capUsd() { return this.#ledger.snapshot().capUsd }
	setCap(cap) { this.#ledger.setCap(cap); return this.snapshot() }
	reset() { this.#ledger.reset(); return this.snapshot() }
	snapshot() {
		const native = this.#native.snapshot()
		const totals = this.#ledger.snapshot()
		const locked = totals.capUsd !== null && totals.spentUsd >= totals.capUsd
		const near = totals.capUsd !== null && totals.remainingUsd < totals.capUsd * this.#near
		return { ...native, ...totals, emberReserveUsd:this.#ledger.emberReserveUsd, shared: true, capSource: 'panel', locked,
			status: locked ? 'locked' : near ? 'near' : 'ok',
			lockedCode: locked ? 'cap-reached' : null,
			lockedReason: totals.lockedReason ?? (locked ? '已达到 Muse Harness 花费上限。' : this.#lastError ?? null),
			availableUsd: totals.remainingUsd }
	}
	evaluate(reserve) {
		this.#native.setReserve(reserve)
		const s = this.#ledger.snapshot()
		const held = this.#queue[0]?.id ? this.#queue[0].amount : 0
		let reasonCode, reasonMessage
		if (s.capUsd !== null) {
			if (s.spentUsd >= s.capUsd) {
				reasonCode = 'cap-reached'
				reasonMessage = '已达到 Muse Harness 花费上限。'
			} else if (!Number.isFinite(reserve) || reserve <= 0) {
				reasonCode = 'catalog-missing'
				reasonMessage = '无法读取 Muse CLI 价格，请先登录 Muse CLI。'
			} else if (s.remainingUsd + held + 1e-10 < reserve) {
				reasonCode = 'safety-margin'
				reasonMessage = '当前预算无法预留下一次 Muse Code 调用的费用。'
			}
		}
		this.#lastError = reasonMessage
		return {allowed: !reasonCode, reasonCode, reasonMessage, reserveUsd:reserve}
	}
	// The global lock follows the current cap. A transient shortage only stops the MSP session.
	lock() { return this.snapshot() }
	begin(modelId, steer = false) {
		if (steer && this.#queue.length) return
		const amount = this.reserveFor(modelId)
		const id = this.#ledger.hold('muse-code',modelId,amount)
		const entry = {id, amount, modelId, reported:false}
		this.#queue.push(entry)
		return entry
	}
	cancel(entry) {
		const index = this.#queue.indexOf(entry)
		if (index < 0) return
		this.#queue.splice(index,1)
		if (entry.id) this.#ledger.finish(entry.id, null)
	}
	close() {
		for (const entry of this.#queue.splice(0)) {
			if (entry.id) this.#ledger.finish(entry.id, null)
		}
	}
	#report(report, terminal) {
		const before = this.#native.spentUsd
		const result = terminal ? this.#native.recordTurnUsage(report) : this.#native.recordUsage(report)
		const delta = Math.max(0,this.#native.spentUsd-before)
		const entry = this.#queue[0]
		if (!terminal && !result.changed) return {changed:false, snapshot:this.snapshot()}
		if (entry) {
			if (terminal) this.#queue.shift()
			const modelId = report.modelId ?? entry.modelId
			const amount = this.reserveFor(modelId)
			const finalAmount = terminal && !entry.reported && !report.usage && !delta ? null : delta
			const next = this.#ledger.reconcile(entry.id, modelId, finalAmount, terminal, amount)
			entry.id = next
			entry.amount = amount
			entry.reported = true
		} else if (delta > 0) {
			this.#ledger.reconcile(undefined, report.modelId, delta, true, null)
		}
		return {changed:true, snapshot:this.snapshot()}
	}
	recordUsage(report) { return this.#report(report, false) }
	recordTurnUsage(report) { return this.#report(report, true) }
}
