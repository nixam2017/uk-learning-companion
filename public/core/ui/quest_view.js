/**
 * Kid-Friendly Quest Mode UI Helpers & Treasure Fact Vault Screen.
 * Keeps stage.js concise and strictly honours Option 1 Kid Mode & British English.
 */

import {
  FACT_CATEGORIES,
  SURPRISE_FACTS,
  getFactCategoryMeta,
  getQuestThemeById,
  getSurpriseFactById
} from '../../modules/shared/surprise_facts.js';
import { escapeHTML, formatInlineHTML } from './standard_renderers.js';

function rarityLabel(rarity) {
  if (rarity === 'rare') return { text: 'Ultra Rare', cls: 'pill-rare' };
  if (rarity === 'sparkle') return { text: 'Sparkle', cls: 'pill-sparkle' };
  return { text: 'Discovery', cls: 'pill-ok' };
}

export function renderQuestTrailBar({ stageState, totalCount, currentIdx }) {
  const theme = getQuestThemeById(stageState.questThemeId);
  const chestSet = new Set(stageState.questChestSlots || []);
  const unlockedInRun = stageState.questOpenedFacts || [];
  const streak = stageState.questStreak || 0;
  const gems = stageState.questGems || 0;

  const nodes = Array.from({ length: totalCount }, (_, i) => {
    const out = stageState.outcomes[i];
    const hasChest = chestSet.has(i);
    let cls = 'quest-node';
    let label = hasChest ? theme.chestIcon : String(i + 1);
    if (i === currentIdx) {
      cls += ' active';
      if (hasChest && !out?.correct) label = theme.chestIcon;
    } else if (out?.correct && !out.usedHint && out.firstTry !== false) {
      cls += ' solo';
      label = hasChest ? '💎' : '★';
    } else if (out?.correct) {
      cls += ' hinted';
      label = hasChest ? '✨' : '✓';
    } else if (out && !out.correct) {
      cls += ' missed';
      label = '•';
    }
    const isFinal = i === totalCount - 1;
    return `<span class="${cls}${hasChest ? ' has-chest' : ''}${isFinal ? ' final-node' : ''}" title="Step ${i + 1}${hasChest ? ' · Mystery Chest' : ''}">${label}</span>`;
  }).join('<span class="quest-connector" aria-hidden="true"></span>');

  return `
    <div class="quest-banner" style="--quest-accent:${escapeHTML(theme.accent)};">
      <div class="quest-banner-top">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="quest-theme-badge">${theme.icon} ${escapeHTML(theme.name)}</span>
          <span class="brand-sub" style="font-size:0.8rem;">Open mystery chests to reveal surprise facts!</span>
        </div>
        <div class="quest-hud-pills">
          <span class="pill quest-hud-pill tabular-nums" title="Gems collected in this quest">💎 ${gems} Gems</span>
          <span class="pill quest-hud-pill tabular-nums ${streak >= 2 ? 'quest-streak-hot' : ''}" title="Answers solved in a row without hints">
            ${streak >= 2 ? `🔥 ${streak} Streak!` : `🔥 ${streak} Streak`}
          </span>
          <span class="pill quest-hud-pill tabular-nums" title="Surprise facts found in this quest">
            🎁 ${unlockedInRun.length} Fact${unlockedInRun.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>
      <div class="quest-trail" aria-label="Quest progress trail">
        <span class="quest-endpoint" aria-hidden="true">${theme.startIcon}</span>
        ${nodes}
        <span class="quest-endpoint" aria-hidden="true">${theme.finishIcon}</span>
      </div>
    </div>
  `;
}

export function renderSurpriseFactCard(fact, { isNew = true, reason = 'Mystery Chest' } = {}) {
  if (!fact) return '';
  const cat = getFactCategoryMeta(fact.category);
  const rar = rarityLabel(fact.rarity);
  return `
    <div class="quest-fact-card anim-chest-pop" role="status" aria-live="polite">
      <div class="quest-fact-head">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <span class="pill pill-accent">${cat.icon} ${escapeHTML(cat.label)}</span>
          <span class="pill ${rar.cls}">${escapeHTML(rar.text)}</span>
          ${isNew ? '<span class="pill pill-ok">New Discovery!</span>' : '<span class="pill">Bonus Encore</span>'}
        </div>
        <span class="brand-sub" style="font-size:0.78rem;font-weight:700;">${escapeHTML(reason)}</span>
      </div>
      <strong class="quest-fact-title">${escapeHTML(fact.title)}</strong>
      <div class="quest-fact-body">${formatInlineHTML(fact.text)}</div>
    </div>
  `;
}

export function renderChestPromptBox(pendingChest) {
  if (!pendingChest) return '';
  const label = pendingChest.reason === '3-in-a-Row Streak'
    ? '🔥 Amazing Streak! Bonus Surprise Unlocked!'
    : '🎁 You Unlocked a Mystery Chest!';
  return `
    <div class="quest-chest-prompt anim-chest-pop">
      <div>
        <strong style="font-size:1.05rem;display:block;">${escapeHTML(label)}</strong>
        <span class="brand-sub">Tap to reveal a hidden knowledge fact &amp; +20 bonus gems!</span>
      </div>
      <button type="button" class="btn btn-primary quest-open-chest-btn" id="quest-open-chest-btn">
        🎁 Open Surprise →
      </button>
    </div>
  `;
}

export function renderQuestSummarySection({ stageState }) {
  if (!stageState.gameMode) return '';
  const theme = getQuestThemeById(stageState.questThemeId);
  const openedEntries = (stageState.questOpenedFacts || [])
    .map(entry => ({
      ...entry,
      fact: getSurpriseFactById(entry.factId)
    }))
    .filter(e => e.fact);

  const badge = (stageState.questBestStreak || 0) >= 3
    ? '🔥 Streak Spark'
    : openedEntries.length >= 2
      ? '💎 Fact Hunter'
      : '🌟 Quest Finisher';

  return `
    <div class="quest-summary-card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <span class="quest-theme-badge">${theme.icon} ${escapeHTML(theme.name)} Complete!</span>
          <h3 style="margin:6px 0 2px;font-size:1.18rem;">Badge Earned: ${escapeHTML(badge)}</h3>
          <div class="brand-sub">Every unlocked fact is tucked safely inside your Treasure Vault!</div>
        </div>
        <button type="button" class="btn btn-primary" id="open-fact-vault-btn">💎 Open Fact Vault →</button>
      </div>

      <div class="quest-summary-stats">
        <div class="stat-box">
          <div class="brand-sub">Gems Won</div>
          <strong class="tabular-nums" style="font-size:1.35rem;">💎 +${stageState.questGems || 0}</strong>
        </div>
        <div class="stat-box">
          <div class="brand-sub">Best Streak</div>
          <strong class="tabular-nums" style="font-size:1.35rem;">🔥 ${stageState.questBestStreak || 0}</strong>
        </div>
        <div class="stat-box">
          <div class="brand-sub">Facts Revealed</div>
          <strong class="tabular-nums" style="font-size:1.35rem;">🎁 ${openedEntries.length}</strong>
        </div>
      </div>

      ${openedEntries.length ? `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <strong style="font-size:0.95rem;">Surprises Found in This Quest</strong>
          ${openedEntries.map(e => renderSurpriseFactCard(e.fact, { isNew: e.isNew, reason: e.reason })).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

export function renderFactVaultScreen({ workspace, profile, categoryFilter = 'all' }) {
  const pid = profile?.id;
  const qData = workspace?.questByProfile?.[pid] || { unlockedFactIds: [], gems: 0, bestStreak: 0, questsCompleted: 0 };
  const unlockedSet = new Set(qData.unlockedFactIds || []);
  const totalFacts = SURPRISE_FACTS.length;
  const unlockedCount = unlockedSet.size;
  const pct = totalFacts ? Math.round((unlockedCount / totalFacts) * 100) : 0;

  const shownFacts = categoryFilter === 'all'
    ? SURPRISE_FACTS
    : SURPRISE_FACTS.filter(f => f.category === categoryFilter);

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card vault-hero-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <button type="button" class="btn btn-sm" id="vault-back-btn">← Back</button>
            <h1 style="margin:10px 0 4px;font-size:1.45rem;">💎 ${escapeHTML(profile?.name || 'Explorer')}’s Fact Vault</h1>
            <div class="brand-sub">Play any mission in <strong>Quest Mode</strong> to unlock hidden knowledge surprises from around the world!</div>
          </div>
          <button type="button" class="btn btn-primary" id="vault-start-quest-btn">🎮 Play a Quest →</button>
        </div>

        <div class="today-stat-strip">
          <div class="stat-box">
            <div class="brand-sub">Facts Discovered</div>
            <strong class="tabular-nums" style="font-size:1.3rem;">${unlockedCount} / ${totalFacts}</strong>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Total Gems</div>
            <strong class="tabular-nums" style="font-size:1.3rem;">💎 ${qData.gems || 0}</strong>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Best Streak</div>
            <strong class="tabular-nums" style="font-size:1.3rem;">🔥 ${qData.bestStreak || 0}</strong>
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:4px;">
            <span class="brand-sub">Collection Progress</span>
            <strong class="tabular-nums">${pct}%</strong>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${pct}%;background:var(--primary);"></div>
          </div>
        </div>

        <div class="vault-filter-row" role="tablist" aria-label="Filter facts by category">
          ${FACT_CATEGORIES.map(c => `
            <button type="button" class="btn btn-sm ${categoryFilter === c.id ? 'btn-primary' : ''}" data-vault-filter="${escapeHTML(c.id)}">
              ${c.icon} ${escapeHTML(c.label)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="vault-grid">
        ${shownFacts.map(f => {
          const isUnlocked = unlockedSet.has(f.id);
          const cat = getFactCategoryMeta(f.category);
          const rar = rarityLabel(f.rarity);
          if (!isUnlocked) {
            return `
              <article class="card vault-card locked" aria-label="Locked mystery fact">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="pill">${cat.icon} ${escapeHTML(cat.label)}</span>
                  <span class="brand-sub" style="font-size:0.82rem;">🔒</span>
                </div>
                <strong style="color:var(--muted);font-size:1rem;">Mystery Fact</strong>
                <div class="brand-sub" style="font-size:0.86rem;">Keep playing Quest Mode to crack open this surprise chest!</div>
              </article>
            `;
          }
          return `
            <article class="card vault-card unlocked">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <span class="pill pill-accent">${cat.icon} ${escapeHTML(cat.label)}</span>
                <span class="pill ${rar.cls}">${escapeHTML(rar.text)}</span>
              </div>
              <strong style="font-size:1.02rem;line-height:1.3;">${escapeHTML(f.title)}</strong>
              <div style="font-size:0.93rem;line-height:1.55;">${formatInlineHTML(f.text)}</div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}
