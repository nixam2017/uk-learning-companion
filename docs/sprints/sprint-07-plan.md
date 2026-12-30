# Sprint 07 Plan — SPaG Grammar & Punctuation Pool Expansion

- **Date:** 2026-12-30
- **PI:** PI-01 (Sprint 3 of 4)
- **Sprint Goal:** Expand every thin Year 3 & Year 6 Grammar/Punctuation template bank in `english-spag` to **≥ 30 unique items per objective** via `public/modules/english-spag/grammar_extra.js`, eliminating repeat fatigue across multi-session practice.
- **Target Learners:** Year 3 (Age 7–8) & Year 6 KS2 SATs (Age 10–11)

## Scope & Stories

| Story ID | Owner | Target Objectives | Old Pool → New Target |
| :--- | :--- | :--- | :--- |
| S7.1 | Educator / Developer | Y3 `conjunctions`, `prepositions`, `present_perfect`, `speech_marks`, `apostrophes` | `12–20` → **`>= 30` each** |
| S7.2 | Educator / Developer | Y6 `modal_determiners`, `relative_subordinate`, `passive_subjunctive`, `colons_semicolons`, `hyphens_parenthesis` | `10–18` → **`>= 30` each** |
| S7.3 | Developer / QA | Merge into `generators.js`, register in `sw.js` (`v22`) & `index.html` (`?v=22`), add pool-depth assertions in `tests/modules/english_spag_pi01.test.js`, run `verify_all.sh 5` | Exit `0`, 0 hint/British English/markdown defects |
