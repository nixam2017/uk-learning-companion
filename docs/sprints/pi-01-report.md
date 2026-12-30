# Program Increment PI-01 Closeout Report

- **Date:** 2026-12-30
- **PI Scope:** Priority 1 (Year 3 & Year 6 Maths Statutory Gaps) + Priority 2 (SPaG Pool Expansion & Missing KS2 SATs/IXL G&P Objectives)
- **Sprints Completed:** 4 / 4 (`Sprint 05`, `Sprint 06`, `Sprint 07`, `Sprint 08`)
- **Final Release Tag:** `uk-primary-companion-v23`

## Before vs After Metrics (Observed)

| Metric | Pre-PI (`v19`) | Post-PI (`v23`) | Change |
| :--- | ---: | ---: | ---: |
| Maths topics (`Y3` + `Y6`) | `14` (`7` + `7`) | **`20`** (`10` + `10`) | `+6` |
| Maths objectives | `40` (`19` + `21`) | **`56`** (`26` + `30`) | `+16` |
| English SPaG topics (`Y3` + `Y6`) | `10` (`5` + `5`) | **`13`** (`6` + `7`) | `+3` |
| English SPaG objectives | `20` (`11` + `9`) | **`28`** (`13` + `15`) | `+8` |
| English SPaG total candidate pool | `~544` (312 spelling + 232 G&P) | **`1,791`** | `+1,247` |
| Existing SPaG G&P min pool per objective | `10` | **`>= 32`** (up to `38`) | `> 3×` |
| Unique animated Visual Guides (all 8 modules) | `73` | **`82`** (100% topic coverage) | `+9` |
| `public/sw.js` `CORE_ASSETS` / `public/**/*.js` | `88` / `81` | **`93` / `86`** (`0` missing) | `+5` files |
| Automated test suite (`npm test`) | `52 / 52` | **`57 / 57`** | `+5` suites |

## Sprint Artifacts

- [pi-01-plan.md](./pi-01-plan.md)
- [sprint-05-plan.md](./sprint-05-plan.md) · [sprint-05-report.md](./sprint-05-report.md)
- [sprint-06-plan.md](./sprint-06-plan.md) · [sprint-06-report.md](./sprint-06-report.md)
- [sprint-07-plan.md](./sprint-07-plan.md) · [sprint-07-report.md](./sprint-07-report.md)
- [sprint-08-plan.md](./sprint-08-plan.md) · [sprint-08-report.md](./sprint-08-report.md)

## Final Verification

- `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` → **exit `0`** (`57/57` tests pass, `5/5` uniqueness stress runs pass, `v23` SW/HTML parity confirmed)
- `pre_stop_guard.mjs` → `{}` (exit `0`)
- Educator audit (`education-reviewer`): `0` hint-count errors, `0` Hint 1 spoils, `0` US spellings, `0` runtime throws across `528` sampled objective questions; `MCQ` answer letters evenly distributed (`{"A":48,"B":48,"C":44,"D":42}`); `letterDrift: 0`.
  *(Note: automated prompt scan flagged `52` inline-markdown spans in pre-existing Study subjects, whose stage renderer parses them via `formatInlineHTML`; `lesson_view.js` chip rendering was fixed in Sprint 05.)*
- Live Chrome DevTools viewport audit (`1280×800` / `390×844`) was **not run** in this environment (MCP not mounted).

## Suggested Next PI (`PI-02`)

1. **Priority 3 — Reading Depth:** Grow Reading passages from `6 → 12` per year (myths, playscript, diary, newspaper, persuasive leaflet, paired-text `2h` comparison) plus fact/opinion & true/false grid items.
2. **Priority 4 — Y4/Y5 Bridge Pack:** Add optional gap-fill bridge (`6×, 7×, 9×, 11×, 12×` MTC, decimal tenths/hundredths, fronted adverbials, plural possession, Y4/Y5 Science units).
3. **Priority 5 — Foundation Enrichment:** Grow Study-unit quizzes from `12 → 24+` items, add History timeline ordering, Geography European region + interactive OS grid-click, Science chart/table enquiry, and Writing Y6 TAF self-check rubrics.
