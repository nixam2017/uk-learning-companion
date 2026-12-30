/**
 * Visual & Animated Concept Lessons for English Reading Comprehension (DfE 2a & 2d).
 * Surfaced post-evaluation or via Topic Learn buttons—never interrupting live tests.
 */

import { buildVisualLesson } from '../shared/lesson_engine.js';

const READING_LESSONS = [
  {
    id: 'lesson_reading_inference_eq',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    objectiveId: 'reading.year6.inference_2d',
    y3ObjectiveId: 'reading.year3.inference_2d',
    coversObjectives: [
      'reading.year3.inference_2d',
      'reading.year6.inference_2d',
      'reading.year3.summary_2c',
      'reading.year6.summary_2c'
    ],
    practiceTier: 2,
    shortLabel: 'Inference Equation',
    title: 'The Inference Equation: Text Clue + What You Know',
    patternName: 'Clue + Schema = Inference',
    keyReference: 'Reading Comprehension · Inference & Textual Evidence',
    summary: 'Authors rarely spell out every feeling directly. Combine exact text clues with your own real-life knowledge, then lock onto the proving sentence.',
    steps: [
      {
        shortLabel: 'Spot the Clue',
        label: '1. Notice what the author SHOWS rather than tells',
        renderVisual: () => `
          <div style="max-width:560px;padding:14px 16px;border-radius:12px;border:1px solid var(--border);background:var(--surface-alt);line-height:1.7;font-size:1.03rem;">
            “Arthur <mark class="passage-vocab-mark anim-flow-pop" style="animation-delay:0.15s;">swallowed hard</mark>; a single tremor would snap the hairspring <mark class="passage-vocab-mark anim-flow-pop" style="animation-delay:0.45s;">finer than a spider’s filament</mark>.”
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.75s;">Clue 1: Swallowed hard</span>
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.95s;">Clue 2: Fragile filament</span>
          </div>
        `,
        explanation: 'The text never uses the word "nervous" or "anxious". Instead, it gives you two physical clues: swallowing hard and worrying about a delicate spring.'
      },
      {
        shortLabel: 'Add Schema',
        label: '2. Build the Inference Equation step by step',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;max-width:620px;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;min-width:155px;border-top:3px solid #2563eb;">
              <div class="brand-sub">1. Text Clue</div>
              <strong>Swallowed hard before touching fragile wire</strong>
            </div>
            <span style="font-size:1.5rem;font-weight:900;" class="anim-flow-pop" style="animation-delay:0.25s;">+</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;min-width:155px;border-top:3px solid #0f766e;">
              <div class="brand-sub">2. Background Knowledge</div>
              <strong>People swallow hard under intense pressure</strong>
            </div>
            <span style="font-size:1.5rem;font-weight:900;" class="anim-flow-pop" style="animation-delay:0.55s;">=</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.7s;min-width:165px;border:2px solid var(--success);background:var(--success-bg);">
              <div class="brand-sub">3. Inference</div>
              <strong>Arthur felt tense and feared making a mistake!</strong>
            </div>
          </div>
        `,
        explanation: 'An inference is NOT a wild guess: it sits on the equals sign combining real words from the text with what you know about human behaviour.'
      },
      {
        shortLabel: 'Prove It',
        label: '3. Lock onto exact Point -> Evidence for 2-mark SATs questions',
        renderVisual: () => `
          <svg viewBox="0 0 420 120" width="100%" style="max-width:440px;">
            <rect x="10" y="20" width="150" height="72" rx="12" fill="var(--success-bg)" stroke="var(--success)" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.05s;" />
            <text x="85" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)" class="anim-flow-pop" style="animation-delay:0.1s;">YOUR POINT</text>
            <text x="85" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)" class="anim-flow-pop" style="animation-delay:0.15s;">Tense &amp; delicate task</text>

            <path d="M 164 56 L 246 56" stroke="var(--primary)" stroke-width="3" fill="none" stroke-linecap="round" class="anim-draw-arc" style="animation-delay:0.4s;" />
            <polygon points="244,50 256,56 244,62" fill="var(--primary)" class="anim-flow-pop" style="animation-delay:0.65s;" />

            <rect x="260" y="20" width="150" height="72" rx="12" fill="var(--accent-bg)" stroke="var(--primary)" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.75s;" />
            <text x="335" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary)" class="anim-flow-pop" style="animation-delay:0.8s;">PROVEN BY TEXT</text>
            <text x="335" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)" class="anim-flow-pop" style="animation-delay:0.85s;">“swallowed hard”</text>
          </svg>
        `,
        explanation: 'On 2-mark KS2 SATs items and tap-sentence questions, always check that your chosen sentence directly proves the feeling or reason you picked.'
      }
    ],
    tryIt: {
      promptText: 'Read: "Nadia tugged her waterproof hood lower, refusing to let Omar see how briskly she kept glancing at their damp map." What best completes the Inference Equation?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'hide', label: 'Nadia felt worried about getting lost, yet stayed calm to protect Omar.' },
          { id: 'bored', label: 'Nadia hated wearing her waterproof coat because it was too warm.' },
          { id: 'race', label: 'Nadia wanted to finish walking fast so she could read a comic.' }
        ];
        return `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(520px,100%);">
            ${opts.map(o => `
              <button type="button" class="choice-btn ${input.choice === o.id ? 'selected' : ''}" data-lesson-choice="${o.id}" style="text-align:left;">
                ${o.label}
              </button>
            `).join('')}
          </div>
        `;
      },
      check(input) {
        if (input.choice === 'hide') {
          return {
            correct: true,
            message: 'Spot on! "Briskly glancing at the map" signals worry, while "refusing to let Omar see" shows care and self-control.'
          };
        }
        return {
          correct: false,
          message: 'Look at the two clues: "refusing to let Omar see" + "briskly glancing at their damp map". Why would she hide map-checks from her brother?'
        };
      }
    }
  },

  {
    id: 'lesson_reading_context_clues',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    objectiveId: 'reading.year6.vocab_2a',
    y3ObjectiveId: 'reading.year3.vocab_2a',
    coversObjectives: [
      'reading.year3.vocab_2a',
      'reading.year6.vocab_2a',
      'reading.year3.language_2g',
      'reading.year6.language_2g',
      'reading.year3.retrieval_2b',
      'reading.year6.retrieval_2b'
    ],
    practiceTier: 2,
    shortLabel: 'Context-Clue Detective',
    title: 'Context-Clue Detective: Unlocking Unfamiliar Words',
    patternName: 'Read Around + Word Parts + Swap Test',
    keyReference: 'Reading Comprehension · Vocabulary in Context',
    summary: 'When you meet a tough word in an exam, never panic: read the sentence before and after it, check word parts, then test your replacement word.',
    steps: [
      {
        shortLabel: 'Read Around',
        label: '1. Look BEFORE and AFTER the mystery word for nearby clues',
        renderVisual: () => `
          <div style="max-width:560px;padding:14px 16px;border-radius:12px;border:1px solid var(--border);background:var(--surface-alt);line-height:1.7;font-size:1.03rem;">
            “The sea <span class="pill anim-flow-pop" style="animation-delay:0.1s;padding:2px 8px;">solidified like setting concrete</span>, <mark class="passage-vocab-mark anim-flow-pulse">immobilising</mark> the ship <span class="pill anim-flow-pop" style="animation-delay:0.45s;padding:2px 8px;">eighty miles short</span>.”
          </div>
          <div class="brand-sub anim-flow-pop" style="animation-delay:0.75s;">Notice how “solidified like setting concrete” directly hints at being locked still!</div>
        `,
        explanation: 'Examiners choose rare words whose meaning can ALWAYS be worked out from surrounding clues in the paragraph.'
      },
      {
        shortLabel: 'Crack Parts',
        label: '2. Split prefixes and roots when available',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;min-width:115px;">
              <div class="brand-sub">Prefix</div>
              <strong>im-</strong>
              <span class="brand-sub">(not)</span>
            </div>
            <span style="font-weight:900;">+</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;min-width:125px;">
              <div class="brand-sub">Root</div>
              <strong>mobil(e)</strong>
              <span class="brand-sub">(able to move)</span>
            </div>
            <span style="font-weight:900;">=</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.65s;min-width:160px;background:var(--success-bg);border:2px solid var(--success);">
              <div class="brand-sub">Combined Meaning</div>
              <strong>Stopping movement!</strong>
            </div>
          </div>
        `,
        explanation: 'Prefixes like un-, im-, in-, dis-, re- and sub- unlock dozens of Year 6 words in seconds.'
      },
      {
        shortLabel: 'Swap Test',
        label: '3. Drop your synonym right back into the original sentence',
        renderVisual: () => `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(540px,100%);">
            <div class="banner banner-ok anim-flow-pop" style="animation-delay:0.15s;">
              ✅ “solidified like setting concrete, <strong>locking still</strong> the ship...” → Fits logically!
            </div>
            <div class="banner banner-warn anim-flow-pop" style="animation-delay:0.55s;">
              ❌ “solidified like setting concrete, <strong>speeding up</strong> the ship...” → Clashes with concrete!
            </div>
          </div>
        `,
        explanation: 'Always run the Swap Test back inside the full sentence—an answer that fights the surrounding sentence cannot be right.'
      }
    ],
    tryIt: {
      promptText: 'Read: "Banning fishing nets gave dormant spores on sunken boulders a fair chance to wake up and grow." Using context clues, what does "dormant" mean?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'sleep', label: 'Resting quietly in a sleeping, inactive state until conditions improve' },
          { id: 'noisy', label: 'Making loud bubbling noises across shallow rocks' },
          { id: 'broken', label: 'Permanently dead and turned into fine white chalk' }
        ];
        return `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(520px,100%);">
            ${opts.map(o => `
              <button type="button" class="choice-btn ${input.choice === o.id ? 'selected' : ''}" data-lesson-choice="${o.id}" style="text-align:left;">
                ${o.label}
              </button>
            `).join('')}
          </div>
        `;
      },
      check(input) {
        if (input.choice === 'sleep') {
          return {
            correct: true,
            message: 'Great detective work! "Chance to wake up and grow" shows the spores were resting/inactive rather than dead.'
          };
        }
        return {
          correct: false,
          message: 'Use the Swap Test with the clue right after: "...wake up and grow". Only living, resting spores can wake up!'
        };
      }
    }
  }
];

function adaptLessonForObjective(lesson, targetObjectiveId) {
  if (!targetObjectiveId) return lesson;
  const isY3 = String(targetObjectiveId).includes('.year3.');
  return {
    ...lesson,
    yearGroup: isY3 ? 'year3' : 'year6',
    objectiveId: isY3 && lesson.y3ObjectiveId ? lesson.y3ObjectiveId : targetObjectiveId
  };
}

const EXTRA_READING_LESSONS = [
  // Year 3 — All 4 Stage 1 Skills + Non-Fiction + Poetry
  buildVisualLesson({
    id: 'lesson_read_y3_context',
    moduleId: 'english-reading',
    yearGroup: 'year3',
    topicId: 'reading_y3_skill_context',
    objectiveId: 'reading.year3.vocab_2a',
    shortLabel: 'Y3 Word Clues & Similes',
    title: 'Unlocking Unknown Words & Similes (`like` / `as`)',
    patternName: 'Surrounding-Clue Detective',
    keyReference: 'Reading Stage 1 · Word Meaning (2a)',
    summary: 'When a tricky word pops up, re-read the words **before and after it** — authors plant clues right beside it!',
    steps: [
      {
        shortLabel: 'Read Around',
        label: '1. Use the Neighbour-Word Clue',
        callout: {
          label: 'Example Extract',
          headline: '“The **famished** puppy gobbled three bowls of food in seconds.”',
          detail: '*“gobbled three bowls in seconds”* tells us **famished** means **very hungry**!',
          colour: '#2563eb'
        },
        explanation: 'Cover the tricky word, guess a friendly replacement word, then check it fits!'
      },
      {
        shortLabel: 'Spot Similes',
        label: '2. Similes Paint Pictures Using `like` or `as`',
        compare: [
          { kicker: 'Uses “like”', title: '“swift **like** a kestrel”', body: 'Compares speed to a diving bird.', example: 'like a kestrel', colour: '#7c3aed' },
          { kicker: 'Uses “as ... as”', title: '“**as** cold **as** frost”', body: 'Shows the freezing temperature vividly.', example: 'as cold as frost', colour: '#0284c7' }
        ],
        explanation: 'Ask: *What picture does that comparison pop into my head?*'
      },
      {
        shortLabel: 'Check & Swap',
        label: '3. Test Your Word Choice Back Inside the Sentence',
        callout: {
          label: 'Quick Check',
          headline: 'Swap in your guess — does the mood and sense still match?',
          detail: 'If “very hungry puppy gobbled three bowls” reads smoothly, your clue worked!',
          colour: '#16a34a'
        },
        explanation: 'Never pick an option that matches *only* the first letter without checking meaning!'
      }
    ],
    quiz: {
      prompt: '“The **timid** hedgehog curled tight when a leaf rustled.” What does **timid** mean?',
      options: [
        { id: 'shy', label: 'Shy or easily frightened' },
        { id: 'loud', label: 'Noisy and bold' }
      ],
      answer: 'shy',
      okMessage: 'Exact! Curling up tight at a tiny leaf rustle shows **timid** means shy or nervous.',
      hintMessage: 'Think about *why* the hedgehog curled into a ball at a tiny sound.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y3_sequence',
    moduleId: 'english-reading',
    yearGroup: 'year3',
    topicId: 'reading_y3_skill_sequence',
    objectiveId: 'reading.year3.summary_2c',
    shortLabel: 'Y3 Story Order & Main Idea',
    title: 'Putting Events in Order & Finding the Big Idea',
    patternName: 'First → Next → Finally Strip',
    keyReference: 'Reading Stage 1 · Sequence (2c)',
    summary: 'Follow time connectives (*first, then, after, finally*) to order events, and summarise each paragraph in **one short headline**.',
    steps: [
      {
        shortLabel: 'Time Clues',
        label: '1. Spot Time-Order Signposts',
        chain: [
          { tag: '1st', label: 'First / Early', colour: '#2563eb' },
          { tag: '2nd', label: 'Next / Soon', colour: '#7c3aed' },
          { tag: '3rd', label: 'Finally / Later', colour: '#16a34a' }
        ],
        explanation: 'Watch out! Sometimes authors mention what happened *earlier* using **`before` or `previously`** — read closely!'
      },
      {
        shortLabel: 'Main Idea',
        label: '2. Main Idea vs Small Detail',
        compare: [
          { kicker: 'Covers Whole Paragraph', title: 'Main Idea', body: '*How otters keep warm in icy rivers.*', example: 'The “umbrella” sentence', colour: '#16a34a' },
          { kicker: 'Just One Fact', title: 'Small Detail', body: '*An otter ate two fish at noon.*', example: 'Sits under the umbrella', colour: '#d97706' }
        ],
        explanation: 'Ask: *If this paragraph were a newspaper story, what would its 5-word headline be?*'
      },
      {
        shortLabel: 'Number Events',
        label: '3. Check Text Lines Before Choosing Order',
        callout: {
          label: 'Avoid Guessing',
          headline: 'Point back to Paragraph 1 → Paragraph 2 → Paragraph 3',
          detail: 'Order questions sometimes mix sentences from the end and beginning — match exact spots in the text!',
          colour: '#2563eb'
        },
        explanation: 'One quick scan catches reversed events every time.'
      }
    ],
    quiz: {
      prompt: 'Read: *“Before opening the parcel, Maya fetched scissors. Finally, she unfolded the kite.”* What happened **first**?',
      options: [
        { id: 'scis', label: 'Maya fetched scissors' },
        { id: 'kite', label: 'Maya unfolded the kite' }
      ],
      answer: 'scis',
      okMessage: 'Spot on! The word **`Before`** flags that fetching scissors happened FIRST.',
      hintMessage: 'Check the time word **`Before`** at the start of sentence 1.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y3_cause',
    moduleId: 'english-reading',
    yearGroup: 'year3',
    topicId: 'reading_y3_skill_cause_purpose',
    objectiveId: 'reading.year3.retrieval_2b',
    shortLabel: 'Y3 Cause, Effect & Purpose',
    title: 'Matching Why It Happened (Cause → Effect) & Author Purpose',
    patternName: 'Because-Arrow Finder',
    keyReference: 'Reading Stage 1 · Cause & Purpose',
    summary: 'The **cause** is *why* something happened; the **effect** is *what happened next*. Check whether an author writes to **inform, entertain, or persuade**.',
    steps: [
      {
        shortLabel: 'Cause → Effect',
        label: '1. Draw the Invisible `Because` Arrow',
        chain: [
          { tag: 'Cause (Why?)', label: 'Heavy snow fell', colour: '#2563eb' },
          { tag: 'So…', label: 'Roads closed', note: 'Effect (Result)', colour: '#d97706' }
        ],
        explanation: 'Watch connector words: **`because, so, since, therefore, as a result`**!'
      },
      {
        shortLabel: 'Author Purpose',
        label: '2. Three Main Reasons Authors Write (PIE)',
        tiles: [
          { text: 'Persuade', tone: 'warn', sub: 'Convince you (adverts)' },
          { text: 'Inform', tone: 'accent', sub: 'Teach facts (reports)' },
          { text: 'Entertain', tone: 'ok', sub: 'Enjoy a story / poem' }
        ],
        explanation: 'Headings + diagrams usually mean **Inform**; dialogue + suspense usually mean **Entertain**!'
      },
      {
        shortLabel: 'Spot Persuasion',
        label: '3. Commands & Questions Try to Persuade',
        callout: {
          label: 'Purpose Clue',
          headline: '“Save our park!” · “Don’t you want cleaner rivers?”',
          detail: 'Posters, leaflets, and letters using bold promises are trying to **change your mind**.',
          colour: '#d97706'
        },
        explanation: 'Ask *“What does the writer want me to think, feel, or do?”*'
      }
    ],
    quiz: {
      prompt: 'A leaflet says: *“Plant wildflowers today to save Britain’s buzzing bumblebees!”* Why was it written?',
      options: [
        { id: 'pers', label: 'To persuade readers to take action' },
        { id: 'story', label: 'To tell a fairy tale about giants' }
      ],
      answer: 'pers',
      okMessage: 'Exact! Strong command verbs (*“Plant today!”*) try to **persuade** you.',
      hintMessage: 'Is it telling a make-believe story or encouraging you to do something?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y3_inference_s1',
    moduleId: 'english-reading',
    yearGroup: 'year3',
    topicId: 'reading_y3_skill_inference',
    objectiveId: 'reading.year3.inference_2d',
    shortLabel: 'Y3 Character Feelings & Clues',
    title: 'Reading Facial Clues & Actions to Spot Feelings',
    patternName: 'Action → Feeling Bridge',
    keyReference: 'Reading Stage 1 · Inference (2d)',
    summary: 'Spot verbs describing **voice, face, or hands** (*slammed, whispered, beamed, trembled*) to know how a character feels inside.',
    steps: [
      {
        shortLabel: 'Body Clues',
        label: '1. Match Actions to Emotions',
        tiles: [
          { text: 'Crossed arms & frowned', tone: 'warn', sub: 'Grumpy / cross' },
          { text: 'Leapt & grinned', tone: 'ok', sub: 'Excited / proud' },
          { text: 'Hands trembled', tone: 'accent', sub: 'Nervous / cold' }
        ],
        explanation: 'Check the whole sentence so you don’t confuse *cold trembling* with *scared trembling*!'
      },
      {
        shortLabel: 'Saying Verbs',
        label: '2. Notice How Characters Speak',
        callout: {
          label: 'Clue Check',
          headline: '“Don’t wake the baby,” **whispered** Tom.',
          detail: 'The reporting verb **whispered** reveals Tom wants to be gentle and quiet.',
          colour: '#7c3aed'
        },
        explanation: 'Authors choose verbs like *snapped, groaned, cheered* deliberately.'
      },
      {
        shortLabel: 'Prove Your Guess',
        label: '3. Point to the Exact Clue Words',
        callout: {
          label: 'Detective Habit',
          headline: '“I think Ben feels ____ **because the text says** ____.”',
          detail: 'Always link feelings straight to an action or spoken word inside the story.',
          colour: '#16a34a'
        },
        explanation: 'Strong reading detectives never guess without a clue!'
      }
    ],
    quiz: {
      prompt: '“Ben’s shoulders slumped and he kicked a pebble slowly down the lane.” How does Ben feel?',
      options: [
        { id: 'sad', label: 'Disappointed or downhearted' },
        { id: 'thrilled', label: 'Cheerful and excited' }
      ],
      answer: 'sad',
      okMessage: 'Spot on! Slumped shoulders and kicking a pebble slowly show **disappointment**.',
      hintMessage: 'Picture someone walking with slumped shoulders — are they celebrating or feeling low?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y3_nonfiction',
    moduleId: 'english-reading',
    yearGroup: 'year3',
    topicId: 'reading_y3_nonfiction',
    objectiveId: 'reading.year3.retrieval_2b',
    shortLabel: 'Y3 Non-Fiction Fact Finding',
    title: 'Using Subheadings & Keywords to Find Facts Fast',
    patternName: 'Scan-and-Verify Method',
    keyReference: 'Year 3 Reading · Non-Fiction (2b)',
    summary: 'Never re-read a whole leaflet from word 1 for a fact! Scan **subheadings** and spot the **keyword** from the question.',
    steps: [
      {
        shortLabel: 'Scan Steps',
        label: '1. Three Quick Fact-Finding Steps',
        chain: [
          { tag: '1', label: 'Spot Keyword', note: 'e.g. “diet” / “habitat”', colour: '#2563eb' },
          { tag: '2', label: 'Pick Subheading', note: 'Jump right there', colour: '#7c3aed' },
          { tag: '3', label: 'Verify Sentence', note: 'Read full line', colour: '#16a34a' }
        ],
        explanation: 'Captions under pictures and bold glossary words often hide sneaky quiz answers!'
      },
      {
        shortLabel: 'Watch Synonyms',
        label: '2. Questions Sometimes Swap Words',
        callout: {
          label: 'Clever Trap',
          headline: 'Question asks “What does it **eat**?” → Text says “**feeds on** worms.”',
          detail: 'Don’t only hunt for exact matching letters — look for words with the **same meaning**!',
          colour: '#d97706'
        },
        explanation: 'Checking the whole sentence stops careless mistakes.'
      },
      {
        shortLabel: 'Check Labels',
        label: '3. Read Diagrams, Boxes & Glossaries Too',
        callout: {
          label: 'Bonus Clues',
          headline: 'Fact boxes and photo captions count as part of the text!',
          detail: 'Check bold **glossary words** at the bottom when a science or history word looks unfamiliar.',
          colour: '#0284c7'
        },
        explanation: 'Writers put quick-reference answers right inside extra boxes.'
      }
    ],
    quiz: {
      prompt: 'Which feature helps you jump straight to the right section in a non-fiction book?',
      options: [
        { id: 'sub', label: 'Subheadings & Contents page' },
        { id: 'rh', label: 'Rhyming couplets' }
      ],
      answer: 'sub',
      okMessage: 'Exact! **Subheadings** act like signposts straight to the facts.',
      hintMessage: 'Think which feature labels what each short section is about.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y3_poetry',
    moduleId: 'english-reading',
    yearGroup: 'year3',
    topicId: 'reading_y3_poetry',
    objectiveId: 'reading.year3.language_2g',
    shortLabel: 'Y3 Poetry & Rhyme Patterns',
    title: 'Reading Stanzas, Rhythm, Rhyme & Word Music',
    patternName: 'Sound & Shape Reader',
    keyReference: 'Year 3 Reading · Poetry (2g)',
    summary: 'Poems use **stanzas** (verses), **rhyme schemes** (`AABB` / `ABAB`), **alliteration**, and **onomatopoeia** (*crash, buzz*) to create mood.',
    steps: [
      {
        shortLabel: 'Sound Tools',
        label: '1. Four Favourite Poet Tricks',
        tiles: [
          { text: 'Rhyme', tone: 'accent', sub: 'sky / high' },
          { text: 'Alliteration', tone: 'violet', sub: 'silver sea' },
          { text: 'Onomatopoeia', tone: 'warn', sub: 'hiss, clang, splash' },
          { text: 'Repetition', tone: 'ok', sub: 'Builds rhythm/mood' }
        ],
        explanation: 'Read poems **aloud** in your head — you hear the beat immediately!'
      },
      {
        shortLabel: 'Rhyme Scheme',
        label: '2. Labelling Rhyme Lines With Letters (`AABB` vs `ABAB`)',
        compare: [
          { kicker: 'Matching Pairs', title: 'AABB', body: 'Line 1 rhymes with 2; Line 3 rhymes with 4.', example: 'night / bright · sea / free', colour: '#2563eb' },
          { kicker: 'Alternate Lines', title: 'ABAB', body: 'Line 1 rhymes with 3; Line 2 rhymes with 4.', example: 'rain / cold · lane / gold', colour: '#7c3aed' }
        ],
        explanation: 'Look only at the **last word** of each line when labelling letters.'
      },
      {
        shortLabel: 'Line Breaks',
        label: '3. Notice Mood Shifts Across Stanzas',
        callout: {
          label: 'Stanza Detective',
          headline: 'Quiet opening stanza → stormy middle stanza → calm ending',
          detail: 'Compare the first verse with the final verse to see how the poet changes atmosphere or time of day.',
          colour: '#7c3aed'
        },
        explanation: 'Short sharp words speed up rhythm; long vowels slow it down gently.'
      }
    ],
    quiz: {
      prompt: '“**S**oft **s**ilver **s**now **s**wished across the **s**treet.” Which trick repeats the `s` sound?',
      options: [
        { id: 'allit', label: 'Alliteration (repeated starting sound)' },
        { id: 'rhyme', label: 'End rhyme' }
      ],
      answer: 'allit',
      okMessage: 'Spot on! **Alliteration** repeats the soft `/s/` sound to mirror falling snow.',
      hintMessage: 'Check the **first letter sound** of nearly every word in that line.'
    }
  }),

  // Year 6 — All 4 Stage 1 Skills + Non-Fiction + Poetry
  buildVisualLesson({
    id: 'lesson_read_y6_vocab',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    topicId: 'reading_y6_skill_vocab',
    objectiveId: 'reading.year6.vocab_2a',
    shortLabel: 'Y6 Vocab & Figurative Imagery',
    title: 'Decoding Formal Vocabulary, Metaphors & Personification',
    patternName: 'Literal → Figurative Lens',
    keyReference: 'KS2 SATs Stage 1 · Vocabulary (2a)',
    summary: 'Break unfamiliar words using **prefixes/roots** (*sub-, -chron, mal-*) and distinguish literal facts from **metaphor and personification**.',
    steps: [
      {
        shortLabel: '3 Imagery Types',
        label: '1. Simile vs Metaphor vs Personification',
        tiles: [
          { text: 'Simile', tone: 'accent', sub: 'Uses like / as' },
          { text: 'Metaphor', tone: 'violet', sub: 'Says it IS (blanket of fog)' },
          { text: 'Personification', tone: 'ok', sub: 'Human action (wind howled)' }
        ],
        explanation: 'Always explain **the effect** on the reader: *“a blanket of fog makes the harbour feel silent, hidden, and heavy.”*'
      },
      {
        shortLabel: 'Root Clues',
        label: '2. Unlock Hard Words via Prefixes & Context',
        callout: {
          label: 'SATs Strategy',
          headline: '**reluctant** · **immense** · **submerge** (`sub-` = under)',
          detail: 'Read the **sentence before and after**, check positive vs negative tone, then test your replacement word!',
          colour: '#2563eb'
        },
        explanation: 'Even if you haven’t seen the exact word before, tone + roots get you there.'
      },
      {
        shortLabel: 'Explain Effect',
        label: '3. Link Word Choice Straight to Reader Feeling',
        callout: {
          label: '2g Stretch',
          headline: 'Word → Picture it builds → Feeling / Tension created',
          detail: 'Saying *“‘shattered’ sounds sudden, sharp, and final — stronger than ‘broke’”* unlocks higher SATs marks.',
          colour: '#16a34a'
        },
        explanation: 'Compare the chosen word against a plain boring synonym to reveal its power!'
      }
    ],
    quiz: {
      prompt: '“The angry waves chewed hungrily at the crumbling pier.” Which device is used?',
      options: [
        { id: 'pers', label: 'Personification (waves given human anger & eating)' },
        { id: 'sim', label: 'Simile (using “like” or “as”)' }
      ],
      answer: 'pers',
      okMessage: 'Exact! Waves cannot literally be angry or chew — that’s **personification** creating threat.',
      hintMessage: 'Are waves being given **human feelings/actions** without `like` or `as`?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y6_main_order',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    topicId: 'reading_y6_skill_main_order',
    objectiveId: 'reading.year6.summary_2c',
    shortLabel: 'Y6 Main Ideas & Cohesion',
    title: 'Tracking Paragraph Shifts & Summarising Multi-Paragraph Texts',
    patternName: 'Topic-Sentence Map',
    keyReference: 'KS2 SATs Stage 1 · Summary (2c)',
    summary: 'Spot how **each paragraph moves the text forward** by reading its first sentence and tracing pronouns/time shifts (*Meanwhile, However, Decades later*).',
    steps: [
      {
        shortLabel: 'Paragraph Flow',
        label: '1. Map the Job of Each Paragraph',
        chain: [
          { tag: 'Para 1', label: 'Hook / Setup', colour: '#2563eb' },
          { tag: 'Para 2', label: 'Problem / Shift', colour: '#d97706' },
          { tag: 'Para 3', label: 'Climax / Contrast', colour: '#7c3aed' },
          { tag: 'Para 4', label: 'Resolution', colour: '#16a34a' }
        ],
        explanation: 'On SATs ordering tasks (`1–5`), number the events **right in the passage margin** before matching!'
      },
      {
        shortLabel: 'Best Summary',
        label: '2. Avoid Summaries That Are Too Narrow',
        compare: [
          { kicker: 'True Summary', title: 'Captures the Whole Arc', body: '*Explains why lighthouses changed from oil lamps to automated LEDs.*', example: 'Covers start → end', colour: '#16a34a' },
          { kicker: 'Too Narrow', title: 'Single Minor Detail', body: '*One keeper polished brass lenses at Tuesday lunch.*', example: 'Just 1 sentence', colour: '#d97706' }
        ],
        explanation: 'Reject summary options that state something true yet cover **only 1 minor detail**.'
      },
      {
        shortLabel: 'Track Pronoun Links',
        label: '3. Watch Pronouns & Time Markers Across Paragraphs',
        callout: {
          label: 'Cohesion Check',
          headline: '*“They”, “these devices”, “two decades earlier”*',
          detail: 'Trace pronouns back to the noun they replaced so you never misread *who* did *what*!',
          colour: '#7c3aed'
        },
        explanation: 'Pronouns glue long texts together — verify the link before answering.'
      }
    ],
    quiz: {
      prompt: 'When checking a 1-to-5 event ordering question, what catches sneaky traps best?',
      options: [
        { id: 'margin', label: 'Finding each event in the passage & matching exact paragraph order' },
        { id: 'guess', label: 'Assuming events appear in alphabetical order' }
      ],
      answer: 'margin',
      okMessage: 'Spot on! Verifying against paragraph numbers avoids flashback ordering traps.',
      hintMessage: 'Always double-check against the **actual order** inside the text!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y6_fact_opinion',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    topicId: 'reading_y6_skill_fact_opinion',
    objectiveId: 'reading.year6.retrieval_2b',
    shortLabel: 'Y6 Fact, Opinion & Evidence',
    title: 'Separating Proven Facts From Opinions & Checking Bias',
    patternName: 'Proof-Test Filter',
    keyReference: 'KS2 SATs Stage 1 · Fact vs Opinion',
    summary: 'A **fact** can be tested and proven true/false with evidence; an **opinion** expresses a belief, feeling, or value judgement — even if lots of people agree!',
    steps: [
      {
        shortLabel: 'Proof Filter',
        label: '1. Ask: “Could Two Honest People Disagree?”',
        compare: [
          { kicker: 'Proven True / False', title: 'FACT', body: 'Measurable, dated, or verifiable.', example: 'Mount Snowdon stands 1,085 m tall.', colour: '#2563eb' },
          { kicker: 'Belief / Judgement', title: 'OPINION', body: 'Uses feeling or value words (*best, dull, finest, should*).', example: 'Snowdon is the finest peak in Britain.', colour: '#d97706' }
        ],
        explanation: 'Beware **“Everyone thinks…”** — still an **opinion** unless backed by measurable proof!'
      },
      {
        shortLabel: 'Clue Words',
        label: '2. Spot Opinion Signal Words',
        tiles: [
          { text: 'best / worst', tone: 'warn' },
          { text: 'magnificent', tone: 'violet' },
          { text: 'should / ought', tone: 'accent' },
          { text: 'believe / feel', tone: 'base' }
        ],
        explanation: 'Check **reported opinions** too: *“Historians record that many admired her”* is a fact about people’s feelings!'
      },
      {
        shortLabel: 'Evidence Check',
        label: '3. Back Up True / False Tables Line by Line',
        callout: {
          label: 'Zero-Slip Method',
          headline: 'Check every word of the statement — one changed word flips True → False!',
          detail: 'Watch tiny traps like **`always / never / only / most`** vs exact text wording.',
          colour: '#dc2626'
        },
        explanation: 'Verify each row separately instead of answering from memory.'
      }
    ],
    quiz: {
      prompt: 'Which statement is a **fact**?',
      options: [
        { id: 'fact', label: 'The Channel Tunnel links Folkestone in Kent to northern France.' },
        { id: 'op', label: 'Travelling by train under the sea is the most thrilling journey in Europe.' }
      ],
      answer: 'fact',
      okMessage: 'Exact! The location of the tunnel is verifiable on any map — pure **fact**.',
      hintMessage: 'Check which statement uses a value word (*“most thrilling”*) vs a map-verifiable truth.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y6_inference_s1',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    topicId: 'reading_y6_skill_inference',
    objectiveId: 'reading.year6.inference_2d',
    shortLabel: 'Y6 Motive, Prediction & Mood',
    title: 'Reading Between the Lines: Motives, Foreshadowing & Atmosphere',
    patternName: 'Impression + Proof Grid',
    keyReference: 'KS2 SATs Stage 1 · Inference (2d/2e)',
    summary: 'For 2-mark/3-mark **“What impression do you get?”** questions, pair **two distinct character traits** each backed by a short exact quote.',
    steps: [
      {
        shortLabel: 'Distinct Traits',
        label: '1. Never Repeat the Same Idea Twice',
        compare: [
          { kicker: 'Good 2-Point Answer', title: '1. Determined  2. Thoughtful', body: 'Two **separate** traits with separate quotes from the text!', example: 'Point A + Quote · Point B + Quote', colour: '#16a34a' },
          { kicker: '1-Mark Trap', title: '1. Brave  2. Fearless', body: 'Mean almost the same thing — only earns 1 impression mark!', example: 'Pick distinct ideas', colour: '#d97706' }
        ],
        explanation: 'Use short **exact quotations** in speech marks (`“...”`) — never paraphrase loosely when asked to *copy*!'
      },
      {
        shortLabel: 'Foreshadowing',
        label: '2. Predicting Using Clues (2e)',
        callout: {
          label: 'Mood Shift',
          headline: 'Dark clouds + ticking watch + sudden silence = tension building!',
          detail: 'Weather and pacing clues let strong readers predict **what might happen next** using evidence from earlier lines.',
          colour: '#7c3aed'
        },
        explanation: 'Predictions must stay anchored to clues already planted in the extract.'
      },
      {
        shortLabel: 'Motive Check',
        label: '3. Ask “WHY Did They Do That — Not Just WHAT?”',
        callout: {
          label: 'Deeper Inference',
          headline: 'Action + Context + Relationship = Character Motive',
          detail: 'Checking a character’s **relationship** with others explains white lies, bravery, or sudden silence.',
          colour: '#2563eb'
        },
        explanation: 'Good inferences explain the hidden reason underneath the surface action.'
      }
    ],
    quiz: {
      prompt: 'For a 2-mark **“impression”** question, what earns full marks?',
      options: [
        { id: 'two', label: 'Two distinct impressions, each supported with exact evidence from the text' },
        { id: 'same', label: 'Repeating “kind” and “nice” without quotes' }
      ],
      answer: 'two',
      okMessage: 'Spot on! Distinct points + exact textual proof unlocks full SATs marks.',
      hintMessage: 'Think about avoiding synonyms that repeat the exact same point.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y6_nonfiction',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    topicId: 'reading_y6_nonfiction',
    objectiveId: 'reading.year6.retrieval_2b',
    shortLabel: 'Y6 SATs Non-Fiction Strategy',
    title: 'Handling Dense Reports, Glossaries & Comparison Tables',
    patternName: 'Structure + Scan Method',
    keyReference: 'KS2 SATs · Non-Fiction Booklet',
    summary: 'Combine **text-organisation clues** (bullet points, footnotes, bold labels) with tight **“find and copy”** checks (exact word count!).',
    steps: [
      {
        shortLabel: 'Find & Copy',
        label: '1. Exact Word-Limit Rule on SATs',
        callout: {
          label: 'Mark-Scheme Warning',
          headline: '“Copy **one word**” = EXACTLY 1 word · “**a group of words**” = short phrase',
          detail: 'Copying a whole sentence when asked for *one word* loses the mark — trim tightly to the proving word!',
          colour: '#dc2626'
        },
        explanation: 'Always re-read the bold instructions right under each question.'
      },
      {
        shortLabel: 'Compare Texts',
        label: '2. Comparing Purpose & Tone (Formal vs Informal)',
        compare: [
          { kicker: 'Report / Leaflet', title: 'Formal & Objective', body: 'Statistics, headings, technical terms, third-person facts.', example: 'Conservation guide', colour: '#2563eb' },
          { kicker: 'Diary / Letter', title: 'Personal & Emotive', body: 'First person (*I*), thoughts, figurative language, bias.', example: 'Explorer’s journal', colour: '#7c3aed' }
        ],
        explanation: 'Note *how* the author’s purpose shapes word choice and layout.'
      },
      {
        shortLabel: 'Numbers & Dates',
        label: '3. Check Units & Dates Carefully in Tables',
        callout: {
          label: 'Scan Guard',
          headline: 'Check column headers (`metres` vs `km`, `1920` vs `1920s`)',
          detail: 'Scan across the exact row AND straight down the matching column before writing your answer.',
          colour: '#16a34a'
        },
        explanation: 'Tables reward slow finger-tracing across row and column intersections.'
      }
    ],
    quiz: {
      prompt: 'A SATs question says: *“Find and copy **one word** meaning fragile.”* Which answer gets the mark?',
      options: [
        { id: 'one', label: 'delicate' },
        { id: 'sent', label: 'The delicate glass vane spun slowly in the wind.' }
      ],
      answer: 'one',
      okMessage: 'Exact! Follow the bold word limit strictly — just **`delicate`**.',
      hintMessage: 'Check how many words the question asked you to copy!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_read_y6_poetry',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    topicId: 'reading_y6_poetry',
    objectiveId: 'reading.year6.language_2g',
    shortLabel: 'Y6 SATs Poetry & Classics',
    title: 'Analysing Imagery, Archaic Words & Stanza Shifts in Classic Poetry',
    patternName: 'P.E.E. Poetry Lens',
    keyReference: 'KS2 SATs · Poetry & Language (2g)',
    summary: 'Break classic poems into **meaning first** (one stanza at a time), decode old-fashioned words in context, and explain *why* the poet chose each image.',
    steps: [
      {
        shortLabel: 'Stanza Meaning',
        label: '1. Translate Each Stanza Simply First',
        chain: [
          { tag: '1', label: 'Read Whole', note: 'Hear rhythm & tone', colour: '#2563eb' },
          { tag: '2', label: 'Each Stanza', note: '5-word gist', colour: '#7c3aed' },
          { tag: '3', label: 'Key Images', note: 'Explain the effect', colour: '#16a34a' }
        ],
        explanation: 'Ignore inverted word order (`“Down sank the sun”` = *The sun sank down*) by finding the **verb** first!'
      },
      {
        shortLabel: 'Author Choice',
        label: '2. Explain **Effect**, Not Just Label',
        compare: [
          { kicker: 'Just Spotting', title: '“It uses a metaphor.”', body: 'Names the technique without explaining its picture or feeling.', example: 'Incomplete explanation', colour: '#d97706' },
          { kicker: 'Full Analysis', title: '“Silver ribbons suggest calm…”', body: 'Links the chosen words straight to mood, sight, or movement.', example: 'Earns 2g marks!', colour: '#16a34a' }
        ],
        explanation: 'Always finish with **“This makes the reader picture / feel…”**!'
      },
      {
        shortLabel: 'Contrast & Sound',
        label: '3. Spot Shifts Between Light/Dark or Calm/Storm',
        callout: {
          label: 'Poetry Insight',
          headline: 'Contrast highlights the poet’s core theme!',
          detail: 'Watch pairs like *warm hearth vs howling gale* or *youth vs memory* across opening and closing stanzas.',
          colour: '#7c3aed'
        },
        explanation: 'Endings often echo or deliberately flip the very first line of a poem.'
      }
    ],
    quiz: {
      prompt: 'What does archaic poetic phrasing *“o’er the silent lea”* mean in modern English?',
      options: [
        { id: 'over', label: 'Over the quiet grassy meadow' },
        { id: 'under', label: 'Under a busy stone road' }
      ],
      answer: 'over',
      okMessage: 'Spot on! Poets contract *over* → **`o’er`** to keep the smooth rhythm/metre!',
      hintMessage: 'Put a `v` back in place of the apostrophe in **`o’er`**.'
    }
  })
];

const ALL_READING_LESSONS = [...READING_LESSONS, ...EXTRA_READING_LESSONS];

export function getReadingConceptLesson(objectiveId) {
  if (!objectiveId) return null;
  const exact = ALL_READING_LESSONS.find(l => l.objectiveId === objectiveId || l.y3ObjectiveId === objectiveId);
  if (exact) return adaptLessonForObjective(exact, objectiveId);
  const covered = ALL_READING_LESSONS.find(l => (l.coversObjectives || []).includes(objectiveId));
  return covered ? adaptLessonForObjective(covered, objectiveId) : null;
}

export function listReadingConceptLessons(yearGroup = null) {
  if (!yearGroup) return ALL_READING_LESSONS;
  return ALL_READING_LESSONS
    .filter(l => !l.topicId || l.yearGroup === yearGroup)
    .map(l => ({
      ...l,
      yearGroup,
      objectiveId: yearGroup === 'year3' && l.y3ObjectiveId ? l.y3ObjectiveId : l.objectiveId
    }));
}
