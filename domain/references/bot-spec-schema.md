# `bot-spec.json` 声明式配置契约（v1 / `asc-bot-forge v1.1.1`）

一份 `bot-spec.json` 完整定义目标 Bot 的品牌裁剪、上游基线、部署形态、内置浏览器与功能开关、1+12 模型矩阵、ASC 套件封装清单、第三方连接器及角色团队。

## 顶层结构

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `brand` | object | `slug`（kebab-case）、`displayName`、`version`、`tagline`、`envPrefix`、`theme`（默认 `linen`）、`allowedSettingsPages`（开启内置浏览器时默认 `["ai","desktops","appearance","app"]`） |
| `upstream` | object | 锁定上游 `repository`（`https://github.com/milind-soni/OpenMausBot`）、`tag`（`v0.1.209`）与 `commit`（`f70b5515b59a3ca5763fd8e787954f3815398c68`） |
| `deployment` | object | `mode`: `"local-desktop"` / `"online-web"` / `"hybrid"`；`port`（默认 `8799`）；`windowsInstaller`；`online.sessionSandbox`、`online.tenantHeader`（默认 `X-Bot-Tenant-Id`）、`online.publicUrl` |
| `browser` | object | 复用 OpenMausBot `v0.1.209` 原生 `server/browser/`：`enabled`（默认 `true`）、`engine`（默认 `"chrome"` 原生纯 Node CDP 驱动，免额外二进制下载并直接复用系统 Chrome；也支持切换 `"agent-browser"`）、`surface`（默认 `"pane"` 交互窗，在线可选 `"stream"`）、`allowMyChrome`（默认 `false`）、`personControl`（人机接管，默认 `true`）、`idleTimeoutMinutes`（`0..60`，默认 `10`）、`egress`（`mode` / `allowHosts[]` / `blockHosts[]`） |
| `features` | object | 上游能力声明式开关：默认开启 `browser`、`widgets`（交互微应用）、`routines`（定时任务）、`memory`（会话记忆与中文检索）、`markdownExport`、`hideUpstreamSponsors`（屏蔽 AdPlug 等海外推广）；默认关闭 `voice`、`swarm`（按需开启） |
| `providers` | object | `presets`: 1+12 预设（1 个本地模型/路由 + 阿里云百炼 / 硅基流动 / DeepSeek / 智谱 / 月之暗面 / 火山方舟 / 腾讯混元 / 百度千帆 / MiniMax / 阶跃星辰 / 讯飞星火 / 百川）；`custom[]`: 追加自定义兼容网关 |
| `ascSuites[]` | array | 待封装的 ASC 2.0 技能套件数组：`name`、`mode`（`"vendor"` 独立复制含 SHA-256 / `"link"` 开发期直连）、`sourcePath`、`entrypoint`（默认 `asc.mjs`）、`summary` |
| `connectors[]` | array | 独立第三方能力：`"native-api"`（设置页脱敏凭据卡 + 连通测试 + 双源读取的 HTTPS MCP 工具）与 `"external-mcp"`（挂载独立 `stdio` / `http` MCP 服务） |
| `team` | object | `roomName` 与 `roles[]`（各角色 `id` / `name` / `summary` / `primary` / `skills[]`） |
| `toolchain` | object | `panelTitle`、`collapsedPrefix`、`forbidCopyPatterns[]`、`toolLabels{}`（自动内置全部 `agent_browser_*` 中文标签） |
