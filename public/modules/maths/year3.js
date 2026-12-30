/**
 * UK National Curriculum — Year 3 (Lower KS2) Problem Generators.
 * Covers all 7 statutory Year 3 strands: Place Value, Add/Sub, Mult/Div, Fractions, Measurement, Geometry, Statistics.
 */

import {
  makeY3RomanProblem,
  makeY3TenthsProblem,
  makeY3Time24hDurationCalendar,
  makeY3MoneyChangeProblem,
  makeY3PictogramTallyProblem,
  makeY3Shapes3DHVProblem
} from './year3_extra.js';
import { makeBridgeMtcProblem, makeBridgeDecimalProblem } from './bridge_y45.js';

export const YEAR3_CATALOG = [
  {
    id: 'addsub',
    year: 'year3',
    domain: 'Calculations',
    title: 'Addition & Subtraction',
    subtitle: 'Vertical H/T/O with carrying, borrowing & across zeros',
    sample: '247 + 168',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: '2-digit sums & differences' },
      { id: 'core', label: 'Core', desc: '3-digit carrying & borrowing' },
      { id: 'stretch', label: 'Stretch', desc: 'Subtracting across zeros' }
    ]
  },
  {
    id: 'multdiv',
    year: 'year3',
    domain: 'Calculations',
    title: 'Multiplication & Division',
    subtitle: '3×, 4×, 8× tables, arrays & 2-digit × 1-digit grid method',
    sample: '24 × 3',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: '2×, 5×, 10× arrays' },
      { id: 'core', label: 'Core', desc: '3×, 4×, 8× facts & division' },
      { id: 'stretch', label: 'Stretch', desc: '2-digit × 1-digit grid method' }
    ]
  },
  {
    id: 'fractions',
    year: 'year3',
    domain: 'FDP',
    title: 'Fractions & Tenths',
    subtitle: 'Number lines, tenths (0.1–0.9), equivalents, +/− & sets',
    sample: '2/7 + 3/7 · 0.3',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Unit fractions & 0–1 line' },
      { id: 'core', label: 'Core', desc: 'Equivalents & same-denominator +/−' },
      { id: 'stretch', label: 'Stretch', desc: 'Fraction of a quantity' }
    ]
  },
  {
    id: 'placevalue',
    year: 'year3',
    domain: 'Number',
    title: 'Place Value & Roman Numerals',
    subtitle: 'Base-Ten blocks, +10/+100 shifts, < > = & Roman numerals',
    sample: '408 < 480 · XIV',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Build 2- & 3-digit numbers' },
      { id: 'core', label: 'Core', desc: '+10 / −10 / +100 & sequences' },
      { id: 'stretch', label: 'Stretch', desc: 'Compare 3-digit numbers (<, =, >)' }
    ]
  },
  {
    id: 'measure',
    year: 'year3',
    domain: 'Measurement',
    title: 'Measurement & Perimeter',
    subtitle: 'm/cm/mm, kg/g, l/ml conversions & 2D grid perimeter',
    sample: '3m 40cm = ?cm',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Perimeter on a unit grid' },
      { id: 'core', label: 'Core', desc: 'Length, mass & volume conversions' },
      { id: 'stretch', label: 'Stretch', desc: 'Mixed perimeter & unit word problems' }
    ]
  },
  {
    id: 'timemoney',
    year: 'year3',
    domain: 'Measurement',
    title: 'Time, Calendar & Money',
    subtitle: 'Analog & 24-hour clocks, durations, calendar, coins & change',
    sample: '15:45 · £5 change',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Clocks to 5 minutes' },
      { id: 'core', label: 'Core', desc: 'Clocks to nearest minute' },
      { id: 'stretch', label: 'Stretch', desc: 'Counting coins in pence' }
    ]
  },
  {
    id: 'geomstats',
    year: 'year3',
    domain: 'Geometry',
    title: 'Shapes, Angles & Charts',
    subtitle: 'Right/acute/obtuse angles, parallel lines & bar charts',
    sample: 'Bar Charts · Angles',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Identify right, acute & obtuse angles' },
      { id: 'core', label: 'Core', desc: 'Read bar charts & pictograms' },
      { id: 'stretch', label: 'Stretch', desc: '2-step chart & line-pair questions' }
    ]
  },
  {
    id: 'y3_roman_tenths',
    year: 'year3',
    domain: 'Number',
    title: 'Roman Numerals & Tenths',
    subtitle: 'Roman clocks (I–XII), numerals to 100 & tenths (0.1–0.9)',
    sample: 'XIV · 3/10 = 0.3',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Roman clock faces & I–XX' },
      { id: 'core', label: 'Core', desc: 'Count & convert tenths (0.1–0.9)' },
      { id: 'stretch', label: 'Stretch', desc: 'Roman numerals up to C (100)' }
    ]
  },
  {
    id: 'y3_time24_change',
    year: 'year3',
    domain: 'Measurement',
    title: '24-Hour Time, Calendar & Change',
    subtitle: 'AM/PM, 24-hr clocks, durations, months & £1–£10 change',
    sample: '15:45 · £5 change',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Days in months & calendar facts' },
      { id: 'core', label: 'Core', desc: '24-hr clock, durations & £/p' },
      { id: 'stretch', label: 'Stretch', desc: 'Shop change from £2, £5 & £10' }
    ]
  },
  {
    id: 'y3_shapes3d_data',
    year: 'year3',
    domain: 'Geometry',
    title: '3D Shapes, Lines & Pictograms',
    subtitle: 'Horizontal/vertical lines, 3D solids, pictograms & tally charts',
    sample: '3D · ★ = 4 items',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Horizontal/vertical & 3D names' },
      { id: 'core', label: 'Core', desc: 'Scaled pictograms & tally charts' },
      { id: 'stretch', label: 'Stretch', desc: 'Faces, edges & vertices counts' }
    ]
  },
  {
    id: 'y3_bridge_y45',
    year: 'year3',
    domain: 'Calculations',
    title: 'Y4/Y5 Stretch Bridge (MTC & Decimals)',
    subtitle: 'Optional challenge: 6×, 7×, 9×, 11×, 12× tables & hundredths',
    sample: '7 × 8 · 0.07 = 7/100',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Y4 MTC 6×–12× facts & ÷' },
      { id: 'core', label: 'Core', desc: 'Hundredths & rounding decimals' },
      { id: 'stretch', label: 'Stretch', desc: 'Missing factors in 6×–12×' }
    ]
  }
];

function randInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}
function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}
function uid(rng = Math.random) {
  return 'y3_' + Math.floor(rng() * 1e9).toString(36);
}

export function makeAddSubProblem(rung = 'core', rng = Math.random, forcePattern = null) {
  const op = forcePattern
    ? (forcePattern.includes('sub') ? '-' : '+')
    : (rng() < 0.52 ? '+' : '-');

  let a, b, patternTag;

  if (rung === 'warmup' && !forcePattern) {
    if (op === '+') {
      const onesA = randInt(1, 5, rng);
      const onesB = randInt(1, 9 - onesA, rng);
      const tensA = randInt(1, 4, rng);
      const tensB = randInt(1, 8 - tensA, rng);
      a = tensA * 10 + onesA;
      b = tensB * 10 + onesB;
      patternTag = 'add_2digit_clean';
    } else {
      const onesB = randInt(1, 6, rng);
      const onesA = randInt(onesB, 9, rng);
      const tensB = randInt(1, 4, rng);
      const tensA = randInt(tensB + 1, 9, rng);
      a = tensA * 10 + onesA;
      b = tensB * 10 + onesB;
      patternTag = 'sub_2digit_clean';
    }
  } else if (rung === 'stretch' || forcePattern === 'sub_across_zero') {
    if (op === '-' || forcePattern === 'sub_across_zero') {
      const hundredsA = randInt(3, 8, rng);
      const onesA = randInt(0, 6, rng);
      a = hundredsA * 100 + onesA;
      const hundredsB = randInt(1, hundredsA - 1, rng);
      const tensB = randInt(2, 9, rng);
      const onesB = randInt(onesA + 1, 9, rng);
      b = hundredsB * 100 + tensB * 10 + onesB;
      patternTag = 'sub_across_zero';
      return buildVerticalProblem({ a, b, op: '-', rung, patternTag, rng });
    }
    const oA = randInt(5, 9, rng);
    const oB = randInt(10 - oA, 9, rng);
    const tA = randInt(4, 9, rng);
    const tB = randInt(10 - tA, 9, rng);
    const hA = randInt(1, 4, rng);
    const hB = randInt(1, 8 - hA, rng);
    a = hA * 100 + tA * 10 + oA;
    b = hB * 100 + tB * 10 + oB;
    patternTag = 'add_double_carry';
  } else {
    if (op === '+') {
      const oA = randInt(4, 9, rng);
      const oB = randInt(11 - oA, 9, rng);
      const tA = randInt(1, 5, rng);
      const tB = randInt(1, 7 - tA, rng);
      const hA = randInt(1, 4, rng);
      const hB = randInt(1, 8 - hA, rng);
      a = hA * 100 + tA * 10 + oA;
      b = hB * 100 + tB * 10 + oB;
      patternTag = 'add_3digit_carry';
    } else {
      const oA = randInt(0, 5, rng);
      const oB = randInt(oA + 1, 9, rng);
      const tB = randInt(1, 5, rng);
      const tA = randInt(tB + 1, 9, rng);
      const hB = randInt(1, 4, rng);
      const hA = randInt(hB + 1, 8, rng);
      a = hA * 100 + tA * 10 + oA;
      b = hB * 100 + tB * 10 + oB;
      patternTag = 'sub_3digit_borrow';
    }
  }

  return buildVerticalProblem({ a, b, op, rung, patternTag, rng });
}

function buildVerticalProblem({ a, b, op, rung, patternTag, rng }) {
  const answer = op === '+' ? a + b : a - b;
  const oA = a % 10;
  const oB = b % 10;
  const tA = Math.floor(a / 10) % 10;
  const tB = Math.floor(b / 10) % 10;
  const hA = Math.floor(a / 100);
  const hB = Math.floor(b / 100);
  const needsThreeCols = a >= 100 || b >= 100 || answer >= 100;

  let hints;
  if (op === '+') {
    const onesSum = oA + oB;
    const carryTen = onesSum >= 10 ? 1 : 0;
    const onesDigit = onesSum % 10;
    const tensSum = tA + tB + carryTen;
    const carryHundred = tensSum >= 10 ? 1 : 0;
    hints = [
      {
        title: 'Column Nudge',
        text: carryTen
          ? `Start in the Ones column on the right: ${oA} + ${oB} = ${onesSum}. Write ${onesDigit} in Ones and tap the carry box above Tens to carry 1.`
          : `Start in the Ones column on the right: ${oA} + ${oB} = ${onesSum}. Then add the Tens column.`
      },
      {
        title: 'Base-Ten Visual',
        text: carryTen
          ? `Combine ${oA} ones and ${oB} ones to get ${onesSum} ones. Tap "Trade 10 Ones → 1 Ten" to see the regrouping.`
          : `Count the Tens rods and Ones units together.`,
        visualType: 'base10-add',
        a,
        b
      },
      {
        title: 'Guided Steps',
        text: `Ones: ${oA} + ${oB} = ${onesSum}. Tens: ${carryTen ? '1 + ' : ''}${tA} + ${tB} = ${tensSum}.${needsThreeCols ? ` Hundreds: ${carryHundred ? '1 + ' : ''}${hA} + ${hB} = ${hA + hB + carryHundred}.` : ''} Final answer: ${answer}.`
      }
    ];
  } else {
    const needBorrowOnes = oA < oB;
    const effOnesA = needBorrowOnes ? oA + 10 : oA;
    hints = [
      {
        title: 'Column Nudge',
        text: needBorrowOnes
          ? `Start in the Ones column: ${oA} is smaller than ${oB}, so borrow 1 Ten to turn ${oA} into ${effOnesA}.`
          : `Start in the Ones column on the right: ${oA} − ${oB} = ${oA - oB}.`
      },
      {
        title: 'Base-Ten Visual',
        text: needBorrowOnes
          ? `See ${a} as blocks. Tap "Borrow 1 Ten → 10 Ones" before taking away ${oB} ones.`
          : `Start with ${a} in blocks and take away ${b}.`,
        visualType: 'base10-sub',
        a,
        b
      },
      {
        title: 'Guided Steps',
        text: patternTag === 'sub_across_zero'
          ? `Because Tens is 0 in ${a}, borrow 1 Hundred to make 10 Tens, then borrow 1 Ten for Ones (leaving 9 Tens). Subtract column by column to get ${answer}.`
          : `Subtract Ones (${effOnesA} − ${oB} = ${effOnesA - oB}), then Tens, then Hundreds. Final answer: ${answer}.`
      }
    ];
  }

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Calculations',
    topic: 'addsub',
    rung,
    kind: 'vertical-arithmetic',
    patternTag,
    a,
    b,
    op,
    cols: needsThreeCols ? 3 : 2,
    answer,
    promptText: `${a} ${op === '+' ? '+' : '−'} ${b}`,
    speechText: `What is ${a} ${op === '+' ? 'plus' : 'minus'} ${b}?`,
    hints
  };
}

export function makeMultDivProblem(rung = 'core', rng = Math.random, forcePattern = null) {
  if (rung === 'stretch' || forcePattern === 'y3_grid_mult') {
    const tens = randInt(1, 5, rng) * 10;
    const ones = randInt(2, 9, rng);
    const twoDigit = tens + ones;
    const mult = pick([3, 4, 5, 8], rng);
    const answer = twoDigit * mult;
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Calculations',
      topic: 'multdiv',
      rung,
      kind: 'grid-multiplication',
      patternTag: 'y3_grid_mult',
      tens,
      ones,
      twoDigit,
      mult,
      partTens: tens * mult,
      partOnes: ones * mult,
      answer,
      promptText: `${twoDigit} × ${mult}`,
      speechText: `Multiply ${twoDigit} by ${mult} using the grid method.`,
      hints: [
        {
          title: 'Partition the 2-Digit Number',
          text: `Split ${twoDigit} into ${tens} + ${ones}. Multiply each part by ${mult}.`
        },
        {
          title: 'Two Partial Products',
          text: `${tens} × ${mult} = ${tens * mult}, and ${ones} × ${mult} = ${ones * mult}.`
        },
        {
          title: 'Add the Parts',
          text: `${tens * mult} + ${ones * mult} = ${answer}.`
        }
      ]
    };
  }

  const tables = rung === 'warmup' ? [2, 5, 10] : [3, 4, 8];
  const factorA = pick(tables, rng);
  const factorB = randInt(2, 9, rng);
  const product = factorA * factorB;

  if (rung === 'core' && (forcePattern === 'division' || forcePattern === 'missing_factor' || rng() < 0.38)) {
    const mode = forcePattern === 'division' || rng() < 0.5 ? 'division' : 'missing';
    if (mode === 'division') {
      return {
        id: uid(rng),
        year: 'year3',
        domain: 'Calculations',
        topic: 'multdiv',
        rung,
        kind: 'division-fact',
        patternTag: `div_${factorA}`,
        dividend: product,
        divisor: factorA,
        answer: factorB,
        promptText: `${product} ÷ ${factorA} = ?`,
        speechText: `${product} divided by ${factorA} equals what?`,
        hints: [
          { title: 'Think Multiplication', text: `How many groups of ${factorA} make ${product}?` },
          { title: 'Array Visual', text: `Count rows of ${factorA} dots adding up to ${product}.`, visualType: 'array', rows: factorB, cols: factorA },
          { title: 'Fact Family', text: `Since ${factorB} × ${factorA} = ${product}, ${product} ÷ ${factorA} = ${factorB}.` }
        ]
      };
    }
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Calculations',
      topic: 'multdiv',
      rung,
      kind: 'missing-factor',
      patternTag: `missing_${factorA}`,
      knownFactor: factorA,
      product,
      answer: factorB,
      promptText: `${factorA} × ? = ${product}`,
      speechText: `${factorA} times what number equals ${product}?`,
      hints: [
        { title: 'Skip-Count Nudge', text: `Count by ${factorA}s until you reach ${product}.` },
        { title: 'Array Visual', text: `Rows of ${factorA} dots building up to ${product}.`, visualType: 'array', rows: factorB, cols: factorA },
        { title: 'Guided Answer', text: `${factorA} × ${factorB} = ${product}, so the missing number is ${factorB}.` }
      ]
    };
  }

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Calculations',
    topic: 'multdiv',
    rung,
    kind: 'multiplication-array',
    patternTag: `mult_${factorA}`,
    rows: factorA,
    cols: factorB,
    answer: product,
    promptText: `${factorA} × ${factorB}`,
    speechText: `What is ${factorA} times ${factorB}?`,
    hints: [
      { title: 'Equal Groups Nudge', text: `Think of ${factorA} × ${factorB} as ${factorA} rows with ${factorB} dots each.` },
      {
        title: 'Skip-Count Helper',
        text: `Count by ${factorB}s: ${Array.from({ length: factorA }, (_, i) => (i + 1) * factorB).join(', ')}.`,
        visualType: 'array',
        rows: factorA,
        cols: factorB
      },
      { title: 'Guided Answer', text: `${factorA} groups of ${factorB} = ${product}.` }
    ]
  };
}

export function makeFractionProblem(rung = 'core', rng = Math.random, forcePattern = null) {
  if (forcePattern === 'y3_tenths') return makeY3TenthsProblem(rung, rng);
  if (rung === 'stretch' || forcePattern === 'y3_frac_set') {
    const den = pick([2, 3, 4, 5, 8], rng);
    const mult = randInt(2, 6, rng);
    const total = den * mult;
    const num = den > 2 && rng() < 0.45 ? randInt(2, den - 1, rng) : 1;
    const answer = num * mult;
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'FDP',
      topic: 'fractions',
      rung,
      kind: 'fraction-of-quantity',
      patternTag: 'y3_frac_set',
      num,
      den,
      total,
      answer,
      promptText: `${num}/${den} of ${total} = ?`,
      speechText: `What is ${num} over ${den} of ${total}?`,
      hints: [
        { title: 'Share Into Equal Groups', text: `First divide ${total} into ${den} equal groups: ${total} ÷ ${den} = ${mult}.` },
        { title: 'Multiply by Numerator', text: num === 1 ? `Since the top number is 1, you just need 1 group (${mult}).` : `One group is ${mult}, and you need ${num} groups: ${num} × ${mult}.` },
        { title: 'Guided Answer', text: `${num}/${den} of ${total} = ${answer}.` }
      ]
    };
  }

  if (rung === 'core' && (forcePattern === 'y3_frac_same_den' || rng() < 0.55)) {
    const den = pick([5, 6, 7, 8, 10], rng);
    const isAdd = rng() < 0.55;
    let aNum, bNum, resNum;
    if (isAdd) {
      aNum = randInt(1, den - 2, rng);
      bNum = randInt(1, den - aNum, rng);
      resNum = aNum + bNum;
    } else {
      aNum = randInt(3, den, rng);
      bNum = randInt(1, aNum - 1, rng);
      resNum = aNum - bNum;
    }
    const op = isAdd ? '+' : '−';
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'FDP',
      topic: 'fractions',
      rung,
      kind: 'fraction-same-den',
      patternTag: 'y3_frac_same_den',
      aNum,
      bNum,
      den,
      op,
      answer: resNum,
      promptText: `${aNum}/${den} ${op} ${bNum}/${den} = ?/${den}`,
      speechText: `${aNum} ${den}ths ${isAdd ? 'plus' : 'minus'} ${bNum} ${den}ths equals how many ${den}ths?`,
      hints: [
        { title: 'Denominator Stays the Same', text: `Because both fractions are split into ${den}ths, keep ${den} on the bottom and only ${isAdd ? 'add' : 'subtract'} the top numbers.` },
        { title: 'Fraction Strip Helper', text: `Count ${aNum} ${op} ${bNum} pieces out of ${den}.`, visualType: 'fraction-bars', num: resNum, den },
        { title: 'Guided Answer', text: `${aNum} ${op} ${bNum} = ${resNum}, so the answer is ${resNum}/${den}.` }
      ]
    };
  }

  const den = rung === 'warmup' ? pick([2, 3, 4, 5, 6, 8, 10], rng) : pick([3, 4, 5, 6, 8, 10], rng);
  const num = rung === 'warmup'
    ? (rng() < 0.45 ? 1 : randInt(1, den - 1, rng))
    : randInt(2, den - 1, rng);

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'FDP',
    topic: 'fractions',
    rung,
    kind: 'fraction-model',
    patternTag: `frac_model_${den}`,
    num,
    den,
    answer: { shaded: num, tick: num },
    promptText: `Show ${num}/${den}`,
    speechText: `Shade ${num} out of ${den} parts and place the pin at ${num} over ${den}.`,
    hints: [
      { title: 'Top & Bottom Numbers', text: `Bottom (${den}) = total equal parts. Top (${num}) = parts to shade.` },
      { title: 'Number Line Hops', text: `Start at 0 and count ${num} hops of 1/${den}.`, visualType: 'fraction-bars', num, den },
      { title: 'Check Both Models', text: `Shade ${num} pieces of the bar and tap tick ${num} after 0.` }
    ]
  };
}

export function makePlaceValueProblem(rung = 'core', rng = Math.random, forcePattern = null) {
  if (forcePattern === 'y3_roman_num' || forcePattern === 'y3_roman_clock') {
    return makeY3RomanProblem(rung, rng);
  }
  if (rung === 'stretch') {
    const baseH = randInt(2, 8, rng);
    const a = baseH * 100 + randInt(1, 9, rng) * 10 + randInt(1, 9, rng);
    const close = rng() < 0.7;
    const b = close
      ? baseH * 100 + randInt(1, 9, rng) * 10 + randInt(1, 9, rng)
      : randInt(1, 9, rng) * 100 + randInt(1, 9, rng) * 10 + randInt(1, 9, rng);
    const answer = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Number',
      topic: 'placevalue',
      rung,
      kind: 'compare-symbol',
      patternTag: 'y3_compare_1000',
      left: a,
      right: b,
      answer,
      promptText: `${a}  [?]  ${b}`,
      speechText: `Compare ${a} and ${b}. Is ${a} less than, equal to, or greater than ${b}?`,
      hints: [
        { title: 'Compare Hundreds First', text: `Look at the Hundreds digits (${Math.floor(a / 100)} vs ${Math.floor(b / 100)}). If they match, check Tens, then Ones.` },
        { title: 'Crocodile Mouth Tip', text: `The wide side of < or > always opens toward the larger number.` },
        { title: 'Guided Answer', text: `${a} ${answer} ${b}.` }
      ]
    };
  }

  if (rung === 'core' && rng() < 0.5) {
    const base = randInt(2, 7, rng) * 100 + randInt(1, 8, rng) * 10 + randInt(1, 9, rng);
    const delta = pick([10, -10, 100, -100], rng);
    const answer = base + delta;
    const signLabel = delta > 0 ? `+ ${delta}` : `− ${Math.abs(delta)}`;
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Number',
      topic: 'placevalue',
      rung,
      kind: 'place-value-shift',
      patternTag: `pv_shift_${Math.abs(delta)}`,
      base,
      delta,
      answer,
      promptText: `${base} ${signLabel} = ?`,
      speechText: `What is ${base} ${delta > 0 ? 'plus' : 'minus'} ${Math.abs(delta)}?`,
      hints: [
        { title: 'Which Place Changes?', text: Math.abs(delta) === 100 ? 'Only the Hundreds digit changes!' : 'Only the Tens digit changes!' },
        { title: 'Base-Ten Visual', text: `Adding or removing ${Math.abs(delta)} changes just one column.`, visualType: 'base10-build', target: answer },
        { title: 'Guided Answer', text: `${base} ${signLabel} = ${answer}.` }
      ]
    };
  }

  const h = rung === 'warmup' ? 0 : randInt(1, 5, rng);
  const t = randInt(1, 8, rng);
  const o = randInt(1, 9, rng);
  const target = h * 100 + t * 10 + o;
  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Number',
    topic: 'placevalue',
    rung,
    kind: 'base10-builder',
    patternTag: rung === 'warmup' ? 'pv_2digit' : 'pv_3digit',
    target,
    answer: target,
    promptText: `Build ${target}`,
    speechText: `Use the blocks to build the number ${target}.`,
    hints: [
      { title: 'Break Into Places', text: h > 0 ? `${target} has ${h} Hundreds, ${t} Tens, ${o} Ones.` : `${target} has ${t} Tens and ${o} Ones.` },
      { title: 'Expanded Form', text: h > 0 ? `${target} = ${h * 100} + ${t * 10} + ${o}.` : `${target} = ${t * 10} + ${o}.`, visualType: 'base10-build', target },
      { title: 'Block Count', text: h > 0 ? `Tap +100 (${h}×), +10 (${t}×), +1 (${o}×).` : `Tap +10 (${t}×) and +1 (${o}×).` }
    ]
  };
}

export function makeMeasureProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup' || (rung === 'stretch' && rng() < 0.5)) {
    const width = randInt(3, 8, rng);
    const height = randInt(2, 6, rng);
    const unit = rung === 'stretch' ? 'cm' : 'units';
    const answer = 2 * (width + height);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Measurement',
      topic: 'measure',
      rung,
      kind: 'grid-perimeter',
      patternTag: 'y3_perimeter',
      width,
      height,
      unit,
      answer,
      promptText: `Perimeter of ${width} × ${height} rectangle (${unit})`,
      speechText: `Find the perimeter of a rectangle ${width} by ${height} ${unit}.`,
      hints: [
        { title: 'Walk Around the Edge', text: `Perimeter is the total distance around all 4 sides.` },
        { title: 'Opposite Sides Match', text: `Add all 4 sides: ${width} + ${height} + ${width} + ${height}.` },
        { title: 'Guided Answer', text: `${width} + ${height} = ${width + height}, doubled = ${answer} ${unit}.` }
      ]
    };
  }

  const kindChoice = pick(['m_cm', 'cm_mm', 'kg_g', 'l_ml'], rng);
  let promptText, speechText, answer, unitLabel, factorText;

  if (kindChoice === 'm_cm') {
    const m = randInt(1, 6, rng);
    const cm = pick([10, 25, 40, 50, 75, 80], rng);
    answer = m * 100 + cm;
    unitLabel = 'cm';
    promptText = `${m} m ${cm} cm = ? cm`;
    speechText = `Convert ${m} metres and ${cm} centimetres into centimetres.`;
    factorText = '1 metre = 100 centimetres';
  } else if (kindChoice === 'cm_mm') {
    const cm = randInt(2, 14, rng);
    const mm = randInt(1, 9, rng);
    answer = cm * 10 + mm;
    unitLabel = 'mm';
    promptText = `${cm} cm ${mm} mm = ? mm`;
    speechText = `Convert ${cm} centimetres and ${mm} millimetres into millimetres.`;
    factorText = '1 centimetre = 10 millimetres';
  } else if (kindChoice === 'kg_g') {
    const kg = randInt(1, 4, rng);
    const g = pick([200, 250, 500, 750], rng);
    answer = kg * 1000 + g;
    unitLabel = 'g';
    promptText = `${kg} kg ${g} g = ? g`;
    speechText = `Convert ${kg} kilograms and ${g} grams into grams.`;
    factorText = '1 kilogram = 1,000 grams';
  } else {
    const l = randInt(1, 4, rng);
    const ml = pick([100, 250, 500, 750], rng);
    answer = l * 1000 + ml;
    unitLabel = 'ml';
    promptText = `${l} l ${ml} ml = ? ml`;
    speechText = `Convert ${l} litres and ${ml} millilitres into millilitres.`;
    factorText = '1 litre = 1,000 millilitres';
  }

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Measurement',
    topic: 'measure',
    rung,
    kind: 'unit-conversion',
    patternTag: `y3_conv_${kindChoice}`,
    unitLabel,
    answer,
    promptText,
    speechText,
    hints: [
      { title: 'Conversion Fact', text: `Remember: ${factorText}.` },
      { title: 'Convert Bigger Unit First', text: `Turn the larger unit into ${unitLabel}, then add the extra ${unitLabel}.` },
      { title: 'Guided Answer', text: `The total is ${answer} ${unitLabel}.` }
    ]
  };
}

export function makeTimeMoneyProblem(rung = 'core', rng = Math.random, forcePattern = null) {
  if (forcePattern === 'y3_time_24h' || forcePattern === 'y3_duration' || forcePattern === 'y3_calendar') {
    return makeY3Time24hDurationCalendar(rung, rng);
  }
  if (forcePattern === 'y3_money_change' || forcePattern === 'y3_money_convert') {
    return makeY3MoneyChangeProblem(rung, rng);
  }
  if (rung === 'stretch') {
    const coins = [
      { label: '50p', value: 50 },
      { label: '20p', value: 20 },
      { label: '10p', value: 10 },
      { label: '5p', value: 5 },
      { label: '2p', value: 2 },
      { label: '1p', value: 1 }
    ];
    const countCoins = randInt(3, 6, rng);
    const bag = Array.from({ length: countCoins }, () => pick(coins, rng));
    bag.sort((a, b) => b.value - a.value);
    const total = bag.reduce((sum, c) => sum + c.value, 0);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Measurement',
      topic: 'timemoney',
      rung,
      kind: 'coin-count',
      patternTag: 'money_coins',
      coins: bag,
      answer: total,
      promptText: 'Count the coins (in pence)',
      speechText: 'Add up the value of the coins shown in pence.',
      hints: [
        { title: 'Biggest Coins First', text: 'Sort the coins from largest value to smallest value before counting.' },
        {
          title: 'Running Total',
          text: (() => {
            const sorted = [...bag].sort((x, y) => y.value - x.value);
            let run = 0;
            return 'Count step by step: ' + sorted.map(c => { run += c.value; return run + 'p'; }).join(' → ');
          })()
        },
        { title: 'Total Value', text: `All coins add up to ${total}p.` }
      ]
    };
  }

  const hour = randInt(1, 12, rng);
  const minute = rung === 'warmup' ? pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], rng) : randInt(1, 59, rng);
  const minStr = String(minute).padStart(2, '0');
  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Measurement',
    topic: 'timemoney',
    rung,
    kind: 'analog-clock',
    patternTag: rung === 'warmup' ? 'clock_5min' : 'clock_1min',
    hour,
    minute,
    answer: { hour, minute },
    promptText: 'What time does the clock show?',
    speechText: 'Read the hour hand and minute hand on the clock.',
    hints: [
      { title: 'Hour Hand First', text: `The short hand is past ${hour}, so the hour is ${hour}.` },
      { title: 'Count Minutes by 5s', text: `Start at 12 and count by 5s: ${Math.floor(minute / 5) * 5} minutes${minute % 5 ? ` plus ${minute % 5} small ticks` : ''}.`, visualType: 'clock', hour, minute },
      { title: 'Digital Time', text: `The clock shows ${hour}:${minStr}.` }
    ]
  };
}

export function makeGeomStatsProblem(rung = 'core', rng = Math.random, forcePattern = null) {
  if (forcePattern === 'y3_pictogram' || forcePattern === 'y3_tally') {
    return makeY3PictogramTallyProblem(rung, rng);
  }
  if (forcePattern === 'y3_3d_shapes' || forcePattern === 'y3_hv_lines') {
    return makeY3Shapes3DHVProblem(rung, rng);
  }
  if (rung === 'warmup') {
    const angleType = pick(['right', 'acute', 'obtuse'], rng);
    const degrees = angleType === 'right' ? 90 : angleType === 'acute' ? randInt(24, 76, rng) : randInt(104, 158, rng);
    const baseRotation = pick([0, 22, 45, 115, 145, 200], rng);
    const labelMap = { right: 'Right angle (90°)', acute: 'Acute (less than 90°)', obtuse: 'Obtuse (more than 90°)' };
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Geometry',
      topic: 'geomstats',
      rung,
      kind: 'angle-classify',
      patternTag: 'y3_angles',
      degrees,
      baseRotation,
      angleType,
      options: [
        { id: 'acute', label: 'Acute (smaller than a right angle)' },
        { id: 'right', label: 'Right angle (exact square corner)' },
        { id: 'obtuse', label: 'Obtuse (wider than a right angle)' }
      ],
      answer: angleType,
      promptText: 'What type of angle is shown?',
      speechText: 'Look at the angle shown. Is it acute, a right angle, or obtuse?',
      hints: [
        { title: 'Compare to a Corner', text: 'Imagine placing the square corner of a book inside the angle.' },
        { title: 'Right Angle Test', text: 'Smaller than a square corner = Acute. Exact square corner = Right angle. Wider = Obtuse.' },
        { title: 'Guided Answer', text: `This is a ${labelMap[angleType]}.` }
      ]
    };
  }

  if (rung === 'stretch' && rng() < 0.45) {
    const lineKind = pick(['parallel', 'perpendicular'], rng);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Geometry',
      topic: 'geomstats',
      rung,
      kind: 'line-pair',
      patternTag: 'y3_lines',
      lineKind,
      options: [
        { id: 'parallel', label: 'Parallel (stay same distance apart)' },
        { id: 'perpendicular', label: 'Perpendicular (meet at a right angle)' }
      ],
      answer: lineKind,
      promptText: 'How would you describe this pair of lines?',
      speechText: 'Are these two lines parallel or perpendicular?',
      hints: [
        { title: 'Look at How They Meet', text: 'Do the lines stay side-by-side like train tracks, or cross at a square 90° corner?' },
        { title: 'Memory Trick', text: 'The two "ll"s in paraLLel never meet. Perpendicular lines make a right angle.' },
        { title: 'Guided Answer', text: `These lines are ${lineKind}.` }
      ]
    };
  }

  // Bar Chart reading (1-step or 2-step)
  const themes = [
    ['Apples', 'Pears', 'Plums', 'Berries'],
    ['Walk', 'Bike', 'Bus', 'Car'],
    ['Oak', 'Birch', 'Pine', 'Ash'],
    ['Red', 'Blue', 'Green', 'Gold']
  ];
  const categories = pick(themes, rng);
  const values = categories.map(() => randInt(2, 11, rng) * 2);
  const twoStep = rung === 'stretch';
  let question, answer, hint2;

  if (twoStep) {
    const total = values[0] + values[1];
    answer = total - values[2];
    if (answer < 0) {
      values[0] += 8;
    }
    const finalAns = values[0] + values[1] - values[2];
    question = `How many more ${categories[0]} and ${categories[1]} combined than ${categories[2]}?`;
    answer = finalAns;
    hint2 = `First add ${categories[0]} (${values[0]}) + ${categories[1]} (${values[1]}) = ${values[0] + values[1]}. Then subtract ${categories[2]} (${values[2]}).`;
  } else {
    const mode = pick(['diff_hi_lo', 'sum_pair', 'diff_pair'], rng);
    if (mode === 'sum_pair') {
      const i = randInt(0, 1, rng);
      const j = randInt(2, 3, rng);
      question = `What is the total of ${categories[i]} and ${categories[j]}?`;
      answer = values[i] + values[j];
      hint2 = `Read ${categories[i]} (${values[i]}) and ${categories[j]} (${values[j]}), then add them together.`;
    } else if (mode === 'diff_pair') {
      if (values[0] === values[1]) values[0] += 4;
      const hiCat = values[0] > values[1] ? 0 : 1;
      const loCat = hiCat === 0 ? 1 : 0;
      question = `How many more ${categories[hiCat]} than ${categories[loCat]}?`;
      answer = values[hiCat] - values[loCat];
      hint2 = `${categories[hiCat]} = ${values[hiCat]}, ${categories[loCat]} = ${values[loCat]}. Subtract: ${values[hiCat]} − ${values[loCat]}.`;
    } else {
      const maxIdx = values.indexOf(Math.max(...values));
      const minIdx = values.indexOf(Math.min(...values));
      if (maxIdx === minIdx) values[0] += 4;
      const hi = Math.max(...values);
      const lo = Math.min(...values);
      question = `How many MORE is the tallest bar than the shortest bar?`;
      answer = hi - lo;
      hint2 = `Tallest bar = ${hi}. Shortest bar = ${lo}. Subtract: ${hi} − ${lo}.`;
    }
  }

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Statistics',
    topic: 'geomstats',
    rung,
    kind: 'bar-chart-read',
    patternTag: twoStep ? 'y3_chart_2step' : 'y3_chart_1step',
    categories,
    values,
    answer,
    promptText: question,
    speechText: question,
    hints: [
      { title: 'Read the Scale', text: 'Look carefully at the numbers up the side of the bar chart for each bar’s height.' },
      { title: 'Step-by-Step', text: hint2 },
      { title: 'Guided Answer', text: `The answer is ${answer}.` }
    ]
  };
}

export function generateYear3Problem(topicId, rung = 'core', rng = Math.random, patternTag = null) {
  switch (topicId) {
    case 'addsub': return makeAddSubProblem(rung, rng, patternTag);
    case 'multdiv': return makeMultDivProblem(rung, rng, patternTag);
    case 'fractions': return makeFractionProblem(rung, rng, patternTag);
    case 'placevalue': return makePlaceValueProblem(rung, rng, patternTag);
    case 'measure': return makeMeasureProblem(rung, rng);
    case 'timemoney': return makeTimeMoneyProblem(rung, rng, patternTag);
    case 'geomstats': return makeGeomStatsProblem(rung, rng, patternTag);
    case 'y3_roman_tenths': {
      if (patternTag === 'y3_tenths') return makeY3TenthsProblem(rung, rng);
      if (patternTag === 'y3_roman_num' || patternTag === 'y3_roman_clock') return makeY3RomanProblem(rung, rng);
      return rung === 'core' ? makeY3TenthsProblem(rung, rng) : makeY3RomanProblem(rung, rng);
    }
    case 'y3_time24_change': {
      if (patternTag === 'y3_money_change' || patternTag === 'y3_money_convert') return makeY3MoneyChangeProblem(rung, rng);
      if (patternTag === 'y3_time_24h' || patternTag === 'y3_duration' || patternTag === 'y3_calendar') return makeY3Time24hDurationCalendar(rung, rng);
      return rung === 'stretch' ? makeY3MoneyChangeProblem(rung, rng) : makeY3Time24hDurationCalendar(rung, rng);
    }
    case 'y3_shapes3d_data': {
      if (patternTag === 'y3_pictogram' || patternTag === 'y3_tally') return makeY3PictogramTallyProblem(rung, rng);
      if (patternTag === 'y3_3d_shapes' || patternTag === 'y3_hv_lines') return makeY3Shapes3DHVProblem(rung, rng);
      return rung === 'core' ? makeY3PictogramTallyProblem(rung, rng) : makeY3Shapes3DHVProblem(rung, rng);
    }
    case 'y3_bridge_y45': {
      if (patternTag === 'y3_bridge_decimals') return makeBridgeDecimalProblem('year3', rung, rng);
      if (patternTag === 'y3_bridge_mtc') return makeBridgeMtcProblem('year3', rung, rng);
      return rung === 'core' ? makeBridgeDecimalProblem('year3', rung, rng) : makeBridgeMtcProblem('year3', rung, rng);
    }
    default: return makeAddSubProblem(rung, rng, patternTag);
  }
}

