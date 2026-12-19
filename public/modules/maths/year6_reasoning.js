import { randInt, pick, uid } from "./year6_utils.js";

export function makeY6RatioProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    const rA = randInt(2, 4, rng);
    const rB = randInt(3, 5, rng);
    const mult = randInt(3, 7, rng);
    const givenA = rA * mult;
    const answer = rB * mult;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Ratio',
      topic: 'y6_ratio',
      rung,
      kind: 'ratio-bar',
      patternTag: 'y6_ratio_scale',
      rA,
      rB,
      givenA,
      answer,
      promptText: `For every ${rA} red beads there are ${rB} blue beads. If there are ${givenA} red beads, how many blue beads are there?`,
      speechText: `For every ${rA} red beads there are ${rB} blue beads. With ${givenA} red beads, how many blue?`,
      hints: [
        { title: 'Find the Scale Factor', text: `How many times bigger is ${givenA} than ${rA}? (${givenA} ÷ ${rA}).` },
        { title: 'Scale Blue by the Same Factor', text: `Each box in the bar model equals ${mult}. Multiply ${rB} × ${mult}.`, visualType: 'ratio-bar', rA, rB, partVal: mult },
        { title: 'Guided Answer', text: `${rB} × ${mult} = ${answer} blue beads.` }
      ]
    };
  }

  if (rung === 'stretch') {
    const price = pick([40, 60, 80, 120, 140], rng);
    const pct = pick([15, 20, 25, 30], rng);
    const step1 = (price * pct) / 100;
    const answer = price - step1;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Ratio',
      topic: 'y6_ratio',
      rung,
      kind: 'two-step-reasoning',
      patternTag: 'y6_discount_2step',
      step1Label: `Step 1 (Method): Discount amount (${pct}% of £${price})`,
      step2Label: 'Step 2 (Final Answer): Sale price (£)',
      step1Answer: step1,
      answer,
      promptText: `A jacket costs £${price}. In a sale it is reduced by ${pct}%. What is the sale price?`,
      speechText: `A jacket costs ${price} pounds and is reduced by ${pct} percent. What is the sale price?`,
      hints: [
        { title: 'Method Mark First', text: `First calculate ${pct}% of £${price} for Step 1.` },
        { title: 'Subtract from Original', text: `${pct}% of £${price} = £${step1}. Now subtract £${step1} from £${price}.` },
        { title: 'Guided Answer', text: `£${price} − £${step1} = £${answer}.` }
      ]
    };
  }

  // Core: 2-step ratio sharing
  const rA = randInt(2, 4, rng);
  const rB = randInt(rA + 1, 6, rng);
  const partVal = randInt(4, 9, rng);
  const total = (rA + rB) * partVal;
  const answer = rB * partVal;

  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3',
    domain: 'Ratio',
    topic: 'y6_ratio',
    rung,
    kind: 'two-step-reasoning',
    patternTag: 'y6_ratio_share',
    step1Label: `Step 1 (Method): Value of 1 part (£${total} ÷ ${rA + rB} parts)`,
    step2Label: `Step 2 (Final Answer): Larger share (${rB} parts in £)`,
    step1Answer: partVal,
    answer,
    promptText: `Maya and Sam share £${total} in the ratio ${rA} : ${rB}. How much is the larger share?`,
    speechText: `Share ${total} pounds in the ratio ${rA} to ${rB}. How much is the larger share?`,
    hints: [
      { title: 'Count Total Parts', text: `Add the ratio parts together: ${rA} + ${rB} = ${rA + rB} equal parts.` },
      { title: 'Find 1 Part (Method Mark)', text: `£${total} ÷ ${rA + rB} = £${partVal} per part.`, visualType: 'ratio-bar', rA, rB, partVal },
      { title: 'Guided Answer', text: `Larger share = ${rB} × £${partVal} = £${answer}.` }
    ]
  };
}

export function makeY6AlgebraProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    const start = randInt(3, 10, rng);
    const step = randInt(3, 7, rng);
    const terms = [0, 1, 2, 3].map(i => start + i * step);
    const answer = start + 4 * step;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Algebra',
      topic: 'y6_algebra',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_sequence',
      answer,
      promptText: `Next term: ${terms.join(', ')}, ?`,
      speechText: `Find the next number in the sequence ${terms.join(', ')}.`,
      hints: [
        { title: 'Find the Jump', text: `How much is added between ${terms[0]} and ${terms[1]}?` },
        { title: 'Apply the Same Rule', text: `Each term increases by +${step}. Add ${step} to ${terms[3]}.` },
        { title: 'Guided Answer', text: `${terms[3]} + ${step} = ${answer}.` }
      ]
    };
  }

  if (rung === 'stretch') {
    const fixed = randInt(10, 20, rng);
    const rate = randInt(3, 6, rng);
    const n = randInt(4, 9, rng);
    const step1 = rate * n;
    const answer = fixed + step1;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Algebra',
      topic: 'y6_algebra',
      rung,
      kind: 'two-step-reasoning',
      patternTag: 'y6_formula',
      step1Label: `Step 1 (Method): Value of ${rate}n when n = ${n}`,
      step2Label: `Step 2 (Final Answer): Total cost C (£)`,
      step1Answer: step1,
      answer,
      promptText: `A bike hire uses the formula C = ${fixed} + ${rate}n (where n is hours). Find C when n = ${n}.`,
      speechText: `Using C equals ${fixed} plus ${rate} n, find C when n equals ${n}.`,
      hints: [
        { title: 'Substitute n', text: `Replace n with ${n}, remembering ${rate}n means ${rate} × n.` },
        { title: 'Multiply First', text: `${rate} × ${n} = ${step1}. Now add ${fixed}.` },
        { title: 'Guided Answer', text: `${fixed} + ${step1} = ${answer}.` }
      ]
    };
  }

  const a = randInt(2, 6, rng);
  const x = randInt(3, 12, rng);
  const b = randInt(4, 15, rng);
  const c = a * x + b;
  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3',
    domain: 'Algebra',
    topic: 'y6_algebra',
    rung,
    kind: 'y6-numeric',
    patternTag: 'y6_equation',
    answer: x,
    promptText: `${a}x + ${b} = ${c} · Find x`,
    speechText: `${a} x plus ${b} equals ${c}. Find x.`,
    hints: [
      { title: 'Work Backwards', text: `Undo "+ ${b}" first by subtracting ${b} from ${c}.` },
      { title: 'Divide by Coefficient', text: `${c} − ${b} = ${a * x}. Now divide ${a * x} by ${a}.` },
      { title: 'Guided Answer', text: `x = ${x}.` }
    ]
  };
}

export function makeY6GeometryProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    const mode = rng() < 0.5 ? 'line' : 'triangle';
    if (mode === 'line') {
      const a1 = randInt(35, 135, rng);
      const answer = 180 - a1;
      return {
        id: uid(rng),
        year: 'year6',
        paper: 'Papers 2 & 3',
        domain: 'Geometry',
        topic: 'y6_geometry',
        rung,
        kind: 'missing-angle',
        patternTag: 'y6_angle_line',
        mode,
        given: [a1],
        answer,
        promptText: `Find the missing angle x° on the straight line`,
        speechText: `One angle on a straight line is ${a1} degrees. Find the missing angle x.`,
        hints: [
          { title: 'Straight Line Rule', text: 'Angles on a straight line always add up to 180°.' },
          { title: 'Subtract from 180°', text: `180° − ${a1}°.` },
          { title: 'Guided Answer', text: `x = ${answer}°.` }
        ]
      };
    }

    const a1 = randInt(35, 75, rng);
    const a2 = randInt(40, 80, rng);
    const answer = 180 - (a1 + a2);
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Geometry',
      topic: 'y6_geometry',
      rung,
      kind: 'missing-angle',
      patternTag: 'y6_angle_tri',
      mode,
      given: [a1, a2],
      answer,
      promptText: `Find missing angle x° in the triangle`,
      speechText: `Two angles in a triangle are ${a1} and ${a2} degrees. Find the third angle.`,
      hints: [
        { title: 'Triangle Rule', text: 'Interior angles in any triangle always total 180°.' },
        { title: 'Add Known Angles', text: `${a1}° + ${a2}° = ${a1 + a2}°. Subtract from 180°.` },
        { title: 'Guided Answer', text: `x = ${answer}°.` }
      ]
    };
  }

  if (rung === 'stretch') {
    if (rng() < 0.5) {
      const base = randInt(4, 12, rng);
      const height = pick([4, 6, 8, 10], rng);
      const answer = (base * height) / 2;
      return {
        id: uid(rng),
        year: 'year6',
        paper: 'Papers 2 & 3',
        domain: 'Measurement',
        topic: 'y6_geometry',
        rung,
        kind: 'y6-numeric',
        patternTag: 'y6_area_triangle',
        answer,
        promptText: `Area of a triangle with base ${base} cm and perpendicular height ${height} cm (cm²)`,
        speechText: `Find the area of a triangle with base ${base} centimetres and height ${height} centimetres.`,
        hints: [
          { title: 'Triangle Area Formula', text: 'Area = ½ × base × perpendicular height.' },
          { title: 'Multiply Then Halve', text: `${base} × ${height} = ${base * height}. Half of ${base * height} = ?` },
          { title: 'Guided Answer', text: `Area = ${answer} cm².` }
        ]
      };
    }

    const l = randInt(3, 8, rng);
    const w = randInt(2, 6, rng);
    const h = randInt(2, 5, rng);
    const answer = l * w * h;
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Measurement',
      topic: 'y6_geometry',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_volume_cuboid',
      answer,
      promptText: `Volume of a cuboid: ${l} cm × ${w} cm × ${h} cm (cm³)`,
      speechText: `Find the volume of a cuboid measuring ${l} by ${w} by ${h} centimetres.`,
      hints: [
        { title: 'Volume Formula', text: 'Volume of a cuboid = length × width × height.' },
        { title: 'Multiply in Steps', text: `${l} × ${w} = ${l * w}, then multiply by ${h}.` },
        { title: 'Guided Answer', text: `Volume = ${answer} cm³.` }
      ]
    };
  }

  // Core: 4-quadrant coordinate grid reflection or translation
  const x = pick([-4, -3, -2, 2, 3, 4], rng);
  const y = pick([-4, -3, -2, 2, 3, 4], rng);
  const reflectAxis = rng() < 0.5 ? 'y' : 'x';
  const targetX = reflectAxis === 'y' ? -x : x;
  const targetY = reflectAxis === 'x' ? -y : y;

  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3',
    domain: 'Geometry',
    topic: 'y6_geometry',
    rung,
    kind: 'coord-plot',
    patternTag: 'y6_coords_reflect',
    startPoint: { x, y },
    reflectAxis,
    answer: { x: targetX, y: targetY },
    promptText: `Reflect point P (${x}, ${y}) across the ${reflectAxis}-axis. Tap the new point!`,
    speechText: `Point P is at ${x}, ${y}. Reflect it across the ${reflectAxis} axis and click the new coordinate.`,
    hints: [
      { title: 'Which Coordinate Flips?', text: reflectAxis === 'y' ? 'Reflecting across the vertical y-axis flips the x-sign and keeps y the same.' : 'Reflecting across the horizontal x-axis flips the y-sign and keeps x the same.' },
      { title: 'Count Squares to the Axis', text: reflectAxis === 'y' ? `P is ${Math.abs(x)} units from the y-axis; count ${Math.abs(x)} units to the opposite side.` : `P is ${Math.abs(y)} units from the x-axis; count ${Math.abs(y)} units to the opposite side.` },
      { title: 'Guided Coordinate', text: `The reflected point is (${targetX}, ${targetY}).` }
    ]
  };
}

export function makeY6StatsProblem(rung = 'core', rng = Math.random) {
  if (rung === 'warmup') {
    const mean = randInt(8, 22, rng);
    const nums = [mean - 3, mean - 1, mean + 2, mean + 2];
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Statistics',
      topic: 'y6_stats',
      rung,
      kind: 'y6-numeric',
      patternTag: 'y6_mean',
      answer: mean,
      promptText: `Find the mean of: ${nums.join(', ')}`,
      speechText: `Calculate the mean average of ${nums.join(', ')}.`,
      hints: [
        { title: 'Add All Values', text: `First find the total sum of the ${nums.length} numbers.` },
        { title: 'Divide by How Many', text: `Total = ${nums.reduce((a, b) => a + b, 0)}. Divide by ${nums.length}.` },
        { title: 'Guided Answer', text: `Mean = ${mean}.` }
      ]
    };
  }

  if (rung === 'stretch') {
    const total = pick([60, 80, 100, 120, 160, 200, 240, 300], rng);
    const pct = pick([10, 15, 20, 25, 30, 35, 40, 45, 50], rng);
    const answer = (total * pct) / 100;
    const otherPct = Math.min(40, Math.floor((100 - pct) / 2));
    const thirdPct = 100 - pct - otherPct;
    const theme = pick([
      ['Walk', 'Bus', 'Bike'],
      ['Football', 'Swimming', 'Tennis'],
      ['Fiction', 'Comics', 'Science']
    ], rng);
    const slices = [
      { label: theme[0], pct, color: 'var(--primary)' },
      { label: theme[1], pct: otherPct, color: 'var(--success)' },
      { label: theme[2], pct: thirdPct, color: 'var(--warning)' }
    ];
    return {
      id: uid(rng),
      year: 'year6',
      paper: 'Papers 2 & 3',
      domain: 'Statistics',
      topic: 'y6_stats',
      rung,
      kind: 'pie-chart-read',
      patternTag: 'y6_pie_chart',
      total,
      slices,
      answer,
      promptText: `${total} pupils were surveyed. How many chose ${theme[0]} (${pct}%)?`,
      speechText: `${total} pupils were surveyed. ${pct} percent chose ${theme[0]}. How many pupils is that?`,
      hints: [
        { title: 'Read the Pie Sector', text: `${theme[0]} is ${pct}% of the total ${total} pupils.` },
        { title: 'Calculate % of Total', text: `Find ${pct}% of ${total}.` },
        { title: 'Guided Answer', text: `${answer} pupils.` }
      ]
    };
  }

  // Core: Line graph reading
  const labels = pick([
    ['9am', '10am', '11am', '12pm', '1pm'],
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    ['8am', '10am', '12pm', '2pm', '4pm']
  ], rng);
  const temps = [
    randInt(6, 12, rng),
    randInt(11, 16, rng),
    randInt(14, 20, rng),
    randInt(17, 25, rng),
    randInt(13, 19, rng)
  ];
  const askKind = pick(['range', 'rise_start_peak', 'sum_ends'], rng);
  let promptText, answer, hint2;
  if (askKind === 'rise_start_peak') {
    const hi = Math.max(...temps);
    promptText = `How many °C warmer is the warmest point than ${labels[0]}?`;
    answer = hi - temps[0];
    hint2 = `Peak = ${hi}°C, ${labels[0]} = ${temps[0]}°C. Subtract: ${hi} − ${temps[0]}.`;
  } else if (askKind === 'sum_ends') {
    promptText = `What is the sum of the temperatures at ${labels[0]} and ${labels[4]} (°C)?`;
    answer = temps[0] + temps[4];
    hint2 = `${labels[0]} = ${temps[0]}°C, ${labels[4]} = ${temps[4]}°C. Add: ${temps[0]} + ${temps[4]}.`;
  } else {
    answer = Math.max(...temps) - Math.min(...temps);
    promptText = 'What is the difference between the highest and lowest temperature (°C)?';
    hint2 = `Highest = ${Math.max(...temps)}°C, Lowest = ${Math.min(...temps)}°C.`;
  }

  return {
    id: uid(rng),
    year: 'year6',
    paper: 'Papers 2 & 3',
    domain: 'Statistics',
    topic: 'y6_stats',
    rung,
    kind: 'line-graph-read',
    patternTag: 'y6_line_graph',
    labels,
    values: temps,
    answer,
    promptText,
    speechText: promptText,
    hints: [
      { title: 'Read the Points', text: 'Read the exact y-axis value at each plotted point on the line graph.' },
      { title: 'Calculate', text: hint2 },
      { title: 'Guided Answer', text: `${answer}°C.` }
    ]
  };
}
