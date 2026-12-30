# Sprint 05 Review & Retrospective Report

- **Date:** 2026-12-30
- **PI:** PI-01 (Sprint 1 of 4)
- **Sprint Goal:** Close Year 3 Maths statutory sub-topic gaps (`Roman numerals`, `tenths`, `24-hr/AM-PM/duration/calendar`, `money change & £/p`, `pictograms & tally tables`, `3D shapes`, `horizontal/vertical lines`), add Visual Guides, and fix `lesson_view.js` chip backtick rendering.
- **Status:** Completed & Verified (`v20`)

## 1. Outcomes Delivered

- Fixed [lesson_view.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/core/ui/lesson_view.js#L179) so `More [Subject] Guides` buttons render `formatInlineHTML(l.shortLabel || l.title)` instead of escaping raw backticks.
- Extended [renderers.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/maths/renderers.js) & [module.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/maths/module.js) with generic direct-tap `choice-mcq` (with optional `svgHTML`/`htmlVisual` & printable formatting), `customSvgHTML` support on `analog-clock`, float tolerance (`1e-6`), and optional `.` decimal button (`allowDecimal`).
- Created [widgets_extra.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/maths/widgets_extra.js) (shared Y3/Y6 SVG library) and [year3_extra.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/public/modules/maths/year3_extra.js).
- Added **3 clean Year 3 topics** (`y3_roman_tenths`, `y3_time24_change`, `y3_shapes3d_data`), **7 statutory objectives**, and **3 animated Visual Guides** (`lesson_y3_roman_tenths`, `lesson_y3_roman_24h_money`, `lesson_y3_tenths_pictograms_3d`) keeping all original Year 3 manipulative routes intact.
- Added [maths_pi01.test.js](file:///Users/nsamuel/Downloads/Study%20Worksheets/tests/modules/maths_pi01.test.js) and bumped `sw.js` + `index.html` to `v20`.

## 2. QA Verification Ledger (Observed Output)

- **Script**: `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` → **exit `0`**
- **JS Syntax Check**: `PASS: All public JS files parsed cleanly.`
- **SW & Cache Check**: `{"cacheVersion":"v20","indexVersions":["v20"],"coreAssetsCount":90,"publicJsCount":83,"missingDisk":[],"missingSw":[]}`
- **Tests**: `tests 54`, `pass 54`, `fail 0`, `duration_ms 1007.80825`
- **Stress Runs**: `stress run 1/5` .. `5/5: PASS`
- **Browser / DOM**: Not executed (Chrome DevTools MCP not mounted in this environment).

## 3. Retrospective

- Keeping new Year 3 sub-topics in dedicated `YEAR3_CATALOG` topics (rather than randomly injecting them inside existing `geomstats`/`placevalue`/`timemoney` generators) preserved deterministic manipulative routes and made every gap directly selectable in `Explore` and `Visual Guides`.
- Caught and resolved 3 stale `topic` fields in `year3_extra.js` and updated `tests/modules/maths.test.js` topic count guards to `>=`.
