import test from 'node:test';
import assert from 'node:assert/strict';
import { validateModuleContract } from '../../public/core/contracts.js';
import { loadModuleRegistry } from '../../public/core/registry.js';

function makeValidMockModule(id = 'mock-subj', extraObjectives = []) {
  return {
    contractVersion: '1.0',
    id,
    title: `Mock ${id}`,
    description: 'Test subject module',
    version: '1.0.0',
    accentColor: '#2563eb',
    supportedYears: ['year3', 'year6'],
    getCurriculum() {
      return {
        topics: [
          {
            id: `${id}_t1`,
            yearGroup: 'year3',
            domain: 'Core',
            title: 'Starter Topic',
            subtitle: 'Test topic',
            rungs: [
              { id: 'warmup', label: 'Warm-up', desc: 'Tier 1' },
              { id: 'core', label: 'Core', desc: 'Tier 2' },
              { id: 'stretch', label: 'Stretch', desc: 'Tier 3' }
            ]
          }
        ],
        objectives: [
          {
            id: `${id}.year3.core.skill1`,
            yearGroup: 'year3',
            domain: 'Core',
            topicId: `${id}_t1`,
            title: 'Skill 1',
            tiers: [1, 2, 3],
            examTags: ['ks2-mock']
          },
          ...extraObjectives
        ]
      };
    },
    generateQuestion(req) {
      return {
        id: `${id}_q1`,
        moduleId: id,
        objectiveId: req.objectiveId || `${id}.year3.core.skill1`,
        yearGroup: req.yearGroup || 'year3',
        domain: 'Core',
        topicId: req.topicId || `${id}_t1`,
        tier: req.tier || 2,
        patternTag: 'mock_pat',
        kind: 'mcq',
        interactionMode: 'mcq',
        marks: 1,
        expectedSeconds: 30,
        promptText: 'Pick A',
        speechText: 'Pick A',
        hints: ['Hint 1', 'Hint 2', 'Hint 3'],
        payload: { options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], answer: 'A' }
      };
    },
    checkSubmission(q, sub) {
      const ok = sub?.choice === q.payload.answer;
      return { correct: ok, marksAwarded: ok ? 1 : 0, maxMarks: 1, message: ok ? 'Good' : 'Retry' };
    }
  };
}

test('validateModuleContract enforces contractVersion, required methods, and objective integrity', () => {
  const valid = validateModuleContract(makeValidMockModule('science'));
  assert.equal(valid.valid, true);
  assert.equal(valid.errors.length, 0);

  const badVersion = validateModuleContract({ ...makeValidMockModule('science'), contractVersion: '0.9' });
  assert.equal(badVersion.valid, false);
  assert.match(badVersion.errors[0], /contractVersion/);

  const dupObjectives = validateModuleContract(
    makeValidMockModule('science', [
      { id: 'science.year3.core.skill1', yearGroup: 'year3', domain: 'Core', topicId: 'science_t1', title: 'Dup' }
    ])
  );
  assert.equal(dupObjectives.valid, false);
  assert.match(dupObjectives.errors[0], /Duplicate objective/);
});

test('loadModuleRegistry loads local and remote ESM modules while isolating broken modules', async () => {
  const manifest = {
    schemaVersion: '1.0',
    modules: [
      { id: 'maths', entry: './modules/maths/module.js', enabled: true },
      { id: 'broken-remote', entry: 'https://cdn.example.invalid/broken.js', enabled: true }
    ]
  };

  const registry = await loadModuleRegistry({
    manifestUrl: './modules.json',
    baseUrl: 'https://learn.example.com/index.html',
    customModules: [
      {
        id: 'science',
        entry: 'https://science.example.com/module.js',
        enabled: true
      }
    ],
    fetcher: async () => ({
      ok: true,
      json: async () => manifest
    }),
    importer: async url => {
      if (url === 'https://learn.example.com/modules/maths/module.js') {
        return { default: makeValidMockModule('maths') };
      }
      if (url === 'https://science.example.com/module.js') {
        return { default: makeValidMockModule('science') };
      }
      throw new Error('Network error fetching remote module');
    }
  });

  assert.equal(registry.listModules().length, 2);
  assert.ok(registry.getModule('maths'));
  assert.ok(registry.getModule('science'));
  assert.equal(registry.loadErrors.length, 1);
  assert.equal(registry.loadErrors[0].id, 'broken-remote');
  assert.equal(registry.curriculum.getObjectives({ yearGroup: 'year3' }).length, 2);
});
