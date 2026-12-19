/**
 * KS2 English SPaG (GPS) SubjectModule v1.0 entrypoint.
 * Uses Core's built-in standard renderers ('token-select', 'cloze', 'mcq', 'spell-input').
 */

import { SPAG_TOPICS, SPAG_OBJECTIVES } from './curriculum.js';
import { generateSpagQuestion } from './generators.js';
import { escapeHTML } from '../../core/ui/standard_renderers.js';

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

  if (mode === 'spell-input') {
    const raw = String(submission.text ?? submission.value ?? '').trim();
    if (!raw) {
      return { correct: false, marksAwarded: 0, maxMarks: 1, message: 'Type the missing word first (tap Hear Word to listen again).' };
    }
    const target = String(payload.word || '');
    if (raw.toLowerCase() === target.toLowerCase()) {
      return { correct: true, marksAwarded: 1, maxMarks: 1, message: `Spot on! "${target}" is spelled accurately.` };
    }
    const lenCue = raw.length !== target.length
      ? `You typed ${raw.length} letters; the target word has ${target.length} letters.`
      : `Same length (${target.length} letters) — check vowels, silent letters, or double consonants!`;
    return {
      correct: false,
      marksAwarded: 0,
      maxMarks: 1,
      misconceptionTag: 'spelling_pattern_error',
      message: `Not quite ("${raw}"). ${lenCue}`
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
  description: 'UK National Curriculum Year 3/4 & Year 5/6 KS2 GPS (Grammar, Punctuation & DfE Statutory Spelling).',
  version: '1.1.0',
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
    let body = escapeHTML(question.promptText);
    let displayAnswer = '';

    if (question.interactionMode === 'token-select') {
      body = `${escapeHTML(question.promptText)}<br/><span style="font-weight:500;">${escapeHTML(p.tokens.join(' '))}</span>`;
      displayAnswer = escapeHTML((p.answerIndices || []).map(i => p.tokens[i]).join(', '));
    } else if (question.interactionMode === 'cloze') {
      body = `${escapeHTML(question.promptText)}<br/><span style="font-weight:500;">${escapeHTML(p.sentenceParts.join(' ______ '))}</span>`;
      displayAnswer = escapeHTML(String(p.answer));
    } else if (question.interactionMode === 'spell-input') {
      const cue = p.ruleCue ? ` (${escapeHTML(p.ruleCue)} · ${p.word.length} letters)` : '';
      body = `Dictation Spelling${cue}:<br/><span style="font-weight:500;">${escapeHTML(p.sentenceParts.join(' ____________ '))}</span>`;
      displayAnswer = escapeHTML(String(p.word));
    } else {
      const opts = (p.options || []).map(o => `${escapeHTML(o.id)}) ${escapeHTML(o.label)}`).join('<br/>');
      body = `${escapeHTML(question.promptText)}<br/><span style="font-size:0.82rem;font-weight:500;">${opts}</span>`;
      displayAnswer = escapeHTML(String(p.answer));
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
