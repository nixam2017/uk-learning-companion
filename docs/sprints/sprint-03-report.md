# Sprint 03 Review & Retrospective Report

- **Date:** 2026-12-27
- **Sprint Goal:** Make switching profiles between Year 3 and Year 6 learners fast, joyful, and unmistakable across both Kid Mode (`Who's learning today?` 1-tap switcher) and Grown-Ups Mode (subnav selector + complete profile CRUD), while safeguarding Kid Mode boundaries and per-profile data isolation.
- **Status:** Complete (All P1/P2 review findings fixed and re-verified after final edit)

## 1. Outcomes Delivered

- **Two Ready Starter Profiles & Clean CRUD Foundation** ([storage.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/storage.js)):
  - Seeded `createDefaultWorkspace()` with **2 starter sibling profiles**: **`Year 3 Explorer`** (`🦊`, active on `learner_1`) and **`Year 6 Explorer`** (`🚀`, `learner_2`) with separate `masteryByProfile`, `evaluationHistoryByProfile`, `sprintHistoryByProfile`, and `recentlySeenByProfile` maps.
  - Exported pure helpers (`PROFILE_AVATARS`, `defaultAvatarForYear`, `ensureProfileMaps`, `switchActiveProfile`, `createProfileRecord`, `updateProfileRecord`, `deleteProfileRecord`), hardened `normalizeWorkspace()` for single-profile saves, rejected empty `profiles: []` backup imports, and prioritised synchronous `localStorage` fallback saving before async IndexedDB persistence.
- **Kid Mode 1-Tap `"Who’s learning today?"` Switcher** ([profile_view.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/ui/profile_view.js), [app.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/app.js), [shell.css](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/styles/shell.css)):
  - Turned the Kid Mode top-left identity badge (`#open-profile-switcher-btn`) into a tappable chip (`🦊 Year 3 Explorer’s Space ▾`) with resting contrast border and single-line ellipsis truncation on `390px` viewports, keeping top-right navigation strictly limited to `🎯 Today`, `🗺️ Explore`, and `🔒 Grown-Ups`.
  - Built `renderProfileSwitcherScreen` with `76px+` avatar selection cards showing Year stage, Stars, Missions, mid-session reminder banner if opened halfway through an activity (`inSessionWarning`), and a gated `🔒 Grown-Up? Add or edit learners →` path (`openGrownUpScreen('settings')`).
- **Grown-Ups Cross-Tab Switcher & Complete Profile Manager** ([parent_view.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/ui/parent_view.js), [settings_view.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/ui/settings_view.js), [app.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/app.js)):
  - Added `#parent-profile-select` in `renderParentSubnav` across all 5 Grown-Ups tabs (`Overview`, `Gap Finder`, `Test Dates`, `Print Sheet`, `Settings`) so switching between Year 3 and Year 6 immediately updates dashboards, readiness gaps, test counts, and printable sheets cleanly.
  - Upgraded `renderSettingsView` with clear rename & avatar form (`#edit-profile-form`), `Saved!` feedback notice, instant Year segmented control (`[data-year-btn]`) without competing dropdowns, synced year-appropriate default avatars on `#add-profile-form`, and 2-step inline delete & reset confirmations (`#confirm-delete-profile-btn`, `#confirm-reset-profile-btn`) plus 1-profile minimum delete guard.
- **PWA Cache & Tests** ([sw.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/sw.js), [index.html](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/index.html), [storage.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/core/storage.test.js), [ui_smoke.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/core/ui_smoke.test.js)):
  - Registered `./core/ui/profile_view.js` in `CORE_ASSETS`, bumped `CACHE_NAME` to `uk-primary-companion-v14` and `?v=14`, and added CRUD, snapshot rejection, mid-session warning, and inline confirmation tests.

## 2. Cooperative Persona & Product Walkthrough

| Reviewer | Focus Journey | Initial Review Findings | Final Resolution Status |
| :--- | :--- | :--- | :--- |
| **Maya (Year 3 Student)** | Discoverability, Y3 tone, `390px` ergonomics, mid-quiz safety | Resting `.kid-identity-btn` had invisible transparent border; re-tapping her own active `"✓ Learning Now"` card reset active quiz progress; `.btn-sm` buttons were `40px` under `44px`; mid-quiz timer stopped cleanly on open yet didn't resume on `← Back`. | **Fixed** — Added resting card border/surface tint & ellipsis truncation (`shell.css`), made active-profile re-tap act like `← Back`, added inline `inSessionWarning`, added `resumeTimerIfEnabled()` on returning to `stage`, and bumped `.btn-sm` to `min-height: 44px`. |
| **Sam (Year 6 Student)** | `Year 3 <-> Year 6` mission/study isolation & card maturity | Confirmed respectful non-babyish `Year 6 · Age 10–11` cards, star/mission stats, zero Y3 leakage into Computing/Maths/Reading missions, and noted paused SATs timer on `← Back`. | **Fixed** — `resumeTimerIfEnabled()` seamlessly resumes SATs elapsed clock when backing out of `Who’s learning today?`. |
| **Alex (Parent/Teacher)** | Subnav 5-tab switch, CRUD lifecycle, delete/reset safety, import hygiene | Flagged dual Year controls in Settings (`[data-year-btn]` vs `#edit-profile-year` causing unsaved name loss), unconfirmed 1-click Delete/Reset, missing `resetDerivedProfileUiState()` & input clear on JSON import, `saveWorkspace` async IDB ordering before `localStorage`, and `🦉` static default on `+ Add`. | **Fixed** — Removed duplicate `#edit-profile-year`, added `"Saved!"` confirmation pill, added inline 2-step Confirm/Cancel for Delete & Reset, fixed `importWorkspaceSnapshot` & `importInp.onchange` cleanup, swapped `saveWorkspace` to write `localStorage` first, and synced default avatar with selected year. |
| **Product Manager** | Option 1 boundaries, S1–S5 AC, `:focus-visible`, empty copy | Confirmed clean Kid boundaries; flagged `Settings` mention in hidden-all-subjects empty fallback copy ([explore_view.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/ui/explore_view.js#L136), [study_view.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/ui/study_view.js#L122)) and `<44px` subnav select / partial `:focus-visible` outlines. | **Fixed** — Updated empty-state copy to mention `Grown-Ups`, raised `#parent-profile-select` to `min-height: 44px`, and added global `:focus-visible` outlines across `.btn`, `.tab-btn`, and `.input-ctl`. |

## 3. QA Verification Ledger (Observed Output Only)

- **QA Script (`./.agents/skills/qa-verifier/scripts/verify_all.sh 5` after final edit)**: **PASS**
  - JS syntax (`node --check public/**/*.js`): **`76/76` files passed**.
  - Service Worker & Cache Busting: `CACHE_NAME = 'uk-primary-companion-v14'`, `indexVersions = ["v14"]`, **`83` `CORE_ASSETS`**, **`76` public `.js` files**, **`missingDisk: []`**, **`missingSw: []`**.
  - Unit & integration tests (`npm test`): **`38/38` passed, `0` failed, `0` skipped** (including `multi-profile CRUD` and `renderProfileSwitcherScreen` smoke assertions).
  - Uniqueness stress runs: **`5/5` passed**.
- **Rendered Multi-Profile Workflow Check (`/usr/local/bin/node`)**: **PASS**
  - Verified clean rendering & switching across `Year 3 Explorer` (`learner_1`) <-> `Year 6 Explorer` (`learner_2`) -> created `Maya` -> renamed & changed avatar to `🦋 Maya Y3` -> rendered `renderProfileSwitcherScreen` (with mid-session warning), `renderParentSubnav` (`#parent-profile-select`), `renderParentHubScreen`, `renderSettingsView` (`confirm-delete-profile-btn`, `confirm-reset-profile-btn`, `Saved!`) -> deleted cleanly (`SPRINT3_VERIFIED`).
- **Browser / DevTools Status**:
  - Chrome DevTools MCP (`chrome-devtools-plugin`) was not mounted in this conversation's active MCP servers; live interactive Chrome viewport checks (`1280×800` & `390×844`) were therefore not executed directly in Chrome during this sprint. Responsive grids (`minmax(260px, 1fr)`), `44px+` touch targets, ellipsis truncation, and keyboard `:focus-visible` styling were verified in [shell.css](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/styles/shell.css) and Node UI renders.

## 4. Retrospective & Next Sprint Backlog

- **What went well**: Preserving Option 1's strict 3-button Kid bar while elevating the left-hand avatar pill into a full `"Who’s learning today?"` screen solved sibling Year 3 <-> Year 6 switching in 2 taps without breaching Kid Mode boundaries. Cooperative team review also caught real data-safety bugs (`active-profile` re-tap wipe, unconfirmed deletes, dual Settings year controls, and async-before-sync persistence order).
- **What slowed us down**: Inline mock registries in scratch verification checks needed manual synchronization with real registry fields (`moduleEntries`) when invoking `renderSettingsView`.
- **Next Sprint Priorities (`P1` / `P2`)**:
  - **P1:** Verify live rendered profile switcher and Grown-Ups header dropdown at `1280×800` desktop and `390×844` mobile in Chrome DevTools / GitHub Pages.
  - **P2:** Add per-profile optional test pinning or clearer Year-filtering inside `Test Dates` (`planner_view.js`) and surface the child's name explicitly in `evaluate_view.js` & `print_view.js` headers.
  - **P2:** Carry forward balanced MCQ distractor polish across older Study subjects (`history`, `geography`, `english-writing`, `science`) and Y3/Y6 SPaG Concept Lessons.
