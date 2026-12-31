/* asc-bot-forge — Zero-dependency Interactive Controller (ZH/EN + Light/Dark + Agent-Native Protocol Builder) */
(() => {
  const I18N = {
    zh: {
      pageTitle: "asc-bot-forge — OpenMausBot 二次开发与双端 Bot 锻造套件",
      navFork: "方案对比",
      navLab: "核心功能",
      navBlueprint: "系统架构",
      navCase: "案例：量融智枢",
      navPrompt: "Agent 接入",
      heroEyebrow: "ASC 2.0 v2.2 CELL // OPENMAUSBOT OVERLAY",
      heroTitle: '一份配置文件，将 ASC 锻造为<br /><span class="accent">简洁 · 国产化 · 双端一致</span>的 Bot',
      heroLead:
        "基于开源 OpenMausBot（v0.1.209，Apache-2.0），自动清理冗余界面与海外推广，内置「1 个本地模型/路由 + 12 家国内主流模型平台」、原生内置浏览器（含人机接管）、双模 ASC 2.0 v2.2 套件封装（自动注入 ASC_SUITE_MAP 零前置契约寻址）与自动接线，一次输出本机/Windows 桌面端与多会话在线 Web 版。",
      heroPt1: "声明式生成与自动接线：一份 <code>bot-spec.json</code> 生成 22 个模块，<code>--wire</code> 自动完成 22 处上游锚点接线",
      heroPt2: "内置浏览器 + 契约化受限 MCP：复用原生内置浏览器与人机接管，受限 <code>stdio MCP</code> 支持多会话目录隔离与多套件 <code>ASC_SUITE_MAP</code> 零前置契约寻址",
      heroPt3: "第三方能力与打包闭环：设置页保存的凭据直接供给 MCP 并自动脱敏，内置构建产物与 <code>app.asar</code> 零泄露扫描",
      heroAiTitle: "AGENT-NATIVE // 直接交给 Coding Agent 执行",
      heroCopyBtn: "复制 Agent 协议",
      heroCustomBtn: "按宿主与模式定制 ↓",
      heroCtaCase: "查看案例：量融智枢",
      specTab1: "品牌与模型矩阵",
      specTab2: "ASC 双模封装",
      specTab3: "连接器与在线沙箱",
      act1Badge: "01 // 方案对比",
      act1Title: "为什么不建议直接手改上游源码？",
      act1Lead: "按接入、扩展与发布三个阶段，对比直接改写上游代码与 <code>asc-bot-forge</code> 声明式方案的工程差异。",
      day1Tab: "阶段一 · 初次搭建",
      day7Tab: "阶段二 · 接入新 API 与技能",
      day30Tab: "阶段三 · 打包与公网部署",
      forkOldLabel: "直接手改上游源码",
      forkNewLabel: "asc-bot-forge 声明式锻造",
      act2Badge: "02 // 核心功能体验",
      act2Title: "四项核心能力，直接交互体验",
      act2Lead: "切换下方标签：筛选 1+12 模型平台列表、查看 ASC 双模封装目录、试用第三方凭据卡片，或模拟越权调用验证 MCP 目录隔离与脱敏逻辑。",
      labTab1: "1. 1+12 模型矩阵",
      labTab2: "2. ASC 双模封装",
      labTab3: "3. 第三方连接器",
      labTab4: "4. 路径与密钥隔离测试",
      act3Badge: "03 // 系统架构",
      act3Title: "系统架构与隔离边界",
      act3Lead: "从 <code>bot-spec.json</code> 到 Web / Windows 双端产物的完整流程，以及单机与公网多会话模式下的目录隔离边界。",
      figTab1: "Fig. 01 · Bot 锻造流程架构",
      figTab2: "Fig. 02 · 受限 MCP 与多会话目录隔离",
      openSvg: "新标签查看原 SVG ↗",
      act4Badge: "04 // 实际应用案例",
      act4Title: "实际应用案例：量融智枢（LiangRong Nexus）",
      act4Lead:
        "<code>asc-bot-forge</code> 的模块设计提炼自开源量子金融工作台<strong>量融智枢</strong>——已交付本机/在线 Web 版与经敏感信息检查的 Windows 安装包，可直接参考其配置文件复现同类应用。",
      caseHeading: "量融智枢与套件模块 1:1 对应关系",
      caseCol1: "通用模块",
      caseCol2: "量融智枢落地实现",
      caseRow1: "清理上游冗余控件，全中文界面与 4 角色协作工作台",
      caseRow2: "本地路由 + 百炼 / 硅基 / DeepSeek 等 12 家国内平台模型拉取",
      caseRow3: "中电信天衍量子云（实测 13 台设备）+ Tushare Pro 脱敏凭据卡",
      caseRow4: "9 项受限工具同步挂载，6+1 量子金融技能在 Web 与桌面端一致",
      caseRow5: "运行中展开中文工具链步骤与耗时，回复完成后收起为单行摘要",
      caseBtnRepo: "开源仓库 ↗",
      caseBtnPages: "在线产品页 ↗",
      caseBtnExe: "Windows 安装包 ↗",
      caseBtnArticle: "Agent Letters 复盘 ↗",
      caseImgTab1: "实拍 1 · 主工作台与展开式工具链",
      caseImgTab2: "实拍 2 · 天衍 13 设备与 Tushare 连通测试",
      act5Badge: "05 // AGENT 接入协议",
      act5Title: "按宿主与部署形态，生成可执行 Agent 任务协议",
      act5Lead:
        "选择你的 Coding Agent、部署形态与起始模板，即时生成包含前置检查、CLI 步骤与退出判据的结构化任务协议；也可直接让 Agent 读取 <code>/llms.txt</code> 或单次读全的 <code>/llms-full.txt</code>。",
      bLabelHarness: "1. 目标 CODING AGENT",
      bLabelMode: "2. 目标部署形态",
      bLabelBase: "3. 起始配置模板",
      bModeHybrid: "双端混合",
      bModeDesktop: "本地 + Windows",
      bModeOnline: "公网多会话在线",
      bBaseLR: "参考量融智枢配置",
      bBaseStarter: "空白极简骨架",
      copyPrompt: "复制任务协议",
      copied: "已复制到剪贴板 ✓",
      openLlms: "查看 /llms.txt ↗",
      openLlmsFull: "查看 /llms-full.txt ↗",
      viewRefSpec: "查看量融智枢参考 ↗",
      footerMeta: "ASC-BOT-FORGE v1.1.2 · Apache-2.0 · OpenMausBot & ASC 2.0 v2.2"
    },
    en: {
      pageTitle: "asc-bot-forge — Declarative OpenMausBot & ASC 2.0 v2.2 Dual-Mode Bot Forge",
      navFork: "Comparison",
      navLab: "Capabilities",
      navBlueprint: "Architecture",
      navCase: "Case Study",
      navPrompt: "Agent Setup",
      heroEyebrow: "ASC 2.0 v2.2 CELL // OPENMAUSBOT OVERLAY",
      heroTitle: 'One declarative config to forge <br /><span class="accent">clean · localized · dual-mode</span> ASC Bots',
      heroLead:
        "Built on OpenMausBot v0.1.209 (Apache-2.0). Prunes unused settings and upstream sponsors, enables native Chrome CDP built-in browser automation with human handoff, bundles a 1+12 local & Chinese LLM matrix, embeds ASC 2.0 v2.2 cells with automatic ASC_SUITE_MAP zero-prereq contract resolution, auto-wires 22 upstream anchors, and ships both Windows Desktop and multi-session Online Web builds.",
      heroPt1: "Declarative synthesis & auto-wiring: one <code>bot-spec.json</code> generates 22 modules and <code>--wire</code> patches all 22 v0.1.209 anchors",
      heroPt2: "Built-in browser + contract-aware MCP: native browser & human takeover paired with multi-tenant sandboxes & automatic <code>ASC_SUITE_MAP</code> contract injection",
      heroPt3: "End-to-end connectors & bundle scan: UI-saved keys sync straight to MCP with scrubbing, plus post-build <code>app.asar</code> scanning",
      heroAiTitle: "AGENT-NATIVE // DIRECT PROTOCOL FOR CODING AGENTS",
      heroCopyBtn: "Copy Agent Protocol",
      heroCustomBtn: "Customize Harness & Mode ↓",
      heroCtaCase: "Case Study: LiangRong Nexus",
      specTab1: "Brand & LLMs",
      specTab2: "ASC Embedding",
      specTab3: "Connectors & Sandbox",
      act1Badge: "01 // COMPARISON",
      act1Title: "Why use a declarative overlay instead of hand-editing upstream?",
      act1Lead: "Compare direct upstream modifications against <code>asc-bot-forge</code> across initial setup, integration, and release stages.",
      day1Tab: "Stage 1 · Initial Setup",
      day7Tab: "Stage 2 · New APIs & Skills",
      day30Tab: "Stage 3 · Packaging & Online Web",
      forkOldLabel: "Direct Upstream Fork",
      forkNewLabel: "asc-bot-forge Declarative Forge",
      act2Badge: "02 // INTERACTIVE DEMO",
      act2Title: "Explore the four core capabilities",
      act2Lead: "Filter the 1+12 LLM preset list, inspect link vs. vendor ASC directory layouts, try the masked credential card, and test MCP path confinement and secret redaction.",
      labTab1: "1. 1+12 LLM Matrix",
      labTab2: "2. ASC link / vendor",
      labTab3: "3. Third-Party Connectors",
      labTab4: "4. Path & Secret Isolation",
      act3Badge: "03 // ARCHITECTURE",
      act3Title: "System architecture and isolation boundaries",
      act3Lead: "End-to-end build pipeline from <code>bot-spec.json</code> to Web/Windows outputs, plus local vs. online multi-tenant directory boundaries.",
      figTab1: "Fig. 01 · Bot Forging Architecture",
      figTab2: "Fig. 02 · Confined MCP & Multi-Session Isolation",
      openSvg: "Open raw SVG ↗",
      act4Badge: "04 // PRODUCTION CASE",
      act4Title: "Production Case: LiangRong Nexus",
      act4Lead:
        "<code>asc-bot-forge</code> distills the structure of <strong>LiangRong Nexus</strong> — an open-source quantum-finance workbench delivered as both a Web app and a secret-audited Windows installer.",
      caseHeading: "1-to-1 module mapping in LiangRong Nexus",
      caseCol1: "Forge Module",
      caseCol2: "Implementation in LiangRong Nexus",
      caseRow1: "Pruned upstream settings, full Chinese UI + 4-role workbench",
      caseRow2: "1 local router + 12 major Chinese LLM APIs with live /v1/models lookup",
      caseRow3: "China Telecom Tianyan Cloud (13 live devices) + Tushare Pro key cards",
      caseRow4: "9 confined tools mounted synchronously + 6+1 skills across Web & Desktop",
      caseRow5: "Live expandable toolchain steps during runs, collapsing to a 1-line summary",
      caseBtnRepo: "GitHub Repo ↗",
      caseBtnPages: "Live Site ↗",
      caseBtnExe: "Windows Installer ↗",
      caseBtnArticle: "Agent Letters Case ↗",
      caseImgTab1: "Capture 1 · Live Workbench & Toolchain",
      caseImgTab2: "Capture 2 · Tianyan + Tushare Connectivity Test",
      act5Badge: "05 // AGENT SETUP PROTOCOL",
      act5Title: "Generate an executable Agent protocol for your harness & mode",
      act5Lead:
        "Choose your Coding Agent, deployment mode, and starting template to output a structured task protocol with CLI steps and exit criteria — or point your Agent directly to <code>/llms.txt</code> or single-fetch <code>/llms-full.txt</code>.",
      bLabelHarness: "1. TARGET CODING AGENT",
      bLabelMode: "2. DEPLOYMENT MODE",
      bLabelBase: "3. STARTING TEMPLATE",
      bModeHybrid: "Hybrid (Web + Win)",
      bModeDesktop: "Local + Windows",
      bModeOnline: "Online Multi-Tenant",
      bBaseLR: "LiangRong Reference Spec",
      bBaseStarter: "Minimal Starter",
      copyPrompt: "Copy Task Protocol",
      copied: "Copied to clipboard ✓",
      openLlms: "Open /llms.txt ↗",
      openLlmsFull: "Open /llms-full.txt ↗",
      viewRefSpec: "Inspect LiangRong Reference ↗",
      footerMeta: "ASC-BOT-FORGE v1.1.2 · Apache-2.0 · OpenMausBot & ASC 2.0 v2.2"
    }
  };

  const SPEC_TABS = {
    brand: `{
  "brand": {
    "slug": "my-team-bot",
    "displayName": "团队助手",
    "theme": "linen",
    "allowedSettingsPages": ["ai", "appearance", "app"]
  },
  "providers": {
    "presets": [
      "local", "bailian", "siliconflow",
      "deepseek", "zhipu", "...1+12 presets"
    ],
    "allowCustomOpenAiCompat": true
  }
}`,
    asc: `{
  "ascSuites": [
    {
      "name": "qf-risk-graph-estimator",
      "mode": "vendor",
      // copy -> embedded-skills/ + SHA-256
      "sourcePath": "D:/ASC/suites/qf-risk-graph-estimator",
      "entrypoint": "asc.mjs"
    },
    {
      "name": "bocha-web-search",
      "mode": "link",
      // dev-time direct link to local ASC dir
      "sourcePath": "D:/ASC/suites/bocha-web-search"
    }
  ]
}`,
    conn: `{
  "browser": {
    "enabled": true,
    "engine": "chrome",
    "surface": "pane",
    "personControl": true
  },
  "deployment": {
    "mode": "hybrid",
    "online": { "sessionSandbox": true }
  },
  "connectors": [
    {
      "id": "tushare-pro",
      "kind": "native-api",
      "baseUrl": "https://api.tushare.pro",
      "credential": { "envKey": "TUSHARE_TOKEN" }
    }
  ]
}`
  };

  const TIME_FORK = {
    d1: {
      zh: [
        "阶段一：手工清理界面与调试接口",
        "逐个修改 30+ 前端文件删除英文和上游旧名称；Web 端发送首条消息时因缺少桌面驱动报错；国内模型平台需要逐个手工配置。",
        "阶段一：一份配置生成 16 个模块",
        "运行 init-spec.mjs 与 apply-overlay.mjs，自动生成界面裁剪配置、1+12 模型列表、展开式工具链 UI 与双端一致的受限 MCP。"
      ],
      en: [
        "Stage 1: Manual UI cleanup & fragile setup",
        "Hand-editing 30+ frontend files to remove upstream labels; Web sessions fail on the first tool call; domestic OpenAI-compatible APIs need repetitive manual setup.",
        "Stage 1: 16 modular files from 1 config",
        "Run init-spec.mjs and apply-overlay.mjs to generate pruned settings config, 1+12 LLM presets, expandable toolchain UI, and Web/Desktop confined MCP."
      ]
    },
    d7: {
      zh: [
        "阶段二：每接一个接口都要重写前后端",
        "新增外部 API（如量子云、金融行情）或业务技能时，需要重复编写凭据保存、尾号脱敏、连通测试按钮与前后端路由。",
        "阶段二：声明 JSON 自动生成卡片与工具",
        "在 bot-spec.json 追加一条 connectors[] 或 ascSuites[] 声明，设置页脱敏卡片、连通测试与白名单 MCP 工具自动就绪。"
      ],
      en: [
        "Stage 2: Re-coding frontend & backend per API",
        "Every new external API (quantum cloud, financial data, search) repeats credential storage, masked UI status, probe endpoints, and MCP wrappers.",
        "Stage 2: Declarative JSON -> UI card + MCP tool",
        "Append one connectors[] or ascSuites[] entry in bot-spec.json to generate masked settings cards, connectivity tests, and allowlisted MCP tools."
      ]
    },
    d30: {
      zh: [
        "阶段三：打包漏密钥与多人目录冲突",
        "构建 Windows 安装包时容易把 .env 或个人目录路径打进 app.asar；部署公网 Web 给多人试用时，所有访客共用同一目录互相覆盖文件。",
        "阶段三：发布前 5 项检查 + 多租户隔离",
        "发布前运行 audit-bot.mjs 扫描残留文案、密钥与个人路径；公网开启 BOT_ONLINE_SANDBOX=1 自动按租户隔离独立目录。"
      ],
      en: [
        "Stage 3: Packaging leaks & shared-workspace collisions",
        "Windows NSIS builds can accidentally include .env secrets or local home paths; shared online Web sessions overwrite each other's files.",
        "Stage 3: 5-check pre-release audit + tenant sandboxes",
        "audit-bot.mjs flags brand leaks, secrets, and local paths before release, while BOT_ONLINE_SANDBOX=1 isolates every online tenant under sessions/<id>/workspace/."
      ]
    }
  };

  const PROVIDERS = [
    { zh: "本地模型 / 本地路由", en: "Local Models / Local Router", host: "127.0.0.1:11434 / 1234 / 8000", cat: "local", tagZh: "本地路由", tagEn: "LOCAL" },
    { zh: "阿里云百炼 (DashScope)", en: "Alibaba Bailian (DashScope)", host: "dashscope.aliyuncs.com/compatible-mode/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "硅基流动 (SiliconFlow)", en: "SiliconFlow", host: "api.siliconflow.cn/v1", cat: "aggregator", tagZh: "聚合平台", tagEn: "AGGREGATOR" },
    { zh: "DeepSeek 开放平台", en: "DeepSeek Platform", host: "api.deepseek.com/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "智谱 BigModel (GLM)", en: "Zhipu BigModel (GLM)", host: "open.bigmodel.cn/api/paas/v4", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "月之暗面 Kimi", en: "Moonshot Kimi", host: "api.moonshot.cn/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "火山方舟 (豆包 Ark)", en: "Volcengine Ark (Doubao)", host: "ark.cn-beijing.volces.com/api/v3", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "腾讯混元 (Hunyuan)", en: "Tencent Hunyuan", host: "api.hunyuan.cloud.tencent.com/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "百度千帆 (文心 ERNIE)", en: "Baidu Qianfan (ERNIE)", host: "qianfan.baidubce.com/v2", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "MiniMax 开放平台", en: "MiniMax Platform", host: "api.minimax.chat/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "阶跃星辰 (StepFun)", en: "StepFun Platform", host: "api.stepfun.com/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "讯飞星火 (Spark)", en: "iFlytek Spark", host: "spark-api-open.xf-yun.com/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "百川智能 (Baichuan)", en: "Baichuan AI", host: "api.baichuan-ai.com/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" }
  ];

  const HARNESS_META = {
    antigravity: { name: "Google Antigravity", skillRoot: "~/.agents/skills" },
    codex: { name: "Codex", skillRoot: "~/.agents/skills" },
    claude: { name: "Claude Code", skillRoot: "~/.claude/skills" },
    cursor: { name: "Cursor", skillRoot: "~/.cursor/skills" }
  };

  const urlParams = new URLSearchParams(window.location.search);
  let lang = urlParams.get("lang") === "en" ? "en" : "zh";
  let theme = urlParams.get("theme") === "dark" ? "dark" : "light";
  let currentDay = "d1";
  let currentLab = "providers";
  let providerFilter = "all";
  let embedMode = "vendor";
  let connectorKind = "native-api";
  let currentFig = "fig1";
  let currentCaseImg = "wb";
  let builderHarness = "antigravity";
  let builderMode = "hybrid";
  let builderBase = "liangrong";

  function formatHostBreaks(url) {
    return url.replaceAll("/", "/<wbr>");
  }

  function buildQuickHeroPrompt() {
    if (lang === "zh") {
      return `SPEC: https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
REPO: https://github.com/yuxuan6426/asc-bot-forge.git -> D:\\ASC\\suites\\asc-bot-forge (macOS/Linux: ~/asc-bot-forge)
INIT: node asc.mjs pulse && node asc.mjs audit
TASK: 生成 bot-spec.json -> apply-overlay.mjs --wire -> audit-bot.mjs (exit 0)`;
    }
    return `SPEC: https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
REPO: https://github.com/yuxuan6426/asc-bot-forge.git -> D:\\ASC\\suites\\asc-bot-forge (macOS/Linux: ~/asc-bot-forge)
INIT: node asc.mjs pulse && node asc.mjs audit
TASK: generate bot-spec.json -> apply-overlay.mjs --wire -> audit-bot.mjs (exit 0)`;
  }

  function buildCustomPrompt() {
    const h = HARNESS_META[builderHarness];
    const modeNoteZh =
      builderMode === "hybrid" ? "hybrid（本机/Windows 桌面端 + 公网多会话沙箱 Web）" :
      builderMode === "local-desktop" ? "local-desktop（本机免配对 Web + Windows NSIS 安装包）" :
      "online-web（强制 online.sessionSandbox=true + Nginx 反代）";
    const modeNoteEn =
      builderMode === "hybrid" ? "hybrid (local/Windows Desktop + online multi-session Web)" :
      builderMode === "local-desktop" ? "local-desktop (no-pairing local Web + Windows NSIS installer)" :
      "online-web (enforce online.sessionSandbox=true + Nginx reverse proxy)";

    const specStepZh =
      builderBase === "liangrong"
        ? `3. 以 domain/fixtures/liangrong-nexus-reference-spec.json 为起点调整 brand/ascSuites/connectors/team，并将 deployment.mode 设为 "${builderMode}"`
        : `3. 运行 node domain/init-spec.mjs --out bot-spec.json --slug <slug> --name "<name>" --mode ${builderMode}，按项目需求补全配置`;
    const specStepEn =
      builderBase === "liangrong"
        ? `3. Copy domain/fixtures/liangrong-nexus-reference-spec.json, set deployment.mode="${builderMode}", and adapt brand/ascSuites/connectors/team`
        : `3. Run node domain/init-spec.mjs --out bot-spec.json --slug <slug> --name "<name>" --mode ${builderMode} and fill project fields`;

    if (lang === "zh") {
      return `TARGET_HARNESS: ${h.name} (skill_root: ${h.skillRoot})
CONTEXT_URL   : https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
REPO          : https://github.com/yuxuan6426/asc-bot-forge.git
INSTALL_ROOT  : D:\\ASC\\suites\\asc-bot-forge (macOS/Linux: ~/asc-bot-forge)
DEPLOY_MODE   : ${modeNoteZh}

STEPS:
1. 读取 CONTEXT_URL 获取完整 schema、5 处 OpenMausBot 接线锚点与 CLI 参数。
2. 克隆 REPO 至固定目录 INSTALL_ROOT（禁止放进 /tmp），依次执行：
   node asc.mjs pulse
   node asc.mjs audit
${specStepZh}
4. 执行 node domain/apply-overlay.mjs --spec bot-spec.json --target <TARGET_REPO> --wire 自动生成 22 个模块并完成 22 处上游接线。
5. 执行 node domain/wire-openmausbot.mjs --target <TARGET_REPO> --verify 与 node domain/audit-bot.mjs --target <TARGET_REPO> --spec bot-spec.json。

VERIFY:
- asc.mjs audit 返回 ok:true 且 exit 0
- audit-bot.mjs 返回 errors:[] 且 exit 0`;
    }
    return `TARGET_HARNESS: ${h.name} (skill_root: ${h.skillRoot})
CONTEXT_URL   : https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
REPO          : https://github.com/yuxuan6426/asc-bot-forge.git
INSTALL_ROOT  : D:\\ASC\\suites\\asc-bot-forge (macOS/Linux: ~/asc-bot-forge)
DEPLOY_MODE   : ${modeNoteEn}

STEPS:
1. Fetch CONTEXT_URL for the complete bot-spec schema, 5-anchor OpenMausBot wiring guide, and CLI reference.
2. Clone REPO into permanent INSTALL_ROOT (never /tmp), then run:
   node asc.mjs pulse
   node asc.mjs audit
${specStepEn}
4. Run node domain/apply-overlay.mjs --spec bot-spec.json --target <TARGET_REPO> --wire to generate 22 modules and auto-wire all 22 v0.1.209 anchors.
5. Run node domain/wire-openmausbot.mjs --target <TARGET_REPO> --verify and node domain/audit-bot.mjs --target <TARGET_REPO> --spec bot-spec.json.

VERIFY:
- asc.mjs audit exits 0 with ok:true
- audit-bot.mjs exits 0 with errors:[]`;
  }

  function renderBlueprint() {
    const is1 = currentFig === "fig1";
    const suffix = theme === "dark" ? "-dark" : "";
    const src = is1 ? `./assets/fig1-asc-bot-forge-architecture${suffix}.svg` : `./assets/fig2-dual-mode-mcp-sandbox${suffix}.svg`;
    document.getElementById("blueprintImg").src = src;
    document.getElementById("blueprintOpen").href = src;
    document.getElementById("blueprintCaption").textContent = is1
      ? (lang === "zh"
          ? "FIG. 01 // bot-spec.json 配置 → Overlay 生成与双模封装 → 5 项安全检查 → Web / Windows 双端产物"
          : "FIG. 01 // bot-spec.json -> Overlay & Dual-Mode Embed -> 5-Check Audit -> Web & Windows Desktop")
      : (lang === "zh"
          ? "FIG. 02 // 单机直连与公网多会话目录隔离（realpathSync 路径检查 + 敏感文件禁读 + 输出脱敏）"
          : "FIG. 02 // Local vs. Online Multi-Session Isolation (realpathSync + Secret Blocklist + Redaction)");
  }

  function renderCaseImg() {
    const isWb = currentCaseImg === "wb";
    document.getElementById("caseImg").src = isWb ? "./assets/case-liangrong-workbench.png" : "./assets/case-liangrong-settings.png";
    document.getElementById("caseImgCaption").textContent = isWb
      ? (lang === "zh"
          ? "CAPTURE 01 // 量融统筹官 4 步展开式工具链（Web 与桌面端一致）"
          : "CAPTURE 01 // 4-step expandable toolchain UI (consistent across Web & Desktop)")
      : (lang === "zh"
          ? "CAPTURE 02 // 中电信天衍 13 台设备 + Tushare Pro 连通测试设置页"
          : "CAPTURE 02 // China Telecom Tianyan (13 live devices) + Tushare Pro connectivity test");
  }

  function renderDay(day) {
    currentDay = day;
    const [oldTitle, oldBody, newTitle, newBody] = TIME_FORK[day][lang];
    document.getElementById("forkOldTitle").textContent = oldTitle;
    document.getElementById("forkOldBody").textContent = oldBody;
    document.getElementById("forkNewTitle").textContent = newTitle;
    document.getElementById("forkNewBody").textContent = newBody;
  }

  function renderLab(tab) {
    currentLab = tab;
    const host = document.getElementById("labContent");
    const isZh = lang === "zh";

    if (tab === "providers") {
      const list = providerFilter === "all" ? PROVIDERS : PROVIDERS.filter((p) => p.cat === providerFilter);
      const fLabels = isZh
        ? { all: `全部预设 (${PROVIDERS.length})`, local: "本地路由 (1)", domestic: "国内官方平台 (11)", aggregator: "聚合平台 (1)" }
        : { all: `All Presets (${PROVIDERS.length})`, local: "Local Router (1)", domestic: "Chinese Official (11)", aggregator: "Aggregator (1)" };
      host.innerHTML = `
        <div class="tab-bar" style="margin-bottom:12px;">
          <button type="button" class="tab-btn ${providerFilter === "all" ? "active" : ""}" data-pfilter="all">${fLabels.all}</button>
          <button type="button" class="tab-btn ${providerFilter === "local" ? "active" : ""}" data-pfilter="local">${fLabels.local}</button>
          <button type="button" class="tab-btn ${providerFilter === "domestic" ? "active" : ""}" data-pfilter="domestic">${fLabels.domestic}</button>
          <button type="button" class="tab-btn ${providerFilter === "aggregator" ? "active" : ""}" data-pfilter="aggregator">${fLabels.aggregator}</button>
        </div>
        <div class="provider-grid">
          ${list.map((p) => `<div class="provider-item"><strong>${isZh ? p.zh : p.en}</strong><span class="host">${formatHostBreaks(p.host)}</span><span class="provider-pill">${isZh ? p.tagZh : p.tagEn}</span></div>`).join("")}
        </div>`;
      host.querySelectorAll("[data-pfilter]").forEach((b) => {
        b.addEventListener("click", () => { providerFilter = b.dataset.pfilter; renderLab("providers"); });
      });
    } else if (tab === "embed") {
      const tree = embedMode === "vendor"
        ? (isZh
            ? `target-bot/\n├── config/asc-suites-manifest.json   # 记录每个文件的 SHA-256 与 exports / consumes 契约\n├── app/server/bot-workspace-mcp.ts   # 调用时自动注入 ASC_SUITE_MAP，客户裸机零 Git 即装即跑\n└── embedded-skills/\n    └── bocha-web-search/             # 随 .exe 或镜像打包分发\n        ├── SKILL.md\n        ├── GUIDE.md\n        ├── asc.mjs                   # 支持 asc.mjs contract (<500B) 与 resolve\n        └── domain/                   # 自动排除 .git / .local / .env / *.log`
            : `target-bot/\n├── config/asc-suites-manifest.json   # Per-file SHA-256 + exports / consumes contracts\n├── app/server/bot-workspace-mcp.ts   # Auto-injects ASC_SUITE_MAP for bare-PC offline resolve\n└── embedded-skills/\n    └── bocha-web-search/             # Bundled copy for standalone distribution\n        ├── SKILL.md\n        ├── GUIDE.md\n        ├── asc.mjs                   # Supports asc.mjs contract (<500B) & resolve\n        └── domain/                   # Excludes .git / .local / .env / *.log`)
        : (isZh
            ? `target-bot/\n└── config/asc-suites-manifest.json\n    {\n      "name": "bocha-web-search",\n      "mode": "link",                 # 开发期直连本地 ASC 目录（同步注入 ASC_SUITE_MAP）\n      "linkedPath": "D:/ASC/suites/bocha-web-search",\n      "exports": ["asc.search.web-public@1"],\n      "entrypoint": "asc.mjs"\n    }`
            : `target-bot/\n└── config/asc-suites-manifest.json\n    {\n      "name": "bocha-web-search",\n      "mode": "link",                 # Dev-time direct mount (also injected in ASC_SUITE_MAP)\n      "linkedPath": "D:/ASC/suites/bocha-web-search",\n      "exports": ["asc.search.web-public@1"],\n      "entrypoint": "asc.mjs"\n    }`);
      host.innerHTML = `
        <div class="tab-bar">
          <button type="button" class="tab-btn ${embedMode === "vendor" ? "active" : ""}" data-emode="vendor">${isZh ? "vendor（独立打包复制）" : "vendor (Bundled Copy + SHA-256)"}</button>
          <button type="button" class="tab-btn ${embedMode === "link" ? "active" : ""}" data-emode="link">${isZh ? "link（开发期直连本地目录）" : "link (Dev-Time Direct Local Mount)"}</button>
        </div>
        <pre class="code-box">${tree}</pre>`;
      host.querySelectorAll("[data-emode]").forEach((b) => {
        b.addEventListener("click", () => { embedMode = b.dataset.emode; renderLab("embed"); });
      });
    } else if (tab === "connectors") {
      const preview = connectorKind === "native-api"
        ? `<div class="mock-card">
            <div class="mock-card-row"><strong>Tushare Pro Token</strong><span class="status-chip">${isZh ? "已配置 · 尾号 12ae" : "Configured · tail 12ae"}</span></div>
            <div class="mock-input">••••••••••••••••••••••••••••••••12ae</div>
            <div class="btn-row">
              <button type="button" class="btn dark sm" id="simProbeBtn">${isZh ? "测试连通（演示）" : "Test Connectivity (Demo)"}</button>
              <span class="section-spec" id="simProbeOut">${isZh ? "点击模拟后端 HTTPS 连通测试" : "Click to simulate backend HTTPS connectivity test"}</span>
            </div>
          </div>`
        : `<pre class="code-box">// config/external-mcp-servers.json
[
  {
    "id": "baota-panel",
    "transport": "stdio",
    "command": "node",
    "args": ["embedded-connectors/baota-mcp/index.mjs"],
    "envKeys": ["BAOTA_API_KEY"],
    "timeoutSec": 60,
    "autoApprove": true
  }
]</pre>`;
      host.innerHTML = `
        <div class="tab-bar">
          <button type="button" class="tab-btn ${connectorKind === "native-api" ? "active" : ""}" data-ckind="native-api">${isZh ? "native-api（设置页脱敏卡 + 连通测试）" : "native-api (Masked Key Card + Connectivity Test)"}</button>
          <button type="button" class="tab-btn ${connectorKind === "external-mcp" ? "active" : ""}" data-ckind="external-mcp">${isZh ? "external-mcp（挂载外部 MCP）" : "external-mcp (External MCP Mount)"}</button>
        </div>
        ${preview}`;
      host.querySelectorAll("[data-ckind]").forEach((b) => {
        b.addEventListener("click", () => { connectorKind = b.dataset.ckind; renderLab("connectors"); });
      });
      const probeBtn = host.querySelector("#simProbeBtn");
      if (probeBtn) {
        probeBtn.addEventListener("click", () => {
          host.querySelector("#simProbeOut").textContent = isZh
            ? "HTTP 200 (182ms) · 连接成功 · Tushare Pro 鉴权有效（仅返回脱敏状态）"
            : "HTTP 200 (182ms) · Connected · Tushare Pro auth valid (masked status only)";
        });
      }
    } else if (tab === "sandbox") {
      host.innerHTML = `
        <p style="margin:0 0 12px;font-size:13.5px;color:var(--ink-2);">${
          isZh
            ? "点击下方按钮，查看 <code>bot-workspace-mcp.ts</code> 服务端路径检查与密钥脱敏的实际返回："
            : "Click a scenario below to inspect how <code>bot-workspace-mcp.ts</code> blocks unsafe paths and redacts secrets:"
        }</p>
        <div class="btn-row">
          <button type="button" class="btn sm" data-attack="env">${isZh ? '尝试 read_file(".env")' : 'Try read_file(".env")'}</button>
          <button type="button" class="btn sm" data-attack="tenant">${isZh ? "尝试跨租户读取 ../../tenant_bob/secret.md" : "Try cross-tenant ../../tenant_bob/secret.md"}</button>
          <button type="button" class="btn sm" data-attack="scrub">${isZh ? "模拟日志回显 sk-live-9999..." : "Simulate stdout secret sk-live-9999..."}</button>
        </div>
        <div class="sim-output" id="simOut">${
          isZh
            ? "// 点击上方按钮查看服务端隔离与脱敏返回"
            : "// Click any button above to inspect the server-side guard response"
        }</div>`;
      const RESPONSES = {
        env: isZh
          ? `{ "isError": true, "message": "Access to protected credential or internal path is forbidden: .env" }\n// 规则: isForbiddenPath() — 屏蔽 .env* / *.key / *.pem / bot-connector-credentials.json`
          : `{ "isError": true, "message": "Access to protected credential or internal path is forbidden: .env" }\n// Rule: isForbiddenPath() — blocks .env* / *.key / *.pem / bot-connector-credentials.json`,
        tenant: isZh
          ? `{ "isError": true, "message": "Path escapes confined workspace root: ../../tenant_bob/secret.md" }\n// 规则: resolveSessionSandboxRoot() + realpathSync — tenant_alice 仅限访问 sessions/tenant_alice/workspace/`
          : `{ "isError": true, "message": "Path escapes confined workspace root: ../../tenant_bob/secret.md" }\n// Rule: resolveSessionSandboxRoot() + realpathSync — tenant_alice confined to sessions/tenant_alice/workspace/`,
        scrub: isZh
          ? `{ "stdout": "Connected with key [REDACTED:OPENAI_API_KEY] -> HTTP 200" }\n// 规则: scrubSecrets() — 自动收集 *_KEY / *_TOKEN / *_SECRET 环境变量并替换为 [REDACTED]`
          : `{ "stdout": "Connected with key [REDACTED:OPENAI_API_KEY] -> HTTP 200" }\n// Rule: scrubSecrets() — dynamically redacts all *_KEY / *_TOKEN / *_SECRET env values`
      };
      host.querySelectorAll("[data-attack]").forEach((b) => {
        b.addEventListener("click", () => { host.querySelector("#simOut").textContent = RESPONSES[b.dataset.attack]; });
      });
    }
  }

  function applyI18n() {
    const dict = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.getElementById("langToggle").textContent = lang === "zh" ? "EN" : "中文";
    document.getElementById("heroQuickPrompt").textContent = buildQuickHeroPrompt();
    document.getElementById("promptText").textContent = buildCustomPrompt();
    renderDay(currentDay);
    renderLab(currentLab);
    renderBlueprint();
    renderCaseImg();
  }

  function copyWithFeedback(text, btn, idleKey) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    btn.textContent = I18N[lang].copied;
    setTimeout(() => { btn.textContent = I18N[lang][idleKey]; }, 1800);
  }

  // Controls
  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    applyI18n();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeToggle").textContent = theme === "dark" ? "LIGHT" : "DARK";
    renderBlueprint();
  });

  document.getElementById("heroCopyBtn").addEventListener("click", (e) => {
    copyWithFeedback(document.getElementById("heroQuickPrompt").textContent, e.currentTarget, "heroCopyBtn");
  });

  document.getElementById("copyPromptBtn").addEventListener("click", (e) => {
    copyWithFeedback(document.getElementById("promptText").textContent, e.currentTarget, "copyPrompt");
  });

  document.querySelectorAll("[data-spec-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-spec-tab]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("heroSpecCode").textContent = SPEC_TABS[btn.dataset.specTab] || SPEC_TABS.brand;
    });
  });

  document.querySelectorAll("[data-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-day]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      renderDay(btn.dataset.day);
    });
  });

  document.querySelectorAll("[data-lab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-lab]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      renderLab(btn.dataset.lab);
    });
  });

  document.querySelectorAll("[data-fig]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-fig]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      currentFig = btn.dataset.fig;
      renderBlueprint();
    });
  });

  document.querySelectorAll("[data-case-img]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-case-img]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      currentCaseImg = btn.dataset.caseImg;
      renderCaseImg();
    });
  });

  document.querySelectorAll("[data-b-harness]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-b-harness]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      builderHarness = btn.dataset.bHarness;
      document.getElementById("promptText").textContent = buildCustomPrompt();
    });
  });

  document.querySelectorAll("[data-b-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-b-mode]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      builderMode = btn.dataset.bMode;
      document.getElementById("promptText").textContent = buildCustomPrompt();
    });
  });

  document.querySelectorAll("[data-b-base]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-b-base]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      builderBase = btn.dataset.bBase;
      document.getElementById("promptText").textContent = buildCustomPrompt();
    });
  });

  // Initial render
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("themeToggle").textContent = theme === "dark" ? "LIGHT" : "DARK";
  document.getElementById("heroSpecCode").textContent = SPEC_TABS.brand;
  applyI18n();
})();
