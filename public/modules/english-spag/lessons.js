/**
 * Interactive Visual Spelling Strategy Lessons (syllable chunking, chameleon prefixes,
 * suffix rules, and Sir Linkalot-style memory hooks) for English SPaG.
 * Surfaced on topic cards and end-of-session review — never mid-test.
 */

import { escapeHTML } from '../../core/ui/standard_renderers.js';
import { buildVisualLesson } from '../shared/lesson_engine.js';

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

const EXTRA_SPAG_LESSONS = [
  // Year 3 Grammar, Punctuation & KS1 Bridge Spelling
  buildVisualLesson({
    id: 'lesson_spag_y3_word_classes',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    topicId: 'spag_y3_word_classes',
    objectiveId: 'spag.year3.grammar.word_classes',
    coversObjectives: ['spag.year3.grammar.word_classes', 'spag.year3.grammar.determiners_a_an', 'spag.year3.grammar.prepositions'],
    shortLabel: 'Word Classes, a/an & Prepositions',
    title: 'Spotting Nouns, Verbs, Adjectives, Adverbs & `a` vs `an`',
    patternName: 'Sentence Role Colour Code',
    keyReference: 'UK NC Year 3 · Grammar',
    summary: 'Every word does a job in the sentence. Check the **initial SOUND** (not just letter!) when picking `a` vs `an`: *an hour*, *a uniform*.',
    steps: [
      {
        shortLabel: '4 Core Roles',
        label: '1. Four Building Blocks in Every Sentence',
        tiles: [
          { text: 'Noun', tone: 'accent', sub: 'Thing / name (fox)' },
          { text: 'Adjective', tone: 'violet', sub: 'Describes noun (clever)' },
          { text: 'Verb', tone: 'ok', sub: 'Action / being (leapt)' },
          { text: 'Adverb', tone: 'warn', sub: 'How / when (silently)' }
        ],
        explanation: 'Notice how the same word can switch jobs depending on the words sitting beside it.'
      },
      {
        shortLabel: 'Use “a”',
        label: '2. Pick “a” Before a Consonant SOUND',
        rows: [
          { label: 'Normal consonant', detail: 'a kite · a river', note: 'Clear /k/ and /r/ starting sounds.', colour: '#2563eb' },
          { label: 'Vowel letter, /y/ sound', detail: 'a uniform · a euro', note: 'Sounds like “yoo-niform” — starts with a /y/ consonant sound!', colour: '#7c3aed' }
        ],
        explanation: 'Trust your **ears**, not just the first printed letter!'
      },
      {
        shortLabel: 'Use “an”',
        label: '3. Pick “an” Before a Vowel SOUND',
        rows: [
          { label: 'Normal vowel', detail: 'an owl · an apple', note: 'Mouth opens smoothly on a vowel sound.', colour: '#16a34a' },
          { label: 'Silent “h” trap', detail: 'an hour · an honest fox', note: 'The h is silent, so the first sound you hear is a vowel!', colour: '#d97706' }
        ],
        explanation: 'Say the noun phrase aloud — “an” keeps two vowel sounds from bumping together.'
      },
      {
        shortLabel: 'Prepositions',
        label: '4. Prepositions Answer Where?, When? or Why?',
        callout: {
          label: 'Quick Test',
          headline: '“The badger hid **under** the bridge **during** the storm.”',
          detail: '**under** shows *place*; **during** shows *time*. Both link a noun phrase to the action!',
          colour: '#16a34a'
        },
        explanation: 'Common Year 3 prepositions: *before, after, while, during, under, across, because of*.'
      }
    ],
    quiz: {
      prompt: 'Choose the accurate determiner: *“We waited for ____ hour in the museum queue.”*',
      options: [
        { id: 'an', label: 'an hour (silent h → starts with vowel sound /ow/)' },
        { id: 'a', label: 'a hour (because h is a consonant letter)' }
      ],
      answer: 'an',
      okMessage: 'Exact! The `h` in *hour* is silent, so it starts with a **vowel sound** → **`an hour`**.',
      hintMessage: 'Say *“hour”* aloud — does it start with a vowel sound or a consonant sound?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y3_clauses_tense',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    topicId: 'spag_y3_clauses_tense',
    objectiveId: 'spag.year3.clauses.conjunctions',
    coversObjectives: ['spag.year3.clauses.conjunctions', 'spag.year3.tense.present_perfect'],
    shortLabel: 'Conjunctions & Present Perfect',
    title: 'Joining Ideas With Conjunctions & `has / have` Verb Forms',
    patternName: 'Clause Bridge & Perfect Link',
    keyReference: 'UK NC Year 3 · Clauses & Tense',
    summary: 'Subordinating conjunctions (*when, if, because, although*) stretch simple sentences into multi-clause sentences; present perfect (`has/have + past participle`) links past action to *now*.',
    steps: [
      {
        shortLabel: 'Conjunction Types',
        label: '1. FANBOYS vs Subordinating Conjunctions',
        compare: [
          { kicker: 'Equal Halves', title: 'Coordinating', body: 'Join two complete ideas of equal weight.', example: 'and · but · or · so', colour: '#2563eb' },
          { kicker: 'Add Detail / Reason', title: 'Subordinating', body: 'Start a subordinate clause showing time, cause, or contrast.', example: 'because · although · when · if', colour: '#7c3aed' }
        ],
        explanation: 'Start a sentence with a subordinating clause? Add a **comma** right after it: *“Although it drizzled**,** we walked home.”*'
      },
      {
        shortLabel: 'Present Perfect',
        label: '2. Simple Past vs Present Perfect (`has / have`)',
        tiles: [
          { text: 'Simple Past', tone: 'base', sub: 'She wrote a story. (finished)' },
          { text: '→', tone: 'plain' },
          { text: 'Present Perfect', tone: 'ok', sub: 'She **has written** a story. (links to now!)' }
        ],
        explanation: 'Present perfect always pairs **`has` or `have`** with the **past participle** (*gone, eaten, written, seen*).'
      },
      {
        shortLabel: 'Spot the Participle',
        label: '3. Watch Irregular Participles',
        callout: {
          label: 'Common Trap',
          headline: '“She has **gone**” (not “has went”) · “We have **seen**” (not “have saw”)',
          detail: 'After `has / have`, check whether the verb changes form!',
          colour: '#d97706'
        },
        explanation: 'Test saying the phrase smoothly out loud — `have went` sounds wrong straight away!'
      }
    ],
    quiz: {
      prompt: 'Which sentence uses the **present perfect** form accurately?',
      options: [
        { id: 'a', label: 'The fox ran past the fence.' },
        { id: 'b', label: 'The fox has run past the fence.' },
        { id: 'c', label: 'The fox has ran past the fence.' }
      ],
      answer: 'b',
      okMessage: 'Spot on! **`has` + `run`** is the accurate present perfect form.',
      hintMessage: 'Look for **`has` or `have`** paired with the past participle (`run`, not `ran`).'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y3_punctuation',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    topicId: 'spag_y3_punctuation',
    objectiveId: 'spag.year3.punctuation.speech_marks',
    coversObjectives: ['spag.year3.punctuation.speech_marks', 'spag.year3.punctuation.apostrophes'],
    shortLabel: 'Speech Marks & Apostrophes',
    title: 'Punctuating Direct Speech & Using Apostrophes Accurately',
    patternName: 'Speech Sandwich & Owner Rule',
    keyReference: 'UK NC Year 3 · Punctuation',
    summary: 'Inverted commas hug **only the spoken words** — keep punctuation (`!`, `?`, `,`) INSIDE the closing marks! Apostrophes show **missing letters** or **belonging**.',
    steps: [
      {
        shortLabel: 'Speech Sandwich',
        label: '1. Four Parts of Direct Speech',
        tiles: [
          { text: '“', tone: 'violet', sub: 'Open marks' },
          { text: 'Watch out!', tone: 'accent', sub: 'Spoken words + !' },
          { text: '”', tone: 'violet', sub: 'Close AFTER !' },
          { text: 'called Mia.', tone: 'base', sub: 'Reporting clause' }
        ],
        explanation: 'Start spoken words with a **capital letter**. Put **`, ! ?`** *inside* the closing inverted commas before the reporting clause.'
      },
      {
        shortLabel: '2 Apostrophe Jobs',
        label: '2. Omission vs Possession',
        compare: [
          { kicker: 'Missing Letters', title: 'Contraction', body: 'Replace the squeezed-out letter(s) with an apostrophe.', example: 'do not → don’t · they are → they’re', colour: '#2563eb' },
          { kicker: 'Belonging To', title: 'Singular Possession', body: 'Add **`’s`** to show one owner owns the item.', example: 'the cat’s bowl · Sam’s coat', colour: '#16a34a' }
        ],
        explanation: 'Never put an apostrophe on plain plurals (*two apples*, NOT *two apple’s*)!'
      },
      {
        shortLabel: 'its vs it’s',
        label: '3. The Quick `it is` Swap Test',
        callout: {
          label: 'Golden Rule',
          headline: '“it’s” = “it is” · “its” = belonging to it',
          detail: 'Try reading *“The dog wagged **it is** tail”* — makes no sense, so write **`its tail`**!',
          colour: '#7c3aed'
        },
        explanation: 'The exact same test works for `who’s` (*who is*) vs `whose` and `they’re` (*they are*) vs `their`.'
      }
    ],
    quiz: {
      prompt: 'Which line punctuates direct speech accurately?',
      options: [
        { id: 'a', label: '“Wait for me”! shouted Leo.' },
        { id: 'b', label: '“Wait for me!” shouted Leo.' },
        { id: 'c', label: '“wait for me!” shouted Leo.' }
      ],
      answer: 'b',
      okMessage: 'Exact! Capital `W`, exclamation mark **inside** the closing `”`, then lowercase `shouted`.',
      hintMessage: 'Check capital letter at start of speech AND whether `!` sits **inside** `”`.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y3_ks1_bridge',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    topicId: 'spag_y3_spelling_bridge',
    objectiveId: 'spag.year3.spelling.ks1_bridge',
    shortLabel: 'KS1 Bridge Spelling Tricks',
    title: 'Memory Hooks for Key Exception Words (`because`, `friend`, `-ould`)',
    patternName: 'Rhyme & Visual Anchor Hooks',
    keyReference: 'UK NC KS1 → Year 3 Bridge',
    summary: 'Lock tricky everyday spellings into memory with rhymes and silent-letter spotlights before jumping into Year 3/4 statutory words.',
    steps: [
      {
        shortLabel: 'Acrostic Hooks',
        label: '1. Phrases That Spell Everyday Words',
        compare: [
          { kicker: 'because', title: 'B-E-C-A-U-S-E', body: '**B**ig **E**lephants **C**an **A**lways **U**nderstand **S**mall **E**lephants!', example: 'because', colour: '#7c3aed' },
          { kicker: 'friend', title: 'fri-END', body: 'I will be your **friEND** right to the **END** (`i` before `e`!).', example: 'friend', colour: '#16a34a' }
        ],
        explanation: 'Pictures and funny sentences stick far faster than chanting letter names!'
      },
      {
        shortLabel: '-ould Trio',
        label: '2. Silent `l` in `could`, `should`, `would`',
        tiles: [
          { text: 'c', tone: 'accent' },
          { text: 'oul', tone: 'warn', sub: 'O U Lucky Duck!' },
          { text: 'd', tone: 'accent' },
          { text: '·', tone: 'plain' },
          { text: 'sh + oul + d', tone: 'ok' },
          { text: '·', tone: 'plain' },
          { text: 'w + oul + d', tone: 'violet' }
        ],
        explanation: 'Every word in this family hides a silent **`l`** right before `d`.'
      },
      {
        shortLabel: 'Silent Letters',
        label: '3. Watch `beautiful`, `climb`, `half` & `whole`',
        callout: {
          label: 'Spotlight Letters',
          headline: 'b·e·a·u·ti·ful · clim**b** · ha**l**f · **w**hole',
          detail: 'One `l` at the end of **beautiful**; silent `b` in **climb**; silent `l` in **half**; silent `w` in **whole**!',
          colour: '#2563eb'
        },
        explanation: 'Say the silent letter quietly in your “spelling voice” as you write.'
      }
    ],
    quiz: {
      prompt: 'Which spelling uses the **`O U Lucky Duck`** pattern?',
      options: [
        { id: 'coud', label: 'coud' },
        { id: 'should', label: 'should' },
        { id: 'shud', label: 'shud' }
      ],
      answer: 'should',
      okMessage: 'Spot on! **`sh-oul-d`** keeps the `o`, `u`, and silent `l`.',
      hintMessage: 'Look for **`-ould`** right before the final `d`.'
    }
  }),

  // Year 6 Grammar, Punctuation & Homophones
  buildVisualLesson({
    id: 'lesson_spag_y6_word_classes',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_word_classes',
    objectiveId: 'spag.year6.grammar.modal_determiners',
    coversObjectives: ['spag.year6.grammar.modal_determiners', 'spag.year6.grammar.contextual_word_class'],
    shortLabel: 'Modals, Determiners & Word Roles',
    title: 'Modal Verbs of Certainty & Same Word Acting as Noun vs Verb',
    patternName: 'Certainty Ladder & Context Test',
    keyReference: 'KS2 SATs Paper 1 · Grammar',
    summary: 'Modal verbs (*might, could, should, must, will*) tell how **certain or possible** an action is. Always check what a word *does* in its sentence — words like *light* or *race* switch roles!',
    steps: [
      {
        shortLabel: 'Modal Ladder',
        label: '1. Modal Verbs Show Possibility → Certainty',
        tiles: [
          { text: 'might / may', tone: 'base', sub: 'Low certainty' },
          { text: '→', tone: 'plain' },
          { text: 'should / could', tone: 'accent', sub: 'Advice / possible' },
          { text: '→', tone: 'plain' },
          { text: 'must / will', tone: 'ok', sub: 'High certainty!' }
        ],
        explanation: 'Notice modal verbs **never take `-s` or `-ing`** (*she might go*, never *she mights*).'
      },
      {
        shortLabel: 'Determiners',
        label: '2. Determiners Sit Right Before a Noun',
        callout: {
          label: 'Quick Spot',
          headline: '**The** / **every** / **several** / **three** / **my** lantern glowed.',
          detail: 'If you can point to a noun straight after it, it is acting as a **determiner** specifying *which* or *how many*.',
          colour: '#7c3aed'
        },
        explanation: 'Articles (`a, an, the`), numbers, possessives (`my, their`), and quantifiers (`some, many, few`) are all determiners.'
      },
      {
        shortLabel: 'Noun vs Verb',
        label: '3. The Context Test (*race*, *park*, *water*, *watch*)',
        compare: [
          { kicker: 'Can you put “the” in front?', title: 'Noun Job', body: 'Names a thing or event.', example: 'We won **the race**.', colour: '#2563eb' },
          { kicker: 'Can you put “to” or “will” in front?', title: 'Verb Job', body: 'Describes an action happening.', example: 'We **will race** tomorrow.', colour: '#16a34a' }
        ],
        explanation: 'SATs love asking whether the same word is a **noun or verb** — read its neighbours!'
      }
    ],
    quiz: {
      prompt: 'In *“Please **water** the ferns before noon,”* what job does **water** do?',
      options: [
        { id: 'verb', label: 'Verb (it is an action you perform)' },
        { id: 'noun', label: 'Noun (naming the liquid)' },
        { id: 'adj', label: 'Adjective (describing ferns)' }
      ],
      answer: 'verb',
      okMessage: 'Exact! Here **water** means *to pour water onto*, so it works as a **verb**.',
      hintMessage: 'Could you say *“Please **to water** / **will water**”* — is it naming a thing or telling you an action?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y6_clauses_voice',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_clauses_voice',
    objectiveId: 'spag.year6.clauses.relative_subordinate',
    coversObjectives: ['spag.year6.clauses.relative_subordinate', 'spag.year6.grammar.passive_subjunctive'],
    shortLabel: 'Relative Clauses, Passive & Subjunctive',
    title: 'Spotting Relative Clauses, Passive Voice & Formal Subjunctive',
    patternName: 'Doer vs Receiver Switch',
    keyReference: 'KS2 SATs Paper 1 · Clauses & Voice',
    summary: 'In **Active** voice the subject *does* the action; in **Passive** voice the subject *receives* the action (`was/were + past participle`).',
    steps: [
      {
        shortLabel: 'Relative Clauses',
        label: '1. Relative Pronouns Hook Extra Noun Detail',
        tiles: [
          { text: 'The castle,', tone: 'base' },
          { text: 'which', tone: 'violet', sub: 'relative pronoun' },
          { text: 'stood on a cliff,', tone: 'accent', sub: 'relative clause' },
          { text: 'echoed.', tone: 'base' }
        ],
        explanation: 'Common relative pronouns: **`who, which, that, whose, where, when`**. Extra non-essential relative clauses wear a pair of **commas, dashes, or brackets**.'
      },
      {
        shortLabel: 'Active vs Passive',
        label: '2. Flip Doer and Receiver to Spot Passive Voice',
        compare: [
          { kicker: 'Subject DOES action', title: 'Active Voice', body: '*The gale **blew down** the oak tree.*', example: 'Clear doer first', colour: '#2563eb' },
          { kicker: 'Subject RECEIVES action', title: 'Passive Voice', body: '*The oak tree **was blown down** (by the gale).*', example: 'Test: can you add “by zombies”?', colour: '#16a34a' }
        ],
        explanation: 'Passive voice always uses a form of **`be`** (`is, was, were, been`) + **past participle** — even when the doer is hidden!'
      },
      {
        shortLabel: 'Subjunctive Mood',
        label: '3. Formal Hypothetical / Demand Verb Forms',
        callout: {
          label: 'SATs Classic',
          headline: '“If I **were** Prime Minister…” · “We demand that he **be** present.”',
          detail: 'Uses **were** (even with *I/he/she*) for unreal wishes, and bare **be** / base verb after formal verbs like *insist, request, demand*.',
          colour: '#7c3aed'
        },
        explanation: 'Spotting **`were`** or bare **`be`** in formal sentences flags the **subjunctive** straight away.'
      }
    ],
    quiz: {
      prompt: 'Which sentence is written in the **passive voice**?',
      options: [
        { id: 'act', label: 'The curator polished the silver compass.' },
        { id: 'pas', label: 'The silver compass was polished by the curator.' }
      ],
      answer: 'pas',
      okMessage: 'Spot on! *The silver compass* receives the action (`was polished`).',
      hintMessage: 'Look for **`was / were` + past participle** where the object comes first.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y6_punctuation',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_punctuation',
    objectiveId: 'spag.year6.punctuation.colons_semicolons',
    coversObjectives: ['spag.year6.punctuation.colons_semicolons', 'spag.year6.punctuation.hyphens_parenthesis'],
    shortLabel: 'Colons, Semi-Colons & Hyphens',
    title: 'Mastering Clause Boundaries (`;`, `:`, `—`) & Ambiguity Hyphens',
    patternName: 'Clause Boundary Scale',
    keyReference: 'KS2 SATs Paper 1 · Punctuation',
    summary: 'A **semi-colon `;`** joins two closely linked full sentences. A **colon `:`** introduces a list or explanation. **Hyphens `-`** glue words to stop funny confusion!',
    steps: [
      {
        shortLabel: 'Semi-Colon ( ; )',
        label: '1. Semi-Colon Joins Two Full Sentences',
        callout: {
          label: 'Two Equal Clauses',
          headline: 'The wind rose; the sails filled.',
          detail: 'Both halves make complete sense on their own — a comma alone would be a **comma splice**!',
          colour: '#7c3aed'
        },
        explanation: 'Use a **semi-colon** to link two closely related main clauses smoothly without “and” or “but”.'
      },
      {
        shortLabel: 'Colon ( : )',
        label: '2. Colon Points Forwards to What Comes Next',
        rows: [
          { label: 'Before a list', detail: 'Pack three items: map, torch and coat.', colour: '#2563eb' },
          { label: 'To explain', detail: 'There was one problem: the bridge was flooded.', colour: '#0f766e' }
        ],
        explanation: 'The words **before** a colon should usually form a complete sentence on their own.'
      },
      {
        shortLabel: 'Parenthesis',
        label: '3. Brackets ( ), Dashes — — or Commas , ,',
        tiles: [
          { text: 'The castle', tone: 'base' },
          { text: '— built in 1180 —', tone: 'accent', sub: 'Extra detail (removable!)' },
          { text: 'still stands.', tone: 'base' }
        ],
        explanation: 'Lift out the parenthesis and the remaining sentence must still make **complete grammatical sense**!'
      },
      {
        shortLabel: 'Hyphens ( - )',
        label: '4. Hyphens Rescue Funny Meanings!',
        compare: [
          { kicker: 'With Hyphen (-)', title: 'man-eating shark', body: 'A shark that eats people!', example: 'two-metre plank', colour: '#16a34a' },
          { kicker: 'Without Hyphen', title: 'man eating shark', body: 'A man eating a plate of shark!', example: 're-cover vs recover', colour: '#d97706' }
        ],
        explanation: 'Use hyphens in compound adjectives before a noun (well-known author, twenty-four hours).'
      }
    ],
    quiz: {
      prompt: 'Choose the right punctuation mark: *“The lighthouse dimmed ____ thick sea fog rolled across the bay.”*',
      options: [
        { id: 'semi', label: 'Semi-colon ( ; ) — joins two closely linked main clauses' },
        { id: 'comma', label: 'Comma alone ( , )' },
        { id: 'apost', label: 'Apostrophe ( ’ )' }
      ],
      answer: 'semi',
      okMessage: 'Exact! Both sides are complete sentences linked in meaning, so a **semi-colon (`;`)** separates them cleanly.',
      hintMessage: 'Check if both halves can stand alone as full sentences — a comma alone would be a comma splice!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y6_homophones',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_spelling_homophones',
    objectiveId: 'spag.year6.spelling.homophones',
    shortLabel: 'KS2 Homophones Cheat Sheet',
    title: 'Never Mix Up `practise/practice`, `affect/effect` or `their/there/they’re`',
    patternName: 'Sound-Alike Meaning Pairs',
    keyReference: 'KS2 SATs Paper 2 · Homophones',
    summary: 'Homophones sound identical aloud but have different meanings and spellings. Use **letter clues** (`c = noun`, `s = verb`, `e = envelopes`) to nail every one!',
    steps: [
      {
        shortLabel: 'c = Noun / s = Verb',
        label: '1. UK Noun vs Verb Pairs (c vs s)',
        compare: [
          { kicker: 'NOUN (thing / event)', title: 'Uses c (like ice)', body: 'Put “the” or “my” in front.', example: 'football **practice** · good **advice**', colour: '#2563eb' },
          { kicker: 'VERB (action)', title: 'Uses s (action)', body: 'Put “to” in front or add -ed/-ing.', example: 'to **practise** · please **advise**', colour: '#16a34a' }
        ],
        explanation: 'The exact same rule fits licence/license and device/devise!'
      },
      {
        shortLabel: 'Letter Hooks',
        label: '2. One Clue Letter Inside Tricky Confusables',
        rows: [
          { label: 'stationery / stationary', detail: '**e** = envelopes · **a** = at rest', note: 'Buy pens at a station**e**ry shop; a parked bus is station**a**ry.', colour: '#7c3aed' },
          { label: 'dessert / desert', detail: 'de**ss**ert = 2 s for **s**weet pudding', note: 'Dry sandy **desert** only has one s!', colour: '#d97706' },
          { label: 'principle / principal', detail: 'princip**le** = ru**le**', note: 'A **principal** is the headteacher (your pal).', colour: '#16a34a' }
        ],
        explanation: 'Picture one key letter inside the word so you never hesitate in Paper 2.'
      },
      {
        shortLabel: 'affect vs effect',
        label: '3. Action Verb vs End Result',
        compare: [
          { kicker: 'a = Action Verb', title: 'affect', body: 'To change or make a difference.', example: 'Rain may **affect** the match.', colour: '#2563eb' },
          { kicker: 'e = End Result (Noun)', title: 'effect', body: 'The outcome or result itself.', example: 'The rain had a muddy **effect**.', colour: '#7c3aed' }
        ],
        explanation: 'Remember the shortcut **RAVEN**: **R**emember **A**ffect **V**erb, **E**ffect **N**oun!'
      },
      {
        shortLabel: 'Swap Test',
        label: '4. Expand Apostrophes Aloud to Check',
        rows: [
          { label: 'they’re / their / there', detail: 'they’re = **they are**', note: '**their** = belonging · **there** = place.', colour: '#2563eb' },
          { label: 'who’s / whose', detail: 'who’s = **who is**', note: '**whose** = belonging to whom.', colour: '#7c3aed' },
          { label: 'it’s / its', detail: 'it’s = **it is**', note: '**its** = belonging to it (no apostrophe!).', colour: '#16a34a' }
        ],
        explanation: 'If the expanded two words sound silly, drop the apostrophe!'
      }
    ],
    quiz: {
      prompt: 'Choose the right word: *“Remember to ____ your spellings before Friday.”*',
      options: [
        { id: 'practise', label: 'practise (action verb: “to practise”)' },
        { id: 'practice', label: 'practice (naming noun)' }
      ],
      answer: 'practise',
      okMessage: 'Spot on! In UK English, **`practise` (with `s`)** is the verb and **`practice` (with `c`)** is the noun.',
      hintMessage: 'It follows **`to`**, so it names an action (verb) — remember `s` for action!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y3_sentences_morph',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    topicId: 'spag_y3_sentences_morph',
    objectiveId: 'spag.year3.sentences.types',
    coversObjectives: ['spag.year3.sentences.types', 'spag.year3.morphology.irregulars'],
    practiceTier: 1,
    shortLabel: 'Sentence Types & Irregulars',
    title: 'Statements, Questions, Commands, Exclamations & Irregulars',
    patternName: 'Four Sentence Signals + Rule-Breaker Bank',
    summary: 'Spot all 4 sentence types cleanly (including the UK exclamation rule!) and master irregular plurals and past verbs.',
    steps: [
      {
        shortLabel: '4 Sentence Types',
        label: '1. Four Jobs Every Sentence Can Do',
        rows: [
          { label: 'Statement ( . )', detail: 'Tells a fact or idea', note: 'e.g. *The harbour is calm.*', colour: '#2563eb' },
          { label: 'Question ( ? )', detail: 'Asks something directly', note: 'e.g. *Where is the map?*', colour: '#7c3aed' },
          { label: 'Command ( . or ! )', detail: 'Starts with a bossy verb', note: 'e.g. *Close the wooden gate.*', colour: '#d97706' },
          { label: 'Exclamation ( ! )', detail: 'Starts with What or How + verb', note: 'e.g. *What a bright star it is!*', colour: '#16a34a' }
        ],
        explanation: 'UK KS2 rule: a short shout like *“Watch out!”* is a **command**, NOT an exclamation sentence!'
      },
      {
        shortLabel: 'Irregular Plurals',
        label: '2. Plurals That Skip Adding -s',
        compare: [
          { kicker: 'Vowel / Word Change', title: 'mice · geese · teeth', body: 'child → children · foot → feet.', example: 'never “mouses”', colour: '#2563eb' },
          { kicker: '-f / -fe → -ves', title: 'leaves · knives · wolves', body: 'Swap -f or -fe for **-ves**.', example: '1 leaf → 5 leaves', colour: '#16a34a' }
        ],
        explanation: 'Say each pair aloud — irregular plurals sound very different from plain -s endings.'
      },
      {
        shortLabel: 'Unchanged Plurals',
        label: '3. Watch Nouns That Stay Identical!',
        callout: {
          label: 'Zero Change',
          headline: 'one sheep → five sheep · one deer → three deer',
          detail: 'Never add “-s” to **sheep**, **deer**, or **aircraft** — the number word tells you it is plural!',
          colour: '#7c3aed'
        },
        explanation: 'Read the whole sentence to check whether one or many is meant.'
      },
      {
        shortLabel: 'Irregular Verbs',
        label: '4. Past-Tense Verbs Without -ed',
        chain: [
          { tag: 'teach', label: 'taught', colour: '#2563eb' },
          { tag: 'catch', label: 'caught', colour: '#7c3aed' },
          { tag: 'write', label: 'wrote', colour: '#16a34a' }
        ],
        explanation: 'Never write *teached*, *catched* or *writed* — learn each pair together!'
      }
    ],
    quiz: {
      prompt: 'Which sentence is a true UK **Exclamation sentence**?',
      options: [
        { id: 'A', label: 'How bright the lighthouse gleams!' },
        { id: 'B', label: 'Watch out!' },
        { id: 'C', label: 'The lighthouse is very bright.' }
      ],
      answer: 'A',
      okMessage: 'Spot on! It starts with **`How`**, includes the verb **`gleams`**, and ends with **`!`**. ',
      hintMessage: 'Check for a sentence beginning with **`What`** or **`How`** AND containing a **verb**.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y6_vocab_roots',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_vocab_roots',
    objectiveId: 'spag.year6.vocab.synonyms_antonyms',
    coversObjectives: ['spag.year6.vocab.synonyms_antonyms', 'spag.year6.vocab.greek_latin_roots'],
    practiceTier: 1,
    shortLabel: 'Synonyms, Antonyms & Roots',
    title: 'Precision Vocabulary & Greek/Latin Word Roots',
    patternName: 'Meaning Spectrum + Root Decoder',
    summary: 'Distinguish synonyms from antonyms in context and decode unfamiliar SATs words using Greek and Latin roots.',
    steps: [
      {
        shortLabel: 'Syn vs Ant',
        label: '1. Same Family vs Exact Opposite',
        compare: [
          { kicker: 'SYNonym = Same', title: 'Matching Meaning', body: 'tranquil ≈ **peaceful** · commence ≈ **begin**.', example: 'Same direction', colour: '#16a34a' },
          { kicker: 'ANTonym = Against', title: 'Opposite Meaning', body: 'scarce ↔ **abundant** · opaque ↔ **transparent**.', example: 'Opposite pole', colour: '#dc2626' }
        ],
        explanation: 'Always check whether your choice matches the **exact word class** (noun, verb, adjective).'
      },
      {
        shortLabel: 'Greek Roots',
        label: '2. High-Frequency Greek Roots',
        rows: [
          { label: 'tele', detail: 'far away', note: 'telescope · telephone', colour: '#2563eb' },
          { label: 'chron', detail: 'time', note: 'chronicle · chronological', colour: '#7c3aed' },
          { label: 'bio', detail: 'life', note: 'biology · biography', colour: '#16a34a' },
          { label: 'photo', detail: 'light', note: 'photograph · photosynthesis', colour: '#d97706' }
        ],
        explanation: 'Ancient Greek roots power lots of our **science and technology** vocabulary!'
      },
      {
        shortLabel: 'Latin Roots',
        label: '3. High-Frequency Latin Roots',
        rows: [
          { label: 'aqua', detail: 'water', note: 'aquarium · aquatic', colour: '#2563eb' },
          { label: 'port', detail: 'carry', note: 'portable · transport · import', colour: '#16a34a' },
          { label: 'spect', detail: 'look', note: 'inspect · spectator', colour: '#7c3aed' },
          { label: 'scrib / script', detail: 'write', note: 'describe · manuscript', colour: '#d97706' }
        ],
        explanation: 'Spotting one Latin root unlocks an entire **word family** at once.'
      },
      {
        shortLabel: 'Decode Trick',
        label: '4. Three-Step Decoder for Unfamiliar Words',
        chain: [
          { tag: 'Step 1', label: 'Split chunks', note: 'tele + scope', colour: '#2563eb' },
          { tag: 'Step 2', label: 'Match roots', note: 'far + look', colour: '#7c3aed' },
          { tag: 'Step 3', label: 'Check sentence', note: 'Does it fit?', colour: '#16a34a' }
        ],
        explanation: 'Even tricky SATs words become friendly when you break them into roots!'
      }
    ],
    quiz: {
      prompt: 'Knowing **`chron`** means *time* and **`ology`** means *study*, what is **chronology**?',
      options: [
        { id: 'time', label: 'The order or study of events in time' },
        { id: 'water', label: 'The study of ocean waves' },
        { id: 'light', label: 'Drawing with bright light' }
      ],
      answer: 'time',
      okMessage: 'Brilliantly decoded! `chron` = **time**, just like *chronicle* and *synchronise*.',
      hintMessage: 'Connect `chron` to a word you know — such as a *chronicle* or *chronological* timeline.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y6_sats_style',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_sats_style',
    objectiveId: 'spag.year6.grammar.subject_object',
    coversObjectives: ['spag.year6.grammar.subject_object', 'spag.year6.grammar.formal_register_tags', 'spag.year6.punctuation.bullets_ellipsis', 'spag.year6.cohesion.adverbials'],
    practiceTier: 1,
    shortLabel: 'Subject/Object, Register & Cohesion',
    title: 'Subject vs Object, Formal Tags, Bullets & Cohesion',
    patternName: 'SVO Map + Tone & Link Checklist',
    summary: 'Unlock active/passive with SVO roles, match question tags, keep bullet lists consistent, and link ideas smoothly.',
    steps: [
      {
        shortLabel: 'Subject & Object',
        label: '1. Who Acts (Subject) vs Who Receives (Object)',
        chain: [
          { tag: 'Subject (does it)', label: 'The baker', colour: '#2563eb' },
          { tag: 'Verb (action)', label: 'iced', colour: '#d97706' },
          { tag: 'Object (receives)', label: 'the cake.', colour: '#16a34a' }
        ],
        explanation: 'Spot the **verb** first! Ask *"Who iced?"* → **subject**. Ask *"Iced what?"* → **object**.'
      },
      {
        shortLabel: 'Question Tags',
        label: '2. Flip-Sign Question Tags Keep the Same Verb',
        rows: [
          { label: 'Positive → Negative', detail: '“She lives here, **doesn’t she?**”', note: 'can → can’t · were → weren’t', colour: '#7c3aed' },
          { label: 'Negative → Positive', detail: '“He isn’t late, **is he?**”', note: 'won’t → will · didn’t → did', colour: '#2563eb' }
        ],
        explanation: 'Copy the **same auxiliary verb**, then flip positive ↔ negative!'
      },
      {
        shortLabel: 'Formal Register',
        label: '3. Spot Formal Standard English vs Everyday Speech',
        compare: [
          { kicker: 'Formal Standard English', title: '“We should have left early.”', body: 'Use full words (**we are**, **those**) and precise verbs (**discover**).', example: 'Zero slang', colour: '#0f766e' },
          { kicker: 'Avoid Informal Slips', title: 'No “should of” or “them”', body: 'Watch out for double negatives like *didn’t see nothing*.', example: 'discover vs suss out', colour: '#d97706' }
        ],
        explanation: 'Formal letters skip contractions and chatty idioms.'
      },
      {
        shortLabel: 'Bullets & Cohesion',
        label: '4. Cohesive Links, Ellipsis (…) & Consistent Bullets',
        rows: [
          { label: 'Add an idea', detail: 'Furthermore, · In addition,', colour: '#16a34a' },
          { label: 'Show contrast', detail: 'However, · Nevertheless,', colour: '#d97706' },
          { label: 'Show result', detail: 'Consequently, · Therefore,', colour: '#2563eb' },
          { label: 'Ellipsis & bullets', detail: 'Exactly 3 dots (…) · Matching bullet style', note: 'Keep every bullet either all lowercase fragments OR all capitalised full sentences.', colour: '#7c3aed' }
        ],
        explanation: 'Signpost adverbials guide your reader cleanly from one paragraph to the next.'
      }
    ],
    quiz: {
      prompt: 'Which question tag correctly finishes: **“They were early, ____”**?',
      options: [
        { id: 'werent', label: 'weren’t they?' },
        { id: 'were', label: 'were they?' },
        { id: 'didnt', label: 'didn’t they?' }
      ],
      answer: 'werent',
      okMessage: 'Exact match! Positive **`were`** flips to negative **`weren’t they?`**',
      hintMessage: 'Keep the verb **`were`** and flip it from positive to negative.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y3_bridge_y45',
    moduleId: 'english-spag',
    yearGroup: 'year3',
    topicId: 'spag_y3_bridge_y45',
    objectiveId: 'spag.year3.bridge.fronted_adverbials',
    coversObjectives: ['spag.year3.bridge.fronted_adverbials', 'spag.year3.bridge.plural_se'],
    practiceTier: 1,
    shortLabel: 'Y4/Y5 Bridge: Adverbials & Plurals',
    title: 'Fronted Adverbial Commas, Plural Possession & Standard English',
    patternName: 'Comma Pause + Owner Test',
    summary: 'Stretch into Year 4/5 grammar early: place commas after fronted openers, nail `girls’` vs `children’s`, and check `was/were`.',
    steps: [
      {
        shortLabel: 'Fronted Adverbial',
        label: '1. Put a Comma Right After the Opener',
        chain: [
          { tag: 'WHEN / WHERE / HOW', label: 'Before sunrise', colour: '#2563eb' },
          { tag: 'Comma!', label: ',', colour: '#dc2626' },
          { tag: 'Main Clause', label: 'the boats left.', colour: '#16a34a' }
        ],
        explanation: 'Even a **one-word** fronted adverbial (*Suddenly,* / *Carefully,*) takes a comma right after it.'
      },
      {
        shortLabel: 'Plural Possession',
        label: '2. Regular -s’ vs Irregular ’s',
        compare: [
          { kicker: 'Plural Ends in -s', title: 'Add ’ AFTER the s', body: 'the girls’ boots (several girls share boots).', example: 'teachers’ room', colour: '#2563eb' },
          { kicker: 'Irregular Plural', title: 'Add ’s Normally', body: 'children, men, women and sheep do not end in -s.', example: 'children’s coats', colour: '#7c3aed' }
        ],
        explanation: 'Ask: **“Who owns it?”** Put the apostrophe immediately after that exact owner word!'
      },
      {
        shortLabel: 'Standard English',
        label: '3. Fix Everyday Verb Slips',
        rows: [
          { label: 'we / they', detail: 'We **were** (not was)', colour: '#16a34a' },
          { label: 'did vs done', detail: 'They **did** (not done)', colour: '#2563eb' },
          { label: 'saw vs seen', detail: 'I **saw** (not seen)', colour: '#7c3aed' },
          { label: 'those vs them', detail: '**Those** books (not them)', colour: '#d97706' }
        ],
        explanation: 'Standard English matches every subject cleanly with the right verb form.'
      },
      {
        shortLabel: 'Helper Test',
        label: '4. “Done” & “Seen” Always Need a Helper!',
        callout: {
          label: 'Quick Ear Check',
          headline: 'has / have / had + done or seen',
          detail: 'Say *“I **saw** the owl”* (no helper) OR *“I **have seen** the owl”* (with helper **have**).',
          colour: '#0f766e'
        },
        explanation: 'If there is no **has / have / had**, use **did** and **saw**!'
      }
    ],
    quiz: {
      prompt: 'Which sentence punctuates a **fronted adverbial** accurately?',
      options: [
        { id: 'A', label: 'Under the oak bridge, trout drifted calmly.' },
        { id: 'B', label: 'Under the oak bridge trout drifted calmly.' },
        { id: 'C', label: 'Under, the oak bridge trout drifted calmly.' }
      ],
      answer: 'A',
      okMessage: 'Spot on! Place one comma right after the full fronted phrase **`Under the oak bridge,`**. ',
      hintMessage: 'Find where the **place opener** finishes before the main action (*trout drifted*).'
    }
  }),
  buildVisualLesson({
    id: 'lesson_spag_y6_bridge_y45',
    moduleId: 'english-spag',
    yearGroup: 'year6',
    topicId: 'spag_y6_bridge_y45',
    objectiveId: 'spag.year6.bridge.fronted_adverbials',
    coversObjectives: ['spag.year6.bridge.fronted_adverbials', 'spag.year6.bridge.plural_se'],
    practiceTier: 1,
    shortLabel: 'Y4/Y5 Gap-Fill: Adverbials & Plurals',
    title: 'SATs Warm-Up: Fronted Adverbials, Plurals & Standard Verbs',
    patternName: 'Boundary Check + Subject-Verb Match',
    summary: 'Quick KS2 GPS mark-savers: secure easy marks on fronted commas, plural possessive apostrophes and `was/were`.',
    steps: [
      {
        shortLabel: 'Fronted Comma',
        label: '1. Never Split a Fronted Phrase in Half',
        callout: {
          label: 'SATs GPS Check',
          headline: 'After checking his compass, Ben turned east.',
          detail: 'Read the sentence up to the subject (**Ben**) — put the comma right there!',
          colour: '#2563eb'
        },
        explanation: 'This avoids losing an easy Paper 1 mark to missing or misplaced commas.'
      },
      {
        shortLabel: 'Owner Test',
        label: '2. Singular vs Plural Possessive Test',
        compare: [
          { kicker: 'One owner', title: 'the girl’s bag', body: 'Owner word = girl → apostrophe goes **before s**.', example: '1 owner', colour: '#16a34a' },
          { kicker: 'Many owners', title: 'the girls’ bags', body: 'Owner word = girls → apostrophe goes **after s**.', example: '2+ owners', colour: '#7c3aed' }
        ],
        explanation: 'Cover everything after the owner word first so you know where to place the apostrophe!'
      },
      {
        shortLabel: 'Irregular Owners',
        label: '3. Irregular Plurals Keep ’s',
        callout: {
          label: 'SATs Classic',
          headline: 'children’s · men’s · women’s · sheep’s',
          detail: 'These plurals do not end in -s, so they **never** become *childrens’*!',
          colour: '#7c3aed'
        },
        explanation: 'Check whether the plural noun already ends in **s** before putting the apostrophe after it.'
      },
      {
        shortLabel: 'Standard Verbs',
        label: '4. Classic SATs Verb Check',
        rows: [
          { label: 'saw / seen', detail: 'I **saw** · I have **seen**', colour: '#2563eb' },
          { label: 'did / done', detail: 'We **did** · We have **done**', colour: '#16a34a' },
          { label: 'were', detail: 'We **were** · You **were**', colour: '#7c3aed' },
          { label: 'came / come', detail: 'He **came** · He has **come**', colour: '#d97706' }
        ],
        explanation: 'Read aloud checking whether **has / have / had** sits in front of the verb.'
      }
    ],
    quiz: {
      prompt: 'Which shows backpacks belonging to **more than one child**?',
      options: [
        { id: 'A', label: 'The children’s backpacks' },
        { id: 'B', label: 'The childrens’ backpacks' },
        { id: 'C', label: 'The childrens’s backpacks' }
      ],
      answer: 'A',
      okMessage: 'Nailed it! **`children`** is already plural without `-s`, so add **`’s`**!',
      hintMessage: 'Cover everything after the owner word: the plural noun is **`children`** (no `s`!).'
    }
  })
];

const ALL_SPAG_LESSONS = [...SPELLING_LESSONS, ...EXTRA_SPAG_LESSONS];

export function getSpagConceptLesson(objectiveId) {
  if (!objectiveId) return null;
  const exact = ALL_SPAG_LESSONS.find(l => l.objectiveId === objectiveId);
  if (exact) return exact;
  return ALL_SPAG_LESSONS.find(l => (l.coversObjectives || []).includes(objectiveId)) || null;
}

export function listSpagConceptLessons(yearGroup = null) {
  return yearGroup ? ALL_SPAG_LESSONS.filter(l => l.yearGroup === yearGroup) : [...ALL_SPAG_LESSONS];
}
