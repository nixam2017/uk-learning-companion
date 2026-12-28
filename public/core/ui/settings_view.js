/**
 * Settings, Learner Profiles, Pluggable Subject Module Registry & Zero-Backend JSON Backup View.
 */

import { PROFILE_AVATARS, defaultAvatarForYear } from '../storage.js';
import { escapeHTML } from './standard_renderers.js';
import { summarizeProfileStats } from './profile_view.js';
import { DEFAULT_SYNC_ENDPOINT } from '../sync.js';

function renderFamilySyncCard({ syncConfig, syncStatus = {}, settingsActionState = {} }) {
  const enabled = Boolean(syncConfig?.enabled && syncConfig?.familyCode);
  const state = syncStatus.state || 'idle';
  const endpointVal = syncConfig?.endpoint || DEFAULT_SYNC_ENDPOINT;
  const confirmCloudDelete = Boolean(settingsActionState.confirmCloudDelete);

  let statusPill = '<span class="pill">Local Only</span>';
  if (enabled) {
    if (state === 'syncing') statusPill = '<span class="pill pill-accent">⏳ Syncing…</span>';
    else if (state === 'error') statusPill = '<span class="pill pill-warn">⚠️ Sync paused</span>';
    else statusPill = '<span class="pill pill-ok">☁️ Connected</span>';
  }

  const lastTs = syncStatus.lastSyncedAt || syncConfig?.lastSyncedAt || 0;
  const lastSyncedLabel = lastTs
    ? new Date(lastTs).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })
    : 'Ready to sync';

  return `
    <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <h3 style="margin:0 0 4px;">Cross-Device Family Sync</h3>
          <div class="brand-sub">Keep child profiles, mastery, test dates, and paused sessions synced across devices with one shared Family Code — zero accounts or passwords.</div>
        </div>
        ${statusPill}
      </div>

      ${settingsActionState.syncNotice ? `
        <div class="banner banner-ok">
          ${escapeHTML(settingsActionState.syncNotice)}
        </div>
      ` : ''}

      ${syncStatus.error ? `
        <div class="banner banner-warn">
          ⚠️ ${escapeHTML(syncStatus.error)} Your changes remain saved safely on this device and will merge once back online.
        </div>
      ` : ''}

      ${enabled ? `
        <div style="padding:12px 14px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--surface-alt);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div class="brand-sub" style="font-weight:700;text-transform:uppercase;letter-spacing:0.04em;">Family Sync Code</div>
            <div id="sync-active-code" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:1.15rem;font-weight:800;letter-spacing:0.06em;margin-top:2px;">${escapeHTML(syncConfig.familyCode)}</div>
            <div class="brand-sub" style="margin-top:2px;">
              Last synced: ${escapeHTML(lastSyncedLabel)} · Revision #${Number(syncStatus.revision ?? syncConfig.revision ?? 0)}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="sync-copy-btn">📋 Copy Code</button>
            <button type="button" class="btn btn-sm btn-primary" id="sync-now-btn" ${state === 'syncing' ? 'disabled' : ''}>🔄 Sync Now</button>
            <button type="button" class="btn btn-sm" id="sync-unlink-btn">🔌 Unlink Device</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="brand-sub">Sync server: <code>${escapeHTML(endpointVal)}</code></span>
          ${confirmCloudDelete ? `
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              <span class="brand-sub" style="font-weight:700;">Delete shared cloud copy for all devices?</span>
              <button type="button" class="btn btn-sm btn-danger" id="sync-confirm-delete-cloud-btn">Yes, Delete Cloud Copy</button>
              <button type="button" class="btn btn-sm" id="sync-cancel-delete-cloud-btn">Cancel</button>
            </div>
          ` : `
            <button type="button" class="btn btn-sm btn-danger" id="sync-delete-cloud-btn">🗑️ Delete Cloud Copy</button>
          `}
        </div>
      ` : `
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-primary" id="sync-create-btn" ${state === 'syncing' ? 'disabled' : ''}>
            ✨ Create New Family Code &amp; Turn On Sync
          </button>
        </div>

        <form id="sync-join-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input
            type="text"
            id="sync-join-code"
            class="input-ctl"
            placeholder="Join existing code (e.g. OWL-7492-3815-4209)"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            aria-label="Enter existing Family Sync Code"
            style="min-width:250px;flex:1;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;"
            required
          />
          <button type="submit" class="btn" id="sync-join-btn" ${state === 'syncing' ? 'disabled' : ''}>🔗 Join Family Sync</button>
        </form>

        <details>
          <summary class="brand-sub" style="cursor:pointer;font-weight:700;">Advanced: Custom Sync Endpoint (Optional)</summary>
          <div style="margin-top:8px;">
            <input
              type="url"
              id="sync-endpoint-input"
              class="input-ctl"
              value="${escapeHTML(endpointVal)}"
              aria-label="Custom Family Sync Worker URL"
              style="width:100%;max-width:460px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.84rem;"
            />
          </div>
        </details>
      `}
    </div>
  `;
}

export function renderSettingsView({ workspace, profile, registry, settingsActionState = {}, syncConfig = null, syncStatus = {} }) {
  const s = workspace.settings;
  const yg = profile.yearGroup || 'year3';
  const yearSummaries = registry.curriculum.getYearGroupSummary().filter(y => y.active);
  const loaded = registry.listModules();
  const loadErrors = registry.loadErrors || [];
  const customMods = workspace.customModules || [];
  const confirmDeleteId = settingsActionState.confirmDeleteId || null;
  const confirmReset = Boolean(settingsActionState.confirmReset);
  const savedNotice = settingsActionState.savedNotice || '';

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 style="margin:0 0 4px;">Learner Profiles &amp; Companion Settings</h2>
            <div class="brand-sub">All progress lives locally on this device with zero backend accounts required.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" id="export-snapshot-btn">Export JSON Backup</button>
            <label class="btn btn-sm" style="cursor:pointer;">
              Import JSON Backup
              <input type="file" id="import-snapshot-input" accept=".json,application/json" style="display:none;" />
            </label>
            ${confirmReset ? `
              <button type="button" class="btn btn-sm btn-danger" id="confirm-reset-profile-btn">Confirm Reset (${escapeHTML(profile.name)})</button>
              <button type="button" class="btn btn-sm" id="cancel-reset-profile-btn">Cancel</button>
            ` : `
              <button type="button" class="btn btn-sm btn-danger" id="reset-profile-btn">Reset Active Profile</button>
            `}
          </div>
        </div>

        <div class="stat-box" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <strong>Active Learner Profiles</strong>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="brand-sub" style="font-weight:700;">${escapeHTML(profile.name)}’s School Year:</span>
              <div class="tab-switch">
                ${yearSummaries.map(y => `
                  <button type="button" class="tab-btn ${yg === y.id ? 'active' : ''}" data-year-btn="${escapeHTML(y.id)}">
                    ${escapeHTML(y.shortLabel)}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${workspace.profiles.map(p => {
              const av = p.avatar || defaultAvatarForYear(p.yearGroup);
              const { stars } = summarizeProfileStats(workspace, p);
              const yLabel = p.yearGroup === 'year6' ? 'Year 6' : 'Year 3';
              return `
                <button type="button" class="btn btn-sm ${p.id === profile.id ? 'btn-primary' : ''}" data-switch-profile="${escapeHTML(p.id)}">
                  ${escapeHTML(av)} ${escapeHTML(p.name)} (${escapeHTML(yLabel)} · ⭐ ${stars})
                </button>
              `;
            }).join('')}
          </div>

          <form id="edit-profile-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
            <span class="brand-sub" style="font-weight:700;">Rename / Avatar / PIN:</span>
            <select id="edit-profile-avatar" class="input-ctl" aria-label="Learner avatar">
              ${PROFILE_AVATARS.map(av => `<option value="${escapeHTML(av)}" ${(profile.avatar || defaultAvatarForYear(yg)) === av ? 'selected' : ''}>${escapeHTML(av)}</option>`).join('')}
            </select>
            <input type="text" id="edit-profile-name" class="input-ctl" value="${escapeHTML(profile.name)}" placeholder="Learner name" maxlength="32" required />
            <input type="text" inputmode="numeric" pattern="[0-9]{4}" id="edit-profile-pin" class="input-ctl" style="width:148px;" value="${escapeHTML(profile.pin || '')}" placeholder="4-digit PIN (opt)" maxlength="4" aria-label="Optional 4-digit kid passcode" />
            <button type="submit" class="btn btn-sm btn-primary">Save Learner</button>
            ${workspace.profiles.length > 1 ? (
              confirmDeleteId === profile.id
                ? `
                  <button type="button" class="btn btn-sm btn-danger" id="confirm-delete-profile-btn">Confirm Remove ${escapeHTML(profile.name)}</button>
                  <button type="button" class="btn btn-sm" id="cancel-delete-profile-btn">Cancel</button>
                `
                : `<button type="button" class="btn btn-sm btn-danger" id="delete-profile-btn">Remove Learner</button>`
            ) : ''}
            ${savedNotice ? `<span class="pill pill-ok">${escapeHTML(savedNotice)}</span>` : ''}
          </form>

          <form id="add-profile-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
            <span class="brand-sub" style="font-weight:700;">Add Sibling:</span>
            <select id="new-profile-avatar" class="input-ctl" aria-label="New learner avatar">
              ${PROFILE_AVATARS.map(av => `<option value="${escapeHTML(av)}" ${av === '🦉' ? 'selected' : ''}>${escapeHTML(av)}</option>`).join('')}
            </select>
            <input type="text" id="new-profile-name" class="input-ctl" placeholder="Sibling / learner name" maxlength="32" required />
            <select id="new-profile-year" class="input-ctl" aria-label="New learner year group">
              <option value="year3">Year 3</option>
              <option value="year6">Year 6 SATs</option>
            </select>
            <button type="submit" class="btn btn-sm">+ Add Profile</button>
          </form>
        </div>

        <div class="stat-grid">
          <label class="stat-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
            <div>
              <strong>Right-to-Left Entry</strong>
              <div class="brand-sub">Maths vertical Ones → Tens → Hundreds</div>
            </div>
            <input type="checkbox" id="set-rtl" ${s.rtlEntry ? 'checked' : ''} />
          </label>

          <label class="stat-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
            <div>
              <strong>SATs Pacing Timer</strong>
              <div class="brand-sub">Show clock on Year 6 sprints</div>
            </div>
            <input type="checkbox" id="set-pacing" ${s.satsPacing ? 'checked' : ''} />
          </label>

          <label class="stat-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
            <div>
              <strong>Auto Read-Aloud</strong>
              <div class="brand-sub">Speak prompt on new question</div>
            </div>
            <input type="checkbox" id="set-aloud" ${s.readAloud ? 'checked' : ''} />
          </label>

          <label class="stat-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
            <div>
              <strong>Grown-Ups Quick Check</strong>
              <div class="brand-sub">Ask a quick multiplication question before opening Parent tools</div>
            </div>
            <input type="checkbox" id="set-parent-gate" ${s.parentGate !== false ? 'checked' : ''} />
          </label>

          <label class="stat-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
            <div>
              <strong>Show “Who’s Learning?” on Open</strong>
              <div class="brand-sub">Ask which learner is using the app when 2+ profiles exist</div>
            </div>
            <input type="checkbox" id="set-launch-picker" ${s.launchProfilePicker !== false ? 'checked' : ''} />
          </label>

          <div class="stat-box" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <strong>Default Sprint Length</strong>
              <div class="brand-sub">Questions per practice session</div>
            </div>
            <select id="set-length" class="input-ctl">
              ${[5, 6, 8, 10].map(n => `<option value="${n}" ${s.sprintLength === n ? 'selected' : ''}>${n}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      ${renderFamilySyncCard({ syncConfig, syncStatus, settingsActionState })}

      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <div>
          <h3 style="margin:0 0 4px;">Pluggable Subject Modules (SubjectModule v1.0)</h3>
          <div class="brand-sub">Subjects load dynamically via ESM from modules.json or independent static HTTPS origins.</div>
        </div>

        <div class="stat-grid">
          ${loaded.map(m => {
            const entry = registry.moduleEntries.get(m.id);
            const role = typeof registry.getModuleRole === 'function' ? registry.getModuleRole(m.id) : (m.role || 'core');
            const hiddenSet = new Set(s.hiddenModules || []);
            const isVisible = !hiddenSet.has(m.id);
            const objCount = registry.curriculum.getObjectives({ moduleId: m.id }).length;
            return `
              <div class="stat-box" style="border-top:4px solid ${escapeHTML(m.accentColor || 'var(--primary)')};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                  <strong>${escapeHTML(m.title)}</strong>
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="pill ${role === 'core' ? 'pill-accent' : ''}">${role === 'core' ? 'Exam Core' : 'Study Area'}</span>
                    <span class="pill pill-ok">v${escapeHTML(m.version)}</span>
                  </div>
                </div>
                <div class="brand-sub" style="margin-top:4px;">${escapeHTML(m.description || '')}</div>
                <div class="brand-sub" style="margin-top:6px;">
                  ${objCount} curriculum objectives · Years: ${escapeHTML((m.supportedYears || []).join(', '))}
                </div>
                <div class="brand-sub" style="margin-top:4px;word-break:break-all;font-size:0.75rem;">
                  Entry: ${escapeHTML(entry?.resolvedEntry || '')}
                </div>
                ${role !== 'core' ? `
                  <label style="display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:8px;border-top:1px solid var(--border);font-size:0.86rem;font-weight:600;cursor:pointer;">
                    <input type="checkbox" data-toggle-module="${escapeHTML(m.id)}" ${isVisible ? 'checked' : ''} />
                    <span>Show in Explore Subjects</span>
                  </label>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${loadErrors.length ? `
          <div class="banner banner-warn">
            <strong>Isolated Module Load Errors:</strong>
            ${loadErrors.map(e => `<div>${escapeHTML(e.id)}: ${escapeHTML((e.errors || []).join(', '))}</div>`).join('')}
          </div>
        ` : ''}

        <form id="add-module-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
          <input type="text" id="custom-mod-id" class="input-ctl" placeholder="Module ID (e.g. science)" required />
          <input type="url" id="custom-mod-url" class="input-ctl" style="flex:1;min-width:240px;" placeholder="https://science-mod.example.com/module.js" required />
          <button type="submit" class="btn btn-primary btn-sm">Mount External Module</button>
        </form>

        ${customMods.length ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${customMods.map(cm => `
              <span class="pill">
                ${escapeHTML(cm.id)} (${escapeHTML(cm.entry)})
                <button class="btn btn-sm" style="min-height:24px;padding:2px 6px;margin-left:6px;" data-remove-custom-mod="${escapeHTML(cm.id)}">✕</button>
              </span>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </section>
  `;
}
