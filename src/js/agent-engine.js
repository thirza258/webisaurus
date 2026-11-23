// Webisaurus Agent Engine — Tool-Driven Reasoning & Evidence Model
import {
  searchLanguages,
  getLanguage,
  searchConcepts,
  getConcept,
  getSnippet,
  compareLanguages,
  findRelatedConcepts,
  findPlayground,
  getLearningPath,
  generateMigrationPlan,
  TOOL_REGISTRY
} from './agent-tools.js';

import { parseIntent } from './intent-parser.js';

export class AgentEngine {
  constructor(options = {}) {
    this.apiKey = localStorage.getItem('webisaurus_agent_api_key') || '';
    this.apiProvider = localStorage.getItem('webisaurus_agent_provider') || 'deterministic'; // 'deterministic' | 'openai' | 'gemini' | 'ollama'
    this.ollamaUrl = localStorage.getItem('webisaurus_agent_ollama_url') || 'http://localhost:11434';
  }

  // Register tools into WebMCP if supported by browser/agent host
  registerWebMCP() {
    const mc = (typeof navigator !== "undefined" && navigator.modelContext) ||
               (typeof document !== "undefined" && document.modelContext);
    if (!mc) return;

    const webMcpTools = TOOL_REGISTRY.map(tool => ({
      name: tool.name,
      description: tool.description,
      inputSchema: {
        type: "object",
        properties: tool.parameters
      },
      execute: async (args) => await tool.execute(args)
    }));

    if (typeof mc.provideContext === "function") {
      try { mc.provideContext({ tools: webMcpTools }); } catch (e) {}
    }
    if (typeof mc.registerTool === "function") {
      webMcpTools.forEach(tool => {
        try { mc.registerTool(tool); } catch (e) {}
      });
    }
  }

  // Parse slash commands or natural language intent
  async processQuery(userInput, onProgress = () => {}) {
    const text = (userInput || '').trim();
    if (!text) return { error: "Please enter a question or command." };

    onProgress({ stage: "planning", message: "Analyzing query intent & planning knowledge retrieval..." });

    // 1. Slash command handling
    if (text.startsWith('/')) {
      return await this.handleSlashCommand(text, onProgress);
    }

    // 2. Intent-based tool planning
    const intent = parseIntent(text);
    return await this.executeIntentPlan(text, intent, onProgress);
  }

  async handleSlashCommand(commandText, onProgress) {
    const parts = commandText.slice(1).split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (cmd === 'compare') {
      const l1 = args[0] || 'python';
      const l2 = args[1] || 'go';
      const concept = args[2] || 'error_handling';
      onProgress({ stage: "tool_exec", tool: "compare_languages", args: { languages: [l1, l2], concept } });
      const comp = await compareLanguages({ languages: [l1, l2], concept });
      return this.formatComparisonResponse(comp, [l1, l2], concept);
    }

    if (cmd === 'learn') {
      const from = args[0] || 'python';
      const to = (args[1] === 'to' || args[1] === 'from') ? (args[2] || 'go') : (args[1] || 'go');
      onProgress({ stage: "tool_exec", tool: "get_learning_path", args: { from, to } });
      const path = await getLearningPath({ from, to });
      return this.formatLearningResponse(path, from, to);
    }

    if (cmd === 'explain') {
      const lang = args[0] || 'rust';
      const concept = args[1] || 'error_handling';
      onProgress({ stage: "tool_exec", tool: "get_concept", args: { language: lang, concept } });
      const data = await getConcept({ language: lang, concept });
      const langData = await getLanguage({ language: lang });
      return this.formatExplanationResponse(data, langData, lang, concept);
    }

    if (cmd === 'translate') {
      const from = args[0] || 'python';
      const to = args[1] || 'go';
      const sampleCode = args.slice(2).join(' ') || '';
      onProgress({ stage: "tool_exec", tool: "generate_migration_plan", args: { source_language: from, target_language: to } });
      const plan = await generateMigrationPlan({ source_language: from, target_language: to, code: sampleCode });
      return this.formatMigrationResponse(plan, from, to);
    }

    if (cmd === 'recommend') {
      const criteria = args.join(' ');
      onProgress({ stage: "tool_exec", tool: "search_languages", args: { query: criteria } });
      const results = await searchLanguages({ query: criteria });
      return this.formatRecommendationResponse(results, criteria);
    }

    // Default fallback
    return await this.executeIntentPlan(commandText, parseIntent(commandText), onProgress);
  }

  async executeIntentPlan(rawQuery, intent, onProgress) {
    const toolsUsed = [];

    if (intent && intent.intent_type === 'compare' && intent.languages.length >= 2) {
      const [l1, l2] = intent.languages;
      const concept = intent.concept || 'error_handling';
      onProgress({ stage: "tool_exec", tool: "compare_languages", args: { languages: [l1, l2], concept } });
      toolsUsed.push(`compare_languages(${l1}, ${l2}, ${concept})`);
      const comp = await compareLanguages({ languages: [l1, l2], concept });
      return this.formatComparisonResponse(comp, [l1, l2], concept, toolsUsed);
    }

    if (intent && intent.intent_type === 'learn') {
      const from = intent.languages[0] || 'python';
      const to = intent.languages[1] || (from === 'python' ? 'go' : 'rust');
      onProgress({ stage: "tool_exec", tool: "get_learning_path", args: { from, to } });
      toolsUsed.push(`get_learning_path(${from}, ${to})`);
      const path = await getLearningPath({ from, to });
      return this.formatLearningResponse(path, from, to, toolsUsed);
    }

    if (intent && intent.languages.length === 1 && intent.concept) {
      const lang = intent.languages[0];
      const concept = intent.concept;
      onProgress({ stage: "tool_exec", tool: "get_concept", args: { language: lang, concept } });
      toolsUsed.push(`get_concept(${concept}, ${lang})`);
      const data = await getConcept({ language: lang, concept });
      const langData = await getLanguage({ language: lang });
      return this.formatExplanationResponse(data, langData, lang, concept, toolsUsed);
    }

    if (intent && intent.languages.length === 1) {
      const lang = intent.languages[0];
      onProgress({ stage: "tool_exec", tool: "get_language", args: { language: lang } });
      toolsUsed.push(`get_language(${lang})`);
      const langData = await getLanguage({ language: lang });
      return this.formatLanguageProfileResponse(langData, lang, toolsUsed);
    }

    // General search across languages and concepts
    onProgress({ stage: "tool_exec", tool: "search_languages & search_concepts", args: { query: rawQuery } });
    toolsUsed.push(`search_languages("${rawQuery}")`, `search_concepts("${rawQuery}")`);
    const [langRes, concRes] = await Promise.all([
      searchLanguages({ query: rawQuery }),
      searchConcepts({ query: rawQuery })
    ]);

    return this.formatGeneralSearchResponse(rawQuery, langRes, concRes, toolsUsed);
  }

  formatComparisonResponse(comp, languages, concept, tools = ['compare_languages']) {
    let md = `### ⇄ Semantic Comparison: ${comp.concept_name || concept}\n\n`;
    md += `> **[FACT] Webisaurus Data**: ${comp.description || 'Concept definition and canonical implementations.'}\n\n`;
    
    comp.comparisons.forEach(c => {
      md += `#### ${c.language.toUpperCase()}\n`;
      md += `\`\`\`${c.language}\n${c.code}\n\`\`\`\n`;
      if (c.notes) md += `* **Semantics**: ${c.notes}\n`;
      if (c.idioms && c.idioms.length) {
        md += `* **Canonical Idioms**:\n`;
        c.idioms.forEach(i => md += `  - ${i}\n`);
      }
      if (c.common_mistakes) {
        md += `* **Common Mistake**: ⚠ ${c.common_mistakes.mistake}\n`;
        md += `  *Preferred approach*: ${c.common_mistakes.preferred}\n`;
      }
      md += `\n`;
    });

    md += `\n---\n`;
    md += `**[EVIDENCE] Webisaurus Direct References**:\n`;
    md += `- [Open in Multi-Language Comparator](file:///${comp.webisaurus_url})\n`;
    languages.forEach(l => {
      md += `- [Explore ${l.toUpperCase()} Reference](file:///index.html?lang=${l}#${concept})\n`;
    });
    md += `- [Translate between ${languages[0]} and ${languages[1]}](file:///translate.html?from=${languages[0]}&to=${languages[1]})\n`;
    md += `- [Learn ${languages[1]} from ${languages[0]}](file:///learn.html?from=${languages[0]}&to=${languages[1]})\n`;

    return {
      markdown: md,
      tools_called: tools,
      type: "comparison",
      citations: [comp.webisaurus_url]
    };
  }

  formatExplanationResponse(data, langData, lang, concept, tools = ['get_concept', 'get_language']) {
    let md = `### 📘 ${langData.name || lang}: ${data.name || concept}\n\n`;
    md += `> **[FACT] Type System**: ${langData.type_system?.typing || 'General'} | **Memory Model**: ${langData.memory_model?.details || 'Standard'}\n\n`;

    if (data.snippet) {
      md += `#### Canonical Implementation\n\`\`\`${lang}\n${data.snippet.code}\n\`\`\`\n`;
      md += `*${data.snippet.notes || ''}*\n\n`;
    }

    if (data.idioms && data.idioms.length > 0) {
      md += `#### Idiomatic Best Practices\n`;
      data.idioms.forEach(i => md += `- ${i}\n`);
      md += `\n`;
    }

    if (data.common_mistakes) {
      md += `#### ⚠ Common Mistake & Fix\n`;
      md += `* **Mistake**: ${data.common_mistakes.mistake}\n`;
      md += `* **Why it happens**: ${data.common_mistakes.why}\n`;
      md += `* **Preferred approach**: ${data.common_mistakes.preferred}\n\n`;
    }

    md += `---\n**[EVIDENCE] Authoritative Citations**:\n`;
    md += `- [View ${lang.toUpperCase()} in Syntax Explorer](file:///index.html?lang=${lang}#${concept})\n`;
    if (langData.playground?.url) {
      md += `- [Launch Official Playground (${langData.playground.name})](${langData.playground.url})\n`;
    }

    return {
      markdown: md,
      tools_called: tools,
      type: "explanation",
      citations: [`index.html?lang=${lang}#${concept}`]
    };
  }

  formatLearningResponse(path, from, to, tools = ['get_learning_path']) {
    let md = `### 🎓 ${path.title}\n\n`;
    md += `*${path.subtitle}*\n\n`;

    md += `#### 🧠 Mental Model Shift\n`;
    (path.mental_model_shift || []).forEach(m => {
      md += `- **${m.concept}**:\n`;
      md += `  - *${from} Mindset*: ${m.python_mindset || m.source_mindset || ''}\n`;
      md += `  - *${to} Mindset*: ${m.go_mindset || m.rust_mindset || m.target_mindset || ''}\n`;
    });
    md += `\n`;

    if (path.transferable_skills && path.transferable_skills.length) {
      md += `#### ✓ What You Already Know (Transferable)\n`;
      path.transferable_skills.forEach(s => md += `- ${s}\n`);
      md += `\n`;
    }

    if (path.new_hurdles && path.new_hurdles.length) {
      md += `#### ⚠ What You Need to Learn (New Hurdles)\n`;
      path.new_hurdles.forEach(h => md += `- ${h}\n`);
      md += `\n`;
    }

    md += `---\n**[EVIDENCE] Interactive Curriculum**:\n`;
    md += `- [Open Full Interactive Learning Path](file:///${path.webisaurus_url})\n`;
    md += `- [Launch Code Comparator](file:///compare.html?concept=error_handling&slots=${from},${to})\n`;

    return {
      markdown: md,
      tools_called: tools,
      type: "learning",
      citations: [path.webisaurus_url]
    };
  }

  formatLanguageProfileResponse(profile, lang, tools = ['get_language']) {
    let md = `### 🏷️ Language Profile: ${profile.name}\n\n`;
    md += `| Attribute | Specification |\n|---|---|\n`;
    md += `| **Paradigm** | ${(profile.paradigm || []).join(', ')} |\n`;
    md += `| **Type System** | ${profile.type_system?.typing || 'Static'} (${profile.type_system?.strength || 'Strong'}) |\n`;
    md += `| **Memory Model** | ${profile.memory_model?.details || (profile.memory_model?.gc ? 'Garbage Collected' : 'Manual/Ownership')} |\n`;
    md += `| **Execution** | ${profile.execution || 'Compiled'} |\n`;
    md += `| **Difficulty** | ${profile.difficulty || 'Intermediate'} |\n`;
    md += `| **Error Model** | ${profile.error_model?.details || 'Standard'} |\n\n`;

    if (profile.best_suited_for && profile.best_suited_for.length) {
      md += `**Best Suited For**:\n`;
      profile.best_suited_for.forEach(b => md += `- ${b}\n`);
      md += `\n`;
    }

    md += `---\n**[EVIDENCE] Direct References**:\n`;
    md += `- [Explore 24 Concepts in Explorer](file:///index.html?lang=${lang})\n`;
    if (profile.playground?.url) md += `- [Official Playground: ${profile.playground.name}](${profile.playground.url})\n`;
    if (profile.official_docs) md += `- [Official Documentation](${profile.official_docs})\n`;

    return {
      markdown: md,
      tools_called: tools,
      type: "profile",
      citations: [`index.html?lang=${lang}`]
    };
  }

  formatMigrationResponse(plan, from, to, tools = ['generate_migration_plan']) {
    let md = `### 🔀 Migration Plan: ${from.toUpperCase()} → ${to.toUpperCase()}\n\n`;
    md += `#### Detected Architecture Concepts\n`;
    plan.detected_concepts.forEach(c => md += `- **${c.name}**\n`);
    md += `\n#### Phased Migration Steps\n`;
    plan.migration_plan.forEach(step => md += `${step}\n`);
    md += `\n---\n**[EVIDENCE] Reference**:\n- [Open in Code Translation Workbench](file:///${plan.webisaurus_url})\n`;

    return {
      markdown: md,
      tools_called: tools,
      type: "migration",
      citations: [plan.webisaurus_url]
    };
  }

  formatRecommendationResponse(results, criteria, tools = ['search_languages']) {
    let md = `### 💡 Recommendation Analysis for: "${criteria}"\n\n`;
    md += `Found **${results.count}** matching languages based on architectural profile:\n\n`;
    results.languages.forEach(l => {
      md += `- **[${l.name}](file:///index.html?lang=${l.id})** (${(l.paradigm || []).slice(0, 2).join(', ')}) — *${l.type_system || ''}*, *${l.execution || ''}*\n`;
    });
    md += `\n---\n*Citations: Webisaurus Language Registry & Architectural Profiles.*\n`;

    return {
      markdown: md,
      tools_called: tools,
      type: "recommendation",
      citations: ["index.html"]
    };
  }

  formatGeneralSearchResponse(query, langRes, concRes, tools) {
    let md = `### 🔍 Knowledge Search: "${query}"\n\n`;
    if (langRes.languages && langRes.languages.length > 0) {
      md += `#### Matching Languages\n`;
      langRes.languages.slice(0, 5).forEach(l => {
        md += `- [${l.name}](file:///index.html?lang=${l.id}) (${l.category || ''})\n`;
      });
      md += `\n`;
    }
    if (concRes.concepts && concRes.concepts.length > 0) {
      md += `#### Matching Concepts\n`;
      concRes.concepts.slice(0, 5).forEach(c => {
        md += `- **${c.name}** (${c.category}): ${c.description}\n`;
      });
      md += `\n`;
    }
    md += `Try commands like \`/compare python rust error_handling\` or \`/learn go from python\` for in-depth reasoning.\n`;

    return {
      markdown: md,
      tools_called: tools,
      type: "search",
      citations: []
    };
  }
}
