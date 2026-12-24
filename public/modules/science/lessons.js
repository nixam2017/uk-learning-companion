/**
 * Animated Visual Science Concept Lessons (Study Area Explorer).
 * Surfaced post-check or directly via Topic Learn buttons.
 */

import { renderScienceDiagramSVG } from './widgets.js';

const SCIENCE_LESSONS = [
  {
    id: 'lesson_sci_circuits',
    moduleId: 'science',
    yearGroup: 'year6',
    objectiveId: 'science.year6.electricity_circuits',
    y3ObjectiveId: 'science.year3.forces_magnets',
    coversObjectives: [
      'science.year6.electricity_circuits',
      'science.year3.forces_magnets',
      'science.year3.animals_skeletons'
    ],
    practiceTier: 2,
    shortLabel: 'Series Circuits & Brightness',
    title: 'Series Circuits: What Happens When You Add Cells vs Bulbs?',
    patternName: 'Electrical Flow Visual Model',
    keyReference: 'UK NC KS2 Science · Electricity',
    summary: 'In a single loop (series circuit), adding more cells pushes more electrical energy so bulbs shine brighter—while sharing energy between extra bulbs makes each dimmer.',
    steps: [
      {
        shortLabel: '1 Cell · 1 Bulb',
        label: '1. Complete loop: 1 cell powers 1 bulb cleanly',
        renderVisual: () => renderScienceDiagramSVG('circuit_series', { cells: 1, bulbs: 1 }),
        explanation: 'A circuit only works when it forms an unbroken closed loop from one end of the cell back to the other, using standard straight-line symbols.'
      },
      {
        shortLabel: 'Add 2nd Cell',
        label: '2. Increase voltage (+1 cell) -> Extra push -> Brighter!',
        renderVisual: () => renderScienceDiagramSVG('circuit_series', { cells: 2, bulbs: 1 }),
        explanation: 'Two cells working together double the electrical push (voltage) around the loop, making the single bulb shine noticeably brighter.'
      },
      {
        shortLabel: 'Add 2nd Bulb',
        label: '3. Add a second bulb in the SAME loop -> Shared energy -> Dimmer',
        renderVisual: () => renderScienceDiagramSVG('circuit_series', { cells: 1, bulbs: 2 }),
        explanation: 'When only 1 cell pushes current through 2 bulbs in series, both bulbs share the energy and burn dimmer.'
      }
    ],
    tryIt: {
      promptText: 'Sam builds a circuit with 1 cell and 1 bright bulb. He adds a second identical bulb in the same single loop without adding another cell. What happens?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'dim', label: 'Both bulbs shine dimmer because they share the energy from 1 cell.' },
          { id: 'bright', label: 'Both bulbs shine twice as brightly as before.' },
          { id: 'one', label: 'Only the first bulb turns on while the second stays off.' }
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
        if (input.choice === 'dim') {
          return {
            correct: true,
            message: 'Spot on! Two bulbs sharing one cell in a series loop each receive less energy, so both glow dimmer.'
          };
        }
        return {
          correct: false,
          message: 'Think of 1 cell sharing its electrical push between 2 bulbs along one path.'
        };
      }
    }
  },

  {
    id: 'lesson_sci_fair_test_shadows',
    moduleId: 'science',
    yearGroup: 'year6',
    objectiveId: 'science.year6.light_enquiry',
    y3ObjectiveId: 'science.year3.light_shadows',
    coversObjectives: [
      'science.year3.light_shadows',
      'science.year3.plants_growth',
      'science.year3.rocks_fossils',
      'science.year3.animals_skeletons',
      'science.year6.light_enquiry',
      'science.year6.circulation_heart',
      'science.year6.evolution_adaptation',
      'science.year6.classification_habitats'
    ],
    practiceTier: 2,
    shortLabel: 'Fair Testing & Shadow Size',
    title: 'Fair-Test Detective (IV / DV / Control) & Changing Shadows',
    patternName: 'Working Scientifically Pattern',
    keyReference: 'UK NC KS2 Science · Working Scientifically',
    summary: 'Every fair test changes ONLY 1 thing (Independent Variable), measures 1 result (Dependent Variable), and keeps everything else identical (Control Variables).',
    steps: [
      {
        shortLabel: 'Object Far',
        label: '1. Toy FAR from torch -> Small narrow shadow',
        renderVisual: () => renderScienceDiagramSVG('shadow_ray', { closeToTorch: false }),
        explanation: 'Light travels in straight lines. When an opaque toy sits far from the torch, it blocks a narrow cone of light—making a smaller shadow.'
      },
      {
        shortLabel: 'Object Close',
        label: '2. Move toy CLOSER to torch -> Wider shadow!',
        renderVisual: () => renderScienceDiagramSVG('shadow_ray', { closeToTorch: true }),
        explanation: 'Moving the opaque object closer to the light source blocks more spreading rays, projecting a much larger shadow onto the screen.'
      },
      {
        shortLabel: 'Fair Test (IV/DV/CV)',
        label: '3. Name the 3 Variables cleanly',
        renderVisual: () => `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <div class="stat-box anim-flow-pop" style="animation-delay:0.05s;min-width:155px;border-top:3px solid #2563eb;">
              <div class="brand-sub">Change (1 ONLY)</div>
              <strong>Independent</strong>
              <span class="brand-sub">Distance from torch</span>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.35s;min-width:155px;border-top:3px solid #0f766e;">
              <div class="brand-sub">Measure</div>
              <strong>Dependent</strong>
              <span class="brand-sub">Shadow height (cm)</span>
            </div>
            <div class="stat-box anim-flow-pop" style="animation-delay:0.65s;min-width:155px;border-top:3px solid #64748b;">
              <div class="brand-sub">Keep Same</div>
              <strong>Control</strong>
              <span class="brand-sub">Same torch &amp; screen</span>
            </div>
          </div>
        `,
        explanation: 'If you changed BOTH the distance AND used a bigger toy, you wouldn’t know which caused the larger shadow!'
      }
    ],
    tryIt: {
      promptText: 'Maya tests shadow height at 10 cm, 20 cm, and 30 cm using the same glue stick and torch. Which is the DEPENDENT variable (what she measures)?',
      initialInput: { choice: '' },
      render: input => {
        const opts = [
          { id: 'height', label: 'The height of the shadow measured in centimetres on the wall' },
          { id: 'dist', label: 'The distance she places the glue stick from the torch' },
          { id: 'torch', label: 'Using the exact same torch and dark room each time' }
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
        if (input.choice === 'height') {
          return {
            correct: true,
            message: 'Correct! Distance = Independent (changed), Height = Dependent (measured), Same torch/stick = Control (kept the same).'
          };
        }
        return {
          correct: false,
          message: 'Remember: Independent = what you deliberately change; Dependent = the result you measure.'
        };
      }
    }
  }
];

function adaptScienceLesson(lesson, targetObjectiveId) {
  if (!targetObjectiveId) return lesson;
  const isY3 = String(targetObjectiveId).includes('.year3.');
  return {
    ...lesson,
    yearGroup: isY3 ? 'year3' : 'year6',
    objectiveId: targetObjectiveId
  };
}

export function getScienceConceptLesson(objectiveId) {
  if (!objectiveId) return null;
  const exact = SCIENCE_LESSONS.find(l => l.objectiveId === objectiveId || l.y3ObjectiveId === objectiveId);
  if (exact) return adaptScienceLesson(exact, objectiveId);
  const covered = SCIENCE_LESSONS.find(l => (l.coversObjectives || []).includes(objectiveId));
  return covered ? adaptScienceLesson(covered, objectiveId) : null;
}

export function listScienceConceptLessons(yearGroup = null) {
  if (!yearGroup) return SCIENCE_LESSONS;
  return SCIENCE_LESSONS.map(l => ({
    ...l,
    yearGroup,
    objectiveId: yearGroup === 'year3' && l.y3ObjectiveId ? l.y3ObjectiveId : l.objectiveId
  }));
}
