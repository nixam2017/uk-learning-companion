/**
 * Sprint 09 — 6 Additional Year 6 SATs-Grade Reading Passages
 * (Classic Myth, Playscript, Historical Diary, Newspaper Report, Persuasive Leaflet, Paired-Text 2h).
 */

import { buildPassage } from './curriculum.js';

const OBJ = {
  vocab: 'reading.year6.vocab_2a',
  retrieval: 'reading.year6.retrieval_2b',
  summary: 'reading.year6.summary_2c',
  inference: 'reading.year6.inference_2d',
  lang: 'reading.year6.language_2g'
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

export const Y6_EXTRA_PASSAGES = [
  buildPassage({
    id: 'y6_myth_icarus',
    yearGroup: 'year6',
    topicId: 'reading_y6_fiction',
    domain: 'fiction',
    genre: 'KS2 SATs — Classic Myth Retelling',
    title: 'The Craftsman of Crete',
    paragraphs: [
      [
        /* 0 */ 'Imprisoned inside a towering limestone citadel, Daedalus bound sea-bird feathers to wooden frames with warm beeswax.',
        /* 1 */ 'Before launching from the parapet, he gripped his son’s shoulders and cautioned: “Fly neither too low where spray weighs us down, nor too high where solar heat melts every joint.”',
        /* 2 */ 'Icarus nodded solemnly, yet the thrill of weightless flight quickly dissolved his father’s warning.'
      ],
      [
        /* 3 */ 'Giddy with triumph, the youth spiralled higher above the glittering Aegean until golden feathers drifted downward like autumn ash.',
        /* 4 */ 'Daedalus wheeled frantically behind him, watching helplessly as pride undid his finest engineering.',
        /* 5 */ 'Ever since, travellers crossing that bright expanse recall how ambition untempered by restraint ends in ruin.'
      ]
    ],
    questions: makeQs('y6_myth1', [
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [0], paraCue: 'Paragraph 1', prompt: 'Find and copy two words naming the material used to bind the feathers.', accepted: ['warm beeswax'], hints: ['Check the final phrase of sentence 0.', 'Look after "with".', 'Copy "warm beeswax".'], exp: 'Daedalus used "warm beeswax".' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [1], term: 'cautioned', prompt: 'In paragraph 1, "cautioned" is closest in meaning to…', parts: ['"Cautioned" means he ', '.'], opts: ['warned carefully', 'cheered loudly', 'whispered rudely', 'ordered cruelly'], ans: 'warned carefully', hints: ['Check the content of his speech about flying too low/high.', 'Caution = careful warning.', 'Warned carefully.'], exp: 'Daedalus warns Icarus of two hazards.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1], prompt: 'What two dangers did Daedalus warn Icarus to avoid?', opts: ['Dark fog and lightning', 'Sea spray below and solar heat above', 'Eagles and cliffs', 'Strong winds and hail'], ansIdx: 1, hints: ['Read sentence 1 closely.', 'Compare "too low" vs "too high".', 'Spray below, heat above.'], exp: 'Both extremes ruin the wings.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [2], prompt: 'Tap the sentence in paragraph 1 marking the exact moment Icarus stopped listening to reason.', hints: ['Look at the last line of paragraph 1.', 'Where does thrill dissolve warning?', 'Sentence 2 shows his shift.'], exp: 'Thrill dissolves his father’s warning.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [3], term: 'like autumn ash', prompt: 'What mood does the simile "drifted downward like autumn ash" create?', opts: ['Joyful celebration', 'Quiet tragedy and inevitable loss', 'Comic silliness', 'Sudden boredom'], ansIdx: 1, hints: ['Picture dead grey ash falling softly.', 'Does autumn ash feel joyful or bleak?', 'Quiet tragedy and loss.'], exp: 'Ash suggests burnt ruin and finality.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [3], term: 'giddy', prompt: 'What does "Giddy with triumph" suggest about Icarus?', opts: ['So dizzyingly excited he lost sensible judgement', 'Sick from sea motion', 'Terrified of heights', 'Deeply exhausted'], ansIdx: 0, hints: ['Pair "giddy" with "triumph".', 'Excitement clouded his thinking.', 'Over-excited and reckless.'], exp: 'Giddy excitement leads to his fall.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [0], paraCue: 'Paragraph 1', prompt: 'Find and copy the two words describing the prison tower.', accepted: ['towering limestone', 'towering limestone citadel'], hints: ['Look near the start of sentence 0.', 'Scan after "inside a".', 'Copy "towering limestone".'], exp: 'It is a "towering limestone citadel".' },
      { obj: OBJ.inference, mode: 'mcq', clues: [4], prompt: 'How does Daedalus feel watching Icarus climb?', opts: ['Proud and amused', 'Desperate and powerless', 'Angry and vengeful', 'Uninterested'], ansIdx: 1, hints: ['Notice "wheeled frantically" and "helplessly".', 'Can he reach his son?', 'Desperate and powerless.'], exp: '"Frantically" and "helplessly" show despair.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'Fact or Opinion: "pride undid his finest engineering."', opts: ['Historical date fact', 'Narrator’s interpretive judgement (opinion)'], ansIdx: 1, hints: ['Can "pride undid" be measured numerically?', 'It explains the cause morally.', 'Narrator’s interpretation.'], exp: 'Expresses the myth’s theme rather than a measurement.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [1, 2, 5], prompt: 'Which phrase captures the central warning of the myth?', opts: ['Avoid limestone towers', 'Ambition untempered by restraint ends in ruin', 'Never use beeswax outdoors', 'Always fly at dawn'], ansIdx: 1, hints: ['Check the closing sentence.', 'Look at the final nine words.', 'Ambition without restraint leads to ruin.'], exp: 'Sentence 5 states the timeless moral.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [5], term: 'untempered', prompt: 'In the final sentence, "untempered by restraint" means…', opts: ['Not softened or controlled by self-discipline', 'Not heated properly', 'Painted bright gold', 'Carved slowly'], ansIdx: 0, hints: ['Contrast "ambition" with "restraint".', 'What happens without balance?', 'Uncontrolled by self-discipline.'], exp: 'Untempered means unchecked.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 3, 4], prompt: 'Why is the title "The Craftsman of Crete" fitting?', opts: ['It highlights Daedalus’s ingenuity alongside the tragedy of his invention failing', 'It focuses only on maps of Greece', 'It ignores Icarus completely', 'It advertises wax'], ansIdx: 0, hints: ['Who is the craftsman?', 'Notice both skill and tragic consequence.', 'Frames both genius and tragedy.'], exp: 'Centres Daedalus as inventor and grieving father.' }
    ])
  }),

  buildPassage({
    id: 'y6_play_observatory',
    yearGroup: 'year6',
    topicId: 'reading_y6_fiction',
    domain: 'fiction',
    genre: 'KS2 SATs — Playscript',
    title: 'Signal at the Observatory',
    paragraphs: [
      [
        /* 0 */ 'SETTING: A windswept hilltop dome at dusk. Brass telescopes point upward through a narrow slit in the roof.',
        /* 1 */ 'DR PATEL: (checking the barometer sharply) The squall is closing faster than predicted — seal the shutter before rain ruins the lens!',
        /* 2 */ 'TARIQ: (pointing toward the monitor) Hold on — a faint repeating pulse just crossed sector four!'
      ],
      [
        /* 3 */ 'DR PATEL: (hesitating, torn between storm and discovery) Twelve seconds of calibration could prove our comet theory… yet one droplet wrecks a century-old mirror.',
        /* 4 */ 'TARIQ: (steadily pressing Save) We already captured the raw telemetry! Seal the dome now and analyse the trace safely indoors.'
      ]
    ],
    questions: makeQs('y6_play1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'What time of day does the scene occur?', opts: ['Midday', 'Dusk', 'Dawn', 'Noon'], ansIdx: 1, hints: ['Check the SETTING line.', 'Look after "hilltop dome at".', 'Dusk.'], exp: 'Sentence 0 states "at dusk".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [2], paraCue: 'Paragraph 1', prompt: 'Find and copy three words describing what crossed sector four.', accepted: ['faint repeating pulse'], hints: ['Check Tariq’s line in paragraph 1.', 'Look after "Hold on — a".', 'Copy "faint repeating pulse".'], exp: 'A "faint repeating pulse" appeared.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [3], term: 'calibration', prompt: 'What does "calibration" refer to in this scientific setting?', parts: ['"Calibration" means ', '.'], opts: ['finely adjusting instruments for accurate readings', 'painting the brass roof', 'packing away notebooks', 'turning off the heating'], ans: 'finely adjusting instruments for accurate readings', hints: ['Think about telescope alignment.', 'It takes twelve seconds to tune.', 'Adjusting for accuracy.'], exp: 'Calibration fine-tunes scientific gear.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [3], prompt: 'Tap the line in paragraph 2 showing Dr Patel’s inner dilemma.', hints: ['Look at paragraph 2, first line.', 'Notice "torn between storm and discovery".', 'Sentence 3 captures the conflict.'], exp: 'She weighs discovery against damage.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [1, 3], prompt: 'How do the stage directions contrast Dr Patel and Tariq?', opts: ['Dr Patel is urgent and torn; Tariq stays calm and practical', 'Both panic and flee', 'Tariq ignores the science', 'Dr Patel falls asleep'], ansIdx: 0, hints: ['Compare "(checking... sharply)" and "(hesitating)" with "(steadily pressing Save)".', 'Notice the adverbs.', 'Urgency vs calm problem-solving.'], exp: 'Adverbs distinguish character composure.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [3], prompt: 'How old is the telescope mirror Dr Patel fears damaging?', opts: ['Ten years old', 'A century old (100 years)', 'Two years old', 'Brand new'], ansIdx: 1, hints: ['Look at the hyphenated phrase before "mirror".', 'Century = 100 years.', 'A century old.'], exp: 'Line 3 calls it a "century-old mirror".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [4], paraCue: 'Paragraph 2', prompt: 'Find and copy the two words naming the recorded data Tariq saved.', accepted: ['raw telemetry'], hints: ['Check Tariq’s second line.', 'Look after "captured the".', 'Copy "raw telemetry".'], exp: 'He saved "raw telemetry".' },
      { obj: OBJ.inference, mode: 'mcq', clues: [4], prompt: 'Why did Tariq’s solution end the argument cleanly?', opts: ['They kept the discovery data AND protected the mirror', 'It made the storm vanish', 'He switched off the electricity', 'He left the shutter open'], ansIdx: 0, hints: ['Look at both halves of sentence 4.', 'Data saved + shutter sealed.', 'Achieved both goals safely.'], exp: 'Practical thinking resolved the dilemma.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1], prompt: 'True or False: The storm arrived slower than the forecast expected.', opts: ['True — hours late', 'False — it closed faster than predicted'], ansIdx: 1, hints: ['Check Dr Patel’s first line.', 'Compare "faster" vs "slower".', 'False — faster than predicted.'], exp: 'Line 1 says "closing faster".' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [1], term: 'squall', prompt: 'Which synonym best replaces "squall"?', opts: ['Sudden fierce wind/rain storm', 'Gentle breeze', 'Heatwave', 'Thick snowdrift'], ansIdx: 0, hints: ['Notice rain threatens the lens.', 'Squalls move in rapidly.', 'Sudden fierce storm.'], exp: 'A squall is a sharp gusty storm.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [2, 3, 4], prompt: 'What scientific value does this play illustrate best?', opts: ['Preserving reliable equipment and data beats reckless haste', 'Ignore weather warnings', 'Never save computer files', 'Guess rather than measure'], ansIdx: 0, hints: ['Consider what Tariq protected.', 'Both mirror and evidence survived.', 'Safety + data preservation.'], exp: 'Smart planning preserves both instrument and evidence.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [3], prompt: 'Why does the playwright include an ellipsis ("comet theory…")?', opts: ['To show Dr Patel trailing off mid-thought while torn', 'Because text failed to print', 'To list items', 'To indicate laughter'], ansIdx: 0, hints: ['Notice the pause right before "yet".', 'Ellipsis marks hesitation.', 'Shows her conflicted pause.'], exp: 'Ellipsis captures hesitation under pressure.' }
    ])
  }),

  buildPassage({
    id: 'y6_diary_blitz',
    yearGroup: 'year6',
    topicId: 'reading_y6_fiction',
    domain: 'fiction',
    genre: 'KS2 SATs — Historical Diary',
    title: 'Ellen’s Evacuation Journal, Autumn 1940',
    paragraphs: [
      [
        /* 0 */ '12th September 1940 — The cardboard name-tag chafed my neck all along the crowded London platform, yet Mum pinched my cheek and insisted we were going on a grand countryside adventure.',
        /* 1 */ 'I knew better when I glimpsed her trembling hands folding my woollen cardigan twice over before the whistle shrieked.',
        /* 2 */ 'Hours later, smoke yielded to emerald lanes, and Mrs Briggs welcomed us into a cottage fragrant with woodsmoke and baking apples.'
      ],
      [
        /* 3 */ 'Everything feels strangely silent without searchlight hum or distant sirens; tonight only owls call beyond the orchard hedge.',
        /* 4 */ 'Even though homesickness aches quietly beneath my ribs, I vow to write Mum every Sunday until the skies clear again.'
      ]
    ],
    questions: makeQs('y6_dia1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'Where did Ellen’s train journey begin?', opts: ['Bristol', 'London', 'Cardiff', 'Edinburgh'], ansIdx: 1, hints: ['Scan sentence 0.', 'Look before "platform".', 'London.'], exp: 'Sentence 0 says "crowded London platform".' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [0], paraCue: 'Paragraph 1', prompt: 'Find and copy two words describing the tag around Ellen’s neck.', accepted: ['cardboard name-tag'], hints: ['Check the opening of sentence 0.', 'Look right after "The".', 'Copy "cardboard name-tag".'], exp: 'Evacuees wore a "cardboard name-tag".' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [1], prompt: 'Tap the sentence in paragraph 1 revealing Mum was secretly worried despite sounding cheerful.', hints: ['Look at sentence 1.', 'Check her hands.', 'Trembling hands gave away her worry.'], exp: 'Her trembling hands belie her bright words.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [2], term: 'smoke yielded to emerald lanes', prompt: 'What does "smoke yielded to emerald lanes" emphasise?', opts: ['The city factories followed them', 'The stark shift from gritty industrial London to fresh green countryside', 'They passed a volcano', 'The train stopped underground'], ansIdx: 1, hints: ['Contrast "smoke" with "emerald lanes".', 'Yielded = gave way to.', 'City grime shifted to greenery.'], exp: 'Visual contrast stresses how different rural life felt.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [0], term: 'chafed', prompt: 'What does "chafed" mean in sentence 0?', parts: ['"Chafed" means it ', '.'], opts: ['rubbed uncomfortably against her skin', 'shone like gold', 'smelt of apples', 'drifted gently'], ans: 'rubbed uncomfortably against her skin', hints: ['Picture stiff cardboard string on a neck.', 'Physical irritation.', 'Rubbed uncomfortably.'], exp: 'Chafed means rubbed sore.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [2], paraCue: 'Paragraph 1', prompt: 'Find and copy the two words describing the scent inside Mrs Briggs’s cottage.', accepted: ['woodsmoke and baking apples'], hints: ['Check the end of sentence 2.', 'Look after "fragrant with".', 'Copy "woodsmoke and baking apples".'], exp: 'Sentence 2 names both scents.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [3], prompt: 'Why did the quiet countryside feel "strangely silent" to Ellen?', opts: ['She was used to wartime sirens and searchlights in London', 'Her ears were blocked', 'Nobody lived in the village', 'The cottage had no clock'], ansIdx: 0, hints: ['Re-read sentence 3 carefully.', 'Compare what is missing tonight.', 'Absence of wartime noise felt odd.'], exp: 'Contrast with city Blitz noises felt unfamiliar.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [4], prompt: 'True or False: Ellen promises to write to her mother every single Sunday.', opts: ['True — she vows to write every Sunday', 'False — she only writes once a year'], ansIdx: 0, hints: ['Check the final sentence.', 'Read after "I vow to".', 'True — every Sunday.'], exp: 'Sentence 4 confirms every Sunday.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [4], term: 'vow', prompt: 'Which formal synonym replaces "vow"?', opts: ['promise firmly', 'whisper nervously', 'forget quickly', 'doubt'], ansIdx: 0, hints: ['Is a vow casual or solemn?', 'Strong commitment.', 'Promise firmly.'], exp: 'Vow means solemnly promise.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [4], term: 'aches quietly beneath my ribs', prompt: 'What emotion is described by "homesickness aches quietly beneath my ribs"?', opts: ['Persistent longing for home and family', 'Sudden anger', 'Physical broken bone', 'Excitement to stay away forever'], ansIdx: 0, hints: ['Notice "homesickness" paired with "aches".', 'It is a gentle, steady sadness.', 'Longing for home.'], exp: 'Physical metaphor conveys emotional grief.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 2, 4], prompt: 'Which theme weaves all five sentences together?', opts: ['Bravery and warmth amid painful wartime separation', 'Train timetables', 'How to bake apple pies', 'Owl migration'], ansIdx: 0, hints: ['Balance fear/separation with Mrs Briggs’s kindness and Ellen’s promise.', 'Whole emotional arc.', 'Bravery and warmth despite separation.'], exp: 'Captures the historical emotional core.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0, 1], prompt: 'Which historical period is confirmed by the date and details?', opts: ['Victorian era', 'Second World War (Home Front evacuation)', 'Roman Britain', 'Tudor period'], ansIdx: 1, hints: ['Check "1940", "name-tag", "sirens", "searchlight".', 'September 1940 = WWII.', 'Second World War.'], exp: 'Details pinpoint the 1940 Blitz evacuation.' }
    ])
  }),

  buildPassage({
    id: 'y6_news_roman',
    yearGroup: 'year6',
    topicId: 'reading_y6_nonfiction',
    domain: 'nonfiction',
    genre: 'KS2 SATs — Newspaper Report',
    title: 'Rare Roman Mosaic Unearthed Beneath School Playing Field',
    paragraphs: [
      [
        /* 0 */ 'Colchester, 18th October — Builders digging drainage trenches behind Oakfield Academy halted abruptly yesterday after uncovering thousands of terracotta, chalk and slate tiles arranged in an intricate geometric border.',
        /* 1 */ 'County archaeologists estimate the floor once adorned a prosperous fourth-century villa dining room nearly 1,700 years ago.',
        /* 2 */ 'Lead digger Dr Marcus Lowe called the find “remarkably intact, offering a vivid window onto daily family life in Roman Essex.”'
      ],
      [
        /* 3 */ 'Until conservation teams finish documenting each square, lessons continue normally while pupils watch safely from a fenced gallery.',
        /* 4 */ 'Critics wonder whether repairs will delay the planned running track; however, governors insist that preserving national heritage must come first.'
      ]
    ],
    questions: makeQs('y6_news1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0], prompt: 'Why were builders originally digging behind Oakfield Academy?', opts: ['To search for gold', 'To dig drainage trenches', 'To plant trees', 'To lay railway lines'], ansIdx: 1, hints: ['Read sentence 0.', 'Look after "Builders digging".', 'Drainage trenches.'], exp: 'Work was for drainage trenches.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [1], paraCue: 'Paragraph 1', prompt: 'Find and copy the exact age archaeologists estimate for the floor.', accepted: ['nearly 1,700 years ago', '1,700 years ago'], hints: ['Check the end of sentence 1.', 'Scan for the four-digit number.', 'Copy "nearly 1,700 years ago".'], exp: 'Sentence 1 gives "nearly 1,700 years ago".' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [1], term: 'prosperous', prompt: 'What does "prosperous" imply about the Roman family?', parts: ['"Prosperous" implies they were ', '.'], opts: ['wealthy and successful', 'struggling in poverty', 'living in wooden tents', 'newly arrived sailors'], ans: 'wealthy and successful', hints: ['A villa mosaic was expensive to commission.', 'Prosper = thrive.', 'Wealthy and successful.'], exp: 'Prosperous indicates wealth.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [2], prompt: 'Fact or Opinion: "remarkably intact, offering a vivid window onto daily family life"', opts: ['A purely numeric measurement', 'Dr Lowe’s expert evaluation (opinion)'], ansIdx: 1, hints: ['Notice "remarkably" and "vivid window" inside quotes.', 'Evaluative adjectives.', 'Expert opinion.'], exp: 'Adjectives like "remarkably" signal opinion.' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [4], prompt: 'Tap the sentence in paragraph 2 presenting two competing viewpoints about the discovery.', hints: ['Look at the final sentence.', 'Contrast critics vs governors.', 'Sentence 4 weighs track delay vs heritage.'], exp: 'Shows balanced journalistic reporting.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [0], paraCue: 'Paragraph 1', prompt: 'Find and copy two words describing the border pattern of the tiles.', accepted: ['intricate geometric', 'intricate geometric border'], hints: ['Check the end of sentence 0.', 'Look before "border".', 'Copy "intricate geometric".'], exp: 'Sentence 0 calls it "intricate geometric border".' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [0], term: 'abruptly', prompt: 'What does "halted abruptly" suggest?', opts: ['Stopped suddenly and unexpectedly', 'Finished slowly on schedule', 'Packed politely next morning', 'Worked twice as fast'], ansIdx: 0, hints: ['Think about discovering ancient tiles mid-dig.', 'Abrupt = sudden.', 'Stopped suddenly.'], exp: 'They froze work immediately.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [3], prompt: 'True or False: School lessons were cancelled indefinitely while digging continues.', opts: ['True — the school shut down', 'False — lessons continue normally while pupils view safely'], ansIdx: 1, hints: ['Check sentence 3.', 'Look right after the comma.', 'False — lessons continue normally.'], exp: 'Classes run normally.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [2], term: 'vivid window', prompt: 'Why does Dr Lowe call the mosaic a "vivid window"?', opts: ['It lets daylight into the school', 'It clearly helps historians picture how Roman families lived', 'It is made of glass', 'It faces south'], ansIdx: 1, hints: ['Is a stone floor literally glass?', 'Metaphor for seeing into the past.', 'Helps picture Roman life.'], exp: 'Metaphor links floor details to historical insight.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [3, 4], prompt: 'Why did the school set up a "fenced gallery" for pupils?', opts: ['To keep children safe while protecting fragile archaeology', 'To charge tickets to Year 3', 'To hide the tiles permanently', 'To store sports cones'], ansIdx: 0, hints: ['Think about both student safety and preserving ancient tiles.', 'Two goals solved together.', 'Safety plus conservation.'], exp: 'Protects both pupils and artefacts.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [4], term: 'heritage', prompt: 'Which meaning fits "national heritage"?', opts: ['Valued history and traditions passed down across generations', 'Modern playground equipment', 'Weekly spelling lists', 'Weather records'], ansIdx: 0, hints: ['Connect to preserving a 1,700-year-old villa.', 'Shared cultural history.', 'History passed down.'], exp: 'Heritage means shared historic legacy.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 2, 4], prompt: 'Which word best describes the overall tone of this newspaper article?', opts: ['Balanced, informative and respectful', 'Angry and panicked', 'Playful nursery rhyme', 'Sarcastic and rude'], ansIdx: 0, hints: ['Notice factual dateline, expert quote, and both sides noted.', 'Classic broadsheet style.', 'Balanced and informative.'], exp: 'Maintains objective journalistic balance.' }
    ])
  }),

  buildPassage({
    id: 'y6_leaf_plastic',
    yearGroup: 'year6',
    topicId: 'reading_y6_nonfiction',
    domain: 'nonfiction',
    genre: 'KS2 SATs — Persuasive Leaflet',
    title: 'Refill, Reuse, Protect Our Estuary',
    paragraphs: [
      [
        /* 0 */ 'Every single minute, hundreds of discarded drinks bottles wash down urban drains and drift into fragile British estuaries.',
        /* 1 */ 'Sunlight fragments plastic into microscopic specks mistaken for plankton by young sea trout and wading birds.',
        /* 2 */ 'Switching to one sturdy refillable flask replaces over two hundred disposable bottles per pupil every school year.'
      ],
      [
        /* 3 */ 'Wait — imagine what our riverbanks would resemble if every family pledged just one swap this term!',
        /* 4 */ 'Sign the Estuary Charter online today, locate free refill fountains across town, and help restore crystal-clear tidal waters for future generations.'
      ]
    ],
    questions: makeQs('y6_leaf1', [
      { obj: OBJ.retrieval, mode: 'mcq', clues: [2], prompt: 'Roughly how many disposable bottles can ONE refillable flask replace per pupil each year?', opts: ['Fifty', 'Over two hundred', 'One thousand', 'Twenty'], ansIdx: 1, hints: ['Check sentence 2.', 'Look after "replaces".', 'Over two hundred.'], exp: 'Line 2 cites over 200 bottles.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [1], paraCue: 'Paragraph 1', prompt: 'Find and copy two words describing the broken-down plastic bits.', accepted: ['microscopic specks'], hints: ['Check sentence 1.', 'Look after "plastic into".', 'Copy "microscopic specks".'], exp: 'It breaks into "microscopic specks".' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [1], term: 'fragments', prompt: 'Here, "fragments" is used as a VERB meaning…', parts: ['"Fragments" means sunlight ', ' the plastic.'], opts: ['breaks it into tiny pieces', 'melts it into glass', 'recycles it cleanly', 'paints it silver'], ans: 'breaks it into tiny pieces', hints: ['Think of a fragment (small shard).', 'Action of breaking apart.', 'Breaks into tiny pieces.'], exp: 'Verb meaning shatter/break down.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [0], prompt: 'Why does the author begin with "Every single minute…"?', opts: ['To create immediate urgency and scale', 'To confuse readers about time', 'To quote a poem', 'To introduce a diary'], ansIdx: 0, hints: ['Notice how frequent "every single minute" feels.', 'Persuasive urgency.', 'Immediate urgency and scale.'], exp: 'Frequency amplifies concern.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [4], paraCue: 'Paragraph 2', prompt: 'Find and copy the two words describing the goal for tidal waters.', accepted: ['crystal-clear tidal', 'crystal-clear tidal waters'], hints: ['Check the final line.', 'Look after "restore".', 'Copy "crystal-clear tidal waters".'], exp: 'Aims for "crystal-clear tidal waters".' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [1], prompt: 'Tap the sentence in paragraph 1 explaining why estuary wildlife is directly harmed.', hints: ['Look at sentence 1.', 'Which creatures mistake plastic for food?', 'Young sea trout and wading birds.'], exp: 'Microplastics mimic plankton.' },
      { obj: OBJ.lang, mode: 'mcq', clues: [3], prompt: 'What persuasive device is used in sentence 3 ("imagine what our riverbanks would resemble…")?', opts: ['Inclusive invitation ("our") + hopeful visualisation', 'Threatening insult', 'Neutral scientific table', 'Rhyming couplet'], ansIdx: 0, hints: ['Notice "our" and "imagine".', 'It pictures positive collective impact.', 'Inclusive hopeful visualisation.'], exp: 'Direct appeal + collective pronoun.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [4], prompt: 'True or False: Refill fountains across town charge a fee.', opts: ['True — expensive tokens', 'False — the leaflet calls them free refill fountains'], ansIdx: 1, hints: ['Read sentence 4 closely.', 'Check the word before "refill fountains".', 'False — free.'], exp: 'Sentence 4 calls them "free".' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [0, 3], prompt: 'Fact or Opinion: "Wait — imagine what our riverbanks would resemble…"', opts: ['Statistical fact', 'Persuasive appeal / call to imagination'], ansIdx: 1, hints: ['Does "imagine" state a proved number?', 'Persuasive hook.', 'Persuasive appeal.'], exp: 'Appeals emotionally to possibility.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [0], term: 'discarded', prompt: 'Which synonym best matches "discarded"?', opts: ['thrown away', 'polished carefully', 'collected safely', 'repaired'], ansIdx: 0, hints: ['Where did the bottles wash from?', 'Discard = throw out.', 'Thrown away.'], exp: 'Discarded means cast aside.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [2, 3], prompt: 'Why does the leaflet suggest starting with "just one swap"?', opts: ['A small achievable step feels easy for families to try right away', 'Because recycling is illegal', 'Because flasks break daily', 'Only one person lives nearby'], ansIdx: 0, hints: ['Compare big demands vs one easy change.', 'Lowers barrier to action.', 'Makes action feel achievable.'], exp: 'Small steps encourage participation.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 2, 4], prompt: 'Which imperative verbs drive the call to action in the final line?', opts: ['Sign, locate and help', 'Wash, break and drift', 'Wait, forget and stop', 'Swim, catch and sail'], ansIdx: 0, hints: ['Check sentence 4 verbs.', 'Look at the three command actions.', 'Sign, locate and help.'], exp: 'Command trio closes the leaflet strongly.' }
    ])
  }),

  buildPassage({
    id: 'y6_pair_rail',
    yearGroup: 'year6',
    topicId: 'reading_y6_nonfiction',
    domain: 'nonfiction',
    genre: 'KS2 SATs Paired Text (2h) — Comparison',
    title: 'Steam vs Electric: Two Rail Journeys Across Britain',
    paragraphs: [
      [
        /* 0 */ 'TEXT A — 1898 CHRONICLE: A billowing plume of white coal smoke trailed across Yorkshire viaducts while pistons pounded rhythmically inside the brass-trimmed locomotive.',
        /* 1 */ 'Passengers rattled inside oak compartments, wiping fine soot from velvet seats yet marvelling at cutting forty-hour coach journeys down to five.'
      ],
      [
        /* 2 */ 'TEXT B — MODERN GUIDE: Gliding silently beneath overhead wires, today’s streamlined electric trains reach 125 mph without releasing exhaust smoke along valley stations.',
        /* 3 */ 'Automated announcements, quiet charging sockets and accessible level doors turn commutes into calm spaces for reading or working.'
      ]
    ],
    questions: makeQs('y6_pair1', [
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [0], paraCue: 'Text A', prompt: 'Find and copy two words describing the smoke in 1898.', accepted: ['white coal', 'white coal smoke'], hints: ['Check sentence 0.', 'Look after "plume of".', 'Copy "white coal smoke".'], exp: 'Text A notes "white coal smoke".' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [2], prompt: 'What top speed is mentioned for modern electric trains?', opts: ['55 mph', '100 mph', '125 mph', '200 mph'], ansIdx: 2, hints: ['Check Text B, sentence 2.', 'Look after "reach".', '125 mph.'], exp: 'Sentence 2 states "125 mph".' },
      { obj: OBJ.lang, mode: 'mcq', clues: [0, 2], prompt: 'How does the sound contrast between Text A and Text B?', opts: ['Pistons "pounded rhythmically" vs "Gliding silently"', 'Both roar identically', 'Text B mentions brass bells', 'Text A describes total silence'], ansIdx: 0, hints: ['Compare verb phrases in sentences 0 and 2.', 'Pounding vs gliding silently.', 'Loud rhythm vs quiet glide.'], exp: 'Strong auditory contrast (2h).' },
      { obj: OBJ.lang, mode: 'mcq', clues: [1, 2], prompt: 'How do the two trains differ environmentally?', opts: ['Steam emitted coal smoke and soot; electric trains release no exhaust smoke at stations', 'Electric trains burn more coal', 'Steam trains used overhead wires', 'Neither affects air quality'], ansIdx: 0, hints: ['Compare "soot" in Text A vs "without releasing exhaust smoke" in Text B.', 'Check pollution clues.', 'Steam emitted soot; electric avoids exhaust.'], exp: 'Clean air vs coal soot.' },
      { obj: OBJ.retrieval, mode: 'find-and-copy', clues: [3], paraCue: 'Text B', prompt: 'Find and copy two words naming the door feature aiding access.', accepted: ['accessible level', 'accessible level doors'], hints: ['Check sentence 3.', 'Look before "doors".', 'Copy "accessible level doors".'], exp: 'Mentions "accessible level doors".' },
      { obj: OBJ.inference, mode: 'passage-evidence', clues: [1], prompt: 'Tap the sentence in paragraph 1 (Text A) showing why Victorian travellers STILL admired steam trains despite the soot.', hints: ['Look at sentence 1.', 'Check the journey-time comparison.', 'Forty-hour trips shrank to five.'], exp: 'Speed transformed travel dramatically.' },
      { obj: OBJ.vocab, mode: 'cloze', clues: [2], term: 'streamlined', prompt: 'What does "streamlined" mean in Text B?', parts: ['"Streamlined" means shaped smoothly to ', '.'], opts: ['cut easily through the air with less drag', 'carry heavy coal wagons', 'hold oak tables', 'stop quickly in snow'], ans: 'cut easily through the air with less drag', hints: ['Think about aerodynamics of high-speed trains.', 'Smooth sleek profile.', 'Cut smoothly through air.'], exp: 'Streamlined reduces air resistance.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1, 3], prompt: 'What similarity links passengers’ experiences in BOTH eras?', opts: ['Both texts highlight improved travel comfort/convenience for their era', 'Both required wiping soot off velvet', 'Both offer charging sockets', 'Both took forty hours'], ansIdx: 0, hints: ['Victorian trains beat slow coaches; modern trains offer calm workspaces.', 'Compare progress in each era.', 'Each upgraded travel for its time.'], exp: 'Both portray leap-forward convenience.' },
      { obj: OBJ.retrieval, mode: 'mcq', clues: [1], prompt: 'True or False: Coach journeys took five hours before steam trains.', opts: ['True — coaches were faster', 'False — coaches took forty hours while steam cut it to five'], ansIdx: 1, hints: ['Re-read the end of sentence 1.', 'Check which mode was forty vs five.', 'False — coaches took forty.'], exp: 'Steam slashed 40 hours to 5.' },
      { obj: OBJ.vocab, mode: 'mcq', clues: [0], term: 'billowing', prompt: 'Which image best fits "billowing plume"?', opts: ['Large swirling cloud rising and swelling upward', 'Thin frozen icicle', 'Tiny straight pencil line', 'Flat puddle'], ansIdx: 0, hints: ['Picture steam curling out of a funnel.', 'Swelling outward.', 'Large swirling cloud.'], exp: 'Billowing means rolling/swelling.' },
      { obj: OBJ.inference, mode: 'mcq', clues: [0, 3], prompt: 'Which reader task best suits BOTH texts together?', opts: ['Comparing how technology reshaped passenger comfort and cleanliness over time', 'Counting oak trees in Yorkshire', 'Fixing brass valves', 'Mapping underground lines'], ansIdx: 0, hints: ['Think of SATs 2h comparison questions.', '1898 vs today.', 'Tech evolution over time.'], exp: 'Paired texts foreground historical progress.' },
      { obj: OBJ.summary, mode: 'mcq', clues: [0, 1, 2, 3], prompt: 'Which word best contrasts the interior mood of Text A vs Text B?', opts: ['Rattling and sooty vs calm and quiet', 'Cold and dark vs smoky and loud', 'Empty vs crowded', 'Dangerous vs unfinished'], ansIdx: 0, hints: ['Check "rattled / soot" vs "calm spaces / silently".', 'Match adjectives directly.', 'Rattling/sooty vs calm/quiet.'], exp: 'Exact tonal contrast across the texts.' }
    ])
  })
];
