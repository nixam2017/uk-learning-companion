/**
 * Year 6 KS2 Geography Study Units: Global Latitude & Time Zones, Biomes & Fair Trade, OS Maps & Grid References.
 */

export const Y6_GEO_UNITS = [
  // =========================================================================
  // UNIT 4 — Y6 GLOBAL LOCATIONS: Latitude, Tropics, Hemispheres & Time Zones
  // =========================================================================
  {
    id: 'geo_unit_y6_latitude_time',
    yearGroup: 'year6',
    topicId: 'geo_y6_latitude_time',
    objectiveId: 'geography.year6.latitude_timezones',
    domain: 'Global Locational',
    diagramKind: 'latitude_globe',
    genre: 'KS2 Geography · Global Systems',
    title: 'Latitude, Longitude, Tropics, Hemispheres & World Time Zones',
    hook: 'Right through Royal Observatory courtyard in Greenwich, South East London passes an invisible brass line splitting Earth’s clocks neatly at 0° Longitude—every pilot and ship clock worldwide syncs against Greenwich Mean Time (GMT)!',
    takeaways: [
      'Distinguish flat horizontal Latitude lines (Equator/Tropics) from vertical Longitude meridians',
      'Locate Arctic/Antarctic Circles, Tropics of Cancer/Capricorn, and Northern/Southern Hemispheres',
      'Calculate time differences east and west of London’s Prime Meridian (15° = 1 hour)'
    ],
    deepDive: [
      {
        heading: 'Latitude Belts: Measuring Heat & Sunlight North–South',
        detail: 'Horizontal Latitude belts run parallel across globes from the **Equator (0°)** separating Northern and Southern Hemispheres (note Britain lies around 50°–60° N in the temperate north!). Between the **Tropic of Cancer (23.5° N)** and **Tropic of Capricorn (23.5° S)** the overhead Sun blazes fierce tropical heat all year. Above **Arctic Circle (66.5° N)** and below **Antarctic Circle (66.5° S)**, tilted seasons bring 24-hour polar Midnight Sun and deep winter polar night.',
        example: 'Notice seasons flip across the Equator: December is chilly midwinter in Yorkshire while beachgoers swim through hot December summer in Australia!'
      },
      {
        heading: 'Longitude Meridians & London’s Greenwich Prime Meridian',
        detail: 'Vertical lines converging from North Pole down to South Pole measure East–West **Longitude**. By international agreement in 1884, 0° Longitude runs right through Greenwich in London (**Prime Meridian**), dividing Western Hemisphere (North/South America) from Eastern Hemisphere (Asia/Australia/most of Europe & Africa).',
        example: 'London sits near 51.5° N, 0° W—letting air-sea navigators quote coordinates cleanly anywhere on oceans!'
      },
      {
        heading: 'Why World Time Zones Spin 15° Per Hour',
        detail: 'Because spherical Earth completes a full 360° spin every 24 hours ($360 \\div 24 = 15^\\circ$ per hour!), moving **EAST** of Greenwich pushes sunrise earlier (+1 hour per 15° East), while moving **WEST** trails later (−1 hour per 15° West).',
        example: 'When London chimes 12:00 noon GMT, New York (75° W -> 5 hours earlier) sees 7:00 am breakfast while Tokyo (135° E -> 9 hours ahead) eats 9:00 pm supper!'
      }
    ],
    didYouKnow: [
      'Countries twist real time-zone borders cleanly round islands and national frontiers rather than splitting small towns straight down middle streets!',
      'At Greenwich Observatory today you can stand directly astride 0° Longitude—putting your left trainer in the Western Hemisphere and your right trainer in the Eastern Hemisphere!'
    ],
    myths: [
      {
        myth: 'Places feel chilly near the North and South Poles solely because poles sit further away from the Sun in space.',
        truth: 'Earth’s spherical curvature spreads low-slanting polar sunbeams weakly across wide frozen angles, plus white ice mirrors sunlight straight back—unlike direct overhead rays striking the Equator!'
      },
      {
        myth: 'Australia shares freezing snow during December just like London.',
        truth: 'Earth’s 23.5° axial tilt flips seasons between Northern and Southern Hemispheres—Christmas in Sydney falls right inside peak summer!'
      }
    ],
    miniCheck: {
      question: 'It is 3:00 pm GMT in London. You phone a cousin in New Delhi, India (roughly 5.5 hours EAST of Greenwich). What local time is it on her watch?',
      options: [
        '9:30 am that morning',
        '8:30 pm that evening (later ahead going East)',
        'Exact same 3:00 pm'
      ],
      correctIndex: 1,
      explanation: 'Earth spins west-to-east so Eastern countries greet sunrise earlier—going East ADDS hours (+5.5 hours -> 8:30 pm)!'
    },
    glossary: [
      { term: 'Equator', meaning: '0° Latitude imaginary belt circling Earth’s thickest middle waist equally between both poles.', example: 'Brazil, Kenya, and Indonesia straddle the warm Equator.' },
      { term: 'Latitude', meaning: 'Flat parallel lines measuring angular distance North or South of the Equator (like rungs on a ladder!).', example: 'Tropic of Cancer sits at 23.5° North latitude.' },
      { term: 'Prime Meridian', meaning: '0° Longitude reference line passing straight through Greenwich, London.', example: 'GMT stands for Greenwich Mean Time.' },
      { term: 'Time Zone', meaning: 'Broad North–South band keeping shared local clock time separated roughly 15° (1 hour) apart.', example: 'New York sits 5 time zones west of London.' }
    ],
    paragraphs: [
      'Imaginary horizontal Latitude lines parallel the 0° Equator north and south—framing the hot Tropics of Cancer (23.5° N) and Capricorn (23.5° S), temperate mid-latitudes like the UK (~51° N), and tilted polar Arctic/Antarctic Circles (66.5°).',
      'Vertical Longitude lines converge between North and South Poles, anchored by the 0° Prime Meridian passing directly through Greenwich Observatory in London.',
      'Earth’s 23.5° axial tilt reverses seasons cleanly across the Equator: June brings long warm days to Britain while chillier winter settles over South America and Australia.',
      'Spinning 360° in 24 hours creates 15°-per-hour Time Zones: travelling EAST adds hours ahead of Greenwich GMT, whereas travelling WEST steps clocks earlier behind GMT.'
    ],
    keyWords: ['Equator', 'Prime Meridian', 'latitude', 'longitude', 'Tropics', 'Greenwich GMT'],
    questions: [
      {
        id: 'y6_lt_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which UK landmark passes cleanly through the 0° Prime Meridian line anchoring Greenwich Mean Time (GMT)?',
        payload: { options: [{ id: 'A', label: 'Stonehenge in Wiltshire' }, { id: 'B', label: 'Royal Observatory Greenwich in London' }, { id: 'C', label: 'Ben Nevis in Scotland' }, { id: 'D', label: 'Cardiff Castle' }], answer: 'B' },
        hints: ['Check Point 2 and the Story Hook carefully.', 'It gives the letter "G" inside GMT!', 'Greenwich Observatory sits at 0° Longitude.'],
        explanation: 'Selected in 1884, Greenwich Observatory anchors 0° Longitude worldwide.'
      },
      {
        id: 'y6_lt_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 naming the 0° imaginary waist belt splitting Northern and Southern Hemispheres.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['equator'] },
        hints: ['Check the opening words of Point 1.', 'Think of "equal" half-spheres!', '"Equator" sits at 0° latitude.'],
        explanation: 'The Equator circles Earth midway between North and South Poles at 0° latitude.'
      },
      {
        id: 'y6_lt_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Choose the easy memory trick separating Latitude from Longitude lines:',
        payload: {
          sentenceParts: ['Horizontal lines climbing North and South like "ladder" steps across the globe are lines of ', '.'],
          options: ['latitude', 'longitude', 'precipitation', 'topography'],
          answer: 'latitude'
        },
        hints: ['Think: Lat-itude sounds flat like ladder steps; Long-itude runs long from Pole to Pole!', 'Equator and Tropics are lines of ...', 'Latitude runs horizontally East–West measuring North/South distance!'],
        explanation: '"Lat = flat rungs on a ladder" maps horizontal North–South bands cleanly.'
      },
      {
        id: 'y6_lt_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which hot belt sits cleanly between the Tropic of Cancer (23.5° N) and the Tropic of Capricorn (23.5° S)?',
        payload: { options: [{ id: 'A', label: 'The Tropics (warm low-latitude zone receiving high overhead sunshine)' }, { id: 'B', label: 'The Arctic Tundra' }, { id: 'C', label: 'Antarctic ice sheet' }, { id: 'D', label: 'Scottish Pennines' }], answer: 'A' },
        hints: ['Check Point 1 and the Latitude SVG diagram.', 'Look right around the 0° Equator line!', 'Both tropical boundaries wrap the fiery tropical climate zone!'],
        explanation: 'Within 23.5° N and 23.5° S, intense high sun keeps tropical climates warm year-round.'
      },
      {
        id: 'y6_lt_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'If London chimes 10:00 am GMT, and New York sits roughly 5 hours WEST, what time is it in New York?',
        payload: { options: [{ id: 'A', label: '5:00 am (earlier morning going West)' }, { id: 'B', label: '3:00 pm (afternoon going West)' }, { id: 'C', label: 'Midnight tomorrow' }, { id: 'D', label: '10:00 am identical' }], answer: 'A' },
        hints: ['Apply Point 4 carefully ("going WEST steps clocks earlier behind GMT")!', 'Earth turns eastward, so sun rises in London HOURS before reaching New York!', '10:00 am − 5 hours = 5:00 am!'],
        explanation: 'Moving West subtracts hours because Earth turns eastwards into sunlight.'
      },
      {
        id: 'y6_lt_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Notice Buenos Aires (South America) and Cape Town (South Africa) lie inside the Southern Hemisphere. What season do children living there experience during July UK summer holidays?',
        payload: { options: [{ id: 'A', label: 'Southern Winter (June–August are their coolest months)' }, { id: 'B', label: 'Baking midsummer heatwaves everywhere' }, { id: 'C', label: 'Perpetual midnight darkness all year long' }, { id: 'D', label: 'Autumn identically matching London’s clock' }], answer: 'A' },
        hints: ['Check Point 3 carefully!', 'When Earth’s North Pole tilts toward June sun (UK summer), the South Pole tilts AWAY into Southern winter!', 'Seasons run opposite across both hemispheres.'],
        explanation: 'Earth’s 23.5° tilt flips winter and summer cleanly between North and South Hemispheres.'
      },
      {
        id: 'y6_lt_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Calculate the longitude width of a single 1-hour global time zone:',
        payload: {
          sentenceParts: ['Because a full 360° globe turn takes 24 hours, each 1-hour time zone spans roughly ', ' of longitude.'],
          options: ['15 degrees (360 ÷ 24)', '90 degrees', '2 degrees', '360 degrees'],
          answer: '15 degrees (360 ÷ 24)'
        },
        hints: ['Check Point 4 and the Latitude SVG note!', 'Divide 360° by 24 hours cleanly.', '360 ÷ 24 = 15° per hour!'],
        explanation: 'Rotating 15° per hour creates 24 natural hour belts circling the planet.'
      },
      {
        id: 'y6_lt_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Why do explorers at Svalbard inside the Arctic Circle (78° N) experience 24-hour non-stop "Midnight Sun" every June yet zero sunrises during deep winter December?',
        payload: {
          options: [
            { id: 'A', label: 'Earth’s 23.5° tilted North Pole stays pointed toward sunlight continuously during June orbit and shadowed completely away every December' },
            { id: 'B', label: 'Because Norway turns off the sun using Greenwich clocks' },
            { id: 'C', label: 'Because Equator countries block winter daylight rays completely' },
            { id: 'D', label: 'Because Arctic snow reflects clouds backward' }
          ],
          answer: 'A'
        },
        hints: ['Picture tilting a globe 23.5° toward a lamp—spin the globe on its stand!', 'Does the tiny top cap north of 66.5° Arctic Circle ever pass into night shadow in June? NO!', 'High axial tilt creates continuous summer polar day and winter polar night above 66.5°!'],
        explanation: 'Poleward of 66.5° Arctic/Antarctic Circles, axial tilt keeps latitudes bathed in light for summer days and darkened in winter.'
      },
      {
        id: 'y6_lt_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Check why Britain (at ~51°–58° N—exact same latitude north as frozen winter Labrador in Canada!) stays mild enough for roses and green pastures all year round:',
        payload: {
          options: [
            { id: 'A', label: 'Warm Atlantic Gulf Stream ocean currents carry tropical heat right toward British coastlines, warming prevailing westerly breezes' },
            { id: 'B', label: 'Because London sits actually south of the Tropic of Cancer' },
            { id: 'C', label: 'Because Canada has higher tectonic volcanoes cooling beaches' },
            { id: 'D', label: 'Because British clocks stay one hour faster every spring' }
          ],
          answer: 'A'
        },
        hints: ['Latitude sets main solar energy, YET warm salty Atlantic currents ("North Atlantic Drift") insulate western UK coasts cleanly!', 'That’s why western Cornwall even grows outdoor palm trees despite sitting 50° N!', 'Ocean currents modify latitude climate markedly!'],
        explanation: 'The warm North Atlantic Drift moderates UK winters far above freezing Canadian towns at matching latitudes.'
      },
      {
        id: 'y6_lt_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'On the Pacific side opposite London (at 180° Longitude), ships cross the zig-zagging International Date Line heading WEST from Hawaii toward Tokyo. What astonishing thing happens to the ship’s wall calendar?',
        payload: {
          options: [
            { id: 'A', label: 'Crossing 180° heading West leaps forward one whole calendar day (e.g. skipping straight from Monday afternoon into Tuesday!)' },
            { id: 'B', label: 'The ship travels backwards in time two centuries cleanly to Rome' },
            { id: 'C', label: 'Every watch on board reverses clockwise' },
            { id: 'D', label: 'Water evaporates directly at 0° Greenwich' }
          ],
          answer: 'A'
        },
        hints: ['Think: every 15° west loses an hour around to 180° (−12h), while east hits +12h—so they meet 24 hours apart!', 'Stepping cleanly from East (−12h behind) onto West (+12h ahead) jumps 24 hours forward!', 'Crossing West jumps forward a day; flying East into America repeats a day!'],
        explanation: 'At the 180° antimeridian, opposing +12h and −12h sides meet cleanly across a 24-hour calendar boundary.'
      },
      {
        id: 'y6_lt_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 3 naming the cause that reverses summer and winter across the North and South Hemispheres.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['axial tilt', '23.5° axial tilt'] },
        hints: ['Read the opening line of Point 3.', 'If Earth spun straight bolt-upright at 0°, no seasons would switch!', '"axial tilt" leans Earth 23.5° smoothly as we orbit our Sun.'],
        explanation: 'Consistent 23.5° axial tilt throughout Earth’s annual orbit produces opposing hemispheric seasons.'
      },
      {
        id: 'y6_lt_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'A commercial ship reports distress at coordinate (32° N, 64° W) on Atlantic rescue radar. What two exact facts does that number pair instantly pinpoint?',
        payload: {
          options: [
            { id: 'A', label: '32 degrees North of the Equator (Northern Hemisphere) AND 64 degrees West of Greenwich Prime Meridian (near Bermuda)' },
            { id: 'B', label: '32 metres underwater AND 64 knots speed' },
            { id: 'C', label: '32 miles east of Cardff AND 64 miles south of London' },
            { id: 'D', label: 'Time clock 32 hours ahead of Tokyo' }
          ],
          answer: 'A'
        },
        hints: ['Match N/S = Latitude from Equator, E/W = Longitude from Greenwich Prime Meridian!', 'N = Northern Hemisphere above Equator; W = Western Hemisphere toward Americas.', 'Global grid coordinates rescue mariners swiftly with pinpoint accuracy!'],
        explanation: 'Latitude N/S plus Longitude E/W uniquely locates any coordinate on Earth’s surface.'
      }
    ]
  },

  // =========================================================================
  // UNIT 5 — Y6 BIOMES, SOUTH AMERICA & FAIR TRADE
  // =========================================================================
  {
    id: 'geo_unit_y6_biomes_trade',
    yearGroup: 'year6',
    topicId: 'geo_y6_biomes_trade',
    objectiveId: 'geography.year6.biomes_trade',
    domain: 'Human & Place',
    diagramKind: 'world_biomes',
    genre: 'KS2 Geography · Biomes & Human Trade',
    title: 'World Biomes, the Amazon Basin, Resources & Fair Trade',
    hook: 'Nearly half of all known living plant, insect, and frog species on Earth crowd inside tropical rainforests covering only ~6% of Earth’s land—yet much of Britain’s cocoa, bananas, and timber travels right across those seas!',
    takeaways: [
      'Compare major global biomes: Rainforest, Desert, Tundra, Grassland/Savannah & Temperate',
      'Explore the Amazon Basin (South America) and contrasting UK deciduous landscapes',
      'Understand renewable vs finite energy resources & how Fairtrade empowers farmers'
    ],
    deepDive: [
      {
        heading: 'Biomes: Climate Belts Shape Ecosystems',
        detail: 'A **biome** is a huge global ecological community shaped largely by temperature and rainfall climate zones: lush multi-layered **Tropical Rainforests** along the hot rainy Equator (Amazon Basin across Brazil/Peru); blistering dry **Deserts** (< 25 cm annual rain) near Tropics; frozen treeless **Tundra** permafrost near poles; and four-season **Temperate Deciduous Woodlands** across Britain.',
        example: 'Rainforest trees soar vertically into four distinct layers: Forest Floor -> Understorey -> dense Canopy -> giant sun-lit Emergent trees!'
      },
      {
        heading: 'Contrasting Regions: Amazon Basin vs UK Landscapes',
        detail: 'Fed by colossal warm convection thunderstorms almost daily, South America’s **River Amazon** discharges far more freshwater than any river on Earth, nurturing lush biodiversity AND indigenous communities cleanly. Yet logging cattle ranches, soy plantations, and wildfires threaten tropical carbon sinks—while UK cities balance urban greenbelts, farm conservation, and coastal wind farms.',
        example: 'Amazon trees generate huge oxygen/moisture clouds regulating global rainfall patterns far beyond Brazil!'
      },
      {
        heading: 'Natural Resources, Energy & Fairtrade Economics',
        detail: 'Human trade links continents: countries share food, minerals, timber, and fuels. Finite **fossil fuels** (coal, oil, gas) burn releasing greenhouse gases, whereas **renewable energy** (offshore UK North Sea wind turbines, solar, hydro) replenishes naturally. Meanwhile, **Fairtrade** guarantees tropical cocoa, coffee, and banana smallholders stable minimum prices plus extra community funds for clean water wells and village schools!',
        example: 'Spot the blue-and-green Fairtrade logo on supermarket bananas or chocolate bars showing farmer equity!'
      }
    ],
    didYouKnow: [
      'Over 25% of modern hospital medicines (including muscle relaxants and rosy-periwinkle cancer treatments!) originally came from wild tropical rainforest plants.',
      'Britain leads Europe in offshore North Sea wind generation—spinning single turbine blades longer than an airliner wing!'
    ],
    myths: [
      {
        myth: 'Thick muddy Amazon rainforest ground must hold metres of deep ultra-rich dark garden humus underneath.',
        truth: 'Heat and microbes rot dead leaves SO swiftly that almost all nutrients sit locked inside living tree trunks—once forest gets cut down, rain washes thin soil barren fast!'
      },
      {
        myth: 'Fairtrade simply raises supermarket shop donations blindly like charity tins.',
        truth: 'Fairtrade builds fair long-term *trade rules* paying skilled crop growers guaranteed minimum harvest prices directly!'
      }
    ],
    miniCheck: {
      question: 'Why does a sudden clearing of dense Amazon rainforest trees often turn leftover pasture fields dry and poor within only a few years?',
      options: [
        'Rainforest nutrients stay locked inside living canopy vegetation rather than soil—removing trees exposes thin red soil directly to torrential rain washout.',
        'Because South American crops freeze under winter snow permafrost.',
        'Because desert camels eat every leaf cleanly underwater.'
      ],
      correctIndex: 0,
      explanation: 'Fast tropical nutrient cycling lives overhead in plants; exposed soil leaches rapidly without forest cover!'
    },
    glossary: [
      { term: 'Biome', meaning: 'Vast ecological zone sharing matching climate, soil, vegetation belts, and animal life.', example: 'Savannah grasslands, deserts, tundra, and rainforest are major biomes.' },
      { term: 'Canopy', meaning: 'Thick interlocking leafy roof ~30 m above ground capturing most tropical rainforest sunshine.', example: 'Sloths, macaws, and tree frogs spend almost entire lives in the canopy.' },
      { term: 'Fairtrade', meaning: 'Global trading standard guaranteeing fair stable prices and safe working terms for growers in developing regions.', example: 'Fairtrade premiums build cocoa-village schools and wells.' },
      { term: 'Renewable Energy', meaning: 'Power generated from naturally replenished flows (wind, solar sunlight, tides, rivers) rather than burning finite coal/oil.', example: 'Offshore wind farms along East Anglia supply millions of UK homes.' }
    ],
    paragraphs: [
      'Latitude and rainfall group Earth’s land into huge ecological biomes: hot wet Equatorial tropical rainforests (like South America’s Amazon Basin), scorching arid deserts, treeless frozen tundra, and four-season UK temperate woodlands.',
      'Inside rainforests, plants compete skyward across four vertical layers (Floor, Understorey, Canopy, Emergents), storing vast carbon and sheltering extraordinary biodiversity alongside indigenous communities.',
      'Global trade exchanges regional food, minerals, and fuels: moving from carbon-heavy finite fossil fuels toward clean wind and solar renewable energy slows climate disruption.',
      'Fairtrade agreements protect tropical farmers producing our cocoa, coffee, and bananas by guaranteeing minimum fair earnings and community premiums instead of exploitative bargain prices.'
    ],
    keyWords: ['biome', 'Amazon Basin', 'canopy', 'renewable energy', 'Fairtrade', 'tundra'],
    questions: [
      {
        id: 'y6_bt_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which global biome grows along the hot rainy Equator in distinct towering layers from dark Forest Floor up to Emergent crowns?',
        payload: { options: [{ id: 'A', label: 'Arctic Tundra' }, { id: 'B', label: 'Tropical Rainforest' }, { id: 'C', label: 'Arid Sahara Desert' }, { id: 'D', label: 'Ice Cap' }], answer: 'B' },
        hints: ['Check Point 1 and the World Biomes SVG.', 'Think of Brazil’s wet steaming Amazon Basin.', 'Tropical Rainforest supports dense towering canopy biodiversity.'],
        explanation: 'Equatorial heat and daily heavy convection rainfall create multi-layered tropical rainforest biomes.'
      },
      {
        id: 'y6_bt_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 describing frozen treeless northern landscapes near Earth’s poles.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['tundra', 'frozen tundra'] },
        hints: ['Read the end of Point 1 carefully.', 'Also check the blue box on the World Biomes SVG!', '"tundra" hosts frozen permafrost soil underneath mosses and Arctic foxes.'],
        explanation: 'Bitter winds, low winter sun, and frozen permafrost prevent tall trees growing across Arctic tundra.'
      },
      {
        id: 'y6_bt_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Identify how Fairtrade safeguards growers of bananas, cocoa, and coffee:',
        payload: {
          sentenceParts: ['Buying certified Fairtrade goods supports tropical smallholders with ', ' plus community investment funds.'],
          options: [
            'guaranteed fair minimum crop prices',
            'unpaid slave shipping rates',
            'burning down tropical rainforests automatically',
            'oil-fired coastal heaters'
          ],
          answer: 'guaranteed fair minimum crop prices'
        },
        hints: ['Check Point 4 on your Study Guide.', 'If global wholesale cocoa crashes wildly, stable fair floors save families from hunger!', 'Fairtrade enforces fair trading contracts rather than charity alone.'],
        explanation: 'Guaranteed minimum prices shield small farmers against erratic market drops.'
      },
      {
        id: 'y6_bt_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which energy sources are cleanly RENEWABLE rather than burning limited underground reserves?',
        payload: {
          options: [
            { id: 'A', label: 'Offshore wind turbines, solar panels, and hydroelectric river dams' },
            { id: 'B', label: 'Black mined coal seams and crude petrol oil only' },
            { id: 'C', label: 'Natural methane gas burnt in furnaces' },
            { id: 'D', label: 'Sedimentary sandstone bricks' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully!', 'Coal, oil, and natural gas took millions of years to form once—burning them adds carbon!', 'Sun, wind, tides, and flowing water replenish continuously!'],
        explanation: 'Wind, solar, hydro, and tidal sources renew continuously with tiny carbon footprints.'
      },
      {
        id: 'y6_bt_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare why tropical rainforest trees keep smooth wide flat "drip-tip" waxy leaves year-round while British oak trees drop golden leaves every autumn:',
        payload: {
          options: [
            { id: 'A', label: 'Evergreen drip-tip leaves shed torrential tropical rain swiftly year-round to resist mould; cold dark UK winters force oak trees to shed delicate leaves saving water and frost energy' },
            { id: 'B', label: 'Because UK oaks turn into Arctic tundra icebergs in October' },
            { id: 'C', label: 'Because Amazon rainforests freeze below −20 °C every January' },
            { id: 'D', label: 'Because oak leaves prefer growing underground in soils' }
          ],
          answer: 'A'
        },
        hints: ['Compare Equatorial no-winter nonstop wet rain vs temperate UK winter frost!', 'Why keep leaves running in Britain when winter sun is weak and soil freezes?', 'Plants adapt leaves cleanly to each biome’s climate calendar!'],
        explanation: 'Rainforest drip-tips drain heavy daily showers while UK deciduous trees go dormant through icy winters.'
      },
      {
        id: 'y6_bt_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Notice many major rainforest birds like toucans and tree frogs never even step down to the muddy ground floor! Why does life crowd up inside the high **canopy** layer?',
        payload: {
          options: [
            { id: 'A', label: 'Over 80% of rainforest sunlight, flowers, fruits, seeds, and insects gather high inside the leafy treetop canopy roof' },
            { id: 'B', label: 'Because floor mud is boiling volcanic lava' },
            { id: 'C', label: 'Because birds lose flying feathers under trees' },
            { id: 'D', label: 'Because Amazon rainfall falls upwards from roots' }
          ],
          answer: 'A'
        },
        hints: ['Look straight up from the dim shaded forest floor!', 'Dense canopy leaves soak up 90% of sunlight—powering berries, blossoms, and beetles aloft!', 'Abundant sunlit food concentrates life high in branches.'],
        explanation: 'Canopy crowns trap sunlight, driving booming fruits, nuts, insects, and arboreal food webs.'
      },
      {
        id: 'y6_bt_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Contrast human food miles: buying strawberries flown 8,000 km by jet cargo in winter vs local Kent apples stored cleanly in autumn:',
        payload: {
          sentenceParts: ['Flying perishable crops long air-freight distances drastically increases a meal’s ', '.'],
          options: ['carbon footprint from jet aviation fuel', 'Fairtrade soil minerals', 'local county biodiversity', 'Arctic permafrost depth'],
          answer: 'carbon footprint from jet aviation fuel'
        },
        hints: ['Think about seasonal eating vs refrigerated jumbo jets!', 'Seasonal home crops avoid heavy air-freight greenhouse gas emissions.', 'Balancing fair global trade (for goods like bananas/cocoa that can’t grow in UK!) with seasonal local crops helps climate!'],
        explanation: 'Air-freighted out-of-season fruit carries vastly higher transport carbon emissions than local seasonal produce.'
      },
      {
        id: 'y6_bt_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Why must global desert organisms—such as desert foxes (*fennecs*) and camel caravans—adapt differently from British woodland foxes?',
        payload: {
          options: [
            { id: 'A', label: 'Blistering heat and extreme drought require huge heat-radiating ears, pale fur, water-saving behaviour, or hunting cool nights' },
            { id: 'B', label: 'Desert foxes wear heavy snowshoe polar bear blubber' },
            { id: 'C', label: 'Camels breathe underwater like fish gills' },
            { id: 'D', label: 'Deserts stay rainy and chilly every single day' }
          ],
          answer: 'A'
        },
        hints: ['Check World Biomes SVG center panel: Arid Desert (< 25 cm rain/year)!', 'How do big thin vascular ears cool desert foxes quickly without wasting water sweating?', 'Radiating heat and shifting nocturnal activity solves brutal desert stress!'],
        explanation: 'Biomes dictate survival physiology: deserts favour water retention and night activity to dodge midday heat.'
      },
      {
        id: 'y6_bt_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Looking closely at deforestation in Brazil or Indonesia: why does clearing huge rainforest tracts affect Britain and countries across oceans TOO, rather than solely hurting local towns?',
        payload: {
          options: [
            { id: 'A', label: 'Forests absorb billions of tonnes of carbon dioxide and transpire global rain clouds—burning/cutting them accelerates global warming and wipes out irreplaceable medicines' },
            { id: 'B', label: 'Because Amazon wooden boats float directly up England’s Pennines' },
            { id: 'C', label: 'Because cutting trees makes Prime Meridian clocks freeze at 12:00' },
            { id: 'D', label: 'Because Britain has zero temperate trees left' }
          ],
          answer: 'A'
        },
        hints: ['Connect Amazon Basin to global climate ("carbon sinks") and biodiversity medicines!', 'Every biosphere links cleanly across one shared atmosphere!', 'Protecting tropical forests benefits human climate stability worldwide—while wealthy countries help fund sustainable livelihoods!'],
        explanation: 'Rainforest destruction accelerates greenhouse warming and permanently erases shared global biodiversity.'
      },
      {
        id: 'y6_bt_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare why coastal cities like Aberdeen, Hull, and Rotterdam invest heavily in giant offshore North Sea wind arrays rather than covering fertile eastern wheat farmland in wind turbines:',
        payload: {
          options: [
            { id: 'A', label: 'Flat open seas carry stronger steady unobstructed winds without taking scarce farmland or crowded residential views away' },
            { id: 'B', label: 'Because wind never blows over flat farmland on land' },
            { id: 'C', label: 'Because saltwater turns metal cables into copper batteries' },
            { id: 'D', label: 'Because North Sea ships run solely on coal' }
          ],
          answer: 'A'
        },
        hints: ['Balance competing human land use + wind speed + geography of shallow Dogger Bank / North Sea!', 'Sea winds spin smooth and steady without friction from buildings or hills!', 'Marine wind farming preserves productive arable grain land cleanly.'],
        explanation: 'Unobstructed marine winds yield higher output without competing with precious agricultural soil.'
      },
      {
        id: 'y6_bt_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 2 referring to the rich variety of all living plants, fungi, and animals sharing an ecosystem.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['biodiversity', 'extraordinary biodiversity'] },
        hints: ['Read the middle of Point 2 carefully.', 'Bio (living) + diversity (variety)!', '"biodiversity" is highest across equatorial rainforest canopies and coral reefs.'],
        explanation: 'Biodiversity measures richness and balance across species in habitats.'
      },
      {
        id: 'y6_bt_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'When families see "Palm Oil" on biscuit wrappers, geographers highlight a tricky trade dilemma: sustainable certified palm plantations use far LESS land per litre of oil than soy or rapeseed, YET uncontrolled burning wipes out orangutan forests. What balanced consumer step helps most?',
        payload: {
          options: [
            { id: 'A', label: 'Back strictly verified deforestation-free certified supply chains (like RSPO / Fairtrade) preserving intact forests alongside fair farmer income' },
            { id: 'B', label: 'Chop twice as much forest down to grow lower-yield oils hastily' },
            { id: 'C', label: 'Stop importing all tropical spices globally overnight' },
            { id: 'D', label: 'Ignore origin labels completely' }
          ],
          answer: 'A'
        },
        hints: ['Think carefully: knee-jerk total boycotts sometimes push poorer farms toward LESS efficient oil crops clearing EVEN MORE land!', 'Rewarding verified sustainable deforestation-free farming solves BOTH conservation AND family jobs!', 'Responsible sourcing balances ecology and human trade cleanly.'],
        explanation: 'Verified sustainable sourcing protects habitats without impoverishing smallholders or forcing more land clearance.'
      }
    ]
  },

  // =========================================================================
  // UNIT 6 — Y6 MAP SKILLS: Compass, Contours & 4-/6-Figure Grid References
  // =========================================================================
  {
    id: 'geo_unit_y6_maps_grids',
    yearGroup: 'year6',
    topicId: 'geo_y6_maps_grids',
    objectiveId: 'geography.year6.map_grid_skills',
    domain: 'Fieldwork & Maps',
    diagramKind: 'ordnance_grid',
    genre: 'KS2 Geography · Map & Fieldwork Skills',
    title: 'Ordnance Survey Maps: 8 Compass Points, Contours & Grid References',
    hook: 'Imagine mountain rescue teams racing across foggy Yorkshire fells to locate one stranded walker—without street signs or postcodes, a 6-figure Ordnance Survey grid reference narrows down a huge park cleanly to one exact 100-metre patch!',
    takeaways: [
      'Master all 8 compass directions (N, NE, E, SE, S, SW, W, NW)',
      'Read brown contour lines and OS map keys to spot steep cliffs vs gentle valleys',
      'Pinpoint 4-figure and 6-figure grid references reliably ("Along corridor, up stairs")'
    ],
    deepDive: [
      {
        heading: 'Eight Compass Points & Bearings',
        detail: 'Every map top usually faces North (N). Clockwise main cardinal points run **North -> East -> South -> West** ("Never Eat Shredded Wheat!"). Halfway intercardinal corners form **North-East (NE), South-East (SE), South-West (SW), and North-West (NW)**—giving hikers 8 clean bearings across countryside paths.',
        example: 'Walking from Cardiff toward London travels due **East**, whereas driving from Birmingham up to Edinburgh heads mainly **North / North-West**!'
      },
      {
        heading: 'Brown Contour Lines, Scale Bars & OS Symbols',
        detail: 'On British Ordnance Survey (OS) maps, universal keys keep clutter minimal: blue lines track rivers/canals, dashed green marks footpaths, blue phone/info badges mark visitor hubs, and orange **contour lines** connect equal heights above sea level! Closely squashed contours warn of steep climbing cliffs; wide spaced contours show easy flat terrain.',
        example: 'Look at standard 1:25,000 Explorer maps: 4 cm across paper equals 1 real-world km across hills!'
      },
      {
        heading: '4-Figure & 6-Figure Grid References ("Corridor then Stairs")',
        detail: 'Grid lines numbering West-to-East along bottom edges are **Eastings**; horizontal lines climbing South-to-North are **Northings**. Always pinpoint a square via its **BOTTOM-LEFT corner**: read **Eastings across first ("along the corridor"), then Northings up ("up the stairs")**! For extra pinpoint 6-figure accuracy, mentally divide the 1 km square into tenths (0–9) across and up.',
        example: 'Look at the Campsite SVG diagram: left edge Easting = 43, bottom edge Northing = 12 -> 4-figure square is **4312** (middle of square -> 6-fig **435125**!).'
      }
    ],
    didYouKnow: [
      'Ordnance Survey began in 1791 originally mapping Scottish Highlands accurately for British cartographers—growing today into one of the most detailed national map agencies on Earth!',
      'Notice the tiny letter prefixes like "SE" or "TQ" ahead of OS grid squares divide the entire island cleanly into huge 100 km grid tiles.'
    ],
    myths: [
      {
        myth: 'On maps, moving UP always means hiking uphill up a mountain.',
        truth: 'Moving straight toward the TOP edge of a standard map means heading **NORTH**, even if you are walking cleanly downhill beside a valley river!'
      },
      {
        myth: 'When contour lines crowd really close together, terrain is super smooth and flat.',
        truth: 'Exact opposite! Tightly squashed contour rings show height climbing rapidly every step—meaning a very steep hillside or cliff!'
      }
    ],
    miniCheck: {
      question: 'An OS contour map shows dark orange rings packed tightly touching almost side by side on Hill A, whereas Hill B has wide snowy gaps between rings. Which hill is MUCH steeper to climb?',
      options: [
        'Hill A — tightly packed contours signal rapid altitude gain over tiny horizontal distance',
        'Hill B — wide contour gaps always mean vertical cliffs',
        'Both hills stay totally flat sea beaches'
      ],
      correctIndex: 0,
      explanation: 'Since each contour marks equal height jump (e.g. +10 m), squeezing many jumps close together equals a steep climb!'
    },
    glossary: [
      { term: 'Eastings', meaning: 'Vertical map grid numbers rising left-to-right ("along the corridor"), always given FIRST.', example: 'On the map key, Easting 43 borders the square’s left wall.' },
      { term: 'Northings', meaning: 'Horizontal map grid numbers rising bottom-to-top ("up the stairs"), always given SECOND.', example: 'Northing 12 forms the square’s bottom floor edge.' },
      { term: 'Contour Line', meaning: 'Continuous curved orange/brown map line connecting points standing at exact equal height above sea level.', example: 'Concentric rings shrinking inward show a hill summit peak.' },
      { term: 'Map Scale', meaning: 'Ratio converting tiny paper centimetres cleanly into real outdoor kilometres.', example: 'At 1:50,000, 2 cm on paper equals 1 real km.' }
    ],
    paragraphs: [
      'Maps orient directions via eight compass points—clockwise: N, NE, E, SE, S, SW, W, NW—keeping North aligned cleanly upward unless rotated.',
      'Universal OS map symbols mark rivers, woods, churches, and footpaths compactly, while brown contour lines connect equal heights above sea level—crowding tightly on steep cliffs and spreading wide over gentle plains.',
      'To state any 4-figure grid reference accurately, locate the square’s bottom-left corner: read Eastings across first ("along the corridor") followed by Northings upward ("up the stairs").',
      'Splitting each 1 km grid square into tenths (0–9) extends coordinates into pinpoint 6-figure grid references accurate to 100 metres—essential during hillside fieldwork and mountain rescue.'
    ],
    keyWords: ['Eastings', 'Northings', 'contour lines', '8 compass points', 'grid reference'],
    questions: [
      {
        id: 'y6_mg_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Using the classic grid-reference rule ("Along the corridor then up the stairs"), which number comes FIRST?',
        payload: {
          options: [
            { id: 'A', label: 'Eastings (read along the bottom horizontal axis left-to-right)' },
            { id: 'B', label: 'Northings (read vertically up the side axis)' },
            { id: 'C', label: 'Brown hill height in metres' },
            { id: 'D', label: 'Whichever number looks biggest' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 and our Grid Reference SVG!', 'Walking "along the corridor" moves across sideways Eastward first!', 'Eastings ALWAYS precede Northings cleanly.'],
        explanation: 'Eastings along the corridor come first; Northings up the stairs come second.'
      },
      {
        id: 'y6_mg_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 2 naming the map lines linking equal land height above sea level.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['contour lines'] },
        hints: ['Read Point 2 carefully.', 'Usually drawn crisp orange-brown across British hillside maps!', '"contour lines" reveal terrain steepness cleanly on flat paper.'],
        explanation: 'Contour lines map 3D mountain height onto 2D paper surfaces.'
      },
      {
        id: 'y6_mg_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Identify the compass bearing sitting halfway between South and West:',
        payload: {
          sentenceParts: ['Turning clockwise halfway between due South and due West faces ', '.'],
          options: ['South-West (SW)', 'North-East (NE)', 'South-East (SE)', 'North-West (NW)'],
          answer: 'South-West (SW)'
        },
        hints: ['Picture a compass rose: North up, South down, East right, West left.', 'Always write North/South BEFORE East/West cleanly!', 'Between S and W = South-West (SW).'],
        explanation: 'Eight compass points run clockwise N, NE, E, SE, S, SW, W, NW.'
      },
      {
        id: 'y6_mg_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Look at our Campsite SVG diagram: left edge = 43, bottom edge = 12. Which 4-figure grid reference locates that yellow square?',
        payload: { options: [{ id: 'A', label: '1243' }, { id: 'B', label: '4312' }, { id: 'C', label: '4413' }, { id: 'D', label: '4212' }], answer: 'B' },
        hints: ['Apply Eastings (43) across FIRST, then Northings (12) up SECOND!', 'Never pick the right/top boundaries (44/13) — use the bottom-left corner!', '43 + 12 = 4312!'],
        explanation: 'Bottom-left corner coordinates give square 4312 cleanly.'
      },
      {
        id: 'y6_mg_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Hikers follow a muddy trail walking directly North-East (NE) toward a trig point, then spot fog and reverse straight back along the exact same line to their car. What compass direction must they walk back?',
        payload: { options: [{ id: 'A', label: 'South-West (SW)' }, { id: 'B', label: 'North-West (NW)' }, { id: 'C', label: 'South-East (SE)' }, { id: 'D', label: 'Due East (E)' }], answer: 'A' },
        hints: ['Every compass direction’s direct 180° opposite flips BOTH North<->South AND East<->West!', 'Opposite of North = South; opposite of East = West!', 'Reversing North-East returns straight South-West!'],
        explanation: '180° reciprocal bearing flips NE completely across to SW.'
      },
      {
        id: 'y6_mg_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Why do outdoor mountain leaders prefer a **6-figure** grid reference like `435 125` instead of just `4312` during misty hill rescues?',
        payload: {
          options: [
            { id: 'A', label: 'A 4-figure square spans an entire 1 km × 1 km area, whereas a 6-figure coordinate zooms cleanly down to a tight 100 m × 100 m patch' },
            { id: 'B', label: 'Because 6-figure numbers shine orange in pitch night mist' },
            { id: 'C', label: 'Because 4-figure maps forget Eastings completely' },
            { id: 'D', label: 'Because GPS compasses ban digits smaller than 100' }
          ],
          answer: 'A'
        },
        hints: ['Imagine searching a 1-kilometre-wide dense forest in thick mist vs checking one 100-metre patch!', 'Adding 3rd tenth digits splits each 1 km box into 100 tiny mini-squares.', 'Precision saves vital rescue search time!'],
        explanation: 'Six-figure grids narrow search zones 100-fold compared with whole 1 km four-figure boxes.'
      },
      {
        id: 'y6_mg_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Interpret closely packed orange rings shrinking smaller and smaller inside a loop with a blue triangle "385" in the middle:',
        payload: {
          sentenceParts: ['Shrinking concentric contour circles closing around a height number mark ', '.'],
          options: ['a rising hill or mountain summit peak', 'a flat ocean harbour dock', 'an underground coal cellar', 'a gentle sandy beach plain'],
          answer: 'a rising hill or mountain summit peak'
        },
        hints: ['Look at contour numbers climbing upward ring by ring toward center spot height 385 m!', 'Blue triangle = triangulation ("trig") pillar atop summits.', 'Rings shrinking inward toward higher numbers mean a hilltop!'],
        explanation: 'Ascending closed contour loops pinpoint mountain summits and ridges cleanly.'
      },
      {
        id: 'y6_mg_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'On a 1:25,000 OS Explorer trail map, every big grid square printed on paper measures 4 cm across and represents 1 real km outside. If Sam’s footpath measures 12 cm straight on the map, how far will his boots walk?',
        payload: { options: [{ id: 'A', label: '3 km' }, { id: 'B', label: '12 km' }, { id: 'C', label: '48 km' }, { id: 'D', label: '1.5 km' }], answer: 'A' },
        hints: ['4 cm paper = 1 real km outside!', 'How many 4 cm chunks fit inside 12 cm?', '12 ÷ 4 = 3 km walk!'],
        explanation: 'Every 4 cm map length equals 1 real km, so 12 cm equals 3 km.'
      },
      {
        id: 'y6_mg_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Two hikers plan Route Alpha vs Route Beta between Village X (height 40 m) and Hut Y (height 340 m). Both trails measure 2 km on paper—yet Route Alpha crosses 15 contour lines sharply straight uphill while Route Beta winds sideways gently climbing over longer zigzag distance. Which suits beginners better?',
        payload: {
          options: [
            { id: 'A', label: 'Route Beta’s gentle angled zigzag path reduces steep strain and slipping hazards even though distance is slightly longer' },
            { id: 'B', label: 'Route Alpha because crossing 15 tight contours means walking cleanly flat downhill' },
            { id: 'C', label: 'Neither—only contour lines facing West can be climbed safely' },
            { id: 'D', label: 'Routes with vertical cliff symbols are always easiest for buggies' }
          ],
          answer: 'A'
        },
        hints: ['Look at why mountain tracks zig-zag calmly across contours rather than diving vertically up cliffs!', 'Crossing closely packed contours quickly = brutal steep incline!', 'Spreading +300 m climb over gentler distance reduces knees’ workload and risk.'],
        explanation: 'Contour density reveals gradient steepness, guiding safer accessible route choices.'
      },
      {
        id: 'y6_mg_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Look at the Campsite SVG again (`43` left, `44` right; `12` bottom, `13` top). Suppose an old stone well sits near the VERY TOP-LEFT inside square 4312 (barely inside 43, right up almost touching line 13!). Pick its closest 6-figure reference:',
        payload: { options: [{ id: 'A', label: '431 129' }, { id: 'B', label: '439 121' }, { id: 'C', label: '441 131' }, { id: 'D', label: '435 125' }], answer: 'A' },
        hints: ['Break down tenths carefully! Just barely past Easting 43 = 431; almost touching top line 13 (from bottom 12) = 129!', 'Don’t cross into square 44 or 13 yet!', '431 129 places it top-left neatly inside 4312!'],
        explanation: 'Easting ~1/10 across (`431`) paired with Northing ~9/10 up (`129`) locates top-left within 4312.'
      },
      {
        id: 'y6_mg_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 3 naming which corner of a grid square we ALWAYS anchor 4-figure coordinates onto.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['bottom-left', 'bottom-left corner'] },
        hints: ['Check the middle of Point 3.', 'Where do Easting (left edge) and Northing (bottom edge) intersect?', 'Always anchor cleanly onto the square’s "bottom-left corner"!'],
        explanation: 'Using bottom-left borders universally stops adjacent grid squares colliding.'
      },
      {
        id: 'y6_mg_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Fieldwork Year 6 pupils test river depth and speed downstream along a local stream using tape measures, weighted meter sticks, cork floats, and clipboards plotting sketch maps. Why must every pupil record grid references and weather date right beside measurements?',
        payload: {
          options: [
            { id: 'A', label: 'Exact location coordinates and rainfall conditions let another team re-visit exact spots fairly later to compare true river change over seasons' },
            { id: 'B', label: 'Because cork floats sink instantly without 6-figure Eastings' },
            { id: 'C', label: 'To colour river maps solid pink cleanly' },
            { id: 'D', label: 'Because Prime Meridian time clocks freeze streams at noon' }
          ],
          answer: 'A'
        },
        hints: ['Think Working Geographically / Fieldwork reliability!', 'How can Year 6 students next autumn measure whether a flood eroded that exact bank curve?', 'Pinpoint spatial coordinates + context turn notes into repeatable scientific evidence!'],
        explanation: 'Accurate spatial grid references and conditions ensure geographical fieldwork remains verifiable over time.'
      }
    ]
  }
];
