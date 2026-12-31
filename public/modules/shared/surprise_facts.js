/**
 * Curated Surprise Fact & Knowledge Bit Library for Quest Mode.
 * 60 short, verified, kid-safe British English facts spanning UK Primary subjects
 * (Maths, English, Science, History, Geography, Computing, Brilliant Britain & Nature).
 */

export const QUEST_THEMES = [
  { id: 'pirate', icon: '🌊', name: 'Pirate Cove Quest', startIcon: '⛵', finishIcon: '🏝️', chestIcon: '🧰', accent: '#0284c7' },
  { id: 'space', icon: '🚀', name: 'Star Hoppers Voyage', startIcon: '🌍', finishIcon: '🪐', chestIcon: '🎁', accent: '#7c3aed' },
  { id: 'forest', icon: '🌲', name: 'Enchanted Wood Trail', startIcon: '🏕️', finishIcon: '🦉', chestIcon: '🎁', accent: '#16a34a' },
  { id: 'castle', icon: '🏰', name: 'Castle Riddle Run', startIcon: '🛡️', finishIcon: '👑', chestIcon: '💎', accent: '#d97706' }
];

export const FACT_CATEGORIES = [
  { id: 'all', label: 'All Facts', icon: '✨' },
  { id: 'maths', label: 'Number Magic', icon: '🔢' },
  { id: 'words', label: 'Word Origins', icon: '📚' },
  { id: 'science', label: 'Science & Space', icon: '🚀' },
  { id: 'nature', label: 'Wild Nature', icon: '🐙' },
  { id: 'history', label: 'Time Machine', icon: '🏰' },
  { id: 'geography', label: 'Planet Earth', icon: '🌍' },
  { id: 'computing', label: 'Tech Secrets', icon: '💻' },
  { id: 'britain', label: 'Brilliant Britain', icon: '🇬🇧' }
];

export const SURPRISE_FACTS = [
  // Number Magic (maths) — 8 facts
  { id: 'f_math_01', category: 'maths', moduleHint: 'maths', rarity: 'common', title: 'Zero Was a Late Starter', text: 'Roman numerals have no symbol for **zero**! Ancient scholars in India helped spread the digit **0** around the world.' },
  { id: 'f_math_02', category: 'maths', moduleHint: 'maths', rarity: 'common', title: 'Nine’s Clever Trick', text: 'Multiply **9** by any whole number from 1 to 10 and the answer’s digits always add up to **9** (for example, 9 × 7 = 63, and 6 + 3 = 9).' },
  { id: 'f_math_03', category: 'maths', moduleHint: 'maths', rarity: 'sparkle', title: 'Two Stands Alone', text: '**2** is the only even prime number in all of mathematics — every other even number divides cleanly by 2.' },
  { id: 'f_math_04', category: 'maths', moduleHint: 'maths', rarity: 'common', title: 'Why Minutes Come in 60s', text: 'Ancient Babylonians loved the number **60** because you can divide it cleanly by 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30!' },
  { id: 'f_math_05', category: 'maths', moduleHint: 'maths', rarity: 'sparkle', title: 'Honeycomb Geometry', text: 'Bees build **hexagonal** wax cells because hexagons pack together with zero wasted gaps and use the least wax for the strongest wall.' },
  { id: 'f_math_06', category: 'maths', moduleHint: 'maths', rarity: 'common', title: 'Palindrome Numbers', text: 'A number that reads the same forwards and backwards — like **121**, **484** or **12,321** — is called a **palindrome**.' },
  { id: 'f_math_07', category: 'maths', moduleHint: 'maths', rarity: 'rare', title: 'The Opposite of Dice', text: 'On a standard six-sided die, opposite faces always add up to **7**: 1 faces 6, 2 faces 5, and 3 faces 4.' },
  { id: 'f_math_08', category: 'maths', moduleHint: 'maths', rarity: 'common', title: 'Thousand Is a Spelling Star', text: 'If you write out whole numbers in English words, the letter **“a”** never appears until you reach **one thousand**!' },

  // Word Origins (words) — 8 facts
  { id: 'f_word_01', category: 'words', moduleHint: 'english-spag', rarity: 'common', title: 'Bookworm History', text: 'The word **“bookworm”** started because real tiny beetles really used to munch neat tunnels straight through old paper books!' },
  { id: 'f_word_02', category: 'words', moduleHint: 'english-spag', rarity: 'sparkle', title: 'A Sentence With Every Letter', text: '“*The quick brown fox jumps over the lazy dog.*” is a **pangram** — it uses all **26** letters of the English alphabet.' },
  { id: 'f_word_03', category: 'words', moduleHint: 'english-spag', rarity: 'common', title: 'Shortest Complete Sentence', text: '**“Go!”** is one of the shortest complete sentences in English — it is a command with an invisible subject (*you*).' },
  { id: 'f_word_04', category: 'words', moduleHint: 'english-reading', rarity: 'sparkle', title: 'Library Means Bark!', text: 'The Latin root *liber* means the inner **bark of a tree**, because ancient Romans used thin bark strips as early writing sheets.' },
  { id: 'f_word_05', category: 'words', moduleHint: 'english-spag', rarity: 'rare', title: 'Queue’s Silent Crowd', text: '**“Queue”** is pronounced just like the letter **Q** — the other four letters are patiently waiting in line behind it!' },
  { id: 'f_word_06', category: 'words', moduleHint: 'english-reading', rarity: 'common', title: 'Shakespeare’s Inventions', text: 'William Shakespeare helped popularise hundreds of everyday words and phrases, including **“eyeball”**, **“lonely”** and **“wild-goose chase”**.' },
  { id: 'f_word_07', category: 'words', moduleHint: 'english-spag', rarity: 'common', title: 'Alphabet Came From Two Letters', text: 'The word **“alphabet”** blends the first two letters of the ancient Greek alphabet: **alpha** and **beta**.' },
  { id: 'f_word_08', category: 'words', moduleHint: 'english-writing', rarity: 'sparkle', title: 'Dreamt Ends in -mt', text: '**“Dreamt”** (and its cousin *undreamt*) is one of the very few everyday English words ending in **-mt**.' },

  // Science & Space (science) — 8 facts
  { id: 'f_sci_01', category: 'science', moduleHint: 'science', rarity: 'common', title: 'A Day Longer Than a Year', text: 'Venus spins so slowly that **one single day on Venus** lasts longer than an entire **year** going around the Sun!' },
  { id: 'f_sci_02', category: 'science', moduleHint: 'science', rarity: 'sparkle', title: 'Sunlight’s 8-Minute Trip', text: 'Even travelling at 300,000 kilometres per second, light from the Sun takes about **8 minutes and 20 seconds** to reach your eyes.' },
  { id: 'f_sci_03', category: 'science', moduleHint: 'science', rarity: 'rare', title: 'Sound Needs Something to Shake', text: 'Outer space is almost completely **silent** because sound waves need air, water or solid material to travel through.' },
  { id: 'f_sci_04', category: 'science', moduleHint: 'science', rarity: 'common', title: 'Your Shrinking Skeleton', text: 'Babies are born with around **300 bones**, which gradually join together until adults have **206** sturdy bones.' },
  { id: 'f_sci_05', category: 'science', moduleHint: 'science', rarity: 'common', title: 'Floating Planet', text: 'Saturn is made mostly of light gases — its average density is lower than liquid water, so it is the least dense planet in our Solar System.' },
  { id: 'f_sci_06', category: 'science', moduleHint: 'science', rarity: 'sparkle', title: 'Fastest Muscle Blink', text: 'The muscles that blink your eyelids are the **fastest** in your body — one blink takes only about a tenth of a second!' },
  { id: 'f_sci_07', category: 'science', moduleHint: 'science', rarity: 'common', title: 'Diamonds Inside Rain?', text: 'Scientists think super-high pressure inside **Neptune** and **Uranus** could squeeze carbon into falling **diamond hail**!' },
  { id: 'f_sci_08', category: 'science', moduleHint: 'science', rarity: 'common', title: 'Coldest Spot on Earth', text: 'The coldest outdoor temperature ever recorded on Earth was **−89.2°C** at Vostok Station in Antarctica.' },

  // Wild Nature (nature) — 8 facts
  { id: 'f_nat_01', category: 'nature', moduleHint: 'science', rarity: 'sparkle', title: 'Three-Hearted Genius', text: 'An **octopus** has **three hearts** and blue blood — two hearts pump blood to its gills, and the third pumps it round its body.' },
  { id: 'f_nat_02', category: 'nature', moduleHint: 'science', rarity: 'common', title: 'Trees Share Underground', text: 'Many woodland trees connect underground through tiny **fungal threads**, sharing sugar signals with neighbouring seedlings!' },
  { id: 'f_nat_03', category: 'nature', moduleHint: 'science', rarity: 'rare', title: 'Hummingbirds Fly Backwards', text: 'Hummingbirds are the only birds that can fly **straight backwards** and even hover upside down briefly while feeding.' },
  { id: 'f_nat_04', category: 'nature', moduleHint: 'geography', rarity: 'common', title: 'Sea Otters Hold Hands', text: 'Sea otters sometimes **hold paws** while floating asleep on ocean waves so the tide does not drift them apart.' },
  { id: 'f_nat_05', category: 'nature', moduleHint: 'science', rarity: 'common', title: 'Butterflies Taste With Feet', text: 'Butterflies have tiny taste sensors on their **feet**, letting them check whether a leaf is safe for caterpillars just by landing!' },
  { id: 'f_nat_06', category: 'nature', moduleHint: 'science', rarity: 'sparkle', title: 'Ever-Growing Teeth', text: 'A beaver’s bright orange front teeth never stop growing — tough tree bark naturally trims and sharpens them like chisels.' },
  { id: 'f_nat_07', category: 'nature', moduleHint: 'science', rarity: 'common', title: 'Bananas Are Berries!', text: 'In botany, **bananas** count as true **berries** because their seeds sit inside soft flesh — while strawberries actually do not!' },
  { id: 'f_nat_08', category: 'nature', moduleHint: 'science', rarity: 'common', title: 'Sleeping Dolphins', text: 'Dolphins rest **one half of their brain at a time**, keeping one eye open to watch for waves and remember to breathe!' },

  // Time Machine (history) — 7 facts
  { id: 'f_his_01', category: 'history', moduleHint: 'history', rarity: 'common', title: 'Vikings Used Soap & Combs', text: 'Contrary to messy myths, Vikings cared deeply about grooming — archaeologists have dug up hundreds of decorated Viking **bone combs**!' },
  { id: 'f_his_02', category: 'history', moduleHint: 'history', rarity: 'sparkle', title: 'Ancient Egyptian Toothpaste', text: 'Over 5,000 years ago, ancient Egyptians mixed crushed **eggshells, ash and mint** to scrub their teeth clean.' },
  { id: 'f_his_03', category: 'history', moduleHint: 'history', rarity: 'common', title: 'Roman Heated Floors', text: 'Wealthy Roman villas in Britain had clever underfloor central heating called **hypocausts** — hot furnace air flowed under raised tiles!' },
  { id: 'f_his_04', category: 'history', moduleHint: 'history', rarity: 'rare', title: 'Cleopatra Was Closer to Phones', text: 'Cleopatra lived **closer in time** to the invention of mobile phones than to the building of the Great Pyramid of Giza!' },
  { id: 'f_his_05', category: 'history', moduleHint: 'history', rarity: 'common', title: 'Greek Olympic Truce', text: 'During the ancient Greek Olympics, warring city-states agreed a **Sacred Truce** so athletes and fans could travel safely to Olympia.' },
  { id: 'f_his_06', category: 'history', moduleHint: 'history', rarity: 'common', title: 'Medieval Spiral Stairs', text: 'Many stone castle staircases twisted **clockwise** going up, giving right-handed defenders more room to swing shields and swords.' },
  { id: 'f_his_07', category: 'history', moduleHint: 'history', rarity: 'sparkle', title: 'Stone Age Engineers', text: 'Some giant sarsen stones at **Stonehenge** weigh more than 20 tonnes and were dragged over 24 kilometres from the Marlborough Downs.' },

  // Planet Earth (geography) — 7 facts
  { id: 'f_geo_01', category: 'geography', moduleHint: 'geography', rarity: 'common', title: 'Antarctica Is a Desert', text: 'Even though it is covered in ice, **Antarctica** receives very little rain or snow each year — making it the largest **desert** on Earth!' },
  { id: 'f_geo_02', category: 'geography', moduleHint: 'geography', rarity: 'sparkle', title: 'Land of Ice and Fire', text: 'Over a tenth of **Iceland** is covered by glistening **glaciers**, yet underground volcanic heat warms outdoor lagoons all winter long!' },
  { id: 'f_geo_03', category: 'geography', moduleHint: 'geography', rarity: 'common', title: 'Europe’s Many Languages', text: 'Over **200 different languages** are spoken across Europe, from Welsh and Basque to Greek and Finnish.' },
  { id: 'f_geo_04', category: 'geography', moduleHint: 'geography', rarity: 'rare', title: 'The Deepest Ocean Trench', text: 'If you dropped **Mount Everest** into the Pacific’s Challenger Deep, its snowy peak would still lie over **2 kilometres** underwater!' },
  { id: 'f_geo_05', category: 'geography', moduleHint: 'geography', rarity: 'common', title: 'Shifting Jigsaw Earth', text: 'Earth’s giant tectonic plates creep along at roughly the same speed your **fingernails grow** — just a few centimetres every year.' },
  { id: 'f_geo_06', category: 'geography', moduleHint: 'geography', rarity: 'common', title: 'Rainforests Make Cloud', text: 'Huge rainforests like the Amazon release billions of litres of water vapour into the sky each day, feeding their own **flying rivers** of cloud!' },
  { id: 'f_geo_07', category: 'geography', moduleHint: 'geography', rarity: 'sparkle', title: 'Time-Zone Giant', text: 'Counting all its overseas islands, **France** spans **12 different time zones** — more than any other country on Earth!' },

  // Tech Secrets (computing) — 7 facts
  { id: 'f_com_01', category: 'computing', moduleHint: 'computing', rarity: 'sparkle', title: 'The First Real Computer Bug', text: 'In 1947, engineers taped a real **moth** into their logbook after it got stuck inside a relay switch — popularising the term **“debugging”**!' },
  { id: 'f_com_02', category: 'computing', moduleHint: 'computing', rarity: 'common', title: 'British Coding Pioneer', text: 'In the 1840s, **Ada Lovelace** wrote the world’s very first computer algorithm — a full century before modern electronic computers existed!' },
  { id: 'f_com_03', category: 'computing', moduleHint: 'computing', rarity: 'common', title: 'Underwater Internet Cables', text: 'About **99%** of international internet messages race under the oceans inside glass **fibre-optic cables**, not via satellites in space!' },
  { id: 'f_com_04', category: 'computing', moduleHint: 'computing', rarity: 'rare', title: 'Apollo Fit in Tiny Memory', text: 'The spacecraft computer that guided astronauts to the **Moon** in 1969 had less memory than a single modern smartphone photo!' },
  { id: 'f_com_05', category: 'computing', moduleHint: 'computing', rarity: 'common', title: 'Web Born in Europe', text: 'British scientist **Tim Berners-Lee** invented the **World Wide Web** in 1989 so researchers could link pages across different countries.' },
  { id: 'f_com_06', category: 'computing', moduleHint: 'computing', rarity: 'common', title: 'Colours From Just Three Lights', text: 'Every pixel on your screen mixes just **three tiny lights** — **red, green and blue** — in different brightness levels to create millions of colours.' },
  { id: 'f_com_07', category: 'computing', moduleHint: 'computing', rarity: 'sparkle', title: 'One Bit, Two Choices', text: 'Every digital picture, song and game boils down to **bits**: tiny switches flipped either **0 (off)** or **1 (on)**!' },

  // Brilliant Britain (britain) — 7 facts
  { id: 'f_uk_01', category: 'britain', moduleHint: 'geography', rarity: 'common', title: 'The Shortest Flight on Earth', text: 'Between **Westray** and **Papa Westray** in Scotland’s Orkney Islands, the scheduled passenger flight lasts about **90 seconds**!' },
  { id: 'f_uk_02', category: 'britain', moduleHint: 'history', rarity: 'sparkle', title: 'London’s Hidden Underground Rivers', text: 'Underneath busy London streets flow more than a dozen **lost rivers** — including the **Fleet**, tucked safely beneath brick tunnels!' },
  { id: 'f_uk_03', category: 'britain', moduleHint: 'geography', rarity: 'common', title: 'Always Close to the Sea', text: 'No point anywhere in Great Britain sits more than about **113 kilometres (70 miles)** from the coastline.' },
  { id: 'f_uk_04', category: 'britain', moduleHint: 'history', rarity: 'common', title: 'World’s First Stamp', text: 'The UK invented the adhesive postage stamp in 1840 — the **Penny Black** — allowing ordinary people to post letters for just **1p**!' },
  { id: 'f_uk_05', category: 'britain', moduleHint: 'geography', rarity: 'rare', title: 'A Village With 58 Letters', text: 'Anglesey in Wales is home to a railway station with a **58-letter place name**: *Llanfair­pwllgwyngyll…* — usually shortened to Llanfair PG!' },
  { id: 'f_uk_06', category: 'britain', moduleHint: 'history', rarity: 'common', title: 'Greenwich Sets the Clock', text: 'The invisible **Prime Meridian** line (0° longitude) slices straight through **Greenwich** in London, giving the world GMT time.' },
  { id: 'f_uk_07', category: 'britain', moduleHint: 'britain', rarity: 'sparkle', title: 'Ravens Guard the Tower', text: 'Tradition at the **Tower of London** keeps at least six resident **ravens** cared for by the Ravenmaster inside the fortress grounds.' }
];

export function pickQuestTheme(rng = Math.random) {
  const idx = Math.floor(rng() * QUEST_THEMES.length);
  return QUEST_THEMES[Math.max(0, Math.min(QUEST_THEMES.length - 1, idx))];
}

export function getQuestThemeById(themeId) {
  return QUEST_THEMES.find(t => t.id === themeId) || QUEST_THEMES[0];
}

export function getSurpriseFactById(factId) {
  return SURPRISE_FACTS.find(f => f.id === factId) || null;
}

export function getFactCategoryMeta(categoryId) {
  return FACT_CATEGORIES.find(c => c.id === categoryId) || FACT_CATEGORIES[0];
}

/**
 * Picks 2 guaranteed mystery chest indices for a session of length `totalCount`.
 * - Short sessions (<= 2): 1 chest on the final question.
 * - Typical sessions (3+): 1 mid-trail surprise + 1 grand chest on the final question.
 */
export function pickChestSlots(totalCount, rng = Math.random) {
  const n = Math.max(0, Number(totalCount) || 0);
  if (n <= 0) return [];
  if (n <= 2) return [n - 1];
  const midMin = 1;
  const midMax = Math.max(1, n - 2);
  const mid = midMin + Math.floor(rng() * (midMax - midMin + 1));
  return [mid, n - 1];
}

/**
 * Selects a delightful surprise fact:
 * 1. Strongly prefers facts the child has NOT unlocked yet.
 * 2. ~50% of the time matches the question's subject (`preferredModuleId`) when available.
 * 3. Avoids repeating facts already revealed in the current session (`excludeIds`).
 */
export function pickSurpriseFact({
  unlockedIds = [],
  excludeIds = [],
  preferredModuleId = null,
  rng = Math.random
} = {}) {
  const unlockedSet = new Set(unlockedIds || []);
  const excludeSet = new Set(excludeIds || []);
  const notInSession = SURPRISE_FACTS.filter(f => !excludeSet.has(f.id));
  const pool = notInSession.length ? notInSession : SURPRISE_FACTS;

  const fresh = pool.filter(f => !unlockedSet.has(f.id));
  const basePool = fresh.length ? fresh : pool;

  const useMatch = preferredModuleId && rng() < 0.5;
  const matched = useMatch
    ? basePool.filter(f => f.moduleHint === preferredModuleId)
    : [];
  const chosenPool = matched.length ? matched : basePool;

  const idx = Math.floor(rng() * chosenPool.length);
  return chosenPool[Math.max(0, Math.min(chosenPool.length - 1, idx))];
}
