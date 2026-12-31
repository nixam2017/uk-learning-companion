import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadModuleRegistry } from '../../public/core/registry.js';
import { createDefaultWorkspace, ensureProfileMaps, deleteProfileRecord } from '../../public/core/storage.js';
import { mergeWorkspaces } from '../../public/core/sync.js';
import {
  SURPRISE_FACTS,
  QUEST_THEMES,
  pickQuestTheme,
  pickChestSlots,
  pickSurpriseFact
} from '../../public/modules/shared/surprise_facts.js';
import { renderFactVaultScreen } from '../../public/core/ui/quest_view.js';
import { renderHomeScreen } from '../../public/core/ui/home.js';
import { renderExploreSubjectScreen } from '../../public/core/ui/explore_view.js';
import { renderStageScreen, renderPracticeSummary, initQuestionInput } from '../../public/core/ui/stage.js';

async function loadAllModules() {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestJson = JSON.parse(await fs.readFile(path.join(publicDir, 'modules.json'), 'utf8'));
  return loadModuleRegistry({
    manifestUrl: './modules.json',
    baseUrl: pathToFileURL(path.join(publicDir, 'index.html')).href,
    fetcher: async () => ({ ok: true, json: async () => manifestJson }),
    importer: url => import(url)
  });
}

test('Surprise facts bank is complete, unique, and British English clean', () => {
  assert.ok(SURPRISE_FACTS.length >= 50, `Expected >= 50 surprise facts, got ${SURPRISE_FACTS.length}`);
  assert.equal(QUEST_THEMES.length, 4);

  const ids = new Set();
  const titles = new Set();
  const usRegex = /\b(color|colors|center|centers|meter|meters|kilometer|kilometers|liter|liters|favorite|favorites|recognize|practicing|neighborhood)\b/i;

  for (const f of SURPRISE_FACTS) {
    assert.ok(f.id && !ids.has(f.id), `Duplicate or missing fact id: ${f.id}`);
    ids.add(f.id);
    assert.ok(f.title && !titles.has(f.title), `Duplicate or missing fact title: ${f.title}`);
    titles.add(f.title);
    assert.ok(f.category && f.text && f.text.length >= 25);
    assert.ok(['common', 'sparkle', 'rare'].includes(f.rarity));
    assert.equal(usRegex.test(`${f.title} ${f.text}`), false, `US spelling found in ${f.id}: ${f.text}`);
  }
});

test('Quest helpers choose valid themes, guaranteed chest slots, and uncollected facts', () => {
  const t = pickQuestTheme(() => 0.5);
  assert.ok(QUEST_THEMES.some(x => x.id === t.id));

  assert.deepEqual(pickChestSlots(1), [0]);
  assert.deepEqual(pickChestSlots(2), [1]);
  const slots6 = pickChestSlots(6, () => 0.4);
  assert.equal(slots6.length, 2);
  assert.ok(slots6[0] >= 1 && slots6[0] <= 4);
  assert.equal(slots6[1], 5);

  const unlockedAlmostAll = SURPRISE_FACTS.slice(0, -1).map(f => f.id);
  const onlyLeft = SURPRISE_FACTS[SURPRISE_FACTS.length - 1];
  const picked = pickSurpriseFact({ unlockedIds: unlockedAlmostAll, rng: () => 0.2 });
  assert.equal(picked.id, onlyLeft.id, 'Should prioritise the remaining uncollected fact');

  const noRepeat = pickSurpriseFact({
    unlockedIds: [],
    excludeIds: [SURPRISE_FACTS[0].id],
    rng: () => 0
  });
  assert.notEqual(noRepeat.id, SURPRISE_FACTS[0].id);
});

test('Quest Mode UI renders Today entry, Explore toggle, Stage trail, chest reveal, summary & Fact Vault', async () => {
  const registry = await loadAllModules();
  const ws = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 30)));
  const y3 = ws.profiles[0];

  const todayHTML = renderHomeScreen({ workspace: ws, profile: y3, registry, homeArea: 'today' });
  assert.ok(todayHTML.includes('id="start-today-quest-btn"'));
  assert.ok(todayHTML.includes('id="open-fact-vault-btn"'));
  assert.ok(!todayHTML.includes('Tier 1'));

  const exploreOff = renderExploreSubjectScreen({ subjectId: 'maths', workspace: ws, profile: y3, registry, questModeEnabled: false });
  assert.ok(exploreOff.includes('Quest Mode: OFF'));
  const exploreOn = renderExploreSubjectScreen({ subjectId: 'maths', workspace: ws, profile: y3, registry, questModeEnabled: true });
  assert.ok(exploreOn.includes('Quest Mode: ON'));

  const mod = registry.getModule('maths');
  const q = mod.generateQuestion({ yearGroup: 'year3', topicId: 'placevalue', tier: 1 });
  const stageBase = {
    mode: 'practice',
    label: 'Today’s Quest',
    items: [q, q, q, q],
    currentIdx: 1,
    currentQuestion: q,
    outcomes: [{ correct: true, usedHint: false, firstTry: true }, null, null, null],
    inputState: initQuestionInput(q, mod, ws.settings),
    submission: {},
    hintStep: 0,
    hintState: {},
    dockMode: 'numpad',
    acknowledgedPassages: {},
    feedback: { kind: 'ok', text: 'Brilliant work!' },
    solvedCurrent: true,
    wrongAttemptOnCurrent: false,
    timerEnabled: false,
    elapsedSeconds: 0,
    gameMode: true,
    questThemeId: 'space',
    questChestSlots: [1, 3],
    questStreak: 2,
    questBestStreak: 2,
    questGems: 30,
    questOpenedFacts: [],
    questPendingChest: { factId: SURPRISE_FACTS[0].id, isNew: true, reason: 'Mystery Chest' },
    questRevealedOnCurrent: null
  };

  const chestStageHTML = renderStageScreen({ stageState: stageBase, registry, settings: ws.settings });
  assert.ok(chestStageHTML.includes('Star Hoppers Voyage'));
  assert.ok(chestStageHTML.includes('quest-trail'));
  assert.ok(chestStageHTML.includes('id="quest-open-chest-btn"'));
  assert.ok(chestStageHTML.includes('2 Streak!'));

  // After opening chest, fact card renders cleanly
  const revealedHTML = renderStageScreen({
    stageState: {
      ...stageBase,
      questPendingChest: null,
      questRevealedOnCurrent: { factId: SURPRISE_FACTS[0].id, isNew: true, reason: 'Mystery Chest' },
      questOpenedFacts: [{ factId: SURPRISE_FACTS[0].id, isNew: true, reason: 'Mystery Chest' }]
    },
    registry,
    settings: ws.settings
  });
  assert.ok(revealedHTML.includes('quest-fact-card'));
  assert.ok(revealedHTML.includes(SURPRISE_FACTS[0].title));

  // Evaluation mode always hides Quest Mode chrome
  const evalStageHTML = renderStageScreen({
    stageState: {
      ...stageBase,
      mode: 'evaluation',
      evalSession: { mode: 'pulse', targetCount: 4, currentIndex: 1 }
    },
    registry,
    settings: ws.settings
  });
  assert.equal(evalStageHTML.includes('quest-trail'), false);
  assert.equal(evalStageHTML.includes('quest-open-chest-btn'), false);

  // Summary shows quest badge, gems & discovered fact cards
  const sumHTML = renderPracticeSummary({
    stageState: {
      ...stageBase,
      questPendingChest: null,
      questGems: 75,
      questBestStreak: 3,
      questOpenedFacts: [{ factId: SURPRISE_FACTS[0].id, isNew: true, reason: 'Mystery Chest' }]
    },
    registry
  });
  assert.ok(sumHTML.includes('Quest Complete'));
  assert.ok(sumHTML.includes('Streak Spark'));
  assert.ok(sumHTML.includes('id="open-fact-vault-btn"'));

  // Vault shows unlocked fact title and locked mystery silhouettes
  ws.questByProfile[y3.id] = { unlockedFactIds: [SURPRISE_FACTS[0].id], gems: 75, bestStreak: 3, questsCompleted: 1, updatedAt: 100 };
  const vaultHTML = renderFactVaultScreen({ workspace: ws, profile: y3, categoryFilter: 'all' });
  assert.ok(vaultHTML.includes(`1 / ${SURPRISE_FACTS.length}`));
  assert.ok(vaultHTML.includes(SURPRISE_FACTS[0].title));
  assert.ok(vaultHTML.includes('Mystery Fact'));
  assert.ok(!vaultHTML.includes('undefined'));
});

test('Quest progress persists per profile, prunes on delete, and merges losslessly across sync', () => {
  const wsA = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 30)));
  const wsB = structuredClone(wsA);
  const y3 = wsA.profiles[0].id;
  const y6 = wsA.profiles[1].id;

  ensureProfileMaps(wsA, y3);
  ensureProfileMaps(wsB, y3);
  wsA.questByProfile[y3] = { unlockedFactIds: ['f_math_01', 'f_sci_01'], gems: 55, bestStreak: 3, questsCompleted: 1, updatedAt: 1000 };
  wsB.questByProfile[y3] = { unlockedFactIds: ['f_sci_01', 'f_uk_01'], gems: 80, bestStreak: 2, questsCompleted: 2, updatedAt: 2000 };
  wsA.questByProfile[y6] = { unlockedFactIds: ['f_com_01'], gems: 20, bestStreak: 1, questsCompleted: 1, updatedAt: 1500 };

  const merged = mergeWorkspaces(wsA, wsB);
  assert.deepEqual(merged.questByProfile[y3].unlockedFactIds.sort(), ['f_math_01', 'f_sci_01', 'f_uk_01']);
  assert.equal(merged.questByProfile[y3].gems, 80);
  assert.equal(merged.questByProfile[y3].bestStreak, 3);
  assert.equal(merged.questByProfile[y3].questsCompleted, 2);
  assert.deepEqual(merged.questByProfile[y6].unlockedFactIds, ['f_com_01']);

  const del = deleteProfileRecord(merged, y6);
  assert.equal(del.deleted, true);
  assert.equal(merged.questByProfile[y6], undefined);
});
