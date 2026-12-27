/**
 * UK National Curriculum English Reading & Comprehension Subject Module (SubjectModule v1.0).
 * Self-contained KS2 (Years 3 & 6 SATs) comprehension bank across Fiction, Non-Fiction, and Poetry.
 */

import { CONTRACT_VERSION, escapeHTML, formatInlineHTML } from '../../core/contracts.js';
import { READING_OBJECTIVES, READING_TOPICS } from './curriculum.js';
import { generateReadingQuestion } from './generators.js';
import { getReadingConceptLesson, listReadingConceptLessons } from './lessons.js';

function normalizeCopiedText(val) {
  return String(val || '')
    .trim()
    .replace(/^[“”"'‘’]+|[“”"'‘’.,;:!?]+$/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export default {
  contractVersion: CONTRACT_VERSION,
  id: 'english-reading',
  title: 'English Reading',
  description:
    'KS2 Reading & Comprehension (Years 3 & 6 SATs): fiction, non-fiction, and poetry aligned to DfE Content Domains 2a–2h.',
  version: '1.0.0',
  accentColor: '#0f766e',
  supportedYears: ['year3', 'year6'],

  getCurriculum() {
    return {
      topics: READING_TOPICS,
      objectives: READING_OBJECTIVES
    };
  },

  generateQuestion(request) {
    return generateReadingQuestion(request);
  },

  checkSubmission(question, submission) {
    const p = question.payload || {};
    const maxMarks = question.marks || 1;
    const mode = question.interactionMode;

    if (mode === 'mcq') {
      const picked = String(submission?.choice || '').trim().toUpperCase();
      const target = String(p.answer || '').trim().toUpperCase();
      if (!picked) {
        return {
          correct: false,
          marksAwarded: 0,
          maxMarks,
          message: 'Select one option (A, B, C, or D) before checking.',
          misconceptionTag: 'empty_choice'
        };
      }
      const correct = picked === target;
      const rightOpt = (p.options || []).find(o => String(o.id).toUpperCase() === target);
      return {
        correct,
        marksAwarded: correct ? maxMarks : 0,
        maxMarks,
        message: correct
          ? `Well read! ${question.explanation || ''}`.trim()
          : `Not quite — ${target}${rightOpt ? ` (“${rightOpt.label}”)` : ''} fits best. ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `reading_${question.domain || 'comprehension'}`
      };
    }

    if (mode === 'cloze') {
      const picked = String(submission?.choice || '').trim().toLowerCase();
      const expected = String(p.answer || '').trim().toLowerCase();
      if (!picked) {
        return {
          correct: false,
          marksAwarded: 0,
          maxMarks,
          message: 'Tap the meaning that fits best in the sentence.',
          misconceptionTag: 'empty_cloze'
        };
      }
      const correct = picked === expected;
      return {
        correct,
        marksAwarded: correct ? maxMarks : 0,
        maxMarks,
        message: correct
          ? `Spot on! ${question.explanation || ''}`.trim()
          : `Look back at the surrounding clues — "${p.answer}" fits best. ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `reading_${question.domain || 'vocab'}`
      };
    }

    if (mode === 'passage-evidence') {
      const rawIdx = submission?.sentenceIndex;
      const pickedIdx = rawIdx === null || rawIdx === undefined || rawIdx === '' ? NaN : Number(rawIdx);
      if (!Number.isInteger(pickedIdx) || pickedIdx < 0) {
        return {
          correct: false,
          marksAwarded: 0,
          maxMarks,
          message: 'Tap one proving sentence directly inside the reading passage first.',
          misconceptionTag: 'empty_evidence'
        };
      }
      const validIndices = Array.isArray(p.answerSentenceIndices) ? p.answerSentenceIndices : [];
      const correct = validIndices.includes(pickedIdx);
      const firstValid = validIndices[0] ?? 0;
      const bestSent = question.passage?.sentences?.[firstValid];
      return {
        correct,
        marksAwarded: correct ? maxMarks : 0,
        maxMarks,
        message: correct
          ? `Exact textual evidence! ${question.explanation || ''}`.trim()
          : `Look closer in Paragraph ${(bestSent?.para ?? 0) + 1}: “${bestSent?.text || ''}” ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `reading_${question.domain || 'evidence'}`
      };
    }

    if (mode === 'find-and-copy') {
      const userNorm = normalizeCopiedText(submission?.text);
      if (!userNorm) {
        return {
          correct: false,
          marksAwarded: 0,
          maxMarks,
          message: 'Copy a word or short phrase directly from the passage before checking.',
          misconceptionTag: 'empty_copy'
        };
      }
      const accepted = Array.isArray(p.acceptedAnswers) ? p.acceptedAnswers : [];
      const correct = accepted.some(ans => normalizeCopiedText(ans) === userNorm);
      return {
        correct,
        marksAwarded: correct ? maxMarks : 0,
        maxMarks,
        message: correct
          ? `Exact match! ${question.explanation || ''}`.trim()
          : `Re-scan ${p.paraCue || 'the passage'} carefully — exact phrase: “${accepted[0] || ''}”. ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `reading_${question.domain || 'retrieval'}`
      };
    }

    return {
      correct: false,
      marksAwarded: 0,
      maxMarks,
      message: 'Unsupported Reading question mode.'
    };
  },

  formatPrintable(question, idx) {
    const p = question.payload || {};
    const mode = question.interactionMode;
    const num = idx + 1;
    const wrapItem = inner => `<div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">${snippetHTML}${inner}</div>`;
    const snippetHTML = question.passage?.isMicroSnippet
      ? `<div style="margin:0 0 8px;padding:7px 10px;border-left:3px solid #0f766e;background:#f8fafc;border-radius:6px;font-size:0.86rem;line-height:1.45;">${(question.passage.paragraphs || []).map(p => formatInlineHTML(p)).join('<br/>')}</div>`
      : '';

    if (mode === 'mcq') {
      const opts = (p.options || [])
        .map(o => `${escapeHTML(o.id)}) ${formatInlineHTML(o.label)}`)
        .join('<br/>');
      const rightOpt = (p.options || []).find(o => o.id === p.answer);
      return {
        html: wrapItem(`<strong>${num}.</strong> ${formatInlineHTML(question.promptText)}<div style="margin-top:4px;font-size:0.86rem;line-height:1.4;">${opts}</div>`),
        displayAnswer: formatInlineHTML(rightOpt ? `${rightOpt.id}: ${rightOpt.label}` : String(p.answer || ''))
      };
    }

    if (mode === 'cloze') {
      const parts = p.sentenceParts || ['', ''];
      const sentence = `${formatInlineHTML(parts[0])} __________ ${formatInlineHTML(parts.slice(1).join(''))}`;
      const choices = (p.options || []).map(o => formatInlineHTML(o)).join(' / ');
      return {
        html: wrapItem(`<strong>${num}.</strong> ${formatInlineHTML(question.promptText)}<div style="margin:4px 0;">${sentence}</div><small>(${choices})</small>`),
        displayAnswer: formatInlineHTML(String(p.answer || ''))
      };
    }

    if (mode === 'passage-evidence') {
      const firstIdx = p.answerSentenceIndices?.[0] ?? 0;
      const sent = question.passage?.sentences?.[firstIdx];
      return {
        html: wrapItem(`<strong>${num}.</strong> ${formatInlineHTML(question.promptText)}<div style="margin-top:4px;"><small>Copy proving sentence:</small> ____________________</div>`),
        displayAnswer: formatInlineHTML(sent ? `Para ${(sent.para ?? 0) + 1}: “${sent.text}”` : `Sentence ${firstIdx + 1}`)
      };
    }

    if (mode === 'find-and-copy') {
      const cue = p.paraCue ? ` (${escapeHTML(p.paraCue)})` : '';
      return {
        html: wrapItem(`<strong>${num}.</strong> ${formatInlineHTML(question.promptText)}${cue}<div style="margin-top:6px;">Answer: ____________________</div>`),
        displayAnswer: formatInlineHTML(String(p.acceptedAnswers?.[0] || ''))
      };
    }

    return {
      html: wrapItem(`<strong>${num}.</strong> ${formatInlineHTML(question.promptText)}`),
      displayAnswer: formatInlineHTML(String(p.answer || ''))
    };
  },

  getConceptLesson(objectiveId) {
    return getReadingConceptLesson(objectiveId);
  },

  listConceptLessons(yearGroup) {
    return listReadingConceptLessons(yearGroup);
  }
};
