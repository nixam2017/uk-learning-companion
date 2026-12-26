/**
 * English Reading & Comprehension Curriculum Metadata (KS2: Year 3 & Year 6 SATs).
 * Aligned to DfE Key Stage 2 Reading Content Domains (2a–2h).
 */

const RUNGS = [
  { id: 'warmup', label: 'Warm-up', desc: 'Retrieval & clear literal clues' },
  { id: 'core', label: 'Core', desc: 'Inference, vocabulary & summaries' },
  { id: 'stretch', label: 'Stretch', desc: '2-mark evidence & author intent' }
];

export const READING_TOPICS = [
  // Year 3 — Stage 1: Step-by-Step Bite-Sized Skills (1–3 sentence IXL-style drills)
  {
    id: 'reading_y3_skill_context',
    yearGroup: 'year3',
    readingStage: 1,
    domain: 'Stage 1 · Word Clues',
    title: '1. Word Clues & Similes',
    subtitle: 'Unlock tricky words from surrounding clues and spot vivid similes in 1–3 sentences',
    sample: 'What does "drenched" mean after walking without a raincoat?',
    examTags: [],
    rungs: RUNGS
  },
  {
    id: 'reading_y3_skill_sequence',
    yearGroup: 'year3',
    readingStage: 1,
    domain: 'Stage 1 · Order & Gist',
    title: '2. Story Order & Main Idea',
    subtitle: 'Put short events in true time order and choose what a paragraph is mainly about',
    sample: 'Spot "Before" and "Earlier" clues cleanly',
    examTags: [],
    rungs: RUNGS
  },
  {
    id: 'reading_y3_skill_cause_purpose',
    yearGroup: 'year3',
    readingStage: 1,
    domain: 'Stage 1 · Why & Purpose',
    title: '3. Cause, Effect & Author Purpose',
    subtitle: 'Match why things happened and spot whether text aims to inform, entertain, or persuade',
    sample: 'Distinguish causes, results, notices & posters cleanly',
    examTags: [],
    rungs: RUNGS
  },
  {
    id: 'reading_y3_skill_inference',
    yearGroup: 'year3',
    readingStage: 1,
    domain: 'Stage 1 · Character Clues',
    title: '4. Character Feelings & Actions',
    subtitle: 'Read body language, dialogue & small actions to infer how characters really feel',
    sample: 'Use actions & dialogue clues rather than guessing',
    examTags: [],
    rungs: RUNGS
  },

  // Year 3 — Stage 2: Complete Multi-Paragraph Texts
  {
    id: 'reading_y3_fiction',
    yearGroup: 'year3',
    readingStage: 2,
    domain: 'fiction',
    title: 'Year 3 Fiction & Stories',
    subtitle: 'Character feelings, vocabulary clues and story evidence (2a, 2b, 2d)',
    sample: 'Tap the sentence in the story that shows how Mia felt before opening the wooden gate.',
    examTags: [],
    rungs: RUNGS
  },
  {
    id: 'reading_y3_nonfiction',
    yearGroup: 'year3',
    readingStage: 2,
    domain: 'nonfiction',
    title: 'Year 3 Non-Fiction & Facts',
    subtitle: 'Headings, facts, true/false checks and short summaries (2b, 2c, 2f)',
    sample: 'Find and copy two words that explain how barn owls hunt quietly in the dark.',
    examTags: [],
    rungs: RUNGS
  },
  {
    id: 'reading_y3_poetry',
    yearGroup: 'year3',
    readingStage: 2,
    domain: 'poetry',
    title: 'Year 3 Poetry & Rhyme',
    subtitle: 'Poetic imagery, similes, rhythm and word choices (2a, 2d, 2g)',
    sample: 'What does "shivering silver" suggest about the winter river in stanza 2?',
    examTags: [],
    rungs: RUNGS
  },

  // Year 6 — Stage 1: Step-by-Step Upper-KS2 Skills (1–3 sentence critical reading drills)
  {
    id: 'reading_y6_skill_vocab',
    yearGroup: 'year6',
    readingStage: 1,
    domain: 'Stage 1 · Precision Words',
    title: '1. Word Clues & Figurative Language',
    subtitle: 'Deduce nuanced words from contrast clues and analyse metaphors, idioms & sibilance',
    sample: 'Contrast "frantic" vs "tranquil" and explain storm metaphors',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  },
  {
    id: 'reading_y6_skill_main_order',
    yearGroup: 'year6',
    readingStage: 1,
    domain: 'Stage 1 · Structure',
    title: '2. Main Ideas & Paragraph Flow',
    subtitle: 'Separate main summary from narrow details, headings, flashbacks & cohesion shifts',
    sample: 'Track "Prior to" timelines and "Nevertheless" turns',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  },
  {
    id: 'reading_y6_skill_fact_opinion',
    yearGroup: 'year6',
    readingStage: 1,
    domain: 'Stage 1 · Critical Proof',
    title: '3. Fact, Opinion & Evidence',
    subtitle: 'Separate provable facts from writer opinion or bias and pinpoint exact proof',
    sample: 'Spot cautious modal theories vs verified evidence',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  },
  {
    id: 'reading_y6_skill_inference',
    yearGroup: 'year6',
    readingStage: 1,
    domain: 'Stage 1 · Subtext & Mood',
    title: '4. Character Motive, Prediction & Mood',
    subtitle: 'Read subtle subtext between speech & action, irony, predictions and atmosphere shifts',
    sample: 'Connect hidden body-language clues to motive and next step',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  },

  // Year 6 — Stage 2: Complete Multi-Paragraph SATs Texts
  {
    id: 'reading_y6_fiction',
    yearGroup: 'year6',
    readingStage: 2,
    domain: 'fiction',
    title: 'KS2 SATs Fiction Reading',
    subtitle: 'Deep inference, 2-mark impressions, atmosphere and vocabulary (2a, 2d, 2g)',
    sample: 'Click the sentence that gives the strongest evidence that Arthur hesitated before boarding.',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  },
  {
    id: 'reading_y6_nonfiction',
    yearGroup: 'year6',
    readingStage: 2,
    domain: 'nonfiction',
    title: 'KS2 SATs Non-Fiction Reading',
    subtitle: 'Scanning, distinguishing fact vs opinion and summarising (2b, 2c, 2f)',
    sample: 'Find and copy one phrase meaning "almost impossible to survive" in paragraph 2.',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  },
  {
    id: 'reading_y6_poetry',
    yearGroup: 'year6',
    readingStage: 2,
    domain: 'poetry',
    title: 'KS2 SATs Poetry & Classics',
    subtitle: 'Figurative language, mood shifts and comparing viewpoints (2a, 2d, 2g, 2h)',
    sample: 'Explain what the comparison between the locomotive and an iron dragon suggests.',
    examTags: ['ks2-sats-reading'],
    rungs: RUNGS
  }
];

export const READING_OBJECTIVES = [
  // Year 3 DfE Content Domains (foundation prerequisites for Year 6 SATs)
  {
    id: 'reading.year3.vocab_2a',
    yearGroup: 'year3',
    domain: '2a',
    topicId: 'reading_y3_fiction',
    title: 'DfE 2a — Give / explain the meaning of words in context',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'reading.year3.retrieval_2b',
    yearGroup: 'year3',
    domain: '2b',
    topicId: 'reading_y3_nonfiction',
    title: 'DfE 2b — Retrieve & record key facts from fiction & non-fiction',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'reading.year3.summary_2c',
    yearGroup: 'year3',
    domain: '2c',
    topicId: 'reading_y3_nonfiction',
    title: 'DfE 2c — Sequence events & summarise main ideas',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'reading.year3.inference_2d',
    yearGroup: 'year3',
    domain: '2d',
    topicId: 'reading_y3_fiction',
    title: 'DfE 2d — Make simple inferences & explain with text clues',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'reading.year3.language_2g',
    yearGroup: 'year3',
    domain: '2g',
    topicId: 'reading_y3_poetry',
    title: 'DfE 2f/2g — Spot how structure & expressive words affect the reader',
    tiers: [1, 2, 3],
    examTags: []
  },

  // Year 6 KS2 SATs Reading Domains (mapped to Tuesday Paper)
  {
    id: 'reading.year6.vocab_2a',
    yearGroup: 'year6',
    domain: '2a',
    topicId: 'reading_y6_fiction',
    title: 'DfE 2a — Deduce nuanced vocabulary meanings in context',
    tiers: [1, 2, 3],
    prerequisites: ['reading.year3.vocab_2a'],
    examTags: ['ks2-sats-reading']
  },
  {
    id: 'reading.year6.retrieval_2b',
    yearGroup: 'year6',
    domain: '2b',
    topicId: 'reading_y6_nonfiction',
    title: 'DfE 2b — Retrieve precise evidence, dates & quotations',
    tiers: [1, 2, 3],
    prerequisites: ['reading.year3.retrieval_2b'],
    examTags: ['ks2-sats-reading']
  },
  {
    id: 'reading.year6.summary_2c',
    yearGroup: 'year6',
    domain: '2c',
    topicId: 'reading_y6_nonfiction',
    title: 'DfE 2c — Summarise themes, order & main ideas across paragraphs',
    tiers: [1, 2, 3],
    prerequisites: ['reading.year3.summary_2c'],
    examTags: ['ks2-sats-reading']
  },
  {
    id: 'reading.year6.inference_2d',
    yearGroup: 'year6',
    domain: '2d',
    topicId: 'reading_y6_fiction',
    title: 'DfE 2d — Make & justify multi-clue inferences & predictions (2e)',
    tiers: [1, 2, 3],
    prerequisites: ['reading.year3.inference_2d'],
    examTags: ['ks2-sats-reading']
  },
  {
    id: 'reading.year6.language_2g',
    yearGroup: 'year6',
    domain: '2g',
    topicId: 'reading_y6_poetry',
    title: 'DfE 2f/2g/2h — Analyse figurative language, structure & comparisons',
    tiers: [1, 2, 3],
    prerequisites: ['reading.year3.language_2g'],
    examTags: ['ks2-sats-reading']
  }
];

/**
 * Normalizes a passage specification written as paragraph arrays of exact sentences
 * into `{ paragraphs, sentences, questions }` with deterministic 0-based sentence indices.
 */
export function buildPassage(spec) {
  const sentences = [];
  const paragraphs = [];
  spec.paragraphs.forEach((sentList, paraIdx) => {
    paragraphs.push(sentList.join(' '));
    for (const text of sentList) {
      sentences.push({ para: paraIdx, text });
    }
  });
  return {
    id: spec.id,
    yearGroup: spec.yearGroup,
    topicId: spec.topicId,
    domain: spec.domain,
    genre: spec.genre,
    title: spec.title,
    paragraphs,
    sentences,
    questions: spec.questions
  };
}

