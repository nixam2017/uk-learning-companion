# Sprint 04 Plan

- **Date:** 2026-12-28
- **Sprint Goal:** Eliminate profile overrides when adding and managing multiple Year 3 and Year 6 students by clearly separating **Add New Student** from **Edit Selected Student**, enforcing unique-ID / duplicate-name / PIN validation guards, serializing IndexedDB writes, and closing the in-flight cloud sync clobber race.
- **Target Learners:** Year 3 (Age 7–8), Year 6 KS2 SATs (Age 10–11), & Parent/Teacher Workbench

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S1 | Developer | **Collision-Proof Profile CRUD & Serialized Persistence** (`public/core/storage.js`): Ensure rapid back-to-back student additions never share an ID or race IndexedDB saves. | `createProfileRecord()` checks `workspace.profiles` for uniqueness using high-entropy IDs and accepts `{ setActive }` cleanly; exports `findProfileByName(workspace, name, excludeId)`; `saveWorkspace()` serializes async `idbSet` calls via an ordered write queue with cloned payloads. |
| S2 | Product Manager / Parent Tester (Alex) / Developer | **Unambiguous Add vs Edit Profile UX** (`public/core/ui/settings_view.js`): Prevent parents adding Student 1 (Year 3) and Student 2 (Year 6) from accidentally editing/overwriting Student 1 in an adjacent prefilled form. | Learner card roster clearly shows all profiles, year badges, stars, and active indicator; dedicated **`+ Add New Student`** card (`#add-profile-form`, primary CTA **`+ Add New Student`**) supports Name, Year (`year3`/`year6`), non-colliding Avatar default, and optional 4-digit PIN; **`Edit Currently Selected Student`** (`#edit-profile-form`) displays explicit **`Update <Name>`** button and preserves `profileNotice` / `profileError` feedback. |
| S3 | Developer | **Validation, Feedback & In-Flight Cloud Sync Merge Protection** (`public/core/app.js`, `public/core/sync.js`): Prevent UI resets or background network sync from wiping newly created profiles. | Adding a duplicate name (case-insensitive) shows a friendly inline warning without creating/overwriting; creating two students sequentially (Year 3 then Year 6) yields both distinct profiles alongside confirmation notices; `runBackgroundSync()` tracks `workspaceMutationSeq`, merges remote results into the latest in-memory `workspace` via `mergeWorkspaces(workspace, res.workspace)`, and queues a push if local edits occurred mid-flight. |
| S4 | Student & Parent Personas (Maya, Sam, Alex) / Education Reviewer | **Kid Mode Separation, British English & Tap Ergonomics** (`settings_view.js`, `profile_view.js`, `parent_view.js`): Ensure newly added Year 3 and Year 6 students show cleanly on `Who’s learning today?` and Grown-Ups subnav without adult leaks onto Kid Mode. | Kid Mode retains `Today`, `Explore`, `Grown-Ups` (`>= 44px` targets); Settings Add/Edit cards stack cleanly on `390px` viewports without overflow; British English copy throughout. |
| S5 | QA Verifier / Scrum Master | **PWA Cache Bump (`v17`), Regression Tests & Sprint Report** (`public/sw.js`, `public/index.html`, `tests/core/storage.test.js`, `tests/core/sync.test.js`, `tests/core/ui_smoke.test.js`, `docs/sprints/sprint-04-report.md`): Verify zero overrides and record observed Sprint 04 outcomes. | `v17` parity across `sw.js` and `index.html`; new unit tests verify rapid dual-year student creation, IDB serialization, duplicate-name checks, and mid-flight sync preservation; `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` passes 100%. |

## Curriculum & Pedagogy Scope

- Subjects / Modules touched: Core profile storage, settings UI, sync engine (`storage.js`, `settings_view.js`, `app.js`, `sync.js`, `profile_view.js`); safeguards isolated Year 3 and Year 6 mastery, spaced practice, Reading Stage 1/2, Study Areas, and SATs planning across all 8 modules.

## Roles Participating

- **Product Manager (`product-manager`)**: Clear Add vs Edit UX separation, plain parent-friendly language, Kid Mode boundaries
- **Education Reviewer (`education-reviewer`)**: Accurate Year 3 vs Year 6 profile assignment and British English copy
- **Student & Parent Personas (`student-usability-tester`)**: Alex (Parent adding Y3 + Y6 children), Maya (Y3), Sam (Y6)
- **Developer (`developer`)**: Native ESM fixes, serialized IDB persistence, sync race fix, `v17` bump, tests
- **QA (`qa-verifier`)**: `verify_all.sh 5`, stress runs, pre-stop guard

## Definition of Done

- Adding 1 Year 3 learner and 1 Year 6 learner back-to-back in Grown-Ups Settings cleanly keeps **both** distinct profiles with zero overrides, even across page refreshes and active cloud sync.
- Rapid concurrent saves, duplicate-name submissions, and in-flight sync pushes preserve every profile cleanly.
- `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` passes with 0 errors and `docs/sprints/sprint-04-report.md` records observed audit & QA outputs.
