/**
 * UK National Curriculum Primary Science Subject Module (Complete Y3 & Y6 Statutory Study Area).
 */

import { createStudyModule } from '../shared/study_engine.js';
import { SCIENCE_OBJECTIVES, SCIENCE_TOPICS } from './curriculum.js';
import { Y3_SCIENCE_UNITS } from './units_y3.js';
import { Y6_SCIENCE_UNITS } from './units_y6.js';
import { Y45_SCIENCE_BRIDGE_UNITS } from './units_y45_bridge.js';
import { renderScienceDiagramSVG } from './widgets.js';
import { listScienceConceptLessons } from './lessons.js';

export default createStudyModule({
  id: 'science',
  title: 'Science',
  icon: '🔬',
  tagline: 'Explore all 5 statutory NC topics per year—plants, skeletons, rocks, light, magnets, classification, circulation, evolution & circuits.',
  description:
    'Complete KS2 Primary Science (Years 3 & 6): illustrated study guides, animated scientific concepts, and working scientifically.',
  version: '1.1.0',
  role: 'study',
  accentColor: '#0284c7',
  supportedYears: ['year3', 'year6'],
  topics: SCIENCE_TOPICS,
  objectives: SCIENCE_OBJECTIVES,
  units: [...Y3_SCIENCE_UNITS, ...Y6_SCIENCE_UNITS, ...Y45_SCIENCE_BRIDGE_UNITS],
  lessons: listScienceConceptLessons(),
  renderDiagram: kind => renderScienceDiagramSVG(kind)
});
