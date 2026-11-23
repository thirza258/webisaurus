// Webisaurus Agent Tools — Deterministic Programming Language Knowledge System
import { loadRegistry, loadConcepts, loadSnippets, loadLanguageProfiles, loadSemanticKnowledge, getPrismLanguage } from './data-loader.js';
import { getPlaygroundInfo } from './playground.js';

export async function searchLanguages({ query = '' } = {}) {
  const [registry, profiles] = await Promise.all([loadRegistry(), loadLanguageProfiles()]);
  const q = query.toLowerCase().trim();
  if (!q) {
    return {
      total: registry.length,
      languages: registry.slice(0, 10).map(l => ({
        id: l.id,
        name: l.name,
        category: l.category,
        paradigm: l.paradigm,
        version: l.version
      }))
    };
  }

  const results = registry.filter(lang => {
    const p = profiles[lang.id] || {};
    const paradigmStr = (lang.paradigm || []).join(' ').toLowerCase();
    const typeStr = (p.type_system?.details || p.type_system?.typing || '').toLowerCase();
    const memoryStr = (p.memory_model?.details || '').toLowerCase();
    const suitedStr = (p.best_suited_for || []).join(' ').toLowerCase();

    return lang.name.toLowerCase().includes(q) ||
      lang.id.toLowerCase().includes(q) ||
      (lang.category && lang.category.toLowerCase().includes(q)) ||
      paradigmStr.includes(q) ||
      typeStr.includes(q) ||
      memoryStr.includes(q) ||
      suitedStr.includes(q);
  });

  return {
    query,
    count: results.length,
    languages: results.slice(0, 15).map(l => {
      const p = profiles[l.id] || {};
      return {
        id: l.id,
        name: l.name,
        category: l.category,
        paradigm: l.paradigm,
        version: l.version,
        type_system: p.type_system?.typing,
        execution: p.execution,
        difficulty: p.difficulty
      };
    })
  };
}

export async function getLanguage({ language = '' } = {}) {
  const langId = language.toLowerCase().trim();
  const [registry, profiles] = await Promise.all([loadRegistry(), loadLanguageProfiles()]);
  const lang = registry.find(l => l.id === langId || l.name.toLowerCase() === langId);
  if (!lang) {
    return { error: `Language '${language}' not found in registry.` };
  }

  const profile = profiles[lang.id] || {};
  const playground = getPlaygroundInfo(lang.id, lang);

  return {
    id: lang.id,
    name: lang.name,
    category: lang.category,
    paradigm: lang.paradigm,
    version: lang.version,
    file_extension: lang.file_extension,
    difficulty: profile.difficulty || 'Intermediate',
    execution: profile.execution || 'Compiled',
    official_docs: profile.official_docs || null,
    type_system: profile.type_system || null,
    memory_model: profile.memory_model || null,
    concurrency_model: profile.concurrency_model || [],
    error_model: profile.error_model || null,
    best_suited_for: profile.best_suited_for || [],
    playground: playground || null,
    webisaurus_url: `index.html?lang=${lang.id}`
  };
}

export async function searchConcepts({ query = '' } = {}) {
  const conceptsData = await loadConcepts();
  const q = query.toLowerCase().trim();
  const flat = [];
  conceptsData.forEach(cat => {
    (cat.concepts || []).forEach(c => {
      flat.push({
        concept_id: c.concept_id,
        name: c.name,
        category: cat.category,
        description: c.description
      });
    });
  });

  if (!q) return { concepts: flat };

  const matches = flat.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.concept_id.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.category.toLowerCase().includes(q)
  );

  return { query, count: matches.length, concepts: matches };
}

export async function getConcept({ concept = '', language = null } = {}) {
  const [conceptsData, semanticData] = await Promise.all([loadConcepts(), loadSemanticKnowledge()]);
  const cId = concept.toLowerCase().trim();
  let found = null;
  let categoryName = null;

  for (const cat of conceptsData) {
    const c = (cat.concepts || []).find(x => x.concept_id === cId || x.name.toLowerCase().includes(cId));
    if (c) {
      found = c;
      categoryName = cat.category;
      break;
    }
  }

  if (!found) {
    return { error: `Concept '${concept}' not found.` };
  }

  const sem = semanticData.concepts?.[found.concept_id] || {};
  const response = {
    concept_id: found.concept_id,
    name: found.name,
    category: categoryName,
    description: found.description,
    relationships: sem.relationships || [],
    paradigms: sem.paradigms || null
  };

  if (language) {
    const lId = language.toLowerCase().trim();
    const snippetsData = await loadSnippets(lId);
    const snippet = snippetsData.snippets?.[found.concept_id];
    response.language = lId;
    response.snippet = snippet || null;
    response.idioms = sem.idioms?.[lId] || [];
    response.common_mistakes = sem.common_mistakes?.[lId] || null;
    response.webisaurus_url = `index.html?lang=${lId}#${found.concept_id}`;
  }

  return response;
}

export async function getSnippet({ language = '', concept = '' } = {}) {
  const lId = language.toLowerCase().trim();
  const cId = concept.toLowerCase().trim();
  const snippetsData = await loadSnippets(lId);
  const snippet = snippetsData.snippets?.[cId];

  if (!snippet) {
    return { error: `No snippet found for language '${language}' and concept '${concept}'.` };
  }

  return {
    language: lId,
    concept: cId,
    title: snippet.title,
    code: snippet.code,
    notes: snippet.notes,
    prism_language: getPrismLanguage(lId),
    webisaurus_url: `index.html?lang=${lId}#${cId}`
  };
}

export async function compareLanguages({ languages = [], concept = 'error_handling' } = {}) {
  if (!Array.isArray(languages) || languages.length === 0) {
    return { error: "Please provide an array of at least 2 language IDs to compare." };
  }

  const [semanticData, ...snippetsArr] = await Promise.all([
    loadSemanticKnowledge(),
    ...languages.map(l => loadSnippets(l.toLowerCase().trim()))
  ]);

  const conceptSem = semanticData.concepts?.[concept] || {};
  const comparisons = [];

  languages.forEach((langId, idx) => {
    const lId = langId.toLowerCase().trim();
    const snipObj = snippetsArr[idx];
    const snippet = snipObj?.snippets?.[concept] || null;
    const idioms = conceptSem.idioms?.[lId] || [];
    const mistakes = conceptSem.common_mistakes?.[lId] || null;

    comparisons.push({
      language: lId,
      code: snippet?.code || "No snippet available",
      notes: snippet?.notes || "",
      idioms,
      common_mistakes: mistakes
    });
  });

  return {
    concept,
    concept_name: conceptSem.name || concept,
    description: conceptSem.description || "",
    relationships: conceptSem.relationships || [],
    comparisons,
    webisaurus_url: `compare.html?concept=${concept}&slots=${languages.join(',')}`
  };
}

export async function findRelatedConcepts({ concept = '' } = {}) {
  const semanticData = await loadSemanticKnowledge();
  const cId = concept.toLowerCase().trim();
  const sem = semanticData.concepts?.[cId];
  return {
    concept: cId,
    relationships: sem?.relationships || ["variables", "functions", "control_flow"]
  };
}

export async function findPlayground({ language = '' } = {}) {
  const lId = language.toLowerCase().trim();
  const registry = await loadRegistry();
  const lang = registry.find(l => l.id === lId);
  const info = getPlaygroundInfo(lId, lang);
  return {
    language: lId,
    playground: info || null
  };
}

export async function getLearningPath({ from = 'python', to = 'go' } = {}) {
  const semanticData = await loadSemanticKnowledge();
  const key = `${from.toLowerCase()}_to_${to.toLowerCase()}`;
  const pathData = semanticData.learning_paths?.[key];

  if (!pathData) {
    // Generate an automatic comparison path
    return {
      from,
      to,
      title: `Learn ${to} from ${from}`,
      subtitle: `Synthesizing conceptual bridge between ${from} and ${to}`,
      mental_model_shift: [
        {
          concept: "Syntax & Paradigm",
          python_mindset: `Idiomatic expression in ${from}`,
          go_mindset: `Equivalent patterns and conventions in ${to}`
        }
      ],
      transferable_skills: ["General algorithmic logic", "Control flow constructs"],
      new_hurdles: ["Idiomatic type patterns", "Standard library conventions"],
      lessons: [],
      webisaurus_url: `learn.html?from=${from}&to=${to}`
    };
  }

  return {
    ...pathData,
    webisaurus_url: `learn.html?from=${from}&to=${to}`
  };
}

export async function generateMigrationPlan({ source_language = 'python', target_language = 'go', code = '' } = {}) {
  const semanticData = await loadSemanticKnowledge();
  const key = `${source_language.toLowerCase()}_to_${target_language.toLowerCase()}`;
  const catalog = semanticData.migration_catalog?.[key] || { rules: [] };

  const detectedConcepts = [];
  const lowerCode = code.toLowerCase();

  if (lowerCode.includes('try') || lowerCode.includes('except') || lowerCode.includes('catch') || lowerCode.includes('throw')) {
    detectedConcepts.push({ concept: 'error_handling', name: 'Exception Handling' });
  }
  if (lowerCode.includes('class ') || lowerCode.includes('def __init__') || lowerCode.includes('this.')) {
    detectedConcepts.push({ concept: 'oop_classes', name: 'Classes & Inheritance' });
  }
  if (lowerCode.includes('dict') || lowerCode.includes('{') && lowerCode.includes(':')) {
    detectedConcepts.push({ concept: 'maps', name: 'Dictionaries / Associative Maps' });
  }
  if (lowerCode.includes('async ') || lowerCode.includes('await ') || lowerCode.includes('thread') || lowerCode.includes('coroutine')) {
    detectedConcepts.push({ concept: 'concurrency', name: 'Asynchronous Concurrency' });
  }
  if (lowerCode.includes('http') || lowerCode.includes('fetch') || lowerCode.includes('requests.')) {
    detectedConcepts.push({ concept: 'networking', name: 'HTTP / API Client' });
  }

  const steps = [
    `1. Set up ${target_language} project structure and package manifest.`,
    `2. Convert source data models into strongly typed ${target_language} structures/contracts.`,
    `3. Replace exception handling blocks with idiomatic ${target_language} error patterns.`,
    `4. Refactor concurrency primitives to native ${target_language} constructs.`,
    `5. Rewrite unit tests verifying edge cases and boundary conditions.`
  ];

  return {
    source_language,
    target_language,
    detected_concepts: detectedConcepts,
    applicable_rules: catalog.rules,
    migration_plan: steps,
    webisaurus_url: `translate.html?from=${source_language}&to=${target_language}`
  };
}

export const TOOL_REGISTRY = [
  {
    name: "search_languages",
    description: "Search languages by name, category, paradigm, type system, or memory model.",
    parameters: { query: { type: "string", description: "Search query string" } },
    execute: searchLanguages
  },
  {
    name: "get_language",
    description: "Retrieve comprehensive technical profile and architectural details for a language.",
    parameters: { language: { type: "string", description: "Language ID (e.g. rust, go, python)" } },
    execute: getLanguage
  },
  {
    name: "search_concepts",
    description: "Search programming concepts across all syntax categories.",
    parameters: { query: { type: "string", description: "Concept name or keyword" } },
    execute: searchConcepts
  },
  {
    name: "get_concept",
    description: "Retrieve structured concept definition, semantics, idioms, and common mistakes.",
    parameters: {
      concept: { type: "string", description: "Concept ID (e.g. error_handling, variables, functions)" },
      language: { type: "string", description: "Optional language ID to include snippets and idioms" }
    },
    execute: getConcept
  },
  {
    name: "get_snippet",
    description: "Get canonical syntax snippet and technical notes for a specific language and concept.",
    parameters: {
      language: { type: "string", description: "Language ID" },
      concept: { type: "string", description: "Concept ID" }
    },
    execute: getSnippet
  },
  {
    name: "compare_languages",
    description: "Perform semantic and syntax comparison across multiple languages for a given concept.",
    parameters: {
      languages: { type: "array", items: { type: "string" }, description: "Array of language IDs" },
      concept: { type: "string", description: "Concept ID" }
    },
    execute: compareLanguages
  },
  {
    name: "find_related_concepts",
    description: "Find related and dependent programming concepts.",
    parameters: { concept: { type: "string", description: "Concept ID" } },
    execute: findRelatedConcepts
  },
  {
    name: "find_playground",
    description: "Find direct link to official online playground / REPL sandbox for a language.",
    parameters: { language: { type: "string", description: "Language ID" } },
    execute: findPlayground
  },
  {
    name: "get_learning_path",
    description: "Retrieve progressive curriculum, mental model shift, and practice challenges for learning a new language from a known one.",
    parameters: {
      from: { type: "string", description: "Source language you already know (e.g. python)" },
      to: { type: "string", description: "Target language you want to learn (e.g. go)" }
    },
    execute: getLearningPath
  },
  {
    name: "generate_migration_plan",
    description: "Analyze code concepts and generate a step-by-step phased migration plan between languages.",
    parameters: {
      source_language: { type: "string", description: "Current language" },
      target_language: { type: "string", description: "Target language" },
      code: { type: "string", description: "Sample code or project description" }
    },
    execute: generateMigrationPlan
  }
];
