/**
 * Local-first Storage Layer: IndexedDB primary + localStorage fallback & legacy migration + JSON export/import.
 */

import { recordAttempt } from './mastery.js';
import { getDefaultStatutoryTests } from './planner.js';

const DB_NAME = 'uk_primary_companion_db';
const DB_VERSION = 1;
const STORE_NAME = 'workspace';
const WORKSPACE_DOC_KEY = 'state_v1';
const LS_FALLBACK_KEY = 'uk_primary_companion_v1';
const LEGACY_LS_KEY = 'year3_math_drills_v1';

const LEGACY_TAG_TO_OBJECTIVE = {
  add_2digit_clean: 'maths.year3.addsub.2digit',
  sub_2digit_clean: 'maths.year3.addsub.2digit',
  add_3digit_carry: 'maths.year3.addsub.3digit_regroup',
  add_double_carry: 'maths.year3.addsub.3digit_regroup',
  sub_3digit_borrow: 'maths.year3.addsub.3digit_regroup',
  sub_across_zero: 'maths.year3.addsub.across_zero',
  y3_grid_mult: 'maths.year3.multdiv.grid_2x1',
  y3_frac_set: 'maths.year3.fractions.of_quantity',
  y3_frac_same_den: 'maths.year3.fractions.same_den',
  y3_compare_1000: 'maths.year3.placevalue.compare_1000',
  y3_perimeter: 'maths.year3.measure.perimeter_grid',
  y3_angles: 'maths.year3.geomstats.angles',
  y3_lines: 'maths.year3.geomstats.lines',
  y3_chart_1step: 'maths.year3.geomstats.bar_chart',
  y3_chart_2step: 'maths.year3.geomstats.bar_chart',
  money_coins: 'maths.year3.timemoney.coins',
  clock_5min: 'maths.year3.timemoney.clock_5min',
  clock_1min: 'maths.year3.timemoney.clock_1min',
  pv_2digit: 'maths.year3.placevalue.blocks',
  pv_3digit: 'maths.year3.placevalue.blocks',
  pv_shift_10: 'maths.year3.placevalue.shifts',
  pv_shift_100: 'maths.year3.placevalue.shifts',
  y6_short_div: 'maths.year6.written.short_div',
  y6_long_div: 'maths.year6.written.long_div',
  y6_long_mult: 'maths.year6.written.long_mult',
  y6_percent_amount: 'maths.year6.fdp.percent_amount',
  y6_frac_unlike: 'maths.year6.fdp.unlike_add_sub',
  y6_frac_mult: 'maths.year6.fdp.mult_div',
  y6_frac_div: 'maths.year6.fdp.mult_div',
  y6_negatives: 'maths.year6.bidmas.negatives_rounding',
  y6_rounding: 'maths.year6.bidmas.negatives_rounding',
  y6_bidmas_core: 'maths.year6.bidmas.core',
  y6_bidmas_indices: 'maths.year6.bidmas.brackets_indices',
  y6_ratio_scale: 'maths.year6.ratio.scale',
  y6_ratio_share: 'maths.year6.ratio.share_2step',
  y6_discount_2step: 'maths.year6.ratio.discount_2step',
  y6_sequence: 'maths.year6.algebra.sequences',
  y6_equation: 'maths.year6.algebra.equations',
  y6_formula: 'maths.year6.algebra.formulae',
  y6_angle_line: 'maths.year6.geometry.angles',
  y6_angle_tri: 'maths.year6.geometry.angles',
  y6_area_triangle: 'maths.year6.geometry.area_volume',
  y6_volume_cuboid: 'maths.year6.geometry.area_volume',
  y6_coords_reflect: 'maths.year6.geometry.coords_4quad',
  y6_mean: 'maths.year6.stats.mean',
  y6_line_graph: 'maths.year6.stats.line_graph',
  y6_pie_chart: 'maths.year6.stats.pie_chart'
};

export function mapLegacyTagToObjectiveId(tag, topic, year = 'year3') {
  if (tag && LEGACY_TAG_TO_OBJECTIVE[tag]) return LEGACY_TAG_TO_OBJECTIVE[tag];
  if (tag?.startsWith('mult_') || tag?.startsWith('div_') || tag?.startsWith('missing_')) {
    return 'maths.year3.multdiv.tables';
  }
  if (tag?.startsWith('frac_model_')) return 'maths.year3.fractions.unit_line';
  if (tag?.startsWith('y3_conv_')) return 'maths.year3.measure.conversions';
  if (topic) return `maths.${year}.${topic}.core`;
  return `maths.${year}.general`;
}

export const PROFILE_AVATARS = ['🦊', '🦉', '🚀', '🦁', '🐼', '🦋', '🐬', '🌟'];

export function defaultAvatarForYear(yearGroup = 'year3') {
  return yearGroup === 'year6' ? '🚀' : '🦊';
}

function normalizeYearGroup(yearGroup) {
  return yearGroup === 'year6' ? 'year6' : 'year3';
}

export function normalizeKidPin(rawPin) {
  const cleaned = String(rawPin ?? '').trim();
  return /^\d{4}$/.test(cleaned) ? cleaned : '';
}

function normalizeProfile(raw, idx = 0) {
  const yg = normalizeYearGroup(raw?.yearGroup);
  const name = typeof raw?.name === 'string' && raw.name.trim() ? raw.name.trim() : `Learner ${idx + 1}`;
  const avatar = PROFILE_AVATARS.includes(raw?.avatar) ? raw.avatar : defaultAvatarForYear(yg);
  const createdAt = Number(raw?.createdAt) || 0;
  return {
    id: typeof raw?.id === 'string' && raw.id.trim() ? raw.id.trim() : `learner_${idx + 1}`,
    name,
    avatar,
    yearGroup: yg,
    pin: normalizeKidPin(raw?.pin),
    createdAt,
    updatedAt: raw?.updatedAt !== undefined ? (Number(raw.updatedAt) || 0) : 0
  };
}

export function createDefaultQuestState() {
  return {
    unlockedFactIds: [],
    gems: 0,
    bestStreak: 0,
    questsCompleted: 0,
    updatedAt: 0
  };
}

export function ensureProfileMaps(workspace, profileId) {
  if (!workspace || !profileId) return;
  if (!workspace.masteryByProfile) workspace.masteryByProfile = {};
  if (!workspace.evaluationHistoryByProfile) workspace.evaluationHistoryByProfile = {};
  if (!workspace.sprintHistoryByProfile) workspace.sprintHistoryByProfile = {};
  if (!workspace.recentlySeenByProfile) workspace.recentlySeenByProfile = {};
  if (!workspace.pausedSessionByProfile) workspace.pausedSessionByProfile = {};
  if (!workspace.pausedSessionUpdatedAt) workspace.pausedSessionUpdatedAt = {};
  if (!workspace.questByProfile) workspace.questByProfile = {};
  if (!workspace.masteryByProfile[profileId]) workspace.masteryByProfile[profileId] = {};
  if (!Array.isArray(workspace.evaluationHistoryByProfile[profileId])) workspace.evaluationHistoryByProfile[profileId] = [];
  if (!Array.isArray(workspace.sprintHistoryByProfile[profileId])) workspace.sprintHistoryByProfile[profileId] = [];
  if (!Array.isArray(workspace.recentlySeenByProfile[profileId])) workspace.recentlySeenByProfile[profileId] = [];
  if (!workspace.pausedSessionByProfile[profileId] || typeof workspace.pausedSessionByProfile[profileId] !== 'object') {
    workspace.pausedSessionByProfile[profileId] = null;
  }
  if (typeof workspace.pausedSessionUpdatedAt[profileId] !== 'number') {
    workspace.pausedSessionUpdatedAt[profileId] = workspace.pausedSessionByProfile[profileId]?.savedAt || 0;
  }
  const q = workspace.questByProfile[profileId];
  if (!q || typeof q !== 'object') {
    workspace.questByProfile[profileId] = createDefaultQuestState();
  } else {
    workspace.questByProfile[profileId] = {
      unlockedFactIds: Array.isArray(q.unlockedFactIds) ? [...new Set(q.unlockedFactIds.filter(Boolean))] : [],
      gems: Number(q.gems) || 0,
      bestStreak: Number(q.bestStreak) || 0,
      questsCompleted: Number(q.questsCompleted) || 0,
      updatedAt: Number(q.updatedAt) || 0
    };
  }
}

export function switchActiveProfile(workspace, profileId) {
  if (!workspace || !Array.isArray(workspace.profiles)) return null;
  const target = workspace.profiles.find(p => p.id === profileId);
  if (!target) return null;
  workspace.activeProfileId = target.id;
  ensureProfileMaps(workspace, target.id);
  return target;
}

function generateUniqueProfileId(existingProfiles = []) {
  const used = new Set((existingProfiles || []).map(p => p?.id).filter(Boolean));
  let candidate = '';
  do {
    const suffix = typeof globalThis.crypto?.randomUUID === 'function'
      ? globalThis.crypto.randomUUID().slice(0, 8)
      : `${Math.random().toString(36).slice(2, 8)}${Math.floor(Math.random() * 1e4).toString(36)}`;
    candidate = `learner_${Date.now()}_${suffix}`;
  } while (used.has(candidate));
  return candidate;
}

export function suggestProfileAvatar(workspace, yearGroup = 'year3') {
  const preferred = defaultAvatarForYear(normalizeYearGroup(yearGroup));
  const counts = new Map(PROFILE_AVATARS.map(av => [av, 0]));
  for (const p of workspace?.profiles || []) {
    if (counts.has(p?.avatar)) counts.set(p.avatar, counts.get(p.avatar) + 1);
  }
  if ((counts.get(preferred) || 0) === 0) return preferred;
  const minCount = Math.min(...counts.values());
  return PROFILE_AVATARS.find(av => (counts.get(av) || 0) === minCount) || preferred;
}

export function findProfileByName(workspace, name, excludeId = null) {
  const target = String(name || '').trim().toLowerCase();
  if (!target) return null;
  return (workspace?.profiles || []).find(
    p => p?.id !== excludeId && String(p?.name || '').trim().toLowerCase() === target
  ) || null;
}

export function createProfileRecord(workspace, { name, yearGroup = 'year3', avatar = null, pin = '', setActive = true } = {}) {
  if (!Array.isArray(workspace.profiles)) workspace.profiles = [];
  const yg = normalizeYearGroup(yearGroup);
  const cleanName = String(name || '').trim() || (yg === 'year6' ? 'Year 6 Learner' : 'Year 3 Learner');
  const id = generateUniqueProfileId(workspace.profiles);
  const now = Date.now();
  const profile = {
    id,
    name: cleanName.slice(0, 32),
    avatar: PROFILE_AVATARS.includes(avatar) ? avatar : suggestProfileAvatar(workspace, yg),
    yearGroup: yg,
    pin: normalizeKidPin(pin),
    createdAt: now,
    updatedAt: now
  };
  workspace.profiles.push(profile);
  ensureProfileMaps(workspace, profile.id);
  if (setActive !== false) {
    workspace.activeProfileId = profile.id;
  }
  return profile;
}

export function updateProfileRecord(workspace, profileId, { name, yearGroup, avatar, pin } = {}) {
  const target = workspace?.profiles?.find(p => p.id === profileId);
  if (!target) return null;
  if (typeof name === 'string' && name.trim()) {
    target.name = name.trim().slice(0, 32);
  }
  if (yearGroup === 'year3' || yearGroup === 'year6') {
    target.yearGroup = yearGroup;
  }
  if (PROFILE_AVATARS.includes(avatar)) {
    target.avatar = avatar;
  } else if (!PROFILE_AVATARS.includes(target.avatar)) {
    target.avatar = defaultAvatarForYear(target.yearGroup);
  }
  if (pin !== undefined) {
    target.pin = normalizeKidPin(pin);
  }
  target.updatedAt = Date.now();
  return target;
}

export function deleteProfileRecord(workspace, profileId) {
  if (!workspace || !Array.isArray(workspace.profiles)) {
    return { deleted: false, reason: 'No profiles available.' };
  }
  if (workspace.profiles.length <= 1) {
    return { deleted: false, reason: 'Keep at least one learner profile on this device.' };
  }
  const idx = workspace.profiles.findIndex(p => p.id === profileId);
  if (idx === -1) {
    return { deleted: false, reason: 'Profile not found.' };
  }
  const [removed] = workspace.profiles.splice(idx, 1);
  if (!workspace.deletedProfiles) workspace.deletedProfiles = {};
  workspace.deletedProfiles[profileId] = Math.max(Date.now(), (Number(removed?.createdAt) || 0) + 1);
  delete workspace.masteryByProfile?.[profileId];
  delete workspace.evaluationHistoryByProfile?.[profileId];
  delete workspace.sprintHistoryByProfile?.[profileId];
  delete workspace.recentlySeenByProfile?.[profileId];
  delete workspace.pausedSessionByProfile?.[profileId];
  delete workspace.pausedSessionUpdatedAt?.[profileId];
  delete workspace.questByProfile?.[profileId];
  if (workspace.activeProfileId === profileId) {
    workspace.activeProfileId = workspace.profiles[0].id;
    ensureProfileMaps(workspace, workspace.activeProfileId);
  }
  return { deleted: true, removed };
}

export function parseCustomSpellingWords(rawText) {
  const parts = String(rawText || '')
    .split(/[\n,;]+/)
    .map(w => w.trim().replace(/^["'`]+|["'`]+$/g, ''))
    .filter(w => /^[a-zA-Z'’-]{2,32}$/.test(w));
  const seen = new Set();
  const out = [];
  for (const w of parts) {
    const key = w.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(w);
    }
    if (out.length >= 25) break;
  }
  return out;
}

export function createDefaultWorkspace(referenceDate = new Date()) {
  const now = Date.now();
  return {
    schemaVersion: 1,
    activeProfileId: 'learner_1',
    profiles: [
      { id: 'learner_1', name: 'Year 3 Explorer', avatar: '🦊', yearGroup: 'year3', pin: '', createdAt: now, updatedAt: 0 },
      { id: 'learner_2', name: 'Year 6 Explorer', avatar: '🚀', yearGroup: 'year6', pin: '', createdAt: now, updatedAt: 0 }
    ],
    settingsUpdatedAt: 0,
    settings: {
      theme: 'light',
      rtlEntry: true,
      satsPacing: false,
      readAloud: false,
      sprintLength: 6,
      evalHintPolicy: 'locked_until_miss',
      parentGate: true,
      launchProfilePicker: true,
      hiddenModules: []
    },
    masteryByProfile: {
      learner_1: {},
      learner_2: {}
    },
    evaluationHistoryByProfile: {
      learner_1: [],
      learner_2: []
    },
    sprintHistoryByProfile: {
      learner_1: [],
      learner_2: []
    },
    recentlySeenByProfile: {
      learner_1: [],
      learner_2: []
    },
    pausedSessionByProfile: {
      learner_1: null,
      learner_2: null
    },
    pausedSessionUpdatedAt: {
      learner_1: 0,
      learner_2: 0
    },
    questByProfile: {
      learner_1: createDefaultQuestState(),
      learner_2: createDefaultQuestState()
    },
    deletedProfiles: {},
    deletedTests: {},
    customSpellingLists: {
      year3: { title: 'My School Spelling List', words: [], updatedAt: 0 },
      year6: { title: 'My School Spelling List', words: [], updatedAt: 0 }
    },
    upcomingTests: getDefaultStatutoryTests(referenceDate),
    customModules: []
  };
}

export function getPausedSession(workspace, profileId) {
  if (!workspace || !profileId) return null;
  const entry = workspace.pausedSessionByProfile?.[profileId];
  return entry && typeof entry === 'object' ? entry : null;
}

export function savePausedSession(workspace, profileId, sessionSnapshot) {
  if (!workspace || !profileId || !sessionSnapshot) return null;
  ensureProfileMaps(workspace, profileId);
  const ts = Number(sessionSnapshot.savedAt) || Date.now();
  workspace.pausedSessionByProfile[profileId] = {
    ...sessionSnapshot,
    savedAt: ts
  };
  workspace.pausedSessionUpdatedAt[profileId] = ts;
  return workspace.pausedSessionByProfile[profileId];
}

export function clearPausedSession(workspace, profileId, clearedAt = Date.now()) {
  if (!workspace || !profileId) return;
  if (!workspace.pausedSessionByProfile) workspace.pausedSessionByProfile = {};
  if (!workspace.pausedSessionUpdatedAt) workspace.pausedSessionUpdatedAt = {};
  workspace.pausedSessionByProfile[profileId] = null;
  workspace.pausedSessionUpdatedAt[profileId] = clearedAt;
}

/**
 * Appends recently presented content keys to a bounded per-profile rolling window.
 */
export function pushRecentlySeen(workspace, profileId, keys = [], limit = 100) {
  if (!workspace || !profileId) return [];
  if (!workspace.recentlySeenByProfile) workspace.recentlySeenByProfile = {};
  const existing = workspace.recentlySeenByProfile[profileId] || [];
  const next = [...existing];
  for (const k of keys) {
    if (!k) continue;
    const idx = next.indexOf(k);
    if (idx !== -1) next.splice(idx, 1);
    next.push(k);
  }
  const trimmed = next.slice(-limit);
  workspace.recentlySeenByProfile[profileId] = trimmed;
  return trimmed;
}

/**
 * Migrates legacy `year3_math_drills_v1` localStorage blob into the unified workspace state.
 */
export function migrateLegacyState(legacyRaw, baseWorkspace = createDefaultWorkspace()) {
  if (!legacyRaw || typeof legacyRaw !== 'object') return baseWorkspace;
  const next = structuredClone(baseWorkspace);

  if (legacyRaw.settings) {
    next.settings = {
      ...next.settings,
      theme: legacyRaw.settings.theme || next.settings.theme,
      rtlEntry: legacyRaw.settings.rtlEntry ?? next.settings.rtlEntry,
      satsPacing: legacyRaw.settings.satsPacing ?? next.settings.satsPacing,
      readAloud: legacyRaw.settings.readAloud ?? next.settings.readAloud,
      sprintLength: legacyRaw.settings.sprintLength || next.settings.sprintLength
    };
    if (legacyRaw.settings.yearGroup) {
      next.profiles[0].yearGroup = legacyRaw.settings.yearGroup;
      next.profiles[0].updatedAt = Date.now();
    }
  }

  let mastery = next.masteryByProfile[next.activeProfileId] || {};
  for (const stat of Object.values(legacyRaw.patternStats || {})) {
    const objId = mapLegacyTagToObjectiveId(stat.patternTag, stat.topic, stat.year || 'year3');
    const tier = stat.rung === 'warmup' ? 1 : stat.rung === 'stretch' ? 3 : 2;
    const solo = Math.min(stat.soloCount || 0, 8);
    const hinted = Math.min(stat.hintCount || 0, 8);
    for (let i = 0; i < solo; i++) {
      mastery = recordAttempt(mastery, {
        objectiveId: objId,
        tier,
        correct: true,
        usedHint: false,
        firstTry: true,
        timestamp: stat.lastSeen || Date.now()
      });
    }
    for (let i = 0; i < hinted; i++) {
      mastery = recordAttempt(mastery, {
        objectiveId: objId,
        tier,
        correct: true,
        usedHint: true,
        firstTry: false,
        timestamp: stat.lastSeen || Date.now()
      });
    }
  }
  next.masteryByProfile[next.activeProfileId] = mastery;

  if (Array.isArray(legacyRaw.sprintHistory)) {
    next.sprintHistoryByProfile[next.activeProfileId] = legacyRaw.sprintHistory.slice(0, 25);
  }

  return next;
}

function openIDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

let idbWriteQueue = Promise.resolve();
let lastLocalSaveStamp = 0;

function cloneForStorage(value) {
  try {
    return structuredClone(value);
  } catch {
    return JSON.parse(JSON.stringify(value));
  }
}

async function idbGet(key) {
  let db = null;
  try {
    db = await openIDB();
    if (!db) return null;
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  } finally {
    try { db?.close?.(); } catch {}
  }
}

async function idbSet(key, value) {
  const snapshot = cloneForStorage(value);
  const runWrite = async () => {
    let db = null;
    try {
      db = await openIDB();
      if (!db) return false;
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('IDB transaction aborted'));
        tx.objectStore(STORE_NAME).put(snapshot, key);
      });
    } catch {
      return false;
    } finally {
      try { db?.close?.(); } catch {}
    }
  };
  const nextWrite = idbWriteQueue.then(runWrite, runWrite);
  idbWriteQueue = nextWrite.catch(() => false);
  return nextWrite;
}

function normalizeWorkspace(raw, referenceDate = new Date()) {
  const base = createDefaultWorkspace(referenceDate);
  if (!raw || typeof raw !== 'object') return base;
  const profilesRaw = Array.isArray(raw.profiles) && raw.profiles.length ? raw.profiles : base.profiles;
  const seenIds = new Set();
  const profiles = [];
  profilesRaw.forEach((p, idx) => {
    const norm = normalizeProfile(p, idx);
    while (seenIds.has(norm.id)) {
      norm.id = generateUniqueProfileId(profiles);
    }
    seenIds.add(norm.id);
    profiles.push(norm);
  });
  const activeProfileId = profiles.some(p => p.id === raw.activeProfileId) ? raw.activeProfileId : profiles[0].id;
  const normalized = {
    ...base,
    ...raw,
    profiles,
    activeProfileId,
    settings: { ...base.settings, ...(raw.settings || {}) },
    masteryByProfile: raw.masteryByProfile || base.masteryByProfile,
    evaluationHistoryByProfile: raw.evaluationHistoryByProfile || base.evaluationHistoryByProfile,
    sprintHistoryByProfile: raw.sprintHistoryByProfile || base.sprintHistoryByProfile,
    recentlySeenByProfile: raw.recentlySeenByProfile || base.recentlySeenByProfile,
    pausedSessionByProfile: raw.pausedSessionByProfile || base.pausedSessionByProfile,
    pausedSessionUpdatedAt: raw.pausedSessionUpdatedAt || base.pausedSessionUpdatedAt,
    questByProfile: raw.questByProfile && typeof raw.questByProfile === 'object' ? raw.questByProfile : base.questByProfile,
    deletedProfiles: raw.deletedProfiles && typeof raw.deletedProfiles === 'object' ? raw.deletedProfiles : {},
    deletedTests: raw.deletedTests && typeof raw.deletedTests === 'object' ? raw.deletedTests : {},
    customSpellingLists: {
      year3: {
        title: String(raw.customSpellingLists?.year3?.title || 'My School Spelling List').slice(0, 48),
        words: Array.isArray(raw.customSpellingLists?.year3?.words) ? raw.customSpellingLists.year3.words.slice(0, 25) : [],
        updatedAt: Number(raw.customSpellingLists?.year3?.updatedAt) || 0
      },
      year6: {
        title: String(raw.customSpellingLists?.year6?.title || 'My School Spelling List').slice(0, 48),
        words: Array.isArray(raw.customSpellingLists?.year6?.words) ? raw.customSpellingLists.year6.words.slice(0, 25) : [],
        updatedAt: Number(raw.customSpellingLists?.year6?.updatedAt) || 0
      }
    },
    settingsUpdatedAt: Number(raw.settingsUpdatedAt) || 0,
    upcomingTests: Array.isArray(raw.upcomingTests) && raw.upcomingTests.length ? raw.upcomingTests : base.upcomingTests,
    customModules: Array.isArray(raw.customModules) ? raw.customModules : []
  };
  delete normalized._localSavedAt;
  for (const p of normalized.profiles) {
    ensureProfileMaps(normalized, p.id);
  }
  return normalized;
}

export async function loadWorkspace({ lsAdapter = null, referenceDate = new Date() } = {}) {
  const ls = lsAdapter || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);

  let fromIdb = null;
  if (!lsAdapter) {
    fromIdb = await idbGet(WORKSPACE_DOC_KEY);
  }

  let fromLs = null;
  if (ls) {
    try {
      const raw = ls.getItem(LS_FALLBACK_KEY);
      if (raw) fromLs = JSON.parse(raw);
    } catch {
      fromLs = null;
    }
  }

  if (fromIdb || fromLs) {
    const idbStamp = Number(fromIdb?._localSavedAt) || 0;
    const lsStamp = Number(fromLs?._localSavedAt) || 0;
    const chosen = fromIdb && (!fromLs || idbStamp >= lsStamp) ? fromIdb : fromLs;
    return normalizeWorkspace(chosen, referenceDate);
  }

  // 3. Migrate legacy year3_math_drills_v1 automatically
  if (ls) {
    try {
      const legacy = ls.getItem(LEGACY_LS_KEY);
      if (legacy) {
        const migrated = migrateLegacyState(JSON.parse(legacy), createDefaultWorkspace(referenceDate));
        await saveWorkspace(migrated, { lsAdapter: ls });
        return migrated;
      }
    } catch {
      // Fall through to clean workspace
    }
  }

  return createDefaultWorkspace(referenceDate);
}

export async function saveWorkspace(workspace, { lsAdapter = null } = {}) {
  lastLocalSaveStamp = Math.max(Date.now(), lastLocalSaveStamp + 1);
  const stamped = cloneForStorage(workspace);
  stamped._localSavedAt = lastLocalSaveStamp;
  const ls = lsAdapter || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);
  if (ls) {
    try {
      ls.setItem(LS_FALLBACK_KEY, JSON.stringify(stamped));
    } catch {
      // Ignore storage quota errors
    }
  }
  if (!lsAdapter) {
    await idbSet(WORKSPACE_DOC_KEY, stamped);
  }
}

export function exportWorkspaceSnapshot(workspace) {
  return JSON.stringify({
    exportedAt: new Date().toISOString(),
    app: 'uk-primary-learning-companion',
    workspace
  }, null, 2);
}

export function importWorkspaceSnapshot(jsonText, referenceDate = new Date()) {
  const parsed = JSON.parse(jsonText);
  const candidate = parsed?.workspace || parsed;
  if (!candidate || typeof candidate !== 'object' || !Array.isArray(candidate.profiles) || candidate.profiles.length === 0) {
    throw new Error('Invalid workspace backup snapshot.');
  }
  return normalizeWorkspace(candidate, referenceDate);
}
