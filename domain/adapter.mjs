import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { auditForgedBot } from './lib/audit-bot.mjs';
import { embedAscSuites } from './lib/embed-asc.mjs';
import { applyOverlay } from './lib/render-overlay.mjs';
import { resolvePolicy, validateBotSpec } from './lib/spec.mjs';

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
  assert.ok(report.overlayFileCount >= 14);
  assert.equal(report.gates?.brandPurity, true);
  assert.equal(report.gates?.zeroLeakSecrets, true);
  assert.equal(report.gates?.mcpConfinement, true);
  assert.equal(report.gates?.ascSuiteIntegrity, true);
  assert.equal(report.gates?.upstreamAttribution, true);
}

/** Real subprocess JSON-RPC 2.0 smoke harness against generated app/server/bot-workspace-mcp.ts */
function smokeMcpServer(scriptPath, extraEnv, calls) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, ['--experimental-strip-types', scriptPath], {
      env: { ...process.env, ...extraEnv },
      windowsHide: true
    });
    const rl = createInterface({ input: child.stdout });
    const responses = new Map();
    const waiters = new Map();
    let stderr = '';

    child.stderr.on('data', chunk => { stderr += chunk.toString('utf8'); });
    rl.on('line', line => {
      const t = line.trim();
      if (!t) return;
      try {
        const msg = JSON.parse(t);
        if (msg.id !== undefined) {
          responses.set(msg.id, msg);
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

  // 1. Validate local-desktop and online-web specs against active rules
  const localCheck = validateBotSpec(localRaw, rules);
  assert.equal(localCheck.ok, true, 'Local fixture failed validation: ' + localCheck.errors.join('; '));
  assert.ok(localCheck.normalized.providers.presets.length >= 13);

  const onlineCheck = validateBotSpec(onlineRaw, rules);
  assert.equal(onlineCheck.ok, true, 'Online fixture failed validation: ' + onlineCheck.errors.join('; '));

  // Verify flagship best-practice reference spec (LiangRong Nexus) validates cleanly
  const lrRaw = JSON.parse(readFileSync(join(fixturesDir, 'liangrong-nexus-reference-spec.json'), 'utf8'));
  const lrCheck = validateBotSpec(lrRaw, rules);
  assert.equal(lrCheck.ok, true, 'LiangRong Nexus reference spec failed validation: ' + lrCheck.errors.join('; '));
  assert.equal(lrCheck.normalized.connectors.length, 2);
  assert.equal(lrCheck.normalized.team.roles.length, 4);

  // Verify rule enforcement on online sessionSandbox=false
  const unsafeOnline = structuredClone(onlineRaw);
  unsafeOnline.deployment.online.sessionSandbox = false;
  const unsafeRes = validateBotSpec(unsafeOnline, rules);
  assert.equal(unsafeRes.ok, !policy.requireOnlineSessionSandbox);

  const tempRoot = mkdtempSync(join(tmpdir(), 'asc-bot-forge-test-'));
  try {
    // 2. Full local-desktop synthesis + vendor ASC suite cleanroom check + 5-gate audit
    const localTarget = join(tempRoot, 'local-bot');
    const localOverlay = applyOverlay(localCheck.normalized, localTarget);
    assert.ok(localOverlay.fileCount >= 15);
    // Add fake dirty .git / .local in a temp copy of sample ASC suite to prove vendor strips them!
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

    // 3. LIVE subprocess JSON-RPC 2.0 smoke test on generated bot-workspace-mcp.ts
    const mcpScript = join(localTarget, 'app', 'server', 'bot-workspace-mcp.ts');
    writeFileSync(join(localTarget, '.env'), 'TEST_SECRET_KEY=sk-live-secret-99999999999999999999\n');
    writeFileSync(join(localTarget, 'hello.txt'), 'safe content with sk-live-secret-99999999999999999999 inside\n');

    const [rInit, rList, rInfo, rReadEnv, rReadEscape, rReadSafe, rRunSkill] = await smokeMcpServer(
      mcpScript,
      {
        BOT_WORKSPACE_ROOT: localTarget,
        TEST_SECRET_KEY: 'sk-live-secret-99999999999999999999'
      },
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
    assert.equal(infoObj.embeddedAscSuites[0].name, 'demo-suite');
    // .env read & ../ escape MUST return isError: true
    assert.equal(rReadEnv.result.isError, true, '.env read must be blocked');
    assert.equal(rReadEscape.result.isError, true, 'path traversal must be blocked');
    // Dynamic secret scrubbing MUST redact env secret inside file content!
    const safeObj = JSON.parse(rReadSafe.result.content[0].text);
    assert.ok(!safeObj.content.includes('sk-live-secret-99999999999999999999'), 'Secret must be scrubbed from output');
    assert.ok(safeObj.content.includes('[REDACTED:TEST_SECRET_KEY]'));
    // Embedded ASC skill execution MUST succeed!
    const skillRes = JSON.parse(rRunSkill.result.content[0].text);
    assert.equal(skillRes.exitCode, 0);
    assert.ok(skillRes.stdout.includes('SAMPLE_ASC_SUITE_OK'));

    // 4. Online multi-session tenant sandbox isolation test (LIVE subprocess!)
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

    // Invalid tenant ID with path traversal must fail immediately
    const [badTenant] = await smokeMcpServer(
      onlineMcp,
      { BOT_WORKSPACE_ROOT: onlineTarget, BOT_ONLINE_SANDBOX: '1', BOT_TENANT_ID: '../evil' },
      [['tools/call', { name: 'workspace_info', arguments: {} }]]
    );
    assert.equal(badTenant.result.isError, true, 'Invalid BOT_TENANT_ID must be rejected');

    // 5. Negative audit checks: brand copy leak, secret file leak, missing NOTICE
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

    // 6. Checkpoint pipeline end-to-end verification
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
    'live-online-tenant-sandbox',
    'five-gate-negative-audit',
    'checkpoint-pipeline-verify'
  ];
}
