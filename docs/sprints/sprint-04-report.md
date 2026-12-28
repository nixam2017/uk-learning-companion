# Sprint 04 Review & Retrospective Report

- **Date:** 2026-12-28
- **Sprint Goal:** Eliminate accidental profile overrides when adding and managing multiple Year 3 and Year 6 students by separating **Add New Student** from **Edit Selected Student**, enforcing unique-ID / duplicate-name / PIN validation guards, serializing IndexedDB writes, and closing the in-flight cloud sync clobber race.
- **Status:** Complete (`48/48` tests passed, `5/5` uniqueness stress runs passed, `v17` PWA cache parity verified)

## 1. Outcomes Delivered

- **Hardened Multi-Student Profile UI (`settings_view.js`, `shell.css`)**:
  - Replaced the confusing stacked `Save Learner` + `Add Sibling` layout with three clearly ordered sections inside **Grown-Ups → Settings**:
    1. **1. Students on This Device (`settings-roster-grid`)**: Visual card roster showing each child’s avatar, name, Year badge (`Year 3` / `Year 6 SATs`), stars, missions, optional `🔐 PIN`, and explicit `✓ Selected` / `aria-pressed` state.
    2. **2. `+ Add New Student` (`#add-profile-form`)**: Placed **before** the edit panel in an accented box (`settings-add-panel`), including smart non-colliding avatar suggestions (`suggestProfileAvatar()`), `Year 3 (Age 7–8)` / `Year 6 SATs (Age 10–11)`, optional 4-digit PIN right at creation, primary **`+ Add New Student`** CTA, and inline confirmation/warning banners (`profileNotice`, `profileError`).
    3. **3. Edit Selected Student (`#edit-profile-form`)**: Scoped exclusively to the currently selected child (`Edit Selected Student: <Name>`, `<Name>’s School Year` switcher moved inside this section, explicit **`Save Changes to <Name>`**, `Remove <Name>`, and **`Reset <Name>’s Progress`**).
  - Added mobile responsive single-column stacking rules (`.settings-form-row`, `.settings-edit-row`, `.profile-pick-card` wrapping) at `<= 680px` in [shell.css](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/styles/shell.css).
- **Collision-Free Storage & Ordered IndexedDB Persistence ([storage.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/storage.js))**:
  - Upgraded `createProfileRecord()` to generate unique IDs via `crypto.randomUUID()` (with random fallback + `while (used.has(candidate))` collision loop), enforce `workspace.profiles` array initialization, and balance avatar suggestions across existing learners via `suggestProfileAvatar()`.
  - Added `findProfileByName()` for case-insensitive duplicate-name validation and `{ setActive }` support (`true` by default).
  - Serialized IndexedDB writes via `idbWriteQueue`, awaited `tx.oncomplete` with `db.close()` cleanup, cloned payloads before async writes, added `_localSavedAt` freshness comparison between IndexedDB and `localStorage` in `loadWorkspace()` (stripped in `normalizeWorkspace()`), and set `deletedProfiles[id] = Math.max(Date.now(), createdAt + 1)` to prevent same-millisecond resurrection.
- **In-Flight Sync Race Fix & Form State Hardening ([app.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/app.js), [sync.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/sync.js))**:
  - Closed the `runBackgroundSync()` race where slow network responses overwrote newly added local profiles (`workspace = res.workspace`): `app.js` now tracks `workspaceMutationSeq`, merges server payloads back into the live `workspace` via `mergeWorkspaces(workspace, res.workspace)`, re-queues a follow-up push if local edits happened mid-flight, and chains explicit Sync button actions behind any active `activeSyncPromise`.
  - Added session checkpointing before `#add-profile-form` creation, duplicate-name / invalid-PIN validation preserving entered drafts (`addDraft`, `editDraft`), pinned `editProfForm.dataset.profileId`, targeted `confirmDeleteProfBtn` deletion using `confirmDeleteId`, and consistent `patchSettingsActionState()` preserving `syncNotice` and `confirmCloudDelete`.
  - Hardened `mergeWorkspaces()` in [sync.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/sync.js) so customized non-starter names outrank unrenamed starter templates on equal `updatedAt`, activity timestamps are respected against tombstones, and deleted profile history/mastery maps are pruned cleanly.
- **PWA Cache & Regression Suite ([sw.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/sw.js), [index.html](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/index.html), [storage.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/core/storage.test.js), [sync.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/core/sync.test.js), [ui_smoke.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/core/ui_smoke.test.js))**:
  - Bumped `CACHE_NAME` to `uk-primary-companion-v17` and query tags to `?v=17`; added tests for sequential dual-year profile creation, 20-profile burst ID uniqueness, duplicate detection, simultaneous saves, mid-flight sync reconciliation, starter override protection, and Settings Add-vs-Edit ordering.

## 2. Cooperative Persona & Concurrency Audit Ledger

| Reviewer | Focus Area | Observed Audit Findings | Resolution Status |
| :--- | :--- | :--- | :--- |
| **Alex (Parent Tester & PM)** | Adding 1 Y3 + 1 Y6 student in Settings | Top `[Year 3 | Year 6]` toggle sat above profile pills and mutated Profile 1; `#edit-profile-form` (`Save Learner`) sat above `#add-profile-form` (`+ Add Profile`) causing parents to overtype Child 1; missing creation feedback banner & PIN input in Add form; awkward narrow-screen row wrapping. | **Fixed** — Moved Year toggle inside `3. Edit Selected Student`, moved `2. + Add New Student` (with PIN + green banner) cleanly above Edit, added `aria-pressed` roster cards, explicit named buttons, and `<= 680px` CSS stacking. |
| **Storage & Sync Concurrency Auditor** | Race conditions, IDB writes, ID collisions, UI state resets | `runBackgroundSync()` clobbered mid-flight additions (`workspace = res.workspace`); unserialized `idbSet` lacked `tx.oncomplete` & could drift behind `localStorage`; `createProfileRecord()` risked ID collision & didn't checkpoint; `resetDerivedProfileUiState()` wiped notices and sync confirmations; `mergeWorkspaces()` could let a starter with 1 activity overwrite a customized `updatedAt === 0` profile. | **Fixed** — Added `workspaceMutationSeq` + live `mergeWorkspaces()`, serialized `idbWriteQueue` + `_localSavedAt` compare, UUID-backed unique ID checks + duplicate-name guard, `patchSettingsActionState()`, and custom-name precedence in `mergeWorkspaces()`. |

## 3. QA Verification Ledger (Observed Output Only)

- **QA Script (`./.agents/skills/qa-verifier/scripts/verify_all.sh 5` + `pre_stop_guard.mjs`)**: **PASS** (`exit 0`)
  - **Public JS Syntax (`node --check public/**/*.js`)**: `77/77` files passed cleanly.
  - **Service Worker & Cache Parity**: `cacheVersion = "v17"`, `indexVersions = ["v17"]`, `coreAssetsCount = 84`, `publicJsCount = 77`, `missingDisk = []`, `missingSw = []`.
  - **Automated Test Suite (`npm test`)**: **`48/48` passed, `0` failed, `0` cancelled, `0` skipped** (duration `~564ms`).
  - **Uniqueness Stress Runs**: **`5/5` passed**.
  - **Pre-stop Hook (`pre_stop_guard.mjs`)**: returned `{}` cleanly.
- **Browser / Viewport Status**:
  - Dedicated responsive rules for `<= 680px` stacked Add/Edit forms and wrapped profile cards were added in [shell.css](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/styles/shell.css); interactive Chrome DevTools MCP viewports (`1280×800` / `390×844`) were not mounted in this environment and should be spot-checked after deploying to GitHub Pages.

## 4. Next Sprint Backlog (`P2`)

- **P2 (`parent_view.js`)**: Consider splitting `.parent-subnav` mobile row density at `<= 420px` so `🔒 Lock & Kid Mode` stays visually separate from navigation tabs on compact phones.
