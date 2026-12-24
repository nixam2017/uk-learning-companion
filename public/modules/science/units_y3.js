/**
 * Year 3 UK National Curriculum Science Study Units (4 topics x 12 questions = 48 items).
 */

export const Y3_SCIENCE_UNITS = [
  // =========================================================================
  // UNIT 1 — Y3 PLANTS: Plants & Water Transport
  // =========================================================================
  {
    id: 'sci_unit_y3_plants',
    yearGroup: 'year3',
    topicId: 'sci_y3_plants',
    objectiveId: 'science.year3.plants_growth',
    domain: 'Biology',
    diagramKind: 'plant_transport',
    genre: 'Year 3 Science · Study Guide',
    title: 'How Flowering Plants Grow & Transport Water',
    paragraphs: [
      'Roots anchor the plant firmly in soil and absorb water and dissolved minerals upward.',
      'Inside the stem, narrow xylem tubes act like tiny drinking straws carrying water up to the leaves and petals.',
      'Green leaves use sunlight, air, and water inside chloroplasts to make the plant’s own sugary food.',
      'Bright flowers attract pollinators such as bees so pollen transfers to form seeds, which spread by wind, water, or animals.'
    ],
    keyWords: ['roots', 'xylem', 'pollination', 'seed dispersal', 'minerals'],
    questions: [
      {
        id: 'y3_pl_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which two jobs do a plant’s roots perform?',
        payload: {
          options: [
            { id: 'A', label: 'Attracting bees and spinning petals' },
            { id: 'B', label: 'Anchoring the plant in soil and absorbing water plus minerals' },
            { id: 'C', label: 'Making purple seeds out of pebbles' },
            { id: 'D', label: 'Cooling down rainwater in summer' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 1 on the Study Guide.', 'Look for what roots do underground.', 'Roots hold the plant steady and soak up water and minerals.'],
        explanation: 'Roots both anchor the plant and absorb water and minerals from soil.'
      },
      {
        id: 'y3_pl_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the scientific name from point 2 for the narrow tubes inside a stem that carry water upward.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['xylem', 'xylem tubes', 'narrow xylem tubes'] },
        hints: ['Re-read Point 2 carefully.', 'Look just before "tubes act like tiny drinking straws".', 'The scientific word is "xylem".'],
        explanation: 'Xylem vessels carry water and minerals upward from roots to leaves.'
      },
      {
        id: 'y3_pl_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete how green leaves feed the plant:',
        payload: {
          sentenceParts: ['Leaves use sunlight, air, and water to ', ' for the plant.'],
          options: [
            'make the plant’s own sugary food',
            'freeze roots beneath winter soil',
            'blow dandelion seeds across fields',
            'dig deeper holes around pebbles'
          ],
          answer: 'make the plant’s own sugary food'
        },
        hints: ['Check Point 3 in your Study Guide.', 'Unlike animals, green plants don’t eat meals—leaves produce energy using light.', 'Leaves make sugary food using sunlight, air, and water.'],
        explanation: 'Green leaves harness sunlight to make sugary food for growth.'
      },
      {
        id: 'y3_pl_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Why do many flowering plants grow brightly coloured, scented petals?',
        payload: {
          options: [
            { id: 'A', label: 'To frighten away hungry earthworms' },
            { id: 'B', label: 'To attract pollinators like bees so seeds can form' },
            { id: 'C', label: 'To keep rainwater off the stem' },
            { id: 'D', label: 'To absorb extra minerals from sunlight' }
          ],
          answer: 'B'
        },
        hints: ['Look at Point 4 on the Study Guide.', 'Think about what insects visit colourful flowers for.', 'Insects transfer pollen, helping the flower make seeds.'],
        explanation: 'Bright petals attract pollinating insects to enable seed formation.'
      },
      {
        id: 'y3_pl_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'If you stand a white celery stick in a jar of blue food colouring, why do blue streaks appear inside the leaves hours later?',
        payload: {
          options: [
            { id: 'A', label: 'Blue dye evaporates out of the jar onto the outside petals' },
            { id: 'B', label: 'Xylem tubes inside the stem draw the coloured water upward into the leaves' },
            { id: 'C', label: 'The celery leaf turns blue because it misses darkness' },
            { id: 'D', label: 'Air bubbles push minerals down into the glass' }
          ],
          answer: 'B'
        },
        hints: ['Connect Point 2 to a classic classroom celery test.', 'Water climbs narrow stem tubes upward.', 'Xylem vessels pull blue water right up into the leaf veins.'],
        explanation: 'Stained water proves xylem channels transport water upward through stems.'
      },
      {
        id: 'y3_pl_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why do dandelion seeds have fluffy parachutes and sycamore seeds have spinning wings?',
        payload: {
          options: [
            { id: 'A', label: 'So wind carries them away from the parent plant to find space, light, and water' },
            { id: 'B', label: 'So mice can collect them inside warm nests' },
            { id: 'C', label: 'To make the flower smell sweeter to bees' },
            { id: 'D', label: 'To stop water entering the xylem tubes' }
          ],
          answer: 'A'
        },
        hints: ['What would happen if every baby seed dropped directly under its huge parent tree?', 'Think about crowding for sunlight and soil water.', 'Wind dispersal spreads seeds into open, sunlit ground.'],
        explanation: 'Wind dispersal reduces crowding so seedlings get light, space, and water.'
      },
      {
        id: 'y3_pl_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Complete what happens if ALL green leaves are stripped off a healthy potted bean plant:',
        payload: {
          sentenceParts: ['Without green leaves, the plant will slowly starve because it ', '.'],
          options: [
            'can no longer capture sunlight to make sugary food',
            'loses its anchors inside the stony soil',
            'stops bees from visiting its roots',
            'drinks too much blue food colouring'
          ],
          answer: 'can no longer capture sunlight to make sugary food'
        },
        hints: ['Remember Point 3: which part acts as the plant’s food factory?', 'Leaves capture sunlight to make sugars.', 'No leaves means no sunlight energy converted to food.'],
        explanation: 'Leaves are essential for photosynthesis (making food with sunlight).'
      },
      {
        id: 'y3_pl_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'A coconut floats across seawater for miles to wash up on a sandy island. Which method of seed dispersal is this?',
        payload: {
          options: [
            { id: 'A', label: 'Wind dispersal' },
            { id: 'B', label: 'Water dispersal' },
            { id: 'C', label: 'Animal hook dispersal' },
            { id: 'D', label: 'Explosive pod bursting' }
          ],
          answer: 'B'
        },
        hints: ['Check the three dispersal routes at the end of Point 4.', 'Coconuts float on ocean waves.', 'Floating across sea uses water dispersal.'],
        explanation: 'Hollow woody husks keep coconuts buoyant for water dispersal.'
      },
      {
        id: 'y3_pl_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Sam grows two identical cress pots: Pot A on a sunny windowsill watered daily; Pot B inside a dark cupboard watered daily. What is Sam testing?',
        payload: {
          options: [
            { id: 'A', label: 'Whether plants need soil temperature warmth only' },
            { id: 'B', label: 'Whether plants need light in order to grow healthy green leaves' },
            { id: 'C', label: 'Whether cress prefers sugary juice to plain water' },
            { id: 'D', label: 'How bees disperse dark seeds indoors' }
          ],
          answer: 'B'
        },
        hints: ['Compare what was kept the SAME (watered daily, same seeds) vs the ONE thing changed.', 'Windowsill = sunlight; cupboard = total dark.', 'Sam changed only light exposure, making this a fair test for light.'],
        explanation: 'Changing only light availability isolates whether sunlight is essential for healthy growth.'
      },
      {
        id: 'y3_pl_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'In winter, a farmer pours salt along a frozen driveway beside grass. Why might salty meltwater harm nearby grass roots?',
        payload: {
          options: [
            { id: 'A', label: 'Excess salt disrupts roots absorbing normal fresh water and minerals safely' },
            { id: 'B', label: 'Salt attracts too many honeybees onto the frozen driveway' },
            { id: 'C', label: 'Salt turns xylem tubes into bright yellow petals' },
            { id: 'D', label: 'Salt causes dandelion seeds to float downwards' }
          ],
          answer: 'A'
        },
        hints: ['Check what roots need to soak up cleanly in Point 1.', 'Too much dissolved salt prevents plant roots drawing in water.', 'Salty soil dries out and stresses grass roots.'],
        explanation: 'High salt levels block healthy water absorption through root hairs.'
      },
      {
        id: 'y3_pl_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 1 naming what roots absorb besides water.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['dissolved minerals', 'minerals'] },
        hints: ['Check the end of Point 1 carefully.', 'Look right after "absorb water and...".', '"dissolved minerals" feed the growing plant.'],
        explanation: 'Soil water carries dissolved nutrients/minerals vital for sturdy plant growth.'
      },
      {
        id: 'y3_pl_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Which variable MUST Sam keep the SAME if he tests whether warmer rooms make tomato seedlings grow taller?',
        payload: {
          options: [
            { id: 'A', label: 'Giving both pots equal water, same soil type, and the same amount of light' },
            { id: 'B', label: 'Putting one tomato seed and one daisy bulb in separate dark tins' },
            { id: 'C', label: 'Watering the warm pot twice a day and never watering the cool pot' },
            { id: 'D', label: 'Changing room temperature every hour' }
          ],
          answer: 'A'
        },
        hints: ['In a fair test, change ONLY temperature.', 'Everything else (water, soil, seed type, light) must stay identical.', 'Keeping water, soil, and light equal guarantees a valid fair comparison.'],
        explanation: 'Holding water, soil, and light constant proves any difference came from temperature alone.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Y3 LIGHT: Light & Shadows
  // =========================================================================
  {
    id: 'sci_unit_y3_light',
    yearGroup: 'year3',
    topicId: 'sci_y3_light',
    objectiveId: 'science.year3.light_shadows',
    domain: 'Physics',
    diagramKind: 'shadow_ray',
    genre: 'Year 3 Science · Study Guide',
    title: 'Light Sources, Reflections & Changing Shadows',
    paragraphs: [
      'A light source such as the Sun, a torch, or a glowing candle makes its own light; darkness is simply the absence of light.',
      'Objects like the Moon or road reflectors do NOT make their own light—they bounce (reflect) light from a real light source into our eyes.',
      'Opaque materials block light completely to cast sharp dark shadows, translucent materials let some blurry light pass, and transparent glass lets nearly all light through.',
      'Because light travels in straight lines, moving an opaque object CLOSER to a torch blocks more spreading rays and makes a LARGER shadow.'
    ],
    keyWords: ['light source', 'reflect', 'opaque', 'translucent', 'transparent', 'shadow'],
    questions: [
      {
        id: 'y3_lt_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which of these is a true LIGHT SOURCE that makes its own light?',
        payload: {
          options: [
            { id: 'A', label: 'A shiny silver mirror' },
            { id: 'B', label: 'The Moon' },
            { id: 'C', label: 'A lit candle flame' },
            { id: 'D', label: 'A high-visibility jacket strip' }
          ],
          answer: 'C'
        },
        hints: ['Check Points 1 & 2 carefully.', 'Mirrors, high-vis strips, and the Moon only bounce light from elsewhere.', 'A candle flame produces light by burning wax.'],
        explanation: 'A burning candle creates its own light; mirrors and the Moon merely reflect light.'
      },
      {
        id: 'y3_lt_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 3 describing a material that blocks light completely.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['opaque'] },
        hints: ['Read the opening word of Point 3.', 'Compare opaque, translucent, and transparent.', '"Opaque" objects stop all light rays passing through.'],
        explanation: 'Opaque objects cast the darkest shadows because no light passes through them.'
      },
      {
        id: 'y3_lt_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete the definition of darkness from point 1:',
        payload: {
          sentenceParts: ['Darkness is not a special gas—it is simply the ', '.'],
          options: [
            'absence of light',
            'reflection of mirrors',
            'shadow of transparent glass',
            'glow of translucent tissue paper'
          ],
          answer: 'absence of light'
        },
        hints: ['Check the end of Point 1 in your Study Guide.', 'If you switch every light off inside a windowless room, nothing reaches your eyes.', 'Darkness is the absence of light.'],
        explanation: 'We see when light enters our eyes; without a light source there is darkness.'
      },
      {
        id: 'y3_lt_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which material would work BEST for a sunny classroom window where children need to see clearly outside?',
        payload: {
          options: [
            { id: 'A', label: 'Opaque wooden plank' },
            { id: 'B', label: 'Transparent clear glass' },
            { id: 'C', label: 'Opaque black card' },
            { id: 'D', label: 'Thick brick' }
          ],
          answer: 'B'
        },
        hints: ['Check the last part of Point 3.', 'Which term means nearly all light travels clearly through?', 'Transparent clear glass lets light pass cleanly so shapes stay sharp.'],
        explanation: 'Transparent materials allow clear vision right through them.'
      },
      {
        id: 'y3_lt_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'If you move a wooden puppet CLOSER to a switched-on torch, what happens to its shadow on the wall?',
        payload: {
          options: [
            { id: 'A', label: 'The shadow becomes smaller and fainter' },
            { id: 'B', label: 'The shadow becomes larger on the wall' },
            { id: 'C', label: 'The shadow disappears completely' },
            { id: 'D', label: 'The shadow turns transparent' }
          ],
          answer: 'B'
        },
        hints: ['Look at Point 4 and the Shadow diagram above.', 'Closer objects block a wider angle of the torch beam.', 'Closer to torch -> larger shadow!'],
        explanation: 'Because torch rays spread outward, placing an opaque object closer blocks more rays and casts a larger shadow.'
      },
      {
        id: 'y3_lt_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why can cyclists wearing bright reflective strips be spotted quickly by car headlights at night?',
        payload: {
          options: [
            { id: 'A', label: 'Reflective strips have hidden batteries inside the cloth' },
            { id: 'B', label: 'The strips bounce light from the car’s headlights back toward the driver’s eyes' },
            { id: 'C', label: 'The strips absorb all light and turn opaque black' },
            { id: 'D', label: 'Reflective fabric slows down straight light rays' }
          ],
          answer: 'B'
        },
        hints: ['Link Point 2 (reflectors bounce light from a real source) to headlights.', 'Do vests glow inside a totally dark cupboard with zero lights?', 'No! They reflect external car headlight beams cleanly.'],
        explanation: 'Reflective strips bounce incoming headlight beams back to drivers.'
      },
      {
        id: 'y3_lt_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Classify frosted bathroom glass that lets bright daylight inside while hiding clear shapes:',
        payload: {
          sentenceParts: ['Frosted bathroom glass is ', ' because it lets scattered light through without clear images.'],
          options: ['translucent', 'opaque', 'transparent', 'a light source'],
          answer: 'translucent'
        },
        hints: ['Review the 3 terms in Point 3.', 'Not completely blocking (opaque), and not crystal-clear (transparent).', 'Frosted glass and tracing paper are translucent.'],
        explanation: 'Translucent materials scatter light so brightness passes through blurrily.'
      },
      {
        id: 'y3_lt_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why should a child NEVER look directly at the Sun, even while wearing dark sunglasses?',
        payload: {
          options: [
            { id: 'A', label: 'Sunglasses make the Moon disappear' },
            { id: 'B', label: 'Intense sunlight carries enough energy to permanently damage sensitive eye retinas' },
            { id: 'C', label: 'Looking at light turns transparent eyes opaque' },
            { id: 'D', label: 'The Sun casts no shadows when anyone looks upward' }
          ],
          answer: 'B'
        },
        hints: ['Think of UK Year 3 Light Safety rules.', 'Regular sunglasses only reduce glare slightly—not strong enough for direct solar rays.', 'Direct sunlight can permanently harm delicate eyes.'],
        explanation: 'The Sun’s intense light can damage eye retinas even through tinted lenses.'
      },
      {
        id: 'y3_lt_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'On a sunny summer day in Britain, when will a playground flagpole cast the SHORTEST shadow?',
        payload: {
          options: [
            { id: 'A', label: 'At dawn right after sunrise' },
            { id: 'B', label: 'Around midday when the Sun sits highest in the sky' },
            { id: 'C', label: 'Just before sunset' },
            { id: 'D', label: 'Shadows stay the exact same length all day' }
          ],
          answer: 'B'
        },
        hints: ['Picture shining a torch almost straight DOWN over a pencil vs low from the side.', 'High overhead sun casts tiny tight shadows directly beneath objects.', 'Midday’s high sun angle produces the shortest shadows.'],
        explanation: 'When the Sun is highest around noon, rays shine steeper downward and shadows shrink.'
      },
      {
        id: 'y3_lt_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Priya shines a bright beam straight at a smooth sheet of tin foil vs a crumpled dark wool jumper. Which reflects a clearer image and why?',
        payload: {
          options: [
            { id: 'A', label: 'The smooth tin foil, because smooth flat shiny surfaces bounce parallel rays evenly in one direction' },
            { id: 'B', label: 'The wool jumper, because bumpy fibres pull rays inward cleanly' },
            { id: 'C', label: 'Both reflect mirror-sharp faces because all surfaces are identical' },
            { id: 'D', label: 'Neither, because metal and cloth are both light sources' }
          ],
          answer: 'A'
        },
        hints: ['Compare a mirror-smooth shiny surface with a bumpy dull wool surface.', 'Smooth surfaces bounce light rays predictably without scattering them.', 'Flat shiny foil acts far closer to a mirror.'],
        explanation: 'Smooth surfaces reflect rays evenly, whereas rough surfaces scatter light randomly.'
      },
      {
        id: 'y3_lt_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 4 explaining the path shape light always travels in.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['straight lines', 'in straight lines'] },
        hints: ['Check the opening clause of Point 4.', 'Light cannot bend smoothly around corners on its own.', '"straight lines" explains why blocked light makes crisp shadow outlines.'],
        explanation: 'Light travelling in straight lines creates shadows shaped like the blocking object.'
      },
      {
        id: 'y3_lt_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'An investigating group compares whether cardboard, bubble wrap, or clear acetate blocks the most torch light. To keep their test fair, what must stay unchanged?',
        payload: {
          options: [
            { id: 'A', label: 'Using the same torch, distance from torch to screen, and dark room brightness' },
            { id: 'B', label: 'Moving the bubble wrap twice as close as the cardboard' },
            { id: 'C', label: 'Turning off the torch for the cardboard measurement' },
            { id: 'D', label: 'Swapping between two different coloured bulbs' }
          ],
          answer: 'A'
        },
        hints: ['Change ONLY the test material.', 'Torch power, distance, and ambient light must remain fixed.', 'Option A keeps all control variables constant.'],
        explanation: 'Fixing torch brightness and distances ensures material transparency alone drives the result.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Y3 FORCES: Magnets & Friction
  // =========================================================================
  {
    id: 'sci_unit_y3_forces',
    yearGroup: 'year3',
    topicId: 'sci_y3_forces',
    objectiveId: 'science.year3.forces_magnets',
    domain: 'Physics',
    diagramKind: 'magnet_poles',
    genre: 'Year 3 Science · Study Guide',
    title: 'Magnets, Magnetic Poles & Surface Friction',
    paragraphs: [
      'Friction is a contact force created whenever two surfaces rub past each other; rough surfaces cause MORE friction and slow sliding objects down.',
      'Unlike pushes and friction, magnetism is a non-contact force that can pull across a tiny gap of air, paper, or water without touching.',
      'Every magnet has a North pole (N) and a South pole (S): opposite poles ATTRACT (N pulls S), while the same poles REPEL (N pushes away N).',
      'Magnets attract magnetic metals—mainly iron, steel, nickel, and cobalt—but do NOT attract copper coins, plastic, wood, aluminium foil, or gold.'
    ],
    keyWords: ['friction', 'non-contact force', 'attract', 'repel', 'magnetic metals'],
    questions: [
      {
        id: 'y3_fc_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which toy car ramp surface will create the GREATEST friction and stop a toy car shortest?',
        payload: {
          options: [
            { id: 'A', label: 'Polished smooth wooden floor' },
            { id: 'B', label: 'Coarse bumpy sandpaper' },
            { id: 'C', label: 'Slippery ice sheet' },
            { id: 'D', label: 'Smooth glass pane' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 1 in the Study Guide.', 'Rougher surfaces grip wheels harder as they roll.', 'Bumpy sandpaper creates high friction.'],
        explanation: 'Rough sandpaper grips rolling tyres tightly, generating strong friction.'
      },
      {
        id: 'y3_fc_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the three-word scientific phrase in point 2 describing a force like magnetism that acts without touching.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['non-contact force', 'a non-contact force'] },
        hints: ['Look in the middle of Point 2.', 'Compare friction (a contact force) with magnetism.', '"non-contact force" means it works across empty air or paper.'],
        explanation: 'Magnetism pulls or pushes through a gap as a non-contact force.'
      },
      {
        id: 'y3_fc_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete the magnetic pole rule from point 3:',
        payload: {
          sentenceParts: ['When two magnets face North pole to North pole (N against N), they ', '.'],
          options: [
            'repel and push each other apart',
            'attract and snap tightly together',
            'lose their iron steel atoms completely',
            'stop working unless placed on wood'
          ],
          answer: 'repel and push each other apart'
        },
        hints: ['Check Point 3 and the Magnet Poles diagram.', 'Like poles (same letters) push away; opposites pull together.', 'N and N are identical poles, so they repel.'],
        explanation: 'Matching poles (N–N or S–S) always repel each other.'
      },
      {
        id: 'y3_fc_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which everyday object will stick strongly to a fridge magnet?',
        payload: {
          options: [
            { id: 'A', label: 'A plastic Lego brick' },
            { id: 'B', label: 'A steel paperclip' },
            { id: 'C', label: 'A wooden ruler' },
            { id: 'D', label: 'A sheet of kitchen aluminium foil' }
          ],
          answer: 'B'
        },
        hints: ['Read Point 4 carefully—don’t assume ALL metals are magnetic!', 'Copper, gold, and aluminium do NOT attract magnets.', 'Steel contains iron, so a steel paperclip snaps right onto a magnet.'],
        explanation: 'Steel is mostly iron, making paperclips strongly magnetic, unlike aluminium or plastic.'
      },
      {
        id: 'y3_fc_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why do modern bicycle brake pads use textured rubber pressing tightly onto metal wheel rims?',
        payload: {
          options: [
            { id: 'A', label: 'To increase friction rapidly so the spinning wheel slows safely to a stop' },
            { id: 'B', label: 'To remove all friction so wheels keep spinning forever' },
            { id: 'C', label: 'To turn rubber brake blocks into magnets' },
            { id: 'D', label: 'To bounce straight rays of light behind the cyclist' }
          ],
          answer: 'A'
        },
        hints: ['Notice how sometimes friction is REALLY useful rather than annoying!', 'Squeezing rough rubber against spinning steel creates gripping drag.', 'Higher friction transfers moving energy to heat and stops the bike.'],
        explanation: 'Bicycle brakes rely on high friction between rubber pads and metal rims to stop.'
      },
      {
        id: 'y3_fc_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'A pupil tests an unmarked metal bar X against the South pole of a magnet and notices bar X PUSHES away cleanly across the desk. What can they conclude?',
        payload: {
          options: [
            { id: 'A', label: 'Bar X must be a magnet itself, with its South pole facing the test magnet' },
            { id: 'B', label: 'Bar X must be a plain iron nail with no poles' },
            { id: 'C', label: 'Bar X is made of copper or aluminium' },
            { id: 'D', label: 'Bar X is broken and non-magnetic' }
          ],
          answer: 'A'
        },
        hints: ['Plain magnetic iron only EVER gets pulled (attracted), never pushed away!', 'Only another magnet with a matching pole can REPEL.', 'Repelling South proves Bar X is a magnet presenting its own South pole.'],
        explanation: 'Repulsion is the true test for a magnet—plain iron can attract either pole, never repel.'
      },
      {
        id: 'y3_fc_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Predict what happens when you hold a magnet under a thin wooden desk with a steel paperclip on top:',
        payload: {
          sentenceParts: ['The paperclip moves across the wood because magnetism acts ', '.'],
          options: [
            'through thin non-magnetic materials as a non-contact force',
            'only when steel directly touches copper',
            'by melting the wood slowly with friction',
            'exclusively when wooden objects are soaked in oil'
          ],
          answer: 'through thin non-magnetic materials as a non-contact force'
        },
        hints: ['Check Point 2 in your Study Guide.', 'Can magnetic fields pass through paper, cardboard, or thin wood?', 'Yes—magnetic force passes through thin non-magnetic barriers.'],
        explanation: 'Magnetic fields penetrate air, paper, water, and thin wood cleanly.'
      },
      {
        id: 'y3_fc_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why do racing skiers wax the bottoms of their skis and mechanics oil bicycle chains?',
        payload: {
          options: [
            { id: 'A', label: 'To reduce friction so surfaces glide smoother, faster, and wear out less' },
            { id: 'B', label: 'To make friction much stronger so chains lock still' },
            { id: 'C', label: 'To magnetise snow crystals along ski tracks' },
            { id: 'D', label: 'To attract steel screws toward the skis' }
          ],
          answer: 'A'
        },
        hints: ['Think about smooth oiled metal or smooth wax over snow.', 'Lubrication makes rubbing surfaces slippery rather than rough.', 'Lower friction helps skis glide fast and chains run smoothly.'],
        explanation: 'Oil and wax fill microscopic bumps to lower unwanted friction.'
      },
      {
        id: 'y3_fc_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Two magnets sit on wooden skewers vertically so one hovers magically in mid-air above the other without touching. Why is it floating?',
        payload: {
          options: [
            { id: 'A', label: 'Their matching poles face each other, creating an upward repulsive force balancing gravity' },
            { id: 'B', label: 'Wooden skewers act as batteries blowing air upwards' },
            { id: 'C', label: 'Opposite N and S poles are repelling downward' },
            { id: 'D', label: 'Friction between wood and air pushes heavy metal up' }
          ],
          answer: 'A'
        },
        hints: ['Connect Point 2 & Point 3.', 'If like poles face (e.g. N facing N), what direction do they push?', 'Repulsion pushes the top magnet upward against gravity!'],
        explanation: 'Like-pole magnetic repulsion balances gravity, suspending the top ring magnet.'
      },
      {
        id: 'y3_fc_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'You need to compare the strength of 3 differently shaped magnets (bar, horseshoe, button). Which fair test measures magnet strength accurately?',
        payload: {
          options: [
            { id: 'A', label: 'Count how many identical steel paperclips each magnet can hold in a hanging chain before dropping' },
            { id: 'B', label: 'Give steel nails to the bar magnet, aluminium foil to the horseshoe, and wood to the button magnet' },
            { id: 'C', label: 'Guess which looks heavier and paint them different bright colours' },
            { id: 'D', label: 'Push them across three different carpet rugs' }
          ],
          answer: 'A'
        },
        hints: ['A fair test changes ONLY the magnet while keeping test objects identical.', 'Identical paperclips act as equal measurable weights.', 'Counting how many identical paperclips each holds gives a clear fair measurement.'],
        explanation: 'Using identical steel paperclips compares magnetic pull fairly across shapes.'
      },
      {
        id: 'y3_fc_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy two metals named in point 4 that magnets do NOT attract.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['copper coins, plastic, wood, aluminium foil, or gold', 'copper', 'aluminium foil', 'aluminium'] },
        hints: ['Check the second half of Point 4 carefully.', 'Remember many everyday shiny metals are non-magnetic.', 'Copper, aluminium foil, and gold are all non-magnetic metals listed there.'],
        explanation: 'Unlike iron, steel, nickel, and cobalt, metals like copper, aluminium, and gold are non-magnetic.'
      },
      {
        id: 'y3_fc_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'During a toy car friction test on carpet vs wood vs bubble wrap, a student releases a heavy metal car on carpet and a tiny plastic car on wood. Why is their conclusion unfair?',
        payload: {
          options: [
            { id: 'A', label: 'They changed BOTH the surface AND the car mass/wheels, so they can’t isolate surface friction' },
            { id: 'B', label: 'Because carpet cannot produce friction on Mondays' },
            { id: 'C', label: 'Because wood only slows down non-magnetic steel cars' },
            { id: 'D', label: 'Because ramp height shouldn’t matter in science' }
          ],
          answer: 'A'
        },
        hints: ['Check how many things changed in that experiment.', 'Should you change car weight AND surface at the same time?', 'No! Keep the exact same car and ramp slope as control variables.'],
        explanation: 'Changing two variables at once ruins a fair test—only the surface should vary.'
      }
    ]
  },

  // =========================================================================
  // UNIT 4 — Y3 ROCKS: Rocks, Soils & Fossils
  // =========================================================================
  {
    id: 'sci_unit_y3_rocks',
    yearGroup: 'year3',
    topicId: 'sci_y3_rocks',
    objectiveId: 'science.year3.rocks_fossils',
    domain: 'Earth & Chemistry',
    diagramKind: 'rock_fossil',
    genre: 'Year 3 Science · Study Guide',
    title: 'Three Natural Rock Families & How Fossils Form',
    paragraphs: [
      'Igneous rocks (like hard granite and glassy basalt) form when scorching melted magma cools and solidifies inside Earth or after volcanic eruptions.',
      'Sedimentary rocks (like chalk, limestone, and sandstone) form over millions of years as mud, sand grains, and broken shells settle in sea layers and press solid.',
      'Metamorphic rocks (like marble and roof slate) are older rocks transformed deep underground by extreme heat and crushing pressure without completely melting.',
      'Fossils form inside soft sedimentary mud when buried skeletons or shells rot slowly away and dissolved minerals replace every detail as hard rock.'
    ],
    keyWords: ['igneous', 'sedimentary', 'metamorphic', 'fossil', 'soil', 'permeable'],
    questions: [
      {
        id: 'y3_rk_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which type of rock forms when hot melted magma cools and hardens?',
        payload: {
          options: [
            { id: 'A', label: 'Sedimentary rock' },
            { id: 'B', label: 'Igneous rock' },
            { id: 'C', label: 'Metamorphic chalk' },
            { id: 'D', label: 'Compost soil' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 1 in the Study Guide.', 'Notice the "fire" link in the name (think ignite!).', 'Igneous rocks crystallise from cooled molten magma.'],
        explanation: 'Igneous comes from the Latin word for fire (*ignis*), cooling from magma or lava.'
      },
      {
        id: 'y3_rk_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the name of one sedimentary rock listed in point 2.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['chalk', 'limestone', 'sandstone'] },
        hints: ['Read the opening of Point 2.', 'Check the examples inside brackets.', 'Any of chalk, limestone, or sandstone fits cleanly!'],
        explanation: 'Chalk, limestone, and sandstone build up in pressed sedimentary layers.'
      },
      {
        id: 'y3_rk_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete how marble and slate are created deep below Earth’s surface:',
        payload: {
          sentenceParts: ['Metamorphic rocks form when existing rocks change shape and crystals under ', '.'],
          options: [
            'extreme heat and crushing pressure',
            'cool ocean waves and bright sunlight',
            'gentle wind blowing dandelion seeds',
            'magnetic poles attracting copper coins'
          ],
          answer: 'extreme heat and crushing pressure'
        },
        hints: ['Check Point 3 carefully.', 'Did they melt into liquid lava, or bake under intense squashing and heat?', 'Extreme underground heat and pressure transform them into metamorphic rock.'],
        explanation: '"Metamorphic" means changed form—baked and squeezed underground without melting.'
      },
      {
        id: 'y3_rk_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which natural rock group almost ALL animal and shell fossils are found inside?',
        payload: {
          options: [
            { id: 'A', label: 'Scorching molten igneous lava' },
            { id: 'B', label: 'Soft-layered sedimentary rock' },
            { id: 'C', label: 'Plastic slate tiles' },
            { id: 'D', label: 'Pure iron nuggets' }
          ],
          answer: 'B'
        },
        hints: ['Read Point 4 carefully.', 'Intense volcanic lava or deep crushing heat usually destroys delicate shells!', 'Gentle mud and sand layers preserve shapes cleanly.'],
        explanation: 'Gentle underwater mud layers bury remains without melting them, creating sedimentary fossils.'
      },
      {
        id: 'y3_rk_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'If you drip 5 drops of water onto sandstone and chalk vs smooth granite, water soaks slowly into chalk while sitting on top of granite. Which scientific property does chalk show?',
        payload: {
          options: [
            { id: 'A', label: 'Permeable — tiny gaps between grains allow water in' },
            { id: 'B', label: 'Impermeable — completely waterproof surface' },
            { id: 'C', label: 'Magnetic — pulling raindrops down' },
            { id: 'D', label: 'Translucent — shining light cleanly' }
          ],
          answer: 'A'
        },
        hints: ['Look at Key Vocabulary ("permeable").', 'Rocks made from loosely packed grains soak up water through tiny pores.', 'Permeable means water can pass into it; impermeable means waterproof.'],
        explanation: 'Sandstone and chalk have tiny pore spaces, making them permeable; interlocking granite crystals are impermeable.'
      },
      {
        id: 'y3_rk_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why do British builders choose slate for pitched house roofs instead of soft chalk?',
        payload: {
          options: [
            { id: 'A', label: 'Slate splits neatly into flat thin waterproof sheets that resist winter rain' },
            { id: 'B', label: 'Slate glows in the dark like amber lanterns' },
            { id: 'C', label: 'Chalk is far too hard to cut into small bricks' },
            { id: 'D', label: 'Slate attracts bees and dandelions to roofs' }
          ],
          answer: 'A'
        },
        hints: ['Compare slate (metamorphic, waterproof/impermeable, flat splitting) with soft crumbly chalk.', 'What happens to porous chalk in heavy rain and frost?', 'Waterproof split slate keeps roofs dry for centuries.'],
        explanation: 'Slate is impermeable, tough, and cleaves cleanly into flat weatherproof tiles.'
      },
      {
        id: 'y3_rk_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Explain what soil actually consists of in Year 3 science:',
        payload: {
          sentenceParts: ['Healthy soil is a mixture of tiny worn rock particles, air, water, and ', '.'],
          options: [
            'rotted dead plant and animal organic matter (humus)',
            'solid melted lava droplets cooled today',
            'pure magnetic nickel nails',
            'opaque glass mirrors'
          ],
          answer: 'rotted dead plant and animal organic matter (humus)'
        },
        hints: ['Think of garden soil vs plain beach sand or crushed gravel.', 'Earthworms and leaves enrich crumbly brown topsoil.', 'Weathered rock grains mixed with organic matter (humus), air, and water make soil.'],
        explanation: 'Soil combines weathered minerals with decayed organic matter, water, and air pockets.'
      },
      {
        id: 'y3_rk_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Put the steps of fossil formation in the CORRECT chronological order:',
        payload: {
          options: [
            { id: 'A', label: '1. Animal dies -> 2. Soft mud layers bury shell -> 3. Hard parts dissolve as minerals turn into rock -> 4. Erosion exposes fossil' },
            { id: 'B', label: '1. Minerals turn into stone -> 2. Shell swims in lava -> 3. Mud melts -> 4. Roots drink chalk' },
            { id: 'C', label: '1. Mud washes away -> 2. Animal grows feathers -> 3. Slate breaks -> 4. Magma boils fossil' },
            { id: 'D', label: '1. Volcano erupts on shell -> 2. Shell becomes granite instantly -> 3. Ice melts fossil' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 and the Fossil Layers SVG diagram.', 'Burial under gentle sediment must happen BEFORE mineral replacement over ages.', 'Option A accurately captures death -> burial -> mineralisation -> exposure.'],
        explanation: 'Fossilisation requires rapid sediment burial, long mineral replacement, and eventual rock uplift/erosion.'
      },
      {
        id: 'y3_rk_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Look at the Fossil Layers diagram. Fossil shells sit in Layer 2, while simple coral sits deeper below in untouched Layer 1. What can a geologist infer?',
        payload: {
          options: [
            { id: 'A', label: 'Layer 1 formed first, so the deeper simple coral is OLDER than the shells in Layer 2' },
            { id: 'B', label: 'Layer 1 formed last because heavy shells floated upward through rock' },
            { id: 'C', label: 'Both layers must have cooled from red magma yesterday' },
            { id: 'D', label: 'Coral lived inside trees rather than ancient seas' }
          ],
          answer: 'A'
        },
        hints: ['Check Layer 1 vs Layer 3 labels in the Fossil diagram!', 'New sand and mud settle ON TOP of older buried layers.', 'Therefore deeper undisturbed rock layers hold older fossils!'],
        explanation: 'Because sediments stack bottom-up, lower undisturbed strata are older than upper layers.'
      },
      {
        id: 'y3_rk_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'When vinegar (a mild acid) bubbles and fizzes onto white limestone rock, what does that test help you do?',
        payload: {
          options: [
            { id: 'A', label: 'Compare chemical rock properties and identify calcium carbonate rocks like limestone or chalk' },
            { id: 'B', label: 'Turn hard granite into liquid volcanic basalt' },
            { id: 'C', label: 'Check whether limestone conducts electricity in a loop' },
            { id: 'D', label: 'Measure how far toy cars roll down slate' }
          ],
          answer: 'A'
        },
        hints: ['Geologists test rocks by scratch hardness, water permeability, and weak acid reaction.', 'Chalk and limestone react briskly with mild acid, releasing fizzing gas bubbles.', 'Simple field tests classify unknown rock samples scientifically.'],
        explanation: 'Fizzing in mild acid is a diagnostic test identifying carbonate rocks like limestone and chalk.'
      },
      {
        id: 'y3_rk_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 4 explaining what replaces buried shells slowly to turn them into rock.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['dissolved minerals'] },
        hints: ['Read the second half of Point 4 carefully.', 'What seeps through porous rock pores to fill empty fossil moulds?', '"dissolved minerals" crystallise inside every tiny cavity.'],
        explanation: 'Groundwater carries dissolved minerals that harden into exact stone replicas.'
      },
      {
        id: 'y3_rk_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Sandy soil drains water rapidly like a sieve, whereas heavy clay soil traps thick puddles after rain. Which soil mixes BOTH good drainage AND moisture-holding nutrients?',
        payload: {
          options: [
            { id: 'A', label: 'Loam soil—a balanced blend of sand, clay, and rich organic humus' },
            { id: 'B', label: 'Solid impermeable granite slabs' },
            { id: 'C', label: 'Pure dry beach pebbles with zero humus' },
            { id: 'D', label: 'Metamorphic slate dust' }
          ],
          answer: 'A'
        },
        hints: ['Pure sand dries too fast; pure clay waterlogs plant roots.', 'Gardeners prize a balanced middle soil mix called loam.', 'Loam balances drainage and nutrient moisture ideally.'],
        explanation: 'Loam mixes coarse sand (drainage), fine clay, and humus (nutrients + moisture).'
      }
    ]
  }
];
