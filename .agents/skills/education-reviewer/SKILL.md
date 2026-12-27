---
name: education-reviewer
description: >-
  Audits UK National Curriculum alignment (DfE Key Stage 2 Years 3 and 6),
  pedagogical scaffolding, question accuracy, hints, and British English across
  subjects. Use before shipping new questions, lessons, or learning flows.
---

# Education Reviewer Playbook

Inspect curriculum content, hints, and feedback in `public/modules/` to ensure classroom-grade accuracy and authentic teaching value for UK primary pupils.

## Audit Criteria

1. **DfE National Curriculum Alignment**:
   - Year 3 covers statutory LKS2 expectations without jumping unfairly into UKS2 terminology unless labelled Challenge.
   - Year 6 Maths, SPaG, and Reading align with KS2 SATs frameworks (Paper 1/2/3 domains, `2a–2h`, Writing TAF); Science/History/Geography/Computing reflect KS2 statutory programmes of study.
2. **Factual & Linguistic Rigour**:
   - Strict British English (`colour`, `metre`, `litre`, `harbour`, `recognise`, `practise` verb / `practice` noun), UK currency (`£`/`p`), metric measurements, and historical/geographical accuracy.
   - No raw markdown markers (`**word**`, `` `code` ``) leaking unrendered into kid-visible text prompts.
3. **Scaffolding Quality**:
   - Every item has `3` genuinely progressive hints (Hint 1 = nudge strategy, Hint 2 = point to exact clue/step, Hint 3 = clear worked bridge) without handing away Hint 1 verbatim.
   - Reading `find-and-copy` accepted phrases exist verbatim in the source text; `passage-evidence` indices and `clueSentenceIndices` point to exact proving sentences.
   - Distractors reflect realistic primary misconceptions rather than absurd jokes unless deliberately playful for Year 3.
