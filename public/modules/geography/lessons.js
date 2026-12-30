/**
 * Animated Visual Geography Concept Lessons (OS Grid References & Water Cycle).
 */

import { renderGeographyDiagramSVG } from './widgets.js';
import { buildVisualLesson } from '../shared/lesson_engine.js';

const BASE_GEOGRAPHY_LESSONS = [
  {
    id: 'lesson_geo_grid_refs',
    moduleId: 'geography',
    yearGroup: 'year6',
    objectiveId: 'geography.year6.map_grid_skills',
    y3ObjectiveId: 'geography.year3.uk_locations',
    coversObjectives: [
      'geography.year6.map_grid_skills',
      'geography.year6.latitude_timezones',
      'geography.year3.uk_locations'
    ],
    practiceTier: 2,
    shortLabel: 'OS Map Grid References',
    title: 'Reading 4-Figure & 6-Figure Map Grid References Without Swapping Numbers',
    patternName: 'Along the Corridor -> Up the Stairs',
    keyReference: 'UK NC KS2 Geography · Fieldwork & Ordnance Survey',
    summary: 'Ordnance Survey maps always pinpoint squares using the bottom-left corner: read Eastings across first ("along the corridor"), then Northings up ("up the stairs").',
    steps: [
      {
        shortLabel: 'Corridor First',
        label: '1. Go ALONG the corridor (Eastings →) to the LEFT edge of the square (43)',
        renderVisual: () => renderGeographyDiagramSVG('ordnance_grid', { targetE: 43, targetN: 12 }),
        explanation: 'Never jump from the right edge of the square! Find the Easting line bordering the LEFT side of the square—here line 43.'
      },
      {
        shortLabel: 'Stairs Second',
        label: '2. Go UP the stairs (Northings ↑) to the BOTTOM edge of the square (12) -> 4312',
        renderVisual: () => `
          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:center;">
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.05s;">Eastings (Across) = 43</span>
            <span style="font-weight:900;">+</span>
            <span class="pill pill-ok anim-flow-pop" style="animation-delay:0.35s;">Northings (Up) = 12</span>
            <span style="font-weight:900;">=</span>
            <span class="pill pill-accent anim-flow-pulse" style="font-size:1.1rem;">4-Figure Grid: 4312</span>
          </div>
        `,
        explanation: 'Together 43 + 12 gives 4-figure grid reference 4312—identifying the entire 1 km × 1 km square.'
      },
      {
        shortLabel: '6-Figure Pinpoint',
        label: '3. Split each square into tenths (0–9) for a pinpoint 6-figure rescue reference',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.1s;">
              <div class="brand-sub">Halfway across square 43</div>
              <strong>43 + 5 → 435</strong>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.4s;">
              <div class="brand-sub">Halfway up square 12</div>
              <strong>12 + 5 → 125</strong>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.7s;background:var(--success-bg);border:2px solid var(--success);">
              <div class="brand-sub">Pinpoint 100 m Campsite</div>
              <strong>435 125</strong>
            </div>
          </div>
        `,
        explanation: 'Adding a 3rd tenth digit after Eastings (435) and Northings (125) narrows down to a tiny 100 m patch!'
      }
    ],
    tryIt: {
      promptText: 'Look at the rule ("Along the corridor then Up the stairs"). A hiker’s shelter sits in the square bounded by Easting 44 on its left and Northing 13 on its bottom. What is the 4-figure grid reference?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: '1344', label: '1344 (Northings first, Eastings second)' },
          { id: '4413', label: '4413 (Eastings 44 along the corridor, Northings 13 up the stairs)' },
          { id: '4514', label: '4514 (Top-right corner instead)' }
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
        if (input.choice === '4413') {
          return {
            correct: true,
            message: 'Spot on! Eastings 44 first, Northings 13 second -> grid square 4413.'
          };
        }
        return {
          correct: false,
          message: 'Check the corridor rule: bottom-left corner, reading ACROSS (Eastings 44) before UP (Northings 13).'
        };
      }
    }
  },

  {
    id: 'lesson_geo_water_cycle',
    moduleId: 'geography',
    yearGroup: 'year3',
    objectiveId: 'geography.year3.water_rivers',
    y3ObjectiveId: 'geography.year3.water_rivers',
    coversObjectives: [
      'geography.year3.water_rivers',
      'geography.year3.volcanoes_earthquakes',
      'geography.year6.biomes_trade'
    ],
    practiceTier: 2,
    shortLabel: 'Water Cycle Engine',
    title: 'How Sunlight Powers the Earth’s Nonstop Water Cycle',
    patternName: 'Continuous Closed-Loop Cycle',
    keyReference: 'UK NC KS2 Geography · Physical Processes',
    summary: 'Earth neither makes new water nor runs out: solar heat lifts invisible water vapour upward, cools it into cloud droplets, drops rain onto mountains, and channels rivers back to sea.',
    steps: [
      {
        shortLabel: 'Evaporation ↑',
        label: '1. Solar heat warms oceans & lakes -> Invisible water vapour rises',
        renderVisual: () => renderGeographyDiagramSVG('water_cycle'),
        explanation: 'Evaporation turns liquid surface water into invisible rising gas (while plants release moisture too via transpiration!).'
      },
      {
        shortLabel: 'Condensation ☁',
        label: '2. High cool air turns rising vapour back into tiny suspended liquid droplets',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;">
            <span class="pill anim-flow-pop" style="animation-delay:0.05s;">Warm rising vapour</span>
            <span>+</span>
            <span class="pill anim-flow-pop" style="animation-delay:0.3s;">Chilly high altitude air</span>
            <span>=</span>
            <span class="pill pill-accent anim-flow-pop" style="animation-delay:0.55s;">Tiny cloud droplets (Condensation!)</span>
          </div>
        `,
        explanation: 'Clouds are NOT fluffy water gas—they are millions of microscopic cool liquid droplets and ice crystals!'
      },
      {
        shortLabel: 'Rain & Rivers ↓',
        label: '3. Heavy droplets fall as Precipitation & wind down rivers cleanly to sea',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.1s;"><strong>Precipitation</strong><div class="brand-sub">Rain, sleet, hail, or snow falls onto land</div></div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.4s;"><strong>Collection &amp; Runoff</strong><div class="brand-sub">Streams carve V-valleys, meander, and rejoin sea</div></div>
          </div>
        `,
        explanation: 'Once clouds get too heavy, rain or snow falls over high peaks, feeding springs and winding rivers back into oceans.'
      }
    ],
    tryIt: {
      promptText: 'A pupil leaves a clear glass cover over a warm sunny soup bowl and notices tiny wet droplets forming underneath the cool glass lid. Which stage of the water cycle is that?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'cond', label: 'Condensation — rising warm vapour cooled back into liquid droplets against the cooler lid' },
          { id: 'evap', label: 'Precipitation — liquid droplets jumping upward into space' },
          { id: 'tect', label: 'Tectonic eruption' }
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
        if (input.choice === 'cond') {
          return {
            correct: true,
            message: 'Spot on! Cooling rising vapour back into visible liquid droplets is Condensation—just like cold bathroom mirrors or high sky clouds!'
          };
        }
        return {
          correct: false,
          message: 'Think: gas cooling back into tiny visible drops on a cold surface is Condensing.'
        };
      }
    }
  }
];

export const GEOGRAPHY_LESSONS = [
  ...BASE_GEOGRAPHY_LESSONS,
  buildVisualLesson({
    id: 'lesson_geo_y3_uk',
    moduleId: 'geography',
    yearGroup: 'year3',
    topicId: 'geo_y3_uk',
    objectiveId: 'geography.year3.uk_locations',
    shortLabel: 'UK Nations, Capitals & Landscapes',
    title: 'Four Nations, Surrounding Seas & Human vs Physical Geography',
    patternName: 'UK Compass & Feature Map',
    keyReference: 'UK NC Year 3 Geography · Locational Knowledge',
    summary: 'The United Kingdom unites **England (London), Scotland (Edinburgh), Wales (Cardiff), and Northern Ireland (Belfast)** surrounded by four bodies of water.',
    steps: [
      {
        shortLabel: '4 Nations',
        label: '1. Four UK Nations & Capital Cities',
        tiles: [
          { text: 'England', tone: 'accent', sub: 'London' },
          { text: 'Scotland', tone: 'violet', sub: 'Edinburgh' },
          { text: 'Wales', tone: 'ok', sub: 'Cardiff' },
          { text: 'N. Ireland', tone: 'warn', sub: 'Belfast' }
        ],
        explanation: 'Remember **Great Britain** is the island with England, Scotland, and Wales — adding **Northern Ireland** makes the **UK**!'
      },
      {
        shortLabel: 'Physical vs Human',
        label: '2. Natural vs Built Features',
        compare: [
          { kicker: 'Made by Nature', title: 'Physical Features', body: 'Rivers, mountains (Ben Nevis, Snowdon), cliffs, coastlines, valleys.', example: 'River Severn · Pennines', colour: '#16a34a' },
          { kicker: 'Made by People', title: 'Human Features', body: 'Cities, harbours, railways, bridges, canals, counties.', example: 'Motorways · Docks', colour: '#2563eb' }
        ],
        explanation: 'Most major UK cities grew beside **rivers or sheltered harbours** for water and trade!'
      },
      {
        shortLabel: 'Compass Points',
        label: '3. Eight-Point Compass Across the UK',
        callout: {
          label: 'Direction Tip',
          headline: 'N · NE · E · SE · S · SW · W · NW',
          detail: 'Edinburgh lies **north** of London; Cardiff sits **west**; Dover sits **south-east** facing France.',
          colour: '#7c3aed'
        },
        explanation: 'Use “*Never Eat Shredded Wheat*” going clockwise around North, East, South, West.'
      }
    ],
    quiz: {
      prompt: 'Which nation is **NOT** part of the island of Great Britain, though it IS part of the United Kingdom?',
      options: [
        { id: 'ni', label: 'Northern Ireland (capital: Belfast)' },
        { id: 'wales', label: 'Wales (capital: Cardiff)' }
      ],
      answer: 'ni',
      okMessage: 'Spot on! **Northern Ireland** sits across the Irish Sea as part of the United Kingdom.',
      hintMessage: 'Great Britain is one large island holding England, Scotland, and Wales.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_geo_y3_volcanoes',
    moduleId: 'geography',
    yearGroup: 'year3',
    topicId: 'geo_y3_volcanoes',
    objectiveId: 'geography.year3.volcanoes_earthquakes',
    shortLabel: 'Volcanoes, Earthquakes & Mountains',
    title: 'Earth’s Layers, Tectonic Plates & Why Volcanoes Erupt',
    patternName: 'Plate Boundary Flow',
    keyReference: 'UK NC Year 3 Geography · Physical Processes',
    summary: 'Earth’s outer **crust** splits into giant moving **tectonic plates**. Where plates collide, pull apart, or grind, **mountains, volcanoes, and earthquakes** form!',
    steps: [
      {
        shortLabel: '4 Earth Layers',
        label: '1. From Outside In: Four Layers of Earth',
        chain: [
          { tag: 'Outer', label: 'Crust', note: 'Thin rocky shell', colour: '#78350f' },
          { tag: 'Hot Rock', label: 'Mantle', note: 'Slow convection', colour: '#d97706' },
          { tag: 'Liquid', label: 'Outer Core', note: 'Molten iron', colour: '#dc2626' },
          { tag: 'Centre', label: 'Inner Core', note: 'Solid & hottest', colour: '#7c3aed' }
        ],
        explanation: 'We call molten rock **magma** *underground* and **lava** once it erupts onto the *surface*!'
      },
      {
        shortLabel: '3 Plate Moves',
        label: '2. What Happens at Plate Edges',
        tiles: [
          { text: 'Push Together', tone: 'ok', sub: 'Fold mountains (Himalayas)' },
          { text: 'Pull Apart', tone: 'warn', sub: 'Magma rises → Volcanoes' },
          { text: 'Slide Past', tone: 'accent', sub: 'Stuck tension → Quakes' }
        ],
        explanation: 'The Pacific **Ring of Fire** wraps around plate edges where most eruptions and quakes happen.'
      },
      {
        shortLabel: 'Measuring Quakes',
        label: '3. Epicentre & Earthquake Safety',
        callout: {
          label: 'Geography Vocabulary',
          headline: '**Focus** (underground break) → **Epicentre** (surface directly above)',
          detail: 'Seismometers record shockwaves, helping engineers design flexible quake-safe buildings.',
          colour: '#dc2626'
        },
        explanation: 'Volcanic ash also creates **mineral-rich soil** over time, drawing farmers near volcanoes!'
      }
    ],
    quiz: {
      prompt: 'What is molten rock called **AFTER** it bursts out of a volcano onto Earth’s surface?',
      options: [
        { id: 'lava', label: 'Lava' },
        { id: 'magma', label: 'Magma' }
      ],
      answer: 'lava',
      okMessage: 'Exact! **M**agma sits underground in the **M**antle; **L**ava flows across the **L**and!',
      hintMessage: 'Match **`M`** for mantle (underground) vs **`L`** for land (above ground).'
    }
  }),
  buildVisualLesson({
    id: 'lesson_geo_y6_latitude',
    moduleId: 'geography',
    yearGroup: 'year6',
    topicId: 'geo_y6_latitude_time',
    objectiveId: 'geography.year6.latitude_timezones',
    shortLabel: 'Latitude, Tropics & Time Zones',
    title: 'Reading Latitude, Longitude & Why Clocks Shift East vs West',
    patternName: 'Globe Grid & 15° Hour Rule',
    keyReference: 'UK NC Year 6 Geography · Position & Time',
    summary: '**Latitude** runs flat left-right (`Equator = 0°`); **Longitude** runs pole-to-pole (`Prime Meridian = 0°` in Greenwich!). Every `15°` east moves **+1 hour forward**.',
    steps: [
      {
        shortLabel: 'Lat vs Long',
        label: '1. Flat Ladder Lines vs Long Pole Lines',
        compare: [
          { kicker: '“Lat = Flat”', title: 'Latitude (N / S)', body: 'Measures climate distance from the **Equator (`0°`)**. Includes **Tropics of Cancer & Capricorn** (`23.5°`).', example: 'Arctic Circle · Equator', colour: '#d97706' },
          { kicker: '“Long = Pole to Pole”', title: 'Longitude (E / W)', body: 'Measures time distance from **Greenwich Prime Meridian (`0°`)**.', example: 'GMT / UTC Time Zones', colour: '#2563eb' }
        ],
        explanation: 'Areas near the **Equator** stay warm all year because sunlight strikes directly overhead!'
      },
      {
        shortLabel: 'Time Rule',
        label: '2. Why East Is Ahead & West Is Behind',
        tiles: [
          { text: 'West (−)', tone: 'accent', sub: 'Earlier time (New York)' },
          { text: '0° GMT', tone: 'ok', sub: 'London / Greenwich' },
          { text: 'East (+)', tone: 'warn', sub: 'Later time (Tokyo)' }
        ],
        explanation: 'Earth spins **360° in 24 hours** (`360 ÷ 24 = 15° per hour`). Sun rises in the east first!'
      },
      {
        shortLabel: 'Hemispheres',
        label: '3. Northern vs Southern Seasons Flip!',
        callout: {
          label: 'Globe Fact',
          headline: 'UK summer (July) = Australia winter!',
          detail: 'Earth’s tilted axis leans one hemisphere toward the Sun while the opposite tilts away.',
          colour: '#0f766e'
        },
        explanation: 'The **Arctic** & **Antarctic Circles** experience midnight sun in summer and polar night in winter.'
      }
    ],
    quiz: {
      prompt: 'If it is **12:00 noon in London (GMT)**, roughly what time is it **far to the east** in Tokyo?',
      options: [
        { id: 'later', label: 'Evening (around 21:00 — east is ahead of GMT)' },
        { id: 'earlier', label: 'Early morning (03:00 — east is behind GMT)' }
      ],
      answer: 'later',
      okMessage: 'Spot on! Travelling **east** jumps forward in time because the Sun rises there earlier.',
      hintMessage: 'Remember: the Sun rises in the **east**, so clocks further east are **ahead**!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_geo_y6_biomes',
    moduleId: 'geography',
    yearGroup: 'year6',
    topicId: 'geo_y6_biomes_trade',
    objectiveId: 'geography.year6.biomes_trade',
    shortLabel: 'Biomes, South America & Fair Trade',
    title: 'Climate Biomes, Rainforest Layers & Global Supply Chains',
    patternName: 'Climate → Biome → Trade Link',
    keyReference: 'UK NC Year 6 Geography · Biomes & Economy',
    summary: 'Latitude and rainfall shape Earth’s **biomes** (rainforest, desert, tundra, savannah). **Fairtrade** guarantees growers receive a fair minimum price and community premium.',
    steps: [
      {
        shortLabel: '4 Rainforest Layers',
        label: '1. From Sunlit Canopy to Shady Forest Floor',
        chain: [
          { tag: 'Top', label: 'Emergent', note: 'Tallest sunny peaks', colour: '#d97706' },
          { tag: 'Roof', label: 'Canopy', note: 'Most wildlife lives here', colour: '#16a34a' },
          { tag: 'Shade', label: 'Understorey', note: 'Large dark leaves', colour: '#0f766e' },
          { tag: 'Ground', label: 'Forest Floor', note: 'Fast decomposition', colour: '#78350f' }
        ],
        explanation: 'Tropical rainforests like the **Amazon** sit near the **Equator** with heavy daily convectional rain!'
      },
      {
        shortLabel: 'Fairtrade Flow',
        label: '2. Why Fair Prices Matter Along Trade Chains',
        compare: [
          { kicker: 'Low Pay Risk', title: 'Unfair Global Chain', body: 'Growers earn only pennies while prices swing wildly.', example: 'Hard to afford schools/water', colour: '#d97706' },
          { kicker: 'Fairtrade Mark', title: 'Protected Fair Price', body: 'Guarantees a minimum price + extra **community premium** for schools, clean water & safe farming.', example: 'Cocoa · Bananas · Coffee', colour: '#16a34a' }
        ],
        explanation: 'Natural resources also connect trade to **sustainability** (preventing deforestation!).'
      },
      {
        shortLabel: 'South America Link',
        label: '3. Andes Mountains, Amazon River & Exports',
        callout: {
          label: 'Regional Contrast',
          headline: 'The Amazon flows **east** from the snowy Andes across tropical rainforest to the Atlantic!',
          detail: 'Comparing climate, trade, and housing with the UK shows how **physical geography shapes human life**.',
          colour: '#2563eb'
        },
        explanation: 'Always link **location → climate → plants/animals → human jobs**.'
      }
    ],
    quiz: {
      prompt: 'Which layer of the tropical rainforest forms a dense green roof where **most animals** live?',
      options: [
        { id: 'canopy', label: 'The Canopy' },
        { id: 'floor', label: 'The Forest Floor' }
      ],
      answer: 'canopy',
      okMessage: 'Exact! The **canopy** catches abundant sunlight, fruit, and leaves — home to most rainforest creatures.',
      hintMessage: 'Think of the thick umbrella layer high above the dark forest floor!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_geo_y6_europe_region',
    moduleId: 'geography',
    yearGroup: 'year6',
    topicId: 'geo_y6_europe_region',
    objectiveId: 'geography.year6.europe_region',
    shortLabel: 'European Region (Naples & Alps)',
    title: 'Comparing Britain with Mediterranean Italy & the Alps',
    patternName: 'Side-by-Side Regional Matrix',
    keyReference: 'UK NC KS2 Geography · European Study',
    summary: 'Contrast UK temperate weather with southern Italy’s hot dry summers, Alps/Pyrenees landforms, and Vesuvius farming/tourism.',
    steps: [
      { shortLabel: 'Capitals & Ranges', label: '1. Key European Capitals & Mountains', tiles: [{ text: 'Rome · Paris · Madrid', tone: 'accent' }, { text: 'Berlin · Athens', tone: 'violet' }, { text: 'Alps (8 nations)', tone: 'ok' }, { text: 'Pyrenees (FR–ES)', tone: 'warn' }], explanation: 'Major rivers like the **Rhine** and **Danube** move goods between inland cities and the sea.' },
      { shortLabel: 'Climate Contrast', label: '2. UK Temperate vs Mediterranean Summers', compare: [{ kicker: 'United Kingdom', title: 'Mild & Rain All Year', body: 'Moist Atlantic winds bring rain across all four seasons.', example: 'Green pastures', colour: '#0284c7' }, { kicker: 'Bay of Naples', title: 'Hot Dry Summers', body: 'Closer to the Equator → stronger sunshine & citrus/olives.', example: 'Tourism thrives', colour: '#d97706' }], explanation: 'Rome sits roughly `1,400 km` **south-east** of London.' },
      { shortLabel: 'Living by Vesuvius', label: '3. Volcanic Risk vs Fertile Opportunity', callout: { label: 'Human Geography Link', headline: 'Rich volcanic soils + Pompeii heritage tourism', detail: 'Seismographs monitor tremors constantly to protect nearby towns safely.', colour: '#059669' }, explanation: 'Physical landforms directly shape farming, jobs and safety planning!' }
    ],
    quiz: { prompt: 'Which mountain range stretches across France, Switzerland, Italy and Austria?', options: [{ id: 'alps', label: 'The Alps' }, { id: 'pennines', label: 'The Pennines' }], answer: 'alps', okMessage: 'Spot on! **The Alps** curve through eight European countries.', hintMessage: 'Remember the Pennines are inside northern England.' }
  })
];
