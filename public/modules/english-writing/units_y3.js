/**
 * Year 3 KS2 English Writing Study Units: Story Settings & Paragraphs, Speech & Openers, Non-Fiction Reports.
 */

export const Y3_WRITING_UNITS = [
  // =========================================================================
  // UNIT 1 — Y3 SETTINGS, SENSES & PARAGRAPHS
  // =========================================================================
  {
    id: 'writ_unit_y3_settings',
    yearGroup: 'year3',
    topicId: 'writ_y3_settings',
    objectiveId: 'writing.year3.settings_paragraphs',
    domain: 'Narrative Craft',
    diagramKind: 'story_mountain',
    genre: 'KS2 Writing · Year 3 Narrative Craft',
    title: 'Story Mountains, Expanded Noun Phrases & Sensory Settings',
    hook: 'Compare "Tom went into a big spooky house" with "Moss-stained iron gates squeaked shut behind Tom while wet chimney ash floated across cobbles." One paints a fuzzy sticker; the second drops you straight inside the doorway!',
    takeaways: [
      'Plan smooth 5-stage stories along a clear Story Mountain (Opening -> Climax -> Resolution)',
      'Build rich expanded noun phrases cleanly without stuffing clunky adjective trains',
      'Organise stories accurately into new TiPToP paragraphs instead of one dense block'
    ],
    deepDive: [
      {
        heading: 'Planning with the Five-Stage Story Mountain',
        detail: 'Stories avoid meandering circles when planned neatly: (1) **Opening** introduces setting and hero quietly; (2) **Build-up** drops the first weird clue; (3) **Climax / Problem** peaks at dramatic obstacle/danger; (4) **Resolution** reveals brave action solving trouble; (5) **Ending** reflects how characters grew or changed.',
        example: 'Zooming straight onto a cliffhanger climax in Sentence 2 leaves zero tension left—earn the climax with gentle Build-up clues!'
      },
      {
        heading: 'Expanded Noun Phrases & Specific Verbs (Not Adjective Soup!)',
        detail: 'Adding prepositional tails **after** a noun (`the crooked bronze telescope beside the frosted pane`) shapes crystal-clear images better than dumping four messy front words (`the old rusty small silver broken telescope`). Pairing nouns with strong verbs (`ambled`, `peered`, `clattered` instead of plain `walked`/`went`) brings scenes alive.',
        example: '"An ancient leather satchel bursting with tangled maps" uses both modifier and crisp `with` phrase cleanly!'
      },
      {
        heading: 'Paragraphing Stories Safely (TiPToP Rule)',
        detail: 'Never weld an entire adventure into one wall of text! Start a fresh paragraph cleanly using **TiPToP**: shift in **Ti**me (*"Hours later..."*), shift in **P**lace (*"Deep beneath the archway..."*), new **To**pic/event, or new **P**erson speaking.',
        example: 'Skipping from kitchen breakfast straight to foggy beach cliffs deserves a crisp new paragraph break!'
      }
    ],
    didYouKnow: [
      'Real British authors often walk quiet lanes noting two vivid senses (e.g. cold damp lavender smell + distant gull cry) before typing a single chapter!',
      'Similes using `like` or `as` (`frosted hedges gleamed like white lace`) sharpen setting descriptions swiftly in just four words!'
    ],
    myths: [
      {
        myth: 'More adjectives packed before every noun automatically earn top writing marks.',
        truth: 'Cramming three or four synonyms (`tall giant huge enormous tower`) actually slows stories down—pick ONE exact vivid adjective paired with a `with / beside / under` detail!'
      },
      {
        myth: 'Good Year 3 stories MUST rush through five monster battles across three planets on two pages.',
        truth: 'Zooming deeply into ONE richly imagined setting and ONE clear problem feels vastly more gripping than ten rushed scenes!'
      }
    ],
    miniCheck: {
      question: 'Spot the BEST upgraded expanded noun phrase adding BOTH crisp pre-detail AND a post-noun prepositional clue (without bloated repetition):',
      options: [
        'The weathered oak chest with tarnished brass corners beside the window',
        'The big huge gigantic enormous large massive chest',
        'A chest sitting there.'
      ],
      correctIndex: 0,
      explanation: '"Weathered oak chest with tarnished brass corners beside the window" layers exact visual clues naturally!'
    },
    glossary: [
      { term: 'Expanded Noun Phrase', meaning: 'Noun enriched crisply by determiner, targeted adjective(s), and trailing prepositional phrase (`beside`, `with`).', example: 'A damp woolly scarf around her cold neck.' },
      { term: 'Prepositional Phrase', meaning: 'Position or time phrase adding spatial clues (`under the jetty`, `behind the yew`).', example: 'Placed after a noun, it anchors exact scene layout!' },
      { term: 'Story Mountain', meaning: 'Five-step narrative arc balancing Opening, Build-up, Climax, Resolution, and Ending.', example: 'Keeps middle build-up steady before climax peaks.' },
      { term: 'TiPToP', meaning: 'Memory check starting fresh paragraphs on **Ti**me, **P**lace, **To**pic, or **P**erson changes.', example: 'Moving outdoors into woods starts a fresh Place paragraph.' }
    ],
    paragraphs: [
      'Structuring a narrative around a five-stage Story Mountain (Opening, Build-up, Climax, Resolution, Ending) keeps pace tight and suspense building smoothly.',
      'Instead of listing cluttered synonym adjectives, expanded noun phrases work best combining ONE crisp modifier with a post-noun prepositional phrase (`the mossy stone bridge over the silver beck`).',
      'Strong specific verbs (`slithered`, `tiptoed`, `clattered`) alongside 5-sense details (smell, touch, quiet sound) immerse readers right beside characters.',
      'Applying the TiPToP paragraph rule—starting new paragraphs for shifts in Time, Place, Topic, or Person—keeps longer adventures tidy and effortless to follow.'
    ],
    keyWords: ['Story Mountain', 'expanded noun phrase', 'TiPToP', 'sensory details', 'prepositional phrase'],
    questions: [
      {
        id: 'y3_ws_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which stage sits at the HIGHEST dramatic peak of a Story Mountain?',
        payload: { options: [{ id: 'A', label: 'Opening' }, { id: 'B', label: 'Climax / Main Problem' }, { id: 'C', label: 'Resolution' }, { id: 'D', label: 'Final Ending' }], answer: 'B' },
        hints: ['Check Point 1 and the Story Mountain SVG.', 'Opening introduces smoothly, Build-up raises tension, then peak obstacle strikes!', 'Climax marks the gripping turning peak.'],
        explanation: 'Every dramatic journey peaks at the Climax before Resolution solves trouble.'
      },
      {
        id: 'y3_ws_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single acronym in point 4 reminding writers when to begin a new paragraph.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['tiptop'] },
        hints: ['Check the middle of Point 4 carefully.', 'Time, Place, Topic, Person!', '"TiPToP" keeps narrative structure clean!'],
        explanation: 'TiPToP reminds young writers immediately whenever a time jump or scene move warrants a fresh paragraph.'
      },
      {
        id: 'y3_ws_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Choose the strongest specific verb upgrading "The frightened mouse **went** into its mossy wooden burrow":',
        payload: {
          sentenceParts: ['The frightened mouse ', ' inside its mossy wooden burrow.'],
          options: ['scurried', 'walked nicely', 'was moving slowly', 'stayed completely'],
          answer: 'scurried'
        },
        hints: ['Check Point 3 on replacing dull `went` / `walked`!', 'Picture crisp quick little mouse paws darting into shelter.', '`scurried` captures tiny hurried frightened energy in ONE word!'],
        explanation: 'Targeted verbs pack motion AND mood smoothly without bloated adverbs.'
      },
      {
        id: 'y3_ws_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Spot the true **Expanded Noun Phrase** using pre-noun and post-noun detail cleanly:',
        payload: {
          options: [
            { id: 'A', label: 'A rusted iron key with jagged teeth under the mat' },
            { id: 'B', label: 'It dropped quickly' },
            { id: 'C', label: 'Very big huge large' },
            { id: 'D', label: 'Key dropped floor' }
          ],
          answer: 'A'
        },
        hints: ['Look at Point 2 (`modifier + noun + prepositional phrase`)!', 'Where is the core noun (`key`) enriched BEFORE (`rusted iron`) and AFTER (`with jagged teeth under the mat`)?', 'Option A builds a vivid cinematic close-up!'],
        explanation: 'Determiner + precise adjectives + noun + prepositional tail constructs a crisp Year 3–6 expanded noun phrase.'
      },
      {
        id: 'y3_ws_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Notice this cramped story sentence:\n"Mia ate crisp warm apple toast in her bright sunlit yellow kitchen she heard a quiet scratch against the conservatory glass two minutes later she found muddy pawprints beside the lavender." — Where MUST a new paragraph clearly break (TiPToP)?',
        payload: {
          options: [
            { id: 'A', label: 'Right before `"Two minutes later..."` (shift in Time AND moving out into the conservatory Place!)' },
            { id: 'B', label: 'Midway inside `"bright / sunlit"`' },
            { id: 'C', label: 'No breaks ever belong inside stories' },
            { id: 'D', label: 'After `"lavender"` ONLY leaving everything fused' }
          ],
          answer: 'A'
        },
        hints: ['Listen for TiPToP clues: **Ti**me (`Two minutes later...`) and **P**lace (`inside kitchen` -> `conservatory`)!', 'Note separating run-on sentences cleanly too!', 'Starting a new paragraph marks time jump + discovery cleanly.'],
        explanation: 'Time shift (`Two minutes later`) and setting shift trigger clear paragraphing.'
      },
      {
        id: 'y3_ws_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Which 2-sentence description appeals BEST to non-visual senses (Sound and Smell/Touch) inside an autumn harbour boathouse?',
        payload: {
          options: [
            { id: 'A', label: 'Salt wind rattled loose timber shutters while warm cinnamon cocoa steamed through the damp shed.' },
            { id: 'B', label: 'The shed was brown with a red square roof and two small grey windows.' },
            { id: 'C', label: 'There was wood inside a brown shed beside water.' },
            { id: 'D', label: 'Boats are yellow, orange, red, pink, green, and blue.' }
          ],
          answer: 'A'
        },
        hints: ['Look beyond visual colours ("red, square, grey")!', 'Which option lets you HEAR wind (`rattled`) and SMELL/FEEL warm spice against sea dampness (`cinnamon cocoa steamed`, `damp`)?', 'Multi-sensory writing wakes imagination vividly!'],
        explanation: 'Auditory (`rattled`) and olfactory/tactile (`cinnamon`, `damp`) details make scenes tangible.'
      },
      {
        id: 'y3_ws_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Choose a crisp SIMILE matching calm winter stillness:',
        payload: {
          sentenceParts: ['Before dawn, thick harbour mist coiled quietly around anchored wooden hulls ', '.'],
          options: [
            'like silent silver wool',
            'like noisy cheering football crowds',
            'very coldly misty greyly',
            'fast loudly booming sirens'
          ],
          answer: 'like silent silver wool'
        },
        hints: ['Similes compare using *like* or *as* while matching the gentle misty mood!', 'Wool wraps soft, damp, and hushed—mirroring silver fog!', 'Matching figurative mood prevents jarring tone clashes!'],
        explanation: 'Effective similes echo the emotional mood (`silent silver wool` matches hush and pale shimmer).'
      },
      {
        id: 'y3_ws_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Sam drafted this Build-up paragraph:\n"The dark huge scary monstrous black forest had tall high towering trees and dark dim gloomy shadows everywhere."\nHow should Sam edit it like a thoughtful author?',
        payload: {
          options: [
            { id: 'A', label: 'Trim repeated synonyms (`huge scary monstrous black` -> pick ONE sharp choice) and describe tangled branches clutching mist or snapping twigs beneath shoes' },
            { id: 'B', label: 'Add three more synonyms for "dark" (`murky jet ebony`)' },
            { id: 'C', label: 'Delete all nouns leaving only adjectives' },
            { id: 'D', label: 'Change tense from past to future randomly mid-line' }
          ],
          answer: 'A'
        },
        hints: ['Check Myth vs Truth 1: adjective overload clogs reading flow!', 'Pick ONE crisp adjective per noun + concrete physical clues (`snapping twigs`, `tangled frost`)!', 'Quality pruning tightens every story cleanly!'],
        explanation: 'Tightening bloated synonyms to crisp targeted imagery strengthens readability and suspense.'
      },
      {
        id: 'y3_ws_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare Opening A vs Opening B for a mystery story:\nOpening A: "My name is Leo and I am 8 years old. Today I woke up, ate toast, brushed my teeth cleanly, and walked toward school."\nOpening B: "Every attic key in Grandpa’s workshop hung neatly in its row—except the tarnished brass one beside the trapdoor, which hung missing."\nWhy does Opening B hook readers immediately?',
        payload: {
          options: [
            { id: 'A', label: 'B skips dull routine morning chores and drops an immediate intriguing puzzle right inside a concrete setting, sparking instant curiosity ("Who took that key?")' },
            { id: 'B', label: 'Because good stories must NEVER mention characters’ names or ages ever' },
            { id: 'C', label: 'Because toast cannot appear in British fiction' },
            { id: 'D', label: 'Because Opening A uses four prepositional phrases' }
          ],
          answer: 'A'
        },
        hints: ['Think: when opening a novel in a bookshop, do you care about routine toothbrushing—OR an unanswered question about a missing trapdoor key?!', 'Hooking curiosity quickly pulls readers straight into the Build-up!', 'Great openings plant mystery or atmosphere from Line 1!'],
        explanation: 'Opening *in the thick of an intriguing detail* sparks immediate narrative questions.'
      },
      {
        id: 'y3_ws_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why do experienced writers resist ending dramatic stories with: *"...and suddenly I woke up and realised the whole adventure was all just a dream!"*?',
        payload: {
          options: [
            { id: 'A', label: 'Resetting everything back to a dream cheapens all hard character choices and leaves readers feeling cheated after caring about the Climax' },
            { id: 'B', label: 'Because dream words break grammar rules' },
            { id: 'C', label: 'Because characters never sleep in UK fiction' },
            { id: 'D', label: 'Because endings must always introduce four brand-new problems' }
          ],
          answer: 'A'
        },
        hints: ['Think about satisfying Story Mountain endings: Hero faced Problem -> solved it through clever courage -> grew changed!', 'Real meaningful Resolutions reward readers’ emotional investment cleanly!', 'Earn genuine closure rather than magic reset buttons.'],
        explanation: 'Earned resolutions respect plot stakes and character growth instead of erasing story consequences.'
      },
      {
        id: 'y3_ws_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 2 naming what prepositional additions follow nouns like *bridge* in `the mossy stone bridge over the silver beck`.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['prepositional phrase'] },
        hints: ['Check the middle of Point 2 carefully.', 'Position words (`over`, `under`, `beside`) head up this helpful descriptive tail!', '"prepositional phrase" extends imagery neatly beyond front adjectives!'],
        explanation: 'Trailing prepositional phrases expand spatial richness gracefully.'
      },
      {
        id: 'y3_ws_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Notice how keeping a **consistent tense** anchors a story cleanly: *"Maya pushed open the mossy gate and peeks inside dark bushes. She spotted two glowing snouts."* Spot the subtle tense slip and fix it:',
        payload: {
          options: [
            { id: 'A', label: 'Change present-tense `"peeks"` cleanly into past-tense `"peered / peeked"` matching `"pushed"` and `"spotted"`' },
            { id: 'B', label: 'Change `"spotted"` into `"will spot"`' },
            { id: 'C', label: 'Remove every verb completely' },
            { id: 'D', label: 'Put inverted commas round `"gate"`' }
          ],
          answer: 'A'
        },
        hints: ['Read aloud noticing `pushed` (past), `peeks` (PRESENT?!), `spotted` (past)!', 'Verb tenses must stay aligned across narration unless dialogue inside quotes speaks in the present!', 'Proofreading verb endings catches slips effortlessly!'],
        explanation: 'Consistent past narrative tense maintains smooth immersion without jarring time shifts.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Y3 DIALOGUE PUNCTUATION & ISPACE OPENERS
  // =========================================================================
  {
    id: 'writ_unit_y3_dialogue_openers',
    yearGroup: 'year3',
    topicId: 'writ_y3_dialogue_openers',
    objectiveId: 'writing.year3.dialogue_openers',
    domain: 'Sentence Style',
    diagramKind: 'speech_sandwich',
    genre: 'KS2 Writing · Sentence Craft',
    title: 'Direct Speech Punctuation & Varied Sentence Openers (ISPACE)',
    hook: 'Tired of twenty lines all opening identically with *"Then Jack went... Then Jack saw... Jack said... Sam said..."*? Just two tools—clean Dialogue rules and ISPACE Openers—transform rhythm overnight!',
    takeaways: [
      'Master inverted commas (" "), inside punctuation & lowercase reporting clauses',
      'Upgrade repetitive "said" using expressive reporting verbs + character action',
      'Vary sentence starters smoothly using ISPACE fronted adverbials followed by commas'
    ],
    deepDive: [
      {
        heading: 'The Direct Speech Sandwich (Inverted Commas Rules)',
        detail: 'Wrap ONLY actual spoken words neatly inside inverted commas (`“...”`). Begin speech inside quotes with a Capital Letter, close with comma / `?` / `!` **STRICTLY INSIDE** the closing quotation mark (`“Wait!”`), keep reporting verbs lowercase (`whispered Sam`, EXCEPT `I` or names!), and ALWAYS jump onto a **New Line for every New Speaker**!',
        example: '“Watch the loose cobbles,” warned Theo, adjusting his woollen cap.'
      },
      {
        heading: 'Show Character Inside Dialogue ("Said" Alternatives + Action)',
        detail: 'Sometimes plain `said` hides invisibly well—YET pairing targeted alternatives (`muttered`, `urged`, `gasped`) with **physical character action** shows attitude without overacting! Compare plain `"Stop," said Maya.` vs `"Look down!" hissed Maya, pulling Theo’s sleeve back sharply.`',
        example: 'Remember: never write silly impossible verbs like *"laughed Maya"* or *"smiled Ben"*—you can’t laugh full sentences clearly; add *"Ben said, smiling"* instead!'
      },
      {
        heading: 'ISPACE Fronted Adverbials (Varying Sentence Openers)',
        detail: 'Avoid boring robot repetition (*"He ran... He jumped... He found..."*) by rotating **ISPACE** openers (and anchoring EVERY fronted adverbial cleanly with a comma right afterward!): **I**ng verb (`Peering cautiously through mist,`), **S**imile (`Like a silent heron,`), **P**reposition (`Beneath gnarled roots,`), **A**dverb (`Breathlessly,`), **C**onjunction (`Although drizzle soaked his cloak,`), **E**d verb (`Exhausted by the climb,`).',
        example: 'Notice comma rule cleanly: *"Beneath ancient rafters, tiny dust motes danced."* — comma separates fronted place detail cleanly!'
      }
    ],
    didYouKnow: [
      'Professional novelists keep dialogue clear without writing `"he shouted loudly"`—if a character shouts (`“Watch out!” yelled Omar`), adding *loudly* repeats meaning needlessly!',
      'Using **split dialogue** (`“Wait,” whispered Sam, tilting his ear, “do you hear brass bells?”`) mirrors natural pauses like real film acting!'
    ],
    myths: [
      {
        myth: 'Commas, question marks, and exclamation marks belong OUTSIDE the closing quote mark (`"Look"!, said Mia`).',
        truth: 'Always tuck closing speech punctuation (`,`, `?`, `!`) STRICTLY INSIDE BEFORE closing quotation marks (`“Look!” cried Mia.`)!'
      },
      {
        myth: 'Putting a reporting verb like `whispered` after `"Wait!"` starts with a Capital (`"Wait!" Whispered Sam.`).',
        truth: 'KEEP lowercase (`"Wait!" whispered Sam.`) because `Sam` wasn’t finished starting a new sentence—unless starting a brand-new separate sentence action cleanly!'
      }
    ],
    miniCheck: {
      question: 'Spot the ONLY 100% accurately punctuated direct-speech sentence below:',
      options: [
        '“Have you oiled the brass tide-clock yet?” asked Master Penrose.',
        '“Have you oiled the brass tide-clock yet”? Asked Master Penrose.',
        '“have you oiled the tide-clock yet,” asked Master Penrose'
      ],
      correctIndex: 0,
      explanation: 'Capital at speech start, `?` tucked INSIDE closing quotes, lowercase `asked`, and full stop cleanly ending!'
    },
    glossary: [
      { term: 'Inverted Commas', meaning: 'Speech marks (`“...”`) framing exact words spoken aloud by a character.', example: 'Also known as speech marks or quotation marks.' },
      { term: 'Reporting Clause', meaning: 'Part telling WHO spoke and HOW (`grinned Theo`, `muttered Arthur`), linked smoothly to speech.', example: 'Always keep verbs like `asked` lowercase after `!` or `?`.' },
      { term: 'Fronted Adverbial', meaning: 'Time, manner, frequency, or place phrase placed at a sentence’s front BEFORE main action—always marked off by a comma.', example: 'At midnight, two damp snouts appeared.' },
      { term: 'ISPACE', meaning: 'Writer’s starter toolkit: **I**ng, **S**imile, **P**reposition, **A**dverb, **C**onjunction, **E**d word.', example: 'Shaking off damp rain, Nadia opened her compass.' }
    ],
    paragraphs: [
      'Direct speech wraps ONLY spoken words inside inverted commas (`“...”`), opening with a capital letter and tucking commas, question marks, or exclamation marks strictly inside closing speech marks.',
      'After speech, keep common reporting verbs lowercase (`“Come quick!” shouted Priya.`), weave purposeful physical actions alongside speech, and start a brand-new line whenever a new character speaks.',
      'Fronted adverbials sit at sentence fronts to explain HOW, WHEN, or WHERE action occurs—always followed cleanly by a comma (`Carefully, Maya wiped moss away.`).',
      'Using the ISPACE opener toolkit (**I**ng, **S**imile, **P**reposition, **A**dverb, **C**onjunction, **E**d word) breaks dull repetitive "Then he..." chains across lively paragraphs.'
    ],
    keyWords: ['inverted commas', 'reporting clause', 'fronted adverbial', 'ISPACE', 'New Speaker New Line'],
    questions: [
      {
        id: 'y3_do_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Where does the comma, `?`, or `!` sit when a spoken sentence comes FIRST before `whispered Mia.`?',
        payload: {
          options: [
            { id: 'A', label: 'Strictly INSIDE right before the closing speech marks (`“Quiet,” whispered Mia.`)' },
            { id: 'B', label: 'Outside after the speech marks (`“Quiet”, whispered Mia.`)' },
            { id: 'C', label: 'Missing completely everywhere' },
            { id: 'D', label: 'Right after `Mia` before the spoken words' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and Step 2 on the Speech Sandwich SVG!', 'Look carefully at `“Hold the lantern steady,”`.', 'Always keep end-speech punctuation snug inside `”`!'],
        explanation: 'UK KS2 convention tucks `,`, `?`, or `!` inside the closing inverted commas.'
      },
      {
        id: 'y3_do_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single acronym in point 4 reminding writers of six lively sentence opener types.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['ispace'] },
        hints: ['Read Point 4 closely.', '-Ing, Simile, Preposition, Adverb, Conjunction, -Ed!', '"ISPACE" breaks repetitive pronoun starters cleanly!'],
        explanation: 'Rotating ISPACE structures ensures varied rhythm across narrative paragraphs.'
      },
      {
        id: 'y3_do_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Fix punctuation following a fronted adverbial opening:',
        payload: {
          sentenceParts: ['Beneath gnarled hazel branches', ' spotted tiny damp prints in mud.'],
          options: [', Omar', ' Omar', '; Omar', '" Omar'],
          answer: ', Omar'
        },
        hints: ['Check Point 3 carefully!', 'When a place phrase opens BEFORE the main subject (`Omar`), mark the boundary neatly!', 'A clear comma separates `"Beneath gnarled hazel branches,"`!'],
        explanation: 'Fronted adverbials always trigger a clarifying comma before the main clause.'
      },
      {
        id: 'y3_do_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which rule keeps dialogue clear when TWO different friends answer back and forth?',
        payload: {
          options: [
            { id: 'A', label: 'New Speaker, New Line—drop cleanly onto a fresh line whenever a different person starts talking' },
            { id: 'B', label: 'Squeeze both speakers’ quotes mashed side-by-side inside one crowded block' },
            { id: 'C', label: 'Never add quotation marks around the second person' },
            { id: 'D', label: 'Replace every question mark with brackets' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 and the bottom line of the Speech SVG!', 'Why do printed books indent new lines cleanly during rapid conversation?', 'New Speaker = New Line makes who speaks effortless to track!'],
        explanation: 'Line breaks visually cue reader transitions between conversational turns cleanly.'
      },
      {
        id: 'y3_do_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Identify the exact punctuation mistake in:\n`"Watch out!" Screamed cousin Theo across the harbour wall.`',
        payload: {
          options: [
            { id: 'A', label: '`Screamed` must be lowercase (`screamed`), because `"Watch out!"` + reporting clause still form one single connected speech sentence!' },
            { id: 'B', label: '`Watch` must be lowercase' },
            { id: 'C', label: 'Missing inverted commas around `across`' },
            { id: 'D', label: 'Replace `!` with a colon' }
          ],
          answer: 'A'
        },
        hints: ['Check Myth vs Truth 2 & Point 2!', 'Notice even after `!` or `?`, common reporting verbs (`screamed`, `asked`, `replied`) start LOWERCASE!', '`screamed` keeps the sentence bound cleanly to the speech!'],
        explanation: 'Reporting clauses attached after `?` or `!` remain lowercase (except proper nouns/names).'
      },
      {
        id: 'y3_do_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Match these four ISPACE openers accurately—which sentence uses an **`-ing` verb** fronted opener?',
        payload: {
          options: [
            { id: 'A', label: 'Trembling with sudden cold, Arthur gripped the hairline tweezers.' },
            { id: 'B', label: 'Under ancient slate cliffs, calm seals rested peacefully.' },
            { id: 'C', label: 'Quietly, Maya tiptoed across tiled floors.' },
            { id: 'D', label: 'Like a bright emerald ribbon, lichen wound across rocks.' }
          ],
          answer: 'A'
        },
        hints: ['Scan ONLY the opening word in each choice!', '`Under` = Preposition; `Quietly` = Adverb; `Like` = Simile!', '`Trembling...` starts cleanly with an `-ing` participle verb!'],
        explanation: '`Trembling...` exemplifies the **I** (-ing verb) starter inside ISPACE.'
      },
      {
        id: 'y3_do_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Upgrade redundant adverb clutter (`"Let’s climb quietly!" whispered Sam quietly`) like an experienced Year 3 editor:',
        payload: {
          sentenceParts: ['Because `whispered` ALREADY means quiet speech, cutting `"quietly"` leaves crisp action: ', '.'],
          options: [
            '“Let’s climb slowly,” whispered Sam, gesturing toward dark rafters.',
            '“Let’s climb!” said Sam, speaking very quietly in quiet whispers.',
            '“Let’s climb,” smiled loudly Sam.',
            'Let’s climb quietly whispered Sam.'
          ],
          answer: '“Let’s climb slowly,” whispered Sam, gesturing toward dark rafters.'
        },
        hints: ['Check Did You Know #1 and Deep Dive 2!', 'Never echo a reporting verb’s own meaning with lazy matching `-ly` adverbs (`shouted loudly` / `whispered quietly`)!', 'Replacing padded adverbs with physical gesture (`gesturing toward dark rafters`) deepens the picture!'],
        explanation: 'Trimming tautological adverbs + adding visual physical beat makes dialogue vivid.'
      },
      {
        id: 'y3_do_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Read carefully:\n`“Why,” asked Aunt Mae patiently, “did both of you leave your compass indoors?”`\nLook closely at why lowercase `did` starts the second quote slice!',
        payload: {
          options: [
            { id: 'A', label: 'It continues the exact same ongoing spoken sentence interrupted mid-way by a reporting clause (`asked Aunt Mae patiently,`), so only a comma follows the clause cleanly' },
            { id: 'B', label: 'It’s a typo—every quote part MUST start uppercase unconditionally' },
            { id: 'C', label: 'Because `did` is always lowercase even starting new paragraphs' },
            { id: 'D', label: 'Because question words never start capitals' }
          ],
          answer: 'A'
        },
        hints: ['Put the two speech halves together without the middle interruption: `"Why did both of you leave your compass indoors?"`!', 'One continuous interrupted speech sentence -> comma after `patiently,` -> lowercase `"did..."`!', 'Split dialogue acts brilliantly in dramatic writing!'],
        explanation: 'Continuing a single broken spoken sentence takes a comma after the reporting pause and lowercase continuation.'
      },
      {
        id: 'y3_do_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare:\nDraft X: `"Hello," said Tom. "Hello," said Nadia. "Where are we?" asked Tom. "In fog," said Nadia. "Look!" said Tom.`\nWhy does Draft X feel tedious despite perfect comma rules, and how can dialogue **advance plot cleanly**?',
        payload: {
          options: [
            { id: 'A', label: 'Skip idle empty greetings (`Hello/Hello`), weave physical clues/emotion inside reporting beats, and reveal danger or problem shifts directly through what characters discuss!' },
            { id: 'B', label: 'Make every speaker trade twenty `How are you? Fine thank you` polite chats before acting' },
            { id: 'C', label: 'Delete all speech marks and turn dialogue into shopping lists' },
            { id: 'D', label: 'Add capital letters onto every `said`' }
          ],
          answer: 'A'
        },
        hints: ['Check whether `"Hello / Hello"` teaches readers anything exciting!', 'Trim dull filler lines; keep speech revealing hidden worries, clues, disagreements, or action shifts!', 'Purposeful speech moves stories cleanly forward!'],
        explanation: 'Strong dialogue avoids mundane filler chit-chat, revealing personality conflict and pushing events onward.'
      },
      {
        id: 'y3_do_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Check this carefully written `-ing` ISPACE opener:\n`“Barking excitedly across muddy cobbles, Sam tossed his stick to the puppy.”`\nWAIT A MINUTE!! Read that literally—WHO was *"barking excitedly"* according to the grammar here?!',
        payload: {
          options: [
            { id: 'A', label: 'Grammar bug ("dangling modifier"): Sam is the subject right after the comma, making it sound as if SAM barked excitedly instead of the puppy!' },
            { id: 'B', label: 'Nothing is wrong—Sam’s voice echoed like waves' },
            { id: 'C', label: 'Missing semicolon before `cobbles`' },
            { id: 'D', label: 'Because `muddy` needs an exclamation mark' }
          ],
          answer: 'A'
        },
        hints: ['READ LITERALLY WHO SITS IMMEDIATELY AFTER THE COMMA!!', 'An `-ing` opener MUST describe the subject sitting right beside the comma (`..., the puppy leapt for Sam’s stick.`)!', 'Fixing dangling modifiers is a superpower even grown-up editors praise!'],
        explanation: 'The noun following an opening `-ing` clause must match the performer (`Barking..., the puppy...`).'
      },
      {
        id: 'y3_do_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the exact punctuation mark required immediately after a fronted adverbial opening in point 3.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['comma', 'a comma'] },
        hints: ['Read Point 3 closely.', 'Check what sits right after `Carefully` inside the bracketed example.', 'A crisp `comma` marks where fronted opener ends and main clause starts!'],
        explanation: 'Fronted adverbials consistently pair with commas cleanly separating lead-ins from main clauses.'
      },
      {
        id: 'y3_do_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Why does rotating sentence LENGTH and ISPACE openers—e.g. pairing a sweeping **Conjunction** opener with a crisp 3-word shock sentence—work far better than repeating `-ing` openers on five straight lines (`Running..., Looking..., Gasping..., Shouting..., Jumping...`)?',
        payload: {
          options: [
            { id: 'A', label: 'Using ANY single pattern five times straight turns stale; real craftsmanship mixes varied ISPACE starts, standard Subject starts, and short dramatic punches!' },
            { id: 'B', label: 'Because English bans writing `-ing` words twice in one chapter' },
            { id: 'C', label: 'Because short sentences must always use inverted commas' },
            { id: 'D', label: 'Because readers count words strictly every page' }
          ],
          answer: 'A'
        },
        hints: ['Over-using fronted openers on EVERY sentence sounds just as mechanical as writing `"Then... Then... Then..."`!', 'Musical contrast—mixing natural Subject openings with occasional crisp ISPACE shifts—gives authentic voice!', 'Variety and deliberate rhythm make prose flow effortlessly!'],
        explanation: 'Balanced structural variety avoids robotic repetition—matching rhythm to dramatic pace.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Y3 NON-CHRONOLOGICAL REPORTS & INSTRUCTIONS
  // =========================================================================
  {
    id: 'writ_unit_y3_nonfiction',
    yearGroup: 'year3',
    topicId: 'writ_y3_nonfiction',
    objectiveId: 'writing.year3.nonfiction_reports',
    domain: 'Non-Fiction Structure',
    diagramKind: 'nonfiction_report',
    genre: 'KS2 Writing · Non-Fiction Structure',
    title: 'Clear Non-Chronological Reports, Instructions & Factual Signposting',
    hook: 'Imagine opening a wild-owl encyclopaedia where diet, flying wings, habitat, and weird jokes all scramble together without titles or headings—how long would a reader take before closing it fast?!',
    takeaways: [
      'Organise reports cleanly around bold Headings, Introductions & Topic Sentences',
      'Keep non-chronological reports general/present tense vs step-by-step Instructions',
      'Use crisp imperative bossy verbs and numbered sequences for unambiguous instructions'
    ],
    deepDive: [
      {
        heading: 'Anatomy of a Clear Non-Chronological Report',
        detail: 'Reports don’t follow story time order ("Then at 9:00...")—instead they sort **facts cleanly by topic theme**! Start with a catchy **Main Title** + brief **General Introduction** explaining *who/what* the topic is (never start `"This report is about..."`—write crisp facts right away!), followed by distinct **Sub-headings** (e.g. *Appearance*, *Diet & Hunting*, *Conservation*), labelled diagrams, and *"Did You Know?"* fact boxes.',
        example: 'Present tense + general plurals (`Barn owls hunt...`, `Roman engineers used...` for history) keep tone clear and authoritative!'
      },
      {
        heading: 'Topic Sentences & Factual Precision',
        detail: 'Begin every sub-headed paragraph cleanly with a crisp **Topic Sentence** flagging what all sentences inside that paragraph share (`A barn owl’s curved facial disc acts like a natural radar dish.`). Keep opinions out unless clearly framed (`Conservationists warn...`), swapping vague claims (*"lots of mice"*) for exact evidence (*"small field voles"*).',
        example: 'Never sneak chatty feelings (`"I think hedgehogs are super cute!!"`!) into factual wildlife reports!'
      },
      {
        heading: 'Writing Unbeatable Instructions & Recipes',
        detail: 'Unlike timeless reports, **Instructions MUST be strictly chronological**! List an exact *"What You Need"* kit box first, number sequential steps clearly (`1, 2, 3`), open cleanly with crisp **time adverbials** (`Next,`) or **imperative ("bossy") verbs** (`Slice`, `Fold`, `Tighten`, `Mix`), and add clear precision adverbs (`smoothly`, `slowly`, `for two minutes`) so any reader succeeds first try!',
        example: 'Compare vague `"Do the wool tight"` with precise `"4. Wrap damp wool snugly twice round wooden skewers."`!'
      }
    ],
    didYouKnow: [
      'Journalists call clear summary headings and fact boxes **"scannable layout"**—letting hurried readers jump straight to *Diet* or *Habitats* in one glance!',
      'Using bold **glossary words** (`xylem`, `hypocaust`) teaches technical subject mastery without stopping the main flow.'
    ],
    myths: [
      {
        myth: 'Non-fiction reports should always start `"Hello readers! Today I am going to tell you all about frogs..."`.',
        truth: 'Strong formal KS2 reports drop conversational greetings cleanly and launch straight with engaging factual hooks (`Found across mossy UK ponds and meadows, common frogs are agile amphibians...`)!'
      },
      {
        myth: 'Putting numbered steps `1, 2, 3` inside a factual animal report makes it better.',
        truth: 'Numbered steps fit **Instructions** or timelines; *Non-chronological* reports work smoothly in ANY sub-heading order (`Habitat` before `Appearance` or vice versa)!'
      }
    ],
    miniCheck: {
      question: 'Which opening line suits an authoritative Year 3 Non-Chronological Report on *Volcanoes* BEST?',
      options: [
        'Hi friends, I will write five cool facts about magma explosions for my homework today!',
        'Rising through cracked tectonic plates deep beneath Earth’s crust, active volcanoes shape dramatic landscapes worldwide.',
        'First get three pencils, next cut out orange cardboard triangles.'
      ],
      correctIndex: 1,
      explanation: 'Dropping `"Hi friends"` and starting directly with general present-tense subject clarity establishes crisp non-fiction authority!'
    },
    glossary: [
      { term: 'Non-chronological Report', meaning: 'Factual text grouped by logical topic sub-headings rather than strict clock/story time order.', example: 'A wildlife leaflet grouped into Appearance, Diet, and Nesting.' },
      { term: 'Topic Sentence', meaning: 'Clear opening sentence introducing the main idea shared by all details in that paragraph.', example: 'Guides readers smoothly as they skim sections.' },
      { term: 'Imperative Verb', meaning: 'Command or "bossy" verb instructing an action cleanly in instructions (`Stir`, `Pour`, `Press`, `Check`).', example: 'Open instructional steps directly with imperative action words.' },
      { term: 'Sub-heading', meaning: 'Focused mini-title labelling an individual topic paragraph cleanly for rapid scanning.', example: '*Why Are Barn Owls Endangered?*' }
    ],
    paragraphs: [
      'A non-chronological report organises facts cleanly by theme rather than story order—using a bold Title, concise General Introduction, distinct question or noun Sub-headings, and helpful fact boxes.',
      'Opening paragraphs directly with third-person general facts (`Barn owls inhabit...` rather than chatty `"I am going to write about..."`) builds clear factual authority alongside technical vocabulary.',
      'Each paragraph inside a report starts with a crisp Topic Sentence keeping grouped details neatly aligned rather than leaking random diet notes inside appearance sections.',
      'By contrast, procedural Instructions follow strict chronological sequence: equipment checklist first, numbered ordered steps opening with exact imperative verbs (`Cut`, `Fold`, `Stir`) and careful safety warnings.'
    ],
    keyWords: ['non-chronological', 'sub-headings', 'topic sentence', 'imperative verbs', 'instructions'],
    questions: [
      {
        id: 'y3_nf_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Why is an animal wildlife leaflet called a **non-chronological** report?',
        payload: {
          options: [
            { id: 'A', label: 'Because information sits cleanly under themed sub-headings (Diet, Habitat, Features) rather than needing strict morning-to-night time order' },
            { id: 'B', label: 'Because all dates and numbers are illegal in non-fiction' },
            { id: 'C', label: 'Because it ends with "Once upon a time"' },
            { id: 'D', label: 'Because only fictional dragons appear inside' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and the Report SVG!', 'Non- (not) + chrono (time) = organised by TOPIC instead of clock sequence!', 'Readers can read *Habitat* before *Diet* effortlessly!'],
        explanation: 'Thematic sub-headings let non-chronological reports group facts cleanly without time progression.'
      },
      {
        id: 'y3_nf_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 4 naming direct action verbs like `Cut`, `Fold`, and `Stir` used in instructions.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['imperative verbs'] },
        hints: ['Look near the end of Point 4 carefully.', 'Also known in primary classrooms as "bossy verbs"!', '"imperative verbs" issue crisp unambiguous step commands.'],
        explanation: 'Imperative verbs start instructional steps decisively with zero guesswork.'
      },
      {
        id: 'y3_nf_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Organise an unruly fact paragraph cleanly:',
        payload: {
          sentenceParts: ['Opening each non-fiction paragraph with a clear ', ' tells scanning readers exactly what theme every detail inside covers.'],
          options: ['topic sentence', 'direct speech quote', 'rhyme stanza', 'personal diary greeting'],
          answer: 'topic sentence'
        },
        hints: ['Check Point 3 carefully!', 'Sentence #1 sets the paragraph’s focus cleanly.', 'A clear Topic Sentence acts like a helpful signpost!'],
        explanation: 'Topic sentences lock paragraph unity so diet details never stray inside habitat sections.'
      },
      {
        id: 'y3_nf_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Look at this non-fiction paragraph:\n**Hunting Skills**\nBarn owls rely on uneven ear openings to pinpoint squeaks in darkness. Soft feather fringes muffle wing noise. I really think owls are adorable pets and my grandma saw one once on Tuesday!! They swallow whole field voles cleanly.\nSpot which stray sentence breaks the factual non-fiction style:',
        payload: {
          options: [
            { id: 'A', label: '"I really think owls are adorable pets and my grandma saw one once on Tuesday!!" (chatty personal anecdote with `!!` clashes with formal factual style)' },
            { id: 'B', label: '"Barn owls rely on uneven ear openings to pinpoint squeaks in darkness."' },
            { id: 'C', label: '"Soft feather fringes muffle wing noise."' },
            { id: 'D', label: '"They swallow whole field voles cleanly."' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 and Deep Dive 2!', 'Notice first-person chatty opinion (`I think adorable!!`) invading third-person neutral wildlife tone.', 'Editing removes off-register diary chat!'],
        explanation: 'Removing personal opinion and exclamation marks preserves objective non-fiction authority.'
      },
      {
        id: 'y3_nf_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Which set of three sub-headings creates the clearest, most engaging layout for a Year 3 Report on **Roman Soldiers**?',
        payload: {
          options: [
            { id: 'A', label: '*Armour & Weapons*, *Daily Life in the Fort*, *Battle Tactics (`The Tortoise`)*' },
            { id: 'B', label: '*Part 1*, *Part 2*, *Other Random Things*' },
            { id: 'C', label: '*Monday Breakfast*, *Tuesday Lunch*, *Wednesday Afternoon*' },
            { id: 'D', label: '*Why I Like Shields*, *My Holiday in Rome*, *The End*' }
          ],
          answer: 'A'
        },
        hints: ['Avoid vague meaningless labels like *Part 1* or *Random Stuff*!', 'Informative descriptive sub-headings tell readers instantly what lies inside.', 'Option A organises clearly into equipment, lifestyle, and tactics!'],
        explanation: 'Specific thematic sub-headings make non-fiction intuitive and quick to scan.'
      },
      {
        id: 'y3_nf_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Read these two recipe steps:\nStep A: `Put some chocolate in the bowl till hot.`\nStep B: `3. Carefully pour 150 ml warm water into the glass bowl and stir gently for two minutes until smooth.`\nWhy is Step B vastly superior instruction writing?',
        payload: {
          options: [
            { id: 'A', label: 'Numbered order + imperative verbs (`pour`, `stir`) + exact quantity (`150 ml`), manner (`gently`), and clear finishing target (`until smooth`) prevent mistakes' },
            { id: 'B', label: 'Because Step B includes rhymes and fairy adjectives' },
            { id: 'C', label: 'Because Step A uses too many metric numbers' },
            { id: 'D', label: 'Because recipes should never explain how long to stir' }
          ],
          answer: 'A'
        },
        hints: ['Check Deep Dive 3 on beating vague guesswork!', 'Quantities, adverbs (`gently`), and time/finish criteria (`two minutes until smooth`) guarantee everyone succeeds.', 'Exact clarity marks top instructional craft!'],
        explanation: 'Measurements, imperative verbs, manner adverbs, and end-states eliminate reader confusion.'
      },
      {
        id: 'y3_nf_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Choose the right **verb tense** for writing a report about **Modern Hedgehogs** vs **Roman Soldiers**:',
        payload: {
          sentenceParts: ['Facts true right now about wild hedgehogs stay in general ', ', whereas reports on vanished Roman legions use past tense.'],
          options: ['present tense (`hedgehogs hibernate...`)', 'imperative command (`Hibernate now!`)', 'future wish (`might eat later`)', 'inverted quotes'],
          answer: 'present tense (`hedgehogs hibernate...`)'
        },
        hints: ['Check Deep Dive 1!', 'Do hedgehogs STILL hibernate every British winter today? Yes -> general present tense!', 'Do Roman legions march today? No -> past tense (`marched`)!'],
        explanation: 'Living phenomena use timeless present tense; finished history uses past tense.'
      },
      {
        id: 'y3_nf_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Notice a writer putting ALL equipment items ONLY halfway down Step 5: `"5. Now grab a wooden ruler, scissors, and string to tie your kite!"` Why do crisp instructions list an `"Equipment / What You Need"` bullet checklist right at the very TOP before Step 1?',
        payload: {
          options: [
            { id: 'A', label: 'So readers gather every tool safely BEFORE starting messy steps halfway through—avoiding ruined dough or searching mid-glue!' },
            { id: 'B', label: 'Because paper prints heavier bullets strictly on line 1' },
            { id: 'C', label: 'Because instructions must always avoid bullet marks' },
            { id: 'D', label: 'To make the page look longer without explaining steps' }
          ],
          answer: 'A'
        },
        hints: ['Imagine having sticky melted glue or egg batter all over your hands only to read on Step 5: `"First get a muffin tin"`!!', 'Prep checklists upfront set users up for smooth success!', 'User-centred layout reflects real thoughtful writing!'],
        explanation: 'Upfront equipment lists prevent messy surprises midway through sequential procedures.'
      },
      {
        id: 'y3_nf_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare two ways to explain technical terms inside a KS2 Earth Science report:\nWay 1: `"Water travels up xylem."`\nWay 2: `"Water climbs narrow stem vessels called **xylem**—which act like tiny wooden drinking straws pulling drops toward leaves."`\nWhy does Way 2 teach readers dramatically better?',
        payload: {
          options: [
            { id: 'A', label: 'Way 2 introduces the exact scientific word cleanly paired with an immediate everyday comparison (*like drinking straws*) so readers understand instead of getting stuck!' },
            { id: 'B', label: 'Because Way 1 illegally uses too many words' },
            { id: 'C', label: 'Because comparisons belong exclusively inside poetry' },
            { id: 'D', label: 'Because technical vocabulary shouldn’t appear until university' }
          ],
          answer: 'A'
        },
        hints: ['Good explanation writing builds **scaffolds** (`called X`, bracketed cues, everyday comparisons)!', 'You keep high-value technical precision (`xylem`) while unlocking its meaning smoothly for a Year 3 peer!', 'Clarifying technical words in context shows true audience awareness!'],
        explanation: 'Embedding accessible analogies alongside domain vocabulary keeps explanatory prose clear and authoritative.'
      },
      {
        id: 'y3_nf_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Examine these two introductory sentences for a booklet on **Electricity Safety**:\nA: `"Electricity is cool and scary sometimes!! Don’t stick forks in sockets please ok?"`\nB: `"Mains electricity powers lights and ovens across every modern home—yet careless contact carries lethal danger unless strict rules protect you."`\nWhat shifts between A and B?',
        payload: {
          options: [
            { id: 'A', label: 'B swaps casual exclamation chatter (`cool`, `ok?`) for calm serious factual authority, fitting the safety purpose and audience!' },
            { id: 'B', label: 'A sounds far more formal and scientific' },
            { id: 'C', label: 'B changes from instructions into a fictional myth' },
            { id: 'D', label: 'Both maintain identical chatty slang' }
          ],
          answer: 'A'
        },
        hints: ['Notice Audience & Purpose! Should a warning booklet sound like a casual text message or trustworthy advice?', 'Calm serious verbs (`powers`, `carries lethal danger`) command real respect without shouting `!!`!', 'Selecting tone deliberately marks mature control!'],
        explanation: 'Register matches purpose cleanly: serious advisory guides call for precise calm authority.'
      },
      {
        id: 'y3_nf_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 2 naming what style tone results when skipping `"I am going to write about"` and sticking to objective third-person facts.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['factual authority', 'clear factual authority'] },
        hints: ['Check the middle of Point 2.', 'Dropping casual `I / me / you` creates credible non-fiction presence!', '"factual authority" earns readers’ immediate trust.'],
        explanation: 'Objective third-person phrasing builds factual authority across informational writing.'
      },
      {
        id: 'y3_nf_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Suppose you write a persuasive poster *AND* an objective encyclopedia article on **Barn Owls**. How MUST the **persuasive poster** write differently from the encyclopedia?',
        payload: {
          options: [
            { id: 'A', label: 'Persuasion speaks directly to readers (`Help protect...`, rhetorical questions, strong urges) backing calls-to-action with facts, whereas encyclopaedias stay neutral third-person!' },
            { id: 'B', label: 'Persuasive posters ban all real bird names or conservation numbers' },
            { id: 'C', label: 'Encyclopaedias always plead `"Please buy owl boxes NOW!!"`' },
            { id: 'D', label: 'Both genres require identical 1-word notes without difference' }
          ],
          answer: 'A'
        },
        hints: ['Compare PURPOSE cleanly: Inform neutrally (`Encyclopaedia`) vs Move audience to ACT (`Persuasive Appeal`)!', 'Direct address (`you`), memorable slogans, and urgent calls-to-action shine inside persuasive appeals!', 'Matching language devices cleanly to **purpose and audience** sits at the heart of KS2 writing!'],
        explanation: 'Audience and purpose govern tone, direct address, and rhetorical devices across text types.'
      }
    ]
  }
];
