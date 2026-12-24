/**
 * Year 6 KS2 English Writing Study Units (Aligned to DfE TAF Expected & Greater Depth Standards):
 * Atmosphere & Show-Don't-Tell, Cohesion & Register Control, Greater-Depth Punctuation & Editing.
 */

export const Y6_WRITING_UNITS = [
  // =========================================================================
  // UNIT 4 — Y6 ATMOSPHERE, SHOW-DON'T-TELL & ACTION DIALOGUE
  // =========================================================================
  {
    id: 'writ_unit_y6_atmosphere',
    yearGroup: 'year6',
    topicId: 'writ_y6_atmosphere',
    objectiveId: 'writing.year6.atmosphere_show',
    domain: 'Narrative Tension',
    diagramKind: 'show_dont_tell',
    genre: 'KS2 Writing · Year 6 TAF Narrative',
    title: 'Atmosphere, "Show, Don’t Tell", Pacing & Plot-Advancing Dialogue',
    hook: 'Why do certain eerie paragraphs set the hairs on your neck prickling before a single monster ever steps out—while others listing ten loud ghosts feel dull as dry toast? The secret is controlled **atmosphere** and **restraint**!',
    takeaways: [
      'Show character tension physically through micro-actions rather than naming bland emotions',
      'Control sentence pacing: contrast flowing ominous build-ups with razor-sharp short sentences',
      'Integrate purposeful speech that conveys character voice AND pushes the plot onward'
    ],
    deepDive: [
      {
        heading: 'Show, Don’t Tell (Zooming Onto Clues Instead of Labels)',
        detail: 'DfE Year 6 Expected & Greater Depth standards expect writers to convey atmosphere and emotion cleanly through **behaviour, micro-details, and pathetic fallacy** (weather mirroring mood): *"Master Penrose’s rheumatism-stiffened knuckles refused to grip..."* reveals age, pride, and helplessness far deeper than writing *"Penrose felt very old and sad."*!',
        example: 'See our Show-Don’t-Tell SVG: whitened knuckles + groaning icy hinges make terror tangible!'
      },
      {
        heading: 'Manipulating Sentence Rhythm & Pacing',
        detail: 'Long complex multi-clause sentences slow reading smoothly like creeping fog winding along quiet alleys—building expectation cleanly until a **short 3–5 word sentence** hits like lightning (*"The handle turned alone."*). Fragmented tension lines earn shock precisely because longer sentences set them up first!',
        example: 'Notice rhythmic balance too: repeating triples (`no lamp, no step, no breath`) creates breathless suspense!'
      },
      {
        heading: 'Integrating Dialogue That Advances Action AND Character',
        detail: 'Notice KS2 TAF asks specifically for dialogue **conveying character AND advancing plot**—NOT pointless greeting loops! Match diction to who speaks (formal clipped captain vs stammering nervous apprentice), tuck action beats cleanly inside speech tags, and expose fresh urgency or secret motive cleanly inside lines spoken aloud.',
        example: '`“We can’t wait for dawn,” snapped Nadia, folding her sodden compass map tight.` conveys urgency, leadership, AND decision in one breath!'
      }
    ],
    didYouKnow: [
      'Charles Dickens named fog as a living gloomy creature stalking London lanes (`"Fog everywhere. Fog up the river..."`)—creating instant atmospheric **pathetic fallacy**!',
      'Notice cutting weak words like *suddenly*, *started to*, and *was feeling* straight away tightens prose punch like an electric shock.'
    ],
    myths: [
      {
        myth: 'Year 6 Greater Depth prose means using the longest thesaurus words inside every single sentence.',
        truth: 'Forced over-elaborate thesaurus padding (*"the cerulean celestial orb beamed down"* instead of clear sky prose) sounds artificial—precision, restraint, and authentic mood beat purple clutter every time!'
      },
      {
        myth: 'Putting long exclamation marks (`!!!`) everywhere makes suspense scarier.',
        truth: 'Overusing `!` quickly exhausts dramatic effect—quiet understatement (`Arthur swallowed hard.`) cuts far sharper!'
      }
    ],
    miniCheck: {
      question: 'Which sentence **advances action AND shows character tension** cleanly (DfE Year 6 TAF style)?',
      options: [
        '“Stop talking and pass the wrench now!” hissed Elena, eyeing the rising black water along the engine hull.',
        '“Hi Tim, how was your morning?” smiled Elena politely inside the sinking boat.',
        'Elena felt super scared and anxious inside because water rose quickly everywhere.'
      ],
      correctIndex: 0,
      explanation: 'Urgent command + `hissed` + eyeing rising floodwater captures leadership panic AND drives plot danger forward simultaneously!'
    },
    glossary: [
      { term: 'Pathetic Fallacy', meaning: 'Mirroring human emotional mood through weather, light, or landscape details (`shivering fog`, `welcoming amber hearth`).', example: 'Slanting grey rain mirrors bleak isolation cleanly.' },
      { term: 'Show, Don’t Tell', meaning: 'Revealing inner mood via visible facial/physical clues, choices, and sensations rather than stating label words.', example: 'Clenched jaws + glancing at clocks instead of "worried".' },
      { term: 'Pacing', meaning: 'Speed and rhythm controlled deliberately via sentence length, pauses, and dialogue breaks.', example: 'Slow multi-clause crawl -> abrupt 4-word jolt!' },
      { term: 'Action Beat', meaning: 'Small vivid movement woven beside dialogue instead of bare `he said` (`tugging his damp collar tight`).', example: 'Shows personality physically while tagging speaker cleanly.' }
    ],
    paragraphs: [
      'Meeting KS2 Expected and Greater Depth standards requires revealing character emotion cleanly via physical body clues, hesitant gestures, and pathetic fallacy rather than simply labelling emotions ("felt scared").',
      'Deliberate sentence pacing slows tension gradually with winding multi-clause builds before shattering stillness with a razor-short punchy shock sentence (`Then the key turned itself.`).',
      'Authentic dialogue earns its ink when it BOTH voices distinct character personality (diction, interruptions, tone) AND pushes events or reveals new danger forward cleanly.',
      'Editing out bloated thesaurus padding and empty filler tags ("suddenly", "was very...") leaves evocative atmospheric prose anchored by crisp, deliberate verbs.'
    ],
    keyWords: ['Show, Don’t Tell', 'pathetic fallacy', 'pacing', 'action beat', 'tension'],
    questions: [
      {
        id: 'y6_at_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'What writing technique uses weather, mist, darkness, or light (`"angry slate clouds hammered the pier"`) to echo character emotion?',
        payload: { options: [{ id: 'A', label: 'Pathetic fallacy' }, { id: 'B', label: 'Imperative instruction' }, { id: 'C', label: 'Passive reporting clause' }, { id: 'D', label: 'Non-chronological heading' }], answer: 'A' },
        hints: ['Check Point 1 and the Glossary.', 'Think of Charles Dickens’ London fog setting bleak despair.', 'Pathetic fallacy blends external weather with internal human mood!'],
        explanation: 'Matching weather mood cleanly to character tension builds immersive atmosphere.'
      },
      {
        id: 'y6_at_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 2 referring to deliberately controlling narrative speed and rhythm via sentence lengths.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['pacing', 'sentence pacing'] },
        hints: ['Check the opening words of Point 2.', 'Slow long creep -> sudden crisp three-word shock!', '"pacing" keeps suspense taut rather than monotonous.'],
        explanation: 'Controlled sentence length modulation sets fast urgency or eerie lingering suspense.'
      },
      {
        id: 'y6_at_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Upgrade `"Omar was secretly feeling guilty"` via Show, Don’t Tell:',
        payload: {
          sentenceParts: ['Instead of stating "guilty" directly, write: ', '.'],
          options: [
            'Staring intently at his mud-stained laces, Omar shoved both trembling hands deep inside his coat pockets.',
            'Omar felt very, awfully guilty about breaking that porcelain vase.',
            'Guiltiness was inside Omar’s tummy strongly.',
            'He walked calmly while feeling guilty.'
          ],
          answer: 'Staring intently at his mud-stained laces, Omar shoved both trembling hands deep inside his coat pockets.'
        },
        hints: ['Notice avoiding eye contact + hiding mud-guilty hands physically conveys shame without telling!', 'Does `"guilty"` appear once in Option 1? No—you *deduce* it instantly cleanly!', 'Physical behaviour invites active inference!'],
        explanation: 'Averted gaze and fidgeting hands paint palpable guilt clearly.'
      },
      {
        id: 'y6_at_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Why do experienced Year 6 editors cut `"Suddenly,"` before dramatic shocks whenever possible?',
        payload: {
          options: [
            { id: 'A', label: 'Saying "Suddenly" actually warns readers a shock is coming—leaving room calm then hitting straight with sharp action feels WAY faster (`Glass shattered behind them.`)' },
            { id: 'B', label: 'Because `Suddenly` isn’t allowed under spelling lists' },
            { id: 'C', label: 'Because adverbs never start fronted sentences' },
            { id: 'D', label: 'Because shock verbs must stay passive' }
          ],
          answer: 'A'
        },
        hints: ['Compare `"Suddenly, glass smashed!"` vs bare `"Glass shattered."`!', 'When a word delays a surprise by telling you *"Here comes a surprise!"*, dropping it sharpens real surprise!', 'Direct sudden action beats announcing it!'],
        explanation: 'Eliminating empty announcements like "suddenly" gives shocks immediate visceral punch.'
      },
      {
        id: 'y6_at_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Look at this Year 6 dialogue snippet:\n`“Step back from that trapdoor!” barked Captain Maeve, drawing a rusted pistol. “My crew didn’t row ten freezing leagues for nothing.”`\nHow does this meet **BOTH** DfE Year 6 TAF criteria for speech cleanly?',
        payload: {
          options: [
            { id: 'A', label: 'It reveals Maeve’s commanding ruthless personality AND advances conflict/stakes cleanly through both line and physical action beat' },
            { id: 'B', label: 'It pauses the battle for gentle morning weather small talk' },
            { id: 'C', label: 'It repeats `"said Maeve quietly"` four times' },
            { id: 'D', label: 'It strips all inverted commas leaving prose vague' }
          ],
          answer: 'A'
        },
        hints: ['Notice how speech reveals **character** (decisive commanding voice) AND pushes **plot tension** (`trapdoor` confrontation + crew stakes)!', 'Dialogue isn’t empty decoration—it changes scene dynamics!', 'Option A captures both criteria cleanly!'],
        explanation: 'Effective KS2 dialogue builds personality contrast while propelling plot stakes.'
      },
      {
        id: 'y6_at_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Evaluate sentence length contrast across these two passages:\nA: `Rain dripped slowly down crooked slate gutters while shadows stretched beside dark docks. Behind them something creaked. Cold sweat prickled.`\nB: `Rain dripped down gutters. Shadows stretched beside docks. Something creaked behind them. Sweat prickled on cold necks.`\nWhy creates Passage A superior suspense?',
        payload: {
          options: [
            { id: 'A', label: 'Passage A contrasts a smooth winding atmospheric opener against terse sudden jolts, whereas Passage B turns breathless and repetitive from uniform choppy 4-word lines' },
            { id: 'B', label: 'Passage A uses purely one-syllable words everywhere' },
            { id: 'C', label: 'Passage B actually shows better rhythmic variation' },
            { id: 'D', label: 'Passage A avoids any sensory setting nouns' }
          ],
          answer: 'A'
        },
        hints: ['Read BOTH aloud slowly listening like music!', 'If EVERY sentence is short, none of them feels shockingly sudden anymore!', 'Contrast makes short punches land hard!'],
        explanation: 'Short sharp fragments owe their impact to longer melodic framing preceding them.'
      },
      {
        id: 'y6_at_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Spot **purple-prose clutter**—upgrading overcooked `"Her orb-like sapphire eyes glistened silently under ebony luminous locks like twinkling diamonds in a midnight void"` cleanly into authentic natural description:',
        payload: {
          sentenceParts: ['Keeping imagery focused and natural avoids clunky over-written synonyms, sharpening cleanly into ', '.'],
          options: [
            'Her blue eyes widened beneath wet dark fringe, catching moonlight.',
            'Her azure cerulean crystalline ocean globes sparkled wondrously magnificently.',
            'Eyes were blue and wet dark hair happened.',
            'She looked sad with big bright sparkling blue eyeballs.'
          ],
          answer: 'Her blue eyes widened beneath wet dark fringe, catching moonlight.'
        },
        hints: ['Remember Myth #1! Real elegance prefers natural clear beauty over strained thesaurus gymnastics ("azure cerulean ocean globes")!', '"widened beneath wet dark fringe, catching moonlight" feels sharp, cinematic, and human!', 'Precision > overstuffed decoration!'],
        explanation: 'Authentic Greater Depth favours vivid restraint above unnatural thesaurus padding.'
      },
      {
        id: 'y6_at_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Notice how **contrast** highlights mood cleanly: opening a tense cliff rescue scene inside a warm glowing kitchen where cocoa steams *before* stepping outside into freezing fog! Why do authors frame gentle warmth before horror or hardship?',
        payload: {
          options: [
            { id: 'A', label: 'Contrast heightens what characters risk losing—warm shelter makes outdoor frost feel twice as bitter and urgent' },
            { id: 'B', label: 'Because every kitchen must boil cocoa before Year 6 scenes' },
            { id: 'C', label: 'Because cold settings cannot exist on their own without recipes' },
            { id: 'D', label: 'To confuse readers about whether scenes sit in July' }
          ],
          answer: 'A'
        },
        hints: ['Recall Sam leaving warm lamp-lit rooms OR Mia stepping out from cosy kitchens!', 'Juxtaposing warmth vs sudden cold danger deepens emotional stakes!', 'Bright-to-dark shift pulls readers along!'],
        explanation: 'Tonal contrast throws peril and comfort into sharper emotional relief.'
      },
      {
        id: 'y6_at_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Read carefully:\n`“I—I wasn’t planning to—never mind,” muttered Leo, crushing his torn map into his palm.`\nNotice the **em-dash interruptions (`—`)** inside Leo’s speech! What sophisticated craft effect do dashes create here?',
        payload: {
          options: [
            { id: 'A', label: 'Hesitant broken stammers and aborted thoughts let readers hear real spoken vulnerability, insecurity, and concealed guilt naturally' },
            { id: 'B', label: 'They signal missing dictionary spellings accidentally forgotten by Leo' },
            { id: 'C', label: 'They turn direct speech into formal science bullet lists' },
            { id: 'D', label: 'They prove Leo speaks fast confident poetry' }
          ],
          answer: 'A'
        },
        hints: ['Say `"I—I wasn’t planning to—never mind"` softly aloud catching your breath!', 'Do real humans speak in neat unbroken textbook essays when hiding secrets or terrified? No—sentences fracture!', 'Controlling speech rhythm reveals inner truth beyond literal words!'],
        explanation: 'Broken dashes simulate authentic conversational hesitancy, stammering, or sudden self-censorship.'
      },
      {
        id: 'y6_at_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Examine **narrative perspective** in this eerie excerpt:\n`"Arthur listened. Beneath damp floor tiles, soft scraping dragged once, paused, then slid nearer the oak stair. He dared not breathe."`\nNotice we do NOT know WHAT is scraping down there yet—why does sticking strictly inside **limited character viewpoint** heighten dread far more than explaining immediately `"It was just his sleepy hound scratching for biscuits"`?',
        payload: {
          options: [
            { id: 'A', label: 'Withholding off-stage explanations lets readers share Arthur’s blind trapped uncertainty line by line—letting imagination amplify fear!' },
            { id: 'B', label: 'Because third-person authors aren’t allowed to name dogs' },
            { id: 'C', label: 'Because sleepy dogs make scary scratching sounds solely in poems' },
            { id: 'D', label: 'Because revealing answers in Line 1 creates maximum suspense' }
          ],
          answer: 'A'
        },
        hints: ['Think of classic horror/mystery discipline: locking strictly onto ONE viewpoint character’s narrow hearing/sight prevents spoiling mystery early!', 'What readers CANNOT see in fog triggers richer tension than neat narrator answers!', 'Strategic withholding drives real page-turning suspense!'],
        explanation: 'Restricting narration strictly to character perception preserves uncertainty and fear.'
      },
      {
        id: 'y6_at_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 4 naming useless filler words like `"suddenly"` or `"was very"` that editors cut to tighten prose.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['padding', 'filler tags'] },
        hints: ['Check the first third of Point 4 closely.', 'Look right after `"bloated thesaurus..."`!', 'Cutting weak padding leaves sharp evocative sentences!'],
        explanation: 'Removing redundant padding sharpens verb immediacy and mood control.'
      },
      {
        id: 'y6_at_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Consider **circular structure (echoing endings)** across a full Year 6 story: opening with an abandoned brass pocket-watch ticking irregularly at the pier—and closing with that exact pocket-watch ticking calmly inside the apprentice’s palm cleanly years later. Why does circling back onto the opening motif satisfy readers?',
        payload: {
          options: [
            { id: 'A', label: 'Returning cleanly onto the opening symbolic object highlights how far characters transformed from uncertainty to mastery' },
            { id: 'B', label: 'Because characters forgot to buy different clothes' },
            { id: 'C', label: 'Because stories legally must repeat identical first and final lines' },
            { id: 'D', label: 'Because clocks never break down in Cornwall' }
          ],
          answer: 'A'
        },
        hints: ['Think back to Maya’s lantern or Arthur’s tide-clock!', 'Seeing an identical object carry changed symbolic weight creates poetic structural closure!', 'Structural echoes lift stories straight into Greater Depth elegance!'],
        explanation: 'Motif symmetry turns a simple prop into an arc measure showcasing deep growth.'
      }
    ]
  },

  // =========================================================================
  // UNIT 5 — Y6 COHESION & REGISTER SHIFT
  // =========================================================================
  {
    id: 'writ_unit_y6_cohesion',
    yearGroup: 'year6',
    topicId: 'writ_y6_cohesion',
    objectiveId: 'writing.year6.cohesion_register',
    domain: 'Text Cohesion',
    diagramKind: 'cohesion_bridges',
    genre: 'KS2 Writing · Cohesion & Register',
    title: 'Cohesive Devices Across Paragraphs & Controlling Formal/Informal Register',
    hook: 'Ever noticed great writing flows effortlessly down pages as if every sentence shakes hands smoothly with the next—while shifting effortlessly from cheeky pirate slang (`"Ain’t movin’ one inch!"`) to stern headteacher prose?!',
    takeaways: [
      'Stitch ideas cleanly across paragraphs via adverbials, conjunctions, pronouns & synonyms',
      'Shift **register** purposefully between chatty dialogue/diaries vs formal civic writing',
      'Deploy modal verbs (`could`, `must`), subjunctive (`If I were...`), and passive voice cleanly'
    ],
    deepDive: [
      {
        heading: 'Four Cohesive Glue Tools Binding Paragraphs Together',
        detail: 'DfE Year 6 Writing TAF highlights linking ideas across AND within paragraphs smoothly using four tools: (1) **Cohesive Adverbials** (`Consequently,`, `Conversely,`, `Meanwhile in Sussex,`), (2) **Conjunctions** (`Although`, `Provided that`), (3) **Consistent Pronouns** checking ambiguity cleanly, and (4) **Synonyms / Lexical Chains** (calling a kelp ecosystem `"submarine woodland" -> "underwater canopy" -> "this coastal nursery"` without monotone repeat!).',
        example: 'See our Cohesion Bridges SVG: `"Consequently / Despite"` acts like a bridge linking Problem Paragraph 1 to Response Paragraph 2!'
      },
      {
        heading: 'Shifting Register & Formality Dial',
        detail: '**Register** means matching word choice and grammar smoothly to reader, mood, and task! **Informal** writing (friendly texts, cheeky character speech, diary confessions) welcomes contractions (`couldn’t`), idioms, and chatty tags—whereas **Formal** reports, letters to MPs/Councils, and newspaper reports use full forms (`could not`), precise civic vocabulary (`urge`, `allocate`, `mitigate`), and **passive voice** (`"Mistakes were recorded..."`) or **subjunctive mood** (`"Were funding to be approved..."`).',
        example: 'Even INSIDE ONE story, shifting from breezy character speech straight into crisp formal museum narration shows dazzling Year 6 mastery!'
      },
      {
        heading: 'Avoiding Ambiguity & Tense Slips',
        detail: 'Watch out for foggy pronoun tangles (`"When Ben met Arthur, he dropped his watch."` — wait, WHO dropped WHOSE watch?!) AND keep complex time flashbacks clearly anchored using **past perfect (`had oiled`, `had sailed`)** alongside simple past!',
        example: '`Arthur saw pen marks his grandfather **had carved** decades earlier.` cleanly places the older action BEFORE `saw`!'
      }
    ],
    didYouKnow: [
      'Formal English retains old **Subjunctive** structures mainly inside wishes (`"If I were Prime Minister..."`) and ultra-formal recommendations (`"I demand that he **be** present."`).',
      'Newspaper editors pack concise factual summaries cleanly into the very first **5W Lead Paragraph** (*Who, What, Where, When, Why*) before expanding eye-witness quotes!'
    ],
    myths: [
      {
        myth: 'Using big transition connectors (`Moreover, Furthermore, In addition, Consequently`) before EVERY single sentence proves high cohesion.',
        truth: 'Cramming heavy formal signpost phrases onto every line makes writing sound robotic! Skilled authors weave subtle pronoun/synonym links alongside selective crisp transitions!'
      },
      {
        myth: 'Active voice (`The dog ate it`) is ALWAYS better and Passive voice (`Mistakes were made`) is wrong.',
        truth: 'Passive voice shines deliberately inside science reports (*"Water was heated..."*), mystery tension (*"The brass door was forced open."*) and polite formal criticism!'
      }
    ],
    miniCheck: {
      question: 'Look at a formal balanced persuasive paragraph arguing whether school uniforms help focus. Which transition phrase cleanly introduces the **OPPOSING** viewpoint in Paragraph 3?',
      options: [
        'On the other hand, critics argue...',
        'Also anyway guys...',
        'Therefore because uniform...',
      ],
      correctIndex: 0,
      explanation: '`On the other hand, critics argue...` (or `Conversely,`) builds an authoritative balanced bridge cleanly!'
    },
    glossary: [
      { term: 'Cohesion', meaning: 'Smooth logical weaving linking sentences and paragraphs cleanly across an entire text.', example: 'Synonyms, pronouns, and adverbial bridges build cohesion.' },
      { term: 'Register', meaning: 'Matching formality level (formal academic vs warm everyday chatty) deliberately to purpose and reader.', example: 'Contracted slang inside speech; full formal verbs inside complaints.' },
      { term: 'Lexical Chain / Synonym', meaning: 'Rotating related descriptive nouns (`shackleton’s vessel -> timber ship -> trapped hull`) avoiding flat repeats.', example: 'Keeps flow rich while maintaining total clarity.' },
      { term: 'Passive Voice', meaning: 'Grammatical focus placing object-receiving-action first (`"Three windows were shattered"` rather than who smashed them).', example: 'Useful when agent is unknown, obvious, or deliberately diplomatic.' }
    ],
    paragraphs: [
      'True text cohesion binds sentences cleanly across paragraphs using connecting adverbials (`Consequently`, `Despite earlier worries`), clear pronouns, and rich synonym naming chains instead of clunky noun repetition.',
      'Controlling writing register lets authors slide smoothly between warm informal dialogue (`"Ain’t waiting till Tuesday!"`) and crisp formal civic writing avoiding casual contractions (`cannot`, `it is vital`).',
      'Formal reports, balanced arguments, and mystery suspense benefit purposefully from passive voice (`"Twenty samples were tested"` / `"Locks had been forced"`), modal verbs (`should`, `must`), and rare formal subjunctive (`If funding were granted...`).',
      'Careful editors hunt down murky ambiguous pronouns (`"Tom warned Ben that his bag leaked"`) and deploy past perfect (`had already hidden`) to prevent timeline confusion during flashbacks.'
    ],
    keyWords: ['cohesion', 'register', 'synonyms', 'passive voice', 'subjunctive', 'ambiguity'],
    questions: [
      {
        id: 'y6_co_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which cohesive link BEST transitions between Paragraph 1 *(Benefits of cycling to school)* and Paragraph 2 *(Concerns about crowded unsafe junctions)*?',
        payload: { options: [{ id: 'A', label: 'Consequently,' }, { id: 'B', label: 'Similarly,' }, { id: 'C', label: 'However, road safety advocates warn that...' }, { id: 'D', label: 'Next Thursday morning,' }], answer: 'C' },
        hints: ['Notice Paragraph 2 introduces a **contrasting safety worry** opposing Paragraph 1’s cheerful cycling pitch!', 'Compare causal (`Consequently`) / matching (`Similarly`) vs contrasting (`However`)!', 'Option C signals the pivot clearly!'],
        explanation: 'Conjunctions and adverbials like *However* or *Despite these gains* signal conceptual shifts cleanly.'
      },
      {
        id: 'y6_co_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 2 naming how writers deliberately adjust formality style to match audience and purpose.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['register', 'writing register'] },
        hints: ['Check the opening three words of Point 2.', 'Informal diary chat vs formal headteacher speech!', '"register" measures tone control cleanly!'],
        explanation: 'Choosing appropriate register marks confident Year 6 control across genres.'
      },
      {
        id: 'y6_co_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Upgrade repetitive prose (`"The submarine crept south. The submarine spotted ice. The submarine avoided ridges."`) using a **synonym lexical chain**:',
        payload: {
          sentenceParts: ['Replacing repeated `"The submarine"` neatly with ', ' preserves cohesion without dull repetition.'],
          options: [
            '`the steel vessel` and `it`',
            '`that banana`',
            '`the mountain climb`',
            '`something yellow loudly`'
          ],
          answer: '`the steel vessel` and `it`'
        },
        hints: ['Check Point 1 carefully!', 'Keep crystal clear WHO you refer to while refreshing the phrasing.', 'Rotating clear synonym noun phrases keeps text natural and rich!'],
        explanation: 'Lexical synonyms keep reader tracking crisp without echoing nouns endlessly.'
      },
      {
        id: 'y6_co_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Identify the **formal Subjunctive** sentence aligned cleanly with Year 6 SATs/Writing craft:',
        payload: {
          options: [
            { id: 'A', label: 'If the headteacher **were** to approve a wildlife pond, pollinators would flourish.' },
            { id: 'B', label: 'If the headteacher was gonna build a pond lol.' },
            { id: 'C', label: 'The pond builded itself quietly.' },
            { id: 'D', label: 'Hey pond builders come quickly!' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 and Did You Know #1!', 'Look for hypothetical `"If [singular subject] were..."` instead of `"was"`!', 'Option A pairs `"were"` smoothly with precise formal vocabulary!'],
        explanation: 'Using hypothetical `were` (`If I were...`) signals classic formal English register.'
      },
      {
        id: 'y6_co_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Spot the **ambiguous pronoun** problem making this mystery sentence confusing:\n`"When Nadia handed Maya her compass inside the fog, she immediately dropped it."`\nHow should a Year 6 writer clarify it cleanly?',
        payload: {
          options: [
            { id: 'A', label: 'Replace foggy `"her"` / `"she"` specifically (`When Nadia handed Maya Nadia’s spare compass, Maya immediately dropped it.` or reword cleanly so owner & dropper stay unmistakable)' },
            { id: 'B', label: 'Delete EVERY name leaving `"When she handed her hers, she dropped it"`' },
            { id: 'C', label: 'Add three exclamation marks at the end' },
            { id: 'D', label: 'Switch all nouns into passive verbs randomly' }
          ],
          answer: 'A'
        },
        hints: ['Pause and ask: WHOSE compass was it—Nadia’s or Maya’s? And WHO dropped it?!', 'When two people of the same pronoun share one sentence, pronouns turn ambiguous!', 'Naming the specific character fixes the ambiguity immediately!'],
        explanation: 'Pronouns are cohesive ONLY when antecedents remain 100% unambiguous.'
      },
      {
        id: 'y6_co_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Why does a scientist writing a Year 6 laboratory methods report intentionally prefer **Passive Voice** (*"30 ml of warm water was poured slowly onto chalk chips"*) over `"I poured 30 ml..."`?',
        payload: {
          options: [
            { id: 'A', label: 'Passive structure puts scientific materials and exact actions front-and-centre neutrally, removing personal distraction so anyone could replicate it' },
            { id: 'B', label: 'Because active verbs refuse to hold numbers like 30 ml' },
            { id: 'C', label: 'Because science experiments are legally forbidden from using `was`' },
            { id: 'D', label: 'To hide all quantities cleanly' }
          ],
          answer: 'A'
        },
        hints: ['Compare `WHO did it (active)` vs `WHAT happened to the substance cleanly (passive)`!', 'In fair methods, the scientist’s personal name matters far less than the precise physical steps!', 'Intentional passive elevates formal neutrality!'],
        explanation: 'Agentless passive highlights procedures and experimental controls objectively.'
      },
      {
        id: 'y6_co_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Anchor a mid-story **flashback** accurately using **past perfect tense** (Point 4):',
        payload: {
          sentenceParts: ['Standing inside the dusty loft, Sam noticed faint initials his uncle ', ' onto the oak beam forty years earlier.'],
          options: ['had carved', 'is carving', 'will carve', 'carves daily'],
          answer: 'had carved'
        },
        hints: ['Notice Sam `noticed` (simple past today)—when did carving happen? DECADES BEFORE noticing!', 'Past-before-past requires `had + past participle` (`had carved`)!', 'Option 1 keeps timeline crystal clear without saying "way back then before"!'],
        explanation: 'Past perfect (`had + participle`) differentiates earlier background events cleanly inside past narration.'
      },
      {
        id: 'y6_co_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'A pupil drafts a diary entry written by an evacuee boarding a smoky 1939 steam train:\n*"Furthermore, it is imperative to note that my luggage tag was securely attached; consequently, I am experiencing profound melancholy."* \nWait—why does that sound ODD despite fancy Year 6 vocabulary?',
        payload: {
          options: [
            { id: 'A', label: 'Register mismatch! Ultra-stiff council report jargon (`furthermore`, `imperative`, `profound melancholy`) feels utterly unnatural inside a child’s private personal diary!' },
            { id: 'B', label: 'Because diaries must never use semi-colons' },
            { id: 'C', label: 'Because evacuees didn’t use luggage tags' },
            { id: 'D', label: 'Because diaries must always write in third-person plural passive' }
          ],
          answer: 'A'
        },
        hints: ['Check Myth #1 & Point 2! Match voice to **speaker & format**!', 'Would a nervous ten-year-old writing privately at midnight sound like a formal council lawyer—OR warm, honest, and vivid (`"My throat feels tight clutching Mum’s old satchel..."`)?', 'Register control means knowing when NOT to be stiff!'],
        explanation: 'True Greater Depth adapts voice naturally to persona rather than forcing pompous tone everywhere.'
      },
      {
        id: 'y6_co_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare modal certainty across three persuasive recommendations:\n1. `"Cars **could** perhaps slow slightly by gates."`\n2. `"Drivers **should** obey school crossing zones."`\n3. `"Urgent speed cameras **must** be installed before autumn to prevent tragedy."`\nHow can shifting modal verbs raise persuasive authority subtly?',
        payload: {
          options: [
            { id: 'A', label: 'Stepping smoothly from gentle possibilities (`might/could`) up toward firm civic duty (`must/will`) controls urgency persuasively without angry shouting' },
            { id: 'B', label: 'Because `must` makes words automatically italicised' },
            { id: 'C', label: 'Because modal verbs turn informal slang into Shakespeare poems' },
            { id: 'D', label: 'Only `perhaps` is grammatical in Year 6 persuasive letters' }
          ],
          answer: 'A'
        },
        hints: ['Track **degree of certainty** across `could` -> `should` -> `must`!', 'Saving `must` / `essential` strictly for core demands lands with poised force!', 'Measured modal shading shows high rhetorical finesse!'],
        explanation: 'Deliberate modal calibration balances open acknowledgement of options with firm concluding calls.'
      },
      {
        id: 'y6_co_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why do savvy writers deliberately pair **Agentless Passive Voice** INSIDE mysterious suspense (`"Fresh muddy footprints had been brushed cleanly away before dawn."`) rather than writing `"Someone brushed muddy footprints..."`?',
        payload: {
          options: [
            { id: 'A', label: 'Hiding the culprit’s identity grammatically leaves the unseen intruder shrouded in creeping mystery!' },
            { id: 'B', label: 'Because passive sentences omit every noun' },
            { id: 'C', label: 'Because active verbs reveal suspects’ addresses automatically' },
            { id: 'D', label: 'Because morning footprints never appear actively' }
          ],
          answer: 'A'
        },
        hints: ['Notice the invisible ghost effect when nobody gets named doing the brushing (`had been brushed...`)!', 'Passive puts the eerie evidence in focus while shielding *who* did it cleanly!', 'Grammatical choices double as artistic tension tools!'],
        explanation: 'Omitting the grammatical agent conceals identity naturally in mystery writing.'
      },
      {
        id: 'y6_co_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 4 naming what happens when timeline errors blur unless `had + participle` separates earlier events.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['confusion', 'timeline confusion'] },
        hints: ['Check the final part of Point 4 carefully.', 'Look right after `"to prevent..."`.', '"timeline confusion" vanishes cleanly with accurate past perfect verbs!'],
        explanation: 'Clear tense hierarchy preserves exact chronology even during flashbacks.'
      },
      {
        id: 'y6_co_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Suppose you write a Newspaper Report covering **Shackleton’s Crew Rescue (1916)** including BOTH crisp formal reporter paragraphs AND quoted speech from a rescued sailor (`"I never doubted the Boss once!" grinned Wild.`). Why can BOTH formal third-person prose AND lively colloquial quote dialogue coexist cleanly inside ONE single newspaper piece?',
        payload: {
          options: [
            { id: 'A', label: 'Neutral formal journalism frames verified facts cleanly, while authentic direct quotes preserve raw human personality and emotional voice inside speech marks!' },
            { id: 'B', label: 'Because newspaper editors forgot to fix sailors’ informal grammar' },
            { id: 'C', label: 'Because formal register and dialogue quotes mean the exact same thing' },
            { id: 'D', label: 'Because Year 6 articles must switch random spellings weekly' }
          ],
          answer: 'A'
        },
        hints: ['Think of reading real BBC News articles: crisp official reporter tone outside quotes; warm natural real voice inside quotes!', 'Knowing WHEN shifts inside ONE text are purposeful (`quoted voice` vs `frame`) demonstrates GDS mastery!', 'Option A captures integrated register shifting accurately!'],
        explanation: 'Mastery of register allows combining formal journalistic framing with authentic colloquial eyewitness voices.'
      }
    ]
  },

  // =========================================================================
  // UNIT 6 — Y6 GREATER-DEPTH PUNCTUATION & PRECISION EDITING
  // =========================================================================
  {
    id: 'writ_unit_y6_punctuation',
    yearGroup: 'year6',
    topicId: 'writ_y6_punctuation',
    objectiveId: 'writing.year6.precision_editing',
    domain: 'Precision Editing',
    diagramKind: 'precision_punctuation',
    genre: 'KS2 Writing · Year 6 Greater Depth',
    title: 'Precision Punctuation (`;`, `:`, `—`, `-`) & Greater-Depth Polishing',
    hook: 'Look closely at TWO lines:\n1. *"Twenty-four hour shifts exhausted the man eating sharks."* vs\n2. *"Twenty-four-hour shifts exhausted the man-eating sharks."*\nNotice how tiny hair-width **hyphens (`-`)**, **semi-colons (`;`)**, and **colons (`:`)** flip silly confusion straight into crystal-sharp prose!',
    takeaways: [
      'Join two closely balanced main clauses crisply with a semi-colon (`;`) instead of comma splices',
      'Use colons (`:`) cleanly to reveal dramatic explanations, surprises, or structured lists',
      'Distinguish wide **dashes (`—`)** from tight joining **hyphens (`-`)** preventing funny ambiguities'
    ],
    deepDive: [
      {
        heading: 'Semi-Colons (`;`): Killing Comma Splices Smoothly',
        detail: 'Never glue two complete sentences together weakly with only a comma (*"Fog rolled in, Sam shivered."* = illegal **comma splice**!). If two main thoughts echo or contrast tightly side-by-side (`Fog rolled silently across cobbles; Sam tightened his coat.`), a **semi-colon (`;`)** replaces a comma-plus-`and`/`but` crisply—also separating clunky multi-word list chunks cleanly!',
        example: 'Test check: BOTH sides around a clause semi-colon MUST stand proudly alone as full complete sentences!'
      },
      {
        heading: 'Colons (`:`): The Dramatic Drumroll & List Gatekeeper',
        detail: 'Think of a **colon (`:`)** as whispering *"Look ahead—here is why / here is what!"*. Use a colon AFTER a complete main clause to introduce crisp **lists** (`We packed three essentials: waterproof matches, wool gloves, and an oiled compass.`), **subtitles**, OR **dramatic punchline explanations** (`Maya understood instantly why the lantern lay dark: thick green moss choked its glass.`)!',
        example: 'Beware a common Year 6 trap: NEVER drop a colon directly after an incomplete verb like `"We packed: boots..."`—say `"We packed three items: boots..."`!'
      },
      {
        heading: 'Dashes (`—`) vs Brackets `( )` vs Compound Hyphens (`-`)',
        detail: 'A tight little **hyphen (`-`)** welds two describing words cleanly before a noun so meanings never trip (`ice-cold harbor wind`, `man-eating shark` vs `man eating shark`, `re-cover` sofa vs `recover` health!). By contrast, wider **parenthesis dashes (`— ... —`)** drop snappy urgent asides right mid-sentence (`The brass bell—rusted solid since 1912—suddenly rang once.`), carrying punchier drama than polite brackets `( )`!',
        example: 'Notice: hyphens bind words tightly WITH NO SPACES (`three-headed`), whereas dramatic dashes frame asides!'
      }
    ],
    didYouKnow: [
      'A classic headline grammar joke proves hyphens matter: `"Little used boat for sale"` (barely any use) vs `"Little-used boat for sale"` (hardly ever used!)!',
      'Before printing presses standardised commas and semi-colons, medieval scribes marked spoken breathing pauses with dots and slashes called *punctus*!'
    ],
    myths: [
      {
        myth: 'Using a semi-colon (`;`) before `"because"` or `"although"` (`I ran home; because it rained.`) works cleanly.',
        truth: 'NO! `"because it rained"` is a subordinate fragment that CANNOT stand alone! Only link two balanced independent clauses cleanly (`I ran home; icy rain drummed overhead.`).'
      },
      {
        myth: 'Sprinkling five colons and dashes blindly across one short story guarantees Greater Depth.',
        truth: 'Every mark MUST clarify meaning or enhance tone—overcrowding dashes feels jagged, whereas ONE razor-sharp colon revelation steals the page!'
      }
    ],
    miniCheck: {
      question: 'Spot the ONLY sentence using a **colon (`:`)** with 100% KS2 accuracy:',
      options: [
        'Shackleton prioritised just one non-negotiable goal: returning all twenty-eight sailors safely alive.',
        'Shackleton packed: stoves, dogs, ropes, and lamps.',
        'Although freezing winds blew: they kept cheering loudly.'
      ],
      correctIndex: 0,
      explanation: 'Notice Option 1 puts a complete clause cleanly BEFORE the colon (`Shackleton prioritised just one non-negotiable goal`) before revealing what it is!'
    },
    glossary: [
      { term: 'Comma Splice', meaning: 'Common error weakly joining two complete main sentences with only a comma (`"Dark fell, lamps flared."`). Fix with `.`, `;`, or conjunction.', example: 'Upgrade cleanly into `"Dark fell; amber lamps flared."`' },
      { term: 'Semi-colon (`;`)', meaning: 'Mark balancing two closely linked independent main clauses OR separating long comma-filled list items.', example: 'Arthur inhaled; steady fingers nudged the ruby.' },
      { term: 'Colon (`:`)', meaning: 'Mark after a complete statement introducing lists, definitions, or illuminating cause/detail explanations.', example: 'One obstacle remained: darkness.' },
      { term: 'Hyphen (`-`)', meaning: 'Short joiner welding compound adjectives (`well-worn`, `six-month`), prefixes (`re-enter`), or spelled numbers cleanly avoiding double meanings.', example: 'Turns `"twenty odd men"` (`20 strange`) into `"twenty-odd men"` (`approx 20`)!' }
    ],
    paragraphs: [
      'Semi-colons (`;`) fix weak comma splices effortlessly when two complete independent thoughts belong tightly side by side without `and` or `but` (`Nadia touched cold granite; steady judgement silenced panic.`).',
      'Positioned strictly AFTER a complete statement, a colon (`:`) introduces structured lists or acts like a crisp reveal pointing directly to the explanation ahead (`One flaw ruined their tent: a torn canvas seam.`).',
      'Paired dashes (`— ... —`) inject sharper urgent drama around mid-sentence parenthesis than quiet round brackets `( )`, whereas a single ending dash launches punchy surprise reversals.',
      'Hyphens (`-`) weld compound modifiers cleanly ahead of nouns (`sun-bleached timber`, `salt-crusted oar`), preventing absurd misreadings (`man eating shark` vs `man-eating shark`) during final Greater-Depth proofreading.'
    ],
    keyWords: ['semi-colon', 'colon', 'comma splice', 'parenthesis dashes', 'hyphen'],
    questions: [
      {
        id: 'y6_pu_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Spot and fix the **comma splice** bug in:\n`"Waves crashed loudly across the granite pier, Aunt Mae still swung her brass bell."`',
        payload: {
          options: [
            { id: 'A', label: 'Replace the weak comma with a semi-colon (`;`) OR a coordinating conjunction (`, yet`) cleanly between both full clauses' },
            { id: 'B', label: 'Delete `"brass"` completely' },
            { id: 'C', label: 'Move quotes around `"granite"`' },
            { id: 'D', label: 'Replace the middle comma with a question mark' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and the Glossary!', 'Notice BOTH sides (`Waves crashed...` AND `Aunt Mae still swung...`) stand complete on their own!', 'A comma alone lacks strength to fuse two main clauses—use `;` or `, yet`!'],
        explanation: 'Replacing comma splices with `;` or proper conjunctions preserves grammatical precision.'
      },
      {
        id: 'y6_pu_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 4 naming the tiny short horizontal mark welding compound adjectives like `sun-bleached` cleanly before nouns.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['hyphens', 'hyphen'] },
        hints: ['Check the opening word of Point 4.', 'Don’t muddle tight joiners (`-`) with longer dramatic asides (`—`)!', '"hyphens" prevent clumsy misreadings before nouns!'],
        explanation: 'Hyphens bind compound modifiers tightly with zero extra spaces.'
      },
      {
        id: 'y6_pu_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Punctuate a dramatic surprise explanation smoothly (Point 2):',
        payload: {
          sentenceParts: ['Only one sound broke midnight silence', ' a distant harbour train thundering past iron rails.'],
          options: [':', ';', '?', ' ('],
          answer: ':'
        },
        hints: ['Check Point 2 and the Punctuation SVG!', 'Part 1 announces `"Only one sound..."` as a complete clause—Part 2 reveals WHAT that exact sound IS!', 'Colons shine as spotlight reveals!'],
        explanation: 'After a complete introductory statement, a colon smoothly reveals the exact explanation.'
      },
      {
        id: 'y6_pu_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Why does `"recover a chair"` mean fixing something healthy, whereas `"re-cover a chair"` means sliding brand-new green fabric atop cushions?',
        payload: {
          options: [
            { id: 'A', label: 'Inserting a hyphen cleanly after prefix `re-` prevents two different meanings colliding visually' },
            { id: 'B', label: 'Because `cover` isn’t a real English verb' },
            { id: 'C', label: 'Because hyphens change verb tense into future' },
            { id: 'D', label: 'Because chairs require semi-colons before fabric nouns' }
          ],
          answer: 'A'
        },
        hints: ['Look closely at `recover` (heal/find lost property) vs `re-cover` (cover again!).', 'Notice similar pairs: `re-press` vs `repress`; `re-sign` vs `resign`!', 'Smart hyphen use preserves instant clarity!'],
        explanation: 'Hyphens avoid homograph confusion after prefixes like `re-` (`re-sign` vs `resign`).'
      },
      {
        id: 'y6_pu_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Spot WHY the semi-colon in `"Ben sprinted swiftly to the train station; although his watch had stopped."` is GRAMMATICALLY WRONG:',
        payload: {
          options: [
            { id: 'A', label: 'Because `"although his watch had stopped"` is a dependent subordinate clause—a semi-colon MUST join two complete main clauses that could each stand alone!' },
            { id: 'B', label: 'Because train words prohibit semi-colons' },
            { id: 'C', label: 'Because `"had stopped"` is past perfect' },
            { id: 'D', label: 'Because `"station"` needs a colon afterward' }
          ],
          answer: 'A'
        },
        hints: ['Run the Semi-Colon Standalone Test from Deep Dive 1!', 'Can `"Although his watch had stopped."` stand proudly as a finished standalone sentence? NO!', 'Simply drop the semicolon (`...station although his watch...`) or swap `;` before `however, ...`!'],
        explanation: 'Semi-colons connect independent clauses or complex lists—never dependent `because`/`although` fragments.'
      },
      {
        id: 'y6_pu_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare three parenthesis choices for dropping urgent danger mid-sentence:\nA: `The rope bridge, rotting over decades, creaked.`\nB: `The rope bridge (rotting over decades) creaked.`\nC: `The rope bridge—rotting quietly over misty decades—snapped.`\nWhy matches C best inside tense danger?',
        payload: {
          options: [
            { id: 'A', label: 'Paired em-dashes highlight the startling danger aside sharply, whereas mild brackets feel polite and encyclopaedic' },
            { id: 'B', label: 'Because brackets are illegal inside fiction stories' },
            { id: 'C', label: 'Because commas never frame extra relative phrases' },
            { id: 'D', label: 'Because hyphens replace dashes inside sentences' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully!', 'Brackets (`( )`) feel quiet like subtle side-notes inside non-fiction facts; dashes (`—`) inject sudden sharp emphasis!', 'Choosing punctuation to match emotional volume shows mature Year 6 craft!'],
        explanation: 'Parenthesis choices tune voice: commas (smooth), brackets (explanatory), dashes (dramatic).'
      },
      {
        id: 'y6_pu_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Fix this messy multi-location list where every item ALREADY contains internal commas (`London, UK`, `Paris, France`, `Cardiff, Wales`):',
        payload: {
          sentenceParts: ['Delegates arrived from ', '.'],
          options: [
            'London, England; Paris, France; and Cardiff, Wales',
            'London, England, Paris, France, and, Cardiff, Wales',
            'London: England: Paris: France: Cardiff',
            'London-England-Paris-France-Cardiff'
          ],
          answer: 'London, England; Paris, France; and Cardiff, Wales'
        },
        hints: ['Notice how commas inside `City, Country` make plain comma lists look scrambled (`London, England, Paris, France...` looks like 4 separate cities!!)!', 'Semi-colons step cleanly up to act as SUPER-COMMAS dividing grouped pairs cleanly!', 'Super-comma semi-colons keep complex lists crystal clear!'],
        explanation: 'Semi-colons disambiguate list items that already contain internal commas.'
      },
      {
        id: 'y6_pu_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare:\nSentence 1: `"We observed a fast moving river vessel."` vs\nSentence 2: `"We observed a fast-moving river vessel."`\nNotice `fast-moving` sits BEFORE `vessel` while `"The river vessel was fast moving"` sits AFTER! Why is Sentence 2 correctly hyphenated?',
        payload: {
          options: [
            { id: 'A', label: 'Two modifying words teaming as ONE joint adjective BEFORE a noun (`fast-moving vessel`) take a hyphen so `fast` doesn’t confuse readers separately from `moving`' },
            { id: 'B', label: 'Because `river` is a hyphen word' },
            { id: 'C', label: 'Because English puts hyphens exclusively between verbs and stops' },
            { id: 'D', label: 'Sentence 1 is actually clearer because `vessel` wasn’t moving' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 carefully ("ahead of nouns")!', 'Does `"fast"` describe `vessel` alone OR join with `"moving"` (`fast-moving`)?!', 'Compound adjectives before nouns weld neatly with hyphens!'],
        explanation: 'Pre-nominal compound modifiers require hyphens to prevent accidental standalone mis-parsing.'
      },
      {
        id: 'y6_pu_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Examine these two headline meanings:\nA: `"Rescuers spotted four foot tall owls perched near snow."`\nB: `"Rescuers spotted four-foot-tall owls perched near snow."` vs `"four foot-tall owls"`!\nWait—why does forgetting hyphens in `"four foot tall"` scramble exact meaning completely?',
        payload: {
          options: [
            { id: 'A', label: 'Without hyphens, `"four foot-tall owls"` means FOUR separate owls each 1-foot tall, whereas `"four-foot-tall owls"` means giant owls standing 4 feet tall!' },
            { id: 'B', label: 'Because `snow` requires colons after `near`' },
            { id: 'C', label: 'Because owls only come in groups of three' },
            { id: 'D', label: 'Hyphens change `owls` into an irregular noun' }
          ],
          answer: 'A'
        },
        hints: ['LOOK AT THE NUMBER FOUR!! Is `4` counting how many OWLS there are (`four [foot-tall] owls`)—OR how TALL one owl stands (`[four-foot-tall] owls`)?!', 'Hyphens bind exact grouping mathematically like brackets in maths!', 'Precision hyphens eliminate laughable number muddles instantly!'],
        explanation: 'Compound hyphens group modifiers (`four-foot-tall` vs `four foot-tall`), acting like grammatical brackets.'
      },
      {
        id: 'y6_pu_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Spot the subtle colon error hiding in:\n`"To survive Antarctic ice cleanly, Endurance’s supplies needed to pack: storm lamps, canvas tents, wool blankets, and stoves."`',
        payload: {
          options: [
            { id: 'A', label: 'Everything BEFORE the colon (`...needed to pack`) is an unfinished transitive verb lacking its object! Adding a summary noun phrase (`four vital supplies:`) makes the clause complete before the colon' },
            { id: 'B', label: 'It forgets inverted quotes around `wool blankets`' },
            { id: 'C', label: 'It should replace the colon with a question mark' },
            { id: 'D', label: 'Because `Endurance’s` lacks a hyphen' }
          ],
          answer: 'A'
        },
        hints: ['Check Deep Dive 2 & the Mini-Check trap!!', 'Read ONLY what comes BEFORE `:` (`...needed to pack`). Does that finish cleanly as an independent statement? No—pack WHAT?!', 'Completing the lead statement (`pack four essential items:`) satisfies the Year 6 colon rule seamlessly!'],
        explanation: 'Standard formal KS2 lists only deploy a colon when preceded by a grammatically complete clause.'
      },
      {
        id: 'y6_pu_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single structural word in point 4 naming the final Year 6 polish stage checking subtle punctuation clarity and meaning.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['proofreading'] },
        hints: ['Check the final two words of Point 4 carefully.', 'Scanning slowly sentence-by-sentence like an editor catching typos, splices, and hyphens!', '"proofreading" polishes finished drafts to Greater Depth brilliance.'],
        explanation: 'Dedicated proofreading isolates punctuation, agreement, and lexical precision gaps cleanly.'
      },
      {
        id: 'y6_pu_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Notice a single ending **em-dash (`—`)** in this poetic Year 6 conclusion:\n`"Decades after keepers polished prismatic brass lenses, sailors still guided hulls by one unfailing light—never once dreaming automation ran it all."`\nWhat nuanced tone does that trailing ending dash create cleanly?',
        payload: {
          options: [
            { id: 'A', label: 'It triggers a thoughtful reflective beat pausing smoothly before delivering an unexpected concluding twist' },
            { id: 'B', label: 'It breaks an unfinished comma splice blindly' },
            { id: 'C', label: 'It acts as a hyphen merging `light` and `never` into one word' },
            { id: 'D', label: 'It changes narration into imperative instructions' }
          ],
          answer: 'A'
        },
        hints: ['Read aloud feeling the gentle emotional pause right on `light—never once dreaming...`!', 'Unlike dry periods or parentheses, an ending dash lets a surprise afterthought land wistfully or shockingly!', 'Mastering subtle pause resonance crowns Greater Depth craft!'],
        explanation: 'Single trailing dashes give concluding reflections and ironic twists resonant pause.'
      }
    ]
  }
];
