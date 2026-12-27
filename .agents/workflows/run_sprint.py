"""
Cooperative Agile Sprint Workflow for the UK Primary Learning Companion.
Orchestrates: Sprint Planning -> Parallel Persona/Ed/QA Audit -> Developer Polish -> Final QA & Sprint Report.
"""

from datetime import date
import os

sprint_num = int(args.get("sprintNumber", 1))
sprint_tag = f"sprint-{sprint_num:02d}"
sprint_goal = args.get(
    "goal",
    "End-to-end UX, pedagogy, and quality polish audit across Kid Today/Explore, Reading Stage 1 & 2, Study Subjects, and Grown-Ups Workbench",
)
apply_fixes = bool(args.get("applyFixes", True))
reuse_plan = bool(args.get("reuseExistingPlan", True))
today_iso = date.today().isoformat()
plan_rel = f"docs/sprints/{sprint_tag}-plan.md"
plan_abs = os.path.join(WORKSPACES[0], plan_rel) if WORKSPACES else plan_rel


async def run_sprint(scope):
    phase("1. Sprint Planning (PM + Education Reviewer + Scrum Master)")
    if reuse_plan and os.path.exists(plan_abs):
        with open(plan_abs, "r", encoding="utf-8") as fh:
            plan_excerpt = fh.read()[:3500]
        plan_md = f"Reused existing {plan_rel} ({len(plan_excerpt)} chars previewed)."
        log("Sprint Plan (reused):", plan_rel)
    else:
        plan_md = await agent(
            f"""Read `.agents/skills/sprint-scrum-master/SKILL.md`, `.agents/skills/sprint-scrum-master/resources/sprint-plan-template.md`, `.agents/skills/product-manager/SKILL.md`, and `.agents/skills/education-reviewer/SKILL.md`.
Then write `{plan_rel}` for Sprint {sprint_num} (Date: {today_iso}) with Goal: "{sprint_goal}".
Keep stories concrete and concise against this codebase. Return a 3-sentence summary.""",
            role="Product Manager & Scrum Lead",
            schema={"type": "string"},
            model="flash",
        )
        log("Sprint Plan:", plan_md)

    phase("2. Parallel Cooperative Audit (Students, Parent, Education & QA)")
    audit_tasks = [
        {
            "role": "Maya (Year 3 Student Tester)",
            "prompt": f"""Follow `.agents/skills/student-usability-tester/SKILL.md` and `.agents/skills/student-usability-tester/references/y3_maya.md`.
Read `{plan_rel}` cleanly, then audit Year 3 flows (`home.js`, `explore_view.js`, `study_view.js`, `stage.js`, `shell.css`) via targeted reads/Node render checks (plus Chrome DevTools on `http://127.0.0.1:4173` if browser MCP tools exist).
Focus on: adult jargon on kid screens (e.g., `renderPracticeSummary` when `!parentUnlocked`), study read-aloud step sync (`#study-speak-btn`), raw markdown, and 390px phone ergonomics. Do NOT edit files. Return <= 8 concise bullets with exact file/line refs.""",
        },
        {
            "role": "Sam (Year 6 Student Tester)",
            "prompt": f"""Follow `.agents/skills/student-usability-tester/SKILL.md` and `.agents/skills/student-usability-tester/references/y6_sam.md`.
Audit Year 6 SATs & Study flows via targeted `grep` / `node` checks over generated output across all 8 modules (`**bold**` or backtick markdown leaks, missing keyboard/Enter flows, Reading Stage 1 & 2, Study step audio). Do NOT edit files. Return <= 8 concise bullets naming exact offending modules/files and counts.""",
        },
        {
            "role": "Alex (Parent Usability Tester)",
            "prompt": f"""Follow `.agents/skills/student-usability-tester/SKILL.md` and `.agents/skills/student-usability-tester/references/parent_alex.md`.
Trace Grown-Ups multiplication gate (`parent_view.js`), `app.js` routing, `planner_view.js`, `evaluate_view.js`, `print_view.js` (including `.print-grid` narrow viewport & inline `<svg>`), `settings_view.js`, and `Lock & Kid Mode`. Do NOT edit files. Return <= 8 concise bullets with exact file/line refs.""",
        },
        {
            "role": "Education Reviewer",
            "prompt": """Follow `.agents/skills/education-reviewer/SKILL.md`.
Run a quick Node script or `grep` check across `public/modules/` (Study units, Reading passages/skills, SPaG, Maths) to spot any US spelling leaks (`color`, `meter` as unit, `practice` verb, `recognize`), raw markdown in prompts/cards, missing hints (<3), or non-verbatim `find-and-copy` answers. Do NOT edit files. Return exact findings list.""",
        },
        {
            "role": "QA Verifier (Baseline)",
            "prompt": """Follow `.agents/skills/qa-verifier/SKILL.md`.
Run `./.agents/skills/qa-verifier/scripts/verify_all.sh 3`, check if Chrome DevTools MCP is mounted, and verify responsive HTML/CSS overflow rules in `public/styles/shell.css`. Report exact observed numbers cleanly.""",
        },
    ]

    findings = await parallel(
        audit_tasks,
        lambda t: agent(
            t["prompt"],
            role=t["role"],
            schema={"type": "string"},
            model="flash",
        ),
    )

    for task, res in zip(audit_tasks, findings):
        log(f"[{task['role']}]", res)

    fix_summary = "Review-only sprint (`applyFixes=False`); fixes deferred to backlog."
    if apply_fixes:
        phase("3. Developer Cooperative Fix Pass")
        joined_findings = "\n\n".join(
            f"### {t['role']}\n{r}" for t, r in zip(audit_tasks, findings)
        )
        fix_summary = await agent(
            f"""Follow `.agents/skills/developer/SKILL.md` and `.agents/rules/AGENTS.md`.
Inspect the Sprint {sprint_num} cooperative team findings below carefully and also read `{plan_rel}` stories S1–S8.
Fix verified defects cleanly right now (for example: unrendered markdown asterisks/backticks in Study/Question cards or clean inline emphasis handling, step-aware `#study-speak-btn` audio in `app.js`, kid-friendly `renderPracticeSummary` wording when locked, `.print-grid` mobile polish, US spelling leaks if any, plus regression test assertions).
Update `public/sw.js` `CACHE_NAME` and `public/index.html` `?v=` in sync if any `public/` file changes. Do NOT modify `.agents/` files.

Findings:
{joined_findings}

Summarize exact modified file paths and fixes implemented.""",
            role="Developer",
            schema={"type": "string"},
            model="inherit",
        )
        log("Developer Pass:", fix_summary)

    phase("4. Final QA Gate & Sprint Report")
    qa_final = await agent(
        """Follow `.agents/skills/qa-verifier/SKILL.md`.
Run `./.agents/skills/qa-verifier/scripts/verify_all.sh 5` AFTER all edits and report the exact verbatim verification numbers (tests total/passed/failed, 5x stress runs, public JS syntax count, SW CORE_ASSETS count, cacheVersion vs indexVersions).""",
        role="QA Release Gate",
        schema={"type": "string"},
        model="flash",
    )
    log("Final QA:", qa_final)

    joined_findings = "\n\n".join(
        f"### {t['role']}\n{r}" for t, r in zip(audit_tasks, findings)
    )
    report_path = await agent(
        f"""Follow `.agents/skills/sprint-scrum-master/SKILL.md` and `.agents/skills/sprint-scrum-master/resources/sprint-report-template.md`.
Read `{plan_rel}` briefly and write `docs/sprints/{sprint_tag}-report.md` (Date: {today_iso}) faithfully combining ONLY observed tool outputs and findings:

## Persona & Education Findings
{joined_findings}

## Developer Changes
{fix_summary}

## Final QA Output
{qa_final}

Include clear P1/P2 next-sprint backlog items. Return the saved path and a 3-sentence summary.""",
        role="Scrum Master (Sprint Report)",
        schema={"type": "string"},
        model="inherit",
    )
    log("Sprint Report:", report_path)
    return {
        "plan": plan_rel,
        "report": f"docs/sprints/{sprint_tag}-report.md",
        "summary": report_path,
        "totalTokens": tokens_used()["total_tokens"],
    }


result = await with_budget(
    run_sprint,
    max_tokens=30_000_000,
    max_agents=12,
    max_seconds=1200,
)
print(result)
