---
{"type":"method","title":"双端同权与同步 MCP 挂载","description":"通过内置受限 stdio MCP 解耦 Electron GUI，配合 waited(index) 消除首轮竞态并支持在线多会话租户沙箱。"}
---

# 双端同权与同步 MCP 挂载

## 根因与问题
1. OpenMausBot 原生本地文件与终端控制强依赖 Electron 桌面进程，在纯浏览器 Web 模式下会直接拦截并提示只能在桌面客户端使用。
2. 若内置 MCP 服务仅异步初始化，用户在新建会话发出第一条消息时会出现工具尚未就绪的竞态漏调。
3. 在线多人共用同一 Web 实例时，直接共享单个工作区目录会引发跨用户文件串读与覆盖风险。

## 可复用解法
1. 在服务端内置零外部依赖的 `bot-workspace-mcp.ts`（stdio JSON-RPC 2.0），将工作区读写、受控 ASC 技能执行与第三方只读接口统一收敛到 MCP 层，彻底摆脱 Electron GUI 依赖。
2. 在 `chat-mcp-tools.ts` 中通过 `await waited(index)` 强制同步等待内置 MCP 就绪后再进入推理，并设置 `ask: false` 免审批弹窗、由服务端硬编码 `realpathSync` 路径围栏与 `.env` 禁读名单兜底。
3. 在线模式通过环境变量 `BOT_ONLINE_SANDBOX=1` + 合法正则校验后的 `BOT_TENANT_ID` 将根路径隔离至 `sessions/<tenantId>/workspace`，并由实时子进程烟测验证跨租户 `../` 访问被拒绝。
