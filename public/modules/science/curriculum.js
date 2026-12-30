/**
 * UK National Curriculum Primary Science Curriculum Metadata (Complete Year 3 & Year 6 DfE Statutory Coverage).
 */

const STUDY_RUNGS = [
  { id: 'warmup', label: 'Recall', desc: 'Key science facts & vocabulary' },
  { id: 'core', label: 'Apply', desc: 'Explain what happens & why' },
  { id: 'stretch', label: 'Enquire', desc: 'Fair testing & scientific reasoning' }
];

export const SCIENCE_TOPICS = [
  // Year 3 (All 5 DfE Statutory Topics)
  {
    id: 'sci_y3_plants',
    yearGroup: 'year3',
    domain: 'Biology',
    title: 'Plants & Water Transport',
    subtitle: 'Roots, xylem stem vessels, leaves, pollination & seed dispersal',
    sample: 'How water travels upward to flower petals',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_animals',
    yearGroup: 'year3',
    domain: 'Biology',
    title: 'Animals, Nutrition & Skeletons',
    subtitle: 'Balanced food groups, protective skeletons & paired muscle movement',
    sample: 'How ribs, skulls & biceps/triceps pairs work',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_rocks',
    yearGroup: 'year3',
    domain: 'Earth & Chemistry',
    title: 'Rocks, Soils & Fossils',
    subtitle: 'Igneous, sedimentary & metamorphic rocks, soil layers & fossilisation',
    sample: 'Why fossils preserve inside sedimentary strata',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_light',
    yearGroup: 'year3',
    domain: 'Physics',
    title: 'Light & Shadows',
    subtitle: 'Light sources vs reflectors, eye safety & changing shadow sizes',
    sample: 'Why shadows enlarge closer to a torch',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y3_forces',
    yearGroup: 'year3',
    domain: 'Physics',
    title: 'Forces & Magnets',
    subtitle: 'Surface friction, non-contact magnetic poles & magnetic metals',
    sample: 'Why like poles repel and opposite poles attract',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y4_states',
    yearGroup: 'year3',
    domain: 'Y4/Y5 Bridge',
    title: 'States of Matter & Water Cycle (Y4 Bridge)',
    subtitle: 'Solids, liquids, gases, 0°C/100°C, evaporation & condensation',
    sample: 'Why puddles vanish without disappearing forever',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y4_sound',
    yearGroup: 'year3',
    domain: 'Y4/Y5 Bridge',
    title: 'Sound, Pitch & Vibrations (Y4 Bridge)',
    subtitle: 'Vibrations, volume vs pitch, distance fading & soundproofing',
    sample: 'Why tighter strings vibrate faster for higher pitch',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y4_digestion',
    yearGroup: 'year3',
    domain: 'Y4/Y5 Bridge',
    title: 'Digestion, Teeth & Food Chains (Y4 Bridge)',
    subtitle: 'Mouth to large intestine, incisors/canines/molars & energy arrows',
    sample: 'Grass → Rabbit → Fox shows flow of energy',
    examTags: [],
    rungs: STUDY_RUNGS
  },

  // Year 6 (All 5 DfE Statutory Topics + Working Scientifically)
  {
    id: 'sci_y6_classification',
    yearGroup: 'year6',
    domain: 'Biology',
    title: 'Living Things & Classification',
    subtitle: 'Carl Linnaeus taxonomy, vertebrate groups & helpful/harmful microbes',
    sample: 'Classifying plants, microbes & cold-blooded vertebrates',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_circulation',
    yearGroup: 'year6',
    domain: 'Biology',
    title: 'Heart & Circulatory System',
    subtitle: 'Double pump circulation, blood vessels, nutrients & healthy lifestyles',
    sample: 'How arteries, veins & capillaries nourish muscles',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_evolution',
    yearGroup: 'year6',
    domain: 'Biology',
    title: 'Evolution & Inheritance',
    subtitle: 'Fossil evidence, sibling variation, adaptations & natural selection',
    sample: 'Why inherited beaks & camouflage shift species over eras',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_light_enquiry',
    yearGroup: 'year6',
    domain: 'Working Scientifically',
    title: 'Light Rays & Fair Testing',
    subtitle: 'Straight rays, periscopes, ray arrows & IV/DV/Control variables',
    sample: 'Tracing light rays & designing reliable fair experiments',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y6_circuits',
    yearGroup: 'year6',
    domain: 'Physics',
    title: 'Electricity & Circuits',
    subtitle: 'Standard circuit symbols, cell voltage, switches & series brightness',
    sample: 'Predicting brightness with extra cells vs extra bulbs',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y5_materials',
    yearGroup: 'year6',
    domain: 'Y4/Y5 Bridge',
    title: 'Materials & Changes (Y5 Bridge)',
    subtitle: 'Solubility, separating mixtures & reversible vs irreversible change',
    sample: 'Filter sand, then evaporate water to recover salt',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y5_space',
    yearGroup: 'year6',
    domain: 'Y4/Y5 Bridge',
    title: 'Earth, Space & Orbits (Y5 Bridge)',
    subtitle: 'Day/night 24h spin, 365¼d orbit, leap years & Moon phases',
    sample: 'Why shadows shorten near midday',
    examTags: [],
    rungs: STUDY_RUNGS
  },
  {
    id: 'sci_y5_forces_machines',
    yearGroup: 'year6',
    domain: 'Y4/Y5 Bridge',
    title: 'Forces, Drag & Simple Machines (Y5 Bridge)',
    subtitle: 'Gravity (N), balanced forces, streamlining, levers, pulleys & gears',
    sample: 'How a fulcrum lets smaller effort lift heavy loads',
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
    id: 'science.year3.animals_skeletons',
    yearGroup: 'year3',
    domain: 'Biology',
    topicId: 'sci_y3_animals',
    title: 'Y3 Animals & Humans — Balanced nutrition, skeletons & antagonistic muscles',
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

  // Year 6
  {
    id: 'science.year6.classification_habitats',
    yearGroup: 'year6',
    domain: 'Biology',
    topicId: 'sci_y6_classification',
    title: 'Y6 Classification — Linnaeus kingdoms, vertebrates & microorganisms',
    tiers: [1, 2, 3],
    prerequisites: ['science.year3.animals_skeletons'],
    examTags: []
  },
  {
    id: 'science.year6.circulation_heart',
    yearGroup: 'year6',
    domain: 'Biology',
    topicId: 'sci_y6_circulation',
    title: 'Y6 Animals — Circulatory system, blood vessels & heart rate',
    tiers: [1, 2, 3],
    prerequisites: ['science.year3.animals_skeletons'],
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
  },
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
    id: 'science.year3.bridge_states',
    yearGroup: 'year3',
    domain: 'Y4/Y5 Bridge',
    topicId: 'sci_y4_states',
    title: 'Y4 Bridge — States of matter, melting/boiling & water cycle',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year3.bridge_sound',
    yearGroup: 'year3',
    domain: 'Y4/Y5 Bridge',
    topicId: 'sci_y4_sound',
    title: 'Y4 Bridge — Sound vibrations, pitch, volume & insulation',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year3.bridge_digestion',
    yearGroup: 'year3',
    domain: 'Y4/Y5 Bridge',
    topicId: 'sci_y4_digestion',
    title: 'Y4 Bridge — Digestive system, human teeth & food chains',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year6.bridge_materials',
    yearGroup: 'year6',
    domain: 'Y4/Y5 Bridge',
    topicId: 'sci_y5_materials',
    title: 'Y5 Bridge — Properties, separating & reversible/irreversible changes',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year6.bridge_space',
    yearGroup: 'year6',
    domain: 'Y4/Y5 Bridge',
    topicId: 'sci_y5_space',
    title: 'Y5 Bridge — Earth spin, solar orbits & Moon phases',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'science.year6.bridge_forces_machines',
    yearGroup: 'year6',
    domain: 'Y4/Y5 Bridge',
    topicId: 'sci_y5_forces_machines',
    title: 'Y5 Bridge — Gravity, drag, friction & levers/pulleys/gears',
    tiers: [1, 2, 3],
    examTags: []
  }
];
