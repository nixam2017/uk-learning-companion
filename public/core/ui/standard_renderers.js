/**
 * Core standard renderers ('token-select', 'cloze', 'mcq', 'numeric') + HTML escape helper.
 * Allows any subject module to ship questions with zero custom UI code.
 */

export function escapeHTML(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createStandardInputState() {
  return { choice: null, selectedIndex: null, value: '' };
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
