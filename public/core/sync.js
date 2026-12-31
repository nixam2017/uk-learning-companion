/**
 * Phase 2 Automatic Cross-Device Family Sync Client & Monotonic Per-Profile Workspace Merger.
 * Zero-cost static integration backed by the Cloudflare Worker + D1 sync endpoint (`sync-worker/`).
 * Works gracefully offline: local IndexedDB/localStorage always saves first; remote sync reconciles in background.
 */

import { ensureProfileMaps } from './storage.js';

export const DEFAULT_SYNC_ENDPOINT = 'https://uk-learning-sync.samueltvsub.workers.dev';
const SYNC_CONFIG_KEY = 'uk_learning_sync_config_v1';
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function normalizeFamilyCode(raw) {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('OWL') && cleaned.length > 3) {
    const body = cleaned.slice(3, 15).match(/.{1,4}/g) || [];
    return ['OWL', ...body].join('-');
  }
  return (cleaned.slice(0, 16).match(/.{1,4}/g) || []).join('-');
}

export function generateFamilyCode() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  let chars = '';
  for (let i = 0; i < bytes.length; i++) {
    chars += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `OWL-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

export async function hashFamilyCode(rawCode) {
  const canonical = normalizeFamilyCode(rawCode).replace(/-/g, '');
  if (canonical.length < 8) {
    throw new Error('Family Sync Code must have at least 8 letters/numbers.');
  }
  const bytes = new TextEncoder().encode(`ukplc-sync-v1:${canonical}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export function loadSyncConfig({ lsAdapter = null } = {}) {
  const ls = lsAdapter || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);
  const defaults = {
    enabled: false,
    endpoint: DEFAULT_SYNC_ENDPOINT,
    familyCode: '',
    revision: 0,
    lastSyncedAt: 0
  };
  if (!ls) return defaults;
  try {
    const raw = ls.getItem(SYNC_CONFIG_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      enabled: Boolean(parsed.enabled && parsed.familyCode),
      endpoint: String(parsed.endpoint || DEFAULT_SYNC_ENDPOINT).replace(/\/+$/, ''),
      familyCode: normalizeFamilyCode(parsed.familyCode || ''),
      revision: Number(parsed.revision) || 0,
      lastSyncedAt: Number(parsed.lastSyncedAt) || 0
    };
  } catch {
    return defaults;
  }
}

export function saveSyncConfig(config, { lsAdapter = null } = {}) {
  const ls = lsAdapter || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);
  const normalized = {
    enabled: Boolean(config?.enabled && config?.familyCode),
    endpoint: String(config?.endpoint || DEFAULT_SYNC_ENDPOINT).replace(/\/+$/, ''),
    familyCode: normalizeFamilyCode(config?.familyCode || ''),
    revision: Number(config?.revision) || 0,
    lastSyncedAt: Number(config?.lastSyncedAt) || 0
  };
  if (ls) {
    try {
      ls.setItem(SYNC_CONFIG_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage quota errors
    }
  }
  return normalized;
}

export function clearSyncConfig({ lsAdapter = null } = {}) {
  return saveSyncConfig({
    enabled: false,
    endpoint: DEFAULT_SYNC_ENDPOINT,
    familyCode: '',
    revision: 0,
    lastSyncedAt: 0
  }, { lsAdapter });
}

function mergeMasteryRecord(a, b) {
  if (!a) return structuredClone(b);
  if (!b) return structuredClone(a);

  const aTs = Number(a.lastAssessedAt) || 0;
  const bTs = Number(b.lastAssessedAt) || 0;
  const aAtt = Number(a.attempts) || 0;
  const bAtt = Number(b.attempts) || 0;

  const useA = aAtt > bAtt || (aAtt === bAtt && aTs >= bTs);
  const primary = useA ? structuredClone(a) : structuredClone(b);
  const secondary = useA ? b : a;

  const baseHist = Array.isArray(primary.recentHistory) ? [...primary.recentHistory] : [];
  const baseKeys = new Set(baseHist.map(h => `${h.ts}_${h.tier}_${h.correct}_${h.usedHint}`));
  const minPrimaryTs = baseHist.length ? Math.min(...baseHist.map(h => h.ts || 0)) : 0;

  for (const ev of secondary.recentHistory || []) {
    const key = `${ev.ts}_${ev.tier}_${ev.correct}_${ev.usedHint}`;
    if (!baseKeys.has(key) && (ev.ts || 0) >= minPrimaryTs) {
      baseKeys.add(key);
      baseHist.push(ev);
      primary.attempts = (primary.attempts || 0) + 1;
      const soloPass = Boolean(ev.correct) && !ev.usedHint && ev.firstTry !== false;
      if (soloPass) primary.firstTrySoloCount = (primary.firstTrySoloCount || 0) + 1;
      else if (ev.correct) primary.hintedCount = (primary.hintedCount || 0) + 1;
      else primary.incorrectCount = (primary.incorrectCount || 0) + 1;

      const t = ev.tier === 1 || ev.tier === 3 ? ev.tier : 2;
      if (!primary.tierStats) primary.tierStats = { 1: { pass: 0, fail: 0, solo: 0 }, 2: { pass: 0, fail: 0, solo: 0 }, 3: { pass: 0, fail: 0, solo: 0 } };
      const bucket = primary.tierStats[t] || { pass: 0, fail: 0, solo: 0 };
      if (ev.correct) {
        bucket.pass += 1;
        if (!ev.usedHint) bucket.solo += 1;
      } else {
        bucket.fail += 1;
      }
      primary.tierStats[t] = bucket;
      if (soloPass && t > (primary.highestTierSolo || 0)) {
        primary.highestTierSolo = t;
      }
    }
  }

  baseHist.sort((x, y) => (x.ts || 0) - (y.ts || 0));
  primary.recentHistory = baseHist.slice(-8);
  primary.lastAssessedAt = Math.max(aTs, bTs);
  primary.highestTierSolo = Math.max(a.highestTierSolo || 0, b.highestTierSolo || 0, primary.highestTierSolo || 0);
  primary.totalDurationMs = Math.max(a.totalDurationMs || 0, b.totalDurationMs || 0);
  primary.misconceptionTags = [...new Set([...(a.misconceptionTags || []), ...(b.misconceptionTags || [])])].slice(-6);
  return primary;
}

function mergeHistoryLists(listA = [], listB = [], limit = 25) {
  const byKey = new Map();
  for (const item of [...listA, ...listB]) {
    if (!item) continue;
    const key = item.id || `${item.at}_${item.total || item.totalQuestions || 0}`;
    if (!byKey.has(key)) byKey.set(key, structuredClone(item));
  }
  return [...byKey.values()]
    .sort((x, y) => (y.at || 0) - (x.at || 0))
    .slice(0, limit);
}

/**
 * Merges a local workspace and a remote cloud workspace losslessly per learner profile.
 * Concurrent work across siblings or devices preserves every attempt, completed history,
 * active/cleared paused sessions (via pausedSessionUpdatedAt), and profile/test tombstones.
 */
export function mergeWorkspaces(localWs, remoteWs) {
  if (!remoteWs || typeof remoteWs !== 'object') return structuredClone(localWs);
  if (!localWs || typeof localWs !== 'object') return structuredClone(remoteWs);

  const merged = structuredClone(localWs);

  // 1. Merge deleted profile tombstones
  const deletedProfiles = { ...(localWs.deletedProfiles || {}) };
  for (const [id, ts] of Object.entries(remoteWs.deletedProfiles || {})) {
    deletedProfiles[id] = Math.max(Number(deletedProfiles[id]) || 0, Number(ts) || 0);
  }
  merged.deletedProfiles = deletedProfiles;

  // 2. Merge learner profiles (skip deleted profiles & protect against fresh untouched defaults overwriting customized profiles)
  const hasProfileActivity = (ws, pid) => Boolean(
    Object.keys(ws?.masteryByProfile?.[pid] || {}).length ||
    ws?.sprintHistoryByProfile?.[pid]?.length ||
    ws?.evaluationHistoryByProfile?.[pid]?.length ||
    ws?.pausedSessionByProfile?.[pid] ||
    (ws?.questByProfile?.[pid]?.unlockedFactIds?.length || 0) > 0 ||
    (ws?.questByProfile?.[pid]?.questsCompleted || 0) > 0
  );
  const lastActivityTs = (ws, pid) => {
    let maxTs = Math.max(
      Number(ws?.pausedSessionUpdatedAt?.[pid]) || 0,
      Number(ws?.questByProfile?.[pid]?.updatedAt) || 0
    );
    for (const m of Object.values(ws?.masteryByProfile?.[pid] || {})) {
      maxTs = Math.max(maxTs, Number(m?.lastAssessedAt) || 0);
    }
    for (const s of ws?.sprintHistoryByProfile?.[pid] || []) {
      maxTs = Math.max(maxTs, Number(s?.at) || 0);
    }
    for (const ev of ws?.evaluationHistoryByProfile?.[pid] || []) {
      maxTs = Math.max(maxTs, Number(ev?.at) || 0);
    }
    return maxTs;
  };
  const isStarterName = name => name === 'Year 3 Explorer' || name === 'Year 6 Explorer';
  const isUntouchedStarter = (ws, p) => (
    (Number(p.updatedAt) || 0) === 0 &&
    !hasProfileActivity(ws, p.id) &&
    isStarterName(p.name)
  );

  // Prune orphaned data for tombstoned profiles unless active recreation beats deletion
  const pruneProfileMaps = pid => {
    delete merged.masteryByProfile?.[pid];
    delete merged.sprintHistoryByProfile?.[pid];
    delete merged.evaluationHistoryByProfile?.[pid];
    delete merged.recentlySeenByProfile?.[pid];
    delete merged.pausedSessionByProfile?.[pid];
    delete merged.pausedSessionUpdatedAt?.[pid];
    delete merged.questByProfile?.[pid];
  };

  const profById = new Map();
  const candidates = [
    ...(localWs.profiles || []).map(p => ({ ws: localWs, p })),
    ...(remoteWs.profiles || []).map(p => ({ ws: remoteWs, p }))
  ];
  for (const { ws, p } of candidates) {
    if (!p?.id) continue;
    const delTs = deletedProfiles[p.id] || 0;
    const untouched = isUntouchedStarter(ws, p);
    const latestOwnTs = Math.max(Number(p.createdAt) || 0, Number(p.updatedAt) || 0, lastActivityTs(ws, p.id));
    if (delTs > 0 && (delTs >= latestOwnTs || untouched || ((Number(p.updatedAt) || 0) === 0 && isStarterName(p.name)))) {
      pruneProfileMaps(p.id);
      continue;
    }

    const prevEntry = profById.get(p.id);
    if (!prevEntry) {
      profById.set(p.id, { ws, p: structuredClone(p) });
    } else {
      const prev = prevEntry.p;
      const prevUntouched = isUntouchedStarter(prevEntry.ws, prev);
      if (prevUntouched && !untouched) {
        profById.set(p.id, { ws, p: { ...prev, ...structuredClone(p) } });
      } else if (!prevUntouched && untouched) {
        profById.set(p.id, prevEntry);
      } else {
        const prevUp = Number(prev.updatedAt) || 0;
        const curUp = Number(p.updatedAt) || 0;
        if (curUp > prevUp) {
          profById.set(p.id, { ws, p: { ...prev, ...structuredClone(p) } });
        } else if (curUp === prevUp) {
          const prevCustomName = !isStarterName(prev.name);
          const curCustomName = !isStarterName(p.name);
          if (curCustomName && !prevCustomName) {
            profById.set(p.id, { ws, p: { ...prev, ...structuredClone(p) } });
          } else if (prevCustomName && !curCustomName) {
            profById.set(p.id, prevEntry);
          } else if (hasProfileActivity(ws, p.id) && !hasProfileActivity(prevEntry.ws, prev.id)) {
            profById.set(p.id, { ws, p: { ...prev, ...structuredClone(p) } });
          } else if (!hasProfileActivity(ws, p.id) && hasProfileActivity(prevEntry.ws, prev.id)) {
            profById.set(p.id, prevEntry);
          } else if ((Number(p.createdAt) || 0) >= (Number(prev.createdAt) || 0)) {
            profById.set(p.id, { ws, p: { ...prev, ...structuredClone(p) } });
          }
        }
      }
    }
  }
  if (!profById.size && localWs.profiles?.length) {
    const fallback = structuredClone(localWs.profiles[0]);
    delete merged.deletedProfiles[fallback.id];
    profById.set(fallback.id, { ws: localWs, p: fallback });
  }
  merged.profiles = [...profById.values()].map(entry => entry.p);
  if (!merged.profiles.some(p => p.id === merged.activeProfileId)) {
    merged.activeProfileId = merged.profiles[0]?.id || 'learner_1';
  }

  // 3. Merge per-profile mastery, sprint/evaluation histories, recentlySeen & paused sessions
  for (const p of merged.profiles) {
    const pid = p.id;
    ensureProfileMaps(merged, pid);

    const locMastery = localWs.masteryByProfile?.[pid] || {};
    const remMastery = remoteWs.masteryByProfile?.[pid] || {};
    const allObjIds = new Set([...Object.keys(locMastery), ...Object.keys(remMastery)]);
    const nextMastery = {};
    for (const oid of allObjIds) {
      nextMastery[oid] = mergeMasteryRecord(locMastery[oid], remMastery[oid]);
    }
    merged.masteryByProfile[pid] = nextMastery;

    merged.sprintHistoryByProfile[pid] = mergeHistoryLists(
      localWs.sprintHistoryByProfile?.[pid],
      remoteWs.sprintHistoryByProfile?.[pid],
      25
    );
    merged.evaluationHistoryByProfile[pid] = mergeHistoryLists(
      localWs.evaluationHistoryByProfile?.[pid],
      remoteWs.evaluationHistoryByProfile?.[pid],
      20
    );

    const combinedSeen = [
      ...(remoteWs.recentlySeenByProfile?.[pid] || []),
      ...(localWs.recentlySeenByProfile?.[pid] || [])
    ];
    const dedupSeen = [];
    for (const k of combinedSeen) {
      const idx = dedupSeen.indexOf(k);
      if (idx !== -1) dedupSeen.splice(idx, 1);
      dedupSeen.push(k);
    }
    merged.recentlySeenByProfile[pid] = dedupSeen.slice(-100);

    const locPaused = localWs.pausedSessionByProfile?.[pid] || null;
    const remPaused = remoteWs.pausedSessionByProfile?.[pid] || null;
    const locPausedTs = Number(localWs.pausedSessionUpdatedAt?.[pid]) || Number(locPaused?.savedAt) || 0;
    const remPausedTs = Number(remoteWs.pausedSessionUpdatedAt?.[pid]) || Number(remPaused?.savedAt) || 0;
    if (remPausedTs > locPausedTs) {
      merged.pausedSessionByProfile[pid] = remPaused ? structuredClone(remPaused) : null;
      merged.pausedSessionUpdatedAt[pid] = remPausedTs;
    } else {
      merged.pausedSessionByProfile[pid] = locPaused ? structuredClone(locPaused) : null;
      merged.pausedSessionUpdatedAt[pid] = locPausedTs;
    }

    const locQuest = localWs.questByProfile?.[pid] || {};
    const remQuest = remoteWs.questByProfile?.[pid] || {};
    const unionFacts = [...new Set([
      ...(Array.isArray(locQuest.unlockedFactIds) ? locQuest.unlockedFactIds : []),
      ...(Array.isArray(remQuest.unlockedFactIds) ? remQuest.unlockedFactIds : [])
    ].filter(Boolean))];
    merged.questByProfile[pid] = {
      unlockedFactIds: unionFacts,
      gems: Math.max(Number(locQuest.gems) || 0, Number(remQuest.gems) || 0),
      bestStreak: Math.max(Number(locQuest.bestStreak) || 0, Number(remQuest.bestStreak) || 0),
      questsCompleted: Math.max(Number(locQuest.questsCompleted) || 0, Number(remQuest.questsCompleted) || 0),
      updatedAt: Math.max(Number(locQuest.updatedAt) || 0, Number(remQuest.updatedAt) || 0)
    };
  }

  // 4. Merge deleted tests & upcomingTests
  const deletedTests = { ...(localWs.deletedTests || {}) };
  for (const [id, ts] of Object.entries(remoteWs.deletedTests || {})) {
    deletedTests[id] = Math.max(Number(deletedTests[id]) || 0, Number(ts) || 0);
  }
  merged.deletedTests = deletedTests;

  const testsById = new Map();
  for (const t of [...(localWs.upcomingTests || []), ...(remoteWs.upcomingTests || [])]) {
    if (!t?.id || deletedTests[t.id]) continue;
    const prev = testsById.get(t.id);
    if (!prev || (Number(t.updatedAt) || 0) >= (Number(prev.updatedAt) || 0)) {
      testsById.set(t.id, structuredClone(t));
    }
  }
  merged.upcomingTests = [...testsById.values()];

  // 5. Merge settings cleanly (preserve local visual theme preference)
  const localTheme = localWs.settings?.theme;
  const locSetTs = Number(localWs.settingsUpdatedAt) || 0;
  const remSetTs = Number(remoteWs.settingsUpdatedAt) || 0;
  if (remSetTs > locSetTs && remoteWs.settings) {
    merged.settings = { ...structuredClone(merged.settings), ...structuredClone(remoteWs.settings) };
    merged.settingsUpdatedAt = remSetTs;
  }
  if (localTheme) merged.settings.theme = localTheme;

  // 6. Merge parent-entered custom weekly spelling lists by updatedAt
  const locSpell = localWs.customSpellingLists || {};
  const remSpell = remoteWs.customSpellingLists || {};
  merged.customSpellingLists = { ...(merged.customSpellingLists || {}) };
  for (const yg of ['year3', 'year6']) {
    const lEntry = locSpell[yg] || { title: 'My School Spelling List', words: [], updatedAt: 0 };
    const rEntry = remSpell[yg] || { title: 'My School Spelling List', words: [], updatedAt: 0 };
    merged.customSpellingLists[yg] = (Number(rEntry.updatedAt) || 0) > (Number(lEntry.updatedAt) || 0)
      ? structuredClone(rEntry)
      : structuredClone(lEntry);
  }

  return merged;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500, fetchFn = fetch) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetchFn(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function pullSyncedWorkspace(localWs, syncConfig, { fetchFn = fetch, timeoutMs = 4500 } = {}) {
  if (!syncConfig?.enabled || !syncConfig?.familyCode) {
    return { ok: false, status: 'unlinked', workspace: localWs, revision: 0 };
  }
  const key = await hashFamilyCode(syncConfig.familyCode);
  const endpoint = String(syncConfig.endpoint || DEFAULT_SYNC_ENDPOINT).replace(/\/+$/, '');
  try {
    const res = await fetchWithTimeout(`${endpoint}/v1/sync`, {
      method: 'GET',
      headers: { 'X-Sync-Key': key }
    }, timeoutMs, fetchFn);

    if (res.status === 404) {
      return { ok: true, status: 'remote_empty', workspace: localWs, revision: 0, updatedAt: 0 };
    }
    if (!res.ok) {
      return { ok: false, status: 'error', workspace: localWs, message: `Server returned HTTP ${res.status}` };
    }
    const data = await res.json();
    const merged = data?.workspace ? mergeWorkspaces(localWs, data.workspace) : localWs;
    return {
      ok: true,
      status: 'synced',
      workspace: merged,
      revision: Number(data?.revision) || 0,
      updatedAt: Number(data?.updatedAt) || Date.now(),
      hadRemote: Boolean(data?.workspace)
    };
  } catch (err) {
    return { ok: false, status: 'offline', workspace: localWs, message: err?.message || 'Offline' };
  }
}

export async function pushSyncedWorkspace(localWs, syncConfig, { fetchFn = fetch, timeoutMs = 5000 } = {}) {
  if (!syncConfig?.enabled || !syncConfig?.familyCode) {
    return { ok: false, status: 'unlinked', workspace: localWs, revision: 0 };
  }
  const key = await hashFamilyCode(syncConfig.familyCode);
  const endpoint = String(syncConfig.endpoint || DEFAULT_SYNC_ENDPOINT).replace(/\/+$/, '');

  let candidate = structuredClone(localWs);
  let expectedRevision = Number(syncConfig.revision) || 0;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const headers = {
        'Content-Type': 'application/json',
        'X-Sync-Key': key
      };
      if (expectedRevision > 0) {
        headers['If-Match'] = String(expectedRevision);
      }
      const res = await fetchWithTimeout(`${endpoint}/v1/sync`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ workspace: candidate, expectedRevision })
      }, timeoutMs, fetchFn);

      if (res.status === 409) {
        const conflict = await res.json().catch(() => ({}));
        if (conflict?.workspace) {
          candidate = mergeWorkspaces(candidate, conflict.workspace);
        }
        expectedRevision = Number(conflict?.revision) || 0;
        continue;
      }

      if (!res.ok) {
        return { ok: false, status: 'error', workspace: candidate, revision: expectedRevision, message: `HTTP ${res.status}` };
      }

      const data = await res.json();
      return {
        ok: true,
        status: 'synced',
        workspace: candidate,
        revision: Number(data?.revision) || expectedRevision + 1,
        updatedAt: Number(data?.updatedAt) || Date.now()
      };
    } catch (err) {
      return { ok: false, status: 'offline', workspace: candidate, revision: expectedRevision, message: err?.message || 'Offline' };
    }
  }

  return { ok: false, status: 'conflict', workspace: candidate, revision: expectedRevision, message: 'Concurrent edit conflict — tap Sync Now.' };
}

export async function syncNowWithCloud(localWs, syncConfig, deps = {}) {
  const pulled = await pullSyncedWorkspace(localWs, syncConfig, deps);
  if (!pulled.ok) return pulled;

  const baseConfig = {
    ...syncConfig,
    revision: pulled.revision
  };
  return pushSyncedWorkspace(pulled.workspace, baseConfig, deps);
}

export async function deleteRemoteSyncedWorkspace(syncConfig, { fetchFn = fetch, timeoutMs = 4500 } = {}) {
  if (!syncConfig?.familyCode) return { ok: true, deleted: false };
  const key = await hashFamilyCode(syncConfig.familyCode);
  const endpoint = String(syncConfig.endpoint || DEFAULT_SYNC_ENDPOINT).replace(/\/+$/, '');
  const res = await fetchWithTimeout(`${endpoint}/v1/sync`, {
    method: 'DELETE',
    headers: { 'X-Sync-Key': key }
  }, timeoutMs, fetchFn);
  return { ok: res.ok, deleted: res.ok };
}
