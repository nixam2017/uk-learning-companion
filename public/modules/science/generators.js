import { Y3_SCIENCE_UNITS } from './units_y3.js';
import { Y6_SCIENCE_UNITS } from './units_y6.js';
import { Y45_SCIENCE_BRIDGE_UNITS } from './units_y45_bridge.js';
import scienceModule from './module.js';

export function getAllScienceUnits(yearGroup = null) {
  const all = [...Y3_SCIENCE_UNITS, ...Y6_SCIENCE_UNITS, ...Y45_SCIENCE_BRIDGE_UNITS];
  return yearGroup ? all.filter(u => u.yearGroup === yearGroup) : all;
}

export function generateScienceQuestion(req) {
  return scienceModule.generateQuestion(req);
}
