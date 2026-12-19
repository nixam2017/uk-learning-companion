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
  ['knowledge', ['nowlege', 'knoledge'], 'Reading widely grows your ', ' of the world.', 'Word family: know', 'Starts with silent "k" from "know" and ends "-dge".', '"know" − o? Wait: "know" + "ledge" = "knowledge".'],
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
  ['february', ['febuary', 'febrary'], 'The shortest month of the year is ', ' (capitalised in sentences).', 'DfE Y3/4 List', 'Keep the first "r" after "Feb-": Feb-ru-ary.', '"feb-ru-a-ry" = "february".'],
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
  ['weight', ['wieght', 'wate'], 'Check the ', ' of the parcel on the scales.', 'DfE Y3/4 List', '"w" + "eight".', '"w-eight" = "weight".']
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
  ['programme', ['program', 'programe'], 'UK spelling for a show or booklet: read the concert ', '.', 'DfE Y5/6 List', 'Double "m" + "e" in UK English (outside coding).', '"pro-gramme" = "programme".'],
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
  ['yacht', ['yot', 'yatch'], 'A white ', ' glided across the harbour.', 'DfE Y5/6 List', 'Silent "ch" before "t": "y-a-c-h-t".', '"ya-cht" = "yacht".']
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
  ['precede', ['proceed'], 'The preface will ', ' chapter one of the novel.', 'Homophone: come before', '"pre-" means before ("precede"); "proceed" means move forward.', 'Coming before chapter one is "precede".']
];

function buildSpellingItems(rows, objectiveId, tierOptions) {
  const items = [];
  for (const [word, distractors, beforeBlank, afterBlank, ruleCue, hint1, hint2] of rows) {
    const cleanWord = word.toLowerCase();
    const hints = [
      hint1,
      hint2,
      `Accurate spelling: "${word}" (${word.length} letters).`
    ];

    // 1. Recognition Cloze item (Tier 1 or 2)
    items.push({
      contentKey: `spag:cloze:${objectiveId}:${cleanWord}`,
      objectiveId,
      tier: tierOptions.clozeTier,
      interactionMode: 'cloze',
      promptText: `Choose the accurate spelling (${ruleCue}).`,
      sentenceParts: [beforeBlank, afterBlank],
      options: [word, ...distractors],
      answer: word,
      hints
    });

    // 2. Audio Dictation / Typing item (Tier 2 or 3)
    items.push({
      contentKey: `spag:spell:${objectiveId}:${cleanWord}`,
      objectiveId,
      tier: tierOptions.spellTier,
      interactionMode: 'spell-input',
      promptText: 'Listen and type the missing word accurately.',
      speechText: `Spell the word ${word}. ${beforeBlank} ${word} ${afterBlank}`,
      word,
      sentenceParts: [beforeBlank, afterBlank],
      ruleCue,
      hints
    });
  }
  return items;
}

export function getSpellingPool() {
  const pool = [
    ...buildSpellingItems(Y3_PREFIX_ITEMS, 'spag.year3.spelling.prefixes', { clozeTier: 1, spellTier: 2 }),
    ...buildSpellingItems(Y3_FAMILY_SUFFIX_ITEMS, 'spag.year3.spelling.word_families', { clozeTier: 2, spellTier: 3 }),
    ...buildSpellingItems(Y34_STATUTORY_ITEMS, 'spag.year3.spelling.statutory_y34', { clozeTier: 1, spellTier: 3 }),
    ...buildSpellingItems(Y6_SUFFIX_SILENT_ITEMS, 'spag.year6.spelling.suffix_rules', { clozeTier: 1, spellTier: 2 }),
    ...buildSpellingItems(Y56_STATUTORY_ITEMS, 'spag.year6.spelling.statutory_y56', { clozeTier: 1, spellTier: 3 }),
    ...buildSpellingItems(KS2_HOMOPHONES, 'spag.year6.spelling.homophones', { clozeTier: 2, spellTier: 3 })
  ];

  // Also add Tier 2 statutory MCQ/typing coverage so Tier 2 requests on statutory lists have huge variety
  for (const [word, distractors, beforeBlank, afterBlank, ruleCue, hint1, hint2] of Y34_STATUTORY_ITEMS) {
    pool.push({
      contentKey: `spag:spell2:spag.year3.spelling.statutory_y34:${word}`,
      objectiveId: 'spag.year3.spelling.statutory_y34',
      tier: 2,
      interactionMode: 'spell-input',
      promptText: 'Type the Year 3/4 statutory spelling word.',
      speechText: `Spell the word ${word}. ${beforeBlank} ${word} ${afterBlank}`,
      word,
      sentenceParts: [beforeBlank, afterBlank],
      ruleCue,
      hints: [hint1, hint2, `Accurate spelling: "${word}" (${word.length} letters).`]
    });
  }

  for (const [word, distractors, beforeBlank, afterBlank, ruleCue, hint1, hint2] of Y56_STATUTORY_ITEMS) {
    pool.push({
      contentKey: `spag:spell2:spag.year6.spelling.statutory_y56:${word}`,
      objectiveId: 'spag.year6.spelling.statutory_y56',
      tier: 2,
      interactionMode: 'spell-input',
      promptText: 'Type the Year 5/6 statutory spelling word.',
      speechText: `Spell the word ${word}. ${beforeBlank} ${word} ${afterBlank}`,
      word,
      sentenceParts: [beforeBlank, afterBlank],
      ruleCue,
      hints: [hint1, hint2, `Accurate spelling: "${word}" (${word.length} letters).`]
    });
  }

  return pool;
}
