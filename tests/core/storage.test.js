import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultWorkspace,
  loadWorkspace,
  saveWorkspace,
  exportWorkspaceSnapshot,
  importWorkspaceSnapshot,
  pushRecentlySeen,
  createProfileRecord,
  updateProfileRecord,
  deleteProfileRecord,
  switchActiveProfile
} from '../../public/core/storage.js';

test('storage migrates legacy year3_math_drills_v1 data and roundtrips JSON workspace snapshots', async () => {
  const mem = new Map();
  mem.set(
    'year3_math_drills_v1',
    JSON.stringify({
      settings: { yearGroup: 'year6', theme: 'dark', sprintLength: 8, satsPacing: true },
      patternStats: {
        y6_frac_unlike: {
          patternTag: 'y6_frac_unlike',
          year: 'year6',
          topic: 'y6_fdp',
          rung: 'core',
          soloCount: 2,
          hintCount: 1,
          lastSeen: 1760000000000
        }
      },
      sprintHistory: [{ at: 1760000000000, year: 'year6', total: 6, solo: 4, hinted: 2 }]
    })
  );

  const lsAdapter = {
    getItem: k => mem.get(k) ?? null,
    setItem: (k, v) => mem.set(k, v)
  };

  const ws = await loadWorkspace({ lsAdapter, referenceDate: new Date(Date.UTC(2026, 11, 19)) });
  assert.equal(ws.settings.theme, 'dark');
  assert.equal(ws.settings.sprintLength, 8);
  assert.equal(ws.profiles[0].yearGroup, 'year6');

  const m = ws.masteryByProfile[ws.activeProfileId]['maths.year6.fdp.unlike_add_sub'];
  assert.ok(m, 'Expected migrated objective mastery for y6_frac_unlike');
  assert.equal(m.firstTrySoloCount, 2);
  assert.equal(m.hintedCount, 1);

  await saveWorkspace(ws, { lsAdapter });
  const reloaded = await loadWorkspace({ lsAdapter });
  assert.equal(reloaded.settings.theme, 'dark');

  const json = exportWorkspaceSnapshot(reloaded);
  const imported = importWorkspaceSnapshot(json);
  assert.equal(imported.masteryByProfile[imported.activeProfileId]['maths.year6.fdp.unlike_add_sub'].firstTrySoloCount, 2);

  pushRecentlySeen(imported, imported.activeProfileId, ['k1', 'k2', 'k3', 'k1'], 3);
  assert.deepEqual(imported.recentlySeenByProfile[imported.activeProfileId], ['k2', 'k3', 'k1']);
});

test('multi-profile CRUD supports Year 3 & Year 6 switching with isolated maps and delete guards', () => {
  const ws = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 27)));
  assert.equal(ws.profiles.length, 2);
  assert.equal(ws.profiles[0].yearGroup, 'year3');
  assert.equal(ws.profiles[1].yearGroup, 'year6');
  assert.equal(ws.activeProfileId, ws.profiles[0].id);

  // Switch cleanly to Year 6 profile & isolate history maps
  const y6Prof = switchActiveProfile(ws, ws.profiles[1].id);
  assert.equal(y6Prof.yearGroup, 'year6');
  assert.equal(ws.activeProfileId, ws.profiles[1].id);
  assert.ok(ws.evaluationHistoryByProfile[y6Prof.id]);
  assert.ok(ws.sprintHistoryByProfile[y6Prof.id]);
  assert.ok(ws.recentlySeenByProfile[y6Prof.id]);

  // Create third sibling & rename/edit avatar
  const created = createProfileRecord(ws, { name: 'Leo', yearGroup: 'year3', avatar: '🦁' });
  assert.equal(ws.profiles.length, 3);
  assert.equal(ws.activeProfileId, created.id);
  assert.ok(ws.masteryByProfile[created.id]);
  assert.ok(ws.sprintHistoryByProfile[created.id]);
  assert.ok(ws.recentlySeenByProfile[created.id]);

  updateProfileRecord(ws, created.id, { name: 'Leo Y6', yearGroup: 'year6', avatar: '🌟' });
  assert.equal(created.name, 'Leo Y6');
  assert.equal(created.yearGroup, 'year6');
  assert.equal(created.avatar, '🌟');

  // Delete active third sibling falls back safely to profiles[0]
  const del1 = deleteProfileRecord(ws, created.id);
  assert.equal(del1.deleted, true);
  assert.equal(ws.profiles.length, 2);
  assert.equal(ws.activeProfileId, ws.profiles[0].id);

  // Delete second profile, then enforce 1-profile minimum guard
  assert.equal(deleteProfileRecord(ws, ws.profiles[1].id).deleted, true);
  assert.equal(ws.profiles.length, 1);
  assert.equal(deleteProfileRecord(ws, ws.profiles[0].id).deleted, false);
  assert.equal(ws.profiles.length, 1);

  assert.throws(() => importWorkspaceSnapshot(JSON.stringify({ profiles: [] })), /Invalid workspace backup/);
});
