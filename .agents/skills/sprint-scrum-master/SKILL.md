---
name: sprint-scrum-master
description: >-
  Coordinates cooperative Agile sprints across Product Manager, Education Reviewer,
  Student Usability Personas, Developer, and QA roles. Use when starting, planning,
  running, or reporting on a development or audit sprint.
---

# Sprint Scrum Master

Run every sprint cleanly through structured artifacts under `docs/sprints/` so all roles collaborate around explicit shared goals and measurable outcomes.

## Sprint Lifecycle

1. **Identify Sprint Number**: Check `docs/sprints/` to select the next sequential sprint (`sprint-01`, `sprint-02`, ...).
2. **Sprint Planning (`docs/sprints/sprint-NN-plan.md`)**:
   - Have `product-manager` and `education-reviewer` draft the Sprint Goal, prioritized user stories, DfE KS2 scope, and clear Definition of Done using [sprint-plan-template.md](./resources/sprint-plan-template.md).
3. **Coordinated Execution**:
   - Dispatch implementation via `developer` and concurrent user/curriculum/QA validation via `student-usability-tester`, `education-reviewer`, and `qa-verifier` (orchestrated via `.agents/workflows/run_sprint.py` or `/teamwork`).
   - Log triage defects back to `developer` and require re-verification from the reporting role.
4. **Sprint Review & Report (`docs/sprints/sprint-NN-report.md`)**:
   - Synthesize actual outcomes, persona walkthrough scores, live verification outputs (never guessed counts), and next-sprint backlog using [sprint-report-template.md](./resources/sprint-report-template.md).
