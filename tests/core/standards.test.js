import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkFiles(full)));
    else files.push(full);
  }
  return files;
}

test('public browser JS adheres to zero-build native ESM, hygiene & PWA precache rules', async () => {
  const root = process.cwd();
  const publicDir = path.join(root, 'public');
  const allPublicFiles = await walkFiles(publicDir);
  const jsFiles = allPublicFiles.filter(f => f.endsWith('.js'));

  assert.ok(jsFiles.length >= 70);

  for (const file of jsFiles) {
    const rel = path.relative(root, file);
    const src = await fs.readFile(file, 'utf8');

    // Strip comments/strings loosely only where needed for high-signal pattern checks
    assert.equal(/\brequire\s*\(/.test(src), false, `${rel} must not use CommonJS require()`);
    assert.equal(/\bmodule\.exports\b/.test(src), false, `${rel} must not use module.exports`);
    assert.equal(/\bwith\s*\{\s*type\s*:\s*['"]json['"]\s*\}/.test(src), false, `${rel} must not use JSON import attributes in browser ESM`);
    assert.equal(/\bassert\s*\{\s*type\s*:\s*['"]json['"]\s*\}/.test(src), false, `${rel} must not use legacy JSON assert imports`);
    assert.equal(/\beval\s*\(/.test(src), false, `${rel} must not use eval()`);
    assert.equal(/document\.write\s*\(/.test(src), false, `${rel} must not use document.write()`);
    assert.equal(/\bonclick\s*=\s*["']/.test(src), false, `${rel} must not embed inline HTML onclick="..." handlers`);
  }

  // Enforce 100% sw.js CORE_ASSETS coverage and index.html ?v=N cache lockstep
  const swText = await fs.readFile(path.join(publicDir, 'sw.js'), 'utf8');
  const idxText = await fs.readFile(path.join(publicDir, 'index.html'), 'utf8');
  const m = swText.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(m, 'public/sw.js must define CORE_ASSETS array');

  const swEntries = [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
  for (const entry of swEntries) {
    const diskPath = path.join(publicDir, entry);
    await fs.access(diskPath);
  }

  const expectedJs = jsFiles
    .filter(f => path.basename(f) !== 'sw.js' || path.dirname(f) !== publicDir)
    .map(f => `./${path.relative(publicDir, f).replace(/\\/g, '/')}`);

  for (const relJs of expectedJs) {
    assert.ok(swEntries.includes(relJs), `${relJs} is missing from public/sw.js CORE_ASSETS`);
  }

  const cacheMatch = swText.match(/CACHE_NAME\s*=\s*'uk-primary-companion-(v\d+)'/);
  assert.ok(cacheMatch, 'public/sw.js must define uk-primary-companion-vN CACHE_NAME');
  const idxVers = [...idxText.matchAll(/\?v=(\d+)/g)].map(x => `v${x[1]}`);
  assert.ok(idxVers.length >= 3, 'public/index.html must carry ?v=N query tags');
  for (const v of idxVers) {
    assert.equal(v, cacheMatch[1], `public/index.html version ${v} mismatches sw.js ${cacheMatch[1]}`);
  }
});

test('repository canonical documentation files exist and are linked from README & AGENTS rules', async () => {
  const root = process.cwd();
  const canonicals = [
    'docs/ARCHITECTURE.md',
    'docs/UI_AND_UX.md',
    'docs/MODULES_AND_JS.md',
    'docs/CODING_STANDARDS.md'
  ];

  for (const docPath of canonicals) {
    const text = await fs.readFile(path.join(root, docPath), 'utf8');
    assert.ok(text.length > 500, `${docPath} looks incomplete`);
  }

  const readme = await fs.readFile(path.join(root, 'README.md'), 'utf8');
  const agentsRules = await fs.readFile(path.join(root, '.agents/rules/AGENTS.md'), 'utf8');
  for (const docPath of canonicals) {
    assert.ok(readme.includes(docPath), `README.md should link ${docPath}`);
    assert.ok(agentsRules.includes(docPath), `.agents/rules/AGENTS.md should link ${docPath}`);
  }
});
