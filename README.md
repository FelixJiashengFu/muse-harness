# <img src="muse/mark.svg" width="42" height="42" align="absmiddle" alt=""> Muse Harness

English | [中文](README.zh.md)

<p align="center"><strong>在桌面、浏览器和终端中，使用 Muse 编写与审查代码。</strong></p>
<p align="center">
  <a href="https://github.com/FelixJiashengFu/muse-harness/releases"><strong>下载应用 · Downloads</strong></a> ·
  <a href="#run">Start</a> · <a href="#spending-limit">Spending limit</a> ·
  <a href="muse/DEVELOPMENT.md">Build &amp; test</a> · <a href="UPSTREAM.md">Upstream</a>
</p>

<p align="center"><a href="https://github.com/FelixJiashengFu/muse-harness#start-of-content" title="Open the repository and select Star at the top right"><img src=".github/star.svg" width="192" height="36" alt="Star on GitHub · muse-harness"></a></p>

**默认使用 Muse Ember 1.1 最高推理档 Max。** 主对话和 Muse Code 侧栏共用 10 美元初始预算，可在设置或输入框旁调整上限。

Muse Harness is an independent community distribution of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). Start a conversation with **Muse Ember 1.1 at Max**. Use the built-in [Muse Code](https://github.com/FelixJiashengFu/dsh-muse-code) side panel alongside the main conversation. The desktop, browser and terminal clients retain multiple providers, sessions, file editing, the terminal, approvals, skills, MCP, plugins, automation, subagents and browser tools.

The project is unaffiliated with Meta and DeepSeek. Open only workspaces you trust. Review permissions before running commands, uploading or sharing files. [Safety guide](SAFETY.md)

**Upstream version**　[DSH v0.4.1-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2) is a prerelease. You can edit and save UTF-8 files in the sidebar, expand long drafts and delete sessions. Deleting a session also removes its subagents, side conversations and scheduled tasks. Back up `~/.muse-harness` before upgrading.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="muse/images/dark.png">
  <img src="muse/images/home.png" alt="Muse Harness with the sky-blue icon, a $10 budget and Muse Ember 1.1 at Max">
</picture>

<a id="run"></a>

## Get started

1. Download the archive for your platform from [GitHub Releases](https://github.com/FelixJiashengFu/muse-harness/releases). Check SHA-256 before extracting. The macOS builds are ad-hoc signed and have no Apple notarization. Windows builds have no publisher signature. Your operating system may warn that it cannot verify the publisher.
2. Enter a [Meta Model API](https://dev.meta.ai/docs/overview) key at first launch or in **Settings → Models → Meta**. You can also set `META_API_KEY` before starting the app. The main chat uses the Meta Responses endpoint. Your provider account controls access and billing.
3. Open a project and check **Muse Ember 1.1 · Max** beside the input. Try “Summarize the entry points and tests in this project without editing files.” You can switch models and reasoning levels. Saved choices take precedence.
4. To use the optional native session, install and sign in to [Muse Code CLI](https://muse.meta.ai/), then select **Muse**. The panel and the `muse_open`, `muse_prompt`, `muse_read`, `muse_status` and `muse_interrupt` tools access the same local `muse serve` session. You review approvals in the panel.
5. On macOS 14 or later, open **Plugins → Computer Use** to opt in. The Mac package includes **Muse Computer Use**. Accessibility lets the helper interact with applications, and Screen Recording lets it read window images. Grant only the access you intend to give in System Settings. Disabling the switch stops the feature. Remove any OS grants separately in Privacy & Security. [Computer Use guide](docs/user/guide/computer-use.md)

On first launch the app tries to create `muse-harness/default-workspace` in the system Documents folder. If the host has no Documents folder, select **Add workspace** and choose a project. Existing workspace paths are unchanged.

The main chat works without the CLI. The main chat and native session have separate credentials and histories. Signing in to Muse Code CLI does not copy credentials to the main chat.

<img src="muse/images/companion.png" alt="A main conversation and a Muse Code task sharing a $12.34 limit">

*Screenshots use an isolated test profile with local simulated model and CLI responses.*

## Spending limit

Set the amount in **Settings → Spending limit** or select the amount beside the composer. The initial limit is **$10**. Enter $0 to pause requests, use a preset or enter up to $1,000,000 with cent precision. Removing the limit and resetting estimates each require confirmation. Lowering the limit leaves previous spending intact. A reset only clears local estimates and cannot reverse a provider charge.

- The main chat, subagents, titles, background calls and built-in Muse Code panel use one ledger per data directory. The default is `~/.muse-harness`. Set `MUSE_HARNESS_HOME` to override it. An explicit `DSH_HOME` remains a fallback.
- Each request reserves an upper estimate based on the local catalog's context window, output limit and maximum applicable prices. Requests can stop before the budget is exhausted. The ledger charges uncached input, cached tokens and output separately. Incomplete usage reports or abandoned reservations after a crash count conservatively.
- You can also set rolling **daily** and **monthly** caps, configure **custom per-1M-token rates** or mark **free/local models** (such as Ollama), and export history to **CSV** or **JSON** from the budget dialog or CLI.
- The app blocks unpriced routes while a cap is active unless a custom or free rate is configured. Explicitly disabling the cap allows unpriced routes while continuing to estimate known charges and count unpriced requests.
- The estimate depends on local prices, routing and the data the provider returns. Relay fees, subscription credits, price changes, in-flight requests, other applications, external CLI sessions and direct calls by plugins may change your actual costs. Use provider billing controls for account-wide limits.

<p>
  <img width="71%" src="muse/images/settings.png" alt="Spending limit settings with the available balance, reservations and reset controls">
  <img width="21%" src="muse/images/compact.png" alt="The spending dialog in dark mode on a narrow screen">
</p>

The included Ember 1.1 rates reserve approximately **$0.257** for the full window and maximum output. A lower cap may prevent even one new call. Check [Meta pricing](https://dev.meta.ai/products/meta-model-api) and the amount shown in the app.

### CLI budget controls & diagnostics

Manage the same SQLite ledger and run offline health checks from any terminal (replace `pnpm muse` with `muse-harness` in packaged builds):

| Command | Purpose |
| --- | --- |
| `pnpm muse budget status [--json]` | Show total/daily/monthly limits, spend, reservations, and breakdown |
| `pnpm muse budget cap <amount\|off --yes>` | Set the total cap (or remove it with `--yes`) |
| `pnpm muse budget pause` | Set total cap to `$0` to pause new guarded requests |
| `pnpm muse budget daily <amount\|off>` | Set or clear the rolling daily limit |
| `pnpm muse budget monthly <amount\|off>` | Set or clear the rolling monthly limit |
| `pnpm muse budget rate set ollama "*" --free` | Allow local/free models at `$0` under active caps |
| `pnpm muse budget rate set <provider> <model> --input <usd> --output <usd>` | Configure custom per-1M-token USD pricing |
| `pnpm muse budget history [--days 30] [--json]` | View recent daily spend aggregates and call events |
| `pnpm muse budget export --format csv\|json [--out file]` | Export ledger records (CSV escapes formula prefixes) |
| `pnpm muse budget reset --yes` | Clear local totals and history after active calls finish |
| `pnpm muse doctor [--json]` | Check Node runtime, data home, ledger health, credential presence (no secrets printed), Muse CLI, and Computer Use |

## Data and privacy

- Main chat uses Meta by default. Submitted messages, context, file content shared with the model and tool results go to `https://api.meta.ai/v1/responses`. Titles and context compaction can also trigger requests. Changing providers routes subsequent requests to the selected service. Review the context and permissions before sending.
- The local `~/.muse-harness/muse-spend.sqlite` ledger stores limits, models, totals, counts and active reservations. It omits prompts and API keys. A reset leaves chat history and credentials in place. Manage those in the session menu and model settings.
- The panel delegates the selected workspace and tasks to the local Muse Code CLI. Switch the panel off to stop that session. Other providers, plugins and external commands can have separate network and billing behavior.

## Run from source

Use Node.js 24.22.3 or a version matching the root `engines`, pnpm 11.28.5 and the native C/C++ build tools for your platform.

```bash
git clone https://github.com/FelixJiashengFu/muse-harness.git
cd muse-harness
pnpm install --frozen-lockfile
pnpm run muse:build
pnpm muse web --port 0
```

See [ACP and SDK defaults](muse/DEVELOPMENT.md#模型选择与数据目录). Try `pnpm muse --help`, `pnpm muse budget status`, `pnpm muse doctor`, or `pnpm muse headless "Describe this project"`. Keep Web launch URLs containing local access tokens private.

## Source and licenses

| Component | Implementation |
| --- | --- |
| Model routing and main conversation | [Base profile](packages/bundle/base/cordis.patch.yml) · [Provider adapter](packages/llm/llm-pi-ai) |
| Native Muse session | [Muse Code and Rust/Wasm](packages/muse/code) |
| Concurrent reservations and spending | [Stream guard and SQLite ledger](packages/muse/budget) |
| Application | [Desktop](apps/desktop) · [Web](apps/web) · [CLI](apps/cli) |

Built on DeepSeek Harness [v0.4.1-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2) and dsh-muse-code [7f31e0d](https://github.com/FelixJiashengFu/dsh-muse-code/commit/7f31e0da597a792c1e49554b15274b6785e7901f). See the [MIT license](LICENSE), [Muse Code license](packages/muse/code/LICENSE), [third-party notices](THIRD_PARTY_NOTICES.md) and [Liquid Glass license](packages/muse/code/vendor/liquid-glass/LICENSE). The original package scope is retained for compatibility. This project does not publish to that scope.
