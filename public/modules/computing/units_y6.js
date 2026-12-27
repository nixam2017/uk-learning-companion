/**
 * Year 6 KS2 Computing Study Units (5 Sequenced Units):
 * 1. Bits, Pixel Art, Sensors & Spreadsheet Modelling
 * 2. Game Logic: Selection (If / Else) & Variables
 * 3. Logical Reasoning, Polygon Geometry & Systematic Debugging
 * 4. Internet Packets & Search Engine Ranking
 * 5. Digital Privacy, Phishing & Fact-Checking
 */

export const Y6_COMPUTING_UNITS = [
  // =========================================================================
  // UNIT 1 — Y6 Bits, Pixel Art, Sensors & Spreadsheets
  // =========================================================================
  {
    id: 'comp_unit_y6_data_systems',
    yearGroup: 'year6',
    topicId: 'comp_y6_data_systems',
    objectiveId: 'computing.year6.data_systems',
    domain: 'Data & Digital Systems',
    diagramKind: 'binary_pixels',
    genre: 'KS2 Computing · Data & Systems',
    title: 'Bits, Pixel Art, Sensors & Spreadsheet Modelling',
    hook: 'Every glowing photograph, Minecraft texture, and temperature sensor reading lives inside your tablet built completely from lightning-fast switches humming `0` and `1`! Zoom in closely enough on any screen and hidden square grids leap out!',
    takeaways: [
      'Decode how binary `0`/`1` bits encode numbers and crisp bitmap pixel art grids',
      'Compare image resolution & colour depth against storage file size cleanly',
      'Connect environmental sensor data loggers and live spreadsheet `=SUM` models'
    ],
    deepDive: [
      {
        heading: 'Binary Switches (`0` & `1`) and Bits to Bytes',
        detail: 'Microchips hold billions of microscopic electrical switches that sit either **OFF (`0`)** or **ON (`1`)**. One single `0` or `1` is a **bit**, and grouping **8 bits together forms 1 byte**! Using binary place weights (`8 · 4 · 2 · 1`), four bits can count cleanly from `0` to `15`—for example `1010` means `8 + 0 + 2 + 0 = 10`!',
        example: 'Look at the Binary Pixels SVG: `0` stays dark ink while `1` switches a square light ON cleanly!'
      },
      {
        heading: 'Pixel Grids, Resolution & File Size',
        detail: 'Digital raster photos slice pictures into tiny square **pixels**. A 5×5 icon stores just 25 monochrome bits—sharp corners look blocky ("pixelated")! Raising **resolution** (packing hundreds of tiny pixels per centimetre) and rich **colour depth** (24 bits mixing Red/Green/Blue per dot) yields lifelike clarity, yet needs far more megabytes of memory.',
        example: 'Doubling photo width AND height packs 4× as many pixels—growing storage size sharply!'
      },
      {
        heading: 'Micro:bit Sensors & Live Spreadsheet Formulas',
        detail: 'Outdoor **data loggers** pair sensors (light, temperature, sound) with timers to sample readings faithfully all night when classrooms sleep! Then **spreadsheets** collect those rows inside named cells (`B2`, `C4`). Writing dynamic formulas like **`=SUM(B2:B5)`** instead of hardcoding fixed answers lets models recalculate instantaneously during "What-If?" tests!',
        example: 'Raise lemonade cup price in cell `B2` -> total profit in `B6` updates immediately!'
      }
    ],
    didYouKnow: [
      'Early Apollo lunar guidance computers carried barely 72 kilobytes of memory—thousands of times less than a single holiday selfie file today!',
      'Computer screens mix JUST Red, Green, and Blue sub-pixels (`RGB`) close together to fool eyes into seeing millions of shades!'
    ],
    myths: [
      {
        myth: 'Computers secretly understand human letters inside silicon wires like ink words.',
        truth: 'Every single letter (`A = 01000001`), colour, and beat translates cleanly into binary patterns of `0` and `1` voltages!'
      },
      {
        myth: 'Spreadsheets are just fancy ruled tables for typing sums you already worked out by hand.',
        truth: 'Spreadsheet power lies in live formulas (`=SUM`, `=AVERAGE`, `=B2*C2`) updating models instantaneously whenever numbers shift!'
      }
    ],
    miniCheck: {
      question: 'Look at a 5-pixel monochrome row code `0 1 1 1 0` where `0 = dark black` and `1 = glowing white`. What appears along that row?',
      options: [
        'Number eleven multiplied by ten.',
        'Five glowing white squares completely across.',
        'Black, White, White, White, Black (3 glowing centre pixels framed by dark edges!)'
      ],
      correctIndex: 2,
      explanation: 'Matching position by position translates each `0`/`1` switch cleanly into its visual pixel state!'
    },
    glossary: [
      { term: 'Bit / Byte', meaning: 'Single binary `0` or `1` unit (bit); group of 8 bits storing a character or small number (byte).', example: 'One plain ASCII letter takes 1 byte (8 bits).' },
      { term: 'Pixel & Resolution', meaning: 'Single tiny coloured square on a grid; total pixel density creating smooth clarity.', example: '1920 × 1080 HD screens pack over 2 million pixels!' },
      { term: 'Data Logger', meaning: 'Sensor device (like Micro:bit) recording environmental readings automatically over timed intervals.', example: 'Measuring greenhouse warmth every 15 minutes overnight.' },
      { term: 'Spreadsheet Formula', meaning: 'Live calculation starting with `=` that links cell coordinates (`=SUM(B2:B5)`).', example: 'Updating costs automatically recalculates total trip budget.' }
    ],
    paragraphs: [
      'At their lowest hardware layer, microchips store all text, music, and graphics using tiny electronic switches flipped either OFF (0) or ON (1)—known as binary bits, with 8 bits grouped into 1 byte.',
      'Digital pictures are built from grids of tiny coloured squares called pixels; raising image resolution packs smaller pixels closer together for crisper detail.',
      'Environmental sensors inside Micro:bit boards or weather stations measure temperature, light, and sound continuously so data loggers can spot trends over hours or days.',
      'Spreadsheet software organises budgets into named cells (such as B2) and live formulas like =SUM(B2:B5) that automatically recalculate answers whenever prices change.'
    ],
    keyWords: ['binary', 'byte', 'pixels', 'resolution', 'data loggers', '=SUM'],
    questions: [
      {
        id: 'y6_ds_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'How many **binary bits** (`0` or `1`) join together to make ONE standard **byte** of computer memory?',
        payload: {
          options: [
            { id: 'A', label: '10 bits' },
            { id: 'B', label: '2 bits' },
            { id: 'C', label: '8 bits' },
            { id: 'D', label: '100 bits' }
          ],
          answer: 'C'
        },
        hints: ['Check Point 1 and Deep Dive 1!', 'Every standard byte packs an octet of bits.', '8 bits = 1 byte!'],
        explanation: 'Computer memory groups 8 bits into 1 byte as its classic building block.'
      },
      {
        id: 'y6_ds_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 2 naming the tiny coloured squares that build every digital photo.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['pixels'] },
        hints: ['Check the middle of the first clause in Point 2.', 'Short for "picture elements"!', '"pixels" grid together into bright photos.'],
        explanation: 'Every raster image sits on a rectangular array of discrete pixels.'
      },
      {
        id: 'y6_ds_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Decode one row of a 1-bit pixel bitmap (`1 = white glow, 0 = black off`):',
        payload: {
          sentenceParts: ['Reading the 5-bit row `0 1 0 1 0` draws ', ' across the grid row.'],
          options: [
            'black, white, black, white, black',
            'all five glowing white squares',
            'zero dark squares anywhere',
            'ten green triangles'
          ],
          answer: 'black, white, black, white, black'
        },
        hints: ['Swap every `0` -> black and every `1` -> white cleanly in order!', 'Position 2 and position 4 light up white!', 'Black-white-black-white-black!'],
        explanation: '1-bit monochrome grids map each bit straight onto two visual pixel states.'
      },
      {
        id: 'y6_ds_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'In a Year 6 spreadsheet budget table, how do you name the single cell sitting inside **Column C, Row 4**?',
        payload: {
          options: [
            { id: 'A', label: 'C4' },
            { id: 'B', label: '4C' },
            { id: 'C', label: 'R4C3' },
            { id: 'D', label: '=SUM' }
          ],
          answer: 'A'
        },
        hints: ['Check Deep Dive 3 & Point 4 (`B2`)!', 'Column LETTER comes cleanly BEFORE Row NUMBER!', 'Column C + Row 4 = `C4`!'],
        explanation: 'Standard cell notation addresses Column letter followed strictly by Row number.'
      },
      {
        id: 'y6_ds_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare a chunky 8×8 pixel heart icon against an 80×80 high-resolution smooth photograph of a real butterfly. What trade-off comes with raising **resolution**?',
        payload: {
          options: [
            { id: 'A', label: 'Lower resolution packs infinitely sharp detail cleanly' },
            { id: 'B', label: 'Higher resolution shrinks file sizes down to 1 single bit' },
            { id: 'C', label: 'Higher resolution turns colour images strictly greyscale' },
            { id: 'D', label: 'Higher resolution gives far smoother, sharper edges, yet stores many more pixels so the file needs larger storage space' }
          ],
          answer: 'D'
        },
        hints: ['Count pixels: 8×8 = 64 vs 80×80 = 6,400 pixels!!', 'More detail needs more bits stored per photo!', 'Clarity vs file size is a key digital trade-off.'],
        explanation: 'Higher pixel counts capture finer edges while proportionally expanding file storage size.'
      },
      {
        id: 'y6_ds_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Year 6 Eco Council suspects classroom heaters run needlessly late on cold winter evenings when nobody sits inside school! How can a **Micro:bit data logger** prove whether energy is wasted overnight?',
        payload: {
          options: [
            { id: 'A', label: 'Touch one radiator lightly with your thumb at lunchtime only' },
            { id: 'B', label: 'Program its temperature sensor to log readings automatically every 15 minutes over 24 hours, then graph overnight heat spikes' },
            { id: 'C', label: 'Delete every heating bill on the office laptop' },
            { id: 'D', label: 'Paint the Micro:bit case bright red' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 3 carefully!', 'Sensors tirelessly collect accurate timestamped numbers overnight while humans go home!', 'Continuous automatic sampling spots overnight trends cleanly!'],
        explanation: 'Automated data logging gathers unbiased longitudinal evidence across unmonitored hours.'
      },
      {
        id: 'y6_ds_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Understand dynamic spreadsheet formulas vs manual mental arithmetic:',
        payload: {
          sentenceParts: ['Typing `=SUM(B2:B5)` into total cell B6 beats typing `24` directly because whenever any item price in B2..B5 changes, B6 ', '.'],
          options: [
            'recalculates the new correct total automatically instantaneously',
            'erases the whole budget table immediately',
            'locks cells until next school term',
            'switches fonts from bold to pink'
          ],
          answer: 'recalculates the new correct total automatically instantaneously'
        },
        hints: ['Check Point 4 carefully!', 'Think what happens if lemons jump +£3 next morning!', 'Dynamic cell references keep totals automatically synchronised!'],
        explanation: 'Formulas express relationships between cells rather than static historical snapshots.'
      },
      {
        id: 'y6_ds_q08', tier: 3, interactionMode: 'mcq',
        promptText: 'Crack this 4-bit binary puzzle using place values (`8 · 4 · 2 · 1`): what normal decimal number does **`1010`** represent?',
        payload: {
          options: [
            { id: 'A', label: '1,010 (one thousand ten)' },
            { id: 'B', label: '10 (8 + 0 + 2 + 0)' },
            { id: 'C', label: '2 (two)' },
            { id: 'D', label: '15 (fifteen)' }
          ],
          answer: 'B'
        },
        hints: ['Line up columns carefully: `8 | 4 | 2 | 1` underneath `1 | 0 | 1 | 0`!', 'Switches 8 and 2 are ON (`1`); switches 4 and 1 are OFF (`0`)!', '8 + 2 = 10!'],
        explanation: 'Binary weights double right-to-left (1, 2, 4, 8), so `1010₂ = 8 + 2 = 10₁₀`.'
      },
      {
        id: 'y6_ds_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Check a Year 6 stall spreadsheet: `B2` (Cups) = `12`, `B3` (Lemons) = `8`, `B4` (Sugar) = `4`, and `B5` holds `=SUM(B2:B4)`. Suddenly lemon prices jump from `8` to `13` in cell `B3`. What number appears inside `B5` right away?',
        payload: {
          options: [
            { id: 'A', label: '0 (error message)' },
            { id: 'B', label: '24 (frozen at old sum)' },
            { id: 'C', label: '13 (only B3 shows)' },
            { id: 'D', label: '29 (12 + 13 + 4)' }
          ],
          answer: 'D'
        },
        hints: ['`=SUM(B2:B4)` adds the LIVE values currently sitting inside B2, B3, and B4!', 'Compute 12 + 13 + 4 calmly.', '12 + 13 + 4 = 29 cleanly!'],
        explanation: 'Live range formulas (`=SUM(B2:B4)`) re-evaluate automatically upon any input cell update.'
      },
      {
        id: 'y6_ds_q10', tier: 2, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 naming the two-state (`0` and `1`) number system inside digital microchips.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['binary'] },
        hints: ['Look near the end of Point 1.', 'Bi- means TWO states (`0` and `1`)!', '"binary" bits encode every file inside computers!'],
        explanation: 'Binary base-2 representation maps directly onto high/low electrical switch states.'
      },
      {
        id: 'y6_ds_q11', tier: 3, interactionMode: 'mcq',
        promptText: 'A tiny black-and-white 1-bit pixel badge needs just 1 bit per square (`0` or `1`). Yet a vivid smartphone photo needs **24 bits (Red, Green & Blue mix!)** per pixel across **4,000,000 pixels**! Why do cloud drives fill up quickly with rich photos compared with pixel icons?',
        payload: {
          options: [
            { id: 'A', label: 'Millions more pixels multiplied by 24 colour bits per dot demands tens of millions more bits per photo!' },
            { id: 'B', label: 'Because PNG icons strip headers so metadata stays zero bytes regardless of pixel count' },
            { id: 'C', label: 'Because camera shutters record lossless stereo audio tracks alongside every snapshot' },
            { id: 'D', label: 'Because smartphones transmit each RGB channel twice before compressing thumbnails' }
          ],
          answer: 'A'
        },
        hints: ['Total Image Bits = Width × Height × Colour Depth (bits per pixel)!', 'Multiplying two large factors scales file bytes multiplicatively!', 'Both pixel count AND colour depth determine storage size!'],
        explanation: 'Image data scales multiplicatively with pixel dimensions and per-pixel colour bit depth.'
      },
      {
        id: 'y6_ds_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Spot a tricky fair-test error with sensors: Maya leaves her Micro:bit logger sitting right next to a hot sunny windowpane all afternoon—producing `34 °C` "outdoor shade temperature" results for November! Which rule did she break?',
        payload: {
          options: [
            { id: 'A', label: 'Because sunny windows change binary 1s into 2s' },
            { id: 'B', label: 'Because Micro:bit thermometers only measure July temperatures' },
            { id: 'C', label: 'Sensors read exact local surroundings honestly—misplaced greenhouse glare distorts fair data unless placed consistently in shaded air!' },
            { id: 'D', label: 'Because spreadsheets round 34 °C down to zero automatically' }
          ],
          answer: 'C'
        },
        hints: ['Remember: sensors aren’t lying—they measure EXACTLY where you placed them!', 'Comparing shaded playground air vs direct radiator/window glass mixes unwanted variables!', 'Reliable scientific data needs careful fair sensor placement!'],
        explanation: 'Data integrity depends critically on proper environmental calibration and physical sensor positioning.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Y6 Game Logic: Selection (If / Else) & Variables
  // =========================================================================
  {
    id: 'comp_unit_y6_selection_vars',
    yearGroup: 'year6',
    topicId: 'comp_y6_selection_vars',
    objectiveId: 'computing.year6.selection_vars',
    domain: 'Computer Science',
    diagramKind: 'selection_variable',
    genre: 'KS2 Computing · Coding Logic',
    title: 'Selection (`If / Else`), Variables & Live Program Tracing',
    hook: 'Every video game score counter, automatic thermostat heating home radiators below 18 °C, and quiz answer checker runs on just two powerhouse tools: **Variables** (memory boxes) and **Selection** (smart forks in the road)!',
    takeaways: [
      'Trace how variables assign, overwrite, and increment values cleanly during execution',
      'Distinguish `IF ... THEN` vs `IF ... THEN ... ELSE` branching decisions',
      'Debug continuous condition checking inside games (`Forever { If ... }`)'
    ],
    deepDive: [
      {
        heading: 'Variables: Labelled Memory Boxes That Change',
        detail: 'Think of a **variable** (`score`, `timer`, `playerName`, `lives`) as a labelled shoebox holding ONE value at any instant! Initialising (`set score = 0`) cleans out old rounds at start; updating (`change score by +10`) calculates old value + 10 and replaces the stored number immediately.',
        example: 'Forgetting to reset `set score = 0` on Green Flag click is a classic bug leaving yesterday’s 90 points hanging around!'
      },
      {
        heading: 'Selection: Decision Forks (`If / Else`)',
        detail: '**Selection** lets software choose different branches instead of blindly marching down one fixed track: `IF condition TRUE THEN run Action A ELSE run Action B`. Conditions evaluate strictly to **Boolean** True or False (`timer == 0?`, `score >= 100?`, `touching wall?`).',
        example: 'Compare checking TWO sequential `IF` blocks vs nested `IF / ELSE`: when `IF ... ELSE` picks the first match, the `ELSE` branch stays safely skipped!'
      },
      {
        heading: 'Combining Sequence + Loops + Selection + Variables',
        detail: 'Interactive apps tie all four pillars seamlessly: initialise variables BEFORE entering a loop, loop continuously checking inputs/collisions (`Forever { IF ... }`), update variables carefully (add cool-down pauses so 1 touch doesn’t add +60 points instantly!), and trigger end-state outputs when thresholds hit zero.',
        example: 'Adding `wait until NOT touching coin` prevents 1 coin touch from triggering +1 score 30 frames in a row!'
      }
    ],
    didYouKnow: [
      'Boolean logic (`TRUE` / `FALSE` conditions powering every `IF` branch across modern computers!) is named after 19th-century British mathematician George Boole from Lincoln!',
      'Notice even the app you are using right now uses an `IF / ELSE` condition (`correct === true`) to display green feedback or orange hints!'
    ],
    myths: [
      {
        myth: 'Variables hold ALL past scores stacked inside like a history notebook.',
        truth: 'A scalar variable stores ONLY the single latest value—assigning `x = 5` overwrites whatever number sat inside `x` beforehand!'
      },
      {
        myth: 'In `IF lives < 1 THEN ... ELSE ...`, BOTH branches run one right after another.',
        truth: 'An `IF / ELSE` branch runs STRICTLY ONE mutually exclusive path depending on whether the condition is True or False!'
      }
    ],
    miniCheck: {
      question: 'Trace carefully: `points = 10`, `bonus = 5`. Next lines run:\n1. `IF points > 8 THEN set points = points + bonus ELSE set points = 0`\nWhat number ends up stored inside `points`?',
      options: ['0', '15', '5'],
      correctIndex: 1,
      explanation: 'Since 10 > 8 is TRUE, ONLY the THEN branch executes: `10 + 5 = 15`!'
    },
    glossary: [
      { term: 'Variable', meaning: 'Named temporary container in computer memory storing a value that can change during execution.', example: '`lives = 3` decreases to `2` after a collision.' },
      { term: 'Selection', meaning: 'Branching decision (`IF / THEN / ELSE`) deciding which instructions execute based on a condition test.', example: 'Only play victory chime IF `score >= 10`.' },
      { term: 'Initialise', meaning: 'Assigning starting values to variables safely before a program loop begins.', example: '`set timer = 30; set score = 0` at start.' },
      { term: 'Boolean', meaning: 'Logical expression evaluating strictly to either TRUE or FALSE.', example: '`age >= 10` is TRUE when `age = 11`.' }
    ],
    paragraphs: [
      'Variables act like named memory containers holding one changeable value at a time—always requiring clean starting initialisation (`set score = 0`) before games begin.',
      'Selection (`IF condition THEN ... ELSE ...`) evaluates a Boolean True/False check to decide cleanly which single path of code executes while skipping the alternative.',
      'When conditions must watch continuously throughout gameplay—such as collecting coins or dodging spikes—the `IF` test must sit inside a loop rather than checking only once at millisecond zero.',
      'Tricky frame-rate bugs occur if collisions fire repeatedly 60 times a second or if variables aren’t reset properly between rounds—solved by crisp logical tracing and state guards.'
    ],
    keyWords: ['variable', 'selection', 'Boolean', 'initialise', 'If/Else'],
    questions: [
      {
        id: 'y6_sv_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'In programming, what does a VARIABLE (`lives`, `timer`, `score`) act like?',
        payload: {
          options: [
            { id: 'A', label: 'An unchangeable picture hanging outdoors' },
            { id: 'B', label: 'A glass hardware keyboard' },
            { id: 'C', label: 'A permanent Wi-Fi switch on classroom walls' },
            { id: 'D', label: 'A named container inside memory storing a single value that can update while the program runs' }
          ],
          answer: 'D'
        },
        hints: ['Check Point 1 and the Selection SVG top box!', 'Notice its root word *vary* (capable of changing!).', 'Variables store values like numbers or text in named boxes!'],
        explanation: 'Named variables store dynamic runtime values cleanly.'
      },
      {
        id: 'y6_sv_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single computing term in point 2 describing branching `IF ... THEN ... ELSE` decisions.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['selection'] },
        hints: ['Check the very first word of Point 2.', 'Computers *select* one road based on a condition!', '"Selection" powers choices in apps and games!'],
        explanation: 'Sequence, Repetition, and Selection form the three foundational coding control structures.'
      },
      {
        id: 'y6_sv_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Name the step of resetting `score = 0` and `lives = 3` cleanly right at the start of a game:',
        payload: {
          sentenceParts: ['Giving starting default values to variables right as a program launches is called ', '.'],
          options: ['initialisation (initialise)', 'binary compilation', 'phishing prevention', 'packet routing'],
          answer: 'initialisation (initialise)'
        },
        hints: ['Check Point 1 and Glossary!', 'Initial = at the beginning!', 'Initialising prevents stale leftover scores lingering across rounds!'],
        explanation: 'Initialising establishes clean starting states before loops run.'
      },
      {
        id: 'y6_sv_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Trace cleanly: `x = 4`, then `x = x + 6`, then `x = x * 2`. What final number sits in `x`?',
        payload: { options: [{ id: 'A', label: '10' }, { id: 'B', label: '20' }, { id: 'C', label: '16' }, { id: 'D', label: '12' }], answer: 'B' },
        hints: ['Walk step-by-step overwriting `x`!', 'After line 1: `4`. After line 2: `4 + 6 = 10`. After line 3: `10 * 2 = ?`.', 'Final value inside `x` is 20!'],
        explanation: 'Sequential assignment replaces old values step by step (`4 -> 10 -> 20`).'
      },
      {
        id: 'y6_sv_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Look at this quiz grader using `IF score > 8 THEN say "Gold" ELSE IF score > 5 THEN say "Silver" ELSE say "Keep Trying"`.\nNotice a student scores EXACTLY `8`. Which message appears?',
        payload: {
          options: [
            { id: 'A', label: '"Keep Trying"' },
            { id: 'B', label: '"Gold" — because 8 equals 8' },
            { id: 'C', label: '"Silver" — because `8 > 8` is FALSE (`>` is strictly greater than!), whereas `8 > 5` is TRUE!' },
            { id: 'D', label: 'Both "Gold" and "Silver" together' }
          ],
          answer: 'C'
        },
        hints: ['WATCH STRICT `>` vs `>=`!! Is `8 > 8` True or False?!', '`8 > 8` is FALSE! Only `>= 8` includes 8 itself!', 'So execution falls smoothly into `ELSE IF 8 > 5` -> "Silver"!'],
        explanation: 'Boundary off-by-one distinctions (`>` vs `>=`) sit at the heart of careful Year 6 debugging!'
      },
      {
        id: 'y6_sv_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Why does a smart central-heating thermostat use continuous `IF roomTemp < targetTemp THEN turn boiler ON ELSE turn boiler OFF` inside an infinite monitoring loop rather than simply checking once at breakfast?',
        payload: {
          options: [
            { id: 'A', label: 'Rooms lose heat whenever doors open or dusk cools outdoors, so looping keeps re-measuring and holding steady comfort automatically' },
            { id: 'B', label: 'Because an initial single `IF` always remembers room temperature permanently without needing re-checks' },
            { id: 'C', label: 'Because `ELSE` branches reverse heating circuits manually every hour by default' },
            { id: 'D', label: 'Because temperature variables can only update when a user taps Reset on the wall screen' }
          ],
          answer: 'A'
        },
        hints: ['Compare Point 3 (checking continuously inside a loop) with one-shot checks!', 'Closed-loop feedback sensors continuously measure and react cleanly!', 'Real-world smart hardware pairs sensors + loop + If/Else selection!'],
        explanation: 'Continuous sensor loops maintain balanced environmental targets automatically.'
      },
      {
        id: 'y6_sv_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Debug a classic Scratch coin-collector game bug: touching 1 single gold coin shoots `score` from `0` up to `45` in half a second!',
        payload: {
          sentenceParts: ['Adding `hide` or `wait until NOT touching coin` after adding +1 score fixes the bug because otherwise ', '.'],
          options: [
            'the `Forever` loop adds +1 on every single screen frame while sprite edges stay overlapping',
            'Scratch variables double randomly every Wednesday',
            'the screen keyboard triggers coin multiplication',
            'computers prefer high uneven scores'
          ],
          answer: 'the `Forever` loop adds +1 on every single screen frame while sprite edges stay overlapping'
        },
        hints: ['Check Point 4 carefully!', 'Remember loops flash ~30–60 ticks every second! Even a brief 0.7 s brush overlaps for 40 ticks!', 'Hiding the collected coin immediately ensures strictly +1 per pickup!'],
        explanation: 'Frame-rate ticks repeat overlap checks unless state flags or `hide` consume the pickup once.'
      },
      {
        id: 'y6_sv_q08', tier: 3, interactionMode: 'mcq',
        promptText: 'A pupil writes:\n`a = 10; b = 20`\n`a = b`\n`b = a`\ntrying to SWAP `a` and `b`. Instead BOTH `a` and `b` end up holding `20`! Why did the swap fail?',
        payload: {
          options: [
            { id: 'A', label: 'Because equals signs mean comparison rather than assignment here' },
            { id: 'B', label: 'Because `b` refuses holding integers smaller than 15' },
            { id: 'C', label: '`a = b` immediately overwrote `a`’s original `10` with `20`, erasing `10` before `b` could grab it—you need a 3rd `temp` variable to save `10` safely first!' },
            { id: 'D', label: 'Because swapping needs Wi-Fi switches' }
          ],
          answer: 'C'
        },
        hints: ['Remember Myth #1: variables keep ONLY ONE value—writing `a = 20` deletes `10` forever!', 'Picture pouring red water in Cup A and blue water in Cup B: you need an empty Cup C (`temp = a`) to swap cleanly!', 'Using `temp = a; a = b; b = temp` swaps cleanly!'],
        explanation: 'Destructive assignment loses old values unless preserved temporarily inside a holding variable.'
      },
      {
        id: 'y6_sv_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Examine these two independent `IF` blocks vs an `IF / ELSE` chain:\nCode A: `IF score >= 50 { score = 0 } ; IF score < 10 { say "Beginner!" }`\nWhen `score` starts at `60` and runs Code A, why does it bizarrely announce `"Beginner!"` right after hitting `60`?!',
        payload: {
          options: [
            { id: 'A', label: 'Because `say` commands always run BEFORE loops start' },
            { id: 'B', label: 'Because `60 < 10` evaluates True in binary maths' },
            { id: 'C', label: 'Because strings erase numbers automatically' },
            { id: 'D', label: 'Line 1’s true `IF` wiped `score` down to `0`; then Line 2 ran unconditionally afterward and saw `0 < 10` TRUE! An `IF ... ELSE` skips Line 2 cleanly' }
          ],
          answer: 'D'
        },
        hints: ['Trace `score` carefully line by line when starting at 60!!', 'Line 1 sees `60 >= 50` (TRUE!), resets `score = 0`! THEN Line 2 evaluates `score < 10` -> sees `0 < 10` (TRUE!!)!', '`ELSE` guarantees mutually exclusive branches never step on each other!'],
        explanation: 'Sequential unlinked `IF` tests re-evaluate mutations made by earlier statements; `IF / ELSE` avoids cascading collisions.'
      },
      {
        id: 'y6_sv_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Look at a countdown timer script:\n`timer = 10`\n`Repeat until timer == 0 { wait 1 sec; change timer by -1 }`\nNotice someone changes `wait 1 sec` accidentally into `timer = 10; wait 1 sec; change timer by -1` INSIDE the loop! What happens?',
        payload: {
          options: [
            { id: 'A', label: 'The timer finishes twice as fast at 5 seconds' },
            { id: 'B', label: '`timer` resets back to `10 -> 9` forever endlessly, never reaching `0` (infinite loop trap!)' },
            { id: 'C', label: 'The game ends instantly in 0 seconds' },
            { id: 'D', label: '`Repeat until` automatically fixes initialisations' }
          ],
          answer: 'B'
        },
        hints: ['Walk through Cycle 1, Cycle 2, Cycle 3!', 'Resetting `timer = 10` EVERY pass prevents `timer` ever marching below 9!', 'Always check loop exit conditions actually move closer toward terminating!'],
        explanation: 'Re-initialising a loop guard variable inside its own body creates an accidental non-terminating infinite loop.'
      },
      {
        id: 'y6_sv_q11', tier: 2, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single computing word in point 2 naming data tests that always evaluate strictly to True or False.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['boolean'] },
        hints: ['Check the middle of Point 2 carefully.', 'Named after English logician George Boole!', '"Boolean" comparisons drive every conditional selection branch.'],
        explanation: 'Boolean expressions yield exact binary True/False truth values.'
      },
      {
        id: 'y6_sv_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'In Year 6 coding, why do meaningful clear variable names (`playerHealth` and `secondsLeft`) beat lazy cryptic names (`x`, `y`, `var1`)?',
        payload: {
          options: [
            { id: 'A', label: 'Descriptive names make code self-explanatory for yourself or teammates returning weeks later to extend or debug cleanly' },
            { id: 'B', label: 'Because CPUs run long variable names strictly faster electrically' },
            { id: 'C', label: 'Because single-letter names only store negative numbers in block code' },
            { id: 'D', label: 'Because shorter variable names cannot be reused across If / Else branches' }
          ],
          answer: 'A'
        },
        hints: ['Read `IF lives < 1` vs `IF d < 1` aloud!', 'Machines don’t care about spelling—HUMAN clarity and fewer maintenance bugs are why naming matters!', 'Readable code prevents tragic mix-ups!'],
        explanation: 'Intent-revealing identifiers dramatically cut logic bugs and improve collaborative software engineering.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Y6 Logical Reasoning, Polygon Geometry & Systematic Debugging
  // =========================================================================
  {
    id: 'comp_unit_y6_debugging_logic',
    yearGroup: 'year6',
    topicId: 'comp_y6_debugging_logic',
    objectiveId: 'computing.year6.debugging_logic',
    domain: 'Computer Science',
    diagramKind: 'debug_trace',
    genre: 'KS2 Computing · Reasoning & Debugging',
    title: 'Logical Reasoning, Polygon Geometry & Systematic Debugging',
    hook: 'Real Year 6 computer scientists don’t mash random blocks hoping glitches vanish—they trace variables line by line on paper like detectives, use 360° exterior turn geometry for sharp shapes, and crush hidden race & boundary bugs on the very first read!',
    takeaways: [
      'Dry-run tricky scripts with a **trace table** tracking variables cleanly before pressing Run',
      'Apply **`Sides × Exterior Turn = 360°`** cleanly without falling for interior-angle traps',
      'Prevent classic game traps: initialisation misses, `==` boundary skips, and ordered `If / Else` logic'
    ],
    deepDive: [
      {
        heading: 'Dry-Run Trace Tables & Logical Reasoning',
        detail: '**Logical reasoning** lets you predict EXACT outputs on paper before running code! A **trace table** creates columns for each variable (`score`, `lives`, `x`) and records new values row by row line-by-line—revealing instantaneously when a loop exits early or overwrites `score` accidentally.',
        example: 'See the Debug Trace SVG: stepping through row by row exposes bugs instantly cleanly!'
      },
      {
        heading: 'Polygon Geometry (`Sides × Exterior Turn = 360°`) & Nested Patterns',
        detail: 'Sprites trace polygons by turning through **EXTERIOR angles** totalling one full `360°` turn around a loop: squares turn `90°`, **equilateral triangles turn `120°` (`360° ÷ 3`, NOT interior `60°`!)**, pentagons turn `72°`, and hexagons turn `60°`! Nesting shapes inside outer rotations (`Repeat 12 [ Draw Hexagon, Turn 30° ]`) spins intricate mandala geometry cleanly.',
        example: 'Trap! Turning `60°` three times leaves your sprite facing completely off track halfway round a triangle!'
      },
      {
        heading: 'Boundary Equality, Initialisation & Ordered Selection Bugs',
        detail: 'Subtle Y6 logic traps hit three places: 1) Forgetting **initialisation** (`Pen Down`, `set score = 0`, `Go to x:0 y:0`) before loops start; 2) Testing `IF score == 10` when bonus pickups add `+2` (`9 -> 11` leaps clean past `10`! Always prefer **`IF score >= 10`**); 3) Putting loose condition `>= 50` BEFORE `>= 90` inside `IF / ELSE`, swallowing `95` straight into `"Pass"`!',
        example: 'Always sort descending threshold ladders (`>= 90` first, `>= 50` second) and reset variables BEFORE loops!'
      }
    ],
    didYouKnow: [
      'Even NASA’s Mars Rover engineering teams draw dry-run state transition tables by hand to verify landing code before sending commands 200 million km across space!',
      'Margaret Hamilton’s team built Apollo 11 software with defensive priority rules that saved the 1969 Moon landing when unexpected radar interrupts overloaded memory!'
    ],
    myths: [
      {
        myth: 'Since an equilateral triangle’s corner inside equals 60°, your Scratch sprite should `Turn 60°`.',
        truth: 'Walk around an actual triangle on the floor: at each corner your body pivots sharply outside by **120°** (`180° - 60°`) so three turns equal 360°!'
      },
      {
        myth: 'Repeating copied enemy scripts across 5 sprites doesn’t hurt anything.',
        truth: 'Duplicate scripts breed hidden inconsistent bugs—refactor shared patterns into ONE custom procedure or reusable block!'
      }
    ],
    miniCheck: {
      question: 'Look at this grading chain when a pupil achieves `95`: `IF score >= 50 THEN say "Pass" ELSE IF score >= 90 THEN say "Distinction!"`. What gets spoken?!',
      options: [
        '"Pass" — because 95 >= 50 evaluates TRUE FIRST and exits the Else-If chain before ever checking 90!',
        '"Distinction!" automatically because 95 is closest to 100.',
        'Both messages print backwards together.'
      ],
      correctIndex: 0,
      explanation: 'Strict descending check order (`>= 90` BEFORE `>= 50`) prevents lower bounds swallowing top scores!'
    },
    glossary: [
      { term: 'Trace Table', meaning: 'Step-by-step grid recording variable values after every line executes dry on paper.', example: 'Cols: Step | lives | score -> tracks mutations cleanly.' },
      { term: 'Exterior Turn Angle', meaning: 'Angle rotated outward on each polygon vertex (`360° ÷ sides`).', example: 'Triangle exterior turn = `360° ÷ 3 = 120°`.' },
      { term: 'Initialisation Bug', meaning: 'Forgetting to reset variables, visibility, pen, or start positions prior to entering game loops.', example: 'Forgetting `Pen Down` before loop skips edge #1!' },
      { term: 'Boundary Error', meaning: 'Fragile `==` equality checks or misordered `< / >=` thresholds failing edge inputs.', example: 'Using `>= 10` instead of fragile `== 10`.' }
    ],
    paragraphs: [
      'Logical reasoning means stepping through code dry on paper with a trace table—tracking each variable and position line by line—to predict exact bugs before even touching Run.',
      'When programming regular polygons in Scratch or Logo, the exterior turn angle multiplies with sides to complete one 360° spin (Sides × Exterior Turn = 360°), so triangles turn 120° rather than interior 60°.',
      'Every clean program needs proper initialisation before loops start—resetting scores to zero, positioning sprites cleanly, and calling Pen Down outside repeat loops.',
      'Comparing exact equality (= 10) inside games causes missed triggers when variables skip straight from 9 to 11; defensive inequalities (>= 10) and ordered If / Else chains keep complex logic airtight.'
    ],
    keyWords: ['trace table', 'exterior turn', 'initialisation', '360°', 'refactoring'],
    questions: [
      {
        id: 'y6_db_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which loop script draws a closed **equilateral triangle** cleanly returning your sprite back to start?',
        payload: {
          options: [
            { id: 'A', label: '`Repeat 3 [Move 80, Turn Right 120°]`' },
            { id: 'B', label: '`Repeat 3 [Move 80, Turn Right 60°]`' },
            { id: 'C', label: '`Repeat 4 [Move 80, Turn Right 90°]`' },
            { id: 'D', label: '`Repeat 3 [Turn Right 360°]`' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2: Sides × Exterior Turn = 360°!', 'Interior angle = 60°, YET how far must the sprite pivot OUTSIDE along its straight path?!', '360° ÷ 3 = 120° exterior turn!'],
        explanation: 'Turtle geometry uses exterior turns (`180° - 60° = 120°`) summing to 360°.'
      },
      {
        id: 'y6_db_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 1 naming the structured paper grid programmers fill in to track variables line by line.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['trace table'] },
        hints: ['Look closely near the middle of Point 1.', 'Helps programmers "trace" variables across a dry-run...', '"trace table" tracks values row by row cleanly!'],
        explanation: 'Trace tables externalise program state chronologically so hidden bugs pop out clearly.'
      },
      {
        id: 'y6_db_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Identify the clean rule keeping Round 2 starts reliable across games and turtle drawings:',
        payload: {
          sentenceParts: ['Setting starting positions, resetting `score = 0`, and snapping `Pen Down` cleanly ', ' prevents leftover Round 1 ink or scores ruining Round 2.'],
          options: ['before loops start', 'randomly inside Forever jaws', 'strictly after Game Over', 'only inside comments'],
          answer: 'before loops start'
        },
        hints: ['Check Point 3 carefully!', 'When must initialisation (`set score = 0`, `Pen Down`) execute?', 'Cleanly BEFORE entering game or drawing loops!'],
        explanation: 'Pre-loop initialisation ensures deterministic fresh behaviour on every run.'
      },
      {
        id: 'y6_db_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Dry-run this mini trace carefully:\n`lives = 5`\n`Repeat 3 [ change lives by -1 ]`\n`Say lives`\nWhat number appears at `Say lives`?',
        payload: {
          options: [
            { id: 'A', label: '3' },
            { id: 'B', label: '4' },
            { id: 'C', label: '2' },
            { id: 'D', label: '8' }
          ],
          answer: 'C'
        },
        hints: ['Start row: `lives = 5`. Subtract 1 across 3 clean loop steps!', '5 -> 4 -> 3 -> ?', 'After 3 decreases, `lives = 2`!'],
        explanation: 'Trace step-by-step: 5 - 1(1) = 4, -1(2) = 3, -1(3) = 2.'
      },
      {
        id: 'y6_db_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Priya wants to code a regular **pentagon (5 equal sides)**. Using `Sides × Exterior Turn = 360°`, what exterior turn angle completes all 5 sides cleanly?',
        payload: {
          options: [
            { id: 'A', label: '108°' },
            { id: 'B', label: '72° (360° ÷ 5)' },
            { id: 'C', label: '60° (draws a hexagon instead)' },
            { id: 'D', label: '90° (draws a square corner)' }
          ],
          answer: 'B'
        },
        hints: ['Compute `360° ÷ 5` cleanly!', 'Notice 108° is the INTERIOR angle inside the pentagon—turning 108° over-turns!', '360 ÷ 5 = 72°!'],
        explanation: 'Dividing full rotation `360°` by 5 sides yields `72°` exterior turn per corner.'
      },
      {
        id: 'y6_db_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Spot the subtle initialisation bug in a 5-point star script (`Pen Up` ran right beforehand!):\n`Repeat 5 [ Move 60 -> Pen Down -> Turn Right 144° ]`.\nWhy do ONLY 4 of the 5 star points appear inked on screen?',
        payload: {
          options: [
            { id: 'A', label: 'Because Pen Down toggles ink off again on even passes' },
            { id: 'B', label: 'Because stars always use 6 points in Scratch' },
            { id: 'C', label: 'Because `144° × 5` fails to equal 720°' },
            { id: 'D', label: 'On cycle 1, `Move 60` ran BEFORE `Pen Down`, gliding invisibly across the first edge without ink!' }
          ],
          answer: 'D'
        },
        hints: ['Walk Iteration #1 slowly with `Pen` initially UP!', 'Step 1: `Move 60` (pen STILL UP!! blank space!). Step 2: `Pen Down`!', 'Dragging `Pen Down` OUTSIDE directly above `Repeat 5` inks edge #1 cleanly!'],
        explanation: 'Putting state setup inside loop bodies after movement causes a classic cycle-1 missed draw.'
      },
      {
        id: 'y6_db_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Prevent boundary equality skips (`9 -> 11`) cleanly:',
        payload: {
          sentenceParts: ['If bonus powerups jump `score` by +2 from 9 straight to 11, using `IF score == 10 THEN Unlock Boss` skips cleanly past 10—writing ', ' catches every win!'],
          options: ['IF score >= 10 THEN Unlock Boss', 'IF score == 0 THEN Unlock Boss', 'IF score < 1 THEN Unlock Boss', 'Repeat 10 forever'],
          answer: 'IF score >= 10 THEN Unlock Boss'
        },
        hints: ['Check Point 4 cleanly!', 'Does 11 satisfy `== 10`? False! Does 11 satisfy `>= 10`?', 'Inequalities (`>=`) defend against multi-point step jumps!'],
        explanation: 'Defensive inequality checks (`>=` or `<=`) eliminate exact-step overshoot bugs.'
      },
      {
        id: 'y6_db_q08', tier: 3, interactionMode: 'mcq',
        promptText: 'Trace this **nested polygon** script:\n`Repeat 10 { Repeat 4 [Move 40, Turn 90°]; Turn 36° }`.\nWhat geometric pattern fills the stage?',
        payload: {
          options: [
            { id: 'A', label: 'Ten triangles stacked vertically' },
            { id: 'B', label: 'One straight diagonal line disappearing off stage' },
            { id: 'C', label: 'Fourteen disjoint dots' },
            { id: 'D', label: 'A symmetrical crystal mandala built from 10 squares each rotated cleanly 36° (total outer spin 360°)' }
          ],
          answer: 'D'
        },
        hints: ['Inner loop draws ONE crisp square (`4 × 90°`); then outer loop pivots `36°` ten times (`10 × 36° = 360°`)!', 'Every cycle adds a rotated square cleanly round the centre!', '10 rotated squares form radial spirograph artwork!'],
        explanation: 'Combining inner polygon loops with outer rotational increments generates radial geometric symmetry.'
      },
      {
        id: 'y6_db_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Check this buggy badge awarder when a high scorer reaches `95`:\n`IF score >= 50 THEN badge = "Bronze"`\n`ELSE IF score >= 80 THEN badge = "Silver"`\n`ELSE IF score >= 90 THEN badge = "Gold"`\nOops—`95` leaves with **Bronze**! Why and how do you fix it?',
        payload: {
          options: [
            { id: 'A', label: '`95 >= 50` tested true FIRST and exited the `ELSE` ladder immediately—order strictest highest checks FIRST (`>= 90` -> `>= 80` -> `>= 50`)!' },
            { id: 'B', label: 'Because Gold badges don’t work with numbers above 90' },
            { id: 'C', label: 'Because computers run lines randomly bottom to top' },
            { id: 'D', label: 'Delete ELSE completely and keep Bronze last only' }
          ],
          answer: 'A'
        },
        hints: ['Check Mini Check and Deep Dive 3!', 'In an `IF / ELSE IF` ladder, execution picks the VERY FIRST branch testing True and skips the rest!', 'Put narrowest highest threshold (`>= 90`) right at the top!'],
        explanation: 'Mutually exclusive threshold ladders must evaluate strictest intervals before broader overlaps.'
      },
      {
        id: 'y6_db_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Spot the subtle **infinite loop trap** in this timer script:\n`timer = 10`\n`Repeat until timer == 0 { timer = 10; wait 1s; change timer by -1 }`\nWhy will `"Time Up!"` below the loop NEVER execute?',
        payload: {
          options: [
            { id: 'A', label: 'Because subtracting 1 from 10 turns positive' },
            { id: 'B', label: 'Because Scratch refuses counting down from 10' },
            { id: 'C', label: 'Initialising `timer = 10` accidentally INSIDE the loop wipes progress every tick (`10 -> 9 -> 10`), never reaching 0!' },
            { id: 'D', label: 'Because loops require Green Flag colours' }
          ],
          answer: 'C'
        },
        hints: ['Trace `timer` inside cycle 1, then cycle 2!', 'Line 1 INSIDE loop immediately forces `timer` straight back to `10` over and over!', 'Initialisation (`timer = 10`) belongs ONCE strictly BEFORE entering loops!'],
        explanation: 'Re-initialising loop progress variables inside the body creates non-terminating loops.'
      },
      {
        id: 'y6_db_q11', tier: 2, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word geometric phrase in point 2 describing the outside corner turn satisfying `Sides × Exterior Turn = 360°`.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['exterior turn'] },
        hints: ['Check the middle of Point 2 carefully.', 'Not the inside interior angle—the outside...', '"exterior turn" sums to 360° around closed loops!'],
        explanation: 'Closed polygon paths rotate a cumulative 360° across exterior vertex turns.'
      },
      {
        id: 'y6_db_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Look at a space-invaders script where **Red, Green, and Blue Enemy Aliens** ALL copy-paste identical 12-block edge-bounce routines cleanly. When you change screen edge margin from `20` to `35`, Red gets updated while programmers forget Green & Blue—breaking gameplay! Which clean engineering habit prevents this?',
        payload: {
          options: [
            { id: 'A', label: 'Copy-pasting the same bugs into 12 more sprites' },
            { id: 'B', label: '**Refactoring / Abstraction**: wrap shared bounce logic into ONE reusable custom block (`My Blocks -> Bounce Edge`) so fixing one spot fixes all enemies cleanly!' },
            { id: 'C', label: 'Turning off alien colours so nobody sees bugs' },
            { id: 'D', label: 'Deleting variables cleanly across every level' }
          ],
          answer: 'B'
        },
        hints: ['Remember DRY ("Don’t Repeat Yourself"): group repeated steps into one shared procedure!', 'One custom reusable helper block (`My Blocks -> Bounce Edge`) acts like a single control centre—fix once, fix everywhere!', 'Clean modular procedures beat tangled copy-paste bugs!'],
        explanation: 'Extracting shared procedures eliminates duplicate-logic drift and eases debugging.'
      }
    ]
  },

  // =========================================================================
  // UNIT 4 — Y6 Internet Packets & Search Engine Ranking
  // =========================================================================
  {
    id: 'comp_unit_y6_internet_search',
    yearGroup: 'year6',
    topicId: 'comp_y6_internet_search',
    objectiveId: 'computing.year6.internet_search',
    domain: 'Information Technology',
    diagramKind: 'internet_packets',
    genre: 'KS2 Computing · Networks & Web',
    title: 'Internet Packet Switching, WWW & How Search Engines Rank Results',
    hook: 'Type one query and half a billion pages answer in 0.3 seconds—flying into your browser chopped cleanly into tiny numbered envelopes bouncing across undersea glass cables and glowing routers!',
    takeaways: [
      'Explain the vital difference between the global Internet vs the World Wide Web',
      'Follow how routers re-route numbered Data Packets reliably past damaged lines',
      'Understand web crawler indexes, PageRank authority links & paid "Sponsored" search results'
    ],
    deepDive: [
      {
        heading: 'The Internet vs the World Wide Web (WWW)',
        detail: 'Tim Berners-Lee invented the **World Wide Web** in 1989—an open information system of linked hypertext pages (`HTTP/HTTPS`, HTML, browsers). Crucially, the **Internet** is the underlying worldwide hardware mesh of switches, satellites, 4G/5G masts, and deep undersea fibre-optic cables! Other services—like email, video calls, and online gaming—also ride across the Internet separately from the Web.',
        example: 'Analogy: Physical railway tracks and bridges = the Internet; passenger trains carrying web webpages = World Wide Web!'
      },
      {
        heading: 'IP Addresses, DNS & Packet Switching',
        detail: 'Every online server has a unique numeric **IP address** (while **DNS** phonebooks turn memorable domain names like `bbc.co.uk` into IP numbers cleanly!). Large files split into numbered **data packets** stamped with `Sender IP`, `Destination IP`, and `Part 2 of 10`! Routers steer individual packets along fastest unblocked links before your tablet seamlessly glues them back in order.',
        example: 'Look at the Packets SVG: Packet 2 travels around a congested wire differently yet arrives intact!'
      },
      {
        heading: 'How Search Engines Crawl, Index & Rank Results',
        detail: 'Search engines do NOT read the live internet every time you type! Automated **web crawler bots** constantly scan links ahead of time, building a giant searchable **Index** (like a giant library catalogue!). When you query keywords, ranking algorithms sort pages by keyword matches, mobile readability, security (`HTTPS`), AND trusted inward links—while marking paid ads prominently at the top as **"Sponsored"**!',
        example: 'Notice scrolling slightly past top "Sponsored" ads often reveals unbiased encyclopaedia or museum pages underneath!'
      }
    ],
    didYouKnow: [
      'Over 95% of intercontinental internet data (including video calls from London to Australia!) flashes via glowing laser pulses inside deep-ocean fibre-optic glass cables—NOT slow sky satellites!',
      'Sir Tim Berners-Lee gave the World Wide Web protocol away royalty-free in 1993 instead of patenting it—allowing anyone globally to build free sites!'
    ],
    myths: [
      {
        myth: 'The top #1 link on a Search Engine results page is ALWAYS the absolute truest, safest, most neutral answer.',
        truth: 'Paid companies buy top **"Sponsored"** slots, and misleading tricks try boosting rankings—always check reliable authors!'
      },
      {
        myth: 'If an entire movie flies across the internet in ONE single massive unbroken file, it travels faster.',
        truth: 'If ONE single huge unbroken file hit a glitch, all 100% would clog or fail! Tiny packets let routers recover fast and share wires fairly among millions of people simultaneously!'
      }
    ],
    miniCheck: {
      question: 'Suppose a single digital photo chops into 4 Packets (`1/4, 2/4, 3/4, 4/4`) travelling from London to Edinburgh. Packet 3 detours slightly through Leeds and arrives AFTER Packet 4 (`1, 2, 4, 3`). What happens on your screen?',
      options: [
        'Your tablet catches fire immediately.',
        'The top edge of the photo swaps permanently below the bottom.',
        'Because packets carry exact sequence numbers (`3/4`), your computer cleanly re-sorts `1, 2, 3, 4` before rendering the unscrambled photo.'
      ],
      correctIndex: 2,
      explanation: 'Packet sequence tags guarantee reliable ordered assembly regardless of which physical cable paths packets took!'
    },
    glossary: [
      { term: 'Data Packet', meaning: 'Small standardised slice of digital file carrying source/target IP addresses and sequence tag for routing.', example: 'A video call streams thousands of tiny live packets smoothly.' },
      { term: 'Router', meaning: 'Smart network crossroads machine reading packet IP destinations and picking optimal forward paths.', example: 'Home Wi-Fi routers link tablets onto broadband fibre.' },
      { term: 'Web Crawler / Index', meaning: 'Automated bot cataloguing pages ahead of searches so keywords match in milliseconds.', example: 'Crawlers follow hyperlinks like book references.' },
      { term: 'HTTPS', meaning: 'Encrypted secure web protocol locking browsing privacy with a padlock icon against eavesdropping.', example: 'Never type passwords onto plain unencrypted sites!' }
    ],
    paragraphs: [
      'The Internet is the global physical hardware mesh of fibre cables, wireless masts, switches, and routers; the World Wide Web (invented by Tim Berners-Lee) is the web-page service travelling atop it alongside email and online games.',
      'To stay fast and resilient, files split into numbered data packets stamped with destination IP addresses; routers pass packets dynamically around jams and receiving devices reassemble them cleanly in sequence.',
      'Search engines dispatch automated web crawler bots to catalogue linked pages into massive Indexes long before anyone types a search query.',
      'Result ranking weighs keyword relevance, page structure, and respected incoming links—though advertisers also buy top Sponsored slots, requiring sharp checking before trusting links.'
    ],
    keyWords: ['World Wide Web', 'data packets', 'router', 'web crawler', 'index', 'Sponsored'],
    questions: [
      {
        id: 'y6_is_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Who invented the World Wide Web hypertext system (HTML, URLs, HTTP) in 1989 and shared it freely for global collaboration?',
        payload: { options: [{ id: 'A', label: 'Emperor Hadrian' }, { id: 'B', label: 'Sir Tim Berners-Lee' }, { id: 'C', label: 'William Harvey' }, { id: 'D', label: 'Alfred the Great' }], answer: 'B' },
        hints: ['Check Deep Dive 1 and Did You Know!', 'A British computer scientist working at CERN in 1989!', 'Sir Tim Berners-Lee created the WWW!'],
        explanation: 'Tim Berners-Lee unified hypertext, URLs, and HTTP openly in 1989–1993.'
      },
      {
        id: 'y6_is_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 4 identifying top search engine adverts paid for by companies rather than earned naturally.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['sponsored', 'sponsored slots'] },
        hints: ['Read the second half of Point 4 carefully.', 'Search pages display this badge quietly next to paid top links.', '"Sponsored" shows paid advertising placement rather than neutral authority!'],
        explanation: 'Recognising Sponsored/Ad tags helps students evaluate unbiased sources below adverts.'
      },
      {
        id: 'y6_is_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Explain how routers prevent huge files from jamming network wires:',
        payload: {
          sentenceParts: ['Big images and videos travel across the Internet chopped smoothly into small numbered ', ' reassembled at the destination.'],
          options: ['data packets', 'granite blocks', 'infinite loops', 'Boolean variables'],
          answer: 'data packets'
        },
        hints: ['Check Point 2 and the Packets SVG!', 'Think of sending a 10-page comic inside 10 neat numbered postcards!', 'Data packets carry addresses and sequence order!'],
        explanation: 'Packet switching splits data cleanly so routers multiplex traffic reliably.'
      },
      {
        id: 'y6_is_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'What is a **web crawler** bot doing inside a search engine company’s data centres BEFORE you ever open a browser?',
        payload: {
          options: [
            { id: 'A', label: 'Drawing circuit symbols automatically' },
            { id: 'B', label: 'Physically sweeping cobwebs off broadband routers' },
            { id: 'C', label: 'Reading personal private homework journals offline' },
            { id: 'D', label: 'Following hyperlinks endlessly across public webpages to build and refresh the fast searchable Index' }
          ],
          answer: 'D'
        },
        hints: ['Check Point 3 carefully!', 'Can one search server read 2 billion pages fresh at the exact moment you press Enter? No—it queries its pre-built Index!', 'Crawlers scan and index keywords ahead of queries!'],
        explanation: 'Crawlers map public hyperlinks into massive inverted Indexes enabling sub-second results.'
      },
      {
        id: 'y6_is_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Suppose storm damage cuts a key router cable between Birmingham and London. Why does internet traffic usually STILL get through quickly rather than failing across the whole country?',
        payload: {
          options: [
            { id: 'A', label: 'Packets dynamically re-route across alternate healthy mesh paths through Manchester or Bristol routers until arriving intact' },
            { id: 'B', label: 'Because every webpage already lives cached inside home laptops before opening browsers' },
            { id: 'C', label: 'Because switches switch off packet sequence numbers until cables get welded' },
            { id: 'D', label: 'Because routers queue stalled packets cleanly for 24 hours without dropping any connections' }
          ],
          answer: 'A'
        },
        hints: ['Remember the word *mesh* in Point 1 & Point 2!', 'Notice in the Packets SVG: Pkt 1, 2, 3 don’t have to march along one single tunnel!', 'Redundant mesh paths route gracefully around damaged junctions!'],
        explanation: 'Redundant dynamic routing lets packets bypass failed junctions smoothly.'
      },
      {
        id: 'y6_is_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'When typing a search query to research *"Roman roads KS2"*, why does adding specific precise terms (`Roman cambered roads construction KS2 BBC`) find better pages than just typing `"roads"`?',
        payload: {
          options: [
            { id: 'A', label: 'Because search engines ignore every query shorter than 3 words' },
            { id: 'B', label: 'Because typing five words speeds up home router Wi-Fi electricity' },
            { id: 'C', label: 'Specific descriptive keywords narrow the search index match sharply away from millions of car traffic or road-repair advert hits' },
            { id: 'D', label: 'Because long searches disable web crawlers globally' }
          ],
          answer: 'C'
        },
        hints: ['How many irrelevant pages match the plain single word `"roads"` (motorways, maps, shops, tyres)?!', 'Targeted domain words isolate exact KS2 educational matches cleanly!', 'Effective search skills pick discriminating keywords!'],
        explanation: 'Targeted search terms boost precision inside vast keyword indexes.'
      },
      {
        id: 'y6_is_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Connect a domain name like `nhm.ac.uk` cleanly onto the computer’s numeric address (`157.140.x.x`):',
        payload: {
          sentenceParts: ['When you click a web link, the ', ' server translates human domain names into numeric IP addresses so routers know where to go.'],
          options: ['DNS (Domain Name System)', 'GPU pixel renderer', 'Scratch Repeat Loop', 'Fairtrade badge'],
          answer: 'DNS (Domain Name System)'
        },
        hints: ['Check Deep Dive 2 carefully!', 'Think of a contact phonebook matching your Aunt’s NAME -> her 11-digit PHONE NUMBER!', 'DNS acts as the internet’s instant phonebook!'],
        explanation: 'DNS maps readable domain names into routable numerical IP addresses.'
      },
      {
        id: 'y6_is_q08', tier: 3, interactionMode: 'mcq',
        promptText: 'Look carefully at a web browser bar: what does the padlock icon + `HTTPS://` at the front of an address guarantee (and what does it NOT guarantee)?',
        payload: {
          options: [
            { id: 'A', label: 'It guarantees your connection between tablet and server is encrypted privately in transit—yet even a scammer site can set up HTTPS, so always check WHO runs the domain!' },
            { id: 'B', label: 'It guarantees every statement written on the webpage is 100% honest scientific truth' },
            { id: 'C', label: 'It guarantees zero images use data packets' },
            { id: 'D', label: 'It guarantees the webpage has zero Sponsored ads' }
          ],
          answer: 'A'
        },
        hints: ['CRITICAL digital literacy distinction!! Encryption protects the *pipe* from snoops on coffee-shop Wi-Fi—NOT the *honesty* of the page owner!', 'Check the domain spelling too (`paypal.com` vs `paypa1-help.xyz`)!', 'Padlock = private encrypted pipe; trustworthy source check = checking real domain!'],
        explanation: 'HTTPS secures transport encryption against eavesdroppers but does not vouch for publisher honesty.'
      },
      {
        id: 'y6_is_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'How did early Google PageRank change search results compared with simple 1990s keyword-counting indexes that spammers tricked by pasting `"games free toys"` invisibly 500 times white-on-white at page bottoms?',
        payload: {
          options: [
            { id: 'A', label: 'It required web pages to print only white background words' },
            { id: 'B', label: 'It weighed how many reputable trusted independent websites linked IN to a page—not just how often a page repeated words on itself!' },
            { id: 'C', label: 'It let companies bid money solely for #1 organic encyclopaedia rank' },
            { id: 'D', label: 'It turned routers off every Tuesday afternoon' }
          ],
          answer: 'B'
        },
        hints: ['Compare repeating your own name 500 times loudly vs respected universities and museums pointing citations TO your site!', 'Trusted incoming citations measure reputation far better than keyword stuffing!', 'Link-authority signals defeated naive hidden-word spam.'],
        explanation: 'Inbound citation weighting values peer endorsement above manipulable self-repeated keywords.'
      },
      {
        id: 'y6_is_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'When a Year 6 class sends an email via their school mail app to a museum curator, which underlying infrastructure actually transports it across towns, and why doesn’t blocking web browsers stop email apps?',
        payload: {
          options: [
            { id: 'A', label: 'Because email travels solely through sound speakers' },
            { id: 'B', label: 'Because every email sits physically inside printer paper drawers' },
            { id: 'C', label: 'Because the World Wide Web carries the entire Internet inside laptops' },
            { id: 'D', label: 'Email uses dedicated mail protocols running directly across the underlying Internet network, independently of World Wide Web pages' }
          ],
          answer: 'D'
        },
        hints: ['Reinforce Point 1 cleanly: Internet = shared underlying road system; WWW (HTTP) AND Email (SMTP/IMAP) AND Voice Calls run as distinct services on top!', 'Disabling one web app leaves the underlying packet network functioning for other services!', 'Distinguishing infrastructure from applications deepens systems thinking!'],
        explanation: 'The Internet provides shared transport enabling distinct upper protocols—Web, Email, VoIP, and file transfer.'
      },
      {
        id: 'y6_is_q11', tier: 2, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 2 stating what every data packet carries to ensure routers send it to the right destination computer.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['ip addresses', 'destination ip addresses'] },
        hints: ['Read Point 2 closely.', 'Stands for Internet Protocol numeric label!', '"IP addresses" identify sender and target ends accurately.'],
        explanation: 'IP addresses serve as packet postal codes guiding routers toward destinations.'
      },
      {
        id: 'y6_is_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Notice web crawlers obey a gentle etiquette file (`robots.txt`) on websites asking bots NOT to index private admin pages or password login forms. Why shouldn’t web crawlers scan private bank accounts into public Search Indexes?',
        payload: {
          options: [
            { id: 'A', label: 'Because bank routers unplug cables before crawling' },
            { id: 'B', label: 'Because search engine servers cannot process numeric digits' },
            { id: 'C', label: 'Private login pages belong strictly to authorised individuals rather than public searches—respecting privacy boundaries protects people’s data' },
            { id: 'D', label: 'Because private pages lack IP addresses cleanly' }
          ],
          answer: 'C'
        },
        hints: ['Public web pages (`Wikipedia`, `BBC`) welcome indexing cleanly; private messages, doctors’ portals, and bank pages stay locked behind authentication!', 'Boundaries protect human privacy across shared public networks.', 'Crawlers respect access controls and privacy gates!'],
        explanation: 'Search indexing covers public accessible documents while authentication protects private records.'
      }
    ]
  },

  // =========================================================================
  // UNIT 5 — Y6 Digital Privacy, Phishing & Fact-Checking
  // =========================================================================
  {
    id: 'comp_unit_y6_citizenship',
    yearGroup: 'year6',
    topicId: 'comp_y6_citizenship',
    objectiveId: 'computing.year6.digital_literacy',
    domain: 'Digital Literacy',
    diagramKind: 'safety_shield',
    genre: 'KS2 Computing · Digital Literacy',
    title: 'Strong Privacy, Phishing Traps, Copyright & Reliable Sources',
    hook: 'An urgent popup flashes red across your screen: *"CONGRATULATIONS! Click NOW in 45 seconds before your account deletes—confirm your password!"* Calm digital citizens pause, spot the trick cleanly, and never get hooked!',
    takeaways: [
      'Design uncrackable 3-random-word passphrases + 2-Factor safety awareness',
      'Spot **phishing** traps, sketchy mis-spelled URLs & panic-urgency pressure',
      'Evaluate source accuracy, AI/photo edits & copyright permission respectfully'
    ],
    deepDive: [
      {
        heading: 'Passwords, Passphrases & Privacy Settings',
        detail: 'Crackers run dictionaries testing `Password123`, pets, and birthdays in milliseconds! NCSC UK cybersecurity advisers recommend combining **three unrelated random words** (`KettleMangoBicycle!`) into long easy-to-picture passphrases, keeping DIFFERENT passphrases across apps, keeping location sharing OFF by default, and enabling 2-Step verification with parents.',
        example: '`TigerPuddleLantern!` is easier for you to remember than `Tr9$q!` yet exponentially harder for software bots to crack!'
      },
      {
        heading: 'Spotting Phishing & Clickbait Traps',
        detail: '**Phishing** disguises fake emails, DMs, or popups pretending to be trusted banks, gaming shops, or headteachers—pushing **artificial panic/urgency** (`"Claim prize in 30 seconds!"` or `"Account banned click here!"`) toward dodgy lookalike domain spellings like `pay-pal-login-secure.co` instead of real official addresses!',
        example: 'Legitimate companies NEVER demand passwords urgently through random text links!'
      },
      {
        heading: 'Copyright, Creative Commons & Verifying Facts Online',
        detail: 'Copying a photographer’s wildlife picture or musician’s song off Google Images into your project without permission breaks **copyright** unless marked free/open-licensed (e.g. **Creative Commons** or public domain)—and wise digital researchers verify unbelievable claims across **2–3 reputable independent sources** while spotting manipulated deepfake clips!',
        example: 'Checking *who* wrote a webpage, *when* it updated, and *supporting evidence* separates trustworthy articles from hoaxes or ads!'
      }
    ],
    didYouKnow: [
      'Over 80% of real account break-ins succeed simply because people reuse the exact same weak password across multiple websites!',
      'Using *Creative Commons* search filters lets school projects reuse generous artists’ photos legally with a simple credit line (`Photo by ...`).'
    ],
    myths: [
      {
        myth: 'Any picture showing right on Google Images belongs cleanly to anyone for free without asking.',
        truth: 'Most photos remain protected copyright works by photographers—look for open/Creative Commons licences and credit creators respectfully!'
      },
      {
        myth: 'Lookalike messages greeting you politely with official logos MUST be genuine.',
        truth: 'Logos take scammers two seconds to copy-paste! Always verify the exact sender domain address and check independently through the official app rather than clicking message links.'
      }
    ],
    miniCheck: {
      question: 'Look closely at these two sender web links for an urgent parcel message. Which raises immediate **phishing** red flags?\n1. `royalmail.com/track`\n2. `r0yal-mail-parcel-urgent-fee.xyz/pay`',
      options: [
        'Link 1 (`royalmail.com`)',
        'Link 2 (`r0yal` uses zero `0`, extra weird hyphens, `.xyz`, and demands urgent fees!)',
        'Both are safe if an envelope image appears'
      ],
      correctIndex: 1,
      explanation: 'Typosquatting (`0` instead of `o`), extra panicked words, and weird unknown `.xyz` domain endings scream fake phishing!'
    },
    glossary: [
      { term: 'Passphrase', meaning: 'Strong memorable password chaining 3+ unrelated random words (`SocksCloudGuitar!`).', example: 'Unique passphrases keep accounts shielded even if one unrelated app leaks.' },
      { term: 'Phishing', meaning: 'Deceptive scam message pretending to be trusted organisations to trick victims into handing over logins, data, or payments.', example: 'Urgent fake "Account suspended" emails.' },
      { term: 'Copyright', meaning: 'Legal right protecting creators’ ownership of stories, artwork, photos, music, and code.', example: 'Ask permission or pick Creative Commons licensed images.' },
      { term: 'Two-Factor Auth (2FA)', meaning: 'Extra login lock combining what you know (password) plus a one-time phone/parent code.', example: 'Stops intruders even if they somehow guessed a password!' }
    ],
    paragraphs: [
      'Protect digital accounts using unique, lengthy 3-random-word passphrases rather than guessable birthdays or reused shortcuts—paired with privacy locks and parental 2-step approval.',
      'Phishing scams imitate real brands, games, or deliveries using fake urgency ("Act in 60 seconds!") and lookalike domains (`0` swapped for `o`) to steal logins or trick clicks.',
      'Just as writers cite books, digital citizens respect copyright: check usage licences (such as open Creative Commons) and credit original artists rather than taking copyrighted media blindly.',
      'Wise researchers verify online headlines by examining author expertise, publication date, evidence, and cross-checking 2–3 reputable sources before believing or sharing shocking posts.'
    ],
    keyWords: ['passphrase', 'phishing', 'copyright', 'Creative Commons', 'fact-checking'],
    questions: [
      {
        id: 'y6_dc_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which passphrase follows official UK National Cyber Security Centre (NCSC) advice best?',
        payload: {
          options: [
            { id: 'A', label: '`Sam2015`' },
            { id: 'B', label: '`12345678`' },
            { id: 'C', label: '`TeapotKiteWalrus!`' },
            { id: 'D', label: '`Football`' }
          ],
          answer: 'C'
        },
        hints: ['Check Point 1 and Deep Dive 1!', 'Birth years, `123456`, and single common words crack in under a second!', 'Three random unrelated words (`TeapotKiteWalrus!`) are long yet easy to picture!'],
        explanation: 'Three unrelated words create high character length that resists automated guessing tools cleanly.'
      },
      {
        id: 'y6_dc_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single scam term in point 2 naming fake urgent messages designed to steal passwords or clicks.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['phishing', 'phishing scams'] },
        hints: ['Read the opening word of Point 2 carefully.', 'Sounds like "fishing" with hooks baited cleanly for clicks!', '"phishing" relies on mimicry and panic urgency.'],
        explanation: 'Phishers throw disguised bait pretending to be banks, schools, or game companies.'
      },
      {
        id: 'y6_dc_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Explain how to reuse artwork legally inside a classroom presentation:',
        payload: {
          sentenceParts: ['Look for open-licensed resources marked ', ' and add a short artist credit instead of stealing copyrighted photos blindly.'],
          options: ['Creative Commons', 'Phishing Urgent', 'Infinite Loop', 'Sponsored Top Ad'],
          answer: 'Creative Commons'
        },
        hints: ['Check Point 3 carefully.', 'Creators share generous reusable photos under CC licences!', '"Creative Commons" lets pupils learn safely while respecting creators!'],
        explanation: 'Creative Commons licences clearly spell out legal free sharing and attribution terms.'
      },
      {
        id: 'y6_dc_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'What three clues expose a suspicious phishing email or game chat popup quickly?',
        payload: {
          options: [
            { id: 'A', label: 'Clean quiet spelling, trusted parent conversation, and official `.gov.uk` school email' },
            { id: 'B', label: 'Artificial urgent panic threats, mis-spelled sender domain addresses, and demands asking straight for private logins or fees' },
            { id: 'C', label: 'Correct grammar paired with zero clickable links' },
            { id: 'D', label: 'Three random words stored securely in memory' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 2 + Deep Dive 2 carefully!', 'Scammers panic targets so they click fast before pausing to inspect domain spelling!', 'Spotting fake deadlines + dodgy URLs + login asks catches classic phishing quickly!'],
        explanation: 'Fake deadlines + dodgy lookalike URLs + credential grabs signal phishing.'
      },
      {
        id: 'y6_dc_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why is reusing your ONE favourite strong password (`MangoCloudRocket!`) across 12 different games and quizzes still risky?',
        payload: {
          options: [
            { id: 'A', label: 'Because routers limit passwords to 1 use worldwide' },
            { id: 'B', label: 'Because tablets forget passwords if typed on multiple days' },
            { id: 'C', label: 'Because `MangoCloudRocket!` works only on Mondays' },
            { id: 'D', label: 'If just ONE tiny minor site suffers a data leak, attackers automatically try that leaked email + password across all your other accounts ("credential stuffing")' }
          ],
          answer: 'D'
        },
        hints: ['Compare using one single physical house key for your bedroom, bike lock, bank safe, AND school locker—if someone copies the bike key once, everything opens!', 'Unique passphrases per important account prevent domino breaches!', 'Adding 2-Factor authentication stops thieves even harder!'],
        explanation: 'Separate passphrases prevent one weak breach cascading into total account compromise.'
      },
      {
        id: 'y6_dc_q06', tier: 3, interactionMode: 'mcq',
        promptText: 'Maya spots an edited photo online claiming *"Giant purple octopus spotted swimming up the River Thames right past Big Ben today!"* She wants to check whether it’s genuine news or an April Fool/AI edit. What is her smartest check?',
        payload: {
          options: [
            { id: 'A', label: 'Check whether credible UK journalists (BBC News, Natural History Museum) report it, inspect shadows/water edges for edits, and check publication date' },
            { id: 'B', label: 'Trust it immediately if a stranger wrote "NOT FAKE!!" in all-caps underneath' },
            { id: 'C', label: 'Share it straight onto Year 6 chat asking everyone to panic' },
            { id: 'D', label: 'Only believe it if the website shows HTTPS padlock' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on reliable fact-checking!', 'Remember our HTTPS tip too: even joke sites wear HTTPS padlocks!', 'Lateral cross-checking across 2–3 reputable sources catches hoaxes cleanly!'],
        explanation: 'Independent cross-checking and examining visual/metadata context verifies viral media claims.'
      },
      {
        id: 'y6_dc_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Identify what **Two-Factor Authentication (2FA)** adds beyond a typed password:',
        payload: {
          sentenceParts: ['2FA shields accounts by asking for BOTH your secret passphrase AND a second verification check such as ', '.'],
          options: [
            'a time-limited one-time approval code sent to a parent’s trusted phone/app',
            'repeating your favourite food twice aloud',
            'turning Wi-Fi off during afternoons',
            'posting your home address on profiles'
          ],
          answer: 'a time-limited one-time approval code sent to a parent’s trusted phone/app'
        },
        hints: ['Check Glossary item 4!', 'Something you KNOW (password) + something you HAVE (trusted device code)!', 'Even a stolen password cannot sign in without that physical second factor!'],
        explanation: 'Multi-factor authentication blocks remote attackers possessing leaked passwords.'
      },
      {
        id: 'y6_dc_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Think carefully about **privacy defaults** in a new sports fitness or social game app: why does keeping exact GPS Location ("Live Maps") turned OFF protect primary-age children?',
        payload: {
          options: [
            { id: 'A', label: 'Because GPS receivers overheat Wi-Fi routers when turned on indoors' },
            { id: 'B', label: 'Because GPS tracking automatically uploads every stored family photo to search indexes' },
            { id: 'C', label: 'Because setting maps private forces apps to encrypt usernames with 2-Factor keys' },
            { id: 'D', label: 'Live GPS pins reveal your exact home doorstep, walking route to school, and daily routine transparently to outsiders' }
          ],
          answer: 'D'
        },
        hints: ['Imagine tagging a morning jog photo every weekday ending at the same doorstep!', 'Minimising metadata and disabling live location sharing prevents real-world tracking!', 'Only share live GPS temporarily with close trusted family when genuinely needed.'],
        explanation: 'Restricting live geolocation and photo EXIF metadata safeguards physical whereabouts.'
      },
      {
        id: 'y6_dc_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Why do free "personality quiz games" (`Find out which Hogwarts cookie matches your birth month—just type your pet’s name, street you grew up on, and mother’s middle name!`) actually endanger real digital security?',
        payload: {
          options: [
            { id: 'A', label: 'Because browser quizzes bypass HTTPS padlocks by turning cookies into binary scripts' },
            { id: 'B', label: 'Because personality quizzes violate Creative Commons licences by borrowing quiz questions' },
            { id: 'C', label: 'They quietly farm common bank/account **security questions** (`first pet`, `childhood street`, `mother’s maiden name`) disguised as harmless fun!' },
            { id: 'D', label: 'Because typing birth dates stores unencrypted IP addresses in public DNS tables' }
          ],
          answer: 'C'
        },
        hints: ['WHOA—LOOK AT THOSE THREE QUIZ PROMPTS: first pet + street + mother’s name!!', 'Where have adults seen those exact three prompts?! Account recovery ("Forgot Password?") questions!!', 'Social-engineering quizzes trick families into giving away recovery secrets publicly!'],
        explanation: 'Viral data-harvesting memes often collect classic account-recovery answers under playful disguises.'
      },
      {
        id: 'y6_dc_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'A pupil writes an essay copying three whole paragraphs directly from Wikipedia word-for-word without quote marks or mentioning where facts came from. Even though Wikipedia is free-to-read online, what TWO mistakes occurred?',
        payload: {
          options: [
            { id: 'A', label: 'Plagiarism (presenting others’ wording as your own) AND omitting clear source citations—pupils should summarise in their own words and cite sources!' },
            { id: 'B', label: 'Assuming non-commercial homework searches automatically forfeit school internet filtering' },
            { id: 'C', label: 'Using HTTPS encryption rather than plain HTTP bookmarks when citing sources' },
            { id: 'D', label: 'Uploading raw text straight into spreadsheets before running Creative Commons checks' }
          ],
          answer: 'A'
        },
        hints: ['Free-to-read does NOT mean claim authorship without credit or copying lazily!', 'Real researchers read -> understand -> explain in own crisp prose -> credit source honestly!', 'Academic honesty respects original writers cleanly!'],
        explanation: 'Open licensing still requires attribution and authentic personal synthesis rather than copy-paste plagiarism.'
      },
      {
        id: 'y6_dc_q11', tier: 2, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single legal word in point 3 protecting creators’ original stories, images, music, and code.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['copyright'] },
        hints: ['Read the first half of Point 3.', 'Literally the legal RIGHT to control *copying* original creative work!', '"copyright" applies automatically upon creation.'],
        explanation: 'Copyright encourages creative industries while Creative Commons licences allow gracious open reuse.'
      },
      {
        id: 'y6_dc_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Think about **algorithmic "Echo Chambers"** when searching/watching online videos: notice if you click 2 skateboarding crash videos once, video feeds suddenly flood ONLY dramatic crash clips all week—making streets look terrifying! Why should Year 6 readers stay aware of recommendation algorithms?',
        payload: {
          options: [
            { id: 'A', label: 'Because internet routers delete peaceful clips after 10 minutes' },
            { id: 'B', label: 'Recommendation algorithms maximise watch-time by showing repetitive extreme slices matching your last click rather than balanced real-world proportions' },
            { id: 'C', label: 'Because computers only know skateboarding crashes in UK computing' },
            { id: 'D', label: 'Because video platforms disable keyboards automatically' }
          ],
          answer: 'B'
        },
        hints: ['Think how recommendation ranking chases clicks and attention rather than neutral truth!', 'Seeing 50 extreme thumbnails creates false distorted impressions of everyday reality!', 'Actively seeking diverse reliable sources breaks algorithm filter bubbles!'],
        explanation: 'Understanding recommendation bias empowers balanced independent media consumption.'
      }
    ]
  }
];
