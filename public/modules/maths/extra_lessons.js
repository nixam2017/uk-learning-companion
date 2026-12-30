/**
 * Comprehensive Topic Visual Guides for Year 3 & Year 6 Mathematics (missing topics beyond the 5 CPA prototypes).
 * Uses shared declarative visual flow builder (`lesson_engine.js`).
 */

import { buildVisualLesson } from '../shared/lesson_engine.js';

export const EXTRA_MATHS_LESSONS = [
  // --- Year 3 ---
  buildVisualLesson({
    id: 'lesson_y3_fractions',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'fractions',
    objectiveId: 'maths.year3.fractions.of_quantity',
    coversObjectives: ['maths.year3.fractions.unit_line', 'maths.year3.fractions.same_den', 'maths.year3.fractions.of_quantity'],
    practiceTier: 2,
    shortLabel: 'Fractions of Quantities & Number Lines',
    title: 'How to Share Whole Amounts Into Equal Fraction Parts',
    patternName: 'Bar Sharing Model',
    keyReference: 'UK NC Year 3 · Fractions',
    summary: 'Divide by the bottom number (denominator) to find 1 equal part, then multiply by the top number (numerator)!',
    steps: [
      {
        shortLabel: 'Bottom = Equal Parts',
        label: '1. What the Denominator & Numerator Tell You',
        tiles: [
          { text: '3', tone: 'accent', sub: 'Numerator (parts wanted)' },
          { text: '—', tone: 'plain' },
          { text: '4', tone: 'violet', sub: 'Denominator (equal parts)' }
        ],
        explanation: 'To find **3/4 of 24**, first split **24** into **4 equal groups** (denominator), then take **3** of those groups (numerator).'
      },
      {
        shortLabel: 'Divide First',
        label: '2. Step 1: Divide by the Bottom Number (24 ÷ 4 = 6)',
        chain: [
          { tag: 'Whole', label: '24', colour: '#2563eb' },
          { tag: '÷ 4 equal parts', label: '6 | 6 | 6 | 6', note: 'Each 1/4 = 6', colour: '#7c3aed' },
          { tag: '× 3 parts', label: '18', note: '6 + 6 + 6 = 18', colour: '#16a34a' }
        ],
        explanation: 'Each quarter bar holds **6**. Adding 3 bars together gives **3 × 6 = 18**.'
      },
      {
        shortLabel: 'Same Denominator',
        label: '3. Adding Same-Denominator Fractions',
        tiles: [
          { text: '2/7', tone: 'accent' },
          { text: '+', tone: 'plain' },
          { text: '3/7', tone: 'accent' },
          { text: '=', tone: 'plain' },
          { text: '5/7', tone: 'ok', sub: 'Keep denominator 7!' }
        ],
        explanation: 'Because the slice size (**sevenths**) stays the same, only add the top numbers (`2 + 3 = 5`). Never add denominators!'
      }
    ],
    quiz: {
      prompt: 'Find **2/5 of 35**. Remember: divide by 5 first, then multiply by 2!',
      options: [
        { id: '14', label: '14 (because 35 ÷ 5 = 7, then 7 × 2 = 14)' },
        { id: '7', label: '7 (that is 1/5, not 2/5)' },
        { id: '10', label: '10 (35 − 25)' }
      ],
      answer: '14',
      okMessage: 'Spot on! 1/5 of 35 is 7, so 2/5 of 35 is **14**.',
      hintMessage: 'Divide **35** into **5 equal parts** (7 each), then count **2** of those parts.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_placevalue',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'placevalue',
    objectiveId: 'maths.year3.placevalue.compare_1000',
    coversObjectives: ['maths.year3.placevalue.blocks', 'maths.year3.placevalue.shifts', 'maths.year3.placevalue.compare_1000'],
    practiceTier: 2,
    shortLabel: 'Hundreds, Tens, Ones & Comparing',
    title: 'Reading & Comparing 3-Digit Numbers up to 1,000',
    patternName: 'Place-Value Column Ladder',
    keyReference: 'UK NC Year 3 · Place Value',
    summary: 'Always compare from the biggest column on the left (Hundreds → Tens → Ones), and remember 10/100 more or less changes just one column unless carrying.',
    steps: [
      {
        shortLabel: 'Column Worth',
        label: '1. Every Digit’s Value Depends on Its Column',
        tiles: [
          { text: '4', tone: 'violet', sub: 'Hundreds = 400' },
          { text: '0', tone: 'warn', sub: 'Tens = 0 (placeholder!)' },
          { text: '7', tone: 'ok', sub: 'Ones = 7' }
        ],
        explanation: 'Zero in the Tens column holds the space open so the `4` stays worth **400**, not **40**!'
      },
      {
        shortLabel: 'Compare Left→Right',
        label: '2. Comparing `548` vs `584`',
        compare: [
          { kicker: 'Hundreds Tie', title: '500 = 500', body: 'Both numbers start with `5` Hundreds, so step right to the Tens column.', example: 'Next: check Tens', colour: '#2563eb' },
          { kicker: 'Tens Decides!', title: '40 < 80', body: '4 Tens is smaller than 8 Tens, so **`548 < 584`**.', example: '548 < 584', colour: '#16a34a' }
        ],
        explanation: 'The wide mouth of `<` or `>` always opens towards the **bigger** number.'
      },
      {
        shortLabel: '10 & 100 Shifts',
        label: '3. Jumping ±10 or ±100 Across Boundaries',
        chain: [
          { tag: 'Start', label: '395', colour: '#2563eb' },
          { tag: '+ 10', label: '405', note: '9 T + 1 T = 10 T → +1 H!', colour: '#d97706' },
          { tag: '+ 100', label: '505', note: 'Hundreds jumps 4 → 5', colour: '#16a34a' }
        ],
        explanation: 'When adding `10` pushes Tens past `9`, trade `10 Tens` for **`1 Hundred`**!'
      }
    ],
    quiz: {
      prompt: 'Which comparison is true?',
      options: [
        { id: 'a', label: '609 > 690' },
        { id: 'b', label: '609 < 690' },
        { id: 'c', label: '609 = 690' }
      ],
      answer: 'b',
      okMessage: 'Exact! Both have 6 Hundreds, and **0 Tens < 9 Tens**, so `609 < 690`.',
      hintMessage: 'Check the **Tens** digit in both numbers: `0` vs `9`.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_measure',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'measure',
    objectiveId: 'maths.year3.measure.perimeter_grid',
    coversObjectives: ['maths.year3.measure.perimeter_grid', 'maths.year3.measure.conversions'],
    practiceTier: 2,
    shortLabel: 'Metric Units & Perimeter Walk',
    title: 'Converting mm, cm, m and Walking the Perimeter',
    patternName: 'Metric Conversion Ladder',
    keyReference: 'UK NC Year 3 · Measurement',
    summary: 'Perimeter is the total distance ALL the way around the outside edge of a 2D shape. Convert mixed units to the same unit first!',
    steps: [
      {
        shortLabel: 'Metric Steps',
        label: '1. Know the Three Key Length Jumps',
        chain: [
          { tag: 'Tiny', label: 'mm', note: '10 mm = 1 cm', colour: '#7c3aed' },
          { tag: 'Ruler', label: 'cm', note: '100 cm = 1 m', colour: '#2563eb' },
          { tag: 'Long', label: 'm', note: '1,000 m = 1 km', colour: '#16a34a' }
        ],
        explanation: '“**cent**” means **100** (like century), so **`1 m = 100 cm`**. “**milli**” means **1,000**, so **`1 km = 1,000 m`** and **`1 cm = 10 mm`**.'
      },
      {
        shortLabel: 'Perimeter Rule',
        label: '2. Perimeter = Walk ALL 4 Sides',
        tiles: [
          { text: '7 cm', tone: 'accent', sub: 'Top' },
          { text: '+', tone: 'plain' },
          { text: '3 cm', tone: 'violet', sub: 'Right' },
          { text: '+', tone: 'plain' },
          { text: '7 cm', tone: 'accent', sub: 'Bottom' },
          { text: '+', tone: 'plain' },
          { text: '3 cm', tone: 'violet', sub: 'Left' },
          { text: '=', tone: 'plain' },
          { text: '20 cm', tone: 'ok' }
        ],
        explanation: 'Opposite sides of a rectangle match! Add `length + width` (`10 cm`), then **double it** (`20 cm`).'
      },
      {
        shortLabel: 'Convert First',
        label: '3. Watch Out for Mixed Units!',
        callout: {
          label: 'Common Trap',
          headline: '1 m 35 cm = 135 cm',
          detail: 'Never add `1 + 35`! Turn `1 m` into `100 cm` first, then add `35 cm` → **`135 cm`**.',
          colour: '#d97706'
        },
        explanation: 'Always change metres and centimetres into the **same unit** before adding or comparing.'
      }
    ],
    quiz: {
      prompt: 'A rectangular garden bed is **6 m long** and **4 m wide**. What is its perimeter?',
      options: [
        { id: '10', label: '10 m (only two sides added)' },
        { id: '20', label: '20 m (6 + 4 + 6 + 4)' },
        { id: '24', label: '24 m (that is area: 6 × 4)' }
      ],
      answer: '20',
      okMessage: 'Spot on! Walk all 4 edges: `6 + 4 + 6 + 4 = 20 m`.',
      hintMessage: 'Remember to include **all four** edges of the rectangle, not just two!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_timemoney',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'timemoney',
    objectiveId: 'maths.year3.timemoney.coins',
    coversObjectives: ['maths.year3.timemoney.clock_5min', 'maths.year3.timemoney.clock_1min', 'maths.year3.timemoney.coins'],
    practiceTier: 2,
    shortLabel: 'UK Money (£ & p) & Clock Reading',
    title: 'Counting Change in £/p & Telling Time to the Minute',
    patternName: 'Counting-On & Minute Ring',
    keyReference: 'UK NC Year 3 · Time & Money',
    summary: 'Remember £1 = 100p and 1 hour = 60 minutes. Bridge up to the next pound or next hour to find change and duration cleanly!',
    steps: [
      {
        shortLabel: '£1 = 100p',
        label: '1. Find Change by Counting Up From the Price',
        chain: [
          { tag: 'Cost', label: '£2.35', colour: '#2563eb' },
          { tag: '+ 65p', label: '£3.00', note: 'Bridge to next £', colour: '#d97706' },
          { tag: '+ £2.00', label: '£5.00', note: 'Total change = £2.65', colour: '#16a34a' }
        ],
        explanation: 'Paying with a **£5 note** for **£2.35**? Jump up `65p` to £3.00, then `£2` to £5.00 → **`£2.65` change**!'
      },
      {
        shortLabel: 'Past vs To',
        label: '2. Reading the Minute Hand Around 60 Minutes',
        compare: [
          { kicker: 'Right Half (1–30 mins)', title: 'Minutes PAST', body: 'When the big hand sits on `1–6`, count forwards in 5s (`:15` = quarter past).', example: '4:20 = 20 past 4', colour: '#2563eb' },
          { kicker: 'Left Half (31–59 mins)', title: 'Minutes TO next hour', body: 'Count how many minutes remain to reach **60** (`:45` = quarter to the next hour).', example: '4:45 = quarter to 5', colour: '#7c3aed' }
        ],
        explanation: 'Notice there are **5 minute ticks** between each clock number (`12 × 5 = 60 minutes`).'
      },
      {
        shortLabel: '60-Min Bridge',
        label: '3. Watch Out: Hours Have 60 Minutes (Not 100!)',
        callout: {
          label: 'Golden Reminder',
          headline: '09:45 + 30 min = 10:15 (NOT 09:75!)',
          detail: 'Add `15 min` to hit `10:00`, then add the remaining `15 min` → **`10:15`**.',
          colour: '#16a34a'
        },
        explanation: 'Splitting time jumps across the hour mark keeps minute calculations error-free.'
      }
    ],
    quiz: {
      prompt: 'You buy a £3.60 book and pay with a **£5 note**. How much change do you get?',
      options: [
        { id: '140', label: '£1.40' },
        { id: '240', label: '£2.40' },
        { id: '160', label: '£1.60' }
      ],
      answer: '140',
      okMessage: 'Brilliantly done! Jump `+40p` to £4.00, then `+£1` to £5.00 → **£1.40**.',
      hintMessage: 'Count up from **£3.60** to **£4.00** first (`40p`), then up to **£5.00**.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_geomstats',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'geomstats',
    objectiveId: 'maths.year3.geomstats.angles',
    coversObjectives: ['maths.year3.geomstats.angles', 'maths.year3.geomstats.bar_chart', 'maths.year3.geomstats.lines'],
    practiceTier: 2,
    shortLabel: 'Angles, Lines & Bar Charts',
    title: 'Right, Acute & Obtuse Angles + Parallel Lines & Bar Scales',
    patternName: 'Corner Square & Line Pairs',
    keyReference: 'UK NC Year 3 · Geometry & Statistics',
    summary: 'Compare every angle against a square corner (90° right angle). Always check the step size on a bar chart axis before reading values!',
    steps: [
      {
        shortLabel: 'Angle Trio',
        label: '1. Compare Any Turn Against a Right Angle (`90°`)',
        tiles: [
          { text: 'Acute', tone: 'ok', sub: 'Smaller than 90°' },
          { text: 'Right (∟)', tone: 'accent', sub: 'Exact square corner 90°' },
          { text: 'Obtuse', tone: 'warn', sub: 'Between 90° and 180°' }
        ],
        explanation: 'Test with the **corner of a book**: smaller = **acute**, exact match = **right angle**, wider = **obtuse**!'
      },
      {
        shortLabel: 'Line Pairs',
        label: '2. Parallel vs Perpendicular Lines',
        compare: [
          { kicker: 'Never Meet', title: 'Parallel Lines (‖)', body: 'Stay the **exact same distance** apart forever, like railway tracks.', example: 'Top & bottom of a door', colour: '#2563eb' },
          { kicker: 'Meet at 90°', title: 'Perpendicular Lines (⊥)', body: 'Cross or meet to form an **exact right angle (`90°`)**.', example: 'Corner of a book', colour: '#7c3aed' }
        ],
        explanation: 'Think of the two **`ll`s in para`ll`el** — they run straight side by side and never touch!'
      },
      {
        shortLabel: 'Bar Scales',
        label: '3. Check the Axis Step Before Reading Charts',
        callout: {
          label: 'Chart Detective',
          headline: 'Halfway between 4 and 6 = 5!',
          detail: 'If a bar chart counts `0, 2, 4, 6, 8...`, each line jumps by **2** (not 1). Halfway between two ticks sits in the middle.',
          colour: '#0f766e'
        },
        explanation: 'Always read the axis numbers **first** before finding totals or differences.'
      }
    ],
    quiz: {
      prompt: 'An angle measures **125°**. What type of angle is it?',
      options: [
        { id: 'acute', label: 'Acute (less than 90°)' },
        { id: 'right', label: 'Right angle (exact 90°)' },
        { id: 'obtuse', label: 'Obtuse (between 90° and 180°)' }
      ],
      answer: 'obtuse',
      okMessage: 'Exact! `125°` is larger than a right angle (`90°`) and smaller than a straight line (`180°`), so it is **obtuse**.',
      hintMessage: 'Is `125°` smaller than `90°`, equal to `90°`, or larger than `90°`?'
    }
  }),

  // --- Year 6 ---
  buildVisualLesson({
    id: 'lesson_y6_bidmas',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_bidmas',
    objectiveId: 'maths.year6.bidmas.core',
    coversObjectives: ['maths.year6.bidmas.negatives_rounding', 'maths.year6.bidmas.core', 'maths.year6.bidmas.brackets_indices'],
    practiceTier: 2,
    shortLabel: 'BIDMAS Order, Negatives & Rounding',
    title: 'BIDMAS Pyramid & Crossing Zero With Negative Numbers',
    patternName: 'Order-of-Operations Pyramid',
    keyReference: 'KS2 SATs Paper 1 · BIDMAS & Number',
    summary: 'Follow Brackets → Indices → Division/Multiplication (left to right) → Addition/Subtraction (left to right), never strictly left to right!',
    steps: [
      {
        shortLabel: 'BIDMAS Order',
        label: '1. The Order Pyramid (`D & M` tie; `A & S` tie)',
        tiles: [
          { text: 'B', tone: 'violet', sub: 'Brackets ()' },
          { text: 'I', tone: 'accent', sub: 'Indices (x²)' },
          { text: 'DM', tone: 'warn', sub: 'Divide & Mult (L→R)' },
          { text: 'AS', tone: 'ok', sub: 'Add & Sub (L→R)' }
        ],
        explanation: 'Solve **Division and Multiplication** in the order they appear left-to-right, then **Addition and Subtraction** left-to-right.'
      },
      {
        shortLabel: 'Worked Example',
        label: '2. Why `3 + 4 × 5 = 23` (Not `35`!)',
        chain: [
          { tag: 'Expression', label: '3 + 4 × 5', colour: '#2563eb' },
          { tag: 'Multiply First', label: '3 + 20', note: '4 × 5 = 20', colour: '#d97706' },
          { tag: 'Add Last', label: '23', colour: '#16a34a' }
        ],
        explanation: 'Multiplication outranks addition unless brackets force `(3 + 4) × 5 = 35`.'
      },
      {
        shortLabel: 'Zero Bridge',
        label: '3. Crossing Zero on a Temperature Line',
        tiles: [
          { text: '-6°C', tone: 'accent' },
          { text: '+6°C →', tone: 'plain' },
          { text: '0°C', tone: 'warn', sub: 'Zero bridge' },
          { text: '+4°C →', tone: 'plain' },
          { text: '+4°C', tone: 'ok', sub: 'Total rise = 10°C' }
        ],
        explanation: 'The gap between `-6` and `+4` is **`6 + 4 = 10`**, NOT `6 − 4`!'
      }
    ],
    quiz: {
      prompt: 'Evaluate `20 − 3 × 4` using BIDMAS.',
      options: [
        { id: '68', label: '68 ((20 − 3) × 4)' },
        { id: '8', label: '8 (multiply 3 × 4 = 12 first, then 20 − 12)' },
        { id: '13', label: '13 (20 − 7)' }
      ],
      answer: '8',
      okMessage: 'Spot on! `3 × 4 = 12`, then `20 − 12 = 8`.',
      hintMessage: 'Check BIDMAS: which comes first — subtraction or multiplication?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_algebra',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_algebra',
    objectiveId: 'maths.year6.algebra.equations',
    coversObjectives: ['maths.year6.algebra.sequences', 'maths.year6.algebra.equations', 'maths.year6.algebra.formulae'],
    practiceTier: 2,
    shortLabel: 'Algebra, Equations & Sequences',
    title: 'Solving Equations by Reversing the Function Machine',
    patternName: 'Inverse Balance Machine',
    keyReference: 'KS2 SATs · Algebra',
    summary: 'An equation works like a balanced scale: undo the last operation first using the inverse (+ ↔ −, × ↔ ÷) on BOTH sides.',
    steps: [
      {
        shortLabel: 'Forward Machine',
        label: '1. Read `3n + 5 = 20` as a Two-Step Machine',
        chain: [
          { tag: 'Unknown', label: 'n', colour: '#7c3aed' },
          { tag: 'Step 1', label: '× 3', colour: '#2563eb' },
          { tag: 'Step 2', label: '+ 5', colour: '#d97706' },
          { tag: 'Output', label: '20', colour: '#16a34a' }
        ],
        explanation: 'Remember `3n` means **`3 × n`** (we hide the `×` sign so it doesn’t look like the letter `x`).'
      },
      {
        shortLabel: 'Run Backwards',
        label: '2. Reverse Every Step From Output Back to `n`',
        chain: [
          { tag: 'Start', label: '20', colour: '#16a34a' },
          { tag: 'Undo +5', label: '15', note: '20 − 5 = 15', colour: '#d97706' },
          { tag: 'Undo ×3', label: 'n = 5', note: '15 ÷ 3 = 5', colour: '#7c3aed' }
        ],
        explanation: 'Substitute back to check: **`3 × 5 + 5 = 15 + 5 = 20`** ✓!'
      },
      {
        shortLabel: 'nth Term Trick',
        label: '3. Linear Sequences (`4, 7, 10, 13…`)',
        callout: {
          label: 'Jump Rule',
          headline: 'Step is +3 → starts with 3n → 3n + 1',
          detail: 'Compare `3n` (`3, 6, 9, 12`) to our sequence (`4, 7, 10, 13`). Every term is **`+1` higher**, so the rule is **`3n + 1`**!',
          colour: '#2563eb'
        },
        explanation: 'Always check your rule on the **3rd or 4th term** to verify it works.'
      }
    ],
    quiz: {
      prompt: 'Solve **`4x − 3 = 17`** by running the machine backwards.',
      options: [
        { id: '5', label: 'x = 5 (17 + 3 = 20, then 20 ÷ 4 = 5)' },
        { id: '3.5', label: 'x = 3.5 (17 − 3 = 14, then 14 ÷ 4)' },
        { id: '8', label: 'x = 8' }
      ],
      answer: '5',
      okMessage: 'Exact! Undo `− 3` (`+ 3` → 20), then undo `× 4` (`÷ 4` → **5**). Check: `4(5) − 3 = 17`.',
      hintMessage: 'Undo the **`− 3`** first by **adding 3** to 17.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_geometry',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_geometry',
    objectiveId: 'maths.year6.geometry.area_volume',
    coversObjectives: ['maths.year6.geometry.angles', 'maths.year6.geometry.coords_4quad', 'maths.year6.geometry.area_volume'],
    practiceTier: 2,
    shortLabel: 'Angles, Triangle Area & 4 Quadrants',
    title: 'Key Angle Rules, Triangle Area (`½ × b × h`) & Coordinates',
    patternName: 'Half-Rectangle & Angle Facts',
    keyReference: 'KS2 SATs · Geometry & Position',
    summary: 'Every triangle is half of a rectangle (`½ × base × height`). Coordinates always travel **along the corridor (x), then up/down the stairs (y)**.',
    steps: [
      {
        shortLabel: '4 Angle Facts',
        label: '1. Four Essential SATs Angle Totals',
        tiles: [
          { text: '180°', tone: 'accent', sub: 'Straight line' },
          { text: '180°', tone: 'ok', sub: 'Inside a triangle' },
          { text: '360°', tone: 'violet', sub: 'Full turn / quadrilateral' },
          { text: 'Equal', tone: 'warn', sub: 'Vertically opposite' }
        ],
        explanation: 'Use the straight-line rule and triangle sum (`180°`) step by step to unlock missing angles in reasoning puzzles.'
      },
      {
        shortLabel: 'Triangle Area',
        label: '2. Why Triangle Area = `½ × base × perpendicular height`',
        compare: [
          { kicker: 'Rectangle', title: 'base × height', body: 'A rectangle of `8 cm × 5 cm` holds `40 cm²`.', example: '8 × 5 = 40 cm²', colour: '#2563eb' },
          { kicker: 'Half It!', title: 'Triangle = ½ × b × h', body: 'Ignore slanted side lengths! Use the vertical right-angle height.', example: '½ × 8 × 5 = 20 cm²', colour: '#16a34a' }
        ],
        explanation: 'For volume of a cuboid, multiply **`length × width × height`** (units `cm³`).'
      },
      {
        shortLabel: '4 Quadrants',
        label: '3. Plotting `(x, y)` Across Positive & Negative Axes',
        callout: {
          label: 'Direction Rule',
          headline: '(−3, 4) → 3 LEFT, then 4 UP',
          detail: 'First number (`x`) moves **left (−) or right (+)**. Second number (`y`) moves **down (−) or up (+)**.',
          colour: '#7c3aed'
        },
        explanation: 'Say aloud: *“Along the corridor first, then up or down the stairs!”*'
      }
    ],
    quiz: {
      prompt: 'A triangle has **base 10 cm**, **perpendicular height 6 cm**, and a slanted side of 8 cm. What is its area?',
      options: [
        { id: '30', label: '30 cm² (½ × 10 × 6)' },
        { id: '60', label: '60 cm² (forgot to halve!)' },
        { id: '40', label: '40 cm² (used slanted side 8)' }
      ],
      answer: '30',
      okMessage: 'Spot on! Ignore the slanted side and halve `base × height`: `½ × 10 × 6 = 30 cm²`.',
      hintMessage: 'Use the **perpendicular height (6 cm)** and divide `10 × 6` by **2**.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_stats',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_stats',
    objectiveId: 'maths.year6.stats.mean',
    coversObjectives: ['maths.year6.stats.mean', 'maths.year6.stats.line_graph', 'maths.year6.stats.pie_chart'],
    practiceTier: 2,
    shortLabel: 'Mean Average, Line Graphs & Pie Charts',
    title: 'Fair-Share Mean & Reading Pie Charts / Line Graphs',
    patternName: 'Fair-Share & Whole-Circle Rule',
    keyReference: 'KS2 SATs · Statistics',
    summary: 'Mean = **total ÷ how many numbers**. Reverse it (`mean × count`) to uncover missing numbers in reasoning questions!',
    steps: [
      {
        shortLabel: 'Fair-Share Mean',
        label: '1. Find the Mean by Pooling & Sharing Equally',
        chain: [
          { tag: 'Numbers', label: '4, 7, 10, 11', colour: '#2563eb' },
          { tag: 'Add Total', label: '32', note: '4 + 7 + 10 + 11', colour: '#d97706' },
          { tag: '÷ 4 values', label: 'Mean = 8', colour: '#16a34a' }
        ],
        explanation: 'Tip: to find a **missing number** when told “mean of 4 numbers is 8”, multiply **`4 × 8 = 32`**, then subtract the numbers you already have!'
      },
      {
        shortLabel: 'Pie Charts',
        label: '2. Turning Pie Chart Fractions into Amounts',
        tiles: [
          { text: 'Whole = 100%', tone: 'accent', sub: 'or 360°' },
          { text: 'Half = 50%', tone: 'ok', sub: '180° (÷ 2)' },
          { text: 'Quarter = 25%', tone: 'violet', sub: '90° (÷ 4)' },
          { text: '10% slice', tone: 'warn', sub: '36° (÷ 10)' }
        ],
        explanation: 'Check the **total pupils / items** shown beside the pie chart before calculating each slice.'
      },
      {
        shortLabel: 'Line Graphs',
        label: '3. Line Graphs Show Change Over Time',
        callout: {
          label: 'Reading Rule',
          headline: 'Steeper slope = faster change · Flat line = paused!',
          detail: 'To read between two marked times, trace straight up to the line and straight across to the vertical axis.',
          colour: '#0f766e'
        },
        explanation: 'Always check whether the question asks for a **single reading** or a **difference** between two points.'
      }
    ],
    quiz: {
      prompt: 'Three children have a **mean score of 12**. Two scores are **10** and **11**. What is the third score?',
      options: [
        { id: '15', label: '15 (total must be 3 × 12 = 36; 36 − 21 = 15)' },
        { id: '11', label: '11' },
        { id: '13', label: '13' }
      ],
      answer: '15',
      okMessage: 'Brilliantly reasoned! Total = `3 × 12 = 36`, minus `10 + 11 = 21`, leaving **15**.',
      hintMessage: 'First find the **total of all 3 scores**: multiply mean (`12`) × count (`3`).'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_roman_24h_money',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'y3_time24_change',
    objectiveId: 'maths.year3.timemoney.24h_duration',
    coversObjectives: ['maths.year3.timemoney.24h_duration', 'maths.year3.timemoney.money_change'],
    practiceTier: 2,
    shortLabel: '24-Hour Clock, Calendar & Change',
    title: 'Switching 12-Hr / 24-Hr Clocks, Durations & Shop Change',
    patternName: 'Symbol Key + Jump-to-Next-Hour / Next-Pound',
    summary: 'Decode I–C Roman numerals, switch cleanly between 12-hour and 24-hour clocks, and count UP to calculate £ change.',
    steps: [
      {
        shortLabel: 'Roman Key',
        label: '1. Roman Numeral Building Blocks (I to C)',
        tiles: [
          { text: 'I = 1', tone: 'accent' },
          { text: 'V = 5', tone: 'ok' },
          { text: 'X = 10', tone: 'violet' },
          { text: 'L = 50', tone: 'warn' },
          { text: 'C = 100', tone: 'rose' }
        ],
        explanation: 'A **smaller symbol before a bigger one** means subtract: `IV = 4`, `IX = 9`, `XL = 40`, `XC = 90`.'
      },
      {
        shortLabel: '24-Hour Clock',
        label: '2. Switching Between 12-Hour (a.m./p.m.) & 24-Hour',
        compare: [
          { kicker: 'Morning (a.m.)', title: 'Keep the Hour', body: 'Add a leading zero under 10: `8:15 a.m.` → **`08:15`**.', example: '00:00 – 11:59', colour: '#2563eb' },
          { kicker: 'Afternoon (p.m.)', title: 'Add 12 to the Hour', body: 'Minutes never change! `3:45 p.m.` → `3 + 12 =` **`15:45`**.', example: '12:00 – 23:59', colour: '#7c3aed' }
        ],
        explanation: 'For **time duration**, hop to the next whole hour first, then add the leftover minutes.'
      },
      {
        shortLabel: 'Shop Change',
        label: '3. Count UP to Find Change from £1, £2, £5 or £10',
        chain: [
          { tag: 'Item Price', label: '£1.65', colour: '#2563eb' },
          { tag: '+35p to £2', label: '£2.00', colour: '#d97706' },
          { tag: '+£3 to £5', label: '£3.35 change', colour: '#16a34a' }
        ],
        explanation: 'Counting UP avoids tricky borrowing across zeros (`500 − 165`) and works in any UK shop!'
      }
    ],
    quiz: {
      prompt: 'How is **4:20 p.m.** written on a 24-hour digital clock?',
      options: [
        { id: '16:20', label: '16:20 (4 + 12 = 16, keep :20)' },
        { id: '04:20', label: '04:20' },
        { id: '14:20', label: '14:20' }
      ],
      answer: '16:20',
      okMessage: 'Spot on! `4 + 12 = 16`, so **4:20 p.m. = 16:20**.',
      hintMessage: 'For **p.m.** times after 12:59, add **12** to the hour and keep the minutes the same.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_tenths_pictograms_3d',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'y3_shapes3d_data',
    objectiveId: 'maths.year3.geomstats.shapes_3d',
    coversObjectives: ['maths.year3.geomstats.pictogram_tally', 'maths.year3.geomstats.shapes_3d', 'maths.year3.geomstats.hv_lines'],
    practiceTier: 1,
    shortLabel: 'Pictograms, Tally & 3D Shapes',
    title: 'Reading Scaled Pictograms, Tally Gates & 3D Shape Properties',
    patternName: 'Visual Key + Face / Edge / Vertex Count',
    summary: 'Bridge tenths to decimals (`0.1–0.9`), multiply pictogram symbols by their key, and count faces, edges and vertices reliably.',
    steps: [
      {
        shortLabel: 'Tenths',
        label: '1. Tenths Bridge Fractions to Decimals',
        chain: [
          { tag: 'Fraction', label: '3/10', colour: '#2563eb' },
          { tag: 'Words', label: '3 tenths', colour: '#7c3aed' },
          { tag: 'Decimal', label: '0.3', note: 'first place after point', colour: '#16a34a' }
        ],
        explanation: 'Splitting 1 whole into **10 equal pieces** makes tenths. Counting ten tenths reaches **1 whole** (`10/10 = 1.0`).'
      },
      {
        shortLabel: 'Pictograms & Tally',
        label: '2. Always Read the Key & Crossed Tally Gates',
        compare: [
          { kicker: 'Pictogram Key', title: '★ = 4 items', body: 'A **half symbol** is worth **half the key** (`½★ = 2`).', example: '★★★½ = 14', colour: '#0f766e' },
          { kicker: 'Tally Chart', title: 'Crossed Gate = 5', body: 'Count bundles of **5** first, then add single marks.', example: '2 gates + 3 = 13', colour: '#2563eb' }
        ],
        explanation: 'Always check the key at the bottom before adding symbols — never assume 1 picture equals 1!'
      },
      {
        shortLabel: '3D Shapes & Lines',
        label: '3. Faces, Edges, Vertices + Horizontal vs Vertical',
        tiles: [
          { text: 'Cube: 6F · 12E · 8V', tone: 'accent' },
          { text: 'Sq. Pyramid: 5F · 8E · 5V', tone: 'warn' },
          { text: 'Tri. Prism: 5F · 9E · 6V', tone: 'violet' },
          { text: 'Cylinder: 3F · 2E · 0V', tone: 'ok' }
        ],
        explanation: '**Horizontal** runs flat across (horizon); **Vertical** stands straight up and down.'
      }
    ],
    quiz: {
      prompt: 'In a pictogram where **★ = 4 pupils**, how many pupils are shown by **★★½**?',
      options: [
        { id: '10', label: '10 pupils (4 + 4 + 2)' },
        { id: '5', label: '5 pupils' },
        { id: '12', label: '12 pupils' }
      ],
      answer: '10',
      okMessage: 'Super reading! Two full stars (`8`) + one half star (`2`) = **10 pupils**.',
      hintMessage: 'Each full star = `4`, so half a star = `2`. Add `4 + 4 + 2`.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_roman_tenths',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'y3_roman_tenths',
    objectiveId: 'maths.year3.placevalue.roman',
    coversObjectives: ['maths.year3.placevalue.roman', 'maths.year3.fractions.tenths'],
    practiceTier: 1,
    shortLabel: 'Roman Numerals & Tenths',
    title: 'Reading Roman Numerals (I–C) & Tenths (0.1–0.9)',
    patternName: 'Symbol Key + Tenths Bar Bridge',
    summary: 'Decode additive and subtractive Roman pairs (`IV`, `IX`, `XL`, `XC`) and bridge tenths directly to decimals.',
    steps: [
      {
        shortLabel: 'Roman Values',
        label: '1. Five Key Symbols Build Every Numeral to 100',
        tiles: [
          { text: 'I = 1', tone: 'accent' },
          { text: 'V = 5', tone: 'ok' },
          { text: 'X = 10', tone: 'violet' },
          { text: 'L = 50', tone: 'warn' },
          { text: 'C = 100', tone: 'rose' }
        ],
        explanation: 'Write bigger symbols first and add them (`XVI = 16`). Put `I` or `X` before a larger symbol to **subtract** (`IV = 4`, `IX = 9`, `XL = 40`, `XC = 90`).'
      },
      {
        shortLabel: 'Clock Face',
        label: '2. Roman Clock Compass Points',
        compare: [
          { kicker: 'Top & Bottom', title: 'XII = 12 · VI = 6', body: 'Straight up is `XII` (12); straight down is `VI` (6).', example: 'Quarter past = III', colour: '#2563eb' },
          { kicker: 'Left & Right', title: 'IX = 9 · III = 3', body: 'Quarter to points to `IX` (9); quarter past to `III` (3).', example: '4 = IV (not IIII)', colour: '#7c3aed' }
        ],
        explanation: 'Always check the short hour hand against `XII`, `III`, `VI` and `IX` first!'
      },
      {
        shortLabel: 'Tenths Bridge',
        label: '3. Tenths Sit Right After the Decimal Point',
        chain: [
          { tag: 'Fraction', label: '7/10', colour: '#2563eb' },
          { tag: 'Equal Parts', label: '7 out of 10', colour: '#d97706' },
          { tag: 'Decimal', label: '0.7', colour: '#16a34a' }
        ],
        explanation: 'Counting forwards in tenths goes `0.1, 0.2, … 0.9, 1.0` (`10/10 = 1 whole`).'
      }
    ],
    quiz: {
      prompt: 'Which number does **XLIV** represent?',
      options: [
        { id: '44', label: '44 (XL = 40 and IV = 4)' },
        { id: '64', label: '64' },
        { id: '46', label: '46' }
      ],
      answer: '44',
      okMessage: 'Nailed it! `XL` = 40 and `IV` = 4, making **44**.',
      hintMessage: '`X` before `L` means `50 − 10 = 40`, and `I` before `V` means `5 − 1 = 4`.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_primes_decimals_fdp',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_factors_decimals',
    objectiveId: 'maths.year6.number.primes_factors',
    coversObjectives: ['maths.year6.number.primes_factors', 'maths.year6.number.decimals_3dp', 'maths.year6.fdp.equiv_chain'],
    practiceTier: 1,
    shortLabel: 'Primes, 3 d.p. Decimals & FDP',
    title: 'Primes, HCF/LCM, Shifting Decimals & FDP Equivalence',
    patternName: 'Factor Lists + Place-Value Shift + Anchor Table',
    summary: 'Spot primes fast, shift digits cleanly for `×/÷ 10, 100, 1000`, and memorise high-frequency SATs FDP chains.',
    steps: [
      {
        shortLabel: 'Primes & HCF/LCM',
        label: '1. Primes, Factors & Multiples Are Easy to Tell Apart',
        compare: [
          { kicker: 'Factors (Divide Into)', title: 'HCF = Biggest Shared', body: 'Factors of `12` (`1,2,3,4,6,12`) & `18` (`1,2,3,6,9,18`) → **HCF = 6**.', example: '1 is NOT prime', colour: '#2563eb' },
          { kicker: 'Multiples (Times Tables)', title: 'LCM = First Shared', body: 'Multiples of `4` (`4,8,12…`) & `6` (`6,12…`) → **LCM = 12**.', example: '2 is the only even prime', colour: '#7c3aed' }
        ],
        explanation: 'Tip: check if an odd number is divisible by **3** (digits add to a multiple of 3), **5** (ends in 5) or **7**!'
      },
      {
        shortLabel: 'Shift Digits',
        label: '2. Never “Move the Point” — Shift Every Digit!',
        chain: [
          { tag: 'Start', label: '3.45', colour: '#2563eb' },
          { tag: '× 100 (2 Left)', label: '345', colour: '#16a34a' },
          { tag: '÷ 10 (1 Right)', label: '0.345', note: 'thousandths!', colour: '#d97706' }
        ],
        explanation: '1st digit after the point = **tenths**, 2nd = **hundredths**, 3rd = **thousandths (`0.001`)**.'
      },
      {
        shortLabel: 'FDP Anchors',
        label: '3. Memorise Key SATs FDP Chains',
        tiles: [
          { text: '1/8 = 0.125 = 12.5%', tone: 'accent' },
          { text: '3/8 = 0.375 = 37.5%', tone: 'violet' },
          { text: '1/5 = 0.2 = 20%', tone: 'ok' },
          { text: '3/4 = 0.75 = 75%', tone: 'warn' }
        ],
        explanation: 'If you know `1/8 = 0.125`, multiply by `3`, `5` or `7` to unlock every eighth instantly!'
      }
    ],
    quiz: {
      prompt: 'Which decimal is equivalent to **3/8**?',
      options: [
        { id: '0.375', label: '0.375 (3 × 0.125)' },
        { id: '0.38', label: '0.38' },
        { id: '0.25', label: '0.25' }
      ],
      answer: '0.375',
      okMessage: 'Sharp recall! `1/8 = 0.125`, so `3/8 = 0.375` (`37.5%`).',
      hintMessage: 'Think `1/8 = 0.125` (half of `1/4 = 0.25`), then multiply by **3**.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_ratio_imperial',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_ratio_imperial',
    objectiveId: 'maths.year6.measure.miles_km',
    coversObjectives: ['maths.year6.measure.miles_km', 'maths.year6.ratio.scale_factor', 'maths.year6.measure.parallelogram'],
    practiceTier: 1,
    shortLabel: 'Miles/km, Scale Factors & Parallelograms',
    title: 'SATs Ratio Scaling, 5 Miles ≈ 8 km & Parallelogram Area',
    patternName: 'Ratio Bridge + Perpendicular Height Rule',
    summary: 'Convert `miles ↔ km` effortlessly, enlarge similar shapes multiplicatively, and avoid the slanted-side trap.',
    steps: [
      {
        shortLabel: '5 Miles ≈ 8 km',
        label: '1. The Golden Metric–Imperial Bridge',
        chain: [
          { tag: 'Anchor Ratio', label: '5 miles ≈ 8 km', colour: '#2563eb' },
          { tag: '× 3 groups', label: '15 miles ≈ 24 km', colour: '#16a34a' },
          { tag: '× 10 groups', label: '50 miles ≈ 80 km', colour: '#7c3aed' }
        ],
        explanation: 'Miles are **longer** than kilometres, so the number of **km** is always **bigger** than the number of **miles**.'
      },
      {
        shortLabel: 'Scale Factors',
        label: '2. Enlargement Always Multiplies (Never Adds!)',
        callout: {
          label: 'Check Both Sides',
          headline: 'If height grows from 3 cm to 9 cm, scale factor = ×3.',
          detail: 'So a base of 5 cm enlarges to `5 × 3 = 15 cm` (not `5 + 6 = 11 cm`).',
          colour: '#0f766e'
        },
        explanation: 'Divide matching side lengths (`new ÷ old`) first to reveal the scale factor.'
      },
      {
        shortLabel: 'Parallelograms',
        label: '3. Parallelogram Area = Base × Perpendicular Height',
        compare: [
          { kicker: 'Slide the Triangle!', title: 'Makes a Rectangle', body: 'Cut the slanted end off and move it across: area = **`b × h`**.', example: '8 × 5 = 40 cm²', colour: '#16a34a' },
          { kicker: 'SATs Trap!', title: 'Ignore the Slant', body: 'Do **NOT** multiply by the sloped edge unless asked for perimeter.', example: 'Use right-angle h', colour: '#dc2626' }
        ],
        explanation: 'Look for the **dashed vertical line with the right-angle square** — that is always `h`!'
      }
    ],
    quiz: {
      prompt: 'Using **5 miles ≈ 8 km**, roughly how many kilometres is **25 miles**?',
      options: [
        { id: '40', label: '40 km (5 × 8 = 40)' },
        { id: '28', label: '28 km' },
        { id: '15', label: '15 km' }
      ],
      answer: '40',
      okMessage: 'Exact! `25 ÷ 5 = 5` groups, and `5 × 8 = 40 km`.',
      hintMessage: 'Count how many **5s** are in `25` (`5`), then multiply that by **8**.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_circles_nets_angles',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_circles_nets_angles',
    objectiveId: 'maths.year6.geometry.circles',
    coversObjectives: ['maths.year6.geometry.circles', 'maths.year6.geometry.angles_extra', 'maths.year6.geometry.nets_3d'],
    practiceTier: 1,
    shortLabel: 'Circles, 360° Angles & 3D Nets',
    title: 'Parts of a Circle, Vertically Opposite Angles & 3D Nets',
    patternName: 'Visual Geometry Reference + Face Counting',
    summary: 'Master `d = 2r`, recognise equal opposite angles and full `360°` turns, and match flat nets to 3D solids.',
    steps: [
      {
        shortLabel: 'Parts of a Circle',
        label: '1. Radius, Diameter & Circumference',
        tiles: [
          { text: 'Radius (r): centre → edge', tone: 'ok' },
          { text: 'Diameter (d): edge → centre → edge', tone: 'accent' },
          { text: 'd = 2 × r', tone: 'violet' },
          { text: 'Circumference: full outside rim', tone: 'rose' }
        ],
        explanation: 'A **diameter** MUST pass straight through the centre dot — and it is always **double the radius**.'
      },
      {
        shortLabel: 'Angles Rules',
        label: '2. Crossing Lines & Full Turns',
        compare: [
          { kicker: 'X Crossing Lines', title: 'Vertically Opposite = Equal', body: 'Angles directly across the crossing point always match.', example: '68° opposite 68°', colour: '#2563eb' },
          { kicker: 'Full Circle', title: 'Around a Point = 360°', body: 'Add known angles, then subtract from **`360°`**.', example: '360 − (120 + 110) = 130°', colour: '#7c3aed' }
        ],
        explanation: 'Quick check: straight line = **`180°`**, triangle = **`180°`**, quadrilateral = **`360°`**, around a point = **`360°`**.'
      },
      {
        shortLabel: '3D Nets',
        label: '3. Fold Any Net Mentally by Counting Face Shapes',
        tiles: [
          { text: 'Cube: 6 squares', tone: 'accent' },
          { text: 'Cuboid: 6 rectangles (3 pairs)', tone: 'ok' },
          { text: 'Sq. Pyramid: 1 square + 4 triangles', tone: 'warn' },
          { text: 'Tri. Prism: 2 triangles + 3 rectangles', tone: 'violet' }
        ],
        explanation: 'Always check the **two end shapes** — prisms keep two matching ends joined by rectangles!'
      }
    ],
    quiz: {
      prompt: 'A circle has a **diameter of 18 cm**. What is its **radius**?',
      options: [
        { id: '9', label: '9 cm (half of 18)' },
        { id: '36', label: '36 cm' },
        { id: '18', label: '18 cm' }
      ],
      answer: '9',
      okMessage: 'Spot on! Radius is half the diameter: `18 ÷ 2 = 9 cm`.',
      hintMessage: 'Remember **`d = 2 × r`**, so to find the radius, **halve** the diameter.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y3_bridge_y45',
    moduleId: 'maths',
    yearGroup: 'year3',
    topicId: 'y3_bridge_y45',
    objectiveId: 'maths.year3.bridge.mtc_tables',
    coversObjectives: ['maths.year3.bridge.mtc_tables', 'maths.year3.bridge.decimal_hundredths'],
    practiceTier: 1,
    shortLabel: 'Y4/Y5 Bridge: MTC & Decimals',
    title: '6×–12× MTC Tricks, Hundredths & Rounding Decimals',
    patternName: 'Smart Chunking + Place-Value Anchor',
    summary: 'Optional stretch bridge for Y3 learners heading towards Y4 MTC (`6×, 7×, 9×, 11×, 12×`) and hundredths (`0.01–0.99`).',
    steps: [
      {
        shortLabel: 'MTC Tricks',
        label: '1. Fast Mental Tricks for 6×, 7×, 9×, 11× & 12×',
        tiles: [
          { text: '×9 = ×10 minus 1 group', tone: 'accent' },
          { text: '×11 = ×10 plus 1 group', tone: 'ok' },
          { text: '×12 = ×10 plus ×2', tone: 'violet' },
          { text: '×6 = double ×3', tone: 'warn' }
        ],
        explanation: 'Flip any division fact (`56 ÷ 7 = ?`) straight back to multiplication (`7 × ? = 56`).'
      },
      {
        shortLabel: 'Hundredths',
        label: '2. Keep Zero Placeholders in Hundredths!',
        compare: [
          { kicker: 'Tenths (1st place)', title: '7/10 = 0.7', body: '7 out of 10 equal parts (`0.70`).', example: '70p = £0.70', colour: '#2563eb' },
          { kicker: 'Hundredths (2nd place)', title: '7/100 = 0.07', body: 'Keep the **0** in the tenths slot!', example: '7p = £0.07', colour: '#dc2626' }
        ],
        explanation: 'Think of **British pennies**: `100p = £1`, so `1p = £0.01` (one hundredth of a pound!).'
      },
      {
        shortLabel: 'Rounding',
        label: '3. Rounding Decimals Cleanly',
        chain: [
          { tag: 'Target Column', label: 'Circle digit', colour: '#2563eb' },
          { tag: 'Peek Right', label: '0–4 stay · 5–9 up', colour: '#d97706' },
          { tag: 'Example', label: '4.6 → 5', colour: '#16a34a' }
        ],
        explanation: 'Rounding to the nearest whole checks **tenths**; rounding to `1 d.p.` checks **hundredths**.'
      }
    ],
    quiz: {
      prompt: 'Which decimal equals **7/100**?',
      options: [
        { id: '0.07', label: '0.07 (like 7p = £0.07)' },
        { id: '0.7', label: '0.7' },
        { id: '7.0', label: '7.0' }
      ],
      answer: '0.07',
      okMessage: 'Sharp work! `7/100` needs the zero placeholder in tenths: **`0.07`**.',
      hintMessage: 'Think about **7p** written in pounds (`£0.07`).'
    }
  }),
  buildVisualLesson({
    id: 'lesson_y6_bridge_y45',
    moduleId: 'maths',
    yearGroup: 'year6',
    topicId: 'y6_bridge_y45',
    objectiveId: 'maths.year6.bridge.mtc_tables',
    coversObjectives: ['maths.year6.bridge.mtc_tables', 'maths.year6.bridge.decimal_hundredths'],
    practiceTier: 1,
    shortLabel: 'Y4/Y5 Gap-Fill: MTC & Decimals',
    title: 'Rapid Refresher: 6×–12× Facts, Hundredths & Rounding',
    patternName: 'Fact-Family Triad + Decimal Column Check',
    summary: 'Plug lower-KS2 fluency gaps fast so long multiplication, long division and FDP feel effortless in SATs.',
    steps: [
      {
        shortLabel: 'Tricky Facts',
        label: '1. Lock In the Classic SATs Slow-Down Facts',
        tiles: [
          { text: '6 × 7 = 42', tone: 'accent' },
          { text: '7 × 8 = 56', tone: 'ok' },
          { text: '9 × 7 = 63', tone: 'violet' },
          { text: '12 × 7 = 84', tone: 'warn' }
        ],
        explanation: 'Use inverse division pairs: knowing `7 × 8 = 56` unlocks `56 ÷ 7 = 8` and `56 ÷ 8 = 7` immediately!'
      },
      {
        shortLabel: 'Hundredths',
        label: '2. Place Value Before Percentages',
        chain: [
          { tag: 'Fraction', label: '35/100', colour: '#2563eb' },
          { tag: 'Decimal', label: '0.35', colour: '#7c3aed' },
          { tag: 'Percent', label: '35%', colour: '#16a34a' }
        ],
        explanation: 'Every **hundredth** equals **`1%`** — so `0.07 = 7/100 = 7%`!'
      },
      {
        shortLabel: 'Rounding Rule',
        label: '3. Round to Nearest Whole or 1 Decimal Place',
        callout: {
          label: 'Zero-Slip Check',
          headline: 'Round 6.48 to 1 d.p. → check the 8 → rounds UP to 6.5',
          detail: 'Halfway (`5`) always rounds UP in primary SATs!',
          colour: '#0f766e'
        },
        explanation: 'Always check the digit **one column to the right** of the place you are rounding to.'
      }
    ],
    quiz: {
      prompt: 'Round **8.36** to **1 decimal place**:',
      options: [
        { id: '8.4', label: '8.4 (hundredths is 6, so round up)' },
        { id: '8.3', label: '8.3' },
        { id: '8', label: '8' }
      ],
      answer: '8.4',
      okMessage: 'Exact! Because hundredths is `6` (`>= 5`), tenths rounds from `3` up to **`8.4`**.',
      hintMessage: 'Check the **2nd digit** after the decimal point (`6`).'
    }
  })
];
