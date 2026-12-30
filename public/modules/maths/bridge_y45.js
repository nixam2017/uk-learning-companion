/**
 * Sprint 10 — Y4/Y5 Bridge Pack for Maths:
 *  - Y4 Multiplication Tables Check (MTC: 6×, 7×, 9×, 11×, 12×, inverse division & missing factor)
 *  - Decimal hundredths (0.01–0.99), fraction <-> decimal, rounding to nearest whole / 1 d.p. & comparing
 */

function randInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}
function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}
function uid(rng = Math.random, prefix = 'b45_') {
  return prefix + Math.floor(rng() * 1e9).toString(36);
}
function shuffle(arr, rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function makeBridgeMtcProblem(yearGroup = 'year3', rung = 'warmup', rng = Math.random) {
  const tables = [6, 7, 9, 11, 12];
  const a = pick(tables, rng);
  const b = randInt(2, 12, rng);
  const prod = a * b;
  const topic = yearGroup === 'year6' ? 'y6_bridge_y45' : 'y3_bridge_y45';
  const mode = rung === 'stretch' ? 'missing' : (rng() < 0.35 ? 'div' : 'mult');

  if (mode === 'div') {
    return {
      id: uid(rng),
      year: yearGroup,
      domain: 'Calculations',
      topic,
      rung,
      kind: 'y6-numeric',
      patternTag: `${yearGroup === 'year6' ? 'y6' : 'y3'}_bridge_mtc`,
      answer: b,
      promptText: `${prod} ÷ ${a} = ? (Y4 MTC fact family)`,
      speechText: `${prod} divided by ${a} equals what?`,
      hints: [
        { title: 'Flip to Multiplication', text: `Ask: "${a} times what number equals ${prod}?"` },
        { title: 'Anchor Fact', text: `Remember ${a} × 5 = ${a * 5} and ${a} × 10 = ${a * 10} to jump close quickly.` },
        { title: 'Guided Answer', text: `${a} × ${b} = ${prod}, so ${prod} ÷ ${a} = ${b}.` }
      ]
    };
  }

  if (mode === 'missing') {
    return {
      id: uid(rng),
      year: yearGroup,
      domain: 'Calculations',
      topic,
      rung,
      kind: 'y6-numeric',
      patternTag: `${yearGroup === 'year6' ? 'y6' : 'y3'}_bridge_mtc`,
      answer: b,
      promptText: `${a} × ? = ${prod}`,
      speechText: `${a} times what equals ${prod}?`,
      hints: [
        { title: 'Count in ' + a + 's', text: `Use ${a} × 5 = ${a * 5} as a quick halfway landmark.` },
        { title: 'Inverse Check', text: `Divide ${prod} by ${a} using your known times table.` },
        { title: 'Guided Answer', text: `${a} × ${b} = ${prod}, so the missing factor is ${b}.` }
      ]
    };
  }

  return {
    id: uid(rng),
    year: yearGroup,
    domain: 'Calculations',
    topic,
    rung,
    kind: 'y6-numeric',
    patternTag: `${yearGroup === 'year6' ? 'y6' : 'y3'}_bridge_mtc`,
    answer: prod,
    promptText: `${a} × ${b} = ?`,
    speechText: `What is ${a} times ${b}?`,
    hints: [
      { title: 'Smart Table Trick', text: a === 9 ? 'For ×9, use ×10 then subtract 1 group!' : a === 11 ? 'For ×11, split into ×10 + ×1!' : a === 12 ? 'For ×12, split into ×10 + ×2!' : `Partition ${b} into helpful chunks like 5 and the rest.` },
      { title: 'Build the Product', text: `${a} × ${b} = ${a} × ${Math.floor(b / 2)} + ${a} × ${Math.ceil(b / 2)}.` },
      { title: 'Guided Answer', text: `${a} × ${b} = ${prod}.` }
    ]
  };
}

export function makeBridgeDecimalProblem(yearGroup = 'year3', rung = 'core', rng = Math.random) {
  const topic = yearGroup === 'year6' ? 'y6_bridge_y45' : 'y3_bridge_y45';
  const mode = pick(['hundredth_eq', 'round_whole', 'round_1dp'], rng);

  if (mode === 'round_whole') {
    const ones = randInt(1, 39, rng);
    const tenths = randInt(1, 9, rng);
    const valStr = `${ones}.${tenths}`;
    const ans = tenths >= 5 ? ones + 1 : ones;
    return {
      id: uid(rng),
      year: yearGroup,
      domain: 'Number',
      topic,
      rung,
      kind: 'y6-numeric',
      patternTag: `${yearGroup === 'year6' ? 'y6' : 'y3'}_bridge_decimals`,
      answer: ans,
      promptText: `Round ${valStr} to the nearest whole number:`,
      speechText: `Round ${valStr} to the nearest whole number.`,
      hints: [
        { title: 'Check the Tenths Digit', text: 'Look at the first digit after the decimal point.' },
        { title: '5 or More Rounds Up', text: `The tenths digit is ${tenths}, which is ${tenths >= 5 ? '5 or more → round UP' : 'under 5 → stay at ' + ones}.` },
        { title: 'Guided Answer', text: `${valStr} rounds to ${ans}.` }
      ]
    };
  }

  if (mode === 'round_1dp') {
    const ones = randInt(1, 19, rng);
    const t = randInt(1, 8, rng);
    const h = randInt(1, 9, rng);
    const valStr = `${ones}.${t}${h}`;
    const ans = Number((h >= 5 ? Number(`${ones}.${t}`) + 0.1 : Number(`${ones}.${t}`)).toFixed(1));
    return {
      id: uid(rng),
      year: yearGroup,
      domain: 'Number',
      topic,
      rung,
      kind: 'y6-numeric',
      allowDecimal: true,
      patternTag: `${yearGroup === 'year6' ? 'y6' : 'y3'}_bridge_decimals`,
      answer: ans,
      promptText: `Round ${valStr} to 1 decimal place:`,
      speechText: `Round ${valStr} to one decimal place.`,
      hints: [
        { title: 'Check the Hundredths Digit', text: 'Look at the 2nd digit after the decimal point.' },
        { title: 'Apply the Rounding Rule', text: `The hundredths digit is ${h}, so the tenths digit ${h >= 5 ? 'rounds UP by 0.1' : 'stays the same'}.` },
        { title: 'Guided Answer', text: `${valStr} rounds to ${ans.toFixed(1)}.` }
      ]
    };
  }

  const h = randInt(1, 95, rng);
  const decStr = (h / 100).toFixed(2);
  const fracStr = `${h}/100`;
  const wrongA = `${h}/10`;
  const wrongB = h < 10 ? `0.${h}` : `0.0${h % 10}`;
  const wrongC = `${Math.max(1, (h + 10) % 99)}/100`;
  const askFrac = rng() < 0.5;
  const options = askFrac
    ? shuffle([fracStr, wrongA, `${Math.max(1, (h + 1) % 99)}/100`, wrongC].filter((v, i, a) => a.indexOf(v) === i), rng)
    : shuffle([decStr, wrongB, (h / 10).toFixed(1), ((h + 10) / 100).toFixed(2)].filter((v, i, a) => a.indexOf(v) === i), rng);
  const answer = askFrac ? fracStr : decStr;
  return {
    id: uid(rng),
    year: yearGroup,
    domain: 'FDP',
    topic,
    rung,
    kind: 'choice-mcq',
    patternTag: `${yearGroup === 'year6' ? 'y6' : 'y3'}_bridge_decimals`,
    answer,
    options: options.slice(0, 4).map(l => ({ id: l, label: l })),
    promptText: askFrac ? `Which hundredths fraction equals ${decStr}?` : `Which decimal equals ${fracStr}?`,
    speechText: askFrac ? `Which fraction equals ${decStr}?` : `Which decimal equals ${h} hundredths?`,
    hints: [
      { title: 'Two Places = Hundredths', text: 'The 2nd digit after the decimal point represents hundredths (/100).' },
      { title: 'Watch Leading Zeros', text: 'Single-digit hundredths like 7/100 must keep a zero in tenths: 0.07!' },
      { title: 'Guided Answer', text: `${fracStr} = ${decStr}.` }
    ]
  };
}
