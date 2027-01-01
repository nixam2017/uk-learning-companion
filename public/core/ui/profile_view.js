/**
 * Kid-Friendly "Who's Learning Today?" Profile Switcher Screen:
 *   - 1-tap switching (or optional 4-digit Kid PIN) between learner spaces without parent-gate friction
 *   - Shows live Paused Session badges so returning kids can resume right where they left off
 *   - Strictly excludes adult configuration (Year toggles, Test Dates, Print, Settings) behind Grown-Ups
 */

import { defaultAvatarForYear, getPausedSession } from '../storage.js';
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

export function describePausedSession(paused) {
  if (!paused || typeof paused !== 'object') return null;

  if (paused.kind === 'study-unit') {
    const step = (paused.stepIdx || 0) + 1;
    return {
      kindLabel: 'Study Guide Paused',
      title: paused.title || 'Study Topic',
      progressText: `Step ${step} of 4`
    };
  }

  if (paused.kind === 'evaluation') {
    const idx = paused.evalSession?.currentIndex ?? 0;
    const total = paused.evalSession?.targetCount ?? (paused.outcomes?.length || 8);
    return {
      kindLabel: 'Check Paused',
      title: paused.label || 'Progress Check',
      progressText: `Question ${Math.min(idx + 1, total)} of ${total}`
    };
  }

  const items = Array.isArray(paused.items) ? paused.items : [];
  if (!items.length) return null;
  const idx = paused.currentIdx || 0;
  const answered = (paused.outcomes || []).filter(Boolean).length;
  return {
    kindLabel: 'Activity Paused',
    title: paused.label || 'Practice Mission',
    progressText: `Question ${Math.min(idx + 1, items.length)} of ${items.length} (${answered} done)`
  };
}

function renderKidPinPad({ targetProfile, pinEntry = '', pinError = false }) {
  const avatar = targetProfile.avatar || defaultAvatarForYear(targetProfile.yearGroup);
  const dots = [0, 1, 2, 3].map(i => `
    <span class="kid-pin-dot ${i < pinEntry.length ? 'filled' : ''}" aria-hidden="true">${i < pinEntry.length ? '●' : '○'}</span>
  `).join('');

  return `
    <section class="profile-switcher-shell">
      <div class="card parent-gate-card" style="margin:0 auto;">
        <div class="profile-pick-avatar" style="margin:0 auto;" aria-hidden="true">${escapeHTML(avatar)}</div>
        <div>
          <span class="pill pill-accent">Passcode Check</span>
          <h2 style="margin:8px 0 4px;">Hi ${escapeHTML(targetProfile.name)}!</h2>
          <div class="brand-sub">Tap your 4-digit passcode to open your learning space.</div>
        </div>

        <div class="kid-pin-dots" aria-label="${pinEntry.length} of 4 digits entered">${dots}</div>

        ${pinError ? `
          <div class="banner banner-warn">
            Almost! Try your 4 numbers again.
          </div>
        ` : ''}

        <div class="kid-pin-pad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `
            <button type="button" class="btn kid-pin-key" data-kid-pin-digit="${d}">${d}</button>
          `).join('')}
          <button type="button" class="btn kid-pin-key" id="kid-pin-clear-btn">Clear</button>
          <button type="button" class="btn kid-pin-key" data-kid-pin-digit="0">0</button>
          <button type="button" class="btn kid-pin-key" id="kid-pin-back-btn" aria-label="Backspace">⌫</button>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:6px;">
          <button type="button" class="btn btn-sm" id="kid-pin-cancel-btn">← Pick another learner</button>
          <span class="brand-sub">Forgot? Ask a Grown-Up in Settings.</span>
        </div>
      </div>
    </section>
  `;
}

export function renderProfileSwitcherScreen({
  workspace,
  activeProfile,
  inSessionWarning = false,
  pinPromptProfile = null,
  pinEntry = '',
  pinError = false,
  isColdLaunch = false
}) {
  if (pinPromptProfile) {
    return renderKidPinPad({ targetProfile: pinPromptProfile, pinEntry, pinError });
  }

  const profiles = Array.isArray(workspace?.profiles) ? workspace.profiles : [];
  const activeId = activeProfile?.id;

  return `
    <section class="profile-switcher-shell">
      <div class="card" style="padding:24px;display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 style="margin:0 0 6px;font-size:1.5rem;">Who’s learning today?</h1>
            <div class="brand-sub" style="font-size:0.95rem;">
              Pick your space to jump straight into Year 3 or Year 6 adventures with your own stars and paused activities saved.
            </div>
          </div>
          ${isColdLaunch ? '' : '<button type="button" class="btn" id="profiles-back-btn">← Back</button>'}
        </div>

        ${inSessionWarning ? `
          <div class="banner banner-warn">
            You’re part-way through an activity! Don’t worry—your progress is safely paused if you switch learners, or tap <strong>← Back</strong> to keep going.
          </div>
        ` : ''}

        <div class="profile-pick-grid">
          ${profiles.map(p => {
            const isActive = p.id === activeId;
            const avatar = p.avatar || defaultAvatarForYear(p.yearGroup);
            const yearLabel = p.yearGroup === 'year6' ? 'Year 6 · Age 10–11' : 'Year 3 · Age 7–8';
            const { stars, sessionsDone } = summarizeProfileStats(workspace, p);
            const paused = describePausedSession(getPausedSession(workspace, p.id));

            return `
              <div class="card profile-pick-row ${isActive ? 'profile-pick-active' : ''}">
                <button
                  type="button"
                  class="profile-pick-card"
                  data-switch-profile="${escapeHTML(p.id)}"
                  aria-pressed="${isActive ? 'true' : 'false'}"
                >
                  <div class="profile-pick-avatar" aria-hidden="true">${escapeHTML(avatar)}</div>
                  <div class="profile-pick-body">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong style="font-size:1.08rem;">${escapeHTML(p.name)}</strong>
                      <span class="pill ${p.yearGroup === 'year6' ? 'pill-accent' : ''}">${escapeHTML(yearLabel)}</span>
                      ${p.pin ? '<span class="pill" title="Passcode protected">🔐 PIN</span>' : ''}
                    </div>
                    <div class="brand-sub" style="margin-top:4px;">
                      ⭐ ${stars} ${stars === 1 ? 'Star' : 'Stars'} · 🏅 ${sessionsDone} ${sessionsDone === 1 ? 'Mission' : 'Missions'}
                    </div>
                    ${paused ? `
                      <div class="profile-paused-chip">
                        ⏸️ Paused: ${escapeHTML(paused.title)} · ${escapeHTML(paused.progressText)}
                      </div>
                    ` : ''}
                  </div>
                  <span class="pill profile-pick-status ${isActive ? 'pill-ok' : ''}">
                    ${isActive ? '✓ Learning Now' : 'Open →'}
                  </span>
                </button>
                ${paused ? `
                  <div class="profile-pick-resume-bar">
                    <button type="button" class="btn btn-sm btn-primary" data-resume-profile="${escapeHTML(p.id)}">
                      ▶ Resume ${escapeHTML(paused.progressText)} →
                    </button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
          <span class="brand-sub">Each learner keeps their own stars, paused quizzes, reading &amp; study progress.</span>
          <button type="button" class="btn" id="profiles-manage-btn">
            🔒 Grown-Up? Add or edit learners →
          </button>
        </div>
      </div>
    </section>
  `;
}
