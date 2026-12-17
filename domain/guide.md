# `asc-bot-forge` — OpenMausBot 二次开发与 ASC 套件双端 Bot 锻造指南

将 [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（Apache-2.0）快速产品化为**界面纯净、全中文化、预置「本地路由 + 12 家国内主流模型平台」1+12 模型矩阵、支持双模 ASC 套件封装与声明式第三方能力独立内嵌**的 Web Bot（本机 / 局域网 / 多会话公网反代）与 Windows 独立桌面客户端（NSIS 安装包）。

先读 [bot-spec.json 声明契约](references/bot-spec-schema.md)、[OpenMausBot 最小锚点接线手册](references/openmausbot-overlay-guide.md)、[在线 Web 与 Windows 发行手册](references/online-web-and-windows-release.md)、[**最佳实践标杆：量融智枢（LiangRong Nexus）**](references/best-practice-liangrong-nexus.md) 及 [OKF 经验索引](okf/index.md)。

---

## 核心 CLI 快捷入口（纯 Node.js 24+，零外部依赖）

### 1. 生成声明式配置 `bot-spec.json`
```powershell
node <suite>/domain/init-spec.mjs --out bot-spec.json --slug my-asc-bot --name "星枢智脑" --mode hybrid
```

### 2. 一键注入 Overlay 模块并封装 ASC 套件
```powershell
node <suite>/domain/apply-overlay.mjs --spec bot-spec.json --target D:\my-asc-bot
```
- 自动写入品牌裁剪（`bot-product.ts`）、1+12 模型预设矩阵（`bot-providers.ts`，含 1 个本地路由 + 12 家国内主流模型平台）、声明式第三方凭据/测试连通卡片与服务端客户端（`bot-connectors.ts` + `BotConnectorsPanel.tsx`）、双端一致受限 `stdio MCP` 中枢（`bot-workspace-mcp.ts`，支持多会话租户沙箱）、展开式工具链 UI（`BotToolchainRun.tsx`）以及一键 Web / Windows 打包脚本与 Nginx 反代模板。
- 自动按 `ascSuites[].mode` 执行 `vendor`（净室拷贝进 `embedded-skills/` 并剔除 `.git` / `.local` + 写入 SHA-256 清单）或 `link`（开发期直挂本地 ASC 套件）。

### 3. 单独刷新 ASC 套件封装
```powershell
node <suite>/domain/embed-asc.mjs --spec bot-spec.json --target D:\my-asc-bot
```

### 4. 发布前 5 维安全与纯净审计（必跑门禁）
```powershell
node <suite>/domain/audit-bot.mjs --target D:\my-asc-bot --spec bot-spec.json
```
核验 5 道硬门禁：① 零 `OpenMausBot / MausBot / 烹饪中 / Skill Burger` 外显残留；② 零真实密钥 / `.env` / 个人绝对路径泄漏；③ `bot-workspace-mcp.ts` 路径围栏 + 输出脱敏 +（在线模式）多会话租户沙箱；④ `embedded-skills/` SHA-256 完整且零 `.git` / `.local` 污染；⑤ 保留根目录 `NOTICE` 上游 Apache-2.0 署名。

---

## 标准 ASC 检查点任务（适合跨会话复现留证）

```powershell
node <suite>/asc.mjs plan --project . --task forge-check --goal "校验并沙箱演练 Bot 规范" --input bot-spec.json --output .asc/forge-report.json
node <suite>/asc.mjs run --project . --task forge-check
node <suite>/asc.mjs status --project . --task forge-check
```

## 可扩展策略键（`rules.json`）

- `requireOnlineSessionSandbox` (`boolean`, 默认 `true`)：强制 `online-web` / `hybrid` 模式开启多会话租户目录隔离。
- `requireZeroLeakAudit` (`boolean`, 默认 `true`)：强制开启敏感文件、密钥正则与个人路径扫描。
- `requireUpstreamNotice` (`boolean`, 默认 `true`)：强制校验根目录 `NOTICE` 保留上游 OpenMausBot Apache-2.0 声明。
- `forbidUpstreamBrandLeaks` (`boolean`, 默认 `true`)：禁止 UI / 团队配置中出现上游旧品牌或禁用俚语。
- `requireDomesticProviders` (`boolean`, 默认 `true`)：要求模型矩阵至少包含 1 个国内官方平台预设。
- `maxVendorSuiteFiles` (`integer`, 10..50000, 默认 `2500`)：限制单个 `vendor` 封装套件的最大文件数。
