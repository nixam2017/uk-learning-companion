/**
 * Year 6 UK National Curriculum Science Study Units (4 topics x 12 questions = 48 items).
 */

export const Y6_SCIENCE_UNITS = [
  // =========================================================================
  // UNIT 5 — Y6 ELECTRICITY: Circuits & Brightness
  // =========================================================================
  {
    id: 'sci_unit_y6_circuits',
    yearGroup: 'year6',
    topicId: 'sci_y6_circuits',
    objectiveId: 'science.year6.electricity_circuits',
    domain: 'Physics',
    diagramKind: 'circuit_series',
    genre: 'Year 6 Science · Study Guide',
    title: 'Circuit Symbols, Voltage & Brightness in Series Loops',
    hook: 'Why can two identical 1.5 V cells make a torch bulb gleam twice as fiercely, while unscrewing ONE dusty bulb on old fairy lights plunges the whole Christmas tree dark?',
    takeaways: [
      'Draw standard KS2 circuit diagrams cleanly with straight-line symbols',
      'Predict brightness and buzzer volume when adding cells vs adding bulbs',
      'Diagnose breaks, reversed cells, conductors, and electrical insulators'
    ],
    deepDive: [
      {
        heading: 'Standard International Symbols',
        detail: 'Engineers draw orthogonal straight wires connecting clean symbols: tall-thin/short-thick bar pair = cell (multiple pairs = battery), X inside circle = bulb, diagonal hinged switch = open/closed break, M inside circle = motor.',
        example: 'An open switch leaves a visible diagonal gap in the line—showing instantly why current stops everywhere.'
      },
      {
        heading: 'Cell Voltage vs Series Load',
        detail: 'Extra cells aligned + to − sum their voltage push (e.g. 1.5 V + 1.5 V = 3 V), boosting bulb brightness or buzzer loudness. Adding extra bulbs in the same single series path forces components to share voltage, making each glow dimmer.',
        example: 'Connecting two 1.5 V cells backwards (+ facing +) cancels push to 0 V so nothing lights!'
      },
      {
        heading: 'Conductors, Insulators & Fair Testing',
        detail: 'Metals (copper, aluminium, steel) plus graphite allow current to flow freely; plastics, rubber, dry wood, and air are insulators keeping dangerous mains currents away from fingers.',
        example: 'Copper wire sits wrapped inside flexible PVC insulation so electricity stays safely inside cables.'
      }
    ],
    didYouKnow: [
      'Thomas Edison and Joseph Swan raced to perfect long-lasting incandescent filament bulbs—modern LEDs use a tiny fraction of that wasted heat energy.',
      'Pencil “lead” is actually graphite (carbon), which conducts electricity smoothly in circuit tests!'
    ],
    myths: [
      {
        myth: 'Electricity gets “used up” by the first bulb so the second bulb receives less and glows dimmer.',
        truth: 'The EXACT same current flows past every spot around a series loop; adding a second bulb raises total resistance in the whole path so BOTH bulbs share energy equally and dim identically.'
      },
      {
        myth: 'A single battery and one copper wire touched to just one bottom terminal of a bulb will make it light.',
        truth: 'Current only moves round a COMPLETE unbroken loop returning from one cell terminal right back to the opposite end.'
      }
    ],
    miniCheck: {
      question: 'You have 1 cell, 1 buzzer, and 1 bulb in a single series loop. You remove the bulb and connect the wire straight back to the buzzer. How does the buzzer change?',
      options: [
        'It sounds louder because the buzzer no longer shares cell voltage with the bulb.',
        'It stops buzzing completely because the bulb is missing.',
        'It turns green.'
      ],
      correctIndex: 0,
      explanation: 'Removing the bulb reduces series resistance so the buzzer receives the cell’s full push and buzzes louder!'
    },
    glossary: [
      { term: 'Voltage', meaning: 'Electrical push supplied by cells/batteries, measured in Volts (V).', example: 'Two 1.5 V cells in series supply 3 V.' },
      { term: 'Series Circuit', meaning: 'A single continuous loop where all current passes through every component one after another.', example: 'One loose bulb breaks an entire series string.' },
      { term: 'Conductor', meaning: 'Material allowing electrical current to pass easily (metals, graphite).', example: 'Copper core carries household power.' },
      { term: 'Insulator', meaning: 'Material resisting electric flow safely (rubber, plastic, glass, air).', example: 'Rubber gloves protect line engineers.' }
    ],
    paragraphs: [
      'A complete circuit requires an unbroken closed loop of conductors connecting a power source (cell or battery) back to itself through components.',
      'Adding extra cells raises total voltage (electrical push), increasing bulb brightness or buzzer volume—though too many cells can blow a delicate filament.',
      'Adding extra bulbs in a single series loop makes all bulbs dimmer because every component shares the same fixed voltage and slows total current.',
      'Recognised circuit diagrams use straight-line rectangles and universal symbols: a tall thin line plus a short thick line represents one cell, and a circle with a cross represents a bulb.'
    ],
    keyWords: ['voltage', 'series circuit', 'symbol', 'conductor', 'complete loop'],
    questions: [
      {
        id: 'y6_cir_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'In standard UK KS2 circuit diagrams, which symbol shows ONE single cell?',
        payload: {
          options: [
            { id: 'A', label: 'A circle containing a diagonal cross (✕)' },
            { id: 'B', label: 'One tall thin line parallel to one short thick line' },
            { id: 'C', label: 'A capital M inside a circle' },
            { id: 'D', label: 'A small rectangle containing three triangles' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 4 and the top wire of the Circuit diagram.', 'Circle-with-cross is a bulb; M-in-circle is a motor.', 'One tall thin (+) line paired with a short thick (−) line draws one cell.'],
        explanation: 'A single tall-thin + short-thick pair marks a single 1.5 V cell; multiple pairs form a battery.'
      },
      {
        id: 'y6_cir_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the exact scientific word in point 2 meaning electrical push from the cells.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['voltage'] },
        hints: ['Look at the opening sentence of Point 2.', 'Adding cells raises this electrical measurement (measured in Volts).', '"voltage" pushes current harder around the circuit.'],
        explanation: 'Voltage measures the electrical push driving current from cells/batteries.'
      },
      {
        id: 'y6_cir_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete why an open switch turns off a buzzer in a single series loop:',
        payload: {
          sentenceParts: ['Opening a switch turns components off because it ', '.'],
          options: [
            'breaks the closed conducting loop so current stops everywhere',
            'doubles the voltage inside the battery instantly',
            'reverses North and South magnetic poles',
            'absorbs light through opaque wood'
          ],
          answer: 'breaks the closed conducting loop so current stops everywhere'
        },
        hints: ['Check Point 1 carefully.', 'An open switch creates an air gap—air is an insulator!', 'Breaking the loop stops electrical current flow instantly.'],
        explanation: 'Current only flows through a closed loop; an open switch interrupts the circuit.'
      },
      {
        id: 'y6_cir_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Look at Point 3. If you insert a SECOND bulb into a single loop powered by one 1.5 V cell, how do the bulbs shine?',
        payload: {
          options: [
            { id: 'A', label: 'Both bulbs shine brighter than before' },
            { id: 'B', label: 'Both bulbs shine dimmer because they share the single cell’s energy' },
            { id: 'C', label: 'Only the bulb nearest the long line lights up' },
            { id: 'D', label: 'Both bulbs burst straight away' }
          ],
          answer: 'B'
        },
        hints: ['Re-read Point 3 in your Study Guide.', 'Two bulbs in series must share the fixed 1.5 V energy.', 'Both light up evenly, just noticeably dimmer.'],
        explanation: 'Adding bulbs in series increases total resistance and splits voltage equally, dimming both.'
      },
      {
        id: 'y6_cir_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'A pupil uses two 1.5 V cells facing EACH OTHER (+ touching +) instead of (+ to −). What happens when the switch closes?',
        payload: {
          options: [
            { id: 'A', label: 'The bulb stays off because opposing cell voltages cancel each other out' },
            { id: 'B', label: 'The bulb burns twice as brightly as normal' },
            { id: 'C', label: 'The switch sparks green water rays' },
            { id: 'D', label: 'The wire melts into glass instantly' }
          ],
          answer: 'A'
        },
        hints: ['Think of two equal pushes pointing directly against each other!', 'Normally cells line up + to − so pushes add together (1.5 + 1.5 = 3.0 V).', '+ pushing against + gives 1.5 − 1.5 = 0 V net push!'],
        explanation: 'Reversing one cell opposes the other’s push (1.5 V − 1.5 V = 0 V), leaving the bulb unlit.'
      },
      {
        id: 'y6_cir_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why MUST the outside handles of electricians’ pliers and wire sleeves be wrapped in plastic or rubber?',
        payload: {
          options: [
            { id: 'A', label: 'Because plastic and rubber are electrical insulators that block dangerous current from reaching hands' },
            { id: 'B', label: 'Because plastic increases cell voltage safely' },
            { id: 'C', label: 'Because rubber glows bright red in dark lofts' },
            { id: 'D', label: 'Because plastic acts as a stronger conductor than copper wire' }
          ],
          answer: 'A'
        },
        hints: ['Contrast electrical conductors (copper, steel) with electrical insulators.', 'Does plastic let electricity pass through into your skin?', 'No—insulating handles keep electric shocks away from hands.'],
        explanation: 'Rubber and plastic are electrical insulators preventing current flowing through people.'
      },
      {
        id: 'y6_cir_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Compare 3 Circuits (all components identical): Circuit X has 2 cells + 1 bulb; Circuit Y has 1 cell + 1 bulb; Circuit Z has 1 cell + 2 bulbs.',
        payload: {
          sentenceParts: ['Ordered from BRIGHTEST bulb to DIMMEST bulbs: ', '.'],
          options: [
            'Circuit X -> Circuit Y -> Circuit Z',
            'Circuit Z -> Circuit Y -> Circuit X',
            'Circuit Y -> Circuit X -> Circuit Z',
            'All three glow with identical brightness'
          ],
          answer: 'Circuit X -> Circuit Y -> Circuit Z'
        },
        hints: ['Which circuit pushes the MOST voltage per bulb?', 'X gives 2 cells to 1 bulb; Y gives 1 cell to 1 bulb; Z splits 1 cell across 2 bulbs.', 'Most per bulb = X > Y > Z!'],
        explanation: 'Voltage per bulb dictates brightness: 2 cells/1 bulb (X) > 1 cell/1 bulb (Y) > 1 cell/2 bulbs (Z).'
      },
      {
        id: 'y6_cir_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'In a string of 4 Christmas bulbs wired in ONE single series loop, Bulb 2 unscrews and loosens. What happens to Bulbs 1, 3, and 4?',
        payload: {
          options: [
            { id: 'A', label: 'All three remaining bulbs go out immediately because the loop is broken' },
            { id: 'B', label: 'Bulbs 1, 3, and 4 shine brighter because only 3 remain' },
            { id: 'C', label: 'Only Bulb 1 stays on while 3 and 4 go out' },
            { id: 'D', label: 'They start spinning like buzzers' }
          ],
          answer: 'A'
        },
        hints: ['Apply Point 1 carefully: is there ANY alternate branch around Bulb 2?', 'No—a single series loop relies on every link staying connected.', 'One unscrewed gap breaks the single path for every bulb.'],
        explanation: 'In a series loop, breaking the circuit at any single point halts current everywhere.'
      },
      {
        id: 'y6_cir_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Why do circuit engineers draw diagrams using neat rectangular straight lines with standard symbols rather than artistic 3D sketches of curly wires?',
        payload: {
          options: [
            { id: 'A', label: 'Universal symbols and straight-line grids let anyone anywhere read exact connections clearly without confusion' },
            { id: 'B', label: 'Because real copper wires refuse to carry electricity if curved' },
            { id: 'C', label: 'Because standard circles actually generate battery voltage on paper' },
            { id: 'D', label: 'Only because rulers look colourful on chalkboards' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 carefully.', 'Would a cluttered photo of tangled crocodile clips be easy to troubleshoot quickly?', 'Standard symbols create a clear, international technical language.'],
        explanation: 'Standardised orthogonal diagrams eliminate wire tangles so faults and paths stay unmistakable.'
      },
      {
        id: 'y6_cir_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Leo tests two unknown rods—Rod P and Rod Q—inside a gap in a circuit with a lit indicator bulb. The bulb lights when Rod P bridges the gap, but stays dark with Rod Q. What is Rod P?',
        payload: {
          options: [
            { id: 'A', label: 'An electrical conductor (such as graphite, copper, aluminium, or iron)' },
            { id: 'B', label: 'An electrical insulator (such as plastic or wooden pencil coating)' },
            { id: 'C', label: 'An open switch always blocking current' },
            { id: 'D', label: 'Non-magnetic sedimentary chalk' }
          ],
          answer: 'A'
        },
        hints: ['If the indicator bulb lights, did electricity flow across Rod P?', 'Materials allowing electrical charge to flow through are conductors (including pencil-lead graphite!).', 'Rod P completed the circuit cleanly as an electrical conductor.'],
        explanation: 'Completing the test loop proves Rod P conducts electricity; Rod Q is an insulator.'
      },
      {
        id: 'y6_cir_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the three words in point 2 warning what can happen if too many cells overload a small bulb.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['blow a delicate filament', 'delicate filament'] },
        hints: ['Check the final words of Point 2.', 'When huge current heats the thin wire inside a tiny 1.5 V bulb too fast...', 'Too much voltage can "blow a delicate filament" (snap the glowing wire).'],
        explanation: 'Exceeding rated voltage overheats and snaps ("blows") a bulb’s fragile filament.'
      },
      {
        id: 'y6_cir_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Mia wants to investigate: "Does longer copper wire make a series bulb dimmer?" To guarantee a fair test, what single change should she make between trials?',
        payload: {
          options: [
            { id: 'A', label: 'Change only wire length (e.g. 20 cm, 60 cm, 120 cm) while keeping the same cell voltage, same bulb, and same wire thickness' },
            { id: 'B', label: 'Use 1 cell with short copper wire and 3 cells with long steel wire' },
            { id: 'C', label: 'Swap to a buzzer half-way through measuring brightness' },
            { id: 'D', label: 'Change wire thickness and length simultaneously' }
          ],
          answer: 'A'
        },
        hints: ['Hold voltage, bulb, wire metal, and thickness constant.', 'Vary ONLY wire length cleanly.', 'Option A cleanly isolates wire length.'],
        explanation: 'Changing wire length alone while fixing cell, metal type, thickness, and bulb preserves fair testing.'
      }
    ]
  },

  // =========================================================================
  // UNIT 6 — Y6 CIRCULATION: Heart & Circulatory System
  // =========================================================================
  {
    id: 'sci_unit_y6_circulation',
    yearGroup: 'year6',
    topicId: 'sci_y6_circulation',
    objectiveId: 'science.year6.circulation_heart',
    domain: 'Biology',
    diagramKind: 'circulation_loop',
    genre: 'Year 6 Science · Study Guide',
    title: 'Heart, Blood Vessels & Keeping the Body Healthy',
    hook: 'Your fist-sized heart pumps roughly 7,000 litres of blood every single day across over 95,000 km of tiny branching blood vessels—enough tubing to circle Earth more than twice!',
    takeaways: [
      'Trace oxygen-rich vs deoxygenated blood through heart, lungs, and muscles',
      'Distinguish arteries (away), veins (valves back), and microscopic capillaries',
      'Explain how diet, exercise, water, and harmful drugs affect heart health'
    ],
    deepDive: [
      {
        heading: 'The Double Pump Circulation',
        detail: 'Doctor William Harvey discovered blood travels in one continuous loop driven by two side-by-side heart chambers: the right half pumps used blood gently next door to the lungs to swap waste carbon dioxide for oxygen; the thick left muscle pumps fresh oxygenated blood powerfully round the whole body.',
        example: 'Your left chest ventricle wall is ~3 times thicker than the right side because it must push blood from your scalp down to your toes!'
      },
      {
        heading: 'Three Vessel Highways: Arteries, Veins, Capillaries',
        detail: 'Arteries carry high-pressure surging blood AWAY from the heart inside thick elastic walls. Microscopic capillaries just one cell thin reach every tissue to hand off oxygen, water, and digested sugars. Valve-lined veins guide lower-pressure blood safely BACK uphill to the heart.',
        example: 'Feel your wrist radial artery beat in time with every left-ventricle squeeze!'
      },
      {
        heading: 'Nutrients, Water & Healthy Lifestyle Choices',
        detail: 'Digested sugars and amino acids cross small-intestine walls straight into capillaries, dissolved in liquid blood plasma. Regular aerobic exercise strengthens heart muscle; whereas smoking, excess alcohol, and saturated fats narrow arteries and starve muscles of oxygen.',
        example: 'Trained cyclists have lower resting heart rates (~50 bpm) because each stronger heartbeat pumps far more blood per squeeze.'
      }
    ],
    didYouKnow: [
      'Deoxygenated blood is NOT actually bright blue inside your body—it turns dark maroon-red; veins look bluish only because skin absorbs light wavelengths differently.',
      'Your body replaces millions of red blood cells inside bone marrow every single second.'
    ],
    myths: [
      {
        myth: 'Digested food slides through separate hollow pipes directly into leg muscles.',
        truth: 'Almost all dissolved nutrients and water travel inside liquid bloodstream plasma pumped through arteries and capillaries.'
      },
      {
        myth: 'Your heart beats fast during PE ONLY because lungs need shaking.',
        truth: 'Working muscle cells burn sugars and oxygen rapidly—faster beats rush oxygen in and sweep waste carbon dioxide out.'
      }
    ],
    miniCheck: {
      question: 'Which blood vessel matches its exact structural feature?',
      options: [
        'Arteries: thin walls containing one-way valves to stop backward sliding',
        'Capillaries: tiny one-cell-thin exchange network beside tissues where oxygen and sugars pass into cells',
        'Veins: giant thick elastic hoses spurting straight out from the left heart chamber'
      ],
      correctIndex: 1,
      explanation: 'Microscopic thin-walled capillaries wrap closely around body tissues to exchange oxygen, water, and nutrients!'
    },
    glossary: [
      { term: 'Arteries', meaning: 'Thick-walled elastic blood vessels carrying high-pressure blood AWAY from the heart.', example: 'Feel your carotid neck artery pulse.' },
      { term: 'Veins', meaning: 'Thinner blood vessels lined with one-way valves returning blood cleanly back toward the heart.', example: 'Leg veins rely on valves and calf squeezing.' },
      { term: 'Capillaries', meaning: 'Microscopic blood vessels linking arteries to veins right beside cells.', example: 'Oxygen crosses capillary walls into thigh muscle.' },
      { term: 'Oxygenated', meaning: 'Blood freshly loaded with oxygen after sweeping through air-filled lungs.', example: 'Oxygen-rich red blood nourishes brains and muscles.' }
    ],
    paragraphs: [
      'The human circulatory system consists of the muscular heart, blood, and branching blood vessels carrying oxygen, water, and nutrients around every cell.',
      'The heart beats continuously in a double pump: one side sends dark deoxygenated blood to the lungs to gather oxygen, while the stronger side pumps oxygen-rich blood to the body.',
      'Thick-walled arteries carry high-pressure blood AWAY from the heart, thinner veins with valves return blood BACK toward the heart, and microscopic capillaries exchange gases and food.',
      'During brisk exercise, heart rate and breathing speed up so working muscles receive extra oxygen and remove waste carbon dioxide faster.'
    ],
    keyWords: ['arteries', 'veins', 'capillaries', 'oxygenated', 'double pump', 'nutrients'],
    questions: [
      {
        id: 'y6_hr_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which blood vessels carry high-pressure blood AWAY from the heart?',
        payload: {
          options: [
            { id: 'A', label: 'Thick-walled arteries' },
            { id: 'B', label: 'Valve-lined veins' },
            { id: 'C', label: 'Plant xylem tubes' },
            { id: 'D', label: 'Windpipe bronchial tubes' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully ("Arteries = Away").', 'Notice which vessels have thick muscular walls for strong beats.', 'Arteries carry blood away from the heart.'],
        explanation: 'A useful memory hook: Arteries go Away from the heart; Veins return.'
      },
      {
        id: 'y6_hr_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the exact scientific name in point 3 for the tiny microscopic vessels where oxygen and food pass into cells.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['capillaries', 'microscopic capillaries'] },
        hints: ['Look near the end of Point 3.', 'They connect arteries to veins with ultra-thin walls one cell thick.', '"capillaries" exchange gases and dissolved nutrients.'],
        explanation: 'Capillaries reach right beside body cells so oxygen and nutrients diffuse easily.'
      },
      {
        id: 'y6_hr_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete why veins contain tiny one-way flaps called valves:',
        payload: {
          sentenceParts: ['Valves inside veins keep slower-moving blood ', '.'],
          options: [
            'flowing steadily forward toward the heart without sliding backward',
            'heating up faster than water near arteries',
            'turning directly into bright red muscle fibres',
            'leaving the human lungs out into cold air'
          ],
          answer: 'flowing steadily forward toward the heart without sliding backward'
        },
        hints: ['Notice Point 3 compares thick high-pressure arteries vs lower-pressure veins returning uphill from feet.', 'One-way flaps work like swing doors preventing backward flow.', 'Valves prevent backflow on blood’s return trip.'],
        explanation: 'Veins operate at lower blood pressure, so one-way valves prevent blood pooling backward.'
      },
      {
        id: 'y6_hr_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'According to Point 2, why does the heart send blood to the LUNGS first before pumping it around the body?',
        payload: {
          options: [
            { id: 'A', label: 'So blood collects fresh oxygen and releases waste carbon dioxide before travelling to muscles' },
            { id: 'B', label: 'So lungs can cool blood below freezing temperature' },
            { id: 'C', label: 'So blood turns into calcium inside rib bones' },
            { id: 'D', label: 'So nutrients from food vanish inside lung tissue' }
          ],
          answer: 'A'
        },
        hints: ['Read Point 2 and look at the blue-to-red Circulation loop diagram.', 'What gas do our lungs breathe in for cells to burn energy?', 'Lungs top up red blood cells with vital oxygen!'],
        explanation: 'Blood swaps carbon dioxide for fresh oxygen inside the lungs before heading to body organs.'
      },
      {
        id: 'y6_hr_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why is the LEFT side of the human heart muscle noticeably thicker than the RIGHT side?',
        payload: {
          options: [
            { id: 'A', label: 'The right side only pumps a short step to the nearby lungs, whereas the left side must push blood all the way from head to toe' },
            { id: 'B', label: 'Because most people write with their left hands' },
            { id: 'C', label: 'Because left lungs take up less room inside the stomach' },
            { id: 'D', label: 'Because veins only plug into the left foot' }
          ],
          answer: 'A'
        },
        hints: ['Compare the two journeys described in Point 2!', 'Heart -> Lungs is right next door; Heart -> entire body requires huge pressure.', 'Stronger muscle generates the high pressure needed to reach toes and brain.'],
        explanation: 'Pumping blood throughout the entire body demands far greater muscular force than reaching nearby lungs.'
      },
      {
        id: 'y6_hr_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Notice how food and water enter the body through digestion in the small intestine. How do digested sugars and water actually reach active leg muscles?',
        payload: {
          options: [
            { id: 'A', label: 'They absorb into surrounding capillaries and dissolve into circulating blood carried around the body' },
            { id: 'B', label: 'Solid crumbs fall directly through empty hollow bones' },
            { id: 'C', label: 'Lungs breathe food crumbs into muscle arteries' },
            { id: 'D', label: 'Muscles stay alive without ever needing digested food' }
          ],
          answer: 'A'
        },
        hints: ['Combine Point 1 (blood transports water and nutrients) with Point 3 (capillaries exchange food).', 'Liquid plasma and vessels act like the body’s delivery network.', 'Nutrients pass across gut capillaries directly into bloodstream delivery.'],
        explanation: 'The bloodstream delivers absorbed nutrients and water right into capillary beds feeding muscles.'
      },
      {
        id: 'y6_hr_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Explain what happens to pulse rate during a 2-minute sprint in PE:',
        payload: {
          sentenceParts: ['During running, your pulse beats faster because leg muscles need ', '.'],
          options: [
            'extra oxygen and energy food delivered swiftly while waste carbon dioxide clears fast',
            'all heart valves locked closed until resting begins',
            'deoxygenated blue blood stored permanently inside ribs',
            'fewer red blood cells passing the lungs'
          ],
          answer: 'extra oxygen and energy food delivered swiftly while waste carbon dioxide clears fast'
        },
        hints: ['Check Point 4 on the Study Guide.', 'More work = higher energy demand inside working muscle cells.', 'Pumping blood faster delivers more oxygen and clears carbon dioxide rapidly.'],
        explanation: 'Hard-working muscles burn more fuel and oxygen, so heart rate speeds up supply and cleanup.'
      },
      {
        id: 'y6_hr_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why can smoking tobacco, a diet very high in saturated fats, and zero physical exercise harm the circulatory system over years?',
        payload: {
          options: [
            { id: 'A', label: 'Fatty deposits can narrow arteries and harmful smoke chemicals reduce oxygen carried by blood, straining the heart' },
            { id: 'B', label: 'Exercise turns elastic arteries into brittle sedimentary rock' },
            { id: 'C', label: 'Tobacco makes lungs absorb triple the oxygen effortlessly' },
            { id: 'D', label: 'Drinking water blocks blood inside healthy veins' }
          ],
          answer: 'A'
        },
        hints: ['Connect Year 6 Lifestyle learning: diet, exercise, drugs/smoke.', 'Think of narrowed pipes forcing a pump to work harder with less oxygen.', 'Healthy balanced food and regular movement keep heart muscle and elastic vessels clear.'],
        explanation: 'Aerobic exercise strengthens heart muscle, whereas excess artery plaque and smoking restrict oxygen supply.'
      },
      {
        id: 'y6_hr_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Look at the Circulation Loop SVG. If blood leaves the lungs bright oxygenated red, why does blood returning to the lungs from toes contain lower oxygen?',
        payload: {
          options: [
            { id: 'A', label: 'Body cells absorbed oxygen through capillaries for respiration while blood picked up waste carbon dioxide' },
            { id: 'B', label: 'Thick artery walls spilled all the oxygen onto the skin surface' },
            { id: 'C', label: 'Heart valves destroyed red blood cells completely at rest' },
            { id: 'D', label: 'Lungs forgot to circulate air into the stomach' }
          ],
          answer: 'A'
        },
        hints: ['Follow the red arrow -> Body Cells -> blue arrow.', 'What did Body Cells take out of that rich red blood?', 'Cells used oxygen to release energy and returned carbon dioxide to travel back to lungs.'],
        explanation: 'Respiring tissues consume delivered oxygen and load carbon dioxide onto returning venous blood.'
      },
      {
        id: 'y6_hr_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Two Year 6 classmates count their resting pulse for 15 seconds and multiply by 4. Child A measures 72 bpm; after 3 minutes of skipping, it hits 132 bpm; 5 minutes after sitting calmly, it drops back to 76 bpm. Why does quicker recovery to resting pulse show good fitness?',
        payload: {
          options: [
            { id: 'A', label: 'A well-trained heart muscle pumps more blood per beat and clears oxygen debt efficiently' },
            { id: 'B', label: 'It shows Child A’s lungs stopped breathing after skipping' },
            { id: 'C', label: 'It proves veins stopped returning blood after sitting down' },
            { id: 'D', label: 'Resting heart rate should always equal 15 bpm when fit' }
          ],
          answer: 'A'
        },
        hints: ['Compare how fit athlete hearts pump strongly vs untrained pumps.', 'Faster recovery means the circulatory system restores normal oxygen balance swiftly.', 'Strong trained heart muscle handles exercise stress and recovers rapidly.'],
        explanation: 'Rapid pulse recovery indicates strong cardiac stroke volume and efficient oxygen replenishment.'
      },
      {
        id: 'y6_hr_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word waste gas in point 4 removed faster during exercise.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['carbon dioxide'] },
        hints: ['Check the final words of Point 4.', 'It is the gas we breathe out when muscles work hard.', '"carbon dioxide" travels back to the lungs to be exhaled.'],
        explanation: 'Active respiration generates excess carbon dioxide carried back to the lungs by blood.'
      },
      {
        id: 'y6_hr_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Class 6 tests how exercise changes pulse rate across 3 activities (reading, brisk walking, star jumps). To ensure reliable scientific data, what should they do?',
        payload: {
          options: [
            { id: 'A', label: 'Measure resting pulse first, exercise for an identical 2 minutes each time, rest fully between tests, and repeat for a fair average' },
            { id: 'B', label: 'Let one child read for 10 seconds while another does star jumps for 5 minutes right on top' },
            { id: 'C', label: 'Measure pulse on knees for walking and wrist for reading' },
            { id: 'D', label: 'Change timer length for every single activity' }
          ],
          answer: 'A'
        },
        hints: ['Think Working Scientifically: fair controls + repeat readings!', 'How do you stop previous exercise inflating the next activity’s reading?', 'Return to baseline resting pulse first, fix duration, and average multiple tests.'],
        explanation: 'Returning to baseline, holding exercise time fixed, and repeating measurements prevents muddled data.'
      }
    ]
  },

  // =========================================================================
  // UNIT 7 — Y6 EVOLUTION: Evolution & Inheritance
  // =========================================================================
  {
    id: 'sci_unit_y6_evolution',
    yearGroup: 'year6',
    topicId: 'sci_y6_evolution',
    objectiveId: 'science.year6.evolution_adaptation',
    domain: 'Biology',
    diagramKind: 'evolution_adaptation',
    genre: 'Year 6 Science · Study Guide',
    title: 'Fossils, Inherited Traits & Natural Selection',
    hook: 'Why do Galapagos giant tortoises, tiny British peppered moths, and Arctic polar bears match their homes so uncannily—and how do fossils hidden inside cliffs tell that epic story?',
    takeaways: [
      'Separate genetic inheritance from acquired scars or learned skills',
      'Connect habitat adaptations directly to survival and reproduction',
      'Follow how Darwin’s Natural Selection transforms populations across generations'
    ],
    deepDive: [
      {
        heading: 'Inheritance & Sibling Variation',
        detail: 'Living organisms pass half their DNA instructions from each parent—so puppies or human brothers look similar without being identical clones! Meanwhile injuries, scars, tattoos, dyed fur, or speaking Japanese are acquired after birth and never pass in DNA.',
        example: 'Two twin labradors share breeds yet carry slightly different fur patches and paw widths.'
      },
      {
        heading: 'Adaptations Fit Habitats',
        detail: 'Adaptations are physical or behavioural traits improving survival: polar bears pack white camouflage fur, thick insulating blubber, and snowshoe-wide soles; cacti swap thirsty broad leaves for slim moisture-saving needles and waxy trunks.',
        example: 'If an extreme adaptation stops matching sudden warming or habitat loss, species struggle to survive.'
      },
      {
        heading: 'Fossils, Darwin & Natural Selection',
        detail: 'Alfred Wallace and Charles Darwin uncovered how evolution happens over huge timescales: when food, predators, or climate squeeze a population, individuals born with helpful genetic variations survive longer, raise more young, and pass advantageous traits onward—leaving ancient fossil records in deeper strata.',
        example: 'In soot-blackened Victorian towns, naturally darker moths camouflaged better from hungry birds and soon outnumbered pale moths!'
      }
    ],
    didYouKnow: [
      'British palaeontologist Mary Anning’s fossil discoveries along Dorset inspired geologists worldwide decades before Darwin published his theory.',
      'Humans and modern chimpanzees still share roughly 98–99% of matching DNA sequence code!'
    ],
    myths: [
      {
        myth: 'A giraffe stretches its neck taller trying to nibble leaves, and baby giraffes inherit the stretched muscle.',
        truth: 'Individuals do not alter their DNA by stretching! Giraffes already born naturally taller reached food better during droughts, survived, and passed taller genes onward.'
      },
      {
        myth: 'Evolution transforms one individual fish into a frog inside its own single lifetime.',
        truth: 'Individual organisms never evolve—whole populations shift trait frequencies slowly over hundreds or thousands of generations.'
      }
    ],
    miniCheck: {
      question: 'Which trait below would an adult oak tree or parent fox pass genetically to its offspring?',
      options: [
        'A jagged scar on a fox’s left ear from bramble thorns',
        'A puppy learning how to fetch red rubber balls',
        'Leaf tooth shape or natural reddish fox tail fur colour'
      ],
      correctIndex: 2,
      explanation: 'Leaf shape and fur pigment sit inside inherited DNA; thorn scars and learned tricks are never genetically inherited.'
    },
    glossary: [
      { term: 'Inherited', meaning: 'Traits carried cleanly inside genetic DNA from biological parents to offspring.', example: 'Dimples and curly petals are inherited.' },
      { term: 'Variation', meaning: 'Natural small differences among individuals belonging to the same species.', example: 'Galapagos finches showed natural variation in beak thickness.' },
      { term: 'Adaptation', meaning: 'An inherited feature helping a living thing thrive inside a particular environment.', example: 'Webbed duck feet aid swift swimming.' },
      { term: 'Natural Selection', meaning: 'Gradual process where individuals better adapted to their environment survive and reproduce more successfully.', example: 'Antibiotic resistance evolves in bacteria via selection.' }
    ],
    paragraphs: [
      'Living things produce offspring of the same kind, yet normally children vary slightly from their parents rather than being identical clones.',
      'Some characteristics are inherited genetically from parents (like eye colour or beak shape), while acquired skills (like scars, dyed hair, or riding a bike) are NOT passed down in DNA.',
      'Plants and animals develop specialised adaptations fitting their habitats—such as polar bears’ thick insulating blubber or desert cacti’s water-storing stems and needle spines.',
      'Over millions of years, natural selection lets individuals with helpful variations survive longer and pass those useful traits onward, leaving a fossil record of gradual change.'
    ],
    keyWords: ['inherited', 'variation', 'adaptation', 'natural selection', 'fossil record'],
    questions: [
      {
        id: 'y6_ev_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which feature is an INHERITED characteristic passed naturally from parents rather than learned after birth?',
        payload: {
          options: [
            { id: 'A', label: 'Natural eye colour and ear shape' },
            { id: 'B', label: 'A scraped scar on a knee from cycling' },
            { id: 'C', label: 'Speaking French learned at school' },
            { id: 'D', label: 'Dyed bright blue hair dye' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 in the Study Guide carefully.', 'Scars, hair dye, and learned sports are NOT encoded in parents’ DNA.', 'Natural eye colour and facial shape come from genetic inheritance.'],
        explanation: 'Inherited traits are passed biologically from parents; learned skills and injuries are not.'
      },
      {
        id: 'y6_ev_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the exact term in point 4 naming the gradual survival advantage process over millions of years.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['natural selection'] },
        hints: ['Read the opening sentence of Point 4 carefully.', 'Look right after "Over millions of years,". ', '"natural selection" favours traits best suited to an environment.'],
        explanation: 'Charles Darwin and Alfred Wallace explained how natural selection shapes adapted species.'
      },
      {
        id: 'y6_ev_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Complete why desert cacti have thin sharp needle spines instead of broad flat leaves:',
        payload: {
          sentenceParts: ['Cactus spines are a desert adaptation reducing ', ' in scorching heat.'],
          options: [
            'water evaporation while protecting stored moisture from thirsty animals',
            'rock solidification under volcanic basalt',
            'oxygen absorption inside deep ocean mud',
            'voltage flowing along underground plant stems'
          ],
          answer: 'water evaporation while protecting stored moisture from thirsty animals'
        },
        hints: ['Check Point 3 carefully.', 'Large flat leaves lose lots of water vapour quickly in dry desert sun.', 'Thin spines conserve water AND deter hungry desert herbivores!'],
        explanation: 'Spines cut water loss massively and guard succulent water stores from grazers.'
      },
      {
        id: 'y6_ev_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'How can ancient fossils inside rocks help scientists understand evolution?',
        payload: {
          options: [
            { id: 'A', label: 'They reveal creatures that lived millions of years ago and show how body structures changed gradually across time' },
            { id: 'B', label: 'They let scientists hear recordings of ancient birds singing' },
            { id: 'C', label: 'They turn sandstone directly back into live plants' },
            { id: 'D', label: 'They prove every modern animal existed identically 500 million years ago' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 and link back to Year 3 rock strata.', 'Deeper older layers preserve extinct ancestors whose skeletons differ subtly from today’s animals.', 'Comparing fossils across rock ages traces gradual change over deep time.'],
        explanation: 'Fossil sequences document extinct species and step-by-step anatomical transitions.'
      },
      {
        id: 'y6_ev_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'In 19th-century soot-darkened industrial cities, dark speckled peppered moths survived far better against soot-stained tree bark than pale moths. Why did dark moths quickly outnumber pale moths?',
        payload: {
          options: [
            { id: 'A', label: 'Pale moths stood out clearly to hungry birds, while camouflaged dark moths survived to breed and pass dark wings on' },
            { id: 'B', label: 'Pale moths decided overnight to fly into volcanoes' },
            { id: 'C', label: 'Tree soot poisoned only male moths randomly' },
            { id: 'D', label: 'Pale moths washed dark soot onto their babies without genes' }
          ],
          answer: 'A'
        },
        hints: ['Check the 3-step Evolution flow SVG (Variation -> Selection -> Inherited)!', 'Notice both colours ALREADY existed naturally; bark colour shifted who got eaten by birds!', 'Camouflaged survivors reproduced more, spreading the dark-wing allele.'],
        explanation: 'Natural variation already included dark moths; soot changed predation pressure so more dark moths bred.'
      },
      {
        id: 'y6_ev_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Charles Darwin studied island finches whose beaks ranged from thick heavy crackers to needle-sharp probes. Why did drought wiping out soft small seeds leave mostly thick-beaked finches on one island?',
        payload: {
          options: [
            { id: 'A', label: 'Only thick-beaked birds could crack remaining tough woody nuts, survive hunger, and raise chicks' },
            { id: 'B', label: 'Small-beaked birds stretched their beaks thicker in a single afternoon by trying harder' },
            { id: 'C', label: 'Thick-beaked finches didn’t need any food or water' },
            { id: 'D', label: 'Island seeds learned to swim like water lilies' }
          ],
          answer: 'A'
        },
        hints: ['Remember: animals don’t deliberately grow different jaws mid-life!', 'Individuals born with slightly sturdier beaks survived the nut shortage.', 'Those survivors passed thick-beak genes onward to offspring.'],
        explanation: 'Hard-nut scarcity selected for pre-existing sturdy beak variations over subsequent generations.'
      },
      {
        id: 'y6_ev_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Think carefully about a common science misconception: why does a giraffe NOT get a longer neck simply because its parents stretched toward high tree branches?',
        payload: {
          sentenceParts: ['Over generations, taller necks evolved because ', '.'],
          options: [
            'naturally slightly taller-necked giraffes reached extra leaves, survived droughts better, and passed taller genes on',
            'muscles stretched during life magically rewrote the parent’s DNA',
            'high branches pulled baby giraffes upward using static electricity',
            'short-necked giraffes turned into sedimentary chalk rocks'
          ],
          answer: 'naturally slightly taller-necked giraffes reached extra leaves, survived droughts better, and passed taller genes on'
        },
        hints: ['Contrast Point 2 (acquired muscles/stretching vs inherited genes) with Point 4.', 'Genetic variation came BEFORE survival advantage.', 'Taller-necked variants survived droughts and bred slightly taller offspring repeatedly.'],
        explanation: 'Natural selection acts on inherited variation across generations, not life-acquired stretching.'
      },
      {
        id: 'y6_ev_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Which combination shows three well-matched adaptations for an Arctic polar bear?',
        payload: {
          options: [
            { id: 'A', label: 'White fur for snow camouflage, thick blubber layer for insulation, and wide furry paws to spread weight across ice' },
            { id: 'B', label: 'Thin scaly skin, bright pink feathers, and tiny pointed hooves' },
            { id: 'C', label: 'Large thin heat-radiating ears like desert fennec foxes' },
            { id: 'D', label: 'Hollow floating leaf stems with sweet nectar petals' }
          ],
          answer: 'A'
        },
        hints: ['Match cold snow/ice habitat needs: stealth, warmth, and grip!', 'Wide paws work like snowshoes so heavy bears don’t sink or slip.', 'Option A matches all three Arctic survival pressures.'],
        explanation: 'Camouflage, blubber insulation, and snowshoe-like furry soles solve hunting, freezing, and thin ice.'
      },
      {
        id: 'y6_ev_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'A litter of five labrador puppies shares the exact same mother and father, yet one has darker golden fur and broader paws than the others. What explains this?',
        payload: {
          options: [
            { id: 'A', label: 'Offspring inherit unique mixes of genes from both parents, producing natural variation within the same family' },
            { id: 'B', label: 'Darker puppies stepped into mud before opening their eyes' },
            { id: 'C', label: 'Sibling puppies are always 100% genetically identical twins' },
            { id: 'D', label: 'Sunlight turned only one puppy’s paws wider overnight' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 carefully.', 'Each puppy combines a slightly different shuffle of mother and father traits.', 'That healthy natural difference is called variation.'],
        explanation: 'Sexual reproduction recombines parental genes uniquely, generating natural variation among siblings.'
      },
      {
        id: 'y6_ev_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'A farmer rapidly sprays the same chemical bug killer over wheat fields every week for 10 years. Initially 99% of aphids die; by Year 10, almost none die. Why?',
        payload: {
          options: [
            { id: 'A', label: 'Rare aphids born naturally resistant survived spraying and bred quickly until the entire population carried resistance' },
            { id: 'B', label: 'Dead aphids washed into xylem tubes and turned leaves sour' },
            { id: 'C', label: 'Wheat stalks converted spray water into vitamin glucose' },
            { id: 'D', label: 'The aphids moved inside limestone fossils to hide' }
          ],
          answer: 'A'
        },
        hints: ['Apply natural selection to fast-breeding insects!', 'Who survived the first spray to lay the next generation of eggs?', 'Naturally resistant survivors repopulated the field rapidly.'],
        explanation: 'Intense chemical selection rapidly leaves only genetically resistant survivors reproducing.'
      },
      {
        id: 'y6_ev_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 3 naming the fat layer protecting Arctic polar bears from freezing cold.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['insulating blubber', 'thick insulating blubber'] },
        hints: ['Read Point 3 closely around polar bears.', 'Look just before "or desert cacti’s...".', '"insulating blubber" traps precious body heat.'],
        explanation: 'Thick insulating blubber plus dense guard hairs let polar bears swim in freezing Arctic seas.'
      },
      {
        id: 'y6_ev_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Why can rapid climate shifts or sudden deforestation push specialised species toward extinction?',
        payload: {
          options: [
            { id: 'A', label: 'If habitats change far faster than natural selection can adapt populations over generations, specialists cannot survive' },
            { id: 'B', label: 'Because trees always switch immediately into desert cactus needles' },
            { id: 'C', label: 'Because animals can instantly edit their own DNA whenever habitats shrink' },
            { id: 'D', label: 'Because every creature prefers rocky igneous magma' }
          ],
          answer: 'A'
        },
        hints: ['Compare timescales in Point 4: evolution spans many generations, whereas bulldozing or rapid warming takes years.', 'Can a koala survive if eucalyptus woods vanish rapidly?', 'Too-fast environmental disruption outpaces slow evolutionary adaptation.'],
        explanation: 'Natural selection operates across many generations; rapid habitat loss leaves specialist species unable to adapt in time.'
      }
    ]
  },

  // =========================================================================
  // UNIT 8 — Y6 LIGHT & WORKING SCIENTIFICALLY: Rays, Periscopes & Fair Testing
  // =========================================================================
  {
    id: 'sci_unit_y6_light_enquiry',
    yearGroup: 'year6',
    topicId: 'sci_y6_light_enquiry',
    objectiveId: 'science.year6.light_enquiry',
    domain: 'Working Scientifically',
    diagramKind: 'periscope_enquiry',
    genre: 'Year 6 Science · Study Guide',
    title: 'Light Rays, Periscopes & Designing Fair Experiments',
    hook: 'Submarine crews peek effortlessly above choppy ocean waves using just two flat cardboard-box mirrors—all thanks to one unbreakable physics rule: light marches in straight lines!',
    takeaways: [
      'Prove light moves strictly in straight rays from source -> object -> eye',
      'Trace reflection inside 45° mirror periscopes & predict shadow shape',
      'Design fair investigations naming Independent, Dependent & Control variables'
    ],
    deepDive: [
      {
        heading: 'How Human Sight Works (Source -> Object -> Eye)',
        detail: 'Nothing radiates outward from our eyeballs! Light flies straight from a glowing source (Sun or ceiling lamp), bounces off non-luminous apples or paper, and travels cleanly into our pupils. Arrows on Year 6 diagrams ALWAYS point INTO the eye.',
        example: 'Even a sparkling silver watch goes utterly invisible inside a windowless locked cupboard.'
      },
      {
        heading: 'Periscopes, Reflection Angles & Shadow Shapes',
        detail: 'Two flat mirrors angled cleanly at 45° inside a periscope redirect horizontal rays down the shaft and right out into your eye. Meanwhile, because rays graze past blocking corners without curving, cast shadows copy the exact silhouette of the opaque shape.',
        example: 'Hold a circular coin flat toward a wall vs sideways edge-on: its shadow switches from a wide circle to a thin rectangle!'
      },
      {
        heading: 'Working Scientifically: IV, DV, Control & Outliers',
        detail: 'Clean investigations alter ONE Independent Variable (changed deliberately), measure ONE Dependent Variable (result observed), and lock Control Variables unchanged. Repeating trials flags sudden human glitches called outliers before drawing smooth continuous line graphs.',
        example: 'When plotting salt dissolving speed vs water temperature (10°C–50°C), both variables are continuous measurements, calling for a line graph.'
      }
    ],
    didYouKnow: [
      'Ancient Greek scientist Euclid noticed over 2,300 years ago that mirror angles bounce symmetrically—just like billiard balls striking cushion walls.',
      'During WWI trench warfare, wooden hand periscopes with 45° mirrors saved thousands of lookout lives.'
    ],
    myths: [
      {
        myth: 'Ray arrows on eye diagrams go FROM your eye OUTWARD toward whatever you are looking at.',
        truth: 'Sight works ONLY when real rays enter the eye from a source or sunlit object!'
      },
      {
        myth: 'Any strange giant jump in repeated test results should simply be deleted without re-testing.',
        truth: 'Scientists investigate strange outliers first—repeating the trial checks whether an equipment slip occurred or something real happened!'
      }
    ],
    miniCheck: {
      question: 'Why does a periscope need BOTH mirrors slanted at 45° rather than one 90° horizontal mirror at the top?',
      options: [
        'Because angled 45° mirrors turn horizontal straight light rays cleanly 90° straight down inside the vertical tube.',
        'Because glass mirrors bend wavy light rays round sharp corners themselves.',
        'Because vertical mirrors absorb sunlight into wooden tubes.'
      ],
      correctIndex: 0,
      explanation: 'At 45° incidence, a flat mirror reflects incoming horizontal light perpendicularly downward cleanly!'
    },
    glossary: [
      { term: 'Independent Variable', meaning: 'The single factor deliberately changed by the investigator across tests.', example: 'Distance between torch and puppet (10 cm, 20 cm, 30 cm).' },
      { term: 'Dependent Variable', meaning: 'The outcome or measurement recorded during the experiment.', example: 'Height of the shadow cast in centimetres.' },
      { term: 'Control Variables', meaning: 'Factors held strictly identical across every trial so comparison remains fair.', example: 'Same torch brightness, same puppet, dark room.' },
      { term: 'Periscope', meaning: 'Optical tube using parallel angled mirrors to let viewers see over or around solid obstacles.', example: 'Used in submarines and behind tall crowds.' }
    ],
    paragraphs: [
      'Light appears to travel strictly in straight lines from a light source; we see non-luminous objects ONLY when straight light rays bounce off them into our eyes.',
      'Because light travels straight, flat 45-degree mirrors inside a periscope reflect rays neatly around solid walls, while shadows retain the exact silhouette of blocking shapes.',
      'In every fair scientific test, change ONLY ONE Independent Variable (IV), measure ONE Dependent Variable (DV), and hold all Control Variables (CV) identical.',
      'Scientists check results carefully by taking repeat measurements to spot strange outlier mistakes and plotting line graphs cleanly when data changes continuously over time or distance.'
    ],
    keyWords: ['straight lines', 'reflection', 'periscope', 'independent variable', 'dependent variable', 'control variable'],
    questions: [
      {
        id: 'y6_le_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'How do we actually see an apple sitting on a bright kitchen table?',
        payload: {
          options: [
            { id: 'A', label: 'Invisible sight beams shoot out of human eyes toward the apple' },
            { id: 'B', label: 'Straight light rays from a room light or Sun hit the apple and reflect into our eyes' },
            { id: 'C', label: 'Every red apple makes its own light like the Sun' },
            { id: 'D', label: 'Light curves in wide loops from beneath the table' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 1 in your Study Guide.', 'Remember rays travel FROM the source -> object -> INTO your eye.', 'Arrows on Year 6 light diagrams ALWAYS enter the eye, never exit!'],
        explanation: 'Light travels from a source, bounces off non-luminous surfaces like fruit, and enters our eyes.'
      },
      {
        id: 'y6_le_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 3 naming the SINGLE thing a scientist deliberately changes in a fair test.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['independent variable', 'one independent variable'] },
        hints: ['Check Point 3 carefully.', 'Notice IV = what I change; DV = what I measure; CV = what stays constant.', '"Independent Variable" is what the experimenter changes deliberately.'],
        explanation: 'Changing just one Independent Variable lets you tell which factor caused any observed result.'
      },
      {
        id: 'y6_le_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Look at the Periscope diagram and Point 2:',
        payload: {
          sentenceParts: ['Inside a simple cardboard periscope, two flat mirrors angled at ', ' reflect light cleanly over a wall into the viewer’s eye.'],
          options: ['45 degrees', '90 degrees flat facing down', '0 degrees upright against back wall', '180 degrees coiled in circles'],
          answer: '45 degrees'
        },
        hints: ['Check Point 2 ("flat 45-degree mirrors") and the diagram above.', 'A 45° mirror turns a horizontal ray neatly 90° downward (or vice versa)!', 'Both mirrors must sit parallel at 45 degrees.'],
        explanation: 'Two parallel 45-degree mirrors reflect incoming horizontal light down the tube and straight out to the eye.'
      },
      {
        id: 'y6_le_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Why does the shadow cast by a square cardboard cutout always look rectangular/square rather than triangular or circular?',
        payload: {
          options: [
            { id: 'A', label: 'Because light travels in straight lines, so blocked rays cast the outline silhouette of the blocking object' },
            { id: 'B', label: 'Because black shadows prefer sharp corners regardless of object shape' },
            { id: 'C', label: 'Because cardboard bends stray light into circles' },
            { id: 'D', label: 'Because air slows straight shadows into bricks' }
          ],
          answer: 'A'
        },
        hints: ['Check the end of Point 2.', 'Rays grazing the square edges keep marching straight ahead onto the wall.', 'Straight ray geometry preserves the silhouette shape of the opaque object.'],
        explanation: 'Since light cannot curve behind edges, shadows trace the blocking silhouette faithfully.'
      },
      {
        id: 'y6_le_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Ali tests whether wrapping a warm tea mug in bubble wrap, tin foil, or knitted wool keeps water hottest over 30 minutes. Which is the DEPENDENT variable?',
        payload: {
          options: [
            { id: 'A', label: 'Water temperature (°C) measured carefully over 30 minutes' },
            { id: 'B', label: 'The type of wrapping material used around each mug' },
            { id: 'C', label: 'Starting with the same 200 ml volume of boiling-hot water in identical ceramic mugs' },
            { id: 'D', label: 'Keeping all mugs in the same quiet classroom' }
          ],
          answer: 'A'
        },
        hints: ['Ask: what Data / result is Ali measuring?', 'Material = Independent (changed); Volume/Mugs = Control (kept same).', 'Measuring temperature (°C) is the Dependent Variable!'],
        explanation: 'Temperature (°C) depends on insulation quality, making it the measured Dependent Variable.'
      },
      {
        id: 'y6_le_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'In water filtration or salt-dissolving speed tests, why should scientists choose a LINE GRAPH instead of a bar chart when plotting water temperature (10°C, 20°C, 30°C, 40°C) vs dissolving time?',
        payload: {
          options: [
            { id: 'A', label: 'Because both temperature and time are continuous number measurements, letting you spot trends and read points in between' },
            { id: 'B', label: 'Because line graphs only use rounded colours while bar charts hold zero numbers' },
            { id: 'C', label: 'Because thermometers freeze at 30°C unless joined by ink' },
            { id: 'D', label: 'Because continuous bars cannot fit onto dark blue paper' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on your Study Guide.', 'Bar charts fit separate categories (like Oak vs Pine); line graphs join continuous number scales!', 'Both axes are continuous measurements, ideal for a line graph.'],
        explanation: 'Continuous numeric measurements connect smoothly on a line graph to show trends and interpolate intermediate values.'
      },
      {
        id: 'y6_le_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Spot an outlier reading in repeated timer trials (14 s, 15 s, 42 s, 14 s):',
        payload: {
          sentenceParts: ['The 42-second value looks like a sudden mistake called an ', ', so investigators should check and repeat that trial.'],
          options: ['outlier', 'independent variable', 'opaque ray', 'control mirror'],
          answer: 'outlier'
        },
        hints: ['Check Point 4 in your Study Guide.', 'Notice 14, 15, and 14 cluster tightly, while 42 stands far away (perhaps the stopwatch jammed!).', 'Unusually extreme mismatched readings are outliers.'],
        explanation: 'Repeating trials exposes sudden human or equipment glitches ("outliers") before calculating averages.'
      },
      {
        id: 'y6_le_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Suppose you aim a laser pointer ray onto a flat mirror at an angle of 35° from the perpendicular normal line. At what angle will the reflected ray bounce off?',
        payload: {
          options: [
            { id: 'A', label: '35° on the opposite side (angle of incidence equals angle of reflection)' },
            { id: 'B', label: '70° straight up into space' },
            { id: 'C', label: '0° straight back into the opaque wall' },
            { id: 'D', label: '5° slowly downward' }
          ],
          answer: 'A'
        },
        hints: ['Compare light bouncing cleanly off a smooth flat mirror to a ball bouncing symmetrically off a smooth wall.', 'Incoming angle = Outgoing reflection angle!', '35° in means 35° cleanly reflected out.'],
        explanation: 'On flat mirrors, the angle of reflection always matches the angle of incidence symmetrically.'
      },
      {
        id: 'y6_le_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'If you poke tiny aligned holes through three upright cereal-box cards and peek at a candle at the end, you see the flame ONLY when all three pinholes line up straight. Move the middle card 1 cm sideways and the flame disappears. What does this prove?',
        payload: {
          options: [
            { id: 'A', label: 'Light travels strictly in straight lines and cannot bend sideways through the shifted card gap' },
            { id: 'B', label: 'Cardboard consumes oxygen and blows candles out' },
            { id: 'C', label: 'Candles stop shining whenever cardboard sits vertically' },
            { id: 'D', label: 'Mirrors inside the eye reverse pinholes sideways' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and imagine trying to thread a stiff straight ruler through misaligned holes.', 'If light bent round corners, moving the middle card wouldn’t block sight!', 'Misaligned holes block light completely, proving straight-line propagation.'],
        explanation: 'Only straight-line ray paths explain why shifting the middle pinhole blocks the candle cleanly.'
      },
      {
        id: 'y6_le_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Look at the data pattern: Moving a torch from 10 cm -> 20 cm -> 30 cm -> 40 cm shrinks shadow width from 16 cm -> 10 cm -> 7 cm -> 5 cm. Using this trend, predict the shadow width at 25 cm:',
        payload: {
          options: [
            { id: 'A', label: 'Roughly 8 cm–8.5 cm (between 10 cm and 7 cm as distance rises)' },
            { id: 'B', label: 'Exactly 22 cm' },
            { id: 'C', label: '0 cm completely vanished' },
            { id: 'D', label: '45 cm wider than the torch itself' }
          ],
          answer: 'A'
        },
        hints: ['25 cm sits halfway between 20 cm (shadow 10 cm) and 30 cm (shadow 7 cm).', 'As distance increases, shadow width decreases steadily.', 'Expect a reading sitting cleanly between 7 cm and 10 cm (~8.5 cm).'],
        explanation: 'Continuous experimental data lets you predict unmeasured intermediate values accurately inside the trend.'
      },
      {
        id: 'y6_le_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 3 naming all factors kept completely identical in an experiment.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['control variables', 'all control variables'] },
        hints: ['Check the final third of Point 3 carefully.', 'You change Independent (IV), measure Dependent (DV), and hold _____ identical.', '"Control Variables" prevent extra factors muddying your results.'],
        explanation: 'Keeping Control Variables identical ensures a genuine cause-and-effect test.'
      },
      {
        id: 'y6_le_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Ben draws a ray diagram of himself seeing a book on a table: Arrow 1 goes from his EYE to the LAMP, and Arrow 2 goes from the BOOK to the LAMP. What two errors did Ben make?',
        payload: {
          options: [
            { id: 'A', label: 'Rays must start AT the lamp, bounce OFF the book first, and travel INTO his eye (not exit the eye or fly back into the lamp)' },
            { id: 'B', label: 'He forgot to colour his ray arrows bright purple' },
            { id: 'C', label: 'He drew straight lines instead of wavy curvy light loops' },
            { id: 'D', label: 'Books only become visible using magnetic poles rather than lamps' }
          ],
          answer: 'A'
        },
        hints: ['Trace real light ray journey: Source -> Object -> Eye!', 'Do arrows ever start from human eyeballs or return into bulbs?', 'No! Arrow 1: Lamp -> Book; Arrow 2: Book -> Eye.'],
        explanation: 'Scientific light ray arrows always point from source to object and finally into the viewer’s eye.'
      }
    ]
  },

  // =========================================================================
  // UNIT 10 — Y6 CLASSIFICATION: Living Things & Habitats
  // =========================================================================
  {
    id: 'sci_unit_y6_classification',
    yearGroup: 'year6',
    topicId: 'sci_y6_classification',
    objectiveId: 'science.year6.classification_habitats',
    domain: 'Biology',
    diagramKind: 'classification_key',
    genre: 'Year 6 Science · Study Guide',
    title: 'Classifying Kingdoms, Vertebrate Groups & Microorganisms',
    hook: 'Over 2 million living species inhabit Earth today! Without Swedish botanist Carl Linnaeus’s clever tree-branch sorting system, biologists worldwide couldn’t even agree what creature they were talking about.',
    takeaways: [
      'Sort animals, plants, and microorganisms cleanly using observable keys',
      'Compare all 5 vertebrate classes plus key invertebrate groups',
      'Separate helpful vs harmful microorganisms (yeast, decomposers, bacteria, viruses)'
    ],
    deepDive: [
      {
        heading: 'Carl Linnaeus & Branching Keys',
        detail: 'In 1735, Carl Linnaeus pioneered a nested family hierarchy grouping living things by shared physical traits—broadest kingdoms (Animals, Plants, Fungi, Microorganisms) down to exact twin-word Latin names like Panthera leo (lion). Observers use clear yes/no branching keys built on visible structures rather than guesses like habitat colour.',
        example: 'Asking “Does it have feathers?” cleanly isolates birds regardless of whether an ostrich runs on sand or a penguin swims in Antarctic ice!'
      },
      {
        heading: 'Five Vertebrate Classes & Main Invertebrates',
        detail: 'Vertebrates divide cleanly: Mammals (warm-blooded, hair/fur, live birth & milk), Birds (warm-blooded, feathers & hard eggs), Reptiles (cold-blooded, dry scaly skin & leathery land eggs), Amphibians (cold-blooded, moist skin, water tadpole larvae), Fish (cold-blooded, wet scales & gills). Invertebrates include 6-legged insects, 8-legged arachnids (spiders), molluscs (snails), and annelid worms.',
        example: 'Notice whales look fish-shaped yet breathe lungs, produce milk, and nourish babies—making them aquatic mammals!'
      },
      {
        heading: 'Microorganisms: Microscopic Friends & Foes',
        detail: 'Microorganisms (bacteria, yeast fungi, algae, viruses) are mostly single-celled life invisible without microscopes. Helpful microbes turn bread dough fluffy (yeast), set creamy yoghurt, clean sewage, rot autumn leaves back into rich humus, and produce antibiotics like penicillin—whereas harmful pathogens cause colds, tummy bugs, or tooth decay.',
        example: 'Yeast feeds on dough sugars in warm kitchens, burping harmless carbon dioxide bubbles that lift soft loaves!'
      }
    ],
    didYouKnow: [
      'Alexander Fleming discovered life-saving antibiotic penicillin in 1928 entirely by noticing clean mould killing bacteria on a stray petri dish!',
      'Mushroom fungi were once mistaken for weird colourless plants—until microscopes proved they cannot photosynthesise at all and form their own Kingdom!'
    ],
    myths: [
      {
        myth: 'All bacteria and moulds are dangerous germs that harm humans.',
        truth: 'Most microbes help us survive: gut bacteria digest fibre, yeast bakes bread, soil microbes recycle dead leaves into forest nutrients, and moulds produce medicine.'
      },
      {
        myth: 'Bats are birds because they fly, and dolphins are fish because they live underwater.',
        truth: 'Classification tracks body traits, not just where they travel! Furred live-birthing bats and lung-breathing dolphins are both warm-blooded mammals.'
      }
    ],
    miniCheck: {
      question: 'Why are ferns, pine conifers, and green mosses grouped separately from apple trees and dandelions under Plant Classification?',
      options: [
        'Non-flowering plants reproduce cleanly via tiny spores or woody pine cones instead of petals and flowers.',
        'Non-flowering plants live strictly inside dark volcanoes.',
        'Mosses breathe through scaly lungs rather than roots or leaves.'
      ],
      correctIndex: 0,
      explanation: 'Plants divide broadly into flowering (petals/fruit) vs non-flowering (conifer cones, fern/moss spores).'
    },
    glossary: [
      { term: 'Classification Key', meaning: 'A step-by-step yes/no question tree identifying organisms by clear visible traits.', example: 'Used to separate beetles from spiders cleanly by counting legs (6 vs 8).' },
      { term: 'Microorganism', meaning: 'Tiny microscopic living organism such as bacteria, yeast fungi, or protists.', example: 'Yeast turns flat flour paste into airy risen bread.' },
      { term: 'Cold-blooded', meaning: 'Animals (fish, amphibians, reptiles) whose body temperature rises and falls with surroundings.', example: 'Lizards bask on sunny morning stones to warm muscles.' },
      { term: 'Conifer', meaning: 'Non-flowering tree carrying needle leaves and woody seed cones.', example: 'Scots pine trees thrive through icy Highland winters.' }
    ],
    paragraphs: [
      'Following Carl Linnaeus’s system, scientists sort living organisms cleanly using shared observable features across broad groups: Animals, Plants, Fungi, and Microorganisms.',
      'Animals split into Vertebrates (Mammals, Birds, Reptiles, Amphibians, Fish—classified by blood warmth, skin covering, gills/lungs, and eggs/milk) versus Invertebrates (Insects with 6 legs, Arachnids with 8 legs, Molluscs, Worms).',
      'Plants divide mainly into Flowering plants (producing petals and fruit seeds) versus Non-flowering plants (conifers making cones, plus ferns and mosses reproducing via spores).',
      'Microorganisms are living forms too small for naked eyes: helpful microbes ferment yoghurt, leaven bread with yeast, recycle soil humus, and make antibiotics, whereas harmful pathogens cause illnesses.'
    ],
    keyWords: ['Carl Linnaeus', 'vertebrate', 'microorganism', 'yeast', 'non-flowering', 'arachnid'],
    questions: [
      {
        id: 'y6_cl_q01',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which vertebrate class is warm-blooded, covered in hair or fur, breathes air with lungs, and feeds newborns with milk?',
        payload: {
          options: [
            { id: 'A', label: 'Reptiles' },
            { id: 'B', label: 'Mammals' },
            { id: 'C', label: 'Amphibians' },
            { id: 'D', label: 'Fish' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 2 and the Vertebrate classes in your Core Guide.', 'Humans, foxes, bats, and whales all share milk-feeding and warm blood.', 'Mammals nourish young with milk and have fur or hair.'],
        explanation: 'Mammals are warm-blooded lung breathers that suckle young on milk.'
      },
      {
        id: 'y6_cl_q02',
        tier: 1,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word name of the Swedish scientist in point 1 whose classification system sorts organisms by shared observable features.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['carl linnaeus'] },
        hints: ['Read the opening line of Point 1 carefully.', 'His surname starts with L.', '"Carl Linnaeus" created modern binomial naming and classification ranks.'],
        explanation: 'Carl Linnaeus introduced modern systematic taxonomy grouping related living organisms.'
      },
      {
        id: 'y6_cl_q03',
        tier: 1,
        interactionMode: 'cloze',
        promptText: 'Classify ferns, pines, and woodland mosses from point 3:',
        payload: {
          sentenceParts: ['Ferns, conifers, and mosses belong to ', ' because they produce cones or spores instead of petals.'],
          options: [
            'non-flowering plants',
            'warm-blooded mammals',
            'eight-legged arachnids',
            'flowering garden roses'
          ],
          answer: 'non-flowering plants'
        },
        hints: ['Check Point 3 carefully.', 'Only some plants make brightly coloured blossoms.', 'Conifers, ferns, and mosses are non-flowering plants.'],
        explanation: 'Plants fall broadly into flowering (angiosperms) and non-flowering groups (conifers, ferns, mosses).'
      },
      {
        id: 'y6_cl_q04',
        tier: 1,
        interactionMode: 'mcq',
        promptText: 'Which everyday kitchen ingredient is actually a helpful microscopic fungus?',
        payload: {
          options: [
            { id: 'A', label: 'Baker’s yeast making bread dough rise with carbon dioxide bubbles' },
            { id: 'B', label: 'Coarse sedimentary sea salt grains' },
            { id: 'C', label: 'Refined stainless-steel spoon handles' },
            { id: 'D', label: 'Pure chalk dust' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on your Study Guide.', 'Living single-celled fungi wake up in warm sugar water and dough.', 'Yeast fungi ferment sugars gently to aerate spongy bread loaves.'],
        explanation: 'Yeast is a single-celled fungus whose gas respiration puffs dough light and airy.'
      },
      {
        id: 'y6_cl_q05',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'You spot a shiny creature beside a pond with 8 jointed legs and 2 body segments (no wings or antennae). Which invertebrate subgroup does it belong to?',
        payload: {
          options: [
            { id: 'A', label: 'Insects (which always have 6 legs and 3 body sections)' },
            { id: 'B', label: 'Arachnids (such as spiders and scorpions)' },
            { id: 'C', label: 'Amphibians (which have backbones)' },
            { id: 'D', label: 'Molluscs (soft boneless slugs/snails with no jointed legs)' }
          ],
          answer: 'B'
        },
        hints: ['Compare Point 2’s invertebrate leg counts cleanly!', '6 legs = insect; 8 legs = arachnid.', '8 jointed legs without wings places it squarely in Arachnids.'],
        explanation: 'Arachnids (spiders, ticks, harvestmen) consistently carry 8 jointed legs and 2 main body parts.'
      },
      {
        id: 'y6_cl_q06',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Why are frogs, toads, and newts grouped as AMPHIBIANS rather than REPTILES even though both are cold-blooded?',
        payload: {
          options: [
            { id: 'A', label: 'Amphibians have smooth moist permeable skin and begin life breathing underwater as tadpoles before lungs develop, unlike dry scaly land-egg reptiles' },
            { id: 'B', label: 'Amphibians wear warm dry feathers while reptiles wear wool' },
            { id: 'C', label: 'Reptiles contain zero backbones inside their tails' },
            { id: 'D', label: 'Amphibians photosynthesise sugars through mossy leaves' }
          ],
          answer: 'A'
        },
        hints: ['Notice the word amphibian ("double life": water tadpoles -> land frogs) plus skin difference!', 'Lizards/snakes have dry scaly waterproof skin; frogs have damp porous skin.', 'Both life-cycle water link and moist skin distinguish amphibians clearly.'],
        explanation: 'Dry scales vs damp skin and metamorphosis cleanly divide reptiles from amphibians.'
      },
      {
        id: 'y6_cl_q07',
        tier: 2,
        interactionMode: 'cloze',
        promptText: 'Evaluate why "Does it live in the ocean?" is a POOR question inside a scientific branching key sorting whales from sharks:',
        payload: {
          sentenceParts: ['Good branching key questions test ', ' instead of shared habitats.'],
          options: [
            'observable permanent body structures like gills vs lungs or fur vs scales',
            'random pet nicknames given by school friends',
            'whether animals feel happy on rainy Tuesdays',
            'exact depth an animal swam last summer'
          ],
          answer: 'observable permanent body structures like gills vs lungs or fur vs scales'
        },
        hints: ['Both whales (mammals) and sharks (fish) swim in oceans!', 'To separate them accurately, ask about body anatomy (breathing air through blowhole lungs + hair/milk vs gill slits + wet scales).', 'Classification keys rely on observable anatomical characteristics.'],
        explanation: 'Shared habitats mislead; permanent anatomy like gills vs lungs sorts whales accurately with mammals.'
      },
      {
        id: 'y6_cl_q08',
        tier: 2,
        interactionMode: 'mcq',
        promptText: 'Imagine ALL soil bacteria and saprotrophic fungi vanished from a British oak woodland overnight. What would happen to autumn’s thick blanket of dead leaves and fallen logs?',
        payload: {
          options: [
            { id: 'A', label: 'Dead leaves and twigs would pile up endlessly without rotting back into rich mineral humus, starving new plant growth' },
            { id: 'B', label: 'Fallen oak leaves would turn into pure magnetic iron nails' },
            { id: 'C', label: 'Tree roots would rise upward out of the ground chasing bees' },
            { id: 'D', label: 'Woodland streams would evaporate instantly into limestone' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on helpful soil microbes.', 'Who acts as nature’s microscopic recycling crew breaking down dead wood and leaves?', 'Without decomposer microbes, dead matter never returns locked nutrients to forest topsoil!'],
        explanation: 'Decomposer bacteria and fungi recycle dead organisms into fertile soil minerals essential for ecosystems.'
      },
      {
        id: 'y6_cl_q09',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Both a flying bat and a flying barn owl hunt mice at midnight with wide wings. Why do scientists place bats with hedgehogs and whales instead of placing them with owls?',
        payload: {
          options: [
            { id: 'A', label: 'Classification groups shared evolutionary anatomy (bats have warm fur, jaws with teeth, and milk glands like other mammals; owls have feathers, beaks, and hard eggs)' },
            { id: 'B', label: 'Because bats only fly backwards while owls fly sideways' },
            { id: 'C', label: 'Because hedgehogs taught bats how to hunt earthworms' },
            { id: 'D', label: 'Because owls lack backbones while bats carry granite spines' }
          ],
          answer: 'A'
        },
        hints: ['Look at deeper inherited characteristics rather than just “can it fly?”.', 'Does a bat lay hard-shelled eggs or grow feathers?', 'No—fur, live birth, teeth, and milk put bats squarely with Mammals!'],
        explanation: 'True taxonomic grouping mirrors shared inherited anatomy and ancestry rather than superficial behaviour like flight.'
      },
      {
        id: 'y6_cl_q10',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'An investigation sets three identical sealed damp bread slices in Petri dishes for 7 days: Slice 1 chilled at 4°C (fridge), Slice 2 warm at 25°C, Slice 3 dried crisp in a warm oven before sealing. Which question is being explored fairly?',
        payload: {
          options: [
            { id: 'A', label: 'How temperature AND moisture affect how fast microscopic mould fungus grows across bread' },
            { id: 'B', label: 'Whether bread slices conduct higher voltage than copper cables' },
            { id: 'C', label: 'Why wheat seeds float across oceans cleanly' },
            { id: 'D', label: 'How owls classify sedimentary chalk rocks' }
          ],
          answer: 'A'
        },
        hints: ['Notice what differed between Slice 1 (cold + damp), Slice 2 (warm + damp), vs Slice 3 (warm + dry)!', 'Mould fungi thrive on moisture, food starch, and mild warmth.', 'Comparing cold vs dry shows both moisture and warmth control microbial mould growth.'],
        explanation: 'Cold refrigeration slows microbial metabolism while drying removes vital moisture required for fungal growth.'
      },
      {
        id: 'y6_cl_q11',
        tier: 3,
        interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 4 naming helpful medicines made using certain harmless moulds.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['antibiotics', 'penicillin'] },
        hints: ['Check the middle of Point 4 carefully (after yeast and humus).', 'Alexander Fleming discovered penicillin—one of the world’s first _____.', '"antibiotics" fight harmful bacterial infections safely.'],
        explanation: 'Certain moulds secrete natural chemicals developed into life-saving bacterial antibiotics.'
      },
      {
        id: 'y6_cl_q12',
        tier: 3,
        interactionMode: 'mcq',
        promptText: 'Why do Linnaeus’s scientific two-part Latin names (like *Apis mellifera* for Western honeybee or *Quercus robur* for English oak) still help researchers across the UK, Japan, and Brazil today?',
        payload: {
          options: [
            { id: 'A', label: 'Every species keeps ONE unambiguous international scientific name, preventing confusion from shifting regional nicknames' },
            { id: 'B', label: 'Because living trees only obey instructions spoken in classical Latin' },
            { id: 'C', label: 'Because binomial names make small microorganisms grow big enough to see bare-eyed' },
            { id: 'D', label: 'Because local names like oak and daddy-long-legs mean identical species in every country' }
          ],
          answer: 'A'
        },
        hints: ['Think of words like "robins" (completely different bird in UK vs USA!) or "daddy-long-legs" (crane fly vs spider)!', 'One strict Latin two-word identifier avoids every translation mix-up.', 'Scientific naming ensures scientists worldwide study the exact same species.'],
        explanation: 'Unambiguous Latin binomial names bypass conflicting common nicknames across regions and languages.'
      }
    ]
  }
];
