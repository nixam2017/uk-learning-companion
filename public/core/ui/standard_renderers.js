/**
 * Core standard renderers ('token-select', 'cloze', 'mcq', 'spell-input', 'numeric') + HTML escape helper.
 * Allows any subject module to ship questions with zero custom UI code.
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
  return { choice: null, selectedIndex: null, typed: '', value: '' };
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
