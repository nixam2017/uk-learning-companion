/**
 * Sprint 06 — Year 6 (Upper KS2 SATs) Statutory Maths Gap Generators:
 *  - Primes, common factors & common multiples (HCF/LCM)
 *  - Decimals up to 3 d.p. (+/− decimals, ×/÷ by 10/100/1000, thousandths place value)
 *  - FDP equivalence conversions (fractions <-> decimals <-> percentages)
 *  - Ratio scale factors & similar shapes
 *  - Metric <-> imperial conversions (5 miles ≈ 8 km)
 *  - Area of parallelograms (base × perpendicular height)
 *  - Parts of a circle (radius, diameter, circumference & d = 2r)
 *  - Vertically opposite angles & angles around a point (360°)
 *  - Nets of 3D shapes
 */

import {
  renderCirclePartsSVG,
  renderExtraAngleSVG,
  renderParallelogramSVG,
  render3DNetSVG,
  renderScalePairSVG
} from './widgets_extra.js';

function randInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}
function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}
function uid(rng = Math.random) {
  return 'y6x_' + Math.floor(rng() * 1e9).toString(36);
}
function shuffle(arr, rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { [x, y] = [y, x % y]; }
  return x;
}
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

const PRIMES_TO_100 = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const COMPOSITES_TRICKY = [9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 63, 65, 69, 77, 81, 87, 91, 93, 99];

const FDP_TABLE = [
  { f: '1/2', d: '0.5', p: '50%' },
  { f: '1/4', d: '0.25', p: '25%' },
  { f: '3/4', d: '0.75', p: '75%' },
  { f: '1/5', d: '0.2', p: '20%' },
  { f: '2/5', d: '0.4', p: '40%' },
  { f: '3/5', d: '0.6', p: '60%' },
  { f: '4/5', d: '0.8', p: '80%' },
  { f: '1/8', d: '0.125', p: '12.5%' },
  { f: '3/8', d: '0.375', p: '37.5%' },
  { f: '5/8', d: '0.625', p: '62.5%' },
  { f: '7/8', d: '0.875', p: '87.5%' },
  { f: '1/10', d: '0.1', p: '10%' },
  { f: '3/10', d: '0.3', p: '30%' },
  { f: '7/10', d: '0.7', p: '70%' },
  { f: '9/10', d: '0.9', p: '90%' },
  { f: '1/20', d: '0.05', p: '5%' },
  { f: '3/20', d: '0.15', p: '15%' },
  { f: '1/40', d: '0.025', p: '2.5%' },
  { f: '1/25', d: '0.04', p: '4%' },
  { f: '7/25', d: '0.28', p: '28%' }
];

const NET_CATALOG = [
  { id: 'cube', name: 'Cube', clue: '6 identical square faces', q: 'Which 3D shape folds up from this cross-shaped net?' },
  { id: 'cube_t', name: 'Cube', clue: '6 identical square faces in a T layout', q: 'Which 3D shape folds up from this T-shaped net?' },
  { id: 'cube_z', name: 'Cube', clue: '6 identical square faces in a stepped layout', q: 'Which 3D shape folds up from this stepped net?' },
  { id: 'cuboid', name: 'Cuboid', clue: '6 rectangular faces in 3 matching opposite pairs', q: 'Which 3D shape folds up from these 6 rectangular faces?' },
  { id: 'cylinder', name: 'Cylinder', clue: '2 circular ends joined by 1 curved rectangle', q: 'Which 3D shape folds up from 2 circles and 1 rectangle?' },
  { id: 'cone', name: 'Cone', clue: '1 circular base and 1 curved sector face', q: 'Which 3D shape folds up from a circle and a sector?' },
  { id: 'square_pyramid', name: 'Square-based pyramid', clue: '1 square base + 4 triangular faces', q: 'Which 3D shape folds up from 1 square and 4 triangles?' },
  { id: 'tetrahedron', name: 'Triangular-based pyramid (tetrahedron)', clue: '4 triangular faces total', q: 'Which 3D shape folds up from these 4 triangles?' },
  { id: 'triangular_prism', name: 'Triangular prism', clue: '2 triangular ends + 3 rectangular faces', q: 'Which 3D shape folds up from 2 triangles and 3 rectangles?' }
];

const NET_REASONING_ITEMS = [
  { id: 'n_pent', svg: 'cuboid', q: 'A net has 2 pentagons and 5 rectangles. Which 3D shape does it make?', ans: 'Pentagonal prism', opts: ['Pentagonal prism', 'Pentagonal pyramid', 'Hexagonal prism', 'Cuboid'], clue: 'Prisms always have 2 matching end faces joined by rectangles.' },
  { id: 'n_hex', svg: 'cuboid', q: 'A net has 2 hexagons and 6 rectangles. Which 3D shape does it make?', ans: 'Hexagonal prism', opts: ['Hexagonal prism', 'Hexagonal pyramid', 'Triangular prism', 'Cube'], clue: 'Count the sides on the end shape: 6 sides = hexagon → hexagonal prism.' },
  { id: 'n_pent_pyr', svg: 'square_pyramid', q: 'A net has 1 pentagon base and 5 triangles. Which 3D shape does it make?', ans: 'Pentagonal pyramid', opts: ['Pentagonal pyramid', 'Pentagonal prism', 'Square-based pyramid', 'Cone'], clue: 'Pyramids have 1 polygon base and triangles meeting at a single apex.' },
  { id: 'n_faces_tri', svg: 'triangular_prism', q: 'How many total faces appear in the flat net of a triangular prism?', ans: '5', opts: ['4', '5', '6', '8'], clue: '2 triangular ends + 3 rectangular sides = 5 faces.' },
  { id: 'n_faces_sqp', svg: 'square_pyramid', q: 'How many total faces appear in the flat net of a square-based pyramid?', ans: '5', opts: ['4', '5', '6', '9'], clue: '1 square base + 4 triangular faces = 5 faces.' },
  { id: 'n_faces_cube', svg: 'cube', q: 'How many square faces must ANY valid net of a cube contain?', ans: '6', opts: ['4', '5', '6', '8'], clue: 'Top, bottom, front, back, left and right = 6 faces.' },
  { id: 'n_faces_cyl', svg: 'cylinder', q: 'How many circular faces appear in the net of a cylinder?', ans: '2', opts: ['1', '2', '3', '4'], clue: 'A cylinder has a flat circular top and bottom plus 1 curved surface.' },
  { id: 'n_faces_hex', svg: 'triangular_prism', q: 'How many rectangular faces link the two ends of a hexagonal prism?', ans: '6', opts: ['4', '5', '6', '8'], clue: 'One rectangle attaches to each edge of the 6-sided hexagon.' }
];

export function makeY6PrimesFactorsProblem(rung = 'core', rng = Math.random) {
  const mode = pick(['prime_pick', 'hcf', 'lcm'], rng);

  if (mode === 'prime_pick') {
    const p = pick(PRIMES_TO_100, rng);
    const comps = shuffle(COMPOSITES_TRICKY, rng).slice(0, 3);
    const options = shuffle([p, ...comps], rng).map(n => ({ id: String(n), label: String(n) }));
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1: Arithmetic',
      domain: 'Number',
      topic: 'y6_factors_decimals',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y6_primes_factors',
      answer: String(p),
      options,
      promptText: 'Which of these numbers is a PRIME number?',
      speechText: 'Which of these numbers is prime?',
      hints: [
        { title: 'Prime Definition', text: 'A prime number has EXACTLY two factors: 1 and itself (1 is NOT prime!).' },
        { title: 'Eliminate Composites', text: 'Test whether each odd number divides cleanly by 3, 5 or 7 (check digit sum for ÷ 3!).' },
        { title: 'Guided Answer', text: `${p} is prime — the other three numbers can each be divided by a smaller factor.` }
      ]
    };
  }

  if (mode === 'hcf') {
    const pairs = [
      [12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [14, 21],
      [15, 25], [24, 32], [28, 42], [18, 30], [30, 45], [36, 48],
      [21, 35], [16, 40], [27, 45], [20, 36], [12, 30], [32, 48]
    ];
    const [a, b] = pick(pairs, rng);
    const ans = gcd(a, b);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1: Arithmetic',
      domain: 'Number',
      topic: 'y6_factors_decimals',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_primes_factors',
      answer: ans,
      promptText: `What is the Highest Common Factor (HCF) of ${a} and ${b}?`,
      speechText: `Find the highest common factor of ${a} and ${b}.`,
      hints: [
        { title: 'List Factor Pairs', text: `Write down the factor pairs of ${a} and the factor pairs of ${b}.` },
        { title: 'Find Shared Factors', text: `Circle every factor that appears in BOTH lists, then pick the biggest one.` },
        { title: 'Guided Answer', text: `The highest common factor of ${a} and ${b} is ${ans}.` }
      ]
    };
  }

  const pairs = [
    [4, 6], [6, 8], [4, 10], [6, 9], [6, 10], [8, 12],
    [5, 8], [3, 8], [4, 9], [6, 15], [8, 10], [9, 12],
    [5, 12], [7, 4], [6, 14], [10, 15], [12, 16], [12, 18]
  ];
  const [a, b] = pick(pairs, rng);
  const ans = lcm(a, b);
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'Number',
    topic: 'y6_factors_decimals',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_primes_factors',
    answer: ans,
    promptText: `What is the Lowest Common Multiple (LCM) of ${a} and ${b}?`,
    speechText: `Find the lowest common multiple of ${a} and ${b}.`,
    hints: [
      { title: 'Skip-Count Multiples', text: `List the times table multiples of ${Math.max(a, b)} until you hit one divisible by ${Math.min(a, b)}.` },
      { title: 'First Shared Value', text: `Try ${Math.max(a, b)}, ${Math.max(a, b) * 2}, ${Math.max(a, b) * 3}… and check ÷ ${Math.min(a, b)}.` },
      { title: 'Guided Answer', text: `The lowest common multiple of ${a} and ${b} is ${ans}.` }
    ]
  };
}

export function makeY6Decimals3dpProblem(rung = 'core', rng = Math.random) {
  const mode = pick(['shift', 'add_sub', 'place_val'], rng);

  if (mode === 'shift') {
    const baseInt = randInt(12, 489, rng);
    const dec = pick([10, 100, 1000], rng);
    const num = Number((baseInt / 100).toFixed(2));
    const isMult = rng() < 0.52;
    const rawAns = isMult ? num * dec : num / dec;
    const ans = Number(rawAns.toFixed(6));
    const ansStr = String(ans);
    const places = dec === 10 ? 1 : dec === 100 ? 2 : 3;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1: Arithmetic',
      domain: 'Number',
      topic: 'y6_factors_decimals',
      rung,
      kind: 'y6-numeric',
      allowDecimal: true,
      patternTag: 'y6_decimals_3dp',
      answer: ans,
      promptText: `${num} ${isMult ? '×' : '÷'} ${dec} = ?`,
      speechText: `${num} ${isMult ? 'times' : 'divided by'} ${dec}.`,
      hints: [
        { title: 'Count the Zeros', text: `${dec} has ${places} zero${places === 1 ? '' : 's'}, so shift every digit ${places} place${places === 1 ? '' : 's'}!` },
        { title: 'Which Direction?', text: isMult ? 'Multiplying makes digits shift LEFT (value gets bigger).' : 'Dividing makes digits shift RIGHT (value gets smaller).' },
        { title: 'Guided Answer', text: `${num} ${isMult ? '×' : '÷'} ${dec} = ${ansStr}.` }
      ]
    };
  }

  if (mode === 'place_val') {
    const ones = randInt(1, 9, rng);
    const d1 = randInt(1, 9, rng);
    let d2 = randInt(0, 9, rng);
    if (d2 === d1) d2 = (d2 + 1) % 10;
    let d3 = randInt(1, 9, rng);
    while (d3 === d1 || d3 === d2) d3 = (d3 + 1) % 9 + 1;
    const numStr = `${ones}.${d1}${d2}${d3}`;
    const col = pick([
      { digit: d1, name: 'tenths', val: `${d1}/10 (0.${d1})` },
      { digit: d2, name: 'hundredths', val: `${d2}/100 (0.0${d2})` },
      { digit: d3, name: 'thousandths', val: `${d3}/1000 (0.00${d3})` }
    ], rng);
    const allOpts = [
      `${col.digit}/10 (0.${col.digit})`,
      `${col.digit}/100 (0.0${col.digit})`,
      `${col.digit}/1000 (0.00${col.digit})`,
      `${col.digit} ones`
    ];
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Paper 1: Arithmetic',
      domain: 'Number',
      topic: 'y6_factors_decimals',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y6_decimals_3dp',
      answer: col.val,
      options: shuffle(allOpts.map(l => ({ id: l, label: l })), rng),
      promptText: `In the number ${numStr}, what is the value of the digit ${col.digit}?`,
      speechText: `In ${numStr}, what is the value of the digit ${col.digit}?`,
      hints: [
        { title: 'Columns After the Point', text: '1st = tenths (0.1), 2nd = hundredths (0.01), 3rd = thousandths (0.001).' },
        { title: 'Count Across', text: `Find where digit ${col.digit} sits after the decimal point in ${numStr}.` },
        { title: 'Guided Answer', text: `${col.digit} is in the ${col.name} column, worth ${col.val}.` }
      ]
    };
  }

  const aMilli = randInt(1250, 9850, rng);
  const bMilli = randInt(350, aMilli - 250, rng);
  const isAdd = rng() < 0.5;
  const ansMilli = isAdd ? aMilli + bMilli : aMilli - bMilli;
  const fmt = m => (m / 1000).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
  const aStr = (aMilli / 1000).toFixed(3);
  const bStr = (bMilli / 1000).toFixed(randInt(1, 3, rng));
  const bExact = Number(bStr);
  const exactAns = Number((isAdd ? aMilli / 1000 + bExact : aMilli / 1000 - bExact).toFixed(3));
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'Number',
    topic: 'y6_factors_decimals',
    rung,
    kind: 'y6-numeric',
    allowDecimal: true,
    patternTag: 'y6_decimals_3dp',
    answer: exactAns,
    promptText: `${aStr} ${isAdd ? '+' : '−'} ${bStr} = ?`,
    speechText: `${aStr} ${isAdd ? 'plus' : 'minus'} ${bStr}.`,
    hints: [
      { title: 'Line Up Decimal Points!', text: 'Write both numbers in columns with the decimal points stacked directly above each other.' },
      { title: 'Pad With Trailing Zeros', text: `Write ${bStr} as ${bExact.toFixed(3)} so both numbers have 3 decimal places before ${isAdd ? 'adding' : 'subtracting'}.` },
      { title: 'Guided Answer', text: `${aStr} ${isAdd ? '+' : '−'} ${bExact.toFixed(3)} = ${exactAns}.` }
    ]
  };
}

export function makeY6FdpEquivProblem(rung = 'core', rng = Math.random) {
  const row = pick(FDP_TABLE, rng);
  const mode = pick(['f_to_d', 'f_to_p', 'd_to_f', 'p_to_f'], rng);
  let prompt, answer, field, h2;
  if (mode === 'f_to_d') {
    prompt = `Which decimal is equivalent to ${row.f}?`;
    answer = row.d; field = 'd';
    h2 = 'Divide the numerator by the denominator (or scale the denominator to 10, 100 or 1000).';
  } else if (mode === 'f_to_p') {
    prompt = `Which percentage is equivalent to ${row.f}?`;
    answer = row.p; field = 'p';
    h2 = 'Convert to a decimal first, then multiply by 100 to get the percentage.';
  } else if (mode === 'd_to_f') {
    prompt = `Which fraction in simplest form equals ${row.d}?`;
    answer = row.f; field = 'f';
    h2 = 'Read the decimal place value as a fraction out of 10, 100 or 1000, then simplify.';
  } else {
    prompt = `Which fraction in simplest form equals ${row.p}?`;
    answer = row.f; field = 'f';
    h2 = 'Percent means "out of 100" — write over 100 and simplify by common factors.';
  }
  const distractors = shuffle(FDP_TABLE.filter(r => r[field] !== answer).map(r => r[field]), rng).slice(0, 3);
  const options = shuffle([answer, ...distractors].map(l => ({ id: l, label: l })), rng);
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Paper 1: Arithmetic',
    domain: 'FDP',
    topic: 'y6_factors_decimals',
    rung,
    kind: 'choice-mcq',
    patternTag: 'y6_fdp_equiv',
    answer,
    options,
    promptText: prompt,
    speechText: prompt,
    hints: [
      { title: 'Benchmark Anchor', text: 'Key SATs anchors: 1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, 1/8 = 0.125 = 12.5%, 1/5 = 0.2 = 20%.' },
      { title: 'Conversion Step', text: h2 },
      { title: 'Guided Answer', text: `${row.f} = ${row.d} = ${row.p}.` }
    ]
  };
}

export function makeY6MilesKmProblem(rung = 'core', rng = Math.random) {
  const groups = randInt(2, 18, rng);
  const toKm = rng() < 0.55;
  const miles = groups * 5;
  const km = groups * 8;
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Measurement',
    topic: 'y6_ratio_imperial',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_miles_km',
    unitLabel: toKm ? 'km' : 'miles',
    answer: toKm ? km : miles,
    promptText: toKm
      ? `Use 5 miles ≈ 8 km. About how many km is ${miles} miles?`
      : `Use 5 miles ≈ 8 km. About how many miles is ${km} km?`,
    speechText: toKm
      ? `Using 5 miles is approximately 8 kilometres, convert ${miles} miles to kilometres.`
      : `Using 5 miles is approximately 8 kilometres, convert ${km} kilometres to miles.`,
    hints: [
      { title: 'Key SATs Fact', text: 'Remember: 5 miles ≈ 8 kilometres (a ratio of 5 : 8).' },
      { title: 'Find the Multiplier', text: toKm ? `${miles} ÷ 5 = ${groups} groups, so multiply ${groups} × 8.` : `${km} ÷ 8 = ${groups} groups, so multiply ${groups} × 5.` },
      { title: 'Guided Answer', text: `${miles} miles ≈ ${km} km.` }
    ]
  };
}

export function makeY6ScaleFactorProblem(rung = 'core', rng = Math.random) {
  const w1 = randInt(3, 12, rng);
  const h1 = randInt(2, 8, rng);
  const sf = pick([2, 3, 4, 5], rng);
  const ans = w1 * sf;
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Ratio',
    topic: 'y6_ratio_imperial',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_scale_factor',
    svgHTML: renderScalePairSVG(w1, h1, sf),
    unitLabel: 'cm',
    answer: ans,
    promptText: `The large rectangle is enlarged by scale factor ${sf}. Find the missing base length:`,
    speechText: `The large rectangle is enlarged by scale factor ${sf}. What is the missing base length in centimetres?`,
    hints: [
      { title: 'Multiply Every Side', text: 'A scale factor multiplies every length by the same number (do NOT add!).' },
      { title: 'Check the Matching Height', text: `${h1} × ${sf} = ${h1 * sf}, confirming scale factor ${sf}. Now do ${w1} × ${sf}.` },
      { title: 'Guided Answer', text: `${w1} cm × ${sf} = ${ans} cm.` }
    ]
  };
}

export function makeY6ParallelogramProblem(rung = 'core', rng = Math.random) {
  const base = randInt(5, 16, rng);
  const height = randInt(4, 12, rng);
  const slant = height + randInt(1, 4, rng);
  const ans = base * height;
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Measurement',
    topic: 'y6_ratio_imperial',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_parallelogram',
    svgHTML: renderParallelogramSVG(base, height, slant),
    unitLabel: 'cm²',
    answer: ans,
    promptText: `Find the area of this parallelogram (watch out for the slanted side!):`,
    speechText: `Find the area of the parallelogram in square centimetres.`,
    hints: [
      { title: 'Formula Reminder', text: 'Area of a parallelogram = base × PERPENDICULAR height (the straight-up right-angle line, NOT the slanted edge!).' },
      { title: 'Pick the Right Two Numbers', text: `Use base = ${base} cm and perpendicular height = ${height} cm (ignore the ${slant} cm slant).` },
      { title: 'Guided Answer', text: `${base} × ${height} = ${ans} cm².` }
    ]
  };
}

export function makeY6CirclesProblem(rung = 'core', rng = Math.random) {
  if (rng() < 0.45) {
    const part = pick([
      { id: 'radius', label: 'Radius', desc: 'from the centre to the edge' },
      { id: 'diameter', label: 'Diameter', desc: 'straight across through the centre' },
      { id: 'circumference', label: 'Circumference', desc: 'all the way around the outside edge' }
    ], rng);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3: Reasoning',
      domain: 'Geometry',
      topic: 'y6_circles_nets_angles',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y6_circles',
      svgHTML: renderCirclePartsSVG(part.id),
      answer: part.id,
      options: shuffle([
        { id: 'radius', label: 'Radius' },
        { id: 'diameter', label: 'Diameter' },
        { id: 'circumference', label: 'Circumference' }
      ], rng),
      promptText: 'Which part of the circle is highlighted in colour?',
      speechText: 'Name the highlighted part of the circle.',
      hints: [
        { title: 'Spot Where It Goes', text: 'Does it go halfway (centre to edge), all the way across the middle, or around the rim?' },
        { title: 'Key Word Clue', text: 'Radius = halfway · Diameter = double radius across the centre · Circumference = perimeter.' },
        { title: 'Guided Answer', text: `The highlighted part is the ${part.label} (${part.desc}).` }
      ]
    };
  }

  const r = randInt(3, 35, rng);
  const d = r * 2;
  const findD = rng() < 0.5;
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Geometry',
    topic: 'y6_circles_nets_angles',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_circles',
    svgHTML: renderCirclePartsSVG(findD ? 'radius' : 'diameter'),
    unitLabel: 'cm',
    answer: findD ? d : r,
    promptText: findD
      ? `A circle has a radius of ${r} cm. What is its diameter?`
      : `A circle has a diameter of ${d} cm. What is its radius?`,
    speechText: findD
      ? `A circle has radius ${r} centimetres. What is its diameter?`
      : `A circle has diameter ${d} centimetres. What is its radius?`,
    hints: [
      { title: 'Diameter = 2 × Radius', text: 'The diameter crosses the full width through the centre, so it is always double the radius.' },
      { title: 'Double or Halve?', text: findD ? `Double ${r} cm.` : `Halve ${d} cm.` },
      { title: 'Guided Answer', text: findD ? `${r} × 2 = ${d} cm.` : `${d} ÷ 2 = ${r} cm.` }
    ]
  };
}

export function makeY6AnglesExtraProblem(rung = 'core', rng = Math.random) {
  const isOpp = rng() < 0.48;
  if (isOpp) {
    const g = randInt(28, 152, rng);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3: Reasoning',
      domain: 'Geometry',
      topic: 'y6_circles_nets_angles',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_angles_extra',
      svgHTML: renderExtraAngleSVG('opposite', [g]),
      unitLabel: '°',
      answer: g,
      promptText: `Two straight lines cross. Find vertically opposite angle x°:`,
      speechText: `Two straight lines intersect. If one angle is ${g} degrees, what is the vertically opposite angle x?`,
      hints: [
        { title: 'Opposite Angles Match', text: 'Whenever two straight lines cross like an X, opposite angles are EQUAL.' },
        { title: 'No Subtraction Needed!', text: `x° sits directly opposite ${g}°.` },
        { title: 'Guided Answer', text: `x = ${g}° because vertically opposite angles are equal.` }
      ]
    };
  }

  const a = randInt(70, 165, rng);
  const b = randInt(60, Math.min(155, 290 - a), rng);
  const ans = 360 - (a + b);
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Geometry',
    topic: 'y6_circles_nets_angles',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_angles_extra',
    svgHTML: renderExtraAngleSVG('point', [a, b]),
    unitLabel: '°',
    answer: ans,
    promptText: `Angles around a point add to 360°. Find missing angle x°:`,
    speechText: `Angles around a point total 360 degrees. Find x given ${a} and ${b} degrees.`,
    hints: [
      { title: 'Full Turn Rule', text: 'All angles meeting at a single point make a full circle: 360°.' },
      { title: 'Add Known Angles First', text: `${a}° + ${b}° = ${a + b}°. Now subtract from 360°.` },
      { title: 'Guided Answer', text: `360° − ${a + b}° = ${ans}°.` }
    ]
  };
}

export function makeY6NetsProblem(rung = 'core', rng = Math.random) {
  if (rng() < 0.45) {
    const r = pick(NET_REASONING_ITEMS, rng);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3: Reasoning',
      domain: 'Geometry',
      topic: 'y6_circles_nets_angles',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y6_nets_3d',
      answer: r.ans,
      options: shuffle(r.opts.map(l => ({ id: l, label: l })), rng),
      promptText: r.q,
      speechText: r.q,
      hints: [
        { title: 'Picture It Folding', text: 'Match every polygon in the net to a face on the finished 3D shape.' },
        { title: 'Face Rule', text: r.clue },
        { title: 'Guided Answer', text: `The answer is ${r.ans}.` }
      ]
    };
  }

  const net = pick(NET_CATALOG, rng);
  const uniqueNames = [...new Set(NET_CATALOG.map(n => n.name))];
  const others = shuffle(uniqueNames.filter(n => n !== net.name), rng).slice(0, 3);
  const options = shuffle([net.name, ...others], rng).map(n => ({ id: n, label: n }));
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3: Reasoning',
    domain: 'Geometry',
    topic: 'y6_circles_nets_angles',
    rung,
    kind: 'choice-mcq',
    patternTag: 'y6_nets_3d',
    svgHTML: render3DNetSVG(net.id),
    answer: net.name,
    options,
    promptText: net.q,
    speechText: net.q,
    hints: [
      { title: 'Count & Shape of Faces', text: 'Count how many faces there are and check whether they are squares, rectangles, circles or triangles.' },
      { title: 'Face Clue', text: `This net shows ${net.clue}.` },
      { title: 'Guided Answer', text: `It folds into a ${net.name}.` }
    ]
  };
}
