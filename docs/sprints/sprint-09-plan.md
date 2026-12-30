# Sprint 09 Plan — Reading Passage Expansion (`6 → 12` per Year)

- **Date:** 2026-12-30
- **PI:** PI-02 (Sprint 1 of 4)
- **Sprint Goal:** Double English Reading passages from `6 → 12` per year (`+12` passages, `+144` questions → **`24` passages / `288` questions total**) adding Myth/Legend, Playscript, Diary Entry, Newspaper Report, Persuasive Leaflet, and Paired-Text `2h` Comparison genres, plus fact/opinion and true/false checks.
- **Target Learners:** Year 3 (Age 7–8) & Year 6 KS2 SATs (Age 10–11)

## Scope & Stories

| Story ID | Owner | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| S9.1 | Educator / Developer | Create `public/modules/english-reading/passages_y3_extra.js` | `6` rich Y3 passages × `12` Qs (`72` Qs) covering Myth, Playscript, Diary, Newspaper, Persuasive Leaflet, and Paired-Text `2h` Comparison; every `find-and-copy` verbatim, valid `clueSentenceIndices`, `3` progressive hints |
| S9.2 | Educator / Developer | Create `public/modules/english-reading/passages_y6_extra.js` | `6` rich SATs-grade Y6 passages × `12` Qs (`72` Qs) across the same 6 missing genres + Fact/Opinion & True/False items |
| S9.3 | Developer / QA | Merge into `passages_y3.js` & `passages_y6.js`, register in `sw.js` (`v24`) & `index.html` (`?v=24`), update `english_reading.test.js` (`24` passages / `288` Qs), run `verify_all.sh 5` | Exit `0`, `0` verbatim/clue/British English defects |
