# Sprint 03 Plan

- **Date:** 2026-12-27
- **Sprint Goal:** Make switching profiles between Year 3 and Year 6 learners fast, joyful, and unmistakable across both Kid Mode (`Who's Learning Today?` 1-tap switcher without parent-gate friction) and Grown-Ups Mode (instant header selector + full add/rename/avatar/delete profile management), while preserving strict Kid Mode boundaries and per-profile data isolation.
- **Target Learners:** Year 3 (Age 7–8), Year 6 KS2 SATs (Age 10–11), & Parent/Teacher Workbench

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S1 | Developer / Product Manager | **Multi-Profile Storage Foundation & Y3/Y6 Starter Profiles** (`public/core/storage.js`): Ensure new workspaces start ready to try both Year 3 and Year 6 with isolated mastery/history/deduplication maps and pure CRUD helpers. | `createDefaultWorkspace()` starts with 2 distinct profiles (`Year 3 Explorer` 🦊 and `Year 6 Explorer` 🚀) with `Year 3 Explorer` active cleanly on `profiles[0]`; `createProfileRecord`, `updateProfileRecord`, `deleteProfileRecord`, and `switchActiveProfile` handle avatars, validation, last-profile deletion guards, and per-profile history/dedup initialisation; `normalizeWorkspace` migrates single-profile saves safely. |
| S2 | Product Manager / Developer | **1-Tap Kid-Mode Profile Switcher (`Who’s Learning Today?`)** (`public/core/ui/profile_view.js`, `public/core/app.js`, `public/styles/shell.css`): Allow children or families to switch cleanly between learner profiles without touching Grown-Ups settings or leaking adult toggles onto Kid screens. | Kid topbar preserves strictly the 3 navigation buttons (`Today`, `Explore`, `Grown-Ups`) while making the top-left profile badge clickable (`Switch learner`) to open a clean card-based `Who’s Learning Today?` screen (`profiles`). Tapping any profile switches `activeProfileId`, resets stage/study/timer state cleanly, persists workspace, and returns to `Today` in 1 tap. Managing/adding/deleting remains behind `Grown-Ups`. |
| S3 | Parent Tester (Alex) / Developer | **Instant Grown-Ups Header Switcher & Complete Profile Manager** (`public/core/ui/parent_view.js`, `public/core/ui/settings_view.js`, `public/core/app.js`): Switch Year 3 and Year 6 profiles cleanly from any Parent screen and edit profile names, avatars, years, or deletions. | `renderParentSubnav` displays an accessible active-profile selector across `Overview`, `Gap Finder`, `Test Dates`, `Print Sheet`, and `Settings` so parents switch seamlessly mid-workflow while recalculating Test Dates/Gap Heatmaps live. `Settings` supports Create, Rename, Avatar selection, Year assignment, and safe Delete (guarded when only 1 profile remains). |
| S4 | Student & Parent Personas (Maya, Sam, Alex) / QA | **Clean State Isolation, Responsive Ergonomics & Accessibility** (`app.js`, `shell.css`): Switching profiles mid-app leaves zero stale questions/timers/print caches and works smoothly across desktop (`1280px`) and mobile (`390px`). | Switching profiles clears any in-flight `stage`, `studyUnit`, `lesson`, `lastGapReport`, and `print` buffers and cancels active timers; `44px+` tap targets, clear keyboard `:focus-visible` states, and clean stacking apply on `390px` viewports. |
| S5 | QA Verifier / Scrum Master | **PWA Precache Parity (`v14`), Unit/UI Tests & Cooperative Release Gate** (`public/sw.js`, `public/index.html`, `tests/core/storage.test.js`, `tests/core/ui_smoke.test.js`): Validate zero regressions and record Sprint 3 review outcomes. | `./core/ui/profile_view.js` registered in `public/sw.js` `CORE_ASSETS`, bumped to `v14` & `?v=14`; new storage CRUD + profile switcher UI tests pass inside `./.agents/skills/qa-verifier/scripts/verify_all.sh 5`; cooperative Persona/PM/QA audit executed and saved to `docs/sprints/sprint-03-report.md`. |

## Curriculum & Pedagogy Scope

- Subjects / Modules touched: Core orchestration (`storage.js`, `app.js`, `parent_view.js`, `settings_view.js`, `profile_view.js`, `shell.css`); automatically unlocks fast switching between full Year 3 KS2 and Year 6 KS2 SATs curricula across all 8 modules (`Maths`, `English SPaG`, `English Reading`, `English Writing`, `Science`, `History`, `Geography`, `Computing`).
- Kid Mode Boundary Compliance (`.agents/rules/AGENTS.md` Rule 2): Kid topbar stays strictly `Today`, `Explore`, `Grown-Ups`; adult settings (`Year` editing, `Test Dates`, `Print`, `Settings`, `Evaluations`) remain strictly behind the multiplication gate.

## Roles Participating

- **Product Manager (`product-manager`)**: Preserves Option 1 Kid Mode simplicity & parent-gate boundaries
- **Education Reviewer (`education-reviewer`)**: Verifies clean Year 3 vs Year 6 profile isolation across curriculum missions and mastery
- **Student & Parent Personas (`student-usability-tester`)**: Maya (Y3), Sam (Y6), Alex (Parent)
- **Developer (`developer`)**: Native ESM code, `sw.js` `v14` & `?v=14` precache parity, tests
- **QA (`qa-verifier`)**: `verify_all.sh 5`, uniqueness stress checks, rendered UI & CSS verification

## Definition of Done

- Both Year 3 and Year 6 starter profiles switch cleanly in 1 tap via Kid Mode `Who’s Learning Today?` and seamlessly inside Grown-Ups Mode (`subnav` + `Settings`).
- Profile Create / Rename / Avatar / Year / Delete workflows pass unit & UI smoke checks cleanly with full data isolation across mastery, sprints, evaluations, and `recentlySeen`.
- `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` passes with 0 failures at `v14` (`missingSw: []`, `missingDisk: []`) and `docs/sprints/sprint-03-report.md` captures all observed review & QA results.
