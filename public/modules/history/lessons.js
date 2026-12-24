/**
 * Animated Visual History Concept Lessons (Chronology & Primary Evidence).
 */

export const HISTORY_LESSONS = [
  {
    id: 'lesson_hist_chronology',
    moduleId: 'history',
    yearGroup: 'year6',
    objectiveId: 'history.year6.ancient_egypt_maya',
    y3ObjectiveId: 'history.year3.prehistory',
    coversObjectives: [
      'history.year3.prehistory',
      'history.year3.romans',
      'history.year3.saxons_vikings',
      'history.year6.ancient_greece',
      'history.year6.ancient_egypt_maya',
      'history.year6.ww2_homefront'
    ],
    practiceTier: 2,
    shortLabel: 'BCE vs AD Chronology Line',
    title: 'Reading History Timelines: Why BCE Counts Backwards & AD Counts Forwards',
    patternName: 'Centuries & Timeline Architecture',
    keyReference: 'UK NC KS2 History · Chronological Understanding',
    summary: 'Just like negative numbers before zero on a number line, years BCE (Before Common Era) count UP as you go further back into deep history, while AD / CE counts forward!',
    steps: [
      {
        shortLabel: 'Zero Divide',
        label: '1. Picture Year 1 dividing BCE from AD / CE',
        renderVisual: () => `
          <svg viewBox="0 0 420 110" width="100%" style="max-width:440px;">
            <line x1="20" y1="55" x2="400" y2="55" stroke="var(--primary)" stroke-width="3" />
            <rect x="200" y="34" width="22" height="42" rx="4" fill="var(--warning-bg)" stroke="#b45309" />
            <text x="211" y="25" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Year 1</text>
            <text x="105" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e" class="anim-flow-pop">◄── BCE (Counts down toward 1)</text>
            <text x="105" y="82" text-anchor="middle" font-size="10" fill="var(--muted)">2500 BCE Pyramids → 776 BCE → 55 BCE</text>
            <text x="315" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="var(--primary)" class="anim-flow-pop" style="animation-delay:0.3s;">AD / CE (Counts forward) ──►</text>
            <text x="315" y="82" text-anchor="middle" font-size="10" fill="var(--muted)">AD 43 Romans → 793 Vikings → 1940</text>
          </svg>
        `,
        explanation: 'So 2500 BCE is MUCH older than 500 BCE! In BCE, bigger numbers stand further back in past history.'
      },
      {
        shortLabel: 'Century Rule',
        label: '2. Why AD 1940 sits in the 20th Century (not 19th!)',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;">
              <div class="brand-sub">AD 1 – AD 100</div>
              <strong>1st Century</strong>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.3s;">
              <div class="brand-sub">AD 101 – AD 200</div>
              <strong>2nd Century</strong>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.55s;background:var(--accent-bg);border:2px solid var(--primary);">
              <div class="brand-sub">1901 – 2000</div>
              <strong>20th Century (19 + 1!)</strong>
            </div>
          </div>
        `,
        explanation: 'Because the very first 100 years were called the 1st Century (0–99), every century number is 1 higher than the starting hundreds digits: AD 43 = 1st Century; 1940 = 20th Century.'
      },
      {
        shortLabel: 'Evidence Layers',
        label: '3. Primary vs Secondary Evidence Sources',
        renderVisual: () => `
          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.1s;min-width:190px;border-left:4px solid #16a34a;">
              <strong>Primary Source (From that time)</strong>
              <div class="brand-sub">Roman silver coin, Sutton Hoo helmet, wartime ration book</div>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.4s;min-width:190px;border-left:4px solid #2563eb;">
              <strong>Secondary Source (Made later)</strong>
              <div class="brand-sub">Modern KS2 history textbook or documentary film</div>
            </div>
          </div>
        `,
        explanation: 'Historians prize Primary artefacts created during the actual era—while checking who wrote them and whether they held any bias!'
      }
    ],
    tryIt: {
      promptText: 'Which historical moment happened EARLIEST in time?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'egypt', label: '2500 BCE — Great Pyramid of Giza built in Ancient Egypt' },
          { id: 'greece', label: '450 BCE — Classical Athens builds the Parthenon' },
          { id: 'rome', label: 'AD 43 — Roman legions land in Britain' }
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
        if (input.choice === 'egypt') {
          return {
            correct: true,
            message: 'Correct! 2500 BCE sits 2,050 years BEFORE 450 BCE—when Maya cities rose later around AD 900, pyramids were already 3,400 years old!'
          };
        }
        return {
          correct: false,
          message: 'Remember: BCE counts backwards from Year 1, so the LARGEST BCE number is oldest!'
        };
      }
    }
  }
];
