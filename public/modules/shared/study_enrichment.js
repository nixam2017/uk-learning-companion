/**
 * Sprint 12 — Foundation Subject Enrichment Bank (`+4` to `+6` mastery / enquiry / timeline /
 * TAF-checklist / debugging questions per existing Study Unit across Science, History,
 * Geography, Computing & English Writing).
 * Attached transparently inside `createStudyModule` (`study_engine.js`).
 */

function rotateMcq(id, tier, promptText, rawOpts, ansIdx, hints, explanation, seed) {
  const shift = seed % rawOpts.length;
  const rotated = rawOpts.slice(shift).concat(rawOpts.slice(0, shift));
  let answer = 'A';
  const options = rotated.map((label, i) => {
    const optId = String.fromCharCode(65 + i);
    if ((i + shift) % rawOpts.length === ansIdx) answer = optId;
    return { id: optId, label };
  });
  return {
    id,
    tier,
    interactionMode: 'mcq',
    promptText,
    payload: { options, answer },
    hints,
    explanation
  };
}

const ENRICHMENT_MAP = {
  // ---- SCIENCE (Working Scientifically: fair tests, variables, data trends) ----
  sci_unit_y3_plants: [
    ['Fair Test: Three cress pots receive sun, water and soil, except Pot C stays in a dark cupboard. What is the variable changed?', ['Light availability', 'Pot colour', 'Seed species', 'Room noise'], 0, 'Only darkness changes.', 'Independent variable = light.'],
    ['Data Trend: Celery in red water showed dye 2 cm high after 1 hr, 5 cm after 3 hrs, 9 cm after 6 hrs. What does this prove?', ['Xylem tubes pull water steadily upward over time', 'Leaves push dye down', 'Dye freezes inside stems', 'Roots turn blue'], 0, 'Steady upward climb.', 'Measures capillary/xylem transport.'],
    ['Why should scientists keep pot size and water amount equal when comparing fertilisers?', ['So results show only the effect of the fertiliser (fair test)', 'To save labels', 'To make plants shorter', 'Because seeds hate rulers'], 0, 'Control variables prevent bias.', 'Fair test controls other factors.'],
    ['Which seed shape travels FARTHEST by wind dispersal?', ['Lightweight feathery parachute (like dandelion)', 'Heavy smooth marble', 'Sticky heavy acorn', 'Hard round pebble'], 0, 'Large air catch, tiny mass.', 'Wind carries light parachutes.']
  ],
  sci_unit_y3_animals: [
    ['Why do scientists classify crabs and insects as invertebrates?', ['They lack an internal backbone', 'They have four legs', 'They live underground', 'They eat grass'], 0, 'Check vertebrate definition.', 'Invertebrates have no internal spine.'],
    ['When you straighten your arm back down, what do your paired triceps and biceps do?', ['Triceps contract to pull; biceps relax', 'Both push outward', 'Both vanish', 'Biceps contract harder'], 0, 'Antagonistic pair rule.', 'Muscles only pull by contracting.'],
    ['Which food group supplies the MAIN fuel for running and energy?', ['Carbohydrates (e.g. oats, potatoes, pasta)', 'Water alone', 'Vitamins only', 'Pure salt'], 0, 'Think energy fuel.', 'Carbohydrates release steady energy.'],
    ['Which part of the human skeleton directly shields the heart and lungs?', ['Ribcage', 'Jawbone', 'Kneecap', 'Finger phalanges'], 0, 'Cage around chest.', 'Ribs protect heart & lungs.']
  ],
  sci_unit_y3_rocks: [
    ['Fair Test: A pupil pours 20 ml of water onto chalk, granite and sandstone. What shows a rock is permeable?', ['Water soaks through or drips out below', 'Water bounces off cleanly', 'The rock sparkles', 'The rock turns red'], 0, 'Permeable = lets water pass.', 'Sandstone/chalk often absorb water.'],
    ['Which rock family forms when tiny grains settle and press together over millions of years?', ['Sedimentary rock', 'Igneous magma', 'Plastic sheet', 'Pure metal'], 0, 'Layers = sedimentary.', 'Fossils form inside sedimentary rock.'],
    ['Why are fossils almost NEVER discovered inside hot cooled igneous rock like granite?', ['Molten magma destroys delicate bones and shells', 'Granite is made of wood', 'Magma grows underwater only', 'Fossils avoid hard rock'], 0, 'Extreme heat melts remains.', 'Sedimentary mud preserves fossils gently.'],
    ['Order soil layers from TOP surface down toward deep bedrock:', ['Humus/topsoil → subsoil → broken rock → solid bedrock', 'Bedrock → clouds → humus', 'Subsoil → sky → bedrock', 'Topsoil → bedrock → subsoil'], 0, 'Organic layer sits on top.', 'Topsoil holds leaf humus & roots.']
  ],
  sci_unit_y3_light: [
    ['Data Enquiry: Torch distance vs shadow height: 10 cm → 24 cm; 20 cm → 14 cm; 30 cm → 9 cm. Pattern?', ['Closer torch creates a larger shadow', 'Closer torch makes shadows vanish', 'Distance has no effect', 'Shadows stay 10 cm'], 0, '10 cm gave 24 cm.', 'Closer blocks a wider ray angle.'],
    ['Which material is OPAQUE and casts the sharpest dark shadow?', ['Thick wooden board', 'Clear window glass', 'Thin tracing paper', 'Clean water'], 0, 'Blocks all light.', 'Opaque objects create dark shadows.'],
    ['Why is the Moon NOT classified as a light source?', ['It only reflects sunlight towards Earth', 'It glows with gas fires', 'It sits below clouds', 'It is made of glass'], 0, 'Source vs reflector.', 'Moonlight is reflected sunlight.'],
    ['Which safe rule protects eyes during bright sunny days?', ['Never stare directly at the Sun; wear UV-protective sunglasses', 'Look at the Sun through a magnifying glass', 'Shine torches straight into eyes', 'Read in total darkness'], 0, 'Protect sensitive retinas.', 'UV light damages eyes permanently.']
  ],
  sci_unit_y3_forces: [
    ['Ramp Enquiry: Toy car rolled 45 cm on carpet, 90 cm on wood, 145 cm on smooth tile. Which surface had HIGHEST friction?', ['Carpet', 'Smooth tile', 'Wood', 'All equal'], 0, 'Shortest distance = most grip.', 'Carpet resisted motion most.'],
    ['Which pair of magnetic poles pushes APART (repels)?', ['North facing North (like poles)', 'North facing South', 'Magnet facing iron nail', 'Magnet facing steel pin'], 0, 'Like poles repel.', 'N–N and S–S repel each other.'],
    ['Why is magnetism called a NON-CONTACT force?', ['It pushes or pulls across a gap without touching', 'It only works underwater', 'It needs tape', 'It weighs zero'], 0, 'Magnetic fields act at a distance.', 'No physical touch required.'],
    ['Which everyday metal is NOT magnetic?', ['Aluminium drinks can', 'Iron nail', 'Steel paperclip', 'Nickel coin'], 0, 'Only iron, nickel, cobalt (+ steel).', 'Aluminium is non-magnetic.']
  ],
  sci_unit_y6_classification: [
    ['Which vertebrate group has damp permeable skin, lays jelly-like eggs in water, and breathes with gills then lungs?', ['Amphibians', 'Reptiles', 'Mammals', 'Birds'], 0, 'Frogs and newts!', 'Amphibians live water-and-land cycles.'],
    ['Which example shows a HELPFUL microorganism?', ['Yeast making bread dough rise', 'Mould spoiling fresh strawberries', 'Viruses causing flu', 'Bacteria rotting milk'], 0, 'Baking helper!', 'Yeast releases CO₂ bubbles to raise bread.'],
    ['In a branching classification key, what makes the BEST yes/no question?', ['An observable physical feature (e.g. “Does it have feathers?”)', '“Is it cute?”', '“Does it like Tuesday?”', '“Is it big?”'], 0, 'Objective & observable.', 'Avoid opinion-based clues.'],
    ['Why do scientists divide living things into kingdoms like Linnaeus did?', ['To identify, compare and share discoveries accurately worldwide', 'To make shorter spells', 'To hide species', 'To rename colours'], 0, 'Shared taxonomy.', 'Standard naming prevents confusion.']
  ],
  sci_unit_y6_circulation: [
    ['Pulse Enquiry: Rest = 72 bpm, brisk walk = 96 bpm, sprint = 144 bpm. Why does heart rate double during sprinting?', ['Muscles demand more oxygen and glucose faster', 'Heart gets sleepy', 'Blood stops flowing', 'Lungs shrink'], 0, 'Active muscles burn energy.', 'Faster beat speeds oxygen delivery.'],
    ['Which blood vessel carries blood AWAY from the heart at high pressure?', ['Arteries', 'Veins', 'Capillaries', 'Nerves'], 0, 'A = Away.', 'Arteries carry oxygenated blood outward.'],
    ['Which microscopic vessels exchange oxygen and nutrients directly into body cells?', ['Capillaries', 'Ribs', 'Cartilage', 'Tendons'], 0, 'One-cell-thick walls.', 'Capillaries bridge arteries and veins.'],
    ['Which daily habit best supports a healthy human circulatory system?', ['Regular aerobic exercise, balanced diet and staying smoke-free', 'Sitting all day eating crisps', 'Skipping water completely', 'Avoiding sleep'], 0, 'Heart is a muscle!', 'Fitness strengthens heart muscle.']
  ],
  sci_unit_y6_evolution: [
    ['Why do identical-species rabbits in snowy habitats tend to evolve paler coats over many generations?', ['Paler rabbits camouflage better, survive longer and pass genes to offspring', 'They paint their fur white', 'Snow washes fur pale instantly', 'Cold creates wings'], 0, 'Natural selection.', 'Advantageous inherited traits spread over time.'],
    ['Which trait is ACQUIRED (NOT inherited from biological parents)?', ['A healed scar on a knee', 'Natural brown eye colour', 'Attached earlobes', 'Dimples'], 0, 'Happens during life.', 'Acquired traits aren’t passed via DNA.'],
    ['Why did Darwin notice different finch beak shapes across the Galápagos islands?', ['Each beak adapted over time to suit local food (seeds vs insects)', 'Birds swapped beaks daily', 'Rain bent them overnight', 'Every island grew identical food'], 0, 'Adaptation to niche.', 'Form fits food source.'],
    ['What direct evidence do deep sedimentary rock fossils provide?', ['How ancient organisms changed and adapted over millions of years', 'Tomorrow’s forecast', 'Exact sound of dinosaurs', 'Modern plastic brands'], 0, 'Fossil record timeline.', 'Shows progressive evolutionary change.']
  ],
  sci_unit_y6_light_enquiry: [
    ['How do we accurately draw light rays on a scientific diagram?', ['Straight ruled lines with arrowheads pointing FROM source TO eye', 'Curved wavy ribbons', 'Arrows pointing out of eyes', 'Blank dotted guesses'], 0, 'Light travels straight from source.', 'Arrows trace energy path.'],
    ['In a periscope, two mirrors sit tilted at what angle to bend light cleanly around a wall?', ['45°', '15°', '90°', '180°'], 0, 'Half of a right angle.', '45° reflects rays by 90°.'],
    ['Why do we see a spoon appear bent inside a clear glass of water?', ['Refraction — light bends slightly as speed changes entering water', 'The spoon melts', 'Glass creates magnets', 'Gravity flips metal'], 0, 'Light speed shifts in water.', 'Refraction shifts apparent position.'],
    ['In a fair test testing shadow width, why repeat measurements three times?', ['To spot mistakes/anomalies and calculate a reliable mean', 'To waste paper', 'To make shadows wider', 'To skip variables'], 0, 'Reliability check.', 'Repeats reduce random error.']
  ],
  sci_unit_y6_circuits: [
    ['What happens to bulb brightness in a simple series loop if you add a SECOND 1.5 V cell?', ['Bulbs shine brighter (higher voltage pushes more current)', 'Bulbs go darker', 'Switch disappears', 'Circuit turns off'], 0, 'More voltage = brighter.', 'More energy per charge.'],
    ['What happens if you add a SECOND identical bulb into a single series loop with one cell?', ['Both bulbs share the voltage and glow dimmer', 'Both shine twice as bright', 'Only one lights', 'Wires melt'], 0, 'Shared voltage.', 'Series bulbs divide total voltage.'],
    ['Which symbol shows an OPEN switch breaking the circuit?', ['Two dots with a tilted gap line', 'Circle with an X', 'Long & short parallel bars', 'Letter M in a circle'], 0, 'Gap stops current.', 'Open = incomplete loop.'],
    ['Why must every circuit diagram be drawn using straight ruled lines and standard symbols?', ['So engineers worldwide can read it clearly without guessing pictures', 'To look colourful', 'To waste rulers', 'Because curves break bulbs'], 0, 'Universal standard.', 'Standard symbols ensure clarity.']
  ],

  // ---- HISTORY (Timeline ordering, primary/secondary sources, chronology) ----
  hist_unit_y3_prehistory: [
    ['Timeline Order: Place Britain’s prehistoric ages earliest to latest:', ['Stone Age → Bronze Age → Iron Age', 'Iron Age → Stone Age → Bronze Age', 'Bronze Age → Iron Age → Stone Age', 'Roman Age → Stone Age → Iron Age'], 0, 'Material tech progressed step by step.', 'Stone → Bronze → Iron.'],
    ['Why is Skara Brae in Orkney a prized PRIMARY source for archaeologists?', ['It preserves real Neolithic stone furniture from ~3000 BCE', 'It was written by Romans', 'It is a modern cartoon', 'It was built in 1945'], 0, 'Made at the time.', 'Real remains = primary source.'],
    ['What major shift happened between the Palaeolithic (Old) and Neolithic (New) Stone Age?', ['Humans began farming crops and settling in villages', 'People invented aeroplanes', 'Cities switched to electricity', 'Castles replaced huts'], 0, 'Hunter-gatherers → farmers.', 'Farming enabled permanent villages.'],
    ['Why did Iron Age tribes build hillforts like Maiden Castle?', ['High ditches and ramparts protected communities from rival raids', 'To catch rain clouds', 'To dock Viking ships', 'To launch rockets'], 0, 'Defensive high ground.', 'Earthworks aided defence.']
  ],
  hist_unit_y3_romans: [
    ['Timeline Check: In what year did Emperor Claudius successfully invade Britain?', ['AD 43', '1066', '1939', 'AD 878'], 0, 'Mid-first century AD.', 'Claudius conquered Britain in AD 43.'],
    ['Why did Roman engineers build arrow-straight stone roads across Britain?', ['To march legions and move trade supplies rapidly', 'To decorate meadows', 'To race bicycles', 'To hide ditches'], 0, 'Speed and drainage.', 'Straight routes linked forts & towns.'],
    ['Who led the Iceni rebellion against Roman rule around AD 60?', ['Boudica', 'Alfred the Great', 'Julius Caesar', 'Florence Nightingale'], 0, 'Queen of the Iceni.', 'Boudica revolted against harsh tax & land seizure.'],
    ['Primary vs Secondary: A real Roman silver coin dug up in Bath is a…', ['Primary source (created in Roman times)', 'Secondary textbook summary', 'Modern film prop', 'Blog post'], 0, 'Artefact from the era.', 'Direct evidence from AD 43–410.']
  ],
  hist_unit_y3_saxons_vikings: [
    ['Timeline Order: Which group settled Britain FIRST after the Romans departed (~AD 410)?', ['Anglo-Saxons before Vikings (~AD 793 Lindisfarne raid)', 'Vikings before Romans', 'Normans before Saxons', 'Tudors before Vikings'], 0, 'Saxons arrived ~AD 450.', 'Saxons preceded Viking raids.'],
    ['What agreement did King Alfred of Wessex strike with Viking leader Guthrum?', ['Danelaw — dividing England to pause fighting', 'Magna Carta', 'Treaty of Rome', 'NHS Act'], 0, 'Peace boundary line.', 'Danelaw set Viking-governed north/east.'],
    ['Place-name clue: Villages ending in “-by” or “-thorpe” (e.g. Whitby) usually show…', ['Viking (Norse) settlement origins', 'Roman bathhouses', 'Egyptian pyramids', 'Modern airports'], 0, 'Norse "-by" = farm/village.', 'Linguistic history clue.'],
    ['Why did Sutton Hoo ship burial rewrite how historians view Anglo-Saxons?', ['Its exquisite gold helmet proved they were skilled craftsmen, not “unrefined”', 'It contained aeroplanes', 'It proved Romans stayed until 1900', 'It held only plastic'], 0, 'Primary burial treasure.', 'Wealth & artistry astonished experts.']
  ],
  hist_unit_y6_greece: [
    ['How did Athenian democracy DIFFER from modern UK democracy?', ['Citizens voted directly in the Assembly, though women & enslaved people were excluded', 'Everyone aged 5 voted online', 'Only kings made laws', 'Parliament met in London'], 0, 'Direct vs representative.', 'Crucial historical nuance!'],
    ['Which enduring global sporting festival began in Ancient Greece around 776 BCE?', ['The Olympic Games', 'The World Cup', 'Wimbledon', 'Tour de France'], 0, 'Honouring Zeus at Olympia.', 'Ancient Olympics united city-states.'],
    ['Compare Athens and Sparta: Which city-state focused most heavily on military training?', ['Sparta', 'Athens', 'Crete', 'Troy'], 0, 'Warrior society.', 'Athens prized arts/philosophy; Sparta prized army.'],
    ['Which Greek thinker pioneered questioning ideas and inspired Plato & Aristotle?', ['Socrates', 'Julius Caesar', 'King Alfred', 'Charles Darwin'], 0, 'Philosophical lineage.', 'Socrates → Plato → Aristotle.']
  ],
  hist_unit_y6_ancient_worlds: [
    ['Which huge geographical feature made farming possible across Ancient Egypt?', ['Annual fertile floods of the River Nile', 'Snow on the Alps', 'Atlantic tide waves', 'Amazon rain'], 0, 'Black silt soil.', 'Without the Nile, desert ruled.'],
    ['Timeline Check: Roughly when did the Maya civilisation reach its Classic peak?', ['AD 250–900 (overlapping Anglo-Saxon England!)', '1939–1945', '5000 BCE only', '1850 AD'], 0, 'Parallel world history.', 'Compare Maya ~AD 900 with Alfred!'],
    ['What writing system did the Ancient Egyptians carve onto temple walls?', ['Hieroglyphs', 'Binary code', 'Latin alphabet', 'Morse code'], 0, 'Picture-sound symbols.', 'Deciphered using the Rosetta Stone.'],
    ['Which advanced maths skill did Maya astronomers master independently?', ['A place-value system including a symbol for zero', 'Algebra graphs', 'Decimals in pounds', 'Binary pixels'], 0, 'Shell symbol for 0.', 'Base-20 calendar & zero.']
  ],
  hist_unit_y6_ww2_britain: [
    ['Timeline Order: Place these WWII Home Front events in order:', ['Evacuation (Sept 1939) → Battle of Britain (Summer 1940) → VE Day (May 1945)', 'VE Day → Evacuation → Blitz', 'Blitz → 1939 start → D-Day', '1945 → 1940 → 1939'], 0, 'Start → 1940 skies → Victory.', 'Check key dates.'],
    ['Why did the UK introduce food rationing and “Dig for Victory”?', ['U-boat blockades cut imported food ships dramatically', 'To export more sweets', 'Because soil froze', 'No shops existed'], 0, 'Island supply challenge.', 'Fair shares kept everyone fed.'],
    ['Source Evaluation: Why might a wartime government poster feel biased (propaganda)?', ['It aimed to boost morale and encourage action rather than show failures', 'Posters always list exact casualties', 'It was painted 100 years later', 'It used blank paper'], 0, 'Purpose shapes source.', 'Always ask WHO made it and WHY.'],
    ['What crucial role did the Blitz air-raid shelters (Anderson/Morrison) serve?', ['Shielding civilians from falling bombs and shattered glass', 'Growing potatoes', 'Storing aeroplanes', 'Printing maps'], 0, 'Civilian protection.', 'Saved thousands of lives.']
  ],

  // ---- GEOGRAPHY (UK/Global skills, trade, OS grids, compass) ----
  geo_unit_y3_uk: [
    ['Which four nations make up the United Kingdom?', ['England, Scotland, Wales and Northern Ireland', 'England, Ireland, France and Wales', 'Scotland, Iceland, Wales and Kent', 'Britain, Spain, Wales and Ulster'], 0, 'Note Northern Ireland!', 'Republic of Ireland is separate.'],
    ['Which river is the longest in the UK?', ['River Severn', 'River Thames', 'River Nile', 'River Amazon'], 0, 'Flows Wales → England.', 'Severn ≈ 354 km.'],
    ['Compass Check: Travelling from London directly to Edinburgh, which direction do you head?', ['North', 'South', 'East', 'West'], 0, 'Scotland lies above England.', 'Northward.'],
    ['Human vs Physical feature: Which example is a PHYSICAL geographical feature?', ['Ben Nevis mountain peak', 'Tower Bridge', 'Motorway M1', 'Railway station'], 0, 'Natural landform.', 'Not human-built.']
  ],
  geo_unit_y3_water_rivers: [
    ['Which upper-course river feature occurs where water drops over hard rock onto softer rock?', ['Waterfall', 'Estuary', 'Delta', 'Ox-bow lake'], 0, 'Vertical plunge.', 'Soft rock erodes faster underneath.'],
    ['What creates looping river bends called MEANDERS in the middle course?', ['Erosion on the outer bend and deposition on the inner bend', 'Earthquakes only', 'Fish swimming in circles', 'Tidal icebergs'], 0, 'Faster outer curve.', 'Erosion + deposition reshape bends.'],
    ['Where does a river meet the salty sea, widening into tidal mudflats?', ['Mouth / Estuary', 'Source', 'Spring', 'Tributary peak'], 0, 'Final stage.', 'Estuaries support rich birdlife.'],
    ['Why does rain often fall heavier on the western Pennines than eastern Yorkshire?', ['Moist Atlantic air rises over hills, cools and condenses (relief rain)', 'Western trees hold clouds', 'East sits at the Equator', 'Puddles vanish east'], 0, 'Rain-shadow effect.', 'Rising air cools & rains.']
  ],
  geo_unit_y3_volcanoes: [
    ['Where do MOST active volcanoes and earthquakes cluster globally?', ['Along tectonic plate boundaries (e.g. Pacific Ring of Fire)', 'Dead centres of oceans only', 'North Pole ice caps', 'Inside flat British fields'], 0, 'Where plates grind.', 'Plate edges drive magma & quakes.'],
    ['Name Earth’s four major internal layers from outside to centre:', ['Crust → Mantle → Outer Core → Inner Core', 'Core → Crust → Sky → Mantle', 'Mantle → Crust → Core → Lava', 'Soil → Sand → Sky → Rock'], 0, 'Like a peach.', 'Crust sits thinnest outside.'],
    ['What scale measures earthquake strength scientifically?', ['Richter / Moment Magnitude scale', 'Thermometer (°C)', 'Ruler (cm)', 'Beaufort wind scale'], 0, 'Seismograph readings.', 'Measures released shaking energy.'],
    ['Why do some farmers still live near fertile volcanic slopes despite eruption risk?', ['Volcanic ash minerals create richly fertile farmland', 'Lava warms houses safely', 'Clouds disappear', 'Water flows uphill'], 0, 'Economic pull factor.', 'Ash nourishes crops like grapes/olives.']
  ],
  geo_unit_y6_latitude_time: [
    ['Which imaginary line at 0° longitude sets Greenwich Mean Time (GMT)?', ['The Prime Meridian', 'The Equator', 'Tropic of Cancer', 'Arctic Circle'], 0, 'Runs through Greenwich, London.', '0° longitude.'],
    ['If it is 12:00 noon in London (GMT), roughly what time is it in New York (5 hrs behind)?', ['07:00 a.m.', '17:00 p.m.', '22:00 p.m.', '02:00 a.m.'], 0, 'West = earlier.', 'Subtract 5 hours.'],
    ['Why do lands near the Equator stay hot all year round?', ['Sunlight strikes directly overhead with minimal spread', 'Equator sits closer to Mars', 'Oceans vanish', 'It never rains'], 0, 'Concentrated solar angle.', 'Direct rays heat strongly.'],
    ['Which Tropic runs north of the Equator at ~23.5° N?', ['Tropic of Cancer', 'Tropic of Capricorn', 'Antarctic Circle', 'Prime Meridian'], 0, 'Cancer = North.', 'Capricorn lies 23.5° South.']
  ],
  geo_unit_y6_biomes_trade: [
    ['Why do Fairtrade bananas display the Fairtrade Mark?', ['Growers earned a guaranteed minimum price plus a community premium', 'They grow without sunlight', 'They ship free by air', 'They contain no sugar'], 0, 'Protects small farmers.', 'Premium funds schools & clean water.'],
    ['Which biome sits near the poles with frozen subsoil (permafrost) and tiny low plants?', ['Tundra', 'Tropical rainforest', 'Hot desert', 'Savannah'], 0, 'Treeless frozen belt.', 'Low temperatures limit trees.'],
    ['Why does the Amazon rainforest lose species rapidly during deforestation?', ['Dense canopy habitats vanish when trees are cleared for cattle/logging', 'It receives no rain', 'It sits in Europe', 'Rivers turn cold'], 0, 'Habitat loss.', 'Biodiversity depends on canopy layers.'],
    ['Which chain correctly distinguishes raw commodity vs manufactured export?', ['Raw cocoa beans → processed chocolate bars', 'Chocolate bars → cocoa seeds', 'Gold ring → raw ore', 'Wood table → oak tree'], 0, 'Value increases through manufacturing.', 'Imports/exports connect nations.']
  ],
  geo_unit_y6_maps_grids: [
    ['OS Map Rule: When reading a 4-figure grid reference like 43 12, which axis comes FIRST?', ['Eastings (along the corridor / bottom) first, Northings (up the stairs) second', 'Northings first, Eastings second', 'Largest number first', 'Top-right corner first'], 0, 'Along the corridor, up the stairs!', 'Bottom-left corner labels square.'],
    ['What do tightly packed brown CONTOUR lines indicate on an OS map?', ['A very steep hill or cliff slope', 'A completely flat meadow', 'A deep blue lake', 'A motorway'], 0, 'Height rises fast over short distance.', 'Wide spacing = gentle slope.'],
    ['Which compass bearing lies exactly halfway between North and East?', ['North-East (NE)', 'South-East (SE)', 'North-West (NW)', 'East-West'], 0, '8-point compass.', '45° clockwise from North.'],
    ['What does the 3rd and 6th digit achieve in a 6-figure grid reference (e.g. 434 128)?', ['Pinpoints location to the nearest 100 m tenth inside the square', 'Shows rainfall', 'Measures population', 'Names the county'], 0, 'Subdivides each 1 km square into 10×10.', 'Far greater precision.']
  ],

  // ---- COMPUTING (Debugging, tracing, data, e-safety) ----
  comp_unit_y3_digital_devices: [
    ['Classify Input vs Output: Which device is strictly an OUTPUT device?', ['Speaker playing music', 'Keyboard', 'Microphone', 'Barcode scanner'], 0, 'Data flows OUT to you.', 'Speakers output sound.'],
    ['Which example acts as a PROCESS step inside a pedestrian crossing?', ['Controller chip waiting for timer then switching green light', 'Finger pressing button', 'Red bulb glowing', 'Painted stripes'], 0, 'Input → Process → Output.', 'Decision/timing happens in process.'],
    ['In a branching database, which question splits animals cleanly in half?', ['“Does it have wings?” (Yes/No)', '“What is its favourite snack?”', '“Is it lovely?”', '“How cool is it?”'], 0, 'Clear Yes/No attribute.', 'Binary splits narrow items fast.'],
    ['Which item is a digital computer hidden inside an everyday appliance?', ['Washing machine timer controller', 'Wooden rolling pin', 'Paper notebook', 'Ceramic mug'], 0, 'Embedded computer.', 'Follows stored program rules.']
  ],
  comp_unit_y3_algorithms: [
    ['What makes an instruction set a reliable ALGORITHM?', ['Precise, unambiguous steps ordered cleanly from start to end', 'Vague wishes', 'Random mixed lines', 'One giant secret word'], 0, 'Robots follow literally.', 'Precision prevents bugs.'],
    ['Decomposition means…', ['Breaking one big complex task into smaller manageable parts', 'Deleting every file', 'Making fonts bigger', 'Shutting Wi-Fi down'], 0, 'Split big problems down.', 'Easier to plan & test.'],
    ['Robot Trace: Start facing North. Move 2, Turn Right (East), Move 1. Which direction does it face?', ['East', 'South', 'West', 'North'], 0, 'Right from North = East.', 'Trace one line at a time.'],
    ['Why test an algorithm on paper before coding on screen?', ['Spots logic bugs earlier and saves rework time', 'To turn computers off', 'Because screens lack colour', 'Paper runs faster'], 0, 'Dry-run debugging.', 'Catches errors early.']
  ],
  comp_unit_y3_events_animation: [
    ['In Scratch, what is the role of “When Green Flag Clicked”?', ['Event trigger starting the script', 'Sound volume knob', 'Loop counter', 'Score variable'], 0, 'Starts program on click.', 'Event-driven programming.'],
    ['Why do stop-frame animations look smoothly alive?', ['Tiny position shifts shown quickly frame after frame', 'One giant still photo', 'Loud music only', 'Dark screens'], 0, 'Persistence of vision.', 'Small steps create fluid motion.'],
    ['Debug: Your sprite walks OFF screen right and never comes back. Best fix?', ['Add “if on edge, bounce” or reset x/y position at start', 'Delete the computer', 'Make it invisible', 'Turn down speaker'], 0, 'Reset initial state.', 'Always initialise position!'],
    ['Why rename sprites like “PlayerRocket” instead of “Sprite1”?', ['Makes larger scripts easier to read and debug', 'Makes laptops heavier', 'Blocks Wi-Fi', 'Changes colours'], 0, 'Meaningful names.', 'Good coding hygiene.']
  ],
  comp_unit_y3_loops: [
    ['How many total degrees must a turtle turn in `repeat 4 [fd 50, rt ?]` to draw a closed SQUARE?', ['90° (4 × 90° = 360°)', '45°', '60°', '120°'], 0, 'Full turn = 360°.', '360 ÷ 4 = 90°.'],
    ['How many steps does `repeat 3 [fd 10, fd 10]` move altogether?', ['60 steps (3 × 20)', '20 steps', '30 steps', '10 steps'], 0, 'Total inside = 20.', 'Repeat multiplies total.'],
    ['Why use a `repeat` loop instead of copy-pasting the same 8 lines?', ['Shorter, cleaner and far easier to change without typos', 'Computers hate loops', 'Uses 10× more memory', 'Hides bugs permanently'], 0, 'DRY (Don’t Repeat Yourself).', 'Efficiency matters.'],
    ['Debug: A hexagon script repeats 5 times with turn 60°. What is the bug?', ['Loop count should be 6 (not 5) to close the shape', 'Turn should be 10°', 'Delete forward', 'Add 20 waits'], 0, '6 × 60° = 360°.', 'Off-by-one loop bug!']
  ],
  comp_unit_y3_systems_safety: [
    ['Which online safety step is RIGHT if a stranger messages asking for your school name?', ['Do not reply, keep info private and tell a trusted adult immediately', 'Send your home address', 'Share your password', 'Meet them after school'], 0, 'SMART safety rules.', 'Protect personal info always.'],
    ['What does a school Wi-Fi router do?', ['Connects devices wirelessly to the school network and switch/server', 'Prints essays', 'Stores sandwiches', 'Cools classrooms'], 0, 'Wireless bridge.', 'Links devices to shared network.'],
    ['Which password is STRONGEST?', ['Mix of 3 random words + numbers/symbols (e.g. Purple!Train42Oak)', '123456', 'password', 'Your pet’s name'], 0, 'Length + unpredictability.', 'Hard to guess!'],
    ['Why should you always check before posting someone else’s photo online?', ['Respect their privacy and get permission first', 'Photos break Wi-Fi', 'Screens melt', 'Teachers forbid smiles'], 0, 'Digital kindness & consent.', 'Think before you post.']
  ],
  comp_unit_y6_data_systems: [
    ['In binary 1-bit pixel art where 1 = black and 0 = white, what does `10001` show?', ['Black pixels at both outer ends with 3 white pixels in the middle', 'All 5 black', 'All 5 white', '3 black dots'], 0, 'Read bits left to right.', 'Exact position encoding.'],
    ['Spreadsheet check: Which formula updates automatically if cell prices change?', ['=SUM(B2:B6)', 'Typing “42” directly', 'B2 plus B6 in words', 'TOTAL(B2)'], 0, 'Formulas start with =.', 'Dynamic cell references!'],
    ['Why does a computer use binary (0s and 1s) internally?', ['Electronic switches reliably represent two states: Off (0) and On (1)', 'Humans invented only 2 keys', 'Electricity hates 9', 'Screens only show 2 colours'], 0, 'Voltage off/on.', 'Simple, noise-resistant representation.'],
    ['Which sensor acts as an INPUT in a classroom weather station?', ['Digital temperature sensor', 'LED light bulb', 'Speaker beep', 'Inkjet printer'], 0, 'Senses real world.', 'Reads environment → data.']
  ],
  comp_unit_y6_selection_vars: [
    ['Trace: `score = 10`. `if score >= 10 then score = score + 5 else score = 0`. Final `score`?', ['15', '10', '0', '5'], 0, 'Condition 10 >= 10 is TRUE.', 'Takes the IF branch!'],
    ['Trace: `lives = 0`. `if lives > 0 then “Play” else “Game Over”`. Output?', ['Game Over', 'Play', '1', 'Nothing'], 0, '0 > 0 is FALSE.', 'Takes the ELSE branch.'],
    ['Why do games store `score` and `lives` inside VARIABLES?', ['Values can update live as the player collects coins or hits hazards', 'Variables lock text forever', 'Variables colour sprites', 'Loops break without them'], 0, 'Named changeable memory.', 'Core state tracking.'],
    ['Debug: Touching 1 coin adds +30 instead of +1. Likely cause?', ['Missing cooldown/hide block so loop adds +1 on 30 frames', 'Variable named wrong letter', 'Sound too quiet', 'Background too bright'], 0, 'Fast collision loops.', 'Hide coin or wait until not touching.']
  ],
  comp_unit_y6_debugging_logic: [
    ['Trace: `repeat 6 [fd 40, rt 60]` draws what closed polygon?', ['Regular hexagon (6 × 60° = 360°)', 'Pentagon', 'Square', 'Octagon'], 0, 'Count sides = 6.', 'Exterior angle = 360 ÷ sides.'],
    ['What exterior angle draws a regular OCTAGON (8 sides)?', ['45° (360 ÷ 8)', '60°', '90°', '30°'], 0, '360° ÷ 8 sides.', '45° × 8 = 360°.'],
    ['Which strategy solves a mystery bug MOST systematically?', ['Read code line-by-line, predict output, isolate the failing block and re-test', 'Randomly change 10 numbers at once', 'Restart laptop repeatedly', 'Give up'], 0, 'Predict–Test–Fix.', 'One change at a time!'],
    ['Why check boundary values like `0` and `100` during testing?', ['Off-by-one bugs (`<` vs `<=`) hide right at edges', 'They look pretty', 'Users never hit 0', 'Saves battery'], 0, 'Edge-case testing.', 'Classic QA habit.']
  ],
  comp_unit_y6_internet_search: [
    ['What is the key difference between the INTERNET and the World Wide Web?', ['Internet = global hardware network; Web = linked pages running over it', 'They are identical brands', 'Web cables are wooden', 'Internet has zero servers'], 0, 'Roads vs vehicles analogy.', 'Infrastructure vs service.'],
    ['Why do large files travel across the Internet split into small PACKETS?', ['Packets route around busy/broken links and reassemble safely at the destination', 'Wires hate short messages', 'To delete random letters', 'To slow streaming'], 0, 'Packet switching.', 'Resilient & fast delivery.'],
    ['On a search results page, why inspect “Sponsored” links cautiously?', ['Companies paid to appear at the top — not necessarily the most neutral source', 'They are always viruses', 'They cost £10 to click', 'Computers invented them'], 0, 'Paid ads vs organic index.', 'Critical digital reading.'],
    ['What helps search engines rank genuinely helpful pages higher?', ['Relevant keywords, clear structure and trustworthy links from other sites', 'Font size 80', 'Secret purple backgrounds', 'Random repeats'], 0, 'Page relevance signals.', 'Ranking ≠ always truth; verify!']
  ],
  comp_unit_y6_citizenship: [
    ['Which red flag strongly suggests a PHISHING email?', ['Urgent threat demanding password/bank login via a weird misspelled web link', 'Email from your teacher on official school domain with no login request', 'Printed newsletter', 'Library reminder'], 0, 'Check sender domain & urgency.', 'Never click suspicious login links.'],
    ['How should you fact-check a shocking headline seen on social media?', ['Cross-check against two independent reliable news or official sources', 'Share it straight away', 'Count likes', 'Read only the picture'], 0, 'Verify before sharing.', 'Stops misinformation.'],
    ['Why check copyright/Creative Commons licences before reusing images in a project?', ['To respect creators’ ownership and credit work legally', 'Images stop printing', 'Saves ink', 'Computers ban colours'], 0, 'Digital ethics.', 'Give credit / use free licences.'],
    ['What makes a digital footprint permanent?', ['Shared photos/posts can be screenshot or copied even after deletion', 'Wi-Fi remembers faces', 'Keyboards etch plastic', 'Monitors print automatically'], 0, 'Pause before posting.', 'Protect future reputation.']
  ],

  // ---- ENGLISH WRITING (Year 3 craft + Year 6 TAF Greater-Depth self-check) ----
  writ_unit_y3_settings: [
    ['Which sentence uses “Show, Don’t Tell” best for a chilly morning?', ['Frost glittered on the bench as breath puffed in white clouds.', 'It was very cold.', 'The weather was bad and cold.', 'Morning felt chilly.'], 0, 'Sensory detail over bare label.', 'Lets reader picture & feel it.'],
    ['Which expanded noun phrase adds crisp visual detail?', ['the moss-covered oak gate beside the stream', 'the gate', 'a nice big thing', 'that door there'], 0, 'Pre- + post-modification.', 'Rich nouns anchor settings.'],
    ['When should a writer start a brand-new paragraph in a story?', ['When time, place, speaker or topic shifts (TiP ToP)', 'After every single word', 'Only at the end', 'Never'], 0, 'TiP ToP rule.', 'Keeps flow clear for readers.'],
    ['Why avoid starting five sentences in a row with “Then”?', ['Varied openers keep rhythm engaging and lively', '“Then” is spelt wrong', 'Books ban “Then”', 'It shrinks stories'], 0, 'Sentence variety.', 'Use ISPACE openers instead.']
  ],
  writ_unit_y3_dialogue_openers: [
    ['Which reporting clause avoids repeating “said” purposefully?', ['“Stay close to the lantern,” whispered Owen, gripping his coat.', '“Stay close,” said Owen.', '“Stay close,” said said Owen.', '“Stay close,” Owen said loudly said.'], 0, 'Verb + action beat reveals mood.', 'Show character through speech.'],
    ['Remember the New Speaker rule for dialogue:', ['Start a new line every time a different character speaks', 'Keep 10 speakers in one line', 'Put colons everywhere', 'Drop capital letters'], 0, 'New speaker, new line.', 'Makes conversations easy to follow.'],
    ['Which ISPACE opener begins with an -ing verb phrase?', ['Peering nervously over the hedge, Maya spotted two glowing eyes.', 'Maya looked.', 'The hedge was tall.', 'And then Maya looked.'], 0, 'I = -ing opener.', 'Varied fronted structure.'],
    ['Where does the comma go before a reporting clause?', ['Inside the closing inverted comma: “Watch out,” called Sam.', 'Outside the speech marks', 'After the full stop', 'Nowhere'], 0, 'Punctuation sits inside.', 'Core LKS2 speech rule.']
  ],
  writ_unit_y3_nonfiction: [
    ['Which feature helps readers find specific facts rapidly inside a non-chronological report?', ['Clear subheadings grouped by topic', 'One giant wall of text', 'Secret riddles', 'Random rhyming lines'], 0, 'Organisational signposting.', 'Subheadings guide scanning.'],
    ['Which verb style drives clear instructional writing?', ['Imperative (bossy) verbs: “Measure”, “Fold”, “Stir”', 'Sleepy adjectives only', 'Future guessing', 'Past tense diaries'], 0, 'Direct numbered steps.', 'Easy to follow in order.'],
    ['Why include a labelled diagram or glossary in an information booklet?', ['Explains technical vocabulary clearly for younger readers', 'Fills blank space', 'Replaces every sentence', 'Hides key facts'], 0, 'Supports reader comprehension.', 'Matches audience needs.'],
    ['Which opener suits a formal factual report?', ['Most native British owls hunt silently after dusk.', 'Guess what, owls are mega cool lol!', 'Once upon a dark night…', 'Dear Diary,'], 0, 'Objective third-person tone.', 'Matches non-fiction genre.']
  ],
  writ_unit_y6_atmosphere: [
    ['TAF Check: Which line uses “Show, Don’t Tell” to convey dread at Expected/Greater Depth?', ['Her knuckles whitened on the brass handle as footsteps slowed outside.', 'She felt very scared and worried.', 'It was a scary spooky moment.', 'She was terrified inside.'], 0, 'Physical action reveals emotion.', 'Avoids flat telling adjectives.'],
    ['How do short sharp sentences help pacing during an action climax?', ['They accelerate rhythm and sharpen tension', 'They put readers to sleep', 'They always create lists', 'They remove verbs'], 0, 'Contrast short vs long clauses.', 'Authorial control of pacing.'],
    ['Which dialogue BEST advances the plot rather than filling space?', ['“If the tide reaches the causeway before eight, we’re trapped.”', '“Hello.” “Hi.” “Nice weather.”', '“I like soup.”', '“Okay then.”'], 0, 'Reveals stakes/tension.', 'Every line should work hard.'],
    ['Why weave weather subtly into setting mood (pathetic fallacy)?', ['Storms or grey mist mirror inner character unease', 'To prove you checked forecasts', 'Required on line 1', 'Replaces characters'], 0, 'Cohesive mood crafting.', 'Classic GDS narrative tool.']
  ],
  writ_unit_y6_cohesion: [
    ['TAF Check: Which device links two contrasting paragraphs seamlessly?', ['“Despite these promising trials, coastal engineers remained cautious.”', '“Anyway, next paragraph.”', '“Also.”', '“Stuff happened.”'], 0, 'Cross-paragraph cohesive hook.', 'Signals relationship clearly.'],
    ['Which choice shifts cleanly into FORMAL register for a council letter?', ['“We would be grateful if the authority could review crossing safety.”', '“Please sort out that dodgy road ASAP!”', '“Hey guys, fix the road cheers.”', '“It’s kinda risky tbh.”'], 0, 'Avoids slang & contractions.', 'Matches purpose & audience.'],
    ['How can passive voice strengthen a formal science or news report?', ['Spotlights the action/result rather than who did it (“Samples were analysed…”)', 'Makes stories silly', 'Removes every noun', 'Breaks tense'], 0, 'Impersonal objective focus.', 'TAF formal control.'],
    ['Which pronoun trap weakens cohesion across sentences?', ['Writing “he told him he dropped his bag” so the reader loses who is who', 'Repeating key nouns once for clarity', 'Using clear cohesive adverbials', 'Checking verb tense'], 0, 'Ambiguous pronouns confuse.', 'Always test noun clarity!']
  ],
  writ_unit_y6_punctuation: [
    ['TAF GDS Check: Which sentence uses a SEMI-COLON to contrast two linked main clauses accurately?', ['The lantern flickered wildly; still, nobody turned back.', 'The lantern flickered; wildly nobody turned back.', 'Although the lantern flickered; we stayed.', 'Lantern; flickering wildly.'], 0, 'Balanced complete clauses.', 'High-value KS2 TAF marker.'],
    ['Which sentence uses a COLON to reveal a sharp detail at Greater Depth?', ['Only one clue remained on the jetty: a torn woollen scarf.', 'Only one clue: remained on the jetty a scarf.', 'Torn scarf: remained.', 'On the jetty; one scarf.'], 0, 'Full clause before colon.', 'Creates purposeful reveal.'],
    ['Which hyphenated modifier prevents ambiguity cleanly?', ['a quick-thinking rescue swimmer', 'a quick thinking-rescue swimmer', 'a-quick thinking rescue swimmer', 'a quick thinking rescue-swimmer'], 0, 'Compound adjective before noun.', 'Precision punctuation.'],
    ['Final Editing Pass: What should a Y6 writer ALWAYS verify aloud before submitting?', ['Tense consistency, comma splices, spelling patterns and varied sentence rhythm', 'Count only total adjectives', 'Remove every full stop', 'Use exclamation marks on every line'], 0, 'Real author proofreading.', 'Turns drafts into GDS writing.']
  ]
};

let globalEnrSeed = 0;

export function enrichStudyUnit(unit) {
  const extras = ENRICHMENT_MAP[unit.id];
  if (!extras || !extras.length) return unit;
  const existingIds = new Set((unit.questions || []).map(q => q.id));
  const extraQs = extras.map(([promptText, opts, ansIdx, h2, explanation], i) => {
    const id = `${unit.id}_enr_${i + 1}`;
    if (existingIds.has(id)) return null;
    const seed = globalEnrSeed++;
    return rotateMcq(
      id,
      i === 0 ? 2 : i === 3 ? 3 : 2,
      promptText,
      opts,
      ansIdx,
      [
        'Re-read the Study Guide section and test each option against the key concept.',
        h2,
        explanation
      ],
      explanation,
      seed
    );
  }).filter(Boolean);
  return {
    ...unit,
    questions: [...(unit.questions || []), ...extraQs]
  };
}
