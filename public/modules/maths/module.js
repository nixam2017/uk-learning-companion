/**
 * Mathematics SubjectModule v1.0 entrypoint (UK National Curriculum Year 3 & Year 6 SATs).
 */

import { generateYear3Problem } from './year3.js';
import { generateYear6Problem } from './year6.js';
import {
  MATHS_TOPICS,
  MATHS_OBJECTIVES,
  resolveObjectiveIdFromProblem,
  resolveGeneratorTarget,
  getObjectiveMeta
} from './curriculum.js';
import {
  mathsUsesNumpad,
  createMathsInputState,
  handleMathsNumpadKey,
  handleMathsNumpadBackspace,
  advanceMathsField,
  buildMathsSubmission,
  renderMathsQuestion,
  renderMathsHintVisual,
  formatMathsPrintable
} from './renderers.js';
import { getMathsConceptLesson, listMathsConceptLessons } from './lessons.js';

export function checkMathsSubmission(question, submission = {}) {
  const problem = question?.payload || question;
  const sub = submission || {};

  switch (problem.kind) {
    case 'vertical-arithmetic': {
      const raw = String(sub.value ?? '').trim();
      const numeric = Number(raw);
      if (raw === '' || Number.isNaN(numeric)) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Enter your answer digits in the boxes first.' };
      }
      if (numeric === problem.answer) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Nice work! ${problem.promptText} = ${problem.answer}.` };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        misconceptionTag: 'place_value_regrouping',
        message: 'Not quite yet — check your Ones column first, or tap Hint for a visual helper.'
      };
    }

    case 'grid-multiplication': {
      const numeric = Number(String(sub.value ?? '').trim());
      if (String(sub.value ?? '').trim() === '' || Number.isNaN(numeric)) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Enter the final product after adding your two grid parts.' };
      }
      if (numeric === problem.answer) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Spot on! ${problem.partTens} + ${problem.partOnes} = ${problem.answer}.` };
      }
      if (Number(sub.partTens) === problem.partTens && Number(sub.partOnes) === problem.partOnes) {
        return {
          correct: false,
          marksAwarded: 0,
          maxMarks: 1,
          misconceptionTag: 'grid_addition_error',
          message: `Your grid parts (${problem.partTens} and ${problem.partOnes}) are right — now add them together carefully!`
        };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        misconceptionTag: 'grid_partition_error',
        message: `Multiply ${problem.tens} × ${problem.mult} and ${problem.ones} × ${problem.mult}, then add them.`
      };
    }

    case 'long-multiplication': {
      const numeric = Number(String(sub.value ?? '').trim());
      if (String(sub.value ?? '').trim() === '' || Number.isNaN(numeric)) {
        return { correct: false, marksAwarded: 0, maxMarks: 2, message: 'Enter your final total below the line.' };
      }
      if (numeric === problem.answer) {
        return { correct: true, marksAwarded: 2, maxMarks: 2, message: `2/2 marks! ${problem.top} × ${problem.bottom} = ${problem.answer}.` };
      }
      const r1Ok = Number(sub.row1) === problem.row1;
      const r2Ok = Number(sub.row2) === problem.row2;
      if (r1Ok && r2Ok) {
        return {
          correct: false,
          marksAwarded: 1,
          maxMarks: 2,
          misconceptionTag: 'long_mult_addition_slip',
          message: `1 method mark! Both rows (${problem.row1} and ${problem.row2}) are right — check your final addition.`
        };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 2,
        misconceptionTag: 'forgot_placeholder_zero',
        message: 'Remember to put the 0 placeholder in Row 2 when multiplying by the tens digit!'
      };
    }

    case 'two-step-reasoning': {
      const numeric = Number(String(sub.value ?? '').trim());
      if (String(sub.value ?? '').trim() === '' || Number.isNaN(numeric)) {
        return { correct: false, marksAwarded: 0, maxMarks: 2, message: 'Enter both your Step 1 working and Step 2 final answer.' };
      }
      if (numeric === problem.answer) {
        return { correct: true, marksAwarded: 2, maxMarks: 2, message: `2/2 marks! Final answer is ${problem.answer}.` };
      }
      if (Number(sub.step1) === problem.step1Answer) {
        return {
          correct: false,
          marksAwarded: 1,
          maxMarks: 2,
          misconceptionTag: 'step2_calculation_slip',
          message: `1 method mark earned! Step 1 (${problem.step1Answer}) is right — now complete Step 2.`
        };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 2,
        misconceptionTag: 'two_step_setup',
        message: 'Start by solving Step 1 carefully, or tap Hint for the method.'
      };
    }

    case 'fraction-pair': {
      const num = Number(sub.num);
      const den = Number(sub.den);
      if (!Number.isInteger(num) || !Number.isInteger(den) || den <= 0) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Enter both a top number (numerator) and bottom number (denominator).' };
      }
      if (num * problem.den === den * problem.num) {
        const isSimplified = num === problem.num && den === problem.den;
        return {
          correct: true,
          marksAwarded: 1,
          maxMarks: 1,
          message: isSimplified
            ? `Exact match! Answer is ${problem.num}/${problem.den}.`
            : `Correct! ${num}/${den} is equivalent to ${problem.num}/${problem.den}.`
        };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        misconceptionTag: 'common_denominator',
        message: 'Not quite — check your common denominator or tap Hint to see the steps.'
      };
    }

    case 'compare-symbol': {
      if (!sub.symbol) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Tap <, =, or > to compare the numbers.' };
      }
      if (sub.symbol === problem.answer) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Correct! ${problem.left} ${problem.answer} ${problem.right}.` };
      }
      return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Compare Hundreds first, then Tens, then Ones.' };
    }

    case 'angle-classify':
    case 'line-pair':
    case 'choice-mcq': {
      if (!sub.choice) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Tap one of the choices below.' };
      }
      if (String(sub.choice) === String(problem.answer)) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: 'Spot on!' };
      }
      return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Not quite — tap Hint for a visual comparison tip.' };
    }

    case 'coord-plot': {
      if (sub.x === null || sub.x === undefined || sub.y === null || sub.y === undefined) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Tap an intersection on the 4-quadrant grid.' };
      }
      if (Number(sub.x) === problem.answer.x && Number(sub.y) === problem.answer.y) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Exact plot! Reflected point is (${problem.answer.x}, ${problem.answer.y}).` };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        misconceptionTag: 'reflection_axis_swap',
        message: `You picked (${sub.x}, ${sub.y}). Check which axis you are reflecting across.`
      };
    }

    case 'fraction-model': {
      const shadedCount = Number(sub.shadedCount ?? 0);
      const tick = sub.tick;
      if (shadedCount === problem.num && tick === problem.num) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Exact match! Both models show ${problem.num}/${problem.den}.` };
      }
      const tickLabel = tick === null || tick === undefined ? 'no tick' : `${tick}/${problem.den}`;
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        message: `You shaded ${shadedCount}/${problem.den} and placed the pin on ${tickLabel}. Aim for ${problem.num}/${problem.den} on both!`
      };
    }

    case 'fraction-equivalent': {
      const numeric = Number(String(sub.value ?? '').trim());
      if (numeric === problem.answer) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Yes! ${problem.num}/${problem.den} = ${problem.answer}/${problem.eqDen}.` };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        message: `Compare the lengths on the two strips — count how many 1/${problem.eqDen} pieces match ${problem.num}/${problem.den}.`
      };
    }

    case 'base10-builder': {
      const built = (Number(sub.h || 0) * 100) + (Number(sub.t || 0) * 10) + Number(sub.o || 0);
      if (built === problem.target) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Awesome! Your blocks add up to ${problem.target}.` };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        message: `Your blocks currently show ${built}. Adjust Hundreds, Tens, or Ones to make ${problem.target}.`
      };
    }

    case 'analog-clock': {
      const h = Number(sub.hour);
      const m = Number(sub.minute);
      if (h === problem.answer.hour && m === problem.answer.minute) {
        return {
          correct: true,
          marksAwarded: 1,
          maxMarks: 1,
          message: `Right on time! The clock shows ${problem.answer.hour}:${String(problem.answer.minute).padStart(2, '0')}.`
        };
      }
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks: 1,
        message: 'Check the short Hour hand first, then count the long Minute hand by 5s.'
      };
    }

    default: {
      const raw = String(sub.value ?? '').trim();
      const numeric = Number(raw);
      if (raw === '' || Number.isNaN(numeric)) {
        return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Use the numpad to enter your answer.' };
      }
      if (Math.abs(numeric - Number(problem.answer)) < 1e-6) {
        return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Spot on! The answer is ${problem.answer}.` };
      }
      return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Not quite — try tapping Hint for a step-by-step clue.' };
    }
  }
}

function buildMathsContentKey(raw) {
  const parts = [raw.kind, raw.promptText, JSON.stringify(raw.answer ?? '')];
  if (raw.kind === 'angle-classify') parts.push(`${raw.degrees}@${raw.baseRotation || 0}`);
  else if (raw.kind === 'line-pair') parts.push(raw.lineKind);
  else if (raw.kind === 'analog-clock') parts.push(`${raw.hour}:${raw.minute}`);
  else if (raw.kind === 'coin-count') parts.push((raw.coins || []).map(c => c.value).sort((a, b) => b - a).join(','));
  else if (raw.kind === 'bar-chart-read' || raw.kind === 'line-graph-read') {
    parts.push((raw.categories || raw.labels || []).join(','), (raw.values || []).join(','));
  } else if (raw.kind === 'pie-chart-read') {
    parts.push(String(raw.total || ''), (raw.slices || []).map(s => `${s.label}:${s.pct}`).join(','));
  } else if (raw.kind === 'coord-plot' && raw.startPoint) {
    parts.push(`${raw.startPoint.x},${raw.startPoint.y}`);
  } else if (raw.kind === 'missing-angle') {
    parts.push(raw.mode, (raw.given || []).join(','));
  }
  return `maths:${parts.join(':')}`;
}

const mathsModule = {
  contractVersion: '1.0',
  id: 'maths',
  title: 'Mathematics',
  description: 'UK National Curriculum Year 3 & Year 6 SATs Arithmetic and Reasoning with interactive manipulatives.',
  version: '1.0.0',
  accentColor: '#2563eb',
  supportedYears: ['year3', 'year6'],

  getCurriculum() {
    return {
      topics: MATHS_TOPICS,
      objectives: MATHS_OBJECTIVES
    };
  },

  generateQuestion(req = {}) {
    const target = resolveGeneratorTarget(req);
    const rng = req.rng || Math.random;
    const excludeSet = req.excludeKeys instanceof Set
      ? req.excludeKeys
      : Array.isArray(req.excludeKeys) ? new Set(req.excludeKeys) : null;

    let raw = null;
    let contentKey = '';
    for (let attempt = 0; attempt < 36; attempt++) {
      raw = target.yearGroup === 'year6'
        ? generateYear6Problem(target.topicId, target.rung, rng, target.patternTag)
        : generateYear3Problem(target.topicId, target.rung, rng, target.patternTag);
      contentKey = buildMathsContentKey(raw);
      if (!excludeSet || !excludeSet.has(contentKey)) break;
    }

    const objectiveId = req.objectiveId || resolveObjectiveIdFromProblem(raw);
    const objMeta = getObjectiveMeta(objectiveId);
    const marks = (raw.kind === 'long-multiplication' || raw.kind === 'two-step-reasoning') ? 2 : 1;

    return {
      id: raw.id,
      contentKey,
      moduleId: 'maths',
      objectiveId,
      yearGroup: raw.year || target.yearGroup,
      domain: raw.domain || objMeta?.domain || 'Calculations',
      topicId: raw.topic || target.topicId,
      tier: target.tier,
      patternTag: raw.patternTag || raw.topic,
      examTags: objMeta?.examTags || [],
      kind: raw.kind,
      interactionMode: 'custom',
      usesNumpad: mathsUsesNumpad(raw),
      marks,
      expectedSeconds: target.yearGroup === 'year6' ? (raw.paper?.includes('Paper 1') ? 45 : 75) : 50,
      promptText: raw.promptText,
      speechText: raw.speechText,
      hints: raw.hints,
      payload: raw
    };
  },

  checkSubmission(question, submission) {
    return checkMathsSubmission(question, submission);
  },

  createCustomInputState(question) {
    return createMathsInputState(question);
  },

  handleNumpadKey(question, inputState, digit, settings) {
    return handleMathsNumpadKey(question, inputState, digit, settings);
  },

  handleNumpadBackspace(question, inputState, settings) {
    return handleMathsNumpadBackspace(question, inputState, settings);
  },

  advanceField(question, inputState, direction, settings, onlyIfSubsequentEmpty) {
    return advanceMathsField(question, inputState, direction, settings, onlyIfSubsequentEmpty);
  },

  buildSubmission(question, inputState) {
    return buildMathsSubmission(question, inputState);
  },

  renderCustomQuestion(container, question, ctx) {
    return renderMathsQuestion(container, question, ctx);
  },

  renderHintVisual(question, hint, hintState) {
    return renderMathsHintVisual(question, hint, hintState);
  },

  formatPrintable(question, idx) {
    return formatMathsPrintable(question, idx);
  },

  getConceptLesson(objectiveId) {
    return getMathsConceptLesson(objectiveId);
  },

  listConceptLessons(yearGroup) {
    return listMathsConceptLessons(yearGroup);
  }
};

export default mathsModule;
export { mathsModule as module };
