# asc-bot-forge

**将 [`OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（Apache-2.0）与本地 ASC 2.0 技能套件快速锻造为「界面纯净、全中文化、内置本地路由 + 12 家国内主流模型平台、支持声明式第三方能力独立内嵌」的 Web Bot（本机 / 局域网 / 多会话在线）与 Windows 独立桌面客户端。**

简体中文 | [English](README.en.md) · [在线产品页](https://yuxuan6426.github.io/asc-bot-forge/) · [llms.txt](site/llms.txt) · [操作手册](domain/guide.md) · [Apache-2.0 协议](LICENSE) · [标杆案例：量融智枢](https://github.com/yuxuan6426/liangrong-nexus)

---

## 为什么构建 `asc-bot-forge`

把面向工程与科研的 ASC 技能套件封装成可交付给普通用户或在线演示的多智能体 Bot 时，往往会反复踩中四类痛点：

- **上游外显冗余**：原生客户端自带海外驱动入口、英文漏词与 `MausBot / 烹饪中 / Skill Burger` 等非产品化文案，首次上手阻力大；
- **Web 与桌面能力割裂**：上游本地工具强依赖 Electron GUI 进程，切到浏览器 Web 端直接报错；
- **国产模型与第三方数据重复造轮子**：每接入一个国内大模型开放平台或外部业务 API（如量子云、金融行情、内部检索），都要手写凭据存储、脱敏回显与连通测试；
- **分发与公网安全风险**：打包 Windows `.exe` 或内嵌本地 ASC 套件时容易带入 `.env`、`.local` 私有状态，公网多人访问时容易发生工作区越权串读。

**`asc-bot-forge`** 用纯 Node.js 24+ 标准库（零第三方 npm 依赖）将整套经过生产验证的最佳实践收口为**声明式 `bot-spec.json` + 参数化 Overlay 模板引擎 + 5 维零泄露审计门禁**：

![asc-bot-forge 全景锻造架构蓝图](assets/fig1-asc-bot-forge-architecture.svg)

---

## 核心能力

- **界面纯净化与 1+12 模型接入矩阵** · `app/src/lib/bot-product.ts` · `app/src/lib/bot-providers.ts`
  隐藏无关上游控件与英文外显，预置 1 套本地模型/路由预设（Ollama / LM Studio / vLLM）+ 12 家国内主流 OpenAI 兼容平台（阿里云百炼、硅基流动、DeepSeek、智谱 BigModel、月之暗面 Kimi、火山方舟、腾讯混元、百度千帆、MiniMax、阶跃星辰、讯飞星火、百川智能）及自定义接口，支持 `/v1/models` 实时拉取与一键全角色同步。
- **双模 ASC 2.0 套件封装** · `domain/embed-asc.mjs`
  在 `bot-spec.json` 声明 `ascSuites[]`：开发期使用 `mode: "link"` 直连本机 ASC 套件；分发期使用 `mode: "vendor"` 自动净室拷贝进 `embedded-skills/<suite>/`（强力剥离 `.git` / `.local` / `.env*` / `node_modules` 并生成 SHA-256 校验清单），统一通过 `run_asc_skill` 白名单暴露给 Bot。
- **声明式第三方能力独立内嵌（Connector SDK）** · `app/server/bot-connectors.ts` · `BotConnectorsPanel.tsx`
  无需手改核心 UI 与服务端代码：声明 `native-api` 即自动在设置页渲染脱敏密钥卡（`已配置 · 尾号 xxxx`）+ 一键「测试连通」+ 零依赖 HTTPS MCP 工具；声明 `external-mcp` 即自动输出独立 `stdio` / `http` MCP 挂载清单。
- **双形态受限 MCP 与在线多会话沙箱** · `app/server/bot-workspace-mcp.ts`
  彻底解耦 Electron GUI，Web 端与 Windows 桌面端 100% 同权；公网 `online-web` / `hybrid` 模式下开启 `BOT_ONLINE_SANDBOX=1`，按 `BOT_TENANT_ID` 将每个用户隔离在独立 `sessions/<tenantId>/workspace/` 目录内，叠加 `realpathSync` 路径围栏、`.env` 绝对禁读与动态输出密钥脱敏。

![双形态受限 MCP 与在线多会话沙箱架构蓝图](assets/fig2-dual-mode-mcp-sandbox.svg)

---

## 最佳实践标杆案例：量融智枢（LiangRong Nexus）

**量融智枢（LiangRong Nexus）** 是本套件在真实科研与竞赛场景中打磨出的官方标杆产物，完整验证了去原生外显、13 家国产模型接入、双端一致受限 MCP（9 项工具）、原生天衍量子云 / Tushare Pro 脱敏凭据与连通验真、展开式专业工具链 UI 与 Windows 独立安装包零泄露发布全链路：

- **开源代码与冻结实证库（GNU AGPL-3.0）**：https://github.com/yuxuan6426/liangrong-nexus
- **在线产品页**：https://yuxuan6426.github.io/liangrong-nexus/
- **Windows 独立客户端（v2.1.0，零密钥审计通过）**：https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0
- **架构深度复盘与案例包（Agent Letters）**：[阅读全文](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/) · [Case Bundle](https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain)
- **套件内 1-to-1 对照手册与可执行参考配置**：[`best-practice-liangrong-nexus.md`](domain/references/best-practice-liangrong-nexus.md) · [`liangrong-nexus-reference-spec.json`](domain/fixtures/liangrong-nexus-reference-spec.json)

---

## 快速开始

前提：Node.js `>= 24` 与 Git。将本套件克隆到固定长期目录（如 `D:\ASC\suites\asc-bot-forge` 或 `~/asc-bot-forge`）：

```powershell
# 1. 克隆到固定工作目录（避免临时目录）
git clone https://github.com/yuxuan6426/asc-bot-forge.git D:\ASC\suites\asc-bot-forge

# 2. 首次初始化本地运行时并运行自带 6 项端到端验收测试（含真实 stdio MCP 子进程烟测与跨租户沙箱测试）
node D:\ASC\suites\asc-bot-forge\asc.mjs pulse
node D:\ASC\suites\asc-bot-forge\asc.mjs audit

# 3. 为你的新 Bot 生成声明式配置 bot-spec.json
node D:\ASC\suites\asc-bot-forge\domain\init-spec.mjs --out bot-spec.json --slug my-bot --name "星枢智脑" --mode hybrid

# 4. 注入 Overlay 模块并封装声明的 ASC 套件到目标 OpenMausBot 仓库
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec bot-spec.json --target D:\my-bot

# 5. 运行发布前 5 维品牌纯净、零密钥泄露与安全围栏审计
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-bot --spec bot-spec.json
```

### 给 AI Coding Agent 的一句话上手指令

将下面这句话发给 Google Antigravity / Codex / Claude Code / Cursor，即可自动完成安装、绑定与新 Bot 锻造：

```text
请将 https://github.com/yuxuan6426/asc-bot-forge.git 克隆到固定目录 D:\ASC\suites\asc-bot-forge（macOS/Linux 用 ~/asc-bot-forge），依次运行 node asc.mjs pulse 与 node asc.mjs audit 验证 6 项验收测试全部通过，再阅读 domain/guide.md 与 domain/references/bot-spec-schema.md，基于我的目标项目生成 bot-spec.json，执行 apply-overlay.mjs 与 audit-bot.mjs 完成 OpenMausBot 国产化二次开发与 ASC 套件封装。
```

---

## 仓库目录导览

| 目录 / 文件 | 用途 |
| :--- | :--- |
| `SKILL.md` · `GUIDE.md` · `asc.mjs` | 标准 ASC 2.0 技能入口、检查点引擎与跨宿主绑定工具 |
| `domain/lib/` | 声明式校验（`spec.mjs`）、Overlay 渲染（`render-overlay.mjs`）、双模封装（`embed-asc.mjs`）与 5 维审计（`audit-bot.mjs`） |
| `domain/*.mjs` | `init-spec.mjs`、`apply-overlay.mjs`、`embed-asc.mjs`、`audit-bot.mjs` 四个独立 CLI 与 `adapter.mjs` 验收套件 |
| `domain/references/` · `domain/okf/` | `bot-spec.json` 契约、OpenMausBot 最小 5 锚点接线手册、公网/Windows 发行手册与 OKF 0.3 实战经验 |
| `assets/` | 出版级瑞士网格纯矢量架构蓝图（SVG + 2× PNG） |

---

## 开源协议与致谢

- 本项目基于 **[Apache License 2.0](LICENSE)** 开源发布，下游任意开源或商业 Bot 项目均可无障碍复用。
- 二次开发基座适配自开源 Apache-2.0 项目 [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（详见 [`NOTICE`](NOTICE)）。
- 标杆落地案例与工程复盘：[`yuxuan6426/liangrong-nexus`](https://github.com/yuxuan6426/liangrong-nexus) · [Agent Letters 架构复盘](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/)。
