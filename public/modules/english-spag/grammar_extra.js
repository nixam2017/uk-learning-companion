/**
 * Sprint 07 — Expanded SPaG Grammar & Punctuation Question Bank (British English).
 * Lifts every Year 3 and Year 6 Grammar/Punctuation objective pool to >= 32 distinct items.
 */

function shuffleHints(h1, h2, h3) {
  return [h1, h2, h3];
}

// ---------------------------------------------------------------------------
// Year 3 Expansions
// ---------------------------------------------------------------------------

const Y3_CONJ_EXTRA = [
  { parts: ['We hurried inside', 'dark storm clouds rolled over the hill.'], opts: ['because', 'unless', 'until', 'so'], ans: 'because', tier: 1, hint: 'The second clause gives the reason why we hurried inside.' },
  { parts: ['You cannot ride your bicycle', 'you wear your helmet safely.'], opts: ['unless', 'because', 'when', 'and'], ans: 'unless', tier: 2, hint: 'Look for the conjunction showing a necessary condition ("except if").' },
  { parts: ['Mia read her library book', 'the rain hammered the window.'], opts: ['while', 'so', 'or', 'unless'], ans: 'while', tier: 1, hint: 'Both actions happened at the exact same time.' },
  { parts: ['The team celebrated loudly', 'the referee blew the final whistle.'], opts: ['after', 'unless', 'although', 'before'], ans: 'after', tier: 1, hint: 'Check which event happened first in time.' },
  { parts: ['Keep stirring the soup gently', 'it begins to simmer.'], opts: ['until', 'because', 'if', 'but'], ans: 'until', tier: 2, hint: 'You keep stirring up to a certain point in time.' },
  { parts: ['Leo wore his woolly scarf', 'the April sunshine looked bright.'], opts: ['although', 'because', 'so', 'after'], ans: 'although', tier: 2, hint: 'The two ideas contrast unexpectedly!' },
  { parts: ['Take an umbrella to school', 'the forecast predicts heavy showers.'], opts: ['since', 'unless', 'before', 'until'], ans: 'since', tier: 2, hint: 'Here you need a conjunction meaning "because".' },
  { parts: ['Brush your teeth thoroughly', 'you climb into bed each night.'], opts: ['before', 'although', 'so', 'while'], ans: 'before', tier: 1, hint: 'Which action happens first?' },
  { parts: ['The puppy wagged its tail excitedly', 'Sam opened the garden gate.'], opts: ['when', 'unless', 'but', 'although'], ans: 'when', tier: 1, hint: 'Look for the time link connecting the two events.' },
  { parts: ['We will plant the sunflowers outside', 'the overnight frost has gone.'], opts: ['once', 'although', 'but', 'or'], ans: 'once', tier: 3, hint: 'Meaning "as soon as" the frost clears.' },
  { parts: ['Ben finished his neat handwriting,', 'he drew a small compass rose.'], opts: ['and', 'unless', 'although', 'because'], ans: 'and', tier: 1, hint: 'A coordinating conjunction adding a second action.' },
  { parts: ['Tariq wanted to buy the comic,', 'he had left his coins at home.'], opts: ['but', 'because', 'when', 'while'], ans: 'but', tier: 1, hint: 'A coordinating conjunction showing a simple contrast.' },
  { parts: ['Do you want an apple', 'a pear in your lunchbox today?'], opts: ['or', 'since', 'unless', 'before'], ans: 'or', tier: 1, hint: 'A coordinating conjunction giving a choice.' },
  { parts: ['The harbour bridge closed early,', 'the ferry carried passengers instead.'], opts: ['so', 'although', 'while', 'until'], ans: 'so', tier: 1, hint: 'Shows the result of the bridge closing.' },
  { parts: ['Wash the muddy boots carefully', 'you step onto the hall carpet.'], opts: ['before', 'because', 'although', 'yet'], ans: 'before', tier: 2, hint: 'Sequence the two actions: wash first, carpet second.' },
  { parts: ['The choir sang clearly', 'the microphone stopped working briefly.'], opts: ['even though', 'because', 'until', 'once'], ans: 'even though', tier: 3, hint: 'Shows strong contrast despite a problem.' },
  { parts: ['Amira stayed calm during the spelling bee', 'she had practised every evening.'], opts: ['because', 'unless', 'although', 'until'], ans: 'because', tier: 2, hint: 'Links the calm result back to her preparation.' },
  { parts: ['Owen checked his map twice', 'he could find the village theatre.'], opts: ['so that', 'unless', 'although', 'while'], ans: 'so that', tier: 3, hint: 'Explains the purpose of checking the map.' },
  { parts: ['We waited beside the oak tree', 'our coach arrived at noon.'], opts: ['until', 'if', 'unless', 'yet'], ans: 'until', tier: 2, hint: 'Marks the time when waiting stopped.' },
  { parts: ['Please close the greenhouse door', 'you finish watering the tomatoes.'], opts: ['when', 'unless', 'but', 'or'], ans: 'when', tier: 1, hint: 'Connects two actions happening one right after the other.' },
  { parts: ['Hannah wore sturdy boots', 'she planned to hike across the damp moor.'], opts: ['as', 'unless', 'although', 'or'], ans: 'as', tier: 3, hint: 'Used here to give a reason, like "because".' },
  { parts: ['The lantern flickered softly', 'a cool breeze drifted across the tent.'], opts: ['whenever', 'unless', 'but', 'so'], ans: 'whenever', tier: 3, hint: 'Means "every single time" the breeze blew.' }
];

const Y3_PREP_EXTRA = [
  [['The', 'robin', 'hopped', 'across', 'the', 'frozen', 'lawn.'], 3, 'across', 'place'],
  [['We', 'sheltered', 'beneath', 'the', 'wide', 'beech', 'tree.'], 2, 'beneath', 'place'],
  [['The', 'train', 'departed', 'before', 'eight', 'o’clock.'], 3, 'before', 'time'],
  [['Sam', 'placed', 'his', 'sketchbook', 'beside', 'the', 'window.'], 4, 'beside', 'place'],
  [['The', 'badger', 'slept', 'quietly', 'inside', 'its', 'warm', 'sett.'], 4, 'inside', 'place'],
  [['After', 'supper,', 'Priya', 'practised', 'her', 'violin.'], 0, 'After', 'time'],
  [['Our', 'ferry', 'sailed', 'through', 'the', 'grey', 'mist.'], 3, 'through', 'place'],
  [['The', 'cat', 'sprang', 'over', 'the', 'mossy', 'wall.'], 3, 'over', 'place'],
  [['Please', 'return', 'library', 'books', 'during', 'morning', 'registration.'], 4, 'during', 'time'],
  [['The', 'match', 'was', 'paused', 'because', 'of', 'fog.'], 4, 'because', 'cause'],
  [['Maya', 'stood', 'between', 'her', 'two', 'older', 'cousins.'], 2, 'between', 'place'],
  [['The', 'kite', 'soared', 'above', 'the', 'sandy', 'dunes.'], 3, 'above', 'place'],
  [['We', 'have', 'not', 'visited', 'York', 'since', 'Easter.'], 5, 'since', 'time'],
  [['The', 'parcel', 'arrived', 'from', 'Cardiff', 'this', 'morning.'], 3, 'from', 'place'],
  [['A', 'bright', 'comet', 'streaked', 'past', 'the', 'moon.'], 4, 'past', 'place'],
  [['Leo', 'sat', 'opposite', 'the', 'smiling', 'art', 'teacher.'], 2, 'opposite', 'place'],
  [['They', 'waited', 'patiently', 'until', 'sunset.'], 3, 'until', 'time'],
  [['The', 'hedgehog', 'curled', 'under', 'a', 'pile', 'of', 'leaves.'], 3, 'under', 'place'],
  [['Rain', 'splashed', 'against', 'the', 'colourful', 'umbrellas.'], 2, 'against', 'place'],
  [['The', 'baker', 'dusted', 'sugar', 'around', 'the', 'sponge', 'cake.'], 4, 'around', 'place']
];

const Y3_PP_EXTRA = [
  ['Nina', 'wrote', 'has written', 'is writing', 'three postcards'],
  ['The children', 'ate', 'have eaten', 'are eating', 'their fruit snacks'],
  ['My uncle', 'drove', 'has driven', 'is driving', 'from Leeds today'],
  ['The swallows', 'flew', 'have flown', 'are flying', 'south for winter'],
  ['Our class', 'began', 'has begun', 'is beginning', 'a volcano project'],
  ['I', 'chose', 'have chosen', 'am choosing', 'a mystery novel'],
  ['The gardener', 'grew', 'has grown', 'is growing', 'giant pumpkins'],
  ['Tom', 'spoke', 'has spoken', 'is speaking', 'to the headteacher'],
  ['The hikers', 'saw', 'have seen', 'are seeing', 'two red kites'],
  ['Elena', 'broke', 'has broken', 'is breaking', 'her wooden ruler'],
  ['We', 'sang', 'have sung', 'are singing', 'the assembly song'],
  ['Dad', 'took', 'has taken', 'is taking', 'the recycling outside'],
  ['The postman', 'gave', 'has given', 'is giving', 'Mum a parcel'],
  ['Our team', 'won', 'have won', 'are winning', 'the county cup']
];

const Y3_SPEECH_EXTRA = [
  ['“Watch out for that puddle!” warned Ben.', '“Watch out for that puddle! warned Ben.”', '“Watch out for that puddle” warned Ben.', 'Watch out for that puddle! “warned Ben.”'],
  ['“Can we visit the museum?” asked Priya.', '“Can we visit the museum? asked Priya.”', 'Can we visit the museum? “asked Priya.”', '“Can we visit the museum” asked Priya.'],
  ['“Look at the rainbow,” whispered Owen.', '“Look at the rainbow” whispered Owen.', '“Look at the rainbow, whispered Owen.”', 'Look at the rainbow, “whispered Owen.”'],
  ['“My boots are completely soaked!” laughed Sam.', '“My boots are completely soaked! laughed Sam.”', '“My boots are completely soaked” laughed Sam.', 'My boots are completely soaked! “laughed Sam.”'],
  ['“Please close the gate quietly,” said Grandad.', '“Please close the gate quietly, said Grandad.”', '“Please close the gate quietly” said Grandad.', 'Please close the gate quietly, “said Grandad.”'],
  ['“Where is my compass?” wondered Tariq.', '“Where is my compass? wondered Tariq.”', '“Where is my compass” wondered Tariq.', 'Where is my compass? “wondered Tariq.”'],
  ['“I baked lemon biscuits,” smiled Aunty Jo.', '“I baked lemon biscuits” smiled Aunty Jo.', '“I baked lemon biscuits, smiled Aunty Jo.”', 'I baked lemon biscuits, “smiled Aunty Jo.”'],
  ['“Hurry, the bus is coming!” shouted Leo.', '“Hurry, the bus is coming! shouted Leo.”', '“Hurry, the bus is coming” shouted Leo.', 'Hurry, the bus is coming! “shouted Leo.”'],
  ['“Let us shelter under the oak,” suggested Maya.', '“Let us shelter under the oak, suggested Maya.”', '“Let us shelter under the oak” suggested Maya.', 'Let us shelter under the oak, “suggested Maya.”'],
  ['“That fossil is tiny!” gasped Elena.', '“That fossil is tiny! gasped Elena.”', '“That fossil is tiny” gasped Elena.', 'That fossil is tiny! “gasped Elena.”'],
  ['“Do you need spare glue?” offered Noah.', '“Do you need spare glue? offered Noah.”', '“Do you need spare glue” offered Noah.', 'Do you need spare glue? “offered Noah.”'],
  ['“Keep your torches steady,” instructed Mrs Patel.', '“Keep your torches steady, instructed Mrs Patel.”', '“Keep your torches steady” instructed Mrs Patel.', 'Keep your torches steady, “instructed Mrs Patel.”'],
  ['“What a bright comet!” cheered Ruby.', '“What a bright comet! cheered Ruby.”', '“What a bright comet” cheered Ruby.', 'What a bright comet! “cheered Ruby.”'],
  ['“Follow the blue trail,” called the ranger.', '“Follow the blue trail, called the ranger.”', '“Follow the blue trail” called the ranger.', 'Follow the blue trail, “called the ranger.”'],
  ['“Who left the map here?” asked Freya.', '“Who left the map here? asked Freya.”', '“Who left the map here” asked Freya.', 'Who left the map here? “asked Freya.”'],
  ['“My model rocket works!” beamed Isaac.', '“My model rocket works! beamed Isaac.”', '“My model rocket works” beamed Isaac.', 'My model rocket works! “beamed Isaac.”'],
  ['“Please pass the scissors,” asked Zain.', '“Please pass the scissors, asked Zain.”', '“Please pass the scissors” asked Zain.', 'Please pass the scissors, “asked Zain.”'],
  ['“Hold onto your hats!” cried Dad.', '“Hold onto your hats! cried Dad.”', '“Hold onto your hats” cried Dad.', 'Hold onto your hats! “cried Dad.”'],
  ['“Time for quiet reading,” announced Mr Shaw.', '“Time for quiet reading, announced Mr Shaw.”', '“Time for quiet reading” announced Mr Shaw.', 'Time for quiet reading, “announced Mr Shaw.”'],
  ['“Is that a barn owl?” murmured Lily.', '“Is that a barn owl? murmured Lily.”', '“Is that a barn owl” murmured Lily.', 'Is that a barn owl? “murmured Lily.”']
];

const Y3_APOST_EXTRA = [
  { parts: ['We', 'forget our reusable water bottles.'], opts: ["mustn't", "musn't", "mustnt'", "musts'nt"], ans: "mustn't", tier: 1, why: 'Contraction for "must not" — the apostrophe replaces the missing "o".' },
  { parts: ['Sam said', 'walk to the harbour after lunch.'], opts: ["we'll", "well'", "we'l", "wil'l"], ans: "we'll", tier: 1, why: 'Contraction for "we will" — replaces "wi".' },
  { parts: ['It', 'stopped raining since breakfast time.'], opts: ["hasn't", "hasnt'", "has'nt", "hasn'ts"], ans: "hasn't", tier: 1, why: 'Contraction for "has not" — replaces the "o".' },
  { parts: ['They', 'been to Edinburgh Castle yet.'], opts: ["haven't", "havent'", "have'nt", "havn't"], ans: "haven't", tier: 1, why: 'Contraction for "have not" — replaces the "o".' },
  { parts: ['I', 'believe how tall the sunflower grew!'], opts: ["can't", "cant'", "ca'nt", "cann't"], ans: "can't", tier: 1, why: 'Contraction for "cannot" — replaces "no".' },
  { parts: ['Please check', 'going to lead the assembly.'], opts: ["who's", 'whose', "whos'", "who'es"], ans: "who's", tier: 2, why: 'Contraction meaning "who is".' },
  { parts: ['Tomorrow', 'bring our swimming kits.'], opts: ["we're", 'were', "wer'e", "we'er"], ans: "we're", tier: 1, why: 'Contraction meaning "we are".' },
  { parts: ['The coat on the peg is definitely', 'coat.'], opts: ["Maya's", 'Mayas', "Mayas'", "Maya'es"], ans: "Maya's", tier: 2, why: 'Singular possession — one owner (Maya) takes apostrophe + s.' },
  { parts: ['The', 'nest sat high in the oak tree.'], opts: ["robin's", 'robins', "robin'es", "robins'"], ans: "robin's", tier: 3, why: 'Singular possession for one robin.' },
  { parts: ['I accidentally dropped', 'paintbrush.'], opts: ["Leo's", 'Leos', "Leos'", "Leo'es"], ans: "Leo's", tier: 2, why: 'Singular possession — belongs to Leo.' },
  { parts: ['The', 'handle snapped during the storm.'], opts: ["umbrella's", 'umbrellas', "umbrellas'", "umbrella'es"], ans: "umbrella's", tier: 3, why: 'One umbrella owns the handle.' },
  { parts: ['Everyone admired the', 'bright silver tail.'], opts: ["fox's", 'foxs', "foxes'", "fox'es"], ans: "fox's", tier: 3, why: 'Singular noun ending in -x takes apostrophe + s.' },
  { parts: ['Did you hear the', 'cheerful whistle?'], opts: ["referee's", 'referees', "referees'", "refere's"], ans: "referee's", tier: 2, why: 'Belongs to one referee.' },
  { parts: ['Dad packed', 'trainers beside the rucksack.'], opts: ["Owen's", 'Owens', "Owens'", "Owen'es"], ans: "Owen's", tier: 2, why: 'Belongs to Owen.' },
  { parts: ['The', 'cover was torn at the corner.'], opts: ["atlas's", 'atlass', "atlases'", "atlas'es"], ans: "atlas's", tier: 3, why: 'Singular possession for one atlas.' },
  { parts: ['She', 'know the secret path across the field.'], opts: ["doesn't", "doesnt'", "dose'nt", "does'nt"], ans: "doesn't", tier: 1, why: 'Contraction for "does not".' },
  { parts: ['We', 'packed enough snacks for everyone.'], opts: ["should've", 'should of', "shouldv'e", "should'ave"], ans: "should've", tier: 3, why: 'Contraction for "should have" (never "should of"!).' },
  { parts: ['The', 'wings glittered in the morning light.'], opts: ["butterfly's", 'butterflies', "butterflies'", "butterflys'"], ans: "butterfly's", tier: 3, why: 'One butterfly owns the wings.' }
];

// ---------------------------------------------------------------------------
// Year 6 Expansions
// ---------------------------------------------------------------------------

const Y6_CTX_EXTRA = [
  { word: 'light', sent: 'Please switch on the bright corridor light.', role: 'Noun', why: 'Preceded by "the bright corridor" — names a physical object.' },
  { word: 'light', sent: 'Volunteers will light the harbour lanterns at dusk.', role: 'Verb', why: 'Follows modal "will" — names an action.' },
  { word: 'light', sent: 'We carried light rucksacks up the steep path.', role: 'Adjective', why: 'Describes the noun "rucksacks".' },
  { word: 'watch', sent: 'My uncle repaired the silver pocket watch.', role: 'Noun', why: 'Names an object after determiner "the".' },
  { word: 'watch', sent: 'Birdwatchers watch patiently from the wooden hide.', role: 'Verb', why: 'Shows what the subject does.' },
  { word: 'sketch', sent: 'Her charcoal sketch won first prize.', role: 'Noun', why: 'Names the artwork after "Her charcoal".' },
  { word: 'sketch', sent: 'Architects sketch ideas before building models.', role: 'Verb', why: 'Describes the action carried out by architects.' },
  { word: 'frost', sent: 'Thick frost sparkled across every garden gate.', role: 'Noun', why: 'Names the weather phenomenon.' }
];

const Y6_MODAL_EXTRA = [
  { parts: ['With steady practice, you', 'reach the county finals next term.'], opts: ['might', 'ought', 'have', 'being'], ans: 'might', tier: 1, why: 'Expresses possibility rather than certainty.' },
  { parts: ['Passengers', 'retain their tickets until leaving the platform.'], opts: ['must', 'could', 'might', 'perhaps'], ans: 'must', tier: 1, why: 'Modal verb expressing strict obligation/rule.' },
  { parts: ['The committee decided it', 'rain later, judging by the barometer.'], opts: ['may', 'does', 'was', 'shall'], ans: 'may', tier: 2, why: 'Modal expressing moderate likelihood.' },
  { parts: ['If we leave at dawn, we', 'catch the early ferry to Skye.'], opts: ['should', 'mustn’t', 'were', 'did'], ans: 'should', tier: 1, why: 'Modal showing strong expectation.' },
  { parts: ['There are only', 'days remaining before the school play opens.'], opts: ['several', 'much', 'an', 'whose'], ans: 'several', tier: 2, why: 'Quantifier determiner matching plural countable noun "days".' },
  { parts: ['We spotted', 'red deer grazing beside the mist-covered loch.'], opts: ['enough', 'much', 'every', 'each'], ans: 'enough', tier: 2, why: 'Determiner matching plural noun "red deer".' },
  { parts: ['Neither cyclist had', 'spare inner tubes left.'], opts: ['any', 'each', 'every', 'a'], ans: 'any', tier: 2, why: 'Determiner used naturally in negative plural clauses.' },
  { parts: ['Without warm gloves, climbers', 'lose dexterity quickly.'], opts: ['would', 'does', 'having', 'been'], ans: 'would', tier: 1, why: 'Modal expressing hypothetical consequence.' },
  { parts: ['You', 'interrupt someone while they are presenting their findings.'], opts: ['shouldn’t', 'shall', 'may', 'might'], ans: 'shouldn’t', tier: 1, why: 'Modal giving negative advice.' },
  { parts: ['Is there', 'evidence left to support that hypothesis?'], opts: ['much', 'many', 'several', 'few'], ans: 'much', tier: 2, why: '"Evidence" is uncountable, so it pairs with "much".' },
  { parts: ['Almost', 'pupil in Year 6 attended the residential camp.'], opts: ['every', 'many', 'few', 'several'], ans: 'every', tier: 2, why: '"pupil" is singular, pairing cleanly with "every".' },
  { parts: ['The scientists confirmed the rover', 'transmit images tomorrow.'], opts: ['will', 'had', 'were', 'are'], ans: 'will', tier: 1, why: 'Modal indicating high certainty in the future.' },
  { parts: ['Only a', 'volunteers remained to pack the chairs away.'], opts: ['few', 'little', 'much', 'less'], ans: 'few', tier: 2, why: 'Countable plural noun "volunteers" pairs with "few".' },
  { parts: ['Very', 'water stayed inside the cracked clay pot.'], opts: ['little', 'few', 'many', 'several'], ans: 'little', tier: 2, why: 'Uncountable noun "water" pairs with "little".' },
  { parts: ['They', 'have turned left at the crossroads, though nobody is sure.'], opts: ['could', 'must', 'are', 'did'], ans: 'could', tier: 3, why: 'Modal expressing past possibility.' },
  { parts: ['We', 'never forget the kindness shown by our neighbours.'], opts: ['shall', 'being', 'does', 'had'], ans: 'shall', tier: 3, why: 'Formal modal expressing strong future promise.' }
];

const Y6_REL_EXTRA = [
  [['The', 'astronomer,', 'who', 'discovered', 'the', 'comet,', 'spoke', 'at', 'school.'], 2, 'who'],
  [['The', 'bicycle,', 'which', 'had', 'blue', 'mudguards,', 'belonged', 'to', 'Sam.'], 2, 'which'],
  [['That', 'is', 'the', 'author', 'whose', 'novels', 'everyone', 'borrows.'], 4, 'whose'],
  [['I', 'still', 'remember', 'the', 'cove', 'where', 'we', 'skimmed', 'pebbles.'], 5, 'where'],
  [['The', 'train', 'that', 'departs', 'from', 'platform', 'four', 'is', 'express.'], 2, 'that'],
  [['The', 'scientist,', 'whom', 'the', 'mayor', 'thanked,', 'led', 'the', 'project.'], 2, 'whom'],
  [['Autumn', 'is', 'the', 'season', 'when', 'golden', 'leaves', 'carpet', 'parks.'], 4, 'when'],
  [['The', 'violin,', 'which', 'Grandad', 'carved,', 'still', 'sounds', 'warm.'], 2, 'which'],
  [['We', 'helped', 'the', 'neighbour', 'whose', 'fence', 'blew', 'down.'], 4, 'whose'],
  [['The', 'lighthouse', 'that', 'guides', 'ships', 'stands', 'on', 'granite', 'cliffs.'], 2, 'that'],
  [['The', 'harbour,', 'where', 'boats', 'anchor', 'overnight,', 'looked', 'serene.'], 2, 'where'],
  [['Students', 'who', 'check', 'their', 'working', 'spot', 'slips', 'sooner.'], 1, 'who'],
  [['The', 'recipe,', 'which', 'came', 'from', 'Wales,', 'used', 'warm', 'oats.'], 2, 'which'],
  [['The', 'captain,', 'whom', 'the', 'crew', 'trusted,', 'steered', 'steadily.'], 2, 'whom'],
  [['June', 'is', 'the', 'month', 'when', 'days', 'stretch', 'longest.'], 4, 'when'],
  [['The', 'cat', 'whose', 'bell', 'jingled', 'leapt', 'over', 'the', 'hedge.'], 2, 'whose'],
  [['The', 'orchard', 'where', 'we', 'picked', 'plums', 'smelt', 'sweet.'], 2, 'where'],
  [['The', 'fossils', 'that', 'Mary', 'Anning', 'found', 'amazed', 'experts.'], 2, 'that']
];

const Y6_PASSIVE_EXTRA = [
  ['The choir sang the anthem.', 'The anthem was sung by the choir.', 'The choir is singing the anthem.', 'The choir will sing the anthem.'],
  ['Heavy winds snapped the mast.', 'The mast was snapped by heavy winds.', 'Heavy winds are snapping the mast.', 'The winds had snapped it.'],
  ['A skilled mason carved the arch.', 'The arch was carved by a skilled mason.', 'A mason will carve the arch.', 'The mason has carved the arch.'],
  ['The judge praised the invention.', 'The invention was praised by the judge.', 'The judge is praising the invention.', 'The judge praised it warmly.'],
  ['Early frost damaged the apples.', 'The apples were damaged by early frost.', 'Frost is damaging the apples.', 'Frost will damage the apples.'],
  ['An engineer tested the bridge.', 'The bridge was tested by an engineer.', 'An engineer will test the bridge.', 'Engineers test bridges daily.'],
  ['Volunteers painted the mural.', 'The mural was painted by volunteers.', 'Volunteers are painting the mural.', 'Volunteers painted brightly.'],
  ['A local baker baked the scones.', 'The scones were baked by a local baker.', 'The baker is baking scones.', 'The baker bakes scones daily.'],
  ['Lightning lit the dark moor.', 'The dark moor was lit by lightning.', 'Lightning is lighting the moor.', 'Lightning will light the moor.'],
  ['The council repaired the footpath.', 'The footpath was repaired by the council.', 'The council is repairing it.', 'Workers repaired the path.'],
  ['A biologist tracked the otters.', 'The otters were tracked by a biologist.', 'Biologists are tracking otters.', 'The biologist tracks otters.'],
  ['The tide buried the footprints.', 'The footprints were buried by the tide.', 'The tide is burying the prints.', 'The tide buries tracks nightly.'],
  ['Snow blanketed the stone bridge.', 'The stone bridge was blanketed by snow.', 'Snow is blanketing the bridge.', 'Snow blankets hills in winter.'],
  ['Our class designed the poster.', 'The poster was designed by our class.', 'Our class is designing a poster.', 'We design posters carefully.'],
  ['A courier delivered the parcels.', 'The parcels were delivered by a courier.', 'A courier is delivering parcels.', 'The courier delivers on time.']
];

const Y6_SUBJ_EXTRA = [
  { parts: ['The headteacher insisted that every pupil', 'present by nine.'], opts: ['be', 'is', 'was', 'are'], ans: 'be', why: 'Formal mandative subjunctive uses the bare infinitive "be".' },
  { parts: ['If I', 'chosen as captain, I would encourage everyone.'], opts: ['were', 'was', 'am', 'be'], ans: 'were', why: 'Hypothetical subjunctive uses "were" with singular subjects ("If I were").' },
  { parts: ['The governor requested that the hall', 'redecorated before June.'], opts: ['be', 'is', 'was', 'being'], ans: 'be', why: 'Formal demand takes bare infinitive "be".' },
  { parts: ['We recommend that Mia', 'her speech aloud twice.'], opts: ['practise', 'practises', 'practised', 'practising'], ans: 'practise', why: 'Subjunctive drops the -s on third-person singular ("practise", British verb!).' },
  { parts: ['It is vital that the gate', 'locked securely each evening.'], opts: ['remain', 'remains', 'remained', 'remaining'], ans: 'remain', why: 'Formal clause with "vital that" uses the base verb "remain".' },
  { parts: ['If he', 'stronger, he could lift the timber frame alone.'], opts: ['were', 'was', 'is', 'be'], ans: 'were', why: 'Unreal/hypothetical condition takes "were".' },
  { parts: ['The ranger demanded that hikers', 'on the marked trail.'], opts: ['stay', 'stays', 'stayed', 'staying'], ans: 'stay', why: 'Base form follows formal verbs of demand.' }
];

const Y6_PUNCT_EXTRA = [
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON accurately between two independent clauses?', opts: ['A) The fog lifted; the harbour appeared.', 'B) The fog lifted; showing the harbour.', 'C) The fog; lifted the harbour appeared.', 'D) We packed coats; hats and scarves.'], ans: 'A', why: 'Both sides of a semi-colon must stand alone as complete sentences.' },
  { tier: 2, prompt: 'Which sentence uses a COLON to introduce a list accurately?', opts: ['A) Pack three items: a map, boots and water.', 'B) Pack: a map, boots and water.', 'C) Pack three: items a map, boots and water.', 'D) We need; a map, boots and water.'], ans: 'A', why: 'A complete main clause must precede a colon introducing a list.' },
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON accurately to separate detailed list items?', opts: ['A) We met Priya from York; Sam from Bath; and Mia from Hull.', 'B) We met Priya; Sam; and Mia.', 'C) We met: Priya; Sam and Mia.', 'D) We; met Priya from York and Sam from Bath.'], ans: 'A', why: 'Semi-colons separate longer items containing internal details.' },
  { tier: 2, prompt: 'Which sentence uses a COLON to explain or expand the first clause?', opts: ['A) One rule mattered most: stay together.', 'B) One rule: mattered most stay together.', 'C) Stay together; because one rule mattered.', 'D) One rule mattered most, stay: together.'], ans: 'A', why: 'The second clause explains what "one rule" is.' },
  { tier: 1, prompt: 'Which sentence uses a pair of DASHES accurately for parenthesis?', opts: ['A) The bridge — built in 1894 — still stands.', 'B) The bridge — built in 1894 still stands.', 'C) The — bridge built in 1894 — still stands.', 'D) The bridge built in — 1894 — still stands.'], ans: 'A', why: 'Remove "— built in 1894 —" and "The bridge still stands." remains complete.' },
  { tier: 1, prompt: 'Which sentence uses BRACKETS accurately for extra information?', opts: ['A) Snowdon (1,085 m) is the highest peak in Wales.', 'B) Snowdon (1,085 m is the highest) peak in Wales.', 'C) (Snowdon 1,085 m) is the highest peak in Wales.', 'D) Snowdon 1,085 m (is the highest peak in Wales).'], ans: 'A', why: 'Brackets enclose non-essential extra detail cleanly.' },
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON cleanly instead of "because/so"?', opts: ['A) Ben missed the train; he arrived ten minutes late.', 'B) Ben missed; the train he arrived late.', 'C) Ben missed the train; arriving ten minutes late.', 'D) Although Ben missed the train; he ran fast.'], ans: 'A', why: 'Both halves are independent clauses closely linked in meaning.' },
  { tier: 2, prompt: 'Which sentence places the COLON accurately before an explanation?', opts: ['A) Our plan was simple: leave before sunrise.', 'B) Our plan was: simple leave before sunrise.', 'C) Our: plan was simple leave before sunrise.', 'D) Simple leave before sunrise: our plan was.'], ans: 'A', why: 'Main clause first, colon, then clarifying explanation.' },
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON accurately?', opts: ['A) The tide raced in; we climbed onto the rocks.', 'B) The tide; raced in we climbed onto rocks.', 'C) When the tide raced in; we climbed up.', 'D) Because the tide raced in; we left.'], ans: 'A', why: 'Never place a semi-colon directly after a subordinate clause.' },
  { tier: 1, prompt: 'Which sentence uses a pair of COMMAS accurately for parenthesis?', opts: ['A) Cardiff, the capital of Wales, sits on the coast.', 'B) Cardiff the capital, of Wales, sits on the coast.', 'C) Cardiff, the capital of Wales sits, on the coast.', 'D) Cardiff the capital of Wales, sits on the coast.'], ans: 'A', why: 'Paired commas bracket the appositive phrase cleanly.' },
  { tier: 2, prompt: 'Which sentence uses a single DASH accurately for dramatic pause?', opts: ['A) We searched every room — the key had vanished.', 'B) We searched — every room the key had vanished.', 'C) We searched every room the key — had vanished.', 'D) — We searched every room the key had vanished.'], ans: 'A', why: 'A single dash bridges two main clauses for dramatic effect.' },
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON accurately with "however"?', opts: ['A) The trek was steep; however, the view stunned us.', 'B) The trek was steep however; the view stunned us.', 'C) The trek was steep, however; the view stunned us.', 'D) The trek; was steep however, the view stunned us.'], ans: 'A', why: 'Semi-colon before conjunctive adverb "however", comma right after.' },
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON accurately with "therefore"?', opts: ['A) Ice coated the path; therefore, school opened late.', 'B) Ice coated the path therefore; school opened late.', 'C) Ice coated, the path; therefore school opened late.', 'D) Ice; coated the path therefore school opened late.'], ans: 'A', why: 'Semi-colon precedes "therefore", followed immediately by a comma.' },
  { tier: 1, prompt: 'Which sentence uses BRACKETS cleanly?', opts: ['A) The Roman baths (built around AD 70) attracted visitors.', 'B) The Roman (baths built around AD 70) attracted visitors.', 'C) The Roman baths built around (AD 70 attracted) visitors.', 'D) The Roman baths (built around AD 70 attracted visitors).'], ans: 'A', why: 'Read the sentence ignoring the brackets to verify grammar.' },
  { tier: 2, prompt: 'Which sentence correctly introduces a quotation with a COLON?', opts: ['A) The sign issued one warning: “Keep off the grass.”', 'B) The sign issued: “Keep off the grass.”', 'C) The sign: issued one warning “Keep off the grass.”', 'D) One warning; “Keep off the grass.”'], ans: 'A', why: 'A complete introductory clause precedes the colon.' },
  { tier: 2, prompt: 'Which sentence avoids a COMMA SPLICE using a semi-colon?', opts: ['A) Dusk fell quickly; bats fluttered overhead.', 'B) Dusk fell quickly, bats fluttered overhead.', 'C) Dusk fell; quickly bats fluttered overhead.', 'D) Dusk fell quickly bats; fluttered overhead.'], ans: 'A', why: 'Two complete sentences must not be joined by a comma alone.' },
  { tier: 2, prompt: 'Which sentence uses a COLON properly?', opts: ['A) She discovered her favourite hobby: astronomy.', 'B) Her favourite: hobby was astronomy.', 'C) She discovered: astronomy.', 'D) Astronomy was; her favourite hobby.'], ans: 'A', why: '"She discovered her favourite hobby" is a complete clause.' },
  { tier: 1, prompt: 'Which sentence uses DASHES cleanly around an aside?', opts: ['A) Our puppy — usually full of energy — fell asleep.', 'B) Our puppy — usually full of energy fell — asleep.', 'C) Our puppy usually — full of energy — fell asleep.', 'D) Our — puppy usually full of energy — fell asleep.'], ans: 'A', why: 'Dashes wrap the entire descriptive aside cleanly.' },
  { tier: 2, prompt: 'Which sentence correctly punctuates a detailed shopping list?', opts: ['A) Buy red apples, crisp pears; fresh mint, thyme; and dark oats.', 'B) Buy red apples; crisp pears; fresh mint; thyme; and oats.', 'C) Buy: red apples; crisp pears and oats.', 'D) Buy; red apples, crisp pears, oats.'], ans: 'A', why: 'Semi-colons group items neatly when sub-groups use commas.' },
  { tier: 2, prompt: 'Which sentence joins two contrasting clauses cleanly with a SEMI-COLON?', opts: ['A) Summer mornings glow bright; winter mornings feel crisp.', 'B) Summer mornings glow bright; while winter mornings feel crisp.', 'C) Summer mornings; glow bright winter mornings feel crisp.', 'D) Because summer mornings glow bright; winter feels crisp.'], ans: 'A', why: 'Drop "while" when using a semi-colon between main clauses.' },
  { tier: 2, prompt: 'Which sentence uses a COLON to reveal an answer?', opts: ['A) Only one peak stood clear: Ben Nevis.', 'B) Only one: peak stood clear Ben Nevis.', 'C) Ben Nevis; stood clear as one peak.', 'D) Only one peak stood: clear Ben Nevis.'], ans: 'A', why: 'Complete lead-in clause before the colon.' },
  { tier: 1, prompt: 'Which sentence removes the bracketed words cleanly?', opts: ['A) My sister (aged nine) loves sketching bridges.', 'B) My sister (loves sketching) bridges aged nine.', 'C) My (sister aged nine loves) sketching bridges.', 'D) My sister aged (nine loves sketching) bridges.'], ans: 'A', why: '"My sister loves sketching bridges." is fully intact.' },
  { tier: 2, prompt: 'Which sentence uses a SEMI-COLON accurately between balanced thoughts?', opts: ['A) Some pupils chose chess; others preferred pottery.', 'B) Some pupils chose chess; whereas others preferred pottery.', 'C) Some pupils chose; chess others preferred pottery.', 'D) Although some chose chess; others preferred pottery.'], ans: 'A', why: 'Both halves make sense alone as complete sentences.' },
  { tier: 2, prompt: 'Which sentence avoids misusing a COLON after a verb?', opts: ['A) The museum displays three artefacts: coins, shields and pots.', 'B) The museum displays: coins, shields and pots.', 'C) The museum displays; coins, shields and pots.', 'D) Coins, shields and pots: are displayed.'], ans: 'A', why: 'Do not place a colon directly between a verb and its direct objects.' }
];

const Y6_HYPH_EXTRA = [
  { tier: 2, prompt: 'Which phrase removes ambiguity using a HYPHEN?', opts: ['A) A man-eating shark', 'B) A man eating-shark', 'C) A man eating shark', 'D) A-man eating shark'], ans: 'A', why: 'Hyphenating "man-eating" shows the compound adjective modifies "shark".' },
  { tier: 2, prompt: 'Which sentence uses a HYPHEN correctly for "re-cover" (put a new cover on)?', opts: ['A) We will re-cover the worn sofa.', 'B) We will recover the worn sofa.', 'C) We will re cover-the worn sofa.', 'D) We will rec-over the worn sofa.'], ans: 'A', why: 'Without the hyphen, "recover" means "get better / retrieve".' },
  { tier: 2, prompt: 'Which phrase uses a HYPHEN correctly before a noun?', opts: ['A) A twenty-five-metre pool', 'B) A twenty five-metre pool', 'C) A twenty-five metre-pool', 'D) A twenty five metre pool'], ans: 'A', why: 'Compound number + measurement modifying "pool" takes hyphens.' },
  { tier: 2, prompt: 'Which sentence means "sign the contract again"?', opts: ['A) Please re-sign the contract.', 'B) Please resign the contract.', 'C) Please re sign-the contract.', 'D) Please res-ign the contract.'], ans: 'A', why: '"re-sign" (sign again) vs "resign" (quit a job).' },
  { tier: 2, prompt: 'Which phrase uses a HYPHEN accurately in a compound adjective?', opts: ['A) A quick-thinking goalkeeper', 'B) A quick thinking-goalkeeper', 'C) A quick-thinking-goalkeeper', 'D) A-quick thinking goalkeeper'], ans: 'A', why: 'Link "quick" and "thinking" together before the noun.' },
  { tier: 2, prompt: 'Which sentence correctly uses a PLURAL possessive apostrophe?', opts: ['A) The swimmers’ goggles dried beside the pool.', 'B) The swimmer’s goggles dried (for many swimmers).', 'C) The swimmers’s goggles dried.', 'D) The swimmers goggle’s dried.'], ans: 'A', why: 'For plural nouns ending in -s, place the apostrophe AFTER the s.' },
  { tier: 2, prompt: 'Which phrase uses a HYPHEN correctly?', opts: ['A) A well-known composer', 'B) A well known-composer', 'C) A well-known-composer', 'D) A-well known composer'], ans: 'A', why: 'Compound modifier "well-known" sits directly before "composer".' },
  { tier: 3, prompt: 'Which sentence uses an irregular PLURAL possessive apostrophe?', opts: ['A) The children’s coats hung neatly in the cloakroom.', 'B) The childrens’ coats hung neatly.', 'C) The childrens’s coats hung neatly.', 'D) The children coat’s hung neatly.'], ans: 'A', why: '"Children" is already plural without -s, so add ’s!' },
  { tier: 2, prompt: 'Which phrase uses a HYPHEN correctly to link two words before a noun?', opts: ['A) A ten-minute interval', 'B) A ten minute-interval', 'C) A-ten minute interval', 'D) A ten minute interval'], ans: 'A', why: 'Number + singular unit before a noun requires a hyphen.' },
  { tier: 2, prompt: 'Which sentence means "press the button again"?', opts: ['A) Press the re-press option.', 'B) Press the repress option.', 'C) Press the rep-ress option.', 'D) Press the re press option.'], ans: 'A', why: '"re-press" prevents confusion with "repress".' },
  { tier: 2, prompt: 'Which sentence uses a PLURAL possessive apostrophe accurately?', opts: ['A) All the wolves’ tracks vanished into the snow.', 'B) All the wolve’s tracks vanished.', 'C) All the wolves’s tracks vanished.', 'D) All the wolvess’ tracks vanished.'], ans: 'A', why: 'Plural "wolves" ends in -s → add apostrophe only.' },
  { tier: 3, prompt: 'Which sentence uses an irregular plural possessive apostrophe accurately?', opts: ['A) The men’s rowing team practised at dawn.', 'B) The mens’ rowing team practised.', 'C) The mens’s rowing team practised.', 'D) The men rowing’s team practised.'], ans: 'A', why: '"Men" is already plural without -s, so write "men’s".' },
  { tier: 2, prompt: 'Which phrase correctly hyphenates a colour compound before a noun?', opts: ['A) A blue-green harbour', 'B) A blue green-harbour', 'C) A-blue green harbour', 'D) A blue-green-harbour'], ans: 'A', why: 'Two colour adjectives acting as one unit before a noun take a hyphen.' },
  { tier: 2, prompt: 'Which phrase correctly hyphenates a family compound?', opts: ['A) Her sister-in-law', 'B) Her sister in-law', 'C) Her sister-in law', 'D) Her-sister in law'], ans: 'A', why: 'Fixed hyphenated compound noun.' },
  { tier: 2, prompt: 'Which sentence shows multiple dogs sharing one kennel?', opts: ['A) The dogs’ kennel stood beneath the porch.', 'B) The dog’s kennel (for multiple dogs).', 'C) The dogs’s kennel stood beneath the porch.', 'D) The doges’ kennel stood beneath the porch.'], ans: 'A', why: 'Plural owner ending in -s → apostrophe after the s.' },
  { tier: 2, prompt: 'Which sentence avoids ambiguity with "co-operate"?', opts: ['A) Teams must co-operate smoothly.', 'B) Teams must coop-erate smoothly.', 'C) Teams must co operate smoothly.', 'D) Teams must coo-perate smoothly.'], ans: 'A', why: 'Prefix hyphen separates double-o vowel clash cleanly.' },
  { tier: 2, prompt: 'Which sentence uses a HYPHEN cleanly after the prefix “re-” before a vowel?', opts: ['A) Re-enter your passcode safely.', 'B) Reenter your passcode safely.', 'C) Reen-ter your passcode safely.', 'D) Re enter your passcode safely.'], ans: 'A', why: 'Hyphen separates vowel clash "e-e" in British English.' },
  { tier: 3, prompt: 'Which sentence correctly punctuates possessive for "mice"?', opts: ['A) The mice’s cheese vanished silently.', 'B) The mices’ cheese vanished silently.', 'C) The mice’ cheese vanished silently.', 'D) The mices’s cheese vanished silently.'], ans: 'A', why: '"Mice" is plural without ending in -s → add ’s.' },
  { tier: 2, prompt: 'Which compound adjective needs a hyphen?', opts: ['A) A world-famous violinist', 'B) A world famous-violinist', 'C) A-world famous violinist', 'D) A world-famous-violinist'], ans: 'A', why: 'Hyphenate "world-famous" before the noun "violinist".' },
  { tier: 2, prompt: 'Which sentence shows multiple teachers sharing a staffroom?', opts: ['A) The teachers’ staffroom sits upstairs.', 'B) The teacher’s staffroom (for all teachers).', 'C) The teachers’s staffroom sits upstairs.', 'D) The teachers staffroom’s sits upstairs.'], ans: 'A', why: 'Plural noun ending in -s takes apostrophe after -s.' },
  { tier: 2, prompt: 'Which phrase correctly hyphenates "little-known"?', opts: ['A) A little-known footpath', 'B) A little known-footpath', 'C) A-little known footpath', 'D) A little-known-footpath'], ans: 'A', why: 'Compound modifier precedes the noun "footpath".' },
  { tier: 2, prompt: 'Which sentence correctly hyphenates "sugar-free"?', opts: ['A) She prefers sugar-free mints.', 'B) She prefers sugar free-mints.', 'C) She prefers-sugar free mints.', 'D) She prefers sugar free mints.'], ans: 'A', why: '"sugar-free" works as a single adjective modifying "mints".' },
  { tier: 3, prompt: 'Which sentence correctly shows possession for "geese"?', opts: ['A) The geese’s feathers littered the riverbank.', 'B) The geeses’ feathers littered the riverbank.', 'C) The geese’ feathers littered the riverbank.', 'D) The geeses’s feathers littered the riverbank.'], ans: 'A', why: '"Geese" does not end in -s → add ’s.' },
  { tier: 2, prompt: 'Which phrase avoids confusion between "a little used car" meanings?', opts: ['A) A little-used car', 'B) A little used-car', 'C) A-little used car', 'D) A little used car'], ans: 'A', why: '"little-used" clarifies the car has barely been driven.' }
];

function rotateMcq(rawOpts, ansId, seedIdx) {
  const letters = ['A', 'B', 'C', 'D'];
  const parsed = rawOpts.map((s, i) => {
    const m = /^([A-D])\)\s*(.+)$/.exec(s);
    return m ? { origId: m[1], label: m[2] } : { origId: letters[i], label: s };
  });
  const shift = seedIdx % parsed.length;
  const rotated = parsed.slice(shift).concat(parsed.slice(0, shift));
  let newAns = 'A';
  let ansLabel = '';
  const options = rotated.map((item, i) => {
    const id = letters[i];
    if (item.origId === ansId) { newAns = id; ansLabel = item.label; }
    return { id, label: item.label };
  });
  return { options, answer: newAns, ansLabel };
}

const Y3_A_AN_EXTRA = [
  { parts: ['We waited', 'hour for the delayed coastal train.'], ans: 'an', why: 'Silent "h" means "hour" begins with a vowel SOUND (/ow/).' },
  { parts: ['Mia wore', 'uniform with a bright blue crest.'], ans: 'a', why: '"uniform" starts with the consonant /y/ sound ("yoo-ni-form").' },
  { parts: ['Grandad gave', 'honest answer about the broken vase.'], ans: 'an', why: 'Silent "h" — listen for the vowel sound /o/ at the start.' },
  { parts: ['The knight crossed', 'one-way stone bridge at dusk.'], ans: 'a', why: '"one" begins with the consonant /w/ sound ("wun").' },
  { parts: ['Sam spotted', 'unicorn painting inside the castle hall.'], ans: 'a', why: '"unicorn" begins with the consonant /y/ sound.' },
  { parts: ['Our class read about', 'European harbour city.'], ans: 'a', why: '"European" begins with the consonant /y/ sound.' },
  { parts: ['Always pack', 'umbrella before hiking in Wales.'], ans: 'an', why: '"umbrella" begins with a short vowel sound /u/.' },
  { parts: ['She offered', 'useful tip for learning times tables.'], ans: 'a', why: '"useful" begins with the consonant /y/ sound.' },
  { parts: ['A seal climbed onto', 'icy rock near the pier.'], ans: 'an', why: '"icy" begins with the vowel sound /eye/.' },
  { parts: ['The museum displayed', 'ancient brass compass.'], ans: 'an', why: '"ancient" begins with a vowel sound /ay/.' },
  { parts: ['We bought', 'orange juice carton at the shop.'], ans: 'an', why: '"orange" begins with the vowel sound /o/.' },
  { parts: ['It would be', 'honour to sing in the hall.'], ans: 'an', why: 'Silent "h" — "honour" starts with a vowel sound /o/.' },
  { parts: ['Ben found', 'acorn buried beside the bench.'], ans: 'an', why: '"acorn" begins with the vowel sound /ay/.' },
  { parts: ['Every explorer needs', 'unique idea to test.'], ans: 'a', why: '"unique" begins with the consonant /y/ sound.' }
];

export function getExtraGrammarPunctuationPool() {
  const pool = [];

  for (const aa of Y3_A_AN_EXTRA) {
    pool.push({
      contentKey: `spag:x:aan:${aa.ans}:${aa.parts[0]}`,
      objectiveId: 'spag.year3.grammar.determiners_a_an',
      tier: aa.why.includes('Silent') || aa.why.includes('consonant') ? 2 : 1,
      interactionMode: 'cloze',
      promptText: 'Choose “a” or “an” by listening to the starting SOUND.',
      sentenceParts: aa.parts,
      options: ['a', 'an'],
      answer: aa.ans,
      hints: shuffleHints(
        'Say the word right after the blank OUT LOUD — listen to the sound, not just the first letter!',
        aa.why,
        `"${aa.ans}" matches the starting sound cleanly.`
      )
    });
  }

  for (const c of Y3_CONJ_EXTRA) {
    pool.push({
      contentKey: `spag:x:conj:${c.ans}:${c.parts[0]}`,
      objectiveId: 'spag.year3.clauses.conjunctions',
      tier: c.tier,
      interactionMode: 'cloze',
      promptText: 'Pick the best conjunction to link the clauses.',
      sentenceParts: c.parts,
      options: c.opts,
      answer: c.ans,
      hints: shuffleHints(
        'Read both clauses carefully and check whether they show reason, time, choice or contrast.',
        c.hint,
        `"${c.ans}" links the two clauses naturally.`
      )
    });
  }

  for (const [tokens, idx, word, kind] of Y3_PREP_EXTRA) {
    pool.push({
      contentKey: `spag:x:prep:${word}:${tokens.join('_')}`,
      objectiveId: 'spag.year3.grammar.prepositions',
      tier: kind === 'cause' ? 3 : 2,
      interactionMode: 'token-select',
      promptText: `Tap the PREPOSITION showing ${kind}.`,
      tokens,
      answerIndices: [idx],
      hints: shuffleHints(
        'A preposition links a noun phrase to the rest of the sentence (where, when or why).',
        `Check which word explains ${kind} in "${tokens.join(' ')}".`,
        `"${word}" is the preposition of ${kind}.`
      )
    });
  }

  for (let idx = 0; idx < Y3_PP_EXTRA.length; idx++) {
    const [subj, past, perf, prog, rest] = Y3_PP_EXTRA[idx];
    const { options, answer } = rotateMcq([
      `${subj} ${past} ${rest}.`,
      `${subj} ${perf} ${rest}.`,
      `${subj} ${prog} ${rest}.`,
      `${subj} will work on ${rest}.`
    ], 'B', idx);
    pool.push({
      contentKey: `spag:x:pp:${subj}:${perf}`,
      objectiveId: 'spag.year3.tense.present_perfect',
      tier: 2,
      interactionMode: 'mcq',
      promptText: 'Which sentence is written in the PRESENT PERFECT form?',
      options,
      answer,
      hints: shuffleHints(
        'Present perfect uses has/have + a past participle verb.',
        `Scan for "has" or "have" followed by a finished action verb about ${rest}.`,
        `"${subj} ${perf} ${rest}." is present perfect.`
      )
    });
  }

  for (let idx = 0; idx < Y3_SPEECH_EXTRA.length; idx++) {
    const [good, b1, b2, b3] = Y3_SPEECH_EXTRA[idx];
    const { options, answer } = rotateMcq([good, b1, b2, b3], 'A', idx + 1);
    pool.push({
      contentKey: `spag:x:speech:${good}`,
      objectiveId: 'spag.year3.punctuation.speech_marks',
      tier: 2,
      interactionMode: 'mcq',
      promptText: 'Which sentence punctuates DIRECT SPEECH accurately?',
      options,
      answer,
      hints: shuffleHints(
        'Inverted commas wrap only the words actually spoken.',
        'Check that the comma, question mark or exclamation mark sits INSIDE the closing inverted comma.',
        `"${good}" is punctuated accurately.`
      )
    });
  }

  for (const ap of Y3_APOST_EXTRA) {
    pool.push({
      contentKey: `spag:x:apos:${ap.ans}:${ap.parts[0]}`,
      objectiveId: 'spag.year3.punctuation.apostrophes',
      tier: ap.tier,
      interactionMode: 'cloze',
      promptText: 'Choose the word with the apostrophe in the accurate place.',
      sentenceParts: ap.parts,
      options: ap.opts,
      answer: ap.ans,
      hints: shuffleHints(
        'Ask whether the apostrophe stands for missing letters (contraction) or belonging (possession).',
        ap.why,
        `"${ap.ans}" places the apostrophe accurately.`
      )
    });
  }

  for (const cx of Y6_CTX_EXTRA) {
    pool.push({
      contentKey: `spag:x:ctx:${cx.word}:${cx.role}:${cx.sent}`,
      objectiveId: 'spag.year6.grammar.contextual_word_class',
      tier: 2,
      interactionMode: 'mcq',
      promptText: `In "${cx.sent}", how is "${cx.word}" used?`,
      options: [
        { id: 'A', label: 'Noun' },
        { id: 'B', label: 'Verb' },
        { id: 'C', label: 'Adjective' },
        { id: 'D', label: 'Adverb' }
      ],
      answer: cx.role === 'Noun' ? 'A' : cx.role === 'Verb' ? 'B' : 'C',
      hints: shuffleHints(
        'Test how the word behaves in THIS exact sentence — can you put "the" in front, conjugate it, or put it before a noun?',
        cx.why,
        `Here "${cx.word}" functions as a ${cx.role}.`
      )
    });
  }

  for (const md of Y6_MODAL_EXTRA) {
    pool.push({
      contentKey: `spag:x:modal:${md.ans}:${md.parts[0]}`,
      objectiveId: 'spag.year6.grammar.modal_determiners',
      tier: md.tier,
      interactionMode: 'cloze',
      promptText: 'Select the modal verb or determiner that completes the sentence.',
      sentenceParts: md.parts,
      options: md.opts,
      answer: md.ans,
      hints: shuffleHints(
        'Check whether the blank needs a certainty/possibility verb (modal) or a quantity/specifying word before a noun (determiner).',
        md.why,
        `"${md.ans}" completes the sentence accurately.`
      )
    });
  }

  for (const [tokens, idx, word] of Y6_REL_EXTRA) {
    pool.push({
      contentKey: `spag:x:rel:${word}:${tokens.join('_')}`,
      objectiveId: 'spag.year6.clauses.relative_subordinate',
      tier: 2,
      interactionMode: 'token-select',
      promptText: 'Tap the RELATIVE PRONOUN introducing the relative clause.',
      tokens,
      answerIndices: [idx],
      hints: shuffleHints(
        'Relative pronouns (who, whom, whose, which, that, where, when) attach extra detail to a noun.',
        'Look immediately after the noun being described.',
        `"${word}" is the relative pronoun.`
      )
    });
  }

  for (let idx = 0; idx < Y6_PASSIVE_EXTRA.length; idx++) {
    const [act, pas, prog, other] = Y6_PASSIVE_EXTRA[idx];
    const { options, answer } = rotateMcq([act, pas, prog, other], 'B', idx);
    pool.push({
      contentKey: `spag:x:passive:${pas}`,
      objectiveId: 'spag.year6.grammar.passive_subjunctive',
      tier: 2,
      interactionMode: 'mcq',
      promptText: 'Which sentence is written in the PASSIVE VOICE?',
      options,
      answer,
      hints: shuffleHints(
        'In passive voice, the subject receives the action rather than doing it.',
        'Look for "was/were + past participle (+ by ...)".',
        `"${pas}" is written in the passive voice.`
      )
    });
  }

  for (const sb of Y6_SUBJ_EXTRA) {
    pool.push({
      contentKey: `spag:x:subj:${sb.ans}:${sb.parts[0]}`,
      objectiveId: 'spag.year6.grammar.passive_subjunctive',
      tier: 3,
      interactionMode: 'cloze',
      promptText: 'Select the formal SUBJUNCTIVE verb form.',
      sentenceParts: sb.parts,
      options: sb.opts,
      answer: sb.ans,
      hints: shuffleHints(
        'Subjunctive forms express hypothetical wishes or formal demands/recommendations.',
        sb.why,
        `"${sb.ans}" is the formal subjunctive verb form.`
      )
    });
  }

  for (let idx = 0; idx < Y6_PUNCT_EXTRA.length; idx++) {
    const pc = Y6_PUNCT_EXTRA[idx];
    const { options, answer, ansLabel } = rotateMcq(pc.opts, pc.ans, idx + 2);
    pool.push({
      contentKey: `spag:x:punct:${pc.prompt}:${pc.opts[0]}`,
      objectiveId: 'spag.year6.punctuation.colons_semicolons',
      tier: pc.tier,
      interactionMode: 'mcq',
      promptText: pc.prompt,
      options,
      answer,
      hints: shuffleHints(
        'Check whether each side of a semi-colon stands alone, or whether a colon follows a full main clause.',
        pc.why,
        `Accurate choice: "${ansLabel}"`
      )
    });
  }

  for (let idx = 0; idx < Y6_HYPH_EXTRA.length; idx++) {
    const hp = Y6_HYPH_EXTRA[idx];
    const { options, answer, ansLabel } = rotateMcq(hp.opts, hp.ans, idx + 3);
    pool.push({
      contentKey: `spag:x:hyph:${hp.prompt}:${hp.opts[0]}`,
      objectiveId: 'spag.year6.punctuation.hyphens_parenthesis',
      tier: hp.tier,
      interactionMode: 'mcq',
      promptText: hp.prompt,
      options,
      answer,
      hints: shuffleHints(
        'Hyphens join compound adjectives before nouns; plural possessives ending in -s place the apostrophe after the -s.',
        hp.why,
        `Accurate choice: "${ansLabel}"`
      )
    });
  }

  return pool;
}
