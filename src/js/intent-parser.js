// Webisaurus Natural Language Intent Parser
// Translates user questions and intent phrases into deterministic routing actions

import { t, translateConceptName } from './i18n.js';

const KNOWN_LANGUAGES = [
  'python', 'javascript', 'typescript', 'go', 'rust', 'cpp', 'c', 'java', 'csharp',
  'kotlin', 'swift', 'ruby', 'php', 'zig', 'lua', 'bash', 'scala', 'dart', 'elixir',
  'haskell', 'clojure', 'perl', 'r', 'julia', 'nim', 'ocaml', 'fsharp', 'erlang'
];

const CONCEPT_KEYWORDS = {
  error_handling: ['error', 'errors', 'exception', 'exceptions', 'try', 'catch', 'except', 'panic', 'result', 'unwrap', 'recover'],
  variables: ['variable', 'variables', 'const', 'constant', 'let', 'mutability', 'immutable', 'mut'],
  data_types: ['type', 'types', 'typing', 'primitive', 'struct', 'data type'],
  operators: ['operator', 'operators', 'arithmetic', 'logical', 'comparison'],
  conditionals: ['if', 'else', 'condition', 'conditionals', 'branch', 'ternary'],
  pattern_matching: ['pattern matching', 'match', 'switch', 'case', 'destructuring'],
  for_loop: ['for loop', 'for loops', 'iterate', 'iteration', 'loop', 'loops'],
  while_loop: ['while loop', 'while', 'do while'],
  range: ['range', 'slice', 'slicing', 'intervals'],
  iterators: ['iterator', 'iterators', 'generator', 'generators', 'yield', 'lazy'],
  functions: ['function', 'functions', 'fn', 'def', 'closure', 'closures', 'lambda', 'method'],
  oop_classes: ['class', 'classes', 'oop', 'object', 'inheritance', 'constructor', 'polymorphism', 'interface'],
  modules_import: ['module', 'modules', 'import', 'imports', 'package', 'packages', 'require'],
  arrays: ['array', 'arrays', 'vector', 'vectors', 'slice'],
  lists: ['list', 'lists', 'dynamic array'],
  tuples: ['tuple', 'tuples'],
  sets: ['set', 'sets', 'unique'],
  maps: ['map', 'maps', 'dictionary', 'dict', 'hashmap', 'associative']
};

export function parseIntent(query) {
  if (!query || typeof query !== 'string') return null;
  const q = query.toLowerCase().trim();
  if (q.length < 3) return null;

  // 1. Detect Languages
  const matchedLangs = [];
  KNOWN_LANGUAGES.forEach(lang => {
    // regex word boundary match
    const regex = new RegExp(`\\b${lang}\\b`, 'i');
    if (regex.test(q)) {
      matchedLangs.push(lang);
    }
  });

  // 2. Detect Concept
  let matchedConcept = null;
  let bestScore = 0;
  for (const [conceptId, keywords] of Object.entries(CONCEPT_KEYWORDS)) {
    for (const kw of keywords) {
      if (q.includes(kw)) {
        if (kw.length > bestScore) {
          bestScore = kw.length;
          matchedConcept = conceptId;
        }
      }
    }
  }

  // 3. Detect Intent Type
  let intentType = 'query';
  if (q.startsWith('/compare') || q.includes('compare') || q.includes(' vs ') || q.includes('versus') || (matchedLangs.length >= 2 && !q.includes('learn') && !q.includes('teach') && !q.includes('translate'))) {
    intentType = 'compare';
  } else if (q.startsWith('/learn') || q.includes('learn') || q.includes('teach') || q.includes('from python') || q.includes('for python developers') || q.includes('transition')) {
    intentType = 'learn';
  } else if (q.startsWith('/translate') || q.includes('translate') || q.includes('convert') || q.includes('rewrite') || q.includes('migration') || q.includes('migrate')) {
    intentType = 'translate';
  } else if (matchedLangs.length === 1 && matchedConcept) {
    intentType = 'concept';
  } else if (matchedLangs.length === 1 && (q.includes('profile') || q.includes('docs') || q.includes('spec') || q.includes('architecture'))) {
    intentType = 'profile';
  }

  // 4. Generate Recommended Actions
  const actions = [];

  if (intentType === 'compare' || matchedLangs.length >= 2) {
    const l1 = matchedLangs[0] || 'python';
    const l2 = matchedLangs[1] || 'go';
    const c = matchedConcept || 'error_handling';
    actions.push({
      label: t('intent.compare', { l1: l1.toUpperCase(), l2: l2.toUpperCase(), concept: translateConceptName(c, c.replace('_', ' ')) }),
      url: `compare.html?concept=${c}&slots=${l1},${l2}`,
      type: 'compare',
      icon: '⇄'
    });
  }

  if (intentType === 'learn' || (matchedLangs.length >= 2 && (q.includes('learn') || q.includes('from')))) {
    const from = matchedLangs.find(l => q.includes(`from ${l}`)) || matchedLangs[0] || 'python';
    const to = matchedLangs.find(l => l !== from) || (from === 'python' ? 'go' : 'rust');
    actions.push({
      label: t('intent.learn', { to: to.toUpperCase(), from: from.toUpperCase() }),
      url: `learn.html?from=${from}&to=${to}`,
      type: 'learn',
      icon: '🎓'
    });
  }

  if (intentType === 'translate' || q.includes('translate') || q.includes('convert')) {
    const from = matchedLangs[0] || 'python';
    const to = matchedLangs[1] || (from === 'python' ? 'go' : 'rust');
    actions.push({
      label: t('intent.translate', { from: from.toUpperCase(), to: to.toUpperCase() }),
      url: `translate.html?from=${from}&to=${to}`,
      type: 'translate',
      icon: '🔀'
    });
  }

  if (matchedLangs.length === 1) {
    const lang = matchedLangs[0];
    const hash = matchedConcept ? `#${matchedConcept}` : '';
    actions.push({
      label: matchedConcept
        ? t('intent.explore', { lang: lang.toUpperCase(), concept: translateConceptName(matchedConcept, matchedConcept.replace('_', ' ')) })
        : t('intent.exploreRef', { lang: lang.toUpperCase() }),
      url: `index.html?lang=${lang}${hash}`,
      type: 'explorer',
      icon: '↗'
    });
  }

  // Always offer Agent consultation
  actions.push({
    label: t('intent.askAgent', { query }),
    url: `agent.html?prompt=${encodeURIComponent(query)}`,
    type: 'agent',
    icon: '✨'
  });

  return {
    raw_query: query,
    intent_type: intentType,
    languages: matchedLangs,
    concept: matchedConcept,
    actions
  };
}
