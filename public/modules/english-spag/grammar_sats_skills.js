/**
 * Sprint 08 — Additional KS2 SATs & IXL UK G&P Skills (British English).
 * Year 3:
 *  - spag.year3.sentences.types (Statement, Question, Command, Exclamation — DfE KS1/LKS2)
 *  - spag.year3.morphology.irregulars (Irregular plurals & past-tense verbs)
 * Year 6:
 *  - spag.year6.vocab.synonyms_antonyms
 *  - spag.year6.vocab.greek_latin_roots
 *  - spag.year6.grammar.subject_object
 *  - spag.year6.grammar.formal_register_tags
 *  - spag.year6.punctuation.bullets_ellipsis
 *  - spag.year6.cohesion.adverbials
 */

function rotateOpts(arr, ansIdx, seedIdx) {
  const shift = seedIdx % arr.length;
  const rotated = arr.slice(shift).concat(arr.slice(0, shift));
  let answer = 'A';
  const options = rotated.map((label, i) => {
    const id = String.fromCharCode(65 + i);
    if ((i + shift) % arr.length === ansIdx) answer = id;
    return { id, label };
  });
  return { options, answer };
}

const Y3_SENT_TYPES = [
  ['Please hang your coat on the peg.', 'Command', 'Starts with a polite bossy verb instructing someone to act.'],
  ['Put your pencil down now.', 'Command', 'Tells the reader to do something right away.'],
  ['Open the greenhouse window gently.', 'Command', 'Imperative verb "Open" gives an instruction.'],
  ['Do not step onto the wet paint.', 'Command', 'Gives a direct rule telling someone what not to do.'],
  ['Pass the blue scissors, please.', 'Command', 'Imperative verb "Pass" requests an action.'],
  ['What an enormous sunflower you grew!', 'Exclamation', 'DfE rule: starts with "What" and includes a verb ("grew") ending in "!".'],
  ['How brightly the lanterns glow tonight!', 'Exclamation', 'DfE rule: starts with "How" and includes a verb ("glow") ending in "!".'],
  ['What a clever bridge she built!', 'Exclamation', 'Starts with "What" + verb "built" + exclamation mark.'],
  ['How quickly the swallows flew south!', 'Exclamation', 'Starts with "How" + verb "flew" + exclamation mark.'],
  ['Where does the River Severn begin?', 'Question', 'Asks for information and ends with a question mark.'],
  ['Have you seen my silver compass?', 'Question', 'Asks the listener to answer yes or no.'],
  ['Which planet lies closest to the Sun?', 'Question', 'Starts with question word "Which" and ends with "?".'],
  ['Why did the Vikings cross the North Sea?', 'Question', 'Starts with "Why" and requests a reason.'],
  ['The badger trotted across the damp lawn.', 'Statement', 'Gives a clear fact or piece of information.'],
  ['Edinburgh Castle stands high on a rock.', 'Statement', 'Reports information and finishes with a full stop.'],
  ['Our class planted bulbs near the gate.', 'Statement', 'Shares something that happened.']
];

const Y3_IRREGULARS = [
  { parts: ['Three grey', 'scurried under the wooden shed.'], opts: ['mice', 'mouses', 'mices', 'mouse'], ans: 'mice', why: '"Mouse" has an irregular plural — never "mouses".' },
  { parts: ['A flock of wild', 'flew over the loch.'], opts: ['geese', 'gooses', 'geeses', 'goose'], ans: 'geese', why: '"Goose" changes its vowel to "geese" in the plural.' },
  { parts: ['All the', 'clapped loudly after assembly.'], opts: ['children', 'childs', 'childrens', 'child'], ans: 'children', why: '"Child" becomes "children" (no -s needed!).' },
  { parts: ['Autumn', 'tumbled onto the park benches.'], opts: ['leaves', 'leafs', 'leave', 'leafes'], ans: 'leaves', why: 'Nouns ending in -f often change to -ves in the plural.' },
  { parts: ['The chef sharpened two silver', '.'], opts: ['knives', 'knifes', 'knifves', 'knife'], ans: 'knives', why: '"Knife" changes -fe to -ves in the plural.' },
  { parts: ['Five woolly', 'grazed beside the dry-stone wall.'], opts: ['sheep', 'sheeps', 'sheepes', 'shoop'], ans: 'sheep', why: '"Sheep" stays identical in both singular and plural.' },
  { parts: ['Dentists help us keep all our', 'clean.'], opts: ['teeth', 'tooths', 'teethes', 'tooth'], ans: 'teeth', why: '"Tooth" changes vowel to "teeth".' },
  { parts: ['Dad slipped both muddy', 'by the radiator.'], opts: ['feet', 'foots', 'feets', 'foot'], ans: 'feet', why: '"Foot" becomes "feet" in the plural.' },
  { parts: ['Yesterday Mrs Patel', 'us a brilliant song.'], opts: ['taught', 'teached', 'tought', 'teach'], ans: 'taught', why: 'Irregular past tense of "teach" is "taught".' },
  { parts: ['Sam', 'the high ball cleanly at the boundary.'], opts: ['caught', 'catched', 'cought', 'catch'], ans: 'caught', why: 'Irregular past tense of "catch" is "caught".' },
  { parts: ['Mum', 'fresh strawberries at the market.'], opts: ['bought', 'buyed', 'baught', 'buys'], ans: 'bought', why: 'Irregular past tense of "buy" is "bought".' },
  { parts: ['Freya', 'a neat letter to her cousin in Bath.'], opts: ['wrote', 'writed', 'written', 'write'], ans: 'wrote', why: 'Irregular simple past tense of "write" is "wrote".' },
  { parts: ['The otters', 'swiftly across the calm stream.'], opts: ['swam', 'swimmed', 'swum', 'swim'], ans: 'swam', why: 'Simple past of "swim" is "swam".' },
  { parts: ['Leo', 'a turquoise notebook from the shelf.'], opts: ['chose', 'choosed', 'chosen', 'choose'], ans: 'chose', why: 'Simple past of "choose" is "chose".' },
  { parts: ['The class', 'tall sunflowers in April.'], opts: ['grew', 'growed', 'grown', 'grow'], ans: 'grew', why: 'Simple past of "grow" is "grew".' },
  { parts: ['Maya', 'her warm scarf when the wind rose.'], opts: ['wore', 'weared', 'worn', 'wear'], ans: 'wore', why: 'Simple past of "wear" is "wore".' }
];

const Y6_SYN_ANT = [
  ['SYNONYM', 'enormous', ['colossal', 'fragile', 'narrow', 'brief'], 'colossal', 'Means extremely large.'],
  ['ANTONYM', 'generous', ['stingy', 'kind', 'cheerful', 'brave'], 'stingy', 'Opposite of giving freely.'],
  ['SYNONYM', 'reluctant', ['hesitant', 'eager', 'certain', 'bold'], 'hesitant', 'Means unwilling or unsure before acting.'],
  ['ANTONYM', 'ancient', ['modern', 'ruined', 'fragile', 'dusty'], 'modern', 'Opposite of very old.'],
  ['SYNONYM', 'tranquil', ['peaceful', 'frantic', 'noisy', 'bitter'], 'peaceful', 'Means calm and quiet.'],
  ['ANTONYM', 'scarce', ['abundant', 'rare', 'tiny', 'hollow'], 'abundant', 'Opposite of hard to find.'],
  ['SYNONYM', 'observe', ['notice', 'ignore', 'conceal', 'invent'], 'notice', 'Means watch or spot carefully.'],
  ['ANTONYM', 'opaque', ['transparent', 'murky', 'solid', 'dense'], 'transparent', 'Opposite of blocking all light.'],
  ['SYNONYM', 'cautious', ['careful', 'reckless', 'clumsy', 'sudden'], 'careful', 'Means taking care to avoid danger.'],
  ['ANTONYM', 'triumph', ['defeat', 'victory', 'applause', 'prize'], 'defeat', 'Opposite of winning or succeeding.'],
  ['SYNONYM', 'vivid', ['bright', 'faded', 'murky', 'plain'], 'bright', 'Means intensely clear and colourful.'],
  ['ANTONYM', 'fragile', ['sturdy', 'delicate', 'brittle', 'thin'], 'sturdy', 'Opposite of easily broken.'],
  ['SYNONYM', 'commence', ['begin', 'pause', 'vanish', 'refuse'], 'begin', 'Formal synonym meaning "start".'],
  ['ANTONYM', 'expand', ['shrink', 'stretch', 'swell', 'grow'], 'shrink', 'Opposite of getting larger.'],
  ['SYNONYM', 'peculiar', ['unusual', 'ordinary', 'familiar', 'simple'], 'unusual', 'Means strange or out of the ordinary.'],
  ['ANTONYM', 'hostile', ['friendly', 'fierce', 'angry', 'harsh'], 'friendly', 'Opposite of unfriendly or aggressive.']
];

const Y6_ROOTS = [
  ['aqua', 'aquarium / aqueduct', 'water', ['fire', 'air', 'sound'], 'Latin "aqua" means water.'],
  ['tele', 'telescope / telephone', 'far away', ['tiny', 'under', 'fast'], 'Greek "tele" means distant / far away.'],
  ['chron', 'chronology / chronicle', 'time', ['heat', 'earth', 'light'], 'Greek "chronos" means time.'],
  ['geo', 'geography / geology', 'Earth', ['star', 'water', 'life'], 'Greek "geo" means Earth / land.'],
  ['bio', 'biology / biography', 'life', ['stone', 'wind', 'number'], 'Greek "bios" means life.'],
  ['graph', 'autograph / photograph', 'write or draw', ['hear', 'build', 'carry'], 'Greek "graph" means writing or drawing.'],
  ['photo', 'photosynthesis / photograph', 'light', ['water', 'sound', 'earth'], 'Greek "phos / photo" means light.'],
  ['therm', 'thermometer / thermal', 'heat', ['cold', 'speed', 'shape'], 'Greek "therme" means heat / warmth.'],
  ['micro', 'microscope / microbe', 'tiny / small', ['huge', 'round', 'ancient'], 'Greek "mikros" means very small.'],
  ['port', 'transport / portable', 'carry', ['speak', 'break', 'see'], 'Latin "portare" means to carry.'],
  ['spect', 'inspect / spectator', 'look / watch', ['hear', 'write', 'hide'], 'Latin "spectare" means to look at.'],
  ['scrib / script', 'describe / manuscript', 'write', ['move', 'draw', 'sing'], 'Latin "scribere" means to write.'],
  ['dict', 'dictionary / predict', 'speak / say', ['walk', 'feel', 'build'], 'Latin "dicere" means to say / tell.'],
  ['aud', 'audible / audience', 'hear', ['see', 'taste', 'touch'], 'Latin "audire" means to hear.'],
  ['fract', 'fraction / fracture', 'break', ['join', 'climb', 'count'], 'Latin "frangere" means to break.'],
  ['multi', 'multiply / multicoloured', 'many', ['one', 'half', 'none'], 'Latin "multus" means many.']
];

const Y6_SUBJ_OBJ = [
  [['The', 'baker', 'iced', 'the', 'cake.'], 4, 'object', 'cake.', 'What is receiving the icing?'],
  [['The', 'baker', 'iced', 'the', 'cake.'], 1, 'subject', 'baker', 'Who is performing the icing?'],
  [['Heavy', 'gales', 'shook', 'the', 'lantern.'], 1, 'subject', 'gales', 'Which noun performs the shaking?'],
  [['Heavy', 'gales', 'shook', 'the', 'lantern.'], 4, 'object', 'lantern.', 'Which noun receives the shaking?'],
  [['The', 'scientist', 'tested', 'two', 'samples.'], 1, 'subject', 'scientist', 'Who carries out the testing?'],
  [['The', 'scientist', 'tested', 'two', 'samples.'], 4, 'object', 'samples.', 'What is being tested?'],
  [['A', 'kingfisher', 'caught', 'a', 'minnow.'], 1, 'subject', 'kingfisher', 'Who does the catching?'],
  [['A', 'kingfisher', 'caught', 'a', 'minnow.'], 4, 'object', 'minnow.', 'What gets caught?'],
  [['Volunteers', 'cleared', 'the', 'muddy', 'path.'], 0, 'subject', 'Volunteers', 'Who did the clearing?'],
  [['Volunteers', 'cleared', 'the', 'muddy', 'path.'], 4, 'object', 'path.', 'What was cleared?'],
  [['The', 'choir', 'performed', 'three', 'carols.'], 1, 'subject', 'choir', 'Who performed?'],
  [['The', 'choir', 'performed', 'three', 'carols.'], 4, 'object', 'carols.', 'What did the choir perform?'],
  [['Frost', 'painted', 'the', 'glass', 'pane.'], 0, 'subject', 'Frost', 'What did the painting?'],
  [['Frost', 'painted', 'the', 'glass', 'pane.'], 4, 'object', 'pane.', 'What received the frost?']
];

const Y6_REGISTER_TAGS = [
  ['Which sentence is written in the most FORMAL register?', ['We regret to inform you that the trip is postponed.', 'Sorry, the trip’s off!', 'Bad news — trip is cancelled mates.', 'No trip today, guys.'], 'Formal writing avoids contractions and slang.'],
  ['Which sentence is written in Standard English?', ['I did not see anything in the hall.', 'I never seen nothing in the hall.', 'I didn’t see nothing there.', 'Me and him seen nothing.'], 'Avoid double negatives and "seen" without "have".'],
  ['Which question tag correctly finishes: “She lives in Bristol, ___”?', ['doesn’t she?', 'does she?', 'isn’t she?', 'hasn’t she?'], 'Positive statement takes a negative matching auxiliary ("does" → "doesn’t").'],
  ['Which question tag correctly finishes: “You haven’t forgotten, ___”?', ['have you?', 'haven’t you?', 'do you?', 'did you?'], 'Negative statement takes a positive tag with the same auxiliary ("have").'],
  ['Which question tag correctly finishes: “They were early, ___”?', ['weren’t they?', 'were they?', 'didn’t they?', 'aren’t they?'], 'Match past auxiliary "were" → negative "weren’t".'],
  ['Which sentence uses Standard English accurately?', ['We were amazed by the eclipse.', 'We was amazed by the eclipse.', 'Us were amazed by the eclipse.', 'We am amazed by the eclipse.'], 'Plural subject "We" requires "were".'],
  ['Which verb choice sounds most FORMAL in a letter to a council?', ['assist', 'help out', 'lend a hand', 'pitch in'], 'Formal letters choose single-word Latinate verbs over idioms.'],
  ['Which sentence replaces informal “find out” with a FORMAL verb?', ['Inspectors will discover the cause.', 'Inspectors will suss out the cause.', 'Inspectors will sniff out the cause.', 'Inspectors will grab the cause.'], 'Formal reports use precise verbs like "discover" or "ascertain".'],
  ['Which question tag correctly finishes: “It will snow tonight, ___”?', ['won’t it?', 'will it?', 'doesn’t it?', 'isn’t it?'], 'Negative of "will" is "won’t".'],
  ['Which sentence uses Standard English for “those”?', ['Pass me those blue folders.', 'Pass me them blue folders.', 'Pass me they blue folders.', 'Pass me theirs blue folders.'], 'Use determiner "those", never pronoun "them", before a noun.'],
  ['Which sentence uses FORMAL register accurately?', ['Please enter via the main reception.', 'Pop round the front door.', 'Just nip in the lobby.', 'Head on in the main bit.'], 'Preposition "via" and "reception" match formal notices.'],
  ['Which sentence avoids a double negative?', ['We could barely find any shells.', 'We couldn’t barely find no shells.', 'We didn’t find no shells.', 'Nobody never found nothing.'], 'One negative word ("barely") is enough in Standard English.'],
  ['Which question tag correctly finishes: “Ben can swim, ___”?', ['can’t he?', 'can he?', 'don’t he?', 'won’t he?'], 'Match modal "can" → "can’t he?".'],
  ['Which sentence is written in Standard English?', ['She should have checked the map.', 'She should of checked the map.', 'She should’ve of checked it.', 'Her should have checked it.'], 'Always write "should have" (or "should’ve"), never "should of".'],
  ['Which question tag correctly finishes: “We must keep quiet, ___”?', ['mustn’t we?', 'must we?', 'don’t we?', 'aren’t we?'], 'Match modal "must" → negative "mustn’t we?".']
];

const Y6_BULLETS_ELLIPSIS = [
  ['Which list of bullet points is punctuated MOST consistently?', ['• warm coat\n• spare socks\n• sturdy boots', '• warm coat.\n• Spare socks\n• sturdy boots!', '• Warm coat\n• spare socks;\n• sturdy boots.', '• warm coat,\n• Spare socks!\n• sturdy boots'], 'Short noun-phrase bullets stay consistent: same starting case and no mixed punctuation.'],
  ['Why does a writer use an ELLIPSIS (…) at the end of: “The door creaked open, and inside stood…”?', ['To build suspense or leave a pause.', 'To introduce a list of items.', 'To separate two numbers.', 'To show speech belonging to a character.'], 'Ellipsis signals trailing off, pause or tension.'],
  ['When full sentences follow a colon in a bullet list, what punctuation fits each bullet?', ['Capital letter at start, full stop at end.', 'No capital letter and commas only.', 'Question marks after every item.', 'Semi-colon after a full stop.'], 'Full-sentence bullets behave like normal sentences.'],
  ['Which sentence uses an ELLIPSIS accurately to show hesitation?', ['“I… I think I heard footsteps,” whispered Owen.', '“I think: I heard footsteps,” whispered Owen.', '“I; I think I heard footsteps,” whispered Owen.', '“I-I-think-I-heard footsteps,” whispered Owen.'], 'Three dots show a nervous pause inside speech.'],
  ['How many dots make a standard ELLIPSIS?', ['Three ( … )', 'Two ( .. )', 'Four ( …. )', 'Five ( ….. )'], 'A standard ellipsis always consists of three dots.'],
  ['Which lead-in clause uses a COLON accurately before bullet points?', ['Remember to pack these essentials:', 'Remember to pack:', 'Pack: essentials these:', 'These essentials;'], 'Place a colon after a complete main clause introducing the list.'],
  ['Which bullet set uses consistent full-sentence style?', ['• Check your compass.\n• Pack extra water.', '• Check your compass\n• pack extra water.', '• check your compass.\n• Pack extra water!', '• Checking compass.\n• Pack extra water.'], 'Both bullets start with a capital and end with a full stop.'],
  ['Which sentence uses an ELLIPSIS inside a quotation to show words were omitted?', ['“Fourscore… dedicated to the proposition.”', '“Fourscore: dedicated to the proposition.”', '“Fourscore; dedicated to the proposition.”', '“Fourscore-dedicated to the proposition.”'], 'In non-fiction, ellipsis marks skipped words in a quote.'],
  ['Which sentence ends with a cliffhanger ELLIPSIS?', ['He lifted the brass lid and gasped…', 'He lifted the brass lid and gasped:', 'He lifted the brass lid and gasped;', 'He lifted the brass lid and gasped,'], 'Trailing off into suspense uses three dots.'],
  ['When bullets are single nouns/phrases, which punctuation stays neatest?', ['Consistent lowercase with no full stop (or full stop on last only).', 'Random exclamation marks on each bullet.', 'Different tenses and capitals on every line.', 'Colons after every single noun.'], 'Keep every bullet item parallel in grammar and style.'],
  ['Which option shows parallel structure in a bullet list?', ['• wash the apples\n• slice the pears\n• stir the oats', '• wash the apples\n• slicing the pears\n• oats get stirred', '• Wash apples.\n• slice the pears\n• oats!', '• washing apples\n• slice pears;\n• Stir oats.'], 'Start every action bullet with the same verb form.'],
  ['Which punctuation mark indicates an unfinished thought?', ['Ellipsis (…)', 'Hyphen (-)', 'Apostrophe (’)', 'Inverted comma (“ ”)'], 'Ellipsis shows a thought left unfinished.'],
  ['Which sentence correctly introduces a bulleted shopping list?', ['Buy the following items for baking:', 'Buy:', 'For baking buy;', 'Items: for baking:'], 'Ensure a complete independent clause before the colon.'],
  ['Which bullet item matches “• Feed the guinea pigs.  • Water the herbs.”?', ['• Lock the garden shed.', '• locking the garden shed', '• lock the garden shed!', '• garden shed locked;'], 'Match full-sentence style: capital start, full stop end.']
];

const Y6_COHESION = [
  { parts: ['The trek was exhausting;', 'the summit view made every step worthwhile.'], opts: ['however,', 'for example,', 'similarly,', 'firstly,'], ans: 'however,', why: 'Signals a clear contrast with the previous clause.' },
  { parts: ['Solar panels capture clean energy.', 'they cut household electricity bills.'], opts: ['Furthermore,', 'Instead,', 'However,', 'Otherwise,'], ans: 'Furthermore,', why: 'Adds an extra supporting point in the same direction.' },
  { parts: ['Heavy frost coated the tracks.', 'the early train was delayed.'], opts: ['Consequently,', 'Meanwhile,', 'In contrast,', 'Similarly,'], ans: 'Consequently,', why: 'Links cause (frost) to its direct effect (delay).' },
  { parts: ['Maya sketched the lighthouse.', 'Sam measured the headland width.'], opts: ['Meanwhile,', 'Therefore,', 'Nevertheless,', 'Finally,'], ans: 'Meanwhile,', why: 'Shows two events happening at the same time.' },
  { parts: ['Rain soaked the pitch all week.', 'the cup match went ahead.'], opts: ['Nevertheless,', 'In addition,', 'For instance,', 'Thus,'], ans: 'Nevertheless,', why: 'Shows contrast meaning "even so / despite that".' },
  { parts: ['Many UK mammals hibernate;', 'hedgehogs curl inside leaf piles.'], opts: ['for example,', 'instead,', 'otherwise,', 'earlier,'], ans: 'for example,', why: 'Introduces a concrete instance supporting the claim.' },
  { parts: ['Mix the dry flour and oats.', 'fold in the melted butter slowly.'], opts: ['Next,', 'However,', 'Unfortunately,', 'Although,'], ans: 'Next,', why: 'Time cohesive device ordering procedural steps.' },
  { parts: ['Desert foxes sport pale fur.', 'Arctic hares grow snowy coats.'], opts: ['Similarly,', 'However,', 'Therefore,', 'Instead,'], ans: 'Similarly,', why: 'Compares two ideas sharing the same pattern.' },
  { parts: ['City centres bustle loudly.', 'coastal villages often feel tranquil.'], opts: ['In contrast,', 'Furthermore,', 'As a result,', 'Firstly,'], ans: 'In contrast,', why: 'Highlights the sharp difference between two settings.' },
  { parts: ['Close the laboratory door tightly.', 'warm air will escape.'], opts: ['Otherwise,', 'Similarly,', 'Moreover,', 'Eventually,'], ans: 'Otherwise,', why: 'Warns about the consequence if the instruction is ignored.' },
  { parts: ['We tested sand, clay and loam.', 'we recorded every water drip.'], opts: ['Afterwards,', 'Conversely,', 'Nevertheless,', 'Despite,'], ans: 'Afterwards,', why: 'Orders the next stage chronologically.' },
  { parts: ['Read the safety label carefully.', 'wear goggles during mixing.'], opts: ['In addition,', 'However,', 'In contrast,', 'Alternatively,'], ans: 'In addition,', why: 'Builds a second matching safety instruction.' },
  { parts: ['Every team checked its facts.', 'their final reports felt reliable.'], opts: ['As a result,', 'Instead,', 'Meanwhile,', 'However,'], ans: 'As a result,', why: 'Connects preparation to the positive outcome.' },
  { parts: ['We had debated all afternoon.', 'everyone agreed on the final route.'], opts: ['Eventually,', 'Similarly,', 'For example,', 'Conversely,'], ans: 'Eventually,', why: 'Signals completion after a long sequence.' }
];

export function getSatsExtraSkillsPool() {
  const pool = [];

  for (let i = 0; i < Y3_SENT_TYPES.length; i++) {
    const [sent, ans, why] = Y3_SENT_TYPES[i];
    const baseOpts = ['Statement', 'Question', 'Command', 'Exclamation'];
    const { options, answer } = rotateOpts(baseOpts, baseOpts.indexOf(ans), 0);
    pool.push({
      contentKey: `spag:s8:stype:${sent}`,
      objectiveId: 'spag.year3.sentences.types',
      tier: ans === 'Exclamation' ? 2 : 1,
      interactionMode: 'mcq',
      promptText: `What type of sentence is: “${sent}”`,
      options,
      answer,
      hints: [
        'Decide if the sentence shares a fact, asks something, gives an instruction, or exclaims starting with What/How.',
        why,
        `This is a ${ans}.`
      ]
    });
  }

  for (const ir of Y3_IRREGULARS) {
    pool.push({
      contentKey: `spag:s8:irreg:${ir.ans}:${ir.parts[0]}`,
      objectiveId: 'spag.year3.morphology.irregulars',
      tier: 2,
      interactionMode: 'cloze',
      promptText: 'Choose the accurate irregular plural or past-tense verb.',
      sentenceParts: ir.parts,
      options: ir.opts,
      answer: ir.ans,
      hints: [
        'Some English nouns and verbs break the usual -s or -ed rule — read the sentence aloud carefully.',
        ir.why,
        `"${ir.ans}" is the accurate irregular form.`
      ]
    });
  }

  for (let i = 0; i < Y6_SYN_ANT.length; i++) {
    const [kind, word, opts, ans, why] = Y6_SYN_ANT[i];
    const { options, answer } = rotateOpts(opts, opts.indexOf(ans), i);
    pool.push({
      contentKey: `spag:s8:synant:${kind}:${word}`,
      objectiveId: 'spag.year6.vocab.synonyms_antonyms',
      tier: kind === 'SYNONYM' ? 1 : 2,
      interactionMode: 'mcq',
      promptText: `Which word is a ${kind} of “${word}”?`,
      options,
      answer,
      hints: [
        kind === 'SYNONYM' ? 'A synonym shares the same or nearly the same meaning.' : 'An antonym means the exact opposite.',
        why,
        `"${ans}" is the best ${kind.toLowerCase()} of "${word}".`
      ]
    });
  }

  for (let i = 0; i < Y6_ROOTS.length; i++) {
    const [root, ex, ans, wrong, why] = Y6_ROOTS[i];
    const { options, answer } = rotateOpts([ans, ...wrong], 0, i + 1);
    pool.push({
      contentKey: `spag:s8:root:${root}`,
      objectiveId: 'spag.year6.vocab.greek_latin_roots',
      tier: 2,
      interactionMode: 'mcq',
      promptText: `Using “${ex}” as clues, what does the root “${root}” mean?`,
      options,
      answer,
      hints: [
        'Compare what both example words have in common.',
        why,
        `The root "${root}" means "${ans}".`
      ]
    });
  }

  for (const [tokens, idx, role, ansWord, why] of Y6_SUBJ_OBJ) {
    pool.push({
      contentKey: `spag:s8:so:${role}:${tokens.join('_')}`,
      objectiveId: 'spag.year6.grammar.subject_object',
      tier: role === 'subject' ? 1 : 2,
      interactionMode: 'token-select',
      promptText: `Tap the ${role.toUpperCase()} noun in this sentence.`,
      tokens,
      answerIndices: [idx],
      hints: [
        'Find the action verb first: the subject does the action; the object receives it.',
        why,
        `"${ansWord}" is the ${role}.`
      ]
    });
  }

  for (let i = 0; i < Y6_REGISTER_TAGS.length; i++) {
    const [prompt, opts, why] = Y6_REGISTER_TAGS[i];
    const { options, answer } = rotateOpts(opts, 0, i + 2);
    pool.push({
      contentKey: `spag:s8:reg:${prompt}:${opts[0]}`,
      objectiveId: 'spag.year6.grammar.formal_register_tags',
      tier: 2,
      interactionMode: 'mcq',
      promptText: prompt,
      options,
      answer,
      hints: [
        'Check tone (formal vs chatty), Standard English verb agreement, and matching question-tag polarity.',
        why,
        `Accurate choice: "${opts[0]}"`
      ]
    });
  }

  for (let i = 0; i < Y6_BULLETS_ELLIPSIS.length; i++) {
    const [prompt, opts, why] = Y6_BULLETS_ELLIPSIS[i];
    const { options, answer } = rotateOpts(opts, 0, i + 3);
    pool.push({
      contentKey: `spag:s8:bull:${prompt}`,
      objectiveId: 'spag.year6.punctuation.bullets_ellipsis',
      tier: 2,
      interactionMode: 'mcq',
      promptText: prompt,
      options,
      answer,
      hints: [
        'Bullet lists must stay parallel and consistent; an ellipsis uses exactly three dots (…).',
        why,
        `Accurate choice: "${opts[0]}"`
      ]
    });
  }

  for (const co of Y6_COHESION) {
    pool.push({
      contentKey: `spag:s8:coh:${co.ans}:${co.parts[0]}`,
      objectiveId: 'spag.year6.cohesion.adverbials',
      tier: 2,
      interactionMode: 'cloze',
      promptText: 'Pick the cohesive adverbial that links the two ideas cleanly.',
      sentenceParts: co.parts,
      options: co.opts,
      answer: co.ans,
      hints: [
        'Ask whether the second idea contrasts, adds, shows time order, gives an example, or shows a result.',
        co.why,
        `"${co.ans}" creates smooth cohesion.`
      ]
    });
  }

  return pool;
}
