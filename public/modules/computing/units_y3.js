/**
 * Year 3 KS2 Computing Study Units: Algorithms & Sequence, Repetition Loops, Hardware Networks & Safety.
 */

export const Y3_COMPUTING_UNITS = [
  // =========================================================================
  // UNIT 1 — Algorithms, Sequence & Debugging
  // =========================================================================
  {
    id: 'comp_unit_y3_algorithms',
    yearGroup: 'year3',
    topicId: 'comp_y3_algorithms',
    objectiveId: 'computing.year3.algorithms',
    domain: 'Computer Science',
    diagramKind: 'algo_sequence',
    genre: 'KS2 Computing · Computer Science',
    title: 'Algorithms, Exact Sequences, Decomposition & Debugging',
    hook: 'Ever tried writing instructions for making jam toast to a literal robot—and watched it smear jam straight onto an UNOPENED loaf bag because you forgot "take slices out first"? Computers follow instructions literally step by step!',
    takeaways: [
      'Define an algorithm cleanly as an unambiguous step-by-step recipe or plan',
      'Break scary big problems down neatly via decomposition',
      'Predict sprite behaviour & spot/fix sequence bugs systematically'
    ],
    deepDive: [
      {
        heading: 'Algorithms & Why Computers Need Exact Order (Sequence)',
        detail: 'An **algorithm** is a precise list of instructions solving a task—before touching a keyboard! When coded into blocks (like Scratch or Micro:bit), the **sequence** (step order) matters enormously: swapping "Turn 90° Right -> Walk 4" vs "Walk 4 -> Turn 90° Right" lands characters in totally different spots.',
        example: 'Putting socks on AFTER boots makes zero sense—sequence determines outcome!'
      },
      {
        heading: 'Decomposition: Chopping Big Tasks Smaller',
        detail: 'Building a whole animated Space Game sounds overwhelming at once. Programmers practise **decomposition**—breaking one giant problem into tiny manageable chunks (e.g. Step 1: move rocket left/right; Step 2: drop stars; Step 3: score collision) so every piece builds cleanly!',
        example: 'Fixing a broken bicycle decomposes cleanly into tyres -> chain -> brakes rather than guessing randomly!'
      },
      {
        heading: 'Logical Reasoning & Debugging Mistakes',
        detail: 'When programs behave unexpectedly, they carry a **bug** (often a missed step, swapped order, or wrong angle). Good coders use **logical reasoning**—reading code aloud line-by-line tracking where each arrow turns—to find and fix (**debug**) errors systematically!',
        example: 'If your screen turtle draws an upside-down roof turning 90° LEFT instead of 90° RIGHT, single-step tracing exposes the turn bug in seconds!'
      }
    ],
    didYouKnow: [
      'Grace Hopper popularised "debugging" in the 1940s after engineers literally pulled a stray real moth out of an early room-sized relay switch computer!',
      'Notice the word *algorithm* honours 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi!'
    ],
    myths: [
      {
        myth: 'Only clever super-coders make zero bugs on their first attempt.',
        truth: 'Professional software teams encounter bugs every single day—skilled coders simply read error clues calmly and debug one piece at a time!'
      },
      {
        myth: 'An algorithm MUST always be typed inside Python or Scratch on a laptop.',
        truth: 'Algorithms live on paper, recipes, Lego picture booklets, or dance routines—coding simply translates that algorithm for computers to run!'
      }
    ],
    miniCheck: {
      question: 'Maya draws a maze algorithm for a robot at tile (0,0) facing NORTH: `[Step Forward 2] -> [Turn Right 90°] -> [Step Forward 1]`. Notice it bumps a wall on tile 1! Why must Maya check exact step order?',
      options: [
        'Because turning RIGHT after stepping vs BEFORE stepping alters every tile visited in sequence.',
        'Because robots never obey written instructions.',
        'Because bugs happen solely when monitors unplug.'
      ],
      correctIndex: 0,
      explanation: 'Computers obey sequence strictly—swapping just one step order changes the final position completely!'
    },
    glossary: [
      { term: 'Algorithm', meaning: 'Clear unambiguous step-by-step set of rules designed to solve a task or calculation.', example: 'A step-by-step origami crane instruction booklet is an algorithm.' },
      { term: 'Sequence', meaning: 'Running instructions cleanly one after another in exact specified order.', example: 'Recipe sequences crack eggs BEFORE baking batter.' },
      { term: 'Decomposition', meaning: 'Breaking down one large complicated task into smaller easy sub-parts.', example: 'Splitting a game design into background, hero motion, and sounds.' },
      { term: 'Debugging', meaning: 'Testing code carefully to locate and correct logical or typing errors ("bugs").', example: 'Changing `turn left 90°` to `turn right 90°` to finish a maze.' }
    ],
    paragraphs: [
      'An algorithm is an exact, clear step-by-step set of instructions for completing a job; translating an algorithm into Scratch blocks or Python turns it into a runnable computer program.',
      'Computers lack common sense and obey sequence literally—changing the order of two steps (`Move then Turn` vs `Turn then Move`) shifts the final result completely.',
      'When solving big tasks like making an interactive quiz or crossing a floor maze, programmers use decomposition to break complex challenges into smaller independent chunks.',
      'Fixing broken code requires debugging: reading step by step using logical reasoning to trace what the program actually did versus what you intended.'
    ],
    keyWords: ['algorithm', 'sequence', 'decomposition', 'debugging', 'logical reasoning'],
    questions: [
      {
        id: 'y3_al_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'What is an ALGORITHM in Computing?',
        payload: {
          options: [
            { id: 'A', label: 'A clear, unambiguous step-by-step set of instructions to solve a problem' },
            { id: 'B', label: 'Any glass tablet monitor sitting on a desk' },
            { id: 'C', label: 'A broken error inside Wi-Fi cables' },
            { id: 'D', label: 'An animal living under soil humus' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and the Glossary.', 'Think of step-by-step Lego instructions or recipes.', 'An algorithm lists exact ordered instructions!'],
        explanation: 'Precision and clarity define good algorithms long before code is typed.'
      },
      {
        id: 'y3_al_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 3 naming the problem-solving skill of splitting a large complex task into smaller pieces.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['decomposition'] },
        hints: ['Read Point 3 carefully.', 'De- (break down) + compose!', '"decomposition" makes big projects approachable!'],
        explanation: 'Decomposition splits massive challenges into small testable parts.'
      },
      {
        id: 'y3_al_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Name the process of tracking down and fixing mistakes in code:',
        payload: {
          sentenceParts: ['Testing instructions step by step to find and repair logic mistakes is called ', '.'],
          options: ['debugging', 'evaporation', 'pollination', 'transmission'],
          answer: 'debugging'
        },
        hints: ['Check Point 4 and the Algorithm SVG step 3.', 'Remember Grace Hopper’s famous computer moth story!', 'Finding + fixing bugs = debugging!'],
        explanation: 'Debugging eliminates flaws systematically rather than deleting everything.'
      },
      {
        id: 'y3_al_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Look at this jam-sandwich algorithm:\n1. Spread jam on bread\n2. Open bread loaf packet\n3. Pick up butter knife\nWhich problem exists here?',
        payload: {
          options: [
            { id: 'A', label: 'Wrong SEQUENCE: spreading jam happens before opening the bread loaf or picking up the knife!' },
            { id: 'B', label: 'Robots prefer brown jam over red jam' },
            { id: 'C', label: 'Too many loops ran at once' },
            { id: 'D', label: 'Algorithms must always avoid bread completely' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 carefully.', 'Look at the numbered order: 1 happens BEFORE 2 and 3!', 'Sequence order is muddled!'],
        explanation: 'Ordering steps accurately prevents silly literal errors.'
      },
      {
        id: 'y3_al_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'A Bee-Bot floor robot sits on square A1 facing NORTH. You press `[Forward 1] -> [Turn Right 90°] -> [Forward 2]`. Which direction does the Bee-Bot end up facing, and how many squares moved total?',
        payload: {
          options: [
            { id: 'A', label: 'Facing EAST, having moved 3 squares total (1 North then 2 East)' },
            { id: 'B', label: 'Facing NORTH, having moved 1 square' },
            { id: 'C', label: 'Facing SOUTH, having moved 4 squares' },
            { id: 'D', label: 'Facing WEST, still sitting on A1' }
          ],
          answer: 'A'
        },
        hints: ['Stand up mentally facing North! Take 1 step forward (still facing North), turn 90° clockwise right (now facing East!), take 2 steps forward!', 'Total steps = 1 + 2 = 3.', 'Ends facing EAST!'],
        explanation: 'Step-by-step tracing tracks both coordinates and heading accurately.'
      },
      {
        id: 'y3_al_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Suppose two coders swap the commands inside a character script from `[Hide Sprite -> Wait 2 sec -> Say "Boo!"]` to `[Show Sprite -> Say "Boo!" -> Wait 2 sec]`. What happens differently on screen?',
        payload: {
          options: [
            { id: 'A', label: 'The second version keeps the character visible immediately saying "Boo!" first instead of hiding silently for 2 seconds' },
            { id: 'B', label: 'Both behave completely identically because order doesn’t affect Scratch' },
            { id: 'C', label: 'The screen freezes black indefinitely' },
            { id: 'D', label: 'The speaker plays silent music backward' }
          ],
          answer: 'A'
        },
        hints: ['Notice the difference between hiding vs showing, and jumping BEFORE vs AFTER waiting!', 'Sequence directly governs timing and dramatic surprise!', 'Option A accurately predicts the visual change!'],
        explanation: 'Altering command sequence directly transforms visual timing and game flow.'
      },
      {
        id: 'y3_al_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Apply Decomposition to designing a huge School Interactive Quiz app:',
        payload: {
          sentenceParts: ['Decomposing the quiz app breaks it cleanly into ', ' solved one at a time.'],
          options: [
            'Title Screen, Question Bank, Score Counter, and End Summary parts',
            'one giant single mixed-up 1,000-block heap',
            'buying ten glossy plastic monitors',
            'renaming every button "bug"'
          ],
          answer: 'Title Screen, Question Bank, Score Counter, and End Summary parts'
        },
        hints: ['Remember Deep Dive 2!', 'Separate logical modules are easier to design, test, and share among teammates.', 'Breaking into Title Screen, Questions, Score, and Summary cleanly illustrates decomposition!'],
        explanation: 'Modular decomposition makes large projects collaborative and maintainable.'
      },
      {
        id: 'y3_al_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'How does **logical reasoning** help you debug a maze script BEFORE even clicking the Green Flag to run it?',
        payload: {
          options: [
            { id: 'A', label: 'You trace each command on fingers or grid paper in order, spotting right away where the sprite misses a corner turn' },
            { id: 'B', label: 'You shake the computer mouse quickly hoping bugs fall out' },
            { id: 'C', label: 'You delete every line of code immediately whenever 1 error shows' },
            { id: 'D', label: 'You unplug the school Wi-Fi switch' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 4 on logical reasoning.', 'Mental/paper walkthroughs expose exact off-by-one counts cleanly.', 'Predicting behaviour before execution shows deep computational thinking!'],
        explanation: 'Dry-running instructions logically predicts outcomes without blind trial-and-error.'
      },
      {
        id: 'y3_al_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'A sprite should walk around an L-shaped corner: go 3 steps NORTH, turn RIGHT 90°, go 3 steps EAST, turn RIGHT 90°... Wait—to trace a 4-sided CLOSED SQUARE cleanly returning home to start, what exact sequence error prevents closing the square if a pupil forgets the LAST turn or types `Turn 45°`?',
        payload: {
          options: [
            { id: 'A', label: 'Each square corner MUST equal 90° (four turns × 90° = 360° full turn); 45° draws an octagon bend instead of closing a 4-corner square' },
            { id: 'B', label: 'Squares actually need zero turns—moving forward 12 draws a square' },
            { id: 'C', label: '45° turns draw triangles inside circles' },
            { id: 'D', label: 'Sprites cannot walk East unless facing South' }
          ],
          answer: 'A'
        },
        hints: ['Think geometry + sequence! Turning completely around a closed polygon requires 360° exterior turn total!', '360° ÷ 4 corners = 90° per turn (whereas 360° ÷ 45° = 8-sided octagon!).', 'Wrong turn angle is a classic geometric bug!'],
        explanation: 'Polygon algorithms rely on total exterior turn equalling 360° (`sides × angle = 360°`).'
      },
      {
        id: 'y3_al_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Sam tries to debug 3 broken features inside his story animation AT THE EXACT SAME TIME by altering five random blocks blindly without testing in between. Why does that make debugging WORSE?',
        payload: {
          options: [
            { id: 'A', label: 'If you change multiple untested parts simultaneously, you won’t know which edit fixed one bug or broke another' },
            { id: 'B', label: 'Because Scratch limits changes to two edits per calendar week' },
            { id: 'C', label: 'Because computer CPUs melt when editing two sprites' },
            { id: 'D', label: 'Because animations cannot contain more than 3 blocks' }
          ],
          answer: 'A'
        },
        hints: ['Notice how Fair Testing in Science matches Systematic Debugging in Computing!', 'Change ONE suspected spot -> test cleanly -> observe result!', 'Controlled single-step testing pins down root causes rapidly!'],
        explanation: 'Changing one thing per test isolates fixes cleanly—just like fair scientific experiments.'
      },
      {
        id: 'y3_al_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two words in point 2 naming what human thinking computers lack, forcing us to write completely literal instructions.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['common sense'] },
        hints: ['Read the opening four words of Point 2.', 'Human helpers fill in fuzzy gaps automatically; machines cannot!', '"common sense" means computers execute only what is explicitly stated.'],
        explanation: 'Because machines follow rules literally without human intuition, precision in algorithms is vital.'
      },
      {
        id: 'y3_al_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Look at this classroom algorithm:\n1. Pick up green pen\n2. Draw circle\nWait—what crucial ambiguity confuses two different pupils trying to follow Step 2 identically?',
        payload: {
          options: [
            { id: 'A', label: 'It omits exact SIZE (radius), exact SCREEN/PAPER POSITION, and line thickness—making it vague rather than precise' },
            { id: 'B', label: 'Because green ink cannot draw round curves' },
            { id: 'C', label: 'Because decomposing circles requires binary numbers' },
            { id: 'D', label: 'Because Step 1 shouldn’t name a colour at all' }
          ],
          answer: 'A'
        },
        hints: ['Notice two kids draw one tiny penny-sized dot vs one huge dinner plate!', 'Could an algorithm be made unambiguous by specifying exact pixel diameter and centre coordinate?', 'Ambiguity blurs precision!'],
        explanation: 'Precise inputs (size, coordinate, angle) turn vague wishes into true repeatable algorithms.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Repetition & Loops in Code
  // =========================================================================
  {
    id: 'comp_unit_y3_loops',
    yearGroup: 'year3',
    topicId: 'comp_y3_loops',
    objectiveId: 'computing.year3.loops',
    domain: 'Computer Science',
    diagramKind: 'loop_flow',
    genre: 'KS2 Computing · Repetition & Patterns',
    title: 'Repetition & Loops: Making Code Shorter, Smarter & Faster',
    hook: 'Would you rather drag and stack 120 identical Scratch blocks just to draw a 60-sided circle—or drop just TWO blocks neatly inside ONE tidy `Repeat 60` loop?!',
    takeaways: [
      'Spot repeating instruction patterns inside shapes, songs & animations',
      'Distinguish count-controlled loops (`Repeat N`) from infinite loops (`Forever`)',
      'Calculate total steps executed by nested or counted loops cleanly'
    ],
    deepDive: [
      {
        heading: 'Pattern Recognition: Why Repeat Manually?',
        detail: 'Programmers look actively for **repeating sequences** (e.g. `Walk 50, Turn 90°` done 4 times for a square, or chorus chords repeating in music). Grouping repeated blocks inside a **loop** cuts code length dramatically, reduces silly copy-paste mistakes, and speeds up editing—changing 50 to 80 once updates ALL 4 sides automatically!',
        example: 'See the Loop SVG: 8 bloated blocks shrink cleanly into 1 tidy `REPEAT 4` square block!'
      },
      {
        heading: 'Count-Controlled Loops vs Infinite (`Forever`) Loops',
        detail: 'A **count-controlled loop** (`Repeat 6 times`) stops neatly when its counter finishes—ideal for polygons, bursts of 3 fireworks, or jumping 5 times. An **infinite loop** (`Forever`) runs endlessly until the player clicks Stop—ideal for blinking traffic beacons, floating background clouds, or non-stop enemy patrols!',
        example: 'Wait—never put `Play Sound Pop` straight inside `Forever` without a pause, or speakers machine-gun buzz 30 pops a second!'
      },
      {
        heading: 'Polygons & Nested Pattern Loops',
        detail: 'Knowing `Sides × Turn = 360°`, you can generate triangles (`Repeat 3: Turn 120°`), pentagons (`Repeat 5: Turn 72°`), and hexagons (`Repeat 6: Turn 60°`) instantaneously! Even cooler: putting one loop **inside** another (`Nested Loop`: `Repeat 12 [ Draw Hexagon, Turn 30° ]`) creates dazzling snowflake kaleidoscopes in under 10 lines!',
        example: 'Nested loops spin shapes around radial centre points like digital spirographs!'
      }
    ],
    didYouKnow: [
      'Ada Lovelace—daughter of poet Lord Byron—wrote the world’s first published computer algorithm in 1843 in London, explicitly highlighting how repeating "loop" cards save manual steps!',
      'Every bouncing screen animation runs inside a frame-refresh loop updating positions 60 times every single second!'
    ],
    myths: [
      {
        myth: 'Using a `Repeat 4` loop makes the computer do less actual movement than writing 4 identical blocks.',
        truth: 'The robot/sprite walks the EXACT same 4 sides—loops simply keep the programmer’s recipe compact, clean, and bug-resistant!'
      },
      {
        myth: 'You should always use `Forever` instead of `Repeat N` for everything.',
        truth: 'A `Forever` loop never exits cleanly down to commands stacked underneath it! Counted shapes and turn-based sequences need counted loops.'
      }
    ],
    miniCheck: {
      question: 'Leo wants a dragon sprite to flap its wings exactly 3 times, THEN walk home once. Notice he put `[Flap Wings]` inside a `FOREVER` loop instead of `REPEAT 3`! What happens?',
      options: [
        'The dragon flaps endlessly forever and NEVER reaches the walking blocks underneath.',
        'The dragon flaps three times and sprints twice as fast.',
        'The dragon draws a green square automatically.'
      ],
      correctIndex: 0,
      explanation: 'Infinite loops trap execution eternally inside unless broken—using `Repeat 3` allows flow to continue cleanly afterward!'
    },
    glossary: [
      { term: 'Repetition / Loop', meaning: 'Programming construct instructing a computer to execute blocks multiple times automatically.', example: 'Repeating chorus beats or regular polygon sides.' },
      { term: 'Count-controlled Loop', meaning: 'Loop repeating a fixed number of specified times (`Repeat 6`) before proceeding.', example: 'Hexagon: `Repeat 6 [Move 40, Turn 60°]`.' },
      { term: 'Infinite Loop (`Forever`)', meaning: 'Continuous loop repeating until program stops or resets.', example: 'A lighthouse lamp pulsing steadily forever.' },
      { term: 'Nested Loop', meaning: 'Placing one inner loop cleanly inside an outer repeating loop to spin compound patterns.', example: '12 hexagons rotated 30° apart.' }
    ],
    paragraphs: [
      'When programmers spot matching sequences repeating identically (like drawing sides of a polygon or clapping beats), wrapping those steps inside a repetition loop eliminates redundant bloated blocks.',
      'Count-controlled loops (`Repeat N times`) finish accurately after N cycles so commands below can continue, whereas infinite loops (`Forever`) keep running endlessly for backgrounds, pulsing beacons, or nonstop patrols.',
      'Regular polygon shapes rely on one clean rule: `Sides × Turn Angle = 360°`, turning `Repeat 3 [Turn 120°]` into triangles and `Repeat 6 [Turn 60°]` into hexagons cleanly.',
      'Nesting one loop inside another outer loop (e.g. rotating drawn squares 12 times) empowers coders to create intricate symmetrical patterns effortlessly in tiny code.'
    ],
    keyWords: ['repetition', 'count-controlled', 'Forever loop', 'nested loop', '360°'],
    questions: [
      {
        id: 'y3_lp_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which loop block draws ONE regular hexagon (6 equal sides) cleanly without bloated repeated lines?',
        payload: {
          options: [
            { id: 'A', label: '`Repeat 6 [Move 50, Turn Right 60°]`' },
            { id: 'B', label: '`Repeat 4 [Move 50, Turn Right 90°]`' },
            { id: 'C', label: '`Forever [Move 50]`' },
            { id: 'D', label: '`Repeat 2 [Turn 180°]`' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 carefully: Sides × Turn = 360°!', 'Hexagons have 6 sides -> 360° ÷ 6 = 60°!', '`Repeat 6` with `Turn 60°` closes a tidy hexagon.'],
        explanation: '6 cycles of Move + 60° Turn closes a symmetrical hexagon neatly.'
      },
      {
        id: 'y3_lp_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 explaining what wrapping steps inside a loop eliminates from bloated scripts.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['redundant', 'redundant bloated blocks'] },
        hints: ['Look at the end of Point 1 closely.', 'Eliminates repeated unnecessary copy-paste...', '"redundant" blocks vanish, leaving crisp readable code!'],
        explanation: 'Replacing copy-pasted repetitions cuts bugs and removes clutter.'
      },
      {
        id: 'y3_lp_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Decide which loop type fits blinking harbour lighthouse beams cleanly:',
        payload: {
          sentenceParts: ['Because a lighthouse flashes nonstop all night until power shuts off, programmers use an ', '.'],
          options: ['infinite loop (Forever)', 'algorithm error only', 'Repeat 1 block', 'decomposition chart'],
          answer: 'infinite loop (Forever)'
        },
        hints: ['Check Point 2 carefully.', 'Does a lighthouse stop permanently after flashing 4 times?', 'No! Ongoing background loops use `Forever`!'],
        explanation: 'Ongoing cyclic events fit infinite `Forever` loops neatly.'
      },
      {
        id: 'y3_lp_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Look at the Loop SVG (`Repeat 4 { Move 50 steps; Turn right 90° }`). How many total steps does the sprite move forward once the loop finishes?',
        payload: { options: [{ id: 'A', label: '54 steps' }, { id: 'B', label: '200 steps (4 × 50)' }, { id: 'C', label: '360 steps' }, { id: 'D', label: '50 steps' }], answer: 'B' },
        hints: ['Multiply loop repeats (4) by steps moved INSIDE each turn (50)!', '4 × 50 = ?', '200 steps around all four sides!'],
        explanation: 'Executing Move 50 four separate loops totals 4 × 50 = 200 steps.'
      },
      {
        id: 'y3_lp_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Ben codes a flower graphic inside `[Repeat 8 { Draw Petal; Turn 45° }]`, then spots his petals are too tiny (`Move 10` instead of `Move 30`). Why is loop-structured code much easier to adjust?',
        payload: {
          options: [
            { id: 'A', label: 'Editing `Move 10` to `Move 30` ONCE inside the loop automatically updates all 8 petals instantly cleanly!' },
            { id: 'B', label: 'Loops turn small screens twice as wide' },
            { id: 'C', label: 'You have to rewrite all 8 petals individually' },
            { id: 'D', label: 'Because `45°` increases lengths directly' }
          ],
          answer: 'A'
        },
        hints: ['Think of updating 1 central rule vs editing 8 separate identical lines!', 'Changing ONE number fixes every iteration cleanly without forgetting line 7!', 'Maintainability is a huge loop benefit!'],
        explanation: 'Centralising repeated logic inside one loop eliminates inconsistent manual edits.'
      },
      {
        id: 'y3_lp_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Which command sequence generates an EQUILATERAL TRIANGLE (3 equal sides) cleanly?',
        payload: {
          options: [
            { id: 'A', label: '`Repeat 3 [Move 80, Turn Right 120°]`' },
            { id: 'B', label: '`Repeat 3 [Move 80, Turn Right 60°]` (Careful trap!)' },
            { id: 'C', label: '`Repeat 4 [Move 80, Turn Right 90°]`' },
            { id: 'D', label: '`Repeat 3 [Turn Right 360°]`' }
          ],
          answer: 'A'
        },
        hints: ['STOP—WATCH OUT FOR THE 60° vs 120° TRAP!! Inside angles of triangles are 60°, YET how far must your sprite TURN outside on its heel?!', '360° ÷ 3 turns = 120° exterior turn each corner!!', 'Turning only 60° would trace HALF a hexagon instead!'],
        explanation: 'Turtle graphics use EXTERIOR turn angles (`360° ÷ 3 = 120°`), NOT interior 60°!'
      },
      {
        id: 'y3_lp_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Predict what a NESTED loop draws: `Repeat 10 { Repeat 4 [Move 40, Turn 90°]; Turn 36° }`:',
        payload: {
          sentenceParts: ['Because the inner loop draws a clean square and the outer loop spins 36° ten times, it draws ', '.'],
          options: [
            'a sparkling mandala pattern made of 10 overlapping rotated squares',
            'one straight line disappearing sideways',
            'forty floating balloons',
            'two disjoint circles'
          ],
          answer: 'a sparkling mandala pattern made of 10 overlapping rotated squares'
        },
        hints: ['Trace inside -> outside cleanly! Inner loop draws 1 square; then outer turns 36° and draws another square 10 times (10 × 36° = 360° full spin!).', 'Symmetrical overlapping squares form floral spirograph art!', 'Option A captures nested beauty accurately!'],
        explanation: 'Outer rotation + inner polygon creates symmetric crystal/flower artwork effortlessly.'
      },
      {
        id: 'y3_lp_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'A musician programs a drum machine: `Repeat 4 [Beat Drum -> Wait 0.5 s]` WITHOUT any pause inside `[Beat Drum]`. Why is `Wait 0.5 s` ESSENTIAL inside rhythm loops?',
        payload: {
          options: [
            { id: 'A', label: 'Modern CPUs run millions of steps per second, so without explicit wait delays all 4 drums blur simultaneously into one microsecond thud!' },
            { id: 'B', label: 'Computers refuse counting past 2 without sleeps' },
            { id: 'C', label: 'Speakers turn off power unless waited' },
            { id: 'D', label: 'Wait blocks make sound pitch higher' }
          ],
          answer: 'A'
        },
        hints: ['Think how blazing fast microchips operate compared with human ears!', 'Zero pause between 4 iterations runs all 4 beats faster than 1 blink!', 'Timing pauses pace music and smooth animation!'],
        explanation: 'Explicit delays regulate blazing CPU speed down to human rhythmic timing.'
      },
      {
        id: 'y3_lp_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Look carefully at a bug in Priya’s star script:\n`Repeat 5 [Move 60; Pen Down; Turn 144°]` vs `Pen Down; Repeat 5 [Move 60; Turn 144°]`. Remember `Pen Up` ran right before! Why does ONLY the second script draw ALL 5 star sides?',
        payload: {
          options: [
            { id: 'A', label: 'In the first bug, `Move 60` runs BEFORE `Pen Down` on cycle 1—skipping the first edge blank without ink!' },
            { id: 'B', label: 'Because stars always use 6 sides' },
            { id: 'C', label: 'Because `Pen Down` inside a loop breaks monitors' },
            { id: 'D', label: 'Because `144° × 5` misses 720°' }
          ],
          answer: 'A'
        },
        hints: ['Walk strictly step-by-step on Iteration #1 with pen raised!', 'In bug #1: Move 60 (pen UP! blank!!), THEN Pen Down, THEN Turn 144°!', 'Setup actions like `Pen Down` or `Go To Start` belong BEFORE loops start!'],
        explanation: 'Initialisation steps belong cleanly BEFORE entering loops so pass #1 behaves consistently.'
      },
      {
        id: 'y3_lp_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Count how many total `Step 10` actions execute in this nested script:\n`Repeat 3 { Repeat 4 [Step 10] }`',
        payload: { options: [{ id: 'A', label: '7' }, { id: 'B', label: '12 (3 × 4)' }, { id: 'C', label: '34' }, { id: 'D', label: '40' }], answer: 'B' },
        hints: ['Every ONE outer pass runs the ENTIRE 4-step inner loop!', '3 outer rounds × 4 inner rounds = ?', '3 × 4 = 12 times total!'],
        explanation: 'Nested loop counts multiply (`outer × inner = 3 × 4 = 12`).'
      },
      {
        id: 'y3_lp_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 4 naming the technique of placing one loop cleanly inside another outer loop.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['nesting', 'nested'] },
        hints: ['Check the very first word of Point 4.', 'Think of smaller Russian dolls tucked inside larger outer ones!', '"Nesting" loops multiplies power concisely.'],
        explanation: 'Nested loops execute an inner cycle completely on every tick of an outer loop.'
      },
      {
        id: 'y3_lp_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Mia wants a rocket countdown `3... 2... 1... Blast Off!`. Notice `Blast Off!` gets spoken 3 times (`3, Blast Off!, 2, Blast Off!, 1, Blast Off!`)! Where did she mistakenly drop the `Say Blast Off!` block?',
        payload: {
          options: [
            { id: 'A', label: 'Inside the `Repeat 3` loop instead of snapped cleanly BELOW outside the loop’s bottom jaw' },
            { id: 'B', label: 'At the very end after the loop finished' },
            { id: 'C', label: 'Before clicking the Green Flag' },
            { id: 'D', label: 'Inside a completely separate computer' }
          ],
          answer: 'A'
        },
        hints: ['Notice it repeated 3 times paired inside each countdown tick!', 'Only actions meant to happen ONCE AFTER completion belong BELOW the repeat bracket!', 'Scope inside vs after loops fixes this right away.'],
        explanation: 'Actions executing once upon completion must sit strictly outside and below count loops.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Hardware, Networks & Online Safety
  // =========================================================================
  {
    id: 'comp_unit_y3_systems_safety',
    yearGroup: 'year3',
    topicId: 'comp_y3_systems_safety',
    objectiveId: 'computing.year3.systems_safety',
    domain: 'IT & Digital Safety',
    diagramKind: 'hardware_network',
    genre: 'KS2 Computing · Systems & Online Safety',
    title: 'Hardware (Input/Process/Output), Local Networks & Staying Safe',
    hook: 'When you press "Save & Print" at school, how does your story hop invisibly from an iPad in Year 3 straight out onto paper inside the printer down the hallway corridor?!',
    takeaways: [
      'Classify hardware devices cleanly as Inputs, Processors (CPU), Storage, or Outputs',
      'Trace how Wireless Access Points (WAPs), switches & servers connect a school network',
      'Apply core UK Online Safety rules: personal info protection & telling trusted adults'
    ],
    deepDive: [
      {
        heading: 'Inputs -> Processor (CPU) -> Outputs',
        detail: 'Digital machines obey an **IPO cycle**: **Input devices** (keyboard, mouse, microphone, camera, light sensor) push real-world signals IN; the **CPU brain** executes program rules on stored data; **Output devices** (monitor screen, speaker, headphones, printer, motor) send results OUT! Notice touchscreens handle BOTH Input (finger tap) AND Output (glowing display)!',
        example: 'Microphones capture sound IN -> tablet records voice memo -> headphones output sound back OUT!'
      },
      {
        heading: 'Inside a School Computer Network',
        detail: 'Computers standing completely alone cannot share printers or central class folders! School desktops plug cables into **network switches**, tablets bounce radio waves through ceiling **Wireless Access Points (WAPs)**, and **servers** store class logins and shared files—connecting out to the wider world through a **router**!',
        example: 'Wait—disconnecting a school’s internet fibre cable stops Wikipedia outside, yet you CAN still print to the hallway printer over the local LAN network!'
      },
      {
        heading: 'Staying Safe, Kind & Respectful Online',
        detail: 'Treat personal details (full name, home street, school badge uniform photos, birthdays, passwords) like treasured private keys—never share them openly in public game chats! Every screen post leaves a lasting **digital footprint**. If anything online feels weird, mean, or scary: NEVER hide it out of shame—**screenshot/save nothing risky, step back, block/report, and tell a trusted grown-up** straight away!',
        example: 'Using a cheeky nickname like *CometFox99* protects real privacy in multiplayer games.'
      }
    ],
    didYouKnow: [
      'All digital information inside computers—every photo, colour pixel, letter, and music note—is built strictly out of tiny fast switches flipping **0s and 1s (binary bits)**!',
      'Early Wi-Fi invention ideas drew mathematical frequency-hopping wisdom from Hollywood actress & inventor Hedy Lamarr!'
    ],
    myths: [
      {
        myth: 'Wi-Fi works magically without any wires, boxes, or cables anywhere on Earth.',
        truth: 'Your classroom Wireless Access Point ONLY floats radio signals across a few metres inside school—from that ceiling box, fat physical cables carry data through switches, routers, and huge undersea fibre lines!'
      },
      {
        myth: 'Deleting a nasty comment or awkward photo erases every copy off the internet instantly.',
        truth: 'Others may screenshot or cache online items immediately—think twice BEFORE tapping Post!'
      }
    ],
    miniCheck: {
      question: 'Why does a tablet or smartphone TOUCHSCREEN count as BOTH an Input AND an Output device?',
      options: [
        'It detects your touching finger taps IN while shining pictures and text back OUT to your eyes.',
        'Because it prints crisp paper sheets from inside glass.',
        'Because battery power plugs directly into switches.'
      ],
      correctIndex: 0,
      explanation: 'Dual touch-sensor + glowing LCD/OLED screen handles bi-directional Input and Output cleanly!'
    },
    glossary: [
      { term: 'Input Device', meaning: 'Hardware sending user actions or sensor data INTO a computer (keyboard, mouse, mic).', example: 'A webcam feeds live image frames IN.' },
      { term: 'Output Device', meaning: 'Hardware displaying processed results OUT to humans or machines (screen, speaker, printer).', example: 'Speakers output cheerful game victory chimes.' },
      { term: 'Network Switch / Server', meaning: 'Local hardware routing messages cleanly between linked school computers and central file storage.', example: 'Saving to "Class Shared" puts files onto the school server.' },
      { term: 'Digital Footprint', meaning: 'Permanent trail of posts, searches, comments, and images left behind online.', example: 'Think kindness & privacy before posting so footprints stay positive.' }
    ],
    paragraphs: [
      'Digital devices follow Input -> Process -> Output: input devices (keyboard, microphone, webcam, sensor) collect signals, the CPU processes instructions, and outputs (screen, speaker, printer) deliver results.',
      'Computers connect across switches, Wireless Access Points (WAPs), central file servers, and routers so devices can share printers and files locally or reach distant networks.',
      'Personal information—full name, address, school name, passwords, and private photos—must remain safely private rather than shared openly with online strangers.',
      'Because every post shapes a lasting digital footprint, wise learners stay polite, pause before clicking strange popups, and tell a trusted parent or teacher immediately if anything online causes worry.'
    ],
    keyWords: ['Input', 'Output', 'Wireless Access Point', 'server', 'digital footprint'],
    questions: [
      {
        id: 'y3_ss_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which hardware device is strictly an OUTPUT device sending results out of a computer?',
        payload: { options: [{ id: 'A', label: 'A computer keyboard' }, { id: 'B', label: 'A microphone' }, { id: 'C', label: 'Headphones / speakers' }, { id: 'D', label: 'A barcode scanner' }], answer: 'C' },
        hints: ['Check Point 1 and the Input/Process/Output SVG!', 'Keyboards, mics, and scanners feed signals IN; speakers deliver sound OUT!', 'Headphones/speakers output audio!'],
        explanation: 'Audio speakers transform electrical computer output into audible sound waves.'
      },
      {
        id: 'y3_ss_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 4 naming the lasting trail left by online posts and activity.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['digital footprint'] },
        hints: ['Check the opening clause of Point 4 carefully.', 'Think of footprints pressed in damp sand—except across servers!', '"digital footprint" grows whenever we comment, share, or upload online.'],
        explanation: 'Thinking responsibly protects your lasting digital footprint cleanly.'
      },
      {
        id: 'y3_ss_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Identify what connects a classroom tablet wirelessly to the school network:',
        payload: {
          sentenceParts: ['Tablets connect without wires by exchanging radio signals with a ceiling ', ' plugged back into school switches.'],
          options: ['Wireless Access Point (WAP)', 'paper ink cartridge', 'optical chalk lens', 'acoustic violin bridge'],
          answer: 'Wireless Access Point (WAP)'
        },
        hints: ['Check Point 2 and Deep Dive 2!', 'Look up at school classroom ceilings for blinking white Wi-Fi discs!', 'WAPs bridge wireless tablets onto cabled school switches.'],
        explanation: 'Wireless Access Points link radio Wi-Fi traffic cleanly into Ethernet switches.'
      },
      {
        id: 'y3_ss_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'During an online tablet game, an unknown player pops up asking what primary school you attend and promises 500 free game gems if you message your birthday. What is the SAFE action?',
        payload: {
          options: [
            { id: 'A', label: 'Share ZERO private details, close/ignore the chat or block/report it, and tell a parent or teacher right away' },
            { id: 'B', label: 'Tell them your classroom teacher’s name to claim gems quickly' },
            { id: 'C', label: 'Email your home house number gently' },
            { id: 'D', label: 'Keep it secret from every grown-up forever' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 3 & Point 4!', 'Real friends you know offline wouldn’t bribe strangers with gems for school details!', 'Never trade private information for fake online rewards—involve trusted adults!'],
        explanation: 'Protecting personal data and alerting trusted adults neutralises online grooming or scam traps cleanly.'
      },
      {
        id: 'y3_ss_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Look at Deep Dive 2: suppose workmen accidentally slice the internet fibre cable outside the school gate—yet all Year 3 computers can STILL log in, open shared class folders, and print onto the hallway laser printer! Why?',
        payload: {
          options: [
            { id: 'A', label: 'Local switches, school servers, and Wi-Fi access points form an internal school LAN network functioning even offline from external internet cables' },
            { id: 'B', label: 'Because hallway printers fly through outer space satellites' },
            { id: 'C', label: 'Because desktop keyboards generate fresh internet cables wirelessly' },
            { id: 'D', label: 'Because servers store the entire global World Wide Web inside one thumb drive' }
          ],
          answer: 'A'
        },
        hints: ['Separate a **local network** (linking school machines, printers & school server inside building) from the external **Internet router**!', 'You lose Google outside, yet inside school LAN cables still route cleanly between rooms!', 'Switches and local servers run independently internally!'],
        explanation: 'Local Area Networks (LANs) connect internal hardware and local servers cleanly without requiring external internet.'
      },
      {
        id: 'y3_ss_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Classify this automatic supermarket automatic sliding door:\n• Sensor detects person approaching -> Controller calculates wait timer -> Motor slides glass doors open.\nWhich part is the INPUT, which is PROCESS, and which is OUTPUT?',
        payload: {
          options: [
            { id: 'A', label: 'Input: motion sensor · Process: door controller timer logic · Output: motor sliding heavy glass doors' },
            { id: 'B', label: 'Input: glass doors · Process: ceiling light · Output: approaching shoes' },
            { id: 'C', label: 'Input: motor only · Process: none · Output: motion sensor' },
            { id: 'D', label: 'Automated doors lack CPUs or sensors completely' }
          ],
          answer: 'A'
        },
        hints: ['Follow information direction in -> brain -> out!', 'What senses motion first (IN)? What decides timing rules? What moves physically (OUT)?', 'Option A follows Input -> Process -> Output faithfully!'],
        explanation: 'Real-world embedded systems run continuous IPO loops (sense -> compute -> act).'
      },
      {
        id: 'y3_ss_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Protect account safety across home & school apps:',
        payload: {
          sentenceParts: ['Keeping account passwords private means avoiding easy guesses like `123456` or `petname` and never ', '.'],
          options: [
            'sharing passwords with friends or typing them into suspicious unknown links',
            'logging out at the end of a school computing lesson',
            'mixing three random memorable words into one strong passphrase',
            'asking parents to review safety settings'
          ],
          answer: 'sharing passwords with friends or typing them into suspicious unknown links'
        },
        hints: ['Even best friends accidentally tease each other or lose notebooks containing shared passwords!', 'Three unrelated words (`HorseCloudBicycle!`) are easy for you yet ultra-hard for guessing bots!', 'Guard passwords closely!'],
        explanation: 'Strong unique passphrases stay solely with you and trusted parents/carers.'
      },
      {
        id: 'y3_ss_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Before posting a funny classroom photo showing classmates wearing identifiable school logo jumpers onto a public webpage, what two checks MUST happen?',
        payload: {
          options: [
            { id: 'A', label: 'Get explicit permission from everyone photographed (and adults) AND ensure school crests or personal identifying info don’t leak online' },
            { id: 'B', label: 'Make sure the camera battery exceeds 50%' },
            { id: 'C', label: 'Save it as green text inside binary scratchpads' },
            { id: 'D', label: 'Post first quickly and check permission next month' }
          ],
          answer: 'A'
        },
        hints: ['Consent + Privacy protection!', 'Even if YOU love a silly snapshot, your classmate has a right to say NO—and uniform badges reveal location!', 'Always respect others’ consent and privacy BEFORE sharing.'],
        explanation: 'Consent and hiding identifiable uniform/location clues protect peers safely.'
      },
      {
        id: 'y3_ss_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare saving your finished report strictly onto ONE laptop desktop hard drive versus saving it onto the School Shared File Server (or cloud storage). Why does server/cloud saving prevent heartbreak if that one laptop breaks?',
        payload: {
          options: [
            { id: 'A', label: 'Files saved onto networked servers live centrally with regular backups—accessible from other school PCs even if one screen breaks!' },
            { id: 'B', label: 'Because desktop hard drives erase files after 4 pm daily' },
            { id: 'C', label: 'Because routers make documents automatically twice as long' },
            { id: 'D', label: 'Because printing paper destroys laptop chips' }
          ],
          answer: 'A'
        },
        hints: ['Imagine logging in at Computer B tomorrow after dropping juice on Laptop A!', 'Local desktop drive lives ONLY inside Laptop A; server/cloud lives centrally across the network!', 'Networked storage brings portability and backup safety!'],
        explanation: 'Central servers enable roaming access across devices and protect schoolwork via centralised backups.'
      },
      {
        id: 'y3_ss_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Sam watches a loud clickbait video claiming: "Drink salty lemon juice tonight and grow wings tomorrow—100% real doctors hate this secret!" How should an informed Year 3 researcher evaluate claims on the internet?',
        payload: {
          options: [
            { id: 'A', label: 'Stay sceptical of absurd sensational claims; verify who published it and cross-check reliable trusted sources like BBC Bitesize, NHS, or encyclopaedias' },
            { id: 'B', label: 'Believe anything online right away if lots of sparkly emojis appear' },
            { id: 'C', label: 'Share it swiftly onto every family group chat' },
            { id: 'D', label: 'Assume every video online passed government scientific checking' }
          ],
          answer: 'A'
        },
        hints: ['Anyone can upload silly or untrue jokes, AI edits, or adverts to the web freely!', 'Ask: WHO benefits from clicks? Does a trusted expert institution confirm it?', 'Critical checking saves kids from hoaxes cleanly!'],
        explanation: 'Anyone can publish web claims; verifying authority, evidence, and independent sources separates fact from clickbait.'
      },
      {
        id: 'y3_ss_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the acronym in point 1 naming the central chip inside a computer that processes instructions.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['cpu'] },
        hints: ['Read the middle of Point 1.', 'Stands for Central Processing Unit—acting like the computer’s fast logical brain!', '"CPU" executes every app step by step.'],
        explanation: 'The CPU fetches, decodes, and executes instructions billions of times each second.'
      },
      {
        id: 'y3_ss_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'Maya spots someone posting unkind teasing comments about a friend in an after-school group chat. Compare two reactions: joining in silently / laughing emojis vs calling it out kindly / refusing to pass it on / alerting a trusted adult. Why does refusing to forward bullying break the chain?',
        payload: {
          options: [
            { id: 'A', label: 'Forwarding or liking mean posts amplifies hurt widely across digital footprints; supporting the target and alerting adults ends bullying swiftly' },
            { id: 'B', label: 'Because unkind texts turn screens blue automatically' },
            { id: 'C', label: 'Because forwarding messages uses up wireless router paint' },
            { id: 'D', label: 'Because group chats delete themselves after five seconds cleanly' }
          ],
          answer: 'A'
        },
        hints: ['Think of being an "upstander" rather than a passive bystander online!', 'Every screenshot or laugh share multiplies hurt indefinitely online.', 'Kindness, refusing to forward, and supporting peers makes digital spaces safe!'],
        explanation: 'Active upstanding stops digital cruelty spreading while protecting targets safely.'
      }
    ]
  }
];
