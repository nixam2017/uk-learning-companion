/**
 * Parametric Combinatorial Generators & Expanded Banks for UK KS2 Grammar & Punctuation (Year 3 & Year 6).
 */

function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}

// --- Year 3 Parametric Data ---
const A_AN_NOUN_PHRASES = [
  ['juicy orange', 'a', '"juicy" begins with a /j/ consonant sound.'],
  ['honest answer', 'an', 'The "h" in "honest" is silent, so it starts with a vowel sound (/o/).'],
  ['uniform', 'a', '"uniform" begins with a /y/ consonant sound ("you-ni-form").'],
  ['hour', 'an', 'The "h" in "hour" is silent, so it starts with a vowel sound.'],
  ['European city', 'a', '"European" starts with a /y/ consonant sound.'],
  ['umbrella', 'an', '"umbrella" starts with a vowel sound (/u/).'],
  ['unicorn', 'a', '"unicorn" starts with a /y/ consonant sound.'],
  ['octopus', 'an', '"octopus" starts with a vowel sound (/o/).'],
  ['ancient oak', 'an', '"ancient" starts with a vowel sound (/ay/).'],
  ['useful compass', 'a', '"useful" starts with a /y/ consonant sound.'],
  ['enormous iceberg', 'an', '"enormous" starts with a vowel sound (/i/).'],
  ['one-way street', 'a', '"one" starts with a /w/ consonant sound ("wun").'],
  ['honour', 'an', 'The "h" in "honour" is silent, leaving a vowel sound.'],
  ['unusual fossil', 'an', '"unusual" starts with a vowel sound (/u/).'],
  ['wooden oar', 'a', '"wooden" starts with a /w/ consonant sound.'],
  ['empty envelope', 'an', '"empty" starts with a vowel sound (/e/).'],
  ['heirloom', 'an', 'The "h" in "heirloom" is silent, leaving a vowel sound.'],
  ['eucalyptus tree', 'a', '"eucalyptus" starts with a /y/ consonant sound.'],
  ['igloo', 'an', '"igloo" starts with a vowel sound (/i/).'],
  ['unit of measure', 'a', '"unit" starts with a /y/ consonant sound.']
];

const A_AN_FRAMES = [
  ['Maya packed ', ' in her satchel.'],
  ['We spotted ', ' on the expedition.'],
  ['Wait here for ', ' before setting off.'],
  ['The museum displayed ', ' near the entrance.'],
  ['Leo drew ', ' in his sketchbook.']
];

const WC_ADJ = ['excited', 'curious', 'cheerful', 'gentle', 'tiny', 'clever', 'fearless', 'sleepy'];
const WC_SUBJ = ['puppy', 'explorer', 'hedgehog', 'inventor', 'otter', 'detective', 'robin', 'badger'];
const WC_ADV = ['quietly', 'swiftly', 'carefully', 'eagerly', 'neatly', 'calmly', 'bravely', 'slowly'];
const WC_VERB = ['carried', 'placed', 'guided', 'inspected', 'balanced', 'sketched', 'tucked', 'measured'];
const WC_OBJ = ['lantern', 'compass', 'parcel', 'fossil', 'satchel', 'acorn', 'sketchbook', 'pebble'];

function makeParametricWordClass(tier, rng) {
  const adj = pick(WC_ADJ, rng);
  const subj = pick(WC_SUBJ, rng);
  const adv = pick(WC_ADV, rng);
  const verb = pick(WC_VERB, rng);
  const obj = pick(WC_OBJ, rng);
  const tokens = ['The', adj, subj, adv, verb, 'the', `${obj}.`];

  const targetsByTier = tier === 1
    ? [
        { role: 'ADJECTIVE', indices: [1], hint1: 'An adjective describes a noun.', hint2: `Which word describes the "${subj}"?` },
        { role: 'VERB', indices: [4], hint1: 'A verb is an action or being word.', hint2: `Which word tells us what the "${subj}" did?` },
        { role: 'NOUN', indices: [2, 6], hint1: 'A noun names a person, animal, place, or thing.', hint2: `Look for an animal or object like "${subj}" or "${obj}".` }
      ]
    : [
        { role: 'ADVERB', indices: [3], hint1: 'An adverb modifies a verb, often telling HOW the action happened.', hint2: `Find the word telling how the "${subj}" ${verb}.` },
        { role: 'ADJECTIVE', indices: [1], hint1: 'An adjective modifies a noun.', hint2: `Which word describes "${subj}"?` },
        { role: 'VERB', indices: [4], hint1: 'Look for the past-tense action word.', hint2: `Which word shows what happened to the "${obj}"?` }
      ];

  const target = pick(targetsByTier, rng);
  const answerPreview = target.indices.map(i => tokens[i].replace(/\.$/, '')).join(' / ');
  return {
    contentKey: `spag:wc:${target.role}:${tokens.join('_')}`,
    objectiveId: 'spag.year3.grammar.word_classes',
    tier,
    interactionMode: 'token-select',
    promptText: `Tap the ${target.role} in this sentence.`,
    tokens,
    answerIndices: target.indices,
    hints: [target.hint1, target.hint2, `"${answerPreview}" functions as the ${target.role.toLowerCase()}.`]
  };
}

function makeParametricDeterminer(tier, rng) {
  const tricky = tier === 2;
  const pool = tricky
    ? A_AN_NOUN_PHRASES.filter(([p]) => /^(hon|hour|uni|eu|use|one|heir)/.test(p))
    : A_AN_NOUN_PHRASES;
  const [phrase, answer, why] = pick(pool, rng);
  const frame = phrase === 'hour'
    ? ['It took ', ' to cross the snowy bridge.']
    : pick(A_AN_FRAMES, rng);
  const after = frame[1].startsWith(' ') ? ` ${phrase}${frame[1]}` : ` ${phrase} ${frame[1]}`;

  return {
    contentKey: `spag:det:${phrase}:${frame[0]}`,
    objectiveId: 'spag.year3.grammar.determiners_a_an',
    tier,
    interactionMode: 'cloze',
    promptText: 'Choose "a" or "an" based on the starting SOUND of the next word.',
    sentenceParts: [frame[0], after],
    options: ['a', 'an'],
    answer,
    hints: [
      `Say "${phrase}" aloud — listen to the very first sound, not just the first letter.`,
      why,
      `Because of that starting sound, "${answer} ${phrase}" is accurate.`
    ]
  };
}

const PREP_SENTENCES = [
  [['The', 'sleeping', 'hedgehog', 'curled', 'underneath', 'the', 'hedge.'], 4, 'underneath', 'place'],
  [['A', 'bright', 'kite', 'soared', 'above', 'the', 'cliffs.'], 4, 'above', 'place'],
  [['Three', 'owls', 'perched', 'beside', 'the', 'barn.'], 3, 'beside', 'place'],
  [['Her', 'satchel', 'rested', 'beneath', 'the', 'wooden', 'bench.'], 3, 'beneath', 'place'],
  [['We', 'sheltered', 'inside', 'the', 'stone', 'boathouse.'], 2, 'inside', 'place'],
  [['We', 'practised', 'fractions', 'before', 'playtime.'], 3, 'before', 'time'],
  [['The', 'choir', 'rehearsed', 'during', 'lunchtime.'], 3, 'during', 'time'],
  [['Stay', 'indoors', 'until', 'the', 'hailstorm', 'clears.'], 2, 'until', 'time'],
  [['Everyone', 'cheered', 'after', 'the', 'final', 'whistle.'], 2, 'after', 'time'],
  [['The', 'baker', 'arrived', 'before', 'sunrise.'], 3, 'before', 'time']
];

const PREP_MCQ_SETS = [
  {
    prompt: 'Which sentence uses a preposition of TIME rather than place?',
    answer: 'B',
    options: [
      { id: 'A', label: 'The fox hid behind the wooden shed.' },
      { id: 'B', label: 'We visited the planetarium before lunch.' },
      { id: 'C', label: 'A tiny robin perched beside the gate.' },
      { id: 'D', label: 'Her boots lay underneath the bench.' }
    ],
    why: '"before lunch" tells us WHEN something happened; the others tell us WHERE.'
  },
  {
    prompt: 'Which sentence uses a preposition of PLACE?',
    answer: 'C',
    options: [
      { id: 'A', label: 'Finish reading before bedtime.' },
      { id: 'B', label: 'The train departed after midnight.' },
      { id: 'C', label: 'A wooden canoe floated beneath the bridge.' },
      { id: 'D', label: 'Wait quietly during the assembly.' }
    ],
    why: '"beneath the bridge" tells us WHERE the canoe floated.'
  },
  {
    prompt: 'Which sentence uses a preposition of CAUSE?',
    answer: 'D',
    options: [
      { id: 'A', label: 'Put the globe beside the atlas.' },
      { id: 'B', label: 'We walked home after dusk.' },
      { id: 'C', label: 'The rabbit hopped across the clover.' },
      { id: 'D', label: 'The picnic moved indoors because of the downpour.' }
    ],
    why: '"because of" explains the cause/reason for moving indoors.'
  }
];

const Y3_CONJUNCTION_ITEMS = [
  { mode: 'cloze', tier: 1, parts: ['We stayed indoors ', ' the storm grew louder.'], opts: ['because', 'unless', 'or'], ans: 'because', hint: 'The storm is the reason for staying indoors.' },
  { mode: 'cloze', tier: 1, parts: ['Put on your raincoat ', ' you go outside.'], opts: ['before', 'although', 'but'], ans: 'before', hint: 'You put the coat on earlier in time than going out.' },
  { mode: 'cloze', tier: 1, parts: ['Wait by the gate ', ' the whistle blows.'], opts: ['until', 'because', 'or'], ans: 'until', hint: 'Shows up to the point in time when the whistle blows.' },
  { mode: 'cloze', tier: 1, parts: ['Take a spare pencil ', ' your point snaps.'], opts: ['if', 'while', 'so'], ans: 'if', hint: 'Introduces a possible condition.' },
  { mode: 'cloze', tier: 1, parts: ['She read her comic ', ' the train rolled past fields.'], opts: ['while', 'unless', 'if'], ans: 'while', hint: 'Two actions happening at the same time.' },
  { mode: 'cloze', tier: 1, parts: ['We finished tidying ', ' we could play chess.'], opts: ['so', 'unless', 'until'], ans: 'so', hint: 'Introduces the result of tidying.' },
  { mode: 'token', tier: 2, tokens: ['Although', 'the', 'wind', 'was', 'freezing,', 'the', 'runners', 'continued.'], idx: 0, word: 'Although' },
  { mode: 'token', tier: 2, tokens: ['Whenever', 'rain', 'falls,', 'snails', 'emerge', 'from', 'the', 'ferns.'], idx: 0, word: 'Whenever' },
  { mode: 'token', tier: 2, tokens: ['Pack', 'the', 'torch', 'because', 'the', 'tunnel', 'is', 'dark.'], idx: 3, word: 'because' },
  { mode: 'token', tier: 2, tokens: ['Call', 'me', 'when', 'the', 'kettle', 'starts', 'whistling.'], idx: 2, word: 'when' },
  { mode: 'token', tier: 2, tokens: ['Stay', 'warm', 'since', 'frost', 'covers', 'the', 'meadow.'], idx: 2, word: 'since' },
  { mode: 'token', tier: 2, tokens: ['Unless', 'we', 'hurry,', 'the', 'museum', 'will', 'close.'], idx: 0, word: 'Unless' }
];

const Y3_PRESENT_PERFECT_PAIRS = [
  ['Amir', 'finished', 'has finished', 'is finishing', 'his science poster'],
  ['Maya', 'written', 'has written', 'is writing', 'three postcards'],
  ['The swallows', 'flew', 'have flown', 'are flying', 'back to the barn'],
  ['Liam', 'drawn', 'has drawn', 'is drawing', 'a map of the island'],
  ['Our class', 'grown', 'has grown', 'is growing', 'twenty sunflowers'],
  ['The explorers', 'chosen', 'have chosen', 'are choosing', 'their base camp'],
  ['Nadia', 'spoken', 'has spoken', 'is speaking', 'to the librarian'],
  ['The frost', 'frozen', 'has frozen', 'is freezing', 'the garden pond'],
  ['The builders', 'built', 'have built', 'are building', 'a stone footbridge'],
  ['Sam', 'forgotten', 'has forgotten', 'is forgetting', 'his swimming goggles']
];

const Y3_SPEECH_ITEMS = [
  {
    a: '“Watch out for the puddle!” shouted Leo.',
    b: '“Watch out for the puddle! shouted Leo.”',
    c: '“Watch out for the puddle” shouted Leo!',
    d: 'Watch out for the puddle! “shouted Leo.”'
  },
  {
    a: '“Where did you leave the compass?” asked Maya.',
    b: '“Where did you leave the compass? asked Maya.”',
    c: '“Where did you leave the compass”? asked Maya.',
    d: 'Where did you leave “the compass?” asked Maya.'
  },
  {
    a: '“Let’s explore the cave next,” whispered Sam.',
    b: '“Let’s explore the cave next”, whispered Sam.',
    c: '“Let’s explore the cave next” whispered Sam.',
    d: '“Let’s explore the cave next,” whispered “Sam.”'
  },
  {
    a: '“Hold the ladder steady!” called the painter.',
    b: '“Hold the ladder steady! called” the painter.',
    c: '“Hold the ladder steady” called the painter!',
    d: 'Hold the ladder “steady!” called the painter.'
  },
  {
    a: 'Priya asked, “May I borrow your ruler?”',
    b: 'Priya asked “May I borrow your ruler?”',
    c: 'Priya asked, “May I borrow your ruler”?',
    d: '“Priya asked,” May I borrow your ruler?'
  },
  {
    a: '“The tide is turning quickly,” warned Captain Jones.',
    b: '“The tide is turning quickly” warned Captain Jones.',
    c: '“The tide is turning quickly,” warned “Captain Jones.”',
    d: '“The tide is turning quickly.” warned Captain Jones.'
  },
  {
    a: '“Look at the northern lights!” gasped Elena.',
    b: '“Look at the northern lights! gasped Elena.”',
    c: '“Look at the northern lights” gasped Elena!',
    d: 'Look at the northern lights! “gasped Elena.”'
  },
  {
    a: 'Tariq whispered, “I found the hidden key.”',
    b: 'Tariq whispered “I found the hidden key.”',
    c: 'Tariq whispered, “I found the hidden key”.',
    d: '“Tariq whispered,” I found the hidden key.'
  },
  {
    a: '“Did everyone hear the thunder?” asked Ben.',
    b: '“Did everyone hear the thunder”? asked Ben.',
    c: '“Did everyone hear the thunder? asked Ben.”',
    d: 'Did everyone hear “the thunder?” asked Ben.'
  },
  {
    a: '“Pass the binoculars, please,” requested Mia.',
    b: '“Pass the binoculars, please” requested Mia.',
    c: '“Pass the binoculars, please”, requested Mia.',
    d: '“Pass the binoculars, please.” requested Mia.'
  },
  {
    a: 'Coach Evans shouted, “Keep passing the ball!”',
    b: 'Coach Evans shouted “Keep passing the ball!”',
    c: 'Coach Evans shouted, “Keep passing the ball”!',
    d: '“Coach Evans shouted,” Keep passing the ball!'
  },
  {
    a: '“Can we sketch the castle tower?” asked Noah.',
    b: '“Can we sketch the castle tower? asked Noah.”',
    c: '“Can we sketch the castle tower”? asked Noah.',
    d: 'Can we sketch “the castle tower?” asked Noah.'
  }
];

const Y3_APOSTROPHE_ITEMS = [
  { tier: 1, parts: ['', ' excited to visit the planetarium today.'], opts: ["They're", 'Their', 'There'], ans: "They're", hint: 'Contraction for "they are".' },
  { tier: 1, parts: ['', ' going to rain before lunchtime.'], opts: ["It's", 'Its'], ans: "It's", hint: 'Contraction for "It is".' },
  { tier: 1, parts: ['The hedgehog curled up in ', ' leafy nest.'], opts: ['its', "it's"], ans: 'its', hint: 'Belonging to it (possessive "its" takes NO apostrophe!).' },
  { tier: 1, parts: ['We ', ' finished the puzzle yet.'], opts: ["haven't", 'havent', "have'nt"], ans: "haven't", hint: 'Apostrophe replaces the missing "o" in "have not".' },
  { tier: 1, parts: ['She ', ' believe how tall the oak had grown.'], opts: ["couldn't", 'couldnt', "could'nt"], ans: "couldn't", hint: 'Apostrophe replaces the "o" in "could not".' },
  { tier: 1, parts: ['', ' packed our compasses already.'], opts: ["We've", 'Weve', "W'eve"], ans: "We've", hint: 'Contraction for "We have" drops "ha".' },
  { tier: 1, parts: ['', ' never seen an aurora before.'], opts: ["I've", 'Ive', "I'v"], ans: "I've", hint: 'Contraction for "I have" drops "ha".' },
  { tier: 1, parts: ['Please ', ' forget to bring your ruler.'], opts: ["don't", 'dont', "do'nt"], ans: "don't", hint: 'Apostrophe replaces the "o" in "do not".' },
  { tier: 1, parts: ['', ' be sunny after lunchtime.'], opts: ["It'll", 'Itll', "It'l"], ans: "It'll", hint: 'Contraction for "It will" drops "wi".' },
  { tier: 1, parts: ['The owl spread ', ' broad wings silently.'], opts: ['its', "it's"], ans: 'its', hint: 'Possessive "its" takes NO apostrophe.' },
  { tier: 1, parts: ['Maya said ', ' excited about the zoo trip.'], opts: ["she's", 'shes', "she'is"], ans: "she's", hint: 'Contraction for "she is" drops "i".' },
  {
    tier: 3,
    prompt: 'Which sentence uses an apostrophe for SINGULAR POSSESSION correctly?',
    opts: [
      { id: 'A', label: 'The bakers’ apron was dusted with flour.' },
      { id: 'B', label: 'The baker’s apron was dusted with flour.' },
      { id: 'C', label: 'The baker’s baked fresh bread early.' },
      { id: 'D', label: 'The bakers apron’s hung on wooden hooks.' }
    ],
    ans: 'B',
    why: 'One baker owns the apron, so add ’s to singular "baker".'
  },
  {
    tier: 3,
    prompt: 'Which sentence shows SINGULAR POSSESSION (one fox)?',
    opts: [
      { id: 'A', label: 'The foxs’ den was hidden beneath tree roots.' },
      { id: 'B', label: 'The fox’s den was hidden beneath tree roots.' },
      { id: 'C', label: 'The foxs den was hidden beneath tree roots.' },
      { id: 'D', label: 'The fox den’s was hidden beneath tree roots.' }
    ],
    ans: 'B',
    why: 'One fox owns the den: "fox’s den".'
  },
  {
    tier: 3,
    prompt: 'Which sentence uses a singular possessive apostrophe accurately?',
    opts: [
      { id: 'A', label: 'The child’s rucksack lay beside the bench.' },
      { id: 'B', label: 'The childs’ rucksack lay beside the bench.' },
      { id: 'C', label: 'The child rucksack’s lay beside the bench.' },
      { id: 'D', label: 'The children rucksacks’ lay beside the bench.' }
    ],
    ans: 'A',
    why: 'One child owns the rucksack: "child’s".'
  },
  {
    tier: 3,
    prompt: 'Which sentence uses a singular possessive apostrophe accurately?',
    opts: [
      { id: 'A', label: 'The doctors’ stethoscope was cold.' },
      { id: 'B', label: 'The doctor’s stethoscope was cold.' },
      { id: 'C', label: 'The doctors stethoscope’s was cold.' },
      { id: 'D', label: 'The doctor stethoscope was cold.' }
    ],
    ans: 'B',
    why: 'One doctor owns the stethoscope: "doctor’s".'
  }
];

// --- Year 6 Parametric Data ---
const Y6_MODAL_TEMPLATES = [
  [['Dark', 'clouds', 'suggest', 'it', 'might', 'rain', 'before', 'dusk.'], 4, 'might'],
  [['Every', 'athlete', 'must', 'warm', 'up', 'before', 'sprinting.'], 2, 'must'],
  [['With', 'a', 'clear', 'sky,', 'we', 'could', 'spot', 'Jupiter.'], 5, 'could'],
  [['You', 'should', 'check', 'your', 'working', 'carefully.'], 1, 'should'],
  [['The', 'ferry', 'will', 'depart', 'from', 'harbour', 'pier', 'two.'], 2, 'will'],
  [['Visitors', 'may', 'photograph', 'fossils', 'without', 'flash.'], 1, 'may'],
  [['She', 'would', 'gladly', 'share', 'her', 'umbrella', 'with', 'us.'], 1, 'would'],
  [['Drivers', 'ought', 'to', 'slow', 'down', 'near', 'schools.'], 1, 'ought'],
  [['The', 'tide', 'can', 'rise', 'rapidly', 'along', 'this', 'cove.'], 2, 'can'],
  [['Explorers', 'must', 'carry', 'spare', 'batteries', 'in', 'winter.'], 1, 'must'],
  [['We', 'shall', 'announce', 'the', 'quiz', 'winners', 'tomorrow.'], 1, 'shall'],
  [['Frost', 'might', 'cover', 'the', 'pitch', 'by', 'dawn.'], 1, 'might']
];

const Y6_DETERMINER_TEMPLATES = [
  [['Please', 'place', 'those', 'ripe', 'apples', 'into', 'the', 'crate.'], [2, 6], 'those / the'],
  [['Several', 'swallows', 'nested', 'under', 'these', 'wooden', 'rafters.'], [0, 4], 'Several / these'],
  [['Every', 'pupil', 'brought', 'a', 'protractor', 'to', 'geometry.'], [0, 3], 'Every / a'],
  [['Neither', 'answer', 'matched', 'our', 'initial', 'estimate.'], [0, 3], 'Neither / our'],
  [['Both', 'bridges', 'crossed', 'that', 'winding', 'river.'], [0, 3], 'Both / that'],
  [['Many', 'lanterns', 'lit', 'up', 'some', 'quiet', 'alleys.'], [0, 4], 'Many / some']
];

// [word, nounSentence, verbSentence]
const DUAL_CLASS_WORDS = [
  ['race', 'The relay race finished in a photo finish.', 'They will race down the steep hill.'],
  ['light', 'A bright light shone through the attic window.', 'We will light the lantern at sunset.'],
  ['watch', 'Her silver watch kept exact time.', 'Watch how the chameleon changes colour.'],
  ['lock', 'Rust jammed the iron lock on the gate.', 'Remember to lock the shed before dusk.'],
  ['paint', 'Blue paint splattered onto the newspaper.', 'We can paint the backdrop after lunch.'],
  ['stamp', 'Stick a first-class stamp in the top corner.', 'Stamp the snow off your boots outside.'],
  ['cover', 'The book’s cloth cover looked worn.', 'Please cover the seedlings with fleece.'],
  ['water', 'Cold water splashed over the stones.', 'We water the runner beans every evening.'],
  ['brush', 'Pass me the stiff brush for the mud.', 'Remember to brush your teeth thoroughly.'],
  ['answer', 'Write your final answer in the box.', 'She will answer every question clearly.'],
  ['shelter', 'The stone shelter kept hikers dry.', 'Deer shelter beneath tall pines during storms.'],
  ['whisper', 'A faint whisper echoed down the hall.', 'They whisper quietly inside the library.']
];

const Y6_RELATIVE_ITEMS = [
  [['The', 'astronaut', 'who', 'walked', 'on', 'the', 'moon', 'waved.'], 2, 'who'],
  [['The', 'compass', 'which', 'guided', 'us', 'home', 'was', 'brass.'], 2, 'which'],
  [['The', 'author', 'whose', 'book', 'won', 'visited', 'our', 'school.'], 2, 'whose'],
  [['The', 'lighthouse', 'where', 'we', 'sketched', 'stood', 'on', 'granite.'], 2, 'where'],
  [['The', 'fossil', 'that', 'lay', 'in', 'chalk', 'was', 'ancient.'], 2, 'that'],
  [['The', 'violinist', 'whom', 'everyone', 'admired', 'bowed', 'warmly.'], 2, 'whom'],
  [['The', 'mountain', 'which', 'towers', 'above', 'Llanberis', 'is', 'Snowdon.'], 2, 'which'],
  [['A', 'gardener', 'who', 'plants', 'lavender', 'attracts', 'bumblebees.'], 2, 'who'],
  [['The', 'museum', 'where', 'we', 'saw', 'the', 'mosaic', 'reopened.'], 2, 'where'],
  [['The', 'pupil', 'whose', 'poem', 'won', 'read', 'it', 'aloud.'], 2, 'whose'],
  [['The', 'bridge', 'that', 'crosses', 'the', 'estuary', 'opened', 'early.'], 2, 'that']
];

const Y6_RELATIVE_MCQS = [
  {
    prompt: 'Which sentence contains a RELATIVE CLAUSE?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'When the bell rang, the pupils lined up.' },
      { id: 'B', label: 'The bicycle that stood by the gate was mine.' },
      { id: 'C', label: 'She practised daily so she improved fast.' },
      { id: 'D', label: 'Before breakfast, he walked the terrier.' }
    ],
    why: '"that stood by the gate" modifies the noun "bicycle" using the relative pronoun "that".'
  },
  {
    prompt: 'Which sentence contains a RELATIVE CLAUSE?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'Although the rain poured, the match continued.' },
      { id: 'B', label: 'After lunch, we inspected the pond.' },
      { id: 'C', label: 'The owl, which hunted at dusk, glided silently.' },
      { id: 'D', label: 'We hurried home because thunder rumbled.' }
    ],
    why: '"which hunted at dusk" gives extra detail about the noun "owl".'
  },
  {
    prompt: 'Which sentence uses a SUBORDINATE CLAUSE at the start?',
    ans: 'A',
    opts: [
      { id: 'A', label: 'Because the tide was rising, we climbed the steps.' },
      { id: 'B', label: 'The lighthouse beam swept the dark sea.' },
      { id: 'C', label: 'Maya packed sandwiches and poured warm soup.' },
      { id: 'D', label: 'The wooden pier creaked gently in the breeze.' }
    ],
    why: '"Because the tide was rising" cannot stand alone and starts with subordinating conjunction "Because".'
  },
  {
    prompt: 'Which underlined-style clause is a MAIN CLAUSE that can stand alone?',
    ans: 'D',
    opts: [
      { id: 'A', label: 'While the orchestra tuned their violins' },
      { id: 'B', label: 'Who lived beside the winding canal' },
      { id: 'C', label: 'Until the frost melted off the lawn' },
      { id: 'D', label: 'The choir sang with remarkable clarity' }
    ],
    why: 'Option D expresses a complete thought with subject + finite verb and no subordinator.'
  }
];

const Y6_PASSIVE_PAIRS = [
  ['The chef baked three crusty loaves.', 'Three crusty loaves were baked by the chef.', 'The chef is baking loaves.', 'Customers bought crusty loaves.'],
  ['Lightning struck the ancient oak.', 'The ancient oak was struck by lightning.', 'Lightning strikes the tall oak.', 'Heavy rain soaked the branches.'],
  ['Year 6 pupils designed the posters.', 'The posters were designed by Year 6 pupils.', 'Year 6 pupils are designing posters.', 'Teachers displayed the bright posters.'],
  ['The fierce gale snapped the mast.', 'The mast was snapped by the fierce gale.', 'The fierce gale rattles the mast.', 'Sailors repaired the torn sail.'],
  ['Scientists discovered a new comet.', 'A new comet was discovered by scientists.', 'Scientists are watching a comet.', 'Telescopes track bright comets nightly.'],
  ['The squirrel buried fifty acorns.', 'Fifty acorns were buried by the squirrel.', 'The squirrel is burying acorns.', 'Acorns fell from the oak.']
];

const Y6_SUBJUNCTIVE_ITEMS = [
  { parts: ['If I ', ' headteacher for a day, I would extend reading time.'], opts: ['was', 'were', 'am'], ans: 'were', why: 'Counterfactual "If I were..." uses the formal subjunctive "were".' },
  { parts: ['The rules require that every swimmer ', ' a cap.'], opts: ['wear', 'wears', 'wearing'], ans: 'wear', why: 'After "require that...", formal subjunctive uses the bare infinitive "wear".' },
  { parts: ['She insisted that he ', ' seated until the bell.'], opts: ['remain', 'remains', 'remained'], ans: 'remain', why: 'After "insisted that...", formal subjunctive uses the base verb "remain".' },
  { parts: ['If the weather ', ' calmer, the ferry could sail.'], opts: ['was', 'were', 'is'], ans: 'were', why: 'Hypothetical condition "If ... were" uses the subjunctive form.' },
  { parts: ['The judge recommended that the trophy ', ' shared.'], opts: ['be', 'is', 'was'], ans: 'be', why: 'After "recommended that...", formal subjunctive uses bare "be".' }
];

const Y6_PUNCT_CLAUSE_ITEMS = [
  {
    tier: 1,
    prompt: 'Which sentence uses BRACKETS correctly for parenthesis?',
    ans: 'A',
    opts: [
      { id: 'A', label: 'Mount Snowdon (the highest peak in Wales) is 1,085 m tall.' },
      { id: 'B', label: 'Mount Snowdon the highest (peak in Wales) is 1,085 m tall.' },
      { id: 'C', label: '(Mount Snowdon) the highest peak in Wales is 1,085 m tall.' },
      { id: 'D', label: 'Mount Snowdon (the highest peak in Wales is) 1,085 m tall.' }
    ],
    why: 'Removing the bracketed phrase in A leaves the complete sentence "Mount Snowdon is 1,085 m tall."'
  },
  {
    tier: 1,
    prompt: 'Which sentence uses DASHES accurately for parenthesis?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'My terrier — Barnaby loves chasing — pinecones.' },
      { id: 'B', label: 'My terrier Barnaby — loves chasing pinecones —.' },
      { id: 'C', label: 'My terrier — Barnaby — loves chasing pinecones.' },
      { id: 'D', label: 'My — terrier Barnaby loves — chasing pinecones.' }
    ],
    why: 'In C, removing "— Barnaby —" leaves "My terrier loves chasing pinecones."'
  },
  {
    tier: 1,
    prompt: 'Which sentence uses COMMAS for parenthesis accurately?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'Charles Darwin, who sailed on the Beagle studied finches.' },
      { id: 'B', label: 'Charles Darwin, who sailed on the Beagle, studied finches.' },
      { id: 'C', label: 'Charles, Darwin who sailed on the Beagle, studied finches.' },
      { id: 'D', label: 'Charles Darwin who sailed, on the Beagle, studied finches.' }
    ],
    why: 'Both opening and closing commas must wrap the non-essential clause "who sailed on the Beagle".'
  },
  {
    tier: 1,
    prompt: 'Which sentence uses BRACKETS correctly for parenthesis?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'The Thames flows through (London the capital) of England.' },
      { id: 'B', label: '(The Thames) flows through London the capital of England.' },
      { id: 'C', label: 'The Thames flows through London (the capital of England).' },
      { id: 'D', label: 'The Thames (flows through London) the capital of England.' }
    ],
    why: 'Omitting "(the capital of England)" leaves the full grammatical sentence "The Thames flows through London."'
  },
  {
    tier: 1,
    prompt: 'Which sentence uses DASHES accurately for parenthesis?',
    ans: 'A',
    opts: [
      { id: 'A', label: 'The blue whale — Earth’s largest mammal — feeds on tiny krill.' },
      { id: 'B', label: 'The blue whale — Earth’s largest — mammal feeds on tiny krill.' },
      { id: 'C', label: 'The blue — whale Earth’s largest mammal — feeds on tiny krill.' },
      { id: 'D', label: 'The blue whale Earth’s largest — mammal feeds — on tiny krill.' }
    ],
    why: 'Removing "— Earth’s largest mammal —" leaves "The blue whale feeds on tiny krill."'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a SEMI-COLON accurately to join two main clauses?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'Although it rained; we still played.' },
      { id: 'B', label: 'The library closed early; therefore, we studied at home.' },
      { id: 'C', label: 'I packed apples; bananas; and pears.' },
      { id: 'D', label: 'Running down the lane; Mia tripped.' }
    ],
    why: 'Both clauses on either side of the semi-colon in B can stand alone as complete sentences.'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a COLON accurately to introduce an explanation?',
    ans: 'A',
    opts: [
      { id: 'A', label: 'The expedition succeeded for one clear reason: teamwork.' },
      { id: 'B', label: 'The expedition succeeded: because everyone worked hard.' },
      { id: 'C', label: 'We packed: a compass, torch and map.' },
      { id: 'D', label: 'After lunch: the sun finally appeared.' }
    ],
    why: 'A colon should follow a complete independent clause, as in A ("The expedition succeeded for one clear reason:").'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a SEMI-COLON correctly between two related independent clauses?',
    ans: 'D',
    opts: [
      { id: 'A', label: 'When night fell; the owls began to hunt.' },
      { id: 'B', label: 'He opened the heavy oak door; and stepped inside.' },
      { id: 'C', label: 'Because the battery died; the torch went out.' },
      { id: 'D', label: 'Some pupils chose chess; others preferred origami.' }
    ],
    why: '"Some pupils chose chess" and "others preferred origami" are both independent main clauses.'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a COLON accurately before a list?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'Pack: a torch, compass and map.' },
      { id: 'B', label: 'We need to bring: warm coats and boots.' },
      { id: 'C', label: 'Bring three items on the hike: a torch, a compass and a map.' },
      { id: 'D', label: 'In your rucksack: pack water, apples and a notebook.' }
    ],
    why: 'A colon must follow a complete main clause ("Bring three items on the hike:").'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a SINGLE DASH to join two clauses accurately?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'After the thunder stopped — and the sun shone.' },
      { id: 'B', label: 'The lighthouse beam flickered out — darkness swept the bay.' },
      { id: 'C', label: 'Although she ran fast — missed the bus.' },
      { id: 'D', label: 'He bought — apples, pears and plums.' }
    ],
    why: 'Both sides of the dash in B are complete main clauses showing dramatic contrast.'
  }
];

const Y6_HYPHEN_PLURAL_ITEMS = [
  {
    tier: 2,
    prompt: 'Which option uses a HYPHEN to avoid ambiguity?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'We spotted a man eating shark near the reef.' },
      { id: 'B', label: 'We spotted a man-eating shark near the reef.' },
      { id: 'C', label: 'We spotted a man eating-shark near the reef.' },
      { id: 'D', label: 'We spotted a-man eating shark near the reef.' }
    ],
    why: '"man-eating" joins two words into one compound adjective describing "shark".'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a HYPHEN correctly to avoid ambiguity?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'Please re cover the damaged armchair with linen.' },
      { id: 'B', label: 'Please re-cover the bench so we recover our lost coins.' },
      { id: 'C', label: 'We needed to re-cover the worn sofa cushion.' },
      { id: 'D', label: 'The team will re-cover quickly after the sprint.' }
    ],
    why: '"re-cover" (put a new cover on) uses a hyphen to distinguish it from "recover" (get well / retrieve).'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a compound HYPHENATED adjective accurately?',
    ans: 'A',
    opts: [
      { id: 'A', label: 'Twenty-odd spectators cheered from the sidelines.' },
      { id: 'B', label: 'Twenty odd-spectators cheered from the sidelines.' },
      { id: 'C', label: 'We followed the little used-path up the moor.' },
      { id: 'D', label: 'Turn off the cold water-tap tightly.' }
    ],
    why: '"Twenty-odd" means roughly twenty; "twenty odd spectators" would mean twenty peculiar people!'
  },
  {
    tier: 2,
    prompt: 'Which sentence uses a HYPHEN correctly to avoid ambiguity?',
    ans: 'D',
    opts: [
      { id: 'A', label: 'He opened the cold water-tap.' },
      { id: 'B', label: 'They crossed a fast moving-stream.' },
      { id: 'C', label: 'We read a well written-poem.' },
      { id: 'D', label: 'They stepped carefully across a fast-moving stream.' }
    ],
    why: '"fast-moving" acts as one compound adjective describing "stream".'
  },
  {
    tier: 2,
    prompt: 'Which option uses a HYPHEN accurately to clarify meaning?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'She is a well known-author in Devon.' },
      { id: 'B', label: 'We followed a little-used footpath through the woods.' },
      { id: 'C', label: 'We followed a little used-footpath through the woods.' },
      { id: 'D', label: 'Buy two-dozen crisp apples.' }
    ],
    why: '"little-used" combines both words to mean rarely used before the noun "footpath".'
  },
  {
    tier: 3,
    prompt: 'Which sentence uses a PLURAL POSSESSIVE apostrophe accurately (several dogs)?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'All the dog’s bowls were washed.' },
      { id: 'B', label: 'All the dogs’ bowls were washed.' },
      { id: 'C', label: 'All the dogs bowl’s were washed.' },
      { id: 'D', label: 'All the dogs’s bowls were washed.' }
    ],
    why: 'For regular plurals ending in -s ("dogs"), place the apostrophe AFTER the s: "dogs’".'
  },
  {
    tier: 3,
    prompt: 'Which sentence uses an IRREGULAR PLURAL possessive apostrophe accurately?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'The childrens’ coats hung neatly on pegs.' },
      { id: 'B', label: 'The childrens coat’s hung neatly on pegs.' },
      { id: 'C', label: 'The children’s coats hung neatly on pegs.' },
      { id: 'D', label: 'The child’s coats hung neatly on pegs (for 30 pupils).' }
    ],
    why: '"children" is already plural without -s, so add ’s: "children’s".'
  },
  {
    tier: 3,
    prompt: 'Which sentence punctuates plural possession accurately (multiple teachers)?',
    ans: 'A',
    opts: [
      { id: 'A', label: 'The teachers’ staffroom overlooks the playground.' },
      { id: 'B', label: 'The teacher’s staffroom overlooks the playground (many teachers).' },
      { id: 'C', label: 'The teachers staffroom’s overlooks the playground.' },
      { id: 'D', label: 'The teachers’s staffroom overlooks the playground.' }
    ],
    why: 'Multiple teachers share the room, so place the apostrophe after "teachers": "teachers’".'
  },
  {
    tier: 3,
    prompt: 'Which sentence uses an irregular plural possessive apostrophe accurately?',
    ans: 'C',
    opts: [
      { id: 'A', label: 'The mens’ boots were lined up in the hall.' },
      { id: 'B', label: 'The mens boot’s were lined up in the hall.' },
      { id: 'C', label: 'The men’s boots were lined up in the hall.' },
      { id: 'D', label: 'The man’s boots were lined up (for five men).' }
    ],
    why: '"men" is already plural without -s, so add ’s: "men’s".'
  },
  {
    tier: 3,
    prompt: 'Which sentence punctuates plural possession accurately (several wolves)?',
    ans: 'B',
    opts: [
      { id: 'A', label: 'The wolf’s howls echoed across the valley (a whole pack).' },
      { id: 'B', label: 'The wolves’ howls echoed across the valley.' },
      { id: 'C', label: 'The wolfs’ howls echoed across the valley.' },
      { id: 'D', label: 'The wolves howls’ echoed across the valley.' }
    ],
    why: 'Plural "wolves" ends in -s, so place the apostrophe after the s: "wolves’".'
  }
];

export function generateGrammarPunctuationPool(rng = Math.random) {
  const pool = [];

  // 1. Generate a batch of fresh parametric items per run
  for (let i = 0; i < 18; i++) {
    pool.push(makeParametricWordClass(1, rng));
    pool.push(makeParametricWordClass(2, rng));
    pool.push(makeParametricDeterminer(1, rng));
    pool.push(makeParametricDeterminer(2, rng));
  }

  // 2. Year 3 Prepositions
  for (const [tokens, idx, word, kind] of PREP_SENTENCES) {
    pool.push({
      contentKey: `spag:prep:${word}:${tokens.join('_')}`,
      objectiveId: 'spag.year3.grammar.prepositions',
      tier: 2,
      interactionMode: 'token-select',
      promptText: `Tap the PREPOSITION showing ${kind}.`,
      tokens,
      answerIndices: [idx],
      hints: [
        'A preposition links a noun phrase to the rest of the sentence (showing where or when).',
        `Look for the word showing ${kind} in "${tokens.join(' ')}".`,
        `"${word}" is the preposition of ${kind}.`
      ]
    });
  }
  for (const m of PREP_MCQ_SETS) {
    pool.push({
      contentKey: `spag:prep_mcq:${m.prompt}`,
      objectiveId: 'spag.year3.grammar.prepositions',
      tier: 3,
      interactionMode: 'mcq',
      promptText: m.prompt,
      options: m.options,
      answer: m.answer,
      hints: ['Compare what each preposition tells you: WHERE, WHEN, or WHY.', m.why, `Option ${m.answer} is correct.`]
    });
  }

  // 3. Year 3 Conjunctions
  for (const item of Y3_CONJUNCTION_ITEMS) {
    if (item.mode === 'cloze') {
      pool.push({
        contentKey: `spag:conj_cloze:${item.ans}:${item.parts[0]}`,
        objectiveId: 'spag.year3.clauses.conjunctions',
        tier: item.tier,
        interactionMode: 'cloze',
        promptText: 'Pick the best conjunction to link the clauses.',
        sentenceParts: item.parts,
        options: item.opts,
        answer: item.ans,
        hints: ['Read both clauses and check how they relate (cause, time, or condition).', item.hint, `"${item.ans}" links the clauses accurately.`]
      });
    } else {
      pool.push({
        contentKey: `spag:conj_tok:${item.word}:${item.tokens.join('_')}`,
        objectiveId: 'spag.year3.clauses.conjunctions',
        tier: item.tier,
        interactionMode: 'token-select',
        promptText: 'Tap the SUBORDINATING CONJUNCTION in this sentence.',
        tokens: item.tokens,
        answerIndices: [item.idx],
        hints: ['Subordinating conjunctions introduce dependent clauses (e.g., although, when, because, unless, since).', 'Look for the word linking the subordinate clause to the main clause.', `"${item.word}" is the subordinating conjunction.`]
      });
    }
  }

  // 4. Year 3 Present Perfect
  for (const [subj, past, perf, prog, rest] of Y3_PRESENT_PERFECT_PAIRS) {
    pool.push({
      contentKey: `spag:pp_mcq:${subj}:${perf}`,
      objectiveId: 'spag.year3.tense.present_perfect',
      tier: 2,
      interactionMode: 'mcq',
      promptText: 'Which sentence is written in the PRESENT PERFECT form?',
      options: [
        { id: 'A', label: `${subj} ${past} ${rest} yesterday.` },
        { id: 'B', label: `${subj} ${perf} ${rest}.` },
        { id: 'C', label: `${subj} ${prog} ${rest} now.` }
      ],
      answer: 'B',
      hints: [
        'Present perfect uses "has" or "have" + the past participle of a verb.',
        `Option A uses simple past ("${past}"); Option C uses progressive ("${prog}").`,
        `"${perf}" is the present perfect form.`
      ]
    });
    pool.push({
      contentKey: `spag:pp_cloze:${subj}:${perf}`,
      objectiveId: 'spag.year3.tense.present_perfect',
      tier: 3,
      interactionMode: 'cloze',
      promptText: 'Complete the sentence in the PRESENT PERFECT form.',
      sentenceParts: [`${subj} `, ` ${rest} since Monday.`],
      options: [past, perf, prog],
      answer: perf,
      hints: [
        'Look for "has" or "have" + past participle to connect past action to now.',
        `"${past}" is simple past; "${prog}" is progressive.`,
        `"${perf}" forms the present perfect.`
      ]
    });
  }

  // 5. Year 3 Punctuation
  for (const sp of Y3_SPEECH_ITEMS) {
    pool.push({
      contentKey: `spag:speech:${sp.a}`,
      objectiveId: 'spag.year3.punctuation.speech_marks',
      tier: 2,
      interactionMode: 'mcq',
      promptText: 'Which sentence punctuates DIRECT SPEECH accurately?',
      options: [
        { id: 'A', label: sp.a },
        { id: 'B', label: sp.b },
        { id: 'C', label: sp.c },
        { id: 'D', label: sp.d }
      ],
      answer: 'A',
      hints: [
        'Inverted commas go ONLY around the exact words spoken aloud.',
        'Punctuation at the end of spoken words (!, ?, or ,) goes BEFORE the closing speech marks.',
        `Option A punctuates direct speech accurately: ${sp.a}`
      ]
    });
  }
  for (const ap of Y3_APOSTROPHE_ITEMS) {
    if (ap.tier === 1) {
      pool.push({
        contentKey: `spag:apos_cloze:${ap.ans}:${ap.parts[1]}`,
        objectiveId: 'spag.year3.punctuation.apostrophes',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Choose the accurate word or contraction.',
        sentenceParts: ap.parts,
        options: ap.opts,
        answer: ap.ans,
        hints: ['Check whether letters are omitted (contraction) or ownership is shown.', ap.hint, `"${ap.ans}" is correct here.`]
      });
    } else {
      pool.push({
        contentKey: `spag:apos_mcq:${ap.opts[0].label}`,
        objectiveId: 'spag.year3.punctuation.apostrophes',
        tier: 3,
        interactionMode: 'mcq',
        promptText: ap.prompt,
        options: ap.opts,
        answer: ap.ans,
        hints: ['For one owner (singular possession), add ’s directly to the singular noun.', ap.why, `Option ${ap.ans} is correct.`]
      });
    }
  }

  // 6. Year 6 Modals & Determiners
  for (const [tokens, idx, word] of Y6_MODAL_TEMPLATES) {
    pool.push({
      contentKey: `spag:modal:${word}:${tokens.join('_')}`,
      objectiveId: 'spag.year6.grammar.modal_determiners',
      tier: 1,
      interactionMode: 'token-select',
      promptText: 'Tap the MODAL VERB showing possibility or obligation.',
      tokens,
      answerIndices: [idx],
      hints: ['Modal verbs express possibility, ability, or obligation (can, could, may, might, must, should, will, would, ought).', 'Look right before the main verb.', `"${word}" is the modal verb.`]
    });
  }
  for (const [tokens, indices, preview] of Y6_DETERMINER_TEMPLATES) {
    pool.push({
      contentKey: `spag:y6det:${preview}:${tokens.join('_')}`,
      objectiveId: 'spag.year6.grammar.modal_determiners',
      tier: 2,
      interactionMode: 'token-select',
      promptText: 'Tap a DETERMINER introducing a noun in this sentence.',
      tokens,
      answerIndices: indices,
      hints: ['Determiners introduce nouns (e.g., a, the, those, these, every, several, both, neither, our).', 'Look right before each noun phrase.', `Determiners here include: ${preview}.`]
    });
  }

  // 7. Year 6 Dual-Class Context Words
  for (const [word, nounSent, verbSent] of DUAL_CLASS_WORDS) {
    pool.push({
      contentKey: `spag:dual_v:${word}`,
      objectiveId: 'spag.year6.grammar.contextual_word_class',
      tier: 2,
      interactionMode: 'mcq',
      promptText: `In "${verbSent}", what word class is "${word}"?`,
      options: [
        { id: 'A', label: 'Noun' },
        { id: 'B', label: 'Verb' },
        { id: 'C', label: 'Adjective' },
        { id: 'D', label: 'Adverb' }
      ],
      answer: 'B',
      hints: [`"${word}" can be a noun OR a verb depending on context.`, 'Check if it names a thing or describes an action being done.', `Here "${word}" is the action, so it is a Verb.`]
    });
    pool.push({
      contentKey: `spag:dual_n:${word}`,
      objectiveId: 'spag.year6.grammar.contextual_word_class',
      tier: 3,
      interactionMode: 'mcq',
      promptText: `In "${nounSent}", what word class is "${word}"?`,
      options: [
        { id: 'A', label: 'Noun' },
        { id: 'B', label: 'Verb' },
        { id: 'C', label: 'Preposition' },
        { id: 'D', label: 'Adverb' }
      ],
      answer: 'A',
      hints: ['Check whether a determiner or adjective appears right before it.', 'In this sentence it names a thing rather than an action.', `Here "${word}" functions as a Noun.`]
    });
  }

  // 8. Year 6 Clauses, Passive & Subjunctive
  for (const [tokens, idx, word] of Y6_RELATIVE_ITEMS) {
    pool.push({
      contentKey: `spag:rel_tok:${word}:${tokens.join('_')}`,
      objectiveId: 'spag.year6.clauses.relative_subordinate',
      tier: 1,
      interactionMode: 'token-select',
      promptText: 'Tap the RELATIVE PRONOUN introducing the relative clause.',
      tokens,
      answerIndices: [idx],
      hints: ['Relative pronouns link extra information to a noun (who, whom, whose, which, that, where).', 'Look right after the main noun.', `"${word}" is the relative pronoun.`]
    });
  }
  for (const rc of Y6_RELATIVE_MCQS) {
    pool.push({
      contentKey: `spag:rel_mcq:${rc.prompt}:${rc.opts[0].label}`,
      objectiveId: 'spag.year6.clauses.relative_subordinate',
      tier: 2,
      interactionMode: 'mcq',
      promptText: rc.prompt,
      options: rc.opts,
      answer: rc.ans,
      hints: ['Check whether the clause describes a noun (relative) or gives a time/reason condition (adverbial subordinate).', rc.why, `Option ${rc.ans} is correct.`]
    });
  }
  for (const [act, pas, prog, other] of Y6_PASSIVE_PAIRS) {
    pool.push({
      contentKey: `spag:passive:${pas}`,
      objectiveId: 'spag.year6.grammar.passive_subjunctive',
      tier: 2,
      interactionMode: 'mcq',
      promptText: 'Which sentence is written in the PASSIVE VOICE?',
      options: [
        { id: 'A', label: act },
        { id: 'B', label: pas },
        { id: 'C', label: prog },
        { id: 'D', label: other }
      ],
      answer: 'B',
      hints: ['In passive voice, the subject receives the action rather than performing it.', 'Look for "was/were + past participle (+ by ...)".', `Option B ("${pas}") is in the passive voice.`]
    });
  }
  for (const sb of Y6_SUBJUNCTIVE_ITEMS) {
    pool.push({
      contentKey: `spag:subj:${sb.ans}:${sb.parts[0]}`,
      objectiveId: 'spag.year6.grammar.passive_subjunctive',
      tier: 3,
      interactionMode: 'cloze',
      promptText: 'Select the formal SUBJUNCTIVE verb form.',
      sentenceParts: sb.parts,
      options: sb.opts,
      answer: sb.ans,
      hints: ['Subjunctive mood expresses hypothetical conditions or formal demands/recommendations.', sb.why, `"${sb.ans}" is the formal subjunctive form.`]
    });
  }

  // 9. Year 6 Punctuation
  for (const pc of Y6_PUNCT_CLAUSE_ITEMS) {
    pool.push({
      contentKey: `spag:y6punct:${pc.prompt}:${pc.opts[0].label}`,
      objectiveId: 'spag.year6.punctuation.colons_semicolons',
      tier: pc.tier,
      interactionMode: 'mcq',
      promptText: pc.prompt,
      options: pc.opts,
      answer: pc.ans,
      hints: ['Test parenthesis by omitting the bracketed/dashed words; test semi-colons by checking if both sides are complete main clauses.', pc.why, `Option ${pc.ans} is correct.`]
    });
  }
  for (const hp of Y6_HYPHEN_PLURAL_ITEMS) {
    pool.push({
      contentKey: `spag:y6hyph:${hp.prompt}:${hp.opts[0].label}`,
      objectiveId: 'spag.year6.punctuation.hyphens_parenthesis',
      tier: hp.tier,
      interactionMode: 'mcq',
      promptText: hp.prompt,
      options: hp.opts,
      answer: hp.ans,
      hints: ['Hyphens link compound adjectives before nouns; regular plural possessives place the apostrophe after -s.', hp.why, `Option ${hp.ans} is correct.`]
    });
  }

  return pool;
}
