# Program Increment PI-01 Plan — Curriculum Depth & SATs Readiness

- **Date:** 2026-12-30
- **PI Goal:** Close all statutory Year 3 & Year 6 Maths gaps (Priority 1) and expand / complete KS2 English SPaG pools & missing SATs/IXL G&P skills (Priority 2) across 4 disciplined Agile sprints (`Sprint 05` – `Sprint 08`), keeping zero-build native ESM, `SubjectModule v1.0`, British English, Visual Guide 100% topic coverage, and `verify_all.sh 5` green at every sprint boundary.
- **Target Learners:** Year 3 (Lower KS2, Age 7–8), Year 6 (Upper KS2 SATs, Age 10–11), & Parent/Teacher Workbench

## Sprint Roadmap

| Sprint | Title | Priority | Target Cache | Core Deliverable |
| :--- | :--- | :--- | :--- | :--- |
| **Sprint 05** | Year 3 Maths Statutory Gaps & Chip Fix | Priority 1 (LKS2) | `v20` | `year3_extra.js` (Roman numerals, 24-hr/AM-PM/duration/calendar, money change & £/p, pictograms & tally tables, tenths, 3D shapes, horizontal/vertical lines), SVG widgets, Visual Guides, `lesson_view.js` `formatInlineHTML` fix |
| **Sprint 06** | Year 6 Maths Statutory SATs Gaps | Priority 1 (UKS2) | `v21` | `year6_extra.js` (primes/factors/multiples, 3dp decimals & ×/÷ 10/100/1000, FDP conversions, ratio scale factors, miles↔km, parallelograms, circle parts, vertically opposite/360° angles, 3D nets), SVG widgets, Visual Guides |
| **Sprint 07** | SPaG Pool Expansion | Priority 2 (Depth) | `v22` | `grammar_extra.js` expanding every thin Y3 & Y6 grammar/punctuation pool (`speech_marks`, `conjunctions`, `prepositions`, `apostrophes`, `colons_semicolons`, `hyphens_parenthesis`, `passive_subjunctive`, `relative_subordinate`, `modal_determiners`) to **≥ 30 unique items each** |
| **Sprint 08** | Missing KS2 SATs & IXL G&P Objectives + PI Closeout | Priority 2 (Breadth) | `v23` | `grammar_sats_skills.js` adding Y3 (`sentence_types`, `irregulars`) & Y6 (`synonyms_antonyms`, `subject_object`, `formal_register_tags`, `bullets_ellipsis`, `greek_latin_roots`, `cohesion_adverbials`), Visual Guides, full `education-reviewer` audit & `pi-01-report.md` |

## Cross-Sprint Guardrails (Non-Negotiable)

1. **Zero-Build Native ESM & Offline PWA**: Every new file under `public/` is registered in `public/sw.js` `CORE_ASSETS`, `CACHE_NAME` bumped, and `public/index.html` `?v=N` kept in sync.
2. **Kid Mode Option 1 UX**: Top navigation remains strictly **`Today`**, **`Explore`**, **`Grown-Ups`**.
3. **100% Visual Guides Coverage**: Every new topic added in Sprints 05–08 ships with a `>= 3`-step animated Visual Guide and `tryIt` interactive check (`tests/core/guides.test.js` passes).
4. **Pedagogical Fidelity (`education-reviewer`)**: Strict British English (`colour`, `metre`, `litre`, `£`/`p`), `3` progressive hints per question (Hint 1 never reveals the final answer verbatim), zero raw markdown leaking to kid-visible UI, `>= 12` distinct items per `(objectiveId, tier)` / `(topicId, rung)`.
5. **Evidence-Based QA**: Every sprint completes with `verify_all.sh 5` exit `0` and its own `sprint-NN-report.md`.
