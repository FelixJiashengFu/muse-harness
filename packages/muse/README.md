---
description: "The two plugins that share the Muse Harness spending limit across model requests and the Muse Code panel."
kind: "package-group"
---

# muse/ — Muse Harness

English | [中文](README.zh.md)

## Summary

The main model client and the native Muse Code process use different connections. The budget plugin accounts for both in one local ledger. Choose the budget package to review charging behavior or the code package to inspect the side panel.

## Table of Contents

- [Packages](#packages)
- [Related documentation](#related-documentation)
- [Dev Note](#dev-note)

-----

<a id="packages"></a>
## Packages

| Package | Purpose |
| --- | --- |
| [budget/](budget/README.md) | Reserve a cost estimate before dispatch, settle usage and account for interrupted calls. |
| [code/](code/README.md) | Run the Muse Code CLI in a workspace and expose its session through the panel and five tools. |

-----

<a id="related-documentation"></a>
## Related documentation

- [Model streaming](../../docs/subsystems/llm-streaming.md) covers the event stream intercepted by the ledger.
- [Tool execution](../../docs/subsystems/tools.md) describes the tool registry used by the panel.
- [Getting started](../../README.md#run) covers accounts, providers and spending controls.

<a id="dev-note"></a>
## Dev Note

<details>
<summary>Working context for maintainers — click to expand</summary>

Run `pnpm run muse:test` from the repository root. The browser and model fixtures are described in the [verification guide](../../muse/DEVELOPMENT.md).

</details>
