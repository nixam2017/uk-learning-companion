/**
 * Formal SubjectModule v1.0 contract constants, normalization, and validation.
 */

export function escapeHTML(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Escapes HTML safely, then renders inline markdown tokens (`code`, **bold**, *italic*)
 * into semantic HTML tags (`<code class="inline-code">`, `<strong>`, `<em>`).
 */
export function formatInlineHTML(str) {
  const codeSpans = [];
  let escaped = escapeHTML(str);
  escaped = escaped.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code class="inline-code">${code}</code>`);
    return `\u0000CODE_${idx}\u0000`;
  });
  escaped = escaped.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  escaped = escaped.replace(
    /(^|[^\p{L}\p{N}*])\*([^\s*\n](?:[^*\n]*?[^\s*\n])?)\*(?=$|[^\p{L}\p{N}*])/gu,
    '$1<em>$2</em>'
  );
  return escaped.replace(/\u0000CODE_(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)] || '');
}

/**
 * Strips inline markdown tokens (`code`, **bold**, *italic*) for clean text-to-speech output.
 */
export function stripInlineMarkdown(str) {
  const codeSpans = [];
  let text = String(str ?? '');
  text = text.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(code);
    return `\u0000CODE_${idx}\u0000`;
  });
  text = text.replace(/\*\*([^*\n]+?)\*\*/g, '$1');
  text = text.replace(
    /(^|[^\p{L}\p{N}*])\*([^\s*\n](?:[^*\n]*?[^\s*\n])?)\*(?=$|[^\p{L}\p{N}*])/gu,
    '$1$2'
  );
  return text.replace(/\u0000CODE_(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)] || '');
}

export const CONTRACT_VERSION = '1.0';

export const YEAR_GROUPS = [
  { id: 'year1', label: 'Year 1 (Ages 5–6)', shortLabel: 'Year 1', keyStage: 'ks1', ages: '5–6' },
  { id: 'year2', label: 'Year 2 (Ages 6–7)', shortLabel: 'Year 2', keyStage: 'ks1', ages: '6–7' },
  { id: 'year3', label: 'Year 3 (Ages 7–8)', shortLabel: 'Year 3', keyStage: 'ks2', ages: '7–8' },
  { id: 'year4', label: 'Year 4 (Ages 8–9)', shortLabel: 'Year 4', keyStage: 'ks2', ages: '8–9' },
  { id: 'year5', label: 'Year 5 (Ages 9–10)', shortLabel: 'Year 5', keyStage: 'ks2', ages: '9–10' },
  { id: 'year6', label: 'Year 6 SATs (Ages 10–11)', shortLabel: 'Year 6 SATs', keyStage: 'ks2', ages: '10–11' }
];

export const DEPTH_TIERS = {
  1: { tier: 1, rung: 'warmup', label: 'Warm-up', pedagogy: 'Fluency & Recall' },
  2: { tier: 2, rung: 'core', label: 'Core', pedagogy: 'Application & Method' },
  3: { tier: 3, rung: 'stretch', label: 'Stretch', pedagogy: 'Reasoning & Transfer' }
};

export const VALID_INTERACTION_MODES = new Set([
  'numeric',
  'mcq',
  'cloze',
  'token-select',
  'spell-input',
  'passage-evidence',
  'find-and-copy',
  'custom'
]);

export const VALID_MODULE_ROLES = new Set(['core', 'study', 'optional']);

export function normalizeModuleRole(role) {
  return VALID_MODULE_ROLES.has(role) ? role : 'core';
}

const VALID_YEAR_IDS = new Set(YEAR_GROUPS.map(y => y.id));

/**
 * Converts a legacy rung id ('warmup' | 'core' | 'stretch') or numeric tier to DepthTier (1 | 2 | 3).
 */
export function normalizeTier(tierOrRung) {
  if (tierOrRung === 1 || tierOrRung === 'warmup') return 1;
  if (tierOrRung === 3 || tierOrRung === 'stretch') return 3;
  return 2;
}

/**
 * Converts a DepthTier (1 | 2 | 3) to legacy rung id ('warmup' | 'core' | 'stretch').
 */
export function tierToRung(tier) {
  return DEPTH_TIERS[normalizeTier(tier)].rung;
}

/**
 * Normalizes a hint entry (plain string or structured hint object) to `{ title, text, ... }`.
 */
export function normalizeHint(hint, index = 0) {
  if (typeof hint === 'string') {
    return { title: `Clue ${index + 1}`, text: hint };
  }
  if (hint && typeof hint === 'object') {
    return {
      ...hint,
      title: String(hint.title || `Clue ${index + 1}`),
      text: String(hint.text || '')
    };
  }
  return { title: `Clue ${index + 1}`, text: '' };
}

/**
 * Validates that a dynamically imported module satisfies SubjectModule v1.0.
 */
export function validateModuleContract(mod) {
  const errors = [];
  const warnings = [];

  if (!mod || typeof mod !== 'object') {
    return { valid: false, errors: ['Module export must be an object.'], warnings };
  }

  if (mod.contractVersion !== CONTRACT_VERSION) {
    errors.push(`Unsupported contractVersion "${mod.contractVersion}"; expected "${CONTRACT_VERSION}".`);
  }
  if (typeof mod.id !== 'string' || !/^[a-z0-9-]+$/.test(mod.id)) {
    errors.push('Module "id" must be a lowercase alphanumeric/hyphen string.');
  }
  if (typeof mod.title !== 'string' || !mod.title.trim()) {
    errors.push('Module "title" must be a non-empty string.');
  }
  if (typeof mod.version !== 'string' || !mod.version.trim()) {
    warnings.push('Module "version" is missing; defaulting to "0.0.0".');
  }
  if (!Array.isArray(mod.supportedYears) || mod.supportedYears.some(y => !VALID_YEAR_IDS.has(y))) {
    errors.push('Module "supportedYears" must be a valid year1..year6 array.');
  }
  if (mod.role && !VALID_MODULE_ROLES.has(mod.role)) {
    errors.push(`Invalid module role "${mod.role}"; expected core, study, or optional.`);
  }

  if (typeof mod.getCurriculum !== 'function') {
    errors.push('Module must implement getCurriculum().');
  } else {
    try {
      const curr = mod.getCurriculum();
      if (!curr || !Array.isArray(curr.topics) || !Array.isArray(curr.objectives)) {
        errors.push('getCurriculum() must return { topics: [], objectives: [] }.');
      } else {
        const objIds = new Set();
        for (const obj of curr.objectives) {
          if (!obj.id || !obj.yearGroup || !obj.domain || !obj.topicId || !obj.title) {
            errors.push(`Invalid objective entry: ${JSON.stringify(obj)}`);
            break;
          }
          if (objIds.has(obj.id)) {
            errors.push(`Duplicate objective id "${obj.id}".`);
            break;
          }
          objIds.add(obj.id);
        }
      }
    } catch (err) {
      errors.push(`getCurriculum() threw: ${err.message}`);
    }
  }

  if (typeof mod.generateQuestion !== 'function') {
    errors.push('Module must implement generateQuestion(req).');
  }
  if (typeof mod.checkSubmission !== 'function') {
    errors.push('Module must implement checkSubmission(question, submission).');
  }

  return { valid: errors.length === 0, errors, warnings };
}
