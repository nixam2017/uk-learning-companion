import { buildPassage } from './curriculum.js';

const OBJ = {
  vocab: 'reading.year6.vocab_2a',
  retrieval: 'reading.year6.retrieval_2b',
  summary: 'reading.year6.summary_2c',
  inference: 'reading.year6.inference_2d',
  lang: 'reading.year6.language_2g'
};

export const Y6_PASSAGES = [
  // =========================================================================
  // PASSAGE 1 — Y6 FICTION: The Apprentice's Tide-Clock
  // =========================================================================
  buildPassage({
    id: 'y6_fic_clockmaker',
    yearGroup: 'year6',
    topicId: 'reading_y6_fiction',
    domain: 'fiction',
    genre: 'KS2 SATs Fiction — Historical Mystery',
    title: "The Apprentice's Tide-Clock",
    paragraphs: [
      [
        /* 0 */ 'All afternoon, salt dampness crept beneath the workshop shutters, clouding the brass bevels stacked beside Arthur’s workbench.',
        /* 1 */ 'In six months as Master Penrose’s apprentice, Arthur had oiled a hundred escapements, yet never once had the old horologist entrusted him with the harbour’s tide-clock.',
        /* 2 */ 'That carved mahogany instrument governed every fishing smack’s departure along the north quay.',
        /* 3 */ 'Now Penrose’s rheumatism-stiffened knuckles refused to grip the hairline tweezers, leaving the stalled cogs perched between two half-cleaned jewels.'
      ],
      [
        /* 4 */ '“Your turn, lad,” Penrose murmured, sliding the leather-backed loupe across the baize mat without raising his eyes.',
        /* 5 */ 'Arthur swallowed hard; a single tremor would snap the hairspring finer than a spider’s filament.',
        /* 6 */ 'Drawing one measured breath, he steadied his elbow on the scarred oak timber and nudged the tiny ruby bearing back into its seat.',
        /* 7 */ 'For three agonising heartbeats the dial remained stubbornly motionless before a crisp, rhythmic tick echoed off the glass dome.'
      ],
      [
        /* 8 */ 'Outside, a church bell chimed four, and down on the slipway captains hoisted olive sails toward the rising tide.',
        /* 9 */ 'Penrose allowed himself the faintest twitch of a smile beneath his white whiskers.',
        /* 10 */ '“Tomorrow,” the old man remarked softly, “we’ll carve your initials inside the case beside mine.”'
      ]
    ],
    questions: [
      {
        id: 'y6_fic1_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'How long had Arthur worked as Master Penrose’s apprentice?',
        payload: {
          options: [
            { id: 'A', label: 'Two weeks' },
            { id: 'B', label: 'Six months' },
            { id: 'C', label: 'Four years' },
            { id: 'D', label: 'Since he was born' }
          ],
          answer: 'B'
        },
        hints: [
          'Check sentence 2 of paragraph 1.',
          'Look right at the opening time phrase.',
          '"In six months as Master Penrose’s apprentice..."'
        ],
        explanation: 'Paragraph 1 states Arthur had spent six months as Penrose’s apprentice.'
      },
      {
        id: 'y6_fic1_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [2],
        promptText: 'Find and copy two words from paragraph 1 that tell you what kind of boats depended on the tide-clock.',
        payload: {
          paraCue: 'Paragraph 1',
          acceptedAnswers: ['fishing smack', "fishing smack's"]
        },
        hints: [
          'Read sentence 3 of paragraph 1 carefully.',
          'Spot the traditional coastal boats leaving the north quay.',
          'The passage mentions every "fishing smack’s departure".'
        ],
        explanation: 'A "fishing smack" is a traditional coastal sailing boat used for fishing.'
      },
      {
        id: 'y6_fic1_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [1],
        promptText: 'In paragraph 1, what does the word "entrusted" mean in "entrusted him with the harbour’s tide-clock"?',
        payload: {
          highlightTerm: 'entrusted',
          sentenceParts: ['"Entrusted" means Penrose had never previously ', '.'],
          options: [
            'given Arthur responsibility for an important, valued job',
            'asked Arthur to throw something away outside',
            'bought Arthur a brand-new set of shutters',
            'locked Arthur inside the mahogany cupboard'
          ],
          answer: 'given Arthur responsibility for an important, valued job'
        },
        hints: [
          'Notice the root word "trust" inside "entrusted".',
          'Was the tide-clock ordinary, or vital to the entire fishing harbour?',
          'To entrust means to hand over important responsibility based on trust.'
        ],
        explanation: 'Master Penrose kept the crucial harbour clock for himself until now.'
      },
      {
        id: 'y6_fic1_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 1 that explains WHY Master Penrose could no longer repair the tide-clock himself.',
        payload: {
          answerSentenceIndices: [3]
        },
        hints: [
          'Check the end of paragraph 1.',
          'Look for a detail about Penrose’s hands and fingers.',
          'Rheumatism-stiffened knuckles refused to grip the fine tweezers.'
        ],
        explanation: 'Penrose’s stiffened knuckles prevented him from holding delicate clockmaking tweezers.'
      },
      {
        id: 'y6_fic1_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [6],
        promptText: 'What delicate part did Arthur nudge back into place in paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'A carved oak shutter' },
            { id: 'B', label: 'A tiny ruby bearing' },
            { id: 'C', label: 'An iron church bell' },
            { id: 'D', label: 'A brass door handle' }
          ],
          answer: 'B'
        },
        hints: [
          'Read sentence 3 of paragraph 2 carefully.',
          'Look for a jewel name inside the clockwork.',
          'Arthur nudged "the tiny ruby bearing" back into its seat.'
        ],
        explanation: 'Sentence 7 states he nudged the tiny ruby bearing into place.'
      },
      {
        id: 'y6_fic1_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [7],
        promptText: 'In paragraph 2, why did Arthur experience "three agonising heartbeats"?',
        payload: {
          highlightTerm: 'agonising',
          options: [
            { id: 'A', label: 'The seconds felt painfully tense while he waited to see if the clock would tick' },
            { id: 'B', label: 'He had accidentally cut his finger on the oak table' },
            { id: 'C', label: 'The workshop shutters slammed violently onto his arm' },
            { id: 'D', label: 'Three angry captains were banging on the door' }
          ],
          answer: 'A'
        },
        hints: [
          'Check what happened immediately before and after those three heartbeats.',
          'Had the clock started ticking yet, or was it frozen motionless?',
          '"Agonising" highlights extreme suspense until the crisp tick sounded.'
        ],
        explanation: 'Waiting in silence after touching the hairline spring created intense suspense.'
      },
      {
        id: 'y6_fic1_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'In paragraph 2, why did Penrose slide the loupe across the mat "without raising his eyes"?',
        payload: {
          options: [
            { id: 'A', label: 'He had fallen fast asleep at his bench.' },
            { id: 'B', label: 'He felt reluctant and humble—perhaps uneasy—about handing over his prized duty.' },
            { id: 'C', label: 'He was angry that Arthur had arrived late that afternoon.' },
            { id: 'D', label: 'Bright sunshine from the quay was hurting his eyes.' }
          ],
          answer: 'B'
        },
        hints: [
          'Consider how proud Master Penrose must be after fixing the harbour clock alone for years.',
          'Admitting age has stiffened his hands is emotionally hard.',
          'Looking down suggests quiet reluctance and mixed feelings about letting go.'
        ],
        explanation: 'Penrose’s downward gaze hints at quiet pride and reluctance to relinquish his lifelong role.'
      },
      {
        id: 'y6_fic1_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 10],
        promptText: 'How does the relationship between Penrose and Arthur shift from the start of the extract to the final line?',
        payload: {
          options: [
            { id: 'A', label: 'From formal master and untested learner to trusted equals sharing the harbour’s legacy' },
            { id: 'B', label: 'From close friends to bitter business rivals' },
            { id: 'C', label: 'From quiet clockmakers to eager fishermen sailing out to sea' },
            { id: 'D', label: 'From confused strangers to worried neighbours' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare sentence 2 (never entrusted him) with sentence 11 (carve your initials beside mine).',
          'Initials carved inside a clock case belong only to its true makers.',
          'Arthur progresses from junior helper to respected successor.'
        ],
        explanation: 'Penrose moves from guarding his chief task to welcoming Arthur’s initials alongside his.'
      },
      {
        id: 'y6_fic1_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [5],
        promptText: 'Look at "a hairspring finer than a spider’s filament" in paragraph 2. What effect does this comparison create?',
        payload: {
          options: [
            { id: 'A', label: 'It conveys how dirty and neglected the workshop corners had become.' },
            { id: 'B', label: 'It stresses extreme fragility, raising tension because the smallest slip would break it.' },
            { id: 'C', label: 'It proves spiders had woven webs inside the mahogany case.' },
            { id: 'D', label: 'It suggests the clock ran too quickly when oiled.' }
          ],
          answer: 'B'
        },
        hints: [
          'How easily does a single strand of spider silk snap?',
          'Connect that image with "Arthur swallowed hard; a single tremor would snap...".',
          'It sharpens the stakes and showcases Arthur’s steady precision.'
        ],
        explanation: 'Likening the spring to spider silk underscores both delicacy and high stakes.'
      },
      {
        id: 'y6_fic1_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 3 that gives the strongest evidence that Penrose formally accepted Arthur as a true craftsman.',
        payload: {
          answerSentenceIndices: [10]
        },
        hints: [
          'Check the final spoken words in paragraph 3.',
          'Notice the honour of permanently leaving one’s mark inside the clock case.',
          'Penrose offers to carve Arthur’s initials right beside his own.'
        ],
        explanation: 'Carving initials beside the master’s is a lasting symbol of equal craftsmanship.'
      },
      {
        id: 'y6_fic1_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [9],
        promptText: 'Find and copy the exact three-word phrase in paragraph 3 that shows Penrose held back from showing too much emotion, even when pleased.',
        payload: {
          paraCue: 'Paragraph 3',
          acceptedAnswers: ['faintest twitch of a smile', 'allowed himself the faintest twitch']
        },
        hints: [
          'Look at sentence 2 of paragraph 3.',
          'Notice how subtle his smile was beneath his whiskers.',
          '"faintest twitch of a smile" shows restrained pride.'
        ],
        explanation: 'A "faintest twitch of a smile" suggests understated, gruff approval rather than loud praise.'
      },
      {
        id: 'y6_fic1_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [2, 8],
        promptText: 'Why does paragraph 3 mention captains hoisting olive sails at four o’clock?',
        payload: {
          options: [
            { id: 'A', label: 'To remind the reader that Arthur’s successful repair directly enables the harbour’s real work to resume' },
            { id: 'B', label: 'To introduce an argument about which colour of sail looks best' },
            { id: 'C', label: 'To show that Penrose prefers sailing rather than mending clocks' },
            { id: 'D', label: 'To hint that the harbour church bell was broken' }
          ],
          answer: 'A'
        },
        hints: [
          'Remember paragraph 1: the tide-clock "governed every fishing smack’s departure".',
          'As soon as the clock ticks again, what happens along the quay?',
          'It links the small workshop moment outward to the life of the whole village.'
        ],
        explanation: 'Connecting the clock’s crisp tick to departing boats shows why Arthur’s calm skill mattered.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 2 — Y6 FICTION: Across the Peatland Mist
  // =========================================================================
  buildPassage({
    id: 'y6_fic_moor',
    yearGroup: 'year6',
    topicId: 'reading_y6_fiction',
    domain: 'fiction',
    genre: 'KS2 SATs Fiction — Wilderness Narrative',
    title: 'Across the Peatland Mist',
    paragraphs: [
      [
        /* 0 */ 'By mid-afternoon, the heather moor had lost all its comforting landmarks beneath an advancing wall of cloud.',
        /* 1 */ 'What had seemed an effortless ridge walk from Kettlewell Tarn now narrowed into boggy sheep tracks bordered by treacherous emerald moss.',
        /* 2 */ 'Nadia tugged her waterproof hood lower, refusing to let her younger brother Omar notice how briskly she kept glancing at their damp map.'
      ],
      [
        /* 3 */ '“Shouldn’t the stone shepherd’s cairn be ahead by now?” Omar asked, pausing beside a stunted rowan tree.',
        /* 4 */ 'Instead of answering immediately, Nadia crouched and placed two fingers onto the weathered dry-stone dyke running beside their path.',
        /* 5 */ 'In this district, old parish walls invariably descended straight toward the valley farms, whatever mist blinded the summit.',
        /* 6 */ 'Tracing the cold lichen-speckled stones, she remembered Grandad’s autumn rule: trust granite over guesswork.'
      ],
      [
        /* 7 */ 'Twenty muddy minutes later, the mist thinned abruptly above a cluster of slate-roofed barns.',
        /* 8 */ 'Woodsmoke drifted upward from a crooked chimney like an encouraging wave from shore.',
        /* 9 */ 'Omar burst into a stiff jog, while Nadia folded the soaked ordnance sheet neatly into her pocket, quietly relieved that steady judgement had outlasted panic.'
      ]
    ],
    questions: [
      {
        id: 'y6_fic2_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'Where did Nadia and Omar begin their walk earlier that day?',
        payload: {
          options: [
            { id: 'A', label: 'A slate-roofed barn' },
            { id: 'B', label: 'Kettlewell Tarn' },
            { id: 'C', label: 'A seaside cliff' },
            { id: 'D', label: 'A village schoolyard' }
          ],
          answer: 'B'
        },
        hints: [
          'Read sentence 2 of paragraph 1.',
          'Check the place name right after "walk from".',
          'They started near Kettlewell Tarn.'
        ],
        explanation: 'Sentence 2 states the route seemed an effortless walk from Kettlewell Tarn.'
      },
      {
        id: 'y6_fic2_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [1],
        promptText: 'Find and copy the two words in paragraph 1 describing the dangerous bright-green moss beside the path.',
        payload: {
          paraCue: 'Paragraph 1',
          acceptedAnswers: ['treacherous emerald', 'treacherous emerald moss']
        },
        hints: [
          'Scan the end of sentence 2 in paragraph 1.',
          'Notice the warning adjective paired with a green jewel colour.',
          '"treacherous emerald moss" marks deep hidden bog water.'
        ],
        explanation: 'Lush bright green moss across peat often hides deep soggy holes beneath.'
      },
      {
        id: 'y6_fic2_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [5],
        promptText: 'In paragraph 2, what does "invariably" mean about the old parish walls?',
        payload: {
          highlightTerm: 'invariably',
          sentenceParts: ['Saying the walls "invariably" led down toward farms means they did so ', '.'],
          options: [
            'consistently every time without exception',
            'only during dry summer mornings',
            'almost never when mist rolled in',
            'by spinning round in confusing loops'
          ],
          answer: 'consistently every time without exception'
        },
        hints: [
          'Think about the root "vary" with prefix "in-" (not changing).',
          'Could Nadia rely on the wall even when landmarks disappeared?',
          'Invariably means always or reliably.'
        ],
        explanation: '"Invariably" means without variation — always descending to the valley farms.'
      },
      {
        id: 'y6_fic2_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 1 that proves Nadia hid her growing worry so she would not frighten Omar.',
        payload: {
          answerSentenceIndices: [2]
        },
        hints: [
          'Check the final sentence of paragraph 1.',
          'Look at why she kept checking her damp map quietly.',
          'She refused to let Omar notice how briskly she glanced at the map.'
        ],
        explanation: 'Hiding her quick worried glances protects her younger brother from panicking.'
      },
      {
        id: 'y6_fic2_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [3],
        promptText: 'Which landmark was Omar hoping to spot near the stunted rowan tree in paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'A wooden signpost' },
            { id: 'B', label: 'The stone shepherd’s cairn' },
            { id: 'C', label: 'Grandad’s slate tractor shed' },
            { id: 'D', label: 'A clear signpost to Kettlewell Tarn' }
          ],
          answer: 'B'
        },
        hints: [
          'Read Omar’s question at the start of paragraph 2.',
          'Look for a mountain pile of guide stones called a cairn.',
          'Omar asked whether the "stone shepherd’s cairn" should be ahead.'
        ],
        explanation: 'Omar expected to see the shepherd’s stone cairn by then.'
      },
      {
        id: 'y6_fic2_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'In paragraph 1, what does "treacherous" warn the reader about the moss?',
        payload: {
          highlightTerm: 'treacherous',
          options: [
            { id: 'A', label: 'It looks harmless and firm but is actually dangerous and unstable underfoot' },
            { id: 'B', label: 'It smells pleasant and sweet after rain' },
            { id: 'C', label: 'It glows brightly at night like emerald gems' },
            { id: 'D', label: 'It is protected by farm fences for sheep' }
          ],
          answer: 'A'
        },
        hints: [
          'Consider how peat bogs fool walkers: bright green moss floats over deep mire.',
          'Treacherous comes from "betray" — something deceptive and hazardous.',
          'It invites a step yet gives way dangerously.'
        ],
        explanation: '"Treacherous" signals deceptive danger hiding beneath vibrant moss.'
      },
      {
        id: 'y6_fic2_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4, 6],
        promptText: 'Why did Nadia touch the weathered dry-stone dyke instead of replying straight away to Omar?',
        payload: {
          options: [
            { id: 'A', label: 'She wanted to warm her freezing hands on the sunlit stone.' },
            { id: 'B', label: 'She paused to think calmly and verify the physical clue connecting back down to safety.' },
            { id: 'C', label: 'She was trying to count every patch of lichen for homework.' },
            { id: 'D', label: 'She had forgotten who Omar was in the mist.' }
          ],
          answer: 'B'
        },
        hints: [
          'Read sentences 5, 6, and 7 together in paragraph 2.',
          'Notice how she recalled Grandad’s autumn rule while touching the stone.',
          'Crouching to test the wall gave her confidence instead of guessing blindly.'
        ],
        explanation: 'Touching the solid granite wall anchored her calm thinking before answering.'
      },
      {
        id: 'y6_fic2_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [5, 6],
        promptText: 'Which option summarises Grandad’s advice ("trust granite over guesswork") in your own words?',
        payload: {
          options: [
            { id: 'A', label: 'Rely on solid, permanent landscape features rather than chancy hunches.' },
            { id: 'B', label: 'Always collect heavy rocks inside your rucksack when hiking.' },
            { id: 'C', label: 'Never go walking with a younger brother in autumn.' },
            { id: 'D', label: 'Paper maps are completely useless in Yorkshire.' }
          ],
          answer: 'A'
        },
        hints: [
          'What was made of granite here, and what would have been guesswork?',
          'The parish dry-stone wall led reliably downhill to farms.',
          'Solid physical evidence beats wild guessing in fog.'
        ],
        explanation: 'Grandad’s motto advises trusting concrete real-world bearings over risky guesses.'
      },
      {
        id: 'y6_fic2_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [8],
        promptText: 'Look at "Woodsmoke drifted upward from a crooked chimney like an encouraging wave from shore" in paragraph 3. Why is this simile particularly effective?',
        payload: {
          options: [
            { id: 'A', label: 'It compares thick moorland mist to a foggy ocean, turning the smoke into a welcoming rescue signal' },
            { id: 'B', label: 'It proves that Kettlewell Tarn was actually part of the sea' },
            { id: 'C', label: 'It shows someone was setting fire to the slate barns' },
            { id: 'D', label: 'It explains why Omar had wet swimming trunks' }
          ],
          answer: 'A'
        },
        hints: [
          'Earlier the mist was "an advancing wall of cloud" swallowing landmarks like sea fog.',
          'What does a sailor feel when spotting a wave or signal from shore?',
          'It casts the distant chimney smoke as a friendly sign of safe harbour.'
        ],
        explanation: 'The nautical simile extends the disorienting "sea of mist" feeling into safe arrival on shore.'
      },
      {
        id: 'y6_fic2_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 3 that proves Omar was much less controlled in his relief than Nadia was.',
        payload: {
          answerSentenceIndices: [9]
        },
        hints: [
          'Look at the final sentence comparing how both siblings reacted on seeing the farms.',
          'Contrast Omar breaking into a jog with Nadia folding the soaked map neatly.',
          'Sentence 10 highlights their contrasting personalities.'
        ],
        explanation: 'Omar sprints eagerly while Nadia methodically folds the map and keeps her relief quiet.'
      },
      {
        id: 'y6_fic2_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [9],
        promptText: 'Find and copy the two-word phrase in paragraph 3 that sums up the quality that got Nadia safely down off the moor.',
        payload: {
          paraCue: 'Paragraph 3',
          acceptedAnswers: ['steady judgement']
        },
        hints: [
          'Look at the last seven words of paragraph 3.',
          'What outlasted panic?',
          '"steady judgement" encapsulates her calm leadership.'
        ],
        explanation: 'The narrator closes by praising Nadia’s "steady judgement" overcoming panic.'
      },
      {
        id: 'y6_fic2_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 7, 8],
        promptText: 'How does the setting shift emotionally from paragraph 1 to paragraph 3?',
        payload: {
          options: [
            { id: 'A', label: 'From open, sunlit countryside to a dangerous cliff collapse' },
            { id: 'B', label: 'From isolating, blinding threat to clear relief and human warmth' },
            { id: 'C', label: 'From noisy city streets to silent moorland snow' },
            { id: 'D', label: 'From confident arrival to miserable confusion' }
          ],
          answer: 'B'
        },
        hints: [
          'Trace key mood phrases: "treacherous... blinded" vs "mist thinned... woodsmoke... relieved".',
          'Paragraph 1 removes safety; paragraph 3 restores landmarks and human habitation.',
          'The atmosphere shifts from disorienting threat to grounded relief.'
        ],
        explanation: 'Closing the walk with thinning mist, slate barns, and woodsmoke relieves earlier danger.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 3 — Y6 NON-FICTION: Locked in the Weddell Ice
  // =========================================================================
  buildPassage({
    id: 'y6_nf_shackleton',
    yearGroup: 'year6',
    topicId: 'reading_y6_nonfiction',
    domain: 'nonfiction',
    genre: 'KS2 SATs Non-Fiction — Expedition History',
    title: 'Locked in the Weddell Ice',
    paragraphs: [
      [
        /* 0 */ 'In January 1915, Sir Ernest Shackleton’s timber barquentine Endurance sailed deeper into Antarctica’s Weddell Sea than almost any vessel before her.',
        /* 1 */ 'Instead of a clear channel to Vahsel Bay, freezing gale-force winds compacted dense pack ice tightly around her reinforced oak hull.',
        /* 2 */ 'Within forty-eight hours, the sea solidified like setting concrete, immobilising the ship eighty miles short of the Antarctic continent.'
      ],
      [
        /* 3 */ 'For ten gruelling months the trapped vessel drifted helplessly northward inside a grinding fortress of pressure ridges.',
        /* 4 */ 'To shield morale from boredom and polar darkness, Shackleton enforced daily routines: scrubbing decks by hurricane lamp, exercising sixty sled dogs on floes, and staging moonlit hockey matches.',
        /* 5 */ 'Nevertheless, by October invisible underwater forces twisted Endurance’s sternpost sideways, splintering beams louder than rifle shots.'
      ],
      [
        /* 6 */ 'Reluctantly giving the order to abandon ship, Shackleton prioritised essential survival provisions over personal keepsakes.',
        /* 7 */ 'Although the expedition failed completely in its original aim to cross Antarctica on foot, every single member of the twenty-eight-man crew eventually returned alive.',
        /* 8 */ 'Historians therefore judge the voyage not as a defeat, but as an extraordinary triumph of leadership under relentless siege.'
      ]
    ],
    questions: [
      {
        id: 'y6_nf1_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [2],
        promptText: 'How far was Endurance from the Antarctic continent when the ice locked her in place?',
        payload: {
          options: [
            { id: 'A', label: 'Forty-eight miles' },
            { id: 'B', label: 'Eighty miles' },
            { id: 'C', label: 'Sixty miles' },
            { id: 'D', label: 'Ten miles' }
          ],
          answer: 'B'
        },
        hints: [
          'Check the final sentence of paragraph 1.',
          'Do not confuse hours (48) or sled dogs (60) with distance!',
          'The text states "eighty miles short of the Antarctic continent".'
        ],
        explanation: 'Sentence 3 reports the ship stopped eighty miles from the continent.'
      },
      {
        id: 'y6_nf1_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [3],
        promptText: 'Find and copy the exact number of months the ship drifted trapped in the ice before breaking apart.',
        payload: {
          paraCue: 'Paragraph 2',
          acceptedAnswers: ['ten', 'ten gruelling months']
        },
        hints: [
          'Read the opening line of paragraph 2.',
          'Check the count just before "gruelling months".',
          '"ten" (months).'
        ],
        explanation: 'Endurance drifted trapped in the pack ice from January to October — ten months.'
      },
      {
        id: 'y6_nf1_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [2],
        promptText: 'In paragraph 1, what does the word "immobilising" mean?',
        payload: {
          highlightTerm: 'immobilising',
          sentenceParts: ['"Immobilising" the ship means the freezing sea ', '.'],
          options: [
            'prevented her from moving anywhere at all',
            'pushed her swiftly southward toward Vahsel Bay',
            'painted her oak hull bright white',
            'made the gale winds blow warmer air'
          ],
          answer: 'prevented her from moving anywhere at all'
        },
        hints: [
          'Break down the parts: im- (not) + mobile (able to move).',
          'Think of ice turning "like setting concrete" around the hull.',
          'It locked the ship completely still.'
        ],
        explanation: '"Immobilising" combines im- (not) and mobile (moving) to show complete entrapment.'
      },
      {
        id: 'y6_nf1_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 2 that explains what caused Endurance’s hull to finally crack and break.',
        payload: {
          answerSentenceIndices: [5]
        },
        hints: [
          'Look at the final sentence of paragraph 2.',
          'Notice what happened in October beneath the waterline.',
          'Underwater pressure twisted the sternpost sideways and splintered beams.'
        ],
        explanation: 'Sentence 6 describes immense underwater ice forces crushing the vessel in October.'
      },
      {
        id: 'y6_nf1_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'Which activity is NOT mentioned in paragraph 2 as part of Shackleton’s daily routine to keep spirits high?',
        payload: {
          options: [
            { id: 'A', label: 'Scrubbing decks by hurricane lamp' },
            { id: 'B', label: 'Exercising sixty sled dogs' },
            { id: 'C', label: 'Holding moonlit hockey matches' },
            { id: 'D', label: 'Writing daily letters to London by radio' }
          ],
          answer: 'D'
        },
        hints: [
          'Compare all four choices directly against sentence 5 in paragraph 2.',
          'Check whether letters to London by radio appear anywhere in that list.',
          'Option D is the odd one out not in the text.'
        ],
        explanation: 'Paragraph 2 lists deck-scrubbing, dog exercising, and moonlit hockey—not radio letters.'
      },
      {
        id: 'y6_nf1_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [6],
        promptText: 'In paragraph 3, what are "provisions" in "essential survival provisions"?',
        payload: {
          highlightTerm: 'provisions',
          options: [
            { id: 'A', label: 'Food, warm rations, and necessary life-saving supplies' },
            { id: 'B', label: 'Brass medals and framed photographs' },
            { id: 'C', label: 'Extra sails for decoration' },
            { id: 'D', label: 'Hockey sticks from moonlit games' }
          ],
          answer: 'A'
        },
        hints: [
          'Notice the contrast: "over personal keepsakes".',
          'If abandoning ship on freezing pack ice, what must come first?',
          'Provisions means vital supplies such as food, stoves, and warm gear.'
        ],
        explanation: 'Ordering survival provisions over personal keepsakes prioritised food and emergency gear.'
      },
      {
        id: 'y6_nf1_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'Why did Shackleton bother making men scrub decks and play moonlit hockey on a stuck ship?',
        payload: {
          options: [
            { id: 'A', label: 'He hoped photographers from London were watching them.' },
            { id: 'B', label: 'Structured work and play stopped boredom, gloom, and despair from tearing the crew apart.' },
            { id: 'C', label: 'He thought scrubbing snow would make the oak hull float higher.' },
            { id: 'D', label: 'There was no space left on the ship to sit down inside.' }
          ],
          answer: 'B'
        },
        hints: [
          'Look closely at the opening phrase of sentence 5: "To shield morale from boredom and polar darkness...".',
          'What is "morale"?',
          'Purposeful routine protected the sailors’ mental strength and teamwork.'
        ],
        explanation: 'Structured routines kept spirits resilient through dark freezing months.'
      },
      {
        id: 'y6_nf1_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [8],
        promptText: 'Which statement from paragraph 3 expresses an OPINION / historical judgement rather than a simple physical fact?',
        payload: {
          options: [
            { id: 'A', label: 'There were twenty-eight men in the crew.' },
            { id: 'B', label: 'All crew members eventually returned home alive.' },
            { id: 'C', label: 'Shackleton’s voyage stands as an extraordinary triumph of leadership.' },
            { id: 'D', label: 'Shackleton gave the order to abandon ship.' }
          ],
          answer: 'C'
        },
        hints: [
          'Remember: a fact can be verified by counting or dates; a judgement uses evaluative words.',
          'Look at how sentence 9 opens: "Historians therefore judge...".',
          'Calling failure an "extraordinary triumph of leadership" is an evaluative judgement.'
        ],
        explanation: 'Crew size and survival are verifiable facts; calling it an "extraordinary triumph" is a judgement.'
      },
      {
        id: 'y6_nf1_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [3, 8],
        promptText: 'Why did the author describe the sea ice as "a grinding fortress of pressure ridges" in paragraph 2?',
        payload: {
          options: [
            { id: 'A', label: 'To suggest strong walls that both imprisoned the ship and actively crushed her from all sides' },
            { id: 'B', label: 'To claim medieval knights had built ice castles near Vahsel Bay' },
            { id: 'C', label: 'To make the drifting ice sound soft and safe like a harbour wall' },
            { id: 'D', label: 'To describe how cold the hurricane lamps looked' }
          ],
          answer: 'A'
        },
        hints: [
          'Combine both key ideas: "grinding" (moving/crushing force) + "fortress" (impassable prison).',
          'Look at the end of paragraph 3 too: "under relentless siege".',
          'The fortress/siege imagery presents the Antarctic ice as a powerful hostile enemy.'
        ],
        explanation: '"Grinding fortress" captures both total confinement and violent destructive force.'
      },
      {
        id: 'y6_nf1_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 3 that proves abandoning Endurance hurt Shackleton emotionally even though he knew it was necessary.',
        payload: {
          answerSentenceIndices: [6]
        },
        hints: [
          'Check the opening adverb of paragraph 3.',
          'Notice "Reluctantly giving the order...".',
          'He hated losing the vessel yet remained practical about supplies.'
        ],
        explanation: '"Reluctantly" reveals how painfully he gave up the ship while prioritising survival gear.'
      },
      {
        id: 'y6_nf1_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [5],
        promptText: 'Find and copy the simile in paragraph 2 that tells us how loud and violent the breaking wood sounded.',
        payload: {
          paraCue: 'Paragraph 2',
          acceptedAnswers: ['louder than rifle shots']
        },
        hints: [
          'Look at the end of paragraph 2.',
          'Read right after "splintering beams".',
          '"louder than rifle shots" conveys sudden explosive cracks.'
        ],
        explanation: 'Comparing breaking oak beams to gunfire captures shocking volume and danger.'
      },
      {
        id: 'y6_nf1_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [7, 8],
        promptText: 'Why do historians still admire Shackleton’s expedition despite never achieving its main goal?',
        payload: {
          options: [
            { id: 'A', label: 'Because they discovered gold inside Endurance’s oak sternpost' },
            { id: 'B', label: 'Because saving all twenty-eight lives through calm leadership mattered far more than crossing the continent' },
            { id: 'C', label: 'Because they broke world records playing ice hockey by moonlight' },
            { id: 'D', label: 'Because they reached Vahsel Bay in under forty-eight hours' }
          ],
          answer: 'B'
        },
        hints: [
          'Link sentences 8 and 9 of paragraph 3.',
          'Compare "failed completely in its original aim" with "every single member... returned alive".',
          'Bringing every sailor safely home proved greater leadership than geographical conquest.'
        ],
        explanation: 'Preserving every life against overwhelming odds redefined failure into human triumph.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 4 — Y6 NON-FICTION: Britain's Forgotten Underwater Forests
  // =========================================================================
  buildPassage({
    id: 'y6_nf_kelp',
    yearGroup: 'year6',
    topicId: 'reading_y6_nonfiction',
    domain: 'nonfiction',
    genre: 'KS2 SATs Non-Fiction — Marine Ecology',
    title: "Britain's Forgotten Underwater Forests",
    paragraphs: [
      [
        /* 0 */ 'Two metres beneath the choppy English Channel off Sussex, ribbons of golden-brown sugar kelp once formed an unbroken underwater woodland stretching for forty kilometres.',
        /* 1 */ 'Just like terrestrial forests on land, dense kelp fronds absorbed storm waves, trapped carbon dioxide, and sheltered juvenile bass and cuttlefish from hungry predators.',
        /* 2 */ 'Yet by 2019, decades of heavy seabed trawling and sediment run-off had stripped more than ninety-six percent of that submarine canopy down to bare chalk.'
      ],
      [
        /* 3 */ 'Determined to reverse the loss, local councils, scientists, and inshore fishers backed a bold legal milestone in 2021.',
        /* 4 */ 'New byelaws banned bottom-towed fishing nets across three hundred square kilometres of coastline, giving dormant spores on submerged boulders a fair chance to recover.',
        /* 5 */ 'Early critics feared strict restrictions would ruin small coastal harbours, yet advocates argued healthy nurseries would soon replenish catches beyond the reserve border.'
      ],
      [
        /* 6 */ 'Three years later, underwater survey cameras revealed startling green shoots and starry shoals of young bream darting back between rocky ledges.',
        /* 7 */ 'Although full ecological restoration remains a decades-long commitment, the Sussex project demonstrates that bruised coastlines can regenerate swiftly once relentless disturbance ceases.'
      ]
    ],
    questions: [
      {
        id: 'y6_nf2_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'How long did the original Sussex underwater kelp forest once stretch?',
        payload: {
          options: [
            { id: 'A', label: 'Two kilometres' },
            { id: 'B', label: 'Forty kilometres' },
            { id: 'C', label: 'Ninety-six kilometres' },
            { id: 'D', label: 'Three hundred kilometres' }
          ],
          answer: 'B'
        },
        hints: [
          'Read the opening sentence of paragraph 1 carefully.',
          'Note that depth (two metres) and protected zone (three hundred sq km) are different numbers!',
          'The kelp forest stretched "for forty kilometres".'
        ],
        explanation: 'Sentence 1 notes it formed an unbroken woodland stretching forty kilometres.'
      },
      {
        id: 'y6_nf2_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [2],
        promptText: 'Find and copy the percentage figure from paragraph 1 showing how much of the Sussex kelp had disappeared by 2019.',
        payload: {
          paraCue: 'Paragraph 1',
          acceptedAnswers: ['ninety-six percent', 'ninety-six']
        },
        hints: [
          'Check the final sentence of paragraph 1.',
          'Notice the amount stripped down to bare chalk.',
          'More than "ninety-six percent" had been lost.'
        ],
        explanation: 'Paragraph 1 reports over ninety-six percent of the kelp canopy had been stripped.'
      },
      {
        id: 'y6_nf2_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [1],
        promptText: 'In paragraph 1, what does the adjective "terrestrial" mean in "terrestrial forests"?',
        payload: {
          highlightTerm: 'terrestrial',
          sentenceParts: ['"Terrestrial" forests are woodlands that grow ', '.'],
          options: [
            'on dry land rather than under the sea',
            'high in outer space around moons',
            'only inside coastal aquariums',
            'exclusively beside chalk cliffs in winter'
          ],
          answer: 'on dry land rather than under the sea'
        },
        hints: [
          'Look right beside it: the author adds "on land" as a context clue!',
          'Think of Terra (Earth/land) versus submarine (undersea).',
          'Terrestrial means living or growing on land.'
        ],
        explanation: 'Context ("on land") and its Latin root *terra* confirm terrestrial means land-based.'
      },
      {
        id: 'y6_nf2_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 1 that explains THREE environmental benefits provided by healthy kelp forests.',
        payload: {
          answerSentenceIndices: [1]
        },
        hints: [
          'Read the middle sentence of paragraph 1.',
          'Count the three listed actions: absorbed..., trapped..., sheltered...',
          'Sentence 2 explains wave protection, carbon capture, and fish shelter.'
        ],
        explanation: 'Sentence 2 details storm-wave absorption, carbon trapping, and nurseries for young marine life.'
      },
      {
        id: 'y6_nf2_q05',
        tier: 2,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [3],
        promptText: 'According to paragraph 2, which groups worked together to support the 2021 coastal byelaws?',
        payload: {
          options: [
            { id: 'A', label: 'Local councils, scientists, and inshore fishers' },
            { id: 'B', label: 'Deep-sea miners, sailors, and ferry passengers' },
            { id: 'C', label: 'Only holiday visitors from London' },
            { id: 'D', label: 'Farm owners from Yorkshire moors' }
          ],
          answer: 'A'
        },
        hints: [
          'Look at the opening sentence of paragraph 2.',
          'Find the three partners before "backed a bold legal milestone".',
          'Local councils, scientists, and inshore fishers collaborated.'
        ],
        explanation: 'Sentence 4 explicitly names councils, scientists, and inshore fishers.'
      },
      {
        id: 'y6_nf2_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [5],
        promptText: 'In paragraph 2, what does "replenish" mean in "healthy nurseries would soon replenish catches"?',
        payload: {
          highlightTerm: 'replenish',
          options: [
            { id: 'A', label: 'Refill and restore fish numbers that had dropped' },
            { id: 'B', label: 'Prevent any fish from leaving Sussex forever' },
            { id: 'C', label: 'Poison young bream with chalk sediment' },
            { id: 'D', label: 'Destroy the wooden boats in small harbours' }
          ],
          answer: 'A'
        },
        hints: [
          'See the prefix re- (again) + plen (full, like plenty).',
          'Why did supporters say closing one area helps fishers outside it?',
          'Healthy fish nurseries refill surrounding waters again.'
        ],
        explanation: 'To replenish means to refill or restock depleted numbers.'
      },
      {
        id: 'y6_nf2_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'Why did the 2021 byelaws NOT have to plant millions of lab-grown kelp plants straight away?',
        payload: {
          options: [
            { id: 'A', label: 'Kelp seeds could fall from passing aeroplanes.' },
            { id: 'B', label: 'Sleeping ("dormant") spores were already resting on rocks, waiting for destructive nets to stop.' },
            { id: 'C', label: 'Cuttlefish planted kelp stems themselves in autumn.' },
            { id: 'D', label: 'Barnacles instantly transformed into kelp fronds.' }
          ],
          answer: 'B'
        },
        hints: [
          'Read sentence 5 in paragraph 2 carefully.',
          'Notice the phrase "dormant spores on submerged boulders".',
          'Once bottom trawling halted, natural spores on the rocks could start growing.'
        ],
        explanation: 'Sleeping spores on sunken boulders needed protection from dragged nets to regrow naturally.'
      },
      {
        id: 'y6_nf2_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [5],
        promptText: 'What two sides of the 2021 debate are balanced in paragraph 2 sentence 3?',
        payload: {
          options: [
            { id: 'A', label: 'Critics worried about harbour livelihoods vs advocates predicting stronger future catches outside the zone' },
            { id: 'B', label: 'Scientists wanting sunny weather vs councils wanting bigger swimming pools' },
            { id: 'C', label: 'Cuttlefish eating bass vs bream eating rocky boulders' },
            { id: 'D', label: 'Old ships sinking vs underwater cameras breaking' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare "Early critics feared..." with "...yet advocates argued...".',
          'Notice economic fear versus long-term ecological spillover benefit.',
          'Option A accurately states both sides.'
        ],
        explanation: 'Paragraph 2 weighs short-term harbour worries against long-term fish spillover recovery.'
      },
      {
        id: 'y6_nf2_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [7],
        promptText: 'Why did the author choose the adjective "bruised" in "bruised coastlines can regenerate swiftly"?',
        payload: {
          options: [
            { id: 'A', label: 'To personify damaged seabeds as injured living bodies capable of healing over time' },
            { id: 'B', label: 'To describe dark blue clouds above the English Channel' },
            { id: 'C', label: 'To show that rocky ledges turned purple after harvest' },
            { id: 'D', label: 'To warn swimmers not to bump into chalk cliffs' }
          ],
          answer: 'A'
        },
        hints: [
          'What happens to a bruise on skin once nothing keeps hitting it?',
          'Connect "bruised" with "regenerate" (heal/regrow) and "relentless disturbance ceases".',
          'The bodily injury metaphor encourages hope for natural recovery.'
        ],
        explanation: '"Bruised" invites sympathy for injured oceans and pairs naturally with healing ("regenerate").'
      },
      {
        id: 'y6_nf2_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in paragraph 3 that gives observable evidence that banning trawlers already helped marine life return.',
        payload: {
          answerSentenceIndices: [6]
        },
        hints: [
          'Look at the first sentence of paragraph 3.',
          'Find what real evidence survey cameras captured after three years.',
          'Cameras photographed green shoots and starry shoals of young bream.'
        ],
        explanation: 'Footage of new green shoots and young bream confirms measurable early recovery.'
      },
      {
        id: 'y6_nf2_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [7],
        promptText: 'Find and copy the two-word phrase in paragraph 3 that shows recovery takes long-term patience rather than overnight magic.',
        payload: {
          paraCue: 'Paragraph 3',
          acceptedAnswers: ['decades-long commitment', 'decades-long']
        },
        hints: [
          'Read the very final sentence of the article carefully.',
          'Look after "full ecological restoration remains a...".',
          '"decades-long commitment" introduces balanced realism.'
        ],
        explanation: 'Calling it a "decades-long commitment" keeps expectations grounded and honest.'
      },
      {
        id: 'y6_nf2_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 6, 7],
        promptText: 'Why has the author tilted the article "Britain\'s Forgotten Underwater Forests" rather than "Seaweed Rules"?',
        payload: {
          options: [
            { id: 'A', label: 'Calling kelp "underwater forests" stresses how vital, complex, and overlooked they are—just like woodland ecosystems' },
            { id: 'B', label: 'Because kelp actually grows tall pine needles and acorns underwater' },
            { id: 'C', label: 'Because nobody in Sussex could swim to check the sea' },
            { id: 'D', label: 'Because "Forgotten" means all 2021 byelaws were cancelled' }
          ],
          answer: 'A'
        },
        hints: [
          'People protect rainforests and ancient woods—do they usually notice kelp beneath waves?',
          'Connect "forgotten" (hidden beneath murky waves) + "forests" (vital shelter & carbon stores).',
          'The title elevates overlooked kelp to the respect given to treasured forests.'
        ],
        explanation: 'Framing kelp as forgotten forests builds appreciation for an unseen coastal habitat.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 5 — Y6 POETRY: Night Mail Through the Cutting
  // =========================================================================
  buildPassage({
    id: 'y6_poe_locomotive',
    yearGroup: 'year6',
    topicId: 'reading_y6_poetry',
    domain: 'poetry',
    genre: 'KS2 SATs Poetry — Industrial & Landscape Verse',
    title: 'Night Mail Through the Cutting',
    paragraphs: [
      [
        /* 0 */ 'Midnight lies quiet on pasture and fold, till steel rails shiver with tidings foretold.',
        /* 1 */ 'Out of the tunnel, an iron-chested steed hurls molten orange sparks at a furious speed.'
      ],
      [
        /* 2 */ 'Chestnuts bend low as her pistons complain, dragging nine coaches of letters and rain.',
        /* 3 */ 'Sorting clerks balance beneath yellow light, bundling sealed promises deep in the night.'
      ],
      [
        /* 4 */ 'Onward she thunders past signal-box glass, waking no badger that sleeps in the grass.',
        /* 5 */ 'Then hills swallow echo and ember alike, leaving wet silver along the quiet dyke.'
      ]
    ],
    questions: [
      {
        id: 'y6_poe1_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [2],
        promptText: 'How many coaches is the locomotive pulling behind it in stanza 2?',
        payload: {
          options: [
            { id: 'A', label: 'Four' },
            { id: 'B', label: 'Nine' },
            { id: 'C', label: 'Twelve' },
            { id: 'D', label: 'Six' }
          ],
          answer: 'B'
        },
        hints: [
          'Check sentence 1 of stanza 2.',
          'Look closely before "coaches of letters".',
          'She drags "nine coaches".'
        ],
        explanation: 'Line 3 mentions "dragging nine coaches of letters and rain".'
      },
      {
        id: 'y6_poe1_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [4],
        promptText: 'Find and copy the one-word name of the sleeping wild animal untouched by the passing train in stanza 3.',
        payload: {
          paraCue: 'Stanza 3',
          acceptedAnswers: ['badger']
        },
        hints: [
          'Scan the first sentence of stanza 3.',
          'Find who stays asleep in the grass.',
          'The creature is a "badger".'
        ],
        explanation: 'Line 5 notes the train passes without waking a "badger" asleep in the grass.'
      },
      {
        id: 'y6_poe1_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [0],
        promptText: 'In stanza 1, what does "tidings" mean in "tidings foretold"?',
        payload: {
          highlightTerm: 'tidings',
          sentenceParts: ['"Tidings" refers to expected ', ' approaching down the track.'],
          options: [
            'news or messages carried ahead—here, the arriving train’s rumble',
            'icy ocean tides flooding fields',
            'quiet sheep jumping wooden fences',
            'painted iron bridges across valleys'
          ],
          answer: 'news or messages carried ahead—here, the arriving train’s rumble'
        },
        hints: [
          'Remember what the train carries ("nine coaches of letters") AND what vibrating rails announce.',
          '"Tidings" is an older poetic word for news or announcements.',
          'Shivering rails warn of the train’s approaching news.'
        ],
        explanation: 'In traditional English verse, "tidings" means news or announcements.'
      },
      {
        id: 'y6_poe1_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the line in stanza 2 that shows railway workers stayed awake doing careful work while the countryside slept.',
        payload: {
          answerSentenceIndices: [3]
        },
        hints: [
          'Look inside the train carriages in stanza 2.',
          'Find the people working under yellow light while the train rolls.',
          'Sorting clerks balance as they bundle letters deep in the night.'
        ],
        explanation: 'Balancing inside moving carriages under yellow lamps shows dedicated night-shift work.'
      },
      {
        id: 'y6_poe1_q05',
        tier: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [1],
        promptText: 'What does the metaphor "an iron-chested steed" compare the steam locomotive to?',
        payload: {
          options: [
            { id: 'A', label: 'A powerful, charging warhorse made of heavy metal' },
            { id: 'B', label: 'A frightened field mouse hiding beneath leaves' },
            { id: 'C', label: 'A silent sailing yacht gliding at noon' },
            { id: 'D', label: 'A wooden windmill creaking slowly' }
          ],
          answer: 'A'
        },
        hints: [
          'What animal is a "steed", and why "iron-chested"?',
          'Steam engines were nicknamed iron horses for fierce strength and speed.',
          'It blends mechanical metal with living horsepower.'
        ],
        explanation: '"Iron-chested steed" fuses fierce mechanical power with a galloping stallion.'
      },
      {
        id: 'y6_poe1_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [3],
        promptText: 'Why does the poet refer to letters in stanza 2 as "sealed promises"?',
        payload: {
          highlightTerm: 'promises',
          options: [
            { id: 'A', label: 'Because posted envelopes carry personal vows, news, and hopes connecting separated people' },
            { id: 'B', label: 'Because rain glued all the train doors shut permanently' },
            { id: 'C', label: 'Because every letter only contains money for coal' },
            { id: 'D', label: 'Because sorting clerks painted wax onto chestnut trees' }
          ],
          answer: 'A'
        },
        hints: [
          'Think beyond paper and ink: why do real people stay up writing letters?',
          'Sealed envelopes guard private trust, news, and promises between sender and reader.',
          'This raises simple post into meaningful human connection.'
        ],
        explanation: 'Describing letters as "sealed promises" hints at the emotional value carried through the dark.'
      },
      {
        id: 'y6_poe1_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [2],
        promptText: 'In stanza 2, why do the chestnut trees "bend low as her pistons complain"?',
        payload: {
          options: [
            { id: 'A', label: 'The rushing blast of wind from the speeding train bows their branches' },
            { id: 'B', label: 'Clerks climbed out to pull apples from top branches' },
            { id: 'C', label: 'Heavy snow broke every tree along the railway' },
            { id: 'D', label: 'The trees grew upside down inside the tunnel' }
          ],
          answer: 'A'
        },
        hints: [
          'Picture standing close beside tracks as a fast train blasts past.',
          'Air displacement shakes leaves and bows branches violently.',
          'Meanwhile "pistons complain" captures the metallic hiss and groan of effort.'
        ],
        explanation: 'The slipstream bows roadside chestnuts while noisy steam pistons strain onward.'
      },
      {
        id: 'y6_poe1_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [0, 4, 5],
        promptText: 'How does the noise level and pace evolve from stanza 1 through stanza 3?',
        payload: {
          options: [
            { id: 'A', label: 'Silence -> Explosive roaring rush -> Echo fades back into nocturnal quiet' },
            { id: 'B', label: 'Thunderstorm -> Whispering clerks -> Train crashes into the tunnel' },
            { id: 'C', label: 'Morning rush -> Quiet lunchtime -> Evening market' },
            { id: 'D', label: 'Total noise throughout with zero peaceful lines' }
          ],
          answer: 'A'
        },
        hints: [
          'Trace sound cues: "Midnight lies quiet" -> "hurls... complain... thunders" -> "quiet dyke".',
          'Imagine watching headlights approach, roar past your window, and vanish.',
          'The poem follows a dramatic quiet-loud-quiet arc.'
        ],
        explanation: 'The poem mirrors an approaching-and-receding night express: stillness, thunder, stillness.'
      },
      {
        id: 'y6_poe1_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [5],
        promptText: 'Look at the final sentence: "Then hills swallow echo and ember alike". What effect does the verb "swallow" create?',
        payload: {
          options: [
            { id: 'A', label: 'It personifies the surrounding landscape as effortlessly absorbing the train’s sound and light into darkness' },
            { id: 'B', label: 'It suggests the locomotive tumbled down a ravine into underground water' },
            { id: 'C', label: 'It warns farmers about wild birds near tracks' },
            { id: 'D', label: 'It shows that fire spread across the pasture' }
          ],
          answer: 'A'
        },
        hints: [
          'When hills "swallow" both sound (echo) and light (ember), what remains?',
          'All trace of the mighty iron machine disappears cleanly inside vast quiet nature.',
          'Nature reclaims the night just as quickly as the express arrived.'
        ],
        explanation: 'Personifying hills as swallowing both noise and spark returns authority to quiet nature.'
      },
      {
        id: 'y6_poe1_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the line in stanza 3 that suggests wild countryside creatures have become so used to the night train that it no longer alarms them.',
        payload: {
          answerSentenceIndices: [4]
        },
        hints: [
          'Look at stanza 3 line 1.',
          'Even though she "thunders", how does the badger react?',
          '"waking no badger that sleeps in the grass" shows peaceful coexistence.'
        ],
        explanation: 'Thundering past without waking a sleeping badger shows rhythmic familiarity in the landscape.'
      },
      {
        id: 'y6_poe1_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [1],
        promptText: 'Find and copy the two-word colour contrast phrase in stanza 1 that captures hot furnace sparks bursting into night.',
        payload: {
          paraCue: 'Stanza 1',
          acceptedAnswers: ['molten orange', 'molten orange sparks']
        },
        hints: [
          'Read the second sentence of stanza 1.',
          'Look right before "sparks at a furious speed".',
          '"molten orange" makes the heat feel liquid and glowing.'
        ],
        explanation: '"Molten orange" vividly contrasts fiery engine heat against cold midnight pasture.'
      },
      {
        id: 'y6_poe1_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 5],
        promptText: 'What is the significance of "wet silver along the quiet dyke" in the closing line?',
        payload: {
          options: [
            { id: 'A', label: 'The fiery orange train has vanished, restoring cool moonlight and damp stillness to the countryside' },
            { id: 'B', label: 'Someone dropped coins from the mail coach into the grass' },
            { id: 'C', label: 'Steel rails melted onto the field boundary' },
            { id: 'D', label: 'Dawn broke immediately after the tunnel' }
          ],
          answer: 'A'
        },
        hints: [
          'Contrast colours: fiery "molten orange" in stanza 1 vs cool "wet silver" in stanza 3.',
          'What natural light turns damp water ditches ("dyke") silver at night?',
          'Cool moonlight replaces engine fire once the train departs.'
        ],
        explanation: 'Shifting from molten orange to wet silver signals restoration of calm night moonlight.'
      }
    ]
  }),

  // =========================================================================
  // PASSAGE 6 — Y6 POETRY: The Keeper's Lantern
  // =========================================================================
  buildPassage({
    id: 'y6_poe_lighthouse',
    yearGroup: 'year6',
    topicId: 'reading_y6_poetry',
    domain: 'poetry',
    genre: 'KS2 SATs Poetry — Reflective Ballad',
    title: "The Keeper's Lantern",
    paragraphs: [
      [
        /* 0 */ 'Two hundred limestone steps curl upward through the tower’s stone spine, where salt-bleached timbers creak below an iron stair.',
        /* 1 */ 'Each dusk the keeper trims his wick and polishes the prismatic pane, until a beam of gold slices twenty leagues of sea.'
      ],
      [
        /* 2 */ 'White squalls may batter shuttered glass and claw at slate and granite block, while Atlantic swells detonate like cannon against the reef.',
        /* 3 */ 'Yet high inside his lens-room perch, the steady pendulum ticks on, guarding distant timber hulls that steer around the foaming shoal.'
      ],
      [
        /* 4 */ 'Decades after oil lamps yielded to silver wire and switch, sailors still bless that watchful star perched above the headland’s dark edge.'
      ]
    ],
    questions: [
      {
        id: 'y6_poe2_q01',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'How many limestone steps lead up inside the lighthouse tower?',
        payload: {
          options: [
            { id: 'A', label: 'Twenty' },
            { id: 'B', label: 'Two hundred' },
            { id: 'C', label: 'Sixty' },
            { id: 'D', label: 'Forty' }
          ],
          answer: 'B'
        },
        hints: [
          'Check the very first words of stanza 1.',
          'Note that "twenty" refers to leagues of sea, not steps.',
          'Sentence 1 states "Two hundred limestone steps".'
        ],
        explanation: 'Line 1 mentions two hundred limestone steps curling upward.'
      },
      {
        id: 'y6_poe2_q02',
        tier: 1,
        objectiveId: OBJ.retrieval,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [1],
        promptText: 'Find and copy the verb in stanza 1 that shows how cleanly the keeper’s beam cuts across the dark ocean.',
        payload: {
          paraCue: 'Stanza 1',
          acceptedAnswers: ['slices']
        },
        hints: [
          'Look near the end of sentence 2 in stanza 1.',
          'Check what the "beam of gold" does to "twenty leagues of sea".',
          'It "slices" across the sea.'
        ],
        explanation: 'The verb "slices" suggests a sharp, bright corridor of light cutting through darkness.'
      },
      {
        id: 'y6_poe2_q03',
        tier: 1,
        objectiveId: OBJ.vocab,
        interactionMode: 'cloze',
        clueSentenceIndices: [2],
        promptText: 'In stanza 2, what does the word "detonate" suggest about the Atlantic waves hitting the reef?',
        payload: {
          highlightTerm: 'detonate',
          sentenceParts: ['Saying swells "detonate like cannon" means the waves ', '.'],
          options: [
            'explode violently with thunderous booms against the rocks',
            'whisper softly across calm golden sand',
            'freeze slowly into silent mirrors',
            'drift gently past the limestone steps'
          ],
          answer: 'explode violently with thunderous booms against the rocks'
        },
        hints: [
          'Notice the simile straight after: "like cannon".',
          'Think about bombs or fireworks detonating.',
          'It pictures deafening, explosive impact against rock.'
        ],
        explanation: '"Detonate" pairs with "like cannon" to convey violent, explosive sea crashes.'
      },
      {
        id: 'y6_poe2_q04',
        tier: 1,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in stanza 1 that proves the keeper worked carefully every evening so ships stayed safe.',
        payload: {
          answerSentenceIndices: [1]
        },
        hints: [
          'Look at sentence 2 of stanza 1.',
          'Notice the daily twilight habit: trimming the wick and polishing glass.',
          'Sentence 2 shows conscientious nightly maintenance.'
        ],
        explanation: 'Daily wick-trimming and glass-polishing reflect disciplined care for sailors’ safety.'
      },
      {
        id: 'y6_poe2_q05',
        tier: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [0],
        promptText: 'Why does the poet call the staircase tower the building’s "stone spine" in stanza 1?',
        payload: {
          options: [
            { id: 'A', label: 'Because like a backbone, the vertical stairway runs straight up the centre supporting the whole tower' },
            { id: 'B', label: 'Because whale skeletons were buried inside the limestone floor' },
            { id: 'C', label: 'Because the staircase bent sideways in gentle winds' },
            { id: 'D', label: 'Because sharp thorns grew along the iron rail' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare a human body’s spine (vertical column holding everything upright) with a spiral lighthouse tower.',
          'Is this metaphor about shape and strength?',
          'It casts the lighthouse almost like a tall standing sentinel with a skeletal backbone.'
        ],
        explanation: '"Stone spine" likens the central vertical tower column to a strong upright backbone.'
      },
      {
        id: 'y6_poe2_q06',
        tier: 2,
        objectiveId: OBJ.vocab,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'In stanza 3, what does "yielded to" mean in "oil lamps yielded to silver wire and switch"?',
        payload: {
          highlightTerm: 'yielded',
          options: [
            { id: 'A', label: 'Gave way to and were replaced by modern electric lighting' },
            { id: 'B', label: 'Exploded beside electric switches' },
            { id: 'C', label: 'Fought angrily against metal cables' },
            { id: 'D', label: 'Turned back into molten whale oil' }
          ],
          answer: 'A'
        },
        hints: [
          'Compare old technology ("oil lamps", trimming wicks) with newer technology ("silver wire and switch").',
          'As decades passed, oil lamps retired and electricity took over.',
          '"Yielded to" means stepped aside or gave way to.'
        ],
        explanation: '"Yielded to" marks the peaceful handover from oil flame to electric wiring.'
      },
      {
        id: 'y6_poe2_q07',
        tier: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'mcq',
        clueSentenceIndices: [4],
        promptText: 'Why did sailors call the lighthouse light a "watchful star" in stanza 3?',
        payload: {
          options: [
            { id: 'A', label: 'Because it stood high above dark waters, shining steadily as an unfailing guide' },
            { id: 'B', label: 'Because astronomers lived inside the lens-room' },
            { id: 'C', label: 'Because the lantern only worked at midday' },
            { id: 'D', label: 'Because real shooting stars kept landing on the headland' }
          ],
          answer: 'A'
        },
        hints: [
          'Historically, sailors steered at night by fixed stars in the black sky.',
          'Adding "watchful" makes it feel protective—looking out over vessels in peril.',
          'The light offers constant celestial guidance above dangerous rocks.'
        ],
        explanation: 'A "watchful star" combines navigation by starlight with caring vigilance.'
      },
      {
        id: 'y6_poe2_q08',
        tier: 2,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [2, 3],
        promptText: 'What is the main focus of stanza 2?',
        payload: {
          options: [
            { id: 'A', label: 'How modern electric switches replaced old oil lamps' },
            { id: 'B', label: 'The contrast between violent storm fury outside and calm, steady guardianship inside' },
            { id: 'C', label: 'How limestone bricks are mined from underwater reefs' },
            { id: 'D', label: 'Why keepers hated climbing two hundred steps' }
          ],
          answer: 'B'
        },
        hints: [
          'Check the opening word of line 4: "Yet...".',
          'Compare "White squalls... batter... claw... detonate" with "steady pendulum ticks on, guarding...".',
          'Stanza 2 contrasts outer chaos with unwavering indoor duty.'
        ],
        explanation: 'Stanza 2 pits raging storm forces directly against steadfast protection.'
      },
      {
        id: 'y6_poe2_q09',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.lang,
        interactionMode: 'mcq',
        clueSentenceIndices: [2],
        promptText: 'Look at "White squalls may batter shuttered glass and claw at slate and granite block" in stanza 2. Why does the poet say the storm "claws" at stone?',
        payload: {
          options: [
            { id: 'A', label: 'To cast the storm as a fierce beast scraping vainly at an unbreakable fortress' },
            { id: 'B', label: 'To prove wild gulls were scratching windows for food' },
            { id: 'C', label: 'To explain how limestone was carved by tools' },
            { id: 'D', label: 'To show that granite blocks fell easily into the waves' }
          ],
          answer: 'A'
        },
        hints: [
          'Imagine what kind of creature has sharp claws trying to break inside.',
          'Pairing "batter" and "claw" with solid "slate and granite block" builds dramatic struggle.',
          'It turns fierce gale wind into a roaring predator held back by solid stone.'
        ],
        explanation: '"Claw" animalises the gale into a ferocious predator thwarted by granite duty.'
      },
      {
        id: 'y6_poe2_q10',
        tier: 3,
        marks: 2,
        objectiveId: OBJ.inference,
        interactionMode: 'passage-evidence',
        promptText: 'Tap the sentence in stanza 2 that proves the mechanical clockwork inside remained completely calm even during the loudest waves.',
        payload: {
          answerSentenceIndices: [3]
        },
        hints: [
          'Look for the contrast sentence beginning with "Yet" in stanza 2.',
          'Spot the instrument counting calm regular time inside the lens room.',
          '"the steady pendulum ticks on, guarding distant timber hulls..."'
        ],
        explanation: 'The "steady pendulum" ticking unhurriedly inside contrasts sharply with cannon-like waves.'
      },
      {
        id: 'y6_poe2_q11',
        tier: 3,
        objectiveId: OBJ.lang,
        interactionMode: 'find-and-copy',
        clueSentenceIndices: [3],
        promptText: 'Find and copy the two-word phrase in stanza 2 naming the sunken coastal hazard that ships must avoid.',
        payload: {
          paraCue: 'Stanza 2',
          acceptedAnswers: ['foaming shoal', 'the reef']
        },
        hints: [
          'Look at the final two words of stanza 2.',
          'Shallow rocky sandbanks churn surf into white foam.',
          '"foaming shoal" names the hidden hazard beneath white water.'
        ],
        explanation: 'Steer around "foaming shoal" echoes the real peril hidden under breaking waves.'
      },
      {
        id: 'y6_poe2_q12',
        tier: 3,
        objectiveId: OBJ.summary,
        interactionMode: 'mcq',
        clueSentenceIndices: [1, 3, 4],
        promptText: 'Which overarching message best connects all three stanzas across decades of change?',
        payload: {
          options: [
            { id: 'A', label: 'Buildings made of limestone never need electrical repairs.' },
            { id: 'B', label: 'Even as technology changes from oil to wire, steadfast vigilance continues to save lives.' },
            { id: 'C', label: 'Atlantic storms are far gentler today than centuries ago.' },
            { id: 'D', label: 'Climbing lighthouse steps is good exercise for sailors.' }
          ],
          answer: 'B'
        },
        hints: [
          'Connect oil-lamp vigilance in stanza 1, storm endurance in stanza 2, and modern Gratitude in stanza 3.',
          'Only the power source changed ("oil lamps yielded to silver wire"); the protective duty stayed constant.',
          'Option B weaves all three stanzas into one timeless idea.'
        ],
        explanation: 'Technology evolved from wicks to wires, yet the beacon’s watchful protection remains constant.'
      }
    ]
  })
];
