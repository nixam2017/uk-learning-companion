/**
 * Animated Visual Geography Concept Lessons (OS Grid References & Water Cycle).
 */

import { renderGeographyDiagramSVG } from './widgets.js';

export const GEOGRAPHY_LESSONS = [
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
