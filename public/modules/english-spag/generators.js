/**
 * Parametric/Bank Question Generators for KS2 English SPaG (Year 3 & Year 6 SATs GPS).
 * Uses Core standard interaction modes: 'token-select', 'mcq', and 'cloze'.
 */

import { SPAG_OBJECTIVES } from './curriculum.js';

function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}

function uid(rng = Math.random) {
  return 'spag_' + Math.floor(rng() * 1e9).toString(36);
}

const QUESTION_BANK = [
  // --- Year 3 Grammar: Word classes & Determiners ---
  {
    objectiveId: 'spag.year3.grammar.determiners_a_an',
    tier: 1,
    interactionMode: 'cloze',
    promptText: 'Choose "a" or "an" to complete the sentence accurately.',
    sentenceParts: ['Maya packed ', ' juicy orange in her lunchbox.'],
    options: ['a', 'an'],
    answer: 'a',
    hints: [
      'Look closely at the word right after the gap ("juicy").',
      'We use "an" before a vowel SOUND (a, e, i, o, u), and "a" before a consonant sound.',
      '"Juicy" starts with a /j/ consonant sound, so "a juicy orange" is correct.'
    ]
  },
  {
    objectiveId: 'spag.year3.grammar.determiners_a_an',
    tier: 2,
    interactionMode: 'cloze',
    promptText: 'Choose "a" or "an" based on the starting SOUND of the next word.',
    sentenceParts: ['It took ', ' hour to cross the snowy bridge.'],
    options: ['a', 'an'],
    answer: 'an',
    hints: [
      'Say the word "hour" aloud — do you pronounce the letter h?',
      'The "h" in "hour" is silent, so the word begins with a vowel sound (/ow/).',
      'Because "hour" starts with a vowel sound, use "an hour".'
    ]
  },
  {
    objectiveId: 'spag.year3.grammar.word_classes',
    tier: 1,
    interactionMode: 'token-select',
    promptText: 'Tap the ADJECTIVE in this sentence.',
    tokens: ['The', 'excited', 'puppy', 'bounded', 'across', 'the', 'lawn.'],
    answerIndices: [1],
    hints: [
      'An adjective is a describing word that tells us more about a noun.',
      'Find the noun ("puppy") and see which word describes what kind of puppy it is.',
      '"excited" describes the noun "puppy".'
    ]
  },
  {
    objectiveId: 'spag.year3.grammar.word_classes',
    tier: 2,
    interactionMode: 'token-select',
    promptText: 'Tap the ADVERB that tells us HOW the action happened.',
    tokens: ['Liam', 'quietly', 'placed', 'the', 'fragile', 'vase', 'down.'],
    answerIndices: [1],
    hints: [
      'An adverb modifies a verb, often telling us how, when, or where something happens.',
      'The verb is "placed". Which word tells us how Liam placed the vase?',
      '"quietly" modifies the verb "placed".'
    ]
  },
  {
    objectiveId: 'spag.year3.grammar.prepositions',
    tier: 2,
    interactionMode: 'token-select',
    promptText: 'Tap the PREPOSITION showing position or place.',
    tokens: ['The', 'sleeping', 'hedgehog', 'curled', 'underneath', 'the', 'hedge.'],
    answerIndices: [4],
    hints: [
      'A preposition links a noun phrase to the rest of the sentence, showing where or when.',
      'Look for the word showing where the hedgehog curled relative to "the hedge".',
      '"underneath" is the preposition of place.'
    ]
  },
  {
    objectiveId: 'spag.year3.grammar.prepositions',
    tier: 3,
    interactionMode: 'mcq',
    promptText: 'Which sentence uses a preposition of TIME rather than place?',
    options: [
      { id: 'A', label: 'The fox hid behind the wooden shed.' },
      { id: 'B', label: 'We visited the museum before lunch.' },
      { id: 'C', label: 'A tiny robin perched beside the bench.' },
      { id: 'D', label: 'Her satchel lay underneath the desk.' }
    ],
    answer: 'B',
    hints: [
      'Compare what each preposition tells you: WHERE something is, or WHEN something happened.',
      '"behind", "beside", and "underneath" all tell us WHERE.',
      '"before lunch" tells us WHEN, so "before" is the preposition of time.'
    ]
  },

  // --- Year 3 Grammar: Conjunctions & Present Perfect ---
  {
    objectiveId: 'spag.year3.clauses.conjunctions',
    tier: 1,
    interactionMode: 'cloze',
    promptText: 'Pick the best subordinating conjunction to link the clauses.',
    sentenceParts: ['We stayed indoors ', ' the storm grew louder.'],
    options: ['because', 'unless', 'or'],
    answer: 'because',
    hints: [
      'Think about the relationship between staying indoors and the storm.',
      'The storm is the CAUSE or reason for staying indoors.',
      '"because" introduces the reason why they stayed indoors.'
    ]
  },
  {
    objectiveId: 'spag.year3.clauses.conjunctions',
    tier: 2,
    interactionMode: 'token-select',
    promptText: 'Tap the SUBORDINATING CONJUNCTION in this sentence.',
    tokens: ['Although', 'the', 'wind', 'was', 'freezing,', 'the', 'runners', 'continued.'],
    answerIndices: [0],
    hints: [
      'A subordinating conjunction introduces a subordinate clause (e.g., although, when, if, because).',
      'Look at the start of the sentence — which word makes the first clause depend on the main clause?',
      '"Although" is the subordinating conjunction.'
    ]
  },
  {
    objectiveId: 'spag.year3.tense.present_perfect',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which sentence is written in the PRESENT PERFECT form?',
    options: [
      { id: 'A', label: 'Amir finished his science poster yesterday.' },
      { id: 'B', label: 'Amir has finished his science poster.' },
      { id: 'C', label: 'Amir is finishing his science poster now.' },
      { id: 'D', label: 'Amir will finish his science poster tomorrow.' }
    ],
    answer: 'B',
    hints: [
      'Present perfect uses "has" or "have" + the past participle of a verb.',
      'Option A is simple past ("finished"); Option C is present progressive ("is finishing").',
      '"has finished" combines "has" + past participle, making Option B present perfect.'
    ]
  },
  {
    objectiveId: 'spag.year3.tense.present_perfect',
    tier: 3,
    interactionMode: 'cloze',
    promptText: 'Complete the sentence in the PRESENT PERFECT form.',
    sentenceParts: ['The swallows ', ' back to the barn every spring since 2022.'],
    options: ['flew', 'have flown', 'are flying'],
    answer: 'have flown',
    hints: [
      'Notice the subject "The swallows" (plural) and "since 2022" (past continuing to now).',
      'Present perfect needs "have" + past participle.',
      '"have flown" uses "have" + the past participle "flown".'
    ]
  },

  // --- Year 3 Punctuation ---
  {
    objectiveId: 'spag.year3.punctuation.apostrophes',
    tier: 1,
    interactionMode: 'cloze',
    promptText: 'Pick the correct contraction for "they are".',
    sentenceParts: ['', ' excited to visit the planetarium today.'],
    options: ["They're", 'Their', 'There'],
    answer: "They're",
    hints: [
      'A contraction joins two words and uses an apostrophe where letters were left out.',
      '"They are" drops the "a" in "are".',
      '"They\'re" is the contraction for "they are".'
    ]
  },
  {
    objectiveId: 'spag.year3.punctuation.speech_marks',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which sentence punctuates DIRECT SPEECH accurately?',
    options: [
      { id: 'A', label: '“Watch out for the puddle!” shouted Leo.' },
      { id: 'B', label: '“Watch out for the puddle! shouted Leo.”' },
      { id: 'C', label: '“Watch out for the puddle” shouted Leo!' },
      { id: 'D', label: 'Watch out for the puddle! “shouted Leo.”' }
    ],
    answer: 'A',
    hints: [
      'Inverted commas go ONLY around the exact words someone speaks aloud.',
      'End punctuation inside speech (! or ? or ,) belongs right before the closing inverted comma.',
      'Option A wraps only "Watch out for the puddle!" inside speech marks and ends the reporting clause with a full stop.'
    ]
  },
  {
    objectiveId: 'spag.year3.punctuation.apostrophes',
    tier: 3,
    interactionMode: 'mcq',
    promptText: 'Which sentence uses an apostrophe for SINGULAR POSSESSION correctly?',
    options: [
      { id: 'A', label: 'The bakers’ apron was covered in flour.' },
      { id: 'B', label: 'The baker’s apron was covered in flour.' },
      { id: 'C', label: 'The baker’s sold fresh loaves all morning.' },
      { id: 'D', label: 'The bakers apron’s were hung on hooks.' }
    ],
    answer: 'B',
    hints: [
      'Singular possession shows that ONE owner has something ("the apron belonging to one baker").',
      'For one owner, add ’s directly to the singular noun ("baker" -> "baker’s").',
      '"The baker’s apron" correctly shows one baker owning the apron.'
    ]
  },

  // --- Year 3 Spelling ---
  {
    objectiveId: 'spag.year3.spelling.prefixes',
    tier: 1,
    interactionMode: 'cloze',
    promptText: 'Add the correct negative prefix to make the opposite of "honest".',
    sentenceParts: ['It would be ', ' to hide the broken trophy.'],
    options: ['unhonest', 'dishonest', 'mishonest'],
    answer: 'dishonest',
    hints: [
      'Think about which prefix sounds natural before "honest" to mean "not honest".',
      '"dis-" often forms opposites (agree -> disagree, appear -> disappear).',
      '"dishonest" is the standard English spelling.'
    ]
  },
  {
    objectiveId: 'spag.year3.spelling.word_families',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which word belongs to the same WORD FAMILY as "sign" (Latin root meaning mark)?',
    options: [
      { id: 'A', label: 'signal' },
      { id: 'B', label: 'singing' },
      { id: 'C', label: 'silver' },
      { id: 'D', label: 'silent' }
    ],
    answer: 'A',
    hints: [
      'Words in a word family share the same root letters and a linked meaning.',
      '"sign" is about marking or giving an indication — look for the word built from "sign-".',
      '"signal" shares the root "sign" and means a message or indication.'
    ]
  },
  {
    objectiveId: 'spag.year3.spelling.word_families',
    tier: 3,
    interactionMode: 'cloze',
    promptText: 'Choose the accurate spelling when adding the suffix "-ous" to "fame".',
    sentenceParts: ['The castle became ', ' for its spiral stone staircase.'],
    options: ['fameous', 'famous', 'famious'],
    answer: 'famous',
    hints: [
      'When adding a vowel suffix like "-ous" to a root ending in silent "-e", check what happens to the "e".',
      'Drop the final silent "e" from "fame" before adding "-ous".',
      '"fame" − "e" + "ous" = "famous".'
    ]
  },

  // --- Year 6 SATs GPS: Word Classes & Context ---
  {
    objectiveId: 'spag.year6.grammar.modal_determiners',
    tier: 1,
    interactionMode: 'token-select',
    promptText: 'Tap the MODAL VERB showing possibility in this sentence.',
    tokens: ['Dark', 'clouds', 'suggest', 'it', 'might', 'rain', 'before', 'dusk.'],
    answerIndices: [4],
    hints: [
      'Modal verbs show degrees of possibility or obligation (can, could, may, might, must, should, will, would).',
      'Look right before the main verb "rain".',
      '"might" is the modal verb.'
    ]
  },
  {
    objectiveId: 'spag.year6.grammar.modal_determiners',
    tier: 2,
    interactionMode: 'token-select',
    promptText: 'Tap the DETERMINER that specifies WHICH apples.',
    tokens: ['Please', 'place', 'those', 'ripe', 'apples', 'into', 'the', 'basket.'],
    answerIndices: [2],
    hints: [
      'Determiners introduce nouns (e.g., a, the, some, every, this, those, my).',
      'Look before "ripe apples" — which word points out which apples?',
      '"those" is a demonstrative determiner (note: "the" is also a determiner before basket, and "those" specifies the apples).'
    ]
  },
  {
    objectiveId: 'spag.year6.grammar.contextual_word_class',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'In "They will race down the steep hill", what word class is "race"?',
    options: [
      { id: 'A', label: 'Noun' },
      { id: 'B', label: 'Verb' },
      { id: 'C', label: 'Adjective' },
      { id: 'D', label: 'Adverb' }
    ],
    answer: 'B',
    hints: [
      'Many English words can be a noun OR a verb depending on how they work in the sentence.',
      'Look at the modal verb "will" right before "race" — "will + action".',
      'Here "race" describes the action they will do, so it is a Verb.'
    ]
  },
  {
    objectiveId: 'spag.year6.grammar.contextual_word_class',
    tier: 3,
    interactionMode: 'mcq',
    promptText: 'In which sentence is "light" used as a VERB?',
    options: [
      { id: 'A', label: 'A bright light shone through the attic window.' },
      { id: 'B', label: 'Carry the light parcel up the stairs.' },
      { id: 'C', label: 'We will light the lantern at sunset.' },
      { id: 'D', label: 'The morning light faded quickly.' }
    ],
    answer: 'C',
    hints: [
      'Test each sentence: where does "light" represent an ACTION someone performs?',
      'In A and D it is a thing (noun); in B it describes the parcel (adjective).',
      'In C ("will light"), it is the action verb.'
    ]
  },

  // --- Year 6 SATs GPS: Clauses, Passive & Subjunctive ---
  {
    objectiveId: 'spag.year6.clauses.relative_subordinate',
    tier: 1,
    interactionMode: 'token-select',
    promptText: 'Tap the RELATIVE PRONOUN introducing the relative clause.',
    tokens: ['The', 'astronaut', 'who', 'walked', 'on', 'the', 'moon', 'waved.'],
    answerIndices: [2],
    hints: [
      'Relative clauses give extra information about a noun using who, which, where, when, whose, or that.',
      'Find the noun "astronaut" and look at the pronoun right after it.',
      '"who" is the relative pronoun.'
    ]
  },
  {
    objectiveId: 'spag.year6.clauses.relative_subordinate',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which sentence contains a RELATIVE CLAUSE?',
    options: [
      { id: 'A', label: 'When the bell rang, the pupils lined up.' },
      { id: 'B', label: 'The bicycle that stood by the gate was mine.' },
      { id: 'C', label: 'She practised every day so she improved fast.' },
      { id: 'D', label: 'Before breakfast, he walked the terrier.' }
    ],
    answer: 'B',
    hints: [
      'A relative clause modifies a noun (not a verb) and begins with a relative pronoun like who, which, or that.',
      'Options A and D start with adverbials of time; C uses a coordinating conjunction "so".',
      'In B, "that stood by the gate" adds detail about the noun "bicycle".'
    ]
  },
  {
    objectiveId: 'spag.year6.grammar.passive_subjunctive',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which sentence is written in the PASSIVE VOICE?',
    options: [
      { id: 'A', label: 'The chef baked three crusty loaves.' },
      { id: 'B', label: 'Three crusty loaves were baked by the chef.' },
      { id: 'C', label: 'The chef is baking three crusty loaves.' },
      { id: 'D', label: 'Three customers bought crusty loaves.' }
    ],
    answer: 'B',
    hints: [
      'In passive voice, the subject receives the action rather than doing it.',
      'Look for a form of "to be" (was/were) + past participle + optional "by ...".',
      '"Three crusty loaves were baked by the chef" puts the receiver first, making it passive.'
    ]
  },
  {
    objectiveId: 'spag.year6.grammar.passive_subjunctive',
    tier: 3,
    interactionMode: 'cloze',
    promptText: 'Select the formal SUBJUNCTIVE verb form.',
    sentenceParts: ['If I ', ' headteacher for a day, I would extend reading time.'],
    options: ['was', 'were', 'am'],
    answer: 'were',
    hints: [
      'The subjunctive mood expresses a hypothetical wish or formal counterfactual condition.',
      'In formal standard English, "If I ..." counterfactuals take "were" instead of "was".',
      '"If I were headteacher..." is the formal subjunctive form.'
    ]
  },

  // --- Year 6 SATs GPS: Punctuation ---
  {
    objectiveId: 'spag.year6.punctuation.colons_semicolons',
    tier: 1,
    interactionMode: 'mcq',
    promptText: 'Which sentence uses BRACKETS correctly for parenthesis?',
    options: [
      { id: 'A', label: 'Mount Snowdon (the highest peak in Wales) is 1,085 m tall.' },
      { id: 'B', label: 'Mount Snowdon the highest (peak in Wales) is 1,085 m tall.' },
      { id: 'C', label: '(Mount Snowdon) the highest peak in Wales is 1,085 m tall.' },
      { id: 'D', label: 'Mount Snowdon (the highest peak in Wales is) 1,085 m tall.' }
    ],
    answer: 'A',
    hints: [
      'Parenthesis adds extra information that can be removed while leaving a grammatical sentence.',
      'Try reading each sentence while skipping the words inside the brackets.',
      'Only A ("Mount Snowdon is 1,085 m tall.") still reads smoothly when the bracketed phrase is removed.'
    ]
  },
  {
    objectiveId: 'spag.year6.punctuation.colons_semicolons',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which sentence uses a SEMI-COLON accurately to join two closely related main clauses?',
    options: [
      { id: 'A', label: 'Although it rained; we still played.' },
      { id: 'B', label: 'The library closed early; therefore, we studied at home.' },
      { id: 'C', label: 'I packed apples; bananas; and pears.' },
      { id: 'D', label: 'Running down the lane; Mia tripped.' }
    ],
    answer: 'B',
    hints: [
      'Both sides of a clause-joining semi-colon MUST be able to stand alone as complete main clauses.',
      'In A and D, the first part is a subordinate/non-finite fragment, not an independent clause.',
      'In B, both "The library closed early" and "therefore, we studied at home" are complete main clauses.'
    ]
  },
  {
    objectiveId: 'spag.year6.punctuation.hyphens_parenthesis',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which option uses a HYPHEN to avoid ambiguity in meaning?',
    options: [
      { id: 'A', label: 'We spotted a man eating shark near the reef.' },
      { id: 'B', label: 'We spotted a man-eating shark near the reef.' },
      { id: 'C', label: 'We spotted a man eating-shark near the reef.' },
      { id: 'D', label: 'We spotted a-man eating shark near the reef.' }
    ],
    answer: 'B',
    hints: [
      'Without a hyphen, "a man eating shark" sounds like a man having shark for dinner!',
      'A hyphen joins two words working together as one compound adjective before a noun.',
      '"man-eating" acts as one compound adjective describing "shark".'
    ]
  },
  {
    objectiveId: 'spag.year6.punctuation.hyphens_parenthesis',
    tier: 3,
    interactionMode: 'mcq',
    promptText: 'Which sentence uses a PLURAL POSSESSIVE apostrophe accurately (several dogs)?',
    options: [
      { id: 'A', label: 'All the dog’s bowls were washed.' },
      { id: 'B', label: 'All the dogs’ bowls were washed.' },
      { id: 'C', label: 'All the dogs bowl’s were washed.' },
      { id: 'D', label: 'All the dogs’s bowls were washed.' }
    ],
    answer: 'B',
    hints: [
      'Start with the plural owner ("dogs", ending in -s).',
      'For regular plurals ending in -s, place the apostrophe AFTER the s (dogs’).',
      '"All the dogs’ bowls" shows bowls belonging to multiple dogs.'
    ]
  },

  // --- Year 6 SATs Spelling ---
  {
    objectiveId: 'spag.year6.spelling.suffix_rules',
    tier: 1,
    interactionMode: 'cloze',
    promptText: 'Choose the correct "-cial" or "-tial" ending after a consonant.',
    sentenceParts: ['Clean water is ', ' for every living organism.'],
    options: ['essencial', 'essential', 'essentail'],
    answer: 'essential',
    hints: [
      'Rule of thumb: "-cial" usually follows a vowel (special, official), while "-tial" usually follows a consonant (essential, partial).',
      'Look at the letter before the ending in "essen_ial" — it is the consonant "n".',
      'Because "n" is a consonant, use "-tial" -> "essential".'
    ]
  },
  {
    objectiveId: 'spag.year6.spelling.suffix_rules',
    tier: 2,
    interactionMode: 'mcq',
    promptText: 'Which statutory Year 5/6 word is spelled ACCURATELY?',
    options: [
      { id: 'A', label: 'accomodate' },
      { id: 'B', label: 'accommodate' },
      { id: 'C', label: 'acommodate' },
      { id: 'D', label: 'accommadate' }
    ],
    answer: 'B',
    hints: [
      'Memory trick: "accommodate" is big enough for TWO c’s and TWO m’s!',
      'Check the vowel near the end too: "-modate", not "-madate".',
      'Double c, double m, -odate: "accommodate".'
    ]
  },
  {
    objectiveId: 'spag.year6.spelling.homophones',
    tier: 2,
    interactionMode: 'cloze',
    promptText: 'Select the correct homophone ("practice" noun vs "practise" verb).',
    sentenceParts: ['Remember to ', ' your times tables for five minutes daily.'],
    options: ['practice', 'practise'],
    answer: 'practise',
    hints: [
      'UK spelling rule: "c" is for the noun (like "ice": choir practice), "s" is for the action verb (to practise).',
      'Here "to ____" is an action verb.',
      'Use "practise" with an "s" for the verb.'
    ]
  },
  {
    objectiveId: 'spag.year6.spelling.homophones',
    tier: 3,
    interactionMode: 'cloze',
    promptText: 'Select the accurate homophone ("stationary" vs "stationery").',
    sentenceParts: ['The train remained ', ' at the red signal for three minutes.'],
    options: ['stationary', 'stationery'],
    answer: 'stationary',
    hints: [
      '"stationery" with an "e" is for envelopes and pens; "stationary" means standing still.',
      'Look at the context: the train is stopped at a red signal.',
      '"stationary" (meaning not moving) fits the sentence.'
    ]
  }
];

const OBJECTIVE_BY_ID = new Map(SPAG_OBJECTIVES.map(o => [o.id, o]));

export function generateSpagQuestion(req = {}) {
  const rng = req.rng || Math.random;
  const targetTier = req.tier || 2;
  const yearGroup = req.yearGroup || (req.objectiveId?.includes('.year6.') ? 'year6' : 'year3');

  let candidates = QUESTION_BANK.filter(item => {
    const obj = OBJECTIVE_BY_ID.get(item.objectiveId);
    if (!obj) return false;
    if (req.objectiveId && item.objectiveId !== req.objectiveId) return false;
    if (!req.objectiveId && req.topicId && obj.topicId !== req.topicId) return false;
    if (!req.objectiveId && !req.topicId && obj.yearGroup !== yearGroup) return false;
    return true;
  });

  const tierMatched = candidates.filter(c => c.tier === targetTier);
  if (tierMatched.length > 0) candidates = tierMatched;
  if (!candidates.length) {
    candidates = QUESTION_BANK.filter(item => OBJECTIVE_BY_ID.get(item.objectiveId)?.yearGroup === yearGroup);
  }
  if (!candidates.length) candidates = QUESTION_BANK;

  const chosen = pick(candidates, rng);
  const obj = OBJECTIVE_BY_ID.get(chosen.objectiveId);

  const payload = chosen.interactionMode === 'token-select'
    ? { tokens: chosen.tokens, answerIndices: chosen.answerIndices }
    : chosen.interactionMode === 'cloze'
      ? { sentenceParts: chosen.sentenceParts, options: chosen.options, answer: chosen.answer }
      : { options: chosen.options, answer: chosen.answer };

  const speechText = chosen.interactionMode === 'token-select'
    ? `${chosen.promptText} ${chosen.tokens.join(' ')}`
    : chosen.interactionMode === 'cloze'
      ? `${chosen.promptText} ${chosen.sentenceParts.join(' blank ')}`
      : chosen.promptText;

  return {
    id: uid(rng),
    moduleId: 'english-spag',
    objectiveId: obj.id,
    yearGroup: obj.yearGroup,
    domain: obj.domain,
    topicId: obj.topicId,
    tier: chosen.tier,
    patternTag: obj.id,
    examTags: obj.examTags || [],
    kind: chosen.interactionMode,
    interactionMode: chosen.interactionMode,
    usesNumpad: false,
    marks: 1,
    expectedSeconds: obj.yearGroup === 'year6' ? 35 : 40,
    promptText: chosen.promptText,
    speechText,
    hints: chosen.hints,
    payload
  };
}
