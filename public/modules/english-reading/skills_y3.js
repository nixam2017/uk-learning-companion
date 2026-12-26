/**
 * Year 3 Stage 1 Bite-Sized Reading Skills (IXL-style 1–3 Sentence Micro-Extracts).
 * 4 sequential skill topics × 12 unique items = 48 micro-skill drills.
 */

const OBJ = {
  vocab: 'reading.year3.vocab_2a',
  retrieval: 'reading.year3.retrieval_2b',
  summary: 'reading.year3.summary_2c',
  inference: 'reading.year3.inference_2d',
  lang: 'reading.year3.language_2g'
};

function makeSkillItem({
  id,
  yearGroup = 'year3',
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

export const Y3_READING_SKILL_ITEMS = [
  // =========================================================================
  // SKILL 1: Word Clues & Similes (Context Clues 2a & Imagery 2g)
  // =========================================================================
  makeSkillItem({
    id: 'y3_sk_ctx_01',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · 1–2 Sentences',
    title: 'Context Clue #1',
    sentences: [
      'After walking three miles without a raincoat, Leo felt completely drenched.',
      'Water dripped from his sleeves onto the kitchen mat.'
    ],
    tier: 1,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'Use the surrounding clues. What does the highlighted word "drenched" mean?',
    clueSentenceIndex: 1,
    payload: {
      highlightTerm: 'drenched',
      options: [
        { id: 'A', label: 'Soaking wet' },
        { id: 'B', label: 'Fast asleep' },
        { id: 'C', label: 'Boiling hot' },
        { id: 'D', label: 'Super tidy' }
      ],
      answer: 'A'
    },
    hints: ['Look at sentence 2 for what happened on the kitchen mat.', 'He had no raincoat and water dripped off his sleeves.', '"drenched" means completely soaked with water.'],
    explanation: 'No raincoat plus water dripping from sleeves proves "drenched" means soaking wet.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_02',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · 1–2 Sentences',
    title: 'Context Clue #2',
    sentences: [
      'Grandma wrapped the fragile teacup in three thick layers of newspaper.',
      'She warned Amira not to drop the box because glass breaks easily.'
    ],
    tier: 1,
    objectiveId: OBJ.vocab,
    interactionMode: 'cloze',
    promptText: 'Choose the best meaning for "fragile":',
    clueSentenceIndex: 1,
    payload: {
      highlightTerm: 'fragile',
      sentenceParts: ['Here, "fragile" means something that is ', '.'],
      options: ['easily broken', 'very heavy', 'brand new', 'brightly painted'],
      answer: 'easily broken'
    },
    hints: ['Read why Grandma used three thick layers.', 'Sentence 2 warns it could break easily.', '"fragile" describes delicate objects that shatter easily.'],
    explanation: 'Thick wrapping and the warning about breaking show "fragile" means easily broken.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_03',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Simile Spotter',
    title: 'Simile Clue #3',
    sentences: [
      'The newborn fawn kept as still as a wooden statue behind the ferns.',
      'Not even a single ear twitched while the fox trotted past.'
    ],
    tier: 1,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'What does the simile "as still as a wooden statue" help you picture about the fawn?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'It stood frozen without moving a muscle' },
        { id: 'B', label: 'It was carved out of brown oak logs' },
        { id: 'C', label: 'It wanted to paint in a museum' },
        { id: 'D', label: 'It sprinted loudly across the path' }
      ],
      answer: 'A'
    },
    hints: ['Statues do not breathe or wiggle.', 'Sentence 2 confirms not even an ear twitched.', 'The comparison emphasises staying totally motionless to stay hidden.'],
    explanation: 'Statues never move; comparing the fawn to one highlights how frozen it stayed.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_04',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Find & Copy',
    title: 'Word Spotter #4',
    sentences: [
      'By noon, all six runners were famished after racing around the muddy field.',
      'They gobbled up two trays of warm cheese sandwiches in five minutes.'
    ],
    tier: 1,
    objectiveId: OBJ.vocab,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the single word meaning "extremely hungry".',
    clueSentenceIndex: 1,
    payload: {
      acceptedAnswers: ['famished']
    },
    hints: ['Look in sentence 1 for a describing word after "were".', 'Sentence 2 gives the clue: they gobbled up sandwiches quickly.', 'Copy only the one word ending in -ed.'],
    explanation: 'Gobbling two trays of sandwiches clues that "famished" means starving hungry.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_05',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · 2 Sentences',
    title: 'Context Clue #5',
    sentences: [
      'A timid squirrel edged toward the bench, ready to bolt back up the oak tree at the faintest crunch.',
      'Each tiny step stopped halfway as it checked the park.'
    ],
    tier: 2,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'What does "timid" tell us about the squirrel?',
    clueSentenceIndex: 0,
    payload: {
      highlightTerm: 'timid',
      options: [
        { id: 'A', label: 'Shy and easily frightened' },
        { id: 'B', label: 'Fierce and greedy' },
        { id: 'C', label: 'Clumsy and sleepy' },
        { id: 'D', label: 'Loud and clumsy' }
      ],
      answer: 'A'
    },
    hints: ['Notice it was ready to bolt at the faintest crunch.', 'Stopping every tiny step shows caution and nervousness.', '"timid" means shy or nervous.'],
    explanation: 'Being ready to flee at the smallest sound shows "timid" means shy and easily startled.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_06',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Simile Meaning',
    title: 'Simile Clue #6',
    sentences: [
      'As soon as the school bell rang, Noah’s backpack felt like a sack of boulders on his shoulders.',
      'He dragged his feet all the way up Elm Hill.'
    ],
    tier: 2,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'Why did the author compare Noah’s bag to "a sack of boulders"?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'To show it felt painfully heavy to carry' },
        { id: 'B', label: 'Because Noah collected grey gravel rocks in Maths' },
        { id: 'C', label: 'To explain the bag was torn open' },
        { id: 'D', label: 'Because the bag bounced softly like a pillow' }
      ],
      answer: 'A'
    },
    hints: ['Think about how heavy giant rocks (boulders) are.', 'Sentence 2 says he dragged his feet uphill.', 'The simile makes the reader feel the heavy weight.'],
    explanation: 'Boulders weigh a huge amount, matching how Noah struggled uphill.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_07',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Prefix Clue',
    title: 'Word Parts #7',
    sentences: [
      'The muddy puddles made the woodland path almost impassable in trainers.',
      'Even cyclists had to dismount and walk along the dry verge.'
    ],
    tier: 2,
    objectiveId: OBJ.vocab,
    interactionMode: 'cloze',
    promptText: 'Use the prefix im- and the context clue in sentence 2 to complete the meaning:',
    clueSentenceIndex: 1,
    payload: {
      highlightTerm: 'impassable',
      sentenceParts: ['If a path is impassable, it means you ', ' easily go along it.'],
      options: ['cannot', 'always', 'love to', 'speedily'],
      answer: 'cannot'
    },
    hints: ['Look at cyclists having to get off and walk around it.', 'The prefix im- means "not" before words like possible or passable.', 'Im-pass-able means not able to pass cleanly through.'],
    explanation: 'The prefix im- flips "passable" to "not passable", matched by cyclists walking round.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_08',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Simile Spotter',
    title: 'Word Spotter #8',
    sentences: [
      'Her woollen scarf trailed behind her like a crimson banner in the October wind.',
      'The bright red wool glowed against the grey mist.'
    ],
    tier: 2,
    objectiveId: OBJ.lang,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the single word in sentence 1 that means "deep bright red".',
    clueSentenceIndex: 1,
    payload: {
      acceptedAnswers: ['crimson']
    },
    hints: ['Look at sentence 2 for a colour clue: "bright red wool".', 'Now find the rarer synonym in sentence 1 before "banner".', '"crimson" means rich red.'],
    explanation: 'Sentence 2 glosses "crimson" directly as "bright red".'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_09',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Precision Choice',
    title: 'Context Clue #9',
    sentences: [
      'While the other pupils chatted excitedly, Tariq lingered beside the bookcase.',
      'He gently straightened three crooked spines before turning out the library light.'
    ],
    tier: 3,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'What does "lingered" mean in this scene?',
    clueSentenceIndex: 1,
    payload: {
      highlightTerm: 'lingered',
      options: [
        { id: 'A', label: 'Stayed behind longer than the others' },
        { id: 'B', label: 'Sprinted straight out the fire door' },
        { id: 'C', label: 'Yelled across the corridor' },
        { id: 'D', label: 'Dropped every book on the floor' }
      ],
      answer: 'A'
    },
    hints: ['Everyone else left or chatted while he stayed to tidy spines and turn out the light.', 'Compare "While the others..." with Tariq staying at the end.', '"lingered" means taking extra time to stay behind.'],
    explanation: 'Fixing the books and switching off the light last proves Tariq stayed behind gently.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_10',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Metaphor Check',
    title: 'Word Picture #10',
    sentences: [
      'At dusk, a blanket of thick sea mist crept silently across the harbour pier.',
      'Within minutes, even the bright green fishing boats vanished from sight.'
    ],
    tier: 3,
    objectiveId: OBJ.lang,
    interactionMode: 'mcq',
    promptText: 'Why does the writer describe the mist as "a blanket" that "crept"?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'To show it spread slowly and smoothly covered everything out of sight' },
        { id: 'B', label: 'Because fishermen hung wet wool blankets on hooks' },
        { id: 'C', label: 'To prove the night air felt warm and cosy' },
        { id: 'D', label: 'Because fierce waves slammed against the lighthouse' }
      ],
      answer: 'A'
    },
    hints: ['A blanket covers what lies underneath completely.', '"crept silently" gives an image of slow, quiet movement.', 'Sentence 2 confirms boats disappeared under the covering mist.'],
    explanation: '"Blanket" evokes full coverage and "crept" evokes slow, silent spreading.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_11',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Contrasting Clues',
    title: 'Context Clue #11',
    sentences: [
      'Unlike his boisterous cousin who splashed wildly in every wave, Sam remained serene on the pebbles.',
      'He watched the quiet horizon without making a sound.'
    ],
    tier: 3,
    objectiveId: OBJ.vocab,
    interactionMode: 'mcq',
    promptText: 'Notice the contrast word "Unlike". What does "serene" most closely mean?',
    clueSentenceIndex: 0,
    payload: {
      highlightTerm: 'serene',
      options: [
        { id: 'A', label: 'Calm and peaceful' },
        { id: 'B', label: 'Wet and sandy' },
        { id: 'C', label: 'Noisy and rough' },
        { id: 'D', label: 'Furious and red' }
      ],
      answer: 'A'
    },
    hints: ['"Unlike his boisterous cousin..." signals an opposite personality!', 'The cousin splashed wildly; Sam stayed silent watching the horizon.', 'The opposite of wild and noisy is calm and peaceful ("serene").'],
    explanation: 'Contrast clues ("Unlike") and "quiet horizon" show "serene" means calm and peaceful.'
  }),
  makeSkillItem({
    id: 'y3_sk_ctx_12',
    topicId: 'reading_y3_skill_context',
    domain: 'vocab',
    genre: 'Word Clues · Evidence Tap',
    title: 'Clue Finder #12',
    sentences: [
      'The desert travellers trudged across dunes beneath a fierce midday sun.',
      'Every canteen sat bone-dry by lunchtime.',
      'Even a tiny drop of cool shade felt like pure treasure.'
    ],
    tier: 3,
    objectiveId: OBJ.vocab,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence that proves the travellers had run completely out of drinking water.',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Look for a word meaning water bottle.', 'A "canteen" carries water.', 'Sentence 2 says every canteen was "bone-dry".'],
    explanation: '"Every canteen sat bone-dry" explicitly proves all drinking water was gone.'
  }),

  // =========================================================================
  // SKILL 2: Story Order & Main Idea (Sequencing & Summary 2c)
  // =========================================================================
  makeSkillItem({
    id: 'y3_sk_seq_01',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Sequence · Time Words',
    title: 'Story Order #1',
    sentences: [
      'First, Sienna rinsed the muddy strawberries under cold tap water.',
      'Next, she hulled off the green leaves with a plastic knife.',
      'Finally, she spooned thick yoghurt over the bowl.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'What did Sienna do RIGHT AFTER rinsing the strawberries?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Took off the green leaves' },
        { id: 'B', label: 'Ate the empty bowl' },
        { id: 'C', label: 'Spooned thick yoghurt on top' },
        { id: 'D', label: 'Turned on the hot oven' }
      ],
      answer: 'A'
    },
    hints: ['Track time clues: First -> Next -> Finally.', 'Rinsing happened First.', 'Look at the "Next," sentence for step 2.'],
    explanation: 'Time connectives show rinsing was step 1 and removing green leaves happened Next.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_02',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Main Idea · Non-Fiction',
    title: 'Main Idea #2',
    sentences: [
      'Red squirrels spend crisp autumn mornings burying hazelnuts beneath tree roots.',
      'They do not hibernate all winter.',
      'Instead, they wake on mild days to dig up their hidden food stores.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'What is this short paragraph MAINLY about?',
    clueSentenceIndex: 2,
    payload: {
      options: [
        { id: 'A', label: 'How red squirrels store and eat food for winter' },
        { id: 'B', label: 'Why oak trees lose green leaves in autumn' },
        { id: 'C', label: 'How bears sleep soundly inside dark caves' },
        { id: 'D', label: 'Where children buy bags of roasted hazelnuts' }
      ],
      answer: 'A'
    },
    hints: ['A main idea covers all three sentences, not just one tiny detail.', 'All three sentences talk about red squirrels and their winter food habits.', 'Pick the option wrapping those together.'],
    explanation: 'Burying nuts, not hibernating, and digging up winter stores all fit option A.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_03',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Sequence · What Happened First?',
    title: 'Story Order #3',
    sentences: [
      'Before Ben packed his swimsuit, he checked the weather forecast on his tablet.',
      'Seeing bright sunshine icons, he zipped up his bag and biked down to the lido.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Which action happened FIRST in time?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Checking the weather forecast on his tablet' },
        { id: 'B', label: 'Packing his swimsuit in his bag' },
        { id: 'C', label: 'Biking down to the outdoor pool' },
        { id: 'D', label: 'Diving straight into the water' }
      ],
      answer: 'A'
    },
    hints: ['Watch out for the word "Before"! Writers sometimes flip sentence order.', '"Before Ben packed..., he checked..." means checking came BEFORE packing.', 'Check -> Pack -> Bike.'],
    explanation: '"Before he packed" signals checking the forecast came first.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_04',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Main Idea · Best Title',
    title: 'Headline Pick #4',
    sentences: [
      'Bumblebees shake flower blossoms with rapid wing buzzes to loosen pollen dust.',
      'That sticky yellow powder clings to their furry legs as they fly from bloom to bloom.'
    ],
    tier: 1,
    objectiveId: OBJ.summary,
    interactionMode: 'cloze',
    promptText: 'Pick the clearest title for this nature card:',
    clueSentenceIndex: 0,
    payload: {
      sentenceParts: ['Best Title: ', ''],
      options: ['How Bumblebees Collect and Carry Pollen', 'Why Honey Tastes Sweet on Toast', 'Winter Weather Forecast in Devon', 'How to Build a Wooden Birdbox'],
      answer: 'How Bumblebees Collect and Carry Pollen'
    },
    hints: ['Look for the two key nouns repeated across both sentences.', 'Both sentences describe bees shaking loose and carrying pollen.', 'Avoid titles about honey or birdboxes.'],
    explanation: 'Both sentences explain pollen collection and transfer.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_05',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Sequence · Chronological Trap',
    title: 'Story Order #5',
    sentences: [
      'Lily proudly placed the gold trophy on the shelf as soon as she got home.',
      'Earlier that afternoon, she had run the fastest 400-metre lap of her life.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Even though it is written in sentence 2, what happened EARLIEST in the day?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Running her fastest 400-metre race' },
        { id: 'B', label: 'Placing the gold trophy on her bedroom shelf' },
        { id: 'C', label: 'Arriving back at her front door' },
        { id: 'D', label: 'Getting ready for bed after dinner' }
      ],
      answer: 'A'
    },
    hints: ['Look at the clue words starting sentence 2: "Earlier that afternoon...".', 'Flashback clues show the real order in time, not print order.', 'She had to win the race BEFORE bringing the trophy home!'],
    explanation: '"Earlier that afternoon" points back to the race before coming home.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_06',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Main Idea · Detail vs Whole',
    title: 'Main Idea #6',
    sentences: [
      'Building a backyard bug hotel helps solitary bees and ladybirds survive frosty nights.',
      'Hollow bamboo canes provide snug tunnels, while dry pine cones shelter beetles.',
      'Adding terracotta pot shards near the bottom creates cool shade for frogs too.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Which summary captures the WHOLE paragraph rather than just one small detail?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Different garden materials in a bug hotel give useful shelter to many small creatures' },
        { id: 'B', label: 'Bamboo canes are always hollow inside' },
        { id: 'C', label: 'Frogs like sitting inside flowerpots' },
        { id: 'D', label: 'Winter nights in Britain can get frosty' }
      ],
      answer: 'A'
    },
    hints: ['Options B, C, and D only copy one tiny piece of the paragraph.', 'Sentence 1 states the big idea; sentences 2–3 give examples.', 'Pick the statement covering bees, beetles, and frogs together.'],
    explanation: 'A true main idea unites every example (bamboo, cones, pots) under shelter for wildlife.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_07',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Sequence · Step-by-Step',
    title: 'Order of Events #7',
    sentences: [
      '1) Draw two wide wings onto recycled cereal card.',
      '2) Cut carefully around the bold pencil outline.',
      '3) Tape both paper wings onto an empty cardboard tube.',
      '4) Paint silver racing stripes down the sides.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Why MUST step 2 happen before step 3?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'You need the cut-out cardboard wings loose before taping them to the tube' },
        { id: 'B', label: 'Scissors only cut silver paint nicely' },
        { id: 'C', label: 'Tape dissolves pencil marks cleanly' },
        { id: 'D', label: 'Tubes roll away faster with unpainted wings' }
      ],
      answer: 'A'
    },
    hints: ['Imagine taping an entire uncut cereal box onto a roll!', 'Cutting separates the wings cleanly first so they attach neatly.', 'Think logically about the craft sequence.'],
    explanation: 'Cutting the drawn wings out of the board lets you attach them cleanly to the tube.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_08',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Sequence · Evidence Tap',
    title: 'Sequence Proof #8',
    sentences: [
      'The train conductor blew his shrill silver whistle across Platform 3.',
      'Doors hissed shut one carriage after another.',
      'Gradually, the heavy green locomotive rolled away beneath the glass roof.'
    ],
    tier: 2,
    objectiveId: OBJ.summary,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence showing what happened BETWEEN the whistle blowing and the train moving.',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Sentence 1 is the whistle; sentence 3 is rolling away.', 'Pick the middle event directly between them.', 'Click sentence 2.'],
    explanation: 'The doors hissing shut happened cleanly between the whistle and departure.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_09',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Main Idea · Odd Sentence Out',
    title: 'Main Idea #9',
    sentences: [
      'Roman towns featured heated public bathhouses fed by stone aqueducts.',
      'Citizens met in a busy central marketplace called the forum.',
      'Straight paved streets connected one town cleanly to the next.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Suppose we add ONE more sentence to keep the SAME main idea. Which sentence fits best?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Many towns also boasted tiled amphitheatres where crowds gathered.' },
        { id: 'B', label: 'Modern trains reach London in under two hours.' },
        { id: 'C', label: 'I enjoy eating cheesy pizza on Fridays.' },
        { id: 'D', label: 'Arctic polar bears swim in icy oceans.' }
      ],
      answer: 'A'
    },
    hints: ['What do all three existing sentences describe?', 'They all describe key features of Roman towns!', 'Only option A adds another feature of a Roman town.'],
    explanation: 'Amphitheatres fit seamlessly alongside Roman bathhouses, forums, and streets.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_10',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Sequence · Multi-Clue Order',
    title: 'Story Order #10',
    sentences: [
      'Until the floodwaters finally dropped at noon, nobody could cross the stone bridge.',
      'Once the village road reopened, farmers hurried tractors across to deliver fresh milk.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Put the three events in true time order (1st -> 2nd -> 3rd):',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: '1. Bridge flooded -> 2. Water dropped at noon -> 3. Farmers drove across' },
        { id: 'B', label: '1. Farmers drove across -> 2. Bridge flooded -> 3. Water dropped' },
        { id: 'C', label: '1. Water dropped -> 2. Bridge flooded -> 3. Road closed forever' },
        { id: 'D', label: '1. Road reopened -> 2. Milk delivered -> 3. Noon arrived' }
      ],
      answer: 'A'
    },
    hints: ['Start before noon: why couldn’t anyone cross at first?', 'Wait for "water dropped at noon" -> "reopened" -> "hurried tractors across".', 'Trace cause to opening to delivery.'],
    explanation: 'Floodwater blocked crossings until noon, allowing farmers across afterwards.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_11',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Summary · 6-Word Gist',
    title: 'Main Idea #11',
    sentences: [
      'A tiny robin hops straight onto gardeners’ spades because dug soil turns up plump earthworms.',
      'Instead of fearing noisy boots, this clever garden bird treats human digging like a free café!'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'mcq',
    promptText: 'Which option sums up this extract accurately without adding untruths?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Robins follow gardeners closely because digging uncovers worms to eat' },
        { id: 'B', label: 'Every garden bird sits cheerfully inside busy indoor cafés' },
        { id: 'C', label: 'Earthworms chase noisy boots across vegetable gardens' },
        { id: 'D', label: 'Gardeners dislike robins standing near shiny metal spades' }
      ],
      answer: 'A'
    },
    hints: ['Look carefully at figurative language ("free café"): there isn’t a real indoor café!', 'Stick strictly to true facts from sentence 1.', 'Option A accurately captures the cause and gist.'],
    explanation: 'Option A translates the playful "free café" comparison into an accurate factual summary.'
  }),
  makeSkillItem({
    id: 'y3_sk_seq_12',
    topicId: 'reading_y3_skill_sequence',
    domain: 'summary',
    genre: 'Main Idea · Word Spotter',
    title: 'Summary Copy #12',
    sentences: [
      'Recycled glass bottles are crushed, melted in blazing furnaces, and poured into brand-new jars.',
      'This clever recycling loop saves huge amounts of sand and factory energy.'
    ],
    tier: 3,
    objectiveId: OBJ.summary,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the two words in sentence 2 naming the repeating circular process of reusing glass.',
    clueSentenceIndex: 1,
    payload: {
      acceptedAnswers: ['recycling loop']
    },
    hints: ['Read sentence 2 carefully.', 'Look directly after "clever".', 'Copy the exact two-word noun phrase ending in "loop".'],
    explanation: '"recycling loop" concisely labels the crushed -> melted -> remade cycle.'
  }),

  // =========================================================================
  // SKILL 3: Cause, Effect & Author's Purpose (Retrieval & Text Structure 2b/2f)
  // =========================================================================
  makeSkillItem({
    id: 'y3_sk_cp_01',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Cause & Effect · Everyday',
    title: 'Cause & Effect #1',
    sentences: [
      'Because Ollie left the freezer door ajar all morning, every lolly melted into sticky syrup.',
      'Now he checks for a firm click every time he shuts it.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Why did the ice lollies melt?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'The freezer door was left slightly open all morning' },
        { id: 'B', label: 'There was a sudden lightning blackout' },
        { id: 'C', label: 'Ollie boiled them on the stove' },
        { id: 'D', label: 'His dog opened the fridge latch' }
      ],
      answer: 'A'
    },
    hints: ['Spot the cause connector starting sentence 1: "Because...".', '"ajar" means slightly open.', 'Sentence 1 tells the exact reason cleanly.'],
    explanation: 'The clause after "Because" explains leaving the door ajar caused melting.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_02',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Author’s Purpose · Posters',
    title: 'Writer Purpose #2',
    sentences: [
      'DON’T MISS SATURDAY’S VILLAGE BOOK SWAP!',
      'Bring one clean paperback and go home with three exciting new adventures for free!'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'What is the writer’s MAIN purpose in this flyer?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'To persuade people to come along to the book swap' },
        { id: 'B', label: 'To teach readers how glue binds hardback pages' },
        { id: 'C', label: 'To tell a spooky bedtime ghost story' },
        { id: 'D', label: 'To warn cyclists about wet leaves' }
      ],
      answer: 'A'
    },
    hints: ['Notice shouting capitals ("DON’T MISS..."), exclamation marks, and tempting offers ("for free!").', 'Writers use Persuasion (PIE: Persuade, Inform, Entertain) to get you to join in.', 'Pick the purpose matching a lively event invite.'],
    explanation: 'Urgent hooks and enticing rewards aim to persuade families to attend.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_03',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Author’s Purpose · Facts',
    title: 'Writer Purpose #3',
    sentences: [
      'Hedgehogs grow roughly five to seven thousand sharp spines along their backs.',
      'Each hollow spine bends softly like a spring if the animal tumbles down a bank.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'cloze',
    promptText: 'Identify why the author wrote these facts:',
    clueSentenceIndex: 0,
    payload: {
      sentenceParts: ['The author’s main goal here is to ', ' readers about hedgehogs.'],
      options: ['inform', 'persuade', 'scare', 'sell tickets to'],
      answer: 'inform'
    },
    hints: ['Count the facts given (exact spine numbers, hollow structure).', 'There are no jokes or persuasive adverts here.', 'Fact-packed writing is written to inform.'],
    explanation: 'Objective facts and numbers signal non-fiction written to inform.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_04',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Cause & Effect · Find & Copy',
    title: 'Cause Spotter #4',
    sentences: [
      'High spring tides washed shiny driftwood logs right onto Pebble Cove.',
      'As a result, local sculptors collected twisted branches for free all weekend.'
    ],
    tier: 1,
    objectiveId: OBJ.retrieval,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the three-word cause-and-effect phrase starting sentence 2.',
    clueSentenceIndex: 1,
    payload: {
      acceptedAnswers: ['as a result']
    },
    hints: ['Look at the very first three words of sentence 2.', 'Phrases like "As a result" link a cause to its effect.', 'Do not include the comma.'],
    explanation: '"As a result" signals the consequence flowing from the high spring tides.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_05',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Author’s Purpose · Narrative',
    title: 'Writer Purpose #5',
    sentences: [
      'Barney the sheepdog tried wearing Grandpa’s striped sunhat, tripped over his own floppy ears, and skidded straight into the flowerbed!',
      'Wait until you see where the watering can landed!'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Which purpose best fits this cheerful story clip?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'To entertain the reader with a funny scene' },
        { id: 'B', label: 'To instruct farmers how to shear thick sheep wool' },
        { id: 'C', label: 'To persuade people never to own floppy-eared dogs' },
        { id: 'D', label: 'To inform pupils of exact UK rainfall totals' }
      ],
      answer: 'A'
    },
    hints: ['Look at the playful comedy: a dog wearing a sunhat and skidding into flowers!', 'Funny, imaginative stories aim to entertain.', 'PIE = Persuade, Inform, Entertain.'],
    explanation: 'Slapstick action and a teasing hook ("Wait until you see...") entertain readers.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_06',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Cause & Effect · Science Link',
    title: 'Effect Predictor #6',
    sentences: [
      'Plants absorb water through delicate root hairs deep in damp soil.',
      'If a potted fern’s soil turns completely dry for two weeks, water cannot climb up to its leaves.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'What is the direct CAUSE mentioned in sentence 2?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'The potted fern’s soil drying out completely for two weeks' },
        { id: 'B', label: 'Leaves drooping and turning crisp brown' },
        { id: 'C', label: 'Rain soaking into a muddy forest floor' },
        { id: 'D', label: 'Root hairs turning dark purple' }
      ],
      answer: 'A'
    },
    hints: ['Cause = WHAT makes something happen; Effect = WHAT happens afterwards.', 'Look directly after the word "If...".', 'Dry soil (cause) -> water cannot reach leaves (effect).'],
    explanation: 'Dry soil comes first ("If... turns dry") and causes water shortage in leaves.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_07',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Text Purpose · Signs & Rules',
    title: 'Notice Check #7',
    sentences: [
      'LIBRARY QUIET ZONE: Please set phones to silent, tuck chairs neatly beneath tables, and place finished books inside the red return trolley.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Who is this short sign written for, and why?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'For library visitors, to instruct them clearly on how to behave and return books' },
        { id: 'B', label: 'For builders painting red wheels on shopping trolleys' },
        { id: 'C', label: 'To entertain babies with rhymes before naptime' },
        { id: 'D', label: 'To sell second-hand wooden chairs online' }
      ],
      answer: 'A'
    },
    hints: ['Count the imperative bossy verbs: "set", "tuck", "place".', 'Signs in rooms explain rules/instructions to visitors.', 'Option A matches audience + purpose cleanly.'],
    explanation: 'Polite imperative verbs tell library users exact routines to follow.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_08',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Cause & Effect · Evidence Tap',
    title: 'Cause Proof #8',
    sentences: [
      'Heavy frost painted fern patterns across the classroom windows.',
      'Consequently, Year 3 postponed their outdoor seed planting until Tuesday.',
      'Everyone drew colourful seed packets inside instead.'
    ],
    tier: 2,
    objectiveId: OBJ.retrieval,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence telling the EFFECT (what changed because of the frost).',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Sentence 1 states the frosty weather (the cause).', 'Look for the signal word "Consequently,".', 'Sentence 2 states the delayed planting effect.'],
    explanation: '"Consequently, Year 3 postponed..." directly states the effect of the frost.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_09',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Cause & Effect · Tricky Order',
    title: 'Reason & Result #9',
    sentences: [
      'The referee blew full-time three minutes late since two players needed icy water breaks for muddy grazes.'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Which happened as the EFFECT (final outcome) in this sentence?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'The full-time whistle blew three minutes later than usual' },
        { id: 'B', label: 'Two players tripped over shoelaces on the sideline' },
        { id: 'C', label: 'The coach forgot his metal stopwatch in the car' },
        { id: 'D', label: 'It rained heavily throughout the entire match' }
      ],
      answer: 'A'
    },
    hints: ['Notice the joining word "since" works just like "because"!', 'Water breaks (cause) -> three minutes added before whistle (effect).', 'Do not confuse cause and effect when the effect is written first!'],
    explanation: 'Stops for grazes caused the extra time; the late whistle is the effect.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_10',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Author’s Purpose · Persuasive Tricks',
    title: 'Persuasion Check #10',
    sentences: [
      'Every plastic straw you swap for a sturdy metal one keeps one more piece of litter out of our bright blue Cornish coves.',
      'Join our school eco-pledge today!'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'How does the author try to persuade the reader here?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'By speaking directly with "you / our" and calling the reader to take action' },
        { id: 'B', label: 'By listing factory temperatures for melting stainless steel' },
        { id: 'C', label: 'By joking about a pirate ship made out of straws' },
        { id: 'D', label: 'By giving strict step-by-step washing-up rules' }
      ],
      answer: 'A'
    },
    hints: ['Spot pronouns like "you" and "our bright blue Cornish coves".', 'Look at the final command: "Join our school eco-pledge today!"', 'Direct address + call to action are classic persuasive techniques.'],
    explanation: 'Direct address ("you") and "Join... today!" persuade readers to act.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_11',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Retrieval · Spot the Detail',
    title: 'Fact Spotter #11',
    sentences: [
      'Opened in 1924, the tiny lighthouse on St Ives pier flashes twice every ten seconds to warn harbour boats away from hidden rocks.'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the exact four-digit year the tiny lighthouse opened.',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['1924']
    },
    hints: ['Scan the start of the sentence right after "Opened in".', 'Copy just the four digits.', 'Answer: 1924.'],
    explanation: '"Opened in 1924" directly supplies the opening year.'
  }),
  makeSkillItem({
    id: 'y3_sk_cp_12',
    topicId: 'reading_y3_skill_cause_purpose',
    domain: 'retrieval',
    genre: 'Author’s Purpose · Tone',
    title: 'Purpose & Audience #12',
    sentences: [
      'Caution: Strong cliff gusts expected across West Cornwall all afternoon.',
      'Hold children’s hands near unfenced coastal paths and avoid steep wet grass.'
    ],
    tier: 3,
    objectiveId: OBJ.retrieval,
    interactionMode: 'mcq',
    promptText: 'Why did the council issue this text?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'To warn coastal walkers of real wind danger and advise safe care' },
        { id: 'B', label: 'To entertain holidaymakers with cliffside legends' },
        { id: 'C', label: 'To advertise luxury kite shops in Cornwall' },
        { id: 'D', label: 'To record average wind speeds from 1950' }
      ],
      answer: 'A'
    },
    hints: ['Start with the first alert word: "Caution:".', 'Notice practical safety advice in sentence 2.', 'Warning + safety instructions protect walkers.'],
    explanation: '"Caution" and specific path safety advice mark an urgent safety warning.'
  }),

  // =========================================================================
  // SKILL 4: Character Clues & Inference (Actions & Dialogue 2d)
  // =========================================================================
  makeSkillItem({
    id: 'y3_sk_inf_01',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Body Language',
    title: 'Feeling Detective #1',
    sentences: [
      'Maya tapped her pencil faster and faster while checking the wall clock every five seconds.',
      'Her foot bounced non-stop beneath her desk.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'The writer doesn’t name Maya’s feeling. From her actions, how does she feel?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Impatient or anxious waiting for time to pass' },
        { id: 'B', label: 'Sound asleep after running outside' },
        { id: 'C', label: 'Delighted to sit quietly for another hour' },
        { id: 'D', label: 'Confused about how pencils are sharpened' }
      ],
      answer: 'A'
    },
    hints: ['Clue 1: Tapping fast. Clue 2: Checking the clock every five seconds. Clue 3: Bouncing foot.', 'Put those physical clues together!', 'Checking the clock constantly signals eagerness/impatience or nerves.'],
    explanation: 'Clock-watching, pencil-tapping, and foot-bouncing strongly signal impatience or nerves.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_02',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Generosity',
    title: 'Character Trait #2',
    sentences: [
      'Even though Theo had been queuing twenty minutes for the last blueberry muffin, he spotted a crying toddler who had dropped his bun.',
      'Without hesitating, Theo handed his warm muffin over.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'cloze',
    promptText: 'Theo’s action shows his character best:',
    clueSentenceIndex: 1,
    payload: {
      sentenceParts: ['Theo’s choice shows he is ', ' even when it costs him a treat.'],
      options: ['kind and generous', 'selfish and rude', 'grumpy and careless', 'afraid of bakers'],
      answer: 'kind and generous'
    },
    hints: ['He waited 20 minutes for that muffin, yet gave it away immediately.', 'Giving up something precious to cheer someone up shows a caring heart.', 'Pick the trait matching selfless kindness.'],
    explanation: 'Giving away the hard-earned last muffin demonstrates kindness and generosity.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_03',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Dialogue',
    title: 'Dialogue Clue #3',
    sentences: [
      '“Oh, sure—because stepping into freezing puddles in new white trainers is clearly my dream morning!” muttered Jack, squinting down at his soggy socks.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Does Jack really think splashing his new trainers was a "dream morning"?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'No — he is being sarcastic and actually feels annoyed' },
        { id: 'B', label: 'Yes — he loves ruining brand-new shoes' },
        { id: 'C', label: 'He hopes to go swimming in school uniform' },
        { id: 'D', label: 'He cannot see his own white trainers' }
      ],
      answer: 'A'
    },
    hints: ['Check HOW he spoke: "muttered", "squinting down at his soggy socks".', 'Does someone squinting and muttering really enjoy cold soggy feet?', 'Saying the opposite of what you mean when annoyed is sarcasm.'],
    explanation: 'His muttering and squinting prove he was annoyed, using "dream morning" sarcastically.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_04',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Evidence Tap',
    title: 'Proof Tap #4',
    sentences: [
      'The classroom burst into cheers for the spelling finalists.',
      'Behind her music folder, Ruby tucked her chin down and hid two trembling hands inside her jumper sleeves.',
      'Miss Patel gave her a gentle nod.'
    ],
    tier: 1,
    objectiveId: OBJ.inference,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence that gives clear clues that Ruby felt shy or nervous.',
    clueSentenceIndex: 1,
    payload: {
      answerSentenceIndices: [1]
    },
    hints: ['Look for physical clues: hiding behind a folder, trembling hands.', 'Which sentence describes Ruby’s body language?', 'Click sentence 2.'],
    explanation: 'Tucking her chin behind a folder and trembling hands reveal shy nerves.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_05',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Motive',
    title: 'Inferring Why #5',
    sentences: [
      'Seeing dark storm clouds piling behind the hill, Dad briskly folded the picnic rug and tossed the crisps back into the coolbag.',
      '“Race you to the car before the first drops!” he laughed.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Why did Dad suddenly turn packing up into a race?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'He wanted everyone safely inside the car before rain poured down, while keeping it fun' },
        { id: 'B', label: 'He had forgotten to pack any crisps from home' },
        { id: 'C', label: 'He was angry at the grass for feeling dry' },
        { id: 'D', label: 'He planned to sleep inside the coolbag' }
      ],
      answer: 'A'
    },
    hints: ['Clue 1: Dark storm clouds. Clue 2: Before the first drops. Clue 3: He laughed!', 'Why run to the car when dark clouds arrive?', 'Laughing keeps kids cheerful instead of worried while rushing out of the rain.'],
    explanation: 'Seeing storm clouds explains rushing to beat the rain, and laughing keeps the rush cheerful.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_06',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Guilt vs Pride',
    title: 'Character Clues #6',
    sentences: [
      'The moment Mum entered the conservatory, Toby’s eyes darted to the cracked plant pot under the window, then straight down to his shoes.',
      'He swallowed silently and slid his muddy trowel behind his back.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What can we infer happened right before Mum walked in?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Toby accidentally cracked the pot while using the trowel and feels guilty' },
        { id: 'B', label: 'Mum dropped the trowel on Toby’s shiny trainers' },
        { id: 'C', label: 'Toby built a wooden bench for the conservatory' },
        { id: 'D', label: 'A gust of wind polished his muddy boots' }
      ],
      answer: 'A'
    },
    hints: ['Check his guilty gestures: eyes darting away, hiding the muddy trowel behind his back.', 'Why hide a gardening trowel beside a cracked flowerpot?', 'Putting clues together reveals he broke it by mistake.'],
    explanation: 'Avoiding eye contact and hiding the muddy trowel near the broken pot signal guilty awareness.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_07',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Weather/Setting',
    title: 'Setting Inference #7',
    sentences: [
      'Every wooden bench wore a sparkling white cap.',
      'When Zara stepped onto the playground grass, each footprint left a crisp crunch and her breath curled into tiny silver clouds.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'What season and temperature can you infer even though neither word is printed?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Freezing winter morning with frost or light snow' },
        { id: 'B', label: 'Boiling August beach afternoon' },
        { id: 'C', label: 'Rainy spring puddle walk' },
        { id: 'D', label: 'Warm summer thunderstorm' }
      ],
      answer: 'A'
    },
    hints: ['Clue 1: Benches wearing sparkling white caps. Clue 2: Crunch under foot. Clue 3: Visible breath.', 'When can you see your breath in the air and hear frost/snow crunch?', 'Zero or sub-zero winter temperatures!'],
    explanation: 'White caps, crunchy grass, and misty breath prove sub-zero wintry weather.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_08',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Copy Phrase',
    title: 'Clue Copy #8',
    sentences: [
      'Mr Briggs stepped onto the creaking wooden stage clutching his violin like an old treasure chest.',
      'Not one speck of dust rested on its polished varnish.'
    ],
    tier: 2,
    objectiveId: OBJ.inference,
    interactionMode: 'find-and-copy',
    promptText: 'Find and copy the three words in sentence 1 showing how precious Mr Briggs felt his violin was.',
    clueSentenceIndex: 0,
    payload: {
      acceptedAnswers: ['old treasure chest', 'an old treasure chest']
    },
    hints: ['Look at the simile at the end of sentence 1 after "like an".', 'People guard treasure chests carefully!', 'Copy the three words naming the precious object: "old treasure chest".'],
    explanation: 'Comparing his violin to an "old treasure chest" shows how deeply he values it.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_09',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Prediction',
    title: 'What Next? #9',
    sentences: [
      'Amira stared at the torn treasure map whose bottom corner had fallen behind Grandpa’s heavy oak dresser.',
      'She squeezed her fingers cleanly into the gap, felt crisp old parchment brush her knuckles, and grinned.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Based on the clues, what is MOST LIKELY to happen next?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'Amira will pull out the missing piece and join it to the rest of the map' },
        { id: 'B', label: 'Amira will throw the wooden dresser into the sea' },
        { id: 'C', label: 'Grandpa will paint all maps green forever' },
        { id: 'D', label: 'She will stop looking because nothing is behind the dresser' }
      ],
      answer: 'A'
    },
    hints: ['Look at what her fingertips touched: "crisp old parchment".', 'And notice her reaction: she "grinned"!', 'Good predictions always follow directly from the clues already planted.'],
    explanation: 'Touching crisp parchment and grinning confirms she found the missing map scrap.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_10',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Shifting Feelings',
    title: 'Mood Shift #10',
    sentences: [
      'Before opening the parcel, Sam sighed softly because his Aunt usually knitted scratchy woollen scarves.',
      'Yet the moment purple comic-book corners peeked past the brown tape, his eyes lit up like sparklers.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'How did Sam’s mood change from sentence 1 to sentence 2?',
    clueSentenceIndex: 1,
    payload: {
      options: [
        { id: 'A', label: 'From mildly disappointed / unenthusiastic to thrilled and excited' },
        { id: 'B', label: 'From cheerful to furious' },
        { id: 'C', label: 'From terrified to completely bored' },
        { id: 'D', label: 'From jealous to tired' }
      ],
      answer: 'A'
    },
    hints: ['Sentence 1: "sighed softly" expecting a scratchy scarf.', 'Sentence 2 ("Yet"): "eyes lit up like sparklers" at the comic book!', 'Track the "Before -> Yet" shift cleanly.'],
    explanation: 'Expecting a scratchy scarf left him flat, while spotting comics sparked pure delight.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_11',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Inference Reasoning',
    title: 'Deep Clue #11',
    sentences: [
      'Even after winning the bake-off ribbon, Chloe spent breaktime helping clean flour off her rival’s messy bench without anyone asking.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'mcq',
    promptText: 'Which word best sums up Chloe’s sportsmanship?',
    clueSentenceIndex: 0,
    payload: {
      options: [
        { id: 'A', label: 'Gracious and thoughtful' },
        { id: 'B', label: 'Boastful and vain' },
        { id: 'C', label: 'Forgetful and clumsy' },
        { id: 'D', label: 'Fiercely competitive' }
      ],
      answer: 'A'
    },
    hints: ['She didn’t gloat over winning; she helped her rival quietly without being asked.', 'Gracious winners treat rivals kindly.', 'Pick the pair showing quiet kindness.'],
    explanation: 'Helping a rival quietly after winning proves she is gracious and thoughtful.'
  }),
  makeSkillItem({
    id: 'y3_sk_inf_12',
    topicId: 'reading_y3_skill_inference',
    domain: 'inference',
    genre: 'Character Clues · Evidence Tap',
    title: 'Proof Tap #12',
    sentences: [
      'Captain Patel spread the sea chart flat across the lantern-lit table.',
      'A heavy smudge over Rocky Point prevented anyone from reading the depth numbers cleanly.',
      'Quickly, he reached inside his coat for a spare rolled map.'
    ],
    tier: 3,
    objectiveId: OBJ.inference,
    interactionMode: 'passage-evidence',
    promptText: 'Tap the sentence that proves Captain Patel came prepared for an emergency.',
    clueSentenceIndex: 2,
    payload: {
      answerSentenceIndices: [2]
    },
    hints: ['Look at which sentence shows foresight before the voyage.', 'Why did he happen to have a spare rolled map already inside his coat?', 'Click sentence 3.'],
    explanation: 'Carrying a spare backup map in his coat proves Captain Patel prepared carefully.'
  })
];
