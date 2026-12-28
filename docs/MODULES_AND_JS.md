# Canonical: JavaScript Architecture & Learning Modules

> Technical specification for writing browser ES Modules, integrating `SubjectModule v1.0` subjects, preventing session collisions, and ensuring curriculum fidelity.

---

## 1. Zero-Build Browser ESM Rules

Code under [`public/`](../public/) runs natively in evergreen browsers (`Chrome`, `Safari`, `Firefox`, `Edge`, `WKWebView`):

1. **Pure Native ES Modules**:
   - Use standard `import` / `export` with explicit `.js` extensions (`./curriculum.js`, `../../core/contracts.js`).
   - **Forbidden inside `public/`**: TypeScript syntax, JSX, bundler-only bare specifiers, CommonJS (`require`/`module.exports`), and ESM JSON assertions (`import data from './file.json' with { type: 'json' }` — use `fetch` inside `registry.js` instead so Safari/older WebViews work cleanly).
2. **DOM-Free Engine Purity**:
   - Core engines ([`contracts.js`](../public/core/contracts.js), [`curriculum.js`](../public/core/curriculum.js), [`mastery.js`](../public/core/mastery.js), [`planner.js`](../public/core/planner.js), [`diagnostic.js`](../public/core/diagnostic.js), [`storage.js`](../public/core/storage.js)) and UI template functions (`render*`) must work cleanly in Node tests with zero browser globals required (`localStorage`, `document`, `window` are injected or feature-detected cleanly).

---

## 2. The `SubjectModule v1.0` Contract

All subject modules are validated at load time by `validateModuleContract()` in [`public/core/contracts.js`](../public/core/contracts.js). Broken modules are isolated cleanly without crashing the app.

### Required Exports (`export default { ... }`)
| Member | Requirement |
| :--- | :--- |
| `contractVersion` | `'1.0'` (`CONTRACT_VERSION`) |
| `id` | Lowercase kebab-case slug matching `/^[a-z0-9-]+$/` |
| `title` | Human-readable subject title (British English) |
| `version` | SemVer string (e.g. `'1.0.0'`) |
| `role` | `'core' \| 'study' \| 'optional'` (also mirrored in [`public/modules.json`](../public/modules.json)) |
| `supportedYears` | Non-empty subset of `year1`..`year6` (currently `['year3', 'year6']`) |
| `getCurriculum()` | Returns `{ topics: Topic[], objectives: Objective[] }` with unique `objective.id` values and valid prerequisite IDs |
| `generateQuestion(req)` | Accepts `{ yearGroup, topicId, objectiveId, tier, preferredPassageId, excludeKeys, rng }` and returns a complete question object |
| `checkSubmission(question, submission)` | Returns `{ correct, marksAwarded, maxMarks, message, misconceptionTag? }` cleanly on both empty and malformed inputs |
| `formatPrintable(question, idx)` | Returns `{ html, displayAnswer }` cleanly escaped for 2-page PDF/print worksheets |

### Optional Rich Module Hooks
- **Custom Interactive Maths/Widgets**: `createCustomInputState`, `renderCustomQuestion`, `handleNumpadKey`, `handleNumpadBackspace`, `buildSubmission`, `advanceField`, `renderHintVisual`.
- **Animated Concept Lessons**: `getConceptLesson(objectiveId)` and `listConceptLessons(yearGroup)`.
- **3-Level Study Modules**: `getStudyUnits(yearGroup)` and `getStudyUnit(topicId)`.

---

## 3. Standard Interaction Modes & Question Shape

Standard modes rendered automatically by [`standard_renderers.js`](../public/core/ui/standard_renderers.js):
- `'mcq'` — `payload: { options: [{ id, label }], answer }`
- `'cloze'` — `payload: { sentenceParts: [before, after], options: string[], answer }`
- `'numeric'` — `usesNumpad: true`, `payload: { answer: string | number }`
- `'token-select'` — `payload: { tokens: string[], answerIndex: number }`
- `'spell-input'` — `payload: { targetWord: string, dictationText?: string }`
- `'passage-evidence'` — clickable sentences in `question.passage.sentences[]`, `payload: { answerSentenceIndices: number[] }`
- `'find-and-copy'` — exact case/punctuation-normalised phrase extraction from passage/study card, `payload: { acceptedAnswers: string[], paraCue?: string }`
- `'custom'` — delegated to module’s `renderCustomQuestion()`.

### Non-Negotiable Question Invariants
1. **Unique `contentKey`**: Every distinct prompt/scenario must produce a deterministic, collision-free `contentKey`.
2. **Exclude-Keys Respect**: `generateQuestion({ excludeKeys })` **must** select unseen keys first before ever falling back if a pool is exhausted.
3. **Capacity Minimums**: Every `(topicId, rung)` and `(objectiveId, tier)` combination must generate **`>= 12` unique items** with zero collisions (`session_uniqueness_framework.test.js` runs Flows 1–6 across all objectives & scopes).
4. **Three Progressive Hints (`hints.length === 3`)**: Hint 1 guides attention without revealing the answer; Hint 2 demonstrates the rule/clue location; Hint 3 scaffolds right up to completion.
5. **`find-and-copy` Exactness**: `acceptedAnswers[0]` must appear verbatim (ignoring smart apostrophes/whitespace/case) inside the referenced passage or study card text.

---

## 4. Shared Study Engine Pattern

Broader Study modules (`science`, `history`, `geography`, `computing`, `english-writing`) **must not** duplicate question-picking, validation, or print formatting logic. Instead, supply declarative curriculum metadata, unit data arrays (`units_y3.js`, `units_y6.js`), pure SVG builders (`widgets.js`), and lessons (`lessons.js`) to `createStudyModule()` in [`public/modules/shared/study_engine.js`](../public/modules/shared/study_engine.js).

Every Study Unit must define complete Level 3 explorer data (`hook`, `takeaways`, `deepDive`, `didYouKnow`, `myths`, `miniCheck`, `glossary`) alongside `12` balanced Tier `1..3` checks (`4` Easy + `4` Medium + `4` Challenge) and an inline `<svg>` diagram.

---

## 5. UK National Curriculum Pedagogy Standards

- **British English Only**: `colour`, `metre`, `centimetre`, `litre`, `kilogram`, `centre`, `recognise`, `analyse`, `practise` (verb) / `practice` (noun).
- **Metric & UK Currency Only**: `£`, `p`, `km`, `m`, `cm`, `g`, `kg`, `l`, `ml`.
- **Reading Stage 1 Drills**: Keep snippets concise (`1–4` sentences), set `passage.isMicroSnippet: true`, and supply accurate `clueSentenceIndices` matching `0`-based sentence order so evidence highlights accurately on feedback.
