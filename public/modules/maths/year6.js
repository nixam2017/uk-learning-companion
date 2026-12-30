/**
 * UK National Curriculum — Year 6 (Upper KS2) & KS2 SATs Prep Generators.
 * Organized by Paper 1 (Arithmetic) and Papers 2 & 3 (Reasoning with Method-Mark scaffolds).
 */

import {
  makeY6PrimesFactorsProblem,
  makeY6Decimals3dpProblem,
  makeY6FdpEquivProblem,
  makeY6MilesKmProblem,
  makeY6ScaleFactorProblem,
  makeY6ParallelogramProblem,
  makeY6CirclesProblem,
  makeY6AnglesExtraProblem,
  makeY6NetsProblem
} from './year6_extra.js';
import { makeBridgeMtcProblem, makeBridgeDecimalProblem } from './bridge_y45.js';

export const YEAR6_CATALOG = [
  {
    id: 'y6_written',
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'Calculations',
    title: 'Long Multiplication & Division',
    subtitle: '2-mark written methods: long multiplication & bus-stop division',
    sample: '243 × 26',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Short bus-stop division (÷ 1-digit)' },
      { id: 'core', label: 'Core', desc: '2-mark long multiplication (× 2-digit)' },
      { id: 'stretch', label: 'Stretch', desc: 'Long division (÷ 2-digit)' }
    ]
  },
  {
    id: 'y6_fdp',
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'FDP',
    title: 'Fractions, Decimals & %',
    subtitle: 'Percentages of amounts, unlike-denominator +/−, ×/÷ fractions',
    sample: '15% of 240',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Percentages of amounts' },
      { id: 'core', label: 'Core', desc: 'Add/subtract unlike fractions' },
      { id: 'stretch', label: 'Stretch', desc: 'Multiply/divide fractions & decimals' }
    ]
  },
  {
    id: 'y6_bidmas',
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'Number',
    title: 'BIDMAS, Negatives & Rounding',
    subtitle: 'Order of operations, squares/cubes, negatives across 0 & 10M',
    sample: '4² + 3 × 5',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Negatives across 0 & rounding' },
      { id: 'core', label: 'Core', desc: 'BIDMAS order of operations' },
      { id: 'stretch', label: 'Stretch', desc: 'Brackets, squares & cubes' }
    ]
  },
  {
    id: 'y6_ratio',
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Ratio',
    title: 'Ratio & Multi-Step Word',
    subtitle: 'Method-mark scaffolds: sharing in a ratio & % discounts',
    sample: 'Share £45 (2:3)',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Scaling ratios with bar models' },
      { id: 'core', label: 'Core', desc: '2-step ratio sharing (Method mark)' },
      { id: 'stretch', label: 'Stretch', desc: '2-step % discount & scaling' }
    ]
  },
  {
    id: 'y6_algebra',
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Algebra',
    title: 'Algebra & Sequences',
    subtitle: 'Linear sequences, solving equations & simple formulae',
    sample: '3x + 5 = 26',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Linear sequences & rules' },
      { id: 'core', label: 'Core', desc: 'Solve 2-step equations' },
      { id: 'stretch', label: 'Stretch', desc: 'Formulae & missing pairs' }
    ]
  },
  {
    id: 'y6_geometry',
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Geometry',
    title: 'Angles, Area & 4 Quadrants',
    subtitle: 'Missing angles, triangle area, cuboid volume & coordinate grid',
    sample: 'Angles · (−2, 3)',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Missing angles (180° / 360°)' },
      { id: 'core', label: 'Core', desc: '4-quadrant reflections & translations' },
      { id: 'stretch', label: 'Stretch', desc: 'Area of triangles & volume of cuboids' }
    ]
  },
  {
    id: 'y6_stats',
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Statistics',
    title: 'Mean, Line Graphs & Pie Charts',
    subtitle: 'Calculate mean average & interpret SATs graphs and pie charts',
    sample: 'Mean · Pie Chart',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Mean average of a data set' },
      { id: 'core', label: 'Core', desc: 'Read & compare line graphs' },
      { id: 'stretch', label: 'Stretch', desc: 'Pie charts & % sectors' }
    ]
  },
  {
    id: 'y6_factors_decimals',
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'Number',
    title: 'Primes, 3 d.p. Decimals & FDP',
    subtitle: 'Primes, HCF/LCM, ×/÷ 10/100/1000, 3 d.p. & FDP conversions',
    sample: '3/8 = 0.375 = 37.5%',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Primes, HCF & LCM' },
      { id: 'core', label: 'Core', desc: '3 d.p. decimals & ×/÷ 10, 100, 1000' },
      { id: 'stretch', label: 'Stretch', desc: 'FDP equivalence conversions' }
    ]
  },
  {
    id: 'y6_ratio_imperial',
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Measurement',
    title: 'Scale Factors, Miles/km & Parallelograms',
    subtitle: '5 miles ≈ 8 km, enlargement scale factors & base × height area',
    sample: '15 miles ≈ 24 km',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Convert miles ↔ kilometres' },
      { id: 'core', label: 'Core', desc: 'Ratio scale factors & similar shapes' },
      { id: 'stretch', label: 'Stretch', desc: 'Area of parallelograms' }
    ]
  },
  {
    id: 'y6_circles_nets_angles',
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Geometry',
    title: 'Circles, 360° Angles & 3D Nets',
    subtitle: 'Radius/diameter, vertically opposite, angles at a point & 3D nets',
    sample: 'd = 2r · 360° · Nets',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Radius, diameter & circumference' },
      { id: 'core', label: 'Core', desc: 'Vertically opposite & 360° angles' },
      { id: 'stretch', label: 'Stretch', desc: 'Recognise nets of 3D shapes' }
    ]
  },
  {
    id: 'y6_bridge_y45',
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'Calculations',
    title: 'Y4/Y5 Gap-Fill Bridge (MTC & Decimals)',
    subtitle: 'Rapid booster: 6×–12× tables, hundredths & rounding decimals',
    sample: '9 × 12 · round 4.37',
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'MTC 6×–12× facts & division' },
      { id: 'core', label: 'Core', desc: 'Hundredths & rounding decimals' },
      { id: 'stretch', label: 'Stretch', desc: 'Missing-factor fluency' }
    ]
  }
];

import { randInt, pick, uid, gcd } from "./year6_utils.js";
import {
  makeY6RatioProblem,
  makeY6AlgebraProblem,
  makeY6GeometryProblem,
  makeY6StatsProblem
} from "./year6_reasoning.js";
export {
  makeY6RatioProblem,
  makeY6AlgebraProblem,
  makeY6GeometryProblem,
  makeY6StatsProblem
};

export function makeY6WrittenProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    const divisor = pick([3, 4, 6, 7, 8, 9], rng);
    const quotient = randInt(112, 349, rng);
    const dividend = divisor * quotient;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1',
      domain: 'Calculations',
      topic: 'y6_written',
      rung,
      kind: 'bus-stop-division',
      patternTag: 'y6_short_div',
      dividend,
      divisor,
      answer: quotient,
      promptText: `${dividend} ÷ ${divisor}`,
      speechText: `Divide ${dividend} by ${divisor} using short bus-stop division.`,
      hints: [
        { title: 'Bus-Stop Start', text: `Work from left to right. How many ${divisor}s fit into the first digit (or first two digits)?` },
        { title: 'Carry Remainders', text: `Whenever a digit doesn't divide evenly, carry the remainder onto the next digit to the right.` },
        { title: 'Guided Answer', text: `${dividend} ÷ ${divisor} = ${quotient}.` }
      ]
    };
  }

  if (rung === 'stretch') {
    const divisor = pick([12, 13, 14, 15, 16, 18, 24], rng);
    const quotient = randInt(24, 89, rng);
    const dividend = divisor * quotient;
    const multiples = [1, 2, 3, 4, 5].map(m => `${m}×${divisor}=${m * divisor}`).join(', ');
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1',
      domain: 'Calculations',
      topic: 'y6_written',
      rung,
      kind: 'bus-stop-division',
      patternTag: 'y6_long_div',
      dividend,
      divisor,
      answer: quotient,
      promptText: `${dividend} ÷ ${divisor} (2-mark)`,
      speechText: `Divide ${dividend} by ${divisor}.`,
      hints: [
        { title: 'Write Key Multiples', text: `Start by listing multiples of ${divisor}: ${multiples}…` },
        { title: 'Chunk by Place Value', text: `See how many ${divisor}s fit into the leading digits, subtract, and bring down the next digit.` },
        { title: 'Guided Answer', text: `${dividend} ÷ ${divisor} = ${quotient}.` }
      ]
    };
  }

  // Core: 2-mark long multiplication
  const top = randInt(124, 468, rng);
  const bottom = randInt(23, 48, rng);
  const onesB = bottom % 10;
  const tensB = Math.floor(bottom / 10) * 10;
  const row1 = top * onesB;
  const row2 = top * tensB;
  const answer = top * bottom;

  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Paper 1',
    domain: 'Calculations',
    topic: 'y6_written',
    rung,
    kind: 'long-multiplication',
    patternTag: 'y6_long_mult',
    top,
    bottom,
    row1,
    row2,
    answer,
    promptText: `${top} × ${bottom} (2-mark)`,
    speechText: `Multiply ${top} by ${bottom} using long multiplication.`,
    hints: [
      { title: 'Two Partial Products', text: `Row 1: ${top} × ${onesB}. Row 2: put a 0 placeholder, then ${top} × ${tensB / 10}.` },
      { title: 'Check Both Rows', text: `${top} × ${onesB} = ${row1}, and ${top} × ${tensB} = ${row2}.` },
      { title: 'Add Rows for 2 Marks', text: `${row1} + ${row2} = ${answer}.` }
    ]
  };
}

export function makeY6FdpProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    const pct = pick([10, 15, 20, 25, 35, 45, 75], rng);
    const base = pick([60, 80, 120, 160, 200, 240, 320, 400], rng);
    const answer = (pct * base) / 100;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1',
      domain: 'FDP',
      topic: 'y6_fdp',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_percent_amount',
      answer,
      promptText: `${pct}% of ${base} = ?`,
      speechText: `Find ${pct} percent of ${base}.`,
      hints: [
        { title: 'Find 10% or 25% First', text: `10% of ${base} = ${base / 10}${pct % 10 === 5 ? `, and 5% = ${base / 20}` : ''}.` },
        { title: 'Build the Percentage', text: pct === 25 || pct === 75 ? `25% is 1/4 of ${base} (${base / 4}).` : `Combine 10% and 5% chunks to make ${pct}%.` },
        { title: 'Guided Answer', text: `${pct}% of ${base} = ${answer}.` }
      ]
    };
  }

  if (rung === 'stretch') {
    if (rng() < 0.5) {
      const n1 = randInt(1, 3, rng);
      const d1 = pick([3, 4, 5], rng);
      const n2 = randInt(1, 3, rng);
      const d2 = pick([4, 5, 7], rng);
      const rawN = n1 * n2;
      const rawD = d1 * d2;
      const g = gcd(rawN, rawD);
      return {
        id: uid(rng),
        year: 'year6',
        paper: 'Paper 1',
        domain: 'FDP',
        topic: 'y6_fdp',
        rung,
        kind: 'fraction-pair',
        patternTag: 'y6_frac_mult',
        num: rawN / g,
        den: rawD / g,
        answer: `${rawN / g}/${rawD / g}`,
        promptText: `${n1}/${d1} × ${n2}/${d2} = ? / ?`,
        speechText: `Multiply ${n1} over ${d1} by ${n2} over ${d2}. Give your answer in simplest form.`,
        hints: [
          { title: 'Multiply Across', text: `Multiply top × top (${n1} × ${n2}) and bottom × bottom (${d1} × ${d2}).` },
          { title: 'Simplify if Possible', text: `Raw fraction is ${rawN}/${rawD}. Divide top and bottom by ${g}.` },
          { title: 'Guided Answer', text: `${rawN / g}/${rawD / g}.` }
        ]
      };
    }

    // Divide fraction by whole number
    const num = pick([2, 3, 4, 5], rng);
    const den = pick([3, 5, 7], rng);
    const div = pick([2, 3, 4], rng);
    const rawN = num;
    const rawD = den * div;
    const g = gcd(rawN, rawD);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1',
      domain: 'FDP',
      topic: 'y6_fdp',
      rung,
      kind: 'fraction-pair',
      patternTag: 'y6_frac_div',
      num: rawN / g,
      den: rawD / g,
      answer: `${rawN / g}/${rawD / g}`,
      promptText: `${num}/${den} ÷ ${div} = ? / ?`,
      speechText: `Divide ${num} over ${den} by ${div}.`,
      hints: [
        { title: 'Multiply the Denominator', text: `Dividing a fraction by ${div} splits each piece into ${div} smaller parts (${den} × ${div}).` },
        { title: 'Check Simplifying', text: `Raw result is ${rawN}/${rawD}${g > 1 ? `, simplify by ÷ ${g}` : ''}.` },
        { title: 'Guided Answer', text: `${rawN / g}/${rawD / g}.` }
      ]
    };
  }

  // Core: Unlike denominators add/sub
  const pairs = [
    [3, 4, 2, 5],
    [2, 3, 1, 4],
    [4, 5, 1, 3],
    [5, 6, 1, 4],
    [3, 5, 1, 2],
    [5, 8, 1, 4],
    [7, 8, 1, 3],
    [3, 4, 1, 6],
    [4, 7, 1, 2],
    [5, 6, 2, 9],
    [7, 10, 1, 4],
    [3, 8, 1, 5],
    [5, 9, 1, 3],
    [2, 5, 1, 6],
    [3, 7, 1, 4],
    [5, 12, 1, 3]
  ];
  const [n1, d1, n2, d2] = pick(pairs, rng);
  const isSub = n1 / d1 > n2 / d2 && rng() < 0.5;
  const cd = (d1 * d2) / gcd(d1, d2);
  const a1 = n1 * (cd / d1);
  const a2 = n2 * (cd / d2);
  const resN = isSub ? a1 - a2 : a1 + a2;
  const g = gcd(resN, cd);
  const simpN = resN / g;
  const simpD = cd / g;
  const op = isSub ? '−' : '+';

  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Paper 1',
    domain: 'FDP',
    topic: 'y6_fdp',
    rung,
    kind: 'fraction-pair',
    patternTag: 'y6_frac_unlike',
    num: simpN,
    den: simpD,
    answer: `${simpN}/${simpD}`,
    promptText: `${n1}/${d1} ${op} ${n2}/${d2} = ? / ?`,
    speechText: `${n1} over ${d1} ${isSub ? 'minus' : 'plus'} ${n2} over ${d2}.`,
    hints: [
      { title: 'Find Common Denominator', text: `Use ${cd} as the common denominator for ${d1} and ${d2}.` },
      { title: 'Convert Both Fractions', text: `${n1}/${d1} = ${a1}/${cd} and ${n2}/${d2} = ${a2}/${cd}. Now ${isSub ? 'subtract' : 'add'} tops.` },
      { title: 'Guided Answer', text: `${resN}/${cd}${g > 1 ? ` simplifies to ${simpN}/${simpD}` : ''}.` }
    ]
  };
}

export function makeY6BidmasProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    if (rng() < 0.5) {
      const start = -randInt(4, 15, rng);
      const jump = randInt(10, 26, rng);
      const end = start + jump;
      return {
        id: uid(rng),
        year: 'year6',
        paper: 'Paper 1',
        domain: 'Number',
        topic: 'y6_bidmas',
        rung,
        kind: 'y6-numeric',
        patternTag: 'y6_negatives',
        answer: jump,
        promptText: `Difference between ${start} and ${end}`,
        speechText: `What is the temperature rise from minus ${Math.abs(start)} to ${end}?`,
        hints: [
          { title: 'Bridge Through Zero', text: `Count from ${start} up to 0 (${Math.abs(start)} steps), then from 0 up to ${end}.` },
          { title: 'Add Both Jumps', text: `${Math.abs(start)} + ${end}.` },
          { title: 'Guided Answer', text: `The interval across zero is ${jump}.` }
        ]
      };
    }
    const base = randInt(124560, 894510, rng);
    const place = pick([1000, 10000], rng);
    const answer = Math.round(base / place) * place;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1',
      domain: 'Number',
      topic: 'y6_bidmas',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_rounding',
      answer,
      promptText: `Round ${base.toLocaleString('en-GB')} to nearest ${place.toLocaleString('en-GB')}`,
      speechText: `Round ${base} to the nearest ${place}.`,
      hints: [
        { title: 'Check the Deciding Digit', text: `Look at the digit right after the ${place.toLocaleString('en-GB')}s place.` },
        { title: '5 or More Rounds Up', text: `If that digit is 5–9, round up; if 0–4, keep the ${place.toLocaleString('en-GB')}s digit the same and zero the rest.` },
        { title: 'Guided Answer', text: `${answer.toLocaleString('en-GB')}.` }
      ]
    };
  }

  if (rung === 'stretch') {
    const a = randInt(3, 7, rng);
    const b = randInt(2, 5, rng);
    const c = randInt(6, 12, rng);
    const d = randInt(2, 5, rng);
    const answer = a * a + b * (c - d);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1',
      domain: 'Number',
      topic: 'y6_bidmas',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_bidmas_indices',
      answer,
      promptText: `${a}² + ${b} × (${c} − ${d}) = ?`,
      speechText: `${a} squared plus ${b} times open bracket ${c} minus ${d} close bracket.`,
      hints: [
        { title: 'Brackets & Indices First', text: `Evaluate (${c} − ${d}) = ${c - d} and ${a}² = ${a * a} before multiplying or adding.` },
        { title: 'Multiply Before Add', text: `Compute ${b} × ${c - d} = ${b * (c - d)}, then add ${a * a}.` },
        { title: 'Guided Answer', text: `${a * a} + ${b * (c - d)} = ${answer}.` }
      ]
    };
  }

  const x = randInt(4, 15, rng);
  const y = randInt(2, 9, rng);
  const z = randInt(3, 8, rng);
  const answer = x + y * z;
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Paper 1',
    domain: 'Number',
    topic: 'y6_bidmas',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_bidmas_core',
    answer,
    promptText: `${x} + ${y} × ${z} = ?`,
    speechText: `${x} plus ${y} times ${z}.`,
    hints: [
      { title: 'BIDMAS Rule', text: `Do NOT work left-to-right! Multiplication comes before Addition.` },
      { title: 'Multiply First', text: `Calculate ${y} × ${z} = ${y * z}, then add ${x}.` },
      { title: 'Guided Answer', text: `${x} + ${y * z} = ${answer}.` }
    ]
  };
}

export function generateYear6Problem(topicId, rung = 'core', rng = Math.random, patternTag = null) {
  switch (topicId) {
    case 'y6_written': return makeY6WrittenProblem(rung, rng);
    case 'y6_fdp': return makeY6FdpProblem(rung, rng);
    case 'y6_bidmas': return makeY6BidmasProblem(rung, rng);
    case 'y6_ratio': return makeY6RatioProblem(rung, rng);
    case 'y6_algebra': return makeY6AlgebraProblem(rung, rng);
    case 'y6_geometry': return makeY6GeometryProblem(rung, rng);
    case 'y6_stats': return makeY6StatsProblem(rung, rng);
    case 'y6_factors_decimals': {
      if (patternTag === 'y6_primes_factors') return makeY6PrimesFactorsProblem(rung, rng);
      if (patternTag === 'y6_decimals_3dp') return makeY6Decimals3dpProblem(rung, rng);
      if (patternTag === 'y6_fdp_equiv') return makeY6FdpEquivProblem(rung, rng);
      return rung === 'warmup' ? makeY6PrimesFactorsProblem(rung, rng)
        : rung === 'stretch' ? makeY6FdpEquivProblem(rung, rng)
        : makeY6Decimals3dpProblem(rung, rng);
    }
    case 'y6_ratio_imperial': {
      if (patternTag === 'y6_miles_km') return makeY6MilesKmProblem(rung, rng);
      if (patternTag === 'y6_scale_factor') return makeY6ScaleFactorProblem(rung, rng);
      if (patternTag === 'y6_parallelogram') return makeY6ParallelogramProblem(rung, rng);
      return rung === 'warmup' ? makeY6MilesKmProblem(rung, rng)
        : rung === 'stretch' ? makeY6ParallelogramProblem(rung, rng)
        : makeY6ScaleFactorProblem(rung, rng);
    }
    case 'y6_circles_nets_angles': {
      if (patternTag === 'y6_circles') return makeY6CirclesProblem(rung, rng);
      if (patternTag === 'y6_angles_extra') return makeY6AnglesExtraProblem(rung, rng);
      if (patternTag === 'y6_nets_3d') return makeY6NetsProblem(rung, rng);
      return rung === 'warmup' ? makeY6CirclesProblem(rung, rng)
        : rung === 'stretch' ? makeY6NetsProblem(rung, rng)
        : makeY6AnglesExtraProblem(rung, rng);
    }
    case 'y6_bridge_y45': {
      if (patternTag === 'y6_bridge_decimals') return makeBridgeDecimalProblem('year6', rung, rng);
      if (patternTag === 'y6_bridge_mtc') return makeBridgeMtcProblem('year6', rung, rng);
      return rung === 'core' ? makeBridgeDecimalProblem('year6', rung, rng) : makeBridgeMtcProblem('year6', rung, rng);
    }
    default: return makeY6WrittenProblem(rung, rng);
  }
}
