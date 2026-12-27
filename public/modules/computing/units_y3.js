/**
 * Year 3 KS2 Computing Study Units (5 Sequenced Units):
 * 1. Inside Tech: Digital Devices, Inputs/Outputs & Branching Databases
 * 2. Robot Recipes: Step-by-Step Sequences & Breaking Big Jobs Apart
 * 3. Make Things Happen! Events & Stop-Frame Animation
 * 4. Pattern Magic: Repeat Loops & Spot the Bug
 * 5. Wi-Fi Connections, Local Networks & Staying Safe Online
 */

export const Y3_COMPUTING_UNITS = [
  // =========================================================================
  // UNIT 1 — Y3 Inside Tech: Computers, Inputs & Outputs
  // =========================================================================
  {
    id: 'comp_unit_y3_digital_devices',
    yearGroup: 'year3',
    topicId: 'comp_y3_digital_devices',
    objectiveId: 'computing.year3.digital_devices',
    domain: 'Computing Systems',
    diagramKind: 'digital_ipo',
    genre: 'KS2 Computing · Everyday Systems',
    title: 'Inside Tech: Computers, Inputs, Outputs & Sorting Trees',
    hook: 'Press the shiny button at a pelican road crossing and wait—inside that yellow box, a tiny hidden computer checks your press, starts a countdown timer, and lights up the green person! Computers aren’t just laptops—they live inside crossings, ovens, and cameras too!',
    takeaways: [
      'Spot digital devices around home & school by checking for Input -> Brain -> Output',
      'Group everyday gadgets neatly as Inputs, Outputs, or Both (like touchscreens!)',
      'Sort animals or objects calmly using playful Yes/No branching databases'
    ],
    deepDive: [
      {
        heading: 'What Makes Something a Digital Device?',
        detail: 'A **digital device** is any machine with a tiny programmable brain (called a **processor**) following stored rules. A wooden spoon or paper storybook is NOT digital because it has no electrical brain or instructions. A washing machine, school tablet, games console, or smart doorbell ALL follow **Input -> Process -> Output**!',
        example: 'Crossing button pressed (Input) -> Timer chip waits cleanly (Process) -> Green crossing light glows + beeps (Output)!'
      },
      {
        heading: 'Inputs, Outputs & Clevertouch Screens',
        detail: '**Inputs** feed clues INTO the computer—keyboard keys, mouse clicks, microphones, cameras, and game-pad buttons. **Outputs** send answers OUT to us—glowing screens, music speakers, glowing LEDs, vibrators, and paper printers! A tablet **touchscreen** is extra clever: it works as BOTH input (your finger tap) AND output (bright pictures)!',
        example: 'Take a tablet selfie: Camera (Input) -> Save & brighten photo (Process) -> Screen displays your grin (Output)!'
      },
      {
        heading: 'Saving Tidily & Branching Trees',
        detail: 'When you finish digital art, naming the file **`volcano-poster`** instead of `Untitled1` lets you find your work again quickly! And to sort tricky groups like dinosaurs or woodland bugs, computing uses a **branching database**—asking clear **Yes or No** questions one step at a time until only ONE answer stays left!',
        example: 'Branching tree: "Does it have wings?" -> Yes -> "Can it sting?" -> Yes -> Wasp!'
      }
    ],
    didYouKnow: [
      'An ordinary modern family car contains over 30 tiny hidden computers checking brakes, lights, doors, and speed sensors cleanly!',
      'Before mouse pointers existed in the 1960s, Douglas Engelbart carved the very first computer mouse prototype out of a small block of wood!'
    ],
    myths: [
      {
        myth: 'Only big laptops and desktop towers with keyboards count as real computers.',
        truth: 'Tablets, games controllers, pedestrian crossings, smart watches, and classroom whiteboards all run digital processors!'
      },
      {
        myth: 'Computers know automatically which Untitled file holds your volcano picture.',
        truth: 'Clear names like `maya-volcano` help both people and search boxes open the exact file straight away.'
      }
    ],
    miniCheck: {
      question: 'Which pair lists ONE clear Input device and ONE clear Output device?',
      options: [
        'Paper ruler (Input) and Wooden pencil (Output)',
        'Microphone (Input) and Headphones (Output)',
        'Monitor screen (Input only) and Keyboard (Output only)'
      ],
      correctIndex: 1,
      explanation: 'A microphone sends voice clues IN, while headphones play music and chimes cleanly OUT to your ears!'
    },
    glossary: [
      { term: 'Digital Device', meaning: 'Machine powered by a computer processor that takes inputs, runs instructions, and gives outputs.', example: 'A tablet, pelican crossing controller, or Micro:bit.' },
      { term: 'Input', meaning: 'Clue or instruction sent INTO a computer from outside (tap, key press, sound, or sensor).', example: 'Pressing jump on a game controller.' },
      { term: 'Output', meaning: 'Result sent OUT from a computer so humans can see, hear, or feel it.', example: 'Pictures on screen, buzzing rumble, or printed pages.' },
      { term: 'Branching Database', meaning: 'Sorting chart that splits items using clear Yes or No questions step by step.', example: 'Guessing pets via "Does it purr? -> Yes/No".' }
    ],
    paragraphs: [
      'A digital device is a machine powered by a tiny computer brain that follows a stored program to do helpful jobs, from classroom tablets to pelican pedestrian crossings and washing machines.',
      'Every computer works smoothly in three steps: inputs send clues inside (like pressing a button, tapping a screen, or speaking into a microphone), the processor thinks, and outputs send answers back out (like glowing pictures, sounds, or spinning motors).',
      'Giving saved work a clear descriptive filename such as volcano-poster instead of Untitled1 helps classmates and computers find the exact file cleanly later.',
      'Branching databases organise objects like dinosaurs or minibeasts using clear yes or no questions at each fork until only one right match remains.'
    ],
    keyWords: ['digital device', 'input', 'processor', 'output', 'branching databases'],
    questions: [
      {
        id: 'y3_dd_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which classroom item is a real **digital device** with inputs, a computer brain, and outputs?',
        payload: {
          options: [
            { id: 'A', label: 'A wooden paintbrush' },
            { id: 'B', label: 'A school tablet computer' },
            { id: 'C', label: 'A paper colouring book' },
            { id: 'D', label: 'A plastic drinking cup' }
          ],
          answer: 'B'
        },
        hints: ['Check Point 1 carefully.', 'Which item runs electricity and follows stored instructions?', 'A school tablet has a touchscreen brain and follows programs!'],
        explanation: 'Tablets contain programmable processors taking touch inputs and showing screen outputs.'
      },
      {
        id: 'y3_dd_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 4 naming charts that sort animals or objects using yes-or-no questions.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['branching databases'] },
        hints: ['Look at the very start of Point 4.', 'Think of tree branches splitting left and right for Yes and No!', '"Branching databases" sort objects cleanly!'],
        explanation: 'Branching databases divide groups cleanly step by step with Yes/No forks.'
      },
      {
        id: 'y3_dd_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Trace how a pelican street crossing button fits the Input -> Process -> Output cycle:',
        payload: {
          sentenceParts: ['When you press the pedestrian crossing button to ask for a green light, that push works as an ', ' sending a signal in.'],
          options: ['input', 'paper poster', 'wooden wheel', 'loudspeaker'],
          answer: 'input'
        },
        hints: ['Check Point 2: clues going INSIDE the box!', 'Pressing a button pushes data IN rather than shining light OUT.', 'Buttons and keyboards are inputs!'],
        explanation: 'Buttons feed human choices directly into the controller computer.'
      },
      {
        id: 'y3_dd_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Pick the device that works as an **Output** sending a result OUT from a computer to you:',
        payload: {
          options: [
            { id: 'A', label: 'A webcam lens watching the room' },
            { id: 'B', label: 'A microphone catching your voice' },
            { id: 'C', label: 'Keyboard letter keys you tap down' },
            { id: 'D', label: 'Speakers playing cheerful celebration music' }
          ],
          answer: 'D'
        },
        hints: ['Check Point 2 and the Input/Process/Output picture.', 'Sound waves coming OUT to your ears are outputs!', 'Microphone, keyboard, and webcam take clues IN; speakers send sound OUT.'],
        explanation: 'Speakers output computer audio cleanly into audible sound.'
      },
      {
        id: 'y3_dd_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Why is a smartphone or iPad **touchscreen** special compared with an ordinary desk mouse?',
        payload: {
          options: [
            { id: 'A', label: 'Because touchscreens print paper envelopes out of glass' },
            { id: 'B', label: 'Because tablets have zero screens inside' },
            { id: 'C', label: 'It acts as BOTH an Input (detecting finger taps) AND an Output (glowing images and text back out)' },
            { id: 'D', label: 'Because desk mice only work on rainy Tuesdays' }
          ],
          answer: 'C'
        },
        hints: ['Think of two jobs happening on one piece of glass!', 'You tap icons WITH your finger (In) AND read words ON the bright glass (Out)!', 'Touchscreens handle both directions smoothly!'],
        explanation: 'Touchscreens layer transparent touch sensors over glowing pixel displays.'
      },
      {
        id: 'y3_dd_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Priya builds a **branching database** to sort fruit: `"Does it grow yellow skin?" -> Yes -> Banana; No -> Apple/Strawberry`. Which question works BEST to separate `Apple` from `Strawberry` next?',
        payload: {
          options: [
            { id: 'A', label: '"Does it have tiny seeds on its outside red skin?" (Clear Yes or No!)' },
            { id: 'B', label: '"Which fruit tastes nicest?" (Opinion—hard to tell!)' },
            { id: 'C', label: '"How many kilograms does a truck weigh?" (Unrelated!)' },
            { id: 'D', label: '"What colour are fruits?" (Not a Yes/No question!)' }
          ],
          answer: 'A'
        },
        hints: ['A branching tree ONLY accepts clear, fair **Yes or No** questions!', 'Taste opinions change per person; outside seeds can be checked cleanly!', 'Ask an observable Yes/No property like outside strawberry seeds!'],
        explanation: 'Objective Yes/No questions prevent muddles inside sorting trees.'
      },
      {
        id: 'y3_dd_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Help Leo save his science work cleanly so he can open it again next week:',
        payload: {
          sentenceParts: ['Choosing a helpful filename like ', ' helps you spot your picture straight away inside your class folder.'],
          options: ['tiger-habitat-poster', 'Untitled99', 'asdfghj', 'file'],
          answer: 'tiger-habitat-poster'
        },
        hints: ['Check Point 3 carefully!', 'Suppose Leo saved 20 files named Untitled1 through Untitled20!', 'Descriptive filenames tell you what lives inside immediately.'],
        explanation: 'Descriptive file names make digital organisation effortless.'
      },
      {
        id: 'y3_dd_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Compare a **digital drawing program** on a tablet with **wax crayons on paper**. Which is one helpful superpower of digital creation?',
        payload: {
          options: [
            { id: 'A', label: 'Digital screens work without saving files permanently' },
            { id: 'B', label: 'Tablets taste sweeter than wax crayons' },
            { id: 'C', label: 'Paper crayons never use electricity, so digital pens cannot draw circles' },
            { id: 'D', label: 'You can tap Undo cleanly, duplicate stickers, recolour shapes, and save copies without crumpling paper' }
          ],
          answer: 'D'
        },
        hints: ['Think how artists tweak mistakes cleanly on a computer vs chalk/crayons!', 'Have you ever loved clicking the backwards Undo arrow?', 'Undo, editing layers, and fast recolouring are classic digital superpowers!'],
        explanation: 'Non-destructive Undo and digital editing let creators experiment boldly.'
      },
      {
        id: 'y3_dd_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Trace an automatic hallway nightlight: when dusk turns dark, the lamp lights up automatically. Match **Input**, **Process**, and **Output** accurately:',
        payload: {
          options: [
            { id: 'A', label: 'Input: LED bulb · Process: Wall socket · Output: Darkness' },
            { id: 'B', label: 'Input: Light sensor reading darkness · Process: Chip checks "Is room dark?" · Output: Bright LED bulb turns on' },
            { id: 'C', label: 'Input: Carpet floor · Process: Window glass · Output: Light sensor' },
            { id: 'D', label: 'Nightlights need zero inputs or circuits' }
          ],
          answer: 'B'
        },
        hints: ['Follow information IN -> BRAIN -> OUT!', 'What senses room light first? What checks the rule? What shines out?', 'Sensors feed in -> processor thinks -> LED bulb shines out!'],
        explanation: 'Real-world embedded computers run Input (sensor) -> Process (decision) -> Output (action).'
      },
      {
        id: 'y3_dd_q10', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 2 naming the computer part that "thinks" between inputs and outputs.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['processor'] },
        hints: ['Read the middle of Point 2 carefully.', 'Inputs feed inside, outputs come out—who sits in the middle?', '"processor" is the clever thinking brain inside!'],
        explanation: 'The processor (CPU) executes stored rules on incoming data.'
      },
      {
        id: 'y3_dd_q11', tier: 3, interactionMode: 'mcq',
        promptText: 'Sam tries testing his branching tree for woodland animals (`Owl, Fox, Worm, Frog`). Suddenly it stops working because Question 2 asks: `"How many legs does it have?"` Why did that break his branching chart?',
        payload: {
          options: [
            { id: 'A', label: 'Because computers cannot count to 4 legs' },
            { id: 'B', label: 'Because owls hide behind branches at night' },
            { id: 'C', label: 'Yes/No branching forks need TWO branches (Yes vs No)—answering 0, 2, or 4 isn’t Yes or No!' },
            { id: 'D', label: 'Because worms count as plants' }
          ],
          answer: 'C'
        },
        hints: ['How many arrows lead out of every question box in a binary tree?', 'Only TWO: Yes and No! ("Does it have four legs?" -> Yes/No works cleanly!).', 'Yes/No phrasing keeps tree forks uncluttered!'],
        explanation: 'Binary branching trees require two-way Yes/No questions at each decision node.'
      },
      {
        id: 'y3_dd_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'You record a 10-second guitar tune onto a tablet microphone, trim off the quiet silence at the start, and add echo effects before pressing Save. Which steps show **Processing**?',
        payload: {
          options: [
            { id: 'A', label: 'Trimming silence and computing echo wave effects inside the audio app before saving' },
            { id: 'B', label: 'Carrying your wooden guitar case across the hall' },
            { id: 'C', label: 'Listening through headphones afterwards' },
            { id: 'D', label: 'Plugging the tablet charger in at bedtime' }
          ],
          answer: 'A'
        },
        hints: ['Separate recording IN (microphone), playing OUT (speakers), and CHANGING the data inside!', 'Trimming and adding echo modifies the digital sound numbers!', 'Processing transforms stored inputs cleanly!'],
        explanation: 'Audio trimming and digital filtering transform recorded data inside the CPU.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Y3 Robot Recipes: Step-by-Step Sequences
  // =========================================================================
  {
    id: 'comp_unit_y3_algorithms',
    yearGroup: 'year3',
    topicId: 'comp_y3_algorithms',
    objectiveId: 'computing.year3.algorithms',
    domain: 'Computer Science',
    diagramKind: 'algo_sequence',
    genre: 'KS2 Computing · Step-by-Step Play',
    title: 'Robot Recipes: Exact Sequences & Breaking Big Jobs Apart',
    hook: 'Imagine asking a super-literal robot to make jam toast for breakfast—and watching it smear strawberry jam straight onto the plastic bread wrapper because you forgot to write "Take two slices out first"! Robots follow steps literally one by one!',
    takeaways: [
      'Write fun step-by-step algorithms like literal recipes for human robots or Bee-Bots',
      'See why step order (Sequence) swaps everything—just like socks BEFORE shoes!',
      'Split giant projects into small joyful mini-jobs (Decomposition)'
    ],
    deepDive: [
      {
        heading: 'Algorithms: Clear Step-by-Step Recipes',
        detail: 'An **algorithm** sounds posh, yet it simply means a clear, ordered list of steps to solve a puzzle—even away from a screen! Teaching a friend how to draw a crazy monster, fold a paper aeroplane, or guide **Pip the Bee-Bot** across a treasure carpet ALL use exact algorithms!',
        example: 'Good robot command: "Move forward 2 squares -> Quarter-turn Right -> Move forward 1 square." Crisp and clear!'
      },
      {
        heading: 'Sequence Matters! (Socks Before Shoes)',
        detail: 'Computers and floor robots have ZERO common sense—they obey **sequence** (exact step order) blindly from top to bottom. Put `[Shoes On -> Socks On]` and your socks end up stretched clumsily OVER your trainers! On a grid, **`Forward 2 -> Turn Right`** lands on a completely different square from **`Turn Right -> Forward 2`**!',
        example: 'Check the Robot Sequence SVG: swapping Turn Right before Forward sends the bot onto a whole new path!'
      },
      {
        heading: 'Breaking Big Jobs Into Mini Pieces (Decomposition)',
        detail: 'Building an enormous space game or a giant Lego castle feels tricky all at once! Smart coders practise **decomposition**—chopping one giant task into friendly bite-sized jobs: Job 1 build the walls, Job 2 add the drawbridge, Job 3 fly the flag! Every mini-job feels quick and fun!',
        example: 'Split "Make Jam Toast": 1. Open bread bag · 2. Toast slices · 3. Spread butter · 4. Spread jam!'
      }
    ],
    didYouKnow: [
      'The word *algorithm* comes from 9th-century scholar Muhammad ibn Musa al-Khwarizmi, whose step-by-step maths books sparked clear modern problem-solving!',
      'Wait—you don’t even need a tablet to practise real computing! UK classes play *Barefoot Unplugged* robot games using masking-tape floor grids and arrow cards!'
    ],
    myths: [
      {
        myth: 'Floor robots can guess what you meant even if you skip small obvious steps.',
        truth: 'Robots NEVER guess! Missing even one tiny "Open jar lid" step makes a literal robot bump glass!'
      },
      {
        myth: 'Good programmers write huge whole games in one giant frantic sitting without breaking tasks down.',
        truth: 'Pros split giant challenges into small cheerful steps so every single part works smoothly!'
      }
    ],
    miniCheck: {
      question: 'Pip the Bee-Bot stands on Square A1 facing UP (North). You tap `[Forward 2] -> [Quarter-Turn Right] -> [Forward 1]`. Wait—a shiny puddle sits 2 squares UP! What happened?',
      options: [
        'Pip turned into a dragon automatically.',
        'Pip jumped right over the ceiling without getting wet.',
        'Pip stepped onto the puddle BEFORE turning Right! Swap the Turn earlier to stay dry!'
      ],
      correctIndex: 2,
      explanation: 'Acting out each card step-by-step catches sequence mix-ups calmly before Pip even moves!'
    },
    glossary: [
      { term: 'Algorithm', meaning: 'A clear set of step-by-step instructions for completing a job or solving a puzzle.', example: 'Recipe steps to bake cupcakes cleanly.' },
      { term: 'Sequence', meaning: 'Exact top-to-bottom order steps are carried out by a robot or program.', example: 'Socks first, THEN trainers!' },
      { term: 'Decomposition', meaning: 'Breaking one big daunting job into friendly small bite-sized tasks.', example: 'Designing a castle by tackling gate, walls, and flags separately.' },
      { term: 'Prediction', meaning: 'Reading arrows aloud and pointing where a robot will finish BEFORE pressing Go.', example: 'Tracing "Up 2, Right 1" on paper with your finger first.' }
    ],
    paragraphs: [
      'An algorithm is simply a clear, step-by-step set of instructions for completing a job—like a cooking recipe, brushing your teeth, or guiding a floor robot across treasure squares.',
      'Sequence means putting instructions in the exact right order, because literal robots follow steps one after another without guessing what you meant.',
      'Decomposition sounds like a big word, yet it just means breaking one huge project—such as building a Lego castle or baking cupcakes—into smaller bite-sized jobs.',
      'Before running a robot path, smart coders act out the arrows themselves one step at a time to spot any muddled turn or missing step playfully.'
    ],
    keyWords: ['algorithm', 'sequence', 'decomposition', 'prediction'],
    questions: [
      {
        id: 'y3_alg_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'You tell the Jam Sandwich Robot: `"Put strawberry jam onto bread."` Instantly it squishes jam right onto the closed plastic bread bag! Which missed instruction fixes the **algorithm**?',
        payload: {
          options: [
            { id: 'A', label: 'Paint the bread wrapper blue' },
            { id: 'B', label: 'Shout louder at the kitchen robot' },
            { id: 'C', label: 'Add the exact earlier steps: "Open bread bag twist-tie and take two slices out onto a plate first!"' },
            { id: 'D', label: 'Throw away the butter knife' }
          ],
          answer: 'C'
        },
        hints: ['Remember: robots NEVER guess hidden steps you forgot to say!', 'Before spreading jam on slices, the bread has to leave the wrapper!', 'Make opening the bread packet and plating two slices crystal clear!'],
        explanation: 'Unambiguous recipes make every hidden human assumption explicit.'
      },
      {
        id: 'y3_alg_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single computing word in point 2 meaning putting instructions in the exact right order.',
        payload: { paraCue: 'Point 2', acceptedAnswers: ['sequence'] },
        hints: ['Check the first word of Point 2.', 'Just like dressing in order: vest -> shirt -> jumper!', '"Sequence" keeps every step ordered cleanly.'],
        explanation: 'Exact sequence ensures commands execute in the intended order.'
      },
      {
        id: 'y3_alg_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Think about morning dressing rules (`Socks then Trainers`):',
        payload: {
          sentenceParts: ['Pulling trainers on BEFORE socks breaks the morning algorithm because steps happened in the ', '.'],
          options: ['wrong sequence order', 'wrong wall colour', 'rainiest season', 'loudest speaker'],
          answer: 'wrong sequence order'
        },
        hints: ['The same two steps happened, just swapped!', 'Swapping step 1 and step 2 changes the final outcome!', 'Sequence order matters!'],
        explanation: 'Even identical commands produce completely different outcomes when reordered.'
      },
      {
        id: 'y3_alg_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Pip the Bee-Bot starts facing UP (North) on square 1. You press `[Forward 1] -> [Quarter-Turn Right] -> [Forward 2]`. Which direction is Pip pointing now, and how many squares did Pip move forward?',
        payload: {
          options: [
            { id: 'A', label: 'Facing RIGHT (East), moved 3 squares forward total' },
            { id: 'B', label: 'Facing UP (North), moved 1 square' },
            { id: 'C', label: 'Facing LEFT (West), moved 5 squares' },
            { id: 'D', label: 'Facing DOWN (South), moved 0 squares' }
          ],
          answer: 'A'
        },
        hints: ['Point your hand UP like Pip! Step forward 1 -> turn one quarter-turn to your RIGHT hand (East) -> step 2 more!', 'Count all forward arrows: 1 + 2 = 3 squares!', 'Facing East, 3 squares total!'],
        explanation: 'Quarter-turn Right turns North cleanly to East while Forward counts add up (1 + 2 = 3).'
      },
      {
        id: 'y3_alg_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Maya’s table wants to plan the best Year 3 Summer Picnic! They split it cleanly into 4 mini-jobs: Leo packs sandwiches, Sam paints welcome signs, Priya gathers playground games, Maya checks water bottles. Which helpful skill are they using?',
        payload: {
          options: [
            { id: 'A', label: 'Turning off the school projector' },
            { id: 'B', label: 'Deleting every sandwich recipe' },
            { id: 'C', label: 'Guessing blindly without teamwork' },
            { id: 'D', label: 'Decomposition — breaking one big exciting project into friendly manageable jobs' }
          ],
          answer: 'D'
        },
        hints: ['Check Point 3 and Deep Dive 3!', 'Splitting one big task into smaller bite-sized pieces makes any project fun!', 'That skill is decomposition!'],
        explanation: 'Decomposition divides overwhelming big challenges into tidy buildable pieces.'
      },
      {
        id: 'y3_alg_q06', tier: 2, interactionMode: 'cloze',
        promptText: 'Predict what changes between Script A and Script B on screen:',
        payload: {
          sentenceParts: ['Script A (`Show Sprite -> Say "Boo!" -> Wait 2s`) vs Script B (`Say "Boo!" -> Wait 2s -> Show Sprite`) act differently because changing ', ' swaps when the character appears.'],
          options: ['sequence order', 'monitor brightness', 'keyboard plugs', 'battery size'],
          answer: 'sequence order'
        },
        hints: ['Same three blocks—just shifted around!', 'In Script B, the hidden ghost speaks while invisible BEFORE appearing!', 'Changing sequence changes timing and story logic!'],
        explanation: 'Top-to-bottom sequence governs exact visual timing.'
      },
      {
        id: 'y3_alg_q07', tier: 2, interactionMode: 'mcq',
        promptText: 'A friendly cat sits on square A1 facing RIGHT (East). Treasure gleams on B2 (one square East, then one square Up!). Which arrow card recipe reaches B2 without bumping walls?',
        payload: {
          options: [
            { id: 'A', label: '[Quarter-Turn Right] -> [Forward 3]' },
            { id: 'B', label: '[Forward 1] -> [Quarter-Turn Left] -> [Forward 1]' },
            { id: 'C', label: '[Backward 2] -> [Quarter-Turn Left]' },
            { id: 'D', label: '[Spin 4 times] -> [Stay still]' }
          ],
          answer: 'B'
        },
        hints: ['Stand facing RIGHT (East) with your pencil! Go Forward 1 square East first!', 'Now to look UP (North) from facing East, turn Quarter-Left, then Forward 1!', 'Follow Forward 1 -> Quarter-Turn Left -> Forward 1 cleanly!'],
        explanation: 'Step 1 moves East, Quarter-Turn Left pivots North, and Step 1 lands cleanly on B2.'
      },
      {
        id: 'y3_alg_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Ben writes instructions for drawing a simple smiling face on paper: `"Step 1: Draw a big circle. Step 2: Add two dots near the top for eyes. Step 3: Draw a curved upward smile underneath."` What makes this a great **algorithm**?',
        payload: {
          options: [
            { id: 'A', label: 'Each step is short, clear, unambiguous, and follows a helpful drawing order' },
            { id: 'B', label: 'Because algorithms must have 500 pages of secret symbols' },
            { id: 'C', label: 'Because only red pens work in algorithms' },
            { id: 'D', label: 'Because you can swap Step 3 and Step 1 blindly' }
          ],
          answer: 'A'
        },
        hints: ['Can another Year 3 pupil follow Ben’s exact steps and get a smiling face every time?', 'Clarity + exact helpful sequence = strong algorithm!', 'Algorithms work best when crystal simple!'],
        explanation: 'Clear, ordered steps give reliable repeatable results.'
      },
      {
        id: 'y3_alg_q09', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single computing word in point 3 meaning chopping one huge project into smaller bite-sized jobs.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['decomposition'] },
        hints: ['Look at the very first word of Point 3.', 'Opposite of building one giant blob—you decompose it into pieces!', '"decomposition" makes complex coding friendly!'],
        explanation: 'Decomposition reduces complexity cleanly by tackling sub-problems one by one.'
      },
      {
        id: 'y3_alg_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Pip’s treasure path says `[Forward 2 -> Quarter-Turn LEFT -> Forward 1]`, yet when Sam walks it on the carpet he turns away from the chest instead of toward it! Which ONE quick fix rescues Sam’s path?',
        payload: {
          options: [
            { id: 'A', label: 'Double every forward step to Forward 10' },
            { id: 'B', label: 'Throw the whole Bee-Bot into the cupboard' },
            { id: 'C', label: 'Leave the two Forward cards alone and gently change ONLY Quarter-Turn Left into Quarter-Turn Right' },
            { id: 'D', label: 'Add 6 extra random turns' }
          ],
          answer: 'C'
        },
        hints: ['Walking the steps yourself ("prediction"!) caught the exact wrong arrow card!', 'Only the turning direction went left instead of right!', 'Changing one tiny mistake saves the whole working recipe!'],
        explanation: 'Tracing step-by-step helps coders pinpoint single turns cleanly without deleting good work.'
      },
      {
        id: 'y3_alg_q11', tier: 3, interactionMode: 'mcq',
        promptText: 'Watch Leo’s penguin joke script:\n`[Say "Knock knock!" -> Say "Who’s there?" -> Wait 2 seconds]`.\nWhen Leo presses Play, `"Knock knock!"` flashes away instantly before anyone can read it! Why?',
        payload: {
          options: [
            { id: 'A', label: 'Because penguins cannot speak English in Year 3' },
            { id: 'B', label: 'The computer switched from bubble 1 to bubble 2 in a tiny blink—Wait 2 seconds belongs IN BETWEEN the two speech blocks!' },
            { id: 'C', label: 'Because Wait blocks always delete speech bubbles completely' },
            { id: 'D', label: 'Because screens stay frozen until midnight' }
          ],
          answer: 'B'
        },
        hints: ['Trace line 1 -> line 2 -> line 3 at lightning computer speed!', 'Notice the pause currently sits AFTER both lines already happened!', 'Placing Wait 2s in the middle lets friends read line 1 first!'],
        explanation: 'Computers run consecutive blocks instantaneously unless pauses sit directly between outputs.'
      },
      {
        id: 'y3_alg_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'You decompose making a **digital animated birthday card**: which order makes the cleanest plan before coding?',
        payload: {
          options: [
            { id: 'A', label: 'Print blank sheets first without coding anything' },
            { id: 'B', label: 'Code 50 random confetti explosions onto a blank white void and hope' },
            { id: 'C', label: 'Turn off the computer before sketching any idea' },
            { id: 'D', label: '1. Choose party background -> 2. Add cake sprite -> 3. Code glowing candles -> 4. Add cheer tune' }
          ],
          answer: 'D'
        },
        hints: ['Think of building from big scenery -> main character -> fun polish!', 'Scene -> Sprite -> Action -> Sound keeps projects organised!', 'A tidy step-by-step plan avoids chaos.'],
        explanation: 'Structured decomposition lets creators layer backgrounds, characters, and interactions cleanly.'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — Y3 Make Things Happen! Events & Animation
  // =========================================================================
  {
    id: 'comp_unit_y3_events_animation',
    yearGroup: 'year3',
    topicId: 'comp_y3_events_animation',
    objectiveId: 'computing.year3.events_animation',
    domain: 'Programming & Media',
    diagramKind: 'event_triggers',
    genre: 'KS2 Computing · Interactive Coding',
    title: 'Make Things Happen! Events & Stop-Frame Animation',
    hook: 'Flick the corner of a chunky notebook drawn with 12 hopping stick-figures and watch the drawing magically jump to life! Now add magic buttons (`When Green Flag Clicked`, `When Space Pressed`) so YOU control the show!',
    takeaways: [
      'Use yellow Event triggers (`When Flag Clicked`, `When Key Pressed`, `When Tapped`) to wake scripts up',
      'Animate sprites cleanly using Costume switches plus short `Wait` pauses',
      'Direct joyful stop-frame flipbook motion with small steady frame nudges'
    ],
    deepDive: [
      {
        heading: 'Events: Magic Starting Triggers',
        detail: 'In Scratch or ScratchJr, blocks waiting alone on screen do nothing until an **event** kicks them off! Common triggers say **`When Green Flag Clicked`** (start show), **`When Space Key Pressed`** (make frog leap), or **`When This Sprite Clicked`** (open secret chest!). Because each event hat listens separately, arrow keys steer your ship while Space plays chimes at the very same instant!',
        example: 'Look at the Events SVG: three separate yellow trigger hats happily control Jump, Chirp, and Dance independently!'
      },
      {
        heading: 'Costume Switches & Flipbook Animation',
        detail: 'To make a cartoon bird flap its wings on screen, draw **Costume 1 (wings up)** and **Costume 2 (wings down)**. Then swap `[Next Costume -> Wait 0.2s -> Next Costume]`. Without that tiny **Wait** pause, a tablet switches all costumes faster than one blink and your bird looks completely frozen!',
        example: 'Tiny 0.2-second pauses between costumes give human eyes smooth flapping motion!'
      },
      {
        heading: 'Stop-Frame Animation Tricks (Onion-Skinning)',
        detail: 'Filmmakers making *Wallace & Gromit* or Lego movies use **stop-frame animation**: pose a figure, snap photo 1, nudge its arm JUST a tiny bit (`1 cm`), snap photo 2, and play back 12 photos per second! Helpful **onion-skinning** shows a faint shadow of the last photo so movements never jump wildly across screen.',
        example: 'Big giant leaps between photos make characters teleport; tiny nudges glide smoothly!'
      }
    ],
    didYouKnow: [
      'Classic Disney hand-drawn cartoons and claymation films show roughly 12 to 24 still pictures every single second to fool eyes into seeing smooth movement!',
      'At the start of Aardman’s *Wallace & Gromit* filming, animators moved clay eyelids by fractions of a millimetre just using tiny wooden toothpicks!'
    ],
    myths: [
      {
        myth: 'Clicking the Green Flag automatically runs loose blocks sitting unattached at the bottom of your screen.',
        truth: 'Blocks only wake up when snapped tightly beneath a matching Event Hat trigger (or double-tapped to test)!'
      },
      {
        myth: 'Big huge jumps between stop-frame photos make animations faster and smoother.',
        truth: 'Big leaps create jerky teleports! Tiny patient nudges per frame look silky smooth!'
      }
    ],
    miniCheck: {
      question: 'Tom drops `[Move 20 steps -> Next Costume]` in his Scratch project, clicks the Green Flag, and... nothing moves! What did Tom forget?',
      options: [
        'He forgot to snap a yellow Event trigger hat like `When Green Flag Clicked` cleanly on top!',
        'He needs to shake his iPad upside down.',
        'Costumes only work on paper notebooks.'
      ],
      correctIndex: 0,
      explanation: 'Scripts need a clear starting Event hat so the computer knows WHICH trigger should wake them!'
    },
    glossary: [
      { term: 'Event', meaning: 'A starter trigger—like clicking a flag, pressing a key, or tapping a sprite—that wakes a script up.', example: 'When Space Key Pressed -> Jump!' },
      { term: 'Costume', meaning: 'Different drawing poses stored inside ONE sprite so you can flip between poses for movement.', example: 'Dragon wings-up pose vs wings-down pose.' },
      { term: 'Stop-Frame Animation', meaning: 'Film method taking still photos one tiny nudge at a time and playing them quickly back to back.', example: 'Lego knights marching frame by frame across a desk.' },
      { term: 'Onion-Skinning', meaning: 'Faint ghost outline of your previous frame shown while posing the next frame cleanly.', example: 'Keeping feet grounded gently while only raising a waving arm.' }
    ],
    paragraphs: [
      'An event is a signal trigger—such as clicking the Green Flag, tapping a character, or pressing the Space key—that wakes up a script and tells code exactly when to begin.',
      'Wait blocks add short pauses between costumes or speech lines so animations move smoothly like a flicked paper flipbook instead of flickering faster than human eyes can spot.',
      'Stop-frame animation creates the illusion of smooth motion by taking one tiny nudge or costume switch per still picture and playing all frames quickly back to back.',
      'Using different event hats lets one game hero obey arrow keys for steering while pressing Space fires sparkles at the very same time.'
    ],
    keyWords: ['event', 'costumes', 'Wait blocks', 'stop-frame animation', 'event hats'],
    questions: [
      {
        id: 'y3_ev_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Which yellow block sits at the top of a script to make a sprite wave ONLY when the player taps directly on it?',
        payload: {
          options: [
            { id: 'A', label: 'Turn off monitor power' },
            { id: 'B', label: 'Wait 10 seconds' },
            { id: 'C', label: 'Hide sprite forever' },
            { id: 'D', label: 'When this sprite clicked' }
          ],
          answer: 'D'
        },
        hints: ['Check Deep Dive 1!', 'Look for the Event trigger listening specifically for a click/tap on THAT character!', '`When this sprite clicked` waits calmly until tapped!'],
        explanation: 'Sprite-click events create fun interactive buttons, chests, and talking characters.'
      },
      {
        id: 'y3_ev_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 naming a signal trigger (like pressing Space or clicking Green Flag) that wakes a script up.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['event'] },
        hints: ['Look at the opening words of Point 1.', 'Starts with e—every interactive trigger is an...', '"event" sparks code into action!'],
        explanation: 'Events connect real user actions cleanly to matching scripts.'
      },
      {
        id: 'y3_ev_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Complete how cartoon characters appear to walk across a Scratch stage:',
        payload: {
          sentenceParts: ['Flipping quickly between two slightly different character drawings called ', ' tricks our eyes into seeing smooth walking steps.'],
          options: ['costumes', 'printer wires', 'passwords', 'rulers'],
          answer: 'costumes'
        },
        hints: ['Check Glossary & Deep Dive 2!', 'Leg-forward pose 1 -> leg-back pose 2 inside one sprite!', 'Sprites swap between Costumes!'],
        explanation: 'Rapidly alternating sprite costumes drives classic 2D animation.'
      },
      {
        id: 'y3_ev_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Maya connects `[Next Costume] -> [Move 15 Steps]` onto her puppy character with NO yellow Event Hat block snapped above it. When she presses the Green Flag, why does nothing happen?',
        payload: {
          options: [
            { id: 'A', label: 'Because puppies refuse walking on green grass backgrounds' },
            { id: 'B', label: 'Without an Event Hat trigger above them, the program doesn’t know WHEN those blocks should start!' },
            { id: 'C', label: 'Because 15 steps equals zero pixels' },
            { id: 'D', label: 'Because speakers turned off' }
          ],
          answer: 'B'
        },
        hints: ['Check Myths & Mini Check!', 'Every script waits quietly until an Event Hat wakes it!', 'Attach `When Green Flag Clicked` right on top!'],
        explanation: 'Unattached blocks sit idle until connected to a firing event trigger.'
      },
      {
        id: 'y3_ev_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Leo tests `[Switch to Costume 1 -> Switch to Costume 2]` expecting a waving flag, yet ONLY Costume 2 ever shows up! Which missing block solves this?',
        payload: {
          options: [
            { id: 'A', label: 'Add a short Wait block (e.g. Wait 0.2 seconds) BETWEEN Costume 1 and Costume 2 so eyes catch both poses!' },
            { id: 'B', label: 'Delete Costume 1 permanently' },
            { id: 'C', label: 'Press Space 100 times manually' },
            { id: 'D', label: 'Make the sprite completely invisible' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 carefully!', 'Computers swap costumes in thousandths of a second—far faster than human eyes!', 'Adding short `Wait` pauses reveals flipbook movement!'],
        explanation: 'Small Wait delays match fast microchip execution cleanly to human eye perception.'
      },
      {
        id: 'y3_ev_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'A rocket sprite has TWO separate Event scripts side-by-side:\n1. When Up Arrow Pressed -> Move Up 10\n2. When Space Pressed -> Play Rocket Whoosh Sound.\nWhat happens when the player ONLY taps Up Arrow?',
        payload: {
          options: [
            { id: 'A', label: 'Neither script works because two hats cannot live on one sprite' },
            { id: 'B', label: 'Both scripts fire blindly and crash' },
            { id: 'C', label: 'The rocket glides up 10 steps silently, while the Space script stays patiently waiting for Space' },
            { id: 'D', label: 'Space turns into a keyboard mouse' }
          ],
          answer: 'C'
        },
        hints: ['Check Point 4 carefully!', 'Each yellow Event Hat wakes ONLY when its OWN specific trigger fires!', 'Multiple independent events let one game hero move, jump, and chirp smoothly!'],
        explanation: 'Independent event listeners enable responsive multi-action game controls.'
      },
      {
        id: 'y3_ev_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Check why tiny camera bumps ruin Lego stop-frame movies:',
        payload: {
          sentenceParts: ['Keeping the tablet still on a stand while seeing a faint ghost shadow of the previous frame—known as ', '—prevents models from jumping unexpectedly.'],
          options: ['onion-skinning', 'loud-beeping', 'speed-typing', 'file-deleting'],
          answer: 'onion-skinning'
        },
        hints: ['Check Deep Dive 3 and Glossary!', 'Named after translucent paper layers lets you line up frame 2 smoothly over frame 1!', 'Animators love onion-skinning!'],
        explanation: 'Onion-skinning preserves visual continuity across stop-frame frames.'
      },
      {
        id: 'y3_ev_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'A Crab and a Starfish both share `When Green Flag Clicked` scripts to tell a joke. Immediately when Flag is pressed, BOTH speech bubbles pop up simultaneously on top of each other! How can you fix timing cleanly?',
        payload: {
          options: [
            { id: 'A', label: 'Delete the Starfish completely' },
            { id: 'B', label: 'Give Starfish a Wait 2 seconds pause before replying so Crab finishes speaking line 1 first' },
            { id: 'C', label: 'Paint both speech bubbles black' },
            { id: 'D', label: 'Press Stop immediately' }
          ],
          answer: 'B'
        },
        hints: ['Think of actors reading lines in a school play!', 'Actor 2 waits silently while Actor 1 delivers the opening line!', 'Adding a coordinated Wait (or Broadcast signal) stops awkward talking-over!'],
        explanation: 'Staggered pauses or message broadcasts coordinate multi-sprite storytelling.'
      },
      {
        id: 'y3_ev_q09', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 3 naming films made by taking still photos one tiny nudge at a time.',
        payload: { paraCue: 'Point 3', acceptedAnswers: ['stop-frame animation'] },
        hints: ['Check the very start of Point 3!', 'Stop... move clay slightly... snap photo!', '"stop-frame animation" builds movies frame by frame.'],
        explanation: 'Stop-frame animation creates smooth movement out of sequential still photos.'
      },
      {
        id: 'y3_ev_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'When would `When This Sprite Clicked` be a MUCH smarter choice than `When Green Flag Clicked` in a rainforest explorer game?',
        payload: {
          options: [
            { id: 'A', label: 'To delete sounds forever' },
            { id: 'B', label: 'To prevent anyone from ever pressing keys on a keyboard' },
            { id: 'C', label: 'To freeze all animals immediately at 0 seconds' },
            { id: 'D', label: 'To make hidden fact bubbles pop up ONLY when the player chooses to tap an interesting tree frog or parrot' }
          ],
          answer: 'D'
        },
        hints: ['Imagine ALL 6 animals popping giant fact speeches up at once the second you load the page!', 'Waiting for clicks gives the player calm control to explore at their own pace!', 'Event choices shape joyful user experience!'],
        explanation: 'User-driven click triggers keep interactive exploration tidy and uncluttered.'
      },
      {
        id: 'y3_ev_q11', tier: 3, interactionMode: 'mcq',
        promptText: 'Sam takes just 3 stop-frame photos of his toy racing car: start of desk, middle of desk, far end of desk. When played back fast, the car flickers strangely across the desk! How can Sam upgrade his next take?',
        payload: {
          options: [
            { id: 'A', label: 'Wave the tablet camera wildly between snaps' },
            { id: 'B', label: 'Take only 1 photo of an empty desk' },
            { id: 'C', label: 'Take 15–20 tiny calm nudges across the desk with the camera locked steady in one spot!' },
            { id: 'D', label: 'Turn room lights completely off' }
          ],
          answer: 'C'
        },
        hints: ['Compare 3 giant leaps vs 20 tiny smooth steps!', 'Steady tripod/holder + small consistent movements = cinema smoothness!', 'More smaller frames build believable glide!'],
        explanation: 'Small spatial increments across many frames yield smooth natural motion.'
      },
      {
        id: 'y3_ev_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'A pupil wants to turn the screen into a mini playable piano using keys **A, S, D**—each playing a musical note AND briefly glowing bright gold before turning normal again. Which script pattern fits every key cleanly?',
        payload: {
          options: [
            { id: 'A', label: 'When Key [A/S/D] Pressed -> Switch Costume to Glow -> Play Note -> Wait 0.2s -> Switch Costume back to Normal' },
            { id: 'B', label: 'Put all 3 sounds jammed inside one Wait 100s block' },
            { id: 'C', label: 'Switch Costume to Glow and never change back' },
            { id: 'D', label: 'Run loops with zero sound blocks' }
          ],
          answer: 'A'
        },
        hints: ['Combine Event trigger + Costume flash + Audio + Reset back to Normal!', 'Remember: turning light OFF cleanly at the end gets the key ready for the next tap!', 'Event -> Glow -> Play Note -> Wait -> Back to Normal keeps every key ready!'],
        explanation: 'Pairing key triggers with brief costume feedback resets state smoothly for repeated play.'
      }
    ]
  },

  // =========================================================================
  // UNIT 4 — Y3 Pattern Magic: Repeat Loops & Spot the Bug
  // =========================================================================
  {
    id: 'comp_unit_y3_loops',
    yearGroup: 'year3',
    topicId: 'comp_y3_loops',
    objectiveId: 'computing.year3.loops',
    domain: 'Computer Science',
    diagramKind: 'loop_flow',
    genre: 'KS2 Computing · Patterns & Loops',
    title: 'Pattern Magic: Repeat Loops & Spot the Bug',
    hook: 'Want a robot dancer to Clap, Jump, and Spin FOUR times in a row? Would you rather copy-paste 12 messy blocks—or drop just 3 blocks neatly inside ONE magic `Repeat 4` loop?! And now that you know sequences and events, you’re ready to spot tiny bugs cleanly too!',
    takeaways: [
      'Spot repeating patterns inside dances, songs & simple four-sided squares',
      'Choose calmly between Counted Loops (`Repeat N`) and Endless Loops (`Forever`)',
      'Now spot & fix beginner bugs cleanly—like putting ending words INSIDE a repeat loop!'
    ],
    deepDive: [
      {
        heading: 'Pattern Magic: Why Loops Make Code Short & Tidy',
        detail: 'Programmers look like detectives for **repeating patterns**—such as `Clap, Clap, Spin` in a playground dance or `Move 5, Turn Quarter-Right` repeated 4 times for a square! Wrapping those blocks inside ONE **`Repeat 4`** loop cuts bloated code dramatically and lets you change `Move 5` to `Move 8` in one quick tap!',
        example: 'See the Loop SVG: 8 clunky blocks shrink cleanly into 1 cheerful `REPEAT 4` loop!'
      },
      {
        heading: 'Counted (`Repeat N`) vs Endless (`Forever`) Loops',
        detail: 'A **counted loop** (`Repeat 4 times`) stops cleanly when finished so blocks snapped underneath can run next—perfect for squares, 3 frog hops, or clapping songs. An **endless loop** (`Forever`) keeps humming until you hit Stop—perfect for blinking lighthouse lamps or gently floating clouds!',
        example: 'Wait—never drop `Say "Blast Off!"` inside a countdown loop, or your rocket shouts Blast Off three separate times!'
      },
      {
        heading: 'Gentle Beginner Debugging: Spot & Fix the Bug!',
        detail: 'Now that you understand inputs, sequences, events, and loops, unexpected glitches—called **bugs**—become fun puzzles instead of scary mistakes! Calm **debugging** means stepping through blocks one by one to fix classic mix-ups: missing `Wait` pauses between drum beats, forgetting `Pen Down` BEFORE a loop, or dropping ending text inside loop jaws.',
        example: 'Putting `Wait 0.5s` inside `Repeat 4 [Play Drum]` stops 4 beats from mushing into 1 loud blur!'
      }
    ],
    didYouKnow: [
      'Ada Lovelace—working in London way back in 1843—was the world’s first computer programmer and explained how "loops" let machines repeat patterns without tiring!',
      'Pop songs love loops too: repeating verses and choruses work just like musical `Repeat` blocks!'
    ],
    myths: [
      {
        myth: 'Using a `Repeat 4` loop makes a robot skip sides or walk faster than 4 identical blocks.',
        truth: 'The robot walks the EXACT same 4 sides—loops simply keep the programmer’s script neat, compact, and easy to edit!'
      },
      {
        myth: 'Good programmers never write bugs in their scripts.',
        truth: 'Every single programmer—even adults at NASA and game studios!—writes bugs daily and calmly fixes them step by step!'
      }
    ],
    miniCheck: {
      question: 'Leo wants his dragon to flap its wings 3 times, THEN fly home once. Oops—he snapped `[Flap Wings]` inside a `FOREVER` loop instead of `REPEAT 3`! What happens?',
      options: [
        'The dragon flaps three times and flies twice as quickly.',
        'The dragon flaps endlessly forever and NEVER reaches the fly-home block underneath!',
        'The dragon draws a purple hexagon straight away.'
      ],
      correctIndex: 1,
      explanation: 'Forever loops never exit down to commands stacked underneath—use counted Repeat N when things happen next!'
    },
    glossary: [
      { term: 'Repeat Loop', meaning: 'Coding bracket running inner steps automatically without messy copy-pasting.', example: 'Repeat 4 [Forward 5, Turn Quarter-Right] draws a square.' },
      { term: 'Count-Controlled Loop', meaning: 'Loop repeating an exact number of cycles (`Repeat 4`) before passing below.', example: 'Jumping 3 times then bowing.' },
      { term: 'Forever Loop', meaning: 'Endless loop continuing nonstop until the Stop button gets pressed.', example: 'Clouds floating gently behind a castle.' },
      { term: 'Debugging', meaning: 'Calmly reading steps line by line to spot and repair funny mistakes ("bugs").', example: 'Moving Pen Down before a square loop starts.' }
    ],
    paragraphs: [
      'When programmers spot repeating steps—such as clapping three times in a dance or drawing all four equal edges of a square—wrapping those actions inside a repeat loop removes messy copy-paste blocks.',
      'Count-controlled loops (Repeat N times) finish neatly after N turns so code underneath can run next, whereas infinite loops (Forever) keep going endlessly for flashing beacons or drifting clouds.',
      'Putting repeated square steps (Move Forward, Turn Right one quarter-turn) inside Repeat 4 keeps code tidy so changing the side length once updates every single edge automatically.',
      'Now that you know sequence, events, and loops, debugging means calmly reading each block line by line to spot and fix funny mistakes—like putting Say Blast Off inside a countdown loop instead of neatly underneath it.'
    ],
    keyWords: ['repeat loop', 'count-controlled', 'Forever', 'quarter-turn', 'debugging'],
    questions: [
      {
        id: 'y3_lp_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Sam wants his robot to do the dance `Clap -> Jump -> Spin` 4 times cleanly without stacking 12 separate blocks. Which loop does the job?',
        payload: {
          options: [
            { id: 'A', label: 'Repeat 4 [Clap -> Jump -> Spin]' },
            { id: 'B', label: 'Repeat 2 [Clap]' },
            { id: 'C', label: 'Forever [Sit Still]' },
            { id: 'D', label: 'Wait 4 seconds' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 1 and Deep Dive 1!', 'Put ONE copy of the 3-step dance inside Repeat 4!', '12 messy blocks become 1 tidy Repeat 4 bracket!'],
        explanation: 'Grouping repeated sequence steps inside Repeat 4 builds concise readable scripts.'
      },
      {
        id: 'y3_lp_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 1 naming the tidy block that runs repeating dance or drawing actions.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['repeat loop'] },
        hints: ['Look near the end of Point 1 carefully.', 'Wrapping actions inside a...', '"repeat loop" removes copy-paste clutter cleanly!'],
        explanation: 'Repeat loops turn identical block stacks into clean short instructions.'
      },
      {
        id: 'y3_lp_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Pick which loop matches a glowing lighthouse lamp spinning all night long:',
        payload: {
          sentenceParts: ['Because a lighthouse flashes nonstop until someone switches power off, it uses an ', '.'],
          options: ['infinite loop (Forever)', 'Repeat 1 block', 'paper eraser', 'broken wire'],
          answer: 'infinite loop (Forever)'
        },
        hints: ['Check Point 2 carefully!', 'Does a lighthouse stop forever after blinking 3 times?', 'No—background continuous actions fit Forever!'],
        explanation: 'Nonstop cyclic animations fit infinite Forever loops cleanly.'
      },
      {
        id: 'y3_lp_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'Trace the Loop SVG (`Repeat 4 { Move 5 steps; Turn Right quarter-turn }`). How many total steps forward does the sprite walk once all 4 sides finish?',
        payload: {
          options: [
            { id: 'A', label: '9 steps' },
            { id: 'B', label: '4 steps' },
            { id: 'C', label: '20 steps (4 × 5)' },
            { id: 'D', label: '5 steps' }
          ],
          answer: 'C'
        },
        hints: ['Multiply loop repeats (4) by steps moved inside each cycle (5)!', '4 lots of 5 = ?', '4 × 5 = 20 steps all the way round!'],
        explanation: 'Four loop passes of 5 steps cover 4 × 5 = 20 steps cleanly.'
      },
      {
        id: 'y3_lp_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Ben uses `Repeat 4 [Move 10 -> Turn Right quarter-turn]` for a little square, then thinks: `"Let’s make it twice as big—Move 20!"` Why is loop code quicker to edit than 4 copy-pasted blocks?',
        payload: {
          options: [
            { id: 'A', label: 'Because laptops stretch screens wider' },
            { id: 'B', label: 'Loops turn squares into triangles automatically' },
            { id: 'C', label: 'You have to rewrite all 4 corners separately' },
            { id: 'D', label: 'Editing Move 10 to Move 20 ONCE inside the loop automatically resizes all 4 square sides cleanly!' }
          ],
          answer: 'D'
        },
        hints: ['Check Point 3 carefully!', 'Change ONE single number inside the loop instead of hunting through 8 separate blocks!', 'Updating once updates every repeat consistently!'],
        explanation: 'One shared block inside a loop avoids forgetting edits across repeated copies.'
      },
      {
        id: 'y3_lp_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'A green frog needs to hop 3 times across lily pads, THEN ribbit `"Home!"` once safely on the log. Why does using `Forever [Hop]` break the `"Home!"` block snapped underneath?',
        payload: {
          options: [
            { id: 'A', label: 'Because frogs forget how to ribbit after 1 jump' },
            { id: 'B', label: 'Forever never stops running, so control gets trapped inside jumping endlessly and never steps down to Say "Home!"' },
            { id: 'C', label: 'Because Forever turns green sprites pink' },
            { id: 'D', label: 'Because lily pads block speakers' }
          ],
          answer: 'B'
        },
        hints: ['Check Mini Check and Point 2!', 'Only a COUNTED loop (`Repeat 3`) finishes and passes flow neatly downward!', 'Forever has zero exit door below it!'],
        explanation: 'Count-controlled loops pass execution forward after completion; Forever loops loop indefinitely.'
      },
      {
        id: 'y3_lp_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Spot why musical rhythm needs pauses inside loops:',
        payload: {
          sentenceParts: ['Inside `Repeat 4 [Play Drum -> Wait 0.5s]`, adding the tiny Wait pause ensures the four drum beats sound evenly spaced instead of ', '.'],
          options: ['mashing together all at once in one instant thud', 'turning into silent rainbows', 'printing paper drums', 'turning the tablet off'],
          answer: 'mashing together all at once in one instant thud'
        },
        hints: ['Remember how super-fast processors run consecutive steps!', 'Without Wait 0.5s, all 4 drums fire at practically the exact same millisecond!', 'Short pauses pace music rhythm cleanly!'],
        explanation: 'Explicit Wait pauses pace blazing CPU loop ticks into human beats.'
      },
      {
        id: 'y3_lp_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Walking `[Move 6 -> Turn Right quarter-turn]` 4 times closes a neat **square** ending right back where Pip began facing Start! Why does repeating `Turn Right quarter-turn` 4 times bring Pip facing Start again?',
        payload: {
          options: [
            { id: 'A', label: 'Because squares only have two corners' },
            { id: 'B', label: 'Because Pip walks backwards on side 4' },
            { id: 'C', label: 'Four quarter-turns spin Pip all the way round once cleanly back facing the start direction' },
            { id: 'D', label: 'Because Left turns draw circles automatically' }
          ],
          answer: 'C'
        },
        hints: ['Stand up and try 4 Right quarter-turns right now!', 'Quarter + Quarter + Quarter + Quarter = ONE full spin facing front!', 'Four right corners close a symmetrical square cleanly!'],
        explanation: 'Four quarter turns complete one full clockwise spin back to the starting direction.'
      },
      {
        id: 'y3_lp_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Spot the silly bug! Mia wants a rocket countdown `3... 2... 1... Blast Off!`, yet her tablet speaks: `"3, Blast Off!, 2, Blast Off!, 1, Blast Off!"`! Where did she mistakenly drop the `Say Blast Off!` block?',
        payload: {
          options: [
            { id: 'A', label: 'Inside a completely different game project' },
            { id: 'B', label: 'At the very bottom AFTER the Repeat 3 loop ended' },
            { id: 'C', label: 'Before pressing the Green Flag' },
            { id: 'D', label: 'Inside the `Repeat 3` jaws instead of snapped cleanly BELOW outside the loop’s bottom bracket' }
          ],
          answer: 'D'
        },
        hints: ['Notice Blast Off repeated 3 times paired inside every countdown tick!', 'Actions that happen ONCE at the finish belong OUTSIDE below the loop!', 'Sliding Say Blast Off one notch down fixes it immediately!'],
        explanation: 'Loop scope determines whether commands run on every cycle or once afterward.'
      },
      {
        id: 'y3_lp_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Debug Priya’s pencil drawing script:\n`Pen Up -> Repeat 4 [Move 40 -> Pen Down -> Turn Right quarter-turn]`.\nLook! Side #1 stayed blank invisible—ONLY 3 inked edges appeared! Why?',
        payload: {
          options: [
            { id: 'A', label: 'On cycle 1, `Move 40` slid silently BEFORE `Pen Down` touched paper—move `Pen Down` BEFORE the loop starts!' },
            { id: 'B', label: 'Because squares can never draw side 1' },
            { id: 'C', label: 'Because Turn Right erased side 1' },
            { id: 'D', label: 'Because Repeat 4 only runs 3 cycles' }
          ],
          answer: 'A'
        },
        hints: ['Trace Cycle 1 calmly like a literal robot with your pencil held UP in the air!', 'Step 1: Move 40 (still in the air!! blank!). Step 2: Pen Down!', 'Setup steps like Pen Down belong right BEFORE entering the loop!'],
        explanation: 'Initialising state (Pen Down) before loop entry ensures pass 1 renders properly.'
      },
      {
        id: 'y3_lp_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single computing word in point 4 meaning reading blocks calmly line by line to spot and fix funny mistakes.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['debugging'] },
        hints: ['Check the first sentence of Point 4 carefully.', 'Finding and fixing "bugs" calmly step by step is...', '"debugging" turns surprises into solved puzzles!'],
        explanation: 'Debugging systematically inspects execution order to isolate and correct errors.'
      },
      {
        id: 'y3_lp_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'A joyful music script plays a loop tucked inside another loop:\n`Repeat 2 { Repeat 3 [Clap Hands!] }`.\nHow many total claps play altogether?',
        payload: {
          options: [
            { id: 'A', label: '5 claps' },
            { id: 'B', label: '6 claps (2 sets of 3 claps)' },
            { id: 'C', label: '23 claps' },
            { id: 'D', label: '3 claps' }
          ],
          answer: 'B'
        },
        hints: ['Run the inner `Repeat 3 [Clap]` ONE whole set (`Clap, Clap, Clap`), then do a SECOND set!', '2 groups × 3 claps = ?', '2 × 3 = 6 cheerful claps!'],
        explanation: 'Nested loop repeats multiply (outer count × inner count = 2 × 3 = 6).'
      }
    ]
  },

  // =========================================================================
  // UNIT 5 — Wi-Fi Connections & Staying Safe Online
  // =========================================================================
  {
    id: 'comp_unit_y3_systems_safety',
    yearGroup: 'year3',
    topicId: 'comp_y3_systems_safety',
    objectiveId: 'computing.year3.systems_safety',
    domain: 'Networks & E-Safety',
    diagramKind: 'hardware_network',
    genre: 'KS2 Computing · Networks & Online Safety',
    title: 'Wi-Fi Connections, School Printers & Staying Safe Online',
    hook: 'When you press "Save & Print" on a classroom tablet in Year 3, how does your colourful poster fly invisibly across the room, down corridor cables, and slide out printed warm in the hallway?!',
    takeaways: [
      'Trace how tablets chat with Wireless Access Points, switches, servers, and shared printers',
      'See why saving to a shared school server keeps work safe even if one laptop breaks',
      'Protect personal privacy online and tell a trusted grown-up straight away if something feels wrong'
    ],
    deepDive: [
      {
        heading: 'How a School Network Shares Printers & Folders',
        detail: 'A computer standing totally alone can only print to its own desk cable. At school, tablets chat using invisible radio waves with a ceiling **Wi-Fi box (Wireless Access Point)**. That box connects by cable into a **network switch** (a tidy message junction), passing files smoothly to a **shared server** and the hallway **printer**—and reaching outside websites through a **router**!',
        example: 'Even if outside roadworks pause the school’s internet link for an hour, classmates can STILL save onto Class Shared and print down the hall!'
      },
      {
        heading: 'Smart Saving & Strong Secret Logins',
        detail: 'Keeping work strictly on one tablet vanishes if screens crack or batteries fail; saving to your **school server** stores safe copies accessible from another room cleanly! Keep passwords private too—mixing **three random words** (`SocksPandaRocket!`) is easy for you to picture while blocking sneaky password guessers.',
        example: 'Treat personal details—full name, home street, birthday, school uniform crests—like private front-door keys!'
      },
      {
        heading: 'Kindness, Checking Claims & Telling Trusted Adults',
        detail: 'Every post or message leaves a lasting **digital footprint** online, just like footprints pressed in damp sand. Always ask permission before sharing classmate photos, pause calmly when loud adverts shout `"FREE GEMS! Click NOW!"`, and if anything ever looks unkind, weird, or scary: **close the screen, don’t reply, and tell a trusted parent or teacher immediately**!',
        example: 'Be an **upstander**: refuse to forward mean teasing jokes and help friends get grown-up support!'
      }
    ],
    didYouKnow: [
      'Hollywood actress and inventor Hedy Lamarr helped dream up clever frequency-hopping radio ideas that inspired modern safe Wi-Fi signals!',
      'Notice Wi-Fi stays wireless only between your tablet and the ceiling disc—heavy underground glass fibre cables carry messages everywhere else across towns and oceans!'
    ],
    myths: [
      {
        myth: 'Wi-Fi works magically in thin air without any real cables or junction boxes inside buildings.',
        truth: 'Your ceiling Wi-Fi box plugs straight into corridor cables leading to switches, servers, and fibre lines!'
      },
      {
        myth: 'Clicking "Delete" on a nasty message instantly wipes every screenshot off the internet.',
        truth: 'People can copy or screenshot posts in seconds—pause kindly BEFORE hitting Send!'
      }
    ],
    miniCheck: {
      question: 'When Year 3 taps Print in classroom B and pages roll cleanly out of the hallway printer, what connected the tablet through the building safely?',
      options: [
        'Invisible magnets inside wooden desks.',
        'Long classroom paper fans waving envelopes.',
        'A ceiling Wi-Fi Access Point chatting with the school network switch and printer!'
      ],
      correctIndex: 2,
      explanation: 'Wi-Fi waves pass your document to the ceiling Access Point and wired school switch straight to the shared printer!'
    },
    glossary: [
      { term: 'Wireless Access Point', meaning: 'Ceiling Wi-Fi box linking tablets without cables onto the school’s wired network.', example: 'Blinking white discs near classroom lights.' },
      { term: 'Network Switch', meaning: 'Junction box directing digital messages neatly between school computers, printers, and servers.', example: 'Sending your poster to Hallway Printer rather than Kitchen TV.' },
      { term: 'School Server', meaning: 'Shared central storage computer holding class folders and logins with helpful backups.', example: 'Opening your poem on two different school laptops.' },
      { term: 'Digital Footprint', meaning: 'Lasting trail of online messages, posts, and shared clips we leave behind.', example: 'Check kindness and safety before hitting Post!' }
    ],
    paragraphs: [
      'In school, classroom tablets send files wirelessly to a ceiling Wireless Access Point, which passes them through a network switch to share printers or save work on the school server.',
      'Even when an outside router loses internet for a little while, inside school cables and switches let classes open local folders and print cleanly over their own local school network.',
      'Never share private personal details—like your full name, school uniform crest, home street, birthday, or passwords—with strangers promising prizes or chat tricks online.',
      'Because every post leaves a lasting digital footprint, smart learners pause to double-check wacky claims, stay kind, and tell a trusted grown-up straight away if anything online feels worrying.'
    ],
    keyWords: ['Wireless Access Point', 'network switch', 'server', 'local school network', 'digital footprint'],
    questions: [
      {
        id: 'y3_ss_q01', tier: 1, interactionMode: 'mcq',
        promptText: 'Inside a school building, what job does the **network switch** box do?',
        payload: {
          options: [
            { id: 'A', label: 'Paints classroom tablet cases bright blue' },
            { id: 'B', label: 'Acts like a clever traffic junction directing files neatly between computers, shared servers, and hallway printers' },
            { id: 'C', label: 'Turns sunny daylight down outside windows' },
            { id: 'D', label: 'Erases spelling words every Friday afternoon' }
          ],
          answer: 'B'
        },
        hints: ['Check Deep Dive 1 and the School Switch SVG!', 'Think of railway points routing trains safely onto the right track!', 'Switches steer digital messages to the right school device cleanly!'],
        explanation: 'Network switches route messages accurately across local wires to printers and servers.'
      },
      {
        id: 'y3_ss_q02', tier: 1, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the two-word phrase in point 4 naming the lasting trail left by online posts and shares.',
        payload: { paraCue: 'Point 4', acceptedAnswers: ['digital footprint'] },
        hints: ['Check the start of Point 4 carefully.', 'Just like muddy footprints down a path, except made of messages online!', '"digital footprint" grows whenever you post or upload!'],
        explanation: 'Kind, private choices keep your lasting digital footprint safe.'
      },
      {
        id: 'y3_ss_q03', tier: 1, interactionMode: 'cloze',
        promptText: 'Identify what links a classroom tablet wirelessly to the school network:',
        payload: {
          sentenceParts: ['Tablets connect without trailing wires by chatting over radio waves with a ceiling ', ' plugged back into school switches.'],
          options: ['Wireless Access Point', 'paper ink cartridge', 'optical chalk lens', 'guitar wooden bridge'],
          answer: 'Wireless Access Point'
        },
        hints: ['Check Point 1 and Deep Dive 1!', 'Look up near classroom ceilings for blinking white Wi-Fi boxes!', 'Wireless Access Points link wireless tablets onto cabled school switches.'],
        explanation: 'Wireless Access Points bridge radio Wi-Fi signals smoothly into cabled school switches.'
      },
      {
        id: 'y3_ss_q04', tier: 1, interactionMode: 'mcq',
        promptText: 'During a multiplayer game, an unknown player asks what primary school you attend and offers 500 free game coins if you type your birthday. What should you do?',
        payload: {
          options: [
            { id: 'A', label: 'Message your classroom teacher’s name to get free coins fast' },
            { id: 'B', label: 'Reply quietly with your house number only' },
            { id: 'C', label: 'Share zero private details, close or block the chat, and tell a parent or teacher right away' },
            { id: 'D', label: 'Promise to keep it secret from grown-ups' }
          ],
          answer: 'C'
        },
        hints: ['Check Point 3 & Point 4!', 'Never swap real private facts for shiny fake digital prizes!', 'Keep personal info safe and tell a trusted grown-up straight away!'],
        explanation: 'Protecting personal facts and involving trusted adults stops unsafe tricks immediately.'
      },
      {
        id: 'y3_ss_q05', tier: 2, interactionMode: 'mcq',
        promptText: 'Suppose workmen accidentally pause the street internet cable outside school—yet Year 3 tablets can STILL open `"Class Shared"` folders and print posters onto the hallway printer! Why?',
        payload: {
          options: [
            { id: 'A', label: 'Because corridor switches still link tablets, the school server, and the hallway printer cleanly inside school' },
            { id: 'B', label: 'Because hallway printers fly out to ocean satellites' },
            { id: 'C', label: 'Because keyboards brew wireless internet cables out of thin air' },
            { id: 'D', label: 'Because printers store every website in the whole world inside one tray' }
          ],
          answer: 'A'
        },
        hints: ['Check Point 2 carefully!', 'You can’t search distant outer websites, YET inside school cables still talk room-to-room!', 'Your local school network keeps internal sharing alive!'],
        explanation: 'Internal school switches and servers operate locally even when external web links drop.'
      },
      {
        id: 'y3_ss_q06', tier: 2, interactionMode: 'mcq',
        promptText: 'Where does a ceiling **Wireless Access Point** stop being wireless and switch onto speedy physical cables?',
        payload: {
          options: [
            { id: 'A', label: 'Only outside the school roof in outer space' },
            { id: 'B', label: 'Inside keyboards on children’s desks' },
            { id: 'C', label: 'Printers carry zero wires anywhere inside school' },
            { id: 'D', label: 'Right inside that ceiling box—short Wi-Fi hops reach the box, then cables carry work cleanly through corridor walls to switches!' }
          ],
          answer: 'D'
        },
        hints: ['Check Did You Know #2 and Myths #1!', 'Wi-Fi works nicely over short rooms, NOT straight under oceans without wires!', 'From ceiling Wi-Fi discs onward, wires take over cleanly!'],
        explanation: 'Wi-Fi handles the final short hop to wireless tablets while cables carry heavy shared network traffic.'
      },
      {
        id: 'y3_ss_q07', tier: 2, interactionMode: 'cloze',
        promptText: 'Protect account safety across home & school apps:',
        payload: {
          sentenceParts: ['Keeping logins private means skipping easy guesses like 123456 or pet names and never ', '.'],
          options: [
            'sharing passwords with friends or typing them into unknown popups',
            'signing out cleanly at the end of a school computing lesson',
            'linking three random memorable words into a passphrase',
            'asking parents to review privacy settings'
          ],
          answer: 'sharing passwords with friends or typing them into unknown popups'
        },
        hints: ['Even best friends accidentally tease each other or lose notebooks containing shared passwords!', 'Keep strong three-word passphrases private with parents/carers cleanly.', 'Guard logins carefully!'],
        explanation: 'Keeping passphrases solely between you and parents prevents accidental account mischief.'
      },
      {
        id: 'y3_ss_q08', tier: 2, interactionMode: 'mcq',
        promptText: 'Before uploading a funny classroom snapshot where classmates wear school-crest jumpers onto a public school blog, what TWO kind checks must happen first?',
        payload: {
          options: [
            { id: 'A', label: 'Make sure the camera battery exceeds 50%' },
            { id: 'B', label: 'Post right now and check permissions next month' },
            { id: 'C', label: 'Print three copies on green paper first' },
            { id: 'D', label: 'Ask classmates’ permission happily AND check adults blur/hide school badges or private identifying clues' }
          ],
          answer: 'D'
        },
        hints: ['Think Permission + Privacy!', 'Even kind friends can say No thanks to photos—and uniform logos announce where pupils attend!', 'Get consent and keep location clues safe BEFORE posting!'],
        explanation: 'Respecting permission and hiding uniform crests keeps children’s privacy safe.'
      },
      {
        id: 'y3_ss_q09', tier: 3, interactionMode: 'mcq',
        promptText: 'Compare saving your finished poster ONLY onto Laptop #4’s desk versus saving onto your **School Shared Server**. Why is saving onto the school server far safer if Laptop #4 breaks tomorrow?',
        payload: {
          options: [
            { id: 'A', label: 'Server files stay safely stored centrally with backups so you can open your poster cleanly from any working computer!' },
            { id: 'B', label: 'Because switches double letter counts automatically' },
            { id: 'C', label: 'Because desktop files automatically wash away at 3:30 pm' },
            { id: 'D', label: 'Because laptop chargers delete word documents' }
          ],
          answer: 'A'
        },
        hints: ['Imagine walking in next morning and Laptop #4 won’t turn on!', 'Central school server storage lets any linked school computer fetch your saved work!', 'Backups + roaming access rescue homework cleanly!'],
        explanation: 'Central server saving allows safe access across machines and protects class work via regular backups.'
      },
      {
        id: 'y3_ss_q10', tier: 3, interactionMode: 'mcq',
        promptText: 'Sam sees an excited video shouting: `"Drink salty lemon juice tonight to grow super-wings tomorrow!!"` Why shouldn’t he believe wild internet claims without checking?',
        payload: {
          options: [
            { id: 'A', label: 'Because all internet videos turn off keyboards' },
            { id: 'B', label: 'Anyone can post silly jokes or tricks online—smart learners check trusted expert sources like BBC Bitesize or NHS!' },
            { id: 'C', label: 'Because loud green thumbnails guarantee every fact' },
            { id: 'D', label: 'Because teachers create every video on smartphones' }
          ],
          answer: 'B'
        },
        hints: ['Anybody can upload jokes, edited clips, or wild clickbait online freely!', 'Check WHO published it and cross-check reliable trusted websites!', 'Healthy checking saves kids from hoaxes cleanly!'],
        explanation: 'Checking publisher credibility and reliable UK sources separates silly clickbait from facts.'
      },
      {
        id: 'y3_ss_q11', tier: 3, interactionMode: 'find-and-copy',
        promptText: 'Find and copy the single word in point 1 naming the shared computer where classes save work safely across the school.',
        payload: { paraCue: 'Point 1', acceptedAnswers: ['server', 'school server'] },
        hints: ['Look at the very end of Point 1 closely.', 'Hallway printers print work, while files save safely onto the school...', '"server" holds class folders securely centrally!'],
        explanation: 'A school server provides shared file storage and class log-ins across networked rooms.'
      },
      {
        id: 'y3_ss_q12', tier: 3, interactionMode: 'mcq',
        promptText: 'You spot a mean teasing comment about a classmate inside an after-school group chat. What makes someone a helpful **upstander**?',
        payload: {
          options: [
            { id: 'A', label: 'Sending laughing emojis cleanly so nobody notices' },
            { id: 'B', label: 'Forwarding the screenshot onto five more chats' },
            { id: 'C', label: 'Refusing to pass it on, speaking kindly to support your friend, and telling a trusted adult cleanly' },
            { id: 'D', label: 'Deleting group chats magically inside five seconds' }
          ],
          answer: 'C'
        },
        hints: ['Passing mean posts along spreads hurt further—break that chain calmly!', 'Kind support + adult help stops unkind chats safely!', 'Upstanders choose kindness and tell trusted adults!'],
        explanation: 'Upstanding stops hurt from spreading online while wrapping peers in real adult support.'
      }
    ]
  }
];
