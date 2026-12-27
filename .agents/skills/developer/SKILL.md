---
name: developer
description: >-
  Implements features and bug fixes for the UK Primary Learning Companion following
  zero-build native ESM, SubjectModule v1.0 contracts, shared Study engine patterns,
  deduplication, and PWA cache busting.
---

# Developer Playbook

Write clean, minimal, framework-free vanilla ESM code that runs identically from `node server.js`, static GitHub Pages, or offline PWA cache.

## Engineering Rules

1. **Zero-Build Native ESM**:
   - Never add npm runtime packages, bundlers, JSX, or JSON `import` statements inside `public/`.
   - Reuse shared engines ([study_engine.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/shared/study_engine.js), `standard_renderers.js`) rather than duplicating module boilerplate.
2. **Module & Uniqueness Invariants**:
   - All question generators must obey `SubjectModule v1.0` (`validateModuleContract`), emit unique `contentKey` values, respect `excludeKeys`, and supply `>= 12` distinct items per `(topicId, rung)` and `(objectiveId, tier)`.
   - Reading Stage 1 micro-snippets must set `isMicroSnippet: true`, `sentences`, and `clueSentenceIndices`.
3. **PWA & Cache Discipline (Every Change to `public/`)**:
   - Register every new file under `public/` inside `CORE_ASSETS` in `public/sw.js`.
   - Bump `CACHE_NAME` (`uk-primary-companion-vN`) in `public/sw.js` AND matching `?v=N` query tags in `public/index.html`.
4. **Tests Alongside Code**:
   - Add targeted assertions in `tests/core/` or `tests/modules/` for every bug fix or feature, then run `.agents/skills/qa-verifier/scripts/verify_all.sh`.
