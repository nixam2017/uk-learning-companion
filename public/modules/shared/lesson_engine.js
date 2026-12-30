/**
 * Shared Declarative Visual Guide Builder for UK Primary Learning Companion.
 * Produces animated, British-English concept lessons compatible with lesson_view.js
 * without duplicating SVG/HTML layout boilerplate across subject modules.
 */

import { escapeHTML, formatInlineHTML } from '../../core/contracts.js';

export function renderFlowTiles(tiles = []) {
  const toneStyles = {
    base: 'background:var(--surface);border:2px solid var(--border);color:var(--text);',
    accent: 'background:var(--accent-bg);border:2px solid var(--primary);color:var(--primary);',
    ok: 'background:var(--success-bg);border:2px solid var(--success);color:var(--success);',
    warn: 'background:var(--warning-bg);border:2px solid #d97706;color:#92400e;',
    violet: 'background:#ede9fe;border:2px solid #7c3aed;color:#5b21b6;',
    plain: 'background:transparent;border:none;color:var(--muted);padding:4px 2px;'
  };
  return `
    <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;max-width:660px;">
      ${tiles.map((t, idx) => {
        const obj = typeof t === 'string' ? { text: t, tone: 'base' } : t;
        const style = toneStyles[obj.tone] || toneStyles.base;
        const delay = (idx * 0.14).toFixed(2);
        return `
          <div class="anim-flow-pop" style="animation-delay:${delay}s;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 13px;border-radius:11px;font-weight:800;font-size:1rem;${style}">
            <span>${formatInlineHTML(obj.text)}</span>
            ${obj.sub ? `<span style="font-size:0.74rem;font-weight:600;opacity:0.85;margin-top:2px;">${formatInlineHTML(obj.sub)}</span>` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

export function renderCompareCards(left, right) {
  const card = (side, colour) => `
    <div class="stat-box anim-flow-pop" style="min-width:210px;flex:1;border-top:4px solid ${escapeHTML(colour)};text-align:left;">
      <div class="brand-sub" style="font-weight:700;color:${escapeHTML(colour)};">${formatInlineHTML(side.kicker || '')}</div>
      <strong style="display:block;font-size:1.05rem;margin:3px 0 6px;">${formatInlineHTML(side.title)}</strong>
      <div style="font-size:0.9rem;line-height:1.45;">${formatInlineHTML(side.body)}</div>
      ${side.example ? `<div class="pill" style="margin-top:8px;">${formatInlineHTML(side.example)}</div>` : ''}
    </div>
  `;
  return `
    <div style="display:flex;flex-wrap:wrap;gap:12px;width:100%;max-width:660px;justify-content:center;">
      ${card(left, left.colour || '#2563eb')}
      ${card(right, right.colour || '#0f766e')}
    </div>
  `;
}

export function renderStepChain(nodes = []) {
  return `
    <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;max-width:680px;">
      ${nodes.map((n, idx) => `
        <div class="stat-box anim-flow-pop" style="animation-delay:${(idx * 0.16).toFixed(2)}s;min-width:125px;text-align:center;border-left:4px solid ${escapeHTML(n.colour || 'var(--primary)')};">
          <div class="brand-sub" style="font-size:0.72rem;font-weight:700;">${escapeHTML(n.tag || `Step ${idx + 1}`)}</div>
          <strong style="font-size:0.96rem;">${formatInlineHTML(n.label)}</strong>
          ${n.note ? `<div class="brand-sub" style="font-size:0.78rem;margin-top:3px;">${formatInlineHTML(n.note)}</div>` : ''}
        </div>
        ${idx + 1 < nodes.length ? `<span class="anim-flow-pop" style="animation-delay:${(idx * 0.16 + 0.08).toFixed(2)}s;font-weight:900;font-size:1.2rem;color:var(--primary);" aria-hidden="true">→</span>` : ''}
      `).join('')}
    </div>
  `;
}

export function renderCalloutBox({ label = 'Key Rule', headline, detail = '', colour = 'var(--primary)' }) {
  return `
    <div class="stat-box anim-flow-pop" style="width:100%;max-width:580px;border-left:5px solid ${escapeHTML(colour)};text-align:left;padding:14px 16px;">
      <div class="brand-sub" style="font-weight:800;text-transform:uppercase;font-size:0.74rem;letter-spacing:0.04em;color:${escapeHTML(colour)};">${formatInlineHTML(label)}</div>
      <div style="font-size:1.12rem;font-weight:800;margin:4px 0 6px;line-height:1.4;">${formatInlineHTML(headline)}</div>
      ${detail ? `<div style="font-size:0.92rem;line-height:1.5;color:var(--text);">${formatInlineHTML(detail)}</div>` : ''}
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
        <div style="display:flex;flex-direction:column;gap:8px;width:min(540px,100%);">
          ${quiz.options.map(o => `
            <button type="button" class="choice-btn ${input.choice === o.id ? 'selected' : ''}" data-lesson-choice="${escapeHTML(o.id)}" style="text-align:left;">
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
