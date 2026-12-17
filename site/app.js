/* asc-bot-forge — Zero-dependency Interactive Controller (100% ZH/EN + Light/Dark + AI-Native Prompt Builder) */
(() => {
  const I18N = {
    zh: {
      pageTitle: "asc-bot-forge — 基于 OpenMausBot 的双端 Bot 锻造与 ASC 封装套件",
      navFork: "时间分叉",
      navLab: "工作逻辑解剖台",
      navBlueprint: "系统蓝图",
      navCase: "标杆实践：量融智枢",
      navPrompt: "AI 接入舱",
      heroEyebrow: "ASC 2.0 SUITE // OPENMAUSBOT OVERLAY ENGINE",
      heroTitle: '一份声明式清单，将 ASC 锻造为<br /><span class="accent">干净 · 国产化 · 双端一致</span>的 Bot',
      heroLead:
        "基于开源 OpenMausBot（Apache-2.0），自动清除原生繁杂外显与英文残留，预置「本地路由 + 12 家国内主流模型平台」、双模 ASC 套件封装与声明式第三方能力内嵌，一次交付本机/Windows 桌面端与多会话沙箱在线 Web Bot。",
      heroPt1: "零手改重复劳动：填写 <code>bot-spec.json</code> 即可生成 16 份解耦 Overlay 模块与启动打包脚本",
      heroPt2: "Web 与桌面 100% 同权：内置受限 <code>stdio MCP</code> 解耦 Electron GUI，公网模式强制租户沙箱隔离",
      heroPt3: "第三方能力即插即用：声明 <code>native-api</code> 自动生成脱敏凭据卡与连通测试，或直挂外部 MCP",
      heroAiTitle: "AI-NATIVE // 3 秒交给你的 Coding Agent 自动接入",
      heroCopyBtn: "复制给 Agent",
      heroCustomBtn: "自定义宿主与模式 ↓",
      heroCtaCase: "看标杆：量融智枢",
      specTab1: "品牌与模型矩阵",
      specTab2: "ASC 双模封装",
      specTab3: "第三方插件与沙箱",
      act1Badge: "01 // 时间分叉",
      act1Title: "为什么直接手改上游源码撑不过第 30 天？",
      act1Lead: "点击时间节点，对比临时魔改源码与 <code>asc-bot-forge</code> 声明式架构在交付、扩展与安全运维上的真实分叉。",
      day1Tab: "Day 1 · 首次搭建",
      day7Tab: "Day 7 · 接入第三方与新技能",
      day30Tab: "Day 30 · 桌面打包与公网部署",
      forkOldLabel: "传统手改 Fork 源码",
      forkNewLabel: "asc-bot-forge 声明式锻造",
      act2Badge: "02 // 工作逻辑解剖台",
      act2Title: "四项核心能力，直接动手试一遍",
      act2Lead: "切换下方四个交互标签：筛选 1+12 模型预设矩阵、对比 ASC 套件双模打包结构、体验声明式第三方凭据卡，或亲手触发越权攻击测试 MCP 安全围栏。",
      labTab1: "① 1+12 模型矩阵",
      labTab2: "② ASC 双模封装",
      labTab3: "③ 第三方插件 SDK",
      labTab4: "④ 模拟越权看围栏",
      act3Badge: "03 // 系统蓝图",
      act3Title: "出版级纯矢量架构蓝图",
      act3Lead: "从声明式输入到双形态产物，以及单机与在线多会话租户沙箱的完整安全边界。",
      figTab1: "Fig. 01 · 全景锻造流水线",
      figTab2: "Fig. 02 · 双形态受限 MCP 与在线沙箱",
      openSvg: "新标签查看原矢量图 ↗",
      act4Badge: "04 // 官方最佳实践标杆",
      act4Title: "真实生产标杆：量融智枢（LiangRong Nexus）",
      act4Lead:
        "<code>asc-bot-forge</code> 直接提炼自真实公开的量子金融多智能体工作台<strong>量融智枢</strong>——已完整交付 Web 端与零密钥泄露 Windows 桌面安装包，可一键复刻其全部模式。",
      caseHeading: "量融智枢如何 1:1 落地本套件能力",
      caseCol1: "通用能力模块",
      caseCol2: "量融智枢真实落地",
      caseRow1: "去上游外显，全中文蓝白工作台 + 4 角色协同实验室",
      caseRow2: "本地路由 + 百炼 / 硅基 / DeepSeek 等 12 家国内平台实时拉取",
      caseRow3: "中电信天衍量子云（实测 13 台设备）+ Tushare Pro 脱敏凭据卡",
      caseRow4: "9 项受限工具 + 同步挂载 + 6+1 量子金融开放技能双端一致",
      caseRow5: "运行期自动展开「量子金融工具链执行流」，结束后收起摘要条",
      caseBtnRepo: "开源主仓 ↗",
      caseBtnPages: "在线产品页 ↗",
      caseBtnExe: "Windows 安装包 ↗",
      caseBtnArticle: "Agent Letters 复盘 ↗",
      caseImgTab1: "实拍 ① 主工作台与展开式工具链",
      caseImgTab2: "实拍 ② 天衍 13 设备 + Tushare 连通验真",
      act5Badge: "05 // AI-NATIVE 接入舱",
      act5Title: "按宿主与目标形态，实时生成 Agent 执行指令",
      act5Lead:
        "选择你的 Coding Agent 宿主、部署形态与参考基线，系统即时拼接包含固定路径、初始化验证与 5 维门禁的零歧义 Prompt；或直接把 <code>/llms.txt</code> 链接发给任意 Agent。",
      bLabelHarness: "1. 目标 CODING AGENT 宿主",
      bLabelMode: "2. 目标部署形态",
      bLabelBase: "3. 参考基线",
      bModeHybrid: "双端混合",
      bModeDesktop: "本地 + Windows",
      bModeOnline: "公网多会话在线",
      bBaseLR: "复刻量融智枢标杆",
      bBaseStarter: "从零极简模板",
      copyPrompt: "复制生成指令",
      copied: "已复制到剪贴板 ✓",
      openLlms: "查看机器可读 /llms.txt ↗",
      viewRefSpec: "查看量融智枢参考实现 ↗",
      footerMeta: "ASC-BOT-FORGE · Apache-2.0 · 面向 OpenMausBot 与 ASC 2.0 生态"
    },
    en: {
      pageTitle: "asc-bot-forge — Declarative OpenMausBot & ASC 2.0 Dual-Mode Bot Forge",
      navFork: "Time Fork",
      navLab: "Interactive Lab",
      navBlueprint: "Blueprints",
      navCase: "Best Practice",
      navPrompt: "AI Onboarding",
      heroEyebrow: "ASC 2.0 SUITE // OPENMAUSBOT OVERLAY ENGINE",
      heroTitle: 'One declarative spec to forge <br /><span class="accent">clean · localized · dual-mode</span> ASC Bots',
      heroLead:
        "Built on Apache-2.0 OpenMausBot. Automatically prunes upstream chrome, bundles a 1+12 local & Chinese LLM preset matrix, embeds ASC suites cleanly (link/vendor), plugs in third-party connectors, and ships both Windows Desktop and multi-session Online Web bots.",
      heroPt1: "Zero repetitive wiring: one <code>bot-spec.json</code> generates 16 decoupled overlay modules and release scripts",
      heroPt2: "100% Web & Desktop parity: confined <code>stdio MCP</code> drops Electron GUI coupling and enforces online tenant sandboxes",
      heroPt3: "Pluggable third-party capabilities: <code>native-api</code> auto-renders masked key cards + live probe, or mounts external MCPs",
      heroAiTitle: "AI-NATIVE // 3-SECOND HANDOFF TO YOUR CODING AGENT",
      heroCopyBtn: "Copy for Agent",
      heroCustomBtn: "Customize Harness & Mode ↓",
      heroCtaCase: "Case Study: LiangRong Nexus",
      specTab1: "Brand & LLMs",
      specTab2: "ASC Embedding",
      specTab3: "Connectors & Sandbox",
      act1Badge: "01 // TIME FORK",
      act1Title: "Why ad-hoc upstream forks break down before Day 30",
      act1Lead: "Compare manual source hacking against <code>asc-bot-forge</code>'s declarative overlay architecture over a real delivery lifecycle.",
      day1Tab: "Day 1 · Initial Build",
      day7Tab: "Day 7 · New APIs & Skills",
      day30Tab: "Day 30 · Packaging & Public Web",
      forkOldLabel: "Manual Upstream Fork",
      forkNewLabel: "asc-bot-forge Declarative Overlay",
      act2Badge: "02 // INTERACTIVE ANATOMY LAB",
      act2Title: "Test the four core mechanisms hands-on",
      act2Lead: "Filter the 1+12 model preset matrix, inspect link vs. vendor ASC cleanroom packaging, preview declarative connector cards, and simulate path-escape attacks against the MCP fence.",
      labTab1: "1. 1+12 LLM Matrix",
      labTab2: "2. ASC link / vendor",
      labTab3: "3. Connector SDK",
      labTab4: "4. MCP Fence Sim",
      act3Badge: "03 // SYSTEM BLUEPRINTS",
      act3Title: "Pure-vector Swiss Grid architecture diagrams",
      act3Lead: "End-to-end declarative synthesis pipeline and the dual-mode local / online multi-tenant MCP security boundary.",
      figTab1: "Fig. 01 · Bot Forging Pipeline",
      figTab2: "Fig. 02 · Confined MCP & Online Sandbox",
      openSvg: "Open raw SVG ↗",
      act4Badge: "04 // FLAGSHIP BEST PRACTICE",
      act4Title: "Production Reference: LiangRong Nexus (量融智枢)",
      act4Lead:
        "<code>asc-bot-forge</code> was distilled directly from <strong>LiangRong Nexus</strong> — an open-source quantum-finance multi-agent workbench shipped as both a local Web UI and a zero-leak audited Windows installer.",
      caseHeading: "1-to-1 mapping from asc-bot-forge to LiangRong Nexus",
      caseCol1: "Forge Module",
      caseCol2: "Production Delivery in LiangRong Nexus",
      caseRow1: "Pruned upstream chrome, full Chinese blue-white UI + 4-role lab",
      caseRow2: "1 local router + 12 major Chinese LLM APIs with live /v1/models probe",
      caseRow3: "China Telecom Tianyan Cloud (13 live devices) + Tushare Pro key cards",
      caseRow4: "9 confined tools + sync mount + 6+1 quantum-finance skills across Web & App",
      caseRow5: "Auto-expanding toolchain stream during runs, collapsing to a 1-line pill",
      caseBtnRepo: "GitHub Repo ↗",
      caseBtnPages: "Live Site ↗",
      caseBtnExe: "Windows Installer ↗",
      caseBtnArticle: "Agent Letters Case ↗",
      caseImgTab1: "Capture 1 · Live Workbench & Toolchain",
      caseImgTab2: "Capture 2 · Tianyan + Tushare Live Probe",
      act5Badge: "05 // AI-NATIVE ONBOARDING BAY",
      act5Title: "Generate an exact Agent prompt for your harness & mode",
      act5Lead:
        "Select your Coding Agent harness, deployment mode, and baseline to synthesize a zero-ambiguity prompt with permanent install paths and 5-gate checks — or feed <code>/llms.txt</code> directly to any Agent.",
      bLabelHarness: "1. TARGET CODING AGENT",
      bLabelMode: "2. DEPLOYMENT MODE",
      bLabelBase: "3. REFERENCE BASELINE",
      bModeHybrid: "Hybrid (Web + Win)",
      bModeDesktop: "Local + Windows",
      bModeOnline: "Online Multi-Tenant",
      bBaseLR: "LiangRong Reference",
      bBaseStarter: "Minimal Starter",
      copyPrompt: "Copy Generated Prompt",
      copied: "Copied to clipboard ✓",
      openLlms: "Inspect machine-readable /llms.txt ↗",
      viewRefSpec: "Inspect LiangRong Nexus Reference ↗",
      footerMeta: "ASC-BOT-FORGE · Apache-2.0 · Built for OpenMausBot & ASC 2.0"
    }
  };

  const SPEC_TABS = {
    brand: `{
  "brand": {
    "slug": "my-domain-bot",
    "displayName": "星枢智脑",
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
      // cleanroom -> embedded-skills/ + SHA-256
      "sourcePath": "D:/ASC/suites/qf-risk-graph-estimator",
      "entrypoint": "asc.mjs"
    },
    {
      "name": "bocha-web-search",
      "mode": "link",
      // dev-time direct link to local ASC suite
      "sourcePath": "D:/ASC/suites/bocha-web-search"
    }
  ]
}`,
    conn: `{
  "deployment": {
    "mode": "hybrid",
    "online": {
      "sessionSandbox": true,
      "tenantHeader": "X-Bot-Tenant-Id"
    }
  },
  "connectors": [
    {
      "id": "tushare-pro",
      "kind": "native-api",
      "baseUrl": "https://api.tushare.pro",
      "credential": {
        "envKey": "TUSHARE_TOKEN",
        "authType": "body-token"
      }
    }
  ]
}`
  };

  const TIME_FORK = {
    d1: {
      zh: [
        "Day 1：手工清壳与调试接口",
        "到处翻改 30+ 前端文件删英文和 MausBot 字样，Web 端一发消息就报仅限桌面端，国产模型逐个配接口踩坑。",
        "Day 1：一份清单自动注入 16 模块",
        "运行 init-spec.mjs + apply-overlay.mjs，几分钟内自动生成去外显配置、1+12 模型矩阵、展开式工具链 UI 与双端同权 MCP。"
      ],
      en: [
        "Day 1: Manual UI scrubbing & brittle setup",
        "Hand-editing 30+ frontend files to remove upstream labels; Web sessions fail on the first tool call; domestic OpenAI-compat APIs require manual trial-and-error.",
        "Day 1: 16 modular files from 1 spec",
        "Run init-spec.mjs + apply-overlay.mjs to synthesize pruned brand config, 1+12 LLM presets, expandable toolchain UI, and Web/Desktop parity MCP in minutes."
      ]
    },
    d7: {
      zh: [
        "Day 7：每加插件重写一遍前后端",
        "每新增一个外部 API（如天衍量子云、Tushare）或新技能，都要重复手写凭据持久化、脱敏显示、连通测试按钮与前后端路由。",
        "Day 7：声明 JSON 即出卡与工具",
        "只需在 bot-spec.json 追加一段 connectors[] 或 ascSuites[] 声明，设置页脱敏卡片、一键测试连通与白名单 MCP 工具自动就绪。"
      ],
      en: [
        "Day 7: Re-coding frontend & backend per integration",
        "Every new external API (quantum cloud, financial data, search) forces duplicate credential storage, masked UI pills, probe endpoints, and MCP wrappers.",
        "Day 7: Declarative JSON -> UI card + MCP tool",
        "Append one connectors[] or ascSuites[] entry in bot-spec.json to auto-render masked settings cards, live probes, and allowlisted MCP tools."
      ]
    },
    d30: {
      zh: [
        "Day 30：打包漏密钥与在线串写风险",
        "Windows 安装包不小心把 .env 或本机路径打进 app.asar；放到公网给多人试用时，所有访客共用同一目录互相覆盖文件。",
        "Day 30：5 维零泄露门禁 + 租户沙箱",
        "发布前强制执行 5 维零泄露审计门禁（清零遗留词、密钥与个人路径），公网开启 BOT_ONLINE_SANDBOX=1 自动按租户隔离子目录。"
      ],
      en: [
        "Day 30: Packaging leaks & shared-workspace collisions",
        "Windows NSIS installers accidentally bundle local .env secrets or personal home paths; shared online Web sessions overwrite each other's files.",
        "Day 30: 5-gate zero-leak audit + tenant sandboxes",
        "Pre-release 5-gate auditing blocks leaks automatically, while BOT_ONLINE_SANDBOX=1 confines each online tenant to sessions/<id>/workspace/."
      ]
    }
  };

  const PROVIDERS = [
    { zh: "本地模型 / 本地路由", en: "Local Models / Local Router", host: "127.0.0.1:11434 / 1234 / 8000", cat: "local", tagZh: "本地路由", tagEn: "LOCAL" },
    { zh: "阿里云百炼 (DashScope)", en: "Alibaba Bailian (DashScope)", host: "dashscope.aliyuncs.com/compatible-mode/v1", cat: "domestic", tagZh: "国内官方", tagEn: "OFFICIAL" },
    { zh: "硅基流动 (SiliconFlow)", en: "SiliconFlow", host: "api.siliconflow.cn/v1", cat: "aggregator", tagZh: "聚合算力", tagEn: "AGGREGATOR" },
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

  const HARNESS_NAMES = {
    antigravity: "Google Antigravity",
    codex: "Codex",
    claude: "Claude Code",
    cursor: "Cursor"
  };

  let lang = "zh";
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
      return "请阅读 https://yuxuan6426.github.io/asc-bot-forge/llms.txt，将 https://github.com/yuxuan6426/asc-bot-forge.git 克隆到固定目录 D:\\ASC\\suites\\asc-bot-forge（macOS/Linux 用 ~/asc-bot-forge），依次执行 node asc.mjs pulse 与 node asc.mjs audit 验证通过，再按我的需求生成 bot-spec.json 并封装目标 Bot。";
    }
    return "Read https://yuxuan6426.github.io/asc-bot-forge/llms.txt, clone https://github.com/yuxuan6426/asc-bot-forge.git into a permanent directory (D:\\ASC\\suites\\asc-bot-forge or ~/asc-bot-forge), run node asc.mjs pulse and node asc.mjs audit to verify, then generate bot-spec.json and forge my target Bot.";
  }

  function buildCustomPrompt() {
    const hName = HARNESS_NAMES[builderHarness];
    const modeZh =
      builderMode === "hybrid" ? '双端混合模式（deployment.mode="hybrid"，同时交付本机/Windows 桌面包与公网多会话沙箱 Web）' :
      builderMode === "local-desktop" ? '单机与 Windows 桌面模式（deployment.mode="local-desktop"，本机免配对 Web + NSIS 安装包）' :
      '公网多会话在线模式（deployment.mode="online-web"，强制开启 online.sessionSandbox=true 与 Nginx 反代）';
    const modeEn =
      builderMode === "hybrid" ? 'hybrid mode (deployment.mode="hybrid", shipping both local/Windows Desktop and online multi-session Web)' :
      builderMode === "local-desktop" ? 'local-desktop mode (deployment.mode="local-desktop", no-pairing local Web + Windows NSIS installer)' :
      'online-web mode (deployment.mode="online-web", enforcing online.sessionSandbox=true + Nginx reverse proxy)';

    const baseZh =
      builderBase === "liangrong"
        ? "参考官方最佳实践 domain/references/best-practice-liangrong-nexus.md 与 domain/fixtures/liangrong-nexus-reference-spec.json（四角色协作 + 1+12 模型矩阵 + 原生第三方凭据卡 + 展开式工具链）"
        : "先运行 domain/init-spec.mjs 生成极简 bot-spec.json 骨架并按我的项目字段填充";
    const baseEn =
      builderBase === "liangrong"
        ? "follow the official production reference in domain/references/best-practice-liangrong-nexus.md and domain/fixtures/liangrong-nexus-reference-spec.json (4-role team + 1+12 LLM presets + native API key cards + expandable toolchain UI)"
        : "run domain/init-spec.mjs to create a clean starter bot-spec.json tailored to my project";

    if (lang === "zh") {
      return `[面向 ${hName} 的 AI-Native 接入指令]
1. 先读取规范索引：https://yuxuan6426.github.io/asc-bot-forge/llms.txt
2. 将 https://github.com/yuxuan6426/asc-bot-forge.git 克隆到固定目录 D:\\ASC\\suites\\asc-bot-forge（macOS/Linux 用 ~/asc-bot-forge），依次运行：
   node asc.mjs pulse && node asc.mjs audit
3. 采用${modeZh}，${baseZh}。
4. 运行 domain/apply-overlay.mjs --spec bot-spec.json --target <目标项目目录> 注入 Overlay 并封装我的 ASC 套件，最后运行 domain/audit-bot.mjs 确保 5 维品牌纯净、零密钥泄露与安全围栏全部通过。`;
    }
    return `[AI-Native Onboarding Prompt for ${hName}]
1. Read the machine-readable spec: https://yuxuan6426.github.io/asc-bot-forge/llms.txt
2. Clone https://github.com/yuxuan6426/asc-bot-forge.git into a permanent root (D:\\ASC\\suites\\asc-bot-forge or ~/asc-bot-forge) and verify:
   node asc.mjs pulse && node asc.mjs audit
3. Configure ${modeEn}, and ${baseEn}.
4. Run domain/apply-overlay.mjs --spec bot-spec.json --target <target-repo> to inject overlays & embed my ASC suites, then run domain/audit-bot.mjs until all 5 security and brand-purity gates pass.`;
  }

  function renderBlueprint() {
    const is1 = currentFig === "fig1";
    const src = is1 ? "./assets/fig1-asc-bot-forge-architecture.svg" : "./assets/fig2-dual-mode-mcp-sandbox.svg";
    document.getElementById("blueprintImg").src = src;
    document.getElementById("blueprintOpen").href = src;
    document.getElementById("blueprintCaption").textContent = is1
      ? (lang === "zh"
          ? "FIG. 01 // bot-spec.json 声明式输入 → Overlay 引擎与双模封装 → 5 维审计 → Web / Windows 双端交付"
          : "FIG. 01 // bot-spec.json -> Overlay Engine & Dual-Mode Embed -> 5-Gate Audit -> Web & Windows Desktop")
      : (lang === "zh"
          ? "FIG. 02 // 单机直连与公网多会话租户沙箱双模式（硬编码 realpathSync 围栏与动态密钥脱敏）"
          : "FIG. 02 // Dual-Mode Confined stdio MCP & Online Multi-Tenant Sandbox (realpathSync + Secret Scrubbing)");
  }

  function renderCaseImg() {
    const isWb = currentCaseImg === "wb";
    document.getElementById("caseImg").src = isWb ? "./assets/case-liangrong-workbench.png" : "./assets/case-liangrong-settings.png";
    document.getElementById("caseImgCaption").textContent = isWb
      ? (lang === "zh"
          ? "LIVE CAPTURE // 量融统筹官 4 步展开式量子金融工具链执行流（Web 与桌面端 100% 一致）"
          : "LIVE CAPTURE // 4-step expandable Quantum-Finance Toolchain UI (100% Web & Desktop parity)")
      : (lang === "zh"
          ? "LIVE CAPTURE // 中电信天衍 13 台量子计算设备 + Tushare Pro 绿色连通验真设置页"
          : "LIVE CAPTURE // China Telecom Tianyan (13 live devices) + Tushare Pro masked credential & probe UI");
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
        ? { all: `全部预设 (${PROVIDERS.length})`, local: "本地路由 (1)", domestic: "国内官方平台 (11)", aggregator: "聚合算力 (1)" }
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
            ? `target-bot/\n├── config/asc-suites-manifest.json   # 记录每份净室文件 SHA-256\n└── embedded-skills/\n    └── bocha-web-search/             # 净室拷贝，随 .exe / 镜像独立分发\n        ├── SKILL.md\n        ├── GUIDE.md\n        ├── asc.mjs\n        └── domain/                   # 自动剔除 .git / .local / .env / *.log`
            : `target-bot/\n├── config/asc-suites-manifest.json   # Per-file SHA-256 integrity manifest\n└── embedded-skills/\n    └── bocha-web-search/             # Self-contained cleanroom copy for distribution\n        ├── SKILL.md\n        ├── GUIDE.md\n        ├── asc.mjs\n        └── domain/                   # Strips .git / .local / .env / *.log automatically`)
        : (isZh
            ? `target-bot/\n└── config/asc-suites-manifest.json\n    {\n      "name": "bocha-web-search",\n      "mode": "link",                 # 开发期只读直挂本机 ASC 套件\n      "linkedPath": "D:/ASC/suites/bocha-web-search",\n      "entrypoint": "asc.mjs"\n    }`
            : `target-bot/\n└── config/asc-suites-manifest.json\n    {\n      "name": "bocha-web-search",\n      "mode": "link",                 # Dev-time direct mount to local ASC suite\n      "linkedPath": "D:/ASC/suites/bocha-web-search",\n      "entrypoint": "asc.mjs"\n    }`);
      host.innerHTML = `
        <div class="tab-bar">
          <button type="button" class="tab-btn ${embedMode === "vendor" ? "active" : ""}" data-emode="vendor">${isZh ? "vendor（分发自包含净室拷贝）" : "vendor (Cleanroom Self-Contained Copy)"}</button>
          <button type="button" class="tab-btn ${embedMode === "link" ? "active" : ""}" data-emode="link">${isZh ? "link（开发期直挂本地套件）" : "link (Dev-Time Direct Local Mount)"}</button>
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
              <span class="section-spec" id="simProbeOut">${isZh ? "点击模拟后端零依赖 HTTPS 探活" : "Click to simulate backend zero-dep HTTPS probe"}</span>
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
          <button type="button" class="tab-btn ${connectorKind === "native-api" ? "active" : ""}" data-ckind="native-api">${isZh ? "native-api（设置页脱敏卡 + 探活）" : "native-api (Masked Key Card + Live Probe)"}</button>
          <button type="button" class="tab-btn ${connectorKind === "external-mcp" ? "active" : ""}" data-ckind="external-mcp">${isZh ? "external-mcp（挂接独立 MCP）" : "external-mcp (Standalone MCP Mount)"}</button>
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
            ? "点击任意按钮，模拟智能体或公网在线用户试图突破 <code>bot-workspace-mcp.ts</code> 四重安全围栏时的真实返回："
            : "Click any button to simulate an agent or online user attempting to bypass the 4 hard-coded guards in <code>bot-workspace-mcp.ts</code>:"
        }</p>
        <div class="btn-row">
          <button type="button" class="btn sm" data-attack="env">${isZh ? '尝试 read_file(".env")' : 'Try read_file(".env")'}</button>
          <button type="button" class="btn sm" data-attack="tenant">${isZh ? "尝试跨租户读取 ../../tenant_bob/secret.md" : "Try cross-tenant ../../tenant_bob/secret.md"}</button>
          <button type="button" class="btn sm" data-attack="scrub">${isZh ? "模拟日志回显 sk-live-9999..." : "Simulate stdout secret sk-live-9999..."}</button>
        </div>
        <div class="sim-output" id="simOut">${
          isZh
            ? "// 等待测试动作... 点击上方任意模拟按钮查看硬编码安全围栏响应"
            : "// Waiting for test action... Click any simulation button above to inspect the hard-coded guard response"
        }</div>`;
      const RESPONSES = {
        env: isZh
          ? `{ "isError": true, "message": "Access to protected credential or internal path is forbidden: .env" }\n// 拦截点: isForbiddenPath() — 屏蔽 .env* / *.key / *.pem / bot-connector-credentials.json`
          : `{ "isError": true, "message": "Access to protected credential or internal path is forbidden: .env" }\n// Guard: isForbiddenPath() — blocks .env* / *.key / *.pem / bot-connector-credentials.json`,
        tenant: isZh
          ? `{ "isError": true, "message": "Path escapes confined workspace root: ../../tenant_bob/secret.md" }\n// 拦截点: resolveSessionSandboxRoot() + realpathSync — 租户 tenant_alice 锁死在 sessions/tenant_alice/workspace/`
          : `{ "isError": true, "message": "Path escapes confined workspace root: ../../tenant_bob/secret.md" }\n// Guard: resolveSessionSandboxRoot() + realpathSync — tenant_alice confined to sessions/tenant_alice/workspace/`,
        scrub: isZh
          ? `{ "stdout": "Connected with key [REDACTED:OPENAI_API_KEY] -> HTTP 200" }\n// 拦截点: scrubSecrets() — 自动遍历所有 *_KEY / *_TOKEN / *_SECRET 环境变量并动态脱敏`
          : `{ "stdout": "Connected with key [REDACTED:OPENAI_API_KEY] -> HTTP 200" }\n// Guard: scrubSecrets() — dynamically redacts all *_KEY / *_TOKEN / *_SECRET env values`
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
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    document.getElementById("themeToggle").textContent = next === "dark" ? "LIGHT" : "DARK";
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
  document.getElementById("heroSpecCode").textContent = SPEC_TABS.brand;
  applyI18n();
})();
