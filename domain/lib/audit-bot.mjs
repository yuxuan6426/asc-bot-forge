/**
 * Release & security auditor for forged OpenMausBot v0.1.209 Web/Windows Bot projects:
 * 1. Brand / banned copy check (MausBot, 烹饪中, Skill Burger, etc. in forged UI/team/config)
 * 2. Zero-leak secret & personal path scan (.env, credentials, real keys, personal home dirs, optional build outputs)
 * 3. Unified MCP confinement + dual-source UI credential store + online multi-tenant bridge check
 * 4. Embedded ASC suite integrity & clean state check (.git / .local stripped + SHA-256)
 * 5. Upstream Apache-2.0 NOTICE attribution & generated support scripts check
 * 6. Automated anchor wiring check when target is a full OpenMausBot repository
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { verifyEmbeddedSuites } from './embed-asc.mjs';
import { resolvePolicy } from './spec.mjs';
import { resolveAppRoot, verifyOpenMausBotWiring } from './wire-openmausbot.mjs';

const BASE_WALK_SKIP = new Set(['.git', 'node_modules', '.venv', 'outputs', '.runtime', 'third_party', 'evals', 'announcements']);
const BUILD_DIRS = new Set(['release', 'dist', 'dist-server']);
const TEXT_EXTS = new Set([
  '.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.md', '.txt', '.html', '.css', '.yaml', '.yml', '.ps1', '.sh', '.conf'
]);

const SENSITIVE_FILENAMES = new Set([
  '.env',
  'credentials.json',
  'credentials.toml',
  'passwords.txt',
  'bot-connector-credentials.json'
]);

const SECRET_TOKEN_PATTERNS = [
  /\bsk-[A-Za-z0-9_-]{24,}\b/,
  /\bgh[po]_[A-Za-z0-9]{30,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\r\n]+[A-Za-z0-9+/=]{24,}/
];

const PERSONAL_PATH_RE = /[A-Za-z]:[/\\]Users[/\\](?!(?:<USER>|user|example|runner|admin|you|alice|bob|me)\b)[A-Za-z0-9._-]+|\/Users\/(?!(?:<user>|user|example|you|alice|bob|me)\b)[A-Za-z0-9._-]+|\/home\/(?!(?:<user>|user|example|runner|you|alice|bob|ubuntu|node|bot|web_user|cua|maus|openmausbot|sandbox)\b)[A-Za-z0-9._-]+/;

function walkFiles(rootDir, { includeBuild = false } = {}) {
  const out = [];
  const visit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (BASE_WALK_SKIP.has(entry.name)) continue;
        if (!includeBuild && BUILD_DIRS.has(entry.name)) continue;
        visit(full);
      } else if (entry.isFile()) {
        out.push(full);
      }
    }
  };
  visit(rootDir);
  return out;
}

export function auditForgedBot({ targetDir, spec, rules = {}, includeBuild = false }) {
  const root = resolve(targetDir);
  const policy = resolvePolicy(rules);
  const errors = [];
  const warnings = [];

  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return { ok: false, targetDir: root, errors: [`Target directory does not exist: ${root}`], warnings, gates: {} };
  }

  const appRoot = resolveAppRoot(root);
  const isFullOpenMausBot = Boolean(appRoot);
  const allFiles = walkFiles(root, { includeBuild });
  const brandLeaks = [];
  const secretHits = [];
  const sensitiveFiles = [];
  const personalPathHits = [];

  const bannedWords = (spec?.toolchain?.forbidCopyPatterns || ['烹饪中', 'Skill Burger', '正在琢磨', 'OpenMausBot', 'MausBot'])
    .filter(Boolean);

  for (const full of allFiles) {
    const rel = relative(root, full).replaceAll('\\', '/');
    const base = rel.split('/').pop().toLowerCase();

    if (
      SENSITIVE_FILENAMES.has(base) ||
      (base.startsWith('.env.') && base !== '.env.example') ||
      base.endsWith('.pem') ||
      base.endsWith('.key') ||
      base.endsWith('.pfx')
    ) {
      sensitiveFiles.push(rel);
    }

    const ext = extname(full).toLowerCase();
    if (!TEXT_EXTS.has(ext) || statSync(full).size > 2 * 1024 * 1024) continue;
    const isUpstreamTest = /\.(?:test|spec|vectors)\.(?:[mc]?[jt]sx?|json)$/i.test(rel)
      || /(?:^|\/)(?:fixtures|docs|test|tests|__tests__|testing|e2e)\//i.test(rel);
    const text = readFileSync(full, 'utf8');

    // Gate 1: Brand / banned UI copy check on forged UI/team/config files
    const isAttributionDoc = /^(NOTICE|LICENSE|app\/LICENSE|README(\.en)?\.md|UPSTREAM_PROVENANCE\.json|config\/wiring-manifest\.json)$/i.test(rel);
    const isForgedUiFile = /(?:^|\/)(?:bot-product|bot-providers|bot-tool-labels|BotToolchainRun|BotConnectorsPanel|BotModelProviders|qf-[^/]+|Qf[^/]+)\.[jt]sx?$/i.test(rel)
      || /^(teams|config)\//i.test(rel);
    const isForgedScript = /^(?:scripts\/(?:start-bot-web\.(?:ps1|sh)|build-win-installer\.ps1|verify-installer-zero-leak\.mjs)|deploy\/nginx-bot\.conf)$/i.test(rel);
    const isUiOrLocale = isFullOpenMausBot
      ? isForgedUiFile && !isAttributionDoc
      : /^(app\/src\/|src\/|teams\/|config\/)/i.test(rel) && !isAttributionDoc;

    if (policy.forbidUpstreamBrandLeaks && isUiOrLocale && !isUpstreamTest) {
      for (const word of bannedWords) {
        if (text.includes(word)) {
          brandLeaks.push(`${rel} contains banned UI copy "${word}"`);
        }
      }
    }

    // Gate 2: Zero-leak secret & personal path check (skip upstream mock test vectors in full repo)
    if (policy.requireZeroLeakAudit && !(isFullOpenMausBot && isUpstreamTest)) {
      for (const re of SECRET_TOKEN_PATTERNS) {
        if (re.test(text)) {
          secretHits.push(`${rel} matched secret pattern ${re}`);
        }
      }
      if (!isFullOpenMausBot && !rel.startsWith('embedded-skills/') && rel !== 'config/asc-suites-manifest.json' && PERSONAL_PATH_RE.test(text)) {
        personalPathHits.push(rel);
      } else if (isFullOpenMausBot && (isForgedUiFile || isForgedScript || rel.startsWith('dist/') || rel.startsWith('app/dist/'))) {
        if (PERSONAL_PATH_RE.test(text)) personalPathHits.push(rel);
      }
    }
  }

  if (brandLeaks.length) errors.push(...brandLeaks.slice(0, 10));
  if (sensitiveFiles.length) errors.push(`Sensitive files present in tree: ${sensitiveFiles.join(', ')}`);
  if (secretHits.length) errors.push(...secretHits.slice(0, 10));
  if (personalPathHits.length) errors.push(`Local personal path leaked in: ${personalPathHits.slice(0, 8).join(', ')}`);

  // Gate 3: Unified MCP bridge, dual-source UI credentials, tenant bridge, model prober, & post-build scanner
  const serverBase = appRoot ? join(appRoot, 'server') : (existsSync(join(root, 'app', 'server')) ? join(root, 'app', 'server') : join(root, 'server'));
  const mcpPath = join(serverBase, 'bot-workspace-mcp.ts');
  const mcpCheck = {
    found: existsSync(mcpPath),
    hasRealpathFence: false,
    hasEnvBlocklist: false,
    hasSecretScrub: false,
    hasUiCredentialStore: false,
    hasSessionSandbox: false
  };
  if (!mcpCheck.found) {
    errors.push('Missing generated unified MCP bridge (bot-workspace-mcp.ts)');
  } else {
    const mcpSrc = readFileSync(mcpPath, 'utf8');
    mcpCheck.hasRealpathFence = mcpSrc.includes('realpathSync');
    mcpCheck.hasEnvBlocklist = mcpSrc.includes('isForbiddenPath') && mcpSrc.includes('.env');
    mcpCheck.hasSecretScrub = mcpSrc.includes('scrubSecrets');
    mcpCheck.hasUiCredentialStore = mcpSrc.includes('bot-connector-credentials.json');
    mcpCheck.hasSessionSandbox = mcpSrc.includes('resolveSessionSandboxRoot') && mcpSrc.includes('TENANT_ID_RE');
    if (!mcpCheck.hasRealpathFence) errors.push('MCP bridge missing realpathSync confinement check');
    if (!mcpCheck.hasEnvBlocklist) errors.push('MCP bridge missing .env / credential blocklist');
    if (!mcpCheck.hasSecretScrub) errors.push('MCP bridge missing dynamic secret scrubbing');
    if (!mcpCheck.hasUiCredentialStore) errors.push('MCP bridge missing dual-source UI credential store support (bot-connector-credentials.json)');
    const isOnline = spec?.deployment?.mode === 'online-web' || spec?.deployment?.mode === 'hybrid';
    if (isOnline && policy.requireOnlineSessionSandbox && !mcpCheck.hasSessionSandbox) {
      errors.push('Online-web/hybrid deployment requires multi-session tenant sandbox isolation in bot-workspace-mcp.ts');
    }
  }

  // Verify promised support modules exist (promise == implementation)
  const requiredSupportFiles = [
    join(serverBase, 'bot-api-routes.ts'),
    join(serverBase, 'bot-model-providers.ts'),
    join(serverBase, 'bot-tenant-context.ts'),
    join(serverBase, 'bot-browser-policy.ts'),
    join(root, 'scripts', 'verify-installer-zero-leak.mjs')
  ];
  const missingSupport = requiredSupportFiles.filter(f => !existsSync(f)).map(f => relative(root, f).replaceAll('\\', '/'));
  if (missingSupport.length) {
    errors.push(`Missing generated runtime/release module(s): ${missingSupport.join(', ')}`);
  }

  // Gate 4: Embedded ASC suites SHA-256 integrity check
  const ascCheck = verifyEmbeddedSuites(root);
  if (!ascCheck.ok) errors.push(...ascCheck.errors);

  // Gate 5: Upstream Apache-2.0 NOTICE attribution check
  const noticePath = join(root, 'NOTICE');
  const noticeOk = existsSync(noticePath) && /OpenMausBot/i.test(readFileSync(noticePath, 'utf8')) && /Apache/i.test(readFileSync(noticePath, 'utf8'));
  if (policy.requireUpstreamNotice && !noticeOk) {
    errors.push('Missing root NOTICE preserving upstream OpenMausBot Apache-2.0 attribution');
  }

  // Gate 6: Automated anchor wiring verification when target is an OpenMausBot repository
  const wiring = verifyOpenMausBotWiring(root);
  if (wiring.isOpenMausBot && !wiring.ok) {
    errors.push(`OpenMausBot anchors not fully wired (run domain/wire-openmausbot.mjs --apply): missing ${wiring.missing.join(', ')}`);
  }

  return {
    ok: errors.length === 0,
    targetDir: root,
    isFullOpenMausBot,
    scannedFiles: allFiles.length,
    gates: {
      brandPurity: brandLeaks.length === 0,
      zeroLeakSecrets: sensitiveFiles.length === 0 && secretHits.length === 0 && personalPathHits.length === 0,
      mcpConfinement: mcpCheck.found && mcpCheck.hasRealpathFence && mcpCheck.hasEnvBlocklist && mcpCheck.hasSecretScrub && mcpCheck.hasUiCredentialStore,
      onlineSandbox: mcpCheck.hasSessionSandbox,
      supportModulesComplete: missingSupport.length === 0,
      ascSuiteIntegrity: ascCheck.ok,
      upstreamAttribution: noticeOk,
      ...(wiring.isOpenMausBot ? { upstreamWiring: wiring.ok } : {})
    },
    embeddedFilesVerified: ascCheck.checked,
    errors,
    warnings
  };
}
