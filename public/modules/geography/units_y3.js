/**
 * Year 3 KS2 Geography Study Units: UK Regions, Water Cycle & Rivers, Volcanoes & Earthquakes.
 */

export const Y3_GEO_UNITS = [
  // =========================================================================
  // UNIT 1 — UK Nations, Counties & Landscapes
  // =========================================================================
  {
    id: 'geo_unit_y3_uk',
    yearGroup: 'year3',
    topicId: 'geo_y3_uk',
    objectiveId: 'geography.year3.uk_locations',
    domain: 'Locational UK',
    diagramKind: 'uk_map_regions',
    genre: 'KS2 Geography · United Kingdom',
    title: 'UK Nations, Counties, Cities & Major Landmarks',
    hook: 'Did you know Great Britain is only the single largest island holding three countries—whereas adding Northern Ireland across the Irish Sea makes the full four-nation United Kingdom?',
    takeaways: [
      'Tell apart Great Britain, United Kingdom, and British Isles accurately',
      'Locate UK capital cities, counties (Yorkshire, Cornwall, Kent), seas & mountain ranges',
      'Identify longest UK rivers (Severn & Thames) and highest peaks (Ben Nevis, Snowdon/Yr Wyddfa)'
    ],
    deepDive: [
      {
        heading: 'Four Nations, Four Capitals & Surrounding Seas',
        detail: 'The United Kingdom unites England (London), Scotland (Edinburgh), Wales (Cardiff), and Northern Ireland (Belfast). Surrounding waters include the North Sea to the east, English Channel to the south, Irish Sea between Britain and Ireland, and Atlantic Ocean to the west.',
        example: 'Travelling west across the Irish Sea from Liverpool docks takes ferries cleanly into Belfast!'
      },
      {
        heading: 'UK Counties, Cities & Topographical Features',
        detail: 'English regions divide into historic counties like coastal Cornwall, industrial Yorkshire and Lancashire, farming Norfolk, and London along the tidal River Thames. Major hills and peaks rise mostly north and west: the spine of England (Pennines), Wales’s Snowdon (Yr Wyddfa, 1,085 m), Northern Ireland’s Mourne Mountains, and Scotland’s towering Ben Nevis (1,345 m).',
        example: 'Notice Britain’s highland rocks sit west and north while flatter, fertile grain farmland spreads across south-eastern England!'
      },
      {
        heading: 'Longest UK Rivers & Changing Land Use',
        detail: 'Starting in rainy Welsh Plynlimon hills, the winding River Severn flows 354 km south into the Bristol Channel—pipping England’s iconic River Thames (346 km through Oxford and London). Across centuries, UK land use shifted from vast ancient oak wildwood to hedged patchwork farms, canal/railway hubs, and growing cities.',
        example: 'Look at rural Devon vs central Manchester: physical hills vs flat port access shaped where modern UK towns grew!'
      }
    ],
    didYouKnow: [
      'Scotland alone includes nearly 800 windswept islands including Shetland, Orkney, Skye, and Mull!',
      'At just 34 km wide, the Strait of Dover in the English Channel connects Kent closely enough to glimpse French chalk cliffs on crisp sunny mornings.'
    ],
    myths: [
      {
        myth: 'England and Great Britain mean the exact same place.',
        truth: 'England is ONE country; Great Britain is the entire island holding England, Scotland, AND Wales; United Kingdom adds Northern Ireland too!'
      },
      {
        myth: 'River Thames is the longest river anywhere in the United Kingdom.',
        truth: 'At 354 km, the River Severn (Wales into England) edges out the River Thames (346 km) as the longest UK river!'
      }
    ],
    miniCheck: {
      question: 'A coastal ferry sails east out of Hull into the sea separating Yorkshire from Denmark and Norway. Which sea is it crossing?',
      options: ['The Irish Sea', 'The North Sea', 'The English Channel'],
      correctIndex: 1,
      explanation: 'Eastern Britain faces the chilly North Sea across toward Scandinavia and mainland Europe!'
    },
    glossary: [
      { term: 'Capital City', meaning: 'Primary city housing a nation’s central parliament and government.', example: 'Cardiff became Wales’s official capital in 1955.' },
      { term: 'County', meaning: 'Regional administrative division dividing nations into smaller local areas.', example: 'Surrey, Derbyshire, and Cornwall are English counties.' },
      { term: 'Topography', meaning: 'Natural physical relief shape of land including hills, valleys, peaks, and coast.', example: 'Cumbria has rugged steep mountain topography.' },
      { term: 'Estuary', meaning: 'Wide tidal mouth where salty seawater mixes smoothly with freshwater leaving a river.', example: 'The Thames Estuary widens vastly east of London.' }
    ],
    paragraphs: [
      'The United Kingdom comprises four distinct nations and capitals: England (London), Scotland (Edinburgh), Wales (Cardiff), and Northern Ireland (Belfast), washed by the North Sea, Irish Sea, English Channel, and Atlantic Ocean.',
      'Britain’s tallest mountains cluster north and west—including the Pennines spine, Snowdon (Yr Wyddfa) in Wales, and the UK’s highest summit, Ben Nevis (1,345 m) in Scotland.',
      'Fed by Atlantic rains in mid-Wales hills, the 354 km River Severn flows longest across the UK, narrowly ahead of England’s tidal 346 km River Thames.',
      'UK counties like coastal Cornwall, Yorkshire, and Norfolk balance fertile farms, national parks, port hubs, and cities—reflecting centuries of shifting human land use.'
    ],
    keyWords: ['United Kingdom', 'Ben Nevis', 'River Severn', 'North Sea', 'counties'],
    questions: [
      {
        id: 'y3_uk_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'What is the capital city of Wales?',
        payload: { options: [{ id: 'A', label: 'Edinburgh' }, { id: 'B', label: 'Cardiff' }, { id: 'C', label: 'Belfast' }, { id: 'D', label: 'Birmingham' }], answer: 'B' },
        hints: ['Check Point 1 and the UK Capitals diagram.', 'Edinburgh = Scotland; Belfast = Northern Ireland.', 'Cardiff sits on southern Welsh coast as Wales’s capital.'],
        explanation: 'London (England), Edinburgh (Scotland), Cardiff (Wales), and Belfast (Northern Ireland) are the four UK capitals.'
      },
      {
        id: 'y3_uk_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word name in point 2 of the highest mountain peak anywhere in the UK.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['ben nevis'] },
        hints: ['Check the final part of Point 2.', 'It towers 1,345 metres inside Scotland’s Highlands.', '"Ben Nevis" stands tallest across the UK.'],
        explanation: 'Towering at 1,345 m in Lochaber, Scotland, Ben Nevis tops Snowdon (1,085 m) and Scafell Pike (978 m).'
      },
      {
        id: 'y3_uk_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Distinguish between Great Britain and the United Kingdom:',
        payload: {
          sentenceParts: ['Great Britain contains England, Scotland, and Wales, whereas the full United Kingdom also adds ', '.'],
          options: ['Northern Ireland', 'Southern France', 'Yorkshire alone', 'Greenland Island'],
          answer: 'Northern Ireland'
        },
        hints: ['Look at the Story Hook and Point 1 carefully.', 'Three nations share Great Britain’s landmass; one sits across the Irish Sea!', 'Northern Ireland completes all 4 nations of the UK.'],
        explanation: 'The full country name is United Kingdom of Great Britain and Northern Ireland.'
      },
      {
        id: 'y3_uk_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which is the LONGEST river in the United Kingdom at 354 km?',
        payload: { options: [{ id: 'A', label: 'River Thames' }, { id: 'B', label: 'River Severn' }, { id: 'C', label: 'River Mersey' }, { id: 'D', label: 'River Tyne' }], answer: 'B' },
        hints: ['Check Point 3 carefully!', 'It flows from Welsh hills through Shrewsbury, Worcester, and Gloucester.', 'At 354 km, River Severn beats River Thames (346 km).'],
        explanation: 'River Severn winds 354 km from mid-Wales into the Bristol Channel.'
      },
      {
        id: 'y3_uk_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Look at a relief map of Britain. Why do sheep farming and rugged mountain reservoirs dominate north-western Wales and Scotland while golden wheat arable farms blanket eastern England (Lincolnshire, Norfolk)?',
        payload: {
          options: [
            { id: 'A', label: 'West/north brings steep rocky mountains and heavy Atlantic rain ideal for grass/dams; flat fertile eastern soils and drier sun suit wheat harvests' },
            { id: 'B', label: 'Because tractors cannot drive east of Oxford' },
            { id: 'C', label: 'Because sheep refuse to eat grass outside London' },
            { id: 'D', label: 'Because eastern Norfolk sits higher than Ben Nevis' }
          ],
          answer: 'A'
        },
        hints: ['Connect physical landscape + prevailing westerly Atlantic weather!', 'Steep slopes suit nimble hill sheep; flat lowlands suit wide wheat combines.', 'Physical climate and slope directly shape regional agriculture!'],
        explanation: 'Flat drier eastern lowlands favour arable crops, while wet steep western uplands favour pasture farming.'
      },
      {
        id: 'y3_uk_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Which sea separates Great Britain cleanly from the island of Ireland?',
        payload: { options: [{ id: 'A', label: 'North Sea' }, { id: 'B', label: 'Irish Sea' }, { id: 'C', label: 'English Channel' }, { id: 'D', label: 'Mediterranean Sea' }], answer: 'B' },
        hints: ['Check the seas listed in Point 1.', 'Think of ferries connecting Holyhead (Wales) -> Dublin, or Cairnryan -> Belfast.', 'The Irish Sea separates both islands!'],
        explanation: 'The Irish Sea sits centrally between Wales/England/Scotland and Ireland.'
      },
      {
        id: 'y3_uk_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Locate the mountain ridge running down the centre of northern England like a backbone:',
        payload: {
          sentenceParts: ['Stretching from Derbyshire northwards toward the Scottish borders, the ', ' forms "the backbone of England".'],
          options: ['Pennines', 'Alps', 'Himalayas', 'Norfolk Fens'],
          answer: 'Pennines'
        },
        hints: ['Check Point 2 carefully.', 'Cities like Manchester and Leeds sit on opposite wet/dry sides of this northern English hill spine.', 'The Pennines divide north-west from north-east England!'],
        explanation: 'The Pennine hills divide Yorkshire and North East England from Lancashire and Manchester.'
      },
      {
        id: 'y3_uk_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did historic UK cities such as London, Bristol, Liverpool, and Newcastle grow huge beside river estuaries?',
        payload: {
          options: [
            { id: 'A', label: 'Wide deep river mouths gave fresh drinking water, bridged crossings, AND sheltered docks opening directly to global trade ships' },
            { id: 'B', label: 'Because Roman castles outlawed inland bridges in Birmingham' },
            { id: 'C', label: 'Because salty river mouths grew wild bananas' },
            { id: 'D', label: 'Because ships climbed Ben Nevis effortlessly' }
          ],
          answer: 'A'
        },
        hints: ['Consider settlement geography before motorways existed!', 'Moving heavy wool, coal, and food by barge or sailing ship beat muddy horse tracks cleanly.', 'Estuary hubs unlocked fishing, trade, and safe inland harbours!'],
        explanation: 'Bridging points and tidal estuaries connected inland farmland cleanly to maritime commerce.'
      },
      {
        id: 'y3_uk_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare Manchester (west of the Pennines) with Hull/Leeds (east). Manchester receives markedly more rainy days annually. Why?',
        payload: {
          options: [
            { id: 'A', label: 'Wet Atlantic winds blow mostly eastwards across Britain; as moist air rises over high Pennine slopes, it cools and drops extra rain on western towns first' },
            { id: 'B', label: 'Hull blocks rainwater upward using solar mirrors' },
            { id: 'C', label: 'Rivers in Yorkshire only flow backward uphill toward Cumbria' },
            { id: 'D', label: 'North Sea wind makes west Manchester hotter than Cairo' }
          ],
          answer: 'A'
        },
        hints: ['Link UK prevailing winds (from warm damp Atlantic Ocean west!) + high mountain cooling!', 'Rising humid air cools -> condenses -> falls on wet western uplands, leaving eastern plains drier (*rain shadow*)!', 'Relief rainfall explains Britain’s wet west vs drier east!'],
        explanation: 'Orographic relief rain falls as moist Atlantic air ascends western Pennine hills, casting a drier lee eastward.'
      },
      {
        id: 'y3_uk_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'A town planner compares land-use maps of Manchester from 1750 vs 2020: green fields and small streams vanished beneath dense brick streets, canals, railways, and warehouses, before new riverside parks returned recently. Why study changing land use?',
        payload: {
          options: [
            { id: 'A', label: 'To understand how human industry, transport, and housing reshape environments—and how planners balance green parks and flood defences today' },
            { id: 'B', label: 'To prove concrete roads grow wild seeds spontaneously' },
            { id: 'C', label: 'To move Scotland southward below Bristol' },
            { id: 'D', label: 'Because old maps never show real rivers accurately' }
          ],
          answer: 'A'
        },
        hints: ['Think of impermeable tarmac vs spongy grass soil during heavy storms!', 'Urbanisation accelerates river flood peaks unless green parks soak rain up.', 'Tracking land-use change guides wise city planning!'],
        explanation: 'Land-use history explains housing growth, flood risks, and urban greening choices.'
      },
      {
        id: 'y3_uk_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 3 naming the sea coast area through which Atlantic rain drains longest into the Severn.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['atlantic'] },
        hints: ['Check the opening word of Point 3.', 'Rain sweeping from this ocean feeds Wales’s uplands!', '"Atlantic" ocean weather supplies western Britain’s rainfall.'],
        explanation: 'Moist Atlantic air masses nourish Britain’s western river headwaters.'
      },
      {
        id: 'y3_uk_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Why do English counties differ slightly from parliamentary constituencies and modern city regions on UK maps?',
        payload: {
          options: [
            { id: 'A', label: 'Historic counties reflect thousand-year shire heritage, whereas councils and voting boundaries update smoothly as urban populations grow' },
            { id: 'B', label: 'Because nobody has drawn a map of Great Britain since 1900' },
            { id: 'C', label: 'Because Scottish Highlands shift coastlines nightly' },
            { id: 'D', label: 'Because Cardiff relocated next to Oxford' }
          ],
          answer: 'A'
        },
        hints: ['Notice "-shire" inside Oxfordshire, Yorkshire, Cheshire—Saxon kings divided shires centuries ago!', 'Fast-growing industrial cities needed modern council boundaries.', 'Historic geography coexists cleanly alongside modern administrative maps!'],
        explanation: 'Historic shire identities endure even as council areas adapt to modern urban growth.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Water Cycle & River Journeys
  // =========================================================================
  {
    id: 'geo_unit_y3_water_rivers',
    yearGroup: 'year3',
    topicId: 'geo_y3_water_rivers',
    objectiveId: 'geography.year3.water_rivers',
    domain: 'Physical Geography',
    diagramKind: 'water_cycle',
    genre: 'KS2 Geography · Physical Processes',
    title: 'The Water Cycle & From River Source to Sea',
    hook: 'Every glass of cool tap water you drink today has already recycled endlessly for billions of years—visiting ancient rainforest leaves, ocean waves, mountain snowdrifts, and puffy cumulus clouds!',
    takeaways: [
      'Explain all 4 Water Cycle steps cleanly: Evaporation, Condensation, Precipitation, Collection',
      'Trace a river journey from mountain Source through V-valleys, Waterfalls, Meanders & Mouth',
      'Understand how erosion and deposition slowly carve curving river meanders'
    ],
    deepDive: [
      {
        heading: 'How Sunlight Drives the Nonstop Water Cycle',
        detail: 'Solar warmth evaporates surface liquid from seas, lakes, and wet puddles into invisible rising vapour gas (while forest leaves breathe vapour via transpiration). High up in freezing sky air, gas cools and condenses round microscopic dust grains into liquid cloud droplets. Once heavy enough, gravity pulls drops down as rain, sleet, hail, or snow (precipitation) to feed springs and rivers.',
        example: 'Spot condensation whenever a warm shower fogs up cold bathroom mirror glass!'
      },
      {
        heading: 'Upper, Middle & Lower Course of a River',
        detail: 'High mountain **sources** gather fast steep narrow streams slicing sharp rocky V-shaped valleys and crashing waterfalls. Across gentler middle valleys, swollen rivers swing side-to-side into sweeping bends (**meanders**), carrying fertile soil across flat floodplains before fanning out into calm tidal **estuary mouths** joining oceans.',
        example: 'At the River Thames’s Cotswold source it is a tiny grassy trickle—at London it spans hundreds of metres wide!'
      },
      {
        heading: 'Shaping the Land: Erosion, Transportation & Deposition',
        detail: 'Fast rushing water hitting the **OUTSIDE** bend of a river curve scrapes soil away (**erosion**), deepening the cliff bank. Meanwhile slower dragging current along the sheltered **INSIDE** bend drops sand and pebbles (**deposition**), building gentle beaches—causing bends to wander wider across plains over centuries!',
        example: 'Extreme tight meanders eventually pinch shut during floods, stranding crescent **oxbow lakes**!'
      }
    ],
    didYouKnow: [
      'Roughly 97% of all water on planet Earth is salty ocean water—under 1% is easily reachable fresh liquid river and lake water!',
      'Trees planted upstream soak heavy storm rainwater like slow green sponges, protecting riverside towns downstream from flash floods.'
    ],
    myths: [
      {
        myth: 'Puffy white clouds are fluffy clouds of hot steam gas floating gently in the sky.',
        truth: 'Water vapour gas is completely INVISIBLE! Fluffy white clouds are already condensed microscopic liquid droplets and ice crystals.'
      },
      {
        myth: 'Water evaporates ONLY when oceans boil fiercely at 100°C.',
        truth: 'Sunlight and dry breezes evaporate shallow puddles smoothly even on cool 10°C spring mornings—washing dries cleanly outside on breezy chilly days!'
      }
    ],
    miniCheck: {
      question: 'Standing beside a curving river bend (meander), which bank gets worn faster away by rushing current erosion?',
      options: [
        'The faster-flowing OUTSIDE curve edge',
        'The slow sheltered INSIDE bend edge',
        'The far-off dry sky clouds above'
      ],
      correctIndex: 0,
      explanation: 'Faster current swings cleanly outward against the outside bend, eroding soil while depositing pebbles along the quiet inside bend!'
    },
    glossary: [
      { term: 'Evaporation', meaning: 'Liquid water heating smoothly into invisible rising water vapour gas.', example: 'Puddles vanish quickly after sunny wind returns.' },
      { term: 'Condensation', meaning: 'Water vapour cooling back into liquid droplets to form clouds or misty glass.', example: 'Warm breath turns misty on cold winter mornings.' },
      { term: 'Precipitation', meaning: 'Any moisture (rain, snow, sleet, hail) falling from heavy sky clouds back to Earth.', example: 'Snowfall over Scottish mountains acts as precipitation.' },
      { term: 'Meander', meaning: 'Broad natural S-shaped curving loop along a river’s middle or lower valley.', example: 'The River Cuckmere in Sussex forms breathtaking coastal meanders.' }
    ],
    paragraphs: [
      'Powered by solar heat, Earth’s water cycle lifts invisible moisture upward via evaporation and plant transpiration into cool sky air where it condenses into visible clouds.',
      'Heavy cloud droplets fall as rain, sleet, hail, or snow (precipitation), soaking underground or flowing downhill off mountain springs (the river source) back toward coastal estuary mouths.',
      'Steep upper streams carve sharp V-shaped valleys and rocky waterfalls, while gentler middle rivers develop wide winding curves called meanders across flat fertile floodplains.',
      'On every meander, swift current erodes the outer bank while slow water deposits pebbles along the inner bank—sometimes pinching bends shut during floods to create crescent oxbow lakes.'
    ],
    keyWords: ['evaporation', 'condensation', 'precipitation', 'meander', 'erosion', 'deposition'],
    questions: [
      {
        id: 'y3_wc_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which energy source powers evaporation across Earth’s oceans and lakes?',
        payload: { options: [{ id: 'A', label: 'The Moon' }, { id: 'B', label: 'Heat energy from the Sun' }, { id: 'C', label: 'Underground coal' }, { id: 'D', label: 'Deep ocean fish swimming' }], answer: 'B' },
        hints: ['Check Point 1 and the top left of the Water Cycle SVG!', 'Solar warmth lifts liquid water molecules upward into rising vapour.', 'Heat energy from the Sun drives the entire water cycle.'],
        explanation: 'Solar warmth drives evaporation from ocean surfaces into the atmosphere.'
      },
      {
        id: 'y3_wc_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single geographic term in point 2 meaning water falling from clouds as rain, snow, or hail.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['precipitation'] },
        hints: ['Read the start of Point 2 carefully.', 'Rain, sleet, hail, and snow all share this collective science name.', '"precipitation" returns cloud moisture to Earth.'],
        explanation: 'Gravity pulls condensed drops and ice crystals down as precipitation.'
      },
      {
        id: 'y3_wc_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Trace the journey from hillside spring down to ocean sea:',
        payload: {
          sentenceParts: ['A river begins high up at its ', ' and eventually finishes by entering the sea at its wide mouth or estuary.'],
          options: ['source', 'meander', 'condensation', 'floodplain'],
          answer: 'source'
        },
        hints: ['Check Point 2 carefully.', 'Think of where tiny mountain trickles start flowing!', 'Source = starting point; Mouth = finishing junction at sea or lake.'],
        explanation: 'Every river starts at upland springs/snowmelt (the source) and terminates at its mouth.'
      },
      {
        id: 'y3_wc_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'What occurs during CONDENSATION in the sky?',
        payload: {
          options: [
            { id: 'A', label: 'Rising water vapour cools in cold sky air and turns into tiny visible liquid cloud droplets' },
            { id: 'B', label: 'Ocean seawater turns into solid limestone rock' },
            { id: 'C', label: 'Mountain pebbles fly upward into clouds' },
            { id: 'D', label: 'Trees drink cold sea ice' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and Step 2 of the Water Cycle Lesson!', 'Cooling invisible gas transforms it back into tiny liquid drops forming clouds.', 'Condensation forms clouds!'],
        explanation: 'Cooling high-altitude vapour condenses round tiny airborne specks to build visible clouds.'
      },
      {
        id: 'y3_wc_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Look at Point 4 on winding river bends (meanders). Where does mud get scooped away (erosion) and where do sand pebbles get dropped (deposition)?',
        payload: {
          options: [
            { id: 'A', label: 'Swift current erodes the OUTSIDE curve bank, while slow sluggish current deposits sand/pebbles along the INSIDE curve' },
            { id: 'B', label: 'Water erodes inside curves and stops completely at waterfalls' },
            { id: 'C', label: 'Rivers flow strictly in straight ruler paths everywhere' },
            { id: 'D', label: 'Sea waves push sand backward up steep Ben Nevis' }
          ],
          answer: 'A'
        },
        hints: ['Imagine racing round a bend on a bicycle or water slide—you swing fastest against the OUTER rail!', 'Fast water = energy to scrape mud (erosion); quiet inner slack water = drops sand (deposition).', 'This double trick grows loops ever wider across flat floodplains!'],
        explanation: 'Centrifugal swing drives faster flow onto outer curves while slowing inner flow drops sediment.'
      },
      {
        id: 'y3_wc_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'What is a tributary on an Ordnance Survey map?',
        payload: {
          options: [
            { id: 'A', label: 'A smaller stream or river flowing neatly into a larger main river at a confluence junction' },
            { id: 'B', label: 'A tall mountain crater above Iceland' },
            { id: 'C', label: 'A frozen cloud hovering above oceans' },
            { id: 'D', label: 'A flat sea harbour wall' }
          ],
          answer: 'A'
        },
        hints: ['Think of small branches feeding water *tribute* into a big main river trunk!', 'Two rivers meeting meet at a **confluence**.', 'Tributaries enlarge rivers progressively downstream toward the sea!'],
        explanation: 'Smaller tributaries feed extra rainwater into main rivers, widening channels downstream.'
      },
      {
        id: 'y3_wc_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Understand how floodplains help ancient and modern farmers despite occasional winter flooding:',
        payload: {
          sentenceParts: ['When swollen rivers overflow gently onto flat valley floor floodplains, receding floodwaters leave behind ', '.'],
          options: [
            'rich fertile fine river silt boosting crop soil',
            'molten volcanic basalt lava rocks',
            'dry salty ocean crystals killing every wheat plant',
            'solid slate roofs across highways'
          ],
          answer: 'rich fertile fine river silt boosting crop soil'
        },
        hints: ['Notice the exact same reason Ancient Egypt farmed beside the River Nile!', 'Slow floodwater drops mineral-rich mud gently over riverside meadows.', 'Nutritious silt enriches flat alluvial floodplains!'],
        explanation: 'Floodwaters carry upstream mineral silt that fertilises flat riparian fields—though concreting over floodplains worsens town floods.'
      },
      {
        id: 'y3_wc_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'How does an OXBOW LAKE get stranded beside a winding river loop?',
        payload: {
          options: [
            { id: 'A', label: 'A tight U-shaped meander neck erodes thinner until floodwater slices straight across the gap, leaving the cut-off crescent curve behind' },
            { id: 'B', label: 'Oxen dug round swimming pools deliberately along fields' },
            { id: 'C', label: 'Waterfalls fall upside down into cold tundra' },
            { id: 'D', label: 'Volcanoes drop snow rings onto beaches' }
          ],
          answer: 'A'
        },
        hints: ['Check Deep Dive 3 & Point 4 carefully!', 'As outside-bend erosion narrows two loops closer, flood surges take the straight shortcut!', 'Deposited silt seals the old loop off as a serene curved oxbow lake.'],
        explanation: 'Cutoff meanders leave isolated horse-shoe oxbow lakes across mature flat valleys.'
      },
      {
        id: 'y3_wc_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'A riverside town builds steep concrete river walls cleanly around houses, AND upstream developers replace grassy wetlands with asphalt car parks. Why might floodwater heights suddenly surge EVEN HIGHER downstream?',
        payload: {
          options: [
            { id: 'A', label: 'Impermeable tarmac stops rain soaking gently into soil while smooth concrete channels rush huge surges straight downstream simultaneously' },
            { id: 'B', label: 'Because asphalt melts instantly turning puddles into invisible vapour clouds' },
            { id: 'C', label: 'Because tree roots push ocean waves upstream into cities' },
            { id: 'D', label: 'Because raindrops refuse to condense above grassy hills' }
          ],
          answer: 'A'
        },
        hints: ['Compare permeable grassy wetlands (slow soil soak-in = low steady runoff) vs paved tarmac roofs/car parks!', 'Fast surface runoff hits storm drains and races downstream all at once!', 'Natural floodplains + woodland planting protect downstream communities sustainably.'],
        explanation: 'Hard impermeable urbanisation blocks soil infiltration, creating sudden high flood hydrograph peaks.'
      },
      {
        id: 'y3_wc_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why do highland waterfalls (like High Force in Teesdale) slowly retreat UPSTREAM over thousands of years?',
        payload: {
          options: [
            { id: 'A', label: 'Splashing plunge-pool turbulence swirls rocks undercutting softer bottom layers until heavy overhanging hard caprock collapses bit by bit' },
            { id: 'B', label: 'Because mountain snow carries sandstone boulders upward daily' },
            { id: 'C', label: 'Because fish push vertical cliffs backwards toward clouds' },
            { id: 'D', label: 'Because evaporation lifts solid rocks into clouds' }
          ],
          answer: 'A'
        },
        hints: ['Picture swirling waterfall spray hammering soft shale UNDER a hard sandstone ledge!', 'Once the undermined shelf cracks and falls into the plunge pool, the waterfall steps backwards leaving a steep rocky gorge!', 'Differential erosion of hard-over-soft rock layers forms retreating gorges.'],
        explanation: 'Undercutting softer rock beneath hard caprock breaks shelves back step by step, carving gorges.'
      },
      {
        id: 'y3_wc_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single scientific word in point 1 explaining how plants also release hidden water vapour into the sky.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['transpiration', 'plant transpiration'] },
        hints: ['Look at the middle of Point 1 carefully.', 'Water drawn up through tree xylem exits tiny leaf pores into warm air!', '"transpiration" boosts moisture over dense woodlands cleanly.'],
        explanation: 'Forest canopy transpiration feeds vast moisture plumes back into atmospheric clouds.'
      },
      {
        id: 'y3_wc_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Notice how heavy storms in mid-Wales Plynlimon hills affect farmers along the lower Severn floodplain hours or days later. What geographical insight does a Drainage Basin view reveal?',
        payload: {
          options: [
            { id: 'A', label: 'A river drainage basin links highland rain, tributaries, valley towns, and downstream floods as ONE single connected system' },
            { id: 'B', label: 'Rain falling in Welsh hills evaporates before touching streams' },
            { id: 'C', label: 'Lower valley floods happen exclusively during dry zero-rain droughts' },
            { id: 'D', label: 'Watersheds only join rivers inside desert biomes' }
          ],
          answer: 'A'
        },
        hints: ['Think of a funnel catching rain from surrounding hill crests (**watershed**)!', 'What happens upstream inevitably impacts downstream farms and bridges.', 'Managing rivers holistically across whole drainage basins prevents unintended flood damage!'],
        explanation: 'Every drainage basin functions as a connected hydrological catchment from upland watershed to coastal mouth.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Volcanoes, Earthquakes & Mountains
  // =========================================================================
  {
    id: 'geo_unit_y3_volcanoes',
    yearGroup: 'year3',
    topicId: 'geo_y3_volcanoes',
    objectiveId: 'geography.year3.volcanoes_earthquakes',
    domain: 'Physical Geography',
    diagramKind: 'tectonic_volcano',
    genre: 'KS2 Geography · Plate Tectonics',
    title: 'Earth’s Layers, Volcanoes, Earthquakes & Fold Mountains',
    hook: 'Beneath your sneakers, Earth is NOT a cold dead rock ball—its inner iron core burns hotter than the Sun’s surface (~5,500 °C), keeping rocky ocean-and-continent jigsaw plates drifting slowly year after year!',
    takeaways: [
      'Name Earth’s four nested layers (Crust, Mantle, Outer Core, Inner Core)',
      'Understand why volcanoes & earthquakes cluster along plate boundaries like the Ring of Fire',
      'Distinguish magma vs lava, composite vs shield volcanoes & tectonic fold mountains'
    ],
    deepDive: [
      {
        heading: 'Inside Planet Earth: Four Concentric Layers',
        detail: 'Like a hard-boiled egg or peach, Earth has a thin brittle outer rocky skin (**crust**), a blazing slowly churning semi-solid rock **mantle**, a liquid iron-nickel **outer core** (generating our planet’s protective magnetic field!), and a crushing solid iron **inner core** at the very centre.',
        example: 'Oceanic crust under Atlantic water is thin and dense (~7 km); continental crust carrying mountains stretches 35–70 km thick!'
      },
      {
        heading: 'Drifting Tectonic Plates, Earthquakes & Mountains',
        detail: 'Earth’s cracked outer shell fits together like slow-moving jigsaw slabs called **tectonic plates** creeping only ~2–10 cm yearly (about fingernail speed!). Where plates collide head-on, rock crumples high into **fold mountains** (Himalayas, Andes, Alps). Where snagging plates grind sideways or jolt suddenly free, underground seismic waves shake streets outward from a focus point (**epicentre** directly overhead!).',
        example: 'Over 75% of active volcanoes and huge quakes ring the Pacific Ocean rim—known famously as the Pacific Ring of Fire!'
      },
      {
        heading: 'Volcanoes: Magma, Lava & Living Near Danger',
        detail: 'Deep pressure pushes white-hot molten rock (**magma**) up vents through crust cracks until it bursts out onto Earth’s surface—where it is called **lava** alongside ash plumes and gases! Tall steep *composite cones* (Mount Vesuvius, Mount Fuji) erupt violently, whereas gentle sloping *shield volcanoes* (Hawaii) ooze fluid lava calmly. Surprisingly, farmers still cultivate volcano slopes because mineral volcanic ash creates ultra-fertile farm soils and geothermal hot springs!',
        example: 'In AD 79, volcanic ash from Italy’s Mount Vesuvius buried Pompeii completely—while nearby volcanic Campania fields stayed richly fertile for tomatoes and vines!'
      }
    ],
    didYouKnow: [
      'Iceland uses volcanic underground geothermal steam pipes to heat nearly 90% of its homes AND even warm city winter pavements ice-free!',
      'Mount Everest grows roughly 4 millimetres taller every single year because India’s plate is still shoving northward beneath Asia!'
    ],
    myths: [
      {
        myth: 'Volcanoes and huge earthquakes strike totally random places around the planet.',
        truth: 'Nearly all violent quakes and eruptions align tightly along jagged tectonic plate margins—which is why Britain sits far calmer inside the Eurasian Plate interior!'
      },
      {
        myth: 'Magma and lava are completely different chemical rocks.',
        truth: 'Both are the SAME molten rock! Underground it’s called *magma*; once it breaches air or ocean outside a crater it’s called *lava*!'
      }
    ],
    miniCheck: {
      question: 'Even knowing eruptions risk terrible danger, why have millions of farming families settled right near volcanic slopes across Italy, Indonesia, and Japan for centuries?',
      options: [
        'Weathered volcanic ash creates deeply mineral-rich fertile farmland plus natural geothermal warmth and tourism jobs.',
        'Because volcanic slopes never rain or cast shadows.',
        'Because glowing lava cools instantly into tasty cheese.'
      ],
      correctIndex: 0,
      explanation: 'Fertile volcanic ash soils, geothermal energy, and precious minerals draw dense farming communities beside active peaks.'
    },
    glossary: [
      { term: 'Tectonic Plate', meaning: 'Massive interlocking slab of Earth’s rocky outer crust floating atop hot mantle currents.', example: 'Iceland splits right across the Mid-Atlantic tectonic seam.' },
      { term: 'Magma vs Lava', meaning: 'Molten liquid rock stored UNDERGROUND (magma) vs flowing ABOVE ground after eruption (lava).', example: 'Magma rises smoothly up the central vent before pouring as glowing lava.' },
      { term: 'Epicentre', meaning: 'Exact point on Earth’s surface directly above where underground earthquake rock snapped.', example: 'Towns nearest the epicentre experience the strongest seismic shaking.' },
      { term: 'Fold Mountains', meaning: 'Towering mountain chains buckled upward where two tectonic plates collide head-on over millions of years.', example: 'The Alps, Andes, and Himalayas rose as fold mountains.' }
    ],
    paragraphs: [
      'Earth consists of four distinct zones: a thin brittle rocky crust, thick slowly churning hot mantle, liquid iron outer core, and ultra-hot solid iron inner core.',
      'Cracked crust slabs called tectonic plates creep at fingernail speed: colliding plates crumple rock skyward into giant fold mountains like the Himalayas and Alps, while sudden fault snaps trigger earthquake waves around the Pacific Ring of Fire.',
      'When rising underground molten rock (magma) bursts through vents as surface lava and ash, volcanoes build either broad gentle shield domes or steep explosive composite cones.',
      'Though seismic hazards threaten settlements, fertile weathered volcanic soils, clean geothermal heat, and mineral ores draw thriving communities—managed today via monitoring sensors and quake-resistant design.'
    ],
    keyWords: ['tectonic plates', 'crust', 'mantle', 'magma', 'epicentre', 'fold mountains'],
    questions: [
      {
        id: 'y3_vl_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'What is molten rock called BEFORE it erupts out of a volcano, while still underground?',
        payload: { options: [{ id: 'A', label: 'Lava' }, { id: 'B', label: 'Magma' }, { id: 'C', label: 'Chalk silt' }, { id: 'D', label: 'Topsoil humus' }], answer: 'B' },
        hints: ['Check Point 3 & Myth vs Truth carefully!', 'Above ground = Lava; Underground inside chamber = M______.', 'Magma sits inside subterranean chambers before bursting out as lava.'],
        explanation: 'Underground molten rock is magma; erupted surface molten rock is lava.'
      },
      {
        id: 'y3_vl_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word name in point 1 for the outermost thin brittle layer of planet Earth.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['rocky crust', 'crust'] },
        hints: ['Read the opening phrase of Point 1 carefully.', 'Think of the crunchy outside skin of a bread loaf!', 'We walk, farm, and build houses atop Earth’s rocky crust.'],
        explanation: 'All continents and deep seabeds sit atop Earth’s thin rocky outer crust.'
      },
      {
        id: 'y3_vl_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Name the famous volcanic/earthquake horseshoe belt circling the Pacific Ocean:',
        payload: {
          sentenceParts: ['Roughly 75% of active volcanoes and massive tremors cluster along Pacific plate margins known as the ', '.'],
          options: ['Pacific Ring of Fire', 'Welsh Border Wall', 'Tropic of Cancer', 'Water Cycle Loop'],
          answer: 'Pacific Ring of Fire'
        },
        hints: ['Check Point 2 carefully.', 'Japan, Indonesia, Chile, and California all sit along this dramatic Pacific arc.', '"Pacific Ring of Fire" tracks coastal subduction trenches and volcanic arcs.'],
        explanation: 'Subducting Pacific plate edges ignite intense volcanic arcs and major megathrust quakes.'
      },
      {
        id: 'y3_vl_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'How did soaring mountain ranges such as the Himalayas and European Alps form over millions of years?',
        payload: {
          options: [
            { id: 'A', label: 'Colliding tectonic plates crumpled and folded rocky crust upward into towering Fold Mountains' },
            { id: 'B', label: 'Ocean wind blew beach chalk up 8 km high in a storm' },
            { id: 'C', label: 'Giant waterfalls stacked sand upward cleanly' },
            { id: 'D', label: 'Dinosaurs dragged limestone pebbles from Africa' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 carefully.', 'Push two thick flat rugs toward each other on a floor—watch them buckle up in folds!', 'Fold mountains rise wherever colliding continents crumple upward.'],
        explanation: 'Continental collision folds compressed sedimentary and metamorphic rocks upward into soaring peaks.'
      },
      {
        id: 'y3_vl_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why does the United Kingdom avoid huge devastating volcanic eruptions and gigantic earthquakes like Japan or Chile?',
        payload: {
          options: [
            { id: 'A', label: 'Britain sits quietly near the calmer MIDDLE of the Eurasian Tectonic Plate, far away from active colliding boundaries' },
            { id: 'B', label: 'Because UK winters cool the Earth’s core down to 0 °C' },
            { id: 'C', label: 'Because the North Sea completely covers active cracks with tarmac' },
            { id: 'D', label: 'Because British mountains are strictly sandcastles' }
          ],
          answer: 'A'
        },
        hints: ['Check Myth vs Truth 1 carefully!', 'Compare places resting ON active jagged plate edges (Iceland, Japan, Italy) vs sitting safely INSIDE a broad plate.', 'Britain’s ancient extinct volcanoes like Edinburgh Castle Rock fell silent eons ago!'],
        explanation: 'Sitting safely away from active plate boundaries spares Britain major tectonic earthquakes or active lava vents.'
      },
      {
        id: 'y3_vl_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Contrast steep explosive *composite* volcanoes (like Vesuvius) with wide gently sloped *shield* volcanoes (like Mauna Loa in Hawaii):',
        payload: {
          options: [
            { id: 'A', label: 'Thick sticky gas-trapping magma erupts violently stacking steep ash-and-lava cones; runny fluid magma glides far sideways building gentle broad shields' },
            { id: 'B', label: 'Shield volcanoes never emit molten lava—only green leaves' },
            { id: 'C', label: 'Composite cones float atop Atlantic waves without crust underneath' },
            { id: 'D', label: 'Both erupt identically only out of cold snow clouds' }
          ],
          answer: 'A'
        },
        hints: ['Think of runny maple syrup spreading out broad and flat vs thick sticky porridge spluttering violently in bubbles!', 'Magma stickiness (viscosity) and gas pressure control volcano slope shape and blast fury!', 'Runny lava = gentle shield; sticky gassy magma = steep explosive cone.'],
        explanation: 'Magma viscosity and trapped gases govern both eruption explosiveness and conical vs shield profile.'
      },
      {
        id: 'y3_vl_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Locate the key seismology spot directly overhead on Earth’s surface above an underground quake break:',
        payload: {
          sentenceParts: ['News reports pinpointing the spot on land directly above the subterranean rock break call it the ', '.'],
          options: ['epicentre', 'magma chamber', 'tributary source', 'estuary rim'],
          answer: 'epicentre'
        },
        hints: ['Check the Glossary carefully!', 'Deep underground break = *focus* (*hypocentre*); directly above on the map surface = *epi-centre*!', 'Buildings closest to the epicentre endure sharpest jolts.'],
        explanation: 'The epicentre sits surface-level directly overhead the subterranean seismic focus.'
      },
      {
        id: 'y3_vl_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'How can modern cities inside risky earthquake zones like Tokyo, Japan or San Francisco save thousands of lives without abandoning their homes?',
        payload: {
          options: [
            { id: 'A', label: 'By enforcing flexible shock-absorbing steel building frames, base-isolation dampers, emergency drills, and automated gas/train shutoffs' },
            { id: 'B', label: 'By building delicate skyscrapers strictly from heavy brittle unreinforced mud bricks' },
            { id: 'C', label: 'By turning off all weather satellites across oceans' },
            { id: 'D', label: 'By digging every school into magma chambers' }
          ],
          answer: 'A'
        },
        hints: ['Compare brittle masonry walls snapping cleanly under sideways shake vs flexible engineered steel sways!', 'Wait—remember "Drop, Cover, Hold On" school quake drills too!', 'Smart engineering + preparedness sharply cuts casualties!'],
        explanation: 'Ductile steel cross-bracing, rubber base isolators, and rapid sensor alarms shield cities against seismic waves.'
      },
      {
        id: 'y3_vl_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Geologists digging near the summit of Himalayan Mount Everest (8,849 m above sea level!) found fossilised 450-million-year-old ocean sea-shells embedded inside cliff rock! How can ancient sea-shells end up higher than cruising airliners?',
        payload: {
          options: [
            { id: 'A', label: 'Those sediments formed cleanly on an ancient Tethys seabed before India’s northward tectonic collision shoved and folded that entire seafloor skyward' },
            { id: 'B', label: 'Because giant birds dropped oyster shells onto glaciers last century' },
            { id: 'C', label: 'Because ocean tides splashed 9 km up Mount Everest weekly' },
            { id: 'D', label: 'Because prehistoric humans built shell temples atop Everest' }
          ],
          answer: 'A'
        },
        hints: ['Connect our Rock Fossils unit + Fold Mountains together!', 'Before India bumped into Asia ~50 million years ago, a deep ocean sat right between them!', 'Colliding continents uplifted former seafloor muds 8 km skyward!'],
        explanation: 'Marine fossils on Everest confirm ancient Tethys seafloor strata folded upward during continental collision.'
      },
      {
        id: 'y3_vl_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Look carefully: Two 7.0-magnitude earthquakes strike—Quake X strikes beneath a wealthy reinforced Japanese city, while Quake Y of exact equal power strikes a poorer rural town built mostly of heavy unreinforced brick roofs. Why is damage vastly worse in Y?',
        payload: {
          options: [
            { id: 'A', label: 'Human disaster risk depends not only on quake size, but heavily on building quality, emergency healthcare, early warnings, and income wealth' },
            { id: 'B', label: 'Because seismic waves travel slower inside richer steel bricks' },
            { id: 'C', label: 'Because rural soil always contains hot lava inside fields' },
            { id: 'D', label: 'Because earthquakes only rattle houses built before Tuesday' }
          ],
          answer: 'A'
        },
        hints: ['Link Physical Geography (equal hazard energy) with Human Geography (preparedness & resilient housing)!', 'Heavy concrete/mud blocks collapsing trap far more victims than engineered earthquake-safe structures.', 'Reducing poverty and upgrading building codes saves lives!'],
        explanation: 'Vulnerability (building standards, wealth, infrastructure) determines disaster impact far beyond raw Richter magnitude.'
      },
      {
        id: 'y3_vl_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 4 naming clean renewable underground energy used widely in volcanic nations like Iceland.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['geothermal heat', 'clean geothermal heat'] },
        hints: ['Check Point 4 and Did You Know!', 'Geo = Earth + thermal = heat!', '"geothermal heat" boils underground water cleanly for turbines and radiators!'],
        explanation: 'Subsurface volcanic warmth drives clean low-carbon geothermal power and district heating.'
      },
      {
        id: 'y3_vl_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Scientists monitoring Mount Etna track gentle ground swelling (tiltmeters), trembling minor micro-quakes, AND spiking underground sulphur dioxide gas fumes days BEFORE big eruptions. Why does pairing 3 sensors beat relying on just one?',
        payload: {
          options: [
            { id: 'A', label: 'Cross-checking ground tilt, seismic swarms, and rising magma gas gives reliable early warnings so towns evacuate safely ahead of time' },
            { id: 'B', label: 'Because sensors freeze magma solid before reaching craters' },
            { id: 'C', label: 'Because gas masks turn sulphur into clear drinking water' },
            { id: 'D', label: 'So tourists can climb inside active lava vents cleanly' }
          ],
          answer: 'A'
        },
        hints: ['Rising magma swells rock domes upward, cracks tiny rocks cleanly, and releases pressurized gas!', 'Spotting all 3 converging signals boosts forecast accuracy without needless false alarms.', 'Multi-indicator volcanic monitoring saves entire towns cleanly!'],
        explanation: 'Deformation, seismicity, and volcanic gas telemetry together give authorities vital early evacuation lead times.'
      }
    ]
  }
];
