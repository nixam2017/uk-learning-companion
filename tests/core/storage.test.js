import test from 'node:test';
import assert from 'node:assert/strict';
import {
  loadWorkspace,
  saveWorkspace,
  exportWorkspaceSnapshot,
  importWorkspaceSnapshot,
  pushRecentlySeen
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
