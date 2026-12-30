/**
 * Animated Visual Computing Concept Lessons (4 Lessons across Year 3 Primers & Year 6 Parity).
 * Every lesson maps cleanly onto all 10 statutory KS2 Computing objectives.
 */

import { renderComputingDiagramSVG } from './widgets.js';
import { buildVisualLesson } from '../shared/lesson_engine.js';

const BASE_COMPUTING_LESSONS = [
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

export const COMPUTING_LESSONS = [
  ...BASE_COMPUTING_LESSONS,
  buildVisualLesson({
    id: 'lesson_comp_y3_algorithms',
    moduleId: 'computing',
    yearGroup: 'year3',
    topicId: 'comp_y3_algorithms',
    objectiveId: 'computing.year3.algorithms',
    shortLabel: 'Robot Recipes & Algorithms',
    title: 'Writing Exact Step-by-Step Algorithms & Spotting Order Bugs',
    patternName: 'Precise Sequence Chain',
    keyReference: 'UK NC Year 3 Computing · Algorithms',
    summary: 'Computers follow instructions **literally** in the exact order given — an **algorithm** must leave zero guesswork!',
    steps: [
      {
        shortLabel: 'Exact Steps',
        label: '1. Why Order Matters (Input → Steps → Result)',
        chain: [
          { tag: 'Step 1', label: 'Move Forward 2', colour: '#2563eb' },
          { tag: 'Step 2', label: 'Turn Right 90°', colour: '#7c3aed' },
          { tag: 'Step 3', label: 'Move Forward 1', colour: '#16a34a' }
        ],
        explanation: 'Swapping Step 2 and Step 3 sends a robot down the completely wrong corridor!'
      },
      {
        shortLabel: 'Debugging',
        label: '2. Finding & Fixing Bugs Calmly',
        compare: [
          { kicker: 'Expected vs Actual', title: 'Spot the Bug', body: 'Trace your steps **one line at a time** until the robot strays off track.', example: 'Step 2 turned LEFT instead of RIGHT', colour: '#d97706' },
          { kicker: 'Fix & Retest', title: 'Debug & Verify', body: 'Change **one instruction**, then test again from the start.', example: 'Check full route', colour: '#16a34a' }
        ],
        explanation: 'Even professional programmers debug every single day!'
      },
      {
        shortLabel: 'Check & Retest',
        label: '3. Always Test With a Friend Walking Your Steps',
        callout: {
          label: 'Dry Run Tip',
          headline: 'Point along each line and predict BEFORE running!',
          detail: 'If your partner ends up on the right square following every step *literally*, your algorithm is bug-free.',
          colour: '#16a34a'
        },
        explanation: 'Unambiguous steps are the foundation of every computer program.'
      }
    ],
    quiz: {
      prompt: 'A robot walks into a wall before turning. What is the **best** way to fix it?',
      options: [
        { id: 'trace', label: 'Trace each step one by one, fix the turn order, and retest' },
        { id: 'shout', label: 'Hope the robot guesses to turn earlier next time' }
      ],
      answer: 'trace',
      okMessage: 'Spot on! **Debugging** means carefully tracing each command and correcting the exact faulty line.',
      hintMessage: 'Can a computer guess what you meant without changing the instructions?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_comp_y3_loops',
    moduleId: 'computing',
    yearGroup: 'year3',
    topicId: 'comp_y3_loops',
    objectiveId: 'computing.year3.loops',
    shortLabel: 'Repeat Loops & Pattern Magic',
    title: 'Using `repeat N` Loops to Spot Patterns & Shrink Code',
    patternName: 'Pattern-to-Loop Shrinker',
    keyReference: 'UK NC Year 3 Computing · Repetition',
    summary: 'Whenever the exact same steps repeat (like **4 sides of a square**), wrap them inside a **`repeat`** loop to make code shorter and clearer!',
    steps: [
      {
        shortLabel: 'Spot Pattern',
        label: '1. Drawing a Square: Long List vs Loop',
        compare: [
          { kicker: '8 Lines (Repetitive)', title: 'Copy-Paste Code', body: '`fwd 100, turn 90°, fwd 100, turn 90°, fwd 100, turn 90°, fwd 100, turn 90°`', example: 'Easy to make typos', colour: '#d97706' },
          { kicker: '3 Lines (Clean!)', title: 'Repeat 4 Times', body: '`repeat 4 { forward 100; turn right 90° }`', example: '4 × 90° = 360° full turn!', colour: '#16a34a' }
        ],
        explanation: 'Every closed regular polygon turns **`360° ÷ sides`** at each corner (`triangle = 120°`, `square = 90°`, `hexagon = 60°`)!'
      },
      {
        shortLabel: 'Polygon Rule',
        label: '2. Turn Angle = `360° ÷ Number of Sides`',
        tiles: [
          { text: 'Triangle (3)', tone: 'accent', sub: 'Turn 120°' },
          { text: 'Square (4)', tone: 'ok', sub: 'Turn 90°' },
          { text: 'Hexagon (6)', tone: 'violet', sub: 'Turn 60°' }
        ],
        explanation: 'Multiplying `sides × turn` always closes back to **`360°`**!'
      },
      {
        shortLabel: 'Spot Loop Bugs',
        label: '3. Fix Wrong Repeat Counts or Missing Turns',
        callout: {
          label: 'Debugging Tip',
          headline: 'Forgot `turn` inside `repeat`? You draw one long straight line!',
          detail: 'Check BOTH **how many times** it repeats and **every step inside** the loop braces.',
          colour: '#dc2626'
        },
        explanation: 'Loops save effort and make edits instant — change one line instead of eight!'
      }
    ],
    quiz: {
      prompt: 'How many times should a loop repeat to draw a **regular pentagon** (5 equal sides)?',
      options: [
        { id: '5', label: 'repeat 5 (turning 360° ÷ 5 = 72° each corner)' },
        { id: '4', label: 'repeat 4' }
      ],
      answer: '5',
      okMessage: 'Exact! One repeat per side (**5 times**, turning `72°` each corner).',
      hintMessage: 'Count the sides of a **pentagon**!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_comp_y3_safety',
    moduleId: 'computing',
    yearGroup: 'year3',
    topicId: 'comp_y3_systems_safety',
    objectiveId: 'computing.year3.systems_safety',
    shortLabel: 'Networks, Wi-Fi & Online Safety',
    title: 'How School Devices Connect & Staying Safe Online',
    patternName: 'Switch → Router → Trusted Adult',
    keyReference: 'UK NC Year 3 Computing · Networks & Safety',
    summary: 'Devices link through **switches, routers, and Wi-Fi** to share files. Online, **never share private information** and always tell a trusted adult if something feels worrying.',
    steps: [
      {
        shortLabel: 'Network Parts',
        label: '1. From Your Tablet to a Printer or Website',
        chain: [
          { tag: 'Device', label: 'Tablet / PC', colour: '#2563eb' },
          { tag: 'Air / Cable', label: 'Wi-Fi / Switch', colour: '#7c3aed' },
          { tag: 'Traffic Cop', label: 'Router', note: 'Links to Internet', colour: '#16a34a' }
        ],
        explanation: 'A **router** guides data packets cleanly to the right house or website — just like a postal sorting office!'
      },
      {
        shortLabel: 'Safe Rules',
        label: '2. Keep Personal Info Private (SMART)',
        tiles: [
          { text: 'Full Name & Address', tone: 'warn', sub: 'Keep private!' },
          { text: 'School & Password', tone: 'warn', sub: 'Keep private!' },
          { text: 'Tell a Trusted Adult', tone: 'ok', sub: 'If unsure or upset' }
        ],
        explanation: 'People online aren’t always who they claim to be — ask a grown-up before chatting or clicking unknown links.'
      },
      {
        shortLabel: 'Kind Digital Footprints',
        label: '3. Pause Before You Post or Share',
        callout: {
          label: 'Smart Rule',
          headline: 'Once shared online, copies can stay around — stay kind and cautious!',
          detail: 'Ask yourself: *“Would I show this message or photo to my teacher and family?”*',
          colour: '#2563eb'
        },
        explanation: 'Respectful messages keep online games and classrooms welcoming for everyone.'
      }
    ],
    quiz: {
      prompt: 'A stranger in an online game asks for your school’s name and password. What should you do?',
      options: [
        { id: 'tell', label: 'Do NOT share it — close/block and tell a trusted adult straight away' },
        { id: 'share', label: 'Share just your school name so they trust you' }
      ],
      answer: 'tell',
      okMessage: 'Brilliantly safe choice! Private details stay offline and trusted adults help immediately.',
      hintMessage: 'Is your school name or password safe to share with strangers online?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_comp_y6_data',
    moduleId: 'computing',
    yearGroup: 'year6',
    topicId: 'comp_y6_data_systems',
    objectiveId: 'computing.year6.data_systems',
    shortLabel: 'Bits, Pixels & Spreadsheets',
    title: 'How Computers Store Images in `0`s/`1`s & Spreadsheet Formulae',
    patternName: 'Grid + Formula Cell Rule',
    keyReference: 'UK NC Year 6 Computing · Data & Systems',
    summary: 'Computers store everything as **binary (`0` and `1`)**. Spreadsheets automate maths cleanly using **`=` formulae** like `=SUM(A1:A5)` that update automatically!',
    steps: [
      {
        shortLabel: 'Pixels & Binary',
        label: '1. Every Picture Is a Grid of Tiny Pixels',
        tiles: [
          { text: '0', tone: 'base', sub: 'Off / White pixel' },
          { text: '1', tone: 'accent', sub: 'On / Dark pixel' },
          { text: 'Grid', tone: 'violet', sub: 'Rows × columns = image' }
        ],
        explanation: 'Colour screens store tiny mixes of **Red, Green, and Blue (RGB)** values as binary numbers!'
      },
      {
        shortLabel: 'Spreadsheets',
        label: '2. Why Formulae Beat Mental Re-Typing',
        compare: [
          { kicker: 'Always Start With `=`', title: 'Cell Reference Formula', body: '`=SUM(B2:B6)` adds cells automatically whenever numbers change!', example: '=A2 * B2', colour: '#16a34a' },
          { kicker: 'Hard-Coded Number', title: 'Typing `42` Directly', body: 'Breaks the instant any item price changes!', example: 'Gets out of date', colour: '#d97706' }
        ],
        explanation: 'Columns are **letters** (`A, B, C`), rows are **numbers** (`1, 2, 3`) → cell **`B3`**!'
      },
      {
        shortLabel: 'Sensors & Outputs',
        label: '3. Input Sensors Feed Real-World Data Into Systems',
        callout: {
          label: 'System Link',
          headline: 'Light / Temperature Sensor → Processor → Automatic Action',
          detail: 'Smart streetlamps switch on when a **light sensor** drops below its set threshold.',
          colour: '#7c3aed'
        },
        explanation: 'Sensors let computers measure the real world continuously.'
      }
    ],
    quiz: {
      prompt: 'Which spreadsheet formula adds every value from cell **B2** down to **B5** automatically?',
      options: [
        { id: 'sum', label: '=SUM(B2:B5)' },
        { id: 'plain', label: 'SUM B2 to B5 (missing = sign)' }
      ],
      answer: 'sum',
      okMessage: 'Exact! Every spreadsheet formula starts with **`=`** and uses a colon `:` for a range.',
      hintMessage: 'Check which option begins with the **`=`** symbol!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_comp_y6_logic',
    moduleId: 'computing',
    yearGroup: 'year6',
    topicId: 'comp_y6_debugging_logic',
    objectiveId: 'computing.year6.debugging_logic',
    shortLabel: 'Logical Reasoning & Decomposition',
    title: 'Breaking Big Problems Into Parts & Finding Hidden Logic Bugs',
    patternName: 'Decompose → Trace → Refine',
    keyReference: 'UK NC Year 6 Computing · Logic & Debugging',
    summary: '**Decomposition** breaks a tricky game or program into small manageable parts. Trace **variables and `IF` conditions** step by step to spot logic bugs!',
    steps: [
      {
        shortLabel: 'Decomposition',
        label: '1. Split a Big Project Into Mini-Tasks',
        chain: [
          { tag: 'Part 1', label: 'Movement', colour: '#2563eb' },
          { tag: 'Part 2', label: 'Score Variable', colour: '#7c3aed' },
          { tag: 'Part 3', label: 'Collision Check', colour: '#d97706' },
          { tag: 'Part 4', label: 'Game Over Screen', colour: '#16a34a' }
        ],
        explanation: 'Solve and test **one small piece at a time** rather than writing everything at once!'
      },
      {
        shortLabel: 'Edge Cases',
        label: '2. Spot Off-By-One Bugs (`<` vs `<=`)',
        callout: {
          label: 'Classic Bug',
          headline: '“IF score > 10” misses an exact score of `10`!',
          detail: 'Always trace **boundary numbers** (like `0`, `9`, `10`, `11`) on paper to verify your condition matches what you intended.',
          colour: '#dc2626'
        },
        explanation: 'Dry-run tracing catches bugs faster than randomly guessing edits.'
      },
      {
        shortLabel: 'Efficiency',
        label: '3. Simpler Code Runs Cleaner & Fewer Bugs Hide',
        callout: {
          label: 'Code Craft',
          headline: 'Replace copy-pasted blocks with **loops or reusable procedures**!',
          detail: 'Updating 1 function fixes behaviour everywhere instead of hunting 5 duplicate copies.',
          colour: '#16a34a'
        },
        explanation: 'Clean logic is easier to read, test, and improve.'
      }
    ],
    quiz: {
      prompt: 'Breaking a quiz app into separate parts (*questions, timer, score counter*) is called…',
      options: [
        { id: 'dec', label: 'Decomposition' },
        { id: 'phish', label: 'Phishing' }
      ],
      answer: 'dec',
      okMessage: 'Spot on! **Decomposition** shrinks giant coding problems into clean, testable pieces.',
      hintMessage: 'Think of the word meaning “breaking down into smaller parts”.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_comp_y6_citizenship',
    moduleId: 'computing',
    yearGroup: 'year6',
    topicId: 'comp_y6_citizenship',
    objectiveId: 'computing.year6.digital_literacy',
    shortLabel: 'Privacy, Phishing & Fact-Checking',
    title: 'Spotting Phishing Scams, Strong Passwords & Reliable Sources',
    patternName: 'Stop → Check → Verify',
    keyReference: 'UK NC Year 6 Computing · Digital Citizenship',
    summary: 'Scammers use **urgency and look-alike links** (phishing) to steal logins. Check the **URL domain**, cross-check facts across trusted sites, and protect privacy.',
    steps: [
      {
        shortLabel: 'Phishing Red Flags',
        label: '1. Four Signs of a Phishing Message',
        tiles: [
          { text: '“ACT NOW!”', tone: 'warn', sub: 'Creates panic' },
          { text: 'Strange sender / URL', tone: 'warn', sub: 'e.g. bank-free-prize.co' },
          { text: 'Asks for password', tone: 'warn', sub: 'Real banks never do!' },
          { text: 'Check with adult', tone: 'ok', sub: 'Don’t click the link' }
        ],
        explanation: 'Hover or inspect carefully **before** tapping any unexpected link.'
      },
      {
        shortLabel: 'Fact-Checking',
        label: '2. Cross-Check Claims Across Trusted Sources',
        compare: [
          { kicker: 'Reliable Signal', title: 'Trusted Evidence', body: 'Official institutions, named experts, dated sources, corroborated by **2+ independent sites**.', example: 'gov.uk · bbc.co.uk', colour: '#16a34a' },
          { kicker: 'Be Cautious', title: 'Clickbait / AI Rumour', body: 'Shock headlines, zero author, no citations, trying to sell or spark anger.', example: 'Check before sharing!', colour: '#d97706' }
        ],
        explanation: 'Just because something sits **top of search results** or looks polished does not prove it is true!'
      },
      {
        shortLabel: 'Strong Passwords',
        label: '3. Use Three Random Words & Keep Accounts Private',
        callout: {
          label: 'Privacy Shield',
          headline: 'Passphrase like `blue-kettle-badger` > `password123`!',
          detail: 'Never reuse school passwords on games, and enable privacy checks with a parent or carer.',
          colour: '#2563eb'
        },
        explanation: 'Long memorable passphrases defeat guessing bots effortlessly.'
      }
    ],
    quiz: {
      prompt: 'An email shouts *“URGENT! Your game account closes in 5 minutes — click here and type your password!”* What is it most likely?',
      options: [
        { id: 'phish', label: 'A phishing scam trying to steal your password' },
        { id: 'real', label: 'A safe reminder to update your password right away' }
      ],
      answer: 'phish',
      okMessage: 'Exact! Panic deadlines + password links are textbook **phishing** red flags.',
      hintMessage: 'Would a legitimate service rush you to type your password into an email link?'
    }
  })
];
