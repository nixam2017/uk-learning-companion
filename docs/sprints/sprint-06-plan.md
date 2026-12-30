# Sprint 06 Plan — Year 6 Maths Statutory SATs Gaps

- **Date:** 2026-12-30
- **PI:** PI-01 (Sprint 2 of 4)
- **Sprint Goal:** Close all identified DfE / IXL UK Year 6 Maths SATs sub-topic gaps (`primes/common factors/common multiples`, `3 decimal places & ×/÷ 10/100/1000`, `FDP equivalence chains`, `ratio scale factors`, `miles ↔ km`, `area of parallelograms`, `parts of a circle`, `vertically opposite & 360° angles`, `nets of 3D shapes`) across 3 clean new Year 6 topics with SVG manipulatives and Visual Guides.
- **Target Learners:** Year 6 KS2 SATs (Age 10–11) & Parent/Teacher Workbench

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S6.1 | Developer / Educator | Create `public/modules/maths/year6_extra.js` reusing `widgets_extra.js` | Covers all 9 Y6 statutory gap sub-skills with `3` progressive hints, realistic misconceptions (e.g. slant height distractor on parallelograms, `r` vs `d` confusion), and UK metric/imperial conventions (`5 miles ≈ 8 km`) |
| S6.2 | Developer | Add 3 dedicated Year 6 topics & 9 objectives (`y6_factors_decimals`, `y6_ratio_imperial`, `y6_circles_nets_angles`) | Zero impact on original 7 `y6_*` topics; every `(objectiveId, tier)` yields `>= 10` distinct items |
| S6.3 | Educator / Developer | Add 3 animated Visual Guides in `extra_lessons.js` | Each guide has `>= 3` steps + interactive `tryIt` check; `guides.test.js` passes 100% |
| S6.4 | QA | Extend `tests/modules/maths_pi01.test.js`, bump `sw.js` & `index.html` to `v21`, run `verify_all.sh 5` | Exit `0`, `5/5` stress runs PASS |
