#!/usr/bin/env node
const op = process.argv[2] || 'status';
console.log(JSON.stringify({ ok: true, marker: 'SAMPLE_ASC_SUITE_OK', op, cwd: process.cwd() }));
