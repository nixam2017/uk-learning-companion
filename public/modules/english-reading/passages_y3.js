import { buildPassage } from './curriculum.js';

const OBJ = {
  vocab: 'reading.year3.vocab_2a',
  retrieval: 'reading.year3.retrieval_2b',
  summary: 'reading.year3.summary_2c',
  inference: 'reading.year3.inference_2d',
  lang: 'reading.year3.language_2g'
};

export const Y3_PASSAGES = [
  // =========================================================================
  // PASSAGE 1 — Y3 FICTION: The Hedgehogs' Midnight Lantern
  // =========================================================================
  buildPassage({
    id: 'y3_fic_lantern',
    yearGroup: 'year3',
    topicId: 'reading_y3_fiction',
    domain: 'fiction',
    genre: 'Fiction — Woodland Story',
    title: "The Hedgehogs' Midnight Lantern",
    paragraphs: [
      [
        /* 0 */ 'Maya pressed her nose against the chilly kitchen window while the village clock struck nine.',
        /* 1 */ 'Outside, Grandpa’s compost heap looked like a dark molehill under the silver moon.',
        /* 2 */ 'Every autumn, Grandpa hung a small solar lantern beside the raspberry canes so the wild hedgehogs had plenty of insects to eat before winter.',
        /* 3 */ 'Tonight, however, the lantern was stubbornly dark, and Maya worried that the prickly visitors would go hungry.'
      ],
      [
        /* 4 */ 'Pulling on her yellow wellington boots, Maya tiptoed through the conservatory without waking anyone.',
        /* 5 */ 'Wet lavender brushed against her coat, releasing a sharp, clean scent into the frost.',
        /* 6 */ 'A sudden rustle inside the blackberry bush made her freeze like a garden statue.',
        /* 7 */ 'Seconds later, two damp snouts poked out from beneath a fallen sycamore leaf, twitching curiously at her laces.'
      ],
      [
        /* 8 */ 'Carefully, Maya reached up and wiped a thick smear of moss off the solar panel with her sleeve.',
        /* 9 */ 'She clicked the brass switch twice, and a pool of amber light spilled over the flagstones.',
        /* 10 */ 'At once, the smaller hedgehog scuttled forward toward a shiny black beetle beside the drain.',
        /* 11 */ 'Smiling into her scarf, Maya crept back indoors, knowing the midnight feast could finally begin.'
      ]
    ],
    questions: [
      {
        id: 'y3_fic1_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'What time was it when Maya looked out of the kitchen window?',
        payload: {
          options: [
            { id: 'A', label: 'Seven o’clock in the evening' },
            { id: 'B', label: 'Nine o’clock at night' },
            { id: 'C', label: 'Midnight' },
            { id: 'D', label: 'Six o’clock in the morning' }
          ],
          answer: 'B'
        },
        hints: [
          'Check the very first sentence of the story.',
          'Listen for what the village clock struck.',
          'Paragraph 1 states that "the village clock struck nine."'
        ],
        explanation: 'Sentence 1 tells us the village clock struck nine.'
      },
      {
        id: 'y3_fic1_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [4],
        promptText: 'Find and copy two words from paragraph 2 that describe the boots Maya put on.',
        payload: {
          paraCue: 'Paragraph 2',
          acceptedAnswers: ['yellow wellington', 'yellow wellington boots']
        },
        hints: [
          'Scan the opening line of paragraph 2.',
          'Look just before the word "boots".',
          'Maya pulled on her "yellow wellington" boots.'
        ],
        explanation: 'Paragraph 2 says Maya pulled on her "yellow wellington boots".'
      },
      {
        id: 'y3_fic1_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [3],
        promptText: 'In paragraph 1, what does the word "stubbornly" suggest about the dark lantern?',
        payload: {
          highlightTerm: 'stubbornly',
          sentenceParts: ['The word "stubbornly" suggests the lantern ', '.'],
          options: [
            'refused to shine even though it should be on',
            'had broken into tiny pieces on the grass',
            'was glowing far too brightly for the hedgehogs',
            'kept swinging loudly in the wind'
          ],
          answer: 'refused to shine even though it should be on'
        },
        hints: [
          'Re-read the last sentence of paragraph 1 carefully.',
          'Think about how a stubborn person behaves when they refuse to budge.',
          'It stayed dark as if refusing to turn on.'
        ],
        explanation: '"Stubbornly dark" gives the lantern an almost human refusal to light up.'
      },
      {
        id: 'y3_fic1_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 2 that shows Maya stood completely still when she heard a sound.',
        payload: {
          answerSentenceIndices: [6]
        },
        hints: [
          'Look in paragraph 2 for a noise inside the bushes.',
          'Find the comparison that shows she stopped moving.',
          'Sentence 7 ("A sudden rustle ... made her freeze like a garden statue") shows she stayed completely still.'
        ],
        explanation: 'Freezing "like a garden statue" shows Maya stopped every movement instantly.'
      },
      {
        id: 'y3_fic1_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [8, 9],
        promptText: 'Why was the solar lantern NOT working at the start of the story?',
        payload: {
          options: [
            { id: 'A', label: 'Grandpa had forgotten to buy a battery.' },
            { id: 'B', label: 'A smear of moss covered the solar panel and the switch was off.' },
            { id: 'C', label: 'The raspberry canes had knocked it onto the lawn.' },
            { id: 'D', label: 'A hedgehog had chewed through its wire.' }
          ],
          answer: 'B'
        },
        hints: [
          'Check how Maya fixed the lantern in paragraph 3.',
          'Look at the two actions Maya took with her sleeve and the brass switch.',
          'Maya wiped off a thick smear of moss and clicked the brass switch twice.'
        ],
        explanation: 'Paragraph 3 explains Maya wiped moss from the solar panel and clicked the brass switch.'
      },
      {
        id: 'y3_fic1_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [9],
        promptText: 'Read paragraph 3. What colour is "amber" light closest to?',
        payload: {
          highlightTerm: 'amber',
          options: [
            { id: 'A', label: 'Warm golden-orange' },
            { id: 'B', label: 'Icy pale blue' },
            { id: 'C', label: 'Deep emerald green' },
            { id: 'D', label: 'Jet black' }
          ],
          answer: 'A'
        },
        hints: [
          'Imagine the warm glow of a garden lantern in darkness.',
          'Think of traffic lights or honey-coloured stone.',
          'Amber describes a warm yellow-orange glow.'
        ],
        explanation: 'Amber means a warm golden-orange colour, contrasting with the dark garden.'
      },
      {
        id: 'y3_fic1_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'Why did Maya tiptoe through the conservatory in paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'Because the floor tiles were sticky with jam' },
            { id: 'B', label: 'So her family would not hear her sneaking outside at night' },
            { id: 'C', label: 'Because she wanted to chase the beetle away' },
            { id: 'D', label: 'So she would not wake up the village clock' }
          ],
          answer: 'B'
        },
        hints: [
          'Read the end of the first sentence in paragraph 2.',
          'It mentions "without waking anyone".',
          'It was nine at night, so she was sneaking out quietly without disturbing her family.'
        ],
        explanation: 'Tiptoeing "without waking anyone" implies she did not want her family to hear her leaving.'
      },
      {
        id: 'y3_fic1_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 7, 10],
        promptText: 'Which option puts the events of the story in the CORRECT order?',
        payload: {
          options: [
            { id: 'A', label: '1. Light turns on -> 2. Maya wipes moss -> 3. Snouts appear -> 4. Clock strikes nine' },
            { id: 'B', label: '1. Clock strikes nine -> 2. Hedgehogs peek out -> 3. Maya cleans panel -> 4. Beetle appears' },
            { id: 'C', label: '1. Maya puts on boots -> 2. Clock strikes nine -> 3. Beetle appears -> 4. Moss covers panel' },
            { id: 'D', label: '1. Snouts peek out -> 2. Maya looks out window -> 3. Lantern turns on -> 4. Maya creeps indoors' }
          ],
          answer: 'B'
        },
        hints: [
          'Trace what happened first in paragraph 1 and last in paragraph 3.',
          'Maya went outdoors after nine o’clock, met the hedgehogs, then fixed the light.',
          'Only B starts with the clock striking nine and ends with the beetle appearing under the light.'
        ],
        explanation: 'The sequence follows Paragraphs 1 -> 2 -> 3 cleanly from clock to hedgehogs to light and beetle.'
      },
      {
        id: 'y3_fic1_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'Why did the author describe the compost heap as looking "like a dark molehill under the silver moon"?',
        payload: {
          options: [
            { id: 'A', label: 'To teach readers how real moles dig tunnels underground' },
            { id: 'B', label: 'To help readers picture its rounded, shadowy shape in the moonlight' },
            { id: 'C', label: 'To warn Maya that dangerous animals lived in the kitchen' },
            { id: 'D', label: 'To show that Grandpa hated gardening' }
          ],
          answer: 'B'
        },
        hints: [
          'Think about what a molehill looks like: rounded and dark.',
          'This is a simile comparing two shapes in the dim moonlight.',
          'It creates a vivid visual picture of the garden at night.'
        ],
        explanation: 'The simile creates a clear picture of a low, shadowy mound lit by moonlight.'
      },
      {
        id: 'y3_fic1_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 3 that shows the hedgehogs trusted Maya enough to stay nearby and eat.',
        payload: {
          answerSentenceIndices: [10]
        },
        hints: [
          'Look near the end of paragraph 3.',
          'Notice how the smaller hedgehog reacted once the light turned on.',
          '"At once, the smaller hedgehog scuttled forward toward a shiny black beetle beside the drain."'
        ],
        explanation: 'Scuttling straight forward to eat shows the hedgehog was comfortable and unafraid.'
      },
      {
        id: 'y3_fic1_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [6],
        promptText: 'Find and copy the exact simile phrase in paragraph 2 that describes how still Maya stood.',
        payload: {
          paraCue: 'Paragraph 2',
          acceptedAnswers: ['like a garden statue', 'freeze like a garden statue']
        },
        hints: [
          'Remember a simile uses "like" or "as".',
          'Check sentence 3 of paragraph 2.',
          '"like a garden statue" compares Maya to stone.'
        ],
        explanation: '"Like a garden statue" captures both total stillness and the garden setting.'
      },
      {
        id: 'y3_fic1_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [2, 11],
        promptText: 'What is the main theme that best sums up "The Hedgehogs\' Midnight Lantern"?',
        payload: {
          options: [
            { id: 'A', label: 'Solar panels always break in autumn frost.' },
            { id: 'B', label: 'Small acts of quiet care can help wild animals thrive.' },
            { id: 'C', label: 'Never go outside in the garden after bedtime.' },
            { id: 'D', label: 'Hedgehogs prefer eating lavender over insects.' }
          ],
          answer: 'B'
        },
        hints: [
          'Look at why Grandpa hung the lantern and why Maya braved the frost.',
          'How did Maya feel at the very end when she smiled into her scarf?',
          'Both Grandpa and Maya quietly cared for garden wildlife.'
        ],
        explanation: 'The story celebrates thoughtful care for nocturnal garden wildlife.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 2 — Y3 FICTION: Sam and the Brass Bell
  // =========================================================================
  buildPassage({
    id: 'y3_fic_lighthouse',
    yearGroup: 'year3',
    topicId: 'reading_y3_fiction',
    domain: 'fiction',
    genre: 'Fiction — Seaside Adventure',
    title: 'Sam and the Brass Bell',
    paragraphs: [
      [
        /* 0 */ 'Grey sea fog coiled across Porthhaven Harbour, swallowing the red buoys one by one.',
        /* 1 */ 'Sam gripped the timber railing of the old pier while Grandpa’s wooden rowing boat bobbed gently below.',
        /* 2 */ 'Normally, visitors could spot St Jude’s headland from the benches, yet today only gulls’ cries drifted out of the whiteness.',
        /* 3 */ 'Cousin Theo checked his compass twice, frowning as drops of cold drizzle gathered on his woollen cap.'
      ],
      [
        /* 4 */ '“Listen,” Sam whispered, tilting his ear toward the harbour wall.',
        /* 5 */ 'Through the muffled splash of waves came a rhythmic, metallic clang—once, twice, then a pause.',
        /* 6 */ '“That’s Aunt Mae ringing the fog bell by the slipway!” grinned Theo, folding his map away.',
        /* 7 */ 'Relieved, both boys followed the steady bronze echoes along the damp cobbles until a warm orange doorway appeared.'
      ],
      [
        /* 8 */ 'Inside the boathouse, a kettle hissed atop the stove and mugs of steaming cocoa waited on a tray.',
        /* 9 */ 'Aunt Mae wiped sea spray from the heavy brass bell with an oily cloth.',
        /* 10 */ '“Good ears, detectives,” she teased, handing each boy a thick wool blanket.',
        /* 11 */ 'Outside, the fog pressed thicker against the glass, but inside the shed everyone felt safe and snug.'
      ]
    ],
    questions: [
      {
        id: 'y3_fic2_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 2],
        promptText: 'What made it hard to see St Jude’s headland in paragraph 1?',
        payload: {
          options: [
            { id: 'A', label: 'Heavy snow falling from black clouds' },
            { id: 'B', label: 'Thick grey sea fog across the harbour' },
            { id: 'C', label: 'Huge waves washing over the benches' },
            { id: 'D', label: 'Darkness after midnight' }
          ],
          answer: 'B'
        },
        hints: [
          'Check the very first sentence of the story.',
          'Look at what was "swallowing the red buoys one by one".',
          'Grey sea fog hid everything from sight.'
        ],
        explanation: 'Paragraph 1 explains that grey sea fog coiled across Porthhaven Harbour.'
      },
      {
        id: 'y3_fic2_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [1],
        promptText: 'Find and copy one word from paragraph 1 that tells us what Grandpa’s rowing boat was made of.',
        payload: {
          paraCue: 'Paragraph 1',
          acceptedAnswers: ['wooden']
        },
        hints: [
          'Look at sentence 2 in paragraph 1.',
          'Check the describing word right before "rowing boat".',
          'The passage says "Grandpa’s wooden rowing boat".'
        ],
        explanation: 'The exact word describing the rowing boat material is "wooden".'
      },
      {
        id: 'y3_fic2_q03',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 1 that shows Cousin Theo was worried or unsure about finding the way.',
        payload: {
          answerSentenceIndices: [3]
        },
        hints: [
          'Look at the end of paragraph 1 where Cousin Theo appears.',
          'Find an action and facial expression showing uncertainty.',
          'Checking his compass twice and frowning shows his worry.'
        ],
        explanation: 'Checking his compass twice while frowning reveals Theo felt anxious in the fog.'
      },
      {
        id: 'y3_fic2_q04',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [0],
        promptText: 'In paragraph 1, what does the word "coiled" suggest about how the sea fog moved?',
        payload: {
          highlightTerm: 'coiled',
          sentenceParts: ['The verb "coiled" makes the sea fog sound like it is ', '.'],
          options: [
            'wrapping and twisting slowly like a snake or ribbon',
            'falling straight down like heavy stones',
            'vanishing quickly in bright sunlight',
            'freezing into sharp icicles'
          ],
          answer: 'wrapping and twisting slowly like a snake or ribbon'
        },
        hints: [
          'Think about how a rope or snake curls into rings.',
          'Fog rolls and wraps around posts and boats.',
          '"Coiled" suggests curling, twisting movement.'
        ],
        explanation: 'A coil wraps round in curls, picturing fog winding around the harbour.'
      },
      {
        id: 'y3_fic2_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [7],
        promptText: 'How did Sam and Theo find the boathouse doorway in the fog?',
        payload: {
          options: [
            { id: 'A', label: 'They followed tracks left by gulls on the pier.' },
            { id: 'B', label: 'They walked along the cobbles following the sound of Aunt Mae’s bell.' },
            { id: 'C', label: 'Theo used a bright torch to cut through the mist.' },
            { id: 'D', label: 'Grandpa rowed them straight to the slipway.' }
          ],
          answer: 'B'
        },
        hints: [
          'Re-read the final sentence of paragraph 2.',
          'Notice what guided their footsteps along the damp cobbles.',
          'They followed the steady bronze echoes of the bell.'
        ],
        explanation: 'Sentence 8 says they followed the steady bronze echoes until the doorway appeared.'
      },
      {
        id: 'y3_fic2_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [5],
        promptText: 'Read paragraph 2. Which word is closest in meaning to "muffled"?',
        payload: {
          highlightTerm: 'muffled',
          options: [
            { id: 'A', label: 'Softened and quieted' },
            { id: 'B', label: 'Piercing and shrill' },
            { id: 'C', label: 'Cheerful and musical' },
            { id: 'D', label: 'Lightning fast' }
          ],
          answer: 'A'
        },
        hints: [
          'Imagine wrapping a thick fog blanket around a sound.',
          'Does fog make waves sound sharper or softer?',
          'Muffled means dulled or softened so it is less sharp.'
        ],
        explanation: 'Thick fog softens sounds, making the waves sound dull or muffled.'
      },
      {
        id: 'y3_fic2_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [8, 10],
        promptText: 'How had Aunt Mae prepared for the boys before they even reached the boathouse?',
        payload: {
          options: [
            { id: 'A', label: 'She had already put mugs of hot cocoa on a tray and blankets ready.' },
            { id: 'B', label: 'She had painted the wooden rowing boat bright orange.' },
            { id: 'C', label: 'She had drawn a new map of St Jude’s headland.' },
            { id: 'D', label: 'She had chased away all the harbour gulls.' }
          ],
          answer: 'A'
        },
        hints: [
          'Look inside the boathouse at the start of paragraph 3.',
          'Notice what was already waiting on a tray before she spoke.',
          'Hot cocoa was steaming and wool blankets were ready for them.'
        ],
        explanation: 'The steaming cocoa and blankets show Aunt Mae expected them and got warm things ready.'
      },
      {
        id: 'y3_fic2_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [5, 7],
        promptText: 'Which summary best describes paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'The boys decide to go sailing into the open ocean.' },
            { id: 'B', label: 'Sam hears the fog bell and leads Theo safely toward the boathouse.' },
            { id: 'C', label: 'Aunt Mae cleans the brass bell after the fog clears.' },
            { id: 'D', label: 'The kettle boils over inside the empty boathouse.' }
          ],
          answer: 'B'
        },
        hints: [
          'Check only sentences 5 to 8 (paragraph 2).',
          'Start with Sam saying "Listen" and end with them spotting the doorway.',
          'Paragraph 2 is all about hearing the bell and walking to shelter.'
        ],
        explanation: 'Paragraph 2 centres on noticing the ringing fog bell and tracing it to safety.'
      },
      {
        id: 'y3_fic2_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 2 that proves Theo suddenly stopped worrying once he recognised the noise.',
        payload: {
          answerSentenceIndices: [6]
        },
        hints: [
          'Compare Theo’s frown in paragraph 1 with his reaction in paragraph 2.',
          'Notice what Theo did with his expression and his map.',
          'Theo "grinned" and put his map away once he knew Aunt Mae was ringing the bell.'
        ],
        explanation: 'Grinning and folding his map away shows Theo no longer felt lost or anxious.'
      },
      {
        id: 'y3_fic2_q10',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [11],
        promptText: 'Find and copy the two-word phrase in paragraph 3 that describes how comfortable the boys felt inside the shed.',
        payload: {
          paraCue: 'Paragraph 3',
          acceptedAnswers: ['safe and snug']
        },
        hints: [
          'Read the final sentence of the whole passage.',
          'Look at the last three words after "everyone felt".',
          '"safe and snug" shows both protection and cosiness.'
        ],
        explanation: 'Ending with "safe and snug" highlights the contrast with the foggy pier outside.'
      },
      {
        id: 'y3_fic2_q11',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [7],
        promptText: 'Why does the author mention the "warm orange doorway" at the end of paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'To contrast welcoming warmth with the cold white fog around them' },
            { id: 'B', label: 'To show Aunt Mae liked painting doors bright colours every week' },
            { id: 'C', label: 'To explain that the buoys were actually painted orange, not red' },
            { id: 'D', label: 'To trick the boys into walking back onto the pier' }
          ],
          answer: 'A'
        },
        hints: [
          'Think about the mood change between paragraph 1 (grey/white/cold) and the doorway.',
          'Orange feels warm like firelight or cocoa.',
          'The warm glow signals shelter and relief after the chilly fog.'
        ],
        explanation: 'Using "warm orange" breaks the cold grey/white fog imagery and signals comfort.'
      },
      {
        id: 'y3_fic2_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [4, 5, 10],
        promptText: 'Why did Aunt Mae call the boys "Good ears, detectives" at the end of the story?',
        payload: {
          options: [
            { id: 'A', label: 'Because they found a lost bracelet on the beach' },
            { id: 'B', label: 'Because they listened carefully to clues instead of relying only on sight' },
            { id: 'C', label: 'Because they repaired her noisy stove kettle' },
            { id: 'D', label: 'Because they counted every red buoy in the harbour' }
          ],
          answer: 'B'
        },
        hints: [
          'Could the boys see the boathouse through the fog?',
          'Remember how Sam paused and listened for clues in paragraph 2.',
          'Listening closely let them solve where shelter was hidden.'
        ],
        explanation: 'Calling them "detectives" praises their careful listening when sight failed.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 3 — Y3 NON-FICTION: Silent Hunters: All About Barn Owls
  // =========================================================================
  buildPassage({
    id: 'y3_nf_barnowls',
    yearGroup: 'year3',
    topicId: 'reading_y3_nonfiction',
    domain: 'nonfiction',
    genre: 'Non-Fiction — Wildlife Report',
    title: 'Silent Hunters: All About Barn Owls',
    paragraphs: [
      [
        /* 0 */ 'Across British meadows and hedgerows, barn owls glide low over rough grass just after sunset.',
        /* 1 */ 'With pale, cream-coloured feathers and a distinctive heart-shaped face, a barn owl looks almost ghostly in twilight.',
        /* 2 */ 'Unlike daytime birds of prey such as kestrels, barn owls rarely rely on bright sunshine to spot small voles and field mice.'
      ],
      [
        /* 3 */ 'Their heart-shaped facial disc acts like a natural radar dish, funnelling faint squeaks and rustles straight into hidden ear openings.',
        /* 4 */ 'Remarkably, one ear sits slightly higher than the other on the skull, letting the owl pinpoint a mouse’s exact height and direction in pitch darkness.',
        /* 5 */ 'In addition, tiny comb-like fringes along the leading edge of each wing break up rushing air, muffling the whoosh of flight.'
      ],
      [
        /* 6 */ 'Sadly, modern barns built from steel leave fewer dark rafters and hollow ash trees for owls to roost inside.',
        /* 7 */ 'To help, farmers and conservation volunteers now nail wooden nest boxes high inside quiet hay sheds.',
        /* 8 */ 'When rough grassy field margins are left uncut around crops, vole numbers bounce back and owl chicks thrive.'
      ]
    ],
    questions: [
      {
        id: 'y3_nf1_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'According to paragraph 1, when do barn owls usually glide over rough grass to hunt?',
        payload: {
          options: [
            { id: 'A', label: 'At midday in bright sunshine' },
            { id: 'B', label: 'Just after sunset' },
            { id: 'C', label: 'Only during winter snowstorms' },
            { id: 'D', label: 'Right before noon' }
          ],
          answer: 'B'
        },
        hints: [
          'Read the opening sentence of paragraph 1.',
          'Look at the time phrase near the end of that sentence.',
          'They hunt "just after sunset".'
        ],
        explanation: 'Sentence 1 states barn owls glide over grass just after sunset.'
      },
      {
        id: 'y3_nf1_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [2],
        promptText: 'Find and copy the two-word name of one animal barn owls hunt, mentioned in paragraph 1.',
        payload: {
          paraCue: 'Paragraph 1',
          acceptedAnswers: ['small voles', 'field mice']
        },
        hints: [
          'Look at the final sentence of paragraph 1.',
          'Spot what kestrels and barn owls try to spot in the grass.',
          'Either "small voles" or "field mice" appears at the end.'
        ],
        explanation: 'Paragraph 1 names small voles and field mice as their prey.'
      },
      {
        id: 'y3_nf1_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [1],
        promptText: 'In paragraph 1, what does the word "distinctive" tell us about the barn owl’s face?',
        payload: {
          highlightTerm: 'distinctive',
          sentenceParts: ['Calling the heart-shaped face "distinctive" means it is ', '.'],
          options: [
            'easy to recognise and tell apart from other birds',
            'completely hidden under muddy grass',
            'exactly the same shape as a kestrel’s beak',
            'always painted bright blue'
          ],
          answer: 'easy to recognise and tell apart from other birds'
        },
        hints: [
          'Think about the root word "distinct" — clear and noticeable.',
          'A heart-shaped pale face stands out among owls.',
          'Distinctive means special and easy to recognise.'
        ],
        explanation: 'The owl’s heart-shaped face makes it unmistakable compared with other birds.'
      },
      {
        id: 'y3_nf1_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 2 that explains how barn owls fly without making loud wing noise.',
        payload: {
          answerSentenceIndices: [5]
        },
        hints: [
          'Look at the last sentence of paragraph 2.',
          'Search for a detail about wing feathers breaking up rushing air.',
          'Comb-like fringes along the wing edge muffle the whoosh of flight.'
        ],
        explanation: 'Sentence 6 describes tiny wing fringes breaking up air to keep flight silent.'
      },
      {
        id: 'y3_nf1_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'Why is having one ear slightly higher than the other useful to a barn owl?',
        payload: {
          options: [
            { id: 'A', label: 'It keeps rainwater out of the owl’s eyes while flying.' },
            { id: 'B', label: 'It lets the owl judge both the height and direction of a mouse in total dark.' },
            { id: 'C', label: 'It helps the owl see colours better during daytime.' },
            { id: 'D', label: 'It makes the owl’s cream-coloured feathers grow thicker.' }
          ],
          answer: 'B'
        },
        hints: [
          'Check the middle sentence of paragraph 2.',
          'Notice the two measurements the owl can "pinpoint".',
          'Uneven ear height helps pinpoint both vertical height and horizontal direction.'
        ],
        explanation: 'Paragraph 2 explains uneven ears pinpoint a mouse’s exact height and direction.'
      },
      {
        id: 'y3_nf1_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [8],
        promptText: 'Read paragraph 3. What does the verb "thrive" mean in "owl chicks thrive"?',
        payload: {
          highlightTerm: 'thrive',
          options: [
            { id: 'A', label: 'Grow healthy and strong' },
            { id: 'B', label: 'Hide from steel buildings' },
            { id: 'C', label: 'Migrate across the ocean' },
            { id: 'D', label: 'Lose their wing fringes' }
          ],
          answer: 'A'
        },
        hints: [
          'Check what happens right before that: "vole numbers bounce back".',
          'When there is plenty of food, how do baby chicks do?',
          'They grow strong and healthy.'
        ],
        explanation: 'Plenty of voles to eat enables barn owl chicks to thrive — grow strong and healthy.'
      },
      {
        id: 'y3_nf1_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [6, 7],
        promptText: 'Why do modern steel barns cause a problem for wild barn owls?',
        payload: {
          options: [
            { id: 'A', label: 'Steel barns attract too many daytime kestrels.' },
            { id: 'B', label: 'Owls dislike the taste of steel fences.' },
            { id: 'C', label: 'Steel barns lack quiet dark corners and beams where owls safely nest.' },
            { id: 'D', label: 'Steel barns make the owls’ cream feathers turn black.' }
          ],
          answer: 'C'
        },
        hints: [
          'Look at the first two sentences of paragraph 3.',
          'Compare modern steel barns with older rafters and hollow ash trees.',
          'Fewer sheltered roosts mean volunteers build wooden nest boxes to replace them.'
        ],
        explanation: 'Sentence 7 links steel barns to "fewer dark rafters and hollow ash trees" for roosting.'
      },
      {
        id: 'y3_nf1_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [3, 4, 5],
        promptText: 'Which sub-heading would fit paragraph 2 BEST?',
        payload: {
          options: [
            { id: 'A', label: 'Built-In Superpowers for Night Hunting' },
            { id: 'B', label: 'Why Farmers Cut All Their Grass' },
            { id: 'C', label: 'What Kestrels Eat at Lunchtime' },
            { id: 'D', label: 'How Steel Roofs Are Painted' }
          ],
          answer: 'A'
        },
        hints: [
          'List the two body features covered in paragraph 2.',
          'Both specialised ears and silent wings help the owl hunt in darkness.',
          'Sub-heading A sums up those night-hunting adaptations.'
        ],
        explanation: 'Paragraph 2 focuses entirely on hearing and silent-flight adaptations.'
      },
      {
        id: 'y3_nf1_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [3],
        promptText: 'Why does the author compare the owl’s face to "a natural radar dish" in paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'To show readers that barn owls have metal wires inside their beaks' },
            { id: 'B', label: 'To help readers picture how the flat face gathers and directs faint sounds' },
            { id: 'C', label: 'To warn readers not to touch wild birds near radio masts' },
            { id: 'D', label: 'To prove barn owls fly as fast as aeroplanes' }
          ],
          answer: 'B'
        },
        hints: [
          'Notice the verb that follows: "funnelling faint squeaks and rustles".',
          'How does a satellite or radar dish collect faint signals?',
          'Its curved dish shape gathers faint sound waves into the owl’s ears.'
        ],
        explanation: 'Comparing the facial disc to a dish clearly explains how it funnels sound inward.'
      },
      {
        id: 'y3_nf1_q10',
        tier: 3,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 3 that proves people can take practical action to bring barn owls back.',
        payload: {
          answerSentenceIndices: [7]
        },
        hints: [
          'Check the middle of paragraph 3 after the problem is introduced.',
          'Find what conservation volunteers actually install inside sheds.',
          'Nailing wooden nest boxes inside hay sheds is a direct action.'
        ],
        explanation: 'Volunteers hanging wooden nest boxes shows people actively help owls find homes.'
      },
      {
        id: 'y3_nf1_q11',
        tier: 3,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [8],
        promptText: 'Find and copy the three-word phrase in paragraph 3 that describes the grassy strips farmers leave uncut.',
        payload: {
          paraCue: 'Paragraph 3',
          acceptedAnswers: ['rough grassy field margins', 'grassy field margins', 'rough grassy']
        },
        hints: [
          'Look near the start of the very last sentence.',
          'Read right before "are left uncut around crops".',
          '"grassy field margins" (or "rough grassy field margins") names those edges.'
        ],
        explanation: 'Paragraph 3 names "rough grassy field margins" around crops as vole habitat.'
      },
      {
        id: 'y3_nf1_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 3, 7],
        promptText: 'What is the overall structure of this information text across its three paragraphs?',
        payload: {
          options: [
            { id: 'A', label: 'Appearance & habitat -> Special hunting skills -> Threats & conservation help' },
            { id: 'B', label: 'Baby chicks -> How steel is made -> Owl legends' },
            { id: 'C', label: 'Owl poems -> Weather forecasts -> How to train pets' },
            { id: 'D', label: 'Kestrel diets -> Farming machinery -> Nighttime fairy tales' }
          ],
          answer: 'A'
        },
        hints: [
          'Check the opening topic of each paragraph in order.',
          'P1 = where they live & look like; P2 = ears & wings; P3 = problem & nest boxes.',
          'Option A matches P1 -> P2 -> P3 exactly.'
        ],
        explanation: 'The report flows logically from appearance, to hunting adaptations, to conservation.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 4 — Y3 NON-FICTION: How the Romans Built Britain's Roads
  // =========================================================================
  buildPassage({
    id: 'y3_nf_romanroads',
    yearGroup: 'year3',
    topicId: 'reading_y3_nonfiction',
    domain: 'nonfiction',
    genre: 'Non-Fiction — History',
    title: "How the Romans Built Britain's Roads",
    paragraphs: [
      [
        /* 0 */ 'Before the Roman army arrived nearly two thousand years ago, Britain mostly had muddy, winding tracks worn by carts and cattle.',
        /* 1 */ 'Roman commanders needed straight, solid highways so legions and supply wagons could march swiftly between forts in every season.',
        /* 2 */ 'Even today, stretches of modern British roads such as Watling Street and the Fosse Way still follow those ancient lines.'
      ],
      [
        /* 3 */ 'First, Roman engineers used a wooden sighting tool called a groma to mark out the straightest possible route across valleys and hills.',
        /* 4 */ 'Next, soldiers dug deep drainage ditches along both edges so heavy winter rain would never turn the track into a bog.',
        /* 5 */ 'Layer by layer, they packed heavy rubble at the base, crushed gravel in the middle, and tightly fitted stone slabs across the top.'
      ],
      [
        /* 6 */ 'Noticeably, the finished surface was slightly curved—or cambered—so puddles rolled sideways straight into the ditches.',
        /* 7 */ 'Tall carved milestones stood every thousand Roman paces, telling travellers exactly how far remained to the nearest town.',
        /* 8 */ 'Such clever engineering turned wet island mud into the first nationwide travel network Britain had ever seen.'
      ]
    ],
    questions: [
      {
        id: 'y3_nf2_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'What were Britain’s paths like BEFORE the Roman army arrived?',
        payload: {
          options: [
            { id: 'A', label: 'Wide paved motorways with milestones' },
            { id: 'B', label: 'Muddy, winding tracks worn by carts and cattle' },
            { id: 'C', label: 'Steep wooden bridges over every hill' },
            { id: 'D', label: 'Straight gravel driveways' }
          ],
          answer: 'B'
        },
        hints: [
          'Read the opening sentence of paragraph 1.',
          'Notice what animals and vehicles wore down the old paths.',
          'They were muddy, winding tracks.'
        ],
        explanation: 'Sentence 1 describes British tracks beforehand as muddy and winding.'
      },
      {
        id: 'y3_nf2_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [3],
        promptText: 'Find and copy the one-word name of the wooden sighting tool Roman engineers used.',
        payload: {
          paraCue: 'Paragraph 2',
          acceptedAnswers: ['groma']
        },
        hints: [
          'Look at the first sentence of paragraph 2.',
          'Read carefully after "wooden sighting tool called a ...".',
          'The word is "groma".'
        ],
        explanation: 'Sentence 4 names the sighting instrument as a groma.'
      },
      {
        id: 'y3_nf2_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [1],
        promptText: 'In paragraph 1, what does the word "swiftly" mean in "march swiftly"?',
        payload: {
          highlightTerm: 'swiftly',
          sentenceParts: ['To march "swiftly" means to march ', '.'],
          options: [
            'quickly and without delay',
            'backwards in circles',
            'silently through thick fog',
            'slowly while resting often'
          ],
          answer: 'quickly and without delay'
        },
        hints: [
          'Why did commanders dislike winding muddy tracks?',
          'Think of a fast bird called a swift.',
          'Swiftly means rapidly or quickly.'
        ],
        explanation: 'Straight solid roads allowed soldiers and wagons to move quickly.'
      },
      {
        id: 'y3_nf2_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 1 that proves Roman road routes were so well planned that people still use them today.',
        payload: {
          answerSentenceIndices: [2]
        },
        hints: [
          'Look at the end of paragraph 1.',
          'Find two famous road names still in Britain today.',
          'Watling Street and the Fosse Way still follow the Roman lines.'
        ],
        explanation: 'Modern roads following Roman lines prove how lasting their routes were.'
      },
      {
        id: 'y3_nf2_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [5],
        promptText: 'Which material did Roman soldiers place in the MIDDLE layer of a road?',
        payload: {
          options: [
            { id: 'A', label: 'Soft garden soil' },
            { id: 'B', label: 'Crushed gravel' },
            { id: 'C', label: 'Tightly fitted stone slabs' },
            { id: 'D', label: 'Heavy rubble' }
          ],
          answer: 'B'
        },
        hints: [
          'Read the final sentence of paragraph 2 very carefully.',
          'Compare base, middle, and top layers.',
          'Rubble was at the base, stone slabs on top, and crushed gravel in the middle.'
        ],
        explanation: 'Sentence 6 lists heavy rubble at the base, crushed gravel in the middle, and slabs on top.'
      },
      {
        id: 'y3_nf2_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [6],
        promptText: 'Read paragraph 3. What does "cambered" mean according to the text?',
        payload: {
          highlightTerm: 'cambered',
          options: [
            { id: 'A', label: 'Slightly curved in the middle so water runs off the sides' },
            { id: 'B', label: 'Painted white so horses can see in darkness' },
            { id: 'C', label: 'Decorated with pictures of emperors' },
            { id: 'D', label: 'Flat and sunken below ground level' }
          ],
          answer: 'A'
        },
        hints: [
          'Notice how the author puts the definition right beside the dashes.',
          'Look just before "—or cambered—".',
          'It explicitly means "slightly curved" so puddles drain sideways.'
        ],
        explanation: 'The dashes define "cambered" as slightly curved so rainwater runs into ditches.'
      },
      {
        id: 'y3_nf2_q07',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [3, 4, 5],
        promptText: 'Which option puts the Roman road-building steps in the RIGHT order?',
        payload: {
          options: [
            { id: 'A', label: 'Lay stone slabs -> Sight straight line with groma -> Dig ditches' },
            { id: 'B', label: 'Dig ditches -> Sight straight line with groma -> Pack gravel' },
            { id: 'C', label: 'Sight line with groma -> Dig side ditches -> Build stone layers' },
            { id: 'D', label: 'Erect milestones -> Drain bog -> Lay heavy rubble' }
          ],
          answer: 'C'
        },
        hints: [
          'Check the order words in paragraph 2: "First...", "Next...", "Layer by layer...".',
          'You have to survey the line before digging ditches or laying stones.',
          'Groma sighting came first, then ditches, then rubble/gravel/slabs.'
        ],
        explanation: 'Paragraph 2 walks step by step: survey (groma) -> ditches -> layered stone.'
      },
      {
        id: 'y3_nf2_q08',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4, 6],
        promptText: 'Why was it smart to build BOTH deep side ditches AND a cambered road surface?',
        payload: {
          options: [
            { id: 'A', label: 'So cattle could drink rainwater while soldiers rested' },
            { id: 'B', label: 'So water ran off the road quickly and drained away instead of making mud' },
            { id: 'C', label: 'So wagons had to slow down around sharp corners' },
            { id: 'D', label: 'So milestones would not blow over in wind' }
          ],
          answer: 'B'
        },
        hints: [
          'Connect paragraph 2 sentence 2 with paragraph 3 sentence 1.',
          'What was Britain’s wet-weather problem in winter?',
          'Together, the curve pushed puddles off the stone and the ditches carried water away.'
        ],
        explanation: 'Both features worked together to keep the surface dry and firm in British rain.'
      },
      {
        id: 'y3_nf2_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 2 that proves building these roads required soldiers to do heavy digging.',
        payload: {
          answerSentenceIndices: [4]
        },
        hints: [
          'Check who carried out the digging in paragraph 2.',
          'Notice it was not only engineers working with wooden tools.',
          'Sentence 5 shows soldiers dug deep drainage ditches along both edges.'
        ],
        explanation: 'Roman soldiers themselves dug the deep drainage ditches beside the route.'
      },
      {
        id: 'y3_nf2_q10',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [8],
        promptText: 'Find and copy the two-word phrase in paragraph 3 that shows the author thinks highly of the Romans’ building skills.',
        payload: {
          paraCue: 'Paragraph 3',
          acceptedAnswers: ['clever engineering']
        },
        hints: [
          'Look at the opening words of the very last sentence.',
          'Find the adjective + noun praising their construction work.',
          '"clever engineering" expresses the author’s admiration.'
        ],
        explanation: 'Calling it "clever engineering" highlights the skill of Roman road design.'
      },
      {
        id: 'y3_nf2_q11',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 8],
        promptText: 'Why did the author open paragraph 1 with "muddy, winding tracks" and end paragraph 3 with "nationwide travel network"?',
        payload: {
          options: [
            { id: 'A', label: 'To contrast how primitive paths were before vs how organised travel became after' },
            { id: 'B', label: 'To show that Roman soldiers preferred walking through cattle mud' },
            { id: 'C', label: 'To explain that British weather dried up after the Romans left' },
            { id: 'D', label: 'To prove Watling Street was originally a river' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare the opening image with the closing achievement.',
          'How big a transformation took place from start to finish?',
          'The contrast underlines how dramatically the Romans transformed British travel.'
        ],
        explanation: 'Framing the passage with "muddy tracks" vs "nationwide network" emphasises progress.'
      },
      {
        id: 'y3_nf2_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [7],
        promptText: 'What is the main purpose of milestones mentioned in paragraph 3?',
        payload: {
          options: [
            { id: 'A', label: 'To hold up the wooden groma for soldiers' },
            { id: 'B', label: 'To stop supply wagons sliding into the ditches' },
            { id: 'C', label: 'To inform travellers of the remaining distance to the nearest town' },
            { id: 'D', label: 'To show where cattle were allowed to cross' }
          ],
          answer: 'C'
        },
        hints: [
          'Re-read sentence 8 in paragraph 3 carefully.',
          'How often did they stand and what message did they carry?',
          'They told travellers how far remained to the nearest town.'
        ],
        explanation: 'Milestones acted like ancient road signs measuring distance in Roman paces.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 5 — Y3 POETRY: The Winter River Song
  // =========================================================================
  buildPassage({
    id: 'y3_poe_river',
    yearGroup: 'year3',
    topicId: 'reading_y3_poetry',
    domain: 'poetry',
    genre: 'Poetry — Nature Poem',
    title: 'The Winter River Song',
    paragraphs: [
      [
        /* 0 */ 'Between frosted alders of crooked brown bark, the river goes slipping through morning’s chill dark.',
        /* 1 */ 'It giggles at pebbles and tumbles with glee, carrying acorns down to the sea.'
      ],
      [
        /* 2 */ 'A kingfisher darts like a bright turquoise spark, skimming the ripples that shimmer and arc.',
        /* 3 */ 'He pauses a heartbeat on willow-wood bare, then dives like an arrow through wintery air.'
      ],
      [
        /* 4 */ 'Soon silver frost melts in the noon’s gentle gold, and rushes stand singing their secrets of old.',
        /* 5 */ 'Though January shadows grow lengthy and cool, the current keeps drumming its tune in each pool.'
      ]
    ],
    questions: [
      {
        id: 'y3_poe1_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'What trees grow beside the river in stanza 1?',
        payload: {
          options: [
            { id: 'A', label: 'Frosted alders' },
            { id: 'B', label: 'Palm trees' },
            { id: 'C', label: 'Tall pines' },
            { id: 'D', label: 'Apple orchards' }
          ],
          answer: 'A'
        },
        hints: [
          'Read the opening line of stanza 1.',
          'Look just after "Between frosted ...".',
          'Alders grow along the riverbank.'
        ],
        explanation: 'Line 1 mentions "frosted alders of crooked brown bark".'
      },
      {
        id: 'y3_poe1_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [1],
        promptText: 'Find and copy the one-word item the river is carrying down to the sea in stanza 1.',
        payload: {
          paraCue: 'Stanza 1',
          acceptedAnswers: ['acorns']
        },
        hints: [
          'Check the second sentence of stanza 1.',
          'Look right before "down to the sea".',
          'The river carries "acorns".'
        ],
        explanation: 'Sentence 2 states the river is "carrying acorns down to the sea".'
      },
      {
        id: 'y3_poe1_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [2],
        promptText: 'In stanza 2, what colour is closest to "turquoise"?',
        payload: {
          highlightTerm: 'turquoise',
          sentenceParts: ['"Turquoise" describes a jewel-like ', ' colour.'],
          options: [
            'bright greenish-blue',
            'muddy dark grey',
            'dull dusty brown',
            'soft pale pink'
          ],
          answer: 'bright greenish-blue'
        },
        hints: [
          'Think about the famous bright feathers of a UK kingfisher.',
          'It shines against the dull winter branches.',
          'Turquoise is a vivid blue-green shade.'
        ],
        explanation: 'Kingfishers are famous for shimmering blue-green (turquoise) feathers.'
      },
      {
        id: 'y3_poe1_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the line in stanza 2 that shows the kingfisher waits only for a tiny moment before diving.',
        payload: {
          answerSentenceIndices: [3]
        },
        hints: [
          'Check stanza 2 for a time expression on a willow branch.',
          'Notice the phrase meaning a fraction of a second.',
          '"He pauses a heartbeat on willow-wood bare..." shows how brief the pause was.'
        ],
        explanation: 'Pausing "a heartbeat" emphasises how quick and alert the kingfisher is.'
      },
      {
        id: 'y3_poe1_q05',
        tier: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'Look at "It giggles at pebbles" in stanza 1. Which poetic technique is this?',
        payload: {
          options: [
            { id: 'A', label: 'Personification — giving a river human laughter' },
            { id: 'B', label: 'Questioning — asking the pebbles for answers' },
            { id: 'C', label: 'Listing — naming ten types of stone' },
            { id: 'D', label: 'Captioning — labelling a photograph' }
          ],
          answer: 'A'
        },
        hints: [
          'Can a river really laugh or giggle like a child?',
          'Giving human actions or feelings to non-living things has a special name.',
          'It is personification, matching the bubbling noise of water over stones.'
        ],
        explanation: 'Saying the river "giggles" personifies its cheerful bubbling sound.'
      },
      {
        id: 'y3_poe1_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'In stanza 3, what does "noon’s gentle gold" stand for?',
        payload: {
          highlightTerm: 'gold',
          options: [
            { id: 'A', label: 'Warm midday sunlight melting the frost' },
            { id: 'B', label: 'Treasure chests buried under the riverbed' },
            { id: 'C', label: 'Yellow raincoats worn by fishermen' },
            { id: 'D', label: 'Autumn apples falling off willow trees' }
          ],
          answer: 'A'
        },
        hints: [
          'Check what happens because of "noon’s gentle gold": "silver frost melts".',
          'What golden thing warms the earth around midday (noon)?',
          'It poetically describes warm midday sunshine.'
        ],
        explanation: '"Noon’s gentle gold" is a metaphor for warm golden sunshine at midday.'
      },
      {
        id: 'y3_poe1_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 5],
        promptText: 'Which season of the year does this poem take place in?',
        payload: {
          options: [
            { id: 'A', label: 'Summer' },
            { id: 'B', label: 'Winter (specifically January)' },
            { id: 'C', label: 'Late spring' },
            { id: 'D', label: 'Early August' }
          ],
          answer: 'B'
        },
        hints: [
          'Look at the title and the final sentence of stanza 3.',
          'Notice clues like frosted alders, frost, and a month name.',
          'Both the title and "January shadows" place it in winter.'
        ],
        explanation: 'Frosted trees, wintery air, and "January shadows" confirm mid-winter.'
      },
      {
        id: 'y3_poe1_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 4, 5],
        promptText: 'How does the time of day change from stanza 1 to stanza 3?',
        payload: {
          options: [
            { id: 'A', label: 'Midnight -> Breakfast -> Sunset' },
            { id: 'B', label: 'Chilly morning -> Midday sun (noon) -> Afternoon/late shadows' },
            { id: 'C', label: 'Late evening -> Afternoon -> Sunrise' },
            { id: 'D', label: 'Noon -> Dawn -> Midnight' }
          ],
          answer: 'B'
        },
        hints: [
          'Look for time words in stanza 1 ("morning’s chill dark") and stanza 3 ("noon", "shadows grow lengthy").',
          'Notice how frost melts at noon, then shadows stretch long again.',
          'The poem travels through a winter day from morning to noon to late afternoon.'
        ],
        explanation: 'The poem progresses chronologically from dawn to noon and lengthening afternoon shadows.'
      },
      {
        id: 'y3_poe1_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [3],
        promptText: 'Find and copy the simile in stanza 2 that shows how fast and straight the kingfisher dives.',
        payload: {
          paraCue: 'Stanza 2',
          acceptedAnswers: ['like an arrow', 'dives like an arrow']
        },
        hints: [
          'Read the second sentence of stanza 2.',
          'Look for a simile comparing the bird’s plunge to a flying weapon.',
          '"like an arrow" shows speed, aim, and straightness.'
        ],
        explanation: '"Like an arrow" conveys the kingfisher’s rapid, pinpoint plunge.'
      },
      {
        id: 'y3_poe1_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in stanza 3 that proves the river never stops its lively movement, even when shadows grow cold.',
        payload: {
          answerSentenceIndices: [5]
        },
        hints: [
          'Look at the very final sentence of the poem.',
          'It begins with the contrast word "Though...".',
          'Despite January shadows, "the current keeps drumming its tune in each pool."'
        ],
        explanation: 'The closing line celebrates the river’s nonstop energy throughout winter.'
      },
      {
        id: 'y3_poe1_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 2, 4],
        promptText: 'Why did the poet repeat "s" sounds in "shimmer", "silver", "slipping", and "singing"?',
        payload: {
          options: [
            { id: 'A', label: 'To imitate the soft rushing, swishing sound of flowing water' },
            { id: 'B', label: 'To make the poem harder to spell' },
            { id: 'C', label: 'To warn swimmers about dangerous sharks' },
            { id: 'D', label: 'To show that the river had frozen completely solid' }
          ],
          answer: 'A'
        },
        hints: [
          'Say "slipping", "silver", "shimmer" aloud slowly.',
          'Think about what a gentle stream sounds like moving through reeds.',
          'Alliteration with "s" echoes the smooth swish of flowing water.'
        ],
        explanation: 'Repeated "s" sounds mirror the soft rush of water past reeds and banks.'
      },
      {
        id: 'y3_poe1_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 4, 5],
        promptText: 'Why is this poem titled "The Winter River Song"?',
        payload: {
          options: [
            { id: 'A', label: 'Because children sing hymns on bridges in July' },
            { id: 'B', label: 'Because sound images ("giggles", "singing", "drumming its tune") turn the river’s movement into music' },
            { id: 'C', label: 'Because the kingfisher plays a tiny violin' },
            { id: 'D', label: 'Because every line only contains two words' }
          ],
          answer: 'B'
        },
        hints: [
          'Spot all the musical words across all three stanzas.',
          'Look at "giggles", "singing", and "drumming its tune".',
          'Together, they frame winter nature as lively, continuous music.'
        ],
        explanation: 'Sound imagery weaves through all three stanzas to cast the river as a song.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 6 — Y3 POETRY: Rain on the Loft Window
  // =========================================================================
  buildPassage({
    id: 'y3_poe_attic',
    yearGroup: 'year3',
    topicId: 'reading_y3_poetry',
    domain: 'poetry',
    genre: 'Poetry — Atmospheric Verse',
    title: 'Rain on the Loft Window',
    paragraphs: [
      [
        /* 0 */ 'Slanting raindrops tap a rapid Morse code upon the sloped glass overhead.',
        /* 1 */ 'Down in the street, umbrellas bloom like shiny mushrooms over hurrying coats.'
      ],
      [
        /* 2 */ 'Up here beneath the eaves, dry cedar rafters cradle piles of dusty board games and faded atlases.',
        /* 3 */ 'An old tin kettle wears a knitted cosy while amber fairy lights string gold along the beam.'
      ],
      [
        /* 4 */ 'Let gusts rattle the iron gutter and chase dead leaves down tiled slopes.',
        /* 5 */ 'Wrapped in patchwork wool, we spread our chessboard out and watch the storm dance outside the pane.'
      ]
    ],
    questions: [
      {
        id: 'y3_poe2_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [2],
        promptText: 'In stanza 2, what items are stored in piles beneath the cedar rafters?',
        payload: {
          options: [
            { id: 'A', label: 'Wet umbrellas and mud boots' },
            { id: 'B', label: 'Dusty board games and faded atlases' },
            { id: 'C', label: 'Brand-new bicycles and cricket bats' },
            { id: 'D', label: 'Bags of cement and bricks' }
          ],
          answer: 'B'
        },
        hints: [
          'Read the first sentence of stanza 2.',
          'Look right after the verb "cradle".',
          'It lists "dusty board games and faded atlases".'
        ],
        explanation: 'Line 3 mentions dusty board games and faded atlases kept in the loft.'
      },
      {
        id: 'y3_poe2_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [5],
        promptText: 'Find and copy the name of the game the speakers spread out in stanza 3.',
        payload: {
          paraCue: 'Stanza 3',
          acceptedAnswers: ['chessboard', 'chess']
        },
        hints: [
          'Check the very last line of the poem.',
          'Look at what they spread out while wrapped in patchwork wool.',
          'They spread out their "chessboard".'
        ],
        explanation: 'Sentence 6 says "we spread our chessboard out".'
      },
      {
        id: 'y3_poe2_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [1],
        promptText: 'In stanza 1, what does "bloom" help you imagine about the umbrellas below?',
        payload: {
          highlightTerm: 'bloom',
          sentenceParts: ['Saying umbrellas "bloom" makes them seem to ', '.'],
          options: [
            'pop open suddenly all across the street like flowers or mushrooms',
            'wilt and drop off trees in winter',
            'buzz loudly like honeybees',
            'melt away into the puddles'
          ],
          answer: 'pop open suddenly all across the street like flowers or mushrooms'
        },
        hints: [
          'Think about how flower buds or mushrooms pop open wide.',
          'When rain starts, lots of round umbrellas snap open at once.',
          'It pictures umbrellas opening up everywhere along the pavement.'
        ],
        explanation: '"Bloom" creates a lively visual of round umbrellas opening all along the street.'
      },
      {
        id: 'y3_poe2_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the line in stanza 2 that proves the loft has been gently decorated to feel warm and welcoming.',
        payload: {
          answerSentenceIndices: [3]
        },
        hints: [
          'Look at the second sentence of stanza 2.',
          'Notice the tea cosy and the string of warm lights.',
          'Amber fairy lights and a knitted cosy make the attic feel homely.'
        ],
        explanation: 'Knitted cosies and amber fairy lights transform the loft into a warm hideaway.'
      },
      {
        id: 'y3_poe2_q05',
        tier: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'In stanza 1, what simile compares the shape of open umbrellas seen from above?',
        payload: {
          options: [
            { id: 'A', label: '"like shiny mushrooms"' },
            { id: 'B', label: '"like dead leaves"' },
            { id: 'C', label: '"like faded atlases"' },
            { id: 'D', label: '"like iron gutters"' }
          ],
          answer: 'A'
        },
        hints: [
          'Remember a simile uses "like" or "as".',
          'Check sentence 2 of stanza 1 looking down at the street.',
          'From a high loft window, curved wet umbrellas look like shiny mushrooms.'
        ],
        explanation: 'Looking down from the loft makes curved, wet umbrellas resemble mushrooms.'
      },
      {
        id: 'y3_poe2_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [2],
        promptText: 'Read stanza 2. Why does the poet say the cedar rafters "cradle" the board games?',
        payload: {
          highlightTerm: 'cradle',
          options: [
            { id: 'A', label: 'To suggest the wooden beams hold them safely and gently like a baby’s cot' },
            { id: 'B', label: 'To show the beams are rocking violently in the storm' },
            { id: 'C', label: 'To warn that the roof is about to leak water' },
            { id: 'D', label: 'To explain that cedar wood smells bad' }
          ],
          answer: 'A'
        },
        hints: [
          'Think about what a cradle does.',
          'Does "cradle" feel rough or safe and gentle?',
          'It conveys shelter, safety, and gentle holding.'
        ],
        explanation: '"Cradle" personifies the rafters as safely sheltering old family treasures.'
      },
      {
        id: 'y3_poe2_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4, 5],
        promptText: 'How do the people inside the loft feel about the stormy weather outside?',
        payload: {
          options: [
            { id: 'A', label: 'Terrified and eager to run down into the street' },
            { id: 'B', label: 'Calm, cosy, and enjoying watching the storm from shelter' },
            { id: 'C', label: 'Angry that the rain ruined their football match' },
            { id: 'D', label: 'Bored because there is nothing to do indoors' }
          ],
          answer: 'B'
        },
        hints: [
          'Look at how they begin stanza 3: "Let gusts rattle..." and wrap up in blankets.',
          'Notice how they describe the storm as "dance outside the pane".',
          'Playing chess wrapped in wool while watching the storm shows cosy enjoyment.'
        ],
        explanation: 'They are unbothered by the gusts and enjoy games in their warm shelter.'
      },
      {
        id: 'y3_poe2_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 2],
        promptText: 'How does the camera view (perspective) shift between stanza 1 and stanza 2?',
        payload: {
          options: [
            { id: 'A', label: 'Looking out at the rainy street below -> Looking inside the cosy attic space' },
            { id: 'B', label: 'Swimming under water -> Climbing a mountain' },
            { id: 'C', label: 'Starting in summer -> Moving to spring' },
            { id: 'D', label: 'Inside the kitchen -> Walking along a sandy beach' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare "Down in the street" (stanza 1) with "Up here beneath the eaves" (stanza 2).',
          'Notice how the poet moves from outside/below to inside/above.',
          'Stanza 1 looks outside/down; stanza 2 brings focus inside the loft.'
        ],
        explanation: 'The poem zooms from the wet street below into the warm attic sanctuary.'
      },
      {
        id: 'y3_poe2_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'Why does the poet compare raindrops tapping on the window to "a rapid Morse code"?',
        payload: {
          options: [
            { id: 'A', label: 'Because Morse code uses quick dots and dashes of sound, just like fast uneven rain' },
            { id: 'B', label: 'Because someone outside is tapping on the window with a telegraph wire' },
            { id: 'C', label: 'Because raindrops spell words in French across the glass' },
            { id: 'D', label: 'Because rain only falls during wartime' }
          ],
          answer: 'A'
        },
        hints: [
          'Think about how Morse code sounds: tap-tap-pause-tap.',
          'Does rain hit glass in one flat hum or fast separate taps?',
          'The metaphor captures the fast, uneven rhythm of drops hitting glass.'
        ],
        explanation: 'Morse code’s fast tapping rhythm mirrors raindrops drumming unevenly on glass.'
      },
      {
        id: 'y3_poe2_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the line in stanza 3 where the speaker basically challenges the wind to blow as hard as it likes because they feel safe.',
        payload: {
          answerSentenceIndices: [4]
        },
        hints: [
          'Look at the first sentence of stanza 3.',
          'Notice the bold permission word at the very start: "Let...".',
          '"Let gusts rattle..." shows the speaker is completely safe from the storm.'
        ],
        explanation: 'Saying "Let gusts rattle..." shows cheerful defiance from inside safe walls.'
      },
      {
        id: 'y3_poe2_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [5],
        promptText: 'Find and copy two words in stanza 3 that make the storm sound playful and graceful rather than scary.',
        payload: {
          paraCue: 'Stanza 3',
          acceptedAnswers: ['storm dance', 'dance outside']
        },
        hints: [
          'Read the final seven words of the whole poem.',
          'What human movement does the storm seem to do outside the glass?',
          'Calling it the "storm dance" makes bad weather seem entertaining.'
        ],
        explanation: 'Personifying the storm as dancing removes fear and adds wonder.'
      },
      {
        id: 'y3_poe2_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 3, 5],
        promptText: 'Which contrast runs all the way through "Rain on the Loft Window"?',
        payload: {
          options: [
            { id: 'A', label: 'Wild, chilly rain outdoors versus warm, quiet comfort indoors' },
            { id: 'B', label: 'Fast aeroplanes versus slow snails' },
            { id: 'C', label: 'Modern computers versus ancient castles' },
            { id: 'D', label: 'Loud city traffic versus empty beaches' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare "slanting raindrops", "hurrying coats", "gusts" with "dry rafters", "amber lights", "patchwork wool".',
          'Which pair of opposites makes the loft feel extra special?',
          'The wet outdoor storm makes indoor warmth feel all the cosier.'
        ],
        explanation: 'The whole poem builds contrast between stormy outdoor weather and cosy shelter.'
      }
    ]
  })
];
