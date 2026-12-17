# OpenMausBot `v0.1.209` 自动化接线指南（基线 `f70b5515`）

`asc-bot-forge v1.1.0` 提供确定性、幂等的自动接线器 `domain/wire-openmausbot.mjs`（或在执行 `apply-overlay.mjs` 时直接附加 `--wire`），通过显式标记注释 `/* asc-bot-forge:start:<id> */` 精准接入以下 6 个上游文件的 13 处锚点：

```powershell
node <suite>/domain/apply-overlay.mjs --spec bot-spec.json --target <target-repo> --wire
node <suite>/domain/wire-openmausbot.mjs --target <target-repo> --verify
```

## 6 个上游文件与 13 处自动接线点

1. **`scripts/bundle-server.mjs`**（1 处）
   - 向 `ENTRY_POINTS` 追加 `"bot-workspace-mcp.ts"`，确保打包产物生成独立的 `dist-server/bot-workspace-mcp.js`。
2. **`server/drivers/chat-mcp-tools.ts`**（2 处）
   - 在 `waited(index)` 中加入 `name === "bot_workspace"`，确保首轮对话前同步挂载（内置浏览器 `browser` 已被上游纳入同步挂载）；
   - 在 `view()` 中对 `tool.server === "bot_workspace"` 返回 `ask: false`，安全限制全部收敛至服务端路径隔离与密钥脱敏。
3. **`server/index.ts`**（4 处）
   - 导入 `applyBotStartupDefaults`、`attachBotTurnIntegrations`、`handleBotApiRoutes`；
   - 启动加载配置后调用 `applyBotStartupDefaults(cfg, DATA_DIR, ...)`，自动写入原生 `brand.json` 白标名称与内置浏览器默认配置；
   - 每轮组装 `integrations` 后调用 `attachBotTurnIntegrations(integrations, { dataDir, botId, threadId })`，挂载 `bot_workspace`（传递 `OMB_DATA_DIR` 与按会话解析的 `BOT_TENANT_ID`）及 `external-mcp-servers.json`；
   - 在 `dispatchRoutes(ROUTES, ...)` 之前接入 `handleBotApiRoutes(...)`，提供 `/api/bot/config`、`/api/bot/connectors*`、`/api/bot/providers`、`/api/bot/probe-models`、`/api/bot/providers/upsert`、`/api/bot/apply-default-model`。
4. **`src/components/settings/settings-index.ts`**（2 处）
   - 在 `visiblePages(ctx)` 中按 `BOT_ALLOWED_SETTINGS_PAGES` 过滤侧边栏与搜索结果，默认保留 `ai`（模型与连接器）、`desktops`（内置浏览器设置）、`appearance` 与 `app`。
5. **`src/components/settings/pages/AiPage.tsx`**（2 处）
   - 产品模式下直接渲染 `<BotConnectorsPanel />` 与 `<BotModelProviders />`（1+12 本地与国内模型平台矩阵）。
6. **`src/components/AdplugOffer.tsx`**（2 处）
   - `BOT_HIDE_SPONSORS` 为 `true` 时返回 `null`，屏蔽上游海外赞助商推广卡片。
