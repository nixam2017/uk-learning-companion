/**
 * KS2 English SPaG (GPS) SubjectModule v1.0 entrypoint.
 * Uses Core's built-in standard renderers ('token-select', 'cloze', 'mcq') with zero custom DOM boilerplate.
 */

import { SPAG_TOPICS, SPAG_OBJECTIVES } from './curriculum.js';
import { generateSpagQuestion } from './generators.js';

export function checkSpagSubmission(question, submission = {}) {
  const mode = question.interactionMode;
  const payload = question.payload || {};

  if (mode === 'token-select') {
    const picked = submission.selectedIndex;
    if (picked === null || picked === undefined) {
      return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Tap a word in the sentence first.' };
    }
    const ok = (payload.answerIndices || []).includes(Number(picked));
    if (ok) {
      return {
        correct: true,
        marksAwarded: 1,
        maxMarks: 1,
        message: `Spot on! "${payload.tokens[Number(picked)]}" is right.`
      };
    }
    return {
      correct: false,
      marksAwarded: 0,
      maxMarks: 1,
      misconceptionTag: 'word_class_confusion',
      message: `Not "${payload.tokens[Number(picked)]}" — read how the word works in the sentence or tap Hint.`
    };
  }

  if (mode === 'cloze') {
    const val = submission.choice ?? submission.value;
    if (!val) {
      return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Tap one of the word options to fill the blank.' };
    }
    const ok = String(val) === String(payload.answer);
    if (ok) {
      return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Correct! "${payload.answer}" completes the sentence.` };
    }
    return {
      correct: false,
      marksAwarded: 0,
      maxMarks: 1,
      misconceptionTag: 'cloze_grammar_or_spelling',
      message: 'Not quite — re-read the sentence aloud with each option, or tap Hint for the rule.'
    };
  }

  // MCQ
  if (!submission.choice) {
    return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Select an option below.' };
  }
  const ok = String(submission.choice) === String(payload.answer);
  if (ok) {
    return { correct: true, marksAwarded: 1, maxMarks: 1, message: 'Spot on! Accurate grammar and punctuation.' };
  }
  return {
    correct: false,
    marksAwarded: 0,
    maxMarks: 1,
    misconceptionTag: 'spag_rule_misconception',
    message: 'Check the punctuation or clause structure carefully — tap Hint for a clue.'
  };
}

const spagModule = {
  contractVersion: '1.0',
  id: 'english-spag',
  title: 'English SPaG',
  description: 'UK National Curriculum Year 3 & Year 6 KS2 GPS (Grammar, Punctuation & Spelling).',
  version: '1.0.0',
  accentColor: '#7c3aed',
  supportedYears: ['year3', 'year6'],

  getCurriculum() {
    return {
      topics: SPAG_TOPICS,
      objectives: SPAG_OBJECTIVES
    };
  },

  generateQuestion(req = {}) {
    return generateSpagQuestion(req);
  },

  checkSubmission(question, submission) {
    return checkSpagSubmission(question, submission);
  },

  formatPrintable(question, idx) {
    const p = question.payload || {};
    let body = question.promptText;
    let displayAnswer = '';

    if (question.interactionMode === 'token-select') {
      body = `${question.promptText}<br/><span style="font-weight:500;">${p.tokens.join(' ')}</span>`;
      displayAnswer = (p.answerIndices || []).map(i => p.tokens[i]).join(', ');
    } else if (question.interactionMode === 'cloze') {
      body = `${question.promptText}<br/><span style="font-weight:500;">${p.sentenceParts.join(' ______ ')}</span>`;
      displayAnswer = String(p.answer);
    } else {
      const opts = (p.options || []).map(o => `${o.id}) ${o.label}`).join('<br/>');
      body = `${question.promptText}<br/><span style="font-size:0.82rem;font-weight:500;">${opts}</span>`;
      displayAnswer = String(p.answer);
    }

    return {
      html: `
        <div class="print-item" style="grid-column: span 2;">
          <div style="font-size:0.75rem;color:#666;">${idx + 1}.</div>
          <div style="margin:6px 0 18px;font-weight:700;line-height:1.45;">${body}</div>
        </div>
      `,
      displayAnswer
    };
  }
};

export default spagModule;
export { spagModule as module };
