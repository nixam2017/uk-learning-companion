/**
 * Subject-agnostic Question Runner supporting Practice Sprints and Adaptive Diagnostic Evaluations.
 */

import { normalizeHint } from '../contracts.js';
import { platform } from '../platform.js';
import {
  escapeHTML,
  formatInlineHTML,
  stripInlineMarkdown,
  createStandardInputState,
  renderStandardQuestion,
  getReferenceBlock,
  renderPassageBookletHTML,
  renderReadFirstScreen,
  renderStudyBookletHTML,
  renderStudyFirstScreen
} from './standard_renderers.js';

const KID_READING_DOMAIN_LABELS = {
  '2a': 'Word Meaning',
  '2b': 'Fact Finding',
  '2c': 'Main Idea & Order',
  '2d': 'Clue Detective',
  '2e': 'Prediction',
  '2f': 'Text Structure',
  '2g': 'Writer’s Words',
  '2h': 'Comparisons'
};

function formatStageDomainLabel(question) {
  if (question?.moduleId === 'english-reading' && KID_READING_DOMAIN_LABELS[question.domain]) {
    return KID_READING_DOMAIN_LABELS[question.domain];
  }
  return question?.domain || '';
}
import { renderDockHTML, setupScratchpad, redrawScratchpad } from './dock.js';
import { findConceptLesson } from './lesson_view.js';
import { getSurpriseFactById } from '../../modules/shared/surprise_facts.js';
import {
  renderQuestTrailBar,
  renderChestPromptBox,
  renderSurpriseFactCard,
  renderQuestSummarySection
} from './quest_view.js';

export function formatClockSeconds(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function initQuestionInput(question, mod, settings) {
  if (question.interactionMode === 'custom' && typeof mod?.createCustomInputState === 'function') {
    return mod.createCustomInputState(question, settings);
  }
  return createStandardInputState();
}

export function renderStageScreen(ctx) {
  const { stageState, registry, settings } = ctx;
  const q = stageState.currentQuestion;
  if (!q) return '';

  const mod = registry.getModule(q.moduleId);
  const isEval = stageState.mode === 'evaluation';
  const isMock = Boolean(stageState.isMockSpelling) || (isEval && stageState.evalSession?.mode === 'mock');
  const isGameMode = Boolean(stageState.gameMode) && !isEval && !isMock;
  const totalCount = isEval ? stageState.evalSession.targetCount : stageState.items.length;
  const currentIdx = isEval ? stageState.evalSession.currentIndex : stageState.currentIdx;
  const refBlock = getReferenceBlock(q);
  const hasReference = Boolean(refBlock);
  const isPassageRef = refBlock?.kind === 'passage';
  const isMicroSnippet = Boolean(refBlock?.isMicroSnippet);
  const needsReadFirst = hasReference && !isMicroSnippet && !stageState.acknowledgedPassages?.[refBlock.id];
  const hidePassage = hasReference && !isMicroSnippet && Boolean(stageState.hidePassage);
  const showClueHighlight = Boolean(stageState.feedback) && (q.interactionMode !== 'passage-evidence' || stageState.solvedCurrent);

  const dots = Array.from({ length: totalCount }, (_, i) => {
    const out = stageState.outcomes[i];
    let cls = 'sprint-dot';
    let label = String(i + 1);
    if (i === currentIdx) cls += ' active';
    else if (out?.correct && !out.usedHint && out.firstTry !== false) { cls += ' solo'; label = '★'; }
    else if (out?.correct) { cls += ' hinted'; label = '💡'; }
    else if (out && !out.correct) { cls += ' missed'; label = '✕'; }
    return `<button class="${cls}" data-stage-jump="${i}" ${isEval || needsReadFirst ? 'disabled' : ''}>${label}</button>`;
  }).join('');

  const kidLevelLabel = q.tier === 1 ? 'Easy' : q.tier === 3 ? 'Challenge' : 'Medium';
  const hintsDisabled = isMock || (isEval && settings.evalHintPolicy === 'locked_until_miss' && !stageState.wrongAttemptOnCurrent);

  const diffChipsHTML = Array.isArray(stageState.feedback?.diff) && stageState.feedback.diff.length
    ? `
      <div class="spell-diff-wrap" aria-label="Letter-by-letter spelling check">
        <div class="spell-diff-row">
          ${stageState.feedback.diff.map(d => {
            if (d.status === 'match') return `<span class="spell-diff-tile match" title="Correct letter">${escapeHTML(d.ch)}</span>`;
            if (d.status === 'missing') return `<span class="spell-diff-tile missing" title="Missing letter">_</span>`;
            if (d.status === 'extra') return `<span class="spell-diff-tile extra" title="Extra letter">${escapeHTML(d.ch)}</span>`;
            return `<span class="spell-diff-tile wrong" title="Check this letter">${escapeHTML(d.ch)}</span>`;
          }).join('')}
        </div>
        <div class="brand-sub" style="font-size:0.78rem;margin-top:4px;">
          Green = right letter · Red = swap/extra · Dashed = missing letter
        </div>
      </div>
    `
    : '';

  const feedbackHTML = stageState.feedback
    ? `<div class="banner ${stageState.feedback.kind === 'ok' ? 'banner-ok' : 'banner-warn'}">
        <div>${formatInlineHTML(stageState.feedback.text)}</div>
        ${diffChipsHTML}
      </div>`
    : '';

  const hintIdx = stageState.hintStep;
  const hintObj = hintIdx > 0 ? normalizeHint(q.hints[Math.min(hintIdx - 1, q.hints.length - 1)], hintIdx - 1) : null;
  const hintVisual = hintObj && typeof mod?.renderHintVisual === 'function'
    ? mod.renderHintVisual(q, hintObj, stageState.hintState)
    : '';

  const hintDrawerHTML = hintIdx > 0 && hintObj
    ? `
      <div class="hint-drawer">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill pill-warn">Hint ${hintIdx} of ${q.hints.length} · ${formatInlineHTML(hintObj.title)}</span>
          <button class="btn btn-sm" id="hide-hint-btn">Hide</button>
        </div>
        <div style="font-size:0.95rem;">${formatInlineHTML(hintObj.text)}</div>
        ${hintVisual}
      </div>
    `
    : '';

  const hasNext = currentIdx + 1 < totalCount;
  const nextLabel = hasNext ? 'Next Question →' : (isEval ? 'View Gap Report →' : 'Finish Sprint →');

  const sub = stageState.submission;
  const hasAnyInput = Boolean(
    sub && (sub.choice || sub.text || (sub.sentenceIndex !== undefined && sub.sentenceIndex !== null))
  );

  const readingActionsHTML = hasReference && !needsReadFirst
    ? `
    <div class="reading-action-row">
      ${!stageState.solvedCurrent ? `
        <button class="btn btn-primary" id="check-answer-btn" style="flex:1;min-height:48px;font-size:1rem;">
          Check Answer
        </button>
      ` : `
        <button class="btn btn-primary" id="next-problem-btn" style="flex:1;min-height:48px;font-size:1rem;background:var(--success);border-color:var(--success);">
          ${nextLabel}
        </button>
      `}
      ${!stageState.solvedCurrent && stageState.wrongAttemptOnCurrent ? `
        <button class="btn" id="skip-wrong-next-btn" style="min-height:48px;font-size:0.95rem;">
          ${isEval ? `Record Gap &amp; ${nextLabel}` : `Skip &amp; ${nextLabel}`}
        </button>
      ` : ''}
      ${!stageState.solvedCurrent && hasAnyInput ? `
        <button class="btn btn-sm" id="pad-clear-btn">Clear</button>
      ` : ''}
    </div>
  `
    : '';

  const stageDomainLabel = formatStageDomainLabel(q);
  const headerRightHTML = needsReadFirst
    ? `
      <span class="pill pill-accent" style="border-left:4px solid ${escapeHTML(mod?.accentColor || 'var(--primary)')};">
        ${escapeHTML(mod?.title || q.moduleId)} · Step 1: ${isPassageRef ? 'Read First' : 'Study Guide First'}
      </span>
    `
    : `
      <span class="pill pill-accent" style="border-left:4px solid ${escapeHTML(mod?.accentColor || 'var(--primary)')};">
        ${escapeHTML(mod?.title || q.moduleId)} · ${escapeHTML(stageDomainLabel)} · ${kidLevelLabel}
      </span>
      ${q.adaptiveReason && isEval ? `<span class="pill">${escapeHTML(q.adaptiveReason)}</span>` : ''}
      <button class="btn btn-sm" id="read-aloud-btn">🔊 Read</button>
      <button class="btn btn-sm btn-warning" id="hint-advance-btn" ${hintsDisabled ? 'disabled title="Locked until first check in evaluation mode"' : ''}>
        ${hintsDisabled ? '🔒 Hint' : `Hint (${hintIdx}/${q.hints.length})`}
      </button>
    `;

  const referenceBookletHTML = hasReference && !needsReadFirst && !hidePassage
    ? (isPassageRef
        ? renderPassageBookletHTML(q, stageState.inputState, { showHideBtn: !isMicroSnippet, showClueHighlight })
        : renderStudyBookletHTML(q, { showHideBtn: true }))
    : '';

  const collapsedPassageBarHTML = hasReference && hidePassage
    ? `
      <div class="card passage-collapsed-bar">
        <div>
          <span class="pill pill-accent">${isPassageRef ? 'Reading Text Hidden' : 'Study Guide Hidden'}</span>
          <strong style="margin-left:8px;">${formatInlineHTML(refBlock.title)}</strong>
          ${q.interactionMode === 'passage-evidence' ? '<div class="brand-sub" style="margin-top:4px;">Tap Show Passage to pick your proving sentence.</div>' : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="passage-read-aloud-btn">🔊 ${isPassageRef ? 'Read Passage' : 'Read Guide'}</button>
          <button type="button" class="btn btn-sm btn-primary" id="toggle-passage-btn">📖 ${isPassageRef ? 'Show Passage' : 'Show Guide'}</button>
        </div>
      </div>
    `
    : '';

  const questRevealHTML = isGameMode && stageState.solvedCurrent
    ? (stageState.questPendingChest
        ? renderChestPromptBox(stageState.questPendingChest)
        : stageState.questRevealedOnCurrent
          ? renderSurpriseFactCard(getSurpriseFactById(stageState.questRevealedOnCurrent.factId), {
              isNew: stageState.questRevealedOnCurrent.isNew,
              reason: stageState.questRevealedOnCurrent.reason
            })
          : '')
    : '';

  const questionColumnHTML = `
    <div>
      <div class="card problem-card">
        ${hasReference ? `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="brand-sub" style="font-weight:700;">Question ${currentIdx + 1} of ${totalCount}</span>
            ${!hidePassage ? `<span class="brand-sub">Use the ${isPassageRef ? 'text' : 'study guide'} on the left to check clues</span>` : ''}
          </div>
        ` : ''}
        <div id="module-question-mount"></div>
        ${feedbackHTML}
        ${questRevealHTML}
        ${hasReference ? readingActionsHTML : ''}
      </div>
      ${hintDrawerHTML}
    </div>
  `;

  const dockHTML = !hasReference
    ? renderDockHTML({
        dockMode: stageState.dockMode,
        usesNumpad: Boolean(q.usesNumpad),
        isSpellInput: q.interactionMode === 'spell-input',
        solvedCurrent: stageState.solvedCurrent,
        wrongAttemptOnCurrent: stageState.wrongAttemptOnCurrent,
        hasNext,
        isEvaluation: isEval
      })
    : '';

  let bodyStageHTML = '';
  if (needsReadFirst) {
    bodyStageHTML = isPassageRef
      ? renderReadFirstScreen({ question: q, totalCount, currentIdx, isEvaluation: isEval })
      : renderStudyFirstScreen({ question: q, totalCount, currentIdx, isEvaluation: isEval });
  } else if (hasReference) {
    bodyStageHTML = `
      <div class="reading-stage-layout${hidePassage ? ' passage-hidden' : ''}">
        ${!hidePassage ? `<div>${referenceBookletHTML}</div>` : ''}
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${collapsedPassageBarHTML}
          ${questionColumnHTML}
        </div>
      </div>
    `;
  } else {
    bodyStageHTML = `
      <div class="stage-layout">
        ${questionColumnHTML}
        ${dockHTML}
      </div>
    `;
  }

  return `
    <section>
      <div class="card sprint-header">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-sm" id="stage-exit-btn">← Back</button>
          ${isGameMode ? '' : `<div class="dot-strip">${dots}</div>`}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${stageState.timerEnabled ? `<span class="pacing-badge tabular-nums">⏱ <span id="sats-timer-readout">${formatClockSeconds(stageState.elapsedSeconds)}</span></span>` : ''}
          ${headerRightHTML}
        </div>
      </div>

      ${isGameMode ? renderQuestTrailBar({ stageState, totalCount, currentIdx }) : ''}
      ${bodyStageHTML}
    </section>
  `;
}

export function mountStageQuestion(ctx) {
  const { stageState, registry, settings, onRender } = ctx;
  const q = stageState.currentQuestion;
  if (!q) return;

  const mount = document.getElementById('module-question-mount');
  if (mount) {
    const mod = registry.getModule(q.moduleId);
    const isMock = Boolean(stageState.isMockSpelling) || (stageState.mode === 'evaluation' && stageState.evalSession?.mode === 'mock');
    const rendererCtx = {
      settings,
      isMock,
      getInputState: () => stageState.inputState,
      setInputState: next => { stageState.inputState = next; },
      setSubmission: sub => { stageState.submission = sub; },
      requestRender: () => onRender()
    };

    if (q.interactionMode === 'custom' && typeof mod?.renderCustomQuestion === 'function') {
      mod.renderCustomQuestion(mount, q, rendererCtx);
    } else {
      renderStandardQuestion(mount, q, rendererCtx);
    }
  }

  // Bind Passage Booklet & Read-First interactions (evidence sentence clicks & passage read-aloud)
  document.querySelectorAll('[data-evidence-idx]').forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.evidenceIdx);
      stageState.inputState = { ...stageState.inputState, selectedSentenceIdx: idx };
      stageState.submission = { sentenceIndex: idx };
      onRender();
    };
  });

  const readPassageBtn = document.getElementById('passage-read-aloud-btn');
  const activeRef = getReferenceBlock(q);
  if (readPassageBtn && activeRef) {
    readPassageBtn.onclick = () => {
      const fullText = activeRef.paragraphs
        ? `${activeRef.title}. ${activeRef.paragraphs.join(' ')}`
        : `${activeRef.title}. ${(activeRef.sentences || []).map(s => s.text).join(' ')}`;
      platform.speakText(stripInlineMarkdown(fullText));
    };
  }

  if (stageState.dockMode === 'scratch') {
    setupScratchpad(stageState.strokes, () => redrawScratchpad(stageState.strokes));
  }

  if (!stageState.solvedCurrent) {
    const textFocusEl = document.getElementById('spell-text-input') || document.getElementById('copy-text-input');
    if (textFocusEl && typeof textFocusEl.focus === 'function') {
      textFocusEl.focus({ preventScroll: true });
      if (typeof textFocusEl.setSelectionRange === 'function') {
        const end = textFocusEl.value.length;
        textFocusEl.setSelectionRange(end, end);
      }
    }
  }
}

export function renderPracticeSummary(ctx) {
  const { stageState, registry } = ctx;
  const outcomes = stageState.outcomes.filter(Boolean);
  const solo = outcomes.filter(o => o.correct && !o.usedHint && o.firstTry !== false).length;
  const hinted = outcomes.filter(o => o.correct && (o.usedHint || o.firstTry === false)).length;

  // Surface relevant concept lessons at the END of the sprint for any missed/hinted items
  const reviewLessons = [];
  const seenLessonIds = new Set();
  (stageState.items || []).forEach((item, i) => {
    const out = stageState.outcomes[i];
    if (!out || !out.correct || out.usedHint || out.firstTry === false) {
      const lesson = findConceptLesson(registry, item.objectiveId);
      if (lesson && !seenLessonIds.has(lesson.id)) {
        seenLessonIds.add(lesson.id);
        reviewLessons.push(lesson);
      }
    }
  });

  const missedSpellings = [];
  const seenSpellWords = new Set();
  (stageState.items || []).forEach((item, i) => {
    const out = stageState.outcomes[i];
    const word = item.interactionMode === 'spell-input'
      ? item.payload?.word
      : item.spellingMode === 'options'
        ? item.payload?.answer
        : item.spellingMode === 'proofread'
          ? item.payload?.correction
          : null;
    if (word && (!out || !out.correct || out.usedHint || out.firstTry === false)) {
      const key = String(word).toLowerCase();
      if (!seenSpellWords.has(key)) {
        seenSpellWords.add(key);
        missedSpellings.push({
          word: String(word),
          mnemonic: item.payload?.mnemonic || '',
          index: i
        });
      }
    }
  });

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:22px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <span class="pill pill-ok">${stageState.gameMode ? 'Quest Complete' : 'Session Complete'}</span>
            <h2 style="margin:6px 0 2px;">${escapeHTML(stageState.label || 'Practice Sprint')} (${outcomes.length} Questions)</h2>
            <div class="brand-sub">Progress and objective mastery updated automatically.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-nav="home">🎯 Back to Today</button>
            <button class="btn" data-kid-nav="explore">🗺️ Explore Subjects</button>
            ${stageState.parentUnlocked ? `
              <button class="btn" data-nav="evaluate">📊 View Gaps</button>
              <button class="btn" id="summary-print-btn">🖨️ Print Sheet</button>
            ` : ''}
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat-box">
            <div class="brand-sub">Solved Solo</div>
            <div style="font-size:1.7rem;font-weight:800;color:var(--success);" class="tabular-nums">${solo} ★</div>
            <div class="brand-sub">First-try without hints</div>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Solved with Scaffold</div>
            <div style="font-size:1.7rem;font-weight:800;color:var(--warning);" class="tabular-nums">${hinted} 💡</div>
            <div class="brand-sub">Completed using hints or retries</div>
          </div>
          <div class="stat-box">
            <div class="brand-sub">${stageState.timerEnabled ? 'Timed Pacing' : (stageState.parentUnlocked ? 'Next Step' : 'Next Adventure')}</div>
            <div style="font-size:1.25rem;font-weight:800;" class="tabular-nums">
              ${stageState.timerEnabled
                ? formatClockSeconds(stageState.elapsedSeconds)
                : (stageState.parentUnlocked ? 'Try a Random Eval' : 'Keep Exploring!')}
            </div>
            <div class="brand-sub">${stageState.timerEnabled
              ? 'Target ~45s per question'
              : (stageState.parentUnlocked ? 'Probe deeper gaps across subjects' : 'Try another subject in Explore or return to Today.')}</div>
          </div>
        </div>

        ${renderQuestSummarySection({ stageState })}

        ${missedSpellings.length ? `
          <div class="stat-box" style="border-left:4px solid var(--warning);display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <strong>Words to Practise Again (${missedSpellings.length})</strong>
                <div class="brand-sub">Spot the tricky letters below, then retry these exact words to lock them in memory.</div>
              </div>
              <button type="button" class="btn btn-sm btn-primary" id="retry-missed-spelling-btn">🔁 Retry Missed Words →</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${missedSpellings.map(ms => `
                <div class="pill" style="display:inline-flex;gap:6px;align-items:center;padding:6px 10px;">
                  <strong>${escapeHTML(ms.word)}</strong>
                  ${ms.mnemonic ? `<span class="brand-sub" style="font-size:0.78rem;">· ${escapeHTML(ms.mnemonic)}</span>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${reviewLessons.length ? `
          <div class="stat-box" style="border-left:4px solid var(--primary);display:flex;flex-direction:column;gap:8px;">
            <strong>Concepts Worth Reviewing</strong>
            <div class="brand-sub">Notice any tricky spots? Walk through the visual model before your next sprint:</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${reviewLessons.map(l => `
                <button class="btn btn-sm btn-primary" data-open-lesson="${escapeHTML(l.objectiveId)}">📖 ${escapeHTML(l.shortLabel || l.title)} →</button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

export function speakCurrentQuestion(question) {
  if (!question) return;
  if (question.interactionMode === 'spell-input' && Array.isArray(question.payload?.dictationSegments) && question.payload.dictationSegments.length === 3) {
    platform.speakSequence(question.payload.dictationSegments.map(s => stripInlineMarkdown(s)), { rate: 0.92, pauseMs: 850 });
    return;
  }
  if (question.speechText) platform.speakText(stripInlineMarkdown(question.speechText));
}
