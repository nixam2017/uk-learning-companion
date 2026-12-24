/**
 * Unified UK National Curriculum Graph (KS1/KS2, Years 1–6) aggregated from registered modules.
 */

import { normalizeModuleRole, YEAR_GROUPS } from './contracts.js';

export class CurriculumGraph {
  constructor(modules = []) {
    this.modules = new Map();
    this.objectives = new Map();
    this.topics = [];
    this.topicsByKey = new Map();
    this.dependents = new Map();

    for (const mod of modules) {
      this.registerModuleCurriculum(mod);
    }
  }

  registerModuleCurriculum(mod) {
    this.modules.set(mod.id, mod);
    const modRole = normalizeModuleRole(mod.role);
    const curr = mod.getCurriculum();

    for (const topic of curr.topics || []) {
      const enriched = {
        ...topic,
        moduleId: mod.id,
        moduleRole: modRole,
        moduleTitle: mod.title,
        accentColor: mod.accentColor || '#2563eb'
      };
      this.topics.push(enriched);
      this.topicsByKey.set(`${mod.id}:${topic.yearGroup}:${topic.id}`, enriched);
    }

    for (const obj of curr.objectives || []) {
      const enrichedObj = {
        ...obj,
        moduleId: mod.id,
        moduleRole: modRole,
        moduleTitle: mod.title,
        keyStage: obj.keyStage || (obj.yearGroup === 'year1' || obj.yearGroup === 'year2' ? 'ks1' : 'ks2'),
        prerequisites: Array.isArray(obj.prerequisites) ? obj.prerequisites : [],
        examTags: Array.isArray(obj.examTags) ? obj.examTags : [],
        tiers: Array.isArray(obj.tiers) && obj.tiers.length ? obj.tiers : [1, 2, 3]
      };
      this.objectives.set(enrichedObj.id, enrichedObj);

      for (const prereqId of enrichedObj.prerequisites) {
        if (!this.dependents.has(prereqId)) this.dependents.set(prereqId, []);
        this.dependents.get(prereqId).push(enrichedObj.id);
      }
    }
  }

  getObjective(objectiveId) {
    return this.objectives.get(objectiveId) || null;
  }

  getTopic(moduleId, yearGroup, topicId) {
    return this.topicsByKey.get(`${moduleId}:${yearGroup}:${topicId}`) || null;
  }

  /**
   * Queries objectives matching optional filters (moduleIds, yearGroup, keyStage, domains, topicId, examTags, objectiveIds).
   */
  getObjectives(filter = {}) {
    const modSet = filter.moduleIds?.length ? new Set(filter.moduleIds) : null;
    const roleSet = filter.roles?.length ? new Set(filter.roles) : null;
    const domSet = filter.domains?.length ? new Set(filter.domains) : null;
    const tagSet = filter.examTags?.length ? new Set(filter.examTags) : null;
    const idSet = filter.objectiveIds?.length ? new Set(filter.objectiveIds) : null;

    const results = [];
    for (const obj of this.objectives.values()) {
      if (filter.moduleId && obj.moduleId !== filter.moduleId) continue;
      if (modSet && !modSet.has(obj.moduleId)) continue;
      if (roleSet && !roleSet.has(obj.moduleRole || 'core')) continue;
      if (filter.yearGroup && obj.yearGroup !== filter.yearGroup) continue;
      if (filter.keyStage && obj.keyStage !== filter.keyStage) continue;
      if (filter.domain && obj.domain !== filter.domain) continue;
      if (domSet && !domSet.has(obj.domain)) continue;
      if (filter.topicId && obj.topicId !== filter.topicId) continue;
      if (idSet && !idSet.has(obj.id)) continue;
      if (tagSet && !obj.examTags.some(t => tagSet.has(t))) continue;
      results.push(obj);
    }
    return results;
  }

  getTopics(filter = {}) {
    const roleSet = filter.roles?.length ? new Set(filter.roles) : null;
    return this.topics.filter(t => {
      if (filter.moduleId && t.moduleId !== filter.moduleId) return false;
      if (roleSet && !roleSet.has(t.moduleRole || 'core')) return false;
      if (filter.yearGroup && t.yearGroup !== filter.yearGroup) return false;
      if (filter.domain && t.domain !== filter.domain) return false;
      return true;
    });
  }

  /**
   * Resolves direct or recursive prerequisites that actually exist in the registered graph.
   */
  getPrerequisites(objectiveId, recursive = false) {
    const visited = new Set();
    const out = [];
    const visit = id => {
      const obj = this.objectives.get(id);
      if (!obj) return;
      for (const pid of obj.prerequisites) {
        if (visited.has(pid) || !this.objectives.has(pid)) continue;
        visited.add(pid);
        out.push(this.objectives.get(pid));
        if (recursive) visit(pid);
      }
    };
    visit(objectiveId);
    return out;
  }

  /**
   * Returns YEAR_GROUPS ordered list annotated with active curriculum availability.
   */
  getYearGroupSummary() {
    return YEAR_GROUPS.map(yg => {
      const objs = this.getObjectives({ yearGroup: yg.id });
      const modules = [...new Set(objs.map(o => o.moduleId))];
      return {
        ...yg,
        objectiveCount: objs.length,
        active: objs.length > 0,
        moduleIds: modules
      };
    });
  }
}
