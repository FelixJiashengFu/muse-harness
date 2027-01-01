# <img src="muse/mark.svg" width="42" height="42" align="absmiddle" alt=""> Muse Harness

[English](README.md) | 中文

<p align="center"><strong>在桌面、浏览器和终端中，使用 Muse 编写与审查代码。</strong></p>
<p align="center">
  <a href="#开始使用">开始使用</a> · <a href="#管理预算">管理预算</a> ·
  <a href="https://github.com/FelixJiashengFu/muse-harness/releases">下载与校验</a> ·
  <a href="muse/DEVELOPMENT.md">构建与测试</a> · <a href="UPSTREAM.zh.md">上游说明</a>
</p>

<p align="center"><a href="https://github.com/FelixJiashengFu/muse-harness#start-of-content" title="打开仓库后，点击右上角的 Star"><img src=".github/star-zh.svg" width="182" height="36" alt="在 GitHub 点星 · muse-harness"></a></p>

Muse Harness 是基于 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的独立社区发行版。新对话默认使用 **Muse Ember 1.1**，推理档位为 **Max**。项目保留上游的多模型、多会话、终端、文件编辑、审批、技能、MCP、插件、自动化、子智能体和浏览器工具，并内置了 [Muse Code](https://github.com/FelixJiashengFu/dsh-muse-code) 侧栏。

本项目由社区维护，与 Meta 和 DeepSeek 官方没有隶属关系。仅在信任的工作区运行智能体，执行、上传或共享文件前请审阅权限请求。[安全说明](SAFETY.zh.md)

**上游版本**　[DSH v0.4.1-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2) 是预发布版，支持在侧栏编辑并保存 UTF-8 文件、展开长草稿和删除会话。删除会话时也会清理关联的子代理、侧边对话和定时任务。升级前建议备份 `~/.muse-harness`。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="muse/images/dark.png">
  <img src="muse/images/home.png" alt="天蓝色 Muse Harness 主界面，初始预算 10 美元，默认模型 Muse Ember 1.1，Max 推理">
</picture>

<a id="run"></a>

## 开始使用

1. 从 [GitHub Releases](https://github.com/FelixJiashengFu/muse-harness/releases) 选择对应系统的压缩包，对照 SHA-256 后解压。macOS 构建使用本地临时签名，未经 Apple 公证，Windows 构建未使用发布者证书签名。系统可能提示无法验证开发者。
2. 打开 Muse Harness，使用 [Meta Model API](https://dev.meta.ai/docs/overview) 密钥。在 **设置 → 模型 → Meta** 可修改密钥，或在启动应用前设置环境变量 `META_API_KEY`。主聊天使用 Meta 官方 Responses 接口，账号权限与计费由提供商决定。
3. 打开项目文件夹。确认输入框旁显示 **Muse Ember 1.1 · Max**，试着问「请概括这个项目的入口和测试方式，先不要修改文件」。模型和推理档位都可以切换，已保存的偏好优先。
4. 需要原生 Muse Code 会话时，另行安装并登录 [Muse Code CLI](https://muse.meta.ai/)，再点输入区的 **Muse**。侧栏使用本机的 `muse serve`。工具 `muse_open`、`muse_prompt`、`muse_status`、`muse_read`、`muse_interrupt` 和侧栏操作同一个会话。审批仍由你在面板里决定。
5. 在 macOS 14 或更新版本中，打开**插件 → 自动电脑操作**启用这项可选功能。Mac 包内附 **Muse Computer Use**。辅助功能权限允许它操作应用，屏幕录制权限允许它读取窗口图像。请按需在系统设置中授权。关闭插件会停止这项功能，已授予的系统权限可在“隐私与安全性”中单独撤销。[电脑操作指南](docs/user/guide/computer-use.zh.md)

首次启动会尝试在系统文稿目录下建立 `muse-harness/default-workspace`。如果没有配置文稿目录，点击 **添加工作区**，选择你信任的项目即可。已有工作区保持原来的路径。

主聊天可以独立使用，无需安装 Muse Code CLI。主聊天和侧栏各有自己的对话历史与认证，登录 CLI 不会自动把凭据复制到主聊天。

<img src="muse/images/companion.png" alt="主会话与原生 Muse Code 会话并排显示，共享 12.34 美元预算">

*截图来自独立测试配置，演示请求由本地模拟接口和模拟 Muse CLI 响应。*

## 管理预算

进入 **设置 → 花费上限** 或点击输入框旁的 **金额按钮**，输入美元金额并保存。初始上限 **$10**，可输入 0 至 1,000,000 美元，精确到美分，或选择常用预设。设为 **0** 暂停新调用。关闭上限或重置累计记录均需二次确认。降低上限保留原有花费，重置只影响本地记录，无法撤销服务商账单。

- 主聊天、子任务、会话标题等后台模型请求，以及内置 Muse Code 侧栏，按同一数据目录共用一份账本。应用独立使用 `~/.muse-harness`。高级用户可通过 `MUSE_HARNESS_HOME` 指定目录，兼容显式的 `DSH_HOME`。
- 发出请求前，按本地模型目录中的上下文、输出上限和最高适用单价预留费用。预留不足会提前停止。收到用量后按未缓存输入、缓存、输出分别计算。未返回可核实用量的请求会暂按预留额计入。系统崩溃后遗留的预留也会保守计入。
- 支持额外设置按**日**和按**月**滚动限额、为中转或本地模型配置**自定义单价**或标记**免费本地模型**（如 Ollama），并可在预算面板或命令行导出 **CSV / JSON** 消费记录。
- 限额启用时会拦截未配置单价的路由（除非为其配置了自定义或免费费率）。若需使用未定价的自定义服务，可由本人明确关闭上限。关闭上限后，仍累计可估算的调用，并记录未能计价的调用数。
- 本地估算受模型目录、端点和返回用量限制。第三方中转费、订阅抵扣、阶梯价变化、已经发出的请求、外部程序、独立启动的 CLI、插件直接产生的网络费用不受保证。需要账户级硬限额时，请同时使用服务商的账单控制。

<p>
  <img width="71%" src="muse/images/settings.png" alt="设置中的花费上限、可用余额、预留费用和重置选项">
  <img width="21%" src="muse/images/compact.png" alt="小屏幕上的深色模式预算对话框">
</p>

当前内置的 Ember 1.1 目录按完整上下文和最大输出预留约 **0.257 美元**，实际使用金额在调用结束后计算。极低的上限可能连一条新消息都无法发送。查看 [Meta 的官方价格](https://dev.meta.ai/products/meta-model-api) 与设置中显示的预留金额，再决定使用哪个上限。

### 命令行预算管理与自检

在终端直接管理同一份 SQLite 账本并运行离线诊断（安装包中可将 `pnpm muse` 替换为 `muse-harness`）：

| 命令 | 说明 |
| --- | --- |
| `pnpm muse budget status [--json]` | 查看总/日/月上限、累计花费、预留额与分模型统计 |
| `pnpm muse budget cap <amount\|off --yes>` | 设置总上限（传 `off --yes` 可解除上限） |
| `pnpm muse budget pause` | 将总上限设为 `$0` 暂停新调用 |
| `pnpm muse budget daily <amount\|off>` | 设置或清除每日滚动上限 |
| `pnpm muse budget monthly <amount\|off>` | 设置或清除每月滚动上限 |
| `pnpm muse budget rate set ollama "*" --free` | 将本地/免费模型加入白名单，开启上限时按 `$0` 放行 |
| `pnpm muse budget rate set <provider> <model> --input <usd> --output <usd>` | 为中转或自定义模型设置单价（美元/百万 tokens） |
| `pnpm muse budget history [--days 30] [--json]` | 查看近期按日汇总与已结算调用明细 |
| `pnpm muse budget export --format csv\|json [--out file]` | 导出账本记录（CSV 自动转义公式前缀） |
| `pnpm muse budget reset --yes` | 无进行中请求时清空本地累计与历史记录 |
| `pnpm muse doctor [--json]` | 只读检测 Node 环境、数据目录、账本健康、凭据存在性（不输出密钥值）、Muse CLI 与电脑操作依赖 |

## 数据与隐私

- 主对话默认使用 Meta。提交任务后，应用会把本轮消息、相关对话上下文、提供给模型的文件内容和工具结果发送到 `https://api.meta.ai/v1/responses`。生成标题和压缩上下文也可能发起模型请求。切换提供商后，后续请求使用所选路由。发送前请检查工作区、上下文和工具权限。
- 预算记录保存在 `~/.muse-harness/muse-spend.sqlite`。它保存限额、模型、累计金额、调用次数和进行中请求的预留信息，不保存提示词或 API 密钥。重置累计记录不会删除聊天记录或密钥。会话与模型凭据可在相应的会话菜单和模型设置中管理。
- 侧栏将任务和所选工作区交给本机 Muse Code CLI。关闭侧栏开关会停止该会话。插件、独立命令行程序和其他提供商可以有自己的网络连接和计费方式。

<a id="run-from-source"></a>

## 从源码运行

安装 Node.js 24.22.3 或满足根目录 `engines` 的版本、pnpm 11.28.5 和本机 C/C++ 构建工具。

```bash
git clone https://github.com/FelixJiashengFu/muse-harness.git
cd muse-harness
pnpm install --frozen-lockfile
pnpm run muse:build
pnpm muse web --port 0
```

需要编辑器或 SDK 接入时，参阅 [ACP 与 SDK 默认设置](muse/DEVELOPMENT.md#模型选择与数据目录)。用 `pnpm muse --help` 了解命令，用 `pnpm muse budget status` 和 `pnpm muse doctor` 在终端管理预算或运行离线自检，`pnpm muse headless "梳理当前项目"` 可在终端使用。不要把带本地认证参数的 Web 窗口地址分享给别人。

## 源码与授权

| 组件 | 实现 |
| --- | --- |
| 默认模型、工具和主对话 | [基础插件配置](packages/bundle/base/cordis.patch.yml) · [模型适配器](packages/llm/llm-pi-ai) |
| 原生 Muse 会话 | [Muse Code 与 Rust/Wasm 计价](packages/muse/code) |
| 并发预算和账本 | [流式请求拦截与 SQLite 事务](packages/muse/budget) |
| 独立应用 | [桌面](apps/desktop) · [Web](apps/web) · [CLI](apps/cli) |

基于 DeepSeek Harness [v0.4.1-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2) 和 dsh-muse-code [7f31e0d](https://github.com/FelixJiashengFu/dsh-muse-code/commit/7f31e0da597a792c1e49554b15274b6785e7901f) 开发。保留 [MIT 许可](LICENSE)、[Muse Code 许可](packages/muse/code/LICENSE)、[第三方声明](THIRD_PARTY_NOTICES.md) 与 [Liquid Glass 许可](packages/muse/code/vendor/liquid-glass/LICENSE)。内部兼容包名沿用上游作用域，本项目不向该作用域发布 npm 包。
