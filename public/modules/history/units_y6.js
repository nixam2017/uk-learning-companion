/**
 * Year 6 KS2 History Study Units: Ancient Greece, Ancient Egypt & Maya, Britain Beyond 1066 (WWII Home Front).
 */

export const Y6_HISTORY_UNITS = [
  // =========================================================================
  // UNIT 4 — Y6 ANCIENT GREECE
  // =========================================================================
  {
    id: 'hist_unit_y6_greece',
    yearGroup: 'year6',
    topicId: 'hist_y6_greece',
    objectiveId: 'history.year6.ancient_greece',
    domain: 'Ancient Europe',
    diagramKind: 'greek_democracy',
    genre: 'KS2 History · Ancient Greece',
    title: 'Ancient Greece: City-States, Democracy & Olympic Legacy',
    hook: 'Every four years, nations worldwide light the Olympic Flame—echoing a sacred Greek truce stretching back nearly 2,800 years to 776 BCE Olympia, where city rivals laid swords down to race!',
    takeaways: [
      'Explain why mountainous islands shaped rival city-states like Athens & Sparta',
      'Compare Athenian direct democracy (who could vote vs who could NOT) with modern voting',
      'Trace enduring Greek gifts in Olympics, theatre, philosophy, geometry & language'
    ],
    deepDive: [
      {
        heading: 'Mountain Islands & Independent City-States (Polis)',
        detail: 'Cut apart by rocky mountains and glittering Aegean islands, Greece grew not as one single kingdom under one pharaoh, but dozens of proud independent city-states (*poleis*)—such as cultured coastal Athens and military land-power Sparta—sharing Greek language, Zeus/Athena myths, and Olympic festivals while ruling themselves differently.',
        example: 'Coastal Athens built sleek trireme warships; inland Sparta raised disciplined hoplite soldiers.'
      },
      {
        heading: 'Athenian Democracy vs Spartan Oligarchy',
        detail: 'Around 508 BCE, Athens pioneered *demokratia* ("people power"): male Athenian citizens aged 18+ gathered on Pnyx Hill Assembly to debate laws and cast clay *ostraka* votes directly! Yet women, enslaved people, and foreign-born residents (*metics*) were barred from voting—unlike universal adult UK democracy today.',
        example: 'Even words like *democracy*, *politics*, *monarchy*, and *citizen* survive directly from Classical Greek roots!'
      },
      {
        heading: 'Science, Geometry, Theatre & Olympic Legacy',
        detail: 'Philosophers Socrates, Plato, and Aristotle taught questioning evidence; Archimedes investigated water displacement; Pythagoras and Euclid wrote geometry textbooks still used today; open hillside theatres invented tragedy and comedy masks; and 776 BCE Olympians raced naked barefoot under sacred ceasefire truces.',
        example: 'Next time you spell *alphabet* (alpha + beta), *photograph*, *microscope*, or *biography*, you are speaking Greek!'
      }
    ],
    didYouKnow: [
      'Athenians voted once a year to temporarily banish ("ostracise") any ambitious politician thought dangerous—by scratching their name onto broken pottery shards (*ostraka*)!',
      'While Athenian girls rarely attended public schools, Spartan girls ran races, tossed javelins, and could inherit property independently.'
    ],
    myths: [
      {
        myth: 'EVERY adult living inside democratic Athens could vote fairly in the Assembly.',
        truth: 'Only free adult Athenian-born men voted (~10–20% of people); women, foreigners, and enslaved workers had NO political vote at all!'
      },
      {
        myth: 'Ancient Olympic athletes competed purely for silver and gold medals.',
        truth: 'Olympic champions received a simple wild olive branch wreath (*kotinos*)—plus lifelong fame and free meals back home!'
      }
    ],
    miniCheck: {
      question: 'Why couldn’t Ancient Greece easily unify under one single central capital like Egypt along the flat River Nile?',
      options: [
        'Steep dividing mountain ranges and scattered islands fostered separate fierce independent city-states (*poleis*).',
        'Because Greeks disliked eating seafood or growing olive trees.',
        'Because Sparta sat inside northern Scotland.'
      ],
      correctIndex: 0,
      explanation: 'Physical geography (rocky barriers + islands) separated valleys naturally into independent self-ruling city-states.'
    },
    glossary: [
      { term: 'City-state (Polis)', meaning: 'An independent city plus surrounding farmland functioning as its own self-governing nation.', example: 'Athens, Sparta, Corinth, and Thebes were Greek poleis.' },
      { term: 'Democracy', meaning: 'Government by the people (Greek *demos* = people, *kratos* = power/rule).', example: 'Citizens voted directly on laws at Pnyx Hill.' },
      { term: 'Parthenon', meaning: 'Marble hillside temple crowning Athens’ Acropolis, built to honour patron goddess Athena.', example: 'Fluted Doric columns still overlook Athens today.' },
      { term: 'Olympic Truce', meaning: 'Sacred ceasefire halting inter-city wars so athletes and spectators could travel safely to Olympia.', example: 'Herodotus noted sports proceeded peacefully during truces.' }
    ],
    paragraphs: [
      'Divided by steep mountains and Aegean islands, Ancient Greece flourished as independent city-states (poleis)—most famously maritime Athens and fiercely disciplined Sparta.',
      'Around 508 BCE, Athens introduced direct democracy (demokratia), letting free adult male citizens vote personally in open assemblies—though women, enslaved people, and foreigners remained excluded.',
      'Every four years starting around 776 BCE, rival city-states observed a sacred truce to compete for olive-wreath honour in running, discus, wrestling, and chariot races at Olympia.',
      'Classical Greek breakthroughs by thinkers like Archimedes, Euclid, Hippocrates, and theatre playwrights continue shaping modern democracy, science, geometry, medicine, and English vocabulary today.'
    ],
    keyWords: ['democracy', 'city-states', 'Athens', 'Sparta', 'Olympia', 'Parthenon'],
    questions: [
      {
        id: 'y6_gr_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which two famous Greek city-states represented contrasting lifestyles: cultured coastal democracy vs strict military training?',
        payload: {
          options: [
            { id: 'A', label: 'Athens and Sparta' },
            { id: 'B', label: 'York and Colchester' },
            { id: 'C', label: 'Giza and Alexandria' },
            { id: 'D', label: 'Chichen Itza and Rome' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and the Athens vs Sparta SVG!', 'One prized Pnyx assemblies and theatre; the other raised lifelong hoplite soldiers.', 'Athens and Sparta anchored classical Greece.'],
        explanation: 'Athens championed arts, trade, and citizen assemblies; Sparta prioritised land military discipline.'
      },
      {
        id: 'y6_gr_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single Greek-origin English noun in point 2 meaning "rule by the people".',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['democracy', 'direct democracy'] },
        hints: ['Read the opening sentence of Point 2 carefully.', 'Derived from *demos* (people) + *kratos* (power).', '"democracy" began formally in Athens c. 508 BCE.'],
        explanation: 'Athenian *demokratia* planted the root idea of citizen voting still valued worldwide.'
      },
      {
        id: 'y6_gr_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Describe the prize awarded to a champion runner at the ancient 776 BCE Olympic Games:',
        payload: {
          sentenceParts: ['Instead of gold medals, ancient Olympic winners received a sacred ', ' and immense glory back in their city.'],
          options: ['wild olive leaf wreath', 'bronze iron bicycle', 'wooden Saxon shield', 'silver pound coin bag'],
          answer: 'wild olive leaf wreath'
        },
        hints: ['Check Point 3 carefully!', 'Olive trees held sacred meaning near Zeus’s sanctuary at Olympia.', 'A braided olive-wreath crown brought fame across Greece!'],
        explanation: 'Olive wreaths symbolised pure honour above cash—though champions’ home cities often showered feasts and statues afterward.'
      },
      {
        id: 'y6_gr_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Who built the marble Parthenon overlooking the rocky Acropolis in Athens?',
        payload: {
          options: [
            { id: 'A', label: 'Classical Athenians, honouring Athens’ patron goddess of wisdom Athena' },
            { id: 'B', label: 'Vikings sailing from Norway in AD 800' },
            { id: 'C', label: 'Stone Age villagers at Skara Brae' },
            { id: 'D', label: 'King Alfred’s burh carpenters' }
          ],
          answer: 'A'
        },
        hints: ['Notice the goddess name inside "Parthenon" / "Athens"!', 'Athena promised olive trees to win patron guardianship.', 'Built under Pericles in the 5th Century BCE to honour Athena.'],
        explanation: 'Classical Athenians crowned the Acropolis with the grand temple Parthenon dedicated to Athena.'
      },
      {
        id: 'y6_gr_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare Athenian democracy (c. 450 BCE) with modern UK democracy today. What is a CRITICAL difference?',
        payload: {
          options: [
            { id: 'A', label: 'In Athens only free Athenian-born men voted directly on laws, shutting out women, migrants, and enslaved workers; UK elections let ALL adult citizens vote via elected MPs' },
            { id: 'B', label: 'Athens let children aged five vote while UK bans voting completely' },
            { id: 'C', label: 'Modern UK has direct open hills instead of Parliament' },
            { id: 'D', label: 'Athens allowed Spartans to pass every Athenian law' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 + Myth vs Truth carefully.', 'Who was excluded from Athens’ Pnyx Assembly?', 'Only free male citizens voted; universal equal adult suffrage arrived much later!'],
        explanation: 'Athenian *direct* democracy pioneered voting yet strictly excluded women, enslaved people, and metics.'
      },
      {
        id: 'y6_gr_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did even bitter enemy Greek cities like Sparta and Athens honour the Olympic Sacred Truce (*ekecheiria*) every four years?',
        payload: {
          options: [
            { id: 'A', label: 'All Greeks shared deep religious respect for Zeus and wanted athletes and pilgrims guaranteed safe passage across warring borders' },
            { id: 'B', label: 'Because iron swords always melted automatically in August' },
            { id: 'C', label: 'Because Persian emperors forced them to play ball' },
            { id: 'D', label: 'Because Athens had no sailing vessels at all' }
          ],
          answer: 'A'
        },
        hints: ['Think about religion + shared Greek cultural bonds across divided cities!', 'Running games formed part of Zeus’s solemn religious festival at Olympia.', 'Stopping battles safely celebrated shared identity above local rivalry.'],
        explanation: 'Reverence for Olympic festival shrines brought temporary truces protecting travellers.'
      },
      {
        id: 'y6_gr_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Understand how ancient Sparta educated boys aged 7 onwards differently from Athens:',
        payload: {
          sentenceParts: ['While Athenian boys studied music, poetry, reading, and rhetoric, Spartan boys entered tough barracks focusing on ', '.'],
          options: [
            'physical endurance, obedience, and hoplite military skill',
            'oil painting on glazed glass jars only',
            'translating Old English runes',
            'deep-sea submarine driving'
          ],
          answer: 'physical endurance, obedience, and hoplite military skill'
        },
        hints: ['Compare Athens’ scholar-citizen ideal vs Sparta’s warrior state!', 'Relying heavily on enslaved farm workers (*helots*), Sparta feared revolt unless its citizen army stayed tough.', 'Tough physical discipline defined Spartan upbringing.'],
        explanation: 'Sparta’s *agoge* system trained lifelong disciplined infantry to safeguard Spartan state dominance.'
      },
      {
        id: 'y6_gr_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'In ~490 BCE and 480 BCE, when the mighty Persian Empire invaded mainland Greece twice, why did rival Sparta and Athens temporarily team up to resist?',
        payload: {
          options: [
            { id: 'A', label: 'To defend Greek city independence together—famous stands at Marathon (land run) and Salamis (sea)' },
            { id: 'B', label: 'To hand their marble temples to Persia cleanly' },
            { id: 'C', label: 'Because Alexander the Great arrived from London' },
            { id: 'D', label: 'To stop olive trees bearing winter harvests' }
          ],
          answer: 'A'
        },
        hints: ['Notice how common outside peril united squabbling Greek neighbours!', 'Remember why a modern 26.2-mile race is named "Marathon"!', 'Combined hoplites and agile Athenian triremes saved Greek freedom against vast Persian forces.'],
        explanation: 'United defence at Marathon, Thermopylae, and Salamis preserved classical Greek independence.'
      },
      {
        id: 'y6_gr_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'On painted red-figure terracotta Greek wine jars, historians observe scenes showing hoplite soldiers locking shields, Olympic sprinters, AND veiled women spinning wool indoors. How do historians verify whether pottery paints the WHOLE truth?',
        payload: {
          options: [
            { id: 'A', label: 'Wealthy customers bought decorative vases, so paintings favour upper-class values—historians cross-check modest house foundations, grave tools, and civic decrees' },
            { id: 'B', label: 'Painted pottery jars always show unbiased satellite snapshots of every village slave equally' },
            { id: 'C', label: 'Because clay pottery dissolves instantly after 100 years' },
            { id: 'D', label: 'Because only Spartan generals could paint clay vases' }
          ],
          answer: 'A'
        },
        hints: ['Ask: WHO bought fine glossy black-and-red Attic banquet vases?!', 'Everyday peasant tools rarely graced expensive banquet bowls!', 'Pairing posh artworks with humble excavations gives balanced truth.'],
        explanation: 'Luxury artefacts skew toward wealthy lifestyles; comparing everyday ruins prevents distorted conclusions.'
      },
      {
        id: 'y6_gr_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Modern doctors swear medical oaths inspired by Greek physician Hippocrates, astronomers measure angles via Euclid/Pythagoras, and lawmakers cite Athenian assemblies. Why did Greek ideas spread so broadly beyond small Athens?',
        payload: {
          options: [
            { id: 'A', label: 'Greek trading colonies, Alexander’s vast empire, and later Roman & Renaissance scholars preserved, translated, and copied Greek manuscripts worldwide' },
            { id: 'B', label: 'Because Athens built underground telephone lines directly to Yorkshire' },
            { id: 'C', label: 'Because every modern book was originally discovered inside an Egyptian pyramid' },
            { id: 'D', label: 'Because Sparta forced all ships to sail past Australia' }
          ],
          answer: 'A'
        },
        hints: ['Think how ideas travel cleanly across ages: trade + libraries (Alexandria!) + Roman & Islamic scholars translating Greek texts!', 'Writing down logical proofs in science and geometry let later centuries build directly onward.', 'Cross-cultural preservation turned local city debates into global heritage.'],
        explanation: 'Trade, Hellenistic libraries, Arabic/Islamic scholarship, and European Renaissance copying preserved Greek works globally.'
      },
      {
        id: 'y6_gr_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 naming Greek independent self-governing city communities.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['poleis', 'city-states'] },
        hints: ['Check the middle of Point 1 closely.', 'Look inside the brackets right after city-states.', 'Singular: *polis*; plural: *poleis*.'],
        explanation: 'Each Greek *polis* ran its own coin mint, army, laws, and patron temple.'
      },
      {
        id: 'y6_gr_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Archimedes noticed bathwater spilling over when stepping into a full tub—discovering upward water displacement and helping verify whether a king’s golden crown held lighter cheap silver. Which timeless Greek habit did Archimedes model?',
        payload: {
          options: [
            { id: 'A', label: 'Using everyday observation, logical maths, and repeatable physical tests rather than blind superstition to explain nature' },
            { id: 'B', label: 'Pouring molten bronze carelessly onto royal floors' },
            { id: 'C', label: 'Banning swimming in stone baths across Sicily' },
            { id: 'D', label: 'Guessing answers purely from fairy myths' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on thinkers like Archimedes and Hippocrates!', 'What links Hippocrates noticing physical symptoms instead of angry gods with Archimedes measuring crown volume?', 'Scientific enquiry anchored in direct observation and logic!'],
        explanation: 'Greek natural philosophy pioneered testing nature through systematic observation, measurement, and reason.'
      }
    ]
  },

  // =========================================================================
  // UNIT 5 — Y6 ANCIENT EGYPT & MAYA CIVILISATION
  // =========================================================================
  {
    id: 'hist_unit_y6_ancient_worlds',
    yearGroup: 'year6',
    topicId: 'hist_y6_ancient_worlds',
    objectiveId: 'history.year6.ancient_egypt_maya',
    domain: 'Ancient Civilisations',
    diagramKind: 'egypt_maya',
    genre: 'KS2 History · Contrasting Worlds',
    title: 'Ancient Egypt (~3000 BCE) & Maya Civilisation (~AD 900)',
    hook: 'Half a world and thousands of years apart, both Egyptians along sunlit Nile banks and Maya astronomers deep inside humid Central American rainforests raised towering stone pyramids, carved writing glyphs, and tracked celestial calendars!',
    takeaways: [
      'Explain how annual River Nile silt floods fuelled Egyptian civilization for 3,000 years',
      'Explore Maya stepped city-states, astronomy, zero placeholder maths & cacao',
      'Compare similarities and stark differences between Egypt (~2500 BCE) and Maya (AD 900)'
    ],
    deepDive: [
      {
        heading: 'Ancient Egypt: Gift of the River Nile',
        detail: 'Surrounded by scorching Sahara sands, Egypt depended totally on the Nile bursting cleanly over its banks each summer—coating river farms in rich dark fertilising silt ("Black Land") for wheat, barley, flax linen, and papyrus reeds. Ruled by divine Pharaohs (Khufu, Hatshepsut, Tutankhamun), Egyptians developed hieroglyphic writing, shadoof irrigation, medicine, and stone tomb pyramids (2500 BCE) alongside natural/linen mummification for eternal afterlife.',
        example: 'Rosetta Stone carving enabled scholars (Jean-François Champollion) to crack silent hieroglyphs by matching them beside Ancient Greek!'
      },
      {
        heading: 'The Maya Civilisation: Jungle Scientists (~2000 BCE–AD 1500, Peak AD 250–900)',
        detail: 'Living across thick tropical rainforests of modern Mexico, Guatemala, and Belize at the exact same time Anglo-Saxons and Vikings lived in Britain (c. AD 900!), Maya peoples cleared dense jungle for maize ("corn"), squash, beans, and prized cacao beans (used both as sacred hot chocolate drink AND money!). They mastered accurate 365-day Haab solar calendars AND invented a shell-symbol ZERO long before Europe used 0!',
        example: 'Stepped temple pyramids at Tikal and Chichen Itza served as public ceremonial centres and astronomical towers—not just closed stone graves!'
      },
      {
        heading: 'Spot the Contrast: Timeline, Writing & Stone Pyramids',
        detail: 'Notice BOTH built grand monuments, worshipped multiple gods, and used picture glyphs—YET Egyptian pyramids at Giza were smooth-sided royal burial tombs built 2500 BCE under ONE unified river Pharaoh, whereas Maya pyramids (e.g. Chichen Itza, ~AD 900) were flat-topped stepped temple platforms inside rival rainforest city-states.',
        example: 'Putting Egypt, Iron Age Britain, and Maya on one single timeline instantly clears up the myth that Cleopatra lived closer to pyramids than modern rockets!'
      }
    ],
    didYouKnow: [
      'Egyptian queen Cleopatra VII lived around 30 BCE—closer in time to modern Moon landings than to when Khufu built Giza’s Great Pyramid (~2560 BCE)!',
      'Maya cocoa (*chocolatl*) was spicy, foamy, and bitter—flavoured with chilli peppers instead of white sugar!'
    ],
    myths: [
      {
        myth: 'Ancient Egypt and the Maya peak civilisation existed at the exact same time side by side.',
        truth: 'Egypt’s Giza pyramids peaked ~2560 BCE, whereas Classic Maya cities peaked around AD 250–900—overlapping instead with Anglo-Saxon and Viking Britain!'
      },
      {
        myth: 'Slaves built every Egyptian pyramid under whips while getting zero food.',
        truth: 'Excavated workers’ villages beside Giza prove paid skilled teams of bakers, masons, and farmers rotated duties during Nile floods while eating rich bread, garlic, and beef!'
      }
    ],
    miniCheck: {
      question: 'Which statement cleanly separates Egyptian pyramids (Giza) from Classic Maya pyramids (Chichen Itza / Tikal)?',
      options: [
        'Egyptian Giza pyramids were smooth-sided royal burial tombs (~2500 BCE), whereas Maya pyramids were flat-topped stepped religious temples climbed for priest ceremonies (~AD 900).',
        'Maya built all stone pyramids out of dry snow along northern Greenland.',
        'Egyptians used Maya flat roofs for landing wooden ships.'
      ],
      correctIndex: 0,
      explanation: 'Same broad shape idea—completely different centuries, continents, climate, and ceremonial vs tomb purpose!'
    },
    glossary: [
      { term: 'Silt', meaning: 'Rich black fertile mud deposited onto river fields during seasonal flooding.', example: 'Nile flood silt turned desert riverbanks into lush grain farms.' },
      { term: 'Hieroglyphs', meaning: 'Ancient Egyptian sacred carved writing combining picture sounds and ideas.', example: 'The Rosetta Stone unlocked hieroglyphic meanings in 1822.' },
      { term: 'Maize & Cacao', meaning: 'Sacred Maya staples: domesticated golden corn crops and bitter cacao pods used as currency.', example: '100 cacao beans could purchase a live Maya turkey!' },
      { term: 'Stepped Pyramid', meaning: 'Tiered stone monument topped by a flat shrine climbed via steep stone staircases.', example: 'El Castillo at Chichen Itza aligns shadows like a serpent at equinoxes.' }
    ],
    paragraphs: [
      'Flourishing beside Africa’s River Nile from ~3100 BCE, Ancient Egypt relied on seasonal dark flood silt to feed cities, empowering Pharaohs to build royal Giza stone tombs (~2560 BCE), papyrus scrolls, and hieroglyphs.',
      'Half a world away in humid Central American jungles, Classic Maya city-states (Tikal, Palenque, Chichen Itza) peaked around AD 250–900—contemporary with Anglo-Saxon and Viking Britain.',
      'Unlike Europe at the time, Maya mathematicians independently invented a true shell-shaped zero (0) for base-20 calculations, plotted Venus orbits precisely, farmed maize crops, and traded prized cacao beans as money.',
      'While Egyptian tombs held mummified rulers beneath sealed slopes, Maya stepped pyramids carried open stairs to temple shrines atop—highlighting how distinct geography shaped parallel yet unique human brilliance.'
    ],
    keyWords: ['River Nile', 'silt', 'hieroglyphs', 'Maya', 'zero', 'cacao'],
    questions: [
      {
        id: 'y6_em_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which natural event every summer enabled Egyptian farmers to grow abundant wheat and barley along dry Sahara edges?',
        payload: {
          options: [
            { id: 'A', label: 'The River Nile flooding calmly and leaving rich dark fertile silt across riverside farmland' },
            { id: 'B', label: 'Heavy Atlantic winter snowstorms melting pyramids' },
            { id: 'C', label: 'Volcano eruptions blowing bronze nails across Cairo' },
            { id: 'D', label: 'Wooden Roman aqueducts from Bath' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 carefully.', 'Rivers carrying upstream rains dropped dark mineral mud ("Kemet" = Black Land).', 'Regular predictable Nile floods fed Egypt for three millennia!'],
        explanation: 'Without annual fertile River Nile silt, almost all of Egypt would remain dry desert.'
      },
      {
        id: 'y6_em_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 3 naming the treasured Maya beans used for sacred drinks AND money.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['cacao', 'cacao beans'] },
        hints: ['Look at the very end of Point 3.', 'Chocolate comes directly from this tropical pod!', '"cacao beans" traded across Maya city markets cleanly.'],
        explanation: 'Roasted cacao pods fuelled foaming drinks for Maya nobles and acted as pocket currency.'
      },
      {
        id: 'y6_em_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Place Classic Maya city peaks (~AD 900) accurately alongside British history:',
        payload: {
          sentenceParts: ['While Maya astronomers charted planets at Chichen Itza around AD 900, people in England were living through ', '.'],
          options: ['the Anglo-Saxon and Viking era', 'the Old Stone Age hunting mammoths', 'World War Two air raids', 'Victorian railway factories'],
          answer: 'the Anglo-Saxon and Viking era'
        },
        hints: ['Check Point 2 in the Study Guide!', 'Alfred defeated Guthrum in AD 878; Athelstan united England in AD 927.', 'AD 900 sits cleanly inside Viking/Saxon Britain!'],
        explanation: 'Seeing AD 900 Maya peaks alongside Viking Britain prevents mistaking all "ancient" worlds as simultaneous.'
      },
      {
        id: 'y6_em_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Which mathematical breakthrough did Maya scholars use effortlessly centuries before Europe adopted 0 from Arabic/Indian scholars?',
        payload: {
          options: [
            { id: 'A', label: 'A dedicated shell-shaped symbol representing zero (0) in place-value counting' },
            { id: 'B', label: 'Pocket solar calculators made from tin' },
            { id: 'C', label: 'Roman numerals I, V, X, L' },
            { id: 'D', label: 'Electrical voltage meters' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully!', 'In Maya dot-and-bar base-20 numbers, a sea-shell stood cleanly for empty zero!', 'True place-value zero unlocked vast astronomical calendar sums.'],
        explanation: 'Maya mathematicians mastered place-value base-20 arithmetic powered by a dedicated shell zero.'
      },
      {
        id: 'y6_em_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did wealthy Egyptians invest vast planning in mummification, stone Canopic jars, and decorated painted tombs like Tutankhamun’s Valley of the Kings?',
        payload: {
          options: [
            { id: 'A', label: 'Because their religious belief held the soul needed its preserved physical body and familiar belongings intact to enjoy the Eternal Afterlife' },
            { id: 'B', label: 'To keep bronze tools cold during Nile floods' },
            { id: 'C', label: 'Because papyrus trees refused to grow underground' },
            { id: 'D', label: 'To copy Maya rooftop astronomy observatories' }
          ],
          answer: 'A'
        },
        hints: ['Connect Egyptian embalming beliefs to how tombs functioned!', 'Why pack model boats, beds, bread loaves, and heart-protecting scarab amulets beside a pharaoh?', 'Belief in life after death—provided one’s body stayed preserved and soul weighed pure!'],
        explanation: 'Preserving body and provisioning tombs prepared deceased spirits for the Field of Reeds.'
      },
      {
        id: 'y6_em_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Look at the Comparison SVG and Point 4. How did Egyptian and Maya farming landscapes force totally different engineering tricks?',
        payload: {
          options: [
            { id: 'A', label: 'Egyptians lifted river water onto flat desert strips via counterweighted *shadoofs* and canals, whereas Maya cleared tropical rainforest and built raised fields (*milpas*) & hillside terraces' },
            { id: 'B', label: 'Egyptians drained snowy tundra ice while Maya built floating submarines' },
            { id: 'C', label: 'Neither civilisation needed farming because all grains grew in ocean foam' },
            { id: 'D', label: 'Both Egypt and Maya planted maize identically on icy Highland hills' }
          ],
          answer: 'A'
        },
        hints: ['Compare dry desert river strip (Egypt) vs dense green jungle hills (Maya)!', 'In desert valleys you conserve water; in dense wet jungle you manage canopy clearing, terraces, and deep chalk water sinkholes (*cenotes*)!', 'Geography dictated ingenious local agriculture!'],
        explanation: 'Irrigation shadoofs unlocked arid Nile deserts; terraced *milpa* clearing fed humid Maya rainforest cities.'
      },
      {
        id: 'y6_em_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Explain why finding the three-script Rosetta Stone in 1799 changed Egyptology forever:',
        payload: {
          sentenceParts: ['By comparing the identical royal message carved in sacred Hieroglyphs, Demotic script, and readable ', ', scholars unlocked ancient Egyptian history.'],
          options: ['Ancient Greek', 'Old Norse runes', 'Modern Spanish', 'Latin Morse code'],
          answer: 'Ancient Greek'
        },
        hints: ['Check Deep Dive 1 under Egypt!', 'Scholars in Europe could ALREADY read one language printed across the bottom strip!', 'Matching Ptolemaic names inside royal cartouches against Ancient Greek cracked hieroglyphs cleanly!'],
        explanation: 'Parallel Greek text let scholars decode phonetic sound values inside Egyptian hieroglyphs.'
      },
      {
        id: 'y6_em_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare political rule in Ancient Egypt versus the Classic Maya world:',
        payload: {
          options: [
            { id: 'A', label: 'Egypt largely united along one river valley under one divine Pharaoh, whereas the Maya lived as rival independent jungle city-states (like Tikal & Calakmul) with separate kings' },
            { id: 'B', label: 'Maya chose leaders via Athenian Pnyx voting while Egypt had zero leaders' },
            { id: 'C', label: 'Pharaoh Khufu ruled Guatemala personally from Cairo' },
            { id: 'D', label: 'Both regions were ruled together by Hadrian’s legions' }
          ],
          answer: 'A'
        },
        hints: ['Think of Geography again: one calm flat Nile highway vs separated mountain/jungle basins!', 'Maya shared astronomy and glyphs yet often fought rival city wars—just like Greek *poleis*!', 'Egypt unified around the central Nile throne; Maya fractured into rival jungle kingdoms.'],
        explanation: 'River geography favoured Egypt’s unified crown; fragmented rainforest terrain favoured Maya rival city-states.'
      },
      {
        id: 'y6_em_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Over 90% of fragile tree-bark Maya books (*codices*) were tragically destroyed during Spanish conquest in the 1500s—leaving mostly carved stone pillars and only 4 surviving paper books. How does that hamper historians today?',
        payload: {
          options: [
            { id: 'A', label: 'Ordinary Maya stories, songs, and market accounts vanished with paper books, forcing historians to reconstruct Maya life mostly from stone monuments praising kings and gods' },
            { id: 'B', label: 'It means stone temple carvings turned into unreadable fake stories overnight' },
            { id: 'C', label: 'It proves the Maya invented zero written letters before AD 1600' },
            { id: 'D', label: 'It prevents archaeologists spotting pyramids inside rainforest lidar laser scans' }
          ],
          answer: 'A'
        },
        hints: ['Think: what survives fire best—bark paper books or carved limestone monuments?!', 'Stone pillars celebrate mighty rulers’ victories, whereas burnt bark books held daily herbal medicine and history!', 'Surviving-source bias leaves gaps historians work carefully to overcome.'],
        explanation: 'Surviving stone records slant toward elites and religion once everyday perishable bark books were lost.'
      },
      {
        id: 'y6_em_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why did Classic Maya cities like Tikal mysteriously empty around AD 900 while Maya villages survived elsewhere along coasts?',
        payload: {
          options: [
            { id: 'A', label: 'Archaeologists find clues to prolonged severe droughts, over-cleared farmland exhaustion, and endless city wars breaking central rulers’ power' },
            { id: 'B', label: 'Because every Maya citizen moved instantaneously into Antarctica on aeroplanes' },
            { id: 'C', label: 'Because Vikings sailed across jungles conquering Chichen Itza' },
            { id: 'D', label: 'Because maize corn turned poisonous worldwide' }
          ],
          answer: 'A'
        },
        hints: ['Check lake-mud climate pollen and carved siege monuments around AD 850–900!', 'Multiple compounding stresses (drought + crowded soil + war) beat any single silly tale!', 'Millions of proud Maya descendants still speak Mayan languages across Central America today!'],
        explanation: 'Severe drought cycles, soil strain, and constant warfare broke Maya lowland capitals—though the Maya people endured.'
      },
      {
        id: 'y6_em_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 naming the flattened riverside reed plants Egyptians pressed into paper.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['papyrus', 'papyrus scrolls'] },
        hints: ['Check the very end of Point 1.', 'Our English word "paper" comes right from this Egyptian river reed!', '"papyrus" sheets preserved royal laws, maths, and medical cures.'],
        explanation: 'Criss-crossed strips of Nile river papyrus reed dried smoothly into resilient ancient writing sheets.'
      },
      {
        id: 'y6_em_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Howard Carter’s 1922 discovery of young Pharaoh Tutankhamun’s intact, un-robbed tomb stunned the world—yet Tutankhamun was a relatively minor short-lived ruler! Why was finding ONE intact minor tomb so priceless scientifically?',
        payload: {
          options: [
            { id: 'A', label: 'Almost all grand royal graves had been looted in antiquity, so Tutankhamun’s sealed chamber showed how an untouched Egyptian royal burial truly worked' },
            { id: 'B', label: 'Because Tutankhamun built all three massive Giza pyramids personally' },
            { id: 'C', label: 'Because sealed chests held printed Greek histories of London' },
            { id: 'D', label: 'Because gold coffins weighed zero grams underwater' }
          ],
          answer: 'A'
        },
        hints: ['Think: imagine trying to understand birthday parties if thieves took everything except candles—until you open one untouched closet!', 'Almost all other Valley of the Kings tombs stood stripped empty centuries ago.', 'An intact assemblage shows exact furniture placement, linen wrapping, and funeral objects together!'],
        explanation: 'Its intact context revealed genuine New Kingdom craftsmanship and funeral ritual untouched by tomb raiders.'
      }
    ]
  },

  // =========================================================================
  // UNIT 6 — Y6 WWII & BRITISH HOME FRONT (Britain Beyond 1066)
  // =========================================================================
  {
    id: 'hist_unit_y6_ww2_britain',
    yearGroup: 'year6',
    topicId: 'hist_y6_ww2_britain',
    objectiveId: 'history.year6.ww2_homefront',
    domain: 'Britain Beyond 1066',
    diagramKind: 'britain_1940',
    genre: 'KS2 History · Britain Beyond 1066',
    title: 'WWII: The Battle of Britain, Blitz & Home Front',
    hook: 'In September 1939, over 1.5 million British schoolchildren walked onto steam-train platforms clutching small cardboard gas-mask boxes and luggage tags—heading out to stranger families in the countryside to escape bombing raids!',
    takeaways: [
      'Explain why WW2 began (1939) and why the 1940 Battle of Britain proved crucial',
      'Explore daily British Home Front life: evacuation, rationing, blackouts & Anderson shelters',
      'Discover how women’s roles, radar & Bletchley Park codebreakers shaped Allied victory (1945)'
    ],
    deepDive: [
      {
        heading: '1939 Outbreak & Operation Pied Piper Evacuation',
        detail: 'Following Adolf Hitler’s invasion of Poland in September 1939, Britain and France declared war on Nazi Germany. Fearing bombers targeting ports, factories, and London streets immediately, the government launched **Operation Pied Piper**: evacuating millions of city children, teachers, and pregnant mothers onto trains into safer rural villages.',
        example: 'For some poor East End kids, stepping onto muddy Devon farms was their first glimpse of real cows or apples growing on trees!'
      },
      {
        heading: 'Battle of Britain (1940) & Surviving the Blitz',
        detail: 'After Germany occupied Western Europe in 1940, Prime Minister Winston Churchill braced Britain for invasion. Royal Air Force (RAF) Spitfire and Hurricane pilots—guided sharply by early coastal **Chain Home radar**—fought off the Luftwaffe in the skies (**Battle of Britain**), stopping invasion cleanly. Yet during **the Blitz** (1940–41), night bombers hammered London, Coventry, Liverpool, and Clydebank: families blacked windows out, slept in corrugated backyard **Anderson shelters** or Underground Tube stations, and listened to air-raid sirens.',
        example: 'Coventry’s medieval stone cathedral lay gutted after November 1940’s raid—preserved alongside the new cathedral today as a peace memorial.'
      },
      {
        heading: 'Rationing, "Dig for Victory", Women’s Work & Bletchley Park',
        detail: 'With German U-boat submarines torpedoing food ships across the Atlantic, rationing ensured fair shares of butter, sugar, meat, eggs, and clothes via green/brown ration books while families dug lawns into vegetable gardens ("Dig for Victory"). Meanwhile, millions of women ran munitions factories, drove tractors in the Women’s Land Army, and worked secretly with Alan Turing’s codebreakers at **Bletchley Park** cracking German Enigma cyphers—shortening the global war before VE Day (May 1945).',
        example: 'A single wartime weekly ration gave one child roughly 1 fresh egg, 50 g butter, and 50 g tea!'
      }
    ],
    didYouKnow: [
      'Children saved stray kitchen peelings in "pig bins" and dropped off spare aluminium saucepans "to turn into RAF Spitfires"!',
      'At Bletchley Park, two-thirds of the brilliant staff cracking secret enemy radio codes were women working in utter secrecy for decades after peace returned.'
    ],
    myths: [
      {
        myth: 'ONLY British-born pilots flew fighter aircraft during the 1940 Battle of Britain.',
        truth: 'The RAF "Few" stood beside hundreds of brave Polish, Czechoslovak, Canadian, Australian, New Zealand, Caribbean, and Irish pilots flying together!'
      },
      {
        myth: 'Every evacuated city child stayed happily in country mansions until 1945.',
        truth: 'Experiences varied dramatically—some children found loving second homes, while others faced homesickness or unkind hosts and slipped back to cities during quiet months.'
      }
    ],
    miniCheck: {
      question: 'Why did British wardens enforce strict nightly "Blackout" curtains across every house and streetlamp in 1940?',
      options: [
        'To turn coastal ships into solar batteries',
        'So night-flying enemy bomber pilots couldn’t see glowing towns, rivers, or factories cleanly below',
        'To grow extra potatoes indoors during August'
      ],
      correctIndex: 1,
      explanation: 'Even a single uncurtained porch glow or car headlamp gave night navigators landmarks over blackened cities!'
    },
    glossary: [
      { term: 'Evacuation', meaning: 'Moving vulnerable civilians cleanly out of high-risk bombed cities into rural countryside areas.', example: 'Paper luggage tags hung on every evacuee’s coat.' },
      { term: 'Rationing', meaning: 'Fair-share government control limiting how much scarce food, fuel, or cloth anyone could buy.', example: 'Ration coupons prevented rich hoarders buying up all eggs.' },
      { term: 'The Blitz', meaning: 'Sustained intense night-and-day bombing raids striking British cities in 1940–1941 (from *Blitzkrieg* = lightning war).', example: 'Families crowded Tube platforms every night during autumn 1940.' },
      { term: 'Enigma', meaning: 'Complex German cipher-wheel machine whose coded messages Alan Turing’s team cracked at Bletchley Park.', example: 'Cracking Enigma alerted Allied ships away from Atlantic submarines.' }
    ],
    paragraphs: [
      'When WWII began in September 1939, Britain evacuated over 1.5 million city schoolchildren into rural villages (Operation Pied Piper) while issuing cardboard gas masks nationwide.',
      'In summer 1940, outnumbered RAF Spitfire and Hurricane pilots backed by early coastal radar won the Battle of Britain, preventing a German invasion across the English Channel.',
      'During the Blitz (1940–41), strict blackout curtains masked night skylines while citizens sheltered inside corrugated Anderson shelters and Underground tunnels during air raids.',
      'Fair-share rationing, "Dig for Victory" gardens, Women’s Land Army farming, factory work, and top-secret codebreaking at Bletchley Park united Home Front resilience until Victory in Europe (VE) Day in May 1945.'
    ],
    keyWords: ['evacuation', 'Battle of Britain', 'radar', 'Blitz', 'rationing', 'Bletchley Park'],
    questions: [
      {
        id: 'y6_ww_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'What were city schoolchildren given in September 1939 before boarding countryside evacuation trains?',
        payload: {
          options: [
            { id: 'A', label: 'A name label luggage tag and a cardboard box containing a gas mask' },
            { id: 'B', label: 'A Roman silver penny and flint axe' },
            { id: 'C', label: 'Bronze Athenian helmets' },
            { id: 'D', label: 'Chocolate ration cards only' }
          ],
          answer: 'A'
        },
        hints: ['Check the Story Hook and Point 1 carefully.', 'Notice every child carried a small slung cardboard strap box over one shoulder.', 'Identification luggage tags + protective gas masks travelled everywhere!'],
        explanation: 'Evacuees wore name labels cleanly on coats alongside gas-mask boxes and tiny suitcases.'
      },
      {
        id: 'y6_ww_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single technological word in point 2 naming Britain’s coastal early-warning system during the 1940 Battle of Britain.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['radar'] },
        hints: ['Look at the middle of Point 2.', 'Radio echoes bounced off incoming planes before eyes spotted them!', '"radar" gave Spitfires crucial minutes to climb ready to intercept.'],
        explanation: 'Chain Home radar towers spotted incoming raids miles over the Channel so RAF fighters conserved fuel.'
      },
      {
        id: 'y6_ww_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Explain the purpose of wartime Ration Books from point 4:',
        payload: {
          sentenceParts: ['Because Atlantic submarines torpedoed merchant supply ships, rationing guaranteed ', '.'],
          options: [
            'every family received an affordable fair share of scarce food and butter',
            'only rich palace lords could buy flour and eggs',
            'farmers burnt down all apple orchards in Kent',
            'schools stopped teaching English reading'
          ],
          answer: 'every family received an affordable fair share of scarce food and butter'
        },
        hints: ['Check Point 4 and the Deep Dive on U-boat blockades!', 'Britain imported over half its food by sea before 1939.', 'Rationing kept prices fair and prevented starving poor households while rich people hoarded.'],
        explanation: 'Point-and-coupon ration books distributed limited sugar, meat, fats, and tea equitably.'
      },
      {
        id: 'y6_ww_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Where did families in British cities with gardens commonly dig half-buried corrugated curved metal air-raid bunkers during the Blitz?',
        payload: {
          options: [
            { id: 'A', label: 'Inside backyard Anderson shelters topped with earth soil' },
            { id: 'B', label: 'Inside wooden Viking ships on beaches' },
            { id: 'C', label: 'At Skara Brae Neolithic circles' },
            { id: 'D', label: 'Inside Greek stone temples' }
          ],
          answer: 'A'
        },
        hints: ['Check Deep Dive 2 & Point 3 carefully.', 'Named after Sir John Anderson, curved iron sheets stood partly sunk in backyard soil.', 'Anderson shelters saved tens of thousands from blast splinters (while indoor Morrison table cages sheltered flats)!'],
        explanation: 'Corrugated-steel Anderson shelters cushioned flying shrapnel and blast waves in gardens.'
      },
      {
        id: 'y6_ww_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'How did the 1940 Battle of Britain differ sharply from earlier wars in history?',
        payload: {
          options: [
            { id: 'A', label: 'It was the first decisive major campaign fought almost entirely in the sky between opposing air forces rather than fleets or mud trenches' },
            { id: 'B', label: 'It was fought by ancient bronze chariots along Hadrian’s Wall' },
            { id: 'C', label: 'Zero aeroplanes flew during 1940' },
            { id: 'D', label: 'Radar towers prevented ships ever floating on oceans' }
          ],
          answer: 'A'
        },
        hints: ['Notice Churchill’s speech tribute to the fighter pilots ("Never was so much owed by so many to so few").', 'Control of airspace prevented German barges crossing the Channel safely!', 'Winning air superiority blocked invasion without a single enemy landing on Kent beaches.'],
        explanation: 'Gaining air supremacy stopped Operation Sealion before German boats left French ports.'
      },
      {
        id: 'y6_ww_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Why did British cities, ports, AND industrial Midlands centres like Coventry and Liverpool suffer heavier Blitz bombing than tiny agricultural hamlets?',
        payload: {
          options: [
            { id: 'A', label: 'Bombers targeted busy shipping docks, aircraft factories, railway hubs, and national morale inside dense major cities' },
            { id: 'B', label: 'Because country villages painted invisible green roofs over barns' },
            { id: 'C', label: 'Because cows blocked radar signals everywhere outside London' },
            { id: 'D', label: 'Because trains could only travel across cities after sunset' }
          ],
          answer: 'A'
        },
        hints: ['Think of strategic targets: factories making engines, ocean ports unloading cargo, railways!', 'That is why evacuation moved kids OUT of London, Birmingham, and docks INTO villages!', 'Industrial output and transport crossroads attracted raids.'],
        explanation: 'Ports, munitions factories, and rail junctions anchored Britain’s war effort, drawing heavy air raids.'
      },
      {
        id: 'y6_ww_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Explain the home-front slogan "Dig for Victory":',
        payload: {
          sentenceParts: ['"Dig for Victory" encouraged Britons to turn lawns, parks, and flowerbeds into ', ' so fewer cargo ships risked Atlantic U-boats.'],
          options: [
            'vegetable patches growing potatoes, carrots, and cabbages at home',
            'deep fossil quarries hunting Jurassic bones',
            'underground stone pyramids',
            'magnetic steel shipyards'
          ],
          answer: 'vegetable patches growing potatoes, carrots, and cabbages at home'
        },
        hints: ['Check Deep Dive 3 + Point 4.', 'Every extra home-grown potato freed vital deck cargo space for factory parts and fuel!', 'Backyard gardens and parks became productive kitchen allotments.'],
        explanation: 'Home allotment harvests cut dangerous Atlantic grain/food ship crossings sharply.'
      },
      {
        id: 'y6_ww_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'How did the outbreak of WWII permanently transform millions of British women’s everyday working lives?',
        payload: {
          options: [
            { id: 'A', label: 'While men served overseas, women stepped decisively into factories, bus driving, Women’s Land Army farms, radar stations, and secret codebreaking—proving equal capability' },
            { id: 'B', label: 'Women stayed banned from touching tractors or office work until 1990' },
            { id: 'C', label: 'Women emigrated strictly into Egypt during 1941' },
            { id: 'D', label: 'All British schools closed down forever in 1939' }
          ],
          answer: 'A'
        },
        hints: ['Check Deep Dive 3 & Did You Know!', 'Munitions shells, aircraft wings, farm harvests, and Bletchley Park depended heavily on women.', 'Wartime service reshaped social expectations permanently after 1945!'],
        explanation: 'Women powered factories, agriculture, military auxiliaries, and intelligence, shifting post-war equality debates.'
      },
      {
        id: 'y6_ww_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Historians note that cheerful 1940 cinema newsreels and bright "Keep Calm" posters paint everyone smiling bravely through bombs—yet private wartime Mass Observation diaries often confess exhaustion, tears, and frustration over queues. Why compare BOTH sources?',
        payload: {
          options: [
            { id: 'A', label: 'Government posters were deliberate morale propaganda showing brave ideals, while private diaries uncover honest complex human feelings beneath' },
            { id: 'B', label: 'Because private diaries were written in 1970 by children pretending to be evacuees' },
            { id: 'C', label: 'Because wartime posters told zero truths about rationing at all' },
            { id: 'D', label: 'Because cinema cameras could not capture sadness' }
          ],
          answer: 'A'
        },
        hints: ['Contrast public **propaganda** (intended to boost spirit and deter panic!) with confidential personal journals!', 'Both are primary sources from 1940—each answers a different question!', 'Comparing official messaging with private diaries creates rounded honest history!'],
        explanation: 'Propaganda illustrates state morale aims; candid diaries preserve lived emotional complexity.'
      },
      {
        id: 'y6_ww_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Why did Prime Minister Churchill insist that breaking Germany’s Enigma ciphers at Bletchley Park remain strictly classified top secret for thirty years after peace returned?',
        payload: {
          options: [
            { id: 'A', label: 'So Allied intelligence victories stayed protected—even while codebreakers received zero public medals during their hardest years' },
            { id: 'B', label: 'Because Alan Turing built computers out of invisible water' },
            { id: 'C', label: 'Because Enigma machines were toys sold to five-year-olds' },
            { id: 'D', label: 'Because Germany surrendered purely before radar existed' }
          ],
          answer: 'A'
        },
        hints: ['Think of Cold War intelligence secrecy after 1945!', 'If foreign countries didn’t realise Britain cracked rotor machines cleanly, codebreakers stayed quiet.', 'Thousands kept the Official Secrets Act silently until the 1970s!'],
        explanation: 'Protecting codebreaking methods kept wartime intelligence methods classified until decades after 1945.'
      },
      {
        id: 'y6_ww_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the exact historical event name in point 4 celebrating peace across Europe in May 1945.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['victory in europe (ve) day', 've day', 'victory in europe'] },
        hints: ['Read the final clause of Point 4 closely.', 'May 8th, 1945 saw street tea parties across Britain (Note: fighting in the Pacific ended later in August VJ Day!).', '"Victory in Europe (VE) Day" marks the end of Europe’s WWII battles.'],
        explanation: 'VE Day (8 May 1945) marked Allied victory in Europe before global peace arrived in August 1945.'
      },
      {
        id: 'y6_ww_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Put these British WWII turning points into TRUE chronological order:',
        payload: {
          options: [
            { id: 'A', label: 'Evacuation & War Starts (Sep 1939) -> Battle of Britain Air Victory (Summer 1940) -> City Blitz Nights (Autumn 1940–41) -> VE Day (May 1945)' },
            { id: 'B', label: 'VE Day (1939) -> Blitz (1940) -> Evacuation (1945) -> Battle of Britain' },
            { id: 'C', label: 'Blitz -> War Declared -> Battle of Britain -> Danelaw Treaty' },
            { id: 'D', label: 'Bletchley Park Opened in 1945 -> Rationing Started in 1946' }
          ],
          answer: 'A'
        },
        hints: ['Trace the dots cleanly across the WWII Home Front Timeline SVG!', 'Evacuation occurred RIGHT as war began in Sep 1939 before major bombing even reached London!', 'Option A follows 1939 -> 1940 -> 1945 faithfully.'],
        explanation: '1939 preventive evacuation preceded 1940’s Battle of Britain and autumn Blitz before 1945 victory.'
      }
    ]
  }
];
