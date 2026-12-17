#!/usr/bin/env node
/**
 * Generate a starter bot-spec.json for asc-bot-forge.
 * Usage: node init-spec.mjs --out bot-spec.json [--slug my-bot] [--name 星枢智脑] [--mode hybrid|local-desktop|online-web]
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { createStarterSpec } from './lib/spec.mjs';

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

const outPath = resolve(opts.out || 'bot-spec.json');
const spec = createStarterSpec({
  slug: opts.slug || 'my-asc-bot',
  displayName: opts.name || '星枢智脑',
  mode: opts.mode || 'hybrid'
});
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(spec, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({ ok: true, outPath, brand: spec.brand.slug, mode: spec.deployment.mode }, null, 2));
