/**
 * Year 3 KS2 History Study Units: Stone Age to Iron Age, Roman Britain, Anglo-Saxons & Vikings.
 */

export const Y3_HISTORY_UNITS = [
  // =========================================================================
  // UNIT 1 — Stone Age to Iron Age
  // =========================================================================
  {
    id: 'hist_unit_y3_prehistory',
    yearGroup: 'year3',
    topicId: 'hist_y3_prehistory',
    objectiveId: 'history.year3.prehistory',
    domain: 'British Prehistory',
    diagramKind: 'stone_iron_timeline',
    genre: 'KS2 History · British Prehistory',
    title: 'Changes in Britain: Stone Age to the Iron Age',
    hook: 'Imagine living in Britain 5,000 years ago along Orkney’s stormy cliffs—heating shellfish over peat fires inside a low stone house fitted with sunken beds, built-in shelves, and stone drainage at Skara Brae!',
    takeaways: [
      'Trace the shift from nomadic Paleolithic hunters to Neolithic village farmers',
      'Explain how bronze smelting transformed tools and settlements across Britain',
      'Describe Celtic Iron Age hillforts, roundhouses, and iron plough farming'
    ],
    deepDive: [
      {
        heading: 'Three Stone Ages: Hunters Become Farmers',
        detail: 'Early Paleolithic Britons roamed following wild mammoths and deer, knapping razor-sharp flint axes. In the Mesolithic (Star Carr), forests returned after Ice Age glaciers melted. By the Neolithic (~4000 BCE), settled farming arrived: people cleared woods, planted wheat, raised cattle, and built permanent stone villages like Skara Brae in Scotland and stone monuments like Stonehenge.',
        example: 'Skara Brae’s buried stone furniture survived intact under coastal sand dunes for nearly 5,000 years!'
      },
      {
        heading: 'The Bronze Age Alloy Revolution (~2500 BCE)',
        detail: 'Skilled metalworkers discovered how melting soft copper from Wales with tin mined in Cornwall produced strong golden-brown bronze. Bronze forged sharper swords, harvest sickles, and decorated Beaker pots—connecting Britain to trade routes across Europe.',
        example: 'A fine gold cape from Mold in North Wales and the buried Amesbury Archer near Stonehenge reveal skilled Bronze Age elites.'
      },
      {
        heading: 'Iron Age Hillforts & Celtic Britain (~800 BCE–AD 43)',
        detail: 'Iron ore was far more common across Britain than scarce tin. Stronger iron-tipped ploughs broke heavier clay soil for booming harvests, while rival Celtic tribes built steep concentric hilltop forts like Maiden Castle in Dorset around thatched roundhouses and woven wattle-and-daub walls.',
        example: 'Maiden Castle’s towering grassy earth ramparts protected hundreds of families and cattle during raids.'
      }
    ],
    didYouKnow: [
      'Neolithic builders dragged massive 25-tonne Stonehenge sarsen blocks over 30 km across Wiltshire—plus bluestones all the way from Preseli Hills in Wales!',
      'Because British prehistoric tribes left zero written books behind, historians call this whole period "Prehistory" and act like detectives reading artefacts.'
    ],
    myths: [
      {
        myth: 'Stone Age families fought giant dinosaurs alongside woolly mammoths.',
        truth: 'Non-avian dinosaurs vanished ~66 million years BEFORE the very first humans walked Earth!'
      },
      {
        myth: 'Every single "caveman" lived exclusively inside bare cold caves all through the Stone Age.',
        truth: 'People lived inside animal-hide tents, turf huts, and tidy dry-stone Neolithic houses like Skara Brae—caves were mostly seasonal shelters or sacred painted spaces.'
      }
    ],
    miniCheck: {
      question: 'Which breakthrough allowed Stone Age hunter-gatherers to settle down in permanent villages like Skara Brae?',
      options: [
        'Inventing steam locomotives',
        'Learning to plant wheat crops and raise tame sheep and cattle (farming)',
        'Importing plastic tents from Ancient Rome'
      ],
      correctIndex: 1,
      explanation: 'Reliable crops and herds removed the need to wander endlessly chasing wild herds!'
    },
    glossary: [
      { term: 'Hunter-gatherer', meaning: 'Person surviving by hunting wild animals, fishing, and gathering berries, nuts, and roots.', example: 'Palaeolithic Britons moved campsites seasonally following deer herds.' },
      { term: 'Neolithic', meaning: 'New Stone Age (~4000 BCE onwards) when farming, pottery, and villages began across Britain.', example: 'Skara Brae is Europe’s best-preserved Neolithic village.' },
      { term: 'Smelting', meaning: 'Heating crushed metal rock ores fiercely until liquid metal separates cleanly for pouring into moulds.', example: 'Bronze Age smiths smelted copper + Cornish tin.' },
      { term: 'Hillfort', meaning: 'High settlement ringed by steep earth banks and wooden palisades for defence.', example: 'Iron Age Celtic families farmed safely below hillfort ramparts.' }
    ],
    paragraphs: [
      'In the Old and Middle Stone Ages, nomadic hunter-gatherers crafted flint tools and followed wild herds before warmer Neolithic Britain adopted settled wheat farming, cattle herding, and stone villages such as Skara Brae.',
      'Around 2500 BCE, the Bronze Age began as metalworkers melted copper and Cornwall tin together into hard bronze for axes, sickles, and trade with Beaker travellers.',
      'By 800 BCE, abundant iron ore replaced brittle bronze tools: iron ploughs cultivated heavier clay soils cleanly, lifting food surpluses and population size.',
      'To guard rich harvests and livestock, Iron Age Celtic tribes built sprawling defensive hillforts like Maiden Castle surrounding timber roundhouses plastered with mud-and-straw wattle and daub.'
    ],
    keyWords: ['hunter-gatherers', 'Skara Brae', 'smelting', 'hillforts', 'Neolithic'],
    questions: [
      {
        id: 'y3_pre_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'What two metals were melted together during the Bronze Age to create hard bronze tools?',
        payload: {
          options: [
            { id: 'A', label: 'Iron and stone flint' },
            { id: 'B', label: 'Copper and tin' },
            { id: 'C', label: 'Silver and plastic' },
            { id: 'D', label: 'Coal and sea chalk' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 2 in the Study Guide.', 'Bronze Age traders sought rare metal ores from Wales and Cornwall.', 'Copper and Cornwall tin melted together form strong bronze alloy.'],
        explanation: 'Bronze is an alloy made by melting mostly copper (~90%) with Cornish tin (~10%).'
      },
      {
        id: 'y3_pre_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word name in point 1 of the preserved Scottish stone farming village.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['skara brae'] },
        hints: ['Check the end of Point 1 carefully.', 'It sits on Orkney Island in northern Scotland.', '"Skara Brae" means preserved village buried under dunes.'],
        explanation: 'Skara Brae reveals intact Neolithic beds, hearths, and storage dressers built from local flagstones.'
      },
      {
        id: 'y3_pre_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Complete why Stone Age people shaped black flint rocks carefully:',
        payload: {
          sentenceParts: ['Knapping brittle black flint rocks gave early hunters ', ' for scraping hides and spears.'],
          options: ['razor-sharp stone cutting edges', 'magnetic electric wire', 'flat bronze coins', 'written Latin alphabet tablets'],
          answer: 'razor-sharp stone cutting edges'
        },
        hints: ['Flint flakes off into thin glassy blades when struck skilfully.', 'Did the Stone Age have metal knives yet?', 'No—flint formed their toughest sharp stone blades.'],
        explanation: 'Before metal existed, flint knapping created surgical-sharp arrowheads, scrapers, and handaxes.'
      },
      {
        id: 'y3_pre_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which impressive defensive feature defined Celtic Iron Age settlements like Maiden Castle?',
        payload: {
          options: [
            { id: 'A', label: 'Steep earth ramparts and ditches forming a hilltop hillfort' },
            { id: 'B', label: 'Tall stone lighthouses burning oil lamps' },
            { id: 'C', label: 'Straight concrete motorway bridges' },
            { id: 'D', label: 'Steel sky-high castles with drawbridges' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on your Study Guide.', 'Look for elevated ground surrounded by earth banks protecting roundhouses.', 'Hillforts let lookouts spot approaching rival raids early.'],
        explanation: 'Deep V-shaped ditches and earth banks crowned hilltops, shielding thatched timber roundhouses inside.'
      },
      {
        id: 'y3_pre_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did iron replace bronze rapidly across Britain after ~800 BCE?',
        payload: {
          options: [
            { id: 'A', label: 'Iron ore was plentiful across Britain, stronger for breaking tough farmland clay, and needed no rare tin trade' },
            { id: 'B', label: 'Bronze suddenly evaporated whenever heavy winter rain fell' },
            { id: 'C', label: 'Iron shone as bright gold and weighed nothing at all' },
            { id: 'D', label: 'Celtic kings banned eating cooked wheat' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully!', 'Compare rare copper+tin mines with widespread British iron ore + heavy clay soil!', 'Stronger iron tools and locally plentiful iron boosted farming output massively.'],
        explanation: 'Iron was abundant locally and forged sturdy ploughs breaking heavy clay valleys for crops.'
      },
      {
        id: 'y3_pre_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'How did life in a Neolithic settlement differ from earlier Paleolithic life?',
        payload: {
          options: [
            { id: 'A', label: 'Settled farms replaced constant roaming after wild animal herds, allowing permanent houses and pottery storage' },
            { id: 'B', label: 'Paleolithic hunters watched TV inside hillforts' },
            { id: 'C', label: 'Neolithic farmers stopped making stone tools completely' },
            { id: 'D', label: 'Only Paleolithic people ate meat or fish' }
          ],
          answer: 'A'
        },
        hints: ['Compare Point 1’s beginning vs end.', 'Planting seeds requires staying near your fields until harvest!', 'Permanent agriculture made stable villages, herds, and ceramic pots practical.'],
        explanation: 'Farming tethered people to fields year-round, birthing Britain’s first settled communities.'
      },
      {
        id: 'y3_pre_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Explain what Celtic house walls were built from (Point 4):',
        payload: {
          sentenceParts: ['Iron Age roundhouses combined woven wooden branches plastered thickly with mud and straw, known as ', '.'],
          options: ['wattle and daub', 'limestone tarmac', 'copper Beaker', 'granite paving'],
          answer: 'wattle and daub'
        },
        hints: ['Check the very last words of Point 4.', 'Woven hazel twigs (wattle) get smeared warm with sticky earth plaster (daub)!', '"wattle and daub" insulated cosy thatched walls cleanly.'],
        explanation: 'Woven wattle slats sealed with mud/straw daub stayed warm around central indoor fires.'
      },
      {
        id: 'y3_pre_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Put these British eras in chronological order from OLDEST to NEWEST:',
        payload: {
          options: [
            { id: 'A', label: 'Old Stone Age -> Neolithic Stone Farming -> Bronze Age -> Iron Age' },
            { id: 'B', label: 'Iron Age -> Bronze Age -> Neolithic -> Old Stone Age' },
            { id: 'C', label: 'Bronze Age -> Old Stone Age -> Iron Age -> Neolithic' },
            { id: 'D', label: 'Neolithic -> Iron Age -> Old Stone Age -> Bronze Age' }
          ],
          answer: 'A'
        },
        hints: ['Look at the Stone -> Bronze -> Iron Age Timeline SVG!', 'Stone came first, then copper+tin alloy, then stronger iron ore.', 'Option A follows technology development faithfully.'],
        explanation: 'Britain moved sequentially across Stone (hunting -> farming), Bronze, and Iron technologies.'
      },
      {
        id: 'y3_pre_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Archaeologists excavating the Amesbury Archer’s Bronze Age grave near Stonehenge found flint arrowheads, gold hair ornaments, copper knives, AND chemical tests on his teeth showed he grew up near the European Alps. What does this single burial reveal?',
        payload: {
          options: [
            { id: 'A', label: 'Bronze Age people traded skills, prized high-status craftsmanship, and travelled huge distances across Europe' },
            { id: 'B', label: 'Stonehenge builders never travelled beyond ten miles of Wiltshire' },
            { id: 'C', label: 'Bronze Age graves held zero everyday tools' },
            { id: 'D', label: 'Nobody lived outside Scotland before AD 43' }
          ],
          answer: 'A'
        },
        hints: ['Combine TWO clues: rich international metal items + Alpine childhood teeth!', 'Wait—could Alpine strangers walk and sail right to Wiltshire in ~2300 BCE?', 'Yes! Long-distance migration and metal expertise linked Britain closely with mainland Europe.'],
        explanation: 'Grave evidence proves Bronze Age metalwork skills and human travel crossed Western Europe.'
      },
      {
        id: 'y3_pre_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why must historians rely solely on archaeology (pots, bones, post-holes, hillfort ditches) rather than diaries or letters to study Britain before AD 43?',
        payload: {
          options: [
            { id: 'A', label: 'Because prehistory happened before written records existed in Britain' },
            { id: 'B', label: 'Because Celtic chiefs hid all paper libraries underwater' },
            { id: 'C', label: 'Because wooden houses never burnt down cleanly' },
            { id: 'D', label: 'Because modern museums lost every prehistoric book' }
          ],
          answer: 'A'
        },
        hints: ['What does the prefix "pre-" in Prehistory literally mean?', 'Did prehistoric tribes use an alphabet before Roman writers described them?', 'No written records survived natively, so physical material evidence is our sole clue!'],
        explanation: 'Prehistory marks the span before written documentation, studied through excavated physical remains.'
      },
      {
        id: 'y3_pre_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 3 showing what grew larger once iron ploughs broke heavy soil efficiently.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['food surpluses', 'population size'] },
        hints: ['Look at the end of Point 3.', 'More wheat and barley yielded extra grain stores and supported growing families.', 'Either "food surpluses" or "population size" reflects that transformation!'],
        explanation: 'Iron ploughs unlocked clay valleys, producing surplus grain feeding bigger Celtic towns.'
      },
      {
        id: 'y3_pre_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Stonehenge’s biggest stones frame the exact midwinter sunset and midsummer sunrise lines. Why do historians think Neolithic communities invested millions of hours hauling them across hills?',
        payload: {
          options: [
            { id: 'A', label: 'Seasonal calendar tracking for planting/harvesting plus shared sacred feasts uniting farming tribes' },
            { id: 'B', label: 'To keep wild woollen mammoths trapped inside circles' },
            { id: 'C', label: 'To practise smelting copper cables along grass ditches' },
            { id: 'D', label: 'To build private palaces where only one soldier lived' }
          ],
          answer: 'A'
        },
        hints: ['Why did solar solstice alignments matter intensely to early Neolithic farmers?', 'Knowing exact longest/shortest days anchors planting and autumn livestock gatherings!', 'Huge collective hauling required organised shared belief and seasonal unity.'],
        explanation: 'Monuments anchored solar calendars crucial to agriculture while forging collective identity.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Roman Britain
  // =========================================================================
  {
    id: 'hist_unit_y3_romans',
    yearGroup: 'year3',
    topicId: 'hist_y3_romans',
    objectiveId: 'history.year3.romans',
    domain: 'Roman Britain',
    diagramKind: 'roman_britain',
    genre: 'KS2 History · Roman Britain',
    title: 'The Roman Empire & Its Lasting Impact on Britain',
    hook: 'Nearly two thousand years ago, Roman builders fitted glowing tiled underfloor central heating (hypocausts), indoor stone baths, and dead-straight highways stretching from Dover to York!',
    takeaways: [
      'Trace Caesar’s raids, Emperor Claudius’s AD 43 invasion, and Hadrian’s Wall',
      'Explain why Queen Boudica’s Celtic Iceni rebellion nearly expelled Rome',
      'Spot Roman lasting legacy in British towns, roads, Latin words, and architecture'
    ],
    deepDive: [
      {
        heading: 'From Julius Caesar (55 BCE) to Emperor Claudius (AD 43)',
        detail: 'Julius Caesar tested southern Kent in 55 and 54 BCE before sailing home quickly. Almost a century later in AD 43, Emperor Claudius sent four tough Roman legions backed by war elephants to conquer Britannia—seeking rich tin, lead, silver, grain, and glory back in Rome.',
        example: 'Strict shield-wall "tortoise" (testudo) tactics overwhelmed divided Celtic tribes.'
      },
      {
        heading: 'Boudica’s Fierce AD 60 Rebellion & Hadrian’s Frontier',
        detail: 'When the Iceni king died, Roman officers cheated his widow Queen Boudica and harmed her daughters. Boudica united British tribes and burned Camulodunum (Colchester), Londinium (London), and Verulamium before better-drilled Roman legions crushed her army. Later in AD 122, Emperor Hadrian built an 117 km stone frontier wall across northern Britain.',
        example: 'Soldiers from Syria, Spain, and Gaul guarded Vindolanda fort beside Hadrian’s Wall, writing wooden postcard letters preserved in damp mud!'
      },
      {
        heading: 'Romanisation: Roads, Towns, Baths & Legacy',
        detail: 'Romans didn’t replace every Briton—many Celtic nobles built red-tiled villas, visited aqueduct-fed bathhouses like Aquae Sulis (Bath), shopped in stone forums, and walked straight cambered roads linking towns ending in "-chester" or "-caster" (from Latin *castra* = fort).',
        example: 'Modern names like Manchester, Chester, Doncaster, Gloucester, and Winchester all mark ancient Roman legion forts!'
      }
    ],
    didYouKnow: [
      'At Vindolanda fort near Hadrian’s Wall, archaeologists found a Roman woman’s hand-written wooden birthday-party invitation from ~AD 100—among Britain’s oldest surviving letters!',
      'Romans introduced cats, stinging nettles (used for cloth/tea), paved toilets, cherry trees, and cabbages to Britain.'
    ],
    myths: [
      {
        myth: 'Julius Caesar conquered Britain permanently and ruled London.',
        truth: 'Caesar only mounted brief reconnaissance raids in 55–54 BCE; Emperor CLAUDIUS launched the full conquest almost 100 years later in AD 43.'
      },
      {
        myth: 'Every single person living in Roman Britain moved from sunny Italy.',
        truth: 'The Roman Empire stretched from Africa to Syria and Spain—soldiers, traders, and locals across Britannia formed a wonderfully diverse multicultural society.'
      }
    ],
    miniCheck: {
      question: 'Why did Queen Boudica gather a huge Celtic army against Roman rule in AD 60?',
      options: [
        'Because Roman troops banned horses along straight stone roads',
        'Because Roman officials seized Iceni lands unfairly and mistreated Boudica and her daughters after her husband died',
        'Because Emperor Hadrian taxed sea gulls in Orkney'
      ],
      correctIndex: 1,
      explanation: 'Broken treaties, land seizure, and brutal mistreatment sparked the fierce AD 60 Iceni uprising.'
    },
    glossary: [
      { term: 'Legion', meaning: 'Main elite Roman army unit of ~5,000 heavily armoured citizen infantry soldiers.', example: 'Four legions landed cleanly under Claudius in AD 43.' },
      { term: 'Rebellion', meaning: 'Armed uprising challenging existing rulers or laws.', example: 'Boudica led the famous Iceni rebellion.' },
      { term: 'Hypocaust', meaning: 'Clever Roman underfloor heating pumping hot furnace air beneath raised tiled floors.', example: 'Wealthy Roman villas stayed toasty all winter.' },
      { term: 'Aqueduct', meaning: 'Raised stone water channel supplying clean running springs into towns and public baths.', example: 'Natural hot springs fed Roman Bath.' }
    ],
    paragraphs: [
      'After Julius Caesar’s brief raids in 55–54 BCE, Emperor Claudius launched the permanent Roman conquest of Britain in AD 43 seeking British metals, wool, and imperial prestige.',
      'In AD 60, Iceni Queen Boudica united angry tribes after brutal Roman mistreatment, burning Colchester and Londinium before disciplined Roman legions defeated her forces.',
      'In AD 122, Emperor Hadrian ordered soldiers to build a 117 km stone frontier barrier (Hadrian’s Wall) manned by legions from across Europe and North Africa.',
      'Romanisation transformed British towns and travel through cambered stone highways, aqueduct-fed bathhouses, hypocaust heating, Latin calendar words, and fortified towns ending in -chester or -caster.'
    ],
    keyWords: ['Emperor Claudius', 'Boudica', 'Hadrian’s Wall', 'hypocaust', 'legions'],
    questions: [
      {
        id: 'y3_rm_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which Roman Emperor ordered the permanent conquest of Britain in AD 43?',
        payload: {
          options: [
            { id: 'A', label: 'Emperor Hadrian' },
            { id: 'B', label: 'Emperor Claudius' },
            { id: 'C', label: 'Julius Caesar' },
            { id: 'D', label: 'King Alfred' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 1 carefully—don’t muddle Caesar (55 BCE) with AD 43!', 'Notice the timeline diagram step 1.', 'Emperor Claudius sent four legions in AD 43.'],
        explanation: 'Caesar raided twice briefly; Claudius led the lasting conquest in AD 43.'
      },
      {
        id: 'y3_rm_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the one-word name from point 4 of Rome’s clever underfloor central heating system.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['hypocaust', 'hypocaust heating'] },
        hints: ['Read the middle of Point 4.', 'Hot furnace air circulated below raised floor pillars.', '"hypocaust" warmed posh villas and Roman baths.'],
        explanation: 'Hypocaust spaces under tiled floors vented warm smoky air up hollow wall bricks.'
      },
      {
        id: 'y3_rm_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Decode modern British place names ending in "-chester" or "-caster" (like Manchester & Lancaster):',
        payload: {
          sentenceParts: ['English town names ending in "-chester" or "-caster" mark the sites of ', '.'],
          options: [
            'fortified Roman military camps (from Latin "castra")',
            'prehistoric bronze tin mines only',
            'ancient Greek olive orchards',
            'modern plastic wind farms'
          ],
          answer: 'fortified Roman military camps (from Latin "castra")'
        },
        hints: ['Check Point 4 and the Deep Dive on town names.', 'Latin word "castra" meant fort or camp!', 'Roman fort towns grew into modern cities keeping -chester/-caster endings.'],
        explanation: 'Cities like Chester, Worcester, and Doncaster trace back directly to Roman army camps.'
      },
      {
        id: 'y3_rm_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which British warrior queen led a huge Celtic uprising against Rome in AD 60?',
        payload: {
          options: [
            { id: 'A', label: 'Queen Elizabeth I' },
            { id: 'B', label: 'Queen Boudica of the Iceni' },
            { id: 'C', label: 'Queen Victoria' },
            { id: 'D', label: 'Queen Cleopatra' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 2 and Step 2 on the Roman Timeline SVG.', 'Her tribe lived in eastern England (Norfolk/Suffolk).', 'Boudica burned Colchester, London, and St Albans.'],
        explanation: 'Queen Boudica’s rebellion shook Roman control severely in AD 60–61.'
      },
      {
        id: 'y3_rm_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did Hadrian’s Wall include forts, milecastles, and wide frontier ditches right across northern Britain?',
        payload: {
          options: [
            { id: 'A', label: 'To mark Rome’s northern border clearly, monitor traders crossing gates, and guard against northern Caledonian raids' },
            { id: 'B', label: 'To serve as an aqueduct pumping hot salt water into London houses' },
            { id: 'C', label: 'To prevent Julius Caesar’s elephants leaving Scotland' },
            { id: 'D', label: 'To replace every farm field with chalk hills' }
          ],
          answer: 'A'
        },
        hints: ['Think practically about borders in AD 122!', 'Frontiers both slow sudden raids AND control peaceful trade customs gates cleanly.', 'Milecastles housed soldiers regulating northern border crossings.'],
        explanation: 'Walls defended against raids while serving as controlled customs frontiers with gates.'
      },
      {
        id: 'y3_rm_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'How were small disciplined Roman legions able to defeat Boudica’s far larger British warrior army in battle?',
        payload: {
          options: [
            { id: 'A', label: 'Strict army training, interlocking curved shields, heavy short gladius swords, and clever steep-valley positioning' },
            { id: 'B', label: 'Because Roman legions had aeroplanes and telegraph radios' },
            { id: 'C', label: 'Because Celtic warriors forgot to wear iron shoes' },
            { id: 'D', label: 'Because Boudica surrendered willingly in Cornwall' }
          ],
          answer: 'A'
        },
        hints: ['Compare professional Roman training vs chaotic mass charges.', 'A steep narrow funnel stopped Boudica’s larger army surrounding Rome’s line.', 'Discipline, armour, and battlefield layout tipped a huge numerical gap.'],
        explanation: 'Roman tactical formation, heavy iron armour, and tight terrain neutralised numeric disadvantage.'
      },
      {
        id: 'y3_rm_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Explain why Emperor Claudius wanted to conquer wet, distant Britannia in AD 43:',
        payload: {
          sentenceParts: ['Besides proving military glory back in Rome, Britannia offered rich ', '.'],
          options: [
            'tin, silver, lead, wool, hunting dogs, and farmland taxes',
            'ancient Greek temples and olive beaches',
            'coal-powered steamships and printed newspapers',
            'desert cactus needles'
          ],
          answer: 'tin, silver, lead, wool, hunting dogs, and farmland taxes'
        },
        hints: ['Check Point 1 and Core Guide 1.', 'Britain had rich valuable metal mines and fertile grain pastures!', 'Taxed raw metals and grain helped pay legions across the Empire.'],
        explanation: 'Metals (lead/silver/tin/gold), grain, wool, and imperial glory drove Claudius’s invasion.'
      },
      {
        id: 'y3_rm_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did Roman engineers build public bathhouses (like Aquae Sulis / Bath) inside nearly every major town?',
        payload: {
          options: [
            { id: 'A', label: 'They served as daily hygiene spots AND lively community centres to exercise, meet friends, and discuss town business' },
            { id: 'B', label: 'Only emperors were permitted to step near water' },
            { id: 'C', label: 'So soldiers could test bronze swords underwater' },
            { id: 'D', label: 'Because Britons had no rivers before AD 43' }
          ],
          answer: 'A'
        },
        hints: ['Roman baths held warm tepidarium, hot caldarium, and cold plunge pools.', 'Citizens went regularly after work to chat, trade, clean up with olive oil, and relax.', 'Clean public water culture became a central pillar of town life.'],
        explanation: 'Public baths blended hygiene, socialising, exercise, and business across Roman towns.'
      },
      {
        id: 'y3_rm_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Archaeologists reading Vindolanda fort letters and grave carvings along Hadrian’s Wall discovered soldiers worshipped Syrian, Germanic, North African, and Celtic gods side by side. What does this primary evidence prove?',
        payload: {
          options: [
            { id: 'A', label: 'Soldiers stationed across Britain came from vast stretches of the multi-cultural Roman Empire, bringing varied languages and customs' },
            { id: 'B', label: 'Every single Roman soldier in Britain was born inside Rome city itself' },
            { id: 'C', label: 'Hadrian’s Wall was actually built in Egypt rather than Britain' },
            { id: 'D', label: 'Roman soldiers never wrote letters home to families' }
          ],
          answer: 'A'
        },
        hints: ['Notice the diverse origins on real inscribed tombstones along the Tyne!', 'Rome recruited troops from provinces all across Europe, West Asia, and North Africa.', 'Artefacts prove Roman Britain was far more diverse than Italian troops alone.'],
        explanation: 'Inscriptions and Vindolanda tablets confirm auxiliaries from Africa, Syria, Gaul, and Iberia served at the Wall.'
      },
      {
        id: 'y3_rm_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Roman historians like Tacitus wrote the ONLY surviving accounts of Queen Boudica’s rebellion—Celtic Britons left zero written chronicles. Why must historians read Tacitus critically?',
        payload: {
          options: [
            { id: 'A', label: 'Roman writers may show bias—exaggerating Roman bravery or framing Celtic opponents in one-sided ways' },
            { id: 'B', label: 'Tacitus lived in 1940 during WWII blitzes' },
            { id: 'C', label: 'Because primary Roman writing carved in bronze is unreadable nonsense' },
            { id: 'D', label: 'Because archaeology proves Colchester never existed' }
          ],
          answer: 'A'
        },
        hints: ['Remember: history books written solely by winners can slant viewpoints!', 'Cross-checking Tacitus’s words against excavated burned red clay ash under Colchester verifies true destruction while staying alert to slant.', 'Checking viewpoint bias is core Year 3–6 historical enquiry!'],
        explanation: 'When only one side wrote accounts, historians weigh perspective bias against neutral archaeological remains.'
      },
      {
        id: 'y3_rm_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the three words in point 3 stating the length and material of Hadrian’s frontier structure.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['117 km stone', 'stone frontier barrier', '117 km stone frontier barrier'] },
        hints: ['Read Point 3 closely.', 'Check what surrounds "frontier barrier" (length + building rock).', 'Built cleanly from dressed stone, turf, and timber across 117 km (73 miles).'],
        explanation: 'Spanning coast to coast across Tyne–Solway, the stone-and-turf wall marked Rome’s north-west edge.'
      },
      {
        id: 'y3_rm_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Notice many modern English words (street, mile, calendar months July/August, library, aqueduct) plus paved cities outlived Rome’s legions leaving Britain around AD 410. Why did so much remain embedded?',
        payload: {
          options: [
            { id: 'A', label: 'Nearly 400 years of built roads, town sites, Latin learning, and coinage transformed Britain permanently' },
            { id: 'B', label: 'Because legions never actually left Yorkshire after AD 410' },
            { id: 'C', label: 'Because Julius Caesar forced schools to read Latin novels in 55 BCE' },
            { id: 'D', label: 'Because wooden roundhouses immediately floated over rivers' }
          ],
          answer: 'A'
        },
        hints: ['Calculate how long AD 43 -> AD 410 lasted: nearly 370 years!', 'Across three-and-a-half centuries, roads, markets, and language reshaped the island forever.', 'Long infrastructure leaves deep historical footprints!'],
        explanation: 'Four centuries of imperial infrastructure, language, law, and stone towns left permanent national roots.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Anglo-Saxons & Vikings
  // =========================================================================
  {
    id: 'hist_unit_y3_saxons_vikings',
    yearGroup: 'year3',
    topicId: 'hist_y3_saxons_vikings',
    objectiveId: 'history.year3.saxons_vikings',
    domain: 'Early Medieval',
    diagramKind: 'saxon_viking',
    genre: 'KS2 History · Early Medieval Britain',
    title: 'Anglo-Saxons, Scots & Viking Struggle for England',
    hook: 'In 1939 inside grassy Suffolk mounds at Sutton Hoo, diggers uncovered an entire buried Saxon oak warship packed with a gleaming silver-and-garnet warrior helmet—shattering the myth of "dark empty Dark Ages"!',
    takeaways: [
      'Explore Saxon kingdoms (Wessex, Mercia, Northumbria) & Sutton Hoo craft',
      'Discover how Viking raiders became Danelaw farmers and York (Jorvik) traders',
      'Explain how King Alfred the Great defended Wessex and united England began'
    ],
    deepDive: [
      {
        heading: 'From Roman Withdrawal to Seven Saxon Kingdoms (~AD 410–790)',
        detail: 'When Roman armies departed around AD 410, Germanic tribes—Angles, Saxons, and Jutes—crossed from North Germany/Denmark looking for fertile farmland while Picts and Scots raided from the north. By AD 650, Anglo-Saxon England clustered into seven main kingdoms (Heptarchy: Wessex, Mercia, Northumbria, East Anglia, Kent, Essex, Sussex), later embracing Christianity via missionaries at Lindisfarne and Canterbury.',
        example: 'Sutton Hoo treasures reveal exquisite Baltic amber, Byzantine silver spoons, and tiny garnet cloisonné jewellery!'
      },
      {
        heading: 'Viking Longships & the AD 793 Lindisfarne Raid',
        detail: 'Fearsome Norse sailors from Norway, Sweden, and Denmark navigated shallow dragon-headed longships straight onto beaches and deep up rivers. In AD 793 they struck rich defenceless Lindisfarne priory—marking Britain’s Viking Age—before returning not merely as raiders, but farmers, skilled artisans, and merchants settling prosperous towns like Jorvik (York).',
        example: 'Shallow flexible hulls let Viking longships glide across icy open oceans AND sail right up shallow English rivers!'
      },
      {
        heading: 'Alfred the Great, Danelaw & Athelstan’s United Kingdom',
        detail: 'Wessex King Alfred survived hiding in the Somerset Levels marshes in AD 878, built fortified market towns (burhs), and defeated Viking leader Guthrum at Edington—splitting England peacefully into Wessex versus Viking-ruled **Danelaw** (towns ending in *-by* or *-thorpe* like Derby & Grimsby). Alfred’s grandson Athelstan united England under one crown in AD 927!',
        example: 'Modern English weekday names Tuesday, Wednesday, Thursday, Friday honour Anglo-Saxon and Norse gods (Tiw, Woden, Thor, Frigg)!'
      }
    ],
    didYouKnow: [
      'Vikings actually bathed weekly on Saturdays ("Laugardagr" = wash day!) and carried carved bone combs—they were far cleaner than many later medieval Europeans.',
      'Even today, towns ending in -ham/-ton (Birmingham, Southampton) show Saxon farm villages, while -by/-thorpe (Whitby, Scunthorpe) show Viking settlements!'
    ],
    myths: [
      {
        myth: 'Viking warriors marched around wearing tall curved cow horns atop iron battle helmets.',
        truth: 'Zero genuine Viking battle helmets with horns have ever been found—Victorian opera stage designers invented horned hats centuries later!'
      },
      {
        myth: 'Vikings ONLY ever smashed monasteries and never built families or shops.',
        truth: 'At Jorvik (York), thousands of Viking-Norse families worked leather boots, carved ice skates from horse bones, minted silver pennies, and traded glass beads worldwide.'
      }
    ],
    miniCheck: {
      question: 'Look at modern place names like Derby, Whitby, and Grimsby versus Nottingham and Northampton. What historical clue sits in those endings?',
      options: [
        '"-by" towns mark areas settled within the Viking Danelaw, whereas "-ham" and "-ton" mark Anglo-Saxon settlements',
        'Every "-by" town had golden Roman statues underneath',
        'Place-name endings started purely during World War Two'
      ],
      correctIndex: 0,
      explanation: 'Town endings act like living map fossils: -by ("farmstead/village" in Old Norse) reveals the Viking Danelaw boundary!'
    },
    glossary: [
      { term: 'Longship', meaning: 'Sleek shallow double-ended Norse vessel powered smoothly by broad square sail and oak oars.', example: 'Flat keels allowed stealth raids right onto sandy beaches.' },
      { term: 'Danelaw', meaning: 'Northern and eastern territory of England governed under Danish Viking law after Alfred’s AD 878 treaty.', example: 'York (Jorvik) prospered as a bustling Danelaw capital.' },
      { term: 'Burh', meaning: 'Walled Anglo-Saxon fortified market town network created by Alfred to shield villagers.', example: 'Winchester and Oxford grew stronger around Saxon burhs.' },
      { term: 'Monastery', meaning: 'Quiet Christian abbey community where monks prayed, farmed, illuminated books, and kept schools.', example: 'Lindisfarne monks crafted the illuminated Lindisfarne Gospels.' }
    ],
    paragraphs: [
      'After Roman legions left around AD 410, Angles, Saxons, and Jutes settled farming villages across England, dividing into kingdoms like Wessex, Mercia, and Northumbria and embracing Christianity.',
      'In AD 793, sleek Viking longships from Scandinavia struck Lindisfarne priory, sparking generations of Norse raiding, river trade, and thriving urban craft in Jorvik (York).',
      'Wessex King Alfred the Great defeated Viking army leader Guthrum in AD 878, building fortified burhs and agreeing a border treaty creating Viking-ruled northern Danelaw.',
      'Place endings like Saxon -ton/-ham versus Viking -by/-thorpe alongside stunning craftwork at Sutton Hoo reveal lively mixed farming, law, poetry, and international trade before 1066.'
    ],
    keyWords: ['Sutton Hoo', 'Lindisfarne', 'longships', 'Danelaw', 'Alfred the Great', 'burhs'],
    questions: [
      {
        id: 'y3_sv_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which famous coastal monastery suffered the shocking first major Viking raid in Britain in AD 793?',
        payload: {
          options: [
            { id: 'A', label: 'Lindisfarne Priory (Holy Island)' },
            { id: 'B', label: 'Stonehenge Circle' },
            { id: 'C', label: 'Roman Bath' },
            { id: 'D', label: 'Skara Brae' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 and the Saxon/Viking SVG!', 'Its name begins with L on Northumbria’s coast.', 'Vikings raided rich isolated Lindisfarne in June AD 793.'],
        explanation: 'Chronicles recorded terrifying dragon raids over Lindisfarne in AD 793.'
      },
      {
        id: 'y3_sv_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 3 naming the Viking-governed northern and eastern region of England.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['danelaw'] },
        hints: ['Read the end of Point 3.', 'Danish Viking law operated there under Alfred’s treaty.', '"Danelaw" covered Yorkshire, East Midlands, and East Anglia.'],
        explanation: 'The treaty of Wedmore divided England between Alfred’s Wessex/Mercia and Viking Danelaw.'
      },
      {
        id: 'y3_sv_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Describe the treasures discovered inside Suffolk’s famous Sutton Hoo mound:',
        payload: {
          sentenceParts: ['Archaeologists at Sutton Hoo excavated a grand ', ' buried with an ornate helmet, shield, and imported luxury silver.'],
          options: ['Anglo-Saxon oak ship', 'modern rubber motorboat', 'concrete Roman bridge', 'Greek marble statue'],
          answer: 'Anglo-Saxon oak ship'
        },
        hints: ['Check the Story Hook and Point 4!', 'A 27-metre wooden vessel lay preserved in acidic Suffolk sand impressions.', 'The Sutton Hoo ship burial revealed rich early Saxon royalty.'],
        explanation: 'Even though oak planks rotted away, nail impressions in Suffolk sand preserved the full ship shape.'
      },
      {
        id: 'y3_sv_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which Anglo-Saxon king built fortified "burhs" and earned the title "the Great" defending Wessex in AD 878?',
        payload: {
          options: [
            { id: 'A', label: 'King Alfred' },
            { id: 'B', label: 'Emperor Claudius' },
            { id: 'C', label: 'King Boudica' },
            { id: 'D', label: 'Charles Darwin' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully.', 'After hiding in Athelney marshes, he rallied Wessex to win at Edington.', 'Alfred the Great also translated learning books into Old English!'],
        explanation: 'King Alfred protected Wessex through burh towns, a new navy, written laws, and schools.'
      },
      {
        id: 'y3_sv_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why was the design of Viking clinker-built longships such a superpower for both raiding AND ocean trading?',
        payload: {
          options: [
            { id: 'A', label: 'Shallow draught hulls could cross stormy open oceans safely yet glide far up narrow shallow inland rivers straight onto sandy beaches' },
            { id: 'B', label: 'Longships carried copper steam boilers burning coal' },
            { id: 'C', label: 'Solid stone anchors made them sink safely underwater' },
            { id: 'D', label: 'Because Norse oars bent like rubber magnets' }
          ],
          answer: 'A'
        },
        hints: ['Compare deep slow merchant ships vs light double-ended oak longships!', 'Could defenders see a ship steering gently up tiny shallow rivers before landing?', 'Speed + shallow depth + reversing without turning around revolutionised sea travel!'],
        explanation: 'Symmetrical double ends and shallow oak hulls enabled lightning coastal landings and deep river exploration.'
      },
      {
        id: 'y3_sv_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did Anglo-Saxon monasteries like Lindisfarne become early targets for Viking raids in AD 793?',
        payload: {
          options: [
            { id: 'A', label: 'They stored precious gold chalices, gilded gospel covers, and food supplies along isolated coasts with unarmed monks' },
            { id: 'B', label: 'Because monks guarded underground coal petrol lines' },
            { id: 'C', label: 'Because monasteries only existed inside high mountain craters' },
            { id: 'D', label: 'Because Lindisfarne monks built warships attacking Denmark first' }
          ],
          answer: 'A'
        },
        hints: ['Put yourself in a Norse coastal captain’s shoes in AD 793.', 'Rich religious treasures + coastal island + no army guard!', 'Easy landing and wealthy sacred silver attracted early swift raids.'],
        explanation: 'Unfortified coastal abbeys held dazzling gold/silver metalwork with minimal physical defence.'
      },
      {
        id: 'y3_sv_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Identify the modern city that once thrived as the Viking capital "Jorvik":',
        payload: {
          sentenceParts: ['Archaeological excavations beneath Coppergate proved busy Viking craft-workers and merchants thrived at ', '.'],
          options: ['York', 'Bath', 'Exeter', 'Cardiff'],
          answer: 'York'
        },
        hints: ['Check Point 2 carefully.', 'Today you can still ride through the JORVIK Viking Centre built right atop its timber workshops!', 'Roman Eboracum became Saxon Eoforwic and Viking Jorvik -> modern York!'],
        explanation: 'Waterlogged soil under York kept Viking leather boots, workshops, combs, and wooden houses preserved.'
      },
      {
        id: 'y3_sv_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'What smart protective idea lay behind King Alfred’s network of fortified "burhs" across southern England?',
        payload: {
          options: [
            { id: 'A', label: 'Farmers anywhere in Wessex lived less than one day’s ride from walled shelter, while town markets funded upkeep peacefully' },
            { id: 'B', label: 'Burhs trapped all sheep inside copper tunnels' },
            { id: 'C', label: 'Alfred burned every farm field outside London' },
            { id: 'D', label: 'Burhs floated across Atlantic waves toward Norway' }
          ],
          answer: 'A'
        },
        hints: ['Think how slowly news travels on foot vs horseback!', 'If Vikings rode toward a valley, could families reach safe earth-walled burhs quickly?', 'Spaced within ~20 miles apart, fortified burhs stopped Viking raiders raiding unchecked!'],
        explanation: 'Spaced defensive burh markets sheltered families and blocked invaders sweeping unopposed across Wessex.'
      },
      {
        id: 'y3_sv_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Under Jorvik (York) streets, archaeologists unearthed carved whalebone gaming pieces, Baltic amber beads, Byzantine silk scraps, AND Arabic silver dirham coins. What historical conclusion follows?',
        payload: {
          options: [
            { id: 'A', label: 'Far from mere savage raiders, Vikings ran vast peaceful international trade networks linking Britain all the way to Baghdad and Byzantium' },
            { id: 'B', label: 'Vikings actually invented plastic paper banks in AD 500' },
            { id: 'C', label: 'Nobody inside York ever left northern Northumbria' },
            { id: 'D', label: 'Sutton Hoo monks delivered Arabic coins on donkeys' }
          ],
          answer: 'A'
        },
        hints: ['Follow where silk, amber, and Arabic silver originated geographically!', 'Russian river trade routes linked Scandinavian merchants right down to Baghdad and Constantinople!', 'Global merchant evidence reshapes old "only violent pirates" stereotypes.'],
        explanation: 'Eastern silk and Islamic silver dirhams at York confirm far-reaching Viking Eurasia commerce.'
      },
      {
        id: 'y3_sv_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why do English Chronicles written by Anglo-Saxon monks almost always describe Vikings strictly as "fierce bloodthirsty pagans", whereas excavated towns paint a much calmer farming and craftsman picture?',
        payload: {
          options: [
            { id: 'A', label: 'Monks suffered horrific early church raids themselves and wrote biased chronicles against non-Christian attackers, unlike everyday evidence in York soil' },
            { id: 'B', label: 'Because York soil melted spears into wooden bone ice skates magically' },
            { id: 'C', label: 'Because Alfred forbade farmers planting crops in Danelaw' },
            { id: 'D', label: 'Because Norse traders spoke classical Latin fluently' }
          ],
          answer: 'A'
        },
        hints: ['Ask WHO held the pen in AD 800 England!', 'Christian monks watching priories looted naturally felt outraged; everyday Viking families settling Danelaw left combs, looms, and ploughshares.', 'Balancing written bias with silent physical evidence solves history puzzles!'],
        explanation: 'Monastic chroniclers experienced church raids first-hand; archaeology reveals wider everyday life.'
      },
      {
        id: 'y3_sv_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy two town-name endings from point 4 that identify places originally founded or named by Anglo-Saxon communities.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['-ton/-ham', 'ton', 'ham'] },
        hints: ['Check the very first words of Point 4.', 'Think of Birmingham, Nottingham, Northampton, Brighton.', '"-ton/-ham" (meaning enclosed farm or village home) signal Old English roots!'],
        explanation: 'Old English suffixes like -ton (enclosure/farm) and -ham (homestead) sit beside Norse -by/-thorpe.'
      },
      {
        id: 'y3_sv_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'King Alfred kept strong defences YET agreed peace with Viking ruler Guthrum (who converted to Christianity), established shared fair silver coinage, and translated laws into English. Why did this balance help future England unite?',
        payload: {
          options: [
            { id: 'A', label: 'Practical peace diplomacy, common justice, and shared English writing stitched divided Saxon and Danish communities into one peaceful realm' },
            { id: 'B', label: 'Because Alfred moved his entire capital back to Rome' },
            { id: 'C', label: 'Because silver pennies banned trading inside Jorvik' },
            { id: 'D', label: 'Because horned helmets frightened off all future emperors' }
          ],
          answer: 'A'
        },
        hints: ['Strong military deterrence + fair rule of law + shared cultural writing!', 'Peaceful intermarriage and trade let Alfred’s grandson Athelstan unite England cleanly in AD 927.', 'Balanced diplomacy + institutions create lasting stability.'],
        explanation: 'Defensive strength paired with inclusive law and education enabled England’s eventual unification.'
      }
    ]
  }
];
