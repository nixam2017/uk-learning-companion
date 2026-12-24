/**
 * Animated Visual Computing Concept Lessons (Loops, Selection & Variables).
 */

import { renderComputingDiagramSVG } from './widgets.js';

export const COMPUTING_LESSONS = [
  {
    id: 'lesson_comp_selection_vars',
    moduleId: 'computing',
    yearGroup: 'year6',
    objectiveId: 'computing.year6.selection_vars',
    y3ObjectiveId: 'computing.year3.loops',
    coversObjectives: [
      'computing.year3.algorithms',
      'computing.year3.loops',
      'computing.year6.selection_vars'
    ],
    practiceTier: 2,
    shortLabel: 'If/Else Selection & Variables',
    title: 'How Variables Store Data & Selection Decides Program Paths',
    patternName: 'Live State & Condition Trace',
    keyReference: 'UK NC KS2 Computing · Programming Logic',
    summary: 'A variable acts like a labelled storage box whose number updates smoothly; Selection ("IF... THEN... ELSE") inspects a TRUE/FALSE condition right now to choose ONE branch.',
    steps: [
      {
        shortLabel: 'Variable Box',
        label: '1. Imagine a labelled shoebox holding `score = 10`',
        renderVisual: () => renderComputingDiagramSVG('selection_variable'),
        explanation: 'A variable keeps ONLY ONE current value inside its box at a time—setting `score = score + 5` wipes 10 and stores 15.'
      },
      {
        shortLabel: 'Loop Pattern',
        label: '2. Spot repeating instructions to shrink long sequences into Loops',
        renderVisual: () => renderComputingDiagramSVG('loop_flow'),
        explanation: 'Writing `Move 50 + Turn 90°` four times wastes blocks; `Repeat 4` runs faster, stays neater, and prevents typos!'
      },
      {
        shortLabel: 'Order Matters',
        label: '3. Watch out for Forever vs Single-Check selection bugs!',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;border-left:4px solid #dc2626;">
              <strong>Bug: IF only once at start</strong>
              <div class="brand-sub">Checks at 0.01s when game starts, then stops watching forever!</div>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;border-left:4px solid #16a34a;">
              <strong>Fix: FOREVER { IF touching? }</strong>
              <div class="brand-sub">Keeps testing the condition repeatedly throughout gameplay!</div>
            </div>
          </div>
        `,
        explanation: 'One of the classic KS2 Scratch debugging traps! Always wrap continuous game hit-detection inside a loop.'
      }
    ],
    tryIt: {
      promptText: 'Trace this code: `lives = 3`. The player touches lava once, triggering: `IF lives > 1 THEN set lives = lives - 1 ELSE say "Game Over"`. After that check runs once, what sits inside `lives`?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: '2', label: '2 (because 3 > 1 was TRUE, so the IF branch subtracted 1)' },
          { id: '0', label: '0 (both branches ran together)' },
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
    id: 'lesson_comp_internet_packets',
    moduleId: 'computing',
    yearGroup: 'year6',
    objectiveId: 'computing.year6.internet_search',
    y3ObjectiveId: 'computing.year3.systems_safety',
    coversObjectives: [
      'computing.year3.systems_safety',
      'computing.year6.internet_search',
      'computing.year6.digital_literacy'
    ],
    practiceTier: 2,
    shortLabel: 'Internet Packets & Web',
    title: 'How the Internet Moves Data Packets (And Differs from Websites)',
    patternName: 'Packet Switching + Search Index Flow',
    keyReference: 'UK NC KS2 Computing · Networks & Digital Literacy',
    summary: 'The Internet is the global physical network of cables, Wi-Fi, and routers; the World Wide Web is the collection of pages travelling across it chopped into numbered packets!',
    steps: [
      {
        shortLabel: 'Chop & Send',
        label: '1. Photos & webpages split into small numbered Data Packets',
        renderVisual: () => renderComputingDiagramSVG('internet_packets'),
        explanation: 'Chopping a huge photo into tiny numbered packets lets routers divert around busy wires—like postal postcards reassembling cleanly at home!'
      },
      {
        shortLabel: 'Inputs / Outputs',
        label: '2. Inside any connected computer: Input -> CPU -> Output',
        renderVisual: () => renderComputingDiagramSVG('hardware_network'),
        explanation: 'Keyboards/touchscreens send data IN; processors compute results; screens/speakers deliver results OUT!'
      },
      {
        shortLabel: 'Smart Checks',
        label: '3. Search Engines crawl Indexes—Watch for "Sponsored" Ads!',
        renderVisual: () => renderComputingDiagramSVG('safety_shield'),
        explanation: 'Top search links can be paid adverts marked "Sponsored"—wise digital citizens check reliable sources and never share passwords.'
      }
    ],
    tryIt: {
      promptText: 'Which statement accurately describes the difference between the Internet and the World Wide Web (WWW)?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'net', label: 'The Internet is the global hardware network of cables & routers; the Web is pages/sites running on top of it (alongside email & gaming).' },
          { id: 'same', label: 'They are completely identical single websites made by one company.' },
          { id: 'mail', label: 'The Web carries underwater undersea cables while the Internet stores only books.' }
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
