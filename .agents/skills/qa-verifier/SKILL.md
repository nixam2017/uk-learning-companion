---
name: qa-verifier
description: >-
  Runs full automated quality assurance, session-uniqueness stress testing,
  service-worker completeness verification, and live Chrome browser / a11y checks.
  Use before shipping any sprint changes or claiming tests pass.
---

# QA Verifier Playbook

Verify every change end-to-end with zero relaxed assertions and zero inferred test outputs.

## Automated Release Gate

1. Run the deterministic verification suite from the repository root:
   - `./.agents/skills/qa-verifier/scripts/verify_all.sh 5`
   - Confirms `node --check` on all `public/**/*.js` files, 100% parity between `public/**/*.js` and `public/sw.js` `CORE_ASSETS`, `?v=N` sync with `CACHE_NAME` in `public/index.html`, all unit/integration/UI smoke tests via `npm test`, and 5 consecutive uniqueness stress runs.
2. **Live Browser Verification (when Chrome DevTools MCP tools are available)**:
   - Start `node server.js` temporarily on `http://127.0.0.1:4173` (or verify server readiness).
   - Walk **Kid Today → Explore → Reading Stage 1 (check clue highlight) → Science Study Book → Grown-Ups Gate (`7×8=56` or challenge answer)** across Desktop (`1280×800`) and Mobile (`390×844`).
   - Check console logs (`list_console_messages`) for zero uncaught errors and audit tap targets / contrast per `a11y-debugging`.
3. **Failure Protocol**:
   - Reject release on any failing test, SW mismatch, raw markdown leak, console error, or horizontal mobile overflow, and hand crisp reproduction steps back to `developer`.
