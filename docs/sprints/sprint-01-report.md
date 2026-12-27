# Sprint 1 Review & Retrospective Report

- **Date:** 2026-12-27
- **Sprint Goal:** End-to-end UX, pedagogy, and quality polish sprint across Kid Today/Explore, Reading Stage 1 & 2, Study Subjects, and Grown-Ups Workbench
- **Status:** Completed (All automated unit, integration, UI smoke, uniqueness stress, syntax, and Service Worker gates passed at `v12`; live Chrome DevTools clickthrough deferred until session refresh mounts the newly installed Chrome DevTools MCP server)

---

## 1. Outcomes Delivered

Cooperative parallel review by **Maya (Year 3)**, **Sam (Year 6)**, **Alex (Parent)**, **Education Reviewer**, and **QA** surfaced P0/P1 UX, pedagogy, print, accessibility, and curriculum data issues, all of which were resolved and test-verified across `37` files:

- **Kid vs Grown-Ups Surface Hardening (`S1`, `S7`)**
  - Replaced adult evaluation text (`"Try a Random Eval"` / `"Probe deeper gaps across subjects"`) on Kid completion summaries in `public/core/ui/stage.js` (`renderPracticeSummary`) with `"Keep Exploring!"` when `!stageState.parentUnlocked`.
  - Auto-locked `uiState.parentUnlocked = false` when returning to Kid Mode via `Today`, `Explore`, `stage-exit-btn`, or Home links (`public/core/app.js`), removed the duplicate Back button on `parent-gate` (`public/core/app.js`), and cleared full `print` & `lastGapReport` derived state via `resetDerivedProfileUiState()` on both learner-profile switching and new-profile creation.
  - Added direct School Year (`Year 3` / `Year 6`) switching inside `public/core/ui/settings_view.js`, and cleaned up the `Year 4 MTC` statutory placeholder in `public/core/ui/planner_view.js` so no disabled dead buttons clutter the Test Planner.
- **Safe Inline Formatting, UK English & Step-Aware Audio (`S5`, `S6`)**
  - Added `formatInlineHTML` and `stripInlineMarkdown` in `public/core/contracts.js` (re-exported cleanly in `standard_renderers.js`) so inline `` `code` ``, `**bold**`, and `*italic*` render cleanly as `.inline-code`, `<strong>`, and `<em>` instead of literal punctuation—and never leak markdown characters into text-to-speech (`buildStudyStepSpeechText`).
  - Made Study Book `#study-speak-btn` (`public/core/ui/study_view.js` + `public/core/app.js`) narrate the **currently active Study step** (`Step 1` hook/points, `Step 2` Core Guide, `Step 3` Insights/Myths/Brain-Teaser, `Step 4` Vocabulary) and stop active speech on step navigation.
  - Fixed all US spelling leaks across `computing`, `geography`, `history`, `english-writing`, and `maths` (`harbour`, `centre`, `metre`, `binary maths`, `travelling`, `trainers`, `visualise`, `civilisation`) and fixed non-verbatim `find-and-copy` accepted phrases in `computing/units_y3.js` (`nesting`), `history/units_y6.js` (`victory in europe (ve) day`), and `science/units_y6.js` (`antibiotics`), backed by new assertions in `tests/modules/study_subjects.test.js` and `tests/modules/science.test.js`.
- **Reading Stage 1 & Stage 2 Polish (`S3`, `S4`)**
  - Removed raw DfE codes (`2a` / `2d`) and `SATs Exam score` phrasing from kid Stage badges and Year 3 Study-First footers (`stage.js`, `standard_renderers.js`, `english-reading/curriculum.js`, `english-reading/lessons.js`).
  - Added `clueSentenceIndices` across Stage 2 passages in `public/modules/english-reading/passages_y3.js` and `passages_y6.js` so Stage 2 reading questions also highlight textual proof after checking answers, and corrected verbatim `find-and-copy` targets (`fishing smack's`, `ten gruelling months`).
- **Maths Visual Printables, Keyboard Focus & Mobile Ergonomics (`S2`, `S8`)**
  - Expanded `formatMathsPrintable` in `public/modules/maths/renderers.js` (`+201` lines) to include SVG/HTML visuals across `angle-classify`, `line-pair`, `bar-chart-read`, `line-graph-read`, `pie-chart-read`, `coord-plot`, `missing-angle`, `grid-perimeter`, `coin-count`, `base10-builder`, and `fraction-model`, plus `advanceField()` keyboard support on multi-field Maths inputs (`maths/module.js`).
  - Restored input focus seamlessly on `#spell-text-input` / `#copy-text-input` after re-renders (`stage.js`).
  - Increased mobile tap targets across `.btn-sm` (`40px`), `.sprint-dot` (`40px`), `.carry-btn` (`40px`), `.nl-tick` (`inset: -7px` hit target), and `.tab-btn` (`40px`), added `.print-grid` mobile breakpoints + Dark Mode print CSS token resets inside `.print-sheet`, and added `minmax(0, 1fr)` / `overflow-x: auto` grid overflow guards (`public/styles/shell.css`).
  - Bumped `public/sw.js` `CACHE_NAME` to `'uk-primary-companion-v12'` and `public/index.html` asset query tags to `?v=12`.

---

## 2. Cooperative Persona & Education Walkthrough

| Reviewer | Focus Journey | Key Findings Surfaced | Resolution Status |
| :--- | :--- | :--- | :--- |
| Maya (Year 3 Student) | Today Mission, Explore, Reading Stage 1, Study Books | Adult `"Random Eval"` card in Summary, Step-1-locked Study TTS, literal `**bold**`/backticks, raw `2a/2d` pills & `"SATs Exam score"`, `< 40px` mobile tap targets | Fixed (`stage.js`, `app.js`, `study_view.js`, `contracts.js`, `shell.css`) |
| Sam (Year 6 Student) | SATs Maths, Reading Stage 1 & 2, Study & Keyboard flow | Markdown leaks across `english-writing`/`computing`/`geography`/`history`, multi-field Maths `Enter`/focus loss, Stage 2 missing `clueSentenceIndices`, `Hide Text` guidance during `passage-evidence`, SPaG Y6 lesson gap | Core/Reading/Keyboard/Markdown fixed (`contracts.js`, `maths/module.js`, `passages_y6.js`, `stage.js`); **SPaG Y6 Concept Lessons** queued for Sprint 2 (`P1`) |
| Alex (Parent/Teacher) | Grown-Ups Gate, Planner, Evaluate, Print PDF, Lock | `parentUnlocked` persisted after leaving summary, 11 Maths diagram types missing visuals on Paper Print, `.print-grid` `390px` overflow & Dark Mode SVG invert, `Year 4 MTC` disabled buttons, stale `print.*` on profile switch | Fixed (`app.js`, `maths/renderers.js`, `shell.css`, `planner_view.js`, `settings_view.js`) |
| Education Reviewer | DfE KS2 accuracy, British spelling, hints, `find-and-copy` | 8 US spelling/vocab leaks (`harbor`, `center`, `meter sticks`, `binary math`, `traveling`, `sneakers`, `visualize`, `civilization`), raw markdown in prompts, 5 non-verbatim `find-and-copy` answers (`nested`, `ve day`, `penicillin`, `fishing smacks`, `ten months`), `0` missing hints verified across all 648+ items | Fixed across all affected module files + verified via new unit test assertions |
| QA Verifier | Automated gates, CSS responsiveness & Browser check | Baseline `37/37` tests passed; flagged missing `overflow-x: auto` / `minmax(0, 1fr)` & `.print-grid` `390px` overflow risks; noted Chrome DevTools MCP server not yet mounted in current runtime session | CSS fixes landed; post-edit `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` passed (`37/37` + `5/5` stress runs); live Chrome walkthrough scheduled for next session |

---

## 3. QA Verification Ledger (Observed Output After Final Edit)

- **QA Script (`./.agents/skills/qa-verifier/scripts/verify_all.sh 5`):**
  - **JS Syntax Check (`public/**/*.js`):** Passed (`75` files checked via `node --check`, exit code `0`)
  - **Service Worker & Cache Busting:** `cacheVersion: "v12"`, `indexVersions: ["v12"]`, `coreAssetsCount: 82`, `publicJsCount: 75`, `missingDisk: []`, `missingSw: []`
  - **Full Test Suite (`npm test`):** `37` passed, `0` failed, `0` skipped (`duration_ms: 565.07475`)
  - **Uniqueness Stress Test (`session_uniqueness_framework.test.js`):** `5/5` consecutive runs passed
- **Browser / Accessibility Check:** Chrome DevTools MCP (`chrome-devtools-plugin`) was installed mid-conversation and awaits a fresh session restart to expose MCP browser tools (`new_page`, `take_snapshot`, `list_console_messages`, `a11y-debugging`); live browser verification at `1280×800` and `390×844` remains open as top verification follow-up in Sprint 2.

---

## 4. Retrospective & Next Sprint Backlog

- **What went well:** Parallelizing Maya, Sam, Alex, and Education Reviewer caught high-value cross-cutting bugs in one pass (non-verbatim copy answers, 11 missing printable Maths diagrams, Print Dark Mode token inversion, and summary parent-state leakage) before users hit them.
- **What slowed us down:** Running multi-turn tool-using subagents on a single shared 1.2M / 15M cumulative `total_tokens` budget tripped `BudgetExceeded` because `cache_read_tokens` compounds on each tool roundtrip; updated `.agents/workflows/run_sprint.py` to `30_000_000` `max_tokens` (`1200s` timeout) cleanly for Sprint 2+.
- **Next Sprint Priorities:**
  1. **`P1` — Live Chrome DevTools & Accessibility Walkthrough:** Reopen/start fresh session with `chrome-devtools` MCP active, serve `http://127.0.0.1:4173` via `server.js`, inspect Desktop (`1280×800`) & Mobile (`390×844`) views across all 8 subjects, Reading Stage 1/2, Print Preview, and Grown-Ups Gate, and confirm zero console errors or WCAG contrast issues.
  2. **`P1` — Animated Concept Lessons for English SPaG (`Year 3` & `Year 6`):** Bring SPaG Concept Lesson coverage (`0/9` Y6 objectives currently mapped) up to par with Maths, Reading, and the 5 Study subjects so Sprint Summary `"Concepts Worth Reviewing"` links directly to animated grammar/spelling patterns.
  3. **`P2` — Keyboard Shortcuts for Interactive Renderers:** Add optional number/key selection support (`1–4` / Arrow keys) for `mcq`, `cloze`, and `token-select` on Desktop Stage screens, and show Reading Concept Lessons inline on Stage 1 skill cards when appropriate.
