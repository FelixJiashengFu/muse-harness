---
description: "Muse Harness 模型请求与原生侧栏的本地费用预留和结算。"
kind: "package-reference"
---

# @deepseek-ai/dsh-muse-budget

[English](README.md) | 中文

## 概述

预算插件在每次受管的模型请求前检查预估最高费用，结束后按返回的用量结算。指向同一数据目录的进程共享一份 SQLite 账本。

## 目录

- [使用本包](#use-this-package)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)
- [开发备注](#dev-note)

-----

<a id="use-this-package"></a>
## 使用本包

基础配置在 `llm/stream` 上启用预算检查。打开**设置 → 花费上限**、点击输入框旁的金额，或在终端运行 `dsh budget`。新配置初始上限为 10 美元，支持额外设置按**日**和按**月**滚动上限、配置**自定义费率**或**免费本地模型**（如 `ollama/*`），并支持导出 **CSV / JSON** 明细。填写 0 可暂停新请求。提高上限会保留原有记录，解除限制和重置累计花费都需要确认。

本地 `muse-spend.sqlite` 文件（WAL 模式，v2 结构）按提供商和模型保存设置、预留、累计花费、历史明细与自定义费率，不记录提示词和密钥。默认目录是 `~/.muse-harness`。所有请求结束后可重置累计花费和历史明细。凭据、聊天记录和提供商账单不受影响。

<a id="model-experience"></a>
## 模型体验

### 请求许可

#### 模型看到什么

无法预留费用时，调用方会在适配器启动前收到终止错误 `MUSE_BUDGET`。插件不会添加提示词或用于修改预算的工具。

#### Token 影响

被拒的请求不会向模型发送输入。获准的请求保留原有的 token 计数。

#### KV Cache 影响

账本不会修改系统提示词，也不会改变消息和工具的顺序。

## 已知限制与延期工作

<a id="known-limitations-and-deferred-work"></a>

- 本地单价和用量可能与发票不同。没有价格的路由或预留额超过余额的请求可能被拦截。无法确认用量时保守计入预留额。外部程序和直接发起的网络请求不受此预算保护。

<a id="dev-note"></a>
### 开发备注

<details>
<summary>维护者的工作上下文——点击展开</summary>

跨进程的预留和结算应保持原子性。用 `pnpm run muse:test` 检查并发、缺失用量和账本不可读的情况。

</details>
