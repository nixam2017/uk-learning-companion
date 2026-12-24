/**
 * Dynamic ESM Subject Module Registry.
 * Loads modules from modules.json and optional user-registered URLs, validating SubjectModule v1.0.
 */

import { validateModuleContract } from './contracts.js';
import { CurriculumGraph } from './curriculum.js';

export async function loadModuleRegistry({
  manifestUrl = './modules.json',
  baseUrl = typeof window !== 'undefined' ? window.location.href : import.meta.url,
  customModules = [],
  fetcher = typeof fetch === 'function' ? fetch.bind(globalThis) : null,
  importer = url => import(url)
} = {}) {
  let manifestEntries = [];
  const loadErrors = [];

  if (manifestUrl && fetcher) {
    try {
      const resolvedManifest = new URL(manifestUrl, baseUrl).href;
      const resp = await fetcher(resolvedManifest);
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status} loading ${resolvedManifest}`);
      }
      const parsed = await resp.json();
      manifestEntries = Array.isArray(parsed.modules) ? parsed.modules : [];
    } catch (err) {
      loadErrors.push({ id: 'manifest', entry: manifestUrl, errors: [err.message] });
    }
  }

  const combinedEntries = [
    ...manifestEntries,
    ...(Array.isArray(customModules) ? customModules.map(c => ({ ...c, isCustom: true })) : [])
  ].filter(e => e && e.enabled !== false);

  const modules = [];
  const moduleEntries = new Map();
  const seenIds = new Set();

  for (const entry of combinedEntries) {
    try {
      const resolvedEntry = new URL(entry.entry, baseUrl).href;
      const imported = await importer(resolvedEntry);
      const mod = imported?.default || imported?.module || imported;
      const check = validateModuleContract(mod);

      if (!check.valid) {
        loadErrors.push({ id: entry.id || 'unknown', entry: resolvedEntry, errors: check.errors });
        continue;
      }

      if (seenIds.has(mod.id)) {
        loadErrors.push({
          id: mod.id,
          entry: resolvedEntry,
          errors: [`Duplicate module id "${mod.id}" skipped.`]
        });
        continue;
      }

      seenIds.add(mod.id);
      const role = entry.role || mod.role || 'core';
      modules.push(mod);
      moduleEntries.set(mod.id, {
        ...entry,
        id: mod.id,
        role,
        title: mod.title,
        version: mod.version || entry.version || '1.0.0',
        resolvedEntry
      });
    } catch (err) {
      loadErrors.push({
        id: entry.id || 'unknown',
        entry: entry.entry,
        errors: [err.message || String(err)]
      });
    }
  }

  const curriculum = new CurriculumGraph(modules);
  const byId = new Map(modules.map(m => [m.id, m]));

  return {
    modules,
    moduleEntries,
    curriculum,
    loadErrors,
    getModule(id) {
      return byId.get(id) || null;
    },
    getModuleRole(id) {
      return moduleEntries.get(id)?.role || byId.get(id)?.role || 'core';
    },
    listModules() {
      return modules;
    }
  };
}
