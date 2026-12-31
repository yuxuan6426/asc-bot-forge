#!/usr/bin/env node
const op = process.argv[2] || 'status';
const suiteMap = process.env.ASC_SUITE_MAP ? JSON.parse(process.env.ASC_SUITE_MAP) : null;
console.log(JSON.stringify({ ok: true, marker: 'SAMPLE_ASC_SUITE_OK', op, cwd: process.cwd(), hasSuiteMap: Boolean(suiteMap && suiteMap['demo-suite']) }));
