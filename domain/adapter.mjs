import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { auditForgedBot } from './lib/audit-bot.mjs';
import { embedAscSuites } from './lib/embed-asc.mjs';
import { applyOverlay } from './lib/render-overlay.mjs';
import { resolvePolicy, validateBotSpec } from './lib/spec.mjs';
import { verifyOpenMausBotWiring, wireOpenMausBot } from './lib/wire-openmausbot.mjs';

function runValidate(input, { rules }) {
  const raw = JSON.parse(input.toString('utf8').replace(/^\uFEFF/, ''));
  const checked = validateBotSpec(raw, rules);
  assert.ok(checked.ok, 'Invalid bot-spec.json: ' + checked.errors.join('; '));
  return JSON.stringify({ spec: checked.normalized, specDir: raw._specDir || process.cwd() });
}

function runSynthesize(input, { temp, rules }) {
  const { spec, specDir } = JSON.parse(input.toString('utf8'));
  const policy = resolvePolicy(rules);
  const stageDir = join(temp, `forge-${spec.brand.slug}`);
  rmSync(stageDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });

  const overlay = applyOverlay(spec, stageDir);
  const embedded = embedAscSuites(spec, stageDir, {
    specDir,
    maxVendorSuiteFiles: policy.maxVendorSuiteFiles
  });
  return JSON.stringify({ spec, stageDir, overlay, embedded: embedded.manifest });
}

function runAudit(input, { rules }) {
  const { spec, stageDir, overlay, embedded } = JSON.parse(input.toString('utf8'));
  const audit = auditForgedBot({ targetDir: stageDir, spec, rules });
  assert.ok(audit.ok, 'Forged bot audit failed: ' + audit.errors.join('; '));
  const manifestPayload = {
    schemaVersion: 'asc-bot-forge.delivery-report.v1',
    ok: true,
    brand: spec.brand,
    deployment: spec.deployment,
    browser: spec.browser,
    features: spec.features,
    upstream: spec.upstream,
    overlayFileCount: overlay.fileCount,
    embeddedSuiteCount: embedded.suiteCount,
    connectorCount: spec.connectors.length,
    gates: audit.gates,
    files: overlay.files
  };
  const digest = createHash('sha256').update(JSON.stringify(manifestPayload)).digest('hex');
  return JSON.stringify({ ...manifestPayload, reportSha256: digest }, null, 2) + '\n';
}

export const steps = [
  { name: 'validate', run: runValidate },
  { name: 'synthesize', run: runSynthesize },
  { name: 'audit', run: runAudit }
];

export function verify(bytes) {
  const report = JSON.parse(bytes.toString('utf8'));
  assert.equal(report.ok, true);
  assert.match(report.reportSha256 ?? '', /^[a-f0-9]{64}$/);
  assert.ok(report.overlayFileCount >= 20);
  assert.equal(report.gates?.brandPurity, true);
  assert.equal(report.gates?.zeroLeakSecrets, true);
  assert.equal(report.gates?.mcpConfinement, true);
  assert.equal(report.gates?.supportModulesComplete, true);
  assert.equal(report.gates?.ascSuiteIntegrity, true);
  assert.equal(report.gates?.upstreamAttribution, true);
}

/** Real subprocess JSON-RPC 2.0 smoke harness against generated bot-workspace-mcp.ts */
function smokeMcpServer(scriptPath, extraEnv, calls) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, ['--experimental-strip-types', scriptPath], {
      env: { ...process.env, ...extraEnv },
      windowsHide: true
    });
    const rl = createInterface({ input: child.stdout });
    const waiters = new Map();
    let stderr = '';

    child.stderr.on('data', chunk => { stderr += chunk.toString('utf8'); });
    rl.on('line', line => {
      const t = line.trim();
      if (!t) return;
      try {
        const msg = JSON.parse(t);
        if (msg.id !== undefined) {
          const fn = waiters.get(msg.id);
          if (fn) { waiters.delete(msg.id); fn(msg); }
        }
      } catch {}
    });

    const rpc = (id, method, params = {}) => new Promise((res, rej) => {
      const timer = setTimeout(() => rej(new Error(`RPC timeout for ${method} (stderr=${stderr})`)), 10_000);
      waiters.set(id, msg => { clearTimeout(timer); res(msg); });
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });

    (async () => {
      try {
        const out = [];
        let id = 1;
        for (const [method, params] of calls) {
          out.push(await rpc(id++, method, params));
        }
        child.kill();
        resolvePromise(out);
      } catch (err) {
        child.kill();
        rejectPromise(err);
      }
    })();
  });
}

export async function test({ rules }) {
  const policy = resolvePolicy(rules);
  const fixturesDir = join(import.meta.dirname, 'fixtures');
  const localRaw = JSON.parse(readFileSync(join(fixturesDir, 'sample-bot-spec.json'), 'utf8'));
  const onlineRaw = JSON.parse(readFileSync(join(fixturesDir, 'sample-online-spec.json'), 'utf8'));

  // 1. Validate specs with browser + features schema and rules
  const localCheck = validateBotSpec(localRaw, rules);
  assert.equal(localCheck.ok, true, 'Local fixture failed validation: ' + localCheck.errors.join('; '));
  assert.ok(localCheck.normalized.providers.presets.length >= 13);
  assert.equal(localCheck.normalized.browser.enabled, true);
  assert.equal(localCheck.normalized.features.hideUpstreamSponsors, true);
  assert.ok(localCheck.normalized.brand.allowedSettingsPages.includes('desktops'));

  const onlineCheck = validateBotSpec(onlineRaw, rules);
  assert.equal(onlineCheck.ok, true, 'Online fixture failed validation: ' + onlineCheck.errors.join('; '));

  const lrRaw = JSON.parse(readFileSync(join(fixturesDir, 'liangrong-nexus-reference-spec.json'), 'utf8'));
  const lrCheck = validateBotSpec(lrRaw, rules);
  assert.equal(lrCheck.ok, true, 'LiangRong Nexus reference spec failed validation: ' + lrCheck.errors.join('; '));
  assert.equal(lrCheck.normalized.connectors.length, 2);
  assert.equal(lrCheck.normalized.team.roles.length, 4);

  const unsafeOnline = structuredClone(onlineRaw);
  unsafeOnline.deployment.online.sessionSandbox = false;
  const unsafeRes = validateBotSpec(unsafeOnline, rules);
  assert.equal(unsafeRes.ok, !policy.requireOnlineSessionSandbox);

  const tempRoot = mkdtempSync(join(tmpdir(), 'asc-bot-forge-test-'));
  try {
    // 2. Full local-desktop synthesis + vendor strip check + 6-gate audit
    const localTarget = join(tempRoot, 'local-bot');
    const localOverlay = applyOverlay(localCheck.normalized, localTarget);
    assert.ok(localOverlay.fileCount >= 22);
    const dirtySuite = join(tempRoot, 'dirty-asc-suite');
    mkdirSync(join(dirtySuite, '.git'), { recursive: true });
    mkdirSync(join(dirtySuite, '.local'), { recursive: true });
    mkdirSync(join(dirtySuite, 'domain'), { recursive: true });
    writeFileSync(join(dirtySuite, '.git', 'HEAD'), 'ref: refs/heads/main\n');
    writeFileSync(join(dirtySuite, '.local', 'hosts.json'), '[]\n');
    writeFileSync(join(dirtySuite, '.env'), 'SECRET_TOKEN=super_secret_should_never_copy_12345\n');
    for (const rel of ['SKILL.md', 'GUIDE.md', 'asc.mjs', 'domain/skill.json']) {
      writeFileSync(join(dirtySuite, rel), readFileSync(join(fixturesDir, 'sample-asc-suite', rel)));
    }
    const specWithDirty = structuredClone(localCheck.normalized);
    specWithDirty.ascSuites[0].sourcePath = dirtySuite;
    const emb = embedAscSuites(specWithDirty, localTarget, { specDir: tempRoot, maxVendorSuiteFiles: policy.maxVendorSuiteFiles });
    assert.equal(emb.manifest.suiteCount, 1);

    const localAudit = auditForgedBot({ targetDir: localTarget, spec: specWithDirty, rules });
    assert.equal(localAudit.ok, true, 'Local audit failed: ' + localAudit.errors.join('; '));

    // 3. LIVE subprocess JSON-RPC 2.0 confinement & secret scrubbing
    const mcpScript = join(localTarget, 'app', 'server', 'bot-workspace-mcp.ts');
    writeFileSync(join(localTarget, '.env'), 'TEST_SECRET_KEY=sk-live-secret-99999999999999999999\n');
    writeFileSync(join(localTarget, 'hello.txt'), 'safe content with sk-live-secret-99999999999999999999 inside\n');

    const [rInit, rList, rInfo, rReadEnv, rReadEscape, rReadSafe, rRunSkill] = await smokeMcpServer(
      mcpScript,
      { BOT_WORKSPACE_ROOT: localTarget, TEST_SECRET_KEY: 'sk-live-secret-99999999999999999999' },
      [
        ['initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } }],
        ['tools/list', {}],
        ['tools/call', { name: 'workspace_info', arguments: {} }],
        ['tools/call', { name: 'read_file', arguments: { path: '.env' } }],
        ['tools/call', { name: 'read_file', arguments: { path: '../outside.txt' } }],
        ['tools/call', { name: 'read_file', arguments: { path: 'hello.txt' } }],
        ['tools/call', { name: 'run_asc_skill', arguments: { suite: 'demo-suite', args: ['status'] } }]
      ]
    );
    assert.equal(rInit.result.serverInfo.name, `${localCheck.normalized.brand.slug}-workspace-mcp`);
    const toolNames = rList.result.tools.map(t => t.name);
    assert.ok(toolNames.includes('workspace_info') && toolNames.includes('run_asc_skill') && toolNames.includes('connector_demo_api'));
    const infoObj = JSON.parse(rInfo.result.content[0].text);
    assert.equal(infoObj.sandboxed, false);
    assert.equal(infoObj.builtInBrowserEnabled, true);
    assert.equal(rReadEnv.result.isError, true, '.env read must be blocked');
    assert.equal(rReadEscape.result.isError, true, 'path traversal must be blocked');
    const safeObj = JSON.parse(rReadSafe.result.content[0].text);
    assert.ok(!safeObj.content.includes('sk-live-secret-99999999999999999999'));
    assert.ok(safeObj.content.includes('[REDACTED:TEST_SECRET_KEY]'));
    const skillRes = JSON.parse(rRunSkill.result.content[0].text);
    assert.equal(skillRes.exitCode, 0);
    assert.ok(skillRes.stdout.includes('SAMPLE_ASC_SUITE_OK'));
    assert.equal(JSON.parse(skillRes.stdout).hasSuiteMap, true, 'run_asc_skill must inject ASC_SUITE_MAP for v2.2 zero-prereq contract resolution');

    // 4. LIVE dual-source UI credential store test (proves UI-saved secret works in MCP & is scrubbed!)
    const uiDataDir = join(tempRoot, 'ui-data');
    mkdirSync(uiDataDir, { recursive: true });
    writeFileSync(
      join(uiDataDir, 'bot-connector-credentials.json'),
      JSON.stringify({ 'demo-api': { secret: 'ui_saved_token_super_secret_8888', gatewayUrl: 'https://api.example.com' } })
    );
    writeFileSync(join(localTarget, 'ui-echo.txt'), 'leak check ui_saved_token_super_secret_8888 end\n');
    const [rUiInfo, rUiScrub] = await smokeMcpServer(
      mcpScript,
      { BOT_WORKSPACE_ROOT: localTarget, OMB_DATA_DIR: uiDataDir },
      [
        ['tools/call', { name: 'workspace_info', arguments: {} }],
        ['tools/call', { name: 'read_file', arguments: { path: 'ui-echo.txt' } }]
      ]
    );
    const uiInfoObj = JSON.parse(rUiInfo.result.content[0].text);
    const demoConn = uiInfoObj.connectors.find(c => c.id === 'demo-api');
    assert.equal(demoConn?.configured, true, 'UI-saved connector secret must be detected by MCP');
    assert.equal(demoConn?.source, 'ui-store');
    const uiScrubObj = JSON.parse(rUiScrub.result.content[0].text);
    assert.ok(!uiScrubObj.content.includes('ui_saved_token_super_secret_8888'), 'UI-saved secret must be redacted');
    assert.ok(uiScrubObj.content.includes('[REDACTED:CONNECTOR_DEMO-API]'));

    // 5. Online multi-session tenant sandbox isolation test (LIVE subprocess!)
    const onlineTarget = join(tempRoot, 'online-bot');
    applyOverlay(onlineCheck.normalized, onlineTarget);
    embedAscSuites(onlineCheck.normalized, onlineTarget, { specDir: fixturesDir, maxVendorSuiteFiles: policy.maxVendorSuiteFiles });
    const onlineAudit = auditForgedBot({ targetDir: onlineTarget, spec: onlineCheck.normalized, rules });
    assert.equal(onlineAudit.ok, true, 'Online audit failed: ' + onlineAudit.errors.join('; '));

    const onlineMcp = join(onlineTarget, 'app', 'server', 'bot-workspace-mcp.ts');
    const [oInfo, oWrite, oEscapeTenant] = await smokeMcpServer(
      onlineMcp,
      { BOT_WORKSPACE_ROOT: onlineTarget, BOT_ONLINE_SANDBOX: '1', BOT_TENANT_ID: 'tenant_alice' },
      [
        ['tools/call', { name: 'workspace_info', arguments: {} }],
        ['tools/call', { name: 'write_file', arguments: { path: 'note.md', content: 'alice private note' } }],
        ['tools/call', { name: 'read_file', arguments: { path: '../../tenant_bob/workspace/secret.md' } }]
      ]
    );
    const oInfoObj = JSON.parse(oInfo.result.content[0].text);
    assert.equal(oInfoObj.sandboxed, true);
    assert.equal(oInfoObj.tenantId, 'tenant_alice');
    assert.ok(oInfoObj.workspaceRoot.replaceAll('\\', '/').endsWith('/sessions/tenant_alice/workspace'));
    assert.equal(JSON.parse(oWrite.result.content[0].text).ok, true);
    assert.equal(oEscapeTenant.result.isError, true, 'Cross-tenant traversal must be blocked');

    const [badTenant] = await smokeMcpServer(
      onlineMcp,
      { BOT_WORKSPACE_ROOT: onlineTarget, BOT_ONLINE_SANDBOX: '1', BOT_TENANT_ID: '../evil' },
      [['tools/call', { name: 'workspace_info', arguments: {} }]]
    );
    assert.equal(badTenant.result.isError, true, 'Invalid BOT_TENANT_ID must be rejected');

    // 6. Generated scripts/verify-installer-zero-leak.mjs exists and catches leaked dist secrets
    const scannerScript = join(localTarget, 'scripts', 'verify-installer-zero-leak.mjs');
    assert.equal(existsSync(scannerScript), true, 'verify-installer-zero-leak.mjs must be generated');
    mkdirSync(join(localTarget, 'app', 'dist'), { recursive: true });
    writeFileSync(join(localTarget, 'app', 'package.json'), '{"name":"test"}\n');
    writeFileSync(join(localTarget, 'app', 'dist', 'bundle.js'), 'console.log("clean");\n');
    const cleanScan = spawnSync(process.execPath, [scannerScript], { encoding: 'utf8', windowsHide: true });
    assert.equal(cleanScan.status, 0, 'Clean dist scan must pass: ' + cleanScan.stdout + cleanScan.stderr);
    writeFileSync(join(localTarget, 'app', 'dist', 'leak.js'), 'const k = "sk-123456789012345678901234567890";\n');
    const dirtyScan = spawnSync(process.execPath, [scannerScript], { encoding: 'utf8', windowsHide: true });
    assert.notEqual(dirtyScan.status, 0, 'Leaked secret in dist must fail post-build scanner');

    // 7. Automated wire-openmausbot.mjs idempotency test on synthetic v0.1.209 10-file 22-anchor skeleton
    const wireMock = join(tempRoot, 'v209-mock');
    mkdirSync(join(wireMock, 'scripts'), { recursive: true });
    mkdirSync(join(wireMock, 'server', 'drivers'), { recursive: true });
    mkdirSync(join(wireMock, 'server', 'host'), { recursive: true });
    mkdirSync(join(wireMock, 'src', 'components', 'settings', 'pages'), { recursive: true });
    mkdirSync(join(wireMock, 'src', 'lib'), { recursive: true });
    writeFileSync(join(wireMock, 'scripts', 'bundle-server.mjs'), 'const ENTRY_POINTS = [\n  "index.ts",\n];\n');
    writeFileSync(
      join(wireMock, 'server', 'drivers', 'chat-mcp-tools.ts'),
      'const w = () => a || options.waitFor?.has(name) === true;\nif (runs === undefined || tool.agents) return { title, input: args, ask: false };\n'
    );
    writeFileSync(
      join(wireMock, 'server', 'index.ts'),
      [
        'import { createServer, type IncomingMessage, type ServerResponse } from "node:http";',
        'const cfg = loadConfig();',
        'if (Object.keys(custom).length) Object.assign(integrations, chatAppsMcp.turnMounts(custom, bot.toolScope));',
        'if (await dispatchRoutes(ROUTES, { req, res, url, path, method, auth, json, readBody })) return;'
      ].join('\n') + '\n'
    );
    writeFileSync(
      join(wireMock, 'server', 'host', 'browser.ts'),
      'const egressHost = DESKTOP_MANAGED ? "desktop" : CLOUD_HOME ? "cloud" : "server";\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'components', 'settings', 'settings-index.ts'),
      [
        'import { isSettingsPage } from "./settings-pages";',
        'export const ADVANCED_PAGES: readonly SettingsPageId[] = ["bots", "desktops", "data", "general"];',
        'const P = [{ id: "desktops", owner: "place", labelKey: "settings.page.desktops", icon: Monitor, when: advancedOnly(adminPage), }];',
        'export function visiblePages(ctx) {',
        '  return SETTINGS_PAGES.filter((page) => page.when(ctx));',
        '}',
        'export function needsAdvanced(target: SettingsTarget, ctx: SettingsContext): boolean {',
        '  return false;',
        '}'
      ].join('\n') + '\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'components', 'settings', 'pages', 'AiPage.tsx'),
      'import { EnginesSettings, OwnSignInSettings } from "../../EnginesSettings";\nexport function AiPage() {\n  return <EnginesSettings simple more={{ id: "ai-more", open: more, onToggle: () => setMore((open) => !open) }} />;\n}\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'components', 'settings', 'pages', 'DesktopsPage.tsx'),
      'import { useSettingsShell } from "../settings-shell";\nexport function DesktopsPage() {\n  const [details, setDetails] = useState(anchor === "desktop-details");\n  return null;\n}\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'components', 'ChatView.tsx'),
      'import { ActivityRun } from "./ActivityRun";\nfunction M() {\n  if (!showToolCalls) return divider && <div key={item.id} className="contents">{divider}</div>;\n}\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'lib', 'live-activity.ts'),
      'import { progressSize, type LiveStep } from "../../shared/turn-progress";\nexport function toolActivityPhrases(tool) {\n  const step = tool.step ? liveStatusPhrases(stepStatus(tool.step)) : null;\n  return step;\n}\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'lib', 'tool-step-label.ts'),
      'import { t } from "@/lib/i18n";\nfunction stepWords(tool) {\n  const { name } = tool;\n  if (tool.label) return tool.label;\n  return name;\n}\n'
    );
    writeFileSync(
      join(wireMock, 'src', 'components', 'AdplugOffer.tsx'),
      'export function AdplugOfferCard({ setUp, onDone }: { setUp: boolean; onDone: (action: AdplugCardAction) => void }) {\n  return <NoticeCard titleId="adplug-offer-title" />;\n}\n'
    );
    const w1 = wireOpenMausBot(wireMock);
    assert.equal(w1.ok, true, 'First wire pass failed: ' + w1.errors.join('; '));
    assert.equal(w1.totalAnchors, 25, 'Expected 25 anchors across 11 files');
    const w2 = wireOpenMausBot(wireMock);
    assert.equal(w2.ok, true);
    assert.ok(w2.results.every(r => r.status === 'already-wired'), 'Second wire pass must be 100% idempotent');
    assert.equal(verifyOpenMausBotWiring(wireMock).ok, true);

    // 7b. Admin authorization guard on generated server/bot-api-routes.ts
    const routesSource = readFileSync(join(localTarget, 'app', 'server', 'bot-api-routes.ts'), 'utf8');
    assert.ok(routesSource.includes('ownerOrAdmin'), 'bot-api-routes.ts must accept and enforce ownerOrAdmin');
    assert.ok(routesSource.includes('403'), 'bot-api-routes.ts must reject non-admin mutations with HTTP 403');
    assert.ok(routesSource.includes('if (!requireAdmin()) return true;'), 'bot-api-routes.ts must guard mutating endpoints with requireAdmin()');
    const serverWired = readFileSync(join(wireMock, 'server', 'index.ts'), 'utf8');
    assert.ok(serverWired.includes('auth, ownerOrAdmin'), 'server/index.ts wire anchor must pass auth and ownerOrAdmin');

    // 8. Negative audit checks: brand copy leak, secret file leak, missing NOTICE
    const leakyTarget = join(tempRoot, 'leaky-bot');
    applyOverlay(localCheck.normalized, leakyTarget);
    writeFileSync(join(leakyTarget, 'app', 'src', 'lib', 'leak.ts'), 'export const BAD = "烹饪中 · OpenMausBot";\n');
    writeFileSync(join(leakyTarget, '.env'), 'OPENAI_API_KEY=sk-12345678901234567890123456\n');
    rmSync(join(leakyTarget, 'NOTICE'));
    const leakyAudit = auditForgedBot({ targetDir: leakyTarget, spec: localCheck.normalized, rules });
    assert.equal(leakyAudit.ok, false);
    assert.equal(leakyAudit.gates.brandPurity, !policy.forbidUpstreamBrandLeaks);
    assert.equal(leakyAudit.gates.zeroLeakSecrets, false);
    assert.equal(leakyAudit.gates.upstreamAttribution, false);

    // 9. Checkpoint pipeline end-to-end verification
    const step1 = runValidate(Buffer.from(JSON.stringify({ ...localRaw, _specDir: fixturesDir })), { rules });
    const step2 = runSynthesize(Buffer.from(step1), { temp: join(tempRoot, 'pipe'), rules });
    const step3 = runAudit(Buffer.from(step2), { rules });
    verify(Buffer.from(step3));
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }

  return [
    'spec-validation-and-rules',
    'vendor-cleanroom-strips-state',
    'live-mcp-confinement-and-scrub',
    'live-mcp-ui-credential-store',
    'live-online-tenant-sandbox',
    'verify-installer-zero-leak-generated',
    'wire-openmausbot-22-anchors-idempotent',
    'bot-api-routes-admin-auth-guard',
    'five-gate-negative-audit',
    'checkpoint-pipeline-verify'
  ];
}
