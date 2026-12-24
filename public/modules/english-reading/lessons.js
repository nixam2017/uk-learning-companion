/**
 * Visual & Animated Concept Lessons for English Reading Comprehension (DfE 2a & 2d).
 * Surfaced post-evaluation or via Topic Learn buttons—never interrupting live tests.
 */

const READING_LESSONS = [
  {
    id: 'lesson_reading_inference_eq',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    objectiveId: 'reading.year6.inference_2d',
    y3ObjectiveId: 'reading.year3.inference_2d',
    coversObjectives: [
      'reading.year3.inference_2d',
      'reading.year6.inference_2d',
      'reading.year3.summary_2c',
      'reading.year6.summary_2c'
    ],
    practiceTier: 2,
    shortLabel: 'Inference Equation (2d)',
    title: 'The Inference Equation: Text Clue + What You Know',
    patternName: 'Clue + Schema = Inference (DfE 2d)',
    keyReference: 'KS2 SATs Domain 2d · Inference & Textual Evidence',
    summary: 'Authors rarely spell out every feeling directly. Combine exact text clues with your own real-life knowledge, then lock onto the proving sentence.',
    steps: [
      {
        shortLabel: 'Spot the Clue',
        label: '1. Notice what the author SHOWS rather than tells',
        renderVisual: () => `
          <div style="max-width:560px;padding:14px 16px;border-radius:12px;border:1px solid var(--border);background:var(--surface-alt);line-height:1.7;font-size:1.03rem;">
            “Arthur <mark class="passage-vocab-mark anim-flow-pop" style="animation-delay:0.15s;">swallowed hard</mark>; a single tremor would snap the hairspring <mark class="passage-vocab-mark anim-flow-pop" style="animation-delay:0.45s;">finer than a spider’s filament</mark>.”
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.75s;">Clue 1: Swallowed hard</span>
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.95s;">Clue 2: Fragile filament</span>
          </div>
        `,
        explanation: 'The text never uses the word "nervous" or "anxious". Instead, it gives you two physical clues: swallowing hard and worrying about a delicate spring.'
      },
      {
        shortLabel: 'Add Schema',
        label: '2. Build the Inference Equation step by step',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;max-width:620px;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;min-width:155px;border-top:3px solid #2563eb;">
              <div class="brand-sub">1. Text Clue</div>
              <strong>Swallowed hard before touching fragile wire</strong>
            </div>
            <span style="font-size:1.5rem;font-weight:900;" class="anim-flow-pop" style="animation-delay:0.25s;">+</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;min-width:155px;border-top:3px solid #0f766e;">
              <div class="brand-sub">2. Background Knowledge</div>
              <strong>People swallow hard under intense pressure</strong>
            </div>
            <span style="font-size:1.5rem;font-weight:900;" class="anim-flow-pop" style="animation-delay:0.55s;">=</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.7s;min-width:165px;border:2px solid var(--success);background:var(--success-bg);">
              <div class="brand-sub">3. Inference</div>
              <strong>Arthur felt tense and feared making a mistake!</strong>
            </div>
          </div>
        `,
        explanation: 'An inference is NOT a wild guess: it sits on the equals sign combining real words from the text with what you know about human behaviour.'
      },
      {
        shortLabel: 'Prove It',
        label: '3. Lock onto exact Point -> Evidence for 2-mark SATs questions',
        renderVisual: () => `
          <svg viewBox="0 0 420 120" width="100%" style="max-width:440px;">
            <rect x="10" y="20" width="150" height="72" rx="12" fill="var(--success-bg)" stroke="var(--success)" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.05s;" />
            <text x="85" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)" class="anim-flow-pop" style="animation-delay:0.1s;">YOUR POINT</text>
            <text x="85" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)" class="anim-flow-pop" style="animation-delay:0.15s;">Tense &amp; delicate task</text>

            <path d="M 164 56 L 246 56" stroke="var(--primary)" stroke-width="3" fill="none" stroke-linecap="round" class="anim-draw-arc" style="animation-delay:0.4s;" />
            <polygon points="244,50 256,56 244,62" fill="var(--primary)" class="anim-flow-pop" style="animation-delay:0.65s;" />

            <rect x="260" y="20" width="150" height="72" rx="12" fill="var(--accent-bg)" stroke="var(--primary)" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.75s;" />
            <text x="335" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary)" class="anim-flow-pop" style="animation-delay:0.8s;">PROVEN BY TEXT</text>
            <text x="335" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)" class="anim-flow-pop" style="animation-delay:0.85s;">“swallowed hard”</text>
          </svg>
        `,
        explanation: 'On 2-mark KS2 SATs items and tap-sentence questions, always check that your chosen sentence directly proves the feeling or reason you picked.'
      }
    ],
    tryIt: {
      promptText: 'Read: "Nadia tugged her waterproof hood lower, refusing to let Omar see how briskly she kept glancing at their damp map." What best completes the Inference Equation?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'hide', label: 'Nadia felt worried about getting lost, yet stayed calm to protect Omar.' },
          { id: 'bored', label: 'Nadia hated wearing her waterproof coat because it was too warm.' },
          { id: 'race', label: 'Nadia wanted to finish walking fast so she could read a comic.' }
        ];
        return `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(520px,100%);">
            ${opts.map(o => `
              <button type="button" class="choice-btn ${input.choice === o.id ? 'selected' : ''}" data-lesson-choice="${o.id}" style="text-align:left;">
                ${o.label}
              </button>
            `).join('')}
          </div>
        `;
      },
      check(input) {
        if (input.choice === 'hide') {
          return {
            correct: true,
            message: 'Spot on! "Briskly glancing at the map" signals worry, while "refusing to let Omar see" shows care and self-control.'
          };
        }
        return {
          correct: false,
          message: 'Look at the two clues: "refusing to let Omar see" + "briskly glancing at their damp map". Why would she hide map-checks from her brother?'
        };
      }
    }
  },

  {
    id: 'lesson_reading_context_clues',
    moduleId: 'english-reading',
    yearGroup: 'year6',
    objectiveId: 'reading.year6.vocab_2a',
    y3ObjectiveId: 'reading.year3.vocab_2a',
    coversObjectives: [
      'reading.year3.vocab_2a',
      'reading.year6.vocab_2a',
      'reading.year3.language_2g',
      'reading.year6.language_2g',
      'reading.year3.retrieval_2b',
      'reading.year6.retrieval_2b'
    ],
    practiceTier: 2,
    shortLabel: 'Context-Clue Detective (2a)',
    title: 'Context-Clue Detective: Unlocking Unfamiliar Words',
    patternName: 'Read Around + Word Parts + Swap Test (DfE 2a)',
    keyReference: 'KS2 SATs Domain 2a & 2g · Vocabulary in Context',
    summary: 'When you meet a tough word in an exam, never panic: read the sentence before and after it, check word parts, then test your replacement word.',
    steps: [
      {
        shortLabel: 'Read Around',
        label: '1. Look BEFORE and AFTER the mystery word for nearby clues',
        renderVisual: () => `
          <div style="max-width:560px;padding:14px 16px;border-radius:12px;border:1px solid var(--border);background:var(--surface-alt);line-height:1.7;font-size:1.03rem;">
            “The sea <span class="pill anim-flow-pop" style="animation-delay:0.1s;padding:2px 8px;">solidified like setting concrete</span>, <mark class="passage-vocab-mark anim-flow-pulse">immobilising</mark> the ship <span class="pill anim-flow-pop" style="animation-delay:0.45s;padding:2px 8px;">eighty miles short</span>.”
          </div>
          <div class="brand-sub anim-flow-pop" style="animation-delay:0.75s;">Notice how “solidified like setting concrete” directly hints at being locked still!</div>
        `,
        explanation: 'Examiners choose rare words whose meaning can ALWAYS be worked out from surrounding clues in the paragraph.'
      },
      {
        shortLabel: 'Crack Parts',
        label: '2. Split prefixes and roots when available',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;min-width:115px;">
              <div class="brand-sub">Prefix</div>
              <strong>im-</strong>
              <span class="brand-sub">(not)</span>
            </div>
            <span style="font-weight:900;">+</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;min-width:125px;">
              <div class="brand-sub">Root</div>
              <strong>mobil(e)</strong>
              <span class="brand-sub">(able to move)</span>
            </div>
            <span style="font-weight:900;">=</span>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.65s;min-width:160px;background:var(--success-bg);border:2px solid var(--success);">
              <div class="brand-sub">Combined Meaning</div>
              <strong>Stopping movement!</strong>
            </div>
          </div>
        `,
        explanation: 'Prefixes like un-, im-, in-, dis-, re- and sub- unlock dozens of Year 6 words in seconds.'
      },
      {
        shortLabel: 'Swap Test',
        label: '3. Drop your synonym right back into the original sentence',
        renderVisual: () => `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(540px,100%);">
            <div class="banner banner-ok anim-flow-pop" style="animation-delay:0.15s;">
              ✅ “solidified like setting concrete, <strong>locking still</strong> the ship...” → Fits logically!
            </div>
            <div class="banner banner-warn anim-flow-pop" style="animation-delay:0.55s;">
              ❌ “solidified like setting concrete, <strong>speeding up</strong> the ship...” → Clashes with concrete!
            </div>
          </div>
        `,
        explanation: 'Always run the Swap Test back inside the full sentence—an answer that fights the surrounding sentence cannot be right.'
      }
    ],
    tryIt: {
      promptText: 'Read: "Banning fishing nets gave dormant spores on sunken boulders a fair chance to wake up and grow." Using context clues, what does "dormant" mean?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'sleep', label: 'Resting quietly in a sleeping, inactive state until conditions improve' },
          { id: 'noisy', label: 'Making loud bubbling noises across shallow rocks' },
          { id: 'broken', label: 'Permanently dead and turned into fine white chalk' }
        ];
        return `
          <div style="display:flex;flex-direction:column;gap:8px;width:min(520px,100%);">
            ${opts.map(o => `
              <button type="button" class="choice-btn ${input.choice === o.id ? 'selected' : ''}" data-lesson-choice="${o.id}" style="text-align:left;">
                ${o.label}
              </button>
            `).join('')}
          </div>
        `;
      },
      check(input) {
        if (input.choice === 'sleep') {
          return {
            correct: true,
            message: 'Great detective work! "Chance to wake up and grow" shows the spores were resting/inactive rather than dead.'
          };
        }
        return {
          correct: false,
          message: 'Use the Swap Test with the clue right after: "...wake up and grow". Only living, resting spores can wake up!'
        };
      }
    }
  }
];

function adaptLessonForObjective(lesson, targetObjectiveId) {
  if (!targetObjectiveId) return lesson;
  const isY3 = String(targetObjectiveId).includes('.year3.');
  return {
    ...lesson,
    yearGroup: isY3 ? 'year3' : 'year6',
    objectiveId: isY3 && lesson.y3ObjectiveId ? lesson.y3ObjectiveId : targetObjectiveId
  };
}

export function getReadingConceptLesson(objectiveId) {
  if (!objectiveId) return null;
  const exact = READING_LESSONS.find(l => l.objectiveId === objectiveId || l.y3ObjectiveId === objectiveId);
  if (exact) return adaptLessonForObjective(exact, objectiveId);
  const covered = READING_LESSONS.find(l => (l.coversObjectives || []).includes(objectiveId));
  return covered ? adaptLessonForObjective(covered, objectiveId) : null;
}

export function listReadingConceptLessons(yearGroup = null) {
  if (!yearGroup) return READING_LESSONS;
  return READING_LESSONS.map(l => ({
    ...l,
    yearGroup,
    objectiveId: yearGroup === 'year3' && l.y3ObjectiveId ? l.y3ObjectiveId : l.objectiveId
  }));
}
