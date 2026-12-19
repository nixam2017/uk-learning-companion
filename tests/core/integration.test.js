import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadModuleRegistry } from '../../public/core/registry.js';
import { createEvaluationSession, submitEvaluationAnswer, buildGapReport } from '../../public/core/diagnostic.js';
import { getDefaultStatutoryTests, generateTodayPrepPlan } from '../../public/core/planner.js';

test('end-to-end multi-module registry loads real maths and english-spag modules and runs cross-subject evaluation & SATs prep', async () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestPath = path.join(publicDir, 'modules.json');
  const manifestJson = JSON.parse(await fs.readFile(manifestPath, 'utf8'));

  const registry = await loadModuleRegistry({
    manifestUrl: './modules.json',
    baseUrl: pathToFileURL(path.join(publicDir, 'index.html')).href,
    fetcher: async () => ({
      ok: true,
      json: async () => manifestJson
    }),
    importer: url => import(url)
  });

  assert.equal(registry.loadErrors.length, 0, JSON.stringify(registry.loadErrors));
  assert.equal(registry.listModules().length, 2);
  assert.ok(registry.getModule('maths'));
  assert.ok(registry.getModule('english-spag'));

  // Cross-subject Year 6 evaluation across Maths and English SPaG
  const tests = getDefaultStatutoryTests(new Date(Date.UTC(2026, 11, 19)));
  const session = createEvaluationSession({
    mode: 'deep',
    scope: { yearGroup: 'year6' },
    count: 10,
    curriculumGraph: registry.curriculum,
    masteryMap: {},
    upcomingTests: tests,
    getModule: id => registry.getModule(id)
  });

  const seenModules = new Set();
  let done = false;
  while (!done) {
    const q = session.currentQuestion;
    seenModules.add(q.moduleId);
    const mod = registry.getModule(q.moduleId);
    assert.ok(mod);

    // Simulate struggling in FDP/Punctuation and succeeding elsewhere
    const forceMiss = q.domain === 'FDP' || q.domain === 'Punctuation';
    const step = submitEvaluationAnswer(
      session,
      { correct: !forceMiss, usedHint: false, firstTry: !forceMiss, durationMs: 9000 },
      registry.curriculum,
      id => registry.getModule(id)
    );
    done = step.finished;
  }

  assert.equal(seenModules.has('maths'), true);
  assert.equal(seenModules.has('english-spag'), true);

  const report = buildGapReport(session, registry.curriculum);
  assert.equal(report.totalQuestions, 10);
  assert.ok(report.remediationSpecs.length > 0);

  // Verify SATs prep plan works across both Maths and SPaG statutory tests
  const gpsTest = tests.find(t => t.id === 'preset_ks2_sats_gps');
  const mathP1Test = tests.find(t => t.id === 'preset_ks2_sats_maths_p1');
  const gpsPlan = generateTodayPrepPlan([gpsTest], registry.curriculum, session.masterySnapshot, { yearGroup: 'year6' });
  const mathPlan = generateTodayPrepPlan([mathP1Test], registry.curriculum, session.masterySnapshot, { yearGroup: 'year6' });

  assert.ok(gpsPlan && gpsPlan.specs.length > 0);
  assert.ok(gpsPlan.specs.every(s => s.moduleId === 'english-spag'));
  assert.ok(mathPlan && mathPlan.specs.length > 0);
  assert.ok(mathPlan.specs.every(s => s.moduleId === 'maths'));
});
