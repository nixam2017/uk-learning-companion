/**
 * Interactive Visual Spelling Strategy Lessons (syllable chunking, chameleon prefixes,
 * suffix rules, and Sir Linkalot-style memory hooks) for English SPaG.
 * Surfaced on topic cards and end-of-session review — never mid-test.
 */

import { escapeHTML } from '../../core/ui/standard_renderers.js';

function tile(text, tone = 'base') {
  const styles = {
    base: 'background:var(--surface);border:2px solid var(--border);color:var(--text);',
    prefix: 'background:#ede9fe;border:2px solid #7c3aed;color:#5b21b6;',
    trap: 'background:#fef3c7;border:2px solid #d97706;color:#92400e;',
    ok: 'background:#dcfce7;border:2px solid #16a34a;color:#166534;',
    ghost: 'background:var(--surface-alt);border:2px dashed #94a3b8;color:var(--muted);'
  };
  return `<span class="anim-flow-pop" style="display:inline-flex;align-items:center;justify-content:center;padding:8px 12px;border-radius:10px;font-weight:800;font-size:1.15rem;letter-spacing:0.03em;${styles[tone] || styles.base}">${escapeHTML(text)}</span>`;
}

function row(parts) {
  return `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:8px 0;">${parts.join('')}</div>`;
}

const SPELLING_LESSONS = [
  {
    id: 'lesson_spag_y3_prefixes',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    objectiveId: 'spag.year3.spelling.prefixes',
    shortLabel: 'Chameleon Prefixes',
    patternName: 'Prefix Joins & Double Letters',
    title: 'How Prefixes Snap Onto Root Words (dis-, mis-, il-, im-, ir-)',
    steps: [
      {
        shortLabel: 'Keep Both Letters',
        label: 'Step 1 — Never Drop the Join Letter',
        renderVisual: () => row([tile('mis', 'prefix'), tile('+'), tile('spell', 'base'), tile('='), tile('mis', 'prefix'), tile('s', 'trap'), tile('pell', 'base')]),
        explanation: 'Prefixes sit **in front** of a root word without swallowing letters. Because `mis-` ends in **s** and `spell` starts with **s**, keeping both gives double **s**: **misspell**.'
      },
      {
        shortLabel: 'Chameleon in-',
        label: 'Step 2 — Watch `in-` Change Like a Chameleon',
        renderVisual: () => `
          ${row([tile('in → il', 'prefix'), tile('before l'), tile('→'), tile('il·legal', 'ok')])}
          ${row([tile('in → im', 'prefix'), tile('before m / p'), tile('→'), tile('im·possible', 'ok')])}
          ${row([tile('in → ir', 'prefix'), tile('before r'), tile('→'), tile('ir·regular', 'ok')])}
        `,
        explanation: 'Notice how the chameleon prefix matches the **first letter** of the root word, creating a double consonant (`ll`, `mm`, `rr`) or `im` before `p`.'
      },
      {
        shortLabel: 'Quick Rule Check',
        label: 'Step 3 — Negative Prefix Test',
        renderVisual: () => row([tile('dis + appear', 'prefix'), tile('→'), tile('disappear', 'ok'), tile('(1 s, 2 p)')]),
        explanation: 'Ask yourself: *Does the root word change?* **appear** keeps its double `p`, and **dis-** only has one `s` — so **disappear** never gets a double `s`.'
      }
    ],
    tryIt: {
      promptText: 'Pick the accurate negative prefix for **responsible** (starts with `r`).',
      initialInput: { choice: '' },
      render: input => `
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${['inresponsible', 'unresponsible', 'irresponsible'].map(w => `
            <button type="button" class="choice-btn ${input.choice === w ? 'selected' : ''}" data-lesson-choice="${w}">${w}</button>
          `).join('')}
        </div>
      `,
      check: input => {
        if (!input.choice) return { correct: false, message: 'Tap one of the three words first.' };
        if (input.choice === 'irresponsible') {
          return { correct: true, message: 'Spot on! Before **r**, `in-` transforms into `ir-` → **irresponsible**.' };
        }
        return { correct: false, message: 'Remember the chameleon rule: before **r**, change `in-` to `ir-` so both `r`s sit together.' };
      }
    }
  },
  {
    id: 'lesson_spag_y3_memory_hooks',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    objectiveId: 'spag.year3.spelling.statutory_y34',
    shortLabel: 'Y3/4 Memory Hooks',
    patternName: 'Syllables & Mnemonics',
    title: 'Memory Hooks for Tricky Year 3/4 Statutory Words',
    steps: [
      {
        shortLabel: 'Find Words Inside',
        label: 'Step 1 — Spot Hidden Words Inside Tricky Spellings',
        renderVisual: () => `
          ${row([tile('sep', 'base'), tile('a rat', 'trap'), tile('e', 'base'), tile('→'), tile('separate', 'ok')])}
          ${row([tile('be', 'base'), tile('lie', 'trap'), tile('ve', 'base'), tile('→'), tile('believe', 'ok')])}
        `,
        explanation: 'A silly mental picture locks irregular vowels in place: there is **a rat** hiding inside **sep·a·rat·e**, and never tell a **lie** inside **be·lie·ve**.'
      },
      {
        shortLabel: 'Say Every Beat',
        label: 'Step 2 — Use a “Spelling Voice” for Silent Letters',
        renderVisual: () => `
          ${row([tile('is', 'trap'), tile('land', 'base'), tile('→'), tile('“iz-land”', 'ok')])}
          ${row([tile('Feb', 'base'), tile('ru', 'trap'), tile('a·ry', 'base'), tile('→'), tile('February', 'ok')])}
          ${row([tile('li', 'base'), tile('brar', 'trap'), tile('y', 'base'), tile('→'), tile('library', 'ok')])}
        `,
        explanation: 'Exaggerate silent or swallowed syllables inside your head when spelling: *Feb-**ru**-ary*, *li-**brar**-y*, and *an **is**land is land surrounded by water*.'
      },
      {
        shortLabel: 'Word Families',
        label: 'Step 3 — Link Friends Together',
        renderVisual: () => row([tile('busy', 'base'), tile('→'), tile('busi', 'trap'), tile('+ ness'), tile('='), tile('business', 'ok')]),
        explanation: 'Most statutory words belong to helpful families: **busy → business**, **eight → height / weight**, and **hear → heard**.'
      }
    ],
    tryIt: {
      promptText: 'Which spelling hides the memory hook **a rat** in the middle?',
      initialInput: { choice: '' },
      render: input => `
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${['seperate', 'separate', 'seperete'].map(w => `
            <button type="button" class="choice-btn ${input.choice === w ? 'selected' : ''}" data-lesson-choice="${w}">${w}</button>
          `).join('')}
        </div>
      `,
      check: input => {
        if (!input.choice) return { correct: false, message: 'Tap one of the spellings first.' };
        if (input.choice === 'separate') return { correct: true, message: 'Brilliant! **sep·a·rat·e** keeps the `a` after `sep`.' };
        return { correct: false, message: 'Look closely for **a-r-a-t** right in the middle of the word.' };
      }
    }
  },
  {
    id: 'lesson_spag_y6_suffixes',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    objectiveId: 'spag.year6.spelling.suffix_rules',
    shortLabel: '-cial / -tial & -ible / -able',
    patternName: 'KS2 Suffix Decision Rules',
    title: 'Choosing -cial/-tial, -cious/-tious & -ible/-able',
    steps: [
      {
        shortLabel: '-cial vs -tial',
        label: 'Step 1 — Check the Letter Right Before the Ending',
        renderVisual: () => `
          ${row([tile('Vowel (i / e)', 'prefix'), tile('+'), tile('-cial', 'trap'), tile('→'), tile('offi·cial · spe·cial', 'ok')])}
          ${row([tile('Consonant (n / r)', 'prefix'), tile('+'), tile('-tial', 'trap'), tile('→'), tile('essen·tial · par·tial', 'ok')])}
        `,
        explanation: 'Listen for the /shul/ sound. After a **vowel**, usually write **-cial**. After a **consonant**, usually write **-tial**.'
      },
      {
        shortLabel: '-cious vs -tious',
        label: 'Step 2 — Think of the `-tion` Noun',
        renderVisual: () => `
          ${row([tile('caution', 'prefix'), tile('→'), tile('cau·tious', 'ok')])}
          ${row([tile('ambition', 'prefix'), tile('→'), tile('ambi·tious', 'ok')])}
          ${row([tile('no -tion root', 'ghost'), tile('→'), tile('deli·cious', 'ok')])}
        `,
        explanation: 'If the root has a **`-tion`** cousin (*ambition, caution, nutrition*), keep the **`t`** for **-tious**!'
      },
      {
        shortLabel: '-able vs -ible',
        label: 'Step 3 — The Whole-Word Test',
        renderVisual: () => `
          ${row([tile('consider', 'base'), tile('+ able'), tile('→'), tile('considerable', 'ok')])}
          ${row([tile('incred-', 'ghost'), tile('+ ible'), tile('→'), tile('incredible', 'ok')])}
        `,
        explanation: 'Cover the ending: if a **complete English word** remains (or one needing just a silent `e`, like *adore → adorable*), pick **-able**. If only a fragment remains (*horr-, cred-, vis-*), pick **-ible**.'
      }
    ],
    tryIt: {
      promptText: 'Which ending accurately completes **confiden____** (follows consonant `n`)?',
      initialInput: { choice: '' },
      render: input => `
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${['confidencial', 'confidential', 'confidenshal'].map(w => `
            <button type="button" class="choice-btn ${input.choice === w ? 'selected' : ''}" data-lesson-choice="${w}">${w}</button>
          `).join('')}
        </div>
      `,
      check: input => {
        if (!input.choice) return { correct: false, message: 'Choose a spelling option first.' };
        if (input.choice === 'confidential') return { correct: true, message: 'Exact! After consonant **n**, use **-tial** → **confidential**.' };
        return { correct: false, message: 'Check the letter right before /shul/: **n** is a consonant, so pair it with **-tial**.' };
      }
    }
  },
  {
    id: 'lesson_spag_y6_sats_traps',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    objectiveId: 'spag.year6.spelling.statutory_y56',
    shortLabel: 'Y5/6 Double & Silent Traps',
    patternName: 'SATs Paper 2 Strategy',
    title: 'Mastering Double-Letter & Silent-Letter Y5/6 Traps',
    steps: [
      {
        shortLabel: 'Double-Letter Map',
        label: 'Step 1 — Count the Pairs',
        renderVisual: () => `
          ${row([tile('a', 'base'), tile('cc', 'trap'), tile('o', 'base'), tile('mm', 'trap'), tile('odate', 'base')])}
          ${row([tile('ne', 'base'), tile('c', 'prefix'), tile('e', 'base'), tile('ss', 'trap'), tile('ary', 'base')])}
          ${row([tile('co', 'base'), tile('mm', 'trap'), tile('i', 'base'), tile('tt', 'trap'), tile('ee', 'trap')])}
        `,
        explanation: '**accommodate** is big enough for **2 c’s and 2 m’s**. **necessary** wears **1 collar (`c`) and 2 sleeves (`ss`)**. **committee** has **3 double pairs** (`mm`, `tt`, `ee`)!'
      },
      {
        shortLabel: 'Silent Consonants',
        label: 'Step 2 — Spot the Quiet Letters',
        renderVisual: () => `
          ${row([tile('en·vi·ro', 'base'), tile('n', 'trap'), tile('·ment', 'base')])}
          ${row([tile('go·ver', 'base'), tile('n', 'trap'), tile('·ment', 'base')])}
          ${row([tile('par·l', 'base'), tile('ia', 'trap'), tile('·ment', 'base')])}
        `,
        explanation: 'Never let fast speech swallow the root: **environ** + ment, **govern** + ment, and **par-li-a-ment** (say *“I am”* inside par-l**ia**-ment!).'
      },
      {
        shortLabel: 'SATs Paper 2 Habit',
        label: 'Step 3 — Listen, Chunk, Check',
        renderVisual: () => row([tile('1. Hear sentence', 'prefix'), tile('→'), tile('2. Say syllables', 'trap'), tile('→'), tile('3. Check vowels', 'ok')]),
        explanation: 'During Paper 2, mouth the word in **syllable beats**, write it down, then look once with “editor eyes” for missing silent letters or UK `-ise`/`-our`/`-re` endings.'
      }
    ],
    tryIt: {
      promptText: 'Remember **1 collar, 2 sleeves** — tap the accurate spelling.',
      initialInput: { choice: '' },
      render: input => `
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${['neccessary', 'necessary', 'necesary'].map(w => `
            <button type="button" class="choice-btn ${input.choice === w ? 'selected' : ''}" data-lesson-choice="${w}">${w}</button>
          `).join('')}
        </div>
      `,
      check: input => {
        if (!input.choice) return { correct: false, message: 'Tap one option to check.' };
        if (input.choice === 'necessary') return { correct: true, message: 'Spot on! One **c** (collar) and two **s**’s (sleeves) → **necessary**.' };
        return { correct: false, message: 'Count the c’s and s’s: only **one c** and **two s’s**!' };
      }
    }
  }
];

export function getSpagConceptLesson(objectiveId) {
  return SPELLING_LESSONS.find(l => l.objectiveId === objectiveId) || null;
}

export function listSpagConceptLessons(yearGroup = null) {
  return yearGroup ? SPELLING_LESSONS.filter(l => l.yearGroup === yearGroup) : [...SPELLING_LESSONS];
}
