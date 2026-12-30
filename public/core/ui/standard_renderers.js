/**
 * Core standard renderers ('token-select', 'cloze', 'mcq', 'spell-input', 'passage-evidence', 'find-and-copy', 'numeric')
 * plus shared Passage Booklet renderer and HTML escape helper.
 */

import { platform } from '../platform.js';
import { escapeHTML, formatInlineHTML, stripInlineMarkdown } from '../contracts.js';

export { escapeHTML, formatInlineHTML, stripInlineMarkdown };

export function createStandardInputState() {
  return { choice: null, selectedIndex: null, selectedSentenceIdx: null, typed: '', value: '' };
}

export function getCueParaIndex(question) {
  const cueSrc = `${question?.payload?.paraCue || ''} ${question?.promptText || ''}`;
  const match = cueSrc.match(/\b(?:paragraph|stanza|point)\s+(\d+)/i);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isInteger(num) && num >= 1 ? num - 1 : null;
}

function formatPassageParagraphsHTML(passage, {
  isEvidenceMode = false,
  pickedIdx = null,
  highlightTerm = null,
  cueParaIdx = null,
  clueIndices = []
} = {}) {
  const clueSet = new Set(Array.isArray(clueIndices) ? clueIndices : []);
  const formatSentenceText = text => {
    const formatted = formatInlineHTML(text);
    if (!highlightTerm) return formatted;
    const safeTerm = highlightTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b(${safeTerm})\\b`, 'gi');
    return formatted
      .split(/(<[^>]+>)/g)
      .map(seg => (seg.startsWith('<') ? seg : seg.replace(re, '<mark class="passage-vocab-mark">$1</mark>')))
      .join('');
  };

  if (Array.isArray(passage.sentences) && passage.sentences.length) {
    const byPara = new Map();
    passage.sentences.forEach((s, idx) => {
      const pIdx = s.para ?? 0;
      if (!byPara.has(pIdx)) byPara.set(pIdx, []);
      byPara.get(pIdx).push({ ...s, idx });
    });

    return [...byPara.entries()].map(([pIdx, sentList]) => {
      const cueCls = cueParaIdx === pIdx ? ' active-cue' : '';
      return `
        <p class="passage-para${cueCls}">
          ${passage.isMicroSnippet ? '' : `<span class="passage-para-num${cueCls}">${pIdx + 1}</span>`}
          ${sentList.map(s => {
            const isClue = clueSet.has(s.idx);
            if (isEvidenceMode) {
              const selected = pickedIdx === s.idx;
              return `<button type="button" class="passage-sent-btn ${selected ? 'selected' : ''} ${isClue ? 'clue-highlight' : ''}" data-evidence-idx="${s.idx}">${formatSentenceText(s.text)}</button>`;
            }
            return isClue
              ? `<mark class="passage-clue-mark">${formatSentenceText(s.text)}</mark>`
              : `<span>${formatSentenceText(s.text)}</span>`;
          }).join(' ')}
        </p>
      `;
    }).join('');
  }

  if (Array.isArray(passage.paragraphs)) {
    return passage.paragraphs.map((para, pIdx) => {
      const cueCls = cueParaIdx === pIdx ? ' active-cue' : '';
      return `<p class="passage-para${cueCls}"><span class="passage-para-num${cueCls}">${pIdx + 1}</span>${formatSentenceText(para)}</p>`;
    }).join('');
  }

  return '';
}

export function renderReadFirstScreen({ question, totalCount = 6, currentIdx = 0, isEvaluation = false } = {}) {
  const passage = question?.passage;
  if (!passage) return '';

  const fullText = (passage.paragraphs || []).join(' ');
  const wordCount = fullText.trim() ? fullText.trim().split(/\s+/).length : 0;
  const readMinutes = Math.max(1, Math.round(wordCount / 130));
  const paraCount = (passage.paragraphs || []).length;
  const isMidSession = currentIdx > 0;
  const remainingCount = Math.max(1, totalCount - currentIdx);
  const ctaLabel = isMidSession
    ? (isEvaluation ? `I’ve Finished Reading — Continue Question ${currentIdx + 1} →` : `I’ve Finished Reading — Next Questions (${remainingCount}) →`)
    : `I’ve Finished Reading — Start Questions (${totalCount}) →`;

  return `
    <article class="card read-first-card">
      <div class="passage-header">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
            <span class="pill pill-accent">${escapeHTML(passage.genre || 'Reading Text')}</span>
            <span class="pill">~${readMinutes} min read · ${paraCount} paragraphs</span>
          </div>
          <h2 style="margin:4px 0 2px;font-size:1.38rem;">${formatInlineHTML(passage.title)}</h2>
          <div class="brand-sub">
            ${isMidSession ? 'New passage ahead — take a moment to read carefully before answering.' : 'Read the text carefully first. It will stay open beside every question so you can check clues.'}
          </div>
        </div>
        <button type="button" class="btn btn-sm" id="passage-read-aloud-btn">🔊 Read Passage</button>
      </div>

      <div class="read-first-body">
        ${formatPassageParagraphsHTML(passage)}
      </div>

      <div class="read-first-footer">
        <span class="brand-sub">Paragraph numbers <strong>[1]–[${paraCount}]</strong> help you find evidence quickly later.</span>
        <button type="button" class="btn btn-primary" id="start-reading-questions-btn" style="min-height:48px;font-size:1rem;">
          ${escapeHTML(ctaLabel)}
        </button>
      </div>
    </article>
  `;
}

export function getReferenceBlock(question) {
  if (question?.passage?.id) {
    return { kind: 'passage', ...question.passage };
  }
  if (question?.studyCard?.id) {
    return { kind: 'study', ...question.studyCard };
  }
  return null;
}

export function renderStudyFirstScreen({ question, totalCount = 6, currentIdx = 0, isEvaluation = false } = {}) {
  const card = question?.studyCard;
  if (!card) return '';

  const points = Array.isArray(card.paragraphs) ? card.paragraphs : [];
  const keyWords = Array.isArray(card.keyWords) ? card.keyWords : [];
  const isMidSession = currentIdx > 0;
  const remainingCount = Math.max(1, totalCount - currentIdx);
  const ctaLabel = isMidSession
    ? (isEvaluation ? `I’ve Studied This — Continue Question ${currentIdx + 1} →` : `I’ve Studied This — Next Questions (${remainingCount}) →`)
    : `I’ve Studied This — Start Questions (${totalCount}) →`;

  return `
    <article class="card read-first-card" style="border-top-color:#0284c7;">
      <div class="passage-header">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
            <span class="pill pill-accent">${escapeHTML(card.genre || 'Study Guide')}</span>
            <span class="pill">Study First · ${points.length} key points</span>
          </div>
          <h2 style="margin:4px 0 2px;font-size:1.38rem;">${formatInlineHTML(card.title)}</h2>
          <div class="brand-sub">
            Review the diagram and key ideas before checking what stuck. This study card stays open beside every question.
          </div>
        </div>
        <button type="button" class="btn btn-sm" id="passage-read-aloud-btn">🔊 Read Guide</button>
      </div>

      ${card.diagramHTML ? `<div class="lesson-visual-box">${card.diagramHTML}</div>` : ''}

      <div class="read-first-body">
        ${points.map((pt, i) => `
          <p class="passage-para"><span class="passage-para-num" style="background:#e0f2fe;color:#0369a1;">${i + 1}</span>${formatInlineHTML(pt)}</p>
        `).join('')}
      </div>

      ${keyWords.length ? `
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="brand-sub" style="font-weight:700;">Key Vocabulary:</span>
          ${keyWords.map(kw => `<span class="pill">${escapeHTML(kw)}</span>`).join('')}
        </div>
      ` : ''}

      <div class="read-first-footer">
        <span class="brand-sub">Self-paced Study Guide — take your time and look back at clues anytime.</span>
        <button type="button" class="btn btn-primary" id="start-reading-questions-btn" style="min-height:48px;font-size:1rem;">
          ${escapeHTML(ctaLabel)}
        </button>
      </div>
    </article>
  `;
}

export function renderStudyBookletHTML(question, { showHideBtn = false } = {}) {
  const card = question?.studyCard;
  if (!card) return '';

  const points = Array.isArray(card.paragraphs) ? card.paragraphs : [];
  const keyWords = Array.isArray(card.keyWords) ? card.keyWords : [];
  const cueIdx = getCueParaIndex(question);

  return `
    <article class="card passage-booklet" style="border-top-color:#0284c7;">
      <div class="passage-header">
        <div>
          <span class="pill pill-accent">${escapeHTML(card.genre || 'Study Guide')}</span>
          <h3 style="margin:6px 0 2px;font-size:1.12rem;">${formatInlineHTML(card.title)}</h3>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="passage-read-aloud-btn">🔊 Read Guide</button>
          ${showHideBtn ? '<button type="button" class="btn btn-sm" id="toggle-passage-btn">Hide Guide</button>' : ''}
        </div>
      </div>

      ${card.diagramHTML ? `<div class="lesson-visual-box" style="padding:10px;">${card.diagramHTML}</div>` : ''}

      <div class="passage-body">
        ${points.map((pt, pIdx) => {
          const cueCls = cueIdx === pIdx ? ' active-cue' : '';
          return `<p class="passage-para${cueCls}"><span class="passage-para-num${cueCls}">${pIdx + 1}</span>${formatInlineHTML(pt)}</p>`;
        }).join('')}
      </div>

      ${keyWords.length ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${keyWords.map(kw => `<span class="pill">${escapeHTML(kw)}</span>`).join('')}
        </div>
      ` : ''}
    </article>
  `;
}

export function renderPassageBookletHTML(question, inputState = {}, { showHideBtn = false, showClueHighlight = false } = {}) {
  const passage = question?.passage;
  if (!passage) return '';

  const isEvidenceMode = question.interactionMode === 'passage-evidence';
  const pickedIdx = inputState.selectedSentenceIdx;
  const highlightTerm = question.payload?.highlightTerm
    ? String(question.payload.highlightTerm).toLowerCase()
    : null;
  const cueParaIdx = passage.isMicroSnippet ? null : getCueParaIndex(question);
  const clueIndices = showClueHighlight
    ? (question.clueSentenceIndices || question.payload?.answerSentenceIndices || [])
    : [];
  const bodyHTML = formatPassageParagraphsHTML(passage, {
    isEvidenceMode,
    pickedIdx,
    highlightTerm,
    cueParaIdx,
    clueIndices
  });

  return `
    <article class="card passage-booklet ${passage.isMicroSnippet ? 'micro-snippet-card' : ''}">
      <div class="passage-header">
        <div>
          <span class="pill pill-accent">${escapeHTML(passage.genre || 'Reading Text')}</span>
          <h3 style="margin:6px 0 2px;font-size:1.12rem;">${formatInlineHTML(passage.title)}</h3>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="passage-read-aloud-btn">🔊 ${passage.isMicroSnippet ? 'Read Extract' : 'Read Passage'}</button>
          ${showHideBtn && !passage.isMicroSnippet ? '<button type="button" class="btn btn-sm" id="toggle-passage-btn">Hide Text</button>' : ''}
        </div>
      </div>
      ${isEvidenceMode ? '<div class="brand-sub" style="color:var(--primary);font-weight:700;">Tap a sentence below to select your evidence:</div>' : ''}
      ${clueIndices.length ? '<div class="brand-sub" style="color:var(--success);font-weight:700;">✨ Evidence clue highlighted below!</div>' : ''}
      <div class="passage-body">${bodyHTML}</div>
    </article>
  `;
}

export function renderStandardQuestion(container, question, ctx) {
  const mode = question.interactionMode;
  const payload = question.payload || {};
  const input = ctx.getInputState();

  if (mode === 'token-select') {
    const tokens = payload.tokens || [];
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${formatInlineHTML(question.promptText)}</strong>
        <span class="brand-sub">Tap one word in the sentence</span>
      </div>
      <div class="token-sentence">
        ${tokens.map((tok, i) => `
          <button class="token-chip ${input.selectedIndex === i ? 'selected' : ''}" data-token-idx="${i}">
            ${escapeHTML(tok)}
          </button>
        `).join('')}
      </div>
    `;
    container.querySelectorAll('[data-token-idx]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.tokenIdx);
        const next = { ...ctx.getInputState(), selectedIndex: idx };
        ctx.setInputState(next);
        ctx.setSubmission({ selectedIndex: idx });
        ctx.requestRender();
      };
    });
    return;
  }

  if (mode === 'cloze') {
    const parts = payload.sentenceParts || ['', ''];
    const opts = payload.options || [];
    const filled = input.choice
      ? `<span class="cloze-blank">${formatInlineHTML(input.choice)}</span>`
      : `<span class="cloze-blank">_____</span>`;
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${formatInlineHTML(question.promptText)}</strong>
        <span class="brand-sub">Tap the option that fits best</span>
      </div>
      <div class="cloze-sentence">${formatInlineHTML(parts[0])}${filled}${formatInlineHTML(parts.slice(1).join(''))}</div>
      <div class="choice-grid">
        ${opts.map((opt, idx) => `
          <button class="choice-btn ${input.choice === opt ? 'selected' : ''}" data-std-choice-idx="${idx}">
            ${formatInlineHTML(opt)}
          </button>
        `).join('')}
      </div>
    `;
    container.querySelectorAll('[data-std-choice-idx]').forEach(btn => {
      btn.onclick = () => {
        const val = opts[Number(btn.dataset.stdChoiceIdx)];
        const next = { ...ctx.getInputState(), choice: val };
        ctx.setInputState(next);
        ctx.setSubmission({ choice: val });
        ctx.requestRender();
      };
    });
    return;
  }

  if (mode === 'mcq') {
    const opts = payload.options || [];
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${formatInlineHTML(question.promptText)}</strong>
      </div>
      <div class="choice-grid" style="flex-direction:column;align-items:stretch;">
        ${opts.map(opt => `
          <button class="choice-btn ${input.choice === opt.id ? 'selected' : ''}" data-std-choice="${escapeHTML(opt.id)}" style="text-align:left;">
            <span class="pill" style="margin-right:8px;">${escapeHTML(opt.id)}</span>
            ${formatInlineHTML(opt.label)}
          </button>
        `).join('')}
      </div>
    `;
    container.querySelectorAll('[data-std-choice]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.stdChoice;
        const next = { ...ctx.getInputState(), choice: val };
        ctx.setInputState(next);
        ctx.setSubmission({ choice: val });
        ctx.requestRender();
      };
    });
    return;
  }

  if (mode === 'spell-input') {
    const parts = payload.sentenceParts || ['', ''];
    const typedVal = input.typed || '';
    const targetWord = String(payload.word || '');
    const wordLen = targetWord.length;
    const isGap = payload.variant === 'gap' && payload.maskedPattern?.patternChars?.length;
    const isMock = Boolean(ctx.isMock);
    const cue = !isMock && payload.ruleCue ? `<span class="pill">${escapeHTML(payload.ruleCue)}</span>` : '';
    const segs = Array.isArray(payload.dictationSegments) && payload.dictationSegments.length === 3
      ? payload.dictationSegments
      : [parts.join(' blank '), targetWord, parts.join(` ${targetWord} `)];

    const renderGapTiles = currentTyped => {
      if (!isGap) return '';
      const chars = payload.maskedPattern.patternChars;
      const cleanTyped = String(currentTyped || '').trim();
      return chars.map((c, idx) => {
        const typedCh = cleanTyped[idx] || '';
        if (!c.hidden) {
          return `<span class="spell-slot spell-slot-fixed">${escapeHTML(c.char)}</span>`;
        }
        return `<span class="spell-slot spell-slot-gap ${typedCh ? 'filled' : ''}">${typedCh ? escapeHTML(typedCh) : '&nbsp;'}</span>`;
      }).join('');
    };

    const blankPreview = isGap
      ? (typedVal.trim() || payload.maskedPattern.patternChars.map(c => (c.hidden ? '_' : c.char)).join(''))
      : (typedVal.trim() || (isMock ? '______' : `${wordLen} letters`));

    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${formatInlineHTML(question.promptText)}</strong>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          ${cue}
          <span class="pill ${isGap ? 'pill-accent' : 'pill-ok'}">${isGap ? 'Missing Letters' : (isMock ? 'SATs Dictation' : 'Listen &amp; Spell')}</span>
        </div>
      </div>

      <div class="spell-audio-bar">
        <button type="button" class="btn btn-sm btn-primary" id="spell-dictate-script-btn" title="Reads sentence with blank, word, then full sentence">
          🔊 Hear Script
        </button>
        <button type="button" class="btn btn-sm" id="spell-dictate-btn">
          🗣️ Word Only
        </button>
        <button type="button" class="btn btn-sm" id="spell-dictate-slow-btn">
          🐢 Slow
        </button>
      </div>

      <div class="cloze-sentence">
        ${formatInlineHTML(parts[0])}<span class="cloze-blank">${escapeHTML(blankPreview)}</span>${formatInlineHTML(parts.slice(1).join(''))}
      </div>

      ${isGap ? `
        <div class="spell-slot-row" id="spell-gap-slots" aria-label="Letter clues for target word">
          ${renderGapTiles(typedVal)}
        </div>
        <div class="brand-sub" style="text-align:center;">Type the complete word below — the blank boxes fill as you type!</div>
      ` : ''}

      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:4px;">
        <input
          type="text"
          id="spell-text-input"
          class="spell-input-box"
          value="${escapeHTML(typedVal)}"
          placeholder="${isGap ? 'Type the full word…' : 'Type the spelling here…'}"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="none"
          spellcheck="false"
        />
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;">
          ${!isMock ? `<span class="pill tabular-nums" id="spell-length-pill">Typed ${typedVal.trim().length} / ${wordLen} letters</span>` : ''}
          <span class="brand-sub">Press Enter or tap Check Answer when ready</span>
        </div>
      </div>
    `;

    const scriptBtn = container.querySelector('#spell-dictate-script-btn');
    if (scriptBtn) {
      scriptBtn.onclick = () => platform.speakSequence(segs, { rate: 0.92, pauseMs: 850 });
    }
    const dictateBtn = container.querySelector('#spell-dictate-btn');
    if (dictateBtn) {
      dictateBtn.onclick = () => platform.speakText(targetWord, { rate: 0.88 });
    }
    const slowBtn = container.querySelector('#spell-dictate-slow-btn');
    if (slowBtn) {
      slowBtn.onclick = () => platform.speakText(targetWord, { rate: 0.72 });
    }
    const textInp = container.querySelector('#spell-text-input');
    if (textInp) {
      textInp.oninput = () => {
        const next = { ...ctx.getInputState(), typed: textInp.value };
        ctx.setInputState(next);
        ctx.setSubmission({ text: textInp.value });
        const blankEl = container.querySelector('.cloze-blank');
        if (blankEl) {
          blankEl.textContent = textInp.value.trim() || (isGap
            ? payload.maskedPattern.patternChars.map(c => (c.hidden ? '_' : c.char)).join('')
            : (isMock ? '______' : `${wordLen} letters`));
        }
        const slotsEl = container.querySelector('#spell-gap-slots');
        if (slotsEl && isGap) {
          slotsEl.innerHTML = renderGapTiles(textInp.value);
        }
        const lenPill = container.querySelector('#spell-length-pill');
        if (lenPill) {
          lenPill.textContent = `Typed ${textInp.value.trim().length} / ${wordLen} letters`;
        }
      };
    }
    return;
  }

  if (mode === 'passage-evidence') {
    const pickedIdx = input.selectedSentenceIdx;
    const sentences = question.passage?.sentences || [];
    const pickedText = pickedIdx !== null && pickedIdx !== undefined && sentences[pickedIdx]
      ? sentences[pickedIdx].text
      : null;
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${formatInlineHTML(question.promptText)}</strong>
        <span class="brand-sub">Tap the proving sentence in the reading passage</span>
      </div>
      <div class="stat-box" style="border-left:4px solid var(--primary);">
        <div class="brand-sub" style="margin-bottom:4px;">Selected Evidence</div>
        <div style="font-weight:600;font-style:${pickedText ? 'normal' : 'italic'};">
          ${pickedText ? `“${formatInlineHTML(pickedText)}”` : 'No sentence selected yet — tap a sentence in the passage.'}
        </div>
      </div>
    `;
    return;
  }

  if (mode === 'find-and-copy') {
    const typedVal = input.typed || '';
    const hintCue = payload.paraCue ? `<span class="pill">${escapeHTML(payload.paraCue)}</span>` : '';
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${formatInlineHTML(question.promptText)}</strong>
        ${hintCue}
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0;">
        <input
          type="text"
          id="copy-text-input"
          class="spell-input-box"
          value="${escapeHTML(typedVal)}"
          placeholder="Copy exact word or phrase…"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="none"
          spellcheck="false"
        />
        <span class="brand-sub">Copy directly from the passage, then press Enter or Check Answer</span>
      </div>
    `;
    const copyInp = container.querySelector('#copy-text-input');
    if (copyInp) {
      copyInp.oninput = () => {
        const next = { ...ctx.getInputState(), typed: copyInp.value };
        ctx.setInputState(next);
        ctx.setSubmission({ text: copyInp.value });
      };
    }
    return;
  }

  // Fallback 'numeric'
  container.innerHTML = `
    <div class="problem-title-row">
      <strong>${formatInlineHTML(question.promptText)}</strong>
    </div>
    <div style="display:flex;justify-content:center;padding:12px 0;">
      <div class="single-ans-box tabular-nums">${escapeHTML(input.value || '')}</div>
    </div>
  `;
}
