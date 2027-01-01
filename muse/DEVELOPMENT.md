# Muse Harness 开发与验证

独立仓库首次导入的 Git 树为完整的上游快照。上游工作流保存在 `.github/upstream-workflows/`，不会触发其发布与密钥操作。活跃工作流仅为社区版构建可移植应用。

## 构建

```sh
pnpm install --frozen-lockfile
pnpm run muse:build
pnpm run muse:test
pnpm muse web --port 0
```

`muse:build` 先构建侧栏和预算界面，再构建 Harness 的所有客户端与服务端，并运行聚合类型检查。Rust 核心使用仓库中的 Wasm，若修改 Rust 源码，在安装 `wasm32-unknown-unknown` 目标后运行 `pnpm --dir packages/muse/code run build:core`。侧栏的历史单独应用代码也保留在原包内。

修改天蓝色标志时，以 `muse/mark.svg` 为源运行 `node muse/icons.mjs`，同步网页、PWA、桌面、安装器和托盘资源。主界面中的内联 SVG 由 `packages/client/ui-brand-official/src/client/Brand.tsx` 渲染，调整形状或色值时也要同步它。

## 离线验证

在已构建的 macOS 或 Linux 工作区运行以下命令。浏览器安装需要联网，验证脚本不会向付费模型发请求。

```sh
pnpm --dir apps/web exec playwright install chromium
node muse/verify-web.mjs
node muse/verify-cli.mjs
```

脚本创建一次性用户目录、回环地址上的 Responses 服务和模拟 Muse CLI。检查初次密钥输入、模型及推理档、工具清单、标题与主请求分别记账、原生 MSP 设置、并发预算、前端暂停、精确调整、刷新保留、取消与确认无上限，以及五种宽度。设置 `MUSE_CHROMIUM` 可以指定测试浏览器，`MUSE_SCREENSHOTS` 指向截图输出目录。脚本使用合成数据，不读取用户的登录文件。

桌面和 Web 的产品使用统计默认关闭。桌面应用使用独立的 `muse-harness` 命令和 URI scheme，不替换原版的 `dsh`。把 `MUSE_HARNESS_ONBOARDING` 设为 `deepseek` 可保留原生 DeepSeek 账号的首次登录窗口。该窗口只管理 DeepSeek 凭据。

命令行检查还会发送 ACP 编辑器消息、调用 TypeScript SDK 的两种 profile、验证命令行预算跨进程生效，并用损坏账本确认请求会被拦截。设置 `MUSE_TEST_PYTHON` 为已安装 SDK 依赖的 Python 解释器绝对路径，可以同时验证 Python SDK。设置 `MUSE_CLI` 为 macOS 或 Linux 包内的可执行启动器，可以验证下载包中的命令行与 ACP。

## 模型选择与数据目录

- ACP 默认路由在 `packages/bundle/acp-app/cordis.patch.yml`。ACP 新建会话时会带上完整的提供商、模型和推理等级，编辑器可以在会话内切换。
- 原有 TypeScript 和 Python SDK 类名保持兼容。无参数新建的高层客户端默认选择 Muse Ember 1.1 Max。Python 进程需要显式指定 `dsh_home` 或 `DSH_HOME`，模型密钥使用 `META_API_KEY`。保留的 `api_key` 和 `base_url` 参数只属于 DeepSeek，请勿用来传入 Meta 密钥。
- `sdk-minimal` 的未压缩会话记录保存在 `sdk-minimal/sessions/`，避免与主程序的 Zstandard 格式冲突。使用同一个应用数据目录时，预算仍然共用。
- 用户级指令和技能从独立的 `~/.muse-harness/` 以及共享 `~/.agents/` 加载。项目级的 `.dsh/skills/` 继续有效。兼容解析旧日志里的指令路径，无需读取原版的个人目录。

## 发行

在原生目标系统运行 `pnpm run muse:desktop`。支持 macOS arm64、macOS x64、Windows x64 与 Linux x64。构建器使用工作区锁定的 pnpm JavaScript 入口，生成独立 Electron 运行时，运行官方离线 Host 和 Office 检查，再核对包内 CLI 的版本、主模型和插件配置。结果在 `dist-muse/` 中，校验值与压缩包相邻。社区包不使用 DeepSeek 的签名、官方更新源或上传服务。

手动启动 GitHub Actions 的 **Muse Harness Desktop** 可以选择构建平台。工作流只有读取仓库权限。Apple 芯片构建在工作流中设置 `MUSE_DESKTOP_BUILD_SCOPE=artifacts`，把两个聚合类型检查交给独立的 Ubuntu 验证任务。各平台仍执行原生构建和打包后检查。发布前确认验证任务也已通过，下载同一提交的全部成功产物并独立核对哈希。不要使用上游的上传命令。

## 电脑操作与插件兼容性

Mac 构建使用 Swift 6.4.2。GitHub 先完整编译辅助程序，打包阶段通过 `MUSE_CUA_SWIFT_DRIVER` 复用相同的 Swift 编译器和缓存。Mac 社区包在写入运行时清单前，从 Swift 源码为当前架构构建 `Muse Computer Use.app` 和窗口预览程序。打包后再次校验解压路径、代际摘要、签名、架构及独立标识符 `io.github.felixjiashengfu.museharness.computer-use`。辅助程序使用临时签名。升级后 macOS 可能要求重新授权。

在 Mac 桌面环境运行 `node muse/verify-macos.mjs "/path/to/Muse Harness.app" arm64`，测试 Intel 构建时将末尾参数改为 `x64`。脚本在临时数据目录中跨三次启动检查开启、保存和关闭，不会授予系统权限、控制其他应用或发送模型消息。

新插件请使用 `window.__ModuleLoader__.load({ id, factory })`，把 `id` 设为包的完整名称。旧的主页面脚本若只传入 `factory`，仅在当前脚本由加载器发起且对应唯一模块时恢复包名。批量脚本会沿用单包重试流程。分块、额外提供的模块、隔离脚本和自定义传输仍需显式 ID。

## 跟踪上游

当前基线为 [DSH v0.4.1-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2)，对应上游标签 `dsh-v0.4.1-alpha.2`。上游源代码更新时，在单独的分支上检出上一次固定版本及目标版本，审阅两者之间的差异，再以 `git diff --binary OLD NEW` 生成补丁。将上游 `.github/workflows/` 的修改映射到本仓库的 `.github/upstream-workflows/`。在上游合并测试通过后更新固定提交和该文档。优先检查 provider 配置、费用事件、客户端槽位、运行时产物和第三方许可。
