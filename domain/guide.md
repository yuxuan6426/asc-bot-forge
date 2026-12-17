# `asc-bot-forge` v1.1.1 — OpenMausBot 二次开发与双端 Bot 锻造指南

将 [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（`v0.1.209`，Apache-2.0）封装为界面简洁、全中文化、内置「1 个本地模型/路由 + 12 家国内主流模型平台」、原生内置浏览器（含桌面交互窗格与人机接管）、双模 ASC 套件封装与声明式第三方连接器的 Web 版（本机 / 局域网 / 多会话公网）与 Windows 独立桌面客户端。

先读 [bot-spec.json 配置契约](references/bot-spec-schema.md)、[OpenMausBot v0.1.209 接线指南](references/openmausbot-overlay-guide.md)、[在线 Web 与 Windows 发行指南](references/online-web-and-windows-release.md)、[实际应用案例：量融智枢](references/best-practice-liangrong-nexus.md) 及 [OKF 经验索引](okf/index.md)。

---

## 核心 CLI 命令（纯 Node.js 24+，零外部 npm 依赖）

### 1. 生成配置文件 `bot-spec.json`
```powershell
node <suite>/domain/init-spec.mjs --out bot-spec.json --slug my-team-bot --name "团队助手" --mode hybrid
```

### 2. 一键生成 22 个 Overlay 模块、封装 ASC 套件并自动接线（`--wire`）
```powershell
node <suite>/domain/apply-overlay.mjs --spec bot-spec.json --target D:\my-team-bot --wire
```
- 自动适配直接克隆的 OpenMausBot 仓库或带 `app/` 子目录的组合仓库；
- 生成 22 个完整模块：`bot-product.ts`（含 `browser` 与 `features` 开关）、`bot-providers.ts`、`BotModelProviders.tsx`、`bot-model-providers.ts`、`bot-connectors.ts`、`BotConnectorsPanel.tsx`、`bot-browser-policy.ts`（自动写入原生 `brand.json` 与内置浏览器默认策略）、`bot-tenant-context.ts`（按会话路由多租户 `BOT_TENANT_ID`）、`bot-api-routes.ts`（统一 `/api/bot/*` 路由）、`bot-workspace-mcp.ts`（双源读取设置页凭据与环境变量）、`BotToolchainRun.tsx`、`bot-tool-labels.ts`（含全部 `agent_browser_*` 中文步骤名）、`start-bot-web.ps1/.sh`、`build-win-installer.ps1`、`verify-installer-zero-leak.mjs`、`nginx-bot.conf` 与 `NOTICE`；
- 传入 `--wire` 自动调用 `wire-openmausbot.mjs` 幂等写入 10 个上游文件的 22 处标记锚点（含内置浏览器设置页、工具链活动流与 `ownerOrAdmin` 管理员鉴权，可重复执行）。

### 3. 单独执行/校验自动接线或刷新 ASC 套件
```powershell
node <suite>/domain/wire-openmausbot.mjs --target D:\my-team-bot --verify
node <suite>/domain/embed-asc.mjs --spec bot-spec.json --target D:\my-team-bot
```

### 4. 发布前安全与完整性检查
```powershell
node <suite>/domain/audit-bot.mjs --target D:\my-team-bot --spec bot-spec.json
```
核验 6 项内容：1）无上游残留文案；2）无 `.env` / 明文密钥 / 本机个人路径泄露（加 `--include-build` 同步扫描构建产物）；3）`bot-workspace-mcp.ts` 路径限制、双源 UI 凭据读取与在线租户隔离完整，且 5 个运行时/打包支撑模块全部齐备；4）`embedded-skills/` SHA-256 完整且无 `.git` / `.local`；5）根目录保留上游 Apache-2.0 `NOTICE`；6）若目标为 OpenMausBot 仓库，自动核验 22 处接线锚点就位。

---

## 标准 ASC 检查点任务

```powershell
node <suite>/asc.mjs plan --project . --task forge-check --goal "校验并演练 Bot 配置" --input bot-spec.json --output .asc/forge-report.json
node <suite>/asc.mjs run --project . --task forge-check
node <suite>/asc.mjs status --project . --task forge-check
```
