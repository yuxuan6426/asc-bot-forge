#!/usr/bin/env node
/**
 * Run release & security checks (brand purity, secrets, MCP confinement & UI credential store,
 * support modules, ASC SHA-256 integrity, NOTICE, and OpenMausBot anchor wiring).
 * Usage: node audit-bot.mjs --target <target-dir> [--spec bot-spec.json] [--include-build]
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { auditForgedBot } from './lib/audit-bot.mjs';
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

if (!opts.target) {
  console.error('Usage: node audit-bot.mjs --target <target-dir> [--spec <bot-spec.json>] [--include-build]');
  process.exit(2);
}

let spec = null;
if (opts.spec) {
  const raw = JSON.parse(readFileSync(resolve(opts.spec), 'utf8').replace(/^\uFEFF/, ''));
  const checked = validateBotSpec(raw);
  if (!checked.ok) {
    console.error(JSON.stringify({ ok: false, errors: checked.errors }, null, 2));
    process.exit(1);
  }
  spec = checked.normalized;
}

const report = auditForgedBot({ targetDir: opts.target, spec, includeBuild: Boolean(opts['include-build']) });
console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);
