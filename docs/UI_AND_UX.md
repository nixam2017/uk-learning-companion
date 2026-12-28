# Canonical: UI Architecture & Kid-First UX

> Defines screen boundaries, Option 1 navigation invariants, learning flows, visual formatting, and responsive standards for ages 7–11 (UK KS2 Years 3 & 6).

---

## 1. Option 1 UX Principle: “Two Worlds Split”

The single most important UX boundary in the app separates **Kid Mode** from **Grown-Ups Workbench**:

| Surface | Allowed Navigation & Actions | Strictly Forbidden |
| :--- | :--- | :--- |
| **Kid Top Bar** ([`app.js`](../public/core/app.js)) | Learner badge (`Tap to switch`), **`🎯 Today`**, **`🗺️ Explore`**, **`🔒 Grown-Ups`** | Year 3/6 toggle buttons, Settings, Print Sheet, Test Dates, Gap Heatmaps, technical module counts |
| **Cold Launch / Switcher** ([`profile_view.js`](../public/core/ui/profile_view.js)) | `Who’s learning today?` cards, live `⏸️ Paused:` status chips, `▶ Resume` shortcut, optional **4-digit Kid PIN pad** | Adult test schedules, printing controls, mastery percentages breakdown, difficulty tier jargon |
| **`🎯 Today` Home** ([`home.js`](../public/core/ui/home.js)) | **At most 1 Resume card** (if paused) + **1 Adventure Mission card** + **1 `Browse All Subjects`** row | Multi-row filter tabs, diagnostic controls, SATs taper jargon, raw objective codes |
| **`🗺️ Explore` Shelf & Subject Pages** ([`explore_view.js`](../public/core/ui/explore_view.js), [`study_view.js`](../public/core/ui/study_view.js)) | Clean subject tiles → single-subject topics → `📖 Visual Concept Guide` / `Explore & Learn` → **`🌱 Easy` / `⚡ Medium` / `🏆 Challenge`** | Jargon (`Tier 1/2/3`, `Warm-up/Core/Stretch`, `Stratified`), inline Print/Eval buttons when Grown-Ups is locked |
| **Grown-Ups Gate & Workbench** ([`parent_view.js`](../public/core/ui/parent_view.js)) | Quick KS2 multiplication gate (optional toggle in Settings), subnav (`Overview`, `Gap Finder`, `Test Dates`, `Print Sheet`, `Settings`), Year/Profile switcher, Theme toggle, `🔒 Lock & Kid Mode` | Never left unlocked implicitly when navigating back to Kid screens (`home`, `explore`, `profiles`) |

---

## 2. Domain-Specific Stage & Reading Flows

1. **Practice & Diagnostic Stage** ([`stage.js`](../public/core/ui/stage.js), [`dock.js`](../public/core/ui/dock.js)):
   - Displays friendly level labels (`Easy`, `Medium`, `Challenge`) in Kid Mode instead of `Tier 1–3`.
   - Always keeps retry + skip/record-gap progress unblocked when an answer is missed (`wrongAttemptOnCurrent`).
   - Return `← Back` cleanly restores the launching screen (`returnScreen`) and auto-checkpoints active progress.
2. **Staged English Reading (Option A)** ([`explore_view.js`](../public/core/ui/explore_view.js), [`standard_renderers.js`](../public/core/ui/standard_renderers.js)):
   - **Stage 1 · Bite-Sized Skills** (`isMicroSnippet: true`, 1–3 sentences): Opens **directly on Question 1** with zero cover gate, cycles across 12 distinct mini-extracts per topic, and highlights exact proving sentences (`passage-clue-mark` / `clue-highlight`) **after** checking an answer (`showClueHighlight`).
   - **Stage 2 · Full Passages & Texts**: Enforces the **2-Step Read-First → Open-Book Split-Screen** layout so pupils read calmly before answering questions alongside the anchored scrollable booklet.
3. **Broader Study Subjects (3-Level Interactive Explorer)** ([`study_view.js`](../public/core/ui/study_view.js)):
   - Level 1 (`Explore` directory card) → Level 2 (Subject overview + takeaways + Visual Concept Lessons + `Easy / Medium / Challenge`) → Level 3 (4-Step Study Book: *1. Big Picture → 2. Core Guide → 3. Insights & Spot Check → 4. Key Words & Check*).
   - `Study-First` cover gate opens into Open-Book Stage when starting quizzes directly, or skips via `preAcknowledge: true` when launched immediately from Step 4 of the Study Book.
4. **Animated Concept Lessons** ([`lesson_view.js`](../public/core/ui/lesson_view.js)):
   - Surfaced at the **end** of sprints/evaluations (`Concepts Worth Reviewing`) or directly from Explore/Study headers — **never** interrupting mid-test concentration.
   - Pure-CSS step animations (`anim-flow-pop`, `anim-draw-arc`, `anim-flow-pulse`) must respect `@media (prefers-reduced-motion: reduce)`.

---

## 3. Visual Tokens, Formatting & Responsive Layout

- **Theme Support**: All UI colours consume CSS custom properties in [`public/styles/tokens.css`](../public/styles/tokens.css) (`--bg`, `--surface`, `--surface-alt`, `--text`, `--muted`, `--primary`, `--success`, `--warning`, `--danger`, `--border`) so Light and Dark modes stay high-contrast without hardcoded theme hex literals inside core shells.
- **Inline Text Formatting (Zero Raw Markdown Leaks)**:
  - Prose containing inline backticks, `**bold**`, or `*italics*` inside questions/feedback/explanations must pass through `formatInlineHTML()` (for HTML display) and `stripInlineMarkdown()` (for Web Speech API TTS), never raw `**...**` strings!
- **Mobile & Desktop Breakpoints** ([`public/styles/shell.css`](../public/styles/shell.css)):
  - Must pass clean layout inspection at both **Desktop (`~1280×800`)** and **Phone (`~390×844`)** with zero horizontal page overflow.
  - All grid children use `min-width: 0`, touch buttons use `min-height: 40–44px+`, and arithmetic grids (`.vert-grid`, `.bus-stop`, `.array-grid`) allow safe internal `overflow-x: auto`.
