/**
 * Shared Study Module Engine for Broader Curriculum Study Area Subjects.
 * Unifies question deduplication, Study Guide attachment, rich Lesson Explorer lookup,
 * answer validation, and worksheet print formatting across Science, History, Geography,
 * Computing, and English Writing without duplicating engine boilerplate.
 */

import { CONTRACT_VERSION, escapeHTML, formatInlineHTML, stripInlineMarkdown, normalizeHint, normalizeTier } from '../../core/contracts.js';
import { enrichStudyUnit } from './study_enrichment.js';

function normalizeCopiedText(val) {
  return String(val || '')
    .trim()
    .replace(/^[“”"'‘’]+|[“”"'‘’.,;:!?]+$/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function shuffleWithRng(list, rng) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function closestTierSubset(items, targetTier) {
  if (!items.length) return items;
  let bestDist = Infinity;
  for (const it of items) {
    const d = Math.abs(it.question.tier - targetTier);
    if (d < bestDist) bestDist = d;
  }
  return items.filter(it => Math.abs(it.question.tier - targetTier) === bestDist);
}

function clonePayload(q, rng) {
  const p = q.payload || {};
  if (q.interactionMode === 'mcq') {
    return {
      ...p,
      options: (p.options || []).map(o => ({ ...o }))
    };
  }
  if (q.interactionMode === 'cloze') {
    return {
      ...p,
      sentenceParts: [...(p.sentenceParts || ['', ''])],
      options: shuffleWithRng(p.options || [], rng)
    };
  }
  if (q.interactionMode === 'find-and-copy') {
    return {
      ...p,
      acceptedAnswers: [...(p.acceptedAnswers || [])]
    };
  }
  return { ...p };
}

export function checkStudySubmission(question, submission) {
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
        ? `Spot on! ${question.explanation || ''}`.trim()
        : `Not quite — ${target}${rightOpt ? ` (“${rightOpt.label}”)` : ''} fits best. ${question.explanation || ''}`.trim(),
      misconceptionTag: correct ? null : `${question.moduleId}_${question.domain || 'concept'}`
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
        message: 'Tap the option that completes the statement accurately.',
        misconceptionTag: 'empty_cloze'
      };
    }
    const correct = picked === expected;
    return {
      correct,
      marksAwarded: correct ? maxMarks : 0,
      maxMarks,
      message: correct
        ? `Well done! ${question.explanation || ''}`.trim()
        : `Check your Study Guide — “${p.answer}” completes it accurately. ${question.explanation || ''}`.trim(),
      misconceptionTag: correct ? null : `${question.moduleId}_${question.domain || 'concept'}`
    };
  }

  if (mode === 'find-and-copy') {
    const userNorm = normalizeCopiedText(submission?.text);
    if (!userNorm) {
      return {
        correct: false,
        marksAwarded: 0,
        maxMarks,
        message: 'Copy the key term directly from the Study Guide before checking.',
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
        ? `Exact term! ${question.explanation || ''}`.trim()
        : `Check ${p.paraCue || 'the Study Guide'} — expected key term: “${accepted[0] || ''}”. ${question.explanation || ''}`.trim(),
      misconceptionTag: correct ? null : `${question.moduleId}_${question.domain || 'vocab'}`
    };
  }

  return {
    correct: false,
    marksAwarded: 0,
    maxMarks,
    message: 'Unsupported Study question mode.'
  };
}

export function formatStudyPrintable(question, idx) {
  const p = question.payload || {};
  const mode = question.interactionMode;
  const num = idx + 1;
  const wrapItem = inner =>
    `<div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">${inner}</div>`;

  if (mode === 'mcq') {
    const opts = (p.options || []).map(o => `${escapeHTML(o.id)}) ${formatInlineHTML(o.label)}`).join('<br/>');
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
}

/**
 * Factory creating a complete SubjectModule v1.0 (`role: 'study'`) from curriculum data + SVG renderer.
 */
export function createStudyModule({
  id,
  title,
  icon = '📚',
  tagline = '',
  description,
  version = '1.0.0',
  role = 'study',
  accentColor = '#0284c7',
  supportedYears = ['year3', 'year6'],
  topics = [],
  objectives = [],
  units = [],
  lessons = [],
  renderDiagram = () => ''
}) {
  const enrichedUnits = units.map(u => enrichStudyUnit(u));
  const allItems = enrichedUnits.flatMap(unit =>
    unit.questions.map(q => ({
      unit,
      question: q,
      contentKey: `${id}:${unit.id}:${q.id}`
    }))
  );
  const unitByTopicId = new Map(enrichedUnits.map(u => [u.topicId, u]));

  function buildStudyUnitView(topicId) {
    const unit = unitByTopicId.get(topicId);
    if (!unit) return null;
    return {
      ...unit,
      moduleId: id,
      moduleTitle: title,
      accentColor,
      diagramHTML: renderDiagram(unit.diagramKind, unit)
    };
  }

  function adaptLesson(lesson, targetObjectiveId) {
    if (!targetObjectiveId) return lesson;
    const isY3 = String(targetObjectiveId).includes('.year3.');
    return {
      ...lesson,
      yearGroup: isY3 ? 'year3' : 'year6',
      objectiveId: isY3 && lesson.y3ObjectiveId ? lesson.y3ObjectiveId : targetObjectiveId
    };
  }

  return {
    contractVersion: CONTRACT_VERSION,
    id,
    role,
    title,
    icon,
    tagline,
    description,
    version,
    accentColor,
    supportedYears,

    getCurriculum() {
      return { topics, objectives };
    },

    getStudyUnits(yearGroup = null) {
      const filtered = yearGroup ? enrichedUnits.filter(u => u.yearGroup === yearGroup) : enrichedUnits;
      return filtered.map(u => buildStudyUnitView(u.topicId));
    },

    getStudyUnit(topicId) {
      return buildStudyUnitView(topicId);
    },

    generateQuestion(req = {}) {
      const rng = typeof req.rng === 'function' ? req.rng : Math.random;
      const targetTier = normalizeTier(req.tier || 2);
      const yearGroup = req.yearGroup === 'year6' ? 'year6' : 'year3';
      const excludeSet = req.excludeKeys instanceof Set
        ? req.excludeKeys
        : new Set(Array.isArray(req.excludeKeys) ? req.excludeKeys : []);

      const byYear = allItems.filter(it => it.unit.yearGroup === yearGroup);
      const yearPool = byYear.length ? byYear : allItems;
      const freshInYear = yearPool.filter(it => !excludeSet.has(it.contentKey));

      const pickFrom = groups => {
        for (const group of groups) {
          if (group.length > 0) {
            const balanced = closestTierSubset(group, targetTier);
            return balanced[Math.floor(rng() * balanced.length)];
          }
        }
        return null;
      };

      let chosen = null;
      if (req.objectiveId) {
        const objId = req.objectiveId;
        const objFresh = freshInYear.filter(it => it.unit.objectiveId === objId);
        chosen = pickFrom([
          req.preferredPassageId ? objFresh.filter(it => it.unit.id === req.preferredPassageId && it.question.tier === targetTier) : [],
          req.preferredPassageId ? objFresh.filter(it => it.unit.id === req.preferredPassageId) : [],
          objFresh.filter(it => it.question.tier === targetTier),
          objFresh,
          freshInYear,
          yearPool.filter(it => it.unit.objectiveId === objId),
          yearPool
        ]);
      } else if (req.topicId) {
        const tFresh = freshInYear.filter(it => it.unit.topicId === req.topicId);
        chosen = pickFrom([
          req.preferredPassageId ? tFresh.filter(it => it.unit.id === req.preferredPassageId && it.question.tier === targetTier) : [],
          req.preferredPassageId ? tFresh.filter(it => it.unit.id === req.preferredPassageId) : [],
          tFresh.filter(it => it.question.tier === targetTier),
          tFresh,
          freshInYear,
          yearPool.filter(it => it.unit.topicId === req.topicId),
          yearPool
        ]);
      } else {
        chosen = pickFrom([
          req.preferredPassageId ? freshInYear.filter(it => it.unit.id === req.preferredPassageId && it.question.tier === targetTier) : [],
          req.preferredPassageId ? freshInYear.filter(it => it.unit.id === req.preferredPassageId) : [],
          freshInYear.filter(it => it.question.tier === targetTier),
          freshInYear,
          yearPool
        ]);
      }

      const { unit, question, contentKey } = chosen;
      const actualTier = normalizeTier(question.tier);

      return {
        id: `${question.id}_${Math.floor(rng() * 1e6).toString(36)}`,
        contentKey,
        moduleId: id,
        objectiveId: unit.objectiveId,
        yearGroup: unit.yearGroup,
        domain: unit.domain,
        topicId: unit.topicId,
        tier: actualTier,
        patternTag: `${unit.domain.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${question.interactionMode}`,
        examTags: [],
        kind: question.interactionMode,
        interactionMode: question.interactionMode,
        usesNumpad: false,
        marks: question.marks || 1,
        expectedSeconds: actualTier === 1 ? 25 : actualTier === 2 ? 35 : 50,
        promptText: question.promptText,
        speechText: stripInlineMarkdown(question.promptText),
        hints: [
          question.hints?.[0] || `Check the "${unit.title}" Study Guide points.`,
          question.hints?.[1] || 'Look closely at the diagram and key vocabulary.',
          question.hints?.[2] || question.explanation || 'Review the matching numbered point.'
        ].map(h => normalizeHint(h)),
        explanation: question.explanation || '',
        studyCard: {
          id: unit.id,
          title: unit.title,
          genre: unit.genre,
          paragraphs: [...unit.paragraphs],
          keyWords: [...(unit.keyWords || [])],
          diagramHTML: renderDiagram(unit.diagramKind, unit)
        },
        payload: clonePayload(question, rng)
      };
    },

    checkSubmission(question, submission) {
      return checkStudySubmission(question, submission);
    },

    formatPrintable(question, idx) {
      return formatStudyPrintable(question, idx);
    },

    getConceptLesson(objectiveId) {
      if (!objectiveId || !lessons.length) return null;
      const exact = lessons.find(l => l.objectiveId === objectiveId || l.y3ObjectiveId === objectiveId);
      if (exact) return adaptLesson(exact, objectiveId);
      const covered = lessons.find(l => (l.coversObjectives || []).includes(objectiveId));
      return covered ? adaptLesson(covered, objectiveId) : null;
    },

    listConceptLessons(yearGroup = null) {
      if (!yearGroup) return lessons;
      const yearSpecific = lessons.filter(l => (
        l.yearGroup === yearGroup || (!l.topicId && Boolean(l.y3ObjectiveId) && yearGroup === 'year3')
      ));
      const pool = yearSpecific.length > 0 ? yearSpecific : lessons;
      return pool.map(l => ({
        ...l,
        yearGroup,
        objectiveId: yearGroup === 'year3' && l.y3ObjectiveId ? l.y3ObjectiveId : l.objectiveId
      }));
    }
  };
}
