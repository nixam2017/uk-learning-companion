/**
 * Core standard renderers ('token-select', 'cloze', 'mcq', 'spell-input', 'passage-evidence', 'find-and-copy', 'numeric')
 * plus shared Passage Booklet renderer and HTML escape helper.
 */

import { platform } from '../platform.js';

export function escapeHTML(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createStandardInputState() {
  return { choice: null, selectedIndex: null, selectedSentenceIdx: null, typed: '', value: '' };
}

export function renderPassageBookletHTML(question, inputState = {}) {
  const passage = question?.passage;
  if (!passage) return '';

  const isEvidenceMode = question.interactionMode === 'passage-evidence';
  const pickedIdx = inputState.selectedSentenceIdx;
  const highlightTerm = question.payload?.highlightTerm
    ? String(question.payload.highlightTerm).toLowerCase()
    : null;

  const formatSentenceText = text => {
    const escaped = escapeHTML(text);
    if (!highlightTerm) return escaped;
    const safeTerm = highlightTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escaped.replace(new RegExp(`\\b(${safeTerm})\\b`, 'gi'), '<mark class="passage-vocab-mark">$1</mark>');
  };

  // Group sentences by paragraph index if provided, otherwise fall back to paragraphs[]
  let bodyHTML = '';
  if (Array.isArray(passage.sentences) && passage.sentences.length) {
    const byPara = new Map();
    passage.sentences.forEach((s, idx) => {
      const pIdx = s.para ?? 0;
      if (!byPara.has(pIdx)) byPara.set(pIdx, []);
      byPara.get(pIdx).push({ ...s, idx });
    });

    bodyHTML = [...byPara.entries()].map(([pIdx, sentList]) => `
      <p class="passage-para">
        <span class="passage-para-num">${pIdx + 1}</span>
        ${sentList.map(s => {
          if (isEvidenceMode) {
            const selected = pickedIdx === s.idx;
            return `<button type="button" class="passage-sent-btn ${selected ? 'selected' : ''}" data-evidence-idx="${s.idx}">${formatSentenceText(s.text)}</button>`;
          }
          return `<span>${formatSentenceText(s.text)}</span>`;
        }).join(' ')}
      </p>
    `).join('');
  } else if (Array.isArray(passage.paragraphs)) {
    bodyHTML = passage.paragraphs.map((para, pIdx) => `
      <p class="passage-para"><span class="passage-para-num">${pIdx + 1}</span>${formatSentenceText(para)}</p>
    `).join('');
  }

  return `
    <article class="card passage-booklet">
      <div class="passage-header">
        <div>
          <span class="pill pill-accent">${escapeHTML(passage.genre || 'Reading Text')}</span>
          <h3 style="margin:6px 0 2px;font-size:1.12rem;">${escapeHTML(passage.title)}</h3>
        </div>
        <button type="button" class="btn btn-sm" id="passage-read-aloud-btn">🔊 Read Passage</button>
      </div>
      ${isEvidenceMode ? '<div class="brand-sub" style="color:var(--primary);font-weight:700;">Tap a sentence below to select your evidence:</div>' : ''}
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
        <strong>${escapeHTML(question.promptText)}</strong>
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
      ? `<span class="cloze-blank">${escapeHTML(input.choice)}</span>`
      : `<span class="cloze-blank">_____</span>`;
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${escapeHTML(question.promptText)}</strong>
        <span class="brand-sub">Tap the option that fits best</span>
      </div>
      <div class="cloze-sentence">${escapeHTML(parts[0])}${filled}${escapeHTML(parts.slice(1).join(''))}</div>
      <div class="choice-grid">
        ${opts.map(opt => `
          <button class="choice-btn ${input.choice === opt ? 'selected' : ''}" data-std-choice="${escapeHTML(opt)}">
            ${escapeHTML(opt)}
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

  if (mode === 'mcq') {
    const opts = payload.options || [];
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${escapeHTML(question.promptText)}</strong>
      </div>
      <div class="choice-grid" style="flex-direction:column;align-items:stretch;">
        ${opts.map(opt => `
          <button class="choice-btn ${input.choice === opt.id ? 'selected' : ''}" data-std-choice="${escapeHTML(opt.id)}" style="text-align:left;">
            <span class="pill" style="margin-right:8px;">${escapeHTML(opt.id)}</span>
            ${escapeHTML(opt.label)}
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
    const wordLen = (payload.word || '').length;
    const cue = payload.ruleCue ? `<span class="pill">${escapeHTML(payload.ruleCue)}</span>` : '';
    container.innerHTML = `
      <div class="problem-title-row">
        <strong>${escapeHTML(question.promptText)}</strong>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          ${cue}
          <button type="button" class="btn btn-sm" id="spell-dictate-btn">🔊 Hear Word</button>
        </div>
      </div>
      <div class="cloze-sentence">
        ${escapeHTML(parts[0])}<span class="cloze-blank">${escapeHTML(typedVal || `${wordLen} letters`)}</span>${escapeHTML(parts.slice(1).join(''))}
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
        <input
          type="text"
          id="spell-text-input"
          class="spell-input-box"
          value="${escapeHTML(typedVal)}"
          placeholder="Type the spelling here…"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="none"
          spellcheck="false"
        />
        <span class="brand-sub">Press Enter or tap Check Answer when ready</span>
      </div>
    `;
    const dictateBtn = container.querySelector('#spell-dictate-btn');
    if (dictateBtn) {
      dictateBtn.onclick = () => platform.speakText(question.speechText);
    }
    const textInp = container.querySelector('#spell-text-input');
    if (textInp) {
      textInp.oninput = () => {
        const next = { ...ctx.getInputState(), typed: textInp.value };
        ctx.setInputState(next);
        ctx.setSubmission({ text: textInp.value });
        const blankEl = container.querySelector('.cloze-blank');
        if (blankEl) blankEl.textContent = textInp.value || `${wordLen} letters`;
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
        <strong>${escapeHTML(question.promptText)}</strong>
        <span class="brand-sub">Tap the proving sentence in the reading passage</span>
      </div>
      <div class="stat-box" style="border-left:4px solid var(--primary);">
        <div class="brand-sub" style="margin-bottom:4px;">Selected Evidence</div>
        <div style="font-weight:600;font-style:${pickedText ? 'normal' : 'italic'};">
          ${pickedText ? `“${escapeHTML(pickedText)}”` : 'No sentence selected yet — tap a sentence in the passage.'}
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
        <strong>${escapeHTML(question.promptText)}</strong>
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
      <strong>${escapeHTML(question.promptText)}</strong>
    </div>
    <div style="display:flex;justify-content:center;padding:12px 0;">
      <div class="single-ans-box tabular-nums">${escapeHTML(input.value || '')}</div>
    </div>
  `;
}
