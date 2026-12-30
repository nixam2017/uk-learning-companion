/**
 * Maths-specific interactive renderers, numpad/keyboard handlers, hint manipulatives, and print formatting.
 * Operates strictly within the RendererContext supplied by the Core stage runner.
 */

import { escapeHTML } from '../../core/contracts.js';
import {
  renderAnalogClockSVG,
  renderBaseTenHTML,
  renderFractionCompareHTML,
  renderPerimeterGridSVG,
  renderAngleSVG,
  renderLinePairSVG,
  renderBarChartSVG,
  renderMissingAnglePuzzleSVG,
  renderRatioBarHTML,
  renderLineGraphSVG,
  renderPieChartSVG,
  renderCoordinateGridSVG
} from './widgets.js';

const DIRECT_TAP_KINDS = new Set([
  'fraction-model',
  'base10-builder',
  'compare-symbol',
  'angle-classify',
  'line-pair',
  'coord-plot',
  'choice-mcq'
]);

export function mathsUsesNumpad(p) {
  return !DIRECT_TAP_KINDS.has(p.kind);
}

export function createMathsInputState(question) {
  const p = question.payload || question;
  if (p.kind === 'vertical-arithmetic') {
    return { carries: { h: '', t: '' }, digits: { h: '', t: '', o: '' }, activeCol: 'o' };
  }
  if (p.kind === 'grid-multiplication') {
    return { partTens: '', partOnes: '', value: '', activeField: 'partTens' };
  }
  if (p.kind === 'long-multiplication') {
    return { row1: '', row2: '', value: '', activeField: 'row1' };
  }
  if (p.kind === 'two-step-reasoning') {
    return { step1: '', value: '', activeField: 'step1' };
  }
  if (p.kind === 'fraction-pair') {
    return { num: '', den: '', activeField: 'num' };
  }
  if (p.kind === 'multiplication-array') {
    return { selRows: 0, selCols: 0, value: '' };
  }
  if (p.kind === 'fraction-model') {
    return { shaded: Array(p.den).fill(false), tick: null };
  }
  if (p.kind === 'fraction-equivalent') {
    return { eqShaded: Array(p.eqDen).fill(false), value: '' };
  }
  if (p.kind === 'base10-builder') {
    return { h: 0, t: 0, o: 0 };
  }
  if (p.kind === 'analog-clock') {
    return { hour: '', minute: '', activeField: 'hour' };
  }
  if (p.kind === 'compare-symbol') {
    return { symbol: null };
  }
  if (p.kind === 'angle-classify' || p.kind === 'line-pair' || p.kind === 'choice-mcq') {
    return { choice: null };
  }
  if (p.kind === 'coord-plot') {
    return { x: null, y: null };
  }
  return { value: '' };
}

export function handleMathsNumpadKey(question, input, digit, settings = {}) {
  const p = question.payload || question;
  const next = structuredClone(input);

  if (p.kind === 'vertical-arithmetic') {
    const col = next.activeCol;
    next.digits[col] = digit;
    if (settings.rtlEntry !== false) {
      if (col === 'o') next.activeCol = 't';
      else if (col === 't' && p.cols === 3) next.activeCol = 'h';
    } else {
      if (col === 'h') next.activeCol = 't';
      else if (col === 't') next.activeCol = 'o';
    }
  } else if (p.kind === 'analog-clock') {
    const field = next.activeField;
    const cur = next[field] || '';
    if (cur.length < 2) next[field] = cur + digit;
    if (field === 'hour' && (Number(next.hour) > 1 || next.hour.length === 2)) {
      next.activeField = 'minute';
    }
  } else if (
    p.kind === 'grid-multiplication' ||
    p.kind === 'long-multiplication' ||
    p.kind === 'two-step-reasoning' ||
    p.kind === 'fraction-pair'
  ) {
    const field = next.activeField;
    const cur = next[field] || '';
    if (cur.length < 6) next[field] = cur + digit;
  } else if (!DIRECT_TAP_KINDS.has(p.kind)) {
    const cur = next.value || '';
    if (cur.length < 7) next.value = cur + digit;
  }

  return next;
}

export function handleMathsNumpadBackspace(question, input, settings = {}) {
  const p = question.payload || question;
  const next = structuredClone(input);

  if (p.kind === 'vertical-arithmetic') {
    const col = next.activeCol;
    if (next.digits[col] !== '') {
      next.digits[col] = '';
    } else if (settings.rtlEntry !== false) {
      if (col === 'h') { next.activeCol = 't'; next.digits.t = ''; }
      else if (col === 't') { next.activeCol = 'o'; next.digits.o = ''; }
    } else {
      if (col === 'o') { next.activeCol = 't'; next.digits.t = ''; }
      else if (col === 't' && p.cols === 3) { next.activeCol = 'h'; next.digits.h = ''; }
    }
  } else if (p.kind === 'analog-clock') {
    const field = next.activeField;
    if ((next[field] || '').length > 0) next[field] = next[field].slice(0, -1);
    else if (field === 'minute') next.activeField = 'hour';
  } else if (
    p.kind === 'grid-multiplication' ||
    p.kind === 'long-multiplication' ||
    p.kind === 'two-step-reasoning' ||
    p.kind === 'fraction-pair'
  ) {
    const field = next.activeField;
    next[field] = (next[field] || '').slice(0, -1);
  } else if ('value' in next) {
    next.value = (next.value || '').slice(0, -1);
  }

  return next;
}

export function getMathsFieldOrder(question, settings = {}) {
  const p = question?.payload || question;
  if (!p) return null;
  if (p.kind === 'grid-multiplication') return ['partTens', 'partOnes', 'value'];
  if (p.kind === 'long-multiplication') return ['row1', 'row2', 'value'];
  if (p.kind === 'two-step-reasoning') return ['step1', 'value'];
  if (p.kind === 'fraction-pair') return ['num', 'den'];
  if (p.kind === 'analog-clock') return ['hour', 'minute'];
  if (p.kind === 'vertical-arithmetic') {
    const rtl = settings.rtlEntry !== false;
    return p.cols === 3 ? (rtl ? ['o', 't', 'h'] : ['h', 't', 'o']) : (rtl ? ['o', 't'] : ['t', 'o']);
  }
  return null;
}

export function advanceMathsField(question, input, direction = 1, settings = {}, onlyIfSubsequentEmpty = false) {
  const p = question?.payload || question;
  const order = getMathsFieldOrder(question, settings);
  if (!order || !input) return { nextInput: input, moved: false };
  const next = structuredClone(input);

  if (p.kind === 'vertical-arithmetic') {
    const idx = order.indexOf(next.activeCol);
    if (idx === -1) return { nextInput: input, moved: false };
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= order.length) return { nextInput: input, moved: false };
    if (onlyIfSubsequentEmpty) {
      const curVal = String(next.digits?.[order[idx]] ?? '');
      const laterEmpty = order.slice(idx + 1).some(col => !String(next.digits?.[col] ?? ''));
      if (!curVal || !laterEmpty) return { nextInput: input, moved: false };
    }
    next.activeCol = order[targetIdx];
    return { nextInput: next, moved: true };
  }

  const idx = order.indexOf(next.activeField);
  if (idx === -1) return { nextInput: input, moved: false };
  if (onlyIfSubsequentEmpty) {
    const curVal = String(next[order[idx]] ?? '').trim();
    if (!curVal) return { nextInput: input, moved: false };
    const nextEmpty = order.slice(idx + 1).find(f => !String(next[f] ?? '').trim());
    if (!nextEmpty) return { nextInput: input, moved: false };
    next.activeField = nextEmpty;
    return { nextInput: next, moved: true };
  }
  const targetIdx = (idx + direction + order.length) % order.length;
  next.activeField = order[targetIdx];
  return { nextInput: next, moved: targetIdx !== idx };
}

export function buildMathsSubmission(question, input) {
  const p = question.payload || question;
  if (p.kind === 'vertical-arithmetic') {
    const d = input.digits || {};
    return { value: p.cols === 3 ? `${d.h || ''}${d.t || ''}${d.o || ''}` : `${d.t || ''}${d.o || ''}` };
  }
  if (p.kind === 'fraction-model') {
    return { shadedCount: (input.shaded || []).filter(Boolean).length, tick: input.tick };
  }
  if (p.kind === 'base10-builder') {
    return { h: input.h || 0, t: input.t || 0, o: input.o || 0 };
  }
  if (p.kind === 'analog-clock') {
    return { hour: input.hour, minute: input.minute };
  }
  if (p.kind === 'grid-multiplication') {
    return { partTens: input.partTens, partOnes: input.partOnes, value: input.value };
  }
  if (p.kind === 'long-multiplication') {
    return { row1: input.row1, row2: input.row2, value: input.value };
  }
  if (p.kind === 'two-step-reasoning') {
    return { step1: input.step1, value: input.value };
  }
  if (p.kind === 'fraction-pair') {
    return { num: input.num, den: input.den };
  }
  if (p.kind === 'compare-symbol') {
    return { symbol: input.symbol };
  }
  if (p.kind === 'angle-classify' || p.kind === 'line-pair' || p.kind === 'choice-mcq') {
    return { choice: input.choice };
  }
  if (p.kind === 'coord-plot') {
    return { x: input.x, y: input.y };
  }
  return { value: input.value };
}

function renderMathsHTML(p, input, settings) {
  if (p.kind === 'vertical-arithmetic') {
    const pad3 = n => String(n).padStart(3, '0').split('').map(Number);
    const [hA, tA, oA] = pad3(p.a);
    const [hB, tB, oB] = pad3(p.b);
    const showH = p.cols === 3;
    const active = input.activeCol;
    const d = input.digits;
    const c = input.carries;

    return `
      <div class="problem-title-row">
        <strong>${p.op === '+' ? 'Add the numbers' : 'Subtract the numbers'}</strong>
        <span class="brand-sub">Tap carry/borrow boxes · Entry: ${settings.rtlEntry !== false ? 'Ones → Tens → Hundreds' : 'Left → Right'}</span>
      </div>
      <div style="display:flex;justify-content:center;padding:8px 0;">
        <div class="vert-grid ${showH ? 'vert-cols-3' : 'vert-cols-2'} tabular-nums">
          <div></div>
          ${showH ? `<div class="col-hdr ${active === 'h' ? 'active' : ''}">H</div>` : ''}
          <div class="col-hdr ${active === 't' ? 'active' : ''}">T</div>
          <div class="col-hdr ${active === 'o' ? 'active' : ''}">O</div>
          <div class="brand-sub" style="justify-self:end;">${p.op === '+' ? 'carry' : 'borrow'}</div>
          ${showH ? `<button class="carry-btn ${c.h ? 'filled' : ''}" data-carry="h">${c.h}</button>` : ''}
          <button class="carry-btn ${c.t ? 'filled' : ''}" data-carry="t">${c.t}</button>
          <div></div>
          <div></div>
          ${showH ? `<div class="digit-cell">${p.a >= 100 ? hA : ''}</div>` : ''}
          <div class="digit-cell">${tA}</div>
          <div class="digit-cell">${oA}</div>
          <div class="digit-cell" style="color:var(--muted);font-size:1.8rem;">${p.op === '+' ? '+' : '−'}</div>
          ${showH ? `<div class="digit-cell">${p.b >= 100 ? hB : ''}</div>` : ''}
          <div class="digit-cell">${tB}</div>
          <div class="digit-cell">${oB}</div>
          <div class="vert-divider"></div>
          <div></div>
          ${showH ? `<button class="ans-box ${active === 'h' ? 'active' : ''}" data-col="h">${d.h}</button>` : ''}
          <button class="ans-box ${active === 't' ? 'active' : ''}" data-col="t">${d.t}</button>
          <button class="ans-box ${active === 'o' ? 'active' : ''}" data-col="o">${d.o}</button>
        </div>
      </div>
    `;
  }

  if (p.kind === 'grid-multiplication') {
    const f = input.activeField;
    return `
      <div class="problem-title-row">
        <strong style="font-size:1.1rem;">Grid Method: <span class="tabular-nums">${p.twoDigit} × ${p.mult}</span></strong>
        <span class="brand-sub">Tap each box to enter the parts, then total</span>
      </div>
      <div style="display:grid;grid-template-columns:60px 1fr 1fr;gap:8px;max-width:340px;margin:6px auto;text-align:center;" class="tabular-nums">
        <div style="font-weight:800;align-self:center;">×</div>
        <div class="pill" style="justify-content:center;">${p.tens}</div>
        <div class="pill" style="justify-content:center;">${p.ones}</div>
        <div class="pill" style="justify-content:center;">${p.mult}</div>
        <button class="field-btn ${f === 'partTens' ? 'active' : ''}" data-field="partTens">${input.partTens || '?'}</button>
        <button class="field-btn ${f === 'partOnes' ? 'active' : ''}" data-field="partOnes">${input.partOnes || '?'}</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
        <strong>Total Answer:</strong>
        <button class="field-btn ${f === 'value' ? 'active' : ''}" data-field="value">${input.value || ''}</button>
      </div>
    `;
  }

  if (p.kind === 'long-multiplication') {
    const f = input.activeField;
    return `
      <div class="problem-title-row">
        <strong style="font-size:1.1rem;">2-Mark Long Multiplication: <span class="tabular-nums">${p.top} × ${p.bottom}</span></strong>
        <span class="brand-sub">Fill Row 1 (× ones), Row 2 (× tens), then add</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;" class="tabular-nums">
        <div style="font-size:1.8rem;font-weight:800;">${p.top} × ${p.bottom}</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="brand-sub" style="width:120px;text-align:right;">${p.top} × ${p.bottom % 10} =</span>
          <button class="field-btn ${f === 'row1' ? 'active' : ''}" data-field="row1">${input.row1 || ''}</button>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="brand-sub" style="width:120px;text-align:right;">${p.top} × ${Math.floor(p.bottom / 10) * 10} =</span>
          <button class="field-btn ${f === 'row2' ? 'active' : ''}" data-field="row2">${input.row2 || ''}</button>
        </div>
        <div style="display:flex;align-items:center;gap:10px;border-top:2px solid var(--text);padding-top:10px;">
          <strong style="width:120px;text-align:right;">Final Total =</strong>
          <button class="field-btn ${f === 'value' ? 'active' : ''}" data-field="value">${input.value || ''}</button>
        </div>
      </div>
    `;
  }

  if (p.kind === 'bus-stop-division') {
    return `
      <div class="problem-title-row">
        <strong>Bus-Stop Division</strong>
        <span class="brand-sub">Use Scratchpad if helpful, then enter quotient</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px;padding:10px 0;" class="tabular-nums">
        <div class="bus-stop">
          <div class="bus-divisor">${p.divisor}</div>
          <div class="bus-dividend">${p.dividend}</div>
        </div>
        <div class="single-ans-box">${input.value || ''}</div>
      </div>
    `;
  }

  if (p.kind === 'two-step-reasoning') {
    const f = input.activeField;
    return `
      <div class="problem-title-row">
        <strong>2-Mark Reasoning Problem</strong>
        <span class="brand-sub">Show Step 1 working for method mark</span>
      </div>
      <div style="font-size:1.05rem;font-weight:600;line-height:1.5;">${p.promptText}</div>
      <div class="step-card">
        <div class="brand-sub"><strong>${p.step1Label}</strong></div>
        <button class="field-btn ${f === 'step1' ? 'active' : ''}" data-field="step1">${input.step1 || ''}</button>
      </div>
      <div class="step-card">
        <div class="brand-sub"><strong>${p.step2Label}</strong></div>
        <button class="field-btn ${f === 'value' ? 'active' : ''}" data-field="value">${input.value || ''}</button>
      </div>
    `;
  }

  if (p.kind === 'fraction-pair') {
    const f = input.activeField;
    return `
      <div class="problem-title-row">
        <strong>Fraction Calculation</strong>
        <span class="brand-sub">Tap Numerator (top) or Denominator (bottom)</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px;padding:12px 0;" class="tabular-nums">
        <div style="font-size:1.85rem;font-weight:800;">${p.promptText.replace(' = ? / ?', '')} =</div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
          <button class="field-btn ${f === 'num' ? 'active' : ''}" data-field="num">${input.num || '?'}</button>
          <div style="width:96px;border-top:3px solid var(--text);"></div>
          <button class="field-btn ${f === 'den' ? 'active' : ''}" data-field="den">${input.den || '?'}</button>
        </div>
      </div>
    `;
  }

  if (p.kind === 'compare-symbol') {
    return `
      <div class="problem-title-row">
        <strong>Compare the 3-Digit Numbers</strong>
        <span class="brand-sub">Tap &lt;, =, or &gt;</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 0;font-size:2.1rem;font-weight:800;" class="tabular-nums">
        <span>${p.left}</span>
        <span class="pill pill-accent" style="font-size:1.4rem;min-width:52px;justify-content:center;">${input.symbol || '?'}</span>
        <span>${p.right}</span>
      </div>
      <div class="choice-grid">
        ${['<', '=', '>'].map(sym => `
          <button class="choice-btn ${input.symbol === sym ? 'selected' : ''}" data-compare-sym="${sym}" style="min-width:74px;font-size:1.3rem;">${sym}</button>
        `).join('')}
      </div>
    `;
  }

  if (p.kind === 'grid-perimeter') {
    return `
      <div class="problem-title-row">
        <strong>${p.promptText}</strong>
        <span class="brand-sub">Count around all 4 edges</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
        ${renderPerimeterGridSVG(p.width, p.height, p.unit)}
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="single-ans-box tabular-nums">${input.value || ''}</div>
          <strong>${p.unit}</strong>
        </div>
      </div>
    `;
  }

  if (p.kind === 'angle-classify' || p.kind === 'line-pair') {
    const svg = p.kind === 'angle-classify' ? renderAngleSVG(p.degrees, p.baseRotation || 0) : renderLinePairSVG(p.lineKind);
    return `
      <div class="problem-title-row"><strong>${p.promptText}</strong></div>
      <div style="display:flex;justify-content:center;padding:6px 0;">${svg}</div>
      <div class="choice-grid">
        ${p.options.map(opt => `
          <button class="choice-btn ${input.choice === opt.id ? 'selected' : ''}" data-choice="${opt.id}">${opt.label}</button>
        `).join('')}
      </div>
    `;
  }

  if (p.kind === 'bar-chart-read') {
    return `
      <div class="problem-title-row"><strong>${p.promptText}</strong></div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
        ${renderBarChartSVG(p.categories, p.values)}
        <div class="single-ans-box tabular-nums">${input.value || ''}</div>
      </div>
    `;
  }

  if (p.kind === 'missing-angle') {
    return `
      <div class="problem-title-row"><strong>${p.promptText}</strong></div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
        ${renderMissingAnglePuzzleSVG(p.mode, p.given)}
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-weight:800;">x =</span>
          <div class="single-ans-box tabular-nums">${input.value || ''}</div>
          <span style="font-weight:800;">°</span>
        </div>
      </div>
    `;
  }

  if (p.kind === 'coord-plot') {
    const picked = input.x !== null ? { x: input.x, y: input.y } : null;
    return `
      <div class="problem-title-row">
        <strong>${p.promptText}</strong>
        <span class="brand-sub">${picked ? `Picked: (${picked.x}, ${picked.y})` : 'Tap grid intersection'}</span>
      </div>
      <div style="display:flex;justify-content:center;">${renderCoordinateGridSVG(p.startPoint, picked)}</div>
    `;
  }

  if (p.kind === 'ratio-bar') {
    return `
      <div class="problem-title-row"><strong>Ratio Scaling</strong></div>
      <div style="font-size:1.05rem;font-weight:600;line-height:1.5;">${p.promptText}</div>
      ${renderRatioBarHTML({ rA: p.rA, rB: p.rB })}
      <div style="display:flex;justify-content:center;">
        <div class="single-ans-box tabular-nums">${input.value || ''}</div>
      </div>
    `;
  }

  if (p.kind === 'line-graph-read') {
    return `
      <div class="problem-title-row"><strong>${p.promptText}</strong></div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
        ${renderLineGraphSVG(p.labels, p.values)}
        <div class="single-ans-box tabular-nums">${input.value || ''}</div>
      </div>
    `;
  }

  if (p.kind === 'pie-chart-read') {
    return `
      <div class="problem-title-row"><strong>${p.promptText}</strong></div>
      ${renderPieChartSVG(p.slices)}
      <div style="display:flex;justify-content:center;">
        <div class="single-ans-box tabular-nums">${input.value || ''}</div>
      </div>
    `;
  }

  if (p.kind === 'multiplication-array') {
    const maxR = Math.max(6, p.rows);
    const maxC = Math.max(8, p.cols);
    let dots = '';
    for (let r = 1; r <= maxR; r++) {
      for (let c = 1; c <= maxC; c++) {
        const on = r <= input.selRows && c <= input.selCols;
        dots += `<button class="array-dot ${on ? 'on' : ''}" data-arr-r="${r}" data-arr-c="${c}" title="${r} rows × ${c}"></button>`;
      }
    }
    const skipStr = input.selRows > 0 && input.selCols > 0
      ? 'Skip-count: ' + Array.from({ length: input.selRows }, (_, i) => (i + 1) * input.selCols).join(', ')
      : `Tap row ${p.rows}, col ${p.cols} to visualise`;
    return `
      <div class="problem-title-row">
        <strong style="font-size:1.15rem;">Find <span class="tabular-nums">${p.rows} × ${p.cols}</span></strong>
        <span class="brand-sub">Tap dots to highlight rows × columns</span>
      </div>
      <div class="array-wrap">
        <div class="array-grid" style="grid-template-columns:repeat(${maxC}, 24px);">${dots}</div>
        <div style="display:flex;flex-direction:column;gap:8px;min-width:165px;">
          <div style="font-weight:700;">Selected: ${input.selRows} × ${input.selCols}</div>
          <div class="brand-sub">${skipStr}</div>
          <div class="single-ans-box tabular-nums">${input.value || ''}</div>
        </div>
      </div>
    `;
  }

  if (p.kind === 'fraction-model') {
    const pieces = input.shaded.map((on, i) => `
      <button class="frac-piece ${on ? 'shaded' : ''}" data-frac-idx="${i}">1/${p.den}</button>
    `).join('');
    const ticks = Array.from({ length: p.den + 1 }, (_, i) => `
      <button class="nl-tick ${input.tick === i ? 'picked' : ''}" data-nl-tick="${i}" title="${i}/${p.den}"></button>
    `).join('');
    const labels = Array.from({ length: p.den + 1 }, (_, i) => `<span>${i === 0 ? '0' : i === p.den ? '1' : `${i}/${p.den}`}</span>`).join('');
    const fillPct = input.tick === null ? 0 : (input.tick / p.den) * 100;
    return `
      <div class="problem-title-row">
        <strong style="font-size:1.1rem;">Show <span class="tabular-nums">${p.num}/${p.den}</span> on both models</strong>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px;padding:6px 0;">
        <div>
          <div class="brand-sub" style="margin-bottom:6px;">Fraction Bar</div>
          <div class="frac-bar" style="grid-template-columns:repeat(${p.den}, 1fr);">${pieces}</div>
        </div>
        <div>
          <div class="brand-sub">0–1 Number Line</div>
          <div class="nl-track"><div class="nl-fill" style="width:${fillPct}%"></div><div class="nl-ticks">${ticks}</div></div>
          <div class="nl-labels">${labels}</div>
        </div>
      </div>
    `;
  }

  if (p.kind === 'fraction-equivalent') {
    const topPieces = Array.from({ length: p.den }, (_, i) => `
      <div class="frac-piece ${i < p.num ? 'shaded' : ''}" style="display:flex;align-items:center;justify-content:center;cursor:default;">1/${p.den}</div>
    `).join('');
    const botPieces = input.eqShaded.map((on, i) => `
      <button class="frac-piece ${on ? 'shaded' : ''}" data-eq-idx="${i}">1/${p.eqDen}</button>
    `).join('');
    return `
      <div class="problem-title-row">
        <strong style="font-size:1.1rem;">Equivalent Fraction: <span class="tabular-nums">${p.promptText}</span></strong>
      </div>
      <div class="frac-bar" style="grid-template-columns:repeat(${p.den}, 1fr);">${topPieces}</div>
      <div class="frac-bar" style="grid-template-columns:repeat(${p.eqDen}, 1fr);">${botPieces}</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;">
        <span style="font-weight:700;" class="tabular-nums">${p.num}/${p.den} = </span>
        <div class="single-ans-box tabular-nums">${input.value || '?'}</div>
        <span style="font-weight:700;" class="tabular-nums">/ ${p.eqDen}</span>
      </div>
    `;
  }

  if (p.kind === 'base10-builder') {
    const built = input.h * 100 + input.t * 10 + input.o;
    return `
      <div class="problem-title-row">
        <strong style="font-size:1.15rem;">Build <span class="tabular-nums">${p.target}</span> with Base-Ten Blocks</strong>
        <span class="brand-sub">Built: <strong class="tabular-nums">${built}</strong></span>
      </div>
      ${renderBaseTenHTML({ hundreds: input.h, tens: input.t, ones: input.o })}
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
        <button class="btn btn-sm" data-b10-delta="h:1">+ 100</button>
        <button class="btn btn-sm" data-b10-delta="h:-1">− 100</button>
        <button class="btn btn-sm" data-b10-delta="t:1">+ 10</button>
        <button class="btn btn-sm" data-b10-delta="t:-1">− 10</button>
        <button class="btn btn-sm" data-b10-delta="o:1">+ 1</button>
        <button class="btn btn-sm" data-b10-delta="o:-1">− 1</button>
      </div>
    `;
  }

  if (p.kind === 'analog-clock') {
    return `
      <div class="problem-title-row"><strong>${escapeHTML(p.promptText || 'What time does the clock show?')}</strong></div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:22px;padding:6px 0;">
        ${p.customSvgHTML || renderAnalogClockSVG(p.hour, p.minute, 188)}
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="ans-box ${input.activeField === 'hour' ? 'active' : ''}" data-clock-field="hour" style="width:68px;">${input.hour || 'H'}</button>
          <span style="font-size:2rem;font-weight:800;">:</span>
          <button class="ans-box ${input.activeField === 'minute' ? 'active' : ''}" data-clock-field="minute" style="width:68px;">${input.minute || 'MM'}</button>
        </div>
      </div>
    `;
  }

  if (p.kind === 'choice-mcq') {
    const optsHTML = (p.options || []).map(opt => `
      <button type="button" class="btn ${input.choice === opt.id ? 'btn-primary' : ''}" data-choice="${escapeHTML(opt.id)}" style="justify-content:center;text-align:center;min-height:46px;font-weight:700;">
        ${escapeHTML(opt.label)}
      </button>
    `).join('');
    return `
      <div class="problem-title-row">
        <strong>${escapeHTML(p.promptText)}</strong>
        <span class="brand-sub">${escapeHTML(p.paper ? p.paper : 'Tap one answer')}</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:8px 0;">
        ${p.svgHTML || p.htmlVisual || ''}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;width:100%;max-width:560px;">
          ${optsHTML}
        </div>
      </div>
    `;
  }

  if (p.kind === 'coin-count') {
    const coinsHTML = p.coins.map(c => `<div class="coin tabular-nums">${c.label}</div>`).join('');
    return `
      <div class="problem-title-row"><strong>How much money is shown?</strong></div>
      <div class="coin-row">${coinsHTML}</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
        <div class="single-ans-box tabular-nums">${input.value || ''}</div>
        <span style="font-size:1.5rem;font-weight:700;">p</span>
      </div>
    `;
  }

  return `
    <div class="problem-title-row">
      <strong>Solve</strong>
      <span class="brand-sub">${escapeHTML(p.paper ? p.paper : 'Use numpad or Hint')}</span>
    </div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:12px 0;text-align:center;">
      ${p.svgHTML || p.htmlVisual || ''}
      <div class="tabular-nums" style="font-size:1.45rem;font-weight:800;line-height:1.35;max-width:560px;">${escapeHTML(p.promptText)}</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;">
        <div class="single-ans-box tabular-nums">${escapeHTML(input.value || '')}</div>
        ${p.allowDecimal ? `<button type="button" class="btn btn-sm" data-append-dot="1" title="Insert decimal point" style="font-size:1.25rem;min-width:44px;height:44px;font-weight:900;">.</button>` : ''}
        ${p.unitLabel ? `<strong>${escapeHTML(p.unitLabel)}</strong>` : ''}
      </div>
    </div>
  `;
}

export function renderMathsQuestion(container, question, ctx) {
  const p = question.payload || question;
  const input = ctx.getInputState();
  container.innerHTML = renderMathsHTML(p, input, ctx.settings || {});

  const update = fn => {
    const next = structuredClone(ctx.getInputState());
    fn(next);
    ctx.setInputState(next);
    ctx.setSubmission(buildMathsSubmission(question, next));
    ctx.requestRender();
  };

  container.querySelectorAll('[data-carry]').forEach(btn => {
    btn.onclick = () => update(s => {
      const k = btn.dataset.carry;
      s.carries[k] = s.carries[k] === '1' ? '' : '1';
    });
  });
  container.querySelectorAll('[data-col]').forEach(btn => {
    btn.onclick = () => update(s => { s.activeCol = btn.dataset.col; });
  });
  container.querySelectorAll('[data-field]').forEach(btn => {
    btn.onclick = () => update(s => { s.activeField = btn.dataset.field; });
  });
  container.querySelectorAll('[data-compare-sym]').forEach(btn => {
    btn.onclick = () => update(s => { s.symbol = btn.dataset.compareSym; });
  });
  container.querySelectorAll('[data-choice]').forEach(btn => {
    btn.onclick = () => update(s => { s.choice = btn.dataset.choice; });
  });
  container.querySelectorAll('[data-append-dot]').forEach(btn => {
    btn.onclick = () => update(s => {
      const cur = String(s.value || '');
      if (!cur.includes('.')) s.value = (cur || '0') + '.';
    });
  });
  container.querySelectorAll('.coord-target').forEach(dot => {
    dot.onclick = () => update(s => {
      s.x = Number(dot.dataset.coordX);
      s.y = Number(dot.dataset.coordY);
    });
  });
  container.querySelectorAll('[data-arr-r]').forEach(btn => {
    btn.onclick = () => update(s => {
      s.selRows = Number(btn.dataset.arrR);
      s.selCols = Number(btn.dataset.arrC);
    });
  });
  container.querySelectorAll('[data-frac-idx]').forEach(btn => {
    btn.onclick = () => update(s => {
      const i = Number(btn.dataset.fracIdx);
      s.shaded[i] = !s.shaded[i];
    });
  });
  container.querySelectorAll('[data-nl-tick]').forEach(btn => {
    btn.onclick = () => update(s => { s.tick = Number(btn.dataset.nlTick); });
  });
  container.querySelectorAll('[data-eq-idx]').forEach(btn => {
    btn.onclick = () => update(s => {
      const i = Number(btn.dataset.eqIdx);
      s.eqShaded[i] = !s.eqShaded[i];
    });
  });
  container.querySelectorAll('[data-b10-delta]').forEach(btn => {
    btn.onclick = () => update(s => {
      const [col, deltaStr] = btn.dataset.b10Delta.split(':');
      s[col] = Math.max(0, Math.min(12, (s[col] || 0) + Number(deltaStr)));
    });
  });
  container.querySelectorAll('[data-clock-field]').forEach(btn => {
    btn.onclick = () => update(s => { s.activeField = btn.dataset.clockField; });
  });
}

export function renderMathsHintVisual(question, hint, hintState) {
  const p = question.payload || question;
  if (!hint?.visualType) return '';

  if (hint.visualType === 'base10-add') {
    const oTotal = (p.a % 10) + (p.b % 10);
    const tTotal = (Math.floor(p.a / 10) % 10) + (Math.floor(p.b / 10) % 10);
    const hTotal = Math.floor(p.a / 100) + Math.floor(p.b / 100);
    const showOnes = hintState.regrouped && oTotal >= 10 ? oTotal - 10 : oTotal;
    const showTens = hintState.regrouped && oTotal >= 10 ? tTotal + 1 : tTotal;
    return `
      ${renderBaseTenHTML({ hundreds: hTotal, tens: showTens, ones: showOnes })}
      ${oTotal >= 10 ? `<button class="btn btn-sm btn-primary" data-toggle-regroup="1">${hintState.regrouped ? 'Undo Trade' : 'Trade 10 Ones → 1 Ten'}</button>` : ''}
    `;
  }
  if (hint.visualType === 'base10-sub') {
    const hA = Math.floor(p.a / 100);
    const tA = Math.floor(p.a / 10) % 10;
    const oA = p.a % 10;
    const borrowedH = hintState.regrouped && tA === 0 ? hA - 1 : hA;
    const borrowedT = hintState.regrouped ? (tA === 0 ? 9 : tA - 1) : tA;
    const borrowedO = hintState.regrouped ? oA + 10 : oA;
    return `
      ${renderBaseTenHTML({ hundreds: borrowedH, tens: borrowedT, ones: borrowedO })}
      <button class="btn btn-sm btn-primary" data-toggle-regroup="1">${hintState.regrouped ? 'Undo Borrow' : 'Borrow 1 Ten → 10 Ones'}</button>
    `;
  }
  if (hint.visualType === 'fraction-bars') return renderFractionCompareHTML(hint);
  if (hint.visualType === 'base10-build') {
    return renderBaseTenHTML({
      hundreds: Math.floor(hint.target / 100),
      tens: Math.floor(hint.target / 10) % 10,
      ones: hint.target % 10
    });
  }
  if (hint.visualType === 'ratio-bar') {
    return renderRatioBarHTML({ rA: hint.rA, rB: hint.rB, partVal: hint.partVal });
  }
  return '';
}

export function formatMathsPrintable(question, idx) {
  const p = question.payload || question;
  let displayAnswer;
  if (p.kind === 'analog-clock') {
    displayAnswer = `${p.answer.hour}:${String(p.answer.minute).padStart(2, '0')}`;
  } else if (p.kind === 'fraction-model') {
    displayAnswer = `${p.num}/${p.den}`;
  } else if (p.kind === 'fraction-same-den') {
    displayAnswer = `${p.answer}/${p.den}`;
  } else if (p.kind === 'coin-count') {
    displayAnswer = `${p.answer}p`;
  } else if (p.kind === 'coord-plot') {
    displayAnswer = `(${p.answer.x}, ${p.answer.y})`;
  } else if (p.kind === 'fraction-pair') {
    displayAnswer = `${p.num}/${p.den}`;
  } else {
    displayAnswer = String(p.answer);
  }

  const numHeader = `<div style="font-size:0.75rem;color:#555;margin-bottom:4px;">${idx + 1}.</div>`;
  let html;
  if (p.kind === 'vertical-arithmetic') {
    html = `
      <div class="print-item">
        ${numHeader}
        <div class="print-vert">
          <div>${p.a}</div>
          <div class="print-vert-line">${p.op === '+' ? '+' : '−'} ${p.b}</div>
        </div>
      </div>
    `;
  } else if (p.kind === 'bus-stop-division') {
    html = `
      <div class="print-item">
        ${numHeader}
        <div style="margin:6px 0 18px;">
          <div class="bus-stop" style="font-size:1.35rem;">
            <div class="bus-divisor" style="padding:4px 10px 4px 2px;">${p.divisor}</div>
            <div class="bus-dividend" style="padding:4px 10px;">${p.dividend}</div>
          </div>
        </div>
      </div>
    `;
  } else if (p.kind === 'analog-clock') {
    html = `
      <div class="print-item" style="text-align:center;">
        <div style="font-size:0.75rem;color:#555;text-align:left;margin-bottom:4px;">${idx + 1}.</div>
        ${p.customSvgHTML || renderAnalogClockSVG(p.hour, p.minute, 110)}
        <div style="margin-top:6px;">____ : ____</div>
      </div>
    `;
  } else if (p.kind === 'choice-mcq') {
    const opts = (p.options || []).map(o => escapeHTML(o.label)).join('  /  ');
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        ${p.svgHTML || p.htmlVisual ? `<div style="margin:6px 0;">${p.svgHTML || p.htmlVisual}</div>` : ''}
        <div style="font-size:0.84rem;color:#444;">Circle one: ${opts || '________'}</div>
      </div>
    `;
  } else if (p.kind === 'angle-classify' || p.kind === 'line-pair') {
    const svg = p.kind === 'angle-classify'
      ? renderAngleSVG(p.degrees, p.baseRotation || 0)
      : renderLinePairSVG(p.lineKind);
    const opts = (p.options || []).map(o => escapeHTML(o.label)).join('  /  ');
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${svg}</div>
        <div style="font-size:0.84rem;color:#444;">Circle one: ${opts || '________'}</div>
      </div>
    `;
  } else if (p.kind === 'bar-chart-read') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderBarChartSVG(p.categories, p.values)}</div>
        <div>Answer: ____________</div>
      </div>
    `;
  } else if (p.kind === 'line-graph-read') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderLineGraphSVG(p.labels, p.values)}</div>
        <div>Answer: ____________</div>
      </div>
    `;
  } else if (p.kind === 'pie-chart-read') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderPieChartSVG(p.slices)}</div>
        <div style="margin-top:6px;">Answer: ____________</div>
      </div>
    `;
  } else if (p.kind === 'coord-plot') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderCoordinateGridSVG(p.startPoint, null)}</div>
        <div>New point: ( ____ , ____ )</div>
      </div>
    `;
  } else if (p.kind === 'missing-angle') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderMissingAnglePuzzleSVG(p.mode, p.given)}</div>
        <div>x = ________°</div>
      </div>
    `;
  } else if (p.kind === 'grid-perimeter') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderPerimeterGridSVG(p.width, p.height, p.unit)}</div>
        <div>Perimeter = ________ ${escapeHTML(p.unit || 'units')}</div>
      </div>
    `;
  } else if (p.kind === 'coin-count') {
    const coinsHTML = (p.coins || [])
      .map(c => `<span style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:999px;border:2px solid #b45309;background:#fffbeb;font-weight:800;font-size:0.82rem;margin:2px 4px 2px 0;">${escapeHTML(c.label)}</span>`)
      .join('');
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;display:flex;flex-wrap:wrap;gap:4px;">${coinsHTML}</div>
        <div>Total = ________ p</div>
      </div>
    `;
  } else if (p.kind === 'base10-builder') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">Build ${escapeHTML(p.target)} with Base-Ten Blocks (draw or write counts)</div>
        <div style="font-size:0.88rem;">[ ___ ] Hundreds &nbsp; [ ___ ] Tens &nbsp; [ ___ ] Ones</div>
      </div>
    `;
  } else if (p.kind === 'fraction-model') {
    const cells = Array.from({ length: p.den }, () => `<span style="flex:1;height:22px;border:1.5px solid #333;border-radius:4px;display:inline-block;"></span>`).join('');
    const ticks = Array.from({ length: p.den + 1 }, (_, i) => `<span>${i === 0 ? '0' : i === p.den ? '1' : `${i}/${p.den}`}</span>`).join('');
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">Shade ${escapeHTML(p.num)}/${escapeHTML(p.den)} on the bar and mark it on the line:</div>
        <div style="display:flex;gap:3px;max-width:260px;margin:6px 0;">${cells}</div>
        <div style="max-width:260px;border-top:2px solid #333;margin-top:10px;padding-top:3px;display:flex;justify-content:space-between;font-size:0.74rem;">${ticks}</div>
      </div>
    `;
  } else if (p.kind === 'fraction-equivalent') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">Equivalent Fractions</div>
        ${renderFractionCompareHTML({ num: p.num, den: p.den, eqNum: 0, eqDen: p.eqDen })}
        <div style="margin-top:6px;">${p.num}/${p.den} = ____ / ${p.eqDen}</div>
      </div>
    `;
  } else if (p.kind === 'ratio-bar') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="margin:6px 0;">${renderRatioBarHTML({ rA: p.rA, rB: p.rB })}</div>
        <div>Answer: ____________</div>
      </div>
    `;
  } else if (p.kind === 'two-step-reasoning') {
    html = `
      <div class="print-item" style="grid-column: span 2;font-family:inherit;font-size:0.92rem;">
        ${numHeader}
        <div style="font-weight:700;margin-bottom:6px;">${escapeHTML(p.promptText)}</div>
        <div style="font-size:0.84rem;margin:4px 0;">Step 1 (${escapeHTML(p.step1Label || 'Working')}): ____________</div>
        <div style="font-size:0.84rem;margin:4px 0;">Final answer: ____________</div>
      </div>
    `;
  } else {
    html = `
      <div class="print-item"${p.svgHTML || p.htmlVisual ? ' style="grid-column: span 2;font-family:inherit;font-size:0.92rem;"' : ''}>
        ${numHeader}
        <div style="margin:8px 0 12px;font-weight:700;">${escapeHTML(p.promptText)}</div>
        ${p.svgHTML || p.htmlVisual ? `<div style="margin:6px 0;">${p.svgHTML || p.htmlVisual}</div>` : ''}
        ${p.svgHTML || p.htmlVisual ? `<div>Answer: ____________ ${escapeHTML(p.unitLabel || '')}</div>` : ''}
      </div>
    `;
  }

  return { html, displayAnswer };
}
