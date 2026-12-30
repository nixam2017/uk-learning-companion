/**
 * Sprint 05 — Year 3 (Lower KS2) Statutory Maths Gap Generators:
 *  - Roman numerals (I–XII clock faces & I–C conversions)
 *  - 24-hour clock, AM/PM, time durations & calendar facts
 *  - Money change (£1, £2, £5, £10) & £/p conversions
 *  - Pictograms & Tally tables (with scaled SVG tables)
 *  - Tenths (bar model, fraction <-> decimal 0.1–0.9 bridge)
 *  - 3D shape properties (faces, edges, vertices)
 *  - Horizontal & vertical lines
 */

import {
  renderRomanClockSVG,
  renderPictogramHTML,
  renderTallyTableHTML,
  renderTenthsBarSVG,
  renderHVLineSVG,
  render3DShapeSVG
} from './widgets_extra.js';

function randInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}
function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}
function uid(rng = Math.random) {
  return 'y3x_' + Math.floor(rng() * 1e9).toString(36);
}
function shuffle(arr, rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function toRoman(num) {
  const pairs = [
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];
  let n = num;
  let res = '';
  for (const [val, sym] of pairs) {
    while (n >= val) { res += sym; n -= val; }
  }
  return res;
}

const THREE_D_SHAPES = [
  { id: 'cube', name: 'Cube', faces: 6, edges: 12, vertices: 8 },
  { id: 'cuboid', name: 'Cuboid', faces: 6, edges: 12, vertices: 8 },
  { id: 'cylinder', name: 'Cylinder', faces: 3, edges: 2, vertices: 0 },
  { id: 'cone', name: 'Cone', faces: 2, edges: 1, vertices: 1 },
  { id: 'square_pyramid', name: 'Square-based pyramid', faces: 5, edges: 8, vertices: 5 },
  { id: 'triangular_prism', name: 'Triangular prism', faces: 5, edges: 9, vertices: 6 },
  { id: 'sphere', name: 'Sphere', faces: 1, edges: 0, vertices: 0 }
];

const CALENDAR_ITEMS = [
  { q: 'How many days are in a normal (non-leap) year?', a: 365, opts: ['360', '364', '365', '366'], h2: 'A leap year adds 1 extra day in February (366), so a normal year has 1 fewer.' },
  { q: 'How many days are in a leap year?', a: 366, opts: ['364', '365', '366', '367'], h2: 'February has 29 days instead of 28 in a leap year.' },
  { q: 'How many days are in February in a non-leap year?', a: 28, opts: ['28', '29', '30', '31'], h2: 'Remember: "30 days has September, April, June and November…"' },
  { q: 'How many days are in February in a leap year?', a: 29, opts: ['28', '29', '30', '31'], h2: 'A leap year gives February one extra day.' },
  { q: 'How many days are in April?', a: 30, opts: ['28', '29', '30', '31'], h2: 'September, April, June and November each have 30 days.' },
  { q: 'How many days are in June?', a: 30, opts: ['28', '29', '30', '31'], h2: 'September, April, June and November each have 30 days.' },
  { q: 'How many days are in September?', a: 30, opts: ['28', '29', '30', '31'], h2: 'September, April, June and November each have 30 days.' },
  { q: 'How many days are in November?', a: 30, opts: ['28', '29', '30', '31'], h2: 'September, April, June and November each have 30 days.' },
  { q: 'How many days are in January?', a: 31, opts: ['28', '29', '30', '31'], h2: 'Most months (like January, March, May, July, August, October, December) have 31 days.' },
  { q: 'How many days are in July?', a: 31, opts: ['28', '29', '30', '31'], h2: 'Both July and August sit back-to-back with 31 days.' },
  { q: 'How many days are in October?', a: 31, opts: ['28', '29', '30', '31'], h2: 'Only Apr, Jun, Sep and Nov have 30 days; Feb has 28/29.' },
  { q: 'How many days are in December?', a: 31, opts: ['28', '29', '30', '31'], h2: 'Only Apr, Jun, Sep and Nov have 30 days; Feb has 28/29.' },
  { q: 'How many seconds are in 1 minute?', a: 60, opts: ['30', '60', '90', '100'], h2: 'Clocks count in groups of 60, not 100.' },
  { q: 'How many minutes are in 1 hour?', a: 60, opts: ['24', '60', '90', '100'], h2: 'A full turn of the minute hand sweeps through 60 minute ticks.' },
  { q: 'How many hours are in 1 full day?', a: 24, opts: ['12', '20', '24', '60'], h2: '12 hours of a.m. plus 12 hours of p.m. make a full day.' },
  { q: 'How many months are in 1 year?', a: 12, opts: ['10', '12', '14', '52'], h2: 'Count from January through to December.' }
];

export function makeY3RomanProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup' || rng() < 0.38) {
    const hour = randInt(1, 12, rng);
    const minute = pick([0, 15, 30, 45], rng);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Number',
      topic: 'y3_roman_tenths',
      rung,
      kind: 'analog-clock',
      patternTag: 'y3_roman_clock',
      hour,
      minute,
      answer: { hour, minute },
      promptText: `Read the Roman numeral clock (write H : MM):`,
      speechText: `Read the time on the Roman numeral clock.`,
      hints: [
        { title: 'Roman Hour Map', text: 'XII = 12, III = 3, VI = 6 and IX = 9 sit at the four compass points of the clock.' },
        { title: 'Check Both Hands', text: `The short hand points near ${toRoman(hour)} (${hour}); the long hand is on ${minute === 0 ? 'XII (00)' : minute === 15 ? 'III (15)' : minute === 30 ? 'VI (30)' : 'IX (45)'}.` },
        { title: 'Guided Answer', text: `The clock shows ${hour}:${String(minute).padStart(2, '0')}.` }
      ],
      customSvgHTML: renderRomanClockSVG(hour, minute)
    };
  }

  const maxN = rung === 'stretch' ? 100 : 20;
  const n = randInt(1, maxN, rng);
  const rom = toRoman(n);
  const toDigits = rng() < 0.55;
  if (toDigits) {
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Number',
      topic: 'y3_roman_tenths',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y3_roman_num',
      answer: n,
      promptText: `Write the Roman numeral ${rom} as a normal number:`,
      speechText: `Convert Roman numeral ${rom} to digits.`,
      hints: [
        { title: 'Symbol Values', text: 'I = 1, V = 5, X = 10, L = 50, C = 100. A smaller symbol before a bigger one means subtract!' },
        { title: 'Break It Down', text: 'Remember IV = 4, IX = 9, XL = 40 and XC = 90. Add the remaining pieces left to right.' },
        { title: 'Guided Answer', text: `${rom} equals ${n}.` }
      ]
    };
  }

  const distractors = new Set([rom]);
  const offsets = [-1, 1, 2, -2, 5, -5, 10];
  let guard = 0;
  while (distractors.size < 4 && guard < 30) {
    guard++;
    const cand = Math.max(1, Math.min(100, n + pick(offsets, rng)));
    if (cand !== n) distractors.add(toRoman(cand));
  }
  const options = shuffle([...distractors].map(r => ({ id: r, label: r })), rng);
  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Number',
    topic: 'y3_roman_tenths',
    rung,
    kind: 'choice-mcq',
    patternTag: 'y3_roman_num',
    answer: rom,
    options,
    promptText: `Which Roman numeral matches the number ${n}?`,
    speechText: `Which Roman numeral represents ${n}?`,
    hints: [
      { title: 'Build in Chunks', text: 'I = 1, V = 5, X = 10, L = 50, C = 100. Build tens first, then ones.' },
      { title: 'Watch Subtractive Pairs', text: '4 is written IV (not IIII), 9 is IX, 40 is XL and 90 is XC.' },
      { title: 'Guided Answer', text: `${n} in Roman numerals is ${rom}.` }
    ]
  };
}

export function makeY3TenthsProblem(rung = 'core', rng = Math.random) {
  const tenths = randInt(1, 9, rng);
  const mode = pick(['frac_to_dec', 'dec_to_frac', 'count_next'], rng);

  if (mode === 'count_next') {
    const start = randInt(1, 7, rng);
    const step = pick([1, 2], rng);
    const ans = Math.min(10, start + step);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'FDP',
      topic: 'y3_roman_tenths',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_tenths',
      svgHTML: renderTenthsBarSVG(start, 10),
      answer: ans === 10 ? '1 whole (10/10)' : `${ans}/10`,
      options: shuffle([
        ans === 10 ? '1 whole (10/10)' : `${ans}/10`,
        `${Math.max(1, ans - 1)}/10`,
        `${Math.min(12, ans + 1)}/10`,
        `${ans}/100`
      ], rng).filter((v, i, a) => a.indexOf(v) === i).map(l => ({ id: l, label: l })),
      promptText: `The bar shows ${start}/10. What is ${step} tenth${step === 1 ? '' : 's'} MORE?`,
      speechText: `The bar shows ${start} tenths. What is ${step} tenths more?`,
      hints: [
        { title: 'Keep Denominator 10', text: 'Counting in tenths only changes the numerator (top number).' },
        { title: 'Count Forward', text: `Start at ${start}/10 and hop forward ${step} equal box${step === 1 ? '' : 'es'}.` },
        { title: 'Guided Answer', text: `${start}/10 + ${step}/10 = ${ans}/10${ans === 10 ? ' = 1 whole' : ''}.` }
      ]
    };
  }

  const decStr = `0.${tenths}`;
  const fracStr = `${tenths}/10`;
  if (mode === 'frac_to_dec') {
    const distractors = new Set([decStr, `0.0${tenths}`, `${tenths}.0`, `0.${Math.max(1, (tenths + 1) % 10)}`]);
    while (distractors.size < 4) distractors.add(`0.${randInt(1, 9, rng)}`);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'FDP',
      topic: 'y3_roman_tenths',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_tenths',
      svgHTML: renderTenthsBarSVG(tenths, 10),
      answer: decStr,
      options: shuffle([...distractors].slice(0, 4).map(l => ({ id: l, label: l })), rng),
      promptText: `Write ${fracStr} as a decimal number:`,
      speechText: `Write ${tenths} tenths as a decimal.`,
      hints: [
        { title: 'Place Value Column', text: 'The FIRST digit right after the decimal point is the tenths column.' },
        { title: 'Zero Ones', text: `There are 0 wholes and ${tenths} tenths, so put 0 before the decimal point.` },
        { title: 'Guided Answer', text: `${fracStr} = ${decStr}.` }
      ]
    };
  }

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'FDP',
    topic: 'y3_roman_tenths',
    rung,
    kind: 'choice-mcq',
    patternTag: 'y3_tenths',
    svgHTML: renderTenthsBarSVG(tenths, 10),
    answer: fracStr,
    options: shuffle([fracStr, `${tenths}/100`, `${tenths}/5`, `${Math.max(1, 10 - tenths)}/10`], rng)
      .filter((v, i, a) => a.indexOf(v) === i)
      .map(l => ({ id: l, label: l })),
    promptText: `Which fraction matches ${decStr}?`,
    speechText: `Which fraction equals ${decStr}?`,
    hints: [
      { title: 'Check the First Decimal Place', text: 'One digit after the decimal point means tenths (denominator 10).' },
      { title: 'Count the Shaded Pieces', text: `There are ${tenths} shaded parts out of 10 equal parts.` },
      { title: 'Guided Answer', text: `${decStr} is equal to ${fracStr}.` }
    ]
  };
}

export function makeY3Time24hDurationCalendar(rung = 'core', rng = Math.random) {
  const mode = pick(['to_24h', 'from_24h', 'duration', 'calendar'], rng);

  if (mode === 'calendar') {
    const item = pick(CALENDAR_ITEMS, rng);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Measurement',
      topic: 'y3_time24_change',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_calendar',
      answer: String(item.a),
      options: shuffle(item.opts.map(o => ({ id: o, label: o })), rng),
      promptText: item.q,
      speechText: item.q,
      hints: [
        { title: 'Recall the Rhyme', text: '“30 days has September, April, June and November. All the rest have 31, except February alone…”' },
        { title: 'Key Fact', text: item.h2 },
        { title: 'Guided Answer', text: `The answer is ${item.a}.` }
      ]
    };
  }

  if (mode === 'duration') {
    const startH = randInt(8, 17, rng);
    const startM = pick([0, 10, 15, 20, 30, 40, 45], rng);
    const dur = pick([20, 25, 30, 35, 40, 45, 50, 55, 65, 75], rng);
    const totalEnd = startH * 60 + startM + dur;
    const endH = Math.floor(totalEnd / 60);
    const endM = totalEnd % 60;
    const fmt = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const toHour = 60 - startM;
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Measurement',
      topic: 'y3_time24_change',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y3_duration',
      unitLabel: 'minutes',
      answer: dur,
      promptText: `A bus leaves at ${fmt(startH, startM)} and arrives at ${fmt(endH, endM)}. How many minutes long is the journey?`,
      speechText: `A bus leaves at ${fmt(startH, startM)} and arrives at ${fmt(endH, endM)}. How many minutes is the journey?`,
      hints: [
        { title: 'Use a Time Number Line', text: 'Jump to the next whole hour first, then add the leftover minutes!' },
        { title: 'Bridge the Hour', text: startM === 0 ? `Count from ${fmt(startH, 0)} to ${fmt(endH, endM)}.` : `From ${fmt(startH, startM)} to ${fmt(startH + 1, 0)} is ${toHour} minutes. Now add the remaining minutes to ${fmt(endH, endM)}.` },
        { title: 'Guided Answer', text: `The total journey lasts ${dur} minutes.` }
      ]
    };
  }

  const h12 = randInt(1, 11, rng);
  const minute = pick([0, 5, 15, 20, 30, 40, 45, 55], rng);
  const isPM = rng() < 0.72;
  const h24 = isPM ? h12 + 12 : h12;
  const fmt24 = `${String(h24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  const fmt12 = `${h12}:${String(minute).padStart(2, '0')} ${isPM ? 'p.m.' : 'a.m.'}`;

  if (mode === 'to_24h') {
    const distractors = new Set([
      fmt24,
      `${String(h12).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      `${String((h24 + 1) % 24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      `${String(Math.max(0, h24 - 1)).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
    ]);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Measurement',
      topic: 'y3_time24_change',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_time_24h',
      answer: fmt24,
      options: shuffle([...distractors].slice(0, 4).map(l => ({ id: l, label: l })), rng),
      promptText: `Convert ${fmt12} into 24-hour clock time:`,
      speechText: `Write ${fmt12} in 24-hour time.`,
      hints: [
        { title: 'AM vs PM Rule', text: 'For p.m. times (from 1:00 p.m. to 11:59 p.m.), add 12 to the hour. Keep the minutes unchanged!' },
        { title: 'Calculate the Hour', text: isPM ? `${h12} + 12 = ${h24}.` : 'Because it is a.m., the hour stays the same with a leading zero if needed.' },
        { title: 'Guided Answer', text: `${fmt12} is written as ${fmt24}.` }
      ]
    };
  }

  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Measurement',
    topic: 'y3_time24_change',
    rung,
    kind: 'choice-mcq',
    patternTag: 'y3_time_24h',
    answer: fmt12,
    options: shuffle([
      fmt12,
      `${h12}:${String(minute).padStart(2, '0')} ${isPM ? 'a.m.' : 'p.m.'}`,
      `${(h12 % 12) + 1}:${String(minute).padStart(2, '0')} ${isPM ? 'p.m.' : 'a.m.'}`,
      `${h24 === 12 ? 12 : Math.max(1, h12 - 1)}:${String(minute).padStart(2, '0')} ${isPM ? 'p.m.' : 'a.m.'}`
    ], rng).filter((v, i, a) => a.indexOf(v) === i).map(l => ({ id: l, label: l })),
    promptText: `Convert ${fmt24} (24-hour clock) into 12-hour time:`,
    speechText: `Write ${fmt24} in 12-hour time with a.m. or p.m.`,
    hints: [
      { title: 'Morning or Afternoon?', text: 'Hours 00–11 are a.m. (morning). Hours 12–23 are p.m. (afternoon/evening).' },
      { title: 'Subtract 12 If Needed', text: h24 > 12 ? `${h24} − 12 = ${h12}, so it is p.m.` : 'The hour is already under 12, so keep it as a.m.' },
      { title: 'Guided Answer', text: `${fmt24} is ${fmt12}.` }
    ]
  };
}

export function makeY3MoneyChangeProblem(rung = 'core', rng = Math.random) {
  if (rng() < 0.35) {
    const pounds = randInt(1, 9, rng);
    const pence = pick([5, 10, 20, 25, 45, 50, 75, 80, 95], rng);
    const totalP = pounds * 100 + pence;
    const poundStr = `£${pounds}.${String(pence).padStart(2, '0')}`;
    if (rng() < 0.5) {
      return {
        id: uid(rng),
        year: 'year3',
        domain: 'Measurement',
        topic: 'y3_time24_change',
        rung,
        kind: 'y6-numeric',
        patternTag: 'y3_money_convert',
        unitLabel: 'p',
        answer: totalP,
        promptText: `Convert ${poundStr} into pence:`,
        speechText: `Convert ${pounds} pounds and ${pence} pence into pence.`,
        hints: [
          { title: 'Remember £1 = 100p', text: 'Each whole pound is worth 100 pence.' },
          { title: 'Split Pounds & Pence', text: `${pounds} × 100p = ${pounds * 100}p. Now add ${pence}p.` },
          { title: 'Guided Answer', text: `${poundStr} = ${totalP}p.` }
        ]
      };
    }
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Measurement',
      topic: 'y3_time24_change',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_money_convert',
      answer: poundStr,
      options: shuffle([
        poundStr,
        `£${pounds}.${pence < 10 ? pence : String(pence).replace(/0$/, '')}${pence < 10 ? '0' : '0'}`.slice(0, 6) === poundStr ? `£${pounds + 1}.${String(pence).padStart(2, '0')}` : `£${pounds}.${pence === 5 ? '50' : String(pence).padStart(2, '0')}`,
        `£${totalP}.00`,
        `£${pounds + (pence >= 50 ? 1 : 0)}.${String((pence + 10) % 100).padStart(2, '0')}`
      ], rng).filter((v, i, a) => a.indexOf(v) === i).map(l => ({ id: l, label: l })),
      promptText: `Write ${totalP}p in pounds and pence:`,
      speechText: `Write ${totalP} pence in pounds and pence.`,
      hints: [
        { title: 'Divide by 100', text: 'Every 100p makes £1, so the last two digits show the pence.' },
        { title: 'Watch Zero Placeholders', text: `Keep two digits after the decimal point (${String(pence).padStart(2, '0')}p).` },
        { title: 'Guided Answer', text: `${totalP}p = ${poundStr}.` }
      ]
    };
  }

  const paidPounds = pick(rung === 'warmup' ? [1, 2] : [2, 5, 10], rng);
  const costP = paidPounds === 1
    ? randInt(25, 85, rng)
    : paidPounds === 2
      ? randInt(60, 175, rng)
      : randInt(125, paidPounds * 100 - 35, rng);
  const changeP = paidPounds * 100 - costP;
  const costStr = costP >= 100 ? `£${Math.floor(costP / 100)}.${String(costP % 100).padStart(2, '0')}` : `${costP}p`;
  const nextPound = Math.ceil(costP / 100) * 100;
  const toNextP = nextPound - costP;
  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Measurement',
    topic: 'y3_time24_change',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y3_money_change',
    unitLabel: 'p',
    answer: changeP,
    promptText: `A notebook costs ${costStr}. You pay with £${paidPounds}. How much change (in pence) do you get?`,
    speechText: `A notebook costs ${costStr}. You pay with ${paidPounds} pounds. How much change in pence do you receive?`,
    hints: [
      { title: 'Count Up to £' + paidPounds, text: 'Shopkeepers count UP from the price to the amount paid instead of subtracting across zeros.' },
      { title: 'Jump to the Next Pound', text: toNextP === 0 ? `Subtract ${costStr} from £${paidPounds}.` : `Add ${toNextP}p to reach £${nextPound / 100}, then add the remaining whole pounds (${paidPounds * 100 - nextPound}p).` },
      { title: 'Guided Answer', text: `The change is ${changeP}p${changeP >= 100 ? ` (£${Math.floor(changeP / 100)}.${String(changeP % 100).padStart(2, '0')})` : ''}.` }
    ]
  };
}

export function makeY3PictogramTallyProblem(rung = 'core', rng = Math.random) {
  const themes = [
    { cats: ['Apples', 'Pears', 'Oranges', 'Plums'], sym: '●' },
    { cats: ['Walk', 'Cycle', 'Bus', 'Car'], sym: '▲' },
    { cats: ['Robins', 'Wrens', 'Swans', 'Owls'], sym: '★' },
    { cats: ['Red', 'Blue', 'Green', 'Yellow'], sym: '◆' },
    { cats: ['Oak', 'Birch', 'Pine', 'Ash'], sym: '■' },
    { cats: ['Cats', 'Dogs', 'Rabbits', 'Fish'], sym: '♥' }
  ];
  const theme = pick(themes, rng);
  const useTally = rng() < 0.42;

  if (useTally) {
    const vals = theme.cats.map(() => randInt(4, 17, rng));
    const idx = randInt(0, 3, rng);
    const twoIdx = (idx + 1) % 4;
    const isSum = rng() < 0.5;
    const ans = isSum ? vals[idx] + vals[twoIdx] : vals[idx];
    const prompt = isSum
      ? `Read the tally chart. What is the TOTAL for ${theme.cats[idx]} and ${theme.cats[twoIdx]}?`
      : `Read the tally chart. How many were counted for ${theme.cats[idx]}?`;
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Statistics',
      topic: 'y3_shapes3d_data',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y3_tally',
      htmlVisual: renderTallyTableHTML({ categories: theme.cats, values: vals }),
      answer: ans,
      promptText: prompt,
      speechText: prompt,
      hints: [
        { title: 'Count Gates of 5', text: 'Each crossed bundle of tally marks equals 5. Count by 5s, then add the single marks.' },
        { title: 'Row Totals', text: isSum ? `${theme.cats[idx]} = ${vals[idx]} and ${theme.cats[twoIdx]} = ${vals[twoIdx]}. Add them together!` : `Look carefully at the ${theme.cats[idx]} row: ${Math.floor(vals[idx] / 5)} group(s) of 5 plus ${vals[idx] % 5}.` },
        { title: 'Guided Answer', text: `The answer is ${ans}.` }
      ]
    };
  }

  const scale = pick([2, 4, 10], rng);
  const vals = theme.cats.map(() => randInt(1, 5, rng) * scale + (rng() < 0.45 ? scale / 2 : 0));
  const idx = randInt(0, 3, rng);
  const other = (idx + 1) % 4;
  const askDiff = rng() < 0.45 && vals[idx] !== vals[other];
  const hi = vals[idx] > vals[other] ? idx : other;
  const lo = hi === idx ? other : idx;
  const ans = askDiff ? vals[hi] - vals[lo] : vals[idx];
  const prompt = askDiff
    ? `Pictogram (key: ${theme.sym} = ${scale}): How many MORE ${theme.cats[hi]} than ${theme.cats[lo]}?`
    : `Pictogram (key: ${theme.sym} = ${scale}): How many ${theme.cats[idx]} altogether?`;
  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Statistics',
    topic: 'y3_shapes3d_data',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y3_pictogram',
    htmlVisual: renderPictogramHTML({ categories: theme.cats, values: vals, scale, symbol: theme.sym }),
    answer: ans,
    promptText: prompt,
    speechText: prompt,
    hints: [
      { title: 'Check the Key First!', text: `Each full ${theme.sym} symbol is worth ${scale}, and each ½ symbol is worth ${scale / 2}.` },
      { title: 'Calculate Row Value', text: askDiff ? `${theme.cats[hi]} = ${vals[hi]}, ${theme.cats[lo]} = ${vals[lo]}. Now subtract!` : `Count symbols in ${theme.cats[idx]}: multiply full symbols by ${scale} and add ${scale / 2} if there is a ½.` },
      { title: 'Guided Answer', text: `The answer is ${ans}.` }
    ]
  };
}

export function makeY3Shapes3DHVProblem(rung = 'core', rng = Math.random) {
  if (rng() < 0.35) {
    const kind = pick(['horizontal', 'vertical'], rng);
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Geometry',
      topic: 'y3_shapes3d_data',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_hv_lines',
      svgHTML: renderHVLineSVG(kind),
      answer: kind,
      options: [
        { id: 'horizontal', label: 'Horizontal (flat across, like the horizon)' },
        { id: 'vertical', label: 'Vertical (straight up and down)' }
      ],
      promptText: 'Is the highlighted blue line horizontal or vertical?',
      speechText: 'Is this line horizontal or vertical?',
      hints: [
        { title: 'Horizon Trick', text: 'HORizontal lies flat like the sea horizon (left to right).' },
        { title: 'Stand Tall', text: 'A vertical line stands straight up and down like a lamppost or wall.' },
        { title: 'Guided Answer', text: `This line is ${kind}.` }
      ]
    };
  }

  const shape = pick(THREE_D_SHAPES, rng);
  const askProp = pick(['name', 'faces', 'edges', 'vertices'], rng);
  if (askProp === 'name') {
    const others = shuffle(THREE_D_SHAPES.filter(s => s.id !== shape.id), rng).slice(0, 3);
    const options = shuffle([shape, ...others], rng).map(s => ({ id: s.id, label: s.name }));
    return {
      id: uid(rng),
      year: 'year3',
      domain: 'Geometry',
      topic: 'y3_shapes3d_data',
      rung,
      kind: 'choice-mcq',
      patternTag: 'y3_3d_shapes',
      svgHTML: render3DShapeSVG(shape.id),
      answer: shape.id,
      options,
      promptText: 'What is the name of this 3D shape?',
      speechText: 'Name this 3D shape.',
      hints: [
        { title: 'Inspect Its Faces', text: 'Count flat vs curved surfaces and check whether the ends are circles, squares, rectangles or triangles.' },
        { title: 'Property Clue', text: `This solid has ${shape.faces} face${shape.faces === 1 ? '' : 's'}, ${shape.edges} edge${shape.edges === 1 ? '' : 's'} and ${shape.vertices} ${shape.vertices === 1 ? 'vertex' : 'vertices'}.` },
        { title: 'Guided Answer', text: `This 3D shape is a ${shape.name}.` }
      ]
    };
  }

  const propLabel = askProp === 'vertices' ? 'vertices (corners)' : askProp;
  return {
    id: uid(rng),
    year: 'year3',
    domain: 'Geometry',
    topic: 'y3_shapes3d_data',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y3_3d_shapes',
    svgHTML: render3DShapeSVG(shape.id),
    answer: shape[askProp],
    promptText: `How many ${propLabel} does a ${shape.name} have?`,
    speechText: `How many ${askProp} does a ${shape.name} have?`,
    hints: [
      { title: 'Vocabulary Reminder', text: 'Faces = flat or curved surfaces. Edges = lines where two faces meet. Vertices = sharp corners.' },
      { title: 'Check Hidden Sides', text: `Remember to count the back and bottom of the ${shape.name} too!` },
      { title: 'Guided Answer', text: `A ${shape.name} has ${shape[askProp]} ${askProp}.` }
    ]
  };
}
