/**
 * 5-gate release & security auditor for forged OpenMausBot Web/Windows Bot projects:
 * 1. Upstream brand / banned copy leak check (MausBot, 烹饪中, Skill Burger, etc.)
 * 2. Zero-leak secret & personal path forensic scan (.env, credentials, real keys, personal home dirs)
 * 3. Unified MCP confinement & online multi-session sandbox contract check
 * 4. Embedded ASC suite integrity & cleanroom state check (.git / .local stripped + SHA-256)
 * 5. Upstream Apache-2.0 LICENSE & NOTICE attribution check
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { verifyEmbeddedSuites } from './embed-asc.mjs';
import { resolvePolicy } from './spec.mjs';

const WALK_SKIP = new Set(['.git', 'node_modules', '.venv', 'release', 'dist', 'dist-server', 'outputs', '.runtime']);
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
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/
];

const PERSONAL_PATH_RE = /[A-Z]:[/\\]Users[/\\](?!(?:<USER>|user|example|runner|admin)\b)[A-Za-z0-9._-]+|\/Users\/(?!(?:<user>|user|example)\b)[A-Za-z0-9._-]+|\/home\/(?!(?:<user>|user|example|runner)\b)[A-Za-z0-9._-]+/i;

function walkFiles(rootDir) {
  const out = [];
  const visit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (WALK_SKIP.has(entry.name)) continue;
        visit(full);
      } else if (entry.isFile()) {
        out.push(full);
      }
    }
  };
  visit(rootDir);
  return out;
}

export function auditForgedBot({ targetDir, spec, rules = {} }) {
  const root = resolve(targetDir);
  const policy = resolvePolicy(rules);
  const errors = [];
  const warnings = [];

  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return { ok: false, targetDir: root, errors: [`Target directory does not exist: ${root}`], warnings, gates: {} };
  }

  const allFiles = walkFiles(root);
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
    const text = readFileSync(full, 'utf8');

    // Gate 1: Brand / banned UI copy check (only on forged UI/config files, never NOTICE/LICENSE/README attribution)
    const isAttributionDoc = /^(NOTICE|LICENSE|app\/LICENSE|README(\.en)?\.md|UPSTREAM_PROVENANCE\.json|config\/wiring-manifest\.json)$/i.test(rel);
    const isUiOrLocale = /^(app\/src\/|src\/|teams\/|config\/)/i.test(rel) && !isAttributionDoc;
    if (policy.forbidUpstreamBrandLeaks && isUiOrLocale) {
      for (const word of bannedWords) {
        if (text.includes(word)) {
          brandLeaks.push(`${rel} contains banned UI copy "${word}"`);
        }
      }
    }

    // Gate 2: Zero-leak secret & personal path check
    if (policy.requireZeroLeakAudit) {
      for (const re of SECRET_TOKEN_PATTERNS) {
        if (re.test(text)) {
          secretHits.push(`${rel} matched secret pattern ${re}`);
        }
      }
      if (!rel.startsWith('embedded-skills/') && rel !== 'config/asc-suites-manifest.json' && PERSONAL_PATH_RE.test(text)) {
        personalPathHits.push(rel);
      }
    }
  }

  if (brandLeaks.length) errors.push(...brandLeaks.slice(0, 10));
  if (sensitiveFiles.length) errors.push(`Sensitive files present in tree: ${sensitiveFiles.join(', ')}`);
  if (secretHits.length) errors.push(...secretHits.slice(0, 10));
  if (personalPathHits.length) errors.push(`Local personal path leaked in: ${personalPathHits.slice(0, 8).join(', ')}`);

  // Gate 3: MCP bridge confinement & online session sandbox contract check
  const mcpPath = existsSync(join(root, 'app', 'server', 'bot-workspace-mcp.ts'))
    ? join(root, 'app', 'server', 'bot-workspace-mcp.ts')
    : join(root, 'server', 'bot-workspace-mcp.ts');
  const mcpCheck = { found: existsSync(mcpPath), hasRealpathFence: false, hasEnvBlocklist: false, hasSecretScrub: false, hasSessionSandbox: false };
  if (!mcpCheck.found) {
    errors.push('Missing generated unified MCP bridge (app/server/bot-workspace-mcp.ts)');
  } else {
    const mcpSrc = readFileSync(mcpPath, 'utf8');
    mcpCheck.hasRealpathFence = mcpSrc.includes('realpathSync');
    mcpCheck.hasEnvBlocklist = mcpSrc.includes('isForbiddenPath') && mcpSrc.includes('.env');
    mcpCheck.hasSecretScrub = mcpSrc.includes('scrubSecrets');
    mcpCheck.hasSessionSandbox = mcpSrc.includes('resolveSessionSandboxRoot') && mcpSrc.includes('TENANT_ID_RE');
    if (!mcpCheck.hasRealpathFence) errors.push('MCP bridge missing realpathSync confinement check');
    if (!mcpCheck.hasEnvBlocklist) errors.push('MCP bridge missing .env / credential blocklist');
    if (!mcpCheck.hasSecretScrub) errors.push('MCP bridge missing dynamic secret scrubbing');
    const isOnline = spec?.deployment?.mode === 'online-web' || spec?.deployment?.mode === 'hybrid';
    if (isOnline && policy.requireOnlineSessionSandbox && !mcpCheck.hasSessionSandbox) {
      errors.push('Online-web/hybrid deployment requires multi-session tenant sandbox isolation in bot-workspace-mcp.ts');
    }
  }

  // Gate 4: Embedded ASC suites cleanroom + SHA-256 check
  const ascCheck = verifyEmbeddedSuites(root);
  if (!ascCheck.ok) {
    errors.push(...ascCheck.errors);
  }

  // Gate 5: Upstream Apache-2.0 NOTICE attribution check
  const noticePath = join(root, 'NOTICE');
  const noticeOk = existsSync(noticePath) && /OpenMausBot/i.test(readFileSync(noticePath, 'utf8')) && /Apache/i.test(readFileSync(noticePath, 'utf8'));
  if (policy.requireUpstreamNotice && !noticeOk) {
    errors.push('Missing root NOTICE preserving upstream OpenMausBot Apache-2.0 attribution');
  }

  return {
    ok: errors.length === 0,
    targetDir: root,
    scannedFiles: allFiles.length,
    gates: {
      brandPurity: brandLeaks.length === 0,
      zeroLeakSecrets: sensitiveFiles.length === 0 && secretHits.length === 0 && personalPathHits.length === 0,
      mcpConfinement: mcpCheck.found && mcpCheck.hasRealpathFence && mcpCheck.hasEnvBlocklist && mcpCheck.hasSecretScrub,
      onlineSandbox: mcpCheck.hasSessionSandbox,
      ascSuiteIntegrity: ascCheck.ok,
      upstreamAttribution: noticeOk
    },
    embeddedFilesVerified: ascCheck.checked,
    errors,
    warnings
  };
}
