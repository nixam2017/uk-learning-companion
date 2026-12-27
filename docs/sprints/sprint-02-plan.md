# Sprint 2 Plan

- **Date:** 2026-12-27
- **Sprint Goal:** Redesign KS2 Computing primers so Year 3 begins playfully from concrete digital basics, unplugged sequences, events, and patterns before gentle debugging—benchmarked against Barefoot Computing, NCCE Teach Computing, Code.org, and BBC Bitesize—with full UK-aligned parity and Upper-KS2 extension for Year 6.
- **Target Learners:** Year 3 (Age 7–8), Year 6 (Age 10–11), & Parent/Teacher Workbench

## External Benchmark Alignment

| Benchmark | Core Pedagogical Pattern | How Sprint 2 Applies It |
| :--- | :--- | :--- |
| **NCCE Teach Computing** | Spiral progression across Computing Systems & Networks, Creating Media, Data/Information, and Programming (`Inputs -> Process -> Outputs`, `Branching Databases`, `Sequencing -> Events -> Loops -> Selection & Variables -> Physical Sensing & Data`) | Expands Computing from `3 + 3 = 6` units to a full **5 + 5 = 10 unit ladder (`120` checks)** matching Science depth and full KS2 statutory breadth |
| **Barefoot Computing (Unplugged)** | Concrete screen-free play (*Human Robot*, *Jam Sandwich Instructions*, *Crazy Character Algorithms*) BEFORE debugging syntax | Moves debugging later (`Unit 4`) after Year 3 builds intuitive mental models of devices (`Unit 1`), exact step order (`Unit 2`), and interactive events (`Unit 3`) |
| **Code.org & Scratch** | Predict -> Run -> Spot Pattern -> Debug in joyful bite-sized steps (`When Clicked`, `Repeat 4` dances/shapes) | Adds visual SVG blocks (`digital_ipo`, `event_triggers`, `binary_pixels`, `debug_trace`) and a dedicated Year 3 Concept Lesson |
| **BBC Bitesize KS2** | Everyday real-world hooks, clear vocabulary, zero intimidating academic jargon | Rewrites Year 3 hooks/glossary/prompts in warm, relatable everyday scenarios (pelican crossings, story flipbooks, clapping dances) |

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S1 | Product Manager / Education Reviewer | **Reorder & Expand Year 3 Computing Into a Playful 5-Unit Primer Ladder** (`curriculum.js`, `units_y3.js`): Start with concrete digital foundations before debugging. | Year 3 Computing lists 5 clear sequential units (`60` questions total): `1. Inside Everyday Tech (Computers, Inputs & Outputs + Branching Trees)`, `2. Robot Recipes (Step-by-Step Sequences)`, `3. Make Things Happen! (Events & Stop-Frame Animation)`, `4. Pattern Magic (Repeat Loops & Gentle Bug Spotter)`, `5. Connected Tech & Staying Safe`. Unit 1 & 2 avoid complex debugging jargon and start with joyful real-world examples. |
| S2 | Education Reviewer / Developer | **Year 6 UK Parity & Upper-KS2 Extension (`5` units / `60` questions)** (`curriculum.js`, `units_y6.js`): Match Year 3's breadth and deepen KS2 logic & data concepts. | Year 6 lists 5 aligned units: `1. Binary Bits, Pixel Art, Sensors & Data Systems`, `2. Game Logic: Conditions (If / Else) & Live Variables`, `3. Logical Reasoning, Efficiency & Debugging Complex Code`, `4. Internet Packets, Networks & Search Ranking`, `5. Digital Privacy, Phishing & Fact-Checking`. Every unit includes rich Step 1–4 Study Book content (`hook`, `takeaways`, `deepDive >= 3`, `didYouKnow >= 2`, `myths >= 2`, `miniCheck`, `glossary >= 4`) and 12 deduplicated checks. |
| S3 | Developer / Education Reviewer | **Custom Computing Visual Diagrams & Animated Step-by-Step Lessons** (`widgets.js`, `lessons.js`): Add visual models matching the new Y3 primers and Y6 data/debugging concepts. | `widgets.js` renders crisp SVGs for `digital_ipo`, `event_triggers`, `binary_pixels`, and `debug_trace` alongside existing SVGs (`algo_sequence`, `loop_flow`, `hardware_network`, `selection_variable`, `internet_packets`, `safety_shield`). `lessons.js` expands to 4 interactive visual lessons (`2` Y3-tailored, `2` Y6-tailored) covering all `10` Computing objectives with working interactive Try-It checks. |
| S4 | Student Testers (Maya Y3 & Sam Y6) | **Cooperative Persona & UK Pedagogy Audit** (`student-usability-tester`, `education-reviewer`): Walk both Year 3 and Year 6 Computing journeys via live workflow review. | Maya (Y3) confirms Unit 1 feels approachable, fun, and bug-free without scary coding jargon; Sam (Y6) confirms data/pixel bits, sensors, complex debugging, and lessons feel genuinely challenging without condescension; Education Reviewer confirms 100% British English, verbatim `find-and-copy` answers, and `3` progressive non-spoiling hints across all `120` questions. |
| S5 | QA Verifier / Developer | **Tests, PWA Cache Sync & Release Gate** (`tests/modules/study_subjects.test.js`, `tests/core/session_uniqueness_framework.test.js`, `public/sw.js`, `public/index.html`): Validate contracts, uniqueness, syntax, and cache version. | All `10` Computing units / `120` checks pass contract, checkSubmission, `>= 12` unique items/objective, US-spelling checks, `npm test`, `node --check`, and `public/sw.js` (`v13`) / `public/index.html` (`?v=13`) parity inside `./.agents/skills/qa-verifier/scripts/verify_all.sh 5`. Sprint Report saved to `docs/sprints/sprint-02-report.md`. |

## Curriculum & Pedagogy Scope

- **Module:** `public/modules/computing/` (`curriculum.js`, `widgets.js`, `lessons.js`, `units_y3.js`, `units_y6.js`, `module.js`)
- **Statutory Objectives (`10` objectives across Y3 & Y6):**
  - **Year 3 (`5`):** `digital_devices` (Systems/Inputs/Outputs & Branching Data), `algorithms` (Sequence/Robot Recipes), `events_animation` (Events & Stop-Frame Media), `loops` (Repeat Loops & Mild Debugging), `systems_safety` (Networks & E-Safety)
  - **Year 6 (`5`):** `data_systems` (Binary/Pixels/Sensors/Spreadsheets), `selection_vars` (If/Else & Variables), `debugging_logic` (Logical Reasoning, Efficiency & Complex Bugs), `internet_search` (Internet vs Web, Packets & Search Ranking), `digital_literacy` (Privacy, Phishing & Fact-Checking)

## Roles Participating

- **Product Manager (`product-manager`)**: Gentle Year 3 progression & parity framing
- **Education Reviewer (`education-reviewer`)**: UK NC KS2, Barefoot/NCCE/BBC alignment, hints & British spelling
- **Student & Parent Personas (`student-usability-tester`)**: Maya (Y3), Sam (Y6), Alex (Parent)
- **Developer (`developer`)**: Implementation, SVG diagrams, lessons, tests, SW cache sync
- **QA (`qa-verifier`)**: Automated verification script & workflow audit gate

## Definition of Done

- All 10 Computing units (`120` items) pass `study_subjects.test.js` and 5× `session_uniqueness_framework.test.js` runs with zero duplicates.
- Parallel cooperative review (`Maya Y3`, `Sam Y6`, `Education Reviewer`, `QA`) completed after implementation and any P0/P1 findings fixed before closing.
- `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` passes cleanly at `v13` and Sprint Report recorded in `docs/sprints/sprint-02-report.md`.
