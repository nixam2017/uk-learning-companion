/**
 * UK National Curriculum Key Stage 2 Geography Metadata (Years 3 & 6).
 */

const GEO_RUNGS = [
  { id: 'warmup', label: 'Recall', desc: 'Places, terms & map symbols' },
  { id: 'core', label: 'Apply', desc: 'Explain processes & human/physical links' },
  { id: 'stretch', label: 'Fieldwork', desc: 'Grid coordinates, maps & analysis' }
];

export const GEOGRAPHY_TOPICS = [
  // Year 3
  {
    id: 'geo_y3_uk',
    yearGroup: 'year3',
    domain: 'Locational UK',
    title: 'UK Nations, Counties & Landscapes',
    subtitle: 'Countries, capitals, major rivers (Thames, Severn) & highest peaks',
    sample: 'Where the River Severn flows vs Pennines highlands',
    examTags: [],
    rungs: GEO_RUNGS
  },
  {
    id: 'geo_y3_water_rivers',
    yearGroup: 'year3',
    domain: 'Physical Geography',
    title: 'Water Cycle & River Journeys',
    subtitle: 'Evaporation, condensation, precipitation, meanders & floodplains',
    sample: 'How sunlight powers continuous water recycling',
    examTags: [],
    rungs: GEO_RUNGS
  },
  {
    id: 'geo_y3_volcanoes',
    yearGroup: 'year3',
    domain: 'Physical Geography',
    title: 'Volcanoes, Earthquakes & Mountains',
    subtitle: 'Earth’s crust plates, Pacific Ring of Fire, magma chambers & epicentres',
    sample: 'Why tectonic boundaries trigger earthquakes & volcanoes',
    examTags: [],
    rungs: GEO_RUNGS
  },

  // Year 6
  {
    id: 'geo_y6_latitude_time',
    yearGroup: 'year6',
    domain: 'Global Locational',
    title: 'Latitude, Tropics & Time Zones',
    subtitle: 'Equator, Tropics of Cancer/Capricorn, Greenwich Meridian & GMT clocks',
    sample: 'Why Tokyo sits 9 hours ahead of London Greenwich GMT',
    examTags: [],
    rungs: GEO_RUNGS
  },
  {
    id: 'geo_y6_biomes_trade',
    yearGroup: 'year6',
    domain: 'Human & Place',
    title: 'Biomes, South America & Fair Trade',
    subtitle: 'Amazon rainforest climate vs UK woodland, natural resources & trade links',
    sample: 'How Fairtrade prices protect tropical farmers',
    examTags: [],
    rungs: GEO_RUNGS
  },
  {
    id: 'geo_y6_maps_grids',
    yearGroup: 'year6',
    domain: 'Fieldwork & Maps',
    title: 'OS Maps: Compass & Grid References',
    subtitle: '4- and 6-figure Eastings/Northings, contour lines & 8 compass points',
    sample: 'Find grid square 42 18 along corridor & up stairs',
    examTags: [],
    rungs: GEO_RUNGS
  },
  {
    id: 'geo_y6_europe_region',
    yearGroup: 'year6',
    domain: 'European Study',
    title: 'European Region: Naples & Alps vs UK',
    subtitle: 'Statutory KS2 comparison: capitals, Alps, Mediterranean vs UK climate',
    sample: 'Why olives thrive near Mount Vesuvius',
    examTags: [],
    rungs: GEO_RUNGS
  }
];

export const GEOGRAPHY_OBJECTIVES = [
  {
    id: 'geography.year3.uk_locations',
    yearGroup: 'year3',
    domain: 'Locational UK',
    topicId: 'geo_y3_uk',
    title: 'KS2 UK — Countries, counties, major cities & rivers',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'geography.year3.water_rivers',
    yearGroup: 'year3',
    domain: 'Physical Geography',
    topicId: 'geo_y3_water_rivers',
    title: 'KS2 Physical — Water cycle & river meanders/deposition',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'geography.year3.volcanoes_earthquakes',
    yearGroup: 'year3',
    domain: 'Physical Geography',
    topicId: 'geo_y3_volcanoes',
    title: 'KS2 Physical — Tectonic plates, volcanoes & mountain formation',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'geography.year6.latitude_timezones',
    yearGroup: 'year6',
    domain: 'Global Locational',
    topicId: 'geo_y6_latitude_time',
    title: 'KS2 Global — Equator, tropics, Prime Meridian & world time zones',
    tiers: [1, 2, 3],
    examTags: []
  },
  {
    id: 'geography.year6.biomes_trade',
    yearGroup: 'year6',
    domain: 'Human & Place',
    topicId: 'geo_y6_biomes_trade',
    title: 'KS2 Biomes & Trade — Rainforests, natural resources & Fairtrade',
    tiers: [1, 2, 3],
    prerequisites: ['geography.year3.water_rivers'],
    examTags: []
  },
  {
    id: 'geography.year6.map_grid_skills',
    yearGroup: 'year6',
    domain: 'Fieldwork & Maps',
    topicId: 'geo_y6_maps_grids',
    title: 'KS2 Fieldwork — 4-/6-figure OS grid references, contours & compass',
    tiers: [1, 2, 3],
    prerequisites: ['geography.year3.uk_locations'],
    examTags: []
  },
  {
    id: 'geography.year6.europe_region',
    yearGroup: 'year6',
    domain: 'European Study',
    topicId: 'geo_y6_europe_region',
    title: 'KS2 Europe — Comparing Mediterranean/Alpine Europe & UK climate',
    tiers: [1, 2, 3],
    examTags: []
  }
];
