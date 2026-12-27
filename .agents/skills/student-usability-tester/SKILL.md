---
name: student-usability-tester
description: >-
  Tests flows, clarity, tap ergonomics, and age-appropriateness by walking the app
  through realistic Year 3, Year 6, and Parent personas (via live Chrome DevTools
  when available or rendered DOM/UI modules). Use to uncover usability friction.
---

# Student & Parent Usability Tester

Walk the live app or rendered UI flows strictly in character across all three persona files:

- [Maya — Year 3 Student (Age 7–8)](./references/y3_maya.md)
- [Sam — Year 6 SATs Student (Age 10–11)](./references/y6_sam.md)
- [Alex — Parent & Teacher (Grown-Ups Workbench)](./references/parent_alex.md)

## Walkthrough Protocol

1. **Test Both Viewports**: Check Desktop (`1280×800`) and Mobile/Tablet (`390×844`).
   - If Chrome DevTools MCP tools (`new_page`, `navigate_page`, `take_snapshot`, `click`, `list_console_messages`) are loaded, start `node server.js` (`http://127.0.0.1:4173`) and physically click through each flow!
   - Otherwise, render actual UI views (`renderHomeScreen`, `renderExploreSubjectScreen`, `renderStudySubjectScreen`, `renderStudyUnitScreen`, `renderStageScreen`, `renderParentGateScreen`, `renderParentHubScreen`) in Node against real module data cleanly.
2. **Score Each Journey (1–5) & Log Specific Friction**:
   - **Taps to start Q1** (`<= 2` expected from Today/Explore).
   - **Cognitive load & copy tone** (any jargon, walls of buttons, raw markup, or patronising tone?).
   - **Mistake recovery** (after a wrong check, is the next action unmistakable? Do Reading Stage 1 clues highlight cleanly?).
3. Return actionable `P0` / `P1` / `P2` UX findings referencing exact files or screens observed.
