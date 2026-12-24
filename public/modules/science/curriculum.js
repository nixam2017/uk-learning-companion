/**
 * UK National Curriculum Primary Science Curriculum Metadata (Study Area: Years 3 & 6).
 * Role: 'study' — self-paced Study Guide + Visual Concept exploration without affecting SATs readiness.
 */

const STUDY_RUNGS = [
  { id: 'warmup', label: 'Recall', desc: 'Study Guide + key science facts & terms' },
  { id: 'core', label: 'Apply', desc: 'Explain what happens & why' },
  { id: 'stretch', label: 'Enquire', desc: 'Fair testing & scientific reasoning' }
];

export const SCIENCE_TOPICS = [
  // Year 3 Units
  {
    id: 'sci_y3_plants',
    yearGroup: 'year3',
    domain: 'Biology',
    title: 'Plants & Water Transport',
    subtitle: 'Roots, xylem tubes, pollination & what plants need to thrive',
    sample: 'Why does coloured water climb up a celery stem?',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_light',
    yearGroup: 'year3',
    domain: 'Physics',
    title: 'Light & Shadows',
    subtitle: 'Light sources vs reflectors, opaque materials & shadow sizing',
    sample: 'What happens to a shadow when a toy moves closer to the torch?',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_forces',
    yearGroup: 'year3',
    domain: 'Physics',
    title: 'Magnets & Friction',
    subtitle: 'Attracting/repelling poles, magnetic metals & surface grip',
    sample: 'Do N and N magnet poles attract or repel each other?',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_rocks',
    yearGroup: 'year3',
    domain: 'Earth & Chemistry',
    title: 'Rocks, Soils & Fossils',
    subtitle: 'Igneous, sedimentary, metamorphic rocks & fossil layers',
    sample: 'Why are fossils almost always found inside sedimentary rock?',
    examTags: [],
    rungs: STUDY_RUNGS
  },

  // Year 6 Units
  {
    id: 'sci_y6_circuits',
    yearGroup: 'year6',
    domain: 'Physics',
    title: 'Electricity & Circuits',
    subtitle: 'Standard circuit symbols, cell voltage, switches & brightness',
    sample: 'Adding a second bulb in a single series loop makes bulbs...',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_circulation',
    yearGroup: 'year6',
    domain: 'Biology',
    title: 'Heart & Circulatory System',
    subtitle: 'Heart, lungs, blood vessels, nutrients & pulse rate',
    sample: 'How do arteries carry blood compared with veins?',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_evolution',
    yearGroup: 'year6',
    domain: 'Biology',
    title: 'Evolution & Inheritance',
    subtitle: 'Fossil evidence, variation, inherited traits & habitat adaptation',
    sample: 'How do beak shapes help birds survive when island food changes?',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_light_enquiry',
    yearGroup: 'year6',
    domain: 'Working Scientifically',
    title: 'Light Rays & Fair Testing',
    subtitle: 'Straight light rays, periscopes & identifying IV / DV / CV variables',
    sample: 'Spot the Independent Variable (what you change) in an experiment.',
    examTags: [],
    rungs: STUDY_RUNGS
  }
];

export const SCIENCE_OBJECTIVES = [
  // Year 3
  {
    id: 'science.year3.plants_growth',
    yearGroup: 'year3',
    domain: 'Biology',
    topicId: 'sci_y3_plants',
    title: 'Y3 Plants — Flower parts, pollination & stem water transport',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year3.light_shadows',
    yearGroup: 'year3',
    domain: 'Physics',
    topicId: 'sci_y3_light',
    title: 'Y3 Light — Sources, opaque materials & how shadows change size',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year3.forces_magnets',
    yearGroup: 'year3',
    domain: 'Physics',
    topicId: 'sci_y3_forces',
    title: 'Y3 Forces — Magnetic poles, metals & friction on surfaces',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year3.rocks_fossils',
    yearGroup: 'year3',
    domain: 'Earth & Chemistry',
    topicId: 'sci_y3_rocks',
    title: 'Y3 Rocks — Igneous, sedimentary, metamorphic & fossil formation',
    tiers: [1, 2, 3],
    examTags: []
  },

  // Year 6
  {
    id: 'science.year6.electricity_circuits',
    yearGroup: 'year6',
    domain: 'Physics',
    topicId: 'sci_y6_circuits',
    title: 'Y6 Electricity — Circuit diagrams, voltage & series brightness',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year6.circulation_heart',
    yearGroup: 'year6',
    domain: 'Biology',
    topicId: 'sci_y6_circulation',
    title: 'Y6 Animals — Circulatory system, blood vessels & heart rate',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year6.evolution_adaptation',
    yearGroup: 'year6',
    domain: 'Biology',
    topicId: 'sci_y6_evolution',
    title: 'Y6 Evolution — Fossils, inherited traits & natural selection',
    tiers: [1, 2, 3],
    prerequisites: ['science.year3.rocks_fossils'],
    examTags: []
  },
  {
    id: 'science.year6.light_enquiry',
    yearGroup: 'year6',
    domain: 'Working Scientifically',
    topicId: 'sci_y6_light_enquiry',
    title: 'Y6 Light & Enquiry — Straight rays, reflection & fair-test variables',
    tiers: [1, 2, 3],
    prerequisites: ['science.year3.light_shadows'],
    examTags: []
  }
];
