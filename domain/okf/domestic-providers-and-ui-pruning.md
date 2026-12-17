---
{"type":"method","title":"国产算力矩阵与界面去外显","description":"收敛上游繁杂海外驱动为本地+12家国内官方平台，支持实时拉取模型 ID 并净化所有上游外显文本。"}
---

# 国产算力矩阵与界面去外显

## 根因与问题
1. 上游 OpenMausBot 默认暴露大量海外 CLI/云驱动入口与开发态调试页，国内用户首次配置极易选错驱动或受网络阻断。
2. 原生界面中存在 `烹饪中`、`Skill Burger`、`正在琢磨`、`OpenMausBot` 及未翻译英文标签，削弱专业产品观感。

## 可复用解法
1. 通过 `BOT_PRODUCT_MODE = true` 与 `BOT_ALLOWED_SETTINGS_PAGES` 白名单裁剪设置侧边栏，并将模型实例严格限定在 `openai-compat` 驱动族下。
2. 预置「本地模型/路由 + 阿里云百炼 + 硅基流动 + DeepSeek + 智谱 + 月之暗面 + 火山方舟 + 腾讯混元 + 百度千帆 + MiniMax + 阶跃星辰 + 讯飞星火 + 百川 + 自定义」矩阵，提供 `/api/bot/probe-models` 实时拉取模型 ID 与 `/api/bot/apply-default-model` 全角色一键同步。
3. 用展开式 `<BotToolchainRun />` 展示中文领域环节名、参数胶囊与耗时，并在 `audit-bot.mjs` 中固化禁词表自动扫描防回潮。
