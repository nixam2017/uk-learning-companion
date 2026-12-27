/**
 * UK National Curriculum Key Stage 2 Computing Subject Module (Study Area).
 */

import { createStudyModule } from '../shared/study_engine.js';
import { COMPUTING_OBJECTIVES, COMPUTING_TOPICS } from './curriculum.js';
import { Y3_COMPUTING_UNITS } from './units_y3.js';
import { Y6_COMPUTING_UNITS } from './units_y6.js';
import { renderComputingDiagramSVG } from './widgets.js';
import { COMPUTING_LESSONS } from './lessons.js';

export default createStudyModule({
  id: 'computing',
  title: 'Computing',
  icon: '💻',
  tagline: 'Start with playful everyday tech, robot steps & animations, then master coding logic, pixel bits, networks & online safety.',
  description:
    'Complete KS2 Computing (Years 3 & 6): playful digital systems, step-by-step Barefoot/Scratch coding, data bits, networks & digital literacy.',
  version: '2.0.0',
  role: 'study',
  accentColor: '#7c3aed',
  supportedYears: ['year3', 'year6'],
  topics: COMPUTING_TOPICS,
  objectives: COMPUTING_OBJECTIVES,
  units: [...Y3_COMPUTING_UNITS, ...Y6_COMPUTING_UNITS],
  lessons: COMPUTING_LESSONS,
  renderDiagram: kind => renderComputingDiagramSVG(kind)
});
