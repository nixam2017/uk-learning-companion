/**
 * Animated Visual English Writing Craft Lessons (Show-Don't-Tell & Cohesion/Register).
 */

import { renderWritingDiagramSVG } from './widgets.js';
import { buildVisualLesson } from '../shared/lesson_engine.js';

const BASE_WRITING_LESSONS = [
  {
    id: 'lesson_writ_show_dont_tell',
    moduleId: 'english-writing',
    yearGroup: 'year6',
    objectiveId: 'writing.year6.atmosphere_show',
    y3ObjectiveId: 'writing.year3.settings_paragraphs',
    coversObjectives: [
      'writing.year3.settings_paragraphs',
      'writing.year3.dialogue_openers',
      'writing.year6.atmosphere_show'
    ],
    practiceTier: 2,
    shortLabel: 'Show, Don’t Tell Craft',
    title: 'Show, Don’t Tell: Upgrading Flat Emotions into Vivid Action & Setting',
    patternName: 'Physical Action + Sensory Clue = Tension',
    keyReference: 'DfE KS2 Writing TAF · Atmosphere & Character',
    summary: 'Instead of naming flat labels ("Ben was nervous" / "The woods were spooky"), zoom closely onto pounding pulses, trembling fingers, shadows, and crisp sound clues!',
    steps: [
      {
        shortLabel: 'Spot Flat Tell',
        label: '1. Spot plain telling sentences ("Sam was terrified")',
        renderVisual: () => renderWritingDiagramSVG('show_dont_tell'),
        explanation: 'Telling names the emotion neatly yet keeps the reader outside the scene; Showing lets readers feel the chill themselves!'
      },
      {
        shortLabel: 'Add 5 Senses',
        label: '2. Choose 2 strong sensory clues instead of listing five adjectives',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;"><strong>Sound Clue</strong><div class="brand-sub">“Floorboards groaned beneath wet boots.”</div></div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;"><strong>Body Clue</strong><div class="brand-sub">“Maya’s breath fogged beside her trembling key.”</div></div>
          </div>
        `,
        explanation: 'One precise verb (`groaned`, `clutched`, `peered`) outperforms piling three predictable adjectives onto one noun!'
      },
      {
        shortLabel: 'Story Pace',
        label: '3. Contrast flowing longer sentences with short punchy cliffhangers!',
        renderVisual: () => `
          <div style="max-width:540px;display:flex;flex-direction:column;gap:8px;">
            <div class="banner banner-ok anim-flow-pop">Long build: “Creeping past the rusted iron rails while drizzle hissed across silent gravestones, Arthur reached the oak door.”</div>
            <div class="banner banner-warn anim-flow-pop" style="animation-delay:0.45s;">Short shock punch: “The handle turned on its own.”</div>
          </div>
        `,
        explanation: 'Mixing multi-clause atmospheric build-up with one sudden three-to-six-word punch spikes narrative suspense naturally!'
      }
    ],
    tryIt: {
      promptText: 'Upgrade the flat sentence "Omar felt really excited before opening his birthday parcel": which option SHOWS excitement vividly rather than merely telling it?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'show', label: 'Grinning from ear to ear, Omar hopped onto his tiptoes and tugged cleanly at the bright silver ribbon.' },
          { id: 'tell1', label: 'Omar was extremely, terribly, wonderfully excited inside his house.' },
          { id: 'tell2', label: 'He looked at the parcel feeling happiness.' }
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
        if (input.choice === 'show') {
          return {
            correct: true,
            message: 'Spot on! Hopping on tiptoes and grinning makes excitement visible through real action without writing "excited" once!'
          };
        }
        return {
          correct: false,
          message: 'Look for physical actions and facial clues instead of simply repeating the adjective "excited" or "happiness".'
        };
      }
    }
  },

  {
    id: 'lesson_writ_cohesion_register',
    moduleId: 'english-writing',
    yearGroup: 'year6',
    objectiveId: 'writing.year6.cohesion_register',
    y3ObjectiveId: 'writing.year3.nonfiction_reports',
    coversObjectives: [
      'writing.year3.nonfiction_reports',
      'writing.year6.cohesion_register',
      'writing.year6.precision_editing'
    ],
    practiceTier: 2,
    shortLabel: 'Cohesion & Formal Register',
    title: 'Bridging Paragraphs Smoothly & Tuning Your Writing Register Dial',
    patternName: 'Cohesion Bridges + Register Control',
    keyReference: 'DfE KS2 Writing TAF · EXS & Greater Depth',
    summary: 'Great KS2 writers stitch paragraphs together seamlessly with adverbials, pronouns, and synonyms while shifting formality cleanly between breezy diary chats and serious reports.',
    steps: [
      {
        shortLabel: 'Link Across',
        label: '1. Glue ideas cleanly with Cohesive Bridges instead of "And then..."',
        renderVisual: () => renderWritingDiagramSVG('cohesion_bridges'),
        explanation: 'Logical links (`Consequently`, `Despite these gains`, `Meanwhile upstream`) help paragraphs read like one smooth flowing argument.'
      },
      {
        shortLabel: 'Dodge Clutter',
        label: '2. Avoid clumsy noun repetition with sharp Pronouns & Synonyms',
        renderVisual: () => `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(540px,100%);">
            <div class="stat-box anim-flow-pop">❌ “The barn owl flew. The barn owl heard mice. The barn owl dived.”</div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;border-left:4px solid #16a34a;">✅ “The barn owl glided silently; listening closely, the nocturnal hunter locked onto rustling grass.”</div>
          </div>
        `,
        explanation: 'Rotating *the nocturnal hunter*, *it*, and *this silent bird* avoids monotonous echo while teaching richer vocabulary!'
      },
      {
        shortLabel: 'Punctuation Precision',
        label: '3. Select GDS punctuation (`;` vs `:` vs `—`) purposefully',
        renderVisual: () => renderWritingDiagramSVG('precision_punctuation'),
        explanation: 'A semi-colon joins two balanced main thoughts without *and/but*; a colon introduces an explanation or list!'
      }
    ],
    tryIt: {
      promptText: 'You are writing a FORMAL persuasive letter to your local Council Head asking for a safer school pedestrian crossing. Which opening sentence matches the formal register BEST?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'formal', label: 'I am writing to urge the Council to install a zebra crossing outside Oakwood Primary, as speeding traffic poses a grave daily hazard.' },
          { id: 'chatty', label: 'Hey guys! Seriously, cars zoom super crazy fast right by our gate lol, fix it asap!!' },
          { id: 'slang', label: 'Gonna write quick ’cause loads of vans nearly bumped us mate.' }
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
        if (input.choice === 'formal') {
          return {
            correct: true,
            message: 'Spot on! Full uncontracted phrasing, precise formal verbs ("urge", "poses"), and respectful civic tone suit a Council letter cleanly.'
          };
        }
        return {
          correct: false,
          message: 'Watch for slang, contractions, or chatty greetings ("Hey guys", "gonna", "mate")—official civic letters stay polite and formal!'
        };
      }
    }
  }
];

export const WRITING_LESSONS = [
  ...BASE_WRITING_LESSONS,
  buildVisualLesson({
    id: 'lesson_writ_y3_dialogue',
    moduleId: 'english-writing',
    yearGroup: 'year3',
    topicId: 'writ_y3_dialogue_openers',
    objectiveId: 'writing.year3.dialogue_openers',
    shortLabel: 'Dialogue & Fronted Adverbials',
    title: 'Making Stories Flow With Varied Openers & Punchy Speech',
    patternName: 'ISPACED + Speech Rule',
    keyReference: 'UK NC Year 3 Writing · Craft & Dialogue',
    summary: 'Break repetitive *“Then… Then…”* starts with **fronted adverbials** followed by a comma, and start a **new line for every new speaker**!',
    steps: [
      {
        shortLabel: 'Fronted Adverbials',
        label: '1. Four Ways to Open a Sentence (Followed by `,`)',
        tiles: [
          { text: 'When (Time)', tone: 'accent', sub: 'At dawn**,**' },
          { text: 'Where (Place)', tone: 'violet', sub: 'Beside the pier**,**' },
          { text: 'How (Manner)', tone: 'ok', sub: 'Cautiously**,**' },
          { text: '-ing Action', tone: 'warn', sub: 'Grinning widely**,**' }
        ],
        explanation: 'Always place a **comma** right after a fronted adverbial!'
      },
      {
        shortLabel: 'New Speaker',
        label: '2. Keep Conversations Clear: New Speaker = New Line',
        callout: {
          label: 'Dialogue Craft',
          headline: '“Hold the lantern steady!” whispered Sam.\n“I’m trying,” muttered Maya.',
          detail: 'Pair dialogue with **action** (*“whispered Sam, peering into the fog”*) so readers *see* the scene move!',
          colour: '#7c3aed'
        },
        explanation: 'Punctuation (`, ! ?`) stays **inside** the closing inverted commas (`”`).'
      },
      {
        shortLabel: 'Action + Speech',
        label: '3. Swap Tired “said” for Vivid Reporting Verbs',
        compare: [
          { kicker: 'Boring', title: '“Stop,” said Maya.', body: 'Doesn’t show volume or emotion.', example: 'Flat tone', colour: '#d97706' },
          { kicker: 'Vivid!', title: '“Stop!” gasped Maya, backing away.', body: 'Reporting verb + action paints panic instantaneously!', example: 'Show, don’t tell', colour: '#16a34a' }
        ],
        explanation: 'Pair dialogue with brief character actions to keep scenes lively.'
      }
    ],
    quiz: {
      prompt: 'Which opener uses a **fronted adverbial** punctuated accurately?',
      options: [
        { id: 'ok', label: 'Silently, the barn owl glided across the meadow.' },
        { id: 'no', label: 'Silently the barn owl glided across the meadow.' }
      ],
      answer: 'ok',
      okMessage: 'Spot on! Place a **comma** cleanly after the fronted adverbial **`Silently,`**.',
      hintMessage: 'Check which line pauses with a **comma** after the opening adverb.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_writ_y6_editing',
    moduleId: 'english-writing',
    yearGroup: 'year6',
    topicId: 'writ_y6_punctuation',
    objectiveId: 'writing.year6.precision_editing',
    shortLabel: 'Greater-Depth Editing & Precision',
    title: 'Upgrading Drafts With `;`, `:`, `—` & Tight Word Choices',
    patternName: 'Three-Pass Editor Sweep',
    keyReference: 'UK NC Year 6 Writing · Editing & Punctuation',
    summary: 'Real writers edit in **three quick sweeps**: (1) **Meaning & Clarity**, (2) **Sentence Power & Precision Punctuation**, (3) **Spelling & Capitalisation**.',
    steps: [
      {
        shortLabel: 'Upgrade Verbs',
        label: '1. Swap Weak Verbs & Kill Redundant Adverbs',
        compare: [
          { kicker: 'Flat Draft', title: '“He walked slowly across.”', body: 'Relies on a tired verb + adverb prop.', example: 'Weak picture', colour: '#d97706' },
          { kicker: 'Precise Choice', title: '“He trudged across.”', body: 'One exact verb (*trudged, crept, strode, bolted*) paints mood immediately!', example: 'Instant atmosphere', colour: '#16a34a' }
        ],
        explanation: 'Vary sentence lengths too: follow two detailed multi-clause lines with a **punchy 4-word line** for suspense!'
      },
      {
        shortLabel: '3-Pass Sweep',
        label: '2. Proofread Backwards to Catch Sneaky Typos',
        chain: [
          { tag: 'Pass 1', label: 'Sense & Flow', note: 'Read aloud', colour: '#2563eb' },
          { tag: 'Pass 2', label: 'Punctuation', note: '; : — commas', colour: '#7c3aed' },
          { tag: 'Pass 3', label: 'Spelling Check', note: 'Y5/6 & homophones', colour: '#16a34a' }
        ],
        explanation: 'Checking **one thing per pass** catches far more mistakes than skimming for everything at once!'
      },
      {
        shortLabel: 'Cohesion Check',
        label: '3. Read First Words of Every Paragraph Together',
        callout: {
          label: 'Flow Test',
          headline: 'However · Meanwhile · Beneath the mist · Consequently',
          detail: 'Varied paragraph starters guide readers smoothly from setup → shift → conclusion.',
          colour: '#7c3aed'
        },
        explanation: 'Delete duplicate ideas and tighten long rambling sentences before handing in.'
      }
    ],
    quiz: {
      prompt: 'Which edit fixes a **comma splice** cleanly?',
      options: [
        { id: 'fix', label: 'The bell echoed across the yard; footsteps scrambled towards the hall.' },
        { id: 'bad', label: 'The bell echoed across the yard, footsteps scrambled towards the hall.' }
      ],
      answer: 'fix',
      okMessage: 'Exact! Replacing the comma splice with a **semi-colon (`;`)** separates two linked main clauses cleanly.',
      hintMessage: 'Can both halves stand as complete sentences? Avoid joining them with just a comma!'
    }
  })
];
