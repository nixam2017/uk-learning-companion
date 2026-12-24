/**
 * UK National Curriculum Primary Science Subject Module (SubjectModule v1.0, role: 'study').
 * Self-contained Years 3 & 6 Study Units with SVG diagrams, Knowledge Checks & Animated Concept Lessons.
 */

import { CONTRACT_VERSION } from '../../core/contracts.js';
import { SCIENCE_OBJECTIVES, SCIENCE_TOPICS } from './curriculum.js';
import { generateScienceQuestion } from './generators.js';
import { getScienceConceptLesson, listScienceConceptLessons } from './lessons.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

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
  id: 'science',
  role: 'study',
  title: 'Science',
  description:
    'KS2 Primary Science Study Area (Years 3 & 6): illustrated study guides, animated scientific concepts, and fair-test reasoning.',
  version: '1.0.0',
  accentColor: '#0284c7',
  supportedYears: ['year3', 'year6'],

  getCurriculum() {
    return {
      topics: SCIENCE_TOPICS,
      objectives: SCIENCE_OBJECTIVES
    };
  },

  generateQuestion(request) {
    return generateScienceQuestion(request);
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
          ? `Well reasoned! ${question.explanation || ''}`.trim()
          : `Not quite — ${target}${rightOpt ? ` (“${rightOpt.label}”)` : ''} is right. ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `science_${question.domain || 'concept'}`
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
          message: 'Tap the scientific statement that completes the sentence.',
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
          : `Check your Study Guide again — "${p.answer}" completes it accurately. ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `science_${question.domain || 'concept'}`
      };
    }

    if (mode === 'find-and-copy') {
      const userNorm = normalizeCopiedText(submission?.text);
      if (!userNorm) {
        return {
          correct: false,
          marksAwarded: 0,
          maxMarks,
          message: 'Copy the scientific term directly from the Study Guide before checking.',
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
          ? `Exact scientific term! ${question.explanation || ''}`.trim()
          : `Check ${p.paraCue || 'the Study Guide'} — expected key term: “${accepted[0] || ''}”. ${question.explanation || ''}`.trim(),
        misconceptionTag: correct ? null : `science_${question.domain || 'vocab'}`
      };
    }

    return {
      correct: false,
      marksAwarded: 0,
      maxMarks,
      message: 'Unsupported Science question mode.'
    };
  },

  formatPrintable(question, idx) {
    const p = question.payload || {};
    const mode = question.interactionMode;
    const num = idx + 1;
    const wrapItem = inner => `<div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">${inner}</div>`;

    if (mode === 'mcq') {
      const opts = (p.options || [])
        .map(o => `${esc(o.id)}) ${esc(o.label)}`)
        .join('<br/>');
      const rightOpt = (p.options || []).find(o => o.id === p.answer);
      return {
        html: wrapItem(`<strong>${num}.</strong> ${esc(question.promptText)}<div style="margin-top:4px;font-size:0.86rem;line-height:1.4;">${opts}</div>`),
        displayAnswer: esc(rightOpt ? `${rightOpt.id}: ${rightOpt.label}` : String(p.answer || ''))
      };
    }

    if (mode === 'cloze') {
      const parts = p.sentenceParts || ['', ''];
      const sentence = `${esc(parts[0])} __________ ${esc(parts.slice(1).join(''))}`;
      const choices = (p.options || []).map(o => esc(o)).join(' / ');
      return {
        html: wrapItem(`<strong>${num}.</strong> ${esc(question.promptText)}<div style="margin:4px 0;">${sentence}</div><small>(${choices})</small>`),
        displayAnswer: esc(String(p.answer || ''))
      };
    }

    if (mode === 'find-and-copy') {
      const cue = p.paraCue ? ` (${esc(p.paraCue)})` : '';
      return {
        html: wrapItem(`<strong>${num}.</strong> ${esc(question.promptText)}${cue}<div style="margin-top:6px;">Answer: ____________________</div>`),
        displayAnswer: esc(String(p.acceptedAnswers?.[0] || ''))
      };
    }

    return {
      html: wrapItem(`<strong>${num}.</strong> ${esc(question.promptText)}`),
      displayAnswer: esc(String(p.answer || ''))
    };
  },

  getConceptLesson(objectiveId) {
    return getScienceConceptLesson(objectiveId);
  },

  listConceptLessons(yearGroup) {
    return listScienceConceptLessons(yearGroup);
  }
};
