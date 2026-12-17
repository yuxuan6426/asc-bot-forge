# OpenMausBot 最小锚点接线手册（锁定基线 `7227e136`）

运行 `apply-overlay.mjs` 后，目标仓库会生成全部独立模块化文件与 `config/wiring-manifest.json`。按以下 5 处最小锚点完成接线即可保持上游更新低冲突：

## 1. 服务端同步挂载内置受限 MCP（消除首轮竞态）
- **锚点文件**：`app/server/drivers/chat-mcp-tools.ts` & `app/server/index.ts`
- **关键动作**：
  1. 将 `app/server/bot-workspace-mcp.ts` 注册为内置 `stdio` MCP Server（设置 `ask: false` 全自动放行，将全部安全边界收敛至服务端硬编码 `realpathSync` 与 `.env` 拦截）；
  2. 在 `chat-mcp-tools.ts` 中务必等待 `await waited(index)` 同步挂载完成后再开始首轮模型推理，避免 Web 端首条对话看不到工具；
  3. 当 `config/external-mcp-servers.json` 非空时，按同样同步挂载逻辑加载独立外部 MCP 服务。

## 2. 注册国产模型探测与声明式第三方连接器路由
- **锚点文件**：`app/server/index.ts`
- **新增端点**：
  - `GET /api/bot/connectors` → 返回全部 `native-api` 连接器的脱敏配置状态（仅回传 `configured`、`maskedTail`、`gatewayUrl`，严禁回传明文密钥）；
  - `PUT /api/bot/connectors/:id` → 持久化更新/清除 `OMB_DATA_DIR/bot-connector-credentials.json`（文件权限 `0600`）；
  - `POST /api/bot/connectors/:id/test` → 调用 `probeNativeConnector()` 实时验真并返回状态码与延迟；
  - `POST /api/bot/probe-models` & `POST /api/bot/apply-default-model` → 兼容 Ollama / LM Studio / 国内 OpenAI 兼容平台的 `/v1/models` 实时拉取与一键同步所有角色默认模型。

## 3. 打包脚本纳入内置 MCP 服务
- **锚点文件**：`app/scripts/bundle-server.mjs`
- **关键动作**：在 `esbuild` 打包清单中追加 `server/bot-workspace-mcp.ts` → `dist-server/bot-workspace-mcp.js`，确保封装为 Windows `app.asar` 后无需源目录即可运行。

## 4. 设置页去原生外显与内嵌插件面板
- **锚点文件**：`app/src/components/settings/SettingsNav.tsx`、`app/src/components/settings/pages/PlacePages.tsx`
- **关键动作**：
  - 按 `BOT_ALLOWED_SETTINGS_PAGES` 裁剪掉上游无关设置栏；
  - 在「模型与数据源」页顶部挂载 `<BotConnectorsPanel />`，下方以 `BOT_PROVIDER_PRESETS` 渲染本地 + 12 家国内官方模型矩阵；
  - 所有模型选择器经 `isBotAllowedInstance()` 过滤，杜绝上游海外未配置驱动干扰。

## 5. 展开式专业工具链 UI 与全中文术语净化
- **锚点文件**：`app/src/components/NowCard.tsx`、`app/src/components/TurnPresence.tsx`、`app/src/locales/zh.json`
- **关键动作**：
  - 用 `<BotToolchainRun />` 替换默认占位文本，运行期间自动展开每步专业领域名、等宽参数胶囊与实时耗时，完成后收起为单行摘要胶囊；
  - 清零 `烹饪中`、`Skill Burger`、`正在琢磨`、`OpenMausBot`、`MausBot` 等上游外显词，再运行 `audit-bot.mjs` 复核 0 命中。
