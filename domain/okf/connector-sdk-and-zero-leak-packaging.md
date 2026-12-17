---
{"type":"method","title":"声明式第三方插件与零泄露打包","description":"以声明式 connectors[] 统一管理第三方 API 脱敏凭据卡与外部 MCP 服务，并在 Windows 打包前执行零泄露审计。"}
---

# 声明式第三方插件与零泄露打包

## 根因与问题
1. 每接入一个新外部能力（如量子云、金融行情、检索或运维平台）都手写前后端凭据存储与连通测试接口，既重复又容易在日志或前端响应中泄露明文密钥。
2. 在开发机直接构建 `electron-builder` 安装包或 `vendor` 封装本地 ASC 套件时，容易意外带入 `.env`、`.local/hosts.json` 或本机用户名绝对路径。

## 可复用解法
1. 在 `bot-spec.json` 中用统一 `connectors[]` 声明第三方能力：`native-api` 自动渲染脱敏尾号密钥卡（`已配置 · 尾号 xxxx`）+ 一键「测试连通」+ 零依赖 HTTPS MCP 工具；`external-mcp` 自动输出标准外部 MCP 注册表。
2. 封装 ASC 套件时，分发模式 `vendor` 强制过滤 `.git`、`.local`、`node_modules`、`.env*`、`.sqlite` 与 `.log`，并为每份文件记录 SHA-256。
3. 打包与发布前强制执行 `audit-bot.mjs` 5 维门禁，确保零密钥、零敏感文件、零个人路径且完整保留上游 Apache-2.0 `NOTICE`。
