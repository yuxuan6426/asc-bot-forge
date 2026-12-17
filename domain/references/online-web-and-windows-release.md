# 在线 Web Bot 部署与 Windows 桌面安装包发行规范

## 一、单机 / 局域网 Web 模式（`local-desktop`）
```powershell
# 本机免配对后台启动并直开浏览器
.\scripts\start-bot-web.ps1

# 局域网协作与路演演示（自动关闭本机免配对，启用配对保护）
.\scripts\start-bot-web.ps1 -Lan
```

## 二、公网在线多用户 Web 模式（`online-web` / `hybrid`）
1. 在 `.env` 中设置强随机 `${ENV_PREFIX}_AUTH_TOKEN` 与 `BOT_ONLINE_SANDBOX=1`；
2. 使用生成的 `deploy/nginx-bot.conf`（或宝塔 / Caddy / cloudflared）配置 HTTPS 与 WebSocket 透传，并由前置鉴权网关注入用户标识请求头（默认 `X-Bot-Tenant-Id`，仅接受 `^[a-zA-Z0-9_-]{1,64}$`）；
3. 服务端按请求租户将 `BOT_TENANT_ID` 传入 `bot-workspace-mcp.ts`，全部读写与技能运行自动隔离在 `<workspaceRoot>/sessions/<tenantId>/workspace/` 内，跨租户 `../` 访问和 `.env` 探测一律硬编码阻断；
4. 定期清理超时闲置会话目录，严禁将公网凭据直接写入前端构建产物。

## 三、Windows 独立桌面安装包发行（NSIS `.exe`）
1. 打包前先将需要随安装包分发的 ASC 套件设为 `mode: "vendor"`，运行 `embed-asc.mjs` 确保剥离 `.git` / `.local` 并生成 SHA-256 清单；
2. 执行 `.\scripts\build-win-installer.ps1` 完成 `pnpm run typecheck` 与 `pnpm run package:win`；
3. **强制发布前零泄露取证门禁**：
   - 核验 `app/dist`、`app/dist-server`、`app/release/win-unpacked`（含解包 `app.asar`）及最终 `setup.exe`；
   - 确认 0 真实密钥命中、0 `.env` / 凭据文件混入、0 本机个人用户目录绝对路径残留；
   - 计算并公布安装包 SHA-256 校验值；
   - 无源码终端双击安装后，首次打开自动在 `文档\<品牌名>工作区` 创建隔离工作目录，用户在设置页自行填入大模型与第三方凭据即可使用。
