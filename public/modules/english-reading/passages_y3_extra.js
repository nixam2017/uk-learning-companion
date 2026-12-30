/**
 * Sprint 09 — 6 Additional Year 3 Reading Passages (Myth, Playscript, Diary, Newspaper, Persuasive Leaflet, Paired-Text 2h).
 * All passages include numbered sentences, verbatim find-and-copy checks, valid clueSentenceIndices, and 3 progressive hints.
 */

import { buildPassage } from './curriculum.js';

const OBJ = {
  vocab: 'reading.year3.vocab_2a',
  retrieval: 'reading.year3.retrieval_2b',
  summary: 'reading.year3.summary_2c',
  inference: 'reading.year3.inference_2d',
  lang: 'reading.year3.language_2g'
};

function makeQs(prefix, specs) {
  return specs.map((s, idx) => {
    const id = `${prefix}_q${String(idx + 1).padStart(2, '0')}`;
    const base = {
      id,
      tier: s.tier || (idx < 4 ? 1 : idx < 8 ? 2 : 3),
      objectiveId: s.obj,
      interactionMode: s.mode,
      clueSentenceIndices: s.clues,
      promptText: s.prompt,
      hints: s.hints,
      explanation: s.exp
    };
    if (s.mode === 'mcq') {
      base.payload = {
        options: s.opts.map((label, i) => ({ id: String.fromCharCode(65 + i), label })),
        answer: String.fromCharCode(65 + s.ansIdx),
        ...(s.term ? { highlightTerm: s.term } : {})
      };
    } else if (s.mode === 'cloze') {
      base.payload = {
        sentenceParts: s.parts,
        options: s.opts,
        answer: s.ans,
        ...(s.term ? { highlightTerm: s.term } : {})
      };
    } else if (s.mode === 'find-and-copy') {
      base.payload = {
        paraCue: s.paraCue,
        acceptedAnswers: s.accepted
      };
    } else {
      base.payload = {
        answerSentenceIndices: s.clues
      };
    }
    return base;
  });
}

export const Y3_EXTRA_PASSAGES = [
  buildPassage({
    id: 'y3_myth_selkie',
    yearGroup: 'year3',
    topicId: 'reading_y3_fiction',
    domain: 'fiction',
    genre: 'Myth & Legend — Scottish Folktale',
    title: 'The Seal-Girl of St Ninian’s Bay',
    paragraphs: [
      [
        /* 0 */ 'Long ago in Orkney, a young fisherman named Callum heard haunting singing drifting across the misty bay.',
        /* 1 */ 'Beside the flat granite rocks sat a silvery seal coat folded neatly like a woollen shawl.',
        /* 2 */ 'A gentle girl stood barefoot in the shallow foam, gazing sorrowfully toward the grey northern horizon.'
      ],
      [
        /* 3 */ 'Though Callum longed for a friend in his quiet cottage, he noticed tears sparkling on her cheeks.',
        /* 4 */ 'Quickly he wrapped the shimmering coat in dry linen and placed it gently upon a boulder within her reach.',
        /* 5 */ 'She gasped with grateful relief, slipping the coat over her shoulders before diving beneath the emerald tide.'
      ],
      [
        /* 6 */ 'Every summer afterwards, whenever fog rolled past the headland, a sleek seal guided Callum’s wooden boat safely around hidden reefs.',
        /* 7 */ 'Villagers still say kindness returns tenfold to anyone who honours the sea’s wild creatures.'
      ]
    ],
    questions: makeQs('y3_myth1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'Where does this myth take place?', opts: ['Cornwall', 'Orkney', 'Yorkshire', 'Wales'], ansIdx: 1, hints: ['Read the opening sentence.', 'Notice the place name after "Long ago in".', 'It is set in Orkney.'], exp: 'Sentence 1 says "Long ago in Orkney".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [1], paraCue: 'Paragraph 1', prompt: 'Find and copy two words describing the seal coat beside the rocks.', accepted: ['silvery seal', 'silvery seal coat'], hints: ['Look in sentence 2.', 'Scan right before the word "coat".', 'Copy "silvery seal".'], exp: 'Sentence 2 calls it a "silvery seal coat".' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [2], term: 'sorrowfully', prompt: 'What does "sorrowfully" mean in paragraph 1?', parts: ['"Sorrowfully" means she gazed ', '.'], opts: ['with deep sadness', 'with loud laughter', 'in a great hurry', 'with sleepy eyes'], ans: 'with deep sadness', hints: ['Think about the root word "sorrow".', 'Link it to her tears later in the tale.', 'It means with deep sadness.'], exp: 'Sorrow means sadness.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [4], prompt: 'True or False: Callum hid the seal coat inside his cottage.', opts: ['True — he locked it away', 'False — he placed it gently on a boulder within her reach'], ansIdx: 1, hints: ['Re-read paragraph 2 carefully.', 'Look at where Callum set the linen bundle.', 'False: he put it gently upon a boulder.'], exp: 'Sentence 4 proves he returned it on a boulder.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [3], prompt: 'Tap the sentence in paragraph 2 showing why Callum decided not to keep the coat.', hints: ['Look for what Callum saw on her face.', 'Check paragraph 2, first line.', 'Sentence 3 mentions tears sparkling on her cheeks.'], exp: 'Seeing her tears prompted his kind choice.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [5], paraCue: 'Paragraph 2', prompt: 'Find and copy the two words naming the colour and water she dived into.', accepted: ['emerald tide'], hints: ['Check the final sentence of paragraph 2.', 'Look right after "beneath the".', 'Copy "emerald tide".'], exp: 'She dived beneath the "emerald tide".' },
      { obj: OBJ.lang, mode: 'mcq', clues: [1], term: 'like a woollen shawl', prompt: 'Why does the writer compare the seal coat to "a woollen shawl"?', opts: ['To show it was heavy iron', 'To show it looked soft and neatly folded', 'To prove Callum knitted it', 'To warn it was scorching hot'], ansIdx: 1, hints: ['Picture how a woollen shawl sits when folded.', 'It is a gentle simile.', 'It creates a soft, neat image.'], exp: 'Similes help readers picture texture and care.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [6], prompt: 'Why did the seal guide Callum’s boat past hidden reefs?', opts: ['To thank him for returning her coat', 'To steal his fishing nets', 'Because she was lost', 'To race the ferries'], ansIdx: 0, hints: ['Link paragraph 2 to paragraph 3.', 'What kindness did Callum show earlier?', 'She repaid his kindness.'], exp: 'Her guidance is a thank-you for freeing her.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 4, 6], prompt: 'What is the correct order of events in the story?', opts: ['Seal guides boat → Callum returns coat → Callum hears singing', 'Callum hears singing → Callum returns coat → Seal guides boat', 'Callum hides coat → Boat sinks → Coat disappears', 'Girl dives → Callum arrives → Fog rolls in'], ansIdx: 1, hints: ['Check what happens in paragraph 1, 2 and 3.', 'Singing opens the tale; guiding closes it.', 'Order B matches the story flow.'], exp: 'Singing → return coat → seal guides boat.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [5], prompt: 'Which word in paragraph 2 shows the girl felt thankful?', opts: ['wooden', 'grateful', 'hidden', 'quiet'], ansIdx: 1, hints: ['Look at how she gasped when handed the coat.', 'Scan sentence 5.', '"Grateful" means thankful.'], exp: '"Grateful relief" signals thankfulness.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [6], prompt: 'Fact or Opinion: "Villagers still say kindness returns tenfold."', opts: ['Pure scientific fact', 'A traditional saying / belief (opinion)'], ansIdx: 1, hints: ['Can you measure "returns tenfold" with a ruler?', 'Look at the phrase "Villagers still say".', 'It is a traditional belief/opinion.'], exp: 'A proverb expresses a belief rather than a measurable fact.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [7], prompt: 'Which moral best sums up this myth?', opts: ['Never sail past rocks in summer', 'Kindness and respect for others are repaid', 'Always hide shimmering coats', 'Keep singing loudly in fog'], ansIdx: 1, hints: ['Look at the final sentence.', 'Notice what "returns tenfold" refers to.', 'Kindness is repaid.'], exp: 'Sentence 7 states the moral directly.' }
    ])
  }),

  buildPassage({
    id: 'y3_play_canteen',
    yearGroup: 'year3',
    topicId: 'reading_y3_fiction',
    domain: 'fiction',
    genre: 'Fiction — Playscript',
    title: 'The Missing School Trophy (Act 1)',
    paragraphs: [
      [
        /* 0 */ 'SETTING: A sunny primary school library with tall oak bookshelves and a gleaming display case.',
        /* 1 */ 'MAYA: (peering closely) Look! The Reading Cup is gone, and there is a trail of green glitter beside the desk!',
        /* 2 */ 'OWEN: (whispering excitedly) Maybe a magpie swooped through the open skylight and borrowed it!'
      ],
      [
        /* 3 */ 'MR SHAW: (entering with a damp cloth) Calm down, detectives — I borrowed the cup to polish away sticky thumbprints.',
        /* 4 */ 'MAYA: (laughing) Wait, then whose green glitter spilled right across the carpet?',
        /* 5 */ 'OWEN: (checking his sleeve sheepishly) Oops — my art-club rocket model sprang a leak during playtime.'
      ],
      [
        /* 6 */ 'MR SHAW: (returning the shining cup) Case solved! Now grab two dustpans before the librarian spots that sparkling galaxy!'
      ]
    ],
    questions: makeQs('y3_play1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'Where does Act 1 take place?', opts: ['The playground', 'The school library', 'The swimming pool', 'The science lab'], ansIdx: 1, hints: ['Check the SETTING line at the top.', 'Look for the room with tall oak bookshelves.', 'It is the school library.'], exp: 'Line 0 identifies the setting.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [1], paraCue: 'Paragraph 1', prompt: 'Find and copy two words describing the glitter trail beside the desk.', accepted: ['green glitter'], hints: ['Check Maya’s first line.', 'Look right after "a trail of".', 'Copy "green glitter".'], exp: 'Maya spots "green glitter".' },
      { obj: OBJ.lang, mode: 'mcq', clues: [1, 2], prompt: 'Why are words like "(peering closely)" printed inside brackets?', opts: ['They are secret answers', 'They are stage directions telling actors how to move or speak', 'They must be shouted aloud', 'They are chapter titles'], ansIdx: 1, hints: ['Think about how playscripts guide actors on stage.', 'Do actors read bracketed words out loud?', 'They are stage directions.'], exp: 'Brackets give stage directions.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [3], prompt: 'Who actually took the Reading Cup?', opts: ['A magpie', 'Owen', 'Mr Shaw', 'The librarian'], ansIdx: 2, hints: ['Read paragraph 2 carefully.', 'Who enters carrying a damp cloth?', 'Mr Shaw borrowed it to polish it.'], exp: 'Mr Shaw explains he took it to polish.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [5], term: 'sheepishly', prompt: 'What does "(checking his sleeve sheepishly)" suggest about Owen?', parts: ['"Sheepishly" shows Owen felt ', '.'], opts: ['slightly embarrassed', 'fiercely angry', 'fast asleep', 'freezing cold'], ans: 'slightly embarrassed', hints: ['Imagine accidentally spilling glitter in the library.', 'It shows mild guilt or shyness.', 'It means slightly embarrassed.'], exp: 'Sheepishly means bashful or embarrassed.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [5], prompt: 'Tap the line in paragraph 2 that solves the mystery of the glitter trail.', hints: ['Look at the last line of paragraph 2.', 'Who admits a craft leak?', 'Owen’s rocket model leaked glitter.'], exp: 'Sentence 5 explains the glitter source.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [2], prompt: 'True or False: A real magpie flew into the library.', opts: ['True — Owen saw its feathers', 'False — Owen was only guessing'], ansIdx: 1, hints: ['Look at Owen’s word "Maybe".', 'Was there any actual bird later?', 'False — it was just a guess.'], exp: 'Sentence 2 uses "Maybe".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [3], paraCue: 'Paragraph 2', prompt: 'Find and copy two words explaining what Mr Shaw wanted to polish away.', accepted: ['sticky thumbprints'], hints: ['Check the end of Mr Shaw’s first line.', 'Look after "polish away".', 'Copy "sticky thumbprints".'], exp: 'He polished away "sticky thumbprints".' },
      { obj: OBJ.lang, mode: 'mcq', clues: [6], term: 'sparkling galaxy', prompt: 'What does Mr Shaw mean by "that sparkling galaxy"?', opts: ['A real star outside', 'The wide spill of green glitter on the carpet', 'A science poster', 'The display case lock'], ansIdx: 1, hints: ['Look at what needs sweeping up with dustpans.', 'Connect "sparkling" to glitter.', 'It is a playful metaphor for the glitter mess.'], exp: '"Sparkling galaxy" humorously describes the glitter spill.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [3], prompt: 'How did Mr Shaw sound when he spoke to Maya and Owen?', opts: ['Calm and good-humoured', 'Furious and shouting', 'Terrified', 'Confused'], ansIdx: 0, hints: ['Read "Calm down, detectives".', 'Look at his playful joke about dustpans at the end.', 'He is calm and friendly.'], exp: 'He smiles along with their detective game.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [1, 3, 6], prompt: 'What best describes the mood at the end of Act 1?', opts: ['Scary and mysterious', 'Light-hearted and helpful', 'Sad and lonely', 'Angry and strict'], ansIdx: 1, hints: ['Check the final line.', 'Everyone works together cheerfully.', 'It ends light-heartedly.'], exp: 'The scene resolves warmly with tidying up.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 3, 5], prompt: 'Why did two mysteries turn out to have simple explanations?', opts: ['The cup needed polishing and Owen’s rocket leaked', 'Someone broke in at night', 'The library flooded', 'The bell rang early'], ansIdx: 0, hints: ['Match the cup mystery and the glitter mystery.', 'Combine Mr Shaw and Owen’s confessions.', 'Both had ordinary school causes.'], exp: 'Both clues had harmless everyday causes.' }
    ])
  }),

  buildPassage({
    id: 'y3_diary_allotment',
    yearGroup: 'year3',
    topicId: 'reading_y3_fiction',
    domain: 'fiction',
    genre: 'Diary Entry — First Person',
    title: 'Sam’s Allotment Diary (Saturday 14th May)',
    paragraphs: [
      [
        /* 0 */ 'Dear Diary, what an exhausting yet brilliant morning down at Oak Lane Allotments!',
        /* 1 */ 'Grandad handed me my very own painted trowel and taught me how to plant tiny runner bean seeds in neat rows.',
        /* 2 */ 'I felt disappointed at first because the soil looked lumpy and plain brown, with nothing leafy popping out yet.'
      ],
      [
        /* 3 */ 'Grandad chuckled and reminded me that patience is the secret ingredient every gardener needs.',
        /* 4 */ 'Before heading home for cheese sandwiches, we rigged up wooden bamboo canes shaped like a tall green teepee.',
        /* 5 */ 'By July, those twisting vines will climb right past my chin and hide us inside a leafy tent!'
      ],
      [
        /* 6 */ 'Tonight I checked the weather forecast twice — gentle rain is promised tomorrow, so our seeds will wake up happily!'
      ]
    ],
    questions: makeQs('y3_dia1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'Where did Sam spend Saturday morning?', opts: ['Oak Lane Allotments', 'The town cinema', 'The seaside pier', 'A football pitch'], ansIdx: 0, hints: ['Check the very first sentence.', 'Look after "down at".', 'Oak Lane Allotments.'], exp: 'Sentence 0 names the allotments.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [1], paraCue: 'Paragraph 1', prompt: 'Find and copy two words naming the tool Grandad gave Sam.', accepted: ['painted trowel'], hints: ['Check sentence 1.', 'Look right after "my very own".', 'Copy "painted trowel".'], exp: 'Sam received a "painted trowel".' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [2], term: 'disappointed', prompt: 'Why did Sam feel "disappointed" at first?', parts: ['Sam felt disappointed because ', '.'], opts: ['no leaves had grown yet in the plain brown soil', 'it poured heavily with hail', 'Grandad forgot his trowel', 'the teepee fell down'], ans: 'no leaves had grown yet in the plain brown soil', hints: ['Read right after "because" in sentence 2.', 'What did the soil look like?', 'Nothing leafy showed yet.'], exp: 'Sentence 2 explains his feeling directly.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [3], prompt: 'Tap the sentence in paragraph 2 showing Grandad’s wise advice about gardening.', hints: ['Look at the opening of paragraph 2.', 'What secret ingredient did he mention?', 'Sentence 3 praises patience.'], exp: 'Grandad names patience as the secret.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [4], prompt: 'What shape did the bamboo canes form?', opts: ['A flat square', 'A tall green teepee', 'A round wheel', 'A zig-zag fence'], ansIdx: 1, hints: ['Re-read sentence 4.', 'Look at the end of the line.', 'A tall green teepee.'], exp: 'They formed a "tall green teepee".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [4], paraCue: 'Paragraph 2', prompt: 'Find and copy the two words naming what Sam and Grandad ate for lunch.', accepted: ['cheese sandwiches'], hints: ['Check the start of sentence 4.', 'Look right after "heading home for".', 'Copy "cheese sandwiches".'], exp: 'They went home for "cheese sandwiches".' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [6], prompt: 'True or False: Sam checked the forecast to see if frost was coming.', opts: ['True — he expected snow', 'False — he hoped for gentle rain to water the seeds'], ansIdx: 1, hints: ['Read sentence 6 carefully.', 'What weather is promised tomorrow?', 'False — gentle rain.'], exp: 'Gentle rain helps the seeds grow.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [5], term: 'leafy tent', prompt: 'Why does Sam call the climbed bean vines a "leafy tent"?', opts: ['He plans to camp overnight inside it', 'The vines will grow thick enough to form a shady green hideaway', 'It is made of nylon fabric', 'Birds already built nests there'], ansIdx: 1, hints: ['Picture tall canes wrapped in leaves.', 'It is a vivid metaphor.', 'It creates a shady green hideaway.'], exp: 'The metaphor pictures a shady green space.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [0, 6], prompt: 'How does Sam’s mood shift between sentence 2 and sentence 6?', opts: ['From disappointed to excited and hopeful', 'From happy to furious', 'From calm to frightened', 'It stays miserable'], ansIdx: 0, hints: ['Compare "disappointed" with "wake up happily!".', 'How does he feel about the forecast?', 'He ends hopeful and excited.'], exp: 'Grandad’s encouragement lifts Sam’s spirits.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [3], prompt: 'Which word best means "laughed softly with warmth"?', opts: ['chuckled', 'rigged', 'promised', 'planted'], ansIdx: 0, hints: ['Look at how Grandad reacted in sentence 3.', 'Scan the second word of paragraph 2.', '"Chuckled" means laughed softly.'], exp: 'Grandad chuckled kindly.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0, 6], prompt: 'Which clue proves this text is a diary entry?', opts: ['It starts with "Dear Diary," and uses "I" and "my"', 'It has rhyme at every line end', 'It lists character names with colons', 'It contains newspaper headlines'], ansIdx: 0, hints: ['Check the greeting and pronouns.', 'Notice first-person voice.', '"Dear Diary," + first-person pronouns.'], exp: 'Direct address and first-person voice mark a diary.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [1, 4, 5], prompt: 'In which month does Sam expect the runner beans to climb past his chin?', opts: ['May', 'July', 'December', 'February'], ansIdx: 1, hints: ['Check paragraph 2’s final line.', 'Notice "By ___".', 'By July!'], exp: 'Sentence 5 names July.' }
    ])
  }),

  buildPassage({
    id: 'y3_news_hedgehog',
    yearGroup: 'year3',
    topicId: 'reading_y3_nonfiction',
    domain: 'nonfiction',
    genre: 'Newspaper Report — Local UK News',
    title: 'Village Builds First Hedgehog Highway',
    paragraphs: [
      [
        /* 0 */ 'Brampton, Tuesday — Neighbours along Elm Street have cut small square gaps into twelve wooden garden fences to help local hedgehogs travel safely.',
        /* 1 */ 'Experts explain that wild hedgehogs can roam over one mile each night searching for beetles, slugs and shelter.',
        /* 2 */ 'Solid garden fences trap them beside busy roads, forcing the tiny mammals into dangerous traffic.'
      ],
      [
        /* 3 */ 'Year 3 pupils from Brampton Primary designed colourful wooden signposts marking each doorway, measuring exactly thirteen centimetres square.',
        /* 4 */ 'Head gardener Mrs Ali declared: “Creating a simple hedgehog doorway costs nothing, yet it protects our favourite spiky neighbours!”',
        /* 5 */ 'Already two trail cameras have filmed plump hedgehogs squeezing cheerfully between back gardens after dusk.'
      ],
      [
        /* 6 */ 'The parish council believes Brampton’s idea could inspire twenty more British villages before autumn begins.'
      ]
    ],
    questions: makeQs('y3_news1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'How many wooden fences now have hedgehog gaps along Elm Street?', opts: ['Two', 'Twelve', 'Thirteen', 'Twenty'], ansIdx: 1, hints: ['Read sentence 0 carefully.', 'Look before "wooden garden fences".', 'Twelve fences.'], exp: 'Sentence 0 states "twelve".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [1], paraCue: 'Paragraph 1', prompt: 'Find and copy the exact distance hedgehogs can roam each night.', accepted: ['one mile'], hints: ['Check sentence 1.', 'Look right after "roam over".', 'Copy "one mile".'], exp: 'They roam over "one mile".' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [3], prompt: 'How wide is each hedgehog doorway?', opts: ['Five centimetres', 'Thirteen centimetres square', 'One metre', 'Twenty centimetres'], ansIdx: 1, hints: ['Scan paragraph 2, first line.', 'Look for the measurement after "measuring exactly".', 'Thirteen centimetres square.'], exp: 'Sentence 3 gives "thirteen centimetres square".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [5], paraCue: 'Paragraph 2', prompt: 'Find and copy two words naming the equipment that filmed the hedgehogs.', accepted: ['trail cameras'], hints: ['Look at sentence 5.', 'What did "Already two ___" do?', 'Copy "trail cameras".'], exp: '"Trail cameras" captured the footage.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [2], term: 'dangerous', prompt: 'Which word means the opposite of "dangerous"?', parts: ['The opposite of "dangerous" is ', '.'], opts: ['safe', 'solid', 'busy', 'tiny'], ans: 'safe', hints: ['Check what sentence 0 wanted for hedgehogs.', 'Safe vs risky.', '"Safe" is the antonym.'], exp: 'Sentence 0 contrasts "safely" with "dangerous".' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [4], prompt: 'Fact or Opinion: "our favourite spiky neighbours!"', opts: ['Measurable scientific fact', 'An opinion / affectionate quote from Mrs Ali'], ansIdx: 1, hints: ['Does everyone measure a "favourite"?', 'Notice quotation marks showing Mrs Ali’s view.', 'It is Mrs Ali’s opinion.'], exp: '"Favourite" signals personal opinion.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [2], prompt: 'Tap the sentence in paragraph 1 explaining why solid fences are a problem.', hints: ['Look at the last sentence of paragraph 1.', 'Which line mentions busy roads?', 'Sentence 2 explains the traffic danger.'], exp: 'Fences push hedgehogs toward roads.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1], prompt: 'True or False: Hedgehogs only ever stay inside one garden all night.', opts: ['True — they never move far', 'False — they roam over one mile searching for food'], ansIdx: 1, hints: ['Check sentence 1.', 'Read the distance mentioned.', 'False — over one mile.'], exp: 'Sentence 1 proves they travel far.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [0], prompt: 'Why does a newspaper report begin with "Brampton, Tuesday —"?', opts: ['To tell readers where and when the story was reported', 'To rhyme with the headline', 'To list homework', 'To introduce a poem'], ansIdx: 0, hints: ['Think about newspaper datelines.', 'It answers Where and When.', 'Shows location and day.'], exp: 'Datelines orient newspaper readers quickly.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [5], prompt: 'How do we know the Hedgehog Highway is already working?', opts: ['Trail cameras filmed hedgehogs using the gaps', 'The council cancelled the project', 'Roads were dug up', 'Pupils stopped painting signs'], ansIdx: 0, hints: ['Check the final line of paragraph 2.', 'What proof did the cameras give?', 'Cameras filmed them crossing safely.'], exp: 'Sentence 5 provides evidence of success.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [6], term: 'inspire', prompt: 'What does "inspire twenty more British villages" mean?', opts: ['Encourage them to copy the helpful idea', 'Make them close their schools', 'Sell fences to them', 'Stop hedgehogs visiting'], ansIdx: 0, hints: ['Is "inspire" positive or negative?', 'Link it to spreading a good idea.', 'Encourage them to join in.'], exp: 'Inspire means motivate others to act.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 3, 6], prompt: 'Which headline would best fit this article if renamed?', opts: ['Pupils and Neighbours Open Safe Paths for Hedgehogs', 'Local Roads Close Forever', 'Record Snowfall Hits Brampton', 'How to Build a Wooden Kite'], ansIdx: 0, hints: ['Summarise who helped and why.', 'Check the main focus across all paragraphs.', 'Safe paths for hedgehogs.'], exp: 'Headline A captures the whole report.' }
    ])
  }),

  buildPassage({
    id: 'y3_leaf_library',
    yearGroup: 'year3',
    topicId: 'reading_y3_nonfiction',
    domain: 'nonfiction',
    genre: 'Persuasive Leaflet — Community Invite',
    title: 'Join the Meadowbrook Reading Club!',
    paragraphs: [
      [
        /* 0 */ 'Do you love gripping mysteries, funny poems or astonishing space facts?',
        /* 1 */ 'Every Thursday at 3:30 p.m., Meadowbrook Library transforms into an adventure hub for curious readers aged seven to eleven!',
        /* 2 */ 'Best of all, joining is completely free — simply bring your smile and pick any book from our sparkling new shelves.'
      ],
      [
        /* 3 */ 'Each week, friendly volunteers host ten-minute story previews, creative bookmark crafts and exciting quiz challenges.',
        /* 4 */ 'Members who read four books earn a gleaming silver reading badge plus a printed certificate to celebrate at home.',
        /* 5 */ 'Ask a grown-up to pop inside reception before Friday to reserve your welcome pack — spaces fill rapidly!'
      ]
    ],
    questions: makeQs('y3_leaf1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1], prompt: 'When does the Meadowbrook Reading Club meet?', opts: ['Mondays at noon', 'Thursdays at 3:30 p.m.', 'Sundays at 9:00 a.m.', 'Fridays at 5:00 p.m.'], ansIdx: 1, hints: ['Scan sentence 1.', 'Look for the day and time.', 'Thursdays at 3:30 p.m.'], exp: 'Sentence 1 gives the exact slot.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [2], paraCue: 'Paragraph 1', prompt: 'Find and copy two words proving it costs no money to join.', accepted: ['completely free'], hints: ['Check sentence 2.', 'Look right after "joining is".', 'Copy "completely free".'], exp: 'Sentence 2 says "completely free".' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [4], prompt: 'How many books must members read to earn a silver badge?', opts: ['Two', 'Four', 'Ten', 'Twelve'], ansIdx: 1, hints: ['Look at sentence 4.', 'Check the number right before "books".', 'Four books.'], exp: 'Reading four books earns the badge.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [0], prompt: 'Why does the leaflet open with a question ("Do you love…?")?', opts: ['To grab the reader’s attention and make them feel invited', 'Because the library forgot the answer', 'To test spelling rules', 'To list book prices'], ansIdx: 0, hints: ['Think about persuasive leaflet hooks.', 'A direct question speaks straight to "you".', 'It hooks and invites the reader.'], exp: 'Rhetorical questions hook readers immediately.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [0], term: 'gripping', prompt: 'What does "gripping mysteries" mean?', parts: ['"Gripping" means the mysteries are ', '.'], opts: ['so exciting you cannot stop reading', 'soaked in glue', 'too short to finish', 'confusing and boring'], ans: 'so exciting you cannot stop reading', hints: ['Think about holding tightly onto a story.', 'It is a positive word.', 'Very exciting and absorbing.'], exp: 'Gripping means holding your full attention.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [3], paraCue: 'Paragraph 2', prompt: 'Find and copy the two words naming the craft activity.', accepted: ['bookmark crafts', 'creative bookmark crafts'], hints: ['Check sentence 3.', 'Look between "previews," and "and exciting".', 'Copy "bookmark crafts".'], exp: 'Sentence 3 lists "creative bookmark crafts".' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [5], prompt: 'Tap the sentence in paragraph 2 designed to make families sign up quickly.', hints: ['Look at the final line of the leaflet.', 'Which phrase warns that spaces run out?', 'Sentence 5 says "spaces fill rapidly!".'], exp: 'Urgency encourages swift sign-ups.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1], prompt: 'True or False: Only teenagers aged fourteen can attend.', opts: ['True — strictly over twelve', 'False — it is for readers aged seven to eleven'], ansIdx: 1, hints: ['Check the end of sentence 1.', 'Read the age range.', 'False — aged seven to eleven.'], exp: 'Line 1 specifies seven to eleven.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [5], term: 'rapidly', prompt: 'Which word is a synonym for "rapidly"?', opts: ['slowly', 'quickly', 'quietly', 'sadly'], ansIdx: 1, hints: ['Think about spaces filling up before Friday.', 'Rapid = fast.', '"Quickly" matches.'], exp: 'Rapidly means quickly.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [2], prompt: 'Fact or Opinion: "sparkling new shelves"', opts: ['Measurable fact with exact numbers', 'Persuasive description meant to sound appealing'], ansIdx: 1, hints: ['Do shelves literally sparkle like stars?', 'Notice how positive adjectives persuade.', 'It is persuasive descriptive language.'], exp: 'Descriptive adjectives attract readers.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [4], prompt: 'Why might the club offer a badge and printed certificate?', opts: ['To encourage and celebrate pupils’ reading progress', 'Because books run out', 'To replace homework', 'To charge extra later'], ansIdx: 0, hints: ['Read "to celebrate at home".', 'Rewards boost motivation.', 'To celebrate progress.'], exp: 'Rewards motivate young readers.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [1, 2, 5], prompt: 'What is the main purpose of this leaflet?', opts: ['To warn children away from libraries', 'To persuade Year 3–6 pupils to join the free Reading Club', 'To explain how paper is recycled', 'To review one single poem'], ansIdx: 1, hints: ['Notice the friendly tone, benefits and call to action.', 'Who is it written for?', 'Persuading kids to join.'], exp: 'All features aim to recruit club members.' }
    ])
  }),

  buildPassage({
    id: 'y3_pair_weather',
    yearGroup: 'year3',
    topicId: 'reading_y3_nonfiction',
    domain: 'nonfiction',
    genre: 'Paired Text (2h) — Coast vs Hills',
    title: 'Two Views of Winter: The Coast vs The Hills',
    paragraphs: [
      [
        /* 0 */ 'TEXT A — SEASIDE NOTE: Down in sunny Devon, winter feels breezy rather than icy, with salt spray misting the harbour walls.',
        /* 1 */ 'Instead of deep snowdrifts, gull flocks wheel overhead while waves tumble onto wet grey pebbles.',
        /* 2 */ 'Warm ocean currents keep frost rare near the beach, so yellow daffodils sometimes poke up early in February!'
      ],
      [
        /* 3 */ 'TEXT B — PENNINE NOTE: High across the windy Pennines, winter arrives crisp and white, dusting stone sheepfolds in thick frost.',
        /* 4 */ 'Puddles freeze solid until midday, and walkers carry thermal flasks to thaw cold fingers on moorland trails.',
        /* 5 */ 'Yet children cheer loudly when sledges carve smooth tracks down the glowing white hillside.'
      ]
    ],
    questions: makeQs('y3_pair1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'In Text A, which county is described?', opts: ['Kent', 'Devon', 'Norfolk', 'Cumbria'], ansIdx: 1, hints: ['Check Text A’s opening line.', 'Look after "Down in sunny".', 'Devon.'], exp: 'Sentence 0 names Devon.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [2], paraCue: 'Text A', prompt: 'Find and copy two words naming the early flowers seen in February.', accepted: ['yellow daffodils'], hints: ['Check the final line of Text A.', 'Look after "so".', 'Copy "yellow daffodils".'], exp: 'Text A mentions "yellow daffodils".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [4], paraCue: 'Text B', prompt: 'Find and copy two words naming what walkers carry to warm cold fingers.', accepted: ['thermal flasks'], hints: ['Check Text B, sentence 4.', 'Look after "walkers carry".', 'Copy "thermal flasks".'], exp: 'Walkers carry "thermal flasks".' },
      { obj: OBJ.lang, mode: 'mcq', clues: [0, 3], prompt: 'How is winter weather SIMILAR in BOTH Text A and Text B?', opts: ['Both describe windy or breezy air', 'Both have thick snow on beaches', 'Both mention daffodils blooming in ice', 'Both describe desert heat'], ansIdx: 0, hints: ['Compare "breezy" (Text A) and "windy" (Text B).', 'Look for the shared weather word.', 'Both have wind/breezes.'], exp: 'Both locations experience breezy/windy air.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [1, 3], prompt: 'How do the two landscapes DIFFER in winter?', opts: ['Devon has wet pebbles and rare frost; the Pennines have frozen puddles and white frost', 'Devon is higher up than the Pennines', 'Text B describes gulls by a harbour', 'Text A describes sledges on hills'], ansIdx: 0, hints: ['Compare "rare" frost vs "thick frost / freeze solid".', 'Contrast sea coast with high hills.', 'Option A matches both texts.'], exp: 'Coastal warmth contrasts with upland frost.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [2], prompt: 'Tap the sentence in paragraph 1 (Text A) explaining WHY frost stays rare by the beach.', hints: ['Look at the last line of Text A.', 'What keeps the beach milder?', 'Warm ocean currents keep frost rare.'], exp: 'Ocean currents moderate coastal air.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [4], term: 'thaw', prompt: 'What does "thaw cold fingers" mean in Text B?', parts: ['"Thaw" means to ', '.'], opts: ['warm them up from freezing cold', 'hide them in snow', 'wash them in salt water', 'stretch them taller'], ans: 'warm them up from freezing cold', hints: ['Think about thermal flasks filled with hot drink.', 'Opposite of freeze.', 'Warm them back up.'], exp: 'Thaw means melt or warm up.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [5], prompt: 'True or False: Children in Text B dislike the snowy hillsides.', opts: ['True — they stay indoors', 'False — they cheer loudly while sledging'], ansIdx: 1, hints: ['Check the final sentence of Text B.', 'Read how the children react.', 'False — they cheer loudly.'], exp: 'Sentence 5 shows excitement.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [0, 3], prompt: 'Which reader would prefer Text B over Text A for a weekend trip?', opts: ['Someone excited to go sledging in thick snow', 'Someone hoping to spot early beach daffodils', 'Someone afraid of freezing puddles', 'Someone searching for sea gulls'], ansIdx: 0, hints: ['Match the activity in Text B.', 'Which place has snow for sledges?', 'Sledging fans pick Text B.'], exp: 'Text B features snow and sledging.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [1], term: 'wheel', prompt: 'In Text A, what does "gull flocks wheel overhead" suggest?', opts: ['The gulls circle smoothly in the sky', 'The gulls ride bicycles', 'The gulls sleep inside nests', 'The gulls sink into waves'], ansIdx: 0, hints: ['Picture birds gliding in circles.', 'Like a turning wheel in the air.', 'Circling smoothly overhead.'], exp: '"Wheel" evokes circular flight.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 3, 5], prompt: 'Why did the author place Text A and Text B side by side?', opts: ['To compare how different British places experience the same season', 'To prove winter never happens in Britain', 'To advertise wool hats', 'To explain how rivers flood'], ansIdx: 0, hints: ['Both texts are about winter in the UK.', 'One is coastal, one is upland.', 'To compare two British winters.'], exp: 'Paired texts highlight geographic contrast (2h).' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1, 5], prompt: 'Which text mentions people playing outside?', opts: ['Text A only', 'Text B only (children sledging)', 'Neither text', 'Both mention football'], ansIdx: 1, hints: ['Scan Text A for children.', 'Now scan Text B sentence 5.', 'Text B mentions children sledging.'], exp: 'Only Text B mentions children playing.' }
    ])
  })
];
