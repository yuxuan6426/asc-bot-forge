#!/usr/bin/env node
/**
 * Embed (vendor or link) ASC 2.0 suites declared in bot-spec.json into a target bot repository.
 * Usage: node embed-asc.mjs --spec bot-spec.json --target <target-dir> [--dry-run]
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { embedAscSuites } from './lib/embed-asc.mjs';
import { validateBotSpec } from './lib/spec.mjs';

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
  console.error('Usage: node embed-asc.mjs --spec <bot-spec.json> --target <target-dir> [--dry-run]');
  process.exit(2);
}

const specPath = resolve(opts.spec);
const raw = JSON.parse(readFileSync(specPath, 'utf8').replace(/^\uFEFF/, ''));
const checked = validateBotSpec(raw);
if (!checked.ok) {
  console.error(JSON.stringify({ ok: false, errors: checked.errors }, null, 2));
  process.exit(1);
}

const res = embedAscSuites(checked.normalized, opts.target, {
  specDir: dirname(specPath),
  maxVendorSuiteFiles: checked.policy.maxVendorSuiteFiles,
  dryRun: Boolean(opts['dry-run'])
});
console.log(JSON.stringify({ ok: true, manifestPath: res.manifestPath, suiteCount: res.manifest.suiteCount }, null, 2));
