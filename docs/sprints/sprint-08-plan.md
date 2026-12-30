# Sprint 08 Plan — Missing KS2 SATs & IXL G&P Objectives + PI Closeout

- **Date:** 2026-12-30
- **PI:** PI-01 (Sprint 4 of 4)
- **Sprint Goal:** Add the remaining high-value KS2 SATs & IXL UK G&P objectives (`sentence types`, `irregular plurals/verbs`, `synonyms & antonyms`, `Greek & Latin roots`, `subject & object`, `formal/informal register & question tags`, `bullet points & ellipsis`, `cohesive adverbials`) with Visual Guides, then run final `education-reviewer` audit & `PI-01` closeout report.
- **Target Learners:** Year 3 (Age 7–8) & Year 6 KS2 SATs (Age 10–11)

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S8.1 | Educator / Developer | Create `public/modules/english-spag/grammar_sats_skills.js` | `14–16` distinct items per new objective, `3` progressive hints, strict British English |
| S8.2 | Developer | Add 3 new SPaG topics (`spag_y3_sentences_morph`, `spag_y6_vocab_roots`, `spag_y6_sats_style`) & 8 objectives in `curriculum.js` | Every `(objectiveId, tier)` passes `Flow 1–6` uniqueness checks |
| S8.3 | Educator / Developer | Add 3 matching Visual Guides in `english-spag/lessons.js` | `>= 3` steps + interactive `tryIt` each; 100% `guides.test.js` coverage |
| S8.4 | QA / Educator | Run full `education-reviewer` question audit across **all** modules + `verify_all.sh 5` + `pre_stop_guard.mjs` + write `sprint-08-report.md` & `pi-01-report.md` | Exit `0`, `0` defects, `v23` parity |
