---
description: "Local cost reservations and settlement for Muse Harness model calls and the native panel."
kind: "package-reference"
---

# @deepseek-ai/dsh-muse-budget

English | [中文](README.zh.md)

## Summary

The budget plugin checks an estimated upper cost before each guarded model call and settles reported usage afterward. It uses one SQLite ledger for all processes attached to the same data directory.

## Table of Contents

- [Use this package](#use-this-package)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)
- [Dev Note](#dev-note)

-----

<a id="use-this-package"></a>
## Use this package

The base profile activates the guard on `llm/stream`. Open **Settings → Spending limit**, click the amount beside the composer, or run `dsh budget` in a terminal. New profiles start at $10. You can also set rolling **daily** and **monthly** caps, define **custom per-1M-token rates** or **free local-model** allowlists (e.g., `ollama/*`), and export spend history to **CSV** or **JSON**. Enter zero to pause new requests. Raising the limit preserves earlier charges. Removing the cap and resetting totals require confirmation.

The local `muse-spend.sqlite` file (WAL mode, schema v2) stores settings, reservations, totals, settled event history, and custom rates by provider and model. It omits prompts and credentials. The default directory is `~/.muse-harness`. Reset clears accumulated usage and event history after active requests finish. It leaves credentials, chat history and provider bills intact.

<a id="model-experience"></a>
## Model Experience

### Request admission

#### What the model sees

When a reservation is denied, the caller receives a terminal `MUSE_BUDGET` error before the adapter starts. The guard adds no prompt or budget-changing tool.

#### Token effect

A denied request sends no input to the model. Accepted requests retain their existing token counts.

#### KV Cache effect

The ledger changes neither the system prompt nor the order of messages and tools.

## Known Limitations and Deferred Work

<a id="known-limitations-and-deferred-work"></a>

- Local rates and usage may differ from invoices. The guard can block an unpriced route or a request whose reservation exceeds the balance. An unknown charge retains its reservation conservatively. External programs and direct network calls are outside this guard.

<a id="dev-note"></a>
### Dev Note

<details>
<summary>Working context for maintainers — click to expand</summary>

Keep admission and settlement atomic across processes. Exercise concurrent calls, missing usage and unreadable files with `pnpm run muse:test`.

</details>
