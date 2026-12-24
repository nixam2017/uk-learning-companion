/**
 * UK National Curriculum Key Stage 2 English Writing Workshop Metadata (Years 3 & 6 TAF).
 */

const WRITING_RUNGS = [
  { id: 'warmup', label: 'Tools', desc: 'Spotting effective sentences & devices' },
  { id: 'core', label: 'Craft', desc: 'Selecting & improving style choices' },
  { id: 'stretch', label: 'Editor', desc: 'KS2 Greater Depth cohesion & register polish' }
];

export const WRITING_TOPICS = [
  // Year 3
  {
    id: 'writ_y3_settings',
    yearGroup: 'year3',
    domain: 'Narrative Craft',
    title: 'Story Settings, Senses & Paragraphs',
    subtitle: 'Story Mountain pacing, expanded noun phrases & 5-sense setting snapshots',
    sample: 'Show rain without repeating "it was rainy"',
    examTags: [],
    rungs: WRITING_RUNGS
  },
  {
    id: 'writ_y3_dialogue_openers',
    yearGroup: 'year3',
    domain: 'Sentence Style',
    title: 'Speech Punctuation & Sentence Openers',
    subtitle: 'Inverted commas (" "), expressive reporting clauses & ISPACE fronted adverbials',
    sample: 'Avoid repeating "said" with purposeful dialogue action',
    examTags: [],
    rungs: WRITING_RUNGS
  },
  {
    id: 'writ_y3_nonfiction',
    yearGroup: 'year3',
    domain: 'Non-Fiction Structure',
    title: 'Non-Chronological Reports & Instructions',
    subtitle: 'Headings, topic sentences, imperative verbs & crisp factual layouts',
    sample: 'Arrange an animal report cleanly around headings',
    examTags: [],
    rungs: WRITING_RUNGS
  },

  // Year 6 (DfE Writing TAF EXS & GDS)
  {
    id: 'writ_y6_atmosphere',
    yearGroup: 'year6',
    domain: 'Narrative Tension',
    title: 'Atmosphere, Pacing & "Show, Don’t Tell"',
    subtitle: 'Body-clue character feelings, dialogue advancing plot & varied pacing rhythm',
    sample: 'Upgrade "Sam was terrified" into sharp physical action',
    examTags: [],
    rungs: WRITING_RUNGS
  },
  {
    id: 'writ_y6_cohesion',
    yearGroup: 'year6',
    domain: 'Text Cohesion',
    title: 'Paragraph Cohesion & Register Shift',
    subtitle: 'Cohesive conjunctions, pronouns, formal persuasion & modal/passive control',
    sample: 'Link contrasting evidence smoothly across paragraphs',
    examTags: [],
    rungs: WRITING_RUNGS
  },
  {
    id: 'writ_y6_punctuation',
    yearGroup: 'year6',
    domain: 'Precision Editing',
    title: 'Greater-Depth Punctuation & Editing',
    subtitle: 'Semi-colons, colons, dashes, hyphens & spotting weak word clutter cleanly',
    sample: 'Use a semi-colon to join two closely linked thoughts',
    examTags: [],
    rungs: WRITING_RUNGS
  }
];

export const WRITING_OBJECTIVES = [
  {
    id: 'writing.year3.settings_paragraphs',
    yearGroup: 'year3',
    domain: 'Narrative Craft',
    topicId: 'writ_y3_settings',
    title: 'KS2 Writing Y3 — Setting description, expanded nouns & paragraphs',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'writing.year3.dialogue_openers',
    yearGroup: 'year3',
    domain: 'Sentence Style',
    topicId: 'writ_y3_dialogue_openers',
    title: 'KS2 Writing Y3 — Speech inverted commas & ISPACE fronted adverbials',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'writing.year3.nonfiction_reports',
    yearGroup: 'year3',
    domain: 'Non-Fiction Structure',
    topicId: 'writ_y3_nonfiction',
    title: 'KS2 Writing Y3 — Structuring factual reports & clear instructions',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'writing.year6.atmosphere_show',
    yearGroup: 'year6',
    domain: 'Narrative Tension',
    topicId: 'writ_y6_atmosphere',
    title: 'KS2 Writing Y6 — Show-Don’t-Tell atmosphere, pacing & dialogue craft',
    tiers: [1, 2, 3],
    prerequisites: ['writing.year3.settings_paragraphs'],
    examTags: []
  },
  {
    id: 'writing.year6.cohesion_register',
    yearGroup: 'year6',
    domain: 'Text Cohesion',
    topicId: 'writ_y6_cohesion',
    title: 'KS2 Writing Y6 — Cohesive links, formal register & passive/modal control',
    tiers: [1, 2, 3],
    prerequisites: ['writing.year3.nonfiction_reports'],
    examTags: []
  },
  {
    id: 'writing.year6.precision_editing',
    yearGroup: 'year6',
    domain: 'Precision Editing',
    topicId: 'writ_y6_punctuation',
    title: 'KS2 Writing Y6 — Colons, semi-colons, dashes, hyphens & GDS polish',
    tiers: [1, 2, 3],
    prerequisites: ['writing.year3.dialogue_openers'],
    examTags: []
  }
];
