/**
 * Declarative bot-spec.json schema validator, policy resolver, and default normalizer
 * for asc-bot-forge v1.1.0 (pure Node.js standard library).
 */

export const UPSTREAM_REPO = 'https://github.com/milind-soni/OpenMausBot';
export const UPSTREAM_PINNED_TAG = 'v0.1.209';
export const UPSTREAM_PINNED_COMMIT = 'f70b5515b59a3ca5763fd8e787954f3815398c68';

export const ALLOWED_RULE_KEYS = new Set([
  'requireOnlineSessionSandbox',
  'requireZeroLeakAudit',
  'requireUpstreamNotice',
  'forbidUpstreamBrandLeaks',
  'requireDomesticProviders',
  'maxVendorSuiteFiles'
]);

export const DEFAULT_DOMESTIC_PROVIDERS = [
  {
    id: 'local',
    name: '本地模型 / 本地路由',
    category: 'local',
    badge: '本地 / 路由',
    monogram: '本',
    accentClass: 'bg-slate-600/12 text-slate-700 dark:text-slate-300',
    defaultUrl: 'http://127.0.0.1:11434/v1',
    matchHosts: ['127.0.0.1', 'localhost', '::1'],
    keyOptional: true,
    defaultCatalog: 'ollama',
    quickUrls: [
      { label: 'Ollama (11434)', url: 'http://127.0.0.1:11434/v1', catalog: 'ollama' },
      { label: 'LM Studio (1234)', url: 'http://127.0.0.1:1234/v1', catalog: 'lmstudio' },
      { label: 'vLLM / 本地网关 (8000)', url: 'http://127.0.0.1:8000/v1' }
    ],
    sampleModels: 'qwen2.5:14b, deepseek-r1:14b',
    hint: '支持 Ollama、LM Studio、vLLM、llama.cpp 或本机/局域网路由，本地无鉴权时密钥可留空'
  },
  {
    id: 'bailian',
    name: '阿里云百炼（DashScope）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '百',
    accentClass: 'bg-orange-500/12 text-orange-600 dark:text-orange-400',
    defaultUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    matchHosts: ['dashscope.aliyuncs.com', 'dashscope-intl.aliyuncs.com'],
    sampleModels: 'qwen-plus, qwen-max, qwq-plus',
    hint: '阿里云百炼 OpenAI 兼容接口（dashscope.aliyuncs.com）'
  },
  {
    id: 'siliconflow',
    name: '硅基流动（SiliconFlow）',
    category: 'aggregator',
    badge: '聚合平台',
    monogram: '硅',
    accentClass: 'bg-violet-500/12 text-violet-600 dark:text-violet-400',
    defaultUrl: 'https://api.siliconflow.cn/v1',
    matchHosts: ['api.siliconflow.cn', 'api.siliconflow.com'],
    sampleModels: 'Pro/deepseek-ai/DeepSeek-V3, Qwen/Qwen2.5-72B-Instruct',
    hint: '硅基流动开放接口（api.siliconflow.cn），支持在线拉取模型 ID'
  },
  {
    id: 'deepseek',
    name: 'DeepSeek 开放平台',
    category: 'domestic',
    badge: '国内官方',
    monogram: 'DS',
    accentClass: 'bg-blue-600/12 text-blue-600 dark:text-blue-400',
    defaultUrl: 'https://api.deepseek.com/v1',
    matchHosts: ['api.deepseek.com'],
    sampleModels: 'deepseek-chat, deepseek-reasoner',
    hint: 'DeepSeek 官方开放平台（platform.deepseek.com）'
  },
  {
    id: 'zhipu',
    name: '智谱 BigModel（GLM）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '智',
    accentClass: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400',
    defaultUrl: 'https://open.bigmodel.cn/api/paas/v4',
    matchHosts: ['open.bigmodel.cn'],
    sampleModels: 'glm-4-plus, glm-4-air, glm-z1-air',
    hint: '智谱清言开放平台 OpenAI 兼容接口'
  },
  {
    id: 'moonshot',
    name: '月之暗面 Kimi（Moonshot）',
    category: 'domestic',
    badge: '国内官方',
    monogram: 'K',
    accentClass: 'bg-sky-500/12 text-sky-600 dark:text-sky-400',
    defaultUrl: 'https://api.moonshot.cn/v1',
    matchHosts: ['api.moonshot.cn'],
    sampleModels: 'moonshot-v1-8k, kimi-latest',
    hint: 'Moonshot AI 官方开放平台'
  },
  {
    id: 'volcengine',
    name: '火山方舟（豆包 Ark）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '豆',
    accentClass: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400',
    defaultUrl: 'https://ark.cn-beijing.volces.com/api/v3',
    matchHosts: ['ark.cn-beijing.volces.com', 'ark.cn-shanghai.volces.com'],
    sampleModels: 'doubao-1-5-pro-32k-250115, deepseek-r1-250120',
    hint: '字节跳动火山方舟推理接入点或标准模型 ID'
  },
  {
    id: 'hunyuan',
    name: '腾讯混元（Hunyuan）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '混',
    accentClass: 'bg-blue-500/12 text-blue-600 dark:text-blue-400',
    defaultUrl: 'https://api.hunyuan.cloud.tencent.com/v1',
    matchHosts: ['api.hunyuan.cloud.tencent.com'],
    sampleModels: 'hunyuan-turbos-latest, hunyuan-t1-latest',
    hint: '腾讯云混元 OpenAI 兼容接口'
  },
  {
    id: 'qianfan',
    name: '百度千帆（文心 ERNIE）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '千',
    accentClass: 'bg-red-500/12 text-red-600 dark:text-red-400',
    defaultUrl: 'https://qianfan.baidubce.com/v2',
    matchHosts: ['qianfan.baidubce.com'],
    sampleModels: 'ernie-4.5-turbo-128k, deepseek-v3',
    hint: '百度智能云千帆 ModelBuilder V2 OpenAI 兼容接口'
  },
  {
    id: 'minimax',
    name: 'MiniMax 开放平台',
    category: 'domestic',
    badge: '国内官方',
    monogram: 'M',
    accentClass: 'bg-rose-500/12 text-rose-600 dark:text-rose-400',
    defaultUrl: 'https://api.minimax.chat/v1',
    matchHosts: ['api.minimax.chat', 'api.minimaxi.com'],
    sampleModels: 'MiniMax-Text-01, MiniMax-M1',
    hint: 'MiniMax 官方开放接口'
  },
  {
    id: 'stepfun',
    name: '阶跃星辰（StepFun）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '阶',
    accentClass: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
    defaultUrl: 'https://api.stepfun.com/v1',
    matchHosts: ['api.stepfun.com'],
    sampleModels: 'step-2-16k, step-1-32k',
    hint: '阶跃星辰官方开放平台'
  },
  {
    id: 'spark',
    name: '讯飞星火（Spark）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '讯',
    accentClass: 'bg-amber-500/12 text-amber-600 dark:text-amber-400',
    defaultUrl: 'https://spark-api-open.xf-yun.com/v1',
    matchHosts: ['spark-api-open.xf-yun.com'],
    sampleModels: '4.0Ultra, generalv3.5',
    hint: '科大讯飞星火大模型 OpenAI 兼容接口'
  },
  {
    id: 'baichuan',
    name: '百川智能（Baichuan）',
    category: 'domestic',
    badge: '国内官方',
    monogram: '川',
    accentClass: 'bg-teal-500/12 text-teal-600 dark:text-teal-400',
    defaultUrl: 'https://api.baichuan-ai.com/v1',
    matchHosts: ['api.baichuan-ai.com'],
    sampleModels: 'Baichuan4-Turbo, Baichuan4-Air',
    hint: '百川智能官方开放接口'
  }
];

export const DEFAULT_BROWSER_CONFIG = {
  enabled: true,
  engine: 'agent-browser',
  surface: 'pane',
  allowMyChrome: false,
  personControl: true,
  idleTimeoutMinutes: 10,
  egress: {
    mode: 'allow-all',
    allowHosts: [],
    blockHosts: []
  }
};

export const DEFAULT_FEATURES = {
  browser: true,
  widgets: true,
  routines: true,
  memory: true,
  markdownExport: true,
  voice: false,
  swarm: false,
  hideUpstreamSponsors: true
};

export function resolvePolicy(rules = {}) {
  const policy = {
    requireOnlineSessionSandbox: true,
    requireZeroLeakAudit: true,
    requireUpstreamNotice: true,
    forbidUpstreamBrandLeaks: true,
    requireDomesticProviders: true,
    maxVendorSuiteFiles: 2500
  };
  for (const [id, rule] of Object.entries(rules || {})) {
    if (!rule || typeof rule !== 'object' || Array.isArray(rule)) {
      throw new Error(`Invalid rule payload for ${id}`);
    }
    const keys = Object.keys(rule);
    if (!keys.length) throw new Error(`Empty rule object for ${id}`);
    for (const k of keys) {
      if (!ALLOWED_RULE_KEYS.has(k)) {
        throw new Error(`Unsupported rule key "${k}" in ${id}`);
      }
      const val = rule[k];
      if (k === 'maxVendorSuiteFiles') {
        if (!Number.isInteger(val) || val < 10 || val > 50000) {
          throw new Error(`Rule maxVendorSuiteFiles must be an integer in [10, 50000]`);
        }
        policy[k] = val;
      } else {
        if (typeof val !== 'boolean') {
          throw new Error(`Rule ${k} must be boolean`);
        }
        policy[k] = val;
      }
    }
  }
  return policy;
}

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const ENV_KEY_RE = /^[A-Z][A-Z0-9_]{1,63}$/;

export function validateBotSpec(raw, rules = {}) {
  const policy = resolvePolicy(rules);
  const errors = [];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, errors: ['bot-spec.json must be a JSON object'], policy, normalized: null };
  }

  // Features & built-in browser configuration (defaults follow pragmatic v1.1 pack)
  const rawFeatures = raw.features || {};
  const rawBrowser = raw.browser || {};
  const browserEnabled = rawBrowser.enabled !== undefined
    ? Boolean(rawBrowser.enabled)
    : rawFeatures.browser !== undefined
      ? Boolean(rawFeatures.browser)
      : DEFAULT_BROWSER_CONFIG.enabled;

  const browserEngine = String(rawBrowser.engine || DEFAULT_BROWSER_CONFIG.engine).trim();
  if (!['agent-browser', 'chrome'].includes(browserEngine)) {
    errors.push(`browser.engine must be "agent-browser" or "chrome" (got "${browserEngine}")`);
  }
  const browserSurface = String(rawBrowser.surface || DEFAULT_BROWSER_CONFIG.surface).trim();
  if (!['pane', 'stream'].includes(browserSurface)) {
    errors.push(`browser.surface must be "pane" or "stream" (got "${browserSurface}")`);
  }
  const idleTimeoutMinutes = rawBrowser.idleTimeoutMinutes !== undefined
    ? Number(rawBrowser.idleTimeoutMinutes)
    : DEFAULT_BROWSER_CONFIG.idleTimeoutMinutes;
  if (!Number.isInteger(idleTimeoutMinutes) || idleTimeoutMinutes < 0 || idleTimeoutMinutes > 60) {
    errors.push('browser.idleTimeoutMinutes must be an integer in 0..60');
  }
  const egressMode = String(rawBrowser.egress?.mode || DEFAULT_BROWSER_CONFIG.egress.mode).trim();
  if (!['allow-all', 'allowlist'].includes(egressMode)) {
    errors.push(`browser.egress.mode must be "allow-all" or "allowlist" (got "${egressMode}")`);
  }
  const browser = {
    enabled: browserEnabled,
    engine: browserEngine,
    surface: browserSurface,
    allowMyChrome: Boolean(rawBrowser.allowMyChrome ?? DEFAULT_BROWSER_CONFIG.allowMyChrome),
    personControl: rawBrowser.personControl !== false,
    idleTimeoutMinutes,
    egress: {
      mode: egressMode,
      allowHosts: Array.isArray(rawBrowser.egress?.allowHosts) ? rawBrowser.egress.allowHosts.map(String) : [],
      blockHosts: Array.isArray(rawBrowser.egress?.blockHosts) ? rawBrowser.egress.blockHosts.map(String) : []
    }
  };

  const features = {
    browser: browserEnabled,
    widgets: rawFeatures.widgets !== undefined ? Boolean(rawFeatures.widgets) : DEFAULT_FEATURES.widgets,
    routines: rawFeatures.routines !== undefined ? Boolean(rawFeatures.routines) : DEFAULT_FEATURES.routines,
    memory: rawFeatures.memory !== undefined ? Boolean(rawFeatures.memory) : DEFAULT_FEATURES.memory,
    markdownExport: rawFeatures.markdownExport !== undefined ? Boolean(rawFeatures.markdownExport) : DEFAULT_FEATURES.markdownExport,
    voice: rawFeatures.voice !== undefined ? Boolean(rawFeatures.voice) : DEFAULT_FEATURES.voice,
    swarm: rawFeatures.swarm !== undefined ? Boolean(rawFeatures.swarm) : DEFAULT_FEATURES.swarm,
    hideUpstreamSponsors: rawFeatures.hideUpstreamSponsors !== false
  };

  const brand = raw.brand || {};
  const slug = String(brand.slug || '').trim();
  const displayName = String(brand.displayName || '').trim();
  const version = String(brand.version || '1.0.0').trim();
  const tagline = String(brand.tagline || '多角色协作工作台').trim();
  const prefix = String(brand.envPrefix || slug.replace(/[^a-z0-9]/gi, '_').toUpperCase() || 'BOT').trim();
  const theme = String(brand.theme || 'linen').trim();
  const defaultPages = [
    'ai',
    ...(browser.enabled ? ['desktops'] : []),
    ...(features.voice ? ['voice'] : []),
    'appearance',
    'app'
  ];
  const allowedSettingsPages = Array.isArray(brand.allowedSettingsPages) && brand.allowedSettingsPages.length
    ? [...new Set([...brand.allowedSettingsPages.map(String), ...(browser.enabled && !brand.allowedSettingsPages.includes('desktops') ? ['desktops'] : [])])]
    : defaultPages;

  if (!SLUG_RE.test(slug)) errors.push('brand.slug must be lowercase kebab-case (1-64 chars)');
  if (!displayName) errors.push('brand.displayName is required');
  if (!/^[A-Z][A-Z0-9_]{1,24}$/.test(prefix)) errors.push('brand.envPrefix must match ^[A-Z][A-Z0-9_]{1,24}$');

  const upstream = {
    repository: String(raw.upstream?.repository || UPSTREAM_REPO).trim(),
    tag: String(raw.upstream?.tag || UPSTREAM_PINNED_TAG).trim(),
    commit: String(raw.upstream?.commit || UPSTREAM_PINNED_COMMIT).trim(),
    license: 'Apache-2.0'
  };
  if (!/^[a-f0-9]{7,40}$/i.test(upstream.commit)) {
    errors.push('upstream.commit must be a valid git commit hash (7-40 hex chars)');
  }

  // Deployment modes
  const dep = raw.deployment || {};
  const mode = dep.mode || 'local-desktop';
  if (!['local-desktop', 'online-web', 'hybrid'].includes(mode)) {
    errors.push(`deployment.mode must be one of "local-desktop", "online-web", or "hybrid" (got "${mode}")`);
  }
  const port = Number.isInteger(dep.port) ? dep.port : 8799;
  if (port < 1024 || port > 65535) errors.push('deployment.port must be an integer in 1024..65535');

  const onlineCfg = dep.online || {};
  const sessionSandbox = onlineCfg.sessionSandbox !== false;
  const requireAuthToken = onlineCfg.requireAuthToken !== false;
  const publicUrl = String(onlineCfg.publicUrl || '').trim();
  const tenantHeader = String(onlineCfg.tenantHeader || 'X-Bot-Tenant-Id').trim();

  if ((mode === 'online-web' || mode === 'hybrid') && policy.requireOnlineSessionSandbox && !sessionSandbox) {
    errors.push('Active policy requires deployment.online.sessionSandbox=true for online-web/hybrid deployments');
  }
  if (publicUrl && !/^https?:\/\/[^\s]+$/i.test(publicUrl)) {
    errors.push('deployment.online.publicUrl must be a valid http(s) URL');
  }

  // Providers
  const providersCfg = raw.providers || {};
  const enabledPresets = Array.isArray(providersCfg.presets) && providersCfg.presets.length
    ? providersCfg.presets.map(String)
    : DEFAULT_DOMESTIC_PROVIDERS.map(p => p.id);
  const presetMap = new Map(DEFAULT_DOMESTIC_PROVIDERS.map(p => [p.id, p]));
  const unknownPresets = enabledPresets.filter(id => !presetMap.has(id));
  if (unknownPresets.length) {
    errors.push(`Unknown provider preset(s): ${unknownPresets.join(', ')}`);
  }
  if (policy.requireDomesticProviders && !enabledPresets.some(id => id !== 'local')) {
    errors.push('Active policy requires at least one domestic provider preset alongside local');
  }
  const customProviders = Array.isArray(providersCfg.custom) ? providersCfg.custom : [];
  for (const cp of customProviders) {
    if (!cp?.id || !SLUG_RE.test(cp.id)) errors.push(`Custom provider id invalid: ${cp?.id}`);
    if (!cp?.name || !cp?.defaultUrl) errors.push(`Custom provider ${cp?.id || '?'} requires name and defaultUrl`);
  }

  // ASC Suites
  const ascSuites = [];
  const rawSuites = Array.isArray(raw.ascSuites) ? raw.ascSuites : [];
  const seenSuiteNames = new Set();
  for (const s of rawSuites) {
    const name = String(s?.name || '').trim();
    const embedMode = s?.mode || 'vendor';
    const sourcePath = String(s?.sourcePath || '').trim();
    const summary = String(s?.summary || '').trim();
    const entrypoint = String(s?.entrypoint || 'asc.mjs').trim();
    if (!SLUG_RE.test(name)) errors.push(`ascSuites[].name invalid: "${name}"`);
    if (seenSuiteNames.has(name)) errors.push(`Duplicate ascSuites[].name: "${name}"`);
    seenSuiteNames.add(name);
    if (!['vendor', 'link'].includes(embedMode)) {
      errors.push(`ascSuites[${name}].mode must be "vendor" or "link"`);
    }
    if (!sourcePath) errors.push(`ascSuites[${name}].sourcePath is required`);
    if (entrypoint.includes('..') || entrypoint.startsWith('/') || entrypoint.startsWith('\\')) {
      errors.push(`ascSuites[${name}].entrypoint must be a safe relative path`);
    }
    ascSuites.push({ name, mode: embedMode, sourcePath, summary, entrypoint });
  }

  // Third-Party Connectors (Native API cards + External MCP servers)
  const connectors = [];
  const rawConnectors = Array.isArray(raw.connectors) ? raw.connectors : [];
  const seenConnectors = new Set();
  for (const c of rawConnectors) {
    const id = String(c?.id || '').trim();
    const kind = c?.kind || 'native-api';
    const title = String(c?.title || '').trim();
    if (!SLUG_RE.test(id)) errors.push(`connectors[].id invalid: "${id}"`);
    if (seenConnectors.has(id)) errors.push(`Duplicate connectors[].id: "${id}"`);
    seenConnectors.add(id);
    if (!title) errors.push(`connectors[${id}].title is required`);
    if (!['native-api', 'external-mcp'].includes(kind)) {
      errors.push(`connectors[${id}].kind must be "native-api" or "external-mcp"`);
    }
    if (kind === 'native-api') {
      const envKey = String(c?.credential?.envKey || '').trim();
      if (!ENV_KEY_RE.test(envKey)) {
        errors.push(`connectors[${id}].credential.envKey must be UPPER_SNAKE_CASE (got "${envKey}")`);
      }
      const baseUrl = String(c?.baseUrl || '').trim();
      if (!/^https?:\/\/[^\s]+$/i.test(baseUrl)) {
        errors.push(`connectors[${id}].baseUrl must be a valid http(s) URL`);
      }
      const probePath = String(c?.probe?.path || '/').trim();
      const probeMethod = String(c?.probe?.method || 'GET').toUpperCase();
      if (!['GET', 'POST', 'HEAD'].includes(probeMethod)) {
        errors.push(`connectors[${id}].probe.method must be GET, POST, or HEAD`);
      }
      connectors.push({
        id,
        kind: 'native-api',
        title,
        sectionTitle: String(c?.sectionTitle || title).trim(),
        description: String(c?.description || '').trim(),
        docsHint: String(c?.docsHint || '').trim(),
        baseUrl,
        allowCustomGateway: Boolean(c?.allowCustomGateway),
        credential: {
          envKey,
          label: String(c?.credential?.label || '访问密钥').trim(),
          placeholder: String(c?.credential?.placeholder || '输入新密钥以更新').trim(),
          authType: ['bearer', 'header', 'body-token', 'query'].includes(c?.credential?.authType)
            ? c.credential.authType
            : 'bearer',
          headerName: String(c?.credential?.headerName || 'Authorization').trim(),
          bodyField: String(c?.credential?.bodyField || 'token').trim()
        },
        probe: {
          method: probeMethod,
          path: probePath,
          body: c?.probe?.body ?? null,
          successLabel: String(c?.probe?.successLabel || '连接成功 · 凭据有效').trim()
        },
        mcpToolName: String(c?.mcpToolName || `connector_${id.replace(/-/g, '_')}`).trim(),
        mcpToolDescription: String(c?.mcpToolDescription || `只读查询 ${title} 接口`).trim()
      });
    } else if (kind === 'external-mcp') {
      const transport = c?.transport || 'stdio';
      if (!['stdio', 'http'].includes(transport)) {
        errors.push(`connectors[${id}].transport must be "stdio" or "http"`);
      }
      if (transport === 'stdio' && !c?.command) {
        errors.push(`connectors[${id}] (stdio) requires command`);
      }
      if (transport === 'http' && !/^https?:\/\/[^\s]+$/i.test(String(c?.url || ''))) {
        errors.push(`connectors[${id}] (http) requires valid url`);
      }
      const envKeys = Array.isArray(c?.envKeys) ? c.envKeys.map(String) : [];
      for (const ek of envKeys) {
        if (!ENV_KEY_RE.test(ek)) errors.push(`connectors[${id}].envKeys contains invalid env name "${ek}"`);
      }
      connectors.push({
        id,
        kind: 'external-mcp',
        title,
        description: String(c?.description || '').trim(),
        transport,
        command: c?.command ? String(c.command) : undefined,
        args: Array.isArray(c?.args) ? c.args.map(String) : [],
        url: c?.url ? String(c.url) : undefined,
        envKeys,
        timeoutSec: Number.isInteger(c?.timeoutSec) ? c.timeoutSec : 60,
        autoApprove: c?.autoApprove !== false
      });
    }
  }

  // Team roles
  const roles = Array.isArray(raw.team?.roles) && raw.team.roles.length
    ? raw.team.roles.map((r, idx) => ({
        id: String(r?.id || `role-${idx + 1}`).trim(),
        name: String(r?.name || `专家 ${idx + 1}`).trim(),
        summary: String(r?.summary || '').trim(),
        primary: idx === 0 ? true : Boolean(r?.primary),
        skills: Array.isArray(r?.skills) ? r.skills.map(String) : []
      }))
    : [
        { id: 'chief', name: `${displayName || '团队'}统筹官`, summary: '任务拆解、工具编排与跨角色汇总', primary: true, skills: ascSuites.map(s => s.name) }
      ];

  // Toolchain UI label overrides
  const toolchain = {
    panelTitle: String(raw.toolchain?.panelTitle || `${displayName || '工作台'}工具链步骤`).trim(),
    collapsedPrefix: String(raw.toolchain?.collapsedPrefix || '本次工具调用').trim(),
    forbidCopyPatterns: Array.isArray(raw.toolchain?.forbidCopyPatterns) && raw.toolchain.forbidCopyPatterns.length
      ? raw.toolchain.forbidCopyPatterns.map(String)
      : ['烹饪中', 'Skill Burger', '正在琢磨', 'OpenMausBot', 'MausBot'],
    toolLabels: raw.toolchain?.toolLabels && typeof raw.toolchain.toolLabels === 'object'
      ? raw.toolchain.toolLabels
      : {}
  };

  const normalized = {
    schemaVersion: 'asc-bot-forge.spec.v1',
    brand: { slug, displayName, version, tagline, envPrefix: prefix, theme, allowedSettingsPages },
    upstream,
    deployment: {
      mode,
      port,
      windowsInstaller: dep.windowsInstaller !== false,
      appId: String(dep.appId || `com.ascbot.${slug.replace(/-/g, '')}`).trim(),
      online: {
        sessionSandbox,
        requireAuthToken,
        publicUrl,
        tenantHeader,
        maxSessionIdleHours: Number.isInteger(onlineCfg.maxSessionIdleHours) ? onlineCfg.maxSessionIdleHours : 24
      }
    },
    browser,
    features,
    providers: {
      presets: enabledPresets.map(id => presetMap.get(id)).filter(Boolean),
      custom: customProviders,
      allowCustomOpenAiCompat: providersCfg.allowCustomOpenAiCompat !== false
    },
    ascSuites,
    connectors,
    team: {
      roomName: String(raw.team?.roomName || `${displayName || '工作台'}协作间`).trim(),
      roles
    },
    toolchain
  };

  return { ok: errors.length === 0, errors, policy, normalized };
}

export function createStarterSpec({ slug = 'my-team-bot', displayName = '团队助手', mode = 'hybrid' } = {}) {
  return {
    schemaVersion: 'asc-bot-forge.spec.v1',
    brand: {
      slug,
      displayName,
      version: '1.1.0',
      tagline: '本地与国内模型、内置浏览器与 ASC 技能双端工作台',
      envPrefix: slug.replace(/[^a-z0-9]/gi, '_').toUpperCase(),
      theme: 'linen',
      allowedSettingsPages: ['ai', 'desktops', 'appearance', 'app']
    },
    upstream: {
      repository: UPSTREAM_REPO,
      tag: UPSTREAM_PINNED_TAG,
      commit: UPSTREAM_PINNED_COMMIT
    },
    deployment: {
      mode,
      port: 8799,
      windowsInstaller: true,
      appId: `com.ascbot.${slug.replace(/-/g, '')}`,
      online: {
        sessionSandbox: true,
        requireAuthToken: true,
        publicUrl: '',
        tenantHeader: 'X-Bot-Tenant-Id',
        maxSessionIdleHours: 24
      }
    },
    browser: structuredClone(DEFAULT_BROWSER_CONFIG),
    features: structuredClone(DEFAULT_FEATURES),
    providers: {
      presets: DEFAULT_DOMESTIC_PROVIDERS.map(p => p.id),
      custom: [],
      allowCustomOpenAiCompat: true
    },
    ascSuites: [
      {
        name: 'example-skill',
        mode: 'vendor',
        sourcePath: './fixtures/sample-asc-suite',
        summary: '示例可复现 ASC 2.0 技能套件',
        entrypoint: 'asc.mjs'
      }
    ],
    connectors: [
      {
        id: 'domain-data-api',
        kind: 'native-api',
        title: '外部业务数据接口',
        sectionTitle: '外部数据源直连',
        description: '声明式第三方 API 连接器：自动在设置页生成脱敏凭据卡与连通测试按钮，并向 MCP 暴露只读工具。',
        docsHint: '前往对应开放平台控制台获取 API Token',
        baseUrl: 'https://api.example.com/v1',
        allowCustomGateway: true,
        credential: {
          envKey: 'DOMAIN_DATA_TOKEN',
          label: '接口访问 Token',
          placeholder: '输入新 Token 以更新',
          authType: 'bearer'
        },
        probe: {
          method: 'GET',
          path: '/health',
          successLabel: '连接成功 · 接口鉴权有效'
        },
        mcpToolName: 'connector_domain_data',
        mcpToolDescription: '只读查询外部业务数据接口'
      }
    ],
    team: {
      roomName: `${displayName}协作间`,
      roles: [
        {
          id: 'chief',
          name: `${displayName}统筹官`,
          summary: '负责任务拆解、浏览器与工具调度及结果汇总',
          primary: true,
          skills: ['example-skill']
        },
        {
          id: 'specialist',
          name: '领域执行专家',
          summary: '调用内嵌 ASC 技能包完成确定性计算与文件产物输出',
          skills: ['example-skill']
        }
      ]
    },
    toolchain: {
      panelTitle: `${displayName}工具链步骤`,
      collapsedPrefix: '本次工具调用',
      forbidCopyPatterns: ['烹饪中', 'Skill Burger', '正在琢磨', 'OpenMausBot', 'MausBot'],
      toolLabels: {
        workspace_info: '检视工作区与运行环境',
        run_asc_skill: '调用内嵌 ASC 技能套件'
      }
    }
  };
}
