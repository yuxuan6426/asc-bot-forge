#!/usr/bin/env node
/**
 * Run 5-gate brand purity, zero-leak secret, MCP confinement, ASC integrity, and attribution audit.
 * Usage: node audit-bot.mjs --target <target-dir> [--spec bot-spec.json]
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
  console.error('Usage: node audit-bot.mjs --target <target-dir> [--spec <bot-spec.json>]');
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

const report = auditForgedBot({ targetDir: opts.target, spec });
console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);
