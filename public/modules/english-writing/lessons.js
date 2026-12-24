/**
 * Animated Visual English Writing Craft Lessons (Show-Don't-Tell & Cohesion/Register).
 */

import { renderWritingDiagramSVG } from './widgets.js';

export const WRITING_LESSONS = [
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
