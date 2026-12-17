# asc-bot-forge

**基于 [`OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（Apache-2.0）与本地 ASC 2.0 技能套件，通过一份 `bot-spec.json` 锻造界面简洁、全中文化、内置「1 个本地模型/路由 + 12 家国内主流模型平台」与可扩展第三方连接器的 Web Bot（本机 / 局域网 / 多会话在线）及 Windows 独立桌面客户端。**

简体中文 | [English](README.en.md) · [在线产品页](https://yuxuan6426.github.io/asc-bot-forge/) · [llms.txt](https://yuxuan6426.github.io/asc-bot-forge/llms.txt) · [llms-full.txt](https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt) · [使用文档](domain/guide.md) · [Apache-2.0](LICENSE) · [案例：量融智枢](https://github.com/yuxuan6426/liangrong-nexus)

---

## 解决什么问题

把面向工程或科研的 ASC 技能套件封装为可分发给普通用户的桌面客户端或在线演示 Web Bot 时，通常会遇到四类重复工作：

- **上游界面冗余与残留文案**：原生客户端包含无关的海外配置入口、未汉化文字以及 `MausBot / 烹饪中 / Skill Burger` 等非产品文案；
- **Web 与桌面端能力不一致**：上游本地工具依赖 Electron 桌面进程，在浏览器 Web 端直接对话会报错；
- **模型与第三方接口重复接入**：每接入一家国内模型平台或业务 API（如量子云、金融行情、检索服务），都要重复写凭据保存、脱敏显示与连通测试；
- **打包泄露与公网目录冲突**：构建 Windows `.exe` 或打包本地技能时容易混入 `.env` / `.local` 文件；多人共用公网 Web 实例时容易互相覆盖工作区文件。

`asc-bot-forge` 使用纯 Node.js 24+ 标准库（零外部 npm 依赖），将上述工程步骤整理为 **声明式 `bot-spec.json` + 参数化 Overlay 模板 + 发布前 5 项安全检查**：

![asc-bot-forge OpenMausBot 二次开发与 Bot 锻造架构图](assets/fig1-asc-bot-forge-architecture.svg)

---

## 核心能力

- **界面精简与 1+12 模型平台矩阵** · `app/src/lib/bot-product.ts` · `app/src/lib/bot-providers.ts`
  隐藏无关上游设置项与英文残留，内置 1 套本地模型/路由配置（Ollama / LM Studio / vLLM）+ 12 家国内主流 OpenAI 兼容平台（阿里云百炼、硅基流动、DeepSeek、智谱 BigModel、月之暗面 Kimi、火山方舟、腾讯混元、百度千帆、MiniMax、阶跃星辰、讯飞星火、百川智能）及自定义接口，支持 `/v1/models` 实时拉取与全角色默认模型同步。
- **双模 ASC 2.0 套件封装** · `domain/embed-asc.mjs`
  在 `bot-spec.json` 中声明 `ascSuites[]`：开发期使用 `mode: "link"` 直连本地 ASC 目录；分发期使用 `mode: "vendor"` 复制进 `embedded-skills/<suite>/`（自动排除 `.git` / `.local` / `.env*` / `node_modules` 并生成 SHA-256 清单），通过白名单工具 `run_asc_skill` 统一调用。
- **声明式第三方连接器** · `app/server/bot-connectors.ts` · `BotConnectorsPanel.tsx`
  无需修改核心前后端代码：声明 `native-api` 自动生成设置页脱敏凭据卡（`已配置 · 尾号 xxxx`）、连通测试按钮与零依赖 HTTPS MCP 工具；声明 `external-mcp` 自动输出独立的 `stdio` / `http` MCP 挂载配置。
- **双端一致的受限 MCP 与多会话沙箱** · `app/server/bot-workspace-mcp.ts`
  脱离 Electron GUI 依赖，Web 端与 Windows 桌面端共享同一套工具；公网 `online-web` / `hybrid` 模式下开启 `BOT_ONLINE_SANDBOX=1`，按 `BOT_TENANT_ID` 将每个用户限制在 `sessions/<tenantId>/workspace/` 内，配合 `realpathSync` 路径检查、`.env` 禁止读取与输出密钥脱敏。

![受限 stdio MCP 与在线多会话目录隔离架构图](assets/fig2-dual-mode-mcp-sandbox.svg)

---

## 实际应用案例：量融智枢（LiangRong Nexus）

**量融智枢（LiangRong Nexus）** 是本套件的真实生产参考案例，完整落地了界面精简、1+12 本地与国内模型平台接入、双端一致受限 MCP（9 项工具）、中国电信天衍量子云 / Tushare Pro 脱敏凭据卡与连通测试、展开式工具链 UI 以及经敏感信息检查的 Windows 安装包发布流程：

- **开源仓库（GNU AGPL-3.0）**：https://github.com/yuxuan6426/liangrong-nexus
- **在线产品页**：https://yuxuan6426.github.io/liangrong-nexus/
- **Windows 独立安装包（v2.1.0）**：https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0
- **工程复盘与案例包（Agent Letters）**：[阅读全文](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/) · [Case Bundle](https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain)
- **套件内 1:1 对应文档与参考配置**：[`best-practice-liangrong-nexus.md`](domain/references/best-practice-liangrong-nexus.md) · [`liangrong-nexus-reference-spec.json`](domain/fixtures/liangrong-nexus-reference-spec.json)

---

## 快速开始（开发者 CLI）

前提：Node.js `>= 24` 与 Git。将本仓库克隆至固定长期目录（例如 `D:\ASC\suites\asc-bot-forge` 或 `~/asc-bot-forge`，避免放在临时目录）：

```powershell
# 1. 克隆到固定工作目录
git clone https://github.com/yuxuan6426/asc-bot-forge.git D:\ASC\suites\asc-bot-forge

# 2. 初始化本地运行时状态并执行自带端到端测试（含真实 stdio MCP 与租户沙箱子进程测试）
node D:\ASC\suites\asc-bot-forge\asc.mjs pulse
node D:\ASC\suites\asc-bot-forge\asc.mjs audit

# 3. 生成声明式配置 bot-spec.json
node D:\ASC\suites\asc-bot-forge\domain\init-spec.mjs --out bot-spec.json --slug my-team-bot --name "团队助手" --mode hybrid

# 4. 生成 Overlay 模块并封装声明的 ASC 套件到目标 OpenMausBot 仓库
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec bot-spec.json --target D:\my-team-bot

# 5. 运行发布前 5 项安全与文案检查
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-team-bot --spec bot-spec.json
```

### Agent-Native 接入协议（发给 Coding Agent）

可将以下结构化协议直接粘贴给 Google Antigravity、Codex、Claude Code 或 Cursor，或直接向 Agent 提供 [`/llms-full.txt`](https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt)：

```text
CONTEXT_URL : https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
REPO        : https://github.com/yuxuan6426/asc-bot-forge.git
INSTALL_ROOT: D:\ASC\suites\asc-bot-forge (macOS/Linux: ~/asc-bot-forge)

STEPS:
1. 读取 CONTEXT_URL 获取完整 bot-spec.json 字段、5 处 OpenMausBot 接线点与 CLI 参数。
2. 克隆 REPO 至固定目录 INSTALL_ROOT（禁止放进 /tmp），执行：
   node asc.mjs pulse
   node asc.mjs audit
3. 基于当前项目生成 bot-spec.json，运行 apply-overlay.mjs 并完成 5 处接线。
4. 运行 audit-bot.mjs 检查残留文案、密钥与隔离规则。

VERIFY:
- asc.mjs audit 返回 ok:true 且 exit 0
- audit-bot.mjs 返回 errors:[] 且 exit 0
```

---

## 仓库目录导览

| 目录 / 文件 | 用途 |
| :--- | :--- |
| `SKILL.md` · `GUIDE.md` · `asc.mjs` | 标准 ASC 2.0 技能入口、检查点执行器与跨宿主绑定命令 |
| `domain/lib/` | 配置校验（`spec.mjs`）、Overlay 生成（`render-overlay.mjs`）、双模封装（`embed-asc.mjs`）与发布检查（`audit-bot.mjs`） |
| `domain/*.mjs` | `init-spec.mjs`、`apply-overlay.mjs`、`embed-asc.mjs`、`audit-bot.mjs` 四个独立 CLI 与 `adapter.mjs` 测试套件 |
| `domain/references/` · `domain/okf/` | `bot-spec.json` 契约、OpenMausBot 5 处接线指南、部署发行指南与 OKF 0.3 实战记录 |
| `site/` | 交互式产品页源代码，含机器可读 [`llms.txt`](site/llms.txt) 与 [`llms-full.txt`](site/llms-full.txt) |
| `assets/` | 架构矢量图（SVG + 2× PNG） |

---

## 开源协议与致谢

- 本项目基于 **[Apache License 2.0](LICENSE)** 发布，下游开源或商业 Bot 项目均可复用。
- 上游基座为开源 Apache-2.0 项目 [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（署名保留于 [`NOTICE`](NOTICE)）。
- 实际应用案例与工程复盘：[`yuxuan6426/liangrong-nexus`](https://github.com/yuxuan6426/liangrong-nexus) · [Agent Letters 复盘](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/)。
