/**
 * Sprint 11 — 6 Y4/Y5 Science Bridge Study Units (British English).
 * LKS2 Bridge (tagged yearGroup: 'year3'): States of Matter, Sound & Vibrations, Digestion & Teeth.
 * UKS2 Bridge (tagged yearGroup: 'year6'): Properties & Changes of Materials, Earth & Space, Forces & Simple Machines.
 * Each unit carries full Study Book fields + 12 rich MCQ/cloze/find-and-copy questions including fair-test enquiry.
 */

function qMcq(id, tier, promptText, opts, ansIdx, hints, explanation) {
  return {
    id,
    tier,
    interactionMode: 'mcq',
    promptText,
    payload: {
      options: opts.map((label, i) => ({ id: String.fromCharCode(65 + i), label })),
      answer: String.fromCharCode(65 + ansIdx)
    },
    hints,
    explanation
  };
}

function qCloze(id, tier, promptText, sentenceParts, options, answer, hints, explanation) {
  return {
    id,
    tier,
    interactionMode: 'cloze',
    promptText,
    payload: { sentenceParts, options, answer },
    hints,
    explanation
  };
}

function qCopy(id, tier, promptText, acceptedAnswers, hints, explanation) {
  return {
    id,
    tier,
    interactionMode: 'find-and-copy',
    promptText,
    payload: { acceptedAnswers },
    hints,
    explanation
  };
}

export const Y45_SCIENCE_BRIDGE_UNITS = [
  // =========================================================================
  // LKS2 BRIDGE 1 — States of Matter & Water Cycle
  // =========================================================================
  {
    id: 'sci_unit_y4_states',
    yearGroup: 'year3',
    topicId: 'sci_y4_states',
    objectiveId: 'science.year3.bridge_states',
    domain: 'Chemistry · Y4 Bridge',
    diagramKind: 'states_matter',
    genre: 'Y4 Bridge Science · Study Guide',
    title: 'States of Matter: Solids, Liquids, Gases & Melting/Boiling',
    hook: 'One single puddle of rainwater can turn into hard solid ice at 0°C, flow as a liquid at room temperature, and drift invisibly into the sky as water vapour!',
    takeaways: [
      'Solids keep their shape; liquids flow to fit containers; gases spread out everywhere',
      'Heating causes melting and evaporation; cooling causes freezing and condensation',
      'Water freezes at 0°C and boils at 100°C at sea level'
    ],
    deepDive: [
      { heading: 'Particles Inside Matter', detail: 'In solids, particles pack tightly and vibrate on the spot. In liquids, they stay close yet slide past each other. In gases, particles spread far apart moving rapidly.', example: 'You can squash air inside a bicycle pump because gas particles have wide gaps!' },
      { heading: 'Heating & Cooling Changes', detail: 'Warming adds energy so ice melts to water (0°C) and water evaporates into vapour. Cooling removes energy so steam condenses back into liquid droplets on cold windows.', example: 'Bathroom mirror mist is tiny condensed liquid droplets, not invisible steam gas!' },
      { heading: 'The Continuous Water Cycle', detail: 'Sunlight warms seas causing evaporation. High in cool skies, water vapour condenses into clouds before falling back as precipitation (rain, hail or snow).', example: 'Warm clothes dry faster on a breezy sunny line because evaporation speeds up.' }
    ],
    didYouKnow: [
      'Every cup of water you drink today has been recycled through clouds, rivers and oceans for billions of years.',
      'Unlike most liquids, water actually expands slightly when it freezes into ice — that is why icebergs float!'
    ],
    myths: [
      { myth: 'Evaporated water disappears forever.', truth: 'It turns into invisible water vapour gas drifting in the air until cooled again.' },
      { myth: 'The white cloud above a kettle spout is pure gas.', truth: 'Real water vapour is invisible; the white mist is already tiny cooled liquid droplets!' }
    ],
    miniCheck: {
      question: 'Why does a wet shirt dry faster on a windy warm afternoon than in a cold cupboard?',
      options: ['Warmth and wind speed up evaporation', 'Wind freezes water solid', 'Cupboards add rainwater'],
      correctIndex: 0,
      explanation: 'Heat supplies energy and moving air carries vapour away, speeding evaporation.'
    },
    glossary: [
      { term: 'Evaporation', meaning: 'Liquid slowly changing into gas at its surface when warmed.', example: 'Puddles vanish after morning sun.' },
      { term: 'Condensation', meaning: 'Gas cooling down and turning back into liquid droplets.', example: 'Dew forming on cold grass blades.' },
      { term: 'Precipitation', meaning: 'Water falling from clouds as rain, sleet, hail or snow.', example: 'Heavy April showers.' },
      { term: 'Temperature', meaning: 'How hot or cold something is, measured in degrees Celsius (°C).', example: 'Water boils at 100°C.' }
    ],
    paragraphs: [
      'Solids keep a fixed shape because their particles are packed tightly together.',
      'Liquids flow to fill the bottom of their container while gases spread out to fill all available space.',
      'Water freezes at 0°C and boils at 100°C; warming drives evaporation and cooling drives condensation.',
      'In the water cycle, invisible water vapour condenses in cool clouds and returns as precipitation.'
    ],
    keyWords: ['evaporation', 'condensation', 'precipitation', 'fixed shape', '0°C'],
    questions: [
      qMcq('y4_st_q01', 1, 'Which state of matter keeps a fixed shape unless cut or bent?', ['Liquid', 'Solid', 'Gas', 'Vapour'], 1, ['Think about a wooden ruler.', 'Packed tightly together.', 'Solid keeps a fixed shape.'], 'Solid particles cannot flow freely.'),
      qMcq('y4_st_q02', 1, 'At what temperature does pure water freeze into solid ice?', ['−10°C', '0°C', '50°C', '100°C'], 1, ['Check paragraph 3.', 'It marks the start of Celsius.', '0°C.'], 'Freezing point of water is 0°C.'),
      qMcq('y4_st_q03', 1, 'At what temperature does pure water boil at sea level?', ['10°C', '50°C', '80°C', '100°C'], 3, ['Check paragraph 3.', 'Celsius sets boiling at a neat round hundred.', '100°C.'], 'Boiling point is 100°C.'),
      qCloze('y4_st_q04', 1, 'Pick the missing process:', ['When warm gas cools on a cold window, ', ' forms droplets.'], ['condensation', 'evaporation', 'melting', 'freezing'], 'condensation', ['Gas → liquid.', 'Opposite of evaporation.', 'Condensation.'], 'Cooling gas condenses into liquid.'),
      qCloze('y4_st_q05', 2, 'Pick the missing process:', ['Sunlight warms sea water causing ', ' into vapour.'], ['evaporation', 'freezing', 'condensation', 'melting'], 'evaporation', ['Liquid → gas.', 'Starts with e.', 'Evaporation.'], 'Heat drives evaporation.'),
      qCopy('y4_st_q06', 1, 'Find and copy two words describing a solid’s shape.', ['fixed shape'], ['Check sentence 1.', 'Look after "keep a".', 'Copy "fixed shape".'], 'Paragraph 1 calls it a "fixed shape".'),
      qMcq('y4_st_q07', 2, 'Why can air inside a sealed syringe be squashed smaller?', ['Gas particles have wide spaces between them', 'Air turns to wood', 'Gas particles are glued tight', 'Gravity disappears'], 0, ['Compare gas gaps vs solid packing.', 'Space lets particles move closer.', 'Wide spaces between particles.'], 'Gases compress easily.'),
      qMcq('y4_st_q08', 2, 'Which change is caused by COOLING?', ['Melting ice cream', 'Evaporating a puddle', 'Water vapour condensing into clouds', 'Boiling soup'], 2, ['Check which loses heat.', 'Gas → liquid requires cooling.', 'Condensing into clouds.'], 'Cooling triggers condensation.'),
      qMcq('y4_st_q09', 3, 'Fair Test Table: Dish A (20°C, still air) took 6 hrs to dry. Dish B (20°C, fan) took 2 hrs. What variable changed?', ['Water volume', 'Air movement (wind)', 'Room temperature', 'Dish colour'], 1, ['Compare both setups.', 'Only the fan changed.', 'Air movement.'], 'Independent variable = moving air.'),
      qMcq('y4_st_q10', 3, 'A pupil checks melting speed: ice in salt water melted in 4 mins; plain water 9 mins. What should be kept the SAME?', ['Ice cube size & water volume', 'Ending clock time', 'Ice colour', 'Nothing'], 0, ['Control variables keep tests fair.', 'Same starting mass.', 'Ice cube size & water volume.'], 'Control variables ensure fairness.'),
      qMcq('y4_st_q11', 2, 'Which term describes rain, sleet, hail or snow falling from clouds?', ['Precipitation', 'Evaporation', 'Vibrations', 'Circulation'], 0, ['Check paragraph 4.', 'Water returning from clouds.', 'Precipitation.'], 'Precipitation covers all falling water.'),
      qMcq('y4_st_q12', 3, 'Why is the white cloud outside a kettle spout technically NOT pure gas?', ['It is already tiny liquid droplets formed by cooling', 'It is solid salt', 'Steam is always blue', 'Air burns water'], 0, ['Real gas is invisible.', 'Cooled droplets scatter light.', 'Tiny liquid droplets.'], 'Mist is condensed liquid water.')
    ]
  },

  // =========================================================================
  // LKS2 BRIDGE 2 — Sound, Pitch & Vibrations
  // =========================================================================
  {
    id: 'sci_unit_y4_sound',
    yearGroup: 'year3',
    topicId: 'sci_y4_sound',
    objectiveId: 'science.year3.bridge_sound',
    domain: 'Physics · Y4 Bridge',
    diagramKind: 'sound_wave',
    genre: 'Y4 Bridge Science · Study Guide',
    title: 'Sound: Vibrations, Pitch, Volume & Insulation',
    hook: 'Every single note from a violin, rumble of thunder, or whisper across a classroom starts with one invisible movement: rapid back-and-forth vibrations!',
    takeaways: [
      'Sounds are made when objects vibrate and travel through solids, liquids and gases',
      'Stronger vibrations create LOUDER volume; faster vibrations create HIGHER pitch',
      'Sound grows fainter as distance increases and cannot travel through empty space (vacuum)'
    ],
    deepDive: [
      { heading: 'Vibrations Carry Energy', detail: 'When you pluck a guitar string, it vibrates rapidly pushing neighbouring air particles together and apart in waves until they wobble your eardrum.', example: 'Touch your throat gently while humming and you will feel your vocal cords vibrating!' },
      { heading: 'Volume vs Pitch', detail: 'Volume measures loudness (bigger vibration = louder). Pitch measures high vs low notes (shorter/tighter/faster string = higher pitch).', example: 'Short recorder tubes make high squeaky notes; long bass pipes play deep low notes.' },
      { heading: 'Distance & Soundproofing', detail: 'Sound spreads out and fades with distance. Soft bumpy materials like foam and thick wool absorb vibration energy to keep rooms quiet.', example: 'Ear defenders protect builders around loud drills.' }
    ],
    didYouKnow: [
      'Sound travels more than four times faster through water than through air — helping whales sing across whole oceans!',
      'Space is silent because there are no air particles to pass vibrations along.'
    ],
    myths: [
      { myth: 'Bigger drum hits make a higher pitch.', truth: 'Hitting harder increases VOLUME (loudness); pitch depends on drum skin tightness and size!' },
      { myth: 'Sound only travels through air.', truth: 'Sound travels even better through solids and liquids — press an ear gently to a wooden desk and tap it.' }
    ],
    miniCheck: {
      question: 'A pupil shortens a guitar string by pressing halfway down the neck. How does the note change?',
      options: ['Gets quieter forever', 'Gets higher in pitch because it vibrates faster', 'Becomes a vacuum'],
      correctIndex: 1,
      explanation: 'Shorter vibrating length vibrates faster, producing a higher pitch.'
    },
    glossary: [
      { term: 'Vibration', meaning: 'Rapid back-and-forth motion creating sound.', example: 'A ringing bell vibrates.' },
      { term: 'Pitch', meaning: 'How high or low a musical sound is.', example: 'Piccolo = high; tuba = low.' },
      { term: 'Volume', meaning: 'How loud or quiet a sound is.', example: 'Turning down headphones protects ears.' },
      { term: 'Vacuum', meaning: 'Completely empty space containing no particles.', example: 'Outer space is a near-vacuum.' }
    ],
    paragraphs: [
      'Every sound starts when an object vibrates and passes wave energy through solids, liquids or gases.',
      'Louder volume comes from stronger vibrations, while higher pitch comes from faster vibrations.',
      'Shorter or tighter strings produce higher notes, whereas longer or looser strings sound lower.',
      'Sound gets fainter with distance and cannot travel through an empty vacuum.'
    ],
    keyWords: ['vibrates', 'volume', 'pitch', 'fainter', 'vacuum'],
    questions: [
      qMcq('y4_sn_q01', 1, 'What causes EVERY sound to begin?', ['Static magnets', 'An object vibrating back and forth', 'Cold shadows', 'Electric bulbs'], 1, ['Check sentence 1.', 'Humming makes your throat wobble.', 'Vibrating back and forth.'], 'Vibrations create sound.'),
      qMcq('y4_sn_q02', 1, 'If you hit a drum harder, what changes?', ['Its colour', 'Its volume (gets louder)', 'Its length', 'Its magnet strength'], 1, ['Stronger hit = bigger vibration.', 'Loudness vs high/low.', 'Volume increases.'], 'Bigger vibrations increase volume.'),
      qMcq('y4_sn_q03', 2, 'Which vibrating object makes the HIGHEST pitch note?', ['Long wide hollow pipe', 'Short tight ruler edge overhanging a desk', 'Longest overhanging ruler', 'Loose thick bass string'], 1, ['Shorter vibrating length vibrates faster.', 'Fast = high pitch.', 'Short tight ruler.'], 'Shorter vibrating length raises pitch.'),
      qCloze('y4_sn_q04', 1, 'Complete the sentence:', ['Faster vibrations create a higher ', '.'], ['pitch', 'volume', 'shadow', 'vacuum'], 'pitch', ['High vs low sound.', 'Starts with p.', 'Pitch.'], 'Frequency/speed determines pitch.'),
      qCloze('y4_sn_q05', 2, 'Complete the sentence:', ['Sound grows ', ' as you walk further away.'], ['fainter', 'louder', 'brighter', 'solid'], 'fainter', ['Energy spreads out.', 'Check paragraph 4.', 'Fainter.'], 'Sound fades with distance.'),
      qCopy('y4_sn_q06', 1, 'Find and copy the word naming empty space with no particles.', ['vacuum'], ['Check the very last word of paragraph 4.', 'Starts with v.', 'Copy "vacuum".'], 'Sound cannot cross a "vacuum".'),
      qMcq('y4_sn_q07', 2, 'Why cannot astronauts hear explosions in outer space without radios?', ['There are no particles to carry vibrations', 'Helmets are green', 'Space is too warm', 'Sound travels backwards'], 0, ['Check vacuum definition.', 'Needs solids, liquids or gases.', 'No particles.'], 'Sound requires a medium.'),
      qMcq('y4_sn_q08', 2, 'Which material works best for soundproofing a noisy studio?', ['Thick soft foam panels', 'Thin glass pane', 'Metal tin lid', 'Empty cardboard frame'], 0, ['Soft bumpy surfaces trap energy.', 'Foam absorbs vibrations.', 'Thick soft foam.'], 'Foam absorbs sound waves.'),
      qMcq('y4_sn_q09', 3, 'Data Enquiry: Alarm volume measured 85 dB at 1 m, 72 dB at 4 m, 58 dB at 10 m. What trend is shown?', ['Volume stays constant', 'Volume drops as distance grows', 'Volume rises with distance', 'Alarm pitch changes'], 1, ['Read dB numbers left to right.', '85 → 72 → 58.', 'Drops as distance grows.'], 'Data proves sound fades with distance.'),
      qMcq('y4_sn_q10', 3, 'Which variable is MEASURED (dependent) in a loudness-vs-distance test?', ['Distance in metres', 'Sound level in decibels (dB)', 'Type of alarm', 'Time of day'], 1, ['Dependent = what you measure.', 'Read with a sound meter.', 'Sound level in dB.'], 'Volume in dB is measured.'),
      qMcq('y4_sn_q11', 2, 'True or False: Sound can travel through wooden walls and swimming pool water.', ['True — sound travels through solids, liquids and gases', 'False — only through dry air'], 0, ['Check paragraph 1.', 'Whales sing underwater!', 'True.'], 'Solids and liquids carry sound faster than air.'),
      qMcq('y4_sn_q12', 3, 'Tightening a violin tuning peg makes the note…', ['Higher in pitch', 'Lower in pitch', 'Silent', 'Warmer'], 0, ['Tighter string vibrates faster.', 'Faster = higher.', 'Higher in pitch.'], 'Tension speeds vibrations.')
    ]
  },

  // =========================================================================
  // LKS2 BRIDGE 3 — Digestive System, Teeth & Food Chains
  // =========================================================================
  {
    id: 'sci_unit_y4_digestion',
    yearGroup: 'year3',
    topicId: 'sci_y4_digestion',
    objectiveId: 'science.year3.bridge_digestion',
    domain: 'Biology · Y4 Bridge',
    diagramKind: 'digestion_path',
    genre: 'Y4 Bridge Science · Study Guide',
    title: 'Digestive System, Human Teeth & Food Chains',
    hook: 'Your digestive system stretches nearly nine metres from mouth to exit — carefully extracting tiny nutrients from lunch over an entire day!',
    takeaways: [
      'Mouth/teeth → oesophagus → stomach → small intestine → large intestine',
      'Incisors cut, canines tear, premolars and molars grind food cleanly',
      'Food chains start with producers (green plants), then predators and prey'
    ],
    deepDive: [
      { heading: 'Teeth Jobs in the Mouth', detail: 'Chisel-like incisors bite crisp apples; pointed canines tear tougher textures; wide bumpy molars crush and grind food into mush mixed with saliva.', example: 'Brushing twice daily with fluoride toothpaste prevents acid decay.' },
      { heading: 'Along the Digestive Tube', detail: 'Muscles squeeze food down the oesophagus into the acidic stomach to churn. The small intestine absorbs dissolved nutrients into blood; the large intestine absorbs water.', example: 'Digestion turns complex sandwiches into tiny energy molecules cells can use.' },
      { heading: 'Producers, Predators & Prey', detail: 'Every food chain starts with a producer (green plant using sunlight). Arrows always show the direction ENERGY flows — from eaten to eater!', example: 'Grass → Rabbit → Fox.' }
    ],
    didYouKnow: [
      'Tooth enamel is the hardest substance inside the entire human body — even harder than bone!',
      'Most digestion of nutrients actually happens inside the long coiled small intestine.'
    ],
    myths: [
      { myth: 'Food chain arrows mean "eats".', truth: 'Arrows point from the organism BEING eaten toward the eater — showing energy transfer!' },
      { myth: 'Stomach absorbs almost all nutrients.', truth: 'The stomach churns food with acid; the small intestine absorbs the nutrients.' }
    ],
    miniCheck: {
      question: 'In "Oak leaf → Caterpillar → Robin", which living thing is the PRODUCER?',
      options: ['Oak leaf (green plant)', 'Caterpillar', 'Robin'],
      correctIndex: 0,
      explanation: 'Green plants produce their own food using sunlight.'
    },
    glossary: [
      { term: 'Oesophagus', meaning: 'Muscular tube pushing swallowed food from mouth to stomach.', example: 'Swallowing guides food down it.' },
      { term: 'Molars', meaning: 'Wide flat back teeth built for crushing and grinding food.', example: 'Herbivores have broad molars.' },
      { term: 'Producer', meaning: 'A green plant that creates its own food using sunlight.', example: 'Grass starts meadow food chains.' },
      { term: 'Predator', meaning: 'An animal that hunts and eats other animals (prey).', example: 'Barn owls hunt field mice.' }
    ],
    paragraphs: [
      'Incisors cut food, pointed canines tear it, and broad molars crush it with saliva in the mouth.',
      'Swallowed food moves down the oesophagus into the churning stomach, then into the small intestine where nutrients enter the blood.',
      'The large intestine absorbs remaining water before waste leaves the body.',
      'Food chains start with green plant producers, and arrows show the flow of energy from prey to predator.'
    ],
    keyWords: ['incisors', 'oesophagus', 'small intestine', 'producer', 'energy'],
    questions: [
      qMcq('y4_dg_q01', 1, 'Which human teeth are wide and bumpy for grinding food?', ['Incisors', 'Canines', 'Molars', 'Tusks'], 2, ['Feel your back teeth.', 'Check paragraph 1.', 'Molars.'], 'Molars crush and grind.'),
      qMcq('y4_dg_q02', 1, 'Which muscular tube joins the mouth straight to the stomach?', ['Small intestine', 'Oesophagus', 'Ribcage', 'Spine'], 1, ['Check paragraph 2.', 'Starts with O.', 'Oesophagus.'], 'The oesophagus carries food down.'),
      qMcq('y4_dg_q03', 1, 'Which organ mainly absorbs dissolved nutrients into the blood?', ['Teeth', 'Small intestine', 'Lungs', 'Skull'], 1, ['Check paragraph 2.', 'Very long coiled tube.', 'Small intestine.'], 'Nutrients enter blood in the small intestine.'),
      qCloze('y4_dg_q04', 2, 'Complete the sentence:', ['The ', ' intestine absorbs leftover water from undigested food.'], ['large', 'small', 'front', 'upper'], 'large', ['Check paragraph 3.', 'Opposite of small.', 'Large.'], 'Large intestine absorbs water.'),
      qCloze('y4_dg_q05', 1, 'Complete the sentence:', ['Sharp front ', ' slice cleanly into crisp apples.'], ['incisors', 'molars', 'ribs', 'lungs'], 'incisors', ['Check opening words of paragraph 1.', 'Front cutting teeth.', 'Incisors.'], 'Incisors cut.'),
      qCopy('y4_dg_q06', 1, 'Find and copy the two words describing what food chain arrows show.', ['flow of energy'], ['Check the end of paragraph 4.', 'Look after "show the".', 'Copy "flow of energy".'], 'Arrows track the "flow of energy".'),
      qMcq('y4_dg_q07', 2, 'In "Clover → Rabbit → Fox", what is the rabbit?', ['Producer', 'Prey (and primary consumer)', 'Top predator', 'Rock'], 1, ['Rabbit eats plant and is hunted by fox.', 'Prey to the fox.', 'Prey.'], 'Rabbit is prey to fox.'),
      qMcq('y4_dg_q08', 2, 'Why do lions have large sharp canine teeth?', ['To grind leaves', 'To grip and tear meat', 'To absorb water', 'To chew seeds'], 1, ['Pointed meat-eating teeth.', 'Tear texture.', 'Grip and tear meat.'], 'Canines tear meat.'),
      qMcq('y4_dg_q09', 3, 'Fair Test: A pupil soaked eggshells (like enamel) in water, milk, cola and vinegar for 3 days. Why keep jar size & time equal?', ['To ensure a fair test measuring only liquid effect', 'To make eggs change colour', 'To cool the jars', 'To hide results'], 0, ['Think about control variables.', 'Only the liquid should vary.', 'Fair test.'], 'Same time/volume ensures fairness.'),
      qMcq('y4_dg_q10', 2, 'What happens to owls if a disease wipes out all local field mice?', ['Owl numbers drop because their food source vanished', 'Owls become plants', 'Owls double instantly', 'Grass disappears'], 0, ['Trace energy up the food chain.', 'Less prey = fewer predators.', 'Owl numbers drop.'], 'Food chains stay interconnected.'),
      qMcq('y4_dg_q11', 2, 'Where does chemical and physical digestion FIRST start?', ['Large intestine', 'Mouth (teeth + saliva)', 'Lungs', 'Heart'], 1, ['Think about chewing bread.', 'Very first step.', 'Mouth.'], 'Teeth and saliva start digestion.'),
      qMcq('y4_dg_q12', 3, 'Which arrow direction is scientifically accurate?', ['Grass → Deer → Wolf', 'Wolf → Deer → Grass', 'Deer → Grass → Wolf', 'Grass ← Wolf → Deer'], 0, ['Energy flows from food to eater.', 'Start at the producer.', 'Grass → Deer → Wolf.'], 'Arrows trace energy flow.')
    ]
  },

  // =========================================================================
  // UKS2 BRIDGE 4 — Properties & Changes of Materials (Y5)
  // =========================================================================
  {
    id: 'sci_unit_y5_materials',
    yearGroup: 'year6',
    topicId: 'sci_y5_materials',
    objectiveId: 'science.year6.bridge_materials',
    domain: 'Chemistry · Y5 Bridge',
    diagramKind: 'materials_change',
    genre: 'Y5 Bridge Science · Study Guide',
    title: 'Materials: Solutions, Separating & Reversible vs Irreversible',
    hook: 'Dissolve sea salt in warm water and it vanishes from view — yet evaporate the water away and sparkling white salt crystals reappear intact!',
    takeaways: [
      'Choose materials by hardness, transparency, solubility and thermal/electrical conductivity',
      'Separate mixtures using sieving, filtering, magnets and evaporation',
      'Dissolving/melting are reversible; burning, rusting and baking are irreversible chemical changes'
    ],
    deepDive: [
      { heading: 'Conductors & Insulators', detail: 'Metals conduct electricity and heat quickly (copper wires, saucepans). Plastics, rubber and wood act as insulators blocking heat or current safely.', example: 'A metal saucepan uses a wooden or plastic handle to protect your hand.' },
      { heading: 'Smart Separation Toolkit', detail: 'Use magnets for iron nails; sieving for stones in sand; filtering for insoluble sand in water; evaporation for dissolved salt solutions.', example: 'Salt cannot be filtered out because dissolved particles pass right through filter paper.' },
      { heading: 'Reversible vs Irreversible', detail: 'Physical changes (melting chocolate, freezing ice, dissolving sugar) can be reversed. Chemical changes (baking cake, burning wood, vinegar + bicarbonate) create NEW materials permanently.', example: 'Fizzing carbon dioxide bubbles reveal an irreversible reaction.' }
    ],
    didYouKnow: [
      'Some coastal communities purify salty seawater into drinking water using solar evaporation and condensation!',
      'Rust is an irreversible chemical reaction uniting iron, water and oxygen.'
    ],
    myths: [
      { myth: 'Sugar disappears completely when stirred into tea.', truth: 'Sugar dissolves into microscopic particles spreading evenly — taste proves it is still there!' },
      { myth: 'Filter paper can separate salt from salty water.', truth: 'Dissolved salt slips straight through filter holes; you need evaporation!' }
    ],
    miniCheck: {
      question: 'Which method separates dissolved SALT back out of clean water?',
      options: ['Magnetism', 'Evaporation', 'Sieving'],
      correctIndex: 1,
      explanation: 'Evaporating the water leaves solid salt crystals behind.'
    },
    glossary: [
      { term: 'Soluble', meaning: 'Able to dissolve completely inside a liquid such as water.', example: 'Salt and sugar are soluble.' },
      { term: 'Insoluble', meaning: 'Does not dissolve in a liquid, staying visible.', example: 'Sand and chalk are insoluble.' },
      { term: 'Conductor', meaning: 'Material allowing heat or electricity to flow through easily.', example: 'Copper wire conducts current.' },
      { term: 'Irreversible', meaning: 'Permanent change forming brand-new substances.', example: 'Baking bread or burning paper.' }
    ],
    paragraphs: [
      'Soluble solids such as salt dissolve to form a clear solution, while insoluble sand stays separate.',
      'Mixtures are separated by magnets, sieving, filtering insoluble solids, or evaporating liquids to recover dissolved solids.',
      'Melting, freezing and dissolving are reversible changes because no new material is made.',
      'Burning, rusting and baking are irreversible changes that produce brand-new materials.'
    ],
    keyWords: ['soluble', 'insoluble', 'evaporating', 'reversible', 'irreversible'],
    questions: [
      qMcq('y5_mt_q01', 1, 'Which solid is INSOLUBLE in water?', ['Table salt', 'White sugar', 'Dry sand', 'Instant coffee'], 2, ['Does it disappear when stirred?', 'Sand sinks at the bottom.', 'Dry sand.'], 'Sand does not dissolve.'),
      qMcq('y5_mt_q02', 1, 'Best method to separate iron paperclips from dry rice?', ['Use a magnet', 'Add vinegar', 'Freeze them', 'Burn the rice'], 0, ['Iron is magnetic.', 'Rice is not.', 'Magnet.'], 'Magnets pull iron cleanly.'),
      qMcq('y5_mt_q03', 2, 'Which change is REVERSIBLE?', ['Baking a sponge cake', 'Burning a matchstick', 'Melting butter in a pan', 'Iron fence rusting'], 2, ['Can you get the original back?', 'Cool melted butter.', 'Melting butter.'], 'State changes are reversible.'),
      qCloze('y5_mt_q04', 2, 'Complete the sentence:', ['Use ', ' to recover solid salt from sea water.'], ['evaporation', 'filtering', 'sieving', 'magnetism'], 'evaporation', ['Dissolved solids pass through filters.', 'Drive off the liquid.', 'Evaporation.'], 'Evaporation leaves crystals behind.'),
      qCloze('y5_mt_q05', 1, 'Complete the sentence:', ['A solid that dissolves cleanly in water is ', '.'], ['soluble', 'opaque', 'magnetic', 'elastic'], 'soluble', ['Check paragraph 1.', 'Starts with s.', 'Soluble.'], 'Soluble solids form solutions.'),
      qCopy('y5_mt_q06', 1, 'Find and copy the two words describing what irreversible changes produce.', ['brand-new materials'], ['Check the very last line.', 'Look after "produce".', 'Copy "brand-new materials".'], 'Irreversible changes create "brand-new materials".'),
      qMcq('y5_mt_q07', 2, 'Why do pan handles use wood or hard plastic instead of bare steel?', ['Wood and plastic are thermal insulators blocking heat', 'Steel melts at 20°C', 'Plastic conducts electricity', 'Wood weighs more'], 0, ['Protect hands from burns.', 'Insulator vs conductor.', 'Thermal insulators.'], 'Insulators slow heat transfer.'),
      qMcq('y5_mt_q08', 2, 'Mixing vinegar with bicarbonate of soda fizzes strongly. What proves it is irreversible?', ['A brand-new gas (CO₂) is released permanently', 'The bowl turns square', 'Salt evaporates', 'Ice freezes'], 0, ['Fizzing = new gas formed.', 'Chemical reaction sign.', 'New gas released.'], 'Gas bubbles signal chemical change.'),
      qMcq('y5_mt_q09', 3, 'Enquiry Table: 10 g sugar dissolved in 18 s at 60°C, 32 s at 40°C, 68 s at 20°C. Conclusion?', ['Cold water dissolves faster', 'Warmer water speeds up dissolving', 'Temperature has no effect', 'Sugar turns to sand'], 1, ['Compare time vs temperature.', '60°C took only 18 s!', 'Warmer water dissolves faster.'], 'Higher heat speeds particle motion.'),
      qMcq('y5_mt_q10', 3, 'In a sand + salt + water mixture, which order recovers BOTH cleanly?', ['Filter sand → evaporate water for salt', 'Evaporate first → magnet', 'Sieve water → burn salt', 'Freeze everything'], 0, ['Remove insoluble sand first.', 'Then evaporate remaining solution.', 'Filter then evaporate.'], 'Multi-step separation recovers both.'),
      qMcq('y5_mt_q11', 2, 'Which material conducts electricity best for safe circuit wiring?', ['Copper', 'Rubber', 'Dry wool', 'Cardboard'], 0, ['Metals conduct electricity.', 'Used inside UK cables.', 'Copper.'], 'Copper is a top conductor.'),
      qMcq('y5_mt_q12', 3, 'Adding a lid stops steam escaping an evaporating dish. What happens to crystal recovery speed?', ['Slows right down because vapour traps inside', 'Doubles instantaneously', 'Turns water into oil', 'Nothing changes'], 0, ['Vapour needs to escape.', 'Airflow removes gas.', 'Slows right down.'], 'Open surface speeds evaporation.')
    ]
  },

  // =========================================================================
  // UKS2 BRIDGE 5 — Earth, Space, Orbits & Moon Phases (Y5)
  // =========================================================================
  {
    id: 'sci_unit_y5_space',
    yearGroup: 'year6',
    topicId: 'sci_y5_space',
    objectiveId: 'science.year6.bridge_space',
    domain: 'Physics · Y5 Bridge',
    diagramKind: 'solar_orbit',
    genre: 'Y5 Bridge Science · Study Guide',
    title: 'Earth, Space: Day/Night Spin, Orbits & Moon Phases',
    hook: 'Even while sitting completely still at your desk, Earth spins you around at over 1,000 km/h while orbiting the Sun at 107,000 km/h!',
    takeaways: [
      'Earth spins once every 24 hours (day & night); orbits the Sun every 365¼ days (1 year)',
      'The Moon orbits Earth every ~28 days, reflecting sunlight to create phases',
      'The Sun, Earth and Moon are approximately spherical bodies'
    ],
    deepDive: [
      { heading: 'Our Solar System Order', detail: 'Eight roughly spherical planets orbit the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.', example: 'My Very Easy Method Just Speeds Up Naming!' },
      { heading: 'Spin vs Orbit', detail: 'Rotation (spinning on Earth’s tilted axis every 24 hours) makes the Sun appear to cross the sky, creating day and night. Orbiting the Sun takes 365¼ days (giving a leap day every 4 years!).', example: 'Noon shadows point shortest because the Sun sits highest in the sky.' },
      { heading: 'Moon Phases', detail: 'The Moon makes no light of its own — it reflects sunlight. As it orbits Earth roughly every 28 days, we see changing sunlit slices from New Moon to Full Moon.', example: 'Even a Crescent Moon is still a full round ball in shadow!' }
    ],
    didYouKnow: [
      'Sunlight takes roughly 8 minutes and 20 seconds to travel 150 million km from the Sun to your window!',
      'Early astronomers proved Earth is spherical by watching ships vanish hull-first over the horizon.'
    ],
    myths: [
      { myth: 'Day and night happen because the Sun travels around Earth.', truth: 'Earth spins once every 24 hours on its own axis while orbiting the Sun!' },
      { myth: 'The Moon glows with its own bright fire.', truth: 'The Moon acts like a rocky mirror reflecting sunlight toward Earth.' }
    ],
    miniCheck: {
      question: 'Why does the Sun appear to rise in the East and set in the West?',
      options: ['Earth rotates on its axis once every 24 hours', 'The Sun races behind hills at night', 'The Moon pushes it'],
      correctIndex: 0,
      explanation: 'Earth’s rotation creates the apparent movement of the Sun across our sky.'
    },
    glossary: [
      { term: 'Orbit', meaning: 'Curved path an object takes around a star or planet due to gravity.', example: 'Earth orbits the Sun annually.' },
      { term: 'Rotation', meaning: 'Spinning of a planet on its own axis.', example: 'One Earth rotation = 24 hours.' },
      { term: 'Spherical', meaning: 'Shaped roughly like a ball or globe.', example: 'Sun, Earth and Moon are spherical.' },
      { term: 'Leap Year', meaning: 'Every 4th year adds Feb 29th to catch up four ¼ days.', example: '365¼ × 4 = 1 extra day.' }
    ],
    paragraphs: [
      'Eight approximately spherical planets orbit the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.',
      'Earth rotates once on its axis every 24 hours, causing day and night as different sides face the Sun.',
      'Earth takes 365¼ days to orbit the Sun once, which is why we add a leap day every four years.',
      'The Moon reflects sunlight while orbiting Earth roughly every 28 days, producing changing Moon phases.'
    ],
    keyWords: ['spherical', 'rotates', '24 hours', '365¼ days', '28 days'],
    questions: [
      qMcq('y5_sp_q01', 1, 'How long does ONE full rotation of Earth on its axis take?', ['24 hours', '28 days', '12 hours', '365 days'], 0, ['Creates day and night.', 'One full day.', '24 hours.'], 'Rotation takes 24 hours.'),
      qMcq('y5_sp_q02', 1, 'How long does Earth take to orbit the Sun once?', ['24 hours', '28 days', '365¼ days', '100 days'], 2, ['Creates a year.', 'Check paragraph 3.', '365¼ days.'], 'Orbit takes 1 year (365¼ days).'),
      qMcq('y5_sp_q03', 1, 'Roughly how long does the Moon take to orbit Earth?', ['24 hours', '28 days', '365 days', '7 days'], 1, ['About one month.', 'Check paragraph 4.', '28 days.'], 'Lunar orbit ≈ 28 days.'),
      qCloze('y5_sp_q04', 1, 'Complete the sentence:', ['The Sun, Earth and Moon are all approximately ', ' in shape.'], ['spherical', 'flat', 'cubic', 'triangular'], 'spherical', ['Like a ball.', 'Check paragraph 1.', 'Spherical.'], 'Gravity pulls large bodies into spheres.'),
      qCloze('y5_sp_q05', 2, 'Complete the sentence:', ['The Moon shines because it ', ' sunlight toward Earth.'], ['reflects', 'burns', 'creates', 'absorbs'], 'reflects', ['Not a light source!', 'Acts like a mirror.', 'Reflects.'], 'Moon reflects sunlight.'),
      qCopy('y5_sp_q06', 1, 'Find and copy the two words explaining why we add a day every four years.', ['leap day'], ['Check the end of paragraph 3.', 'Look after "add a".', 'Copy "leap day".'], 'Four ¼ days make a "leap day".'),
      qMcq('y5_sp_q07', 2, 'Which planet sits FOURTH from the Sun?', ['Venus', 'Earth', 'Mars', 'Jupiter'], 2, ['Mercury, Venus, Earth…', 'The Red Planet.', 'Mars.'], 'Order: Me, V, E, Mars.'),
      qMcq('y5_sp_q08', 2, 'Why is it daytime in London while night-time in Sydney?', ['Only the half of Earth facing the Sun is lit', 'Sydney has no Sun', 'Australia lies on the Moon', 'Clouds hide Australia daily'], 0, ['Think about spinning a globe beside a torch.', 'Half lit, half dark.', 'Only the Sun-facing side is lit.'], 'Spherical spin causes time zones.'),
      qMcq('y5_sp_q09', 3, 'Shadow Enquiry: Shadow length was 180 cm at 9 a.m., 75 cm at noon, 175 cm at 3 p.m. Why shortest at noon?', ['Sun sits highest in the sky at noon', 'Sun gets smaller at noon', 'Pole shrinks at noon', 'Earth stops spinning'], 0, ['High torch → short shadow.', 'Sun peaks around midday.', 'Highest in the sky.'], 'Higher angle shortens shadows.'),
      qMcq('y5_sp_q10', 2, 'What shape appears during a New Moon?', ['Nearly dark from Earth because the sunlit side faces away', 'Brightest full circle', 'Square shadow', 'Green crescent'], 0, ['Moon lies between Earth and Sun.', 'Lit side points away.', 'Nearly dark.'], 'Sunlit side faces away from Earth.'),
      qMcq('y5_sp_q11', 2, 'Which astronomer model correctly placed the Sun near the centre (heliocentric)?', ['Copernicus & Galileo’s Sun-centred model', 'Flat-disc model', 'Earth-centred ancient model', 'Moon-centred model'], 0, ['Helio = Sun.', 'Modern astronomy.', 'Sun-centred model.'], 'Heliocentric replaced geocentric.'),
      qMcq('y5_sp_q12', 3, 'Which force keeps every planet neatly in orbit around the Sun?', ['Magnetism', 'Gravity', 'Friction', 'Upthrust'], 1, ['Pulls masses together.', 'Same force pulling apples down.', 'Gravity.'], 'Gravitational pull curves orbits.')
    ]
  },

  // =========================================================================
  // UKS2 BRIDGE 6 — Forces, Air/Water Resistance & Simple Machines (Y5)
  // =========================================================================
  {
    id: 'sci_unit_y5_forces_machines',
    yearGroup: 'year6',
    topicId: 'sci_y5_forces_machines',
    objectiveId: 'science.year6.bridge_forces_machines',
    domain: 'Physics · Y5 Bridge',
    diagramKind: 'lever_pulley',
    genre: 'Y5 Bridge Science · Study Guide',
    title: 'Forces: Gravity, Drag, Friction & Levers/Pulleys/Gears',
    hook: 'A single sailor can hoist a heavy anchor or lift a massive oak beam using clever levers, pulleys and gears that trade distance for extra force!',
    takeaways: [
      'Gravity pulls unsupported objects towards Earth; balanced forces mean no speed change',
      'Air resistance, water resistance and friction oppose movement (streamlining reduces drag)',
      'Levers, pulleys and gears allow a smaller effort force to have a greater effect'
    ],
    deepDive: [
      { heading: 'Balanced vs Unbalanced Forces', detail: 'When two opposite forces match exactly (e.g. gravity down = table push up), an object stays still or keeps steady speed. Unbalanced forces accelerate or slow it down.', example: 'A cyclist speeds up while pedalling force exceeds air resistance + friction.' },
      { heading: 'Friction & Drag', detail: 'Air resistance slows wide parachutes safely. Water resistance slows swimming shapes unless streamlined like dolphins or Olympic kayaks.', example: 'Bicycle brakes use high friction pads against rims to stop cleanly.' },
      { heading: 'Simple Mechanisms', detail: 'Levers pivot around a fulcrum to lift loads easily; pulleys redirect pulls and reduce effort; interlocking gears multiply speed or turning force.', example: 'Low bicycle gears make climbing steep hills feel far lighter!' }
    ],
    didYouKnow: [
      'Galileo showed heavy and light balls drop together when air resistance is tiny — proven live on the airless Moon in 1971!',
      'Fish and racing submarines copy teardrop streamlining to slice cleanly through drag.'
    ],
    myths: [
      { myth: 'Heavier objects always hit the ground much faster in a vacuum.', truth: 'Only air resistance slows flat feathers — in a vacuum, feather and hammer hit together!' },
      { myth: 'Friction is always bad.', truth: 'Without friction, shoes would slip, nails wouldn’t grip wood, and car brakes could never stop!' }
    ],
    miniCheck: {
      question: 'Which parachute falls MOST slowly in a fair drop test?',
      options: ['Widest canopy catching the most air resistance', 'Tightly rolled paper ball', 'Smallest canopy'],
      correctIndex: 0,
      explanation: 'A wider canopy collides with more air particles, creating stronger upward drag.'
    },
    glossary: [
      { term: 'Gravity', meaning: 'Pulling force attracting objects toward the centre of Earth.', example: 'Measured in newtons (N).' },
      { term: 'Air Resistance', meaning: 'Drag force caused by air particles pushing against moving objects.', example: 'Slows open parachutes.' },
      { term: 'Fulcrum', meaning: 'Fixed pivot point on which a lever turns.', example: 'Centre hinge of a seesaw.' },
      { term: 'Gears', meaning: 'Toothed wheels locking together to change speed or turning force.', example: 'Low gear helps climb hills.' }
    ],
    paragraphs: [
      'Gravity pulls unsupported objects downward towards Earth, measured in newtons (N) using a forcemeter.',
      'Friction, air resistance and water resistance act against movement; streamlined shapes reduce drag.',
      'When forces are balanced, speed stays constant; unbalanced forces cause objects to speed up or slow down.',
      'Levers (with a fulcrum), pulleys and toothed gears allow a smaller effort force to lift or turn heavier loads.'
    ],
    keyWords: ['newtons', 'streamlined', 'balanced', 'fulcrum', 'smaller effort'],
    questions: [
      qMcq('y5_fm_q01', 1, 'What unit measures force on a school forcemeter?', ['Grams (g)', 'Newtons (N)', 'Centimetres (cm)', 'Litres (l)'], 1, ['Named after Isaac ___.', 'Check paragraph 1.', 'Newtons (N).'], 'Force is measured in newtons.'),
      qMcq('y5_fm_q02', 1, 'Which shape falls fastest through thick water?', ['Wide flat disc', 'Streamlined pointed bullet shape', 'Open bowl', 'Parachute'], 1, ['Less water resistance.', 'Like a shark.', 'Streamlined pointed shape.'], 'Streamlining minimises drag.'),
      qMcq('y5_fm_q03', 2, 'When opposing forces on a moving bike are BALANCED, what happens?', ['Bike stops instantly', 'Bike keeps steady speed', 'Bike flies upward', 'Bike doubles speed'], 1, ['Check paragraph 3.', 'No net force to accelerate.', 'Keeps steady speed.'], 'Balanced forces keep velocity steady.'),
      qCloze('y5_fm_q04', 1, 'Complete the sentence:', ['A lever turns around a fixed pivot called a ', '.'], ['fulcrum', 'pulley', 'gear', 'magnet'], 'fulcrum', ['Centre of a seesaw.', 'Check paragraph 4.', 'Fulcrum.'], 'The pivot point is the fulcrum.'),
      qCloze('y5_fm_q05', 2, 'Complete the sentence:', ['Simple machines let a ', ' effort move a heavy load.'], ['smaller', 'heavier', 'magnetic', 'faster'], 'smaller', ['Why use a lever or pulley?', 'Check paragraph 4.', 'Smaller.'], 'Machines multiply mechanical advantage.'),
      qCopy('y5_fm_q06', 1, 'Find and copy the two words describing shapes that reduce drag.', ['streamlined shapes'], ['Check paragraph 2.', 'Look right before "reduce drag".', 'Copy "streamlined shapes".'], 'Paragraph 2 names "streamlined shapes".'),
      qMcq('y5_fm_q07', 2, 'Which force slows an open parachute safely?', ['Air resistance (drag)', 'Magnetism', 'Electricity', 'Refraction'], 0, ['Canopy traps rising air.', 'Opposes gravity.', 'Air resistance.'], 'Air resistance pushes upward.'),
      qMcq('y5_fm_q08', 2, 'Where is HIGH friction genuinely useful?', ['Ice skates gliding', 'Water slide', 'Bicycle brake pads & shoe soles', 'Door hinges'], 2, ['Prevents slipping & stops bikes.', 'Safe grip.', 'Brakes and shoe soles.'], 'Grip relies on friction.'),
      qMcq('y5_fm_q09', 3, 'Parachute Data: 10×10 cm dropped in 1.2 s; 20×20 cm in 2.6 s; 30×30 cm in 4.1 s. What variable is controlled?', ['Canopy area', 'Fall time', 'Mass of modelling clay load & drop height', 'Nothing'], 2, ['Area changes; time is measured.', 'Keep drop fair.', 'Mass & drop height.'], 'Same mass/height keeps test fair.'),
      qMcq('y5_fm_q10', 3, 'In a two-gear pair, if the big gear turns clockwise, which way does the meshing small gear turn?', ['Clockwise', 'Anticlockwise (opposite direction)', 'Upward', 'It stays frozen'], 1, ['Teeth push down on one side.', 'Opposite spin.', 'Anticlockwise.'], 'Meshed gears reverse direction.'),
      qMcq('y5_fm_q11', 2, 'Which upward force helps a wooden boat float in water?', ['Upthrust', 'Friction', 'Static charge', 'Sound'], 0, ['Water pushes upward against gravity.', 'Opposite weight.', 'Upthrust.'], 'Upthrust balances boat weight.'),
      qMcq('y5_fm_q12', 3, 'On the airless Moon, a hammer and a feather dropped from the same height…', ['Hit the ground together', 'Feather floats forever', 'Hammer falls 10× faster', 'Both rise upward'], 0, ['No air resistance on the Moon.', 'Only gravity acts.', 'Hit together.'], 'Gravity accelerates equally without drag.')
    ]
  }
];
