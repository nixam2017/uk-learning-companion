/**
 * UK National Curriculum Key Stage 2 English Writing Study Module (Study Area).
 */

import { createStudyModule } from '../shared/study_engine.js';
import { WRITING_OBJECTIVES, WRITING_TOPICS } from './curriculum.js';
import { Y3_WRITING_UNITS } from './units_y3.js';
import { Y6_WRITING_UNITS } from './units_y6.js';
import { renderWritingDiagramSVG } from './widgets.js';
import { WRITING_LESSONS } from './lessons.js';

export default createStudyModule({
  id: 'english-writing',
  title: 'English Writing',
  icon: '✍️',
  tagline: 'Build rich story settings, dialogue craft, formal/informal register & cohesive KS2 compositions.',
  description:
    'KS2 National Curriculum Writing Workshop (Years 3 & 6 TAF): narrative technique, non-fiction clarity, and Greater-Depth editing.',
  version: '1.0.0',
  role: 'study',
  accentColor: '#db2777',
  supportedYears: ['year3', 'year6'],
  topics: WRITING_TOPICS,
  objectives: WRITING_OBJECTIVES,
  units: [...Y3_WRITING_UNITS, ...Y6_WRITING_UNITS],
  lessons: WRITING_LESSONS,
  renderDiagram: kind => renderWritingDiagramSVG(kind)
});
