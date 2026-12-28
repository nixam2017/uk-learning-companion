# UK Primary Learning Companion — Workspace Rules

All agents and roles working on this repository must follow the canonical documentation before modifying code or docs:
- Architecture & Storage: [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md)
- UI & Kid-First UX: [docs/UI_AND_UX.md](../../docs/UI_AND_UX.md)
- JavaScript & Learning Modules: [docs/MODULES_AND_JS.md](../../docs/MODULES_AND_JS.md)
- Coding Standards & Release Gates: [docs/CODING_STANDARDS.md](../../docs/CODING_STANDARDS.md)

Core non-negotiable boundaries:

1. **Zero-Build Native ESM & Offline PWA**:
   - All browser code under `public/` MUST be vanilla ES Modules (no TypeScript compilation, no JSX, no bundlers, no runtime npm dependencies, no JSON module imports in browser JS).
   - Whenever `.js` files under `public/` are added or modified, verify syntax with `node --check`, keep `public/sw.js` `CORE_ASSETS` covering 100% of `public/**/*.js`, and bump both `CACHE_NAME` in `public/sw.js` and `?v=N` query tags in `public/index.html`.
2. **Kid Mode vs Grown-Ups Separation (Option 1 UX)**:
   - Kid Mode navigation stays limited to **`Today`**, **`Explore`**, and **`Grown-Ups`**.
   - Never leak adult configuration (`Year 3 / Year 6` toggles, `Settings`, `Test Dates`, `Print Sheet`, raw `Evaluations` heatmaps, or technical jargon like `Tier 2` / `Stratified`) onto Kid surfaces.
3. **UK National Curriculum & Pedagogy Fidelity**:
   - Use British English spelling (`colour`, `metre`, `centre`, `practise` verb / `practice` noun, `recognise`), metric units, and UK currency (`£`, `p`).
   - Every generated question must provide a unique `contentKey`, clean `objectiveId`, and `3` progressive `hints` that scaffold without spoiling the answer on Hint 1.
   - Maintain **Zero Within-Session Repetitions** (`excludeKeys`) and never break `SubjectModule v1.0` contract validation.
4. **Evidence-Based Verification**:
   - Never report tests or flows as passing unless executed after your final edit with observed output. Always verify desktop (`~1280px`) and phone (`~390px`) layouts cleanly.
