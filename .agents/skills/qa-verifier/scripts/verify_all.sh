#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT_DIR"

NODE_BIN="$(command -v node || echo /usr/local/bin/node)"
NPM_BIN="$(command -v npm || echo /usr/local/bin/npm)"
STRESS_RUNS="${1:-5}"

echo "=== 1. JS Syntax Check (public/**/*.js) ==="
find public -name '*.js' -print0 | xargs -0 -n1 "$NODE_BIN" --check
echo "PASS: All public JS files parsed cleanly."

echo ""
echo "=== 2. Service Worker & Cache Busting Check ==="
"$NODE_BIN" << 'EOF'
const fs = require('fs');
const path = require('path');
const sw = fs.readFileSync('public/sw.js', 'utf8');
const idx = fs.readFileSync('public/index.html', 'utf8');
const m = sw.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\];/);
const cacheM = sw.match(/CACHE_NAME\s*=\s*'uk-primary-companion-(v\d+)'/);
const idxVerM = [...idx.matchAll(/\?v=(\d+)/g)].map(x => `v${x[1]}`);
const entries = [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
const missingDisk = entries.filter(e => !fs.existsSync(path.join('public', e)));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const pubJs = walk('public').filter(f => f.endsWith('.js') && f !== 'public/sw.js').map(f => './' + path.relative('public', f).replace(/\\/g, '/'));
const missingSw = pubJs.filter(f => !entries.includes(f));
console.log(JSON.stringify({
  cacheVersion: cacheM ? cacheM[1] : null,
  indexVersions: [...new Set(idxVerM)],
  coreAssetsCount: entries.length,
  publicJsCount: pubJs.length,
  missingDisk,
  missingSw
}));
if (missingDisk.length || missingSw.length) process.exit(1);
if (!cacheM || !idxVerM.length || idxVerM.some(v => v !== cacheM[1])) {
  console.error('Version mismatch between sw.js CACHE_NAME and index.html ?v=');
  process.exit(1);
}
EOF

echo ""
echo "=== 3. Full Test Suite (npm test) ==="
PATH="/usr/local/bin:$PATH" "$NPM_BIN" test

echo ""
echo "=== 4. Uniqueness Stress Test (${STRESS_RUNS}x) ==="
for i in $(seq 1 "$STRESS_RUNS"); do
  "$NODE_BIN" --test tests/core/session_uniqueness_framework.test.js >/dev/null
  echo "  stress run $i/$STRESS_RUNS: PASS"
done

echo ""
echo "=== ALL QA CHECKS PASSED ==="
