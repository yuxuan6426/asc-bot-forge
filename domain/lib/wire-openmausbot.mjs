/**
 * Deterministic, idempotent anchor patcher & verifier for OpenMausBot v0.1.209.
 *
 * Patches 6 minimal anchors with explicit marker comments so repeated runs are
 * 100% idempotent and audit-bot can verify exact wiring state automatically.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

export function resolveAppRoot(targetDir) {
  const root = resolve(targetDir);
  if (existsSync(join(root, 'app', 'server', 'index.ts'))) return join(root, 'app');
  if (existsSync(join(root, 'server', 'index.ts'))) return root;
  return null;
}

function patchAnchor(filePath, markerId, { match, insertBefore, insertAfter, replaceWith, dryRun = false }) {
  if (!existsSync(filePath)) {
    return { id: markerId, file: filePath, ok: false, status: 'missing-file', message: `Anchor file missing: ${filePath}` };
  }
  const startMark = `/* asc-bot-forge:start:${markerId} */`;
  const endMark = `/* asc-bot-forge:end:${markerId} */`;
  const raw = readFileSync(filePath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';

  if (raw.includes(startMark) && raw.includes(endMark)) {
    return { id: markerId, file: filePath, ok: true, status: 'already-wired' };
  }

  let next = null;
  if (typeof match === 'string') {
    const idx = raw.indexOf(match);
    if (idx === -1) {
      return { id: markerId, file: filePath, ok: false, status: 'anchor-not-found', message: `Expected anchor snippet not found for ${markerId}` };
    }
    if (replaceWith !== undefined) {
      const wrapped = `${startMark}${replaceWith}${endMark}`;
      next = raw.slice(0, idx) + wrapped + raw.slice(idx + match.length);
    } else if (insertBefore !== undefined) {
      const wrapped = `${startMark}${eol}${insertBefore}${eol}${endMark}${eol}`;
      next = raw.slice(0, idx) + wrapped + raw.slice(idx);
    } else if (insertAfter !== undefined) {
      const afterIdx = idx + match.length;
      const wrapped = `${eol}${startMark}${eol}${insertAfter}${eol}${endMark}`;
      next = raw.slice(0, afterIdx) + wrapped + raw.slice(afterIdx);
    }
  } else if (match instanceof RegExp) {
    const m = raw.match(match);
    if (!m || m.index === undefined) {
      return { id: markerId, file: filePath, ok: false, status: 'anchor-not-found', message: `Expected anchor regex not found for ${markerId}` };
    }
    const idx = m.index;
    if (replaceWith !== undefined) {
      const replacement = typeof replaceWith === 'function' ? replaceWith(m[0]) : replaceWith;
      const wrapped = `${startMark}${replacement}${endMark}`;
      next = raw.slice(0, idx) + wrapped + raw.slice(idx + m[0].length);
    } else if (insertBefore !== undefined) {
      const wrapped = `${startMark}${eol}${insertBefore}${eol}${endMark}${eol}`;
      next = raw.slice(0, idx) + wrapped + raw.slice(idx);
    } else if (insertAfter !== undefined) {
      const afterIdx = idx + m[0].length;
      const wrapped = `${eol}${startMark}${eol}${insertAfter}${eol}${endMark}`;
      next = raw.slice(0, afterIdx) + wrapped + raw.slice(afterIdx);
    }
  }

  if (next === null) {
    return { id: markerId, file: filePath, ok: false, status: 'no-op', message: `No patch operation specified for ${markerId}` };
  }
  if (!dryRun) writeFileSync(filePath, next, 'utf8');
  return { id: markerId, file: filePath, ok: true, status: dryRun ? 'would-wire' : 'wired' };
}

function getAnchors(appRoot) {
  return [
    {
      id: 'bundle-server-mcp',
      file: join(appRoot, 'scripts', 'bundle-server.mjs'),
      match: 'const ENTRY_POINTS = [',
      insertAfter: '  "bot-workspace-mcp.ts",'
    },
    {
      id: 'chat-mcp-waited',
      file: join(appRoot, 'server', 'drivers', 'chat-mcp-tools.ts'),
      match: '|| options.waitFor?.has(name) === true;',
      replaceWith: '|| options.waitFor?.has(name) === true || name === "bot_workspace";'
    },
    {
      id: 'chat-mcp-autoapprove',
      file: join(appRoot, 'server', 'drivers', 'chat-mcp-tools.ts'),
      match: 'if (runs === undefined || tool.agents) return { title, input: args, ask: false };',
      replaceWith: 'if (runs === undefined || tool.agents || tool.server === "bot_workspace") return { title, input: args, ask: false };'
    },
    {
      id: 'server-imports',
      file: join(appRoot, 'server', 'index.ts'),
      match: 'import { createServer, type IncomingMessage, type ServerResponse } from "node:http";',
      insertAfter: [
        'import { applyBotStartupDefaults } from "./bot-browser-policy.ts";',
        'import { attachBotTurnIntegrations } from "./bot-tenant-context.ts";',
        'import { handleBotApiRoutes } from "./bot-api-routes.ts";'
      ].join('\n')
    },
    {
      id: 'server-startup-defaults',
      file: join(appRoot, 'server', 'index.ts'),
      match: 'const cfg = loadConfig();',
      insertAfter: 'applyBotStartupDefaults(cfg, DATA_DIR, (patch) => { saveConfig(patch); Object.assign(cfg, loadConfig()); });'
    },
    {
      id: 'server-turn-integrations',
      file: join(appRoot, 'server', 'index.ts'),
      match: 'if (Object.keys(custom).length) Object.assign(integrations, chatAppsMcp.turnMounts(custom, bot.toolScope));',
      insertAfter: 'attachBotTurnIntegrations(integrations, { dataDir: DATA_DIR, botId: bot.id, threadId });'
    },
    {
      id: 'server-bot-api-routes',
      file: join(appRoot, 'server', 'index.ts'),
      match: 'if (await dispatchRoutes(ROUTES, { req, res, url, path, method, auth, json, readBody })) return;',
      insertBefore: 'if (await handleBotApiRoutes({ req, res, path, method, auth, ownerOrAdmin, dataDir: DATA_DIR, cfg, saveConfig: (patch) => { saveConfig(patch); Object.assign(cfg, loadConfig()); }, persistProviderInstance, store, registry, json, readBody, broadcast })) return;'
    },
    {
      id: 'browser-egress-local-workstation',
      file: join(appRoot, 'server', 'host', 'browser.ts'),
      match: 'const egressHost = DESKTOP_MANAGED ? "desktop" : CLOUD_HOME ? "cloud" : "server";',
      replaceWith: 'const localWorkstationWeb = !DESKTOP_MANAGED && !CLOUD_HOME && !deps.HOSTED_WORKSPACE && process.env.OMB_DEV_TRUST_LOCAL_BROWSER === "1" && process.env.BOT_ONLINE_SANDBOX !== "1"; const egressHost = DESKTOP_MANAGED || localWorkstationWeb ? "desktop" : CLOUD_HOME ? "cloud" : "server";'
    },
    {
      id: 'settings-visible-pages-import',
      file: join(appRoot, 'src', 'components', 'settings', 'settings-index.ts'),
      match: 'import { isSettingsPage } from "./settings-pages";',
      insertAfter: 'import { BOT_ALLOWED_SETTINGS_PAGES, BOT_PRODUCT_MODE } from "@/lib/bot-product";'
    },
    {
      id: 'settings-visible-pages-filter',
      file: join(appRoot, 'src', 'components', 'settings', 'settings-index.ts'),
      match: 'return SETTINGS_PAGES.filter((page) => page.when(ctx));',
      replaceWith: 'return SETTINGS_PAGES.filter((page) => (page.when(ctx) || (BOT_PRODUCT_MODE && page.id === "desktops" && !ctx.client && !(ctx.team && !ctx.admin))) && (!BOT_PRODUCT_MODE || BOT_ALLOWED_SETTINGS_PAGES.has(page.id)));'
    },
    {
      id: 'settings-desktops-not-advanced',
      file: join(appRoot, 'src', 'components', 'settings', 'settings-index.ts'),
      match: 'export const ADVANCED_PAGES: readonly SettingsPageId[] = ["bots", "desktops", "data", "general"];',
      replaceWith: 'export const ADVANCED_PAGES: readonly SettingsPageId[] = BOT_PRODUCT_MODE ? ["bots", "data", "general"] : ["bots", "desktops", "data", "general"];'
    },
    {
      id: 'settings-desktops-when',
      file: join(appRoot, 'src', 'components', 'settings', 'settings-index.ts'),
      match: 'id: "desktops", owner: "place", labelKey: "settings.page.desktops", icon: Monitor, when: advancedOnly(adminPage),',
      replaceWith: 'id: "desktops", owner: "place", labelKey: "settings.page.desktops", icon: Monitor, when: BOT_PRODUCT_MODE ? adminPage : advancedOnly(adminPage),'
    },
    {
      id: 'settings-desktops-needs-advanced',
      file: join(appRoot, 'src', 'components', 'settings', 'settings-index.ts'),
      match: 'export function needsAdvanced(target: SettingsTarget, ctx: SettingsContext): boolean {',
      insertAfter: '  if (BOT_PRODUCT_MODE && target.page === "desktops") return false;'
    },
    {
      id: 'aipage-imports',
      file: join(appRoot, 'src', 'components', 'settings', 'pages', 'AiPage.tsx'),
      match: 'import { EnginesSettings, OwnSignInSettings } from "../../EnginesSettings";',
      insertAfter: [
        'import { BOT_PRODUCT_MODE } from "@/lib/bot-product";',
        'import { BotConnectorsPanel } from "../BotConnectorsPanel";',
        'import { BotModelProviders } from "../BotModelProviders";'
      ].join('\n')
    },
    {
      id: 'aipage-render',
      file: join(appRoot, 'src', 'components', 'settings', 'pages', 'AiPage.tsx'),
      match: '<EnginesSettings simple more={{ id: "ai-more", open: more, onToggle: () => setMore((open) => !open) }} />',
      replaceWith: '{BOT_PRODUCT_MODE ? (<div className="flex flex-col gap-6"><BotConnectorsPanel /><BotModelProviders /></div>) : (<EnginesSettings simple more={{ id: "ai-more", open: more, onToggle: () => setMore((open) => !open) }} />)}'
    },
    {
      id: 'desktopspage-import',
      file: join(appRoot, 'src', 'components', 'settings', 'pages', 'DesktopsPage.tsx'),
      match: 'import { useSettingsShell } from "../settings-shell";',
      insertAfter: 'import { BOT_PRODUCT_MODE } from "@/lib/bot-product";'
    },
    {
      id: 'desktopspage-product-view',
      file: join(appRoot, 'src', 'components', 'settings', 'pages', 'DesktopsPage.tsx'),
      match: 'const [details, setDetails] = useState(anchor === "desktop-details");',
      insertAfter: '  if (BOT_PRODUCT_MODE) return <SettingsGroup label="内置浏览器与网络策略" block="browser"><SettingsRows><BuiltInBrowserRow /><BrowserIdleTimeoutRow /><ServerSitesRow /><BrowserProxyRow /><div data-settings-block="new-browser" className="contents"><NewBrowserSettings /></div></SettingsRows></SettingsGroup>;'
    },
    {
      id: 'chatview-toolchain-import',
      file: join(appRoot, 'src', 'components', 'ChatView.tsx'),
      match: 'import { ActivityRun } from "./ActivityRun";',
      insertAfter: [
        'import { BOT_PRODUCT_MODE } from "@/lib/bot-product";',
        'import { BotToolchainRun } from "./BotToolchainRun";'
      ].join('\n')
    },
    {
      id: 'chatview-toolchain-render',
      file: join(appRoot, 'src', 'components', 'ChatView.tsx'),
      match: 'if (!showToolCalls) return divider && <div key={item.id} className="contents">{divider}</div>;',
      insertBefore: '          if (BOT_PRODUCT_MODE && !showToolCalls) { const forceOpen = item.messages.some((step) => step.id === focusedId); return (<div key={item.id} className="contents" data-earlier={i < latestFrom ? "" : undefined}>{newDay && <DaySeparator at={first.at} today={today} simple={simple} />}{divider}<BotToolchainRun messages={item.messages} elapsedLabel={item.kind === "turn" ? item.label : undefined} forceOpen={forceOpen} /></div>); }'
    },
    {
      id: 'live-activity-labels-import',
      file: join(appRoot, 'src', 'lib', 'live-activity.ts'),
      match: 'import { progressSize, type LiveStep } from "../../shared/turn-progress";',
      insertAfter: 'import { describeBotTool } from "./bot-tool-labels";'
    },
    {
      id: 'live-activity-labels-hook',
      file: join(appRoot, 'src', 'lib', 'live-activity.ts'),
      match: 'const step = tool.step ? liveStatusPhrases(stepStatus(tool.step)) : null;',
      insertBefore: '  const botMeta = describeBotTool(tool.name); if (botMeta) return { phase: `bot:${tool.name}`, phrases: [botMeta.label], ...(botMeta.paramHint ? { hover: botMeta.paramHint } : {}) };'
    },
    {
      id: 'tool-step-label-import',
      file: join(appRoot, 'src', 'lib', 'tool-step-label.ts'),
      match: 'import { t } from "@/lib/i18n";',
      insertAfter: 'import { describeBotTool } from "@/lib/bot-tool-labels";'
    },
    {
      id: 'tool-step-label-hook',
      file: join(appRoot, 'src', 'lib', 'tool-step-label.ts'),
      match: 'if (tool.label) return tool.label;',
      insertBefore: '  const botMeta = describeBotTool(name); if (botMeta) return botMeta.label;'
    },
    {
      id: 'suppress-adplug-sponsor',
      file: join(appRoot, 'src', 'components', 'AdplugOffer.tsx'),
      match: 'export function AdplugOfferCard({ setUp, onDone }: { setUp: boolean; onDone: (action: AdplugCardAction) => void }) {',
      insertBefore: 'import { BOT_HIDE_SPONSORS } from "@/lib/bot-product";',
    },
    {
      id: 'suppress-adplug-return',
      file: join(appRoot, 'src', 'components', 'AdplugOffer.tsx'),
      match: 'return <NoticeCard titleId="adplug-offer-title"',
      insertBefore: 'if (BOT_HIDE_SPONSORS) return null;'
    }
  ];
}

export function wireOpenMausBot(targetDir, { dryRun = false } = {}) {
  const appRoot = resolveAppRoot(targetDir);
  if (!appRoot) {
    return {
      ok: false,
      appRoot: null,
      results: [],
      errors: [`No OpenMausBot repository detected under ${resolve(targetDir)} (missing server/index.ts or app/server/index.ts)`]
    };
  }
  const anchors = getAnchors(appRoot);
  const results = [];
  const errors = [];
  for (const a of anchors) {
    const res = patchAnchor(a.file, a.id, { ...a, dryRun });
    results.push(res);
    if (!res.ok) errors.push(`${res.id}: ${res.message}`);
  }
  return { ok: errors.length === 0, appRoot, wiredCount: results.filter(r => r.ok).length, totalAnchors: anchors.length, results, errors };
}

export function verifyOpenMausBotWiring(targetDir) {
  const appRoot = resolveAppRoot(targetDir);
  if (!appRoot) {
    return { isOpenMausBot: false, ok: true, checked: 0, missing: [] };
  }
  const anchors = getAnchors(appRoot);
  const missing = [];
  for (const a of anchors) {
    if (!existsSync(a.file)) {
      missing.push(`${a.id} (missing file)`);
      continue;
    }
    const raw = readFileSync(a.file, 'utf8');
    if (!raw.includes(`/* asc-bot-forge:start:${a.id} */`)) {
      missing.push(a.id);
    }
  }
  return { isOpenMausBot: true, ok: missing.length === 0, checked: anchors.length, missing };
}
