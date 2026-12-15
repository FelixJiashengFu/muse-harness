---
description: "在模型调用和 Muse Code 侧栏之间共享花费上限的两个插件。"
kind: "package-group"
---

# muse/ — Muse Harness

[English](README.md) | 中文

## 概述

主聊天和原生 Muse Code 进程使用独立连接。预算插件将两者记入同一本地账本。了解计费行为请查看 budget 包，了解侧栏请查看 code 包。

## 目录

- [软件包](#packages)
- [相关文档](#related-documentation)
- [开发备注](#dev-note)

-----

<a id="packages"></a>
## 软件包

| 软件包 | 用途 |
| --- | --- |
| [budget/](budget/README.zh.md) | 在发出调用前预留费用，按用量结算并记录中断请求。 |
| [code/](code/README.zh.md) | 在工作区启动 Muse Code CLI，通过侧栏和五个工具操作同一会话。 |

-----

<a id="related-documentation"></a>
## 相关文档

- [模型流](../../docs/subsystems/llm-streaming.zh.md)说明账本拦截的模型事件。
- [工具执行](../../docs/subsystems/tools.zh.md)说明侧栏使用的工具注册表。
- [使用指南](../../README.zh.md#run)介绍账号、提供商和预算控制。

<a id="dev-note"></a>
## 开发备注

<details>
<summary>维护者的工作上下文——点击展开</summary>

在仓库根目录运行 `pnpm run muse:test`。浏览器与模型测试数据见[验证指南](../../muse/DEVELOPMENT.md)。

</details>
