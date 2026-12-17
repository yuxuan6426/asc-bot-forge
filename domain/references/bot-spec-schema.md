# `bot-spec.json` 声明式配置契约（v1）

一份 `bot-spec.json` 完整定义目标 Bot 的品牌纯净化边界、上游基线、部署形态、算力矩阵、ASC 套件封装清单、第三方独立连接器及角色团队。

## 顶层结构

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `brand` | object | `slug`（kebab-case）、`displayName`、`version`、`tagline`、`envPrefix`（如 `MY_BOT`）、`theme`（默认 `linen` 蓝白）、`allowedSettingsPages`（默认 `["ai","appearance","app"]`） |
| `upstream` | object | 锁定上游 `repository`（默认 `https://github.com/milind-soni/OpenMausBot`）与实测通过的 `commit`（默认 `7227e1367a03a0d195e2a06ae027f0f9d688cdca`） |
| `deployment` | object | `mode`: `"local-desktop"` / `"online-web"` / `"hybrid"`；`port`（默认 `8799`）；`windowsInstaller`（默认 `true`）；`online.sessionSandbox`（默认 `true`）、`online.tenantHeader`（默认 `X-Bot-Tenant-Id`）、`online.publicUrl` |
| `providers` | object | `presets`: 启用哪些内置预设（默认 1+12：1 个本地模型/路由 + 阿里云百炼 / 硅基流动 / DeepSeek / 智谱 / 月之暗面 / 火山方舟 / 腾讯混元 / 百度千帆 / MiniMax / 阶跃星辰 / 讯飞星火 / 百川）；`custom[]`: 追加私有网关预设 |
| `ascSuites[]` | array | 待封装的 ASC 2.0 技能套件数组：`name`、`mode`（`"vendor"` 分发自包含拷贝 / `"link"` 开发期直挂）、`sourcePath`、`entrypoint`（默认 `asc.mjs`）、`summary` |
| `connectors[]` | array | 独立第三方能力清单，支持 `"native-api"`（自动生成设置页脱敏凭据卡 + 测试连通 + 零依赖 HTTPS 工具）与 `"external-mcp"`（挂载独立 `stdio` / `http` MCP 服务） |
| `team` | object | `roomName`（协同频道名）与 `roles[]`（各角色 `id` / `name` / `summary` / `primary` / `skills[]`） |
| `toolchain` | object | `panelTitle`、`collapsedPrefix`、`forbidCopyPatterns[]`（禁用词表）、`toolLabels{}`（工具名到中文步骤名映射） |

## 第三方连接器双模式示例

### 模式 A：`native-api`（自动生成设置页密钥卡 + 测试连通 + MCP 只读工具）
```json
{
  "id": "tushare-pro",
  "kind": "native-api",
  "title": "Tushare Pro 金融行情",
  "sectionTitle": "金融行情数据源",
  "docsHint": "前往 Tushare Pro 个人中心获取接口 Token",
  "baseUrl": "https://api.tushare.pro",
  "allowCustomGateway": true,
  "credential": {
    "envKey": "TUSHARE_TOKEN",
    "label": "Tushare Pro Token",
    "authType": "body-token",
    "bodyField": "token"
  },
  "probe": {
    "method": "POST",
    "path": "/",
    "body": { "api_name": "trade_cal", "params": { "exchange": "SSE", "limit": 3 } },
    "successLabel": "连接成功 · Tushare Pro 鉴权有效"
  },
  "mcpToolName": "tushare_data",
  "mcpToolDescription": "只读查询 A 股行情与交易日历"
}
```

### 模式 B：`external-mcp`（挂接独立第三方 stdio / HTTP MCP 服务）
```json
{
  "id": "baota-panel",
  "kind": "external-mcp",
  "title": "宝塔面板运维 MCP",
  "transport": "stdio",
  "command": "node",
  "args": ["embedded-connectors/baota-mcp/index.mjs"],
  "envKeys": ["BAOTA_API_KEY"],
  "timeoutSec": 60,
  "autoApprove": true
}
```
