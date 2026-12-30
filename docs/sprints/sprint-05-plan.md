# Sprint 05 Plan — Year 3 Maths Statutory Gaps & Guide Chip Fix

- **Date:** 2026-12-30
- **PI:** PI-01 (Sprint 1 of 4)
- **Sprint Goal:** Close all identified DfE / IXL UK Year 3 Maths sub-topic gaps (`Roman numerals`, `24-hr / AM-PM / duration / calendar`, `money change & £/p`, `pictograms & tally tables`, `tenths`, `3D shape properties`, `horizontal & vertical lines`) with SVG manipulatives, Visual Guides, and unit tests, plus fix the `lesson_view.js` chip markdown escaping catch.
- **Target Learners:** Year 3 (Age 7–8) & Parent/Teacher Workbench

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S5.1 | Developer | Fix `More [Subject] Guides` chip label in `public/core/ui/lesson_view.js` | Uses `formatInlineHTML(l.shortLabel || l.title)` so backticks never leak |
| S5.2 | Developer / Educator | Add reusable `choice-mcq` & `decimal-input` support in `maths/renderers.js` & `maths/module.js` | Direct-tap MCQ with optional `svgHTML` + printable support; decimal helper keypad `.` cleanly contained in Maths module |
| S5.3 | Developer / Educator | Add `public/modules/maths/year3_extra.js` + SVG helpers in `widgets_extra.js` | Generates unique questions with `3` progressive hints for: Roman numerals (`I–XII`, `I–C`), 24-hour/AM-PM/durations/calendar, money change (`£1/£2/£5/£10`) & `£`/`p` conversion, pictograms & tally tables, tenths, 3D shapes (faces/edges/vertices), horizontal/vertical lines |
| S5.4 | Developer / Educator | Wire new Y3 objectives/patterns into `curriculum.js`, `year3.js`, `extra_lessons.js` | All new topics/objectives registered, Visual Guides added (`>= 3` steps + `tryIt`), `sw.js` `v20` & `index.html` `?v=20` synced |
| S5.5 | QA | Add Year 3 gap tests & run `verify_all.sh 5` | All tests pass, `5/5` uniqueness stress runs pass, 0 British English / hint issues |

## Curriculum & Pedagogy Scope

- Modules touched: `maths` (`year3_extra.js`, `widgets_extra.js`, `year3.js`, `curriculum.js`, `module.js`, `renderers.js`, `extra_lessons.js`), `core/ui/lesson_view.js` (1-line fix).
- DfE KS2 Content Domains (Year 3 Statutory): Number & Place Value (Roman numerals to XII / C, tenths), Measurement (`24-hr`, AM/PM, duration, calendar, money change), Geometry (horizontal/vertical lines, 3D shapes), Statistics (pictograms & tally tables).

## Definition of Done

- `verify_all.sh 5` exits `0` (`node --check`, `sw.js` `v20`, `npm test`, `5/5` stress runs).
- Automated `education-reviewer` checks report `0` hint/spelling/markdown defects across sampled new items.
- Sprint report written to `docs/sprints/sprint-05-report.md`.
