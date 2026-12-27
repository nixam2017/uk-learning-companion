# Sprint 02 Review & Retrospective Report

- **Date:** 2026-12-27
- **Sprint Goal:** Redesign KS2 Computing primers so Year 3 begins warmly from everyday digital basics, unplugged robot sequences, interactive events, and repeat patterns before gentle debugging—benchmarked against **UK DfE KS2 Computing**, **NCCE Teach Computing**, **Barefoot Computing (Unplugged)**, **Code.org & Scratch**, and **BBC Bitesize KS2**—with full UK-aligned parity and Upper-KS2 extension for Year 6.
- **Status:** Complete (All P0/P1/P2 findings resolved and re-verified after final edit)

## 1. Outcomes Delivered

- **Reordered & Expanded Year 3 Computing Ladder (`5` Units / `60` Checks)** ([curriculum.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/curriculum.js), [units_y3.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/units_y3.js)):
  1. `comp_y3_digital_devices` (*Inside Tech: Computers, Inputs & Outputs + Yes/No Branching Trees*)
  2. `comp_y3_algorithms` (*Robot Recipes: Step-by-Step Sequences & Breaking Big Jobs Apart*)
  3. `comp_y3_events_animation` (*Make Things Happen! Events & Stop-Frame Animation*)
  4. `comp_y3_loops` (*Pattern Magic: Repeat Loops & Spot the Bug*)
  5. `comp_y3_systems_safety` (*Wi-Fi Connections, School Printers & Staying Safe Online*)
- **Full Year 6 Parity & Upper-KS2 Extension (`5` Units / `60` Checks)** ([curriculum.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/curriculum.js), [units_y6.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/units_y6.js)):
  1. `comp_y6_data_systems` (*Bits, Pixel Art, Sensors & Spreadsheet Modelling*)
  2. `comp_y6_selection_vars` (*Game Logic: Selection `If / Else` & Variables*)
  3. `comp_y6_debugging_logic` (*Logical Reasoning, Polygon Geometry `360° ÷ sides` & Systematic Debugging*)
  4. `comp_y6_internet_search` (*Internet Packets & Search Engine Ranking*)
  5. `comp_y6_citizenship` (*Digital Privacy, Phishing & Fact-Checking*)
- **Animated Diagrams & 4 Year-Scoped Visual Lessons** ([widgets.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/widgets.js), [lessons.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/lessons.js), [module.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/computing/module.js), [study_engine.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/shared/study_engine.js)):
  - Added 4 new SVGs (`digital_ipo`, `event_triggers`, `binary_pixels`, `debug_trace`) for 10 unique unit visuals; upgraded `debug_trace` to display a dry-run trace table alongside the cooldown fix; softened Y3 SVG labels (`Quarter-Turn Right` instead of `90°`).
  - Expanded Computing lessons from 2 to **4 interactive visual Concept Lessons** (`2` Year 3, `2` Year 6) covering all 10 statutory Computing objectives, and updated `listConceptLessons(yearGroup)` in [study_engine.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/shared/study_engine.js#L374-L385) so Year 3 kids see strictly the 2 Year 3 Computing lessons (and Year 6 sees strictly the 2 Year 6 lessons).
- **QA, Regression Tests & PWA Cache Sync** ([study_subjects.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/modules/study_subjects.test.js), [sw.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/sw.js), [index.html](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/index.html)):
  - Updated Computing unit/objective/topic (`10`) and question (`120`, grand study total `336`) expectations plus added permanent regression assertions for strict year-group lesson scoping (`2` Y3 / `2` Y6) and MCQ answer distribution balance (`A`–`D`), synced with `uk-primary-companion-v13` and `?v=13`.

## 2. Cooperative Persona & Education Walkthrough

| Reviewer | Focus Journey | Initial Review Findings | Final Resolution Status |
| :--- | :--- | :--- | :--- |
| **Maya (Year 3 Student)** | Computing Y3 5-unit sequence, SVGs, lessons, language | Units 1–4 warm & intuitive; Unit 5 (`comp_unit_y3_systems_safety`) still carried old IPO title, repeated Unit 1 hardware/CPU prompts, and adult terms (`IPO cycle`, `bi-directional`, `Ethernet switches`, `LAN`, `embedded systems`, `online grooming`); `widgets.js` (`algo_sequence`, `loop_flow`) & `y3_lp_q08` mentioned `90°`/`360°`; lesson Step 3 reused `algo_sequence` instead of showing a buggy loop. | **Fixed** — Rewrote Y3 Unit 5 around school Wi-Fi, switches, shared printers, central saving, privacy & upstander kindness cleanly for ages 7–8; aligned SVG/Q8 wording to quarter-turns; added a side-by-side Buggy Countdown visual in Lesson 2 Step 3. |
| **Sam (Year 6 Student)** | Upper-KS2 parity, binary/pixels, trace tables, MCQ challenge | Matched 5-unit/60-check depth; **38/40** Y6 MCQs placed answer on `'A'`; `find-and-copy` sat in Tier 3 `Challenge`; `y6_db_q01` option B leaked `(Watch out!)`; `y6_ds_q04` had `Row4-Col3?`; `debug_trace` lacked a row-by-row trace table. | **Fixed** — Rebalanced all 40 Y6 MCQs (`10` A, `10` B, `10` C, `10` D) and `miniCheck` indices (`0:1, 1:2, 2:2`); moved `find-and-copy` cleanly to Tier 2 so Tier 3 Challenge is strictly 4 analytical MCQs per unit; stripped spoilers and upgraded `debug_trace` to a real trace table SVG. |
| **Education Reviewer** | UK DfE NC fidelity, hints, distractors, UK English | Flagged 92.5% Option-A skew across Computing MCQs (`74/80`) + `"Option A"` hint spoilers, naive Y6 distractors (`y6_ds_q11`, `y6_sv_q06`, `y6_is_q05`, `y6_dc_q08`, `y6_dc_q09`), US spellings (`totaling`, `cataloging`, `licenses` noun), `'pelicans crossing'` typo, `y6_ds_q11` Hint 2 (`exponentially`), and `y6_db_q12` Hint 1 (`Abstraction`). | **Fixed** — Rebalanced both Y3 (`10/10/10/10`) and Y6 (`10/10/10/10`) MCQ answers + `lesson.tryIt` option slots; replaced Y6 joke distractors with genuine KS2 misconceptions; fixed British spellings (`totalling`, `cataloguing`, `licences` nouns / `open-licensed` participle) and stripped all hint spoilers. |
| **Product Manager** | Kid boundaries, S1–S5 sign-off & lesson routing | Kid Mode & `COMP_RUNGS` (`Easy` / `Medium` / `Challenge`) stayed jargon-free; **Critical P1 catch:** `study_engine.js` `listConceptLessons('year3')` leaked Year 6 lesson pills onto Year 3 cards and collided on `y3ObjectiveId`. | **Fixed** — Updated `listConceptLessons(yearGroup)` in [study_engine.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/shared/study_engine.js) cleanly across year-specific lessons and removed Y6→Y3 collision overrides in `computing/lessons.js`, verified by regression tests. |

## 3. QA Verification Ledger (Observed Output Only)

- **QA Script (`./.agents/skills/qa-verifier/scripts/verify_all.sh 5` after final edit)**: **PASS**
  - JS syntax (`node --check public/**/*.js`): **`75/75` files passed** cleanly.
  - Unit & integration tests (`npm test`): **`37/37` passed, `0` failed, `0` skipped** (`28` Study Units / `336` questions total across History, Geography, Computing & English Writing; Computing = `10` units / `120` checks).
  - Uniqueness stress runs: **`5/5` passed** (Zero intra-session duplicates across all Core & Study modules and flows).
- **Deep Computing Content & UI Render Check (Node post-final-edit)**: **PASS**
  - Verified **`58` rendered Kid-Mode screens** (`2` Computing topic shelves with strictly `2` year-matched lesson pills & `5` topic cards each + `40` unit Study Book views + `16` lesson views across Year 3 & Year 6) with zero raw `**` markdown leaks, zero adult jargon (`Tier`/`Stratified`/`Print Sheet`), and responsive `max-width:400px` inline SVGs across all 10 units.
  - Verified `bad: []` (0 US spelling slips, 0 hint spoilers, 0 verbatim `find-and-copy` misses, 0 broken `formatPrintable` renders across all `120` Computing questions) and exact balanced MCQ distribution (`Y3: 10 A / 10 B / 10 C / 10 D`; `Y6: 10 A / 10 B / 10 C / 10 D`).
- **Browser / DevTools Status**:
  - Chrome DevTools MCP (`chrome-devtools-plugin`) was not mounted in this conversation's active MCP servers; live interactive Chrome viewport checks (`1280×800` & `390×844`) were therefore not executed directly in Chrome during this sprint. CSS responsive rules (`public/styles/shell.css`) and all 10 SVGs (`viewBox="0 0 380 ..."`, `width="100%"`, `max-width:400px`) were verified structurally.
- **Service Worker & Cache Tag**: `public/sw.js` `CACHE_NAME = 'uk-primary-companion-v13'` (`82` `CORE_ASSETS`, `75` `public/**/*.js`, `missingDisk: []`, `missingSw: []`) matching `public/index.html` `?v=13`.

## 4. Retrospective & Next Sprint Backlog

- **What went well**: Benchmarking explicitly against Barefoot Unplugged, NCCE Teach Computing, Code.org, and BBC Bitesize reshaped Year 3 into an inviting progression while giving Year 6 genuine computer-science depth (`Bits/Pixels -> If/Else & Variables -> Dry-Run Trace Tables & 360° Geometry -> Packets & Search -> Phishing & Source Evaluation`). Having Maya, Sam, Education Reviewer, and PM inspect the build in parallel caught high-impact flaws (92.5% Option-A skew, Y3 Unit 5 jargon overlap, and Year-3/Year-6 Concept Lesson leakage) that schema tests alone missed.
- **What slowed us down**: Leaving Option `'A'` as default during rapid question drafting created repetitive manual-rebalancing churn afterward; adding balanced option-distribution assertions inside [study_subjects.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/modules/study_subjects.test.js) prevents recurrence.
- **Next Sprint Priorities (`P1` / `P2`)**:
  - **P1:** Verify live rendered layouts at desktop (`1280×800`) and mobile (`390×844`) inside Chrome DevTools once Chrome DevTools MCP connects (or on GitHub Pages deployment).
  - **P2:** Expand Option-A balance regression checks and replace joke distractors across the remaining older Study subjects (`history`, `geography`, `english-writing`, `science`).
  - **P2:** Add dedicated Year 3 and Year 6 animated Concept Lessons for English SPaG (carried forward from Sprint 1).
