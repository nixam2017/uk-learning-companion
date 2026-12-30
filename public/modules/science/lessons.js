/**
 * Animated Visual Science Concept Lessons (Study Area Explorer).
 * Surfaced post-check or directly via Topic Learn buttons.
 */

import { renderScienceDiagramSVG } from './widgets.js';
import { buildVisualLesson } from '../shared/lesson_engine.js';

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

const EXTRA_SCIENCE_LESSONS = [
  buildVisualLesson({
    id: 'lesson_sci_y3_plants',
    moduleId: 'science',
    yearGroup: 'year3',
    topicId: 'sci_y3_plants',
    objectiveId: 'science.year3.plants_growth',
    shortLabel: 'Plants & Water Transport',
    title: 'How Roots, Stem, Leaves & Flowers Keep a Plant Alive',
    patternName: 'Plant Flow System',
    keyReference: 'UK NC Year 3 Science · Plants',
    summary: 'Roots anchor and absorb water; tiny tubes inside the stem transport water up to the leaves where sunlight helps make food.',
    steps: [
      {
        shortLabel: '4 Parts',
        label: '1. Four Vital Plant Jobs',
        chain: [
          { tag: 'Roots', label: 'Anchor & Drink', note: 'Water + nutrients', colour: '#78350f' },
          { tag: 'Stem', label: 'Water Highway', note: 'Transports upwards', colour: '#16a34a' },
          { tag: 'Leaves', label: 'Food Factory', note: 'Light + air + water', colour: '#15803d' },
          { tag: 'Flower', label: 'Seeds & Fruit', note: 'Pollination', colour: '#db2777' }
        ],
        explanation: 'Every flowering plant repeats the **life cycle**: germination → growing → pollination → seed dispersal!'
      },
      {
        shortLabel: 'What Plants Need',
        label: '2. Five Essentials for Healthy Growth',
        tiles: [
          { text: 'Light', tone: 'warn' },
          { text: 'Water', tone: 'accent' },
          { text: 'Air', tone: 'base' },
          { text: 'Nutrients', tone: 'ok' },
          { text: 'Room to Grow', tone: 'violet' }
        ],
        explanation: 'A plant grown in a dark cupboard turns **tall, pale, and yellow** searching for light.'
      },
      {
        shortLabel: 'Seed Dispersal',
        label: '3. Four Ways Seeds Travel Away',
        compare: [
          { kicker: 'Wind / Water', title: 'Light or Floating', body: 'Dandelions fly on parachutes; coconuts float on rivers.', example: 'wind · water', colour: '#2563eb' },
          { kicker: 'Animals / Bursting', title: 'Hooks, Fruit or Pop', body: 'Berries get eaten; burrs cling to fur; pea pods pop open!', example: 'animals · explosion', colour: '#16a34a' }
        ],
        explanation: 'Spreading seeds stops young plants from crowding their parent for light and water.'
      }
    ],
    quiz: {
      prompt: 'Which plant part carries water from the roots straight up to the leaves?',
      options: [
        { id: 'stem', label: 'Stem (contains tiny water-transport tubes)' },
        { id: 'petal', label: 'Petals (attract insects)' },
        { id: 'seed', label: 'Seed coat' }
      ],
      answer: 'stem',
      okMessage: 'Spot on! Coloured celery water climbs straight up through the **stem**.',
      hintMessage: 'Think of the green stalk holding the leaves and flower upright!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y3_animals',
    moduleId: 'science',
    yearGroup: 'year3',
    topicId: 'sci_y3_animals',
    objectiveId: 'science.year3.animals_skeletons',
    shortLabel: 'Nutrition, Skeletons & Muscles',
    title: 'Balanced Food Groups, Bones & Pulling Muscle Pairs',
    patternName: 'Support-Protect-Move Trio',
    keyReference: 'UK NC Year 3 Science · Animals',
    summary: 'Skeletons give **support, protection, and movement**. Muscles always **pull** (never push!), working in opposing pairs.',
    steps: [
      {
        shortLabel: '3 Skeleton Jobs',
        label: '1. Why Vertebrates Need Bones',
        tiles: [
          { text: 'Support', tone: 'accent', sub: 'Holds body upright' },
          { text: 'Protect', tone: 'ok', sub: 'Skull → brain; ribs → heart' },
          { text: 'Move', tone: 'violet', sub: 'Joints + muscles pull' }
        ],
        explanation: 'Animals **with** a backbone are *vertebrates*; insects and worms (*endoskeletons* vs *exoskeletons* / *hydrostatic*) differ!'
      },
      {
        shortLabel: 'Muscle Pairs',
        label: '2. Why Muscles Always Work in Pairs',
        compare: [
          { kicker: 'Bending Arm', title: 'Biceps CONTRACTS', body: 'Gets **shorter and fatter**, pulling the forearm UP while triceps relaxes.', example: 'Pulls up', colour: '#2563eb' },
          { kicker: 'Straightening Arm', title: 'Triceps CONTRACTS', body: 'Gets **shorter**, pulling the arm DOWN straight again while biceps relaxes.', example: 'Pulls back', colour: '#16a34a' }
        ],
        explanation: 'A muscle can **only pull** when it contracts — it can never push a bone away.'
      },
      {
        shortLabel: 'Food Groups',
        label: '3. Balanced Nutrition From Food',
        callout: {
          label: 'Remember',
          headline: 'Carbs = energy · Protein = growth & repair · Fruit/Veg = vitamins',
          detail: 'Unlike plants, humans and animals **cannot make their own food** from sunlight — they must eat balanced nutrients.',
          colour: '#d97706'
        },
        explanation: 'Calcium and dairy keep growing bones strong.'
      }
    ],
    quiz: {
      prompt: 'When you bend your elbow to lift a book, what do your **biceps** do?',
      options: [
        { id: 'contract', label: 'Contract (shorten and pull the forearm up)' },
        { id: 'push', label: 'Push the bone straight out' }
      ],
      answer: 'contract',
      okMessage: 'Exact! Muscles only ever **pull** by contracting.',
      hintMessage: 'Can a muscle push, or can it only pull when it gets shorter?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y3_rocks',
    moduleId: 'science',
    yearGroup: 'year3',
    topicId: 'sci_y3_rocks',
    objectiveId: 'science.year3.rocks_fossils',
    shortLabel: 'Rocks, Soils & Fossils',
    title: 'Three Rock Families & How Fossils Form Over Millions of Years',
    patternName: 'Fossil Layer Timeline',
    keyReference: 'UK NC Year 3 Science · Rocks',
    summary: 'Fossils form inside **sedimentary rock** when buried hard parts are slowly replaced by minerals across millions of years.',
    steps: [
      {
        shortLabel: '3 Rock Types',
        label: '1. Igneous, Sedimentary & Metamorphic',
        tiles: [
          { text: 'Igneous', tone: 'warn', sub: 'Cooled magma (granite)' },
          { text: 'Sedimentary', tone: 'accent', sub: 'Layers + fossils (chalk)' },
          { text: 'Metamorphic', tone: 'violet', sub: 'Heat & squeeze (marble)' }
        ],
        explanation: 'Test rocks by checking **hardness**, **crystals**, **layers**, and whether water soaks through (**permeable**).'
      },
      {
        shortLabel: 'How Fossils Form',
        label: '2. Five Steps From Sea Creature to Fossil',
        chain: [
          { tag: '1', label: 'Sinks', note: 'Soft parts rot', colour: '#2563eb' },
          { tag: '2', label: 'Buried', note: 'Mud & sand layers', colour: '#d97706' },
          { tag: '3', label: 'Hardens', note: 'Layers → rock', colour: '#78350f' },
          { tag: '4', label: 'Fossil Found', note: 'Minerals replace bone', colour: '#16a34a' }
        ],
        explanation: 'Fossils take **millions of years** and sit mainly inside sedimentary cliffs like Dorset’s Jurassic Coast!'
      },
      {
        shortLabel: 'What Is Soil?',
        label: '3. Soil = Rock + Humus + Air + Water',
        callout: {
          label: 'Key Mix',
          headline: 'Tiny eroded rock grains + dead organic matter (humus)',
          detail: 'Sandy soil drains water rapidly; clay soil traps water tightly; loam balances both for growing crops.',
          colour: '#0f766e'
        },
        explanation: 'Earthworms mix humus and air pockets through soil.'
      }
    ],
    quiz: {
      prompt: 'Which rock family most often preserves **fossils**?',
      options: [
        { id: 'sed', label: 'Sedimentary rock (built from gentle mud/sand layers)' },
        { id: 'ign', label: 'Igneous rock (melted volcanic lava)' }
      ],
      answer: 'sed',
      okMessage: 'Spot on! Molten lava destroys remains, while **sedimentary layers** bury and preserve them.',
      hintMessage: 'Think which rock builds up slowly in underwater mud layers without melting bones.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y6_classification',
    moduleId: 'science',
    yearGroup: 'year6',
    topicId: 'sci_y6_classification',
    objectiveId: 'science.year6.classification_habitats',
    shortLabel: 'Classification Keys & Vertebrates',
    title: 'Grouping Living Things With Branching Keys (Linnaeus)',
    patternName: 'Yes/No Decision Tree',
    keyReference: 'UK NC Year 6 Science · Living Things',
    summary: 'Scientists classify animals, plants, and microorganisms using **observable traits** in yes/no branching keys.',
    steps: [
      {
        shortLabel: '5 Vertebrates',
        label: '1. Five Main Vertebrate Groups',
        tiles: [
          { text: 'Mammals', tone: 'accent', sub: 'Fur, warm, milk' },
          { text: 'Birds', tone: 'warn', sub: 'Feathers, beak, eggs' },
          { text: 'Reptiles', tone: 'ok', sub: 'Dry scales, cold' },
          { text: 'Amphibians', tone: 'violet', sub: 'Moist skin, water/land' },
          { text: 'Fish', tone: 'base', sub: 'Gills, fins, wet scales' }
        ],
        explanation: 'Remember: **whales and bats** are **mammals** (warm-blooded, milk, fur/hair), NOT fish or birds!'
      },
      {
        shortLabel: 'Branching Keys',
        label: '2. Ask Observable Yes/No Questions',
        compare: [
          { kicker: 'Good Key Question', title: '“Does it have 6 legs?”', body: 'Clear observable fact everyone gets the exact same answer for.', example: 'Yes → Insect · No → keep splitting', colour: '#16a34a' },
          { kicker: 'Weak Question', title: '“Is it cute or big?”', body: 'Opinion words vary from person to person — never use them!', example: 'Avoid opinions in keys', colour: '#d97706' }
        ],
        explanation: 'Each branch splits the group neatly until **one organism** remains.'
      },
      {
        shortLabel: 'Microorganisms',
        label: '3. Tiny Living Things (Helpful & Harmful)',
        callout: {
          label: 'Linnaean Insight',
          headline: 'Yeast (bread) & yoghurt bacteria help us; some viruses/bacteria cause illness.',
          detail: 'Microorganisms are too small to see without a microscope, yet play huge roles in nature (decomposition!).',
          colour: '#0284c7'
        },
        explanation: 'Carl Linnaeus built the shared Latin naming system still used worldwide.'
      }
    ],
    quiz: {
      prompt: 'Which animal belongs to the **mammals** group even though it swims in the ocean?',
      options: [
        { id: 'shark', label: 'Great white shark (gills & cold-blooded)' },
        { id: 'whale', label: 'Blue whale (warm-blooded, breathes air with lungs, feeds milk)' }
      ],
      answer: 'whale',
      okMessage: 'Exact! Whales breathe air, are warm-blooded, and nurse their young with milk — true **mammals**.',
      hintMessage: 'Check which animal breathes air with lungs and feeds milk to its calf.'
    }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y6_circulation',
    moduleId: 'science',
    yearGroup: 'year6',
    topicId: 'sci_y6_circulation',
    objectiveId: 'science.year6.circulation_heart',
    shortLabel: 'Heart & Circulatory Loop',
    title: 'How the Heart, Lungs, Arteries & Veins Pump Oxygen Around',
    patternName: 'Double-Pump Blood Loop',
    keyReference: 'UK NC Year 6 Science · Animals & Humans',
    summary: 'Your heart is a **double muscular pump**: right side sends blood to the **lungs** for oxygen; left side pumps oxygen-rich blood to the **whole body**.',
    steps: [
      {
        shortLabel: 'Double Loop',
        label: '1. Follow One Drop of Blood',
        chain: [
          { tag: '1', label: 'Lungs', note: 'Picks up O₂', colour: '#0284c7' },
          { tag: '2', label: 'Heart (Left)', note: 'Strong pump', colour: '#dc2626' },
          { tag: '3', label: 'Arteries → Body', note: 'Drops off O₂', colour: '#16a34a' },
          { tag: '4', label: 'Veins → Heart', note: 'Back to lungs', colour: '#7c3aed' }
        ],
        explanation: '**Arteries** carry blood **A**way from the heart under high pressure; **veins** return blood back using valves.'
      },
      {
        shortLabel: '4 Blood Parts',
        label: '2. What Rides Inside Blood',
        tiles: [
          { text: 'Red cells', tone: 'warn', sub: 'Carry oxygen' },
          { text: 'White cells', tone: 'accent', sub: 'Fight germs' },
          { text: 'Platelets', tone: 'violet', sub: 'Clot cuts' },
          { text: 'Plasma', tone: 'ok', sub: 'Liquid carries food/waste' }
        ],
        explanation: 'Tiny **capillaries** connect arteries to veins so oxygen and nutrients pass straight into body cells.'
      },
      {
        shortLabel: 'Exercise Effect',
        label: '3. Why Pulse Speeds Up When You Run',
        callout: {
          label: 'Healthy Living',
          headline: 'Working muscles demand MORE oxygen → heart pumps faster!',
          detail: 'Diet, regular exercise, and avoiding drugs/smoking keep heart walls and blood vessels healthy.',
          colour: '#dc2626'
        },
        explanation: 'Rest heart rate slows back down as oxygen debt is repaid.'
      }
    ],
    quiz: {
      prompt: 'Remember the letter **`A`**: which blood vessels carry blood **A**way from the heart?',
      options: [
        { id: 'art', label: 'Arteries' },
        { id: 'vein', label: 'Veins' }
      ],
      answer: 'art',
      okMessage: 'Spot on! **`A`**rteries pump blood **`A`**way from the heart under strong pressure.',
      hintMessage: 'Match the starting letter **`A`** for **Away**!'
    }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y6_evolution',
    moduleId: 'science',
    yearGroup: 'year6',
    topicId: 'sci_y6_evolution',
    objectiveId: 'science.year6.evolution_adaptation',
    shortLabel: 'Evolution, Variation & Adaptation',
    title: 'How Variation + Adaptation Drive Evolution Over Deep Time',
    patternName: 'Natural Selection Chain',
    keyReference: 'UK NC Year 6 Science · Evolution',
    summary: 'Offspring vary naturally. Traits suited to a habitat (**adaptations**) help individuals survive longer and pass those traits on over many generations.',
    steps: [
      {
        shortLabel: '4 Steps',
        label: '1. Darwin’s Natural Selection Chain',
        chain: [
          { tag: '1', label: 'Variation', note: 'Same species differ', colour: '#2563eb' },
          { tag: '2', label: 'Adaptation', note: 'Helpful trait fits habitat', colour: '#7c3aed' },
          { tag: '3', label: 'Survive', note: 'More offspring born', colour: '#16a34a' },
          { tag: '4', label: 'Evolution', note: 'Trait spreads over ages', colour: '#d97706' }
        ],
        explanation: 'Evolution does **not** happen in a single lifetime — it unfolds gradually over thousands to millions of generations.'
      },
      {
        shortLabel: 'Inherited vs Acquired',
        label: '2. What Passes From Parents to Offspring',
        compare: [
          { kicker: 'Passed in DNA', title: 'Inherited Variation', body: 'Eye colour, beak shape, fur thickness.', example: 'cacti spines · polar fur', colour: '#16a34a' },
          { kicker: 'Learned / Happened', title: 'NOT Inherited', body: 'Scars, haircuts, riding a bike or learning piano.', example: 'broken branch · scar', colour: '#d97706' }
        ],
        explanation: 'Only **inherited** traits pass down inside offspring!'
      },
      {
        shortLabel: 'Fossil Evidence',
        label: '3. Fossils Reveal Past Habitats & Changes',
        callout: {
          label: 'Key Clue',
          headline: 'Finches evolved different beak shapes matching the seeds on each island.',
          detail: 'Compare ancient fossil skeletons with modern animals to trace how limbs, jaws, and bodies adapted over deep time.',
          colour: '#0f766e'
        },
        explanation: 'That is why **rocks & fossils** from Year 3 unlock **evolution** in Year 6!'
      }
    ],
    quiz: {
      prompt: 'Which trait is **inherited** from parents rather than acquired during life?',
      options: [
        { id: 'eye', label: 'Natural eye colour & webbed feet in ducks' },
        { id: 'scar', label: 'A scar from falling off a bicycle' }
      ],
      answer: 'eye',
      okMessage: 'Exact! **Natural eye colour and webbed feet** are inherited traits shaped by adaptation.',
      hintMessage: 'Could a parent duck pass a scratch from yesterday to its ducklings?'
    }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y4_states',
    moduleId: 'science',
    yearGroup: 'year3',
    topicId: 'sci_y4_states',
    objectiveId: 'science.year3.bridge_states',
    shortLabel: 'States of Matter (Y4)',
    title: 'Solids, Liquids, Gases & the Water Cycle',
    patternName: 'Particle Pack + Temperature Ladder',
    keyReference: 'UK NC Year 4 Science Bridge',
    summary: 'See how particle spacing separates solids, liquids and gases and how heat flips water across `0°C` and `100°C`.',
    steps: [
      { shortLabel: '3 States', label: '1. Particle Spacing Explains Shape', tiles: [{ text: 'Solid: packed tight', tone: 'accent' }, { text: 'Liquid: slide & flow', tone: 'ok' }, { text: 'Gas: wide gaps', tone: 'warn' }], explanation: 'Solids keep a fixed shape; gases spread out to fill any container.' },
      { shortLabel: 'Heat vs Cool', label: '2. Melting, Boiling, Freezing & Condensing', compare: [{ kicker: 'Heating (+)', title: 'Melt & Evaporate', body: 'Ice melts at `0°C`; water boils at `100°C`.', example: 'Puddle → vapour', colour: '#d97706' }, { kicker: 'Cooling (−)', title: 'Freeze & Condense', body: 'Vapour cools into liquid droplets on glass.', example: 'Clouds → rain', colour: '#0284c7' }], explanation: 'Water vapour itself is invisible!' },
      { shortLabel: 'Water Cycle', label: '3. Evaporation → Condensation → Precipitation', chain: [{ tag: 'Warm seas', label: 'Evaporate', colour: '#d97706' }, { tag: 'Cool sky', label: 'Condense', colour: '#0284c7' }, { tag: 'Clouds', label: 'Rain / Snow', colour: '#16a34a' }], explanation: 'Earth recycles the exact same water continuously.' }
    ],
    quiz: { prompt: 'At sea level, what temperature does pure water **boil** at?', options: [{ id: '100', label: '100°C' }, { id: '0', label: '0°C' }, { id: '50', label: '50°C' }], answer: '100', okMessage: 'Exact! Pure water freezes at `0°C` and boils at **`100°C`**.', hintMessage: 'Remember freezing is `0°C`.' }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y4_sound',
    moduleId: 'science',
    yearGroup: 'year3',
    topicId: 'sci_y4_sound',
    objectiveId: 'science.year3.bridge_sound',
    shortLabel: 'Sound & Pitch (Y4)',
    title: 'How Vibrations Control Volume & Pitch',
    patternName: 'Wave Comparison',
    keyReference: 'UK NC Year 4 Science Bridge',
    summary: 'Separate **volume** (stronger hit) from **pitch** (faster vibration) and see why space is silent.',
    steps: [
      { shortLabel: 'Vibrations', label: '1. Every Sound Starts With a Vibration', tiles: [{ text: 'Solids ✓ (fastest)', tone: 'ok' }, { text: 'Liquids ✓', tone: 'accent' }, { text: 'Gases ✓', tone: 'violet' }, { text: 'Vacuum ✗ (silent)', tone: 'rose' }], explanation: 'Particles bump vibrations forward until they wiggle your eardrum.' },
      { shortLabel: 'Volume vs Pitch', label: '2. Never Mix Up Loudness and Pitch', compare: [{ kicker: 'Volume', title: 'Bigger Vibration = Louder', body: 'Plucking harder pushes air further.', example: 'Measured in dB', colour: '#d97706' }, { kicker: 'Pitch', title: 'Faster Vibration = Higher', body: 'Shorter/tighter strings vibrate quicker.', example: 'Piccolo vs tuba', colour: '#7c3aed' }], explanation: 'Walking further away makes volume fainter.' },
      { shortLabel: 'Insulation', label: '3. Soft Bumpy Foam Absorbs Noise', callout: { label: 'Fair Test Tip', headline: 'Keep alarm loudness & distance identical', detail: 'Only change the wrapping material around the buzzer.', colour: '#0f766e' }, explanation: 'Ear defenders protect hearing around loud tools.' }
    ],
    quiz: { prompt: 'What changes when you **tighten** a guitar string?', options: [{ id: 'pitch', label: 'Higher pitch (faster vibrations)' }, { id: 'vac', label: 'Creates a vacuum' }], answer: 'pitch', okMessage: 'Spot on! Tighter strings vibrate **faster**, producing a higher pitch.', hintMessage: 'Think about tension vs vibration speed.' }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y4_digestion',
    moduleId: 'science',
    yearGroup: 'year3',
    topicId: 'sci_y4_digestion',
    objectiveId: 'science.year3.bridge_digestion',
    shortLabel: 'Digestion & Food Chains (Y4)',
    title: 'From Mouth to Energy Arrows in Food Chains',
    patternName: 'Step Chain Pathway',
    keyReference: 'UK NC Year 4 Science Bridge',
    summary: 'Follow lunch through five organs and read predator/prey energy arrows accurately.',
    steps: [
      { shortLabel: 'Teeth Jobs', label: '1. Three Tooth Shapes in Your Mouth', tiles: [{ text: 'Incisors: cut', tone: 'accent' }, { text: 'Canines: tear', tone: 'warn' }, { text: 'Molars: grind', tone: 'ok' }], explanation: 'Saliva starts softening food right away.' },
      { shortLabel: 'Organ Path', label: '2. Inside the Digestive Tube', chain: [{ tag: 'Tube', label: 'Oesophagus', colour: '#2563eb' }, { tag: 'Acid Churn', label: 'Stomach', colour: '#d97706' }, { tag: 'Nutrients', label: 'Small Intestine', colour: '#16a34a' }], explanation: 'Next, the **large intestine** absorbs leftover water.' },
      { shortLabel: 'Food Chains', label: '3. Arrows Show Energy Flow', callout: { label: 'Common Myth Fix', headline: 'Grass → Rabbit → Fox', detail: 'Arrows point from **eaten → eater**, starting with a green plant **producer**.', colour: '#0284c7' }, explanation: 'If prey vanish, predator numbers drop too!' }
    ],
    quiz: { prompt: 'Which organ absorbs most **dissolved nutrients** into your blood?', options: [{ id: 'small', label: 'Small intestine' }, { id: 'teeth', label: 'Incisor teeth' }], answer: 'small', okMessage: 'Exact! The coiled **small intestine** transfers nutrients into the bloodstream.', hintMessage: 'It comes immediately after the stomach.' }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y5_materials',
    moduleId: 'science',
    yearGroup: 'year6',
    topicId: 'sci_y5_materials',
    objectiveId: 'science.year6.bridge_materials',
    shortLabel: 'Materials & Changes (Y5)',
    title: 'Separating Mixtures & Reversible vs Irreversible',
    patternName: 'Toolkit Match + Two-Column Test',
    keyReference: 'UK NC Year 5 Science Bridge',
    summary: 'Choose the right separation tool (magnet, sieve, filter, evaporate) and spot permanent chemical reactions.',
    steps: [
      { shortLabel: 'Separate Tools', label: '1. Match Mixture to Separation Method', tiles: [{ text: 'Iron + rice → Magnet', tone: 'accent' }, { text: 'Sand + water → Filter', tone: 'warn' }, { text: 'Salt + water → Evaporate', tone: 'ok' }], explanation: 'Dissolved salt slips straight through filter paper!' },
      { shortLabel: 'Reversible vs Not', label: '2. Can You Get the Original Back?', compare: [{ kicker: 'Physical', title: 'Reversible', body: 'Melting ice, freezing water, dissolving salt.', example: 'No new material', colour: '#16a34a' }, { kicker: 'Chemical', title: 'Irreversible', body: 'Burning, rusting, baking cake, acid fizz.', example: 'New material made', colour: '#dc2626' }], explanation: 'Bubbles of gas or colour/heat change often signal a chemical reaction.' },
      { shortLabel: 'Multi-Step', label: '3. Recover BOTH Sand & Salt', chain: [{ tag: 'Step 1', label: 'Filter sand', colour: '#d97706' }, { tag: 'Step 2', label: 'Evaporate water', colour: '#0284c7' }, { tag: 'Result', label: 'Salt crystals', colour: '#16a34a' }], explanation: 'Warm water also dissolves sugar/salt faster.' }
    ],
    quiz: { prompt: 'Which change is **irreversible**?', options: [{ id: 'bake', label: 'Baking a loaf of bread' }, { id: 'melt', label: 'Melting an ice cube' }], answer: 'bake', okMessage: 'Correct! Baking creates permanent **brand-new materials**.', hintMessage: 'Can you turn toast or bread back into raw wet dough?' }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y5_space',
    moduleId: 'science',
    yearGroup: 'year6',
    topicId: 'sci_y5_space',
    objectiveId: 'science.year6.bridge_space',
    shortLabel: 'Earth, Space & Orbits (Y5)',
    title: 'Spin vs Orbit, Leap Years & Phases of the Moon',
    patternName: 'Three Timescales',
    keyReference: 'UK NC Year 5 Science Bridge',
    summary: 'Never mix up `24 hours`, `28 days` and `365¼ days` — and see why the Moon shines without being a light source.',
    steps: [
      { shortLabel: '3 Timescales', label: '1. Three Key Space Cycles', tiles: [{ text: '24 h: Earth spin (day/night)', tone: 'accent' }, { text: '28 d: Moon orbits Earth', tone: 'violet' }, { text: '365¼ d: Earth orbits Sun', tone: 'ok' }], explanation: 'Four `¼` days add up to **Feb 29th** every leap year!' },
      { shortLabel: 'Sun-Centred', label: '2. Eight Spherical Planets Orbit the Sun', callout: { label: 'Memory Hook', headline: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune', detail: '**Gravity** keeps every planet curving cleanly around the Sun.', colour: '#0284c7' }, explanation: 'Sun, Earth and Moon are all roughly spherical.' },
      { shortLabel: 'Moon Phases', label: '3. Reflected Sunlight Creates Phases', compare: [{ kicker: 'Not a Light Source', title: 'Moon Reflects Sun', body: 'Half the Moon is always lit; we just view different angles.', example: 'New → Full → New', colour: '#7c3aed' }, { kicker: 'Shadows', title: 'Shortest at Noon', body: 'Midday Sun sits highest, casting the shortest shadows.', example: 'Long at 9 a.m. / 3 p.m.', colour: '#d97706' }], explanation: 'Only the side of Earth facing the Sun enjoys daytime.' }
    ],
    quiz: { prompt: 'What causes **day and night** on Earth?', options: [{ id: 'spin', label: 'Earth spinning once on its axis every 24 hours' }, { id: 'moon', label: 'The Moon blocking the Sun every night' }], answer: 'spin', okMessage: 'Exact! **Earth’s 24-hour rotation** turns each side into and out of sunlight.', hintMessage: 'Think of spinning a globe beside a bright lamp.' }
  }),
  buildVisualLesson({
    id: 'lesson_sci_y5_forces_machines',
    moduleId: 'science',
    yearGroup: 'year6',
    topicId: 'sci_y5_forces_machines',
    objectiveId: 'science.year6.bridge_forces_machines',
    shortLabel: 'Forces & Simple Machines (Y5)',
    title: 'Gravity, Drag, Friction & Levers/Pulleys/Gears',
    patternName: 'Force Balance + Mechanism',
    keyReference: 'UK NC Year 5 Science Bridge',
    summary: 'Measure force in **newtons (N)**, compare balanced vs unbalanced forces, and see how machines multiply effort.',
    steps: [
      { shortLabel: 'Gravity & Drag', label: '1. Forces Pulling & Opposing Motion', tiles: [{ text: 'Gravity (N): pulls down', tone: 'accent' }, { text: 'Upthrust: floats boats', tone: 'ok' }, { text: 'Air/water drag: slows', tone: 'warn' }, { text: 'Friction: stops bikes', tone: 'violet' }], explanation: 'Streamlined teardrop shapes slice smoothly through air and water.' },
      { shortLabel: 'Balanced Forces', label: '2. Balanced = Steady Speed', callout: { label: 'Key Physics Rule', headline: 'Equal opposite forces keep speed unchanged!', detail: 'Only **unbalanced** forces speed an object up, slow it down, or steer it.', colour: '#0f766e' }, explanation: 'Without air drag, a hammer and feather fall together on the Moon.' },
      { shortLabel: 'Machines', label: '3. Levers, Pulleys & Gears', chain: [{ tag: 'Pivot', label: 'Fulcrum', colour: '#2563eb' }, { tag: 'Small Force', label: 'Effort', colour: '#16a34a' }, { tag: 'Big Output', label: 'Lifts Heavy Load', colour: '#d97706' }], explanation: 'Two meshing gears always spin in **opposite directions**!' }
    ],
    quiz: { prompt: 'Which force slows down a wide open **parachute**?', options: [{ id: 'air', label: 'Air resistance (drag)' }, { id: 'mag', label: 'Magnetism' }], answer: 'air', okMessage: 'Right! Wide canopies catch rising air particles, creating strong **air resistance**.', hintMessage: 'Think about particles pushing upward under the canopy.' }
  })
];

const ALL_SCIENCE_LESSONS = [...SCIENCE_LESSONS, ...EXTRA_SCIENCE_LESSONS];

export function getScienceConceptLesson(objectiveId) {
  if (!objectiveId) return null;
  const exact = ALL_SCIENCE_LESSONS.find(l => l.objectiveId === objectiveId || l.y3ObjectiveId === objectiveId);
  if (exact) return adaptScienceLesson(exact, objectiveId);
  const covered = ALL_SCIENCE_LESSONS.find(l => (l.coversObjectives || []).includes(objectiveId));
  return covered ? adaptScienceLesson(covered, objectiveId) : null;
}

export function listScienceConceptLessons(yearGroup = null) {
  if (!yearGroup) return ALL_SCIENCE_LESSONS;
  return ALL_SCIENCE_LESSONS
    .filter(l => !l.topicId || l.yearGroup === yearGroup)
    .map(l => ({
      ...l,
      yearGroup,
      objectiveId: yearGroup === 'year3' && l.y3ObjectiveId ? l.y3ObjectiveId : l.objectiveId
    }));
}
