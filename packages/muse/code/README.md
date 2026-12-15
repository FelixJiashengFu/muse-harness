---
description: "The Muse Code CLI bridge, shared-budget UI and workspace panel for Muse Harness."
kind: "package-bundle"
---

# @deepseek-ai/dsh-muse-code

English | [中文](README.zh.md)

## Summary

Open a native Muse Code session from the composer and inspect its output or answer approvals in the side panel. The main conversation can use five tools to access that same session. Both clients share the local [budget](../budget/README.md).

## Table of Contents

- [Use this package](#use-this-package)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)
- [Dev Note](#dev-note)

-----

<a id="use-this-package"></a>
## Use this package

The Web profile loads the panel automatically. Install and sign in to [Muse Code CLI](https://muse.meta.ai/) to use the native session. Open a trusted project, select **Muse**, then send a task. Turn the switch off to close the session. Closing its tab only hides the panel.

New sessions request `muse-ember-1.1` and `max`. The CLI stores its own login. Set the main model key in **Settings → Models → Meta**. Use **Settings → Spending limit** to edit the shared cap. A standalone `capUsd` setting does not override it.

The [standalone project guide](STANDALONE.md) describes the separate app and the older plugin. Its independent ledger and packaging instructions apply to that distribution.

<a id="model-experience"></a>
## Model Experience

### Native session tools

#### What the model sees

The model receives `muse_open`, `muse_prompt`, `muse_status`, `muse_read` and `muse_interrupt`. The panel handles approval decisions. These tools do not provide a budget editor.

#### Token effect

The tool schemas add a fixed description. Reading session output adds the returned text to the conversation.

#### KV Cache effect

The tool list is stable in one profile. Native session results vary by task and enter later model context.

## Known Limitations and Deferred Work

<a id="known-limitations-and-deferred-work"></a>

- The optional panel requires a local CLI that supports `muse serve` and the selected model. The main chat still works without that program. The panel estimates costs from the local CLI catalog and received usage.

<a id="dev-note"></a>
### Dev Note

<details>
<summary>Working context for maintainers — click to expand</summary>

Run `pnpm --dir packages/muse/code run build` after editing the client. Keep the compiled Wasm in sync with the Rust core.

</details>
