/**
 * Cross-subject 2-page Printable Worksheet & Mark Scheme View.
 */

import { normalizeTier } from '../contracts.js';
import { escapeHTML, formatInlineHTML } from './standard_renderers.js';

export function buildPrintableItems({ registry, printState, yearGroup }) {
  const count = 12;
  const items = [];
  const usedKeys = new Set();

  if (printState.gapSpecs?.length) {
    for (let i = 0; i < count; i++) {
      const spec = printState.gapSpecs[i % printState.gapSpecs.length];
      const mod = registry.getModule(spec.moduleId);
      if (!mod) continue;
      const q = mod.generateQuestion({
        yearGroup: spec.yearGroup || yearGroup,
        objectiveId: spec.objectiveId,
        tier: spec.tier || 1,
        excludeKeys: usedKeys
      });
      usedKeys.add(q.contentKey || q.promptText);
      items.push({ q, mod });
    }
    return items;
  }

  const mod = registry.getModule(printState.moduleId) || registry.listModules()[0];
  if (!mod) return [];

  const topics = registry.curriculum.getTopics({ moduleId: mod.id, yearGroup });
  const topic = topics.find(t => t.id === printState.topicId) || topics[0];
  const tier = normalizeTier(printState.rung);

  let preferredPassageId = null;
  for (let i = 0; i < count; i++) {
    const q = mod.generateQuestion({
      yearGroup,
      topicId: topic?.id,
      tier,
      preferredPassageId,
      excludeKeys: usedKeys
    });
    const refId = q.passage?.id || q.studyCard?.id;
    if (refId && !preferredPassageId) {
      preferredPassageId = refId;
    }
    usedKeys.add(q.contentKey || q.promptText);
    items.push({ q, mod });
  }
  return items;
}

export function renderPrintView({ registry, profile, printState }) {
  const yg = profile.yearGroup || 'year3';
  const modules = registry.listModules();
  const activeMod = registry.getModule(printState.moduleId) || modules[0];
  const topics = activeMod ? registry.curriculum.getTopics({ moduleId: activeMod.id, yearGroup: yg }) : [];
  const activeTopic = topics.find(t => t.id === printState.topicId) || topics[0];

  if (!printState.items.length) {
    printState.items = buildPrintableItems({ registry, printState, yearGroup: yg });
  }

  const firstRef = printState.items[0]?.q?.passage || printState.items[0]?.q?.studyCard;
  const sharedPassage = firstRef && printState.items.every(e => (e.q.passage?.id || e.q.studyCard?.id) === firstRef.id)
    ? firstRef
    : null;
  const passagePrintHTML = sharedPassage
    ? `
      <div style="border:1px solid #bbb;border-radius:10px;padding:14px 16px;margin-bottom:18px;font-size:0.92rem;line-height:1.5;">
        <div style="font-weight:800;font-size:1rem;margin-bottom:6px;">${formatInlineHTML(sharedPassage.title)} <span style="font-weight:500;color:#555;">(${escapeHTML(sharedPassage.genre || 'Reference')})</span></div>
        ${sharedPassage.diagramHTML ? `<div style="margin:8px 0;text-align:center;">${sharedPassage.diagramHTML}</div>` : ''}
        ${(sharedPassage.paragraphs || []).map((p, idx) => `<p style="margin:6px 0;"><strong>[${idx + 1}]</strong> ${formatInlineHTML(p)}</p>`).join('')}
      </div>
    `
    : '';

  const rendered = printState.items.map((entry, idx) => {
    if (typeof entry.mod?.formatPrintable === 'function') {
      return entry.mod.formatPrintable(entry.q, idx);
    }
    return {
      html: `
        <div class="print-item" style="grid-column: span 2;">
          <div style="font-size:0.75rem;color:#666;">${idx + 1}.</div>
          <div style="margin:6px 0 18px;font-weight:700;">${formatInlineHTML(entry.q.promptText)}</div>
        </div>
      `,
      displayAnswer: escapeHTML(String(entry.q.payload?.answer ?? 'See mark scheme'))
    };
  });

  const itemsHTML = rendered.map(r => r.html).join('');
  const keyHTML = rendered.map((r, idx) => `<div class="print-item"><strong>${idx + 1}.</strong> ${r.displayAnswer}</div>`).join('');

  const sheetTitle = printState.gapSpecs?.length
    ? `Tailored Gap Focus Sheet (${yg.toUpperCase()})`
    : `${yg === 'year6' ? 'Year 6 SATs Prep' : 'Year 3 Practice'}: ${activeMod?.title || ''} · ${activeTopic?.title || ''} (${printState.rung})`;

  return `
    <section style="display:flex;flex-direction:column;gap:14px;">
      <div class="card no-print" style="padding:14px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <select id="print-module-select" class="input-ctl">
            ${modules.map(m => `<option value="${escapeHTML(m.id)}" ${m.id === activeMod?.id ? 'selected' : ''}>${escapeHTML(m.title)}</option>`).join('')}
          </select>
          <select id="print-topic-select" class="input-ctl">
            ${topics.map(t => `<option value="${escapeHTML(t.id)}" ${t.id === activeTopic?.id ? 'selected' : ''}>${escapeHTML(t.title)}</option>`).join('')}
          </select>
          <select id="print-rung-select" class="input-ctl">
            <option value="warmup" ${printState.rung === 'warmup' ? 'selected' : ''}>Warm-up (Tier 1)</option>
            <option value="core" ${printState.rung === 'core' ? 'selected' : ''}>Core (Tier 2)</option>
            <option value="stretch" ${printState.rung === 'stretch' ? 'selected' : ''}>Stretch (Tier 3)</option>
          </select>
          <button class="btn btn-sm" id="regen-print-btn">New Questions</button>
          ${printState.gapSpecs?.length ? `<button class="btn btn-sm" id="clear-gap-print-btn">Switch to Topic Mode</button>` : ''}
        </div>
        <button class="btn btn-primary" id="window-print-btn">Print / Save as 2-Page PDF</button>
      </div>

      <div class="print-sheet">
        <div class="print-meta">
          <strong>${escapeHTML(sheetTitle)}</strong>
          <span>Name: _____________________</span>
          <span>Date: ____________</span>
          <span>Score: ____ / ${printState.items.length}</span>
        </div>
        ${passagePrintHTML}
        <div class="print-grid">${itemsHTML}</div>

        <div class="print-page-break">
          <div class="print-meta">
            <strong>Answer Key / Mark Scheme (Page 2) — ${escapeHTML(sheetTitle)}</strong>
            <span>${escapeHTML(yg.toUpperCase())}</span>
          </div>
          <div class="print-grid">${keyHTML}</div>
        </div>
      </div>
    </section>
  `;
}
