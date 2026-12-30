/**
 * Animated Visual History Concept Lessons (Chronology & Primary Evidence).
 */

import { buildVisualLesson } from '../shared/lesson_engine.js';

const BASE_HISTORY_LESSONS = [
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

export const HISTORY_LESSONS = [
  ...BASE_HISTORY_LESSONS,
  buildVisualLesson({
    id: 'lesson_hist_y3_romans',
    moduleId: 'history',
    yearGroup: 'year3',
    topicId: 'hist_y3_romans',
    objectiveId: 'history.year3.romans',
    shortLabel: 'Roman Britain & Legacy',
    title: 'How the Roman Invasion (AD 43) Reshaped Everyday Britain',
    patternName: 'Cause → Impact Timeline',
    keyReference: 'UK NC Year 3 History · Romans',
    summary: 'Claudius invaded in AD 43. Straight roads, walled towns, aqueducts, Hadrian’s Wall, and resistance led by Boudicca transformed Iron Age Britain.',
    steps: [
      {
        shortLabel: 'Key Dates',
        label: '1. Major Roman Britain Milestones',
        chain: [
          { tag: '55 BCE', label: 'Caesar Raids', note: 'Explored coast', colour: '#7c3aed' },
          { tag: 'AD 43', label: 'Claudius Invades', note: 'Conquest begins', colour: '#2563eb' },
          { tag: 'AD 60', label: 'Boudicca Revolt', note: 'Iceni resistance', colour: '#dc2626' },
          { tag: 'AD 122', label: 'Hadrian’s Wall', note: 'Northern frontier', colour: '#16a34a' }
        ],
        explanation: 'Roman rule lasted nearly **400 years** before legions departed around **AD 410**.'
      },
      {
        shortLabel: 'Roman Engineering',
        label: '2. Why Britain Changed Lastingly',
        tiles: [
          { text: 'Straight Roads', tone: 'accent', sub: 'Move legions & trade' },
          { text: 'Aqueducts & Baths', tone: 'ok', sub: 'Fresh running water' },
          { text: 'Hypocaust', tone: 'warn', sub: 'Underfloor heating' },
          { text: 'Latin & Towns', tone: 'violet', sub: 'London, Bath, York' }
        ],
        explanation: 'Town names ending in **`-chester` / `-caster`** come from the Latin word *castra* (Roman fort!).'
      },
      {
        shortLabel: 'Perspective',
        label: '3. Romans vs Celtic Britons',
        compare: [
          { kicker: 'Invaders’ View', title: 'Roman Writers', body: 'Praised order, stone roads, and rich taxes from British grain and tin.', example: 'Written in Latin', colour: '#2563eb' },
          { kicker: 'Local View', title: 'Boudicca & Tribes', body: 'Defended land and freedom against heavy taxes and seized farms.', example: 'Iceni revolt AD 60', colour: '#dc2626' }
        ],
        explanation: 'Most surviving written accounts came from **Roman** writers — historians check for bias!'
      }
    ],
    quiz: {
      prompt: 'Which famous barrier did Emperor Hadrian build across northern Britain around AD 122?',
      options: [
        { id: 'wall', label: 'Hadrian’s Wall (a fortified frontier with milecastles)' },
        { id: 'canal', label: 'The Manchester Ship Canal' }
      ],
      answer: 'wall',
      okMessage: 'Exact! **Hadrian’s Wall** stretched 73 miles across northern England to mark the empire’s edge.',
      hintMessage: 'Think of the stone wall guarded by Roman forts in northern England.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_hist_y3_saxons',
    moduleId: 'history',
    yearGroup: 'year3',
    topicId: 'hist_y3_saxons_vikings',
    objectiveId: 'history.year3.saxons_vikings',
    shortLabel: 'Anglo-Saxons & Vikings',
    title: 'From Seven Kingdoms to Lindisfarne & Alfred the Great',
    patternName: 'Settle → Raid → Danelaw',
    keyReference: 'UK NC Year 3 History · Saxons & Vikings',
    summary: 'After Romans left (AD 410), Anglo-Saxons built farming kingdoms; Vikings arrived in fast longships (AD 793) before sharing Britain under Danelaw.',
    steps: [
      {
        shortLabel: 'Timeline',
        label: '1. Four Turning Points (AD 410–1066)',
        chain: [
          { tag: 'AD 410', label: 'Saxons Settle', note: 'Angles, Saxons, Jutes', colour: '#16a34a' },
          { tag: 'AD 793', label: 'Lindisfarne Raid', note: 'Viking Age starts', colour: '#dc2626' },
          { tag: 'AD 878', label: 'Alfred & Danelaw', note: 'Treaty splits land', colour: '#2563eb' },
          { tag: 'AD 1066', label: 'Hastings', note: 'Norman era begins', colour: '#7c3aed' }
        ],
        explanation: 'Archaeological treasures like the **Sutton Hoo ship burial** prove Anglo-Saxons were skilled craftspeople, not “dark”!'
      },
      {
        shortLabel: 'Place-Name Clues',
        label: '2. Spot History on Today’s UK Map',
        compare: [
          { kicker: 'Anglo-Saxon Words', title: '-ton · -ham · -bury', body: 'Mean farm, village, or defended fort.', example: 'Hampton · Oxford · Canterbury', colour: '#16a34a' },
          { kicker: 'Viking Words', title: '-by · -thorpe · -wick', body: 'Mean village, hamlet, or trading bay.', example: 'Whitby · Grimsby · Scunthorpe', colour: '#2563eb' }
        ],
        explanation: 'Even weekdays (**Thursday = Thor’s day**, **Wednesday = Woden’s day**) come from these beliefs!'
      },
      {
        shortLabel: 'Traders Too!',
        label: '3. Vikings Were Raiders AND Traders',
        callout: {
          label: 'Beyond the Stereotype',
          headline: 'Shallow-draft longships sailed oceans AND shallow rivers for raiding, farming & trade.',
          detail: 'In York (*Jorvik*), archaeologists uncovered combs, amber beads, silk, and iron tools showing busy Viking trade.',
          colour: '#d97706'
        },
        explanation: 'Always check archaeology alongside dramatic monastery accounts.'
      }
    ],
    quiz: {
      prompt: 'Towns ending in **`-by`** (like **Whitby** or **Derby**) are usually clues to which settlers?',
      options: [
        { id: 'vik', label: 'Vikings (Old Norse word for farm/village)' },
        { id: 'rom', label: 'Romans' }
      ],
      answer: 'vik',
      okMessage: 'Spot on! Old Norse **`-by`** marks Viking settlement inside the Danelaw!',
      hintMessage: 'Romans used `-chester` / `-caster`; check which group settled York (*Jorvik*) and Whitby.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_hist_y6_greece',
    moduleId: 'history',
    yearGroup: 'year6',
    topicId: 'hist_y6_greece',
    objectiveId: 'history.year6.ancient_greece',
    shortLabel: 'Ancient Greece & Democracy',
    title: 'Athens vs Sparta, the Olympics & Lasting Greek Legacy',
    patternName: 'City-State Compare & Legacy',
    keyReference: 'UK NC Year 6 History · Ancient Greece',
    summary: 'Mountainous Greece split into independent **city-states (poleis)** — notably democratic Athens and military Sparta — gifting us theatre, maths, and the Olympics.',
    steps: [
      {
        shortLabel: 'Athens vs Sparta',
        label: '1. Two Famous Rival City-States',
        compare: [
          { kicker: 'Ideas & Navy', title: 'Athens', body: 'Born early **democracy** (voting male citizens), philosophy, drama, and the Parthenon.', example: 'Acropolis & assembly', colour: '#2563eb' },
          { kicker: 'Discipline & Army', title: 'Sparta', body: 'Trained tough hoplite soldiers from childhood; women owned property and exercised outdoors.', example: 'Two kings & military code', colour: '#dc2626' }
        ],
        explanation: 'Note that Athenian democracy was **partial**: women, enslaved people, and foreigners could not vote.'
      },
      {
        shortLabel: 'Greek Legacy',
        label: '2. Gifts We Still Use Today',
        tiles: [
          { text: 'Olympics', tone: 'warn', sub: 'Started 776 BCE' },
          { text: 'Democracy', tone: 'accent', sub: 'Demos = people power' },
          { text: 'Theatre', tone: 'violet', sub: 'Tragedy & comedy' },
          { text: 'Geometry', tone: 'ok', sub: 'Pythagoras & Euclid' }
        ],
        explanation: 'Even words like **alphabet, marathon, telescope, and history** trace back to Ancient Greek!'
      },
      {
        shortLabel: 'Pottery Evidence',
        label: '3. Painted Vases Tell Daily Stories',
        callout: {
          label: 'Primary Evidence',
          headline: 'Black-figure & red-figure pottery survived intact for 2,500 years!',
          detail: 'They depict athletic races, myths, music lessons, and warships — showing everyday life beyond kings and wars.',
          colour: '#0f766e'
        },
        explanation: 'Clay survives far better underground than wood or parchment.'
      }
    ],
    quiz: {
      prompt: 'How was Ancient **Athenian democracy** different from modern UK democracy?',
      options: [
        { id: 'part', label: 'Only free male citizens could vote (women & enslaved people were excluded)' },
        { id: 'all', label: 'Every adult resident of every gender voted by secret postal ballot' }
      ],
      answer: 'part',
      okMessage: 'Sharp historical thinking! Recognising *who was left out* helps evaluate Ancient Greek democracy fairly.',
      hintMessage: 'Think about whether women and enslaved people held voting rights in 5th-century BCE Athens.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_hist_y6_ww2',
    moduleId: 'history',
    yearGroup: 'year6',
    topicId: 'hist_y6_ww2_britain',
    objectiveId: 'history.year6.ww2_homefront',
    shortLabel: 'WWII & the Home Front',
    title: 'Evacuation, Rationing, the Blitz & Britain’s Home Front',
    patternName: 'Cause → Home Front Response',
    keyReference: 'UK NC Year 6 History · WWII',
    summary: 'During WWII (1939–1945), everyday families supported the war effort through **evacuation, blackout curtains, rationing, Dig for Victory**, and the **Battle of Britain**.',
    steps: [
      {
        shortLabel: 'Key Timeline',
        label: '1. Four Pivotal WWII Dates',
        chain: [
          { tag: 'Sep 1939', label: 'War Declared', note: 'Evacuation begins', colour: '#7c3aed' },
          { tag: 'Summer 1940', label: 'Battle of Britain', note: 'RAF defends skies', colour: '#2563eb' },
          { tag: '1940–41', label: 'The Blitz', note: 'City air raids', colour: '#dc2626' },
          { tag: 'May 1945', label: 'VE Day', note: 'Victory in Europe', colour: '#16a34a' }
        ],
        explanation: 'Cities targeted for factories and docks suffered night bombing during **the Blitz**.'
      },
      {
        shortLabel: 'Daily Survival',
        label: '2. Why Rationing & Evacuation Happened',
        compare: [
          { kicker: 'Protect Children', title: 'Evacuation', body: 'Over 1.5 million children moved from bombed cities to countryside host families by train.', example: 'Name tags & gas masks', colour: '#2563eb' },
          { kicker: 'Share Food Fairly', title: 'Rationing (1940)', body: 'U-boats disrupted supply ships, so coupon books shared meat, sugar, butter, and clothes fairly.', example: 'Dig for Victory gardens', colour: '#16a34a' }
        ],
        explanation: 'Women also kept Britain running inside munitions factories, codebreaking (**Bletchley Park**), and the **Land Army**.'
      },
      {
        shortLabel: 'Propaganda',
        label: '3. Checking Sources for Wartime Propaganda',
        callout: {
          label: 'Source Detective',
          headline: '“Keep Calm” & “Careless Talk Costs Lives” posters shaped morale.',
          detail: 'Posters show what **leaders wanted people to feel**, whereas personal diaries or letters reveal real fears and daily hardships.',
          colour: '#d97706'
        },
        explanation: 'Always ask **who made a source and why**!'
      }
    ],
    quiz: {
      prompt: 'Why did the UK government introduce **food rationing** in January 1940?',
      options: [
        { id: 'fair', label: 'Enemy U-boats cut off imports, so rationing shared limited supplies fairly' },
        { id: 'tax', label: 'To sell extra chocolate abroad for fun' }
      ],
      answer: 'fair',
      okMessage: 'Spot on! Ration books stopped hoarding and guaranteed fair shares when Atlantic ships were threatened.',
      hintMessage: 'Britain imported much of its food by ship across seas patrolled by submarines.'
    }
  })
];
