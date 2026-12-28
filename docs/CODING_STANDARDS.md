# Canonical: Coding Standards, Enforcement & Release Gates

> Concrete style conventions and automated enforcement gates keeping the repository clean, secure, offline-safe, and reliable for both human contributors and AI agents.

---

## 1. JavaScript & CSS Style Rules

### JavaScript Formatting & Idioms
- **Indentation & Quotes**: 2 spaces, LF line endings, UTF-8, single quotes (`'...'`), explicit semicolons (aligned to [`.editorconfig`](../.editorconfig)).
- **Declarations & Purity**: Default to `const`; use `let` only on genuine rebinding; never use `var`. Avoid mutating caller arguments unless explicitly named (`pushRecentlySeen`, `savePausedSession`).
- **Control Flow & Decomposition**: Prefer shallow nesting with early `return` guards. Extract shared helpers rather than duplicating template builders or validation logic across modules.
- **No Unhandled Dynamic Injection**:
  - Always sanitize HTML text via `escapeHTML()` or `formatInlineHTML()` before inserting into template HTML.
  - Never attach inline DOM string handlers (`onclick="..."`) inside generated markup — bind listeners cleanly via `document.querySelectorAll(...)` / element IDs in `app.js` or renderer `ctx` callbacks.
- **Documentation & Diff Hygiene**: Preserve accurate existing JSDoc comments and docstrings; comment *why* for non-obvious invariants (e.g., why Reading Stage 1 disables `preferredPassageId` pinning).

### CSS Conventions ([`public/styles/`](../public/styles/))
- Group selectors cleanly by subsystem (`tokens.css` variables -> layout primitives -> stage -> study -> option 1 / profile flows).
- Always pair light/dark theme variables (`var(--surface)`, `var(--text)`, `var(--border)`) rather than hardcoded white/black font colours so dark mode remains legible.

---

## 2. Offline PWA & Asset Parity Gate

Every commit modifying anything inside [`public/`](../public/) **must** satisfy three invariants:
1. **Zero Syntax Errors**: `node --check <file>` succeeds on every `.js` file under `public/`.
2. **100% Precache Coverage**: Every `.js` file in `public/**/*.js` (excluding `sw.js`) appears verbatim inside `CORE_ASSETS` in [`public/sw.js`](../public/sw.js), and zero listed paths are missing from disk.
3. **Cache-Bust Lockstep**: `CACHE_NAME = 'uk-primary-companion-vN'` in [`public/sw.js`](../public/sw.js) matches every `?v=N` tag in [`public/index.html`](../public/index.html).

---

## 3. Automated Enforcement Setup (Already Wired)

Because this codebase uses **zero external dependencies** (no ESLint/Prettier npm bloat), quality is enforced cleanly via native Node checks, repo hooks, and CI:

| Layer | File / Trigger | What It Enforces |
| :--- | :--- | :--- |
| **1. Editor Defaults** | [`.editorconfig`](../.editorconfig) | Automatic 2-space indent, UTF-8, LF endings, trimmed trailing whitespace in VS Code, Antigravity, Xcode, Vim, etc. |
| **2. Single Release Check Command** | `npm run check` → [`.agents/skills/qa-verifier/scripts/verify_all.sh`](../.agents/skills/qa-verifier/scripts/verify_all.sh) | Runs (1) `node --check` on all `public/**/*.js`, (2) `sw.js` `CORE_ASSETS` + `?v=N` parity, (3) `npm test` (`tests/core/*.test.js` + `tests/modules/*.test.js`), and (4) 5× randomization stress tests on `session_uniqueness_framework.test.js`. |
| **3. Agent Workspace Rules** | [`.agents/rules/AGENTS.md`](../.agents/rules/AGENTS.md) | Instructs every coding agent/subagent to obey the 4 Canonical docs before designing, coding, or finishing. |
| **4. Automatic Agent Stop Hook** | [`.agents/hooks.json`](../.agents/hooks.json) + [`.agents/scripts/pre_stop_guard.mjs`](../.agents/scripts/pre_stop_guard.mjs) | Automatically blocks an AI coding session from finishing if any `public/**/*.js` syntax error or missing `sw.js` `CORE_ASSETS` entry exists. |
| **5. CI / GitHub Pages Gate** | [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) | Runs `npm run check` on every push to `main` *before* deploying [`public/`](../public/), guaranteeing broken code or stale service workers never publish live. |

---

## 4. Recommended Local Git Pre-Commit Hook (Optional Developer Guard)

If coding directly from your terminal on Mac, link the fast verification suite into `.git/hooks/pre-commit` so bad commits are caught locally before pushing:

```bash
cat << 'EOF' > .git/hooks/pre-commit
#!/usr/bin/env bash
set -e
npm run check -- 2
EOF
chmod +x .git/hooks/pre-commit
```
*(Runs syntax check, SW/index version parity, full `npm test`, and 2× stress tests in ~2 seconds!)*

---

## 5. Optional Sync Backend Rules ([`sync-worker/`](../sync-worker/README.md))

- **Strict Edge Security & Privacy**: Never log plaintext `X-Sync-Key` headers, family codes, child names, or workspace payloads in Worker logs. Keep `MAX_BODY_BYTES` bounded (`524_288`) and validate `X-Sync-Key` (`64` lowercase hex characters) before querying D1.
- **Kid Mode Isolation**: Cross-Device Family Sync controls, Sync Codes, and status badges belong exclusively on Grown-Ups screens (`settings_view.js`, `parent_view.js`); never render sync configuration or network error banners inside Kid Mode (`Today`, `Explore`, or `Who's learning today?`).
