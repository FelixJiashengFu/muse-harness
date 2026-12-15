---
description: "Muse Harness 中的 Muse Code CLI 连接、共享预算界面与工作区侧栏。"
kind: "package-bundle"
---

# @deepseek-ai/dsh-muse-code

[English](README.md) | 中文

## 概述

从输入框开启原生 Muse Code 会话，在侧栏查看输出或处理审批。主对话可通过五个工具访问同一会话。两个入口共享[本地预算](../budget/README.zh.md)。

## 目录

- [使用本包](#use-this-package)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)
- [开发备注](#dev-note)

-----

<a id="use-this-package"></a>
## 使用本包

Web 配置自动加载侧栏。安装并登录 [Muse Code CLI](https://muse.meta.ai/) 后，打开可信项目，点击 **Muse**，再提交任务。关闭开关会结束会话，关闭标签只会隐藏侧栏。

新会话请求 `muse-ember-1.1` 和 `max`。CLI 单独管理登录。主聊天的 Meta 密钥在**设置 → 模型 → Meta** 中配置。通过**设置 → 花费上限**调整共享上限，原独立插件的 `capUsd` 不会覆盖共享设置。

[独立项目指南](STANDALONE.md)介绍原有的独立应用和插件，其单独账本和打包步骤适用于原项目。

<a id="model-experience"></a>
## 模型体验

### 原生会话工具

#### 模型看到什么

模型可以使用 `muse_open`、`muse_prompt`、`muse_status`、`muse_read` 和 `muse_interrupt`。用户在侧栏进行审批，这五个工具都不提供修改上限的操作。

#### Token 影响

工具定义占用固定描述长度。读取会话输出会把返回文本加入对话。

#### KV Cache 影响

同一配置内的工具列表保持稳定。原生会话结果随任务变化，并进入后续模型上下文。

## 已知限制与延期工作

<a id="known-limitations-and-deferred-work"></a>

- 侧栏需要本机 CLI 支持 `muse serve` 和所选模型。未安装该程序时仍可使用主聊天。侧栏根据 CLI 本地目录和收到的用量估计费用。

<a id="dev-note"></a>
### 开发备注

<details>
<summary>维护者的工作上下文——点击展开</summary>

调整前端后运行 `pnpm --dir packages/muse/code run build`。Rust 核心与编译出的 Wasm 应保持同步。

</details>
