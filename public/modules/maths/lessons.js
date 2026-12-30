/**
 * Prototype Visual Concept Lessons for UK Primary Mathematics (CPA: Concrete -> Pictorial -> Abstract).
 * Synthesizes NCETM / White Rose / Singapore Bar Model / Area Partitioning / Open Number Line patterns.
 */

import {
  renderBaseTenHTML,
  renderFractionCompareHTML,
  renderAreaPartitionSVG,
  renderOpenNumberLineSVG,
  renderSingaporeBarModelSVG
} from './widgets.js';
import { EXTRA_MATHS_LESSONS } from './extra_lessons.js';

const MATHS_LESSONS = [
  {
    id: 'lesson_y3_sub_across_zero',
    moduleId: 'maths',
    yearGroup: 'year3',
    objectiveId: 'maths.year3.addsub.across_zero',
    coversObjectives: [
      'maths.year3.addsub.across_zero',
      'maths.year3.addsub.3digit_regroup',
      'maths.year3.addsub.2digit'
    ],
    practiceTier: 3,
    shortLabel: 'Subtract Across Zeros (Base-10 & Number Line)',
    title: 'Why Borrowing Across Zero Works (403 − 158)',
    patternName: 'Base-10 Cascade + Open Number Line',
    keyReference: 'CPA Pictorial → Abstract · NCETM / White Rose',
    summary: 'When Tens has 0, trade 1 Hundred into 10 Tens first, then trade 1 Ten into 10 Ones—or bridge up on an open number line.',
    steps: [
      {
        shortLabel: 'Spot the Zero',
        label: '1. Notice why we cannot borrow from Tens yet (403 − 158)',
        renderVisual: () => `
          <div style="font-size:1.35rem;font-weight:800;" class="tabular-nums">403 − 158</div>
          ${renderBaseTenHTML({ hundreds: 4, tens: 0, ones: 3 })}
        `,
        explanation: 'In the Ones column we have 3 − 8. Normally we borrow 1 Ten, but the Tens column has 0 rods! We must unlock Tens from Hundreds first.'
      },
      {
        shortLabel: 'Cascade Trade',
        label: '2. Trade 1 Hundred → 10 Tens, then 1 Ten → 10 Ones',
        renderVisual: () => `
          <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center;" class="tabular-nums">
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.05s;">4 H → 3 H</span>
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.35s;">0 T → 10 T → 9 T</span>
            <span class="pill pill-ok anim-flow-pop" style="animation-delay:0.65s;">3 O → 13 O</span>
          </div>
          <div class="anim-flow-pop" style="animation-delay:0.85s;width:100%;display:flex;justify-content:center;">
            ${renderBaseTenHTML({ hundreds: 3, tens: 9, ones: 13 })}
          </div>
        `,
        explanation: 'Trading 1 Hundred gives 10 Tens (leaving 3 Hundreds). Taking 1 of those Tens for Ones leaves 9 Tens and makes 13 Ones. Now every column subtracts cleanly: 13−8 = 5, 9−5 = 4, 3−1 = 2 → 245.'
      },
      {
        shortLabel: 'Number Line',
        label: '3. Alternative Pattern: Bridge Up on an Open Number Line',
        renderVisual: () => `
          ${renderOpenNumberLineSVG({
            start: 158,
            jumps: [
              { delta: 42, label: '+42 (to 200)' },
              { delta: 200, label: '+200 (to 400)' },
              { delta: 3, label: '+3' }
            ]
          })}
        `,
        explanation: 'Subtraction is the distance between two numbers! Counting up from 158 → 200 (+42) → 400 (+200) → 403 (+3) gives 42 + 200 + 3 = 245 with zero borrowing needed.'
      }
    ],
    tryIt: {
      promptText: 'Try 302 − 147: after trading 1 Hundred → 10 Tens → 10 Ones, what digit sits in Tens, and what is the final answer?',
      initialInput: { tens: '', ans: '' },
      render: input => `
        <div style="font-size:1.35rem;font-weight:800;" class="tabular-nums">302 − 147</div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center;">
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">New Tens digit</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="tens" value="${input.tens || ''}" placeholder="?" />
          </label>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">Final Answer</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="ans" value="${input.ans || ''}" placeholder="?" />
          </label>
        </div>
      `,
      check(input) {
        const t = Number(String(input.tens ?? '').trim());
        const a = Number(String(input.ans ?? '').trim());
        if (t === 9 && a === 155) {
          return { correct: true, message: 'Spot on! 302 regroups to 2 H | 9 T | 12 O, giving 155.' };
        }
        if (t !== 9) {
          return { correct: false, message: 'Check the Tens digit: trading 1 Hundred gives 10 Tens, then lending 1 to Ones leaves 9 Tens.' };
        }
        return { correct: false, message: 'Your Tens digit (9) is right! Subtract: 12−7 Ones, 9−4 Tens, 2−1 Hundreds.' };
      }
    }
  },

  {
    id: 'lesson_y3_area_grid',
    moduleId: 'maths',
    yearGroup: 'year3',
    objectiveId: 'maths.year3.multdiv.grid_2x1',
    coversObjectives: ['maths.year3.multdiv.grid_2x1', 'maths.year3.multdiv.tables'],
    practiceTier: 3,
    shortLabel: 'Grid Method (Area Model)',
    title: 'How Partitioning Makes 24 × 3 Easy',
    patternName: 'Area Rectangle Partitioning',
    keyReference: 'CPA Pictorial Area Model · NCETM',
    summary: 'Splitting a 2-digit number into Tens + Ones cuts one wide rectangle into two easy multiplication boxes.',
    steps: [
      {
        shortLabel: 'Whole Box',
        label: '1. Picture 24 × 3 as one wide rectangle',
        renderVisual: () => renderAreaPartitionSVG({ topParts: [24], leftParts: [3], showProducts: false }),
        explanation: 'Multiplying 24 × 3 is finding the total squares in a rectangle that is 24 wide and 3 tall.'
      },
      {
        shortLabel: 'Split 20 + 4',
        label: '2. Partition 24 along place value into 20 and 4',
        renderVisual: () => renderAreaPartitionSVG({ topParts: [20, 4], leftParts: [3], showProducts: true }),
        explanation: '20 × 3 is just 2 × 3 = 6 tens (60). Then 4 × 3 = 12. Each box is a simple times-table fact!'
      },
      {
        shortLabel: 'Add Parts',
        label: '3. Recombine the two areas: 60 + 12 = 72',
        renderVisual: () => `
          ${renderAreaPartitionSVG({ topParts: [20, 4], leftParts: [3], showProducts: true })}
          <div style="font-size:1.3rem;font-weight:800;" class="tabular-nums">60 + 12 = 72</div>
        `,
        explanation: 'Because we didn’t lose any part of the rectangle, adding the two box areas gives the exact product: 72.'
      }
    ],
    tryIt: {
      promptText: 'Use area partitioning to solve 36 × 4:',
      initialInput: { p1: '', p2: '', total: '' },
      render: input => `
        <div style="font-size:1.35rem;font-weight:800;" class="tabular-nums">36 × 4 = (30 × 4) + (6 × 4)</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;">
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">30 × 4</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="p1" value="${input.p1 || ''}" placeholder="?" />
          </label>
          <span style="font-weight:800;font-size:1.3rem;">+</span>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">6 × 4</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="p2" value="${input.p2 || ''}" placeholder="?" />
          </label>
          <span style="font-weight:800;font-size:1.3rem;">=</span>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">Total</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="total" value="${input.total || ''}" placeholder="?" />
          </label>
        </div>
      `,
      check(input) {
        const p1 = Number(String(input.p1 ?? '').trim());
        const p2 = Number(String(input.p2 ?? '').trim());
        const tot = Number(String(input.total ?? '').trim());
        if (p1 === 120 && p2 === 24 && tot === 144) {
          return { correct: true, message: 'Spot on! 120 + 24 = 144.' };
        }
        return { correct: false, message: 'Check each box: 3 × 4 = 12 so 30 × 4 = 120, and 6 × 4 = 24.' };
      }
    }
  },

  {
    id: 'lesson_y6_long_mult_area',
    moduleId: 'maths',
    yearGroup: 'year6',
    objectiveId: 'maths.year6.written.long_mult',
    coversObjectives: [
      'maths.year6.written.long_mult',
      'maths.year6.written.long_div',
      'maths.year6.written.short_div'
    ],
    practiceTier: 2,
    shortLabel: 'Long Multiplication (4-Box Area)',
    title: 'Why Long Multiplication Needs a 0 Placeholder (24 × 13)',
    patternName: '4-Box Area Model → Written Method',
    keyReference: 'KS2 SATs Paper 1 · Area-to-Algorithm Bridge',
    summary: 'Row 2 in long multiplication multiplies by a multiple of 10—the 4-box area rectangle shows why the 0 placeholder is mandatory.',
    steps: [
      {
        shortLabel: '4-Box Grid',
        label: '1. Split BOTH numbers into Tens & Ones (24 × 13)',
        renderVisual: () => renderAreaPartitionSVG({ topParts: [20, 4], leftParts: [3, 10], showProducts: false }),
        explanation: 'Partitioning 24 into (20 + 4) and 13 into (3 + 10) creates 4 rectangles. Each row of written long multiplication adds two of those boxes!'
      },
      {
        shortLabel: 'Row 1 (× Ones)',
        label: '2. Row 1 multiplies 24 by the 3 Ones',
        renderVisual: () => `
          ${renderAreaPartitionSVG({ topParts: [20, 4], leftParts: [3, 10], highlightRow: 0, showProducts: true })}
          <div class="tabular-nums" style="font-weight:800;">Row 1: 24 × 3 = 60 + 12 = 72</div>
        `,
        explanation: 'The first written row combines 20 × 3 and 4 × 3 to give 72.'
      },
      {
        shortLabel: 'Row 2 (× Tens)',
        label: '3. Row 2 multiplies 24 by 10 (that’s why we write the 0!)',
        renderVisual: () => `
          ${renderAreaPartitionSVG({ topParts: [20, 4], leftParts: [3, 10], highlightRow: 1, showProducts: true })}
          <div class="tabular-nums anim-flow-pop" style="animation-delay:0.45s;font-weight:800;">
            Row 2: 24 × 10 = 24<span class="pill pill-warn anim-flow-pulse" style="padding:1px 7px;margin:0 2px;">0</span> · Total = 72 + 240 = 312
          </div>
        `,
        explanation: 'The 1 in 13 stands for 1 Ten (10), NOT 1! Writing the 0 placeholder shifts 24 into 240 before adding 72 + 240 = 312.'
      }
    ],
    tryIt: {
      promptText: 'Compute Row 1 (× Ones), Row 2 (× Tens with 0 placeholder), and Final Total for 34 × 25:',
      initialInput: { r1: '', r2: '', total: '' },
      render: input => `
        <div style="font-size:1.35rem;font-weight:800;" class="tabular-nums">34 × 25</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:center;">
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">Row 1 (34 × 5)</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="r1" value="${input.r1 || ''}" placeholder="?" />
          </label>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">Row 2 (34 × 20)</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="r2" value="${input.r2 || ''}" placeholder="?" />
          </label>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">Final Total</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="total" value="${input.total || ''}" placeholder="?" />
          </label>
        </div>
      `,
      check(input) {
        const r1 = Number(String(input.r1 ?? '').trim());
        const r2 = Number(String(input.r2 ?? '').trim());
        const tot = Number(String(input.total ?? '').trim());
        if (r1 === 170 && r2 === 680 && tot === 850) {
          return { correct: true, message: '2/2 marks! Row 1 = 170, Row 2 = 680 (with 0 placeholder), Total = 850.' };
        }
        if (r2 === 68) {
          return { correct: false, message: 'Remember the 0 placeholder! 34 × 20 = 680, not 68.' };
        }
        return { correct: false, message: 'Check Row 1 (34 × 5 = 170) and Row 2 (34 × 20 = 680), then add them.' };
      }
    }
  },

  {
    id: 'lesson_y6_bar_model_ratio',
    moduleId: 'maths',
    yearGroup: 'year6',
    objectiveId: 'maths.year6.ratio.share_2step',
    coversObjectives: [
      'maths.year6.ratio.share_2step',
      'maths.year6.ratio.scale',
      'maths.year6.ratio.discount_2step',
      'maths.year6.algebra.equations'
    ],
    practiceTier: 2,
    shortLabel: 'Singapore Bar Model (Ratio & Parts)',
    title: 'Using Equal Bar Boxes to Solve Ratio Sharing (£45 in 2 : 3)',
    patternName: 'Singapore Bar Model',
    keyReference: 'KS2 SATs Papers 2–3 · White Rose / Singapore Method',
    summary: 'Drawing equal unit boxes turns word problems into a clear picture: divide the total by all boxes, then scale the target row.',
    steps: [
      {
        shortLabel: 'Draw Boxes',
        label: '1. Draw 2 boxes for Maya and 3 boxes for Sam (5 equal parts total)',
        renderVisual: () => renderSingaporeBarModelSVG({
          totalLabel: '£45',
          rows: [
            { label: 'Maya (2)', parts: 2, partValue: '?', color: 'var(--accent-bg)' },
            { label: 'Sam (3)', parts: 3, partValue: '?', color: 'var(--success-bg)' }
          ]
        }),
        explanation: 'The ratio 2 : 3 means Maya gets 2 equal blocks and Sam gets 3 equal blocks—so £45 is shared equally across 2 + 3 = 5 boxes.'
      },
      {
        shortLabel: '1 Box Value',
        label: '2. Divide the total by total boxes: £45 ÷ 5 = £9 per box',
        renderVisual: () => renderSingaporeBarModelSVG({
          totalLabel: '£45',
          rows: [
            { label: 'Maya (2)', parts: 2, partValue: '£9', color: 'var(--accent-bg)' },
            { label: 'Sam (3)', parts: 3, partValue: '£9', color: 'var(--success-bg)' }
          ]
        }),
        explanation: 'Every box in a bar model holds the exact same value (£9). That earns 1 method mark immediately on KS2 SATs Reasoning!'
      },
      {
        shortLabel: 'Target Share',
        label: '3. Multiply the boxes you need: Sam gets 3 × £9 = £27',
        renderVisual: () => `
          ${renderSingaporeBarModelSVG({
            totalLabel: '£45',
            rows: [
              { label: 'Maya (2)', parts: 2, partValue: '£9', color: 'var(--accent-bg)' },
              { label: 'Sam (3)', parts: 3, partValue: '£9', color: 'var(--success)', textColor: '#ffffff' }
            ]
          })}
          <div class="tabular-nums" style="font-weight:800;">Maya: 2 × £9 = £18 · Sam: 3 × £9 = £27</div>
        `,
        explanation: 'Quick sanity check: £18 + £27 = £45! The bar model works for ratio sharing, fractions of amounts, and algebra equations alike.'
      }
    ],
    tryIt: {
      promptText: 'Share £35 in the ratio 2 : 5. Find the value of 1 box and the larger share:',
      initialInput: { onePart: '', larger: '' },
      render: input => `
        ${renderSingaporeBarModelSVG({
          totalLabel: '£35',
          rows: [
            { label: 'Part A (2)', parts: 2, partValue: '?', color: 'var(--accent-bg)' },
            { label: 'Part B (5)', parts: 5, partValue: '?', color: 'var(--success-bg)' }
          ]
        })}
        <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center;">
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">1 box (£)</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="onePart" value="${input.onePart || ''}" placeholder="?" />
          </label>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="brand-sub">Larger share (£)</span>
            <input type="text" inputmode="numeric" class="lesson-num-input" data-lesson-input="larger" value="${input.larger || ''}" placeholder="?" />
          </label>
        </div>
      `,
      check(input) {
        const p1 = Number(String(input.onePart ?? '').trim());
        const lg = Number(String(input.larger ?? '').trim());
        if (p1 === 5 && lg === 25) {
          return { correct: true, message: '2/2 marks! 7 total parts -> £35 ÷ 7 = £5 per box, larger share = 5 × £5 = £25.' };
        }
        if (p1 === 5) {
          return { correct: false, message: '1 box = £5 is right! Now multiply by 5 boxes for the larger share.' };
        }
        return { correct: false, message: 'Count ALL boxes first (2 + 5 = 7), then divide £35 ÷ 7.' };
      }
    }
  },

  {
    id: 'lesson_y6_fraction_bars',
    moduleId: 'maths',
    yearGroup: 'year6',
    objectiveId: 'maths.year6.fdp.unlike_add_sub',
    coversObjectives: [
      'maths.year6.fdp.unlike_add_sub',
      'maths.year6.fdp.mult_div',
      'maths.year3.fractions.same_den',
      'maths.year3.fractions.unit_line'
    ],
    practiceTier: 2,
    shortLabel: 'Fraction Bars (Common Denominator)',
    title: 'Why Unlike Fractions Need Equal-Sized Slices (2/3 + 1/4)',
    patternName: 'Equivalent Fraction Bars',
    keyReference: 'CPA Fraction Equivalence · DfE Ready-to-Progress',
    summary: 'Never add denominators! Split both fraction bars into equal-sized parts (a common denominator) before adding the tops.',
    steps: [
      {
        shortLabel: 'Unequal Slices',
        label: '1. Notice 1/3 and 1/4 pieces are different widths',
        renderVisual: () => `
          ${renderFractionCompareHTML({ num: 2, den: 3, eqNum: 1, eqDen: 4 })}
        `,
        explanation: 'Adding 2 + 1 over 3 + 4 (= 3/7) is a classic trap because thirds and quarters are different-sized pieces!'
      },
      {
        shortLabel: 'Equal Twelfths',
        label: '2. Cut both bars into twelfths (common denominator 12)',
        renderVisual: () => `
          <div class="anim-flow-pop" style="animation-delay:0.05s;width:100%;">
            ${renderFractionCompareHTML({ num: 2, den: 3, eqNum: 8, eqDen: 12 })}
          </div>
          <div class="anim-flow-pop" style="animation-delay:0.45s;width:100%;">
            ${renderFractionCompareHTML({ num: 1, den: 4, eqNum: 3, eqDen: 12 })}
          </div>
        `,
        explanation: 'Splitting each 1/3 into 4 equal parts turns 2/3 into 8/12. Splitting each 1/4 into 3 equal parts turns 1/4 into 3/12.'
      },
      {
        shortLabel: 'Add Equal Parts',
        label: '3. Now all slices are 1/12ths: 8/12 + 3/12 = 11/12',
        renderVisual: () => `
          ${renderFractionCompareHTML({ num: 11, den: 12 })}
          <div class="tabular-nums" style="font-weight:800;">8/12 + 3/12 = 11/12</div>
        `,
        explanation: 'Once the denominator (slice size) matches, keep 12 on the bottom and add only the numerators: 8 + 3 = 11.'
      }
    ],
    tryIt: {
      promptText: 'Use sixths as a common denominator to solve 1/2 + 1/3:',
      initialInput: { n1: '', n2: '', totalNum: '' },
      render: input => `
        ${renderFractionCompareHTML({ num: 1, den: 2, eqNum: 3, eqDen: 6 })}
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;" class="tabular-nums">
          <span>1/2 =</span>
          <input type="text" inputmode="numeric" class="lesson-num-input" style="width:62px;" data-lesson-input="n1" value="${input.n1 || ''}" placeholder="?" />
          <span>/ 6</span>
          <span style="margin:0 4px;">+</span>
          <span>1/3 =</span>
          <input type="text" inputmode="numeric" class="lesson-num-input" style="width:62px;" data-lesson-input="n2" value="${input.n2 || ''}" placeholder="?" />
          <span>/ 6</span>
          <span style="margin:0 4px;">=</span>
          <input type="text" inputmode="numeric" class="lesson-num-input" style="width:62px;" data-lesson-input="totalNum" value="${input.totalNum || ''}" placeholder="?" />
          <span>/ 6</span>
        </div>
      `,
      check(input) {
        const n1 = Number(String(input.n1 ?? '').trim());
        const n2 = Number(String(input.n2 ?? '').trim());
        const tot = Number(String(input.totalNum ?? '').trim());
        if (n1 === 3 && n2 === 2 && tot === 5) {
          return { correct: true, message: 'Exact! 3/6 + 2/6 = 5/6.' };
        }
        return { correct: false, message: 'Check the equivalents: 1/2 = 3/6 and 1/3 = 2/6, then add 3 + 2.' };
      }
    }
  }
];

const ALL_MATHS_LESSONS = [...MATHS_LESSONS, ...EXTRA_MATHS_LESSONS];

export function getMathsConceptLesson(objectiveId) {
  if (!objectiveId) return null;
  const exact = ALL_MATHS_LESSONS.find(l => l.objectiveId === objectiveId);
  if (exact) return exact;
  return ALL_MATHS_LESSONS.find(l => (l.coversObjectives || []).includes(objectiveId)) || null;
}

export function listMathsConceptLessons(yearGroup = null) {
  if (!yearGroup) return ALL_MATHS_LESSONS;
  return ALL_MATHS_LESSONS.filter(l => l.yearGroup === yearGroup);
}
