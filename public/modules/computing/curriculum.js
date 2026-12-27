/**
 * UK National Curriculum Key Stage 2 Computing Metadata (Years 3 & 6).
 * Year 3 follows a playful Barefoot Unplugged -> NCCE Teach Computing -> Code.org sequence
 * (Everyday Tech & Inputs -> Step Orders -> Events & Animation -> Patterns & Loops -> Wi-Fi & Safety).
 * Year 6 provides matching upper-KS2 parity & extension across Data/Bits, Game Logic, Complex Debugging, Networks & Citizenship.
 */

const COMP_RUNGS = [
  { id: 'warmup', label: 'Easy', desc: 'Friendly basics & core ideas' },
  { id: 'core', label: 'Medium', desc: 'Trace steps & apply patterns' },
  { id: 'stretch', label: 'Challenge', desc: 'Spot bugs, reason & design solutions' }
];

export const COMPUTING_TOPICS = [
  // Year 3 — 5 Sequenced Beginner-Friendly Units
  {
    id: 'comp_y3_digital_devices',
    yearGroup: 'year3',
    domain: 'Computing Systems',
    title: '1. Inside Tech: Computers, Inputs & Outputs',
    subtitle: 'Spot hidden computers in everyday life, Inputs -> Brain -> Outputs & yes/no sorting trees',
    sample: 'How a crossing button lights the green pedestrian signal',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y3_algorithms',
    yearGroup: 'year3',
    domain: 'Computer Science',
    title: '2. Robot Recipes: Step-by-Step Sequences',
    subtitle: 'Playful unplugged robot orders, treasure-map mazes & splitting big jobs into small pieces',
    sample: 'Guide Pip the Bee-Bot around the garden using exact step order',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y3_events_animation',
    yearGroup: 'year3',
    domain: 'Programming & Media',
    title: '3. Make Things Happen! Events & Animation',
    subtitle: 'Scratch triggers (When Clicked / Space Pressed) & stop-frame flipbook motion',
    sample: 'Make a cartoon rocket blast off cleanly when Space is pressed',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y3_loops',
    yearGroup: 'year3',
    domain: 'Computer Science',
    title: '4. Pattern Magic: Repeat Loops & Spot the Bug',
    subtitle: 'Shrink clapping dances and shapes with Repeat blocks, then solve gentle maze bugs',
    sample: 'Turn 8 repeated dance blocks into one tidy Repeat 4 loop',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y3_systems_safety',
    yearGroup: 'year3',
    domain: 'Networks & E-Safety',
    title: '5. Wi-Fi Connections & Staying Safe Online',
    subtitle: 'How school tablets send work to printers plus kindness, privacy & trusted adults',
    sample: 'Know when to keep info private and tell a grown-up straight away',
    examTags: [],
    rungs: COMP_RUNGS
  },

  // Year 6 — 5 Upper-KS2 Parity & Extension Units
  {
    id: 'comp_y6_data_systems',
    yearGroup: 'year6',
    domain: 'Data & Digital Systems',
    title: '1. Bits, Pixel Art, Sensors & Spreadsheets',
    subtitle: 'Binary 1/0 switches, grid bitmap pictures, Micro:bit sensors & spreadsheet sums',
    sample: 'Decode a 5×5 black-and-white smiley pixel pattern from 0s and 1s',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y6_selection_vars',
    yearGroup: 'year6',
    domain: 'Computer Science',
    title: '2. Game Logic: Selection (If / Else) & Variables',
    subtitle: 'Branching quiz & game conditions, score/lives variables & live state updates',
    sample: 'Trace live score and lives cleanly across an If / Else hazard',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y6_debugging_logic',
    yearGroup: 'year6',
    domain: 'Computer Science',
    title: '3. Logical Reasoning, Efficiency & Complex Bugs',
    subtitle: 'Debug off-by-one loops, polygon turns, infinite loops & Forever-If collision traps',
    sample: 'Spot why a coin score jumps +30 on a single frame without cooldown',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y6_internet_search',
    yearGroup: 'year6',
    domain: 'Information Technology',
    title: '4. Internet Packets & Search Engine Ranking',
    subtitle: 'Internet hardware vs World Wide Web, packet switching & web crawlers/ads',
    sample: 'Distinguish organic indexed links from paid Sponsored results',
    examTags: [],
    rungs: COMP_RUNGS
  },
  {
    id: 'comp_y6_citizenship',
    yearGroup: 'year6',
    domain: 'Digital Literacy',
    title: '5. Digital Privacy, Phishing & Fact-Checking',
    subtitle: 'Strong passphrases, spotting phishing links, copyright & verifying news bias',
    sample: 'Check shocking headlines across independent reliable sources',
    examTags: [],
    rungs: COMP_RUNGS
  }
];

export const COMPUTING_OBJECTIVES = [
  {
    id: 'computing.year3.digital_devices',
    yearGroup: 'year3',
    domain: 'Computing Systems',
    topicId: 'comp_y3_digital_devices',
    title: 'KS2 CS/Data — Digital devices, Inputs -> Process -> Outputs & branching sorting',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'computing.year3.algorithms',
    yearGroup: 'year3',
    domain: 'Computer Science',
    topicId: 'comp_y3_algorithms',
    title: 'KS2 CS — Step-by-step sequence algorithms & simple task splitting',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.digital_devices'],
    examTags: []
  },
  {
    id: 'computing.year3.events_animation',
    yearGroup: 'year3',
    domain: 'Programming & Media',
    topicId: 'comp_y3_events_animation',
    title: 'KS2 CS/Media — Event triggers in Scratch & stop-frame movement basics',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.algorithms'],
    examTags: []
  },
  {
    id: 'computing.year3.loops',
    yearGroup: 'year3',
    domain: 'Computer Science',
    topicId: 'comp_y3_loops',
    title: 'KS2 CS — Pattern repetition loops & gentle beginner debugging',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.events_animation'],
    examTags: []
  },
  {
    id: 'computing.year3.systems_safety',
    yearGroup: 'year3',
    domain: 'Networks & E-Safety',
    topicId: 'comp_y3_systems_safety',
    title: 'KS2 IT & Safety — School Wi-Fi network paths & safe reporting',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.digital_devices'],
    examTags: []
  },

  // Year 6
  {
    id: 'computing.year6.data_systems',
    yearGroup: 'year6',
    domain: 'Data & Digital Systems',
    topicId: 'comp_y6_data_systems',
    title: 'KS2 Systems/Data — Binary switches, bitmap pixels, sensors & spreadsheet formulas',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.digital_devices'],
    examTags: []
  },
  {
    id: 'computing.year6.selection_vars',
    yearGroup: 'year6',
    domain: 'Computer Science',
    topicId: 'comp_y6_selection_vars',
    title: 'KS2 CS — Selection conditions (If/Else) & dynamic game variables',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year3.loops'],
    examTags: []
  },
  {
    id: 'computing.year6.debugging_logic',
    yearGroup: 'year6',
    domain: 'Computer Science',
    topicId: 'comp_y6_debugging_logic',
    title: 'KS2 CS — Logical reasoning, polygon angles, off-by-one & multi-step debugging',
    tiers: [1, 2, 3],
    prerequisites: ['computing.year6.selection_vars'],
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
