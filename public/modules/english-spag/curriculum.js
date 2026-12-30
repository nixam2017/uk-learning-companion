/**
 * UK National Curriculum KS2 English Grammar, Punctuation & Spelling (SPaG / GPS) taxonomy.
 */

export const SPAG_TOPICS = [
  // Year 3
  {
    id: 'spag_y3_word_classes',
    yearGroup: 'year3',
    domain: 'Grammar',
    title: 'Word Classes & Determiners',
    subtitle: 'Nouns, verbs, adjectives, adverbs, prepositions & a/an',
    sample: 'an honest owl',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'a vs an & core word classes' },
      { id: 'core', label: 'Core', desc: 'Tap adjectives, adverbs & prepositions' },
      { id: 'stretch', label: 'Stretch', desc: 'Prepositional phrases & tricky determiners' }
    ]
  },
  {
    id: 'spag_y3_clauses_tense',
    yearGroup: 'year3',
    domain: 'Grammar',
    title: 'Conjunctions & Present Perfect',
    subtitle: 'Subordinating conjunctions & has/have verb forms',
    sample: 'although · has written',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Pick the right conjunction' },
      { id: 'core', label: 'Core', desc: 'Identify conjunctions & clauses' },
      { id: 'stretch', label: 'Stretch', desc: 'Present perfect vs simple past' }
    ]
  },
  {
    id: 'spag_y3_punctuation',
    yearGroup: 'year3',
    domain: 'Punctuation',
    title: 'Direct Speech & Apostrophes',
    subtitle: 'Inverted commas & apostrophes for omission/possession',
    sample: '“Wait!” called Sam.',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Contraction apostrophes' },
      { id: 'core', label: 'Core', desc: 'Punctuating direct speech' },
      { id: 'stretch', label: 'Stretch', desc: 'Singular possession vs plural -s' }
    ]
  },
  {
    id: 'spag_y3_spelling_bridge',
    yearGroup: 'year3',
    domain: 'Spelling',
    title: 'KS1 Bridge & Tricky Exception Words',
    subtitle: 'because, friend, beautiful, could/should/would & key digraphs',
    sample: 'because · friend · could',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Choose the right spelling' },
      { id: 'core', label: 'Core', desc: 'Fill in missing letters & spot typos' },
      { id: 'stretch', label: 'Stretch', desc: 'Read-out dictation typing' }
    ]
  },
  {
    id: 'spag_y3_spelling',
    yearGroup: 'year3',
    domain: 'Spelling',
    title: 'Prefixes, Families & Y3/4 List',
    subtitle: 'un-/dis-/mis-/il-/im-/ir-, -ous/-ly & complete DfE Y3/4 list',
    sample: 'disappear · separate',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Prefixes & Y3/4 cloze options' },
      { id: 'core', label: 'Core', desc: 'Missing letters, proofreading & word families' },
      { id: 'stretch', label: 'Stretch', desc: 'DfE Y3/4 dictation test' }
    ]
  },
  {
    id: 'spag_y3_sentences_morph',
    yearGroup: 'year3',
    domain: 'Grammar',
    title: 'Sentence Types & Irregulars',
    subtitle: 'Statements, questions, commands, exclamations & irregular verbs/plurals',
    sample: 'What a day! · mice · taught',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Spot statement, question & command' },
      { id: 'core', label: 'Core', desc: 'Exclamations & irregular plurals' },
      { id: 'stretch', label: 'Stretch', desc: 'Irregular past-tense verbs' }
    ]
  },
  {
    id: 'spag_y3_bridge_y45',
    yearGroup: 'year3',
    domain: 'Grammar',
    title: 'Y4/Y5 Stretch Bridge (Fronted Adverbials)',
    subtitle: 'Fronted adverbial commas, plural possession & Standard English',
    sample: 'Suddenly, · girls’ boots',
    examTags: ['uk-nc-year3'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Fronted adverbial commas' },
      { id: 'core', label: 'Core', desc: 'Plural possession (-s’ vs ’s)' },
      { id: 'stretch', label: 'Stretch', desc: 'Standard English verb forms' }
    ]
  },

  // Year 6 SATs GPS
  {
    id: 'spag_y6_word_classes',
    yearGroup: 'year6',
    paper: 'Paper 1: Grammar & Punctuation',
    domain: 'Grammar',
    title: 'Modals, Pronouns & Word Roles',
    subtitle: 'Modal verbs, relative pronouns & noun/verb context shifts',
    sample: 'might · whose · race',
    examTags: ['ks2-sats-gps-p1'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Spot modal verbs & determiners' },
      { id: 'core', label: 'Core', desc: 'Relative & possessive pronouns' },
      { id: 'stretch', label: 'Stretch', desc: 'Same word as noun vs verb' }
    ]
  },
  {
    id: 'spag_y6_clauses_voice',
    yearGroup: 'year6',
    paper: 'Paper 1: Grammar & Punctuation',
    domain: 'Grammar',
    title: 'Clauses, Passive & Subjunctive',
    subtitle: 'Relative clauses, passive voice & formal subjunctive mood',
    sample: 'was built · were I...',
    examTags: ['ks2-sats-gps-p1'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Main vs subordinate clauses' },
      { id: 'core', label: 'Core', desc: 'Relative clauses & active/passive' },
      { id: 'stretch', label: 'Stretch', desc: 'Formal subjunctive & agentless passive' }
    ]
  },
  {
    id: 'spag_y6_punctuation',
    yearGroup: 'year6',
    paper: 'Paper 1: Grammar & Punctuation',
    domain: 'Punctuation',
    title: 'Colons, Semi-Colons & Hyphens',
    subtitle: 'Clause boundaries, parenthesis & hyphens to avoid ambiguity',
    sample: 'man-eating shark',
    examTags: ['ks2-sats-gps-p1'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Dashes & brackets for parenthesis' },
      { id: 'core', label: 'Core', desc: 'Colons & semi-colons accurately' },
      { id: 'stretch', label: 'Stretch', desc: 'Hyphens & plural possessive apostrophes' }
    ]
  },
  {
    id: 'spag_y6_spelling',
    yearGroup: 'year6',
    paper: 'Paper 2: Spelling',
    domain: 'Spelling',
    title: 'KS2 Suffixes & Full Y5/6 List',
    subtitle: '-cial/-tial, -ible/-able, silent letters & complete DfE Y5/6 list',
    sample: 'accommodate · necessary',
    examTags: ['ks2-sats-gps-p2'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: '4-option cloze recognition' },
      { id: 'core', label: 'Core', desc: 'Missing letters & spot the misspelling' },
      { id: 'stretch', label: 'Stretch', desc: 'DfE Y5/6 SATs Paper 2 dictation' }
    ]
  },
  {
    id: 'spag_y6_spelling_homophones',
    yearGroup: 'year6',
    paper: 'Paper 2: Spelling',
    domain: 'Spelling',
    title: 'Homophones & Near-Homophones',
    subtitle: 'practise/practice, their/there/they’re, affect/effect & more',
    sample: 'practise · stationery',
    examTags: ['ks2-sats-gps-p2'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Choose the right homophone' },
      { id: 'core', label: 'Core', desc: 'Homophone missing-letter clues' },
      { id: 'stretch', label: 'Stretch', desc: 'Context dictation typing' }
    ]
  },
  {
    id: 'spag_y6_vocab_roots',
    yearGroup: 'year6',
    paper: 'Paper 1: Grammar & Punctuation',
    domain: 'Grammar',
    title: 'Synonyms, Antonyms & Roots',
    subtitle: 'Precise vocabulary shades plus Greek & Latin word roots',
    sample: 'tranquil · aqua · chron',
    examTags: ['ks2-sats-gps-p1'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Match synonyms in context' },
      { id: 'core', label: 'Core', desc: 'Antonyms & Greek/Latin roots' },
      { id: 'stretch', label: 'Stretch', desc: 'Mixed vocabulary precision' }
    ]
  },
  {
    id: 'spag_y6_sats_style',
    yearGroup: 'year6',
    paper: 'Paper 1: Grammar & Punctuation',
    domain: 'Grammar',
    title: 'Subject/Object, Register & Cohesion',
    subtitle: 'Subject vs object, formal tags, bullets, ellipsis & cohesive links',
    sample: 'doesn’t she? · However,',
    examTags: ['ks2-sats-gps-p1'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Subject vs object roles' },
      { id: 'core', label: 'Core', desc: 'Formal register, tags & bullets' },
      { id: 'stretch', label: 'Stretch', desc: 'Cohesive adverbials & ellipsis' }
    ]
  },
  {
    id: 'spag_y6_bridge_y45',
    yearGroup: 'year6',
    paper: 'Paper 1: Grammar & Punctuation',
    domain: 'Grammar',
    title: 'Y4/Y5 Gap-Fill Bridge (Adverbials & Plurals)',
    subtitle: 'Fronted adverbial commas, plural possession & was/were checks',
    sample: 'Moments later, · children’s',
    examTags: ['ks2-sats-gps-p1'],
    rungs: [
      { id: 'warmup', label: 'Warm-up', desc: 'Fronted adverbial commas' },
      { id: 'core', label: 'Core', desc: 'Plural possession (-s’ vs ’s)' },
      { id: 'stretch', label: 'Stretch', desc: 'Standard English verb forms' }
    ]
  }
];

export const SPAG_OBJECTIVES = [
  // Year 3
  {
    id: 'spag.year3.grammar.word_classes',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_word_classes',
    title: 'Identify nouns, verbs, adjectives and adverbs in sentences',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.grammar.determiners_a_an',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_word_classes',
    title: 'Use a or an accurately according to initial vowel sound',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.grammar.prepositions',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_word_classes',
    title: 'Identify prepositions expressing time, place and cause',
    prerequisites: ['spag.year3.grammar.word_classes'],
    tiers: [2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.clauses.conjunctions',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_clauses_tense',
    title: 'Use and identify coordinating and subordinating conjunctions',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.tense.present_perfect',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_clauses_tense',
    title: 'Distinguish present perfect form (has/have + participle) from simple past',
    prerequisites: ['spag.year3.grammar.word_classes'],
    tiers: [2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.punctuation.speech_marks',
    yearGroup: 'year3',
    domain: 'Punctuation',
    topicId: 'spag_y3_punctuation',
    title: 'Punctuate direct speech accurately with inverted commas',
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.punctuation.apostrophes',
    yearGroup: 'year3',
    domain: 'Punctuation',
    topicId: 'spag_y3_punctuation',
    title: 'Use apostrophes for contraction and singular possession',
    tiers: [1, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.spelling.ks1_bridge',
    yearGroup: 'year3',
    domain: 'Spelling',
    topicId: 'spag_y3_spelling_bridge',
    title: 'Spell key KS1 common exception & phonics bridge words accurately',
    tiers: [1, 2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.spelling.prefixes',
    yearGroup: 'year3',
    domain: 'Spelling',
    topicId: 'spag_y3_spelling',
    title: 'Form new words using prefixes (un-, dis-, mis-, re-)',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.spelling.word_families',
    yearGroup: 'year3',
    domain: 'Spelling',
    topicId: 'spag_y3_spelling',
    title: 'Recognise word families and apply -ly/-ous/-ation suffixes',
    prerequisites: ['spag.year3.spelling.prefixes'],
    tiers: [2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.spelling.statutory_y34',
    yearGroup: 'year3',
    domain: 'Spelling',
    topicId: 'spag_y3_spelling',
    title: 'Spell words from the DfE Year 3/4 statutory word list',
    tiers: [1, 2, 3],
    examTags: ['uk-nc-year3']
  },

  // Year 6 SATs GPS
  {
    id: 'spag.year6.grammar.modal_determiners',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_word_classes',
    title: 'Identify modal verbs and determiners showing certainty or quantity',
    prerequisites: ['spag.year3.grammar.determiners_a_an'],
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.grammar.contextual_word_class',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_word_classes',
    title: 'Determine whether a word acts as a noun, verb or adjective in context',
    prerequisites: ['spag.year3.grammar.word_classes'],
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.clauses.relative_subordinate',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_clauses_voice',
    title: 'Identify relative clauses, main clauses and subordinate clauses',
    prerequisites: ['spag.year3.clauses.conjunctions'],
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.grammar.passive_subjunctive',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_clauses_voice',
    title: 'Recognise active/passive voice and formal subjunctive verb forms',
    prerequisites: ['spag.year3.tense.present_perfect'],
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.punctuation.colons_semicolons',
    yearGroup: 'year6',
    domain: 'Punctuation',
    topicId: 'spag_y6_punctuation',
    title: 'Use colons, semi-colons and dashes to mark independent clauses',
    prerequisites: ['spag.year3.clauses.conjunctions'],
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.punctuation.hyphens_parenthesis',
    yearGroup: 'year6',
    domain: 'Punctuation',
    topicId: 'spag_y6_punctuation',
    title: 'Use hyphens to avoid ambiguity, parenthesis and plural apostrophes',
    prerequisites: ['spag.year3.punctuation.apostrophes'],
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.spelling.suffix_rules',
    yearGroup: 'year6',
    domain: 'Spelling',
    topicId: 'spag_y6_spelling',
    title: 'Apply KS2 spelling patterns (-cial/-tial, -ible/-able, silent letters)',
    prerequisites: ['spag.year3.spelling.word_families'],
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p2']
  },
  {
    id: 'spag.year6.spelling.homophones',
    yearGroup: 'year6',
    domain: 'Spelling',
    topicId: 'spag_y6_spelling_homophones',
    title: 'Select the accurate KS2 homophone in sentence context',
    tiers: [1, 2, 3],
    examTags: ['ks2-sats-gps-p2']
  },
  {
    id: 'spag.year6.spelling.statutory_y56',
    yearGroup: 'year6',
    domain: 'Spelling',
    topicId: 'spag_y6_spelling',
    title: 'Spell words from the DfE Year 5/6 statutory word list',
    prerequisites: ['spag.year3.spelling.statutory_y34'],
    tiers: [1, 2, 3],
    examTags: ['ks2-sats-gps-p2']
  },
  {
    id: 'spag.year3.sentences.types',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_sentences_morph',
    title: 'Identify statements, questions, commands and exclamations',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.morphology.irregulars',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_sentences_morph',
    title: 'Apply irregular plurals and irregular past-tense verb forms',
    tiers: [2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year6.vocab.synonyms_antonyms',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_vocab_roots',
    title: 'Identify synonyms and antonyms accurately in context',
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.vocab.greek_latin_roots',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_vocab_roots',
    title: 'Deduce word meanings using Greek and Latin roots',
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.grammar.subject_object',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_sats_style',
    title: 'Identify subject, verb and object roles in sentences',
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.grammar.formal_register_tags',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_sats_style',
    title: 'Control formal/informal register, Standard English & question tags',
    tiers: [2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.punctuation.bullets_ellipsis',
    yearGroup: 'year6',
    domain: 'Punctuation',
    topicId: 'spag_y6_sats_style',
    title: 'Punctuate bullet-point lists consistently and use ellipsis accurately',
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.cohesion.adverbials',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_sats_style',
    title: 'Use cohesive adverbials to link clauses and paragraphs smoothly',
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year3.bridge.fronted_adverbials',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_bridge_y45',
    title: 'Y4/Y5 Bridge: Punctuate fronted adverbials with commas',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year3.bridge.plural_se',
    yearGroup: 'year3',
    domain: 'Grammar',
    topicId: 'spag_y3_bridge_y45',
    title: 'Y4/Y5 Bridge: Plural possessive apostrophes & Standard English',
    tiers: [2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'spag.year6.bridge.fronted_adverbials',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_bridge_y45',
    title: 'Y4/Y5 Gap-Fill: Punctuate fronted adverbials with commas',
    tiers: [1, 2],
    examTags: ['ks2-sats-gps-p1']
  },
  {
    id: 'spag.year6.bridge.plural_se',
    yearGroup: 'year6',
    domain: 'Grammar',
    topicId: 'spag_y6_bridge_y45',
    title: 'Y4/Y5 Gap-Fill: Plural possessive apostrophes & Standard English',
    tiers: [2, 3],
    examTags: ['ks2-sats-gps-p1']
  }
];
