/**
 * Sprint 12 — Statutory KS2 Geography European Region Study Unit:
 * Comparing a UK region with Alpine & Mediterranean Europe (Bay of Naples & the Alps).
 */

function qMcq(id, tier, promptText, opts, ansIdx, hints, explanation, seed = 0) {
  const shift = seed % opts.length;
  const rotated = opts.slice(shift).concat(opts.slice(0, shift));
  let answer = 'A';
  const options = rotated.map((label, i) => {
    const optId = String.fromCharCode(65 + i);
    if ((i + shift) % opts.length === ansIdx) answer = optId;
    return { id: optId, label };
  });
  return {
    id,
    tier,
    interactionMode: 'mcq',
    promptText,
    payload: { options, answer },
    hints,
    explanation
  };
}

export const EUROPE_GEO_UNIT = {
  id: 'geo_unit_y6_europe_region',
  yearGroup: 'year6',
  topicId: 'geo_y6_europe_region',
  objectiveId: 'geography.year6.europe_region',
  domain: 'European Study',
  diagramKind: 'europe_region',
  genre: 'KS2 Geography · European Region Study',
  title: 'European Region Study: Bay of Naples, Mediterranean & the Alps vs UK',
  hook: 'Stand beneath smoking Mount Vesuvius in southern Italy and you will spot vineyards, lemon groves and busy ferry ports thriving side by side — a dramatic contrast with Britain’s mild green lowlands!',
  takeaways: [
    'Locate key European countries, capitals (Paris, Rome, Berlin, Madrid, Athens) and mountain ranges (Alps, Pyrenees)',
    'Contrast temperate UK climate with hot dry Mediterranean summers & mild wet winters',
    'Compare human geography: tourism, agriculture, volcanic soils and trade links'
  ],
  deepDive: [
    { heading: 'Europe’s Capitals & Major Landforms', detail: 'Major European mountain chains include the snowy Alps (France, Switzerland, Italy, Austria) and the Pyrenees (France–Spain). Key rivers like the Danube and Rhine connect landlocked nations to coastal trade ports.', example: 'Rome (Italy), Paris (France), Madrid (Spain), Berlin (Germany), Athens (Greece).' },
    { heading: 'Climate Contrast: UK vs Campania (Italy)', detail: 'Britain has a temperate maritime climate: cool summers, mild winters and rain evenly across the year. Southern Italy enjoys a Mediterranean climate: hot sunny dry summers and mild wetter winters.', example: 'Citrus fruits, olives and sun-ripened tomatoes thrive in southern Italy.' },
    { heading: 'Living Beside Mount Vesuvius', detail: 'Campania lies near the Eurasian–African plate boundary. Despite historic eruption risk (Pompeii, AD 79), rich volcanic mineral soils feed abundant farms while ancient ruins draw millions of tourists yearly.', example: 'Tourism and farming shape local jobs and transport networks.' }
  ],
  didYouKnow: [
    'The Rhine flows over 1,200 km from the Swiss Alps all the way to the busy North Sea port of Rotterdam.',
    'Italy sits roughly 1,400 km south-east of London — closer to the Equator, explaining its warmer sunny summers!'
  ],
  myths: [
    { myth: 'All of Europe shares identical weather and landscapes.', truth: 'Europe stretches from icy Arctic tundra in Norway to sunny Mediterranean coasts in Greece and Spain!' },
    { myth: 'The Alps only sit inside Switzerland.', truth: 'The Alps curve across eight countries including France, Italy, Austria and Switzerland.' }
  ],
  miniCheck: {
    question: 'Why do olive groves and lemons thrive near Naples (Italy) more easily than in northern Scotland?',
    options: ['Hot dry Mediterranean summers with long strong sunshine', 'Heavy permafrost all year', 'Zero rainfall ever'],
    correctIndex: 0,
    explanation: 'Closer to the Equator, southern Italy receives stronger year-round solar warmth.'
  },
  glossary: [
    { term: 'Mediterranean', meaning: 'Climate with hot dry summers and mild wetter winters.', example: 'Southern Italy, Spain and Greece.' },
    { term: 'Temperate', meaning: 'Moderate climate without extreme year-round heat or freezing cold.', example: 'The United Kingdom.' },
    { term: 'Region', meaning: 'An area sharing distinct physical and human characteristics.', example: 'Campania around the Bay of Naples.' },
    { term: 'Volcanic Soil', meaning: 'Mineral-rich farmland created from weathered volcanic ash.', example: 'Farms on Mount Vesuvius’s slopes.' }
  ],
  paragraphs: [
    'Europe contains diverse regions stretching from Arctic Norway down to the sunny Mediterranean coasts of Italy, Spain and Greece.',
    'Britain experiences a temperate maritime climate with year-round rain, whereas the Bay of Naples has hot dry summers and mild wetter winters.',
    'Major European physical landmarks include the snowy Alps mountain range and navigable trade rivers such as the Rhine and Danube.',
    'Around Mount Vesuvius in Campania, volcanic soil nourishes rich agriculture alongside historic tourism boosting local jobs.'
  ],
  keyWords: ['Mediterranean', 'temperate', 'Alps', 'volcanic soil', 'tourism'],
  questions: [
    qMcq('y6_eu_q01', 1, 'Which climate describes the United Kingdom compared to southern Italy?', ['Temperate maritime (mild, rain all year)', 'Arctic tundra', 'Hot arid desert', 'Tropical rainforest'], 0, ['Check paragraph 2.', 'Moderate year-round weather.', 'Temperate maritime.'], 'UK receives steady maritime rain.'),
    qMcq('y6_eu_q02', 1, 'What defines a MEDITERRANEAN climate?', ['Hot dry summers and mild wetter winters', 'Freezing summers and dry ice', 'Daily monsoon rain', 'Permanent snow'], 0, ['Think holiday weather in Italy/Spain.', 'Check paragraph 2.', 'Hot dry summers.'], 'Mediterranean summers stay sunny & dry.'),
    qMcq('y6_eu_q03', 1, 'Which major European mountain range curves across France, Switzerland, Italy and Austria?', ['The Alps', 'The Andes', 'The Pennines', 'The Rockies'], 0, ['Famous European ski peaks.', 'Check paragraph 3.', 'The Alps.'], 'Alps span eight European nations.'),
    qMcq('y6_eu_q04', 1, 'Which city is the capital of Italy?', ['Rome', 'Madrid', 'Berlin', 'Paris'], 0, ['Ancient empire capital.', 'Colosseum city.', 'Rome.'], 'Rome is Italy’s capital.'),
    qMcq('y6_eu_q05', 2, 'Why are soils on Mount Vesuvius’s slopes heavily farmed despite eruption danger?', ['Weathered volcanic ash creates fertile mineral-rich soil', 'Snow stays year-round', 'No sunlight reaches it', 'Rivers vanish'], 0, ['Check paragraph 4.', 'Mineral nutrients.', 'Fertile volcanic soil.'], 'Economic farming reward outweighs risk.'),
    qMcq('y6_eu_q06', 2, 'Heading from London to Rome, which approximate compass direction do you fly?', ['South-East', 'North-West', 'Due North', 'South-West'], 0, ['Italy lies lower and further right on a European map.', 'East + South.', 'South-East.'], 'Rome is south-east of London.'),
    qMcq('y6_eu_q07', 2, 'Which major river helps trade travel from the Alps north to the North Sea?', ['River Rhine', 'River Thames', 'River Nile', 'River Amazon'], 0, ['Check Did You Know.', 'Flows to Rotterdam.', 'River Rhine.'], 'The Rhine is a vital trade corridor.'),
    qMcq('y6_eu_q08', 2, 'Which human economic activity draws millions to Pompeii and the Bay of Naples each year?', ['Tourism', 'Coal mining', 'Polar fishing', 'Ice harvesting'], 0, ['Ancient Roman ruins.', 'Visitors & hotels.', 'Tourism.'], 'Heritage fuels Campania’s tourism.'),
    qMcq('y6_eu_q09', 2, 'Why does southern Italy grow more olives and citrus than northern England?', ['Stronger summer sunshine and warmer Mediterranean temperatures', 'Less daylight', 'More permafrost', 'No soil'], 0, ['Latitude & heat.', 'Closer to Equator.', 'Warmer sunshine.'], 'Heat favours Mediterranean crops.'),
    qMcq('y6_eu_q10', 1, 'Match the capital city to Spain:', ['Madrid', 'Athens', 'Berlin', 'Lisbon'], 0, ['Central Spain.', 'Not Greece (Athens) or Germany (Berlin).', 'Madrid.'], 'Madrid is Spain’s capital.'),
    qMcq('y6_eu_q11', 2, 'Match the capital city to Greece:', ['Athens', 'Paris', 'Rome', 'Oslo'], 0, ['Ancient democracy home.', 'Parthenon city.', 'Athens.'], 'Athens is Greece’s capital.'),
    qMcq('y6_eu_q12', 3, 'Regional Comparison: Why is the UK wetter in summer than Naples?', ['Moist Atlantic winds bring frequent rain depressions year-round', 'Naples sits in the Arctic', 'UK lies on the Equator', 'Alps block UK sun'], 0, ['Maritime west winds.', 'Check ocean proximity.', 'Atlantic moisture.'], 'Atlantic weather tracks drive UK rain.'),
    qMcq('y6_eu_q13', 3, 'Human Risk Enquiry: How does modern Italy reduce harm around active Vesuvius?', ['Continuous seismograph monitoring, evacuation plans & building rules', 'Pretending it is extinct', 'Blocking all ports', 'Removing soil'], 0, ['Think about volcano preparedness.', 'Scientific monitoring & warning systems.', 'Continuous monitoring & evacuation plans.'], 'Warning systems save lives.', 1),
    qMcq('y6_eu_q14', 2, 'Which European nation sits north of the UK across the Norwegian Sea with tundra regions?', ['Norway', 'Italy', 'Spain', 'Greece'], 0, ['Check Myths note.', 'Arctic Scandinavia.', 'Norway.'], 'Norway stretches into the Arctic Circle.', 2),
    qMcq('y6_eu_q15', 3, 'Which statement correctly contrasts the UK and the Bay of Naples?', ['UK: temperate rain year-round, rolling green hills; Naples: Mediterranean hot dry summers, volcanic slopes', 'Both share identical desert rainfall', 'UK has active volcanoes daily', 'Naples has permanent snowfields'], 0, ['Combine physical + climate facts.', 'Option matching both regions accurately.', 'UK maritime vs Naples Mediterranean.'], 'Synthesises climate and landform contrast.', 3),
    qMcq('y6_eu_q16', 1, 'Which European mountain range separates France and Spain?', ['The Pyrenees', 'The Pennines', 'The Highlands', 'The Himalayas'], 0, ['Border between France & Spain.', 'Not the UK Pennines.', 'Pyrenees.'], 'Pyrenees form the France–Spain border.', 1)
  ]
};
