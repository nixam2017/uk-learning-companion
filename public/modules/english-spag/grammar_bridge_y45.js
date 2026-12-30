/**
 * Sprint 10 — Y4/Y5 Bridge Pack for English SPaG:
 *  - Fronted adverbials with commas (time, place, manner — ISPACE)
 *  - Plural possessive apostrophes (-s’ vs irregular) & Standard English verb forms (was/were, did/done, saw/seen)
 */

function rotateOpts(rawOpts, ansIdx, seedIdx) {
  const shift = seedIdx % rawOpts.length;
  const rotated = rawOpts.slice(shift).concat(rawOpts.slice(0, shift));
  let answer = 'A';
  const options = rotated.map((label, i) => {
    const id = String.fromCharCode(65 + i);
    if ((i + shift) % rawOpts.length === ansIdx) answer = id;
    return { id, label };
  });
  return { options, answer };
}

const FRONTED_ITEMS = [
  ['Before sunrise, the fishing boats left the harbour.', 'Before sunrise the fishing boats left the harbour.', 'Before, sunrise the fishing boats left the harbour.', 'Before sunrise the, fishing boats left the harbour.', 'Place a comma right after the fronted adverbial of time.'],
  ['Carefully, Maya lifted the fragile fossil.', 'Carefully Maya lifted the fragile fossil.', 'Carefully Maya, lifted the fragile fossil.', 'Carefully lifted, Maya the fragile fossil.', 'Comma immediately follows the manner adverbial.'],
  ['Under the stone bridge, trout drifted calmly.', 'Under the stone bridge trout drifted calmly.', 'Under the, stone bridge trout drifted calmly.', 'Under, the stone bridge trout drifted calmly.', 'Separate the full place phrase with one comma.'],
  ['Moments later, the bell rang for assembly.', 'Moments later the bell rang for assembly.', 'Moments, later the bell rang for assembly.', 'Moments later the bell, rang for assembly.', 'Comma after the fronted time phrase "Moments later".'],
  ['Without a sound, the owl glided past.', 'Without a sound the owl glided past.', 'Without, a sound the owl glided past.', 'Without a sound the owl, glided past.', 'Comma after the fronted manner phrase.'],
  ['High above the cliffs, gulls wheeled smoothly.', 'High above the cliffs gulls wheeled smoothly.', 'High, above the cliffs gulls wheeled smoothly.', 'High above the cliffs gulls, wheeled smoothly.', 'Comma separates the fronted place adverbial.'],
  ['Every Friday, our class visits the library.', 'Every Friday our class visits the library.', 'Every, Friday our class visits the library.', 'Every Friday our class, visits the library.', 'Comma follows "Every Friday".'],
  ['With immense courage, Grace rowed through the spray.', 'With immense courage Grace rowed through the spray.', 'With, immense courage Grace rowed through the spray.', 'With immense courage Grace, rowed through the spray.', 'Comma marks the end of the fronted phrase.'],
  ['Behind the oak shed, hedgehogs snuffled loudly.', 'Behind the oak shed hedgehogs snuffled loudly.', 'Behind, the oak shed hedgehogs snuffled loudly.', 'Behind the oak shed hedgehogs, snuffled loudly.', 'Full prepositional place opener ends with a comma.'],
  ['Suddenly, hailstones drummed on the skylight.', 'Suddenly hailstones drummed on the skylight.', 'Suddenly hailstones, drummed on the skylight.', 'Suddenly drummed, hailstones on the skylight.', 'Single-word fronted adverbials still need a comma.'],
  ['During the winter break, we painted our lantern.', 'During the winter break we painted our lantern.', 'During, the winter break we painted our lantern.', 'During the winter break we, painted our lantern.', 'Comma follows "During the winter break".'],
  ['As quick as a flash, the rabbit vanished.', 'As quick as a flash the rabbit vanished.', 'As quick, as a flash the rabbit vanished.', 'As quick as a flash the, rabbit vanished.', 'Simile fronted adverbial takes a trailing comma.'],
  ['At the end of the lane, poppies glowed red.', 'At the end of the lane poppies glowed red.', 'At the end, of the lane poppies glowed red.', 'At the end of the lane poppies, glowed red.', 'Keep the whole location phrase before the comma.'],
  ['Slowly and steadily, the tortoise crossed the path.', 'Slowly and steadily the tortoise crossed the path.', 'Slowly, and steadily the tortoise crossed the path.', 'Slowly and steadily the tortoise, crossed the path.', 'Put one comma after the complete opener.'],
  ['In the misty distance, church bells chimed.', 'In the misty distance church bells chimed.', 'In, the misty distance church bells chimed.', 'In the misty distance church, bells chimed.', 'Place the comma after "distance".'],
  ['After checking his compass, Ben turned east.', 'After checking his compass Ben turned east.', 'After, checking his compass Ben turned east.', 'After checking his compass Ben, turned east.', 'Comma separates the fronted -ing time phrase.']
];

const PLURAL_SE_ITEMS = [
  ['The girls’ boots dried beside the porch.', 'The girl’s boots (for many girls).', 'The girls’s boots dried.', 'The girl boots’ dried.', 'Regular plural ending in -s puts the apostrophe AFTER the s.'],
  ['The players’ kits hung on numbered pegs.', 'The player’s kits (for the whole team).', 'The players’s kits hung.', 'The player kits’ hung.', 'More than one player owns the kits → players’.'],
  ['The children’s backpacks lined the corridor.', 'The childrens’ backpacks lined the corridor.', 'The childrens’s backpacks lined.', 'The children backpack’s lined.', 'Irregular plural without -s adds ’s.'],
  ['We were delighted with our greenhouse.', 'We was delighted with our greenhouse.', 'Us was delighted with our greenhouse.', 'We is delighted with our greenhouse.', 'Standard English pairs "We" with "were".'],
  ['They did their homework before supper.', 'They done their homework before supper.', 'They does their homework before supper.', 'Them did their homework before supper.', 'Use simple past "did" without "have/had".'],
  ['I saw three deer beside the lane.', 'I seen three deer beside the lane.', 'I seed three deer beside the lane.', 'Me saw three deer beside the lane.', 'Use "saw" for simple past ("seen" needs "have/had").'],
  ['The farmers’ tractors parked near the barn.', 'The farmer’s tractors (for several farmers).', 'The farmers’s tractors parked.', 'The farmer tractors’ parked.', 'Multiple farmers → apostrophe after -s.'],
  ['The foxes’ den lay beneath twisted roots.', 'The foxe’s den lay beneath twisted roots.', 'The foxes’s den lay beneath roots.', 'The fox den’s (for several foxes).', 'Plural "foxes" ends in -s → add apostrophe only.'],
  ['The women’s choir rehearsed in the hall.', 'The womens’ choir rehearsed in the hall.', 'The womens’s choir rehearsed.', 'The woman choir’s (for all women).', 'Irregular plural "women" adds ’s.'],
  ['You were listening very carefully today.', 'You was listening very carefully today.', 'You am listening very carefully today.', 'You be listening very carefully today.', 'Standard English always pairs "You" with "were".'],
  ['The teachers’ lounge overlooks the garden.', 'The teacher’s lounge (for all teachers).', 'The teachers’s lounge overlooks.', 'The teacher lounge’s overlooks.', 'Plural noun ending in -s → teachers’.'],
  ['The sheep’s wool grew thick for winter.', 'The sheeps’ wool grew thick for winter.', 'The sheeps’s wool grew thick.', 'The sheep wool’s grew thick.', '"Sheep" is plural without -s, so add ’s!'],
  ['He came straight home after football.', 'He come straight home after football.', 'He comed straight home after football.', 'Him came straight home after football.', 'Simple past of "come" is "came".'],
  ['The puppies’ paws left muddy prints.', 'The puppie’s paws left muddy prints.', 'The puppies’s paws left prints.', 'The puppy paws’ (for many puppies).', 'Plural ending in -s takes apostrophe after the s.'],
  ['The cyclists’ helmets shone in the rain.', 'The cyclist’s helmets (for the group).', 'The cyclists’s helmets shone.', 'The cyclist helmets’ shone.', 'Several cyclists → cyclists’.'],
  ['Those are the books we borrowed.', 'Them are the books we borrowed.', 'Them is the books we borrowed.', 'Those is the books we borrowed.', 'Use "Those" + plural verb "are".']
];

export function getBridgeY45SpagPool() {
  const pool = [];
  for (const yg of ['year3', 'year6']) {
    for (let i = 0; i < FRONTED_ITEMS.length; i++) {
      const [good, b1, b2, b3, why] = FRONTED_ITEMS[i];
      const { options, answer } = rotateOpts([good, b1, b2, b3], 0, i);
      pool.push({
        contentKey: `spag:b45:${yg}:fa:${good}`,
        objectiveId: `spag.${yg}.bridge.fronted_adverbials`,
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Which sentence punctuates the FRONTED ADVERBIAL accurately?',
        options,
        answer,
        hints: [
          'Read the opening phrase showing WHEN, WHERE or HOW before the main clause starts.',
          why,
          `Accurate choice: "${good}"`
        ]
      });
    }
    for (let i = 0; i < PLURAL_SE_ITEMS.length; i++) {
      const [good, b1, b2, b3, why] = PLURAL_SE_ITEMS[i];
      const { options, answer } = rotateOpts([good, b1, b2, b3], 0, i + 1);
      pool.push({
        contentKey: `spag:b45:${yg}:pse:${good}`,
        objectiveId: `spag.${yg}.bridge.plural_se`,
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Which sentence uses accurate PLURAL POSSESSION or Standard English?',
        options,
        answer,
        hints: [
          'Check whether the owner is plural (-s’ vs irregular ’s) and verify the subject agrees with the verb.',
          why,
          `Accurate choice: "${good}"`
        ]
      });
    }
  }
  return pool;
}
