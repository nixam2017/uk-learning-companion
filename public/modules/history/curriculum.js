/**
 * UK National Curriculum Key Stage 2 History Metadata (Years 3 & 6).
 */

const HISTORY_RUNGS = [
  { id: 'warmup', label: 'Recall', desc: 'Timeline, people & key historical terms' },
  { id: 'core', label: 'Apply', desc: 'Explain causes, change & impact' },
  { id: 'stretch', label: 'Source', desc: 'Primary evidence & historical reasoning' }
];

export const HISTORY_TOPICS = [
  // Year 3 (Lower KS2 British Chronology)
  {
    id: 'hist_y3_prehistory',
    yearGroup: 'year3',
    domain: 'British Prehistory',
    title: 'Stone Age to Iron Age',
    subtitle: 'Hunter-gatherers, Skara Brae farmers, Bronze smelting & Celtic hillforts',
    sample: 'How farming changed Britain forever at Skara Brae',
    examTags: [],
    rungs: HISTORY_RUNGS
  },
  {
    id: 'hist_y3_romans',
    yearGroup: 'year3',
    domain: 'Roman Britain',
    title: 'Roman Empire & Impact',
    subtitle: 'Claudius’s invasion, Boudica’s rebellion, Hadrian’s Wall & towns',
    sample: 'Why Roman roads, baths, and Latin transformed Britain',
    examTags: [],
    rungs: HISTORY_RUNGS
  },
  {
    id: 'hist_y3_saxons_vikings',
    yearGroup: 'year3',
    domain: 'Early Medieval',
    title: 'Anglo-Saxons & Vikings',
    subtitle: 'Sutton Hoo, Saxon kingdoms, Danelaw, Lindisfarne & Alfred the Great',
    sample: 'How Alfred defended Wessex and agreed the Danelaw border',
    examTags: [],
    rungs: HISTORY_RUNGS
  },

  // Year 6 (Upper KS2 Civilisations & Britain Beyond 1066)
  {
    id: 'hist_y6_greece',
    yearGroup: 'year6',
    domain: 'Ancient Europe',
    title: 'Ancient Greece & Legacy',
    subtitle: 'Athens vs Sparta, invention of democracy, Olympic Games & science',
    sample: 'How Athenian assemblies shaped modern democracy',
    examTags: [],
    rungs: HISTORY_RUNGS
  },
  {
    id: 'hist_y6_ancient_worlds',
    yearGroup: 'year6',
    domain: 'Ancient Civilisations',
    title: 'Ancient Egypt & the Maya',
    subtitle: 'Nile farming & pyramids vs Maya jungle city-states, astronomy & cacao',
    sample: 'Comparing River Nile harvests with Maya stepped pyramids',
    examTags: [],
    rungs: HISTORY_RUNGS
  },
  {
    id: 'hist_y6_ww2_britain',
    yearGroup: 'year6',
    domain: 'Britain Beyond 1066',
    title: 'WWII & the British Home Front',
    subtitle: 'The Blitz, child evacuation, rationing, Battle of Britain & Bletchley Park',
    sample: 'Why "Dig for Victory" and evacuation protected cities',
    examTags: [],
    rungs: HISTORY_RUNGS
  }
];

export const HISTORY_OBJECTIVES = [
  {
    id: 'history.year3.prehistory',
    yearGroup: 'year3',
    domain: 'British Prehistory',
    topicId: 'hist_y3_prehistory',
    title: 'KS2 Prehistory — Stone, Bronze & Iron Age Britain',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'history.year3.romans',
    yearGroup: 'year3',
    domain: 'Roman Britain',
    topicId: 'hist_y3_romans',
    title: 'KS2 Roman Britain — Conquest, Boudica, roads & Romanisation',
    tiers: [1, 2, 3],
    prerequisites: ['history.year3.prehistory'],
    examTags: []
  },
  {
    id: 'history.year3.saxons_vikings',
    yearGroup: 'year3',
    domain: 'Early Medieval',
    topicId: 'hist_y3_saxons_vikings',
    title: 'KS2 Early Medieval — Anglo-Saxons, Vikings & struggle for England',
    tiers: [1, 2, 3],
    prerequisites: ['history.year3.romans'],
    examTags: []
  },
  {
    id: 'history.year6.ancient_greece',
    yearGroup: 'year6',
    domain: 'Ancient Europe',
    topicId: 'hist_y6_greece',
    title: 'KS2 Ancient Greece — City-states, democracy & Olympic legacy',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'history.year6.ancient_egypt_maya',
    yearGroup: 'year6',
    domain: 'Ancient Civilisations',
    topicId: 'hist_y6_ancient_worlds',
    title: 'KS2 Contrasting Civilisations — Ancient Egypt & Maya AD 900',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'history.year6.ww2_homefront',
    yearGroup: 'year6',
    domain: 'Britain Beyond 1066',
    topicId: 'hist_y6_ww2_britain',
    title: 'KS2 Britain Beyond 1066 — WWII Battle of Britain, Blitz & Home Front',
    tiers: [1, 2, 3],
    examTags: []
  }
];
