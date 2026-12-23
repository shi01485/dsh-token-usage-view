# dsh-token-usage-view

![npm](https://img.shields.io/npm/v/dsh-token-usage-view) ![DSH plugin](https://img.shields.io/badge/DSH-plugin-4B5563) ![License](https://img.shields.io/badge/license-MIT-green)

DeepSeek Harness（DSH）的用量统计插件。它不再占用会话顶部页签：**侧栏左下角、账户/设置入口上方**有一张小卡片，只显示**今日消耗**与**累计消耗**两个数字；点击卡片会打开完整的用量详情。统计范围是本机 DSH 的全部会话与模型，不是当前会话单独一张账单。

![收起详情时的侧栏用量卡](docs/dock-light-1440.png)

## 安装

需要支持 `dsh.bundle.patch` 的 DSH 与 Node.js 22+。

### 从 npm 安装

包名 `dsh-token-usage-view`：

1. 在 DSH desktop profile（`~/.dsh/profiles/desktop/package.json`）的 `dependencies` 中加入 `"dsh-token-usage-view": "^0.2.0"`。
2. 在同一文件的 `dsh.profile.bundles` 数组中追加 `"dsh-token-usage-view"`。
3. 在 profile 目录执行 `pnpm install`（或 `npm install`），然后完全重启 DSH。

### 从源码安装

```bash
git clone https://github.com/shi01485/dsh-token-usage-view.git
```

1. 将 desktop profile 的 `dependencies` 中的 `"dsh-token-usage-view"` 指向克隆目录，例如 `"link:<仓库目录>"`。
2. 在同一文件的 `dsh.profile.bundles` 中追加 `"dsh-token-usage-view"`。
3. 在 profile 目录执行 `pnpm install`，然后完全重启 DSH。

更多界面与操作说明见 [使用指南](docs/usage-guide.md)。

## 功能

- **侧栏小卡**：挂在 `sidebar.footer.action`，位于左侧栏底部操作区。默认显示「Token 用量」标题、今日与累计两个紧凑数值；它是一个带完整 `aria-label` 的按钮，提示可打开详情。侧栏收成窄轨时降级为仅 Token 图标的小按钮，仍可点击。
- **点击打开详情**：弹层显示今日消耗、累计消耗、所占比例、统计窗口、四项 Token 构成、主要来源，以及前 5 个模型的分布。今日/累计分段按钮同时切换构成与模型分布。
- **今日 / 累计口径**：今日按事件时间归属本地日历日；累计是当前可用数据覆盖范围内的全部已记录用量。两处都展示调用次数、模型数量与精确整数。
- **自动更新**：宿主订阅实时会话事件并落盘，客户端每 5 秒静默轮询。右上角按钮可手动刷新；只有手动刷新和首次加载才转动图标，后台轮询不打断键盘焦点。
- **完整状态**：首次加载占位、无用量空状态、首次失败重试、刷新失败保留上次数据并给出告警；关闭弹层后自动回到卡片。每 5 秒刷新一次，页面隐藏时跳过轮询。
- **双语、主题与响应式**：简体中文 / English 跟随 DSH 语言即时切换；颜色、边框、阴影层次使用 DSH 主题 Token；已检查浅色、深色与 1440 / 1024 / 600 / 390 宽度。弹层使用文档 Portal 覆盖整个界面，窄屏可内部滚动。
- **键盘与读屏**：卡片和弹层按钮可聚焦，焦点进入详情、Tab 循环、Esc 或点击遮罩/关闭按钮退出并回到卡片；精确 Token 数提供屏幕阅读器文本，减少动画偏好生效。

| 浅色主题 | 深色主题 |
| --- | --- |
| ![浅色主题详情弹层](docs/usage-modal-light.png) | ![深色主题详情弹层](docs/usage-modal-dark.png) |

## 数据来源：插件自有的实时账本

从 **v0.2.0** 起，插件不再依赖外部 `dsh-usage` 插件运行，自己就是用量账本的维护者：

1. **实时记账**
   - Host 监听 DSH 的 `session/event`：`request/header` 与 `request/context` 更新当前 provider/model 路由；带 `usage` 的 `assistant/message` 记一次调用和四个 Token 桶。
   - 事件时间决定本地日历日；同一次响应用 `sessionId + seq` 去重。每条事件只计一次。
   - 账本写入 `<DSH_HOME>/dsh-token-usage-view/usage-ledger.json`（未设置 `DSH_HOME` 时为 `~/.dsh/dsh-token-usage-view/usage-ledger.json`）。写入使用临时文件 + 重命名，350ms 合并落盘；Host 停用时 flush。
   - 账本只保存按日/提供商/模型的 Token 合计、调用数和已处理事件 ID，不保存提示词、回复正文或工具参数。

2. **首次启用时的历史迁移**
   - 自有账本不存在或损坏时，如果旧的外部账本 `<DSH_HOME>/dsh-usage/usage-ledger.json` 有效且有数据，读取一次作为历史基线；旧文件始终保持只读，复制后即与本插件解耦。
   - 以旧账本的修改时间作为截断点，随后回填截断点之后的原生会话日志事件，再写入自有 v2 账本。因此旧账本冻结、被卸载或删除都不影响后续实时记账。
   - 如果没有可用的旧账本，则从 DSH 本机会话日志建立基线；没有日志的新环境从空账本开始。

3. **重启恢复与日志补漏**
   - 自有账本存在时直接读取，并扫描原生会话日志补充尚未见过的较新事件（例如 Host 未运行时产生的记录）。已计入的 ID 与旧账本覆盖的更早事件不会重复相加。
   - 本机原生日志位于 `<DSH_HOME>/sessions`，支持 `session.v*.jsonl` 与 `.jsonl.zstd`；解析 `request/header`、`request/context` 的路由与 `assistant/message` 的 `usage`。`.zstd` 依赖 Electron / Node 24 的 `zlib.zstdDecompressSync`。
   - 从日志回填的 provider/model 路由按会话 ID 恢复。这样插件重载后即使实时流不重放旧请求头，下一条响应仍归到正确模型。

> 「累计」是**可用数据覆盖范围内**的累计：旧账本只记录它曾运行过的时段，原生日志也可能因归档清理而缺失更早会话。首次启用时无法凭空找回已经删除且不在旧账本里的历史。自有账本启用后会持续保留后续日期，不套用外部账本的 180 天保留策略。

### 统计口径

- 每个含有效 `usage` 的 `assistant/message` 记为一次调用。
- **总消耗 = inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens**。
- 缓存读取、缓存写入是模型上报的独立用量桶，各计一次；不会把 `totalTokens` 再叠加一次。
- `reasoningTokens` 不单独相加，避免与输出重复；界面不展示推理分项。
- 空值、非数字、负数按 0 处理，调用次数取整；合计为 0 的事件忽略。

## 界面行为

- 打开 DSH 后无需进入特定会话：侧栏底部的 `sidebar.footer.action` 槽即渲染卡片。它在设置/账户入口上方、与内置 footer 操作同排；插件没有改动内置账户通知或设置面板。
- 点击卡片或窄轨图标打开详情弹层。初次打开正常显示骨架/错误重试；数据到达后显示两张主卡和下方拆解。
- 关闭方式：右上角关闭按钮、`Esc`、点击弹层外的遮罩。关闭后焦点回到卡片，`aria-expanded` 恢复为 false。
- 每 5 秒轮询（页面隐藏时跳过），8 秒超时。轮询失败不清空已有数据，显示告警和上次更新时间，之后成功自动恢复；详情头部显示实时/连接中断/加载状态。
- 中文大数显示为万 / 亿，英文为 K / M / B；主数字旁边保留精确整数。界面文案完全来自本地中英文字典，客户端测试校验两份字典与代码用键一致。

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.js` | Host 插件入口。依赖 `connection`，创建 `UsageLedger`、订阅 `session/event`、清理时 flush；注册 `POST /api/token-usage-view/read` 并返回 `Cache-Control: no-store` 的 RPC 信封。 |
| `usage.js` | 数据层：v2 自有账本读写、旧 v1 账本一次性迁移、会话日志解析（含 zstd）、事件级 ID 去重、实时记账、重启日志补漏、快照汇总。也导出 `readTokenUsage` / `loadLedgerSnapshot` 等便于测试的接口。 |
| `client.js` | `window.__ModuleLoader__.load` 原始 Web 客户端；`require('react')`，只注入 `slots`、`locale`、`connection`。注册 `sidebar.footer.action` 的 `token-usage-widget`，渲染侧栏卡片与文档 Portal 详情弹层。 |
| `package.json` | DSH bundle 清单：`dsh.bundle.patch`、`dsh.client` 注入与导出、测试脚本。 |
| `cordis.patch.yml` | 将本插件挂到 Cordis 配置：`id: token-usage-view`。 |
| `usage.test.js` / `host.test.js` / `client.test.js` | 账本迁移/实时记录/重启恢复/去重、Host 路由与清理、客户端槽位注册及字典一致性测试。 |
| `README.md` | 本说明。 |
| `docs/` | 界面截图与使用说明。 |

## 权限与边界

- **Host 权限**：`connection`、`session/event` 监听。只读旧账本与原生会话日志；在 `DSH_HOME/dsh-token-usage-view/` 写入插件自己的账本。API 只返回聚合数字、日期与 provider/model 名称，不回传消息正文或工具参数。
- **Client 权限**：`slots`、`locale`、`connection`。不直接读文件系统，不访问外部网络。使用渲染层提供的 `useDocumentPortal`；若测试环境未提供则退化为组件内 fixed 遮罩。
- **不提供**：按当前会话隔离的账单、费用/余额换算、配额查询、实时流推送（当前为 5 秒轮询）、按天历史曲线、数据导出、手动重置/作废账本。费用与配额仍由其它计费插件负责。

## 测试

```bash
npm test
```

也可以直接运行 `node --test usage.test.js host.test.js client.test.js`。测试不触碰真实 `DSH_HOME`：夹具全部在临时目录，当前 14 项测试通过。

## 许可证

[MIT](LICENSE) © 2026 shi01485

## 已知限制

- 「累计」的完整度取决于可用历史：旧账本/原生日志未覆盖的早期用量无法恢复；界面显示覆盖起止日期与活跃天数，请据此判断范围。
- 实时账本只在 DSH Host 加载本插件时记录并落盘；停机期间的用量依赖仍保留的原生日志在下次启动补回，日志已删除则无法补回。
- 统计是全局的，不是每个会话单独一张账单。
- 已在隔离的 DSH Web 环境验证真实 Client 渲染：浅色/深色、1440/390 宽度、侧栏展开/收起、点击卡片打开 Portal 弹层、今日/累计切换、Esc/遮罩关闭与焦点归还。真实桌面环境验证了侧栏槽位激活与 Host 实时记账落盘；未在用户正在使用的可见窗口内执行点击操作。
