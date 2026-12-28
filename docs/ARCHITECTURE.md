# Canonical: Application Architecture

> Single source of truth for system boundaries, state lifecycle, storage, and deployment of the **UK Primary Learning Companion**.

---

## 1. Core Design Philosophy

- **Zero-Build, Zero-Server Frontend**: Everything shipped to learners lives under [`public/`](../public/) as native ES Modules (`<script type="module">`) with **zero bundlers, zero TypeScript compile step, zero JSX, and zero runtime npm dependencies**.
- **Independent Curriculum Modules**: Each subject (`maths`, `english-spag`, `english-reading`, `science`, `history`, `geography`, `computing`, `english-writing`) implements [`SubjectModule v1.0`](../public/core/contracts.js) and loads via [`public/modules.json`](../public/modules.json) or dynamic HTTPS URLs through [`registry.js`](../public/core/registry.js).
- **Portability**: Because all rendering and state operate inside standard browser APIs + local persistence, the exact [`public/`](../public/) folder runs identically from `node server.js`, static GitHub Pages, Cloudflare Assets, an installed offline PWA (`sw.js`), or a native macOS/iOS WKWebView/Capacitor wrapper.

---

## 2. Layered System Map

| Layer | Key Files | Responsibility |
| :--- | :--- | :--- |
| **Entry & Orchestrator** | [`public/core/app.js`](../public/core/app.js) | State machine (`uiState`), screen routing, event binding, checkpoint auto-save, keyboard shortcuts |
| **Contracts & Curriculum** | [`contracts.js`](../public/core/contracts.js), [`registry.js`](../public/core/registry.js), [`curriculum.js`](../public/core/curriculum.js) | `SubjectModule v1.0` validator, safe module isolation, year/role/domain indexing (`CurriculumGraph`) |
| **Pedagogy Engines** | [`mastery.js`](../public/core/mastery.js), [`planner.js`](../public/core/planner.js), [`diagnostic.js`](../public/core/diagnostic.js) | Mastery decay/gap classification, SATs/test-date pacing, adaptive stratified evaluations + JSON serialization |
| **Persistence & Platform** | [`storage.js`](../public/core/storage.js), [`platform.js`](../public/core/platform.js), [`sw.js`](../public/sw.js) | IndexedDB primary + `localStorage` fallback, per-profile maps, paused session checkpoints, speech/print wrappers, offline cache |
| **UI Views** | [`public/core/ui/*.js`](../public/core/ui/) | Pure HTML template renderers separated cleanly between **Kid Mode** and **Grown-Ups Workbench** |
| **Pluggable Subject Modules** | [`public/modules/*`](../public/modules/) | Curriculum topics/objectives, deduplicated question banks/generators, visual widgets, animated Concept Lessons |

---

## 3. Role Separation (`core` vs `study` vs `optional`)

Every module declares `role` in [`public/modules.json`](../public/modules.json) and its module object (normalized via `normalizeModuleRole()` in [`contracts.js`](../public/core/contracts.js)):

1. **`core`** (`maths`, `english-spag`, `english-reading`):
   - Drives statutory Year 6 SATs / Year 3 core exam readiness (`generateTodayPrepPlan`), cross-subject Diagnostic Pulse/Deep checks, and **Today’s Mission** fallback mixes.
2. **`study`** (`science`, `history`, `geography`, `computing`, `english-writing`):
   - Assessed and practised through the 3-level Explore Study Books and self-paced checks without lowering SATs exam readiness or crowding Core diagnostic defaults.
3. **`optional`**:
   - Treated alongside non-core modules for opt-in enrichment and module visibility toggling in Settings.

---

## 4. Local-First Workspace & Session Resume Lifecycle

All household state persists cleanly in [`storage.js`](../public/core/storage.js) (`IndexedDB` `uk_primary_companion_db` with synchronous `localStorage` mirror `uk_primary_companion_v1` so tab-close flushes safely):

```text
workspace
├── activeProfileId
├── profiles[]                    -> { id, name, avatar, yearGroup ('year3'|'year6'), pin ('', or 4 digits), createdAt }
├── settings                      -> { theme, rtlEntry, satsPacing, readAloud, sprintLength, evalHintPolicy, parentGate, launchProfilePicker, hiddenModules[] }
├── masteryByProfile[pid]
├── evaluationHistoryByProfile[pid]
├── sprintHistoryByProfile[pid]
├── recentlySeenByProfile[pid]    -> bounded rolling window (limit 100) preventing cross-session repeats
├── pausedSessionByProfile[pid]   -> { kind: 'practice' | 'evaluation' | 'study-unit', ... } checkpoint
├── upcomingTests[]               -> UK statutory SATs/MTC presets + parent custom tests
└── customModules[]               -> external HTTPS SubjectModule URLs
```

### Auto-Checkpoint & Multi-Student Switching Rules
- Active work is checkpointed automatically on: question answer checks, next-question transitions, hint unlocks, Read-First confirmations, Study Book step changes, Stage `← Back` exits, profile switches, and `pagehide` / `visibilitychange`.
- Diagnostic evaluation `Set` instances (`probedKeys`, `seenContentKeys`) convert via `serializeEvaluationSession()` / `deserializeEvaluationSession()` in [`diagnostic.js`](../public/core/diagnostic.js) so paused evaluations remain 100% JSON-serializable for storage, export/import snapshots, and future cloud sync.
- Switching learners **never destroys** the outgoing student’s unfinished session (`pausedSessionByProfile[prevId]` remains untouched).

---

## 5. PWA Cache & Deployment Pipeline

- **GitHub Actions CI/CD** ([`.github/workflows/pages.yml`](../.github/workflows/pages.yml)) runs verification before uploading [`public/`](../public/) to GitHub Pages.
- **Offline Precaching**: [`public/sw.js`](../public/sw.js) uses cache-first for static assets with `ignoreSearch: true` and immediate activation (`SKIP_WAITING`). Every static file in [`public/`](../public/) must remain synchronized with `CORE_ASSETS`, `CACHE_NAME`, and `?v=N` query strings in [`public/index.html`](../public/index.html).

---

## 6. Phase 2: Optional Cross-Device Family Sync (`sync-worker/` + [`sync.js`](../public/core/sync.js))

- **Zero-PII Family Code Authentication**: Parents optionally enable Sync inside **Grown-Ups → Settings** via an `OWL-XXXX-XXXX-XXXX` code. The browser hashes the normalized code locally with SHA-256 (`hashFamilyCode`) into the `X-Sync-Key` header — zero emails, passwords, or plaintext codes are stored on the server.
- **Offline-First & Background Reconciliation**: Every mutation saves locally to IndexedDB / `localStorage` immediately, then schedules a debounced (`850ms`) push to `GET/PUT/DELETE /v1/sync` (with additional pull/merge on `boot()` and `visibilitychange` -> `visible`, and flush on `pagehide` / `hidden`).
- **Monotonic Per-Profile Merge & Optimistic Concurrency**: [`mergeWorkspaces()`](../public/core/sync.js) combines mastery records monotonically across concurrent sibling sessions, reconciles paused sessions via `pausedSessionUpdatedAt`, preserves local device visual theme, and enforces `deletedProfiles` / `deletedTests` tombstones. Concurrent writes use optimistic `expectedRevision` checks (`HTTP 409 Conflict` returns the latest server payload for automatic client-side merge-and-retry up to 3 attempts).
- **Server Edge Layer (`£0/month` Free Tier)**: [`sync-worker/worker.js`](../sync-worker/worker.js) runs on Cloudflare Workers backed by a D1 SQLite table ([`sync-worker/schema.sql`](../sync-worker/schema.sql)), enforcing `512 KiB` max payloads, 64-hex `X-Sync-Key` validation, and zero PII in structured logs.
