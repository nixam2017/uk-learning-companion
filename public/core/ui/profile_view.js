/**
 * Kid-Friendly "Who's Learning Today?" Profile Switcher Screen:
 *   - 1-tap switching between learner spaces (e.g. Year 3 and Year 6) without parent-gate friction
 *   - Strictly excludes adult configuration (Year toggles, Test Dates, Print, Settings) behind Grown-Ups
 */

import { defaultAvatarForYear } from '../storage.js';
import { escapeHTML } from './standard_renderers.js';

export function summarizeProfileStats(workspace, profile) {
  const pid = profile?.id;
  const masteryMap = (pid && workspace?.masteryByProfile?.[pid]) || {};
  const sprints = (pid && workspace?.sprintHistoryByProfile?.[pid]) || [];
  const evals = (pid && workspace?.evaluationHistoryByProfile?.[pid]) || [];
  const stars = Object.values(masteryMap).reduce((sum, m) => sum + (m?.firstTrySoloCount || 0), 0);
  const sessionsDone = sprints.length + evals.length;
  return { stars, sessionsDone };
}

export function renderProfileSwitcherScreen({ workspace, activeProfile, inSessionWarning = false }) {
  const profiles = Array.isArray(workspace?.profiles) ? workspace.profiles : [];
  const activeId = activeProfile?.id;

  return `
    <section class="profile-switcher-shell">
      <div class="card" style="padding:24px;display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 style="margin:0 0 6px;font-size:1.5rem;">Who’s learning today?</h1>
            <div class="brand-sub" style="font-size:0.95rem;">
              Pick your space to jump straight into Year 3 or Year 6 adventures with your own stars saved.
            </div>
          </div>
          <button type="button" class="btn" id="profiles-back-btn">← Back</button>
        </div>

        ${inSessionWarning ? `
          <div class="banner banner-warn">
            You’re part-way through an activity! Tap <strong>✓ Learning Now</strong> or <strong>← Back</strong> to keep going, or pick a different learner to start fresh.
          </div>
        ` : ''}

        <div class="profile-pick-grid">
          ${profiles.map(p => {
            const isActive = p.id === activeId;
            const avatar = p.avatar || defaultAvatarForYear(p.yearGroup);
            const yearLabel = p.yearGroup === 'year6' ? 'Year 6 · Age 10–11' : 'Year 3 · Age 7–8';
            const { stars, sessionsDone } = summarizeProfileStats(workspace, p);
            return `
              <button
                type="button"
                class="card profile-pick-card ${isActive ? 'profile-pick-active' : ''}"
                data-switch-profile="${escapeHTML(p.id)}"
                aria-pressed="${isActive ? 'true' : 'false'}"
              >
                <div class="profile-pick-avatar" aria-hidden="true">${escapeHTML(avatar)}</div>
                <div style="flex:1;min-width:0;text-align:left;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="font-size:1.08rem;">${escapeHTML(p.name)}</strong>
                    <span class="pill ${p.yearGroup === 'year6' ? 'pill-accent' : ''}">${escapeHTML(yearLabel)}</span>
                  </div>
                  <div class="brand-sub" style="margin-top:4px;">
                    ⭐ ${stars} Stars · 🏅 ${sessionsDone} Missions
                  </div>
                </div>
                <span class="pill ${isActive ? 'pill-ok' : ''}" style="flex-shrink:0;">
                  ${isActive ? '✓ Learning Now' : 'Switch →'}
                </span>
              </button>
            `;
          }).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
          <span class="brand-sub">Each learner keeps their own stars, reading stories &amp; quiz progress.</span>
          <button type="button" class="btn" id="profiles-manage-btn">
            🔒 Grown-Up? Add or edit learners →
          </button>
        </div>
      </div>
    </section>
  `;
}
