/**
 * Dual-mode ASC 2.0 suite embedder:
 * - mode="vendor": cleanroom copies an ASC suite into <targetDir>/embedded-skills/<name>/
 *   stripping .git, .local, node_modules, .env*, logs, and __pycache__, recording SHA-256 digests.
 * - mode="link": registers a development-time read-only reference pointing to the local ASC suite path.
 */

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';

const SKIP_DIRS = new Set(['.git', '.local', 'node_modules', '__pycache__', '.pytest_cache', '.asc', 'dist', 'build']);
const SKIP_FILE_PATTERNS = [
  /^\.env($|\.)/i,
  /\.log$/i,
  /\.key$/i,
  /\.pem$/i,
  /\.pfx$/i,
  /^credentials\.(json|toml)$/i,
  /\.sqlite(-wal|-shm)?$/i
];

function sha256Buffer(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function shouldSkipFile(name) {
  return SKIP_FILE_PATTERNS.some(re => re.test(name));
}

function resolveSuiteSource(sourcePath, specDir) {
  if (isAbsolute(sourcePath)) return resolve(sourcePath);
  return resolve(specDir, sourcePath);
}

function copyCleanroomTree(srcRoot, dstRoot, maxFiles) {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = join(dir, entry.name);
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        walk(full);
        continue;
      }
      if (!entry.isFile() || shouldSkipFile(entry.name)) continue;
      const rel = relative(srcRoot, full).replaceAll('\\', '/');
      if (files.length >= maxFiles) {
        throw new Error(`Vendored suite exceeds maxVendorSuiteFiles (${maxFiles})`);
      }
      const data = readFileSync(full);
      const outPath = join(dstRoot, rel);
      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, data);
      files.push({ path: rel, bytes: data.length, sha256: sha256Buffer(data) });
    }
  };
  walk(srcRoot);
  return files;
}

export function embedAscSuites(spec, targetDir, { specDir = process.cwd(), maxVendorSuiteFiles = 2500, dryRun = false } = {}) {
  const outRoot = resolve(targetDir);
  const embeddedBase = join(outRoot, 'embedded-skills');
  const manifestEntries = [];

  for (const suite of spec.ascSuites || []) {
    const srcAbs = resolveSuiteSource(suite.sourcePath, specDir);
    if (!existsSync(srcAbs) || !statSync(srcAbs).isDirectory()) {
      throw new Error(`ASC suite source directory not found for "${suite.name}": ${srcAbs}`);
    }
    const srcReal = realpathSync(srcAbs);
    const entryFile = join(srcReal, suite.entrypoint);
    const hasSkillMd = existsSync(join(srcReal, 'SKILL.md'));
    const domainSkillFile = join(srcReal, 'domain', 'skill.json');
    const hasDomainSkill = existsSync(domainSkillFile);
    let exportsContracts = [];
    let consumesContracts = [];
    if (hasDomainSkill) {
      try {
        const parsedSkill = JSON.parse(readFileSync(domainSkillFile, 'utf8'));
        if (Array.isArray(parsedSkill.exports)) exportsContracts = parsedSkill.exports.map(x => x.contract || x).filter(Boolean);
        if (Array.isArray(parsedSkill.consumes)) consumesContracts = parsedSkill.consumes.map(x => x.contract || x).filter(Boolean);
      } catch {}
    }
    if (!existsSync(entryFile) && !hasSkillMd) {
      throw new Error(`ASC suite "${suite.name}" must contain ${suite.entrypoint} or SKILL.md at ${srcReal}`);
    }

    if (suite.mode === 'vendor') {
      const dstSuite = join(embeddedBase, suite.name);
      let fileList = [];
      if (!dryRun) {
        if (existsSync(dstSuite)) rmSync(dstSuite, { recursive: true, force: true });
        mkdirSync(dstSuite, { recursive: true });
        fileList = copyCleanroomTree(srcReal, dstSuite, maxVendorSuiteFiles);
      } else {
        // Count cleanroom files without writing
        const walkCount = (dir) => {
          for (const e of readdirSync(dir, { withFileTypes: true })) {
            if (e.isSymbolicLink()) continue;
            if (e.isDirectory()) {
              if (!SKIP_DIRS.has(e.name)) walkCount(join(dir, e.name));
            } else if (e.isFile() && !shouldSkipFile(e.name)) {
              const rel = relative(srcReal, join(dir, e.name)).replaceAll('\\', '/');
              fileList.push({ path: rel });
            }
          }
        };
        walkCount(srcReal);
      }
      manifestEntries.push({
        name: suite.name,
        mode: 'vendor',
        relativeRoot: `embedded-skills/${suite.name}`,
        entrypoint: suite.entrypoint,
        summary: suite.summary || suite.name,
        hasAscCli: existsSync(join(srcReal, 'asc.mjs')),
        hasSkillMd,
        hasDomainSkill,
        exports: exportsContracts,
        consumes: consumesContracts,
        fileCount: fileList.length,
        files: fileList
      });
    } else {
      manifestEntries.push({
        name: suite.name,
        mode: 'link',
        linkedPath: srcReal,
        entrypoint: suite.entrypoint,
        summary: suite.summary || suite.name,
        hasAscCli: existsSync(join(srcReal, 'asc.mjs')),
        hasSkillMd,
        hasDomainSkill,
        exports: exportsContracts,
        consumes: consumesContracts
      });
    }
  }

  const manifest = {
    schemaVersion: 'asc-bot-forge.embedded-suites.v1',
    brandSlug: spec.brand.slug,
    suiteCount: manifestEntries.length,
    suites: manifestEntries
  };
  const manifestPath = join(outRoot, 'config', 'asc-suites-manifest.json');
  if (!dryRun) {
    mkdirSync(dirname(manifestPath), { recursive: true });
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  }

  return { manifestPath, manifest };
}

export function verifyEmbeddedSuites(targetDir) {
  const outRoot = resolve(targetDir);
  const manifestPath = join(outRoot, 'config', 'asc-suites-manifest.json');
  if (!existsSync(manifestPath)) {
    return { ok: true, checked: 0, errors: [] };
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const errors = [];
  let checked = 0;

  for (const suite of manifest.suites || []) {
    if (suite.mode !== 'vendor') continue;
    const suiteDir = join(outRoot, suite.relativeRoot);
    if (!existsSync(suiteDir)) {
      errors.push(`Missing vendored suite dir: ${suite.relativeRoot}`);
      continue;
    }
    // Check forbidden leftover directories
    for (const bad of ['.git', '.local', 'node_modules']) {
      if (existsSync(join(suiteDir, bad))) {
        errors.push(`Forbidden state directory "${bad}" leaked into ${suite.relativeRoot}`);
      }
    }
    for (const f of suite.files || []) {
      const fp = join(suiteDir, f.path);
      if (!existsSync(fp)) {
        errors.push(`Missing vendored file: ${suite.relativeRoot}/${f.path}`);
        continue;
      }
      if (f.sha256) {
        const actual = sha256Buffer(readFileSync(fp));
        if (actual !== f.sha256) {
          errors.push(`SHA-256 mismatch on ${suite.relativeRoot}/${f.path}`);
        }
      }
      checked += 1;
    }
  }

  return { ok: errors.length === 0, checked, errors };
}
