/**
 * UK National Curriculum Key Stage 2 Computing Metadata (Years 3 & 6).
 */

const COMP_RUNGS = [
  { id: 'warmup', label: 'Recall', desc: 'Core concepts & computing terms' },
  { id: 'core', label: 'Trace', desc: 'Predict program output & network behaviour' },
  { id: 'stretch', label: 'Debug', desc: 'Find logic bugs, efficiency & e-safety judgements' }
];

export const COMPUTING_TOPICS = [
  // Year 3
  {
    id: 'comp_y3_algorithms',
    yearGroup: 'year3',
    domain: 'Computer Science',
    title: 'Algorithms, Sequence & Debugging',
    subtitle: 'Decomposition, clear step order & spotting logic bugs early',
    sample: 'Why exact instruction order changes sprite paths',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y3_loops',
    yearGroup: 'year3',
    domain: 'Computer Science',
    title: 'Repetition & Loops in Code',
    subtitle: 'Count-controlled repeat blocks & shrinking bloated code cleanly',
    sample: 'Turning 8 repetitive draw blocks into one Repeat 4 loop',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y3_systems_safety',
    yearGroup: 'year3',
    domain: 'IT & Digital Safety',
    title: 'Hardware, Networks & Staying Safe',
    subtitle: 'Inputs vs outputs, school Wi-Fi switches & reporting worries safely',
    sample: 'Classifying touchscreens, printers & trustworthy adults',
    examTags: [],
    rungs: COMP_RUNGS
  },

  // Year 6
  {
    id: 'comp_y6_selection_vars',
    yearGroup: 'year6',
    domain: 'Computer Science',
    title: 'Selection (If/Else) & Variables',
    subtitle: 'Branching conditions, game score variables & state updates',
    sample: 'Trace live score after hitting an If/Else hazard',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y6_internet_search',
    yearGroup: 'year6',
    domain: 'Information Technology',
    title: 'Internet Packets & Search Ranking',
    subtitle: 'Internet vs World Wide Web, packet switching & web crawlers/ranking',
    sample: 'How web indexes differ from sponsored top ads',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y6_citizenship',
    yearGroup: 'year6',
    domain: 'Digital Literacy',
    title: 'Digital Privacy, Scams & Fact-Checking',
    subtitle: 'Strong passphrases, phishing alerts, copyright & verifying news sources',
    sample: 'Spot misleading clickbait & phishing traps cleanly',
    examTags: [],
    rungs: COMP_RUNGS
  }
];

export const COMPUTING_OBJECTIVES = [
  {
    id: 'computing.year3.algorithms',
    yearGroup: 'year3',
    domain: 'Computer Science',
    topicId: 'comp_y3_algorithms',
    title: 'KS2 CS — Algorithms, decomposition, sequence & debugging',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'computing.year3.loops',
    yearGroup: 'year3',
    domain: 'Computer Science',
    topicId: 'comp_y3_loops',
    title: 'KS2 CS — Repetition loops & efficient pattern spotting',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.algorithms'],
    examTags: []
  },
  {
    id: 'computing.year3.systems_safety',
    yearGroup: 'year3',
    domain: 'IT & Digital Safety',
    topicId: 'comp_y3_systems_safety',
    title: 'KS2 IT & Safety — Inputs/outputs, networks & e-safety reporting',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'computing.year6.selection_vars',
    yearGroup: 'year6',
    domain: 'Computer Science',
    topicId: 'comp_y6_selection_vars',
    title: 'KS2 CS — Selection conditions (If/Else), variables & debugging',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.loops'],
    examTags: []
  },
  {
    id: 'computing.year6.internet_search',
    yearGroup: 'year6',
    domain: 'Information Technology',
    topicId: 'comp_y6_internet_search',
    title: 'KS2 IT — Packets, Internet vs Web & search result ranking',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.systems_safety'],
    examTags: []
  },
  {
    id: 'computing.year6.digital_literacy',
    yearGroup: 'year6',
    domain: 'Digital Literacy',
    topicId: 'comp_y6_citizenship',
    title: 'KS2 Literacy — Strong privacy, phishing detection & critical checking',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.systems_safety'],
    examTags: []
  }
];
