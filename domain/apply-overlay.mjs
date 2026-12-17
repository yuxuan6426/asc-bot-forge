#!/usr/bin/env node
/**
 * Apply asc-bot-forge OpenMausBot overlay modules, embed declared ASC suites,
 * and optionally run automated idempotent v0.1.209 anchor wiring (--wire).
 * Usage: node apply-overlay.mjs --spec bot-spec.json --target <target-dir> [--wire] [--dry-run] [--skip-embed]
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { embedAscSuites } from './lib/embed-asc.mjs';
import { applyOverlay } from './lib/render-overlay.mjs';
import { validateBotSpec } from './lib/spec.mjs';
import { wireOpenMausBot } from './lib/wire-openmausbot.mjs';

const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const key = a.slice(2);
    const next = args[i + 1];
    if (!next || next.startsWith('--')) opts[key] = true;
    else { opts[key] = next; i++; }
  }
}

if (!opts.spec || !opts.target) {
  console.error('Usage: node apply-overlay.mjs --spec <bot-spec.json> --target <target-dir> [--wire] [--dry-run] [--skip-embed]');
  process.exit(2);
}

const specPath = resolve(opts.spec);
const raw = JSON.parse(readFileSync(specPath, 'utf8').replace(/^\uFEFF/, ''));
const checked = validateBotSpec(raw);
if (!checked.ok) {
  console.error(JSON.stringify({ ok: false, errors: checked.errors }, null, 2));
  process.exit(1);
}

const dryRun = Boolean(opts['dry-run']);
const overlay = applyOverlay(checked.normalized, opts.target, { dryRun });
let embedded = null;
if (!opts['skip-embed']) {
  embedded = embedAscSuites(checked.normalized, opts.target, {
    specDir: dirname(specPath),
    maxVendorSuiteFiles: checked.policy.maxVendorSuiteFiles,
    dryRun
  });
}

let wiring = null;
if (opts.wire) {
  wiring = wireOpenMausBot(opts.target, { dryRun });
  if (!wiring.ok) {
    console.error(JSON.stringify({ ok: false, overlayFiles: overlay.fileCount, wiring }, null, 2));
    process.exit(1);
  }
}

console.log(
  JSON.stringify(
    {
      ok: true,
      dryRun,
      directRoot: overlay.directRoot,
      brand: checked.normalized.brand.slug,
      mode: checked.normalized.deployment.mode,
      browserEnabled: checked.normalized.browser.enabled,
      overlayFiles: overlay.fileCount,
      embeddedSuites: embedded ? embedded.manifest.suiteCount : 0,
      ...(wiring ? { wiredAnchors: `${wiring.wiredCount}/${wiring.totalAnchors}` } : {})
    },
    null,
    2
  )
);
