import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function readStdin() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.name.endsWith('.js')) out.push(full);
  }
  return out;
}

const raw = readStdin();
let payload = {};
try {
  payload = raw ? JSON.parse(raw) : {};
} catch {
  payload = {};
}

// Never block loops when already continuing or when not ending cleanly on NO_TOOL_CALL
if (payload.continuationActive || payload.terminationReason !== 'NO_TOOL_CALL') {
  process.stdout.write('{}');
  process.exit(0);
}

const repoRoot = payload.cwd || path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const publicDir = path.join(repoRoot, 'public');
const swPath = path.join(publicDir, 'sw.js');

if (!fs.existsSync(publicDir) || !fs.existsSync(swPath)) {
  process.stdout.write('{}');
  process.exit(0);
}

const problems = [];

try {
  const jsFiles = walkJs(publicDir);
  for (const file of jsFiles) {
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    } catch (err) {
      problems.push(`Syntax check failed in ${path.relative(repoRoot, file)}: ${String(err.stderr || err.message).trim()}`);
      break;
    }
  }

  const swText = fs.readFileSync(swPath, 'utf8');
  const m = swText.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\];/);
  if (!m) {
    problems.push('public/sw.js is missing CORE_ASSETS array.');
  } else {
    const entries = [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
    const missingDisk = entries.filter(e => !fs.existsSync(path.join(publicDir, e)));
    const pubRelJs = jsFiles
      .filter(f => path.resolve(f) !== path.resolve(swPath))
      .map(f => './' + path.relative(publicDir, f).replace(/\\/g, '/'));
    const missingSw = pubRelJs.filter(f => !entries.includes(f));

    if (missingDisk.length) problems.push(`public/sw.js lists non-existent files: ${missingDisk.join(', ')}`);
    if (missingSw.length) problems.push(`Files missing from public/sw.js CORE_ASSETS: ${missingSw.join(', ')}`);

    const idxPath = path.join(publicDir, 'index.html');
    const cacheM = swText.match(/CACHE_NAME\s*=\s*'uk-primary-companion-(v\d+)'/);
    if (fs.existsSync(idxPath) && cacheM) {
      const idxText = fs.readFileSync(idxPath, 'utf8');
      const idxVers = [...idxText.matchAll(/\?v=(\d+)/g)].map(x => `v${x[1]}`);
      if (!idxVers.length || idxVers.some(v => v !== cacheM[1])) {
        problems.push(`public/index.html ?v= tags (${[...new Set(idxVers)].join(', ') || 'none'}) do not match public/sw.js CACHE_NAME (${cacheM[1]}).`);
      }
    }
  }
} catch {
  process.stdout.write('{}');
  process.exit(0);
}

if (problems.length > 0) {
  process.stdout.write(JSON.stringify({
    decision: 'continue',
    reason: `Workspace integrity check found issues before finishing:\n- ${problems.join('\n- ')}`
  }));
} else {
  process.stdout.write('{}');
}
