/**
 * UK National Curriculum Key Stage 2 Geography Subject Module (Study Area).
 */

import { createStudyModule } from '../shared/study_engine.js';
import { GEOGRAPHY_OBJECTIVES, GEOGRAPHY_TOPICS } from './curriculum.js';
import { Y3_GEO_UNITS } from './units_y3.js';
import { Y6_GEO_UNITS } from './units_y6.js';
import { EUROPE_GEO_UNIT } from './units_europe.js';
import { renderGeographyDiagramSVG } from './widgets.js';
import { GEOGRAPHY_LESSONS } from './lessons.js';

export default createStudyModule({
  id: 'geography',
  title: 'Geography',
  icon: '🌍',
  tagline: 'Explore UK nations, rivers & volcanoes alongside world latitude, time zones, biomes, Fairtrade & OS grid references.',
  description:
    'KS2 National Curriculum Geography (Years 3 & 6): physical processes, human resources, global biomes, and interactive map skills.',
  version: '1.0.0',
  role: 'study',
  accentColor: '#059669',
  supportedYears: ['year3', 'year6'],
  topics: GEOGRAPHY_TOPICS,
  objectives: GEOGRAPHY_OBJECTIVES,
  units: [...Y3_GEO_UNITS, ...Y6_GEO_UNITS, EUROPE_GEO_UNIT],
  lessons: GEOGRAPHY_LESSONS,
  renderDiagram: kind => renderGeographyDiagramSVG(kind)
});
