/**
 * DfE UK National Curriculum Spelling Banks (Year 3/4 & Year 5/6 Statutory Lists, Prefixes, Suffixes & Homophones).
 * Produces both recognition ('cloze' / 'mcq') and audio-dictation typing ('spell-input') items.
 */

// [word, distractors[], beforeBlank, afterBlank, ruleCue, hint1, hint2]
const Y3_PREFIX_ITEMS = [
  ['disappear', ['unappear', 'misappear'], 'We watched the rainbow slowly ', ' behind the dark clouds.', 'Prefix: dis-', 'Which negative prefix attaches to "appear"?', 'Use "dis-" + "appear" (no double s).'],
  ['disagree', ['unagree', 'misagree'], 'Scientists sometimes ', ' before testing new evidence.', 'Prefix: dis-', 'Think of the opposite of "agree".', '"dis-" + "agree" = "disagree".'],
  ['dishonest', ['unhonest', 'mishonest'], 'It would be ', ' to hide the broken trophy.', 'Prefix: dis-', 'Which prefix forms the opposite of "honest"?', '"dis-" + "honest" = "dishonest".'],
  ['disobey', ['unobey', 'inobey'], 'A trained sheepdog will never ', ' the shepherd’s whistle.', 'Prefix: dis-', 'Add the negative prefix before "obey".', '"dis-" + "obey" = "disobey".'],
  ['mislead', ['dislead', 'unlead'], 'A blurry signpost could ', ' hikers on the moor.', 'Prefix: mis-', 'Which prefix means "wrongly" or "badly"?', '"mis-" + "lead" = "mislead".'],
  ['misbehave', ['disbehave', 'unbehave'], 'The mischievous pups tend to ', ' during bath time.', 'Prefix: mis-', 'Use the prefix meaning "badly".', '"mis-" + "behave" = "misbehave".'],
  ['misspell', ['mispell', 'disspell'], 'Double-check homophones so you do not ', ' them.', 'Prefix: mis-', 'Keep the "s" from "mis-" AND the "s" from "spell".', '"mis" + "spell" has two s’s in the middle: "misspell".'],
  ['inactive', ['unactive', 'imactive'], 'Volcanoes that have not erupted for centuries are called ', '.', 'Prefix: in-', 'Use the Latin negative prefix before vowel "a".', '"in-" + "active" = "inactive".'],
  ['incorrect', ['uncorrect', 'imcorrect'], 'If a sum is ', ', check your carrying column.', 'Prefix: in-', 'Which negative prefix pairs with "correct"?', '"in-" + "correct" = "incorrect".'],
  ['illegal', ['inlegal', 'unlegal'], 'Parking across a fire hydrant is ', '.', 'Prefix: il-', 'Before root words starting with "l", "in-" changes to "il-".', '"il-" + "legal" creates double l: "illegal".'],
  ['illegible', ['inlegible', 'unlegible'], 'Rain smudged the ink until the address became ', '.', 'Prefix: il-', 'Remember the rule before a root starting with "l".', '"il-" + "legible" = "illegible".'],
  ['immature', ['inmature', 'unmature'], 'The unripe plums were still ', ' and sour.', 'Prefix: im-', 'Before roots starting with "m" or "p", "in-" becomes "im-".', '"im-" + "mature" creates double m: "immature".'],
  ['impatient', ['inpatient', 'unpatient'], 'Waiting in the long queue made the toddler ', '.', 'Prefix: im-', 'Before a root starting with "p", use "im-".', '"im-" + "patient" = "impatient".'],
  ['irregular', ['inregular', 'unregular'], 'English verbs like "went" and "caught" have ', ' past forms.', 'Prefix: ir-', 'Before roots starting with "r", "in-" becomes "ir-".', '"ir-" + "regular" creates double r: "irregular".'],
  ['irresponsible', ['inresponsible', 'unresponsible'], 'Leaving litter on the beach is ', '.', 'Prefix: ir-', 'Before "r", change "in-" to "ir-".', '"ir-" + "responsible" = "irresponsible".'],
  ['rebuild', ['unbuild', 'misbuild'], 'After the storm, volunteers helped ', ' the wooden pier.', 'Prefix: re-', 'Which prefix means "again"?', '"re-" + "build" = "rebuild".'],
  ['replay', ['misplay', 'unplay'], 'Let’s watch the slow-motion ', ' of the winning goal.', 'Prefix: re-', 'Think of the prefix meaning "again" or "back".', '"re-" + "play" = "replay".'],
  ['submarine', ['supermarine', 'intermarine'], 'A yellow ', ' dived beneath the icy waves.', 'Prefix: sub-', 'Which prefix means "under" or "below"?', '"sub-" + "marine" = "submarine".'],
  ['international', ['subnational', 'autonational'], 'Athletes arrived for the ', ' swimming finals.', 'Prefix: inter-', 'Which prefix means "between" or "among"?', '"inter-" + "national" = "international".'],
  ['autobiography', ['subbiography', 'interbiography'], 'The explorer wrote an ', ' about her own life.', 'Prefix: auto-', 'Which prefix means "self" or "own"?', '"auto-" + "biography" = "autobiography".']
];

const Y3_FAMILY_SUFFIX_ITEMS = [
  ['famous', ['fameous', 'famious'], 'The castle became ', ' for its spiral stone staircase.', 'Suffix: -ous', 'Drop the silent "e" on "fame" before "-ous".', '"fame" − e + "ous" = "famous".'],
  ['various', ['varyous', 'varius'], 'The museum displayed ', ' fossils from Dorset.', 'Suffix: -ous', 'Change the "y" in "vary" to "i" before "-ous".', '"vary" → "vari" + "ous" = "various".'],
  ['jealous', ['jelous', 'jealious'], 'Try not to feel ', ' when someone else wins.', 'Suffix: -ous', 'Listen for the short /e/ sound spelt "ea".', '"jeal" + "ous" = "jealous".'],
  ['poisonous', ['poisonus', 'poisoneous'], 'Some bright rainforest frogs are ', '.', 'Suffix: -ous', 'Keep the full root "poison" and add "-ous".', '"poison" + "ous" = "poisonous".'],
  ['courageous', ['couragous', 'curageous'], 'The ', ' firefighter rescued the stranded kitten.', 'Suffix: -ous', 'Keep the "e" after "g" in "courage" to keep the soft /j/ sound!', '"courage" + "ous" = "courageous".'],
  ['enormous', ['enormus', 'enormeous'], 'An ', ' oak tree shaded the village green.', 'Suffix: -ous', 'Add "-ous" directly after the "m".', '"enorm" + "ous" = "enormous".'],
  ['actually', ['actualy', 'actully'], 'The tiny seed ', ' grew taller than the fence.', 'Suffix: -ly', 'Keep the "l" of "actual" and add "-ly" — making double l.', '"actual" + "ly" = "actually".'],
  ['occasionally', ['occassionally', 'occasionaly'], 'We ', ' spot badgers at dusk near the woods.', 'Suffix: -ly', 'Two c’s, one s in "occasion", plus "-al" + "-ly".', '"occasional" + "ly" = "occasionally".'],
  ['accidentally', ['accidentaly', 'acidentally'], 'Sam ', ' knocked over the stack of cushions.', 'Suffix: -ly', 'Double c in "accident", then "-al" + "-ly".', '"accidental" + "ly" = "accidentally".'],
  ['information', ['informasion', 'informashun'], 'Read the leaflet for ', ' about opening times.', 'Suffix: -ation', 'Add "-ation" to the verb "inform".', '"inform" + "ation" = "information".'],
  ['preparation', ['prepareation', 'preperation'], 'Careful ', ' makes the science fair run smoothly.', 'Suffix: -ation', 'Drop the final "e" on "prepare" before "-ation".', '"prepar" + "ation" = "preparation".'],
  ['decision', ['desision', 'decition'], 'Making a fair ', ' took the council ten minutes.', 'Suffix: -sion', 'Built from "decide" — drop "de" and add "-sion".', '"decid" → "deci" + "sion" = "decision".'],
  ['expression', ['expresion', 'expresshon'], 'A surprised ', ' crossed the magician’s face.', 'Suffix: -ssion', 'Root word "express" ends in "-ss", so add "-ion".', '"express" + "ion" = "expression".'],
  ['signature', ['signiture', 'sinature'], 'Please write your ', ' at the bottom of the slip.', 'Word family: sign', 'Shares the root "sign" (keep the silent "g"!).', '"sign" + "ature" = "signature".'],
  ['bicycle', ['bycicle', 'bicicle'], 'Maya chained her red ', ' outside the library.', 'Word family: cycle', '"bi-" means two, followed by the root "cycle".', '"bi" + "cycle" = "bicycle".'],
  ['strength', ['strenght', 'strenth'], 'Lifting the heavy crate took real ', '.', 'Word family: strong', 'Notice "-gth" at the end — "g" before "t" then "h".', '"stren" + "gth" = "strength".'],
  ['knowledge', ['nowlege', 'knoledge', 'knowlege'], 'Reading widely grows your ', ' of the world.', 'Word family: know', 'Starts with silent "k" from "know" and ends "-dge".', '"know" + "ledge" = "knowledge".'],
  ['medicine', ['medisine', 'medicin'], 'The vet measured the ', ' carefully with a dropper.', 'Word family: med', 'The /s/ sound near the end is spelt with soft "c".', '"medi" + "cine" = "medicine".']
];

const Y34_STATUTORY_ITEMS = [
  ['accident', ['acident', 'accidant'], 'Spilling the paint was an ', '.', 'DfE Y3/4 List', 'Two c’s in the middle, ends in "-ent".', '"ac-ci-dent" = "accident".'],
  ['answer', ['anser', 'answere'], 'Write your final ', ' inside the box.', 'DfE Y3/4 List', 'Watch out for the silent "w" after "s".', '"ans" + "wer" = "answer".'],
  ['appear', ['apear', 'appere'], 'The stars began to ', ' at twilight.', 'DfE Y3/4 List', 'Double "p" and "-ear" at the end.', '"ap-pear" = "appear".'],
  ['arrive', ['arive', 'arrve'], 'Our coach will ', ' at ten past nine.', 'DfE Y3/4 List', 'Double "r" after the "a".', '"ar-rive" = "arrive".'],
  ['believe', ['beleive', 'belive'], 'I ', ' we can solve this puzzle together.', 'DfE Y3/4 List', 'Remember "i before e except after c" + silent "e".', '"be-lieve" = "believe".'],
  ['breath', ['breth', 'breathe'], 'Take a deep ', ' before diving into the pool.', 'DfE Y3/4 List', 'Noun (rhymes with "death"): no "e" on the end.', '"br-ea-th" = "breath".'],
  ['breathe', ['breath', 'brethe'], 'Whales rise to the surface to ', ' air.', 'DfE Y3/4 List', 'Verb (rhymes with "seethe"): add final "e".', '"br-ea-the" = "breathe".'],
  ['build', ['bild', 'biuld'], 'The beavers will ', ' a dam across the stream.', 'DfE Y3/4 List', 'Starts "bu-" with a silent "u" before "i".', '"b-ui-ld" = "build".'],
  ['busy', ['bisy', 'busie'], 'The bakery is always ', ' on Saturday mornings.', 'DfE Y3/4 List', 'Short /i/ sound is spelt with "u".', '"bu-sy" = "busy".'],
  ['business', ['buisness', 'busness'], 'Running a bookshop is a busy ', '.', 'DfE Y3/4 List', 'Built from "busy" ("y" → "i") + "ness".', '"busi" + "ness" = "business".'],
  ['calendar', ['calender', 'calandar'], 'Mark the school fair on the wall ', '.', 'DfE Y3/4 List', 'Ends in "-ar" (not "-er").', '"cal-en-dar" = "calendar".'],
  ['caught', ['cought', 'caut'], 'The goalkeeper ', ' the spinning ball.', 'DfE Y3/4 List', 'Uses "-aught" (like "taught"), not "-ought".', '"c-aught" = "caught".'],
  ['centre', ['center', 'sentre'], 'Stand the globe in the ', ' of the table.', 'DfE Y3/4 List', 'UK spelling ends "-re", starts with soft "c".', '"cen-tre" = "centre".'],
  ['century', ['sentury', 'centuary'], 'A ', ' lasts for one hundred years.', 'DfE Y3/4 List', 'Soft "c" at start, "-tury" at end.', '"cen-tu-ry" = "century".'],
  ['certain', ['sertain', 'certin'], 'Are you ', ' we locked the shed?', 'DfE Y3/4 List', 'Starts with soft "c" and ends "-ain".', '"cer-tain" = "certain".'],
  ['circle', ['sercle', 'circel'], 'Draw a neat ', ' with a compass.', 'DfE Y3/4 List', 'Starts "cir-" and ends "-cle" (not "-cel").', '"cir-cle" = "circle".'],
  ['complete', ['compleat', 'complet'], 'Please ', ' all ten questions.', 'DfE Y3/4 List', 'Split digraph "e–e" at the end.', '"com-plete" = "complete".'],
  ['consider', ['considar', 'considder'], 'Always ', ' both sides of an argument.', 'DfE Y3/4 List', 'Single "d" and "-er" at the end.', '"con-sid-er" = "consider".'],
  ['continue', ['continew', 'continnue'], 'We will ', ' reading chapter four tomorrow.', 'DfE Y3/4 List', 'Single "n", ends in "-ue".', '"con-tin-ue" = "continue".'],
  ['decide', ['deside', 'decied'], 'You can ', ' which book to borrow.', 'DfE Y3/4 List', 'Soft "c" in the middle and split "i–e".', '"de-cide" = "decide".'],
  ['describe', ['discribe', 'describ'], 'Use vivid adjectives to ', ' the dragon.', 'DfE Y3/4 List', 'Starts "de-" (not "di-"), ends "-ibe".', '"de-scribe" = "describe".'],
  ['different', ['diffrent', 'diferent'], 'Every snowflake has a ', ' pattern.', 'DfE Y3/4 List', 'Double "f" and keep the middle "e" in "dif-fer-ent".', '"dif-fer-ent" = "different".'],
  ['difficult', ['dificult', 'diffecult'], 'Climbing the steep ridge looked ', '.', 'DfE Y3/4 List', 'Double "f", "-i-" in middle, "-cult" at end.', '"dif-fi-cult" = "difficult".'],
  ['early', ['erly', 'earley'], 'We set off ', ' to catch the sunrise.', 'DfE Y3/4 List', 'Uses "ear-" at the start.', '"ear-ly" = "early".'],
  ['earth', ['erth', 'earthe'], 'Worms aerate the damp ', ' in the garden.', 'DfE Y3/4 List', 'Starts "ear-" just like "early".', '"ear-th" = "earth".'],
  ['eight', ['eigh', 'aight'], 'An octagon has ', ' straight sides.', 'DfE Y3/4 List', 'Uses the "eigh" spelling for the /ay/ sound.', '"eigh-t" = "eight".'],
  ['enough', ['enuff', 'enought'], 'Make sure you pack ', ' water for the walk.', 'DfE Y3/4 List', 'Ends in "-ough" making an /uf/ sound.', '"en-ough" = "enough".'],
  ['exercise', ['exersize', 'excercise'], 'Daily ', ' keeps your heart strong.', 'DfE Y3/4 List', 'Starts "ex-er-" (no "c" after "x") and ends "-cise".', '"ex-er-cise" = "exercise".'],
  ['experience', ['experiance', 'expirience'], 'Camping under the stars was an amazing ', '.', 'DfE Y3/4 List', 'Ends in "-ence" (not "-ance").', '"ex-pe-ri-ence" = "experience".'],
  ['experiment', ['experement', 'expeariment'], 'We recorded our results from the science ', '.', 'DfE Y3/4 List', 'Watch the "i" in the middle: "ex-per-i-ment".', '"ex-per-i-ment" = "experiment".'],
  ['extreme', ['extreem', 'exstream'], 'Polar bears survive ', ' Arctic cold.', 'DfE Y3/4 List', 'Split digraph "e–e" at the end.', '"ex-treme" = "extreme".'],
  ['favourite', ['favorite', 'favrite'], 'Strawberry crumble is her ', ' pudding.', 'DfE Y3/4 List', 'UK spelling includes "u" in "-ourite".', '"fa-vour-ite" = "favourite".'],
  ['february', ['febuary', 'febrary', 'februery'], 'The shortest month of the year is ', '.', 'DfE Y3/4 List', 'Keep the first "r" after "Feb-": Feb-ru-ary.', '"Feb-ru-a-ry" = "february".'],
  ['forward', ['forword', 'foward'], 'Step ', ' when your name is called.', 'DfE Y3/4 List', 'Remember both "r"s: "for-ward".', '"for-ward" = "forward".'],
  ['fruit', ['frute', 'friut'], 'Fresh ', ' provides vital vitamins.', 'DfE Y3/4 List', 'Silent "i" after "u": "fr-ui-t".', '"fr-ui-t" = "fruit".'],
  ['grammar', ['grammer', 'gramar'], 'Check punctuation and ', ' before handing in.', 'DfE Y3/4 List', 'Double "m" and ends "-ar" (not "-er").', '"gram-mar" = "grammar".'],
  ['guard', ['gard', 'gaurd'], 'A stone lion stood on ', ' by the gate.', 'DfE Y3/4 List', 'Silent "u" after "g" before "a".', '"g-ua-rd" = "guard".'],
  ['guide', ['gide', 'giude'], 'Our museum ', ' showed us the Viking helmet.', 'DfE Y3/4 List', 'Silent "u" after "g" before "i" (just like "guard").', '"g-ui-de" = "guide".'],
  ['heard', ['herd', 'heared'], 'We ', ' owls hooting in the pinewood.', 'DfE Y3/4 List', 'Past tense of "hear" — keep "hear" + "d".', '"hear" + "d" = "heard".'],
  ['heart', ['hart', 'hert'], 'Your ', ' pumps blood around your body.', 'DfE Y3/4 List', 'Same "ear" letters as "earth", pronounced /ar/.', '"h-ear-t" = "heart".'],
  ['height', ['hight', 'heigth'], 'Measure the ', ' of the sunflower in centimetres.', 'DfE Y3/4 List', 'Starts "h" + "eight" (no "th" at the end!).', '"h-eight" = "height".'],
  ['history', ['histary', 'histery'], 'We studied Roman Britain in ', ' lessons.', 'DfE Y3/4 List', 'Keep the "o" in "his-to-ry".', '"his-to-ry" = "history".'],
  ['imagine', ['imagin', 'imagene'], 'Try to ', ' sailing across the Atlantic.', 'DfE Y3/4 List', 'Ends "-ine" (silent "e").', '"im-ag-ine" = "imagine".'],
  ['increase', ['increse', 'encrease'], 'Warm sunlight helps the seedling ', ' in size.', 'DfE Y3/4 List', 'Starts "in-" and uses "-ease".', '"in-crease" = "increase".'],
  ['important', ['importent', 'inportant'], 'Checking your work is an ', ' habit.', 'DfE Y3/4 List', 'Notice "im-" + "port" + "-ant".', '"im-por-tant" = "important".'],
  ['interest', ['intrest', 'interist'], 'The dinosaur display sparked real ', '.', 'DfE Y3/4 List', 'Pronounce all three parts: "in-ter-est".', '"in-ter-est" = "interest".'],
  ['island', ['iland', 'islan'], 'We took a ferry across to the rocky ', '.', 'DfE Y3/4 List', 'Watch for the silent "s" after "i".', '"is-land" = "island".'],
  ['library', ['libary', 'librery'], 'She returned three novels to the ', '.', 'DfE Y3/4 List', 'Don’t drop the first "r": "li-brar-y".', '"li-brar-y" = "library".'],
  ['material', ['materiel', 'matereal'], 'Waterproof ', ' keeps hikers dry.', 'DfE Y3/4 List', 'Ends in "-ial".', '"ma-te-ri-al" = "material".'],
  ['minute', ['minit', 'minuite'], 'Wait one ', ' while I tie my laces.', 'DfE Y3/4 List', 'Ends in "-ute".', '"min-ute" = "minute".'],
  ['naughty', ['nauty', 'noughty'], 'The ', ' puppy chewed a slipper.', 'DfE Y3/4 List', 'Uses "-aught" (like "caught").', '"n-augh-ty" = "naughty".'],
  ['occasion', ['ocasion', 'occassion'], 'Graduation day was a proud ', '.', 'DfE Y3/4 List', 'Two c’s, ONLY one s!', '"oc-ca-sion" = "occasion".'],
  ['opposite', ['oposite', 'opposit'], 'North is ', ' to south on a compass.', 'DfE Y3/4 List', 'Double "p" and ends in "-ite".', '"op-po-site" = "opposite".'],
  ['particular', ['particuler', 'particlar'], 'Look closely at this ', ' clue.', 'DfE Y3/4 List', 'Ends in "-ar" (not "-er").', '"par-tic-u-lar" = "particular".'],
  ['peculiar', ['peculier', 'pecular'], 'The platypus is a ', ' mammal with a bill.', 'DfE Y3/4 List', 'Ends in "-iar" (not "-ier").', '"pe-cu-li-ar" = "peculiar".'],
  ['possess', ['posess', 'posses'], 'Four s’s in total: which treasures did they ', '?', 'DfE Y3/4 List', 'Double "s" in the middle AND double "s" at the end.', '"pos-sess" = "possess".'],
  ['potatoes', ['potatos', 'pototoes'], 'We roasted ', ' with rosemary for lunch.', 'DfE Y3/4 List', 'Plural of "potato" adds "-es".', '"potato" + "es" = "potatoes".'],
  ['pressure', ['preshure', 'presure'], 'Deep ocean divers feel huge water ', '.', 'DfE Y3/4 List', 'Double "s" + "-ure".', '"pres-sure" = "pressure".'],
  ['probably', ['probly', 'probabaly'], 'It will ', ' clear up after midday.', 'DfE Y3/4 List', 'Say all three parts: "prob-ab-ly".', '"prob-a-bly" = "probably".'],
  ['purpose', ['purpase', 'purpos'], 'Every tool in the workshop has a clear ', '.', 'DfE Y3/4 List', 'Spelt with "-ur-" and ends "-pose".', '"pur-pose" = "purpose".'],
  ['quarter', ['quater', 'quartor'], 'One ', ' of 60 minutes is 15 minutes.', 'DfE Y3/4 List', 'Keep the "r" after "qua-": "quar-ter".', '"quar-ter" = "quarter".'],
  ['reign', ['rain', 'reing'], 'Queen Victoria’s ', ' lasted over 63 years.', 'DfE Y3/4 List', 'Silent "g" before "n": "r-eign".', '"r-ei-gn" = "reign".'],
  ['remember', ['rember', 'remembar'], 'Did you ', ' to bring your library card?', 'DfE Y3/4 List', 'Three syllables: "re-mem-ber".', '"re-mem-ber" = "remember".'],
  ['separate', ['seperate', 'seperete'], 'Keep raw and cooked foods ', '.', 'DfE Y3/4 List', 'Remember: there is "a rat" in "sep-a-rat-e"!', '"sep-a-rate" = "separate".'],
  ['straight', ['strait', 'stright'], 'Use a ruler to draw a ', ' line.', 'DfE Y3/4 List', 'Silent "gh" in "-aight" (like "eight" with "a").', '"str-aight" = "straight".'],
  ['surprise', ['suprise', 'surprize'], 'The school planned a ', ' assembly.', 'DfE Y3/4 List', 'Keep the first "r" ("sur-") and "s" (not "z").', '"sur-prise" = "surprise".'],
  ['therefore', ['therefor', 'therfore'], 'The ice melted; ', ', the puddle grew wider.', 'DfE Y3/4 List', '"there" + "fore" (keep the final "e").', '"there" + "fore" = "therefore".'],
  ['though', ['tho', 'thow'], 'Even ', ' it drizzled, we finished the match.', 'DfE Y3/4 List', 'Ends with silent "-ough".', '"th-ough" = "though".'],
  ['thought', ['thort', 'thaught'], 'She ', ' carefully before answering.', 'DfE Y3/4 List', 'Uses "-ought" (past of think).', '"th-ough-t" = "thought".'],
  ['through', ['thru', 'throught'], 'Sunlight streamed ', ' the stained-glass window.', 'DfE Y3/4 List', 'Starts "thr-" + "-ough".', '"thr-ough" = "through".'],
  ['weight', ['wieght', 'wate'], 'Check the ', ' of the parcel on the scales.', 'DfE Y3/4 List', '"w" + "eight".', '"w-eight" = "weight".'],
  ['actual', ['actaul', 'actul', 'actuall'], 'The ', ' distance was shorter than we estimated.', 'DfE Y3/4 List', 'Root word inside "actually" — single "l".', '"ac-tu-al" = "actual".'],
  ['address', ['adress', 'addres', 'adres'], 'Write the postcode and house ', ' on the envelope.', 'DfE Y3/4 List', 'Double "d" AND double "s"!', '"ad-dress" = "address".'],
  ['eighth', ['eigth', 'eigtht', 'aithe'], 'Our runner finished in ', ' place.', 'DfE Y3/4 List', 'Keep "eight" and add just "h" (one "t"!).', '"eigh-th" = "eighth".'],
  ['forwards', ['fowards', 'forwords', 'forwad'], 'March two paces ', ' to the chalk line.', 'DfE Y3/4 List', 'Keep both "r"s and end "-wards".', '"for-wards" = "forwards".'],
  ['group', ['groop', 'grup', 'groupp'], 'A small ', ' of geologists examined the limestone.', 'DfE Y3/4 List', 'Uses "ou" for the /oo/ sound.', '"gr-ou-p" = "group".'],
  ['learn', ['lern', 'lurn', 'laern'], 'We will ', ' about Roman aqueducts this term.', 'DfE Y3/4 List', 'Uses "ear" (just like "early" and "earth").', '"l-ear-n" = "learn".'],
  ['length', ['lenth', 'lenght', 'lengh'], 'Measure the ', ' of the hall in metres.', 'DfE Y3/4 List', 'Watch the "g" before "th" (just like "strength").', '"len-gth" = "length".'],
  ['mention', ['menshun', 'mentshon', 'mentin'], 'Did the guide ', ' when the castle was built?', 'DfE Y3/4 List', 'Ends in "-tion" making a /shun/ sound.', '"men-tion" = "mention".'],
  ['natural', ['natrual', 'nachural', 'naturel'], 'Beeswax is a ', ' substance made by honeybees.', 'DfE Y3/4 List', 'Keep the "u" after "nat-": "nat-u-ral".', '"nat-u-ral" = "natural".'],
  ['notice', ['notise', 'notiss', 'notic'], 'Read the safety ', ' beside the harbour gate.', 'DfE Y3/4 List', 'Soft "c" before the silent "e".', '"no-tice" = "notice".'],
  ['often', ['offen', 'oftun', 'offten'], 'We ', ' practise times tables before lunch.', 'DfE Y3/4 List', 'Single "f" and a silent "t" in the middle.', '"of-ten" = "often".'],
  ['ordinary', ['ordinery', 'ordnary', 'ordinairy'], 'It looked like an ', ' wooden box from outside.', 'DfE Y3/4 List', 'Ends in "-ary" (keep the "i" before "n").', '"or-di-na-ry" = "ordinary".'],
  ['perhaps', ['prehaps', 'parhaps', 'peraps'], 'Bring a coat; ', ' it will rain later.', 'DfE Y3/4 List', 'Starts "per-" (not "pre-"), then "haps".', '"per-haps" = "perhaps".'],
  ['popular', ['populer', 'popilar', 'popullar'], 'Rounders is a ', ' summer playground game.', 'DfE Y3/4 List', 'Ends in "-ar" (not "-er").', '"pop-u-lar" = "popular".'],
  ['position', ['posishun', 'posision', 'pozition'], 'Plot the exact ', ' of the lighthouse on the grid.', 'DfE Y3/4 List', 'Single "s" and ends "-tion".', '"po-si-tion" = "position".'],
  ['possession', ['posession', 'possesion', 'posseshun'], 'Keep an eye on every ', ' during the trip.', 'DfE Y3/4 List', 'Four s’s in total: "pos-ses-sion"!', '"pos-ses-sion" = "possession".'],
  ['possible', ['possable', 'posible', 'possibel'], 'Is it ', ' to solve this two ways?', 'DfE Y3/4 List', 'Double "s" and ends in "-ible" (not "-able").', '"pos-si-ble" = "possible".'],
  ['promise', ['promiss', 'promice', 'promes'], 'He kept his ', ' to return the compass.', 'DfE Y3/4 List', 'Single "m" and ends in "-ise".', '"prom-ise" = "promise".'],
  ['question', ['queschun', 'questin', 'queshon'], 'Underline the key words in each ', '.', 'DfE Y3/4 List', 'Ends "-tion" after "s".', '"ques-tion" = "question".'],
  ['recent', ['resent', 'recant', 'reecent'], 'Our ', ' survey showed sparrows are returning.', 'DfE Y3/4 List', 'Soft "c" in the middle, ends "-ent".', '"re-cent" = "recent".'],
  ['regular', ['reguler', 'regilar', 'regullar'], 'A square is a ', ' quadrilateral.', 'DfE Y3/4 List', 'Ends in "-ar" (not "-er").', '"reg-u-lar" = "regular".'],
  ['sentence', ['sentense', 'sentance', 'sentenc'], 'Begin every ', ' with a capital letter.', 'DfE Y3/4 List', 'Ends in "-ence" (soft "c", zero "a"s!).', '"sen-tence" = "sentence".'],
  ['strange', ['strang', 'strainge', 'stranje'], 'A ', ' scratching echoed from the chimney.', 'DfE Y3/4 List', 'Ends in "-ge" for the soft /j/ sound.', '"stran-ge" = "strange".'],
  ['suppose', ['supose', 'suppoze', 'suppos'], 'I ', ' we could take the footpath instead.', 'DfE Y3/4 List', 'Double "p" and ends "-ose".', '"sup-pose" = "suppose".'],
  ['although', ['altho', 'allthough', 'althought'], 'We walked home, ', ' it started to snow.', 'DfE Y3/4 List', 'One "l" in "al-" plus "-though".', '"al-though" = "although".'],
  ['woman', ['womon', 'wuman', 'womman'], 'A kind ', ' returned our dropped scarf.', 'DfE Y3/4 List', 'Singular ends "-man" (changes vowel in plural "women").', '"wo-man" = "woman".'],
  ['women', ['wimin', 'wimmen', 'woman'], 'Three ', ' led the local history tour.', 'DfE Y3/4 List', 'Plural changes "a" → "e" ("wo-men"), even though "o" sounds like /i/.', '"wo-men" = "women".']
];

const KS1_BRIDGE_ITEMS = [
  ['said', ['sed', 'siad', 'saed'], '“Watch the tide,” ', ' the harbour master.', 'Common Exception', 'Short /e/ sound is spelt with "ai".', '"s-ai-d" = "said".'],
  ['because', ['becos', 'becuase', 'becaus'], 'We wore wellies ', ' the lane was flooded.', 'Common Exception', 'Memory hook: Big Elephants Can Always Understand Small Elephants!', '"be-cause" = "because".'],
  ['friend', ['freind', 'frend', 'friand'], 'My best ', ' lent me a spare pencil.', 'Common Exception', 'Memory hook: "I will be your friEND to the END!"', '"fri-end" = "friend".'],
  ['people', ['peopel', 'peeple', 'piople'], 'Many ', ' gathered for the lantern parade.', 'Common Exception', 'Watch the silent "o" after "e": "pe-o-ple".', '"peo-ple" = "people".'],
  ['beautiful', ['beautifull', 'beutiful', 'buetiful'], 'The stained glass looked ', ' in the morning light.', 'Common Exception', 'Starts "b-e-a-u-" (single "l" at the end!).', '"beau-ti-ful" = "beautiful".'],
  ['again', ['agen', 'agian', 'agayn'], 'Please read the clue ', ' slowly.', 'Common Exception', 'Ends "-ain" even though it rhymes with "ten" for many speakers.', '"a-gain" = "again".'],
  ['could', ['cud', 'coud', 'colud'], 'Who ', ' lift the heavy oak chest?', 'Common Exception', 'Silent "l" in "-ould": "O U Lucky Duck!".', '"c-oul-d" = "could".'],
  ['should', ['shud', 'shoud', 'sholud'], 'We ', ' wear helmets when cycling.', 'Common Exception', 'Same "-ould" pattern as "could" and "would".', '"sh-oul-d" = "should".'],
  ['would', ['wud', 'woud', 'wolud'], 'I ', ' love to visit Edinburgh Castle.', 'Common Exception', 'Silent "l" in "-ould" (not "wood" for trees!).', '"w-oul-d" = "would".'],
  ['every', ['evry', 'everey', 'evary'], 'Check ', ' column before moving on.', 'Common Exception', 'Three syllables in your spelling voice: "ev-er-y".', '"ev-er-y" = "every".'],
  ['whole', ['hole', 'whol', 'wole'], 'She solved the ', ' puzzle by herself.', 'Common Exception', 'Silent "w" at the start means "complete" ("hole" is a gap!).', '"wh-ole" = "whole".'],
  ['water', ['worter', 'watar', 'wauter'], 'Pour cool ', ' into the measuring cylinder.', 'Common Exception', 'Starts "wa-" (not "wo-") and ends "-er".', '"wa-ter" = "water".'],
  ['money', ['munny', 'mony', 'monie'], 'Count the ', ' in pounds and pence.', 'Common Exception', 'Short /u/ sound is spelt "o", ending "-ey".', '"mon-ey" = "money".'],
  ['pretty', ['pritty', 'prety', 'pretie'], 'A ', ' robin perched on the spade.', 'Common Exception', 'Short /i/ sound is spelt with "e" + double "t".', '"pret-ty" = "pretty".'],
  ['clothes', ['cloathes', 'cloz', 'cloths'], 'Hang your wet ', ' near the radiator.', 'Common Exception', 'Keep "cloth" + "-es" (no "a"!).', '"cloth-es" = "clothes".'],
  ['climb', ['clime', 'clibm', 'climm'], 'Squirrels ', ' oak trunks quickly.', 'Common Exception', 'Silent "b" at the end after "m".', '"clim-b" = "climb".'],
  ['sugar', ['shuger', 'suga', 'shugar'], 'Weigh fifty grams of ', ' on the scales.', 'Common Exception', 'Starts with "s" making a /sh/ sound and ends "-ar".', '"su-gar" = "sugar".'],
  ['half', ['harf', 'haf', 'halfe'], 'One ', ' of 24 equals 12.', 'Common Exception', 'Contains a silent "l" before "f".', '"ha-lf" = "half".']
];

const Y6_SUFFIX_SILENT_ITEMS = [
  ['official', ['offitial', 'oficial'], 'The ', ' referee blew the whistle.', 'Rule: -cial/-tial', 'Usually "-cial" follows a vowel ("i").', 'Double "f" + "i" + "cial" = "official".'],
  ['special', ['spetial', 'speacial'], 'We baked a ', ' cake for Grandpa’s birthday.', 'Rule: -cial/-tial', 'Ends "-cial" after vowel "e".', '"spe-cial" = "special".'],
  ['artificial', ['artifitial', 'artifficial'], 'Some caves glow without any ', ' light.', 'Rule: -cial/-tial', 'After vowel "i", use "-cial".', '"ar-ti-fi-cial" = "artificial".'],
  ['essential', ['essencial', 'essentail'], 'Clean water is ', ' for every living organism.', 'Rule: -cial/-tial', 'After consonant "n", use "-tial".', '"es-sen-tial" = "essential".'],
  ['partial', ['parcial', 'parsial'], 'Only a ', ' eclipse was visible from Cornwall.', 'Rule: -cial/-tial', 'Built from "part" — ends in "-tial" after "r".', '"par-tial" = "partial".'],
  ['confidential', ['confidencial', 'confidenshal'], 'Keep your online passwords strictly ', '.', 'Rule: -cial/-tial', 'After consonant "n", use "-tial".', '"con-fi-den-tial" = "confidential".'],
  ['ambitious', ['ambicious', 'ambishus'], 'The ', ' mountaineers planned a winter ascent.', 'Rule: -cious/-tious', 'Related to "ambition" (uses "t").', '"am-bi-tious" = "ambitious".'],
  ['cautious', ['caucious', 'cautius'], 'Be ', ' when stepping onto wet moss.', 'Rule: -cious/-tious', 'Related to "caution" (keep the "t"!).', '"cau-tious" = "cautious".'],
  ['nutritious', ['nutricious', 'nutritous'], 'Lentil soup makes a ', ' winter meal.', 'Rule: -cious/-tious', 'Related to "nutrition" (uses "t").', '"nu-tri-tious" = "nutritious".'],
  ['delicious', ['delitious', 'delishus'], 'Freshly picked blackberries taste ', '.', 'Rule: -cious/-tious', 'Uses "-cious" (no "t" root like "caution").', '"de-li-cious" = "delicious".'],
  ['observant', ['observent', 'obzervant'], 'An ', ' detective noticed the muddy footprint.', 'Rule: -ant/-ent', 'Links to "observation" ("-ation" → "-ant").', '"ob-serv-ant" = "observant".'],
  ['hesitant', ['hesitent', 'hezitant'], 'The foal took a ', ' step onto the straw.', 'Rule: -ant/-ent', 'Links to "hesitation" ("-ation" → "-ant").', '"hes-i-tant" = "hesitant".'],
  ['innocent', ['innocant', 'inocent'], 'Double "n": the suspect proved he was ', '.', 'Rule: -ant/-ent', 'Links to "innocence" ("-ence" → "-ent").', '"in-no-cent" = "innocent".'],
  ['independent', ['independant', 'indipendent'], 'A semi-colon joins two ', ' main clauses.', 'Rule: -ant/-ent', 'Links to "independence" — all e’s after "in-": "-dent".', '"in-de-pen-dent" = "independent".'],
  ['reversible', ['reversable', 'reversibel'], 'Freezing water is a ', ' change.', 'Rule: -ible/-able', 'You cannot remove "-ible" to leave a standalone word ending "-e": "revers-" needs "-ible".', '"re-vers-ible" = "reversible".'],
  ['incredible', ['incredable', 'incredibel'], 'The northern lights put on an ', ' display.', 'Rule: -ible/-able', '"incred-" is not a standalone English word, so use "-ible".', '"in-cred-i-ble" = "incredible".'],
  ['adorable', ['adorible', 'adoreable'], 'The newborn lambs looked ', ' in the field.', 'Rule: -ible/-able', 'Built from whole word "adore" (drop "e" + "-able").', '"a-dor-able" = "adorable".'],
  ['considerable', ['considerible', 'considarable'], 'Restoring the windmill took ', ' effort.', 'Rule: -ible/-able', 'Built from whole root "consider" + "-able".', '"con-sid-er-able" = "considerable".'],
  ['referring', ['refering', 'reffering'], 'Which noun is the pronoun ', ' to?', 'Rule: -fer doubling', 'Stress stays on "-fer" when adding "-ing", so double the "r"!', '"refer" + "r" + "ing" = "referring".'],
  ['transferred', ['transfered', 'transferd'], 'The captain ', ' the trophy to the cabinet.', 'Rule: -fer doubling', 'Stress stays on "-fer" before "-ed", so double the "r".', '"transfer" + "r" + "ed" = "transferred".'],
  ['knight', ['night', 'knite'], 'A silver ', ' guarded the drawbridge.', 'Silent letters', 'Starts with silent "k" and uses "-ight".', '"k-night" = "knight".'],
  ['doubt', ['dout', 'doupt'], 'There was no ', ' that the bridge would hold.', 'Silent letters', 'Contains a silent "b" before "t".', '"dou-b-t" = "doubt".'],
  ['solemn', ['sollem', 'solumn'], 'The monument inspired a ', ' silence.', 'Silent letters', 'Ends with a silent "n" after "m".', '"sol-emn" = "solemn".'],
  ['thistle', ['thissel', 'thisle'], 'Purple ', ' flowers grew beside the footpath.', 'Silent letters', 'Contains a silent "t" in "-stle".', '"this-tle" = "thistle".'],
  ['wrist', ['rist', 'wrhist'], 'She wore a waterproof watch on her ', '.', 'Silent letters', 'Starts with silent "w" before "r".', '"w-rist" = "wrist".']
];

const Y56_STATUTORY_ITEMS = [
  ['accommodate', ['accomodate', 'acommodate'], 'The hostel can ', ' forty hikers.', 'DfE Y5/6 List', 'Big enough for TWO c’s and TWO m’s!', '"ac-com-mo-date" = "accommodate".'],
  ['accompany', ['acompany', 'accommpany'], 'An adult must ', ' Year 6 pupils on the trip.', 'DfE Y5/6 List', 'Double "c" + single "m" ("company").', '"ac" + "company" = "accompany".'],
  ['achieve', ['acheive', 'achive'], 'Practice helps you ', ' your reading targets.', 'DfE Y5/6 List', '"i before e" + silent "e" at the end.', '"a-chieve" = "achieve".'],
  ['aggressive', ['agressive', 'aggressiv'], 'Swans can become ', ' near their nests.', 'DfE Y5/6 List', 'Double "g" AND double "s".', '"ag-gres-sive" = "aggressive".'],
  ['amateur', ['amature', 'amatuer'], 'An ', ' astronomer spotted the comet.', 'DfE Y5/6 List', 'Ends in "-eur" (not "-ure").', '"am-a-teur" = "amateur".'],
  ['ancient', ['anceint', 'anshent'], 'Archaeologists uncovered an ', ' Roman coin.', 'DfE Y5/6 List', '"c" + "i" + "ent" (exception to i-before-e!).', '"an-cient" = "ancient".'],
  ['apparent', ['aparent', 'apparant'], 'It soon became ', ' why the gate was locked.', 'DfE Y5/6 List', 'Double "p" and ends "-ent".', '"ap-par-ent" = "apparent".'],
  ['appreciate', ['apreciate', 'appresiate'], 'We truly ', ' your help setting up.', 'DfE Y5/6 List', 'Double "p" + soft "c" ("ci").', '"ap-pre-ci-ate" = "appreciate".'],
  ['available', ['availible', 'avalable'], 'Fresh fruit is ', ' at break time.', 'DfE Y5/6 List', '"avail" + "-able".', '"a-vail-a-ble" = "available".'],
  ['awkward', ['orkward', 'akward'], 'Carrying the long ladder around corners was ', '.', 'DfE Y5/6 List', 'Keep both "w"s: "awk-ward".', '"awk-ward" = "awkward".'],
  ['bargain', ['bargin', 'bargan'], 'Finding a hardback atlas for £1 was a ', '.', 'DfE Y5/6 List', 'Ends in "-ain".', '"bar-gain" = "bargain".'],
  ['bruise', ['bruse', 'briuse'], 'The fallen apple had a small brown ', '.', 'DfE Y5/6 List', 'Same "-ui-" pattern as "fruit": "br-ui-se".', '"br-ui-se" = "bruise".'],
  ['category', ['catagory', 'categary'], 'Sort each animal into the right ', '.', 'DfE Y5/6 List', 'Watch the middle "e": "cat-e-gory".', '"cat-e-go-ry" = "category".'],
  ['cemetery', ['cemetary', 'semitary'], 'Tall yew trees shaded the old ', '.', 'DfE Y5/6 List', 'Three e’s and zero a’s: "c-e-m-e-t-e-r-y".', '"cem-e-ter-y" = "cemetery".'],
  ['committee', ['comittee', 'commitee'], 'Three double letters: the school ', ' met on Friday.', 'DfE Y5/6 List', 'Double "m", double "t", double "e"!', '"com-mit-tee" = "committee".'],
  ['communicate', ['comunicate', 'communitate'], 'Honeybees ', ' using a waggle dance.', 'DfE Y5/6 List', 'Double "m" + single "n".', '"com-mu-ni-cate" = "communicate".'],
  ['community', ['comunity', 'communnity'], 'Volunteers planted trees across the ', '.', 'DfE Y5/6 List', 'Double "m" like "communicate".', '"com-mu-ni-ty" = "community".'],
  ['competition', ['compitition', 'competision'], 'Our choir won the regional ', '.', 'DfE Y5/6 List', 'Keep the "e" in "com-pe-ti-tion".', '"com-pe-ti-tion" = "competition".'],
  ['conscience', ['consience', 'conscence'], 'Her ', ' told her to return the lost wallet.', 'DfE Y5/6 List', '"con" + "science"!', '"con" + "science" = "conscience".'],
  ['conscious', ['concious', 'conscous'], 'Stay ', ' of cyclists when opening car doors.', 'DfE Y5/6 List', '"con" + "sci" + "ous".', '"con-sci-ous" = "conscious".'],
  ['controversy', ['controversey', 'contraversy'], 'The new bypass sparked lively ', '.', 'DfE Y5/6 List', 'Notice "contro-" + "versy" (ends "-sy").', '"con-tro-ver-sy" = "controversy".'],
  ['convenience', ['conveniance', 'conveinence'], 'The corner shop stayed open for ', '.', 'DfE Y5/6 List', 'Starts "con-ven-i-ence" (ends "-ence").', '"con-ve-ni-ence" = "convenience".'],
  ['correspond', ['corespond', 'corrispond'], 'Pen pals ', ' by letter each month.', 'DfE Y5/6 List', 'Double "r" + "e" before "spond".', '"cor-re-spond" = "correspond".'],
  ['criticise', ['criticize', 'critisise'], 'Be constructive when you ', ' a draft.', 'DfE Y5/6 List', 'UK spelling ends "-ise" after "critic-".', '"crit-i-cise" = "criticise".'],
  ['curiosity', ['curiousity', 'curiocity'], 'Her ', ' led her to explore the attic.', 'DfE Y5/6 List', 'Drop the "u" from "curious" before "-ity"!', '"cu-ri-os-i-ty" = "curiosity".'],
  ['definite', ['definate', 'definit'], 'Wait for a ', ' date before printing posters.', 'DfE Y5/6 List', 'Contains "finite" — zero "a"s!', '"def-i-nite" = "definite".'],
  ['desperate', ['desparate', 'despirate'], 'The thirsty travellers were ', ' for shade.', 'DfE Y5/6 List', '"des-per-ate" (remember "e" in the middle!).', '"des-per-ate" = "desperate".'],
  ['determined', ['determind', 'detirmined'], 'The ', ' swimmer beat her personal best.', 'DfE Y5/6 List', '"de-ter-min-ed".', '"de-ter-mined" = "determined".'],
  ['develop', ['develope', 'devellop'], 'Good sleep helps young brains ', '.', 'DfE Y5/6 List', 'No "e" at the end and single "l".', '"de-vel-op" = "develop".'],
  ['dictionary', ['dictionery', 'dicshonary'], 'Check unfamiliar words in a ', '.', 'DfE Y5/6 List', 'Ends in "-ary" (like "library").', '"dic-tion-a-ry" = "dictionary".'],
  ['disastrous', ['disasterous', 'disastrious'], 'Dropping the cake was a ', ' start.', 'DfE Y5/6 List', 'Drop the "e" from "disaster" before "-ous"!', '"dis-as-trous" = "disastrous".'],
  ['embarrass', ['embarass', 'embarras'], 'Two r’s, two s’s: try not to ', ' your friend.', 'DfE Y5/6 List', 'Double "r" AND double "s".', '"em-bar-rass" = "embarrass".'],
  ['environment', ['enviroment', 'environement'], 'Keep the "n" before "m": protect the natural ', '.', 'DfE Y5/6 List', 'Look at "en-vi-ron" + "ment" (silent "n"!).', '"en-vi-ron-ment" = "environment".'],
  ['equipped', ['equiped', 'equipt'], 'The lab is ', ' with digital microscopes.', 'DfE Y5/6 List', 'Double the "p" after "equip-" before "-ed".', '"e-quipped" = "equipped".'],
  ['especially', ['expecially', 'especialy'], 'I enjoy science, ', ' astronomy.', 'DfE Y5/6 List', 'Starts "es-" (not "ex-") and has double "l".', '"es-pe-cial-ly" = "especially".'],
  ['exaggerate', ['exagerate', 'exadgerate'], 'Try not to ', ' the size of the fish!', 'DfE Y5/6 List', 'Double "g" in the middle.', '"ex-ag-ger-ate" = "exaggerate".'],
  ['excellent', ['excelent', 'excellant'], 'Your method-mark working is ', '.', 'DfE Y5/6 List', 'Double "l" and ends in "-ent".', '"ex-cel-lent" = "excellent".'],
  ['existence', ['existance', 'exsistence'], 'Fossils prove the ', ' of ancient sea creatures.', 'DfE Y5/6 List', 'Ends in "-ence" (not "-ance").', '"ex-is-tence" = "existence".'],
  ['explanation', ['explaination', 'explenation'], 'Give a clear ', ' for your calculation.', 'DfE Y5/6 List', 'Drop the "i" from "explain" → "explan-" + "-ation".', '"ex-pla-na-tion" = "explanation".'],
  ['familiar', ['familier', 'familar'], 'The melody sounded ', ' to everyone.', 'DfE Y5/6 List', 'Ends in "-iar" (like "peculiar").', '"fa-mil-i-ar" = "familiar".'],
  ['foreign', ['foriegn', 'forein'], 'Learning a ', ' language opens new doors.', 'DfE Y5/6 List', 'Uses "eigh"/"eign" — silent "g" before "n".', '"for-eign" = "foreign".'],
  ['forty', ['fourty', 'fortey'], 'Notice the missing "u": two score equals ', '.', 'DfE Y5/6 List', '"four" drops its "u" in "forty"!', '"for-ty" = "forty".'],
  ['government', ['goverment', 'governmant'], 'Don’t skip the "n": the ', ' announced a new park.', 'DfE Y5/6 List', 'Built from "govern" + "-ment".', '"gov-ern-ment" = "government".'],
  ['guarantee', ['garantee', 'guarentee'], 'This raincoat comes with a two-year ', '.', 'DfE Y5/6 List', 'Starts "gua-" + double "e" at end.', '"guar-an-tee" = "guarantee".'],
  ['harass', ['harrass', 'haras'], 'One "r", two "s"’s: do not ', ' wildlife.', 'DfE Y5/6 List', 'Single "r", double "s" at the end.', '"har-ass" = "harass".'],
  ['hindrance', ['hinderance', 'hindrence'], 'Heavy mud was a ', ' to the runners.', 'DfE Y5/6 List', 'Drop the "e" from "hinder" before "-ance".', '"hin-drance" = "hindrance".'],
  ['immediate', ['imediate', 'immedeate'], 'An ', ' response prevented further leaks.', 'DfE Y5/6 List', 'Double "m" + "-edi-ate".', '"im-me-di-ate" = "immediate".'],
  ['interfere', ['interfear', 'interphere'], 'Magnets can ', ' with a compass needle.', 'DfE Y5/6 List', 'Ends "-fere" (split digraph "e–e").', '"in-ter-fere" = "interfere".'],
  ['interrupt', ['interupt', 'interuppt'], 'Wait for a pause so you do not ', '.', 'DfE Y5/6 List', 'Double "r" in the middle.', '"in-ter-rupt" = "interrupt".'],
  ['leisure', ['liesure', 'leasure'], 'Reading comics is a popular ', ' activity.', 'DfE Y5/6 List', '"ei" before "s" + "-ure".', '"lei-sure" = "leisure".'],
  ['lightning', ['lightening', 'litening'], 'A flash of ', ' lit up the horizon.', 'DfE Y5/6 List', 'No "e" after "t" for weather lightning!', '"light-ning" = "lightning".'],
  ['marvellous', ['marvelous', 'marvalous'], 'The choir gave a ', ' performance.', 'DfE Y5/6 List', 'UK spelling doubles the "l" before "-ous".', '"mar-vel-lous" = "marvellous".'],
  ['mischievous', ['mischievious', 'mischevous'], 'No extra "i" at the end: the ', ' ferret hid a sock.', 'DfE Y5/6 List', 'Three syllables: "mis-chiev-ous" (NOT -ious!).', '"mis-chiev-ous" = "mischievous".'],
  ['muscle', ['mussel', 'muscel'], 'Warming up prevents a pulled ', '.', 'DfE Y5/6 List', 'Silent "c" after "s" and ends "-le" ("mussel" is a shellfish!).', '"mus-cle" = "muscle".'],
  ['necessary', ['neccessary', 'necesary'], 'One collar (c), two sleeves (s): a torch is ', ' in the cave.', 'DfE Y5/6 List', 'One "c", two "s"’s!', '"nec-es-sa-ry" = "necessary".'],
  ['neighbour', ['nieghbour', 'neighbor'], 'Our friendly ', ' watered the tomatoes.', 'DfE Y5/6 List', 'UK spelling uses "ei" + "-our".', '"neigh-bour" = "neighbour".'],
  ['nuisance', ['nuisence', 'newisance'], 'Buzzing mosquitoes can be a ', ' at dusk.', 'DfE Y5/6 List', 'Starts "nui-" and ends "-ance".', '"nui-sance" = "nuisance".'],
  ['occur', ['ocur', 'occurr'], 'Solar eclipses ', ' only when Moon, Sun and Earth align.', 'DfE Y5/6 List', 'Double "c", single "r".', '"oc-cur" = "occur".'],
  ['opportunity', ['oportunity', 'oppertunity'], 'Don’t miss this ', ' to ask questions.', 'DfE Y5/6 List', 'Double "p" + "-or-tu-ni-ty".', '"op-por-tu-ni-ty" = "opportunity".'],
  ['parliament', ['parlament', 'parliment'], 'Laws are debated in ', '.', 'DfE Y5/6 List', 'Keep the silent "ia": "par-lia-ment".', '"par-lia-ment" = "parliament".'],
  ['persuade', ['pursuade', 'perswade'], 'Use clear facts to ', ' the reader.', 'DfE Y5/6 List', 'Starts "per-" + "-suade".', '"per-suade" = "persuade".'],
  ['physical', ['phisical', 'physicle'], 'Running boosts ', ' fitness.', 'DfE Y5/6 List', 'Starts "ph-" + "y" and ends "-ical".', '"phys-i-cal" = "physical".'],
  ['privilege', ['priviledge', 'privelege'], 'Zero "d": visiting the observatory was a ', '.', 'DfE Y5/6 List', 'No "d" before "g" — ends "-lege".', '"priv-i-lege" = "privilege".'],
  ['profession', ['proffession', 'profesion'], 'One "f", two "s"’s: teaching is a rewarding ', '.', 'DfE Y5/6 List', 'Single "f", double "s".', '"pro-fes-sion" = "profession".'],
  ['programme', ['program', 'programe', 'programm'], 'Please pick up a printed concert ', ' at the door.', 'DfE Y5/6 List', 'UK spelling for a show or booklet has double "m" + "e".', '"pro-gramme" = "programme".'],
  ['pronunciation', ['pronounciation', 'pronunsation'], 'Notice "nun" (no "o" after "n"): check the ', ' guide.', 'DfE Y5/6 List', '"pro-nun-ci-a-tion" drops the "o" from "pronounce".', '"pro-nun-ci-a-tion" = "pronunciation".'],
  ['queue', ['que', 'queu'], 'Join the ', ' neatly outside the museum.', 'DfE Y5/6 List', 'Just "q" followed by "ue-ue"!', '"q-ue-ue" = "queue".'],
  ['recognise', ['recognize', 'recognyse'], 'Can you ', ' every constellation on the chart?', 'DfE Y5/6 List', 'UK spelling ends "-ise".', '"rec-og-nise" = "recognise".'],
  ['recommend', ['reccommend', 'recomend'], 'One "c", two "m"’s: which book would you ', '?', 'DfE Y5/6 List', 'Single "c", double "m".', '"rec-om-mend" = "recommend".'],
  ['relevant', ['relavant', 'relevent'], 'Keep every paragraph ', ' to the question.', 'DfE Y5/6 List', '"rel-e-vant" (second vowel is "e", ending "-ant").', '"rel-e-vant" = "relevant".'],
  ['restaurant', ['restaraunt', 'resturant'], 'We booked a table at the Italian ', '.', 'DfE Y5/6 List', 'Includes "-au-" in the final syllable: "res-tau-rant".', '"res-tau-rant" = "restaurant".'],
  ['rhythm', ['rythm', 'rhythym'], 'Clap along to the steady ', ' of the drum.', 'DfE Y5/6 List', 'Zero standard vowels: "r-h-y-t-h-m".', '"rhy-thm" = "rhythm".'],
  ['secretary', ['secratary', 'secretery'], 'The club ', ' wrote down the minutes.', 'DfE Y5/6 List', 'Built from "secret" + "-ary".', '"sec-re-tary" = "secretary".'],
  ['sincere', ['sinsere', 'sinceer'], 'Thank you for your ', ' apology.', 'DfE Y5/6 List', 'Soft "c" + split digraph "e–e".', '"sin-cere" = "sincere".'],
  ['stomach', ['stumach', 'stomack'], 'Your ', ' helps digest food.', 'DfE Y5/6 List', 'Ends in "-ch" pronounced /k/.', '"stom-ach" = "stomach".'],
  ['sufficient', ['suficient', 'sufficiant'], 'Check you have ', ' time to review your answers.', 'DfE Y5/6 List', 'Double "f" and ends "-cient".', '"suf-fi-cient" = "sufficient".'],
  ['temperature', ['temprature', 'tempereture'], 'The thermometer shows the ', ' rising.', 'DfE Y5/6 List', 'Keep the middle "e" and "a": "tem-per-a-ture".', '"tem-per-a-ture" = "temperature".'],
  ['thorough', ['thurough', 'thorogh'], 'Do a ', ' check of your subtraction columns.', 'DfE Y5/6 List', '"thor-" + "-ough".', '"thor-ough" = "thorough".'],
  ['twelfth', ['twelth', 'twelvth'], 'December is the ', ' month of the year.', 'DfE Y5/6 List', 'Keep the "f" before "th": "twelf-th".', '"twelf-th" = "twelfth".'],
  ['variety', ['varity', 'vareity'], 'The orchard grows a ', ' of apples.', 'DfE Y5/6 List', 'Keep the "ie" in "va-ri-e-ty".', '"va-ri-e-ty" = "variety".'],
  ['vegetable', ['vegtable', 'vegitable'], 'Carrots are a crunchy root ', '.', 'DfE Y5/6 List', 'Say all parts: "veg-e-ta-ble".', '"veg-e-ta-ble" = "vegetable".'],
  ['vehicle', ['vehical', 'veicle'], 'No motorised ', ' is allowed on the footpath.', 'DfE Y5/6 List', 'Silent "h" and ends "-cle".', '"ve-hi-cle" = "vehicle".'],
  ['yacht', ['yot', 'yatch'], 'A white ', ' glided across the harbour.', 'DfE Y5/6 List', 'Silent "ch" before "t": "y-a-c-h-t".', '"ya-cht" = "yacht".'],
  ['according', ['acording', 'accordin', 'accordeing'], 'Sort the triangles ', ' to their side lengths.', 'DfE Y5/6 List', 'Double "c" + "-ord-ing".', '"ac-cord-ing" = "according".'],
  ['attached', ['atached', 'attachd', 'attatched'], 'The label was ', ' to the parcel with twine.', 'DfE Y5/6 List', 'Double "t" and NO extra "t" before "-ch"!', '"at-tached" = "attached".'],
  ['average', ['averege', 'avrage', 'averige'], 'Calculate the mean ', ' of the four scores.', 'DfE Y5/6 List', 'Say all three syllables: "av-er-age".', '"av-er-age" = "average".'],
  ['equip', ['equipp', 'eqip', 'equipe'], 'The rangers will ', ' each boat with life jackets.', 'DfE Y5/6 List', 'Single "p" on the base verb (doubles in "equipped").', '"e-quip" = "equip".'],
  ['equipment', ['equiptment', 'equippment', 'eqiupment'], 'Pack all camping ', ' inside dry bags.', 'DfE Y5/6 List', 'Zero "t" after "p" — just "equip" + "ment"!', '"e-quip-ment" = "equipment".'],
  ['frequently', ['freqently', 'frequentley', 'freakwently'], 'Osprey ', ' return to the same Scottish loch.', 'DfE Y5/6 List', 'Keep the "u" after "q" and end "-ly".', '"fre-quent-ly" = "frequently".'],
  ['identity', ['identaty', 'identitey', 'idnetity'], 'Every fingerprint reveals a unique ', '.', 'DfE Y5/6 List', 'Starts "i-den-" + "-ti-ty".', '"i-den-ti-ty" = "identity".'],
  ['immediately', ['imediately', 'immediatly', 'immedeately'], 'Evacuate the building ', ' when the alarm sounds.', 'DfE Y5/6 List', 'Double "m" AND keep the "e" before "-ly"!', '"im-me-di-ate-ly" = "immediately".'],
  ['individual', ['indivdual', 'individuel', 'indevidual'], 'Each ', ' seat has a reading lamp.', 'DfE Y5/6 List', 'Say all five parts: "in-di-vid-u-al".', '"in-di-vid-u-al" = "individual".'],
  ['language', ['langauge', 'languige', 'lanuage'], 'Welsh is a Celtic ', ' spoken across Wales.', 'DfE Y5/6 List', 'Watch the "ua" in "-guage": "lan-gu-age".', '"lan-gu-age" = "language".'],
  ['occupy', ['ocupy', 'occipy', 'occuppie'], 'Puzzles help ', ' passengers on long train journeys.', 'DfE Y5/6 List', 'Double "c" + "-u-py".', '"oc-cu-py" = "occupy".'],
  ['prejudice', ['prejudise', 'predjudice', 'prejudiss'], 'Fair play means judging without ', '.', 'DfE Y5/6 List', 'Zero "d" after "e" — ends in soft "-ice".', '"pre-ju-dice" = "prejudice".'],
  ['rhyme', ['ryme', 'rhym', 'rihme'], 'The final two lines of the poem ', '.', 'DfE Y5/6 List', 'Starts "rh-" + "y" + "-me".', '"rh-yme" = "rhyme".'],
  ['sacrifice', ['sacrifise', 'sacrefice', 'sacrafice'], 'The captain made a brave ', ' for the team.', 'DfE Y5/6 List', 'Middle "i" and soft "-ice" ending.', '"sac-ri-fice" = "sacrifice".'],
  ['shoulder', ['sholder', 'showlder', 'shoudler'], 'He slung the rucksack over one ', '.', 'DfE Y5/6 List', 'Uses "ou" like "boulder" and "moulder".', '"shoul-der" = "shoulder".'],
  ['sincerely', ['sincerly', 'sinserely', 'sinceerly'], 'Formal letters end with “Yours ', ',”.', 'DfE Y5/6 List', 'Keep the "e" in "sincere" before adding "-ly"!', '"sin-cere-ly" = "sincerely".'],
  ['soldier', ['solder', 'solger', 'soldiar'], 'A Roman ', ' carried a wooden shield.', 'DfE Y5/6 List', 'Keep the "i" in "-dier": "sol-dier".', '"sol-dier" = "soldier".'],
  ['suggest', ['sugest', 'sudgest', 'sugjest'], 'Which route would you ', ' for the hike?', 'DfE Y5/6 List', 'Double "g" in the middle — zero "d"!', '"sug-gest" = "suggest".'],
  ['symbol', ['simbol', 'symble', 'symbal'], 'Every map key explains each ', '.', 'DfE Y5/6 List', 'Uses "y" in the first syllable and ends "-bol".', '"sym-bol" = "symbol".'],
  ['system', ['sistem', 'systum', 'sistym'], 'Earth belongs to the solar ', '.', 'DfE Y5/6 List', 'First vowel is "y", second is "e".', '"sys-tem" = "system".']
];

const KS2_HOMOPHONES = [
  ['practise', ['practice'], 'Remember to ', ' your times tables for five minutes daily.', 'Homophone: s = verb', 'UK rule: "c" is the noun (choir practice), "s" is the verb.', 'Here "to ____" is an action verb, so choose "practise".'],
  ['practice', ['practise'], 'Football ', ' starts at four o’clock on the field.', 'Homophone: c = noun', 'UK rule: "c" is for the noun ("ice" → practice), "s" for verb.', 'Here it names the event (noun), so choose "practice".'],
  ['advise', ['advice'], 'The lifeguards ', ' swimmers to stay between the red flags.', 'Homophone: s = verb', 'Similar to practise/practice: "s" is the action verb.', '"advise" is the verb here.'],
  ['advice', ['advise'], 'Take the teacher’s helpful ', ' before revising.', 'Homophone: c = noun', '"c" is the thing/noun you receive ("advice").', '"advice" is the noun here.'],
  ['affect', ['effect'], 'Heavy frost can ', ' young tomato plants.', 'Homophone: verb vs noun', '"affect" (with a) is usually the action verb; "effect" (with e) is the result.', 'Here we need an action verb ("can ____"), so use "affect".'],
  ['effect', ['affect'], 'What ', ' does salt have on melting ice?', 'Homophone: verb vs noun', '"effect" means the result or outcome (noun).', 'After "What ____", we need the noun "effect".'],
  ['stationary', ['stationery'], 'The train remained ', ' at the red signal.', 'Homophone: still vs paper', '"stationery" with "e" is pens & envelopes; "stationary" means not moving.', 'The train is stopped, so use "stationary".'],
  ['stationery', ['stationary'], 'Pack rulers and rubbers into the ', ' box.', 'Homophone: still vs paper', '"e" in "stationery" matches "e" in "envelopes" & "pens".', 'Pens and rulers are "stationery".'],
  ['allowed', ['aloud'], 'Dogs are not ', ' inside the museum gallery.', 'Homophone: permitted', '"aloud" means out loud; "allowed" means permitted.', 'The rule is about permission: "allowed".'],
  ['aloud', ['allowed'], 'Read the poem ', ' so everyone can hear the rhythm.', 'Homophone: spoken', '"aloud" means using your voice.', 'Reading out loud is "aloud".'],
  ['aisle', ['isle'], 'Our seats were right next to the central ', ' of the coach.', 'Homophone: walkway vs island', '"isle" is a small island; "aisle" is a walkway between rows.', 'A path between seats is an "aisle".'],
  ['passed', ['past'], 'Three cyclists ', ' our campsite before breakfast.', 'Homophone: verb vs prep/noun', '"passed" is the past-tense verb; "past" is a time/preposition.', 'Here it is the action verb ("cycled past" → "passed").'],
  ['past', ['passed'], 'It is already half ', ' three in the afternoon.', 'Homophone: time', 'When telling time or location, use "past".', 'Half "past" three uses "past".'],
  ['principal', ['principle'], 'Respect is an important ', ' in our classroom.', 'Homophone: rule vs main', '"principle" (ending "-le" like "rule") means a moral rule or law.', 'A guiding rule is a "principle".'],
  ['whether', ['weather'], 'Let us check ', ' the ferry is running today.', 'Homophone: choice vs climate', '"weather" is rain and sunshine; "whether" introduces an if/choice.', 'Checking if something is happening uses "whether".'],
  ['whose', ["who's"], 'Do you know ', ' muddy trainers these are?', 'Homophone: belonging', '"who’s" = "who is" or "who has"; "whose" asks who owns it.', 'Try substituting "who is" — it makes no sense, so use "whose".'],
  ["who's", ['whose'], 'Can you tell me ', ' bringing the compass?', 'Homophone: contraction', 'Test substituting "who is": "who is bringing the compass?" works!', 'Short for "who is", so use "who’s".'],
  ['dessert', ['desert'], 'Warm apple crumble was served for ', '.', 'Homophone: sweet vs dry', 'Two s’s in "dessert" because you want double servings of pudding!', 'Sweet pudding at the end of a meal is "dessert".'],
  ['compliment', ['complement'], 'She gave him a kind ', ' on his neat handwriting.', 'Homophone: praise', '"compliment" (with "i") is praise ("I like it!").', 'Praise is a "compliment".'],
  ['precede', ['proceed'], 'The preface will ', ' chapter one of the novel.', 'Homophone: come before', '"pre-" means before ("precede"); "proceed" means move forward.', 'Coming before chapter one is "precede".'],
  ['their', ['there', "they're"], 'The owls hid ', ' feathers inside the hollow oak.', 'Homophone: belonging', 'Use "their" when something belongs to them (contains "heir").', 'Possession uses "their".'],
  ['there', ['their', "they're"], 'Place the compass over ', ' by the wooden bench.', 'Homophone: place', '"there" contains "here" — it points to a place!', 'Location uses "there".'],
  ["they're", ['their', 'there'], 'Pack raincoats because ', ' heading into the hills.', 'Homophone: contraction', 'Short for "they are" — test saying "they are heading into the hills".', 'Contraction of "they are" is "they’re".'],
  ['hear', ['here', 'heir'], 'Can you ', ' the curlew calling over the moor?', 'Homophone: listening', '"hear" has "ear" inside it!', 'Listening uses "hear".'],
  ['here', ['hear', 'heir'], 'Leave the signed permission slip right ', '.', 'Homophone: location', '"here" points to this exact spot.', 'This location uses "here".'],
  ['peace', ['piece', 'peice'], 'A calm sense of ', ' settled over the valley.', 'Homophone: calm vs part', '"piece" holds "pie" (a slice); "peace" means calm and quiet.', 'Calmness is "peace".'],
  ['piece', ['peace', 'peice'], 'She shared a ', ' of flapjack with her brother.', 'Homophone: part vs calm', 'Remember: a "pie-ce" of pie!', 'A slice or part is a "piece".'],
  ['flour', ['flower', 'floure'], 'Sieve two hundred grams of plain ', ' into the bowl.', 'Homophone: baking', 'Baking "flour" uses "our" (not "-er" like a garden plant).', 'Baking uses "flour".'],
  ['flower', ['flour', 'flowre'], 'A bumblebee landed on the lavender ', '.', 'Homophone: plant', 'A garden "flower" grows outside and ends "-er".', 'Plant blossom is "flower".'],
  ['cereal', ['serial', 'sereal'], 'Oats and barley are healthy ', ' grains.', 'Homophone: breakfast vs series', '"cereal" is grain/breakfast; "serial" means in a sequence.', 'Grain/breakfast is "cereal".']
];

const TRICKY_CLUSTERS = [
  'cc', 'mm', 'ss', 'll', 'rr', 'pp', 'gg', 'tt', 'dd', 'ff',
  'ei', 'ie', 'ough', 'augh', 'aight', 'eigh', 'cial', 'tial',
  'cious', 'tious', 'able', 'ible', 'ance', 'ence', 'sion', 'tion',
  'kn', 'wr', 'gn', 'bt', 'mn', 'sc', 'wh', 'ui', 'ua', 'ou', 'au', 'ea', 'ph', 'rh', 'ch'
];

export function buildMaskedPattern(word, ruleCue = '') {
  const clean = String(word || '');
  const lower = clean.toLowerCase();
  const len = clean.length;
  const blankSet = new Set();

  // Only blank alphabetic characters (never apostrophes or hyphens)
  const alphaIndices = [];
  for (let i = 0; i < len; i++) {
    if (/[a-z]/i.test(clean[i])) alphaIndices.push(i);
  }

  // 1. Prioritize tricky clusters (skip index 0 when word >= 5 so kids keep an anchor letter)
  for (const cluster of TRICKY_CLUSTERS) {
    const idx = lower.indexOf(cluster);
    if (idx !== -1) {
      for (let k = idx; k < idx + cluster.length; k++) {
        if (/[a-z]/i.test(clean[k]) && (k > 0 || len <= 4)) {
          blankSet.add(k);
        }
      }
      if (blankSet.size >= Math.max(2, Math.floor(alphaIndices.length * 0.42))) break;
    }
  }

  // 2. Ensure at least 2 blanks (or 1 for very short words) targeting inner vowels if needed
  const targetBlanks = Math.max(len <= 3 ? 1 : 2, Math.min(4, Math.ceil(alphaIndices.length * 0.38)));
  const vowels = alphaIndices.filter(i => i > 0 && 'aeiouy'.includes(lower[i]) && !blankSet.has(i));
  for (const vi of vowels) {
    if (blankSet.size >= targetBlanks) break;
    blankSet.add(vi);
  }
  const rest = alphaIndices.filter(i => i > 0 && i < len - 1 && !blankSet.has(i));
  for (const ri of rest) {
    if (blankSet.size >= targetBlanks) break;
    blankSet.add(ri);
  }
  // Keep count reasonable (max 4 blanks so Medium remains scaffolded, never a full blank word)
  const blankIndices = [...blankSet].sort((a, b) => a - b).slice(0, Math.min(4, Math.max(1, alphaIndices.length - 1)));
  const finalSet = new Set(blankIndices);

  const patternChars = [...clean].map((ch, idx) => ({
    char: ch,
    hidden: finalSet.has(idx)
  }));

  return {
    display: patternChars.map(c => (c.hidden ? '_' : c.char)).join(' '),
    blankIndices,
    missingCount: blankIndices.length,
    patternChars,
    ruleCue
  };
}

export function buildDictationSegments(word, beforeBlank = '', afterBlank = '') {
  const b = String(beforeBlank || '').trimEnd();
  const a = String(afterBlank || '').trimStart();
  const joinPart = (left, mid, right) => {
    const pre = left ? `${left} ` : '';
    const post = !right ? '' : (/^[.,;:!?]/.test(right) ? right : ` ${right}`);
    return `${pre}${mid}${post}`.trim();
  };
  return [
    joinPart(b, 'blank', a),
    String(word || ''),
    joinPart(b, String(word || ''), a)
  ];
}

/**
 * Computes edit-distance letter alignment between a child's attempt and the target word
 * so wrong answers show exact colour-coded matches, swaps, extra letters, and missing slots.
 */
export function computeLetterDiff(attemptRaw, targetRaw) {
  const a = String(attemptRaw || '').trim().toLowerCase();
  const b = String(targetRaw || '').trim().toLowerCase();
  const m = a.length;
  const n = b.length;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + cost,
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1
      );
    }
  }

  const ops = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      ops.push({ ch: b[j - 1], status: 'match' });
      i -= 1;
      j -= 1;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push({ ch: a[i - 1], expected: b[j - 1], status: 'wrong' });
      i -= 1;
      j -= 1;
    } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j - 1] + 1)) {
      ops.push({ ch: b[j - 1], status: 'missing' });
      j -= 1;
    } else {
      ops.push({ ch: a[i - 1], status: 'extra' });
      i -= 1;
    }
  }
  return ops.reverse();
}

function synthesizeDistractors(word) {
  const lower = String(word || '').toLowerCase();
  const out = new Set();
  const add = cand => {
    const clean = String(cand || '').toLowerCase();
    if (clean && clean !== lower && clean.length >= 2) out.add(clean);
  };

  // Realistic phonetic / double-letter / vowel swaps
  const dbl = lower.match(/([a-z])\1/);
  if (dbl) add(lower.replace(dbl[0], dbl[1]));
  if (lower.includes('ie')) add(lower.replace('ie', 'ei'));
  if (lower.includes('ei')) add(lower.replace('ei', 'ie'));
  if (lower.includes('ence')) add(lower.replace('ence', 'ance'));
  if (lower.includes('ance')) add(lower.replace('ance', 'ence'));
  if (lower.includes('ible')) add(lower.replace('ible', 'able'));
  if (lower.includes('able')) add(lower.replace('able', 'ible'));
  if (lower.includes('tion')) add(lower.replace('tion', 'sion'));
  if (lower.includes('cial')) add(lower.replace('cial', 'tial'));
  if (lower.includes('tial')) add(lower.replace('tial', 'cial'));
  if (lower.endsWith('ise')) add(lower.slice(0, -3) + 'ize');
  if (lower.endsWith('re')) add(lower.slice(0, -2) + 'er');
  if (lower.includes('ea')) add(lower.replace('ea', 'ee'));
  if (lower.includes('ou')) add(lower.replace('ou', 'ow'));
  if (lower.length >= 4) {
    // Adjacent transposition in middle
    const mid = Math.floor(lower.length / 2);
    if (lower[mid - 1] !== lower[mid]) {
      add(lower.slice(0, mid - 1) + lower[mid] + lower[mid - 1] + lower.slice(mid + 1));
    }
  }
  if (lower.length >= 5) {
    const vowelIdx = [...lower].findIndex((c, idx) => idx > 0 && idx < lower.length - 1 && 'aeiou'.includes(c));
    if (vowelIdx > 0) {
      add(lower.slice(0, vowelIdx) + lower.slice(vowelIdx + 1));
      const swap = { a: 'e', e: 'i', i: 'e', o: 'u', u: 'a' }[lower[vowelIdx]] || 'e';
      add(lower.slice(0, vowelIdx) + swap + lower.slice(vowelIdx + 1));
    }
  }
  if (lower.endsWith('e') && lower.length > 3) add(lower.slice(0, -1));
  add(lower + 'e');
  add(lower.slice(0, -1) + (lower.endsWith('s') ? 'ss' : 's'));

  return [...out].slice(0, 3);
}

function buildProofreadTokens(beforeBlank, wrongWord, afterBlank) {
  const cleanBefore = String(beforeBlank || '').trim();
  const cleanAfter = String(afterBlank || '').trim();
  const beforeTokens = cleanBefore ? cleanBefore.split(/\s+/) : [];
  let afterTokens = [];
  let targetToken = wrongWord;

  if (cleanAfter) {
    if (/^[.,;:!?]/.test(cleanAfter)) {
      const punct = cleanAfter[0];
      targetToken = `${wrongWord}${punct}`;
      const rest = cleanAfter.slice(1).trim();
      afterTokens = rest ? rest.split(/\s+/) : [];
    } else {
      afterTokens = cleanAfter.split(/\s+/);
    }
  }

  return {
    tokens: [...beforeTokens, targetToken, ...afterTokens],
    answerIndices: [beforeTokens.length]
  };
}

function padDistractors(word, distractors, isHomophone) {
  const cleanWord = word.toLowerCase();
  const unique = [];
  const seen = new Set([cleanWord]);
  for (const d of distractors) {
    const dl = String(d || '').toLowerCase();
    if (dl && !seen.has(dl)) {
      seen.add(dl);
      unique.push(d);
    }
  }
  if (!isHomophone && unique.length < 3) {
    for (const extra of synthesizeDistractors(word)) {
      if (unique.length >= 3) break;
      if (!seen.has(extra.toLowerCase())) {
        seen.add(extra.toLowerCase());
        unique.push(extra);
      }
    }
  }
  return unique;
}

function buildSpellingItems(rows, objectiveId, tierOptions) {
  const items = [];
  const isHomophone = objectiveId.includes('.homophones');

  for (const [word, rawDistractors, beforeBlank, afterBlank, ruleCue, hint1, hint2] of rows) {
    const cleanWord = word.toLowerCase();
    const distractors = padDistractors(word, rawDistractors, isHomophone);
    const dictationSegments = buildDictationSegments(word, beforeBlank, afterBlank);
    const maskedPattern = buildMaskedPattern(word, ruleCue);
    const hints = [
      hint1,
      hint2,
      `Accurate spelling: "${word}" (${word.length} letters).`
    ];
    const mnemonic = hint2;

    // 1. Correct Spelling Options (Cloze)
    items.push({
      contentKey: `spag:cloze:${objectiveId}:${cleanWord}`,
      word: cleanWord,
      objectiveId,
      tier: tierOptions.clozeTier,
      interactionMode: 'cloze',
      spellingMode: 'options',
      promptText: `Choose the accurate spelling to fill the blank (${ruleCue}).`,
      sentenceParts: [beforeBlank, afterBlank],
      options: [word, ...distractors],
      answer: word,
      mnemonic,
      hints
    });

    // 2. Missing-Letters Scaffold (Fill-in-the-blank pattern builder)
    items.push({
      contentKey: `spag:gap:${objectiveId}:${cleanWord}`,
      objectiveId,
      tier: tierOptions.gapTier || 2,
      interactionMode: 'spell-input',
      spellingMode: 'gap',
      variant: 'gap',
      promptText: 'Fill in the missing letters to complete the word.',
      speechText: `Spell the word ${word}. ${dictationSegments[2]}`,
      dictationSegments,
      word,
      sentenceParts: [beforeBlank, afterBlank],
      maskedPattern,
      ruleCue,
      mnemonic,
      hints
    });

    // 3. Read-Out Dictation (DfE KS2 SATs Paper 2 3-step cadence)
    items.push({
      contentKey: `spag:spell:${objectiveId}:${cleanWord}`,
      objectiveId,
      tier: tierOptions.spellTier,
      interactionMode: 'spell-input',
      spellingMode: 'dictation',
      variant: 'dictation',
      promptText: 'Listen to the dictation and type the missing word.',
      speechText: `Spell the word ${word}. ${dictationSegments[2]}`,
      dictationSegments,
      word,
      sentenceParts: [beforeBlank, afterBlank],
      ruleCue,
      mnemonic,
      hints
    });

    // 4. Spot the Misspelling (Proofreading token-select)
    if (distractors[0] && !isHomophone) {
      const pr = buildProofreadTokens(beforeBlank, distractors[0], afterBlank);
      items.push({
        contentKey: `spag:proof:${objectiveId}:${cleanWord}`,
        word: cleanWord,
        objectiveId,
        tier: tierOptions.proofTier || 2,
        interactionMode: 'token-select',
        spellingMode: 'proofread',
        promptText: 'Spot the misspelt word in the sentence and tap it.',
        tokens: pr.tokens,
        answerIndices: pr.answerIndices,
        correction: word,
        mnemonic,
        hints: [
          `One word breaks the pattern (${ruleCue}). Read each word carefully.`,
          hint1,
          `The misspelt word should be spelt "${word}" (${hint2}).`
        ]
      });
    }
  }
  return items;
}

export function buildCustomSpellingQuestion(rawEntry, {
  mode = 'dictation',
  yearGroup = 'year3',
  listTitle = 'My School Spelling List',
  rng = Math.random,
  index = 0
} = {}) {
  const word = String(typeof rawEntry === 'string' ? rawEntry : rawEntry?.word || '').trim();
  const cleanWord = word.toLowerCase();
  const chosenMode = mode === 'mixed'
    ? (['options', 'gap', 'dictation'][index % 3])
    : mode;
  const beforeBlank = `Listen carefully and write the word: `;
  const afterBlank = `.`;
  const objId = yearGroup === 'year6' ? 'spag.year6.spelling.statutory_y56' : 'spag.year3.spelling.statutory_y34';
  const topicId = yearGroup === 'year6' ? 'spag_y6_spelling' : 'spag_y3_spelling';
  const dictationSegments = [
    `Number ${index + 1}. The word is blank.`,
    word,
    `Please spell the word ${word}.`
  ];
  const hints = [
    `Listen to each syllable in the word (${word.length} letters).`,
    `Starts with "${cleanWord[0] || ''}" and ends with "${cleanWord.slice(-1) || ''}".`,
    `Accurate spelling: "${word}".`
  ];

  if (chosenMode === 'options') {
    const opts = [word, ...synthesizeDistractors(word)];
    const shuffled = [...opts].sort(() => rng() - 0.5);
    return {
      id: `custom_spell_${index}_${Math.floor(rng() * 1e6).toString(36)}`,
      contentKey: `spag:custom:options:${cleanWord}`,
      moduleId: 'english-spag',
      objectiveId: objId,
      yearGroup,
      domain: 'Spelling',
      topicId,
      tier: 1,
      patternTag: 'custom_spelling_list',
      examTags: [],
      kind: 'cloze',
      interactionMode: 'cloze',
      spellingMode: 'options',
      isCustomSpelling: true,
      usesNumpad: false,
      marks: 1,
      expectedSeconds: 30,
      promptText: `${listTitle} — Choose the accurate spelling.`,
      speechText: `Choose the accurate spelling of ${word}.`,
      hints,
      payload: {
        sentenceParts: ['Which spelling matches “', '”?'],
        options: shuffled,
        answer: word,
        word,
        isCustomWord: true
      }
    };
  }

  const isGap = chosenMode === 'gap';
  return {
    id: `custom_spell_${index}_${Math.floor(rng() * 1e6).toString(36)}`,
    contentKey: `spag:custom:${chosenMode}:${cleanWord}`,
    moduleId: 'english-spag',
    objectiveId: objId,
    yearGroup,
    domain: 'Spelling',
    topicId,
    tier: isGap ? 2 : 3,
    patternTag: 'custom_spelling_list',
    examTags: [],
    kind: 'spell-input',
    interactionMode: 'spell-input',
    spellingMode: chosenMode,
    isCustomSpelling: true,
    usesNumpad: false,
    marks: 1,
    expectedSeconds: 35,
    promptText: isGap
      ? `${listTitle} — Fill in the missing letters.`
      : `${listTitle} — Listen and spell the word.`,
    speechText: `Spell the word ${word}.`,
    hints,
    payload: {
      word,
      sentenceParts: [beforeBlank, afterBlank],
      variant: isGap ? 'gap' : 'dictation',
      maskedPattern: isGap ? buildMaskedPattern(word, listTitle) : null,
      dictationSegments,
      ruleCue: listTitle,
      mnemonic: `Break "${word}" into chunks (${word.length} letters).`
    }
  };
}

export function getSpellingPool() {
  return [
    ...buildSpellingItems(KS1_BRIDGE_ITEMS, 'spag.year3.spelling.ks1_bridge', { clozeTier: 1, gapTier: 2, spellTier: 3, proofTier: 2 }),
    ...buildSpellingItems(Y3_PREFIX_ITEMS, 'spag.year3.spelling.prefixes', { clozeTier: 1, gapTier: 2, spellTier: 2, proofTier: 2 }),
    ...buildSpellingItems(Y3_FAMILY_SUFFIX_ITEMS, 'spag.year3.spelling.word_families', { clozeTier: 2, gapTier: 2, spellTier: 3, proofTier: 3 }),
    ...buildSpellingItems(Y34_STATUTORY_ITEMS, 'spag.year3.spelling.statutory_y34', { clozeTier: 1, gapTier: 2, spellTier: 3, proofTier: 2 }),
    ...buildSpellingItems(Y6_SUFFIX_SILENT_ITEMS, 'spag.year6.spelling.suffix_rules', { clozeTier: 1, gapTier: 2, spellTier: 2, proofTier: 2 }),
    ...buildSpellingItems(Y56_STATUTORY_ITEMS, 'spag.year6.spelling.statutory_y56', { clozeTier: 1, gapTier: 2, spellTier: 3, proofTier: 2 }),
    ...buildSpellingItems(KS2_HOMOPHONES, 'spag.year6.spelling.homophones', { clozeTier: 2, gapTier: 2, spellTier: 3, proofTier: 3 })
  ];
}

export function getSpellingWordCounts() {
  return {
    ks1Bridge: KS1_BRIDGE_ITEMS.length,
    y3Prefixes: Y3_PREFIX_ITEMS.length,
    y3Families: Y3_FAMILY_SUFFIX_ITEMS.length,
    y34Statutory: Y34_STATUTORY_ITEMS.length,
    y6SuffixSilent: Y6_SUFFIX_SILENT_ITEMS.length,
    y56Statutory: Y56_STATUTORY_ITEMS.length,
    homophones: KS2_HOMOPHONES.length
  };
}
