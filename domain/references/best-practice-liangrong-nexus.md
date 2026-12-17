# 实际应用案例：量融智枢（LiangRong Nexus）

**量融智枢（LiangRong Nexus）** 是 `asc-bot-forge` 的真实生产参考案例：将量子-经典混合组合优化引擎、6+1 项开放标准 `SKILL.md` 技能、中国电信天衍量子云与 Tushare Pro 行情接口，封装为 Web 版与 Windows 桌面端能力一致的四角色多智能体工作台。

## 公开参考链接

- **开源仓库（GNU AGPL-3.0）**：https://github.com/yuxuan6426/liangrong-nexus
- **在线产品页**：https://yuxuan6426.github.io/liangrong-nexus/
- **Windows 独立安装包（v2.1.0）**：https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0
- **工程复盘文章（Agent Letters）**：https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/
- **可复用案例包（Case Bundle）**：https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain
- **参考配置文件**：[`domain/fixtures/liangrong-nexus-reference-spec.json`](../fixtures/liangrong-nexus-reference-spec.json)

---

## 模块 1:1 映射表

| `asc-bot-forge` 模块 | 量融智枢落地文件 | 解决的问题 |
| :--- | :--- | :--- |
| `brand` + `bot-product.ts` | `app/src/lib/qf-product.ts` + `zh.json` | 隐藏无关设置项，全中文界面，清除 `MausBot / 烹饪中 / Skill Burger` 残留 |
| `providers`（1+12 模型矩阵） | `app/src/lib/qf-providers.ts` + `server/qf-model-providers.ts` | 本地路由 + 12 家国内主流 OpenAI 兼容平台，支持 `/v1/models` 实时拉取与全角色同步 |
| `connectors[]`（`native-api`） | `QfQuantumKeyCard.tsx` + `qf-tianyan-client.ts`；`QfTushareCard.tsx` + `qf-tushare-client.ts` | 设置页渲染脱敏尾号密钥卡（`已配置 · 尾号 xxxx`）与连通测试（天衍 13 台设备与 Tushare 交易日历实时返回） |
| `bot-workspace-mcp.ts` + `waited(index)` | `app/server/qf-workspace-mcp.ts` + `chat-mcp-tools.ts` | 脱离 Electron GUI 依赖，Web 与桌面共享 9 项工作区和技能工具；服务端执行 `realpathSync` 路径检查、`.env` 禁读与输出密钥脱敏 |
| `BotToolchainRun.tsx` + `bot-tool-labels.ts` | `app/src/components/QfToolchainRun.tsx` + `qf-tool-labels.ts` | 运行中展开中文工具链步骤（环节名 + 参数 + 耗时，覆盖 `agent_browser_*` 内置浏览器操作），回复后收起为单行摘要 |
| `bot-browser-policy.ts` + `wire-openmausbot.mjs` | `OpenMausBot v0.1.209` `server/browser/` + 13 处自动锚点 | 启用原生内置浏览器、人工接管（`personControl`）、网络出口策略与品牌 `brand.json` 种子，屏蔽上游商业赞助卡片 |
| `start-bot-web.ps1` + `build-win-installer.ps1` | `scripts/start-qf-web.ps1` + `启动量融智枢Web版.cmd` + NSIS 打包 | 双端交付：开发者直开本机/局域网/公网 Web 版，终端用户安装 `QF-Bot-0.1.184-setup.exe` |

---

## 参考复用步骤

```powershell
# 1. 复制量融智枢参考配置作为起点
Copy-Item D:\ASC\suites\asc-bot-forge\domain\fixtures\liangrong-nexus-reference-spec.json .\my-bot-spec.json

# 2. 按目标业务修改 brand / browser / ascSuites / connectors / team，再生成 Overlay 并自动接线
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec .\my-bot-spec.json --target D:\my-domain-bot --wire

# 3. 执行发布前 5 项安全与文案检查
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-domain-bot --spec .\my-bot-spec.json
```
