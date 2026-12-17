# 最佳实践标杆案例：量融智枢（LiangRong Nexus）

**量融智枢（LiangRong Nexus）** 是本套件 `asc-bot-forge` 从真实生产项目中沉淀而来的官方标杆实现：将量子-经典混合组合优化算法引擎、6+1 项开放标准 `SKILL.md` 技能、中国电信天衍超导量子云与 Tushare Pro 行情接口，完整封装为 Web 端与 Windows 桌面端 100% 一致的四角色多智能体工作台。

## 在线实证入口

- **开源主仓库（GNU AGPL-3.0）**：https://github.com/yuxuan6426/liangrong-nexus
- **在线产品页（GitHub Pages）**：https://yuxuan6426.github.io/liangrong-nexus/
- **Windows 独立桌面客户端（v2.1.0，经 5,956 文件零密钥审计）**：https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0
- **工程深度复盘文章（Agent Letters）**：https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/
- **可复用案例包（Case Bundle）**：https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain
- **可运行参考配置**：[`domain/fixtures/liangrong-nexus-reference-spec.json`](../fixtures/liangrong-nexus-reference-spec.json)

---

## 1-to-1 工程能力映射表

| `asc-bot-forge` 通用抽象 | 量融智枢生产落地模块 | 解决的核心痛点 |
| :--- | :--- | :--- |
| `brand` + `bot-product.ts` | `app/src/lib/qf-product.ts` + `zh.json` | 隐藏上游无关开发控件，全中文品牌纯净化，零 `MausBot / 烹饪中 / Skill Burger` 外显 |
| `providers`（1+12 模型预设矩阵） | `app/src/lib/qf-providers.ts` + `server/qf-model-providers.ts` | 本地路由 + 12 家国内主流 OpenAI 兼容模型平台，支持 `/v1/models` 实时拉取与一键全角色同步 |
| `connectors[]`（`native-api` 契约） | `QfQuantumKeyCard.tsx` + `qf-tianyan-client.ts`；`QfTushareCard.tsx` + `qf-tushare-client.ts` | 设置页自动呈现脱敏尾号密钥卡（`已配置 · 尾号 xxxx`）与一键「测试连通」（实测天衍 13 台设备与 Tushare 交易日历实时返回），后端零依赖 HTTPS 直连 |
| `bot-workspace-mcp.ts` + `waited(index)` | `app/server/qf-workspace-mcp.ts` + `chat-mcp-tools.ts` | 彻底解耦 Electron GUI，Web 端与 Windows 安装版同享 9 项工作区与技能工具；硬编码 `realpathSync` 路径围栏、`.env` 禁读与动态输出密钥脱敏 |
| `BotToolchainRun.tsx` + `bot-tool-labels.ts` | `app/src/components/QfToolchainRun.tsx` + `qf-tool-labels.ts` | 执行期自动展开终端感「量子金融工具链执行流」（环节名 + 参数胶囊 + 耗时），回复后自动收起为单行摘要条 |
| `start-bot-web.ps1` + `build-win-installer.ps1` | `scripts/start-qf-web.ps1` + `启动量融智枢Web版.cmd` + NSIS 零泄露打包 | 双形态交付：开发者双击直开本机/局域网/反代 Web 端，普通用户零环境安装 `QF-Bot-0.1.184-setup.exe` |

---

## 快速复刻参考流程

```powershell
# 1. 参考量融智枢规范初始化自己的领域 Bot 配置
Copy-Item D:\ASC\suites\asc-bot-forge\domain\fixtures\liangrong-nexus-reference-spec.json .\my-bot-spec.json

# 2. 按你的业务修改 brand / ascSuites / connectors / team，再一键注入 Overlay
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec .\my-bot-spec.json --target D:\my-domain-bot

# 3. 执行 5 维品牌纯净、零密钥泄露与安全围栏审计
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-domain-bot --spec .\my-bot-spec.json
```
