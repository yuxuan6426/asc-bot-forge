# `asc-bot-forge` — OpenMausBot 二次开发与双端 Bot 锻造指南

将 [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（Apache-2.0）封装为界面简洁、全中文化、内置「1 个本地模型/路由 + 12 家国内主流模型平台」、支持双模 ASC 套件打包与第三方连接器扩展的 Web 版（本机 / 局域网 / 多会话公网）与 Windows 独立桌面客户端（NSIS 安装包）。

先读 [bot-spec.json 配置契约](references/bot-spec-schema.md)、[OpenMausBot 5 处最小接线指南](references/openmausbot-overlay-guide.md)、[在线 Web 与 Windows 发行指南](references/online-web-and-windows-release.md)、[实际应用案例：量融智枢（LiangRong Nexus）](references/best-practice-liangrong-nexus.md) 及 [OKF 经验索引](okf/index.md)。

---

## 核心 CLI 命令（纯 Node.js 24+，零外部 npm 依赖）

### 1. 生成配置文件 `bot-spec.json`
```powershell
node <suite>/domain/init-spec.mjs --out bot-spec.json --slug my-asc-bot --name "团队助手" --mode hybrid
```

### 2. 生成 Overlay 模块并封装 ASC 套件
```powershell
node <suite>/domain/apply-overlay.mjs --spec bot-spec.json --target D:\my-asc-bot
```
- 自动生成品牌与设置裁剪（`bot-product.ts`）、1+12 模型平台矩阵（`bot-providers.ts`）、声明式第三方凭据/连通测试卡片与服务端客户端（`bot-connectors.ts` + `BotConnectorsPanel.tsx`）、双端通用的受限 `stdio MCP` 服务（`bot-workspace-mcp.ts`，支持在线多会话目录隔离）、展开式工具链 UI（`BotToolchainRun.tsx`）以及 Web / Windows 打包脚本与 Nginx 反代模板。
- 自动按 `ascSuites[].mode` 执行 `vendor`（复制进 `embedded-skills/`，剔除 `.git` / `.local` / `.env*` 并记录 SHA-256 清单）或 `link`（开发期直连本地 ASC 目录）。

### 3. 单独刷新 ASC 套件封装
```powershell
node <suite>/domain/embed-asc.mjs --spec bot-spec.json --target D:\my-asc-bot
```

### 4. 发布前 5 项安全与文案检查
```powershell
node <suite>/domain/audit-bot.mjs --target D:\my-asc-bot --spec bot-spec.json
```
检查 5 项内容：1）无 `OpenMausBot / MausBot / 烹饪中 / Skill Burger` 残留；2）无真实密钥 / `.env` / 本机个人路径泄露；3）`bot-workspace-mcp.ts` 路径限制、输出脱敏与（在线模式）租户隔离就位；4）`embedded-skills/` SHA-256 一致且无 `.git` / `.local`；5）根目录保留上游 Apache-2.0 `NOTICE`。

---

## 标准 ASC 检查点任务

```powershell
node <suite>/asc.mjs plan --project . --task forge-check --goal "校验并演练 Bot 配置" --input bot-spec.json --output .asc/forge-report.json
node <suite>/asc.mjs run --project . --task forge-check
node <suite>/asc.mjs status --project . --task forge-check
```

## 可配置策略键（`rules.json`）

- `requireOnlineSessionSandbox` (`boolean`, 默认 `true`)：`online-web` / `hybrid` 模式要求开启多会话租户目录隔离。
- `requireZeroLeakAudit` (`boolean`, 默认 `true`)：启用敏感文件、密钥正则与个人路径扫描。
- `requireUpstreamNotice` (`boolean`, 默认 `true`)：要求根目录保留上游 OpenMausBot 的 Apache-2.0 `NOTICE`。
- `forbidUpstreamBrandLeaks` (`boolean`, 默认 `true`)：禁止 UI 与团队配置保留上游旧名称或禁用词。
- `requireDomesticProviders` (`boolean`, 默认 `true`)：要求模型列表至少启用 1 家国内主流模型平台。
- `maxVendorSuiteFiles` (`integer`, `10..50000`, 默认 `2500`)：限制单个 `vendor` 封装套件的最大文件数。
