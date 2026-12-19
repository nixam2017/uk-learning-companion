# UK Primary Learning Companion Framework

A lightweight, zero-backend, modular education platform built for the **UK National Curriculum (KS1 & KS2)**. Designed around **zero-build native ES Modules + PWA** so subject modules can be developed, tested, and hosted independently at minimal cost while remaining cleanly portable to a MacBook or Apple App Store wrapper in the future.

## Key Capabilities

- **Pluggable Subject Modules (`SubjectModule v1.0`)**:
  - Modules register via [`public/modules.json`](public/modules.json) or dynamic HTTPS URLs in Settings (`loadModuleRegistry` in [`public/core/registry.js`](public/core/registry.js)).
  - Ships with **Mathematics** ([`public/modules/maths/module.js`](public/modules/maths/module.js) — Year 3 & Year 6 SATs Arithmetic + Reasoning with 12+ SVG/HTML manipulatives) and **English SPaG** ([`public/modules/english-spag/module.js`](public/modules/english-spag/module.js) — Year 3 & Year 6 KS2 GPS).
- **SATs Dates & Custom Upcoming Tests Planner** ([`public/core/planner.js`](public/core/planner.js)):
  - Built-in editable UK statutory assessment calendar (KS2 SATs GPS, Maths Paper 1, Maths Papers 2–3, Year 4 MTC) plus custom school quizzes/assessments.
  - Phase-aware daily prep (`foundation` → `consolidation` → `taper` with timed pacing).
- **Random Evaluations & Tailored Gap Diagnostics** ([`public/core/diagnostic.js`](public/core/diagnostic.js), [`public/core/mastery.js`](public/core/mastery.js)):
  - Stratified weighted random sampling across curriculum domains (`Pulse Check`, `Deep Diagnostic`, `Test Mock`).
  - Real-time adaptive probing: escalates to Tier 3 reasoning on solo passes and steps down to Tier 1 or cross-year prerequisite objectives on misses.
  - Distinguishes `critical_gap`, `surface_fluency`, `stale_review`, and `secure_mastery`, generating one-click **Tailored Remediation Sprints** and **2-page Printable Gap Worksheets**.
- **Zero-Backend Persistence & Offline PWA** ([`public/core/storage.js`](public/core/storage.js), [`public/sw.js`](public/sw.js)):
  - IndexedDB primary storage + `localStorage` fallback (auto-migrates legacy `year3_math_drills_v1` data), multi-learner profiles, and portable JSON backup export/import.

## Running & Deploying

```bash
# Run local static server (http://127.0.0.1:4173)
npm start

# Run full core + module test suite
npm test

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
