import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_SYNC_ENDPOINT,
  normalizeFamilyCode,
  generateFamilyCode,
  hashFamilyCode,
  loadSyncConfig,
  saveSyncConfig,
  clearSyncConfig,
  mergeWorkspaces,
  pullSyncedWorkspace,
  pushSyncedWorkspace,
  syncNowWithCloud,
  deleteRemoteSyncedWorkspace
} from '../../public/core/sync.js';
import {
  createDefaultWorkspace,
  createProfileRecord,
  updateProfileRecord,
  deleteProfileRecord,
  savePausedSession,
  clearPausedSession
} from '../../public/core/storage.js';
import { recordAttempt } from '../../public/core/mastery.js';
import worker from '../../sync-worker/worker.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: key => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val)),
    removeItem: key => store.delete(key)
  };
}

function createMockD1() {
  const rows = new Map();
  return {
    rows,
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...params) {
          args = params;
          return stmt;
        },
        async first() {
          if (sql.includes('SELECT revision, workspace_json, updated_at FROM household_sync')) {
            return rows.get(args[0]) || null;
          }
          return null;
        },
        async run() {
          if (sql.startsWith('INSERT INTO household_sync')) {
            const [hash, json, updatedAt] = args;
            if (rows.has(hash)) throw new Error('UNIQUE constraint failed');
            rows.set(hash, { household_hash: hash, revision: 1, workspace_json: json, updated_at: updatedAt });
            return { meta: { changes: 1 } };
          }
          if (sql.startsWith('UPDATE household_sync SET')) {
            const [json, nextRev, updatedAt, hash, expectedRev] = args;
            const cur = rows.get(hash);
            if (!cur || cur.revision !== expectedRev) return { meta: { changes: 0 } };
            rows.set(hash, { household_hash: hash, revision: nextRev, workspace_json: json, updated_at: updatedAt });
            return { meta: { changes: 1 } };
          }
          if (sql.startsWith('DELETE FROM household_sync')) {
            const existed = rows.delete(args[0]);
            return { meta: { changes: existed ? 1 : 0 } };
          }
          return { meta: { changes: 0 } };
        }
      };
      return stmt;
    }
  };
}

test('Family code normalization, generation, hashing, and config persistence work cleanly', async () => {
  const code = generateFamilyCode();
  assert.match(code, /^OWL-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

  assert.equal(normalizeFamilyCode('owl 7492 abcd 5678'), 'OWL-7492-ABCD-5678');
  assert.equal(normalizeFamilyCode('ab12cd34'), 'AB12-CD34');

  const h1 = await hashFamilyCode(code);
  const h2 = await hashFamilyCode(code.toLowerCase().replace(/-/g, ' '));
  assert.equal(h1.length, 64);
  assert.match(h1, /^[a-f0-9]{64}$/);
  assert.equal(h1, h2);

  await assert.rejects(() => hashFamilyCode('abc'), /at least 8/);

  const ls = createMemoryStorage();
  const initial = loadSyncConfig({ lsAdapter: ls });
  assert.equal(initial.enabled, false);
  assert.equal(initial.endpoint, DEFAULT_SYNC_ENDPOINT);

  const saved = saveSyncConfig({
    enabled: true,
    familyCode: code.toLowerCase(),
    revision: 4,
    lastSyncedAt: 123456
  }, { lsAdapter: ls });
  assert.equal(saved.enabled, true);
  assert.equal(saved.familyCode, code);
  assert.equal(loadSyncConfig({ lsAdapter: ls }).revision, 4);

  const cleared = clearSyncConfig({ lsAdapter: ls });
  assert.equal(cleared.enabled, false);
  assert.equal(cleared.familyCode, '');
});

test('mergeWorkspaces combines concurrent sibling progress, tombstones, paused state, and local theme', () => {
  const base = createDefaultWorkspace(new Date('2026-09-01T09:00:00Z'));
  const leo = createProfileRecord(base, { name: 'Leo', yearGroup: 'year6' });
  const miaId = base.profiles[0].id;

  // Device A has Mia mastering an objective and pauses a sprint
  const devA = structuredClone(base);
  const oid = 'maths.year3.number.place_value';
  devA.masteryByProfile[miaId] = recordAttempt(devA.masteryByProfile[miaId], {
    objectiveId: oid,
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 1,
    durationMs: 4000,
    timestamp: 1000
  });
  savePausedSession(devA, miaId, { kind: 'practice', label: 'Place Value', items: [], currentIdx: 1 });
  devA.pausedSessionUpdatedAt[miaId] = 2000;
  devA.settings.theme = 'dark';

  // Device B (on light theme): Leo completes work, Mia ALSO completes that quiz (clearing pausedSession later) + solves another question
  const devB = structuredClone(base);
  devB.settings.theme = 'light';
  devB.settings.sprintLength = 10;
  devB.settingsUpdatedAt = 5000;
  devB.masteryByProfile[leo.id] = recordAttempt(devB.masteryByProfile[leo.id], {
    objectiveId: 'maths.year6.written.long_mult',
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 2,
    durationMs: 5000,
    timestamp: 3000
  });
  devB.masteryByProfile[miaId] = recordAttempt(devB.masteryByProfile[miaId], {
    objectiveId: oid,
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 1,
    durationMs: 4000,
    timestamp: 1000
  });
  devB.masteryByProfile[miaId] = recordAttempt(devB.masteryByProfile[miaId], {
    objectiveId: oid,
    correct: false,
    usedHint: true,
    firstTry: false,
    tier: 2,
    durationMs: 6000,
    timestamp: 3500
  });
  clearPausedSession(devB, miaId, 4000);

  // Device B added a custom test, Device A deleted another test via tombstone
  devB.upcomingTests.push({
    id: 'custom_spelling',
    title: 'Friday Spelling',
    targetDate: '2026-10-02',
    yearGroup: 'year3',
    updatedAt: 3000
  });
  devA.deletedTests = { 'custom_old': 6000 };
  devB.upcomingTests.push({ id: 'custom_old', title: 'Old Test', targetDate: '2026-09-15', yearGroup: 'year3', updatedAt: 1000 });

  const merged = mergeWorkspaces(devA, devB);
  assert.equal(merged.profiles.length, 3);
  assert.equal(merged.masteryByProfile[miaId][oid].attempts, 2);
  assert.equal(merged.masteryByProfile[leo.id]['maths.year6.written.long_mult'].firstTrySoloCount, 1);

  // Also test concurrent unique attempts on the same objective across two offline devices -> combined cleanly without double-counting shared ones
  const devC = structuredClone(devA);
  devC.masteryByProfile[miaId] = recordAttempt(devC.masteryByProfile[miaId], {
    objectiveId: oid,
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 2,
    durationMs: 3000,
    timestamp: 2500
  });
  const mergedConcurrent = mergeWorkspaces(devC, devB);
  assert.equal(mergedConcurrent.masteryByProfile[miaId][oid].attempts, 3);
  // Newer clearPausedSession (4000) beats older pausedSession (2000)
  assert.equal(merged.pausedSessionByProfile[miaId], null);
  assert.equal(merged.pausedSessionUpdatedAt[miaId], 4000);
  // Deleted test tombstone suppresses resurrection, kept new custom test
  assert.ok(!merged.upcomingTests.some(t => t.id === 'custom_old'));
  assert.ok(merged.upcomingTests.some(t => t.id === 'custom_spelling'));
  // Settings updated from newer remote (sprintLength=10) while keeping local device visual theme ('dark')
  assert.equal(merged.settings.sprintLength, 10);
  assert.equal(merged.settings.theme, 'dark');

  // Tombstone deletion for profile removes it cleanly and reassigns activeProfileId
  const devAWithMiaActive = structuredClone(devA);
  devAWithMiaActive.activeProfileId = miaId;
  const delRemote = structuredClone(merged);
  deleteProfileRecord(delRemote, miaId);
  const afterDel = mergeWorkspaces(devAWithMiaActive, delRemote);
  assert.equal(afterDel.profiles.length, 2);
  assert.ok(!afterDel.profiles.some(p => p.id === miaId));
  assert.notEqual(afterDel.activeProfileId, miaId);
  assert.ok(afterDel.profiles.some(p => p.id === afterDel.activeProfileId));
});

test('sync-worker HTTP contract & pushSyncedWorkspace 409 conflict merge-retry loop', async () => {
  const db = createMockD1();
  const env = { DB: db };
  const fakeFetch = async (url, init = {}) => {
    const req = new Request(url, init);
    return worker.fetch(req, env, {});
  };

  // Health check
  const healthRes = await worker.fetch(new Request('https://sync.test/health'), env, {});
  assert.equal(healthRes.status, 200);
  assert.deepEqual(await healthRes.json(), { ok: true, service: 'uk-learning-sync' });

  // Bad key rejected cleanly
  const badKeyRes = await worker.fetch(new Request('https://sync.test/v1/sync', { headers: { 'X-Sync-Key': 'short' } }), env, {});
  assert.equal(badKeyRes.status, 400);

  const familyCode = generateFamilyCode();
  const syncConfig = {
    enabled: true,
    endpoint: 'https://sync.test',
    familyCode,
    revision: 0,
    lastSyncedAt: 0
  };

  // Device A initializes cloud state (404 -> PUT rev 1)
  const wsA = createDefaultWorkspace(new Date('2026-09-01T09:00:00Z'));
  updateProfileRecord(wsA, wsA.profiles[0].id, { name: 'Mia' });
  deleteProfileRecord(wsA, 'learner_2');
  const initSync = await syncNowWithCloud(wsA, syncConfig, { fetchFn: fakeFetch });
  assert.equal(initSync.ok, true);
  assert.equal(initSync.revision, 1);

  // Device B joins with a fresh default workspace created later -> untouched defaults must not overwrite Mia or resurrect deleted learner_2
  const freshDeviceB = createDefaultWorkspace();
  const pulledB = await pullSyncedWorkspace(freshDeviceB, syncConfig, { fetchFn: fakeFetch });
  assert.equal(pulledB.ok, true);
  assert.equal(pulledB.revision, 1);
  assert.equal(pulledB.workspace.profiles[0].name, 'Mia');
  assert.equal(pulledB.workspace.profiles.length, 1);

  const wsA2 = structuredClone(initSync.workspace);
  wsA2.masteryByProfile[wsA2.profiles[0].id] = recordAttempt(wsA2.masteryByProfile[wsA2.profiles[0].id], {
    objectiveId: 'maths.year3.number.place_value',
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 1,
    timestamp: 2000
  });
  const pushA2 = await pushSyncedWorkspace(wsA2, { ...syncConfig, revision: 1 }, { fetchFn: fakeFetch });
  assert.equal(pushA2.ok, true);
  assert.equal(pushA2.revision, 2);

  // Now Device B tries pushing while holding stale revision 1 -> Worker returns 409 -> B merges & retries -> rev 3!
  const wsB = structuredClone(pulledB.workspace);
  const leo = createProfileRecord(wsB, { name: 'Leo', yearGroup: 'year6' });
  const pushB = await pushSyncedWorkspace(wsB, { ...syncConfig, revision: 1 }, { fetchFn: fakeFetch });
  assert.equal(pushB.ok, true);
  assert.equal(pushB.revision, 3);
  assert.ok(pushB.workspace.profiles.some(p => p.id === leo.id));
  assert.equal(
    pushB.workspace.masteryByProfile[wsA2.profiles[0].id]['maths.year3.number.place_value'].attempts,
    1
  );

  // Oversized PUT rejected with 413 cleanly
  const key = await hashFamilyCode(familyCode);
  const bigBody = JSON.stringify({
    workspace: {
      profiles: [{ id: 'p1', name: 'A' }],
      pad: 'x'.repeat(530 * 1024)
    }
  });
  const bigRes = await worker.fetch(new Request('https://sync.test/v1/sync', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'X-Sync-Key': key, 'Content-Length': String(bigBody.length) },
    body: bigBody
  }), env, {});
  assert.equal(bigRes.status, 413);

  // Delete cloud copy
  const delRes = await deleteRemoteSyncedWorkspace(syncConfig, { fetchFn: fakeFetch });
  assert.equal(delRes.deleted, true);

  const afterDelPull = await pullSyncedWorkspace(wsB, syncConfig, { fetchFn: fakeFetch });
  assert.equal(afterDelPull.ok, true);
  assert.equal(afterDelPull.status, 'remote_empty');
});

test('Offline sync gracefully degrades without throwing', async () => {
  const ws = createDefaultWorkspace();
  const cfg = {
    enabled: true,
    endpoint: 'https://offline.invalid',
    familyCode: generateFamilyCode(),
    revision: 0,
    lastSyncedAt: 0
  };
  const offlineFetch = async () => {
    throw new Error('Network unreachable');
  };
  const res = await syncNowWithCloud(ws, cfg, { fetchFn: offlineFetch });
  assert.equal(res.ok, false);
  assert.equal(res.status, 'offline');
  assert.equal(res.workspace, ws);
});

test('mergeWorkspaces preserves mid-flight Year 3 + Year 6 student additions and prunes deleted profile maps', () => {
  // Simulates Device A adding Student 1 (Year 3), starting background push (staleRemoteSnapshot),
  // and adding Student 2 (Year 6) while push is still in flight -> merging stale res.workspace with live workspace keeps both!
  const staleRemoteSnapshot = createDefaultWorkspace(new Date('2026-12-28T09:00:00Z'));
  const maya = createProfileRecord(staleRemoteSnapshot, { name: 'Maya', yearGroup: 'year3' });

  const liveWorkspace = structuredClone(staleRemoteSnapshot);
  const sam = createProfileRecord(liveWorkspace, { name: 'Sam', yearGroup: 'year6' });

  const reconciled = mergeWorkspaces(liveWorkspace, staleRemoteSnapshot);
  assert.ok(reconciled.profiles.some(p => p.id === maya.id && p.yearGroup === 'year3'));
  assert.ok(reconciled.profiles.some(p => p.id === sam.id && p.yearGroup === 'year6'));
  assert.equal(reconciled.activeProfileId, sam.id);

  // Deleted profile cleans up orphaned mastery/paused/sprint maps & stays deleted even if older device still holds it
  const remoteDel = structuredClone(reconciled);
  remoteDel.masteryByProfile[maya.id] = recordAttempt(remoteDel.masteryByProfile[maya.id], {
    objectiveId: 'maths.year3.number.place_value',
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 1,
    timestamp: 1000
  });
  const localWithDelete = structuredClone(remoteDel);
  deleteProfileRecord(localWithDelete, maya.id);
  const afterTombstone = mergeWorkspaces(localWithDelete, remoteDel);
  assert.ok(!afterTombstone.profiles.some(p => p.id === maya.id));
  assert.equal(afterTombstone.masteryByProfile[maya.id], undefined);
  assert.equal(afterTombstone.pausedSessionByProfile[maya.id], undefined);

  // Starter profile with 1 activity on a newer device must not override a customized profile on the same ID
  const customLegacy = createDefaultWorkspace(new Date('2026-09-01T09:00:00Z'));
  customLegacy.profiles[0].name = 'Maya Custom';
  customLegacy.profiles[0].updatedAt = 0; // e.g., legacy migrated record
  const freshStarterWithOneTry = createDefaultWorkspace(new Date('2026-12-28T09:00:00Z'));
  freshStarterWithOneTry.masteryByProfile.learner_1 = recordAttempt(freshStarterWithOneTry.masteryByProfile.learner_1, {
    objectiveId: 'maths.year3.number.place_value',
    correct: true,
    usedHint: false,
    firstTry: true,
    tier: 1,
    timestamp: Date.now()
  });
  const keepCustom = mergeWorkspaces(customLegacy, freshStarterWithOneTry);
  assert.equal(keepCustom.profiles[0].name, 'Maya Custom');
  assert.equal(keepCustom.masteryByProfile.learner_1['maths.year3.number.place_value'].attempts, 1);
});
