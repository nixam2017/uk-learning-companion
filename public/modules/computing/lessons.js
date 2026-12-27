/**
 * Animated Visual Computing Concept Lessons (4 Lessons across Year 3 Primers & Year 6 Parity).
 * Every lesson maps cleanly onto all 10 statutory KS2 Computing objectives.
 */

import { renderComputingDiagramSVG } from './widgets.js';

export const COMPUTING_LESSONS = [
  {
    id: 'lesson_comp_y3_primer',
    moduleId: 'computing',
    yearGroup: 'year3',
    objectiveId: 'computing.year3.digital_devices',
    y3ObjectiveId: 'computing.year3.digital_devices',
    coversObjectives: [
      'computing.year3.digital_devices',
      'computing.year3.algorithms',
      'computing.year3.systems_safety'
    ],
    practiceTier: 1,
    shortLabel: 'Inputs, Brain & Robot Steps',
    title: 'How Everyday Computers Think: Input -> Brain -> Output & Exact Step Order',
    patternName: 'Barefoot Input-Process-Output + Unplugged Sequence',
    keyReference: 'UK NC KS2 Computing · Year 3 Foundations',
    summary: 'Computers aren’t magic! They receive an Input signal, follow clear step-by-step instructions inside a Processor brain, and produce an Output like a sound, light, or picture.',
    steps: [
      {
        shortLabel: 'Input -> Brain -> Output',
        label: '1. Spot the 3 parts of EVERY computer (even a street crossing!)',
        renderVisual: () => renderComputingDiagramSVG('digital_ipo'),
        explanation: 'Pressing the crossing button is the INPUT, the mini chip inside is the BRAIN (Process), and the glowing Green Man + beep is the OUTPUT.'
      },
      {
        shortLabel: 'Robot Recipe Order',
        label: '2. Next: give step-by-step instructions in the right order',
        renderVisual: () => renderComputingDiagramSVG('algo_sequence'),
        explanation: 'A literal robot takes every command in exact order: Forward 1 square -> Turn Right -> Forward 2 reaches the strawberry cleanly!'
      },
      {
        shortLabel: 'Safe Wi-Fi Link',
        label: '3. Connected computers pass files gently through Switches',
        renderVisual: () => renderComputingDiagramSVG('hardware_network'),
        explanation: 'In school, tablets chat through a Network Switch to shared printers—and we always ask a trusted adult before clicking strange links!'
      }
    ],
    tryIt: {
      promptText: 'Ella speaks "Play lion song!" into a smart speaker, and music bursts out. Which part is the microphone picking up her voice?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'out', label: 'An OUTPUT (the microphone shoots sound waves across the bedroom)' },
          { id: 'in', label: 'An INPUT (the microphone sends her voice INTO the computer)' },
          { id: 'bug', label: 'A computer bug' }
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
        if (input.choice === 'in') {
          return {
            correct: true,
            message: 'Spot on! Microphones, buttons, and cameras send clues IN (Inputs), while screens and speakers send sound or pictures OUT (Outputs).'
          };
        }
        return {
          correct: false,
          message: 'Follow the arrow direction: is her voice going INTO the smart speaker or coming OUT?'
        };
      }
    }
  },

  {
    id: 'lesson_comp_y3_events_loops',
    moduleId: 'computing',
    yearGroup: 'year3',
    objectiveId: 'computing.year3.loops',
    y3ObjectiveId: 'computing.year3.events_animation',
    coversObjectives: [
      'computing.year3.events_animation',
      'computing.year3.loops',
      'computing.year3.algorithms'
    ],
    practiceTier: 2,
    shortLabel: 'Events, Repeat Dances & Loops',
    title: 'Making Games Come Alive: Events & Pattern Repeat Loops',
    patternName: 'Code.org / Scratch Event -> Pattern Loop',
    keyReference: 'UK NC KS2 Computing · Year 3 Programming',
    summary: 'Events wake up characters when you click or press a key, and Repeat Loops shrink long identical dance steps or drawing blocks into one clean pattern!',
    steps: [
      {
        shortLabel: 'Event Trigger',
        label: '1. Event blocks wait until you tap, click, or press Space!',
        renderVisual: () => renderComputingDiagramSVG('event_triggers'),
        explanation: 'In Scratch, yellow Event "hat" blocks act like doorbells—nothing runs until that button or key trigger happens.'
      },
      {
        shortLabel: 'Shrink With Loops',
        label: '2. Spot repeating moves and fold them into a Loop!',
        renderVisual: () => renderComputingDiagramSVG('loop_flow'),
        explanation: 'Instead of stacking 8 identical blocks manually, wrapping 2 steps inside REPEAT 4 TIMES makes code shorter, faster to edit, and neater!'
      },
      {
        shortLabel: 'Gentle Bug Hunt',
        label: '3. Spot & fix one sneaky loop bug once you know patterns!',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;">
            <div class="stat-box anim-flow-pop" style="border:2px solid #dc2626;background:#fee2e2;animation-delay:0.05s;">
              <strong style="color:#991b1b;">Buggy Countdown</strong>
              <div style="font-size:0.86rem;">Repeat 3 { Say num; Say "Blast Off!" }</div>
              <div class="brand-sub">Shouts Blast Off 3 times!</div>
            </div>
            <div style="font-size:1.3rem;font-weight:900;">→</div>
            <div class="stat-box anim-flow-pop" style="border:2px solid #16a34a;background:#dcfce7;animation-delay:0.25s;">
              <strong style="color:#166534;">Tidy Fixed Code</strong>
              <div style="font-size:0.86rem;">Repeat 3 { Say num } · Then Say "Blast Off!"</div>
              <div class="brand-sub">3... 2... 1... Blast Off!</div>
            </div>
          </div>
        `,
        explanation: 'Calm debugging means reading step by step: sliding "Blast Off!" outside below the Repeat jaws fixes the countdown!'
      }
    ],
    tryIt: {
      promptText: 'Sam wants his cartoon frog to hop 10 times cleanly without dragging 10 separate Hop blocks. Which block solves it neatest?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'del', label: 'Delete the frog sprite and turn off the screen' },
          { id: 'one', label: 'Run a single "Say Hello" block once' },
          { id: 'rep', label: 'Wrap ONE "Hop" block inside a "Repeat 10 times" loop' }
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
        if (input.choice === 'rep') {
          return {
            correct: true,
            message: 'Brilliant! A count-controlled Repeat 10 loop performs the same Hop smoothly without giant stacks of blocks.'
          };
        }
        return {
          correct: false,
          message: 'Think about shrinking repeated actions using one tidy pattern loop!'
        };
      }
    }
  },

  {
    id: 'lesson_comp_y6_selection_vars',
    moduleId: 'computing',
    yearGroup: 'year6',
    objectiveId: 'computing.year6.selection_vars',
    coversObjectives: [
      'computing.year6.selection_vars',
      'computing.year6.debugging_logic'
    ],
    practiceTier: 2,
    shortLabel: 'If/Else, Variables & Debug',
    title: 'Variables, Selection (If / Else) & Debugging Game Bugs',
    patternName: 'Live State & Condition Trace',
    keyReference: 'UK NC KS2 Computing · Programming Logic',
    summary: 'A variable acts like a labelled storage box holding one changing value; Selection (`IF... THEN... ELSE`) checks a TRUE/FALSE condition; and Forever wrappers prevent single-tick check bugs.',
    steps: [
      {
        shortLabel: 'Variable & Branch',
        label: '1. Variable box holds score = 10 -> Selection checks condition',
        renderVisual: () => renderComputingDiagramSVG('selection_variable'),
        explanation: 'When `IF condition` is TRUE, ONLY the top branch updates `score`; otherwise the `ELSE` branch runs cleanly.'
      },
      {
        shortLabel: 'Trace & Fix Bugs',
        label: '2. Classic Bug: checking collision only ONCE vs FOREVER!',
        renderVisual: () => renderComputingDiagramSVG('debug_trace'),
        explanation: 'Always initialise `set score = 0` before the loop starts, and wrap hit-detection inside `FOREVER` with a cooldown pause so 1 touch doesn’t score 30 points!'
      },
      {
        shortLabel: 'Test 1 Edit at a Time',
        label: '3. Systematic Debugging uses Trace Tables step by step',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;">
              <strong>Step 1: Set</strong>
              <div class="brand-sub">score = 0</div>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.25s;">
              <strong>Step 2: Check</strong>
              <div class="brand-sub">touching? TRUE</div>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.45s;">
              <strong>Step 3: Update</strong>
              <div class="brand-sub">score = 0 + 5 -> 5</div>
            </div>
          </div>
        `,
        explanation: 'Writing down the changing variable after each block proves exactly where a bug slipped in.'
      }
    ],
    tryIt: {
      promptText: 'Trace this code: `lives = 3`. The player touches lava once, triggering: `IF lives > 1 THEN set lives = lives - 1 ELSE say "Game Over"`. After that check runs once, what sits inside `lives`?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: '0', label: '0 (both branches ran together)' },
          { id: '2', label: '2 (because 3 > 1 was TRUE, so the IF branch subtracted 1)' },
          { id: '4', label: '4 (1 got added)' }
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
        if (input.choice === '2') {
          return {
            correct: true,
            message: 'Exact trace! Condition 3 > 1 was TRUE, so `lives` became 3 − 1 = 2 and the ELSE branch was skipped.'
          };
        }
        return {
          correct: false,
          message: 'Trace cleanly: start with 3, check `3 > 1` (True!), so run ONLY the THEN step (`3 - 1`).'
        };
      }
    }
  },

  {
    id: 'lesson_comp_y6_data_internet',
    moduleId: 'computing',
    yearGroup: 'year6',
    objectiveId: 'computing.year6.internet_search',
    coversObjectives: [
      'computing.year6.data_systems',
      'computing.year6.internet_search',
      'computing.year6.digital_literacy'
    ],
    practiceTier: 2,
    shortLabel: 'Bits, Packets & Safety',
    title: 'Pixel Bits, Internet Packets & Spot-the-Fake Online Checks',
    patternName: 'Binary Data + Packet Switching + Verification',
    keyReference: 'UK NC KS2 Computing · Data, Networks & Citizenship',
    summary: 'Digital devices convert sound, sensor numbers, and pixel grids into binary `1`s and `0`s; routers send webpages split into numbered packets; and smart citizens check sources before trusting top ads!',
    steps: [
      {
        shortLabel: 'Bits & Pixels',
        label: '1. Every screen grid uses 1s and 0s (`0 = Blank`, `1 = Ink Pixel`)',
        renderVisual: () => renderComputingDiagramSVG('binary_pixels'),
        explanation: 'Pictures break into tiny coloured squares called pixels, while sensors feed temperature or tilt numbers cleanly into spreadsheets (`=SUM`).'
      },
      {
        shortLabel: 'Chop & Route',
        label: '2. The Internet routes numbered Data Packets carrying Webpages',
        renderVisual: () => renderComputingDiagramSVG('internet_packets'),
        explanation: 'The Internet is the global physical network of cables, Wi-Fi, and routers; the World Wide Web is the websites travelling across it in numbered packets.'
      },
      {
        shortLabel: 'Smart Checks',
        label: '3. Watch for Phishing, "Sponsored" Ads & Check Two Sources!',
        renderVisual: () => renderComputingDiagramSVG('safety_shield'),
        explanation: 'Top search links can be paid adverts marked "Sponsored"—wise citizens protect 3-word passphrases and verify shocking claims.'
      }
    ],
    tryIt: {
      promptText: 'Which statement accurately describes the difference between the Internet and the World Wide Web (WWW)?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'same', label: 'They are completely identical single websites made by one company.' },
          { id: 'net', label: 'The Internet is the global hardware network of cables & routers; the Web is pages/sites running on top of it (alongside email & gaming).' },
          { id: 'mail', label: 'The Web carries underwater cables while the Internet stores only paper books.' }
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
        if (input.choice === 'net') {
          return {
            correct: true,
            message: 'Spot on! Just like roads (Internet) carry buses, delivery vans, AND bikes, the Internet carries Websites (WWW), video calls, and email!'
          };
        }
        return {
          correct: false,
          message: 'Think of railways vs trains: the Internet is the tracks connecting computers worldwide; the World Wide Web is one service riding across it.'
        };
      }
    }
  }
];
