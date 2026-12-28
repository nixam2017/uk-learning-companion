# UK Primary Learning Companion Framework

A lightweight, zero-backend, modular education platform built for the **UK National Curriculum (KS1 & KS2)**. Designed around **zero-build native ES Modules + PWA** so subject modules can be developed, tested, and hosted independently at minimal cost while remaining cleanly portable to a MacBook or Apple App Store wrapper in the future.

## Canonical Documentation

- [**Application Architecture**](docs/ARCHITECTURE.md) — system boundaries, Core vs Study roles, IndexedDB/localStorage workspace schema, and pause/resume lifecycle
- [**UI Architecture & Kid-First UX**](docs/UI_AND_UX.md) — Option 1 "Two Worlds Split", Staged Reading (Option A), 3-Level Study Books, visual lessons, and responsive standards
- [**JavaScript & Learning Modules**](docs/MODULES_AND_JS.md) — native browser ESM rules, `SubjectModule v1.0` contract, `createStudyModule` shared factory, and deduplication invariants
- [**Coding Standards & Release Gates**](docs/CODING_STANDARDS.md) — style conventions, `.editorconfig`, CI checks, agent stop hooks, and git pre-commit setup

## Key Capabilities

- **Pluggable Subject Modules (`SubjectModule v1.0`)**:
  - Registers via [`public/modules.json`](public/modules.json) or dynamic HTTPS URLs (`loadModuleRegistry` in [`public/core/registry.js`](public/core/registry.js)).
  - **Exam Core (`core`)**: **Mathematics**, **English SPaG**, and **English Reading** (Two-Stage IXL-style Bite-Sized Skills → Complete Passages).
  - **Explore Topics & Writing Studio (`study`)**: **Science** (10 statutory Y3 & Y6 units), **History**, **Geography**, **Computing**, and **English Writing** powered by [`public/modules/shared/study_engine.js`](public/modules/shared/study_engine.js).
- **Kid Mode + Locked Grown-Ups Workbench**:
  - Kid top bar stays focused on **`🎯 Today`**, **`🗺️ Explore`**, **`🔒 Grown-Ups`**, and per-learner **`Who’s learning today?`** switching with live pause/resume checkpoints and optional 4-digit Kid PINs.
- **SATs Dates, Random Evaluations & 2-Page Print Sheets**:
  - Adaptive stratified evaluations ([`public/core/diagnostic.js`](public/core/diagnostic.js)), SATs calendar planner ([`public/core/planner.js`](public/core/planner.js)), and printable worksheets behind the Grown-Ups workbench.

## Running & Verifying

```bash
# Run local static server (http://127.0.0.1:4173)
npm start

# Run full test suite (core + all subject modules + standards checks)
npm test

# Run full release verification gate (JS syntax + SW cache parity + tests + 5x stress tests)
npm run check

# Deploy static assets to Cloudflare (zero server backend, free tier friendly)
npm run deploy
```

## Authoring an Independently Deployable Subject Module

1. Deploy a static directory containing `module.js` implementing `SubjectModule v1.0` (verified with `validateModuleContract` in [`public/core/contracts.js`](public/core/contracts.js)):
   - `contractVersion: '1.0'`, `id`, `title`, `version`, `supportedYears`
   - `getCurriculum()` → `{ topics, objectives }`
   - `generateQuestion(req)` → standard modes (`token-select`, `cloze`, `mcq`, `numeric`) require zero custom UI code, or use `interactionMode: 'custom'` with `renderCustomQuestion`.
   - `checkSubmission(question, submission)` → `{ correct, marksAwarded, maxMarks, message, misconceptionTag? }`
2. Enable CORS (`Access-Control-Allow-Origin: *`) on the module's static host, then add its URL to `public/modules.json` or paste it directly under **Settings → Mount External Module**.
