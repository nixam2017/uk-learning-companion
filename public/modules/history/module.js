/**
 * UK National Curriculum Key Stage 2 History Subject Module (Study Area).
 */

import { createStudyModule } from '../shared/study_engine.js';
import { HISTORY_OBJECTIVES, HISTORY_TOPICS } from './curriculum.js';
import { Y3_HISTORY_UNITS } from './units_y3.js';
import { Y6_HISTORY_UNITS } from './units_y6.js';
import { renderHistoryDiagramSVG } from './widgets.js';
import { HISTORY_LESSONS } from './lessons.js';

export default createStudyModule({
  id: 'history',
  title: 'History',
  icon: '🏛️',
  tagline: 'Journey from Stone Age villages and Roman forts to Vikings, Ancient Greece, Egypt, the Maya & WWII Britain.',
  description:
    'KS2 National Curriculum History (Years 3 & 6): illustrated chronological guides, primary source enquiries, and animated timelines.',
  version: '1.0.0',
  role: 'study',
  accentColor: '#b45309',
  supportedYears: ['year3', 'year6'],
  topics: HISTORY_TOPICS,
  objectives: HISTORY_OBJECTIVES,
  units: [...Y3_HISTORY_UNITS, ...Y6_HISTORY_UNITS],
  lessons: HISTORY_LESSONS,
  renderDiagram: kind => renderHistoryDiagramSVG(kind)
});
