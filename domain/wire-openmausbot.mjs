#!/usr/bin/env node
/**
 * Automatically wire or verify OpenMausBot v0.1.209 minimal anchor patches.
 * Usage: node wire-openmausbot.mjs --target <target-dir> [--apply | --verify | --dry-run]
 */

import { verifyOpenMausBotWiring, wireOpenMausBot } from './lib/wire-openmausbot.mjs';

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
  console.error('Usage: node wire-openmausbot.mjs --target <target-dir> [--apply | --verify | --dry-run]');
  process.exit(2);
}

if (opts.verify) {
  const res = verifyOpenMausBotWiring(opts.target);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.ok ? 0 : 1);
}

const dryRun = Boolean(opts['dry-run']) && !opts.apply;
const res = wireOpenMausBot(opts.target, { dryRun });
console.log(JSON.stringify(res, null, 2));
process.exit(res.ok ? 0 : 1);
