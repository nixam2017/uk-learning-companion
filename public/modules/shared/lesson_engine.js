/**
 * Shared Declarative Visual Guide Builder for UK Primary Learning Companion.
 * Produces calm, spacious, one-idea-per-step animated concept lessons compatible with
 * lesson_view.js without duplicating SVG/HTML layout boilerplate across subject modules.
 */

import { escapeHTML, formatInlineHTML } from '../../core/contracts.js';

export function renderFlowTiles(tiles = []) {
  const toneStyles = {
    base: 'background:var(--surface);border:2px solid var(--border);color:var(--text);',
    accent: 'background:var(--accent-bg);border:2px solid var(--primary);color:var(--primary);',
    ok: 'background:var(--success-bg);border:2px solid var(--success);color:var(--success);',
    warn: 'background:var(--warning-bg);border:2px solid #d97706;color:#92400e;',
    violet: 'background:#ede9fe;border:2px solid #7c3aed;color:#5b21b6;',
    rose: 'background:#ffe4e6;border:2px solid #e11d48;color:#9f1239;',
    plain: 'background:transparent;border:none;color:var(--muted);padding:6px 4px;'
  };
  return `
    <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:12px;width:100%;max-width:780px;">
      ${tiles.map((t, idx) => {
        const obj = typeof t === 'string' ? { text: t, tone: 'base' } : t;
        const style = toneStyles[obj.tone] || toneStyles.base;
        const delay = (idx * 0.16).toFixed(2);
        return `
          <div class="anim-flow-pop" style="animation-delay:${delay}s;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;padding:12px 18px;border-radius:12px;font-weight:800;font-size:1.02rem;line-height:1.35;min-width:130px;text-align:center;${style}">
            <span>${formatInlineHTML(obj.text)}</span>
            ${obj.sub ? `<span style="font-size:0.82rem;font-weight:600;opacity:0.88;margin-top:4px;">${formatInlineHTML(obj.sub)}</span>` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

export function renderCompareCards(left, right) {
  const card = (side, colour, delay) => `
    <div class="stat-box anim-flow-pop" style="animation-delay:${delay}s;border-top:4px solid ${escapeHTML(colour)};text-align:left;padding:18px 20px;display:flex;flex-direction:column;gap:8px;">
      <div class="brand-sub" style="font-weight:800;font-size:0.84rem;color:${escapeHTML(colour)};">${formatInlineHTML(side.kicker || '')}</div>
      <strong style="display:block;font-size:1.12rem;line-height:1.3;">${formatInlineHTML(side.title)}</strong>
      <div style="font-size:0.98rem;line-height:1.6;">${formatInlineHTML(side.body)}</div>
      ${side.example ? `<div class="pill" style="margin-top:auto;align-self:flex-start;font-size:0.84rem;">${formatInlineHTML(side.example)}</div>` : ''}
    </div>
  `;
  return `
    <div class="lesson-compare-grid">
      ${card(left, left.colour || '#2563eb', '0.00')}
      ${card(right, right.colour || '#0f766e', '0.18')}
    </div>
  `;
}

export function renderStepChain(nodes = []) {
  return `
    <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:10px;width:100%;max-width:820px;">
      ${nodes.map((n, idx) => `
        <div class="stat-box anim-flow-pop" style="animation-delay:${(idx * 0.2).toFixed(2)}s;min-width:150px;flex:1;max-width:240px;text-align:center;border-left:4px solid ${escapeHTML(n.colour || 'var(--primary)')};padding:14px 16px;display:flex;flex-direction:column;justify-content:center;gap:4px;">
          <div class="brand-sub" style="font-size:0.78rem;font-weight:700;">${escapeHTML(n.tag || `Step ${idx + 1}`)}</div>
          <strong style="font-size:1.06rem;line-height:1.35;">${formatInlineHTML(n.label)}</strong>
          ${n.note ? `<div class="brand-sub" style="font-size:0.84rem;margin-top:2px;line-height:1.45;">${formatInlineHTML(n.note)}</div>` : ''}
        </div>
        ${idx + 1 < nodes.length ? `<span class="anim-flow-pop" style="animation-delay:${(idx * 0.2 + 0.1).toFixed(2)}s;align-self:center;font-weight:900;font-size:1.3rem;color:var(--primary);" aria-hidden="true">→</span>` : ''}
      `).join('')}
    </div>
  `;
}

export function renderWorkedRows(rows = []) {
  return `
    <div class="lesson-worked-rows">
      ${rows.map((r, idx) => `
        <div class="lesson-worked-row anim-flow-pop" style="animation-delay:${(idx * 0.18).toFixed(2)}s;border-left:4px solid ${escapeHTML(r.colour || 'var(--primary)')};">
          <div class="lesson-worked-label" style="color:${escapeHTML(r.colour || 'var(--primary)')};">${formatInlineHTML(r.label || '')}</div>
          <div class="lesson-worked-detail tabular-nums">${formatInlineHTML(r.detail || '')}</div>
          ${r.note ? `<div class="lesson-worked-note">${formatInlineHTML(r.note)}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

export function renderCalloutBox({ label = 'Key Rule', headline, detail = '', colour = 'var(--primary)' }) {
  return `
    <div class="stat-box anim-flow-pop" style="width:100%;max-width:680px;border-left:5px solid ${escapeHTML(colour)};text-align:left;padding:18px 22px;display:flex;flex-direction:column;gap:6px;">
      <div class="brand-sub" style="font-weight:800;text-transform:uppercase;font-size:0.78rem;letter-spacing:0.04em;color:${escapeHTML(colour)};">${formatInlineHTML(label)}</div>
      <div style="font-size:1.18rem;font-weight:800;line-height:1.45;">${formatInlineHTML(headline)}</div>
      ${detail ? `<div style="font-size:0.98rem;line-height:1.6;color:var(--text);">${formatInlineHTML(detail)}</div>` : ''}
    </div>
  `;
}

export function buildVisualLesson(spec) {
  const {
    id,
    moduleId,
    yearGroup,
    topicId,
    objectiveId,
    coversObjectives = [objectiveId],
    practiceTier = 2,
    shortLabel,
    title,
    patternName,
    keyReference,
    summary,
    steps,
    quiz
  } = spec;

  return {
    id,
    moduleId,
    yearGroup,
    topicId,
    objectiveId,
    coversObjectives,
    practiceTier,
    shortLabel,
    title,
    patternName,
    keyReference,
    summary,
    steps: steps.map(st => ({
      shortLabel: st.shortLabel,
      label: st.label,
      explanation: st.explanation,
      renderVisual: typeof st.renderVisual === 'function'
        ? st.renderVisual
        : () => {
            if (st.rows) return renderWorkedRows(st.rows);
            if (st.compare) return renderCompareCards(st.compare[0], st.compare[1]);
            if (st.chain) return renderStepChain(st.chain);
            if (st.tiles) return renderFlowTiles(st.tiles);
            if (st.callout) return renderCalloutBox(st.callout);
            return '';
          }
    })),
    tryIt: {
      promptText: quiz.prompt,
      initialInput: { choice: '' },
      render: input => `
        <div style="display:flex;flex-direction:column;gap:10px;width:min(580px,100%);">
          ${quiz.options.map(o => `
            <button type="button" class="choice-btn ${input.choice === o.id ? 'selected' : ''}" data-lesson-choice="${escapeHTML(o.id)}" style="text-align:left;padding:12px 16px;font-size:0.98rem;">
              ${formatInlineHTML(o.label)}
            </button>
          `).join('')}
        </div>
      `,
      check: input => {
        if (!input.choice) return { correct: false, message: 'Tap one option first to check together.' };
        if (input.choice === quiz.answer) {
          return { correct: true, message: quiz.okMessage || 'Spot on! You unlocked this pattern.' };
        }
        return { correct: false, message: quiz.hintMessage || 'Re-check the key step above and try again.' };
      }
    }
  };
}
