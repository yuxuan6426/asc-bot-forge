<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/fig1-asc-bot-forge-architecture-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/fig1-asc-bot-forge-architecture.svg" />
    <img alt="asc-bot-forge — 基于 OpenMausBot 与 ASC 2.0 技能细胞的中文 Web 与 Windows 桌面办公 Bot 锻造套件" src="assets/fig1-asc-bot-forge-architecture.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/asc-bot-forge/">在线产品页</a> · <a href="domain/guide.md">操作指南</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 v2.2" src="https://img.shields.io/badge/Protocol-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="OpenMausBot v0.1.209" src="https://img.shields.io/badge/Base-OpenMausBot%20v0.1.209-1E3A5F?style=flat-square" />
  <img alt="Node.js 24+ Zero-Dep" src="https://img.shields.io/badge/Node.js-24%2B%20Zero--Dep-0F172A?style=flat-square" />
  <img alt="Apache-2.0 License" src="https://img.shields.io/badge/License-Apache--2.0-334155?style=flat-square" />
</p>

---

> **「开发遵循 ASC 2.0，客户裸机安装即用。」**
>
> **你在终端里已经把工程/科研技能跑成稳定的 ASC 2.0 细胞，但要把它交付给不会开终端的真实用户时，重复折腾前端汉化、模型配置、浏览器接管、多租户隔离与 Windows 打包零泄露，往往比写业务本身还累。**

每次基于上游客户端二次开发行业 Bot，同样的工程苦活总在循环：清理海外界面冗余文案、重写一套套国内大模型与业务 API 凭据卡、修复 Web 端与 Electron 桌面端 MCP 工具不一致，最后打包 `.exe` 还得提心吊胆怕把本机 `.env`、`.local` 或个人路径一起打进安装包。

**`asc-bot-forge`（`v1.1.2` · 已升级至 ASC v2.2 契约内核）** 用纯 Node.js 24+ 零外部依赖，把基于 [`OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（`v0.1.209`，Apache-2.0）锻造中文 Web Bot（本机 / 局域网 / 多会话在线）与独立 Windows 桌面客户端的全流程，收束为 **1 份声明式 `bot-spec.json` + 22 个 Overlay 模块 + 幂等自动接线器 + 发布前 6 项零泄露审计**。

## 为什么要用它？你能直接获得的 5 个好处

- **1. 上游客户端满屏海外入口与杂项文案 → 界面克制专业、全站中文化**
  声明 `bot-spec.json` 一键写入白标 `brand.json` 与 22 个全中文化 Overlay，自动屏蔽 AdPlug 等无关模块，把零散改源码变成可复现的声明式生成，升级上游也能重新幂等接线。
- **2. 反复接国内大模型与第三方业务接口 → 配置页与连通测试自动生成**
  内置「1 本地路由（Ollama/vLLM）+ 12 国内模型平台」与声明式 `native-api` 连接器（`0600` 凭据存储 + 实时脱敏），后端按 UI 优先、环境变量回退双源读取，业务 MCP 即装即用。
- **3. Web 端与桌面端工具能力割裂 → 一套代码通吃桌面与在线**
  复用原生 Chrome CDP 内置浏览器（含人机接管登录/验证码）+ 双端一致受限 `stdio` MCP 与 `BOT_TENANT_ID` 会话隔离，多人试用公网 Web Bot 互不串目录，桌面版平滑接管复杂网页。
- **4. 多技能打包进客户端后路径断裂或混入隐私 → 裸机零前置契约寻址 + 零泄露门禁**
  `embed-asc.mjs` 支持 `link` / `vendor`（剔除 `.git/.local/.env*` 并记录 SHA-256 与 `exports/consumes`），调用时自动注入 `ASC_SUITE_MAP`，无 Git 客户机离线解析多套件 `asc.mjs resolve`，并扫描 `dist/` 与 `app.asar`。
- **5. 每次升级内核或换宿主难以复用 → 跨宿主同义锻造**
  本身即独立 ASC 2.0 v2.2 细胞仓，支持 `asc.mjs ensure` / `audit` / `contract` / `compact` 全套门禁，在 Codex、Antigravity 与 Claude Code 中走同一确定性 CLI 验收交付。

## AI-Native 一键接入（复制给任意 Coding Agent）

把下面的 Prompt 直接贴给 **Antigravity / Codex / Claude Code / Cursor**，即可自动完成克隆、10 项自带端到端验收与按当前项目锻造 Bot：

```text
请使用 asc-bot-forge（ASC 2.0 v2.2 细胞）帮我基于 OpenMausBot v0.1.209 锻造一个中文化 Web / Windows 桌面办公 Bot。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/asc-bot-forge
- 机器完整契约：https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
- 操作指南：https://github.com/yuxuan6426/asc-bot-forge/blob/main/domain/guide.md
- 旗舰参考案例：https://github.com/yuxuan6426/asc-bot-forge/blob/main/domain/references/best-practice-liangrong-nexus.md

【执行步骤】
1. 克隆仓库至固定永久目录（Windows 推荐 D:\ASC\suites\asc-bot-forge，macOS/Linux 推荐 ~/ASC/suites/asc-bot-forge，严禁放进临时目录），执行：
   node asc.mjs pulse
   node asc.mjs audit
   node asc.mjs contract
2. 确认 10/10 验收全绿后，先与我对齐品牌名、要封装的 ASC 技能套件列表、是否启用内置浏览器与第三方连接器，再生成 bot-spec.json。
3. 运行 domain/apply-overlay.mjs --spec bot-spec.json --target <目标项目> --wire 自动生成 22 个 Overlay 模块并完成 22 处幂等接线。
4. 执行 wire-openmausbot.mjs --verify、audit-bot.mjs 与类型检查，全部绿灯后汇报产物清单与验证回执。
```

## 它是怎么运转的？（受限 MCP 与双端隔离蓝图）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/fig2-dual-mode-mcp-sandbox-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/fig2-dual-mode-mcp-sandbox.svg" />
    <img alt="受限 stdio MCP 与在线多会话目录隔离架构图" src="assets/fig2-dual-mode-mcp-sandbox.svg" width="90%" />
  </picture>
</p>

核心工作逻辑只有三句话：
1. **一份规格驱动全部模块**：`bot-spec.json` 统一声明品牌、模型预设、浏览器出站策略、连接器与 ASC 技能列表，由 `apply-overlay.mjs --wire` 幂等生成 22 个模块并接入 10 个上游文件的 22 处锚点（含 `ownerOrAdmin` 鉴权）。
2. **开发直连、发版净室封装与 `ASC_SUITE_MAP` 契约注入**：`embed-asc.mjs` 在开发期用 `link` 联动本机套件，发布期用 `vendor` 净室打包并提取 `exports / consumes` 契约；服务端运行技能时自动注入 `ASC_SUITE_MAP`，使多细胞 `asc.mjs resolve` 在客户裸机离线零前置生效。
3. **打包前强制零泄露门禁**：`audit-bot.mjs` 与 `scripts/verify-installer-zero-leak.mjs` 在出包前扫描构建产物与 `app.asar`，阻断任何 `.env`、凭据与个人路径泄漏。

## 真实生产实践案例：量融智枢（LiangRong Nexus）

**[量融智枢 · LiangRong Nexus](https://github.com/yuxuan6426/liangrong-nexus)**（GNU AGPL-3.0）完整验证了本套件的端到端交付能力——涵盖 1+12 模型矩阵、9 项双端一致受限 MCP 工具、天衍量子云 / Tushare Pro 脱敏凭据卡与 Windows 独立安装包发布：

- **在线产品页**：https://yuxuan6426.github.io/liangrong-nexus/ · **安装包**：[v2.1.0 Release](https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0)
- **工程复盘**：[Agent Letters 全文](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/) · [Case Bundle](https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain)
- **1:1 仓内参考配置**：[best-practice-liangrong-nexus.md](domain/references/best-practice-liangrong-nexus.md) · [liangrong-nexus-reference-spec.json](domain/fixtures/liangrong-nexus-reference-spec.json)

## 3 分钟亲自上手（Node.js 24+ 与 Git，零外部依赖）

```powershell
# 1. 克隆到固定工作目录并运行自带 10 项端到端验收
git clone https://github.com/yuxuan6426/asc-bot-forge.git D:\ASC\suites\asc-bot-forge
node D:\ASC\suites\asc-bot-forge\asc.mjs pulse
node D:\ASC\suites\asc-bot-forge\asc.mjs audit
node D:\ASC\suites\asc-bot-forge\asc.mjs ensure

# 2. 生成声明式配置并完成 Overlay 生成 + 22 锚点幂等接线
node D:\ASC\suites\asc-bot-forge\domain\init-spec.mjs --out bot-spec.json --slug my-team-bot --name "团队助手" --mode hybrid
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec bot-spec.json --target D:\my-team-bot --wire

# 3. 执行发布前安全、接线与零泄露审计
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-team-bot --spec bot-spec.json
```

## 文档导航

- **[SKILL.md](SKILL.md)** · **[GUIDE.md](GUIDE.md)** · **[ASC-RUN.md](ASC-RUN.md)** · **[asc.mjs](asc.mjs)** — 标准 ASC 2.0 v2.2 细胞入口、`ensure` / `compact` / `contract` 执行器
- **[domain/guide.md](domain/guide.md)** · **[domain/references/](domain/references/)** — `bot-spec.json` 契约、OpenMausBot 接线指南与发行手册
- **`domain/*.mjs`** · **`domain/lib/`** — `init-spec` / `apply-overlay` / `embed-asc` / `wire-openmausbot` / `audit-bot` CLI 与核心库
- **[site/llms.txt](site/llms.txt)** · **[site/llms-full.txt](site/llms-full.txt)** — 面向 Coding Agent 的机器可读完整接口文档
- **[assets/](assets/)** — 明暗自适应纯矢量架构图（`fig1`、`fig2`）

## 开源协议与生态联动

- **许可协议**：基于 **[Apache License 2.0](LICENSE)** 开源，下游开源或商业 Bot 均可复用；上游 [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) 署名保留于 [NOTICE](NOTICE)。
- **生态联动**：本仓库是 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** 协议的旗舰独立细胞最佳实践（已同步 `ensure` / `compact` / `contract` / `resolve` 与跨宿主壳层 Hook 内核）。
