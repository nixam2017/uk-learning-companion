/**
 * Year 6 Stage 1 Bite-Sized Reading Skills (Upper-KS2 IXL-style 1–3 Sentence Micro-Extracts).
 * 4 sequential skill topics × 12 unique items = 48 micro-skill drills.
 */

const OBJ = {
  vocab: 'reading.year6.vocab_2a',
  retrieval: 'reading.year6.retrieval_2b',
  summary: 'reading.year6.summary_2c',
  inference: 'reading.year6.inference_2d',
  lang: 'reading.year6.language_2g'
};

function makeSkillItem({
  id,
  yearGroup = 'year6',
  topicId,
  domain,
  genre,
  title,
  sentences,
  tier,
  objectiveId,
  interactionMode,
  promptText,
  clueSentenceIndex = 0,
  payload,
  hints,
  explanation
}) {
  return {
    id,
    yearGroup,
    topicId,
    domain,
    genre,
    title,
    isMicroSnippet: true,
    paragraphs: [sentences.join(' ')],
    sentences: sentences.map(text => ({ para: 0, text })),
    clueSentenceIndex,
    question: {
      id,
      tier,
      objectiveId,
      interactionMode,
      promptText,
      clueSentenceIndices: [clueSentenceIndex],
      payload,
      hints,
      explanation
    }
  };
}

export const Y6_READING_SKILL_ITEMS = [
  // =========================================================================
  // SKILL 1: Vocabulary Clues & Figurative Language (2a & 2g)
  // =========================================================================
  makeSkillItem({
    id: 'y6_sk_voc_01',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Context',
    title: 'Precision Word #1',
    sentences: [
      'Even after months of dry wind, a hardy lichen clings to those barren granite peaks.',
      'Not a single shrub or blade of grass manages to root beside it.'
    ],
    tier: 1,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'Based on sentence 2, what does "barren" mean?',
    clueSentenceIndex: 1,
    payload: {
      highlightTerm: 'barren',
      options: [
        { id: 'A', label: 'Too bare and bleak for normal plants to grow' },
        { id: 'B', label: 'Lush with wild flowering fruit orchards' },
        { id: 'C', label: 'Covered deeply in tropical seaweed' },
        { id: 'D', label: 'Owned by a royal mountain baron' }
      ],
      answer: 'A'
    },
    hints: ['Check what sentence 2 says is missing: shrubs and grass.', 'Dry wind + no grass or shrubs means empty, lifeless land.', '"barren" describes bleak ground supporting little growth.'],
    explanation: 'The absence of shrubs and grass confirms "barren" means bare and unproductive.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_02',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Tone',
    title: 'Vocab in Context #2',
    sentences: [
      'Maya was reluctant to hand over her sketchbook, holding the brass clasp shut until Miss Davies promised nobody else would glance inside.'
    ],
    tier: 1,
    objectiveId: OBJ.vocab,
    interactionMode: 'cloze',
    promptText: 'Choose the closest synonym for "reluctant":',
    clueSentenceIndex: 0,
    payload: {
      highlightTerm: 'reluctant',
      sentenceParts: ['Holding the clasp shut shows Maya was ', ' to let go of the book.'],
      options: ['unwilling and hesitant', 'thrilled and eager', 'furious and shouting', 'carelessly rushing'],
      answer: 'unwilling and hesitant'
    },
    hints: ['Why did she keep the clasp shut until promised privacy?', 'She clearly didn’t want to give it up easily.', '"reluctant" means hesitant or unwilling.'],
    explanation: 'Holding the clasp shut reveals hesitation, matching "unwilling and hesitant".'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_03',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Figurative · Personification',
    title: 'Personification #3',
    sentences: [
      'All afternoon, hungry frost teeth gnawed at the orchard gate while winter daylight shrank to an hour.'
    ],
    tier: 1,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'What effect does giving frost "hungry... teeth" that "gnawed" create?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Makes the cold weather feel fierce, biting, and almost alive' },
        { id: 'B', label: 'Shows a wild wolf escaped inside the apple orchard' },
        { id: 'C', label: 'Explains why white wooden gates taste sweet' },
        { id: 'D', label: 'Proves summer sunshine warmed the metal hinges' }
      ],
      answer: 'A'
    },
    hints: ['Does literal frost have real teeth or hunger? No—that’s personification!', 'Think what "gnawed" feels like against cold skin or wood.', 'It portrays the bitter cold as harsh and attacking.'],
    explanation: 'Personifying frost with biting teeth communicates stinging, relentless cold.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_04',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Find & Copy',
    title: 'Vocab Spotter #4',
    sentences: [
      'Crossing the crumbling rope bridge over the gorge was treacherous after dark.',
      'Even skilled guides refused to set foot on its frayed planks in high wind.'
    ],
    tier: 1,
    objectiveId: OBJ.vocab,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the single word in sentence 1 meaning "full of hidden danger".',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['treacherous']
    },
    hints: ['Look at sentence 1 after "was".', 'Crumbling ropes and skilled guides refusing to cross tell you how unsafe it was.', 'Copy the 11-letter adjective meaning perilous.'],
    explanation: '"treacherous" conveys deceptive, extreme danger.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_05',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Contrast',
    title: 'Context Clue #5',
    sentences: [
      'Though her handwriting looked frantic across the scratchpad, Elena’s voice stayed surprisingly tranquil during the final quiz round.'
    ],
    tier: 2,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'The opening word "Though" contrasts "frantic" with "tranquil". What does "tranquil" mean?',
    clueSentenceIndex: 0,
    payload: {
      highlightTerm: 'tranquil',
      options: [
        { id: 'A', label: 'Calm, steady, and unhurried' },
        { id: 'B', label: 'Scratchy and nearly unreadable' },
        { id: 'C', label: 'Deafeningly loud and rushed' },
        { id: 'D', label: 'Completely hoarse with coughing' }
      ],
      answer: 'A'
    },
    hints: ['"Though" flags a contrast between anxious handwriting ("frantic") and her voice.', 'The opposite of frantic rush is calm peace.', '"tranquil" means serene and calm.'],
    explanation: '"Though" sets up an opposite between frantic notes and a tranquil, calm voice.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_06',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Figurative · Metaphor',
    title: 'Metaphor Meaning #6',
    sentences: [
      'Throughout the power cut, Aunt Mae’s laughter was a warm lantern for the nervous cousins.',
      'Nobody noticed the ticking radiator pipes cooling down.'
    ],
    tier: 2,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'What does the metaphor "was a warm lantern" suggest about Aunt Mae’s laughter?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'It comforted everyone and chased away fear in the dark' },
        { id: 'B', label: 'Her voice ran on glowing paraffin oil' },
        { id: 'C', label: 'She held a hot glass bulb beside her chin' },
        { id: 'D', label: 'The cousins couldn’t hear what she was saying' }
      ],
      answer: 'A'
    },
    hints: ['During a dark power cut, what does a lantern bring? Light and comfort.', 'Sentence 2 confirms the nervous cousins stopped worrying.', 'Option A captures the emotional comfort cleanly.'],
    explanation: 'A lantern brings warmth and clarity to darkness—mirroring how her humour calmed them.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_07',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Formal Prose',
    title: 'Context Clue #7',
    sentences: [
      'Once an industrial dockland choked by coal smoke, the bay has become a thriving wildlife sanctuary.',
      'Herons and otters now raise young right beside converted boathouses.'
    ],
    tier: 2,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'What does "sanctuary" mean in this transformation?',
    clueSentenceIndex: 1,
    payload: {
      highlightTerm: 'sanctuary',
      options: [
        { id: 'A', label: 'A protected safe haven where wild animals live peacefully' },
        { id: 'B', label: 'A noisy concrete parking garage' },
        { id: 'C', label: 'A coal mine deep under the riverbed' },
        { id: 'D', label: 'An abandoned steam ferryboat' }
      ],
      answer: 'A'
    },
    hints: ['Sentence 2 explains herons and otters safely raising young there.', 'Contrast "coal smoke" in the past with safe habitats now.', '"sanctuary" means a safe refuge.'],
    explanation: 'Wildlife raising young undisturbed points directly to "safe haven".'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_08',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Idiom',
    title: 'Idiom Meaning #8',
    sentences: [
      'Hearing the bus wheeze around the corner three stops away, Tariq realised they were cutting it fine for the station ferry.'
    ],
    tier: 2,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'What does the idiom "cutting it fine" mean?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Leaving scarcely enough time and nearly missing the boat' },
        { id: 'B', label: 'Trimming boat tickets neatly with scissors' },
        { id: 'C', label: 'Arriving calmly two hours early' },
        { id: 'D', label: 'Taking a shortcut across soft grass' }
      ],
      answer: 'A'
    },
    hints: ['The bus is still three stops away while the ferry is about to leave!', 'People say "cutting it fine" when margin of time is tiny.', 'Option A matches tight timing cleanly.'],
    explanation: '"Cutting it fine" idiomatically means leaving almost zero spare time.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_09',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Author Choice',
    title: 'Verb Precision #9',
    sentences: [
      'Rather than walking out quietly, the storm clouds marshalled like dark warships along the horizon.'
    ],
    tier: 3,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'Why did the author choose the verb "marshalled" alongside "warships"?',
    clueSentenceIndex: 0,
    payload: {
      highlightTerm: 'marshalled',
      options: [
        { id: 'A', label: 'To make the clouds feel organised, menacing, and ready for battle' },
        { id: 'B', label: 'To explain that naval officers steered the wind' },
        { id: 'C', label: 'To suggest fluffy white sheep wandered calmly' },
        { id: 'D', label: 'To prove clouds float slowly without order' }
      ],
      answer: 'A'
    },
    hints: ['"Marshall" means lining troops or ships up purposefully in battle order.', 'Match that verb with the noun "warships".', 'Both create a threatening, disciplined storm mood.'],
    explanation: '"Marshalled" echoes military battle lines, amplifying the menacing warship image.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_10',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Multi-Meaning',
    title: 'Exact Sense #10',
    sentences: [
      'After the heated debate over playground football zones, the Head Teacher struck a fair compromise that satisfied both classes.'
    ],
    tier: 3,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'Which meaning fits "struck" in this context ("struck a fair compromise")?',
    clueSentenceIndex: 0,
    payload: {
      highlightTerm: 'struck',
      options: [
        { id: 'A', label: 'Reached or agreed upon' },
        { id: 'B', label: 'Hit hard with a wooden bat' },
        { id: 'C', label: 'Lit a safety match against sandpaper' },
        { id: 'D', label: 'Chimed twelve o’clock on a tower bell' }
      ],
      answer: 'A'
    },
    hints: ['"Struck" has multiple English meanings (hit, lit, chimed, agreed).', 'Test replacing "struck" in the sentence: "reached a fair compromise".', 'You agree/reach a compromise, not physically punch it!'],
    explanation: 'Idiomatic collocation "struck a deal / compromise" means reached a balanced agreement.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_11',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Word Clues · Precision Copy',
    title: 'Phrase Spotter #11',
    sentences: [
      'The tiny lunar rover glided effortlessly over dust untouched for four billion years, its solar wings flashing like polished silver.'
    ],
    tier: 3,
    objectiveId: OBJ.vocab,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the single adverb meaning "smoothly and without any struggle".',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['effortlessly']
    },
    hints: ['Look directly after the verb "glided".', 'Break the word into parts: effort + -less + -ly.', 'Copy just the one word ending in -ly.'],
    explanation: 'Effort + -less (without effort) + -ly clearly expresses zero struggle.'
  }),
  makeSkillItem({
    id: 'y6_sk_voc_12',
    topicId: 'reading_y6_skill_vocab',
    domain: 'vocab',
    genre: 'Y6 Figurative · Sibilance/Sound',
    title: 'Sound Effect #12',
    sentences: [
      'Silver reeds whispered and hissed beside the sluggish estuary while dusk settled low.'
    ],
    tier: 3,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'What does the repeated soft "s" sound ("Silver... whispered... hissed... sluggish estuary... settled") create?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'A hushed, eerie sound imitating wind rustling quietly through tall reeds' },
        { id: 'B', label: 'An explosive bang mimicking roaring cannons' },
        { id: 'C', label: 'A lively fairground brass band rhythm' },
        { id: 'D', label: 'The bright clang of metal factory hammers' }
      ],
      answer: 'A'
    },
    hints: ['Read the sentence aloud softly and listen to the s-sounds (sibilance).', 'Soft "sh/s" sounds resemble rustling breeze and quiet water.', 'Option A captures the hushed atmospheric sound effect.'],
    explanation: 'Repeated "s" sounds (sibilance) echo quiet wind rustling across calm estuary water.'
  }),

  // =========================================================================
  // SKILL 2: Main Ideas & Paragraph Flow (Summaries, Order & Gist 2c)
  // =========================================================================
  makeSkillItem({
    id: 'y6_sk_main_01',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Summaries · Topic Sentence',
    title: 'Main Idea #1',
    sentences: [
      'Migrating Arctic terns navigate from the North Pole to Antarctica and back every single year.',
      'Guided by sunlight angles, coastlines, and Earth’s magnetic field, a single bird flies over 40,000 miles annually.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Which option sums up the central idea of this extract?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Arctic terns make an extraordinary annual pole-to-pole migration using natural navigation cues' },
        { id: 'B', label: 'Antarctica stays warm whenever migrating seabirds arrive' },
        { id: 'C', label: 'Seabirds only follow painted coastal lighthouses' },
        { id: 'D', label: 'Terns cannot survive flying more than ten miles' }
      ],
      answer: 'A'
    },
    hints: ['Combine sentence 1 (where and how often they travel) with sentence 2 (how they navigate and total distance).', 'Avoid distorted facts.', 'Option A balances both sentences accurately.'],
    explanation: 'Both pole-to-pole distance and navigation methods form the complete core idea.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_02',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Summaries · Chronology',
    title: 'Sequence Link #2',
    sentences: [
      'Once coal powered the canal cranes cleanly, barge traffic doubled within five years.',
      'Prior to 1790, however, horses hauled every heavy timber load slowly down muddy towpaths.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Notice the signpost "Prior to 1790". Which happened FIRST historically?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Horses hauling heavy timber slowly along muddy towpaths' },
        { id: 'B', label: 'Coal-powered cranes doubling canal traffic' },
        { id: 'C', label: 'Canal boats retiring permanently' },
        { id: 'D', label: 'Steamboats overtaking electric railways' }
      ],
      answer: 'A'
    },
    hints: ['"Prior to X" always means BEFORE X.', 'Even though it sits in sentence 2, it describes an earlier time.', 'Horses came first; coal cranes doubled traffic later.'],
    explanation: '"Prior to 1790" explicitly dates horse-drawn towpaths earlier than the coal boom.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_03',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Structure · Subheadings',
    title: 'Heading Match #3',
    sentences: [
      'During the Blitz, blackout curtains trapped every chink of indoor light behind heavy dark cloth.',
      'Meanwhile, ARP wardens patrolled blackened streets shouting if even a hallway crack glimmered.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'cloze',
    promptText: 'Pick the subheading that fits this paragraph best:',
    clueSentenceIndex: 0,
    payload: {
      sentenceParts: ['Section Subheading: ', ''],
      options: ['Keeping Cities Hidden After Dark', 'How Ration Books Measured Sugar', 'Growing Carrots in School Lawns', 'The First Moon Landing Broadcast'],
      answer: 'Keeping Cities Hidden After Dark'
    },
    hints: ['Both sentences focus on stopping light escaping windows/hallways at night.', 'Neither rationing nor gardens are mentioned.', 'Choose the subheading matching blackout safety.'],
    explanation: 'Blackout curtains and street light patrols belong cleanly under hiding light at night.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_04',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Structure · Sentence Role',
    title: 'Paragraph Role #4',
    sentences: [
      'Roman roads revolutionised British trade and message speed.',
      'By draining marshy ground and laying crowned stone layers, engineers stopped carts sinking in winter mud.',
      'As a result, riders could gallop smoothly from York to London in days.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence that explains HOW engineers actually built roads to stop mud problems.',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Sentence 1 states the topic; Sentence 3 states the outcome.', 'Look at the middle sentence explaining practical engineering steps.', 'Click sentence 2.'],
    explanation: 'Sentence 2 details draining marshes and crowned stone layers.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_05',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Summaries · Detail Trap',
    title: 'Main Idea vs Detail #5',
    sentences: [
      'Mangrove trees along tropical coasts thrive directly inside salty tidal seawater where most plants perish.',
      'Their tangled stilt roots slow towering storm waves, protecting inland villages while sheltering baby reef fish.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Which option is TOO NARROW to be the main idea of the whole extract?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Baby reef fish hide near tree roots' },
        { id: 'B', label: 'Salt-tolerant mangrove forests defend coastlines and support marine life' },
        { id: 'C', label: 'Mangroves survive coastal tides while shielding land and ocean species' },
        { id: 'D', label: 'How coastal mangroves protect nearby shores and wildlife' }
      ],
      answer: 'A'
    },
    hints: ['Notice three choices summarise the whole paragraph well.', 'One choice ONLY copies one tiny clause from the very end of sentence 2!', 'Pick the over-narrow detail.'],
    explanation: 'Baby fish are just one example; B, C, and D summarise the entire mangrove ecosystem.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_06',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Cohesion · Linking Words',
    title: 'Transition Clue #6',
    sentences: [
      'Solar panels cut household electricity bills steadily throughout bright summer months.',
      'Nevertheless, dense winter cloud cover means UK homes still rely on smart battery storage or grid backup.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Why did the author open sentence 2 with "Nevertheless,"?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'To introduce an important limitation or contrast against sentence 1’s strength' },
        { id: 'B', label: 'To list three identical summer weather numbers' },
        { id: 'C', label: 'To prove clouds shine brighter than summer sun' },
        { id: 'D', label: 'To restart an unrelated story about windmills' }
      ],
      answer: 'A'
    },
    hints: ['"Nevertheless" acts like "Even so / However".', 'Sentence 1 gives the benefit; sentence 2 points out winter limits.', 'Contrast connectives balance pros and challenges cleanly.'],
    explanation: '"Nevertheless" flags the winter cloud challenge contrasting summer solar savings.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_07',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Order · Narrative Clues',
    title: 'Time Order #7',
    sentences: [
      'No sooner had the harbour clock chimed five than the silver foghorn sounded across the quay.',
      'Three minutes earlier, Sam had already tied the wooden rowing boat securely to ring #4.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Order the three events from EARLIEST to LATEST:',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: '1. Sam tied boat (4:57) -> 2. Clock chimed five -> 3. Foghorn sounded' },
        { id: 'B', label: '1. Foghorn sounded -> 2. Sam tied boat -> 3. Clock chimed five' },
        { id: 'C', label: '1. Clock chimed five -> 2. Sam tied boat -> 3. Foghorn sounded' },
        { id: 'D', label: '1. Foghorn sounded -> 2. Clock chimed five -> 3. Quay vanished' }
      ],
      answer: 'A'
    },
    hints: ['Track the clock: five o’clock chime -> foghorn right after.', '"Three minutes earlier" puts tying the boat at 4:57 before five.', '4:57 -> 5:00 chime -> foghorn!'],
    explanation: 'Tying the boat three minutes before five precedes both the chime and foghorn.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_08',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Summaries · Problem & Solution',
    title: 'Text Structure #8',
    sentences: [
      'Heavy mountain rain once overwhelmed village drains every autumn, flooding cottage hallways.',
      'By restoring natural upstream beaver wetlands and leaky timber dams, engineers slowed storm runoff before it reached houses.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'How is this short informational extract organised?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Problem first (flooding), followed by Solution (upstream wetlands & dams)' },
        { id: 'B', label: 'Step-by-step recipe instructions' },
        { id: 'C', label: 'Personal diary memories from 1910' },
        { id: 'D', label: 'A playful poem comparing rain to animals' }
      ],
      answer: 'A'
    },
    hints: ['Sentence 1 describes what went wrong; sentence 2 describes how people fixed it.', 'Spot the clear Problem -> Solution text structure.', 'Option A matches cleanly.'],
    explanation: 'Flood damage followed by natural engineering repairs exemplifies Problem -> Solution.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_09',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Summaries · Distortions',
    title: 'True Summary #9',
    sentences: [
      'Unlike rigid castle walls, Victorian suspension bridges sway gently by design under rushing winds.',
      'Their thick steel cables carry roadway weight down into deep anchor blocks buried inside solid bedrock.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Which summary accurately reflects the text WITHOUT making false claims?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Suspension bridges stay safe by flexing slightly in wind while steel cables anchor weight into rock' },
        { id: 'B', label: 'Every Victorian castle wall sways noticeably whenever soft breezes blow' },
        { id: 'C', label: 'Bridges collapse immediately unless stone walls sit on top of steel cables' },
        { id: 'D', label: 'Suspension roadways float freely with zero anchors underneath' }
      ],
      answer: 'A'
    },
    hints: ['Beware distractors flipping "Unlike rigid castle walls" or saying "zero anchors".', 'Check every word carefully against sentences 1 and 2.', 'Only Option A keeps both facts intact.'],
    explanation: 'Option A accurately synthesises designed flexibility plus anchored steel cable support.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_10',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Summaries · Find & Copy',
    title: 'Key Term Copy #10',
    sentences: [
      'Despite fierce winds, ancient yew trees anchor themselves for centuries through twisting deep-set roots and flexible heartwood.',
      'This rare combination gives them astonishing storm resilience.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the two words in sentence 2 naming the yew trees’ remarkable ability to withstand bad weather.',
    clueSentenceIndex: 1,
    payload: {
      acceptedAnswers: ['storm resilience']
    },
    hints: ['Read the final two words of sentence 2.', '"resilience" means bouncing back / withstanding hardship.', 'Answer: two words ending in "resilience".'],
    explanation: '"storm resilience" encapsulates the main summary takeaway cleanly.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_11',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Paragraph Purpose',
    title: 'Next Paragraph #11',
    sentences: [
      'Over five hundred volunteers spent Saturday clearing plastic twine from Saltburn beach.',
      'Now coastal rangers want local shops to swap flimsy bags for durable cloth totes year-round.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Based on how sentence 2 ends, what is the NEXT paragraph in this article MOST likely to cover?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'How local shopkeepers plan to reduce disposable plastic bags' },
        { id: 'B', label: 'What fossils look like inside Jurassic cliffs' },
        { id: 'C', label: 'Average water temperatures off northern Spain' },
        { id: 'D', label: 'How steam trains ran along seaside promenades' }
      ],
      answer: 'A'
    },
    hints: ['Writers bridge smoothly from the last idea of one paragraph to the next!', 'Sentence 2 introduces "local shops" swapping to "cloth totes".', 'Follow that exact topical bridge!'],
    explanation: 'Closing with shopkeepers swapping to cloth totes naturally leads into local shop action.'
  }),
  makeSkillItem({
    id: 'y6_sk_main_12',
    topicId: 'reading_y6_skill_main_order',
    domain: 'summary',
    genre: 'Y6 Evidence · Key Idea',
    title: 'Gist Sentence #12',
    sentences: [
      'Ancient Maya farmers built raised stone canals beside jungle rivers.',
      'They grew squash, beans, and maize together in rich three-crop mounds.',
      'These smart techniques fed booming stone cities holding tens of thousands of people.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the single sentence that sums up the BIG OUTCOME of Maya farming skills.',
    clueSentenceIndex: 2,
    payload: {
      answerSentenceIndices: [2]
    },
    hints: ['Sentences 1 and 2 give examples (canals, three crops).', 'Which sentence summarises why those techniques mattered?', 'Click sentence 3.'],
    explanation: 'Sentence 3 sums up how raised canals and companion crops fed huge Maya cities.'
  }),

  // =========================================================================
  // SKILL 3: Fact, Opinion & Proof (2b & 2f Critical Literacy)
  // =========================================================================
  makeSkillItem({
    id: 'y6_sk_fo_01',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Critical Reading · Fact vs Opinion',
    title: 'Fact vs Opinion #1',
    sentences: [
      'Greenwich Mean Time was established in 1884 as the world’s standard prime meridian clock.',
      'Visiting the historic observatory hilltop feels far more inspiring than any modern skyscraper.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Which statement from this extract is an OPINION rather than a provable fact?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'The hilltop observatory feels far more inspiring than any modern skyscraper' },
        { id: 'B', label: 'Greenwich Mean Time was established in 1884' },
        { id: 'C', label: 'Greenwich serves as the prime meridian reference clock' },
        { id: 'D', label: 'Both places sit in England' }
      ],
      answer: 'A'
    },
    hints: ['Facts can be proved true/false in historical records (dates like 1884).', 'Opinions express personal value words ("far more inspiring").', 'Look closely at sentence 2!'],
    explanation: '1884 is verifiable history; calling one place "more inspiring" is personal taste.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_02',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Critical Reading · Identify Fact',
    title: 'Fact Spotter #2',
    sentences: [
      'Sourdough bread takes patience, yet no sandwich tastes better!',
      'Wild yeast inside the bubbling starter feeds on flour starches for twelve to twenty-four hours before baking.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence that states a verifiable FACT about how sourdough rises.',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Sentence 1 claims "no sandwich tastes better" — that’s an opinion!', 'Look for measurable times and biological actions in sentence 2.', 'Click sentence 2.'],
    explanation: 'Sentence 2 describes observable fermentation by wild yeast over measured hours.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_03',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Evidence · Exact Detail',
    title: 'Fact Retrieval #3',
    sentences: [
      'Trained guide dogs master over fifty voice commands before partnering with a visually impaired owner in the UK.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'cloze',
    promptText: 'Complete the statement accurately from the text:',
    clueSentenceIndex: 0,
    payload: {
      sentenceParts: ['UK guide dogs learn more than ', ' voice commands during training.'],
      options: ['fifty', 'five', 'five hundred', 'twelve'],
      answer: 'fifty'
    },
    hints: ['Scan the sentence carefully for a number word.', 'Look between "over" and "voice commands".', 'Match the exact figure.'],
    explanation: '"over fifty voice commands" directly supports "more than fifty".'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_04',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Critical Reading · Opinion Cue',
    title: 'Opinion Clue #4',
    sentences: [
      'In my view, wooden chess sets are undeniably the finest indoor board game ever invented, though draughts shares the exact same 64-square board.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the three words at the start that explicitly signal a personal opinion.',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['in my view']
    },
    hints: ['Notice the contrast between "64-square board" (fact) and the opening three words.', 'Check the first three words before the comma.', 'Answer: In my view.'],
    explanation: '"In my view" tells readers directly that a personal judgement follows.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_05',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Critical Reading · Balanced Argument',
    title: 'Viewpoint Split #5',
    sentences: [
      'Supporters of school uniforms argue they reduce morning stress and promote equality.',
      'Conversely, critics claim rigid blazer policies restrict personal comfort and cost families extra money.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'How does the writer present both sides fairly here?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Attributes reasons to "Supporters" and opposing concerns to "critics" using "Conversely"' },
        { id: 'B', label: 'Shouts that school blazers should be banned immediately' },
        { id: 'C', label: 'Mentions only advantages and ignores family costs' },
        { id: 'D', label: 'Presents personal taste as scientific measurement' }
      ],
      answer: 'A'
    },
    hints: ['Check how sentence 1 starts ("Supporters... argue") and how sentence 2 pivots ("Conversely, critics claim...").', 'The author reports both groups neutrally without taking sides.', 'Option A accurately identifies balanced attribution.'],
    explanation: 'Attributing claims to Supporters vs Critics with "Conversely" signals balanced reporting.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_06',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Critical Reading · Bias Spotter',
    title: 'Persuasive Spin #6',
    sentences: [
      'Only selfish drivers would ignore our brilliant new cycle-lane scheme along High Street, even though shops lost six parking bays.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Which words show the writer is biased rather than purely neutral?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: '"Only selfish drivers" and "brilliant"' },
        { id: 'B', label: '"High Street" and "parking bays"' },
        { id: 'C', label: '"six" and "shops"' },
        { id: 'D', label: '"cycle-lane scheme"' }
      ],
      answer: 'A'
    },
    hints: ['Neutral reporting names streets ("High Street") and counts ("six bays").', 'Loaded adjectives and insults ("selfish", "brilliant") expose strong bias.', 'Spot the emotional labels!'],
    explanation: '"Selfish" attacks opponents while "brilliant" praises the scheme heavily.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_07',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Evidence · Proving Claim',
    title: 'Claim & Proof #7',
    sentences: [
      'Otters vanished from many English rivers during the 1960s due to chemical pollution.',
      'After strict river clean-up laws passed, otter sightings returned across every English county by 2011.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Which factual evidence in the text backs up the claim that UK otters made a full recovery?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Sightings returned across every English county by 2011 after clean-up laws' },
        { id: 'B', label: 'Pollution harmed river water in the 1960s' },
        { id: 'C', label: 'Otters are prettier than woodland foxes' },
        { id: 'D', label: 'English rivers run straight to Scotland' }
      ],
      answer: 'A'
    },
    hints: ['"Every English county by 2011" gives measurable proof of full recovery.', 'Separate cause of decline (1960s) from proof of recovery (2011).', 'Option A cites exact recovery evidence.'],
    explanation: 'Sightings across every county by 2011 proves geographic recovery accurately.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_08',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Retrieval · True/False',
    title: 'Precision Check #8',
    sentences: [
      'Built in 1859, Big Ben’s Great Bell weighs 13.7 tonnes—though strictly speaking, "Big Ben" names the bell rather than Elizabeth Tower itself.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'According carefully to the sentence, which statement is TRUE?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'The clock tower’s official name is Elizabeth Tower, while Big Ben names its 13.7-tonne bell' },
        { id: 'B', label: 'The entire stone clock tower weighs only 13.7 tonnes' },
        { id: 'C', label: 'Elizabeth Tower was built in 1959' },
        { id: 'D', label: 'There is no bell inside the tower' }
      ],
      answer: 'A'
    },
    hints: ['Check the date (1859), the weight (the Great Bell’s 13.7 tonnes), and the naming clarification.', 'Distractors twist 1859 -> 1959 or swap tower vs bell.', 'Option A holds every fact cleanly.'],
    explanation: 'Reading carefully prevents swapping the bell’s name/weight with the tower.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_09',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Evidence · Modal Certainty',
    title: 'Fact vs Theory #9',
    sentences: [
      'Excavators unearthed charred bronze tools beneath Sutton Hoo in 1939.',
      'However, historians suggest the buried ship may possibly have commemorated King Raedwald rather than proving his name with an inscription.'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'How does the author show that linking the grave to King Raedwald is a theory rather than 100% certain fact?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Uses cautious phrasing ("historians suggest... may possibly") and notes there is no name inscription' },
        { id: 'B', label: 'Writes "in 1939" inside quotation marks' },
        { id: 'C', label: 'Says Sutton Hoo lies in central Rome' },
        { id: 'D', label: 'States tools were carved out of plastic' }
      ],
      answer: 'A'
    },
    hints: ['Look at hedging modal/adverb clues in sentence 2: "suggest", "may", "possibly".', 'Compare that cautious claim against sentence 1’s hard discovery date.', 'Careful readers spot hedging words separating evidence from theory!'],
    explanation: '"Suggest... may possibly" plus mentioning zero inscription clearly marks hypothesis.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_10',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Evidence · Precision Copy',
    title: 'Copy Detail #10',
    sentences: [
      'Although owls appear almost silent overhead, sensitive microphones confirm their fringed wingtips break turbulent air into gentle rustles below human hearing.'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the two words naming the special feather edge that quietens owl flight.',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['fringed wingtips']
    },
    hints: ['Scan right after "microphones confirm their".', 'What specific part breaks up the turbulent air?', 'Two words: "fringed wingtips".'],
    explanation: '"fringed wingtips" directly answers which physical feature dampens flight noise.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_11',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Evidence · Tap Proof',
    title: 'Claim Verification #11',
    sentences: [
      'Many people imagine bats fly blind through midnight woods.',
      'Actually, every bat species possesses working eyes, and fruit bats see remarkably well in dim twilight.',
      'Echolocation simply adds sharp night precision for hunting tiny moths.'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence that directly DISPROVES the myth stated in sentence 1.',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Sentence 1 states the myth ("bats fly blind").', 'Look for the sentence starting with a correction word ("Actually,").', 'Click sentence 2.'],
    explanation: '"Actually, every bat species possesses working eyes..." refutes the blind-bat myth.'
  }),
  makeSkillItem({
    id: 'y6_sk_fo_12',
    topicId: 'reading_y6_skill_fact_opinion',
    domain: 'retrieval',
    genre: 'Y6 Critical Reading · Purpose Mix',
    title: 'Dual Purpose #12',
    sentences: [
      'Did you know throwing away one tin can wastes enough energy to power a television for three hours? Drop clean tins in our silver school bin every Friday!'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Why did the writer combine a surprising fact ("power a television for three hours") with an instruction ("Drop clean tins...")?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'To grab attention with vivid facts so readers are persuaded to recycle at school' },
        { id: 'B', label: 'To warn children never to watch television on Fridays' },
        { id: 'C', label: 'To explain how electricity flows inside tin televisions' },
        { id: 'D', label: 'To entertain readers with a fictional comedy dialogue' }
      ],
      answer: 'A'
    },
    hints: ['First sentence asks "Did you know..." with a striking statistic.', 'Second sentence issues a clear action command.', 'Vivid facts strengthen persuasion!'],
    explanation: 'Striking statistics hook curiosity and persuade pupils to act on the bin instruction.'
  }),

  // =========================================================================
  // SKILL 4: Character Motive, Prediction & Mood (Deep Inference 2d/2e)
  // =========================================================================
  makeSkillItem({
    id: 'y6_sk_inf_01',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Motive',
    title: 'Motive Clue #1',
    sentences: [
      'Though invited inside for hot chocolate, Mr Henderson politely shook his head and remained watching the cracked lock on his shed.',
      'Even in rain, his eyes kept sweeping the lane.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Why does Mr Henderson refuse to come indoors out of the rain?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'He is guarding the shed because he suspects someone tampered with the lock' },
        { id: 'B', label: 'He hates the taste of sweet hot chocolate' },
        { id: 'C', label: 'He forgot where his front doorway was' },
        { id: 'D', label: 'He enjoys standing soaked in cold rain for fun' }
      ],
      answer: 'A'
    },
    hints: ['Clue 1: "cracked lock on his shed". Clue 2: "eyes kept sweeping the lane".', 'Connect cracked lock + scanning the street.', 'He is alert for an intruder or keeping watch.'],
    explanation: 'A cracked lock plus watching the lane implies he suspects break-in trouble and stays alert.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_02',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Atmosphere',
    title: 'Setting Tension #2',
    sentences: [
      'Only the distant slap of loose canvas broke the stillness as shadows lengthened across the deserted railway platform.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'cloze',
    promptText: 'Complete the impression created by this single sentence:',
    clueSentenceIndex: 0,
    payload: {
      sentenceParts: ['The deserted platform and lengthening shadows create an ', ' mood.'],
      options: ['eerie and tense', 'rowdy carnival', 'joyful summer', 'busy rush-hour'],
      answer: 'eerie and tense'
    },
    hints: ['Notice the sound ("slap of loose canvas") and emptiness ("deserted", "stillness").', 'No crowds or cheerful bright light appear here.', 'Pick the mood matching quiet isolation and dusk shadows.'],
    explanation: 'Empty stillness punctuated by a single lonely sound establishes eerie tension.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_03',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Subtext',
    title: 'Hidden Feelings #3',
    sentences: [
      '“No problem at all,” Priya replied brightly, yet she lingered at the kitchen sink twice as long, scrubbing one spotless mug until the bell rang.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What contrast between Priya’s words and actions reveals her true feelings?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'She pretends cheerfully everything is fine, yet scrubbing an already clean mug hints she feels hurt or upset' },
        { id: 'B', label: 'She genuinely wanted to wash dirty breakfast pans' },
        { id: 'C', label: 'She couldn’t hear when the school bell rang' },
        { id: 'D', label: 'She was thrilled about cleaning dishes all morning' }
      ],
      answer: 'A'
    },
    hints: ['Look at the clue word "yet" dividing speech ("No problem!") from behaviour.', 'Why scrub a "spotless" mug twice as long?', 'Characters often busy their hands to hide quiet disappointment.'],
    explanation: '"Yet" signals spoken cheeriness masking quiet hurt revealed by over-scrubbing a clean mug.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_04',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Evidence Tap',
    title: 'Proof Tap #4',
    sentences: [
      'Everyone admired the gleaming glass display case.',
      'Hannah, however, slid two paces backward whenever the curator’s boots echoed along the marble corridor.',
      'Her hand stayed clamped tight over her trouser pocket.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence showing Hannah secretly hiding something when footsteps approach.',
    clueSentenceIndex: 2,
    payload: {
      answerSentenceIndices: [2]
    },
    hints: ['Sentence 2 shows moving away from footsteps; Sentence 3 shows clutching her pocket!', 'Which body clue implies hiding an item?', 'Click sentence 3.'],
    explanation: 'Clamping her hand tight over her pocket suggests concealing something inside it.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_05',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Prediction',
    title: 'Prediction Clue #5',
    sentences: [
      'Even before turning the final envelope face-up, Arthur noticed the jagged wax seal matched the red crest stamped inside his grandfather’s pocket watch.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What is the reader led to predict as Arthur opens the envelope?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'The letter connects directly to his grandfather’s family mystery or past' },
        { id: 'B', label: 'It contains a modern electric bill from the council' },
        { id: 'C', label: 'Someone mistakenly dropped a pizza menu' },
        { id: 'D', label: 'Arthur dislikes pocket watches and breaks it' }
      ],
      answer: 'A'
    },
    hints: ['Why did the author spotlight an identical red crest on both envelope seal and heirloom watch?', 'Matching crests always link two objects to the same person or secret.', 'Follow that planted breadcrumb!'],
    explanation: 'Matching personal crests signals the envelope holds a clue tied to his grandfather.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_06',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Impressions',
    title: '2-Clue Impression #6',
    sentences: [
      'Without raising his voice once, the mountain guide knelt beside the panicking dog, checked its paw steadily, and shared half his woollen scarf to keep it calm.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What TWO impressions of the guide stand out together from this sentence?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Calm under pressure and compassionate toward creatures' },
        { id: 'B', label: 'Short-tempered and careless with animals' },
        { id: 'C', label: 'Boastful and afraid of steep hills' },
        { id: 'D', label: 'Clumsy and forgetful in snow' }
      ],
      answer: 'A'
    },
    hints: ['Clue 1: Never raised his voice, worked steadily -> Calm.', 'Clue 2: Knelt down, shared his own scarf -> Caring / Compassionate.', 'Look for both halves paired together.'],
    explanation: 'Steady quietness shows calm control, while sharing his scarf shows compassion.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_07',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Irony',
    title: 'Reading Between Lines #7',
    sentences: [
      '“Nothing can surprise me in Yorkshire weather anymore,” Sam declared—just before tiny ice hailstones bounced squarely off his nose under clear blue skies.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Why is this moment ironic and humorous?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Weather immediately proves Sam wrong the exact instant he boasts nothing can surprise him' },
        { id: 'B', label: 'Blue skies always produce two inches of hailstones' },
        { id: 'C', label: 'Sam hoped hail would hit his nose right on time' },
        { id: 'D', label: 'Nobody in Yorkshire ever looks upwards' }
      ],
      answer: 'A'
    },
    hints: ['Compare what Sam boasts ("Nothing can surprise me") with what hits him next second!', 'Hail from a seemingly clear sky shocks him mid-sentence.', 'Dramatic/situational irony flips a confident claim immediately.'],
    explanation: 'Boasting nothing can surprise him right before sudden hail makes the reversal funny and ironic.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_08',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Copy Evidence',
    title: 'Phrase Evidence #8',
    sentences: [
      'For the first time all winter, Owen’s chest lifted lightly as he unlocked the attic latch, knowing the missing violin case waited cleanly behind the cedar trunk.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the three words showing Owen suddenly felt relieved.',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['chest lifted lightly']
    },
    hints: ['When heavy worry vanishes, breathing feels easier and lighter!', 'Scan directly after "Owen’s".', 'Copy the three-word physical description.'],
    explanation: '"chest lifted lightly" shows physical relief after months of tension.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_09',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Character Growth',
    title: 'Character Shift #9',
    sentences: [
      'In September, Nadia had hidden her trembling poems beneath loose floorboards.',
      'By June, she stepped calmly toward the assembly microphone, smoothed two dog-eared sheets, and waited smiling until the hall fell hushed.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What quiet clue in sentence 2 proves Nadia practised those poems MANY times before assembly?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'The sheets are worn and "dog-eared" from frequent handling' },
        { id: 'B', label: 'She hid behind shiny stage curtains' },
        { id: 'C', label: 'She forgot the poems on June morning' },
        { id: 'D', label: 'The microphone stood inside the hallway' }
      ],
      answer: 'A'
    },
    hints: ['Notice the tiny adjective describing the paper sheets in sentence 2!', 'Fresh, unread paper has crisp corners; well-used paper has folded "dog-eared" corners.', 'That subtle clue confirms dedicated practice!'],
    explanation: '"Dog-eared sheets" reveals heavy rehearsal and re-reading before performing.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_10',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Perspective',
    title: 'Hidden Worry #10',
    sentences: [
      'Every guest praised the spotless silver tea service, yet Clara noticed the clock had crept past seven while the baker’s van still hadn’t appeared at the gate.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Why does Clara feel isolated from the guests’ cheerful praise?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'She is silently worrying that the late baker’s van will spoil the celebration' },
        { id: 'B', label: 'She prefers broken tin cups over clean silver' },
        { id: 'C', label: 'She thinks seven o’clock arrives right after breakfast' },
        { id: 'D', label: 'She already hid all cakes inside the gatehouse' }
      ],
      answer: 'A'
    },
    hints: ['Look at the turning word "yet" separating guests’ enjoyment from Clara’s attention.', 'Her gaze keeps drifting to the late clock and empty gate.', 'As organiser, she carries silent worry alone.'],
    explanation: 'Guests admire tableware while Clara tracks the overdue baker’s van anxiously.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_11',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Motive Trap',
    title: 'Character Motive #11',
    sentences: [
      'Though offered first choice of the gleaming mountain bikes, Leo deliberately walked straight toward the scratched blue frame in the back corner.',
      '“That chain sounds smoothest,” he grinned, patting its oiled gears.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What does Leo’s choice show about how he judges things?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'He values reliable working performance over shiny brand-new looks' },
        { id: 'B', label: 'He didn’t notice any gleaming bikes standing in front' },
        { id: 'C', label: 'He enjoys riding squeaky rusty chains up hills' },
        { id: 'D', label: 'He dislikes bright blue paint cleanly' }
      ],
      answer: 'A'
    },
    hints: ['Compare "gleaming bikes" vs "scratched frame" with "smoothest chain / oiled gears".', 'Why walk deliberately past shiny paint to test gears?', 'Function matters more to him than surface shine.'],
    explanation: 'Choosing oiled mechanical smoothness over shiny paint shows practical wisdom.'
  }),
  makeSkillItem({
    id: 'y6_sk_inf_12',
    topicId: 'reading_y6_skill_inference',
    domain: 'inference',
    genre: 'Y6 Deep Inference · Proof Tap',
    title: 'Mood Shift Proof #12',
    sentences: [
      'The heavy oak gate groaned shut behind them, trapping the lantern’s faint yellow halo inside fog.',
      'Neither twin dared whisper while frost crackled overhead.',
      'Suddenly, a friendly bark pierced the mist and two warm paws bounded down the path.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence where the mood shifts suddenly from fear to relief.',
    clueSentenceIndex: 2,
    payload: {
      answerSentenceIndices: [2]
    },
    hints: ['Sentences 1 and 2 build dark fog and silent fear.', 'Which sentence breaks the tension with a friendly dog?', 'Click sentence 3.'],
    explanation: 'The "Suddenly, a friendly bark..." pivots the creepy fog straight into warmth and relief.'
  })
];
