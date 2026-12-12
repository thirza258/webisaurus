# System Context & Architecture Snapshot — Webisaurus

**Last Updated**: 2026-11-23
**Status**: AI Language Intelligence Platform Implemented — Cache v7 Deployed with Intent Search, Language Profiles, Semantic Comparator, Learn Mode, Translation Workbench & WebMCP Agent Console

---

## 📌 Project Overview
- **Project Name**: Webisaurus
- **Tagline**: Programming Language Intelligence, Semantic Comparison, Code Translation & Learning Platform
- **Type**: 100% Client-side Static Web Application (Zero backend, zero build tool dependency)
- **Deployment**: Nginx Alpine (`nginx:alpine`) Docker container (< 25MB RAM footprint)

---

## 🎯 Core Features (All Implemented ✅)
1. **Multi-Language Code Comparator** (`compare.html` + `compare.js`):
   - ✅ Side-by-side comparison of 2 or 3 programming languages for a selected syntax concept
   - ✅ Concept selector dropdown with optgroup categories
   - ✅ Language selector slots with default Python / JavaScript
   - ✅ Add/Remove 3rd language slot (dynamic grid 2→3 columns)
   - ✅ Slot swapping between any two slots
   - ✅ Copy code per slot with ✓ feedback
   - ✅ **Semantic Comparison & Tradeoffs Panel**: compares underlying memory/execution models, canonical idioms, and common pitfalls with 1-click cross-links to Learn and Translate modes
   - ✅ Responsive: stacks to single column on mobile (< 768px)

2. **Single Language Syntax Explorer** (`index.html` + `app.js`):
   - ✅ **Intent-Based Search Bar**: parses questions into intent, languages, and concepts with 1-click action chips
   - ✅ **Architectural Language Profile Card**: displays Type System, Memory Model, Concurrency, Error Model, Execution, Difficulty, and Best Suited For tags
   - ✅ Concept cards grid with Prism.js syntax highlighting
   - ✅ **Concept Semantics & Common Pitfalls**: displays canonical idioms and common mistake alerts per language and concept
   - ✅ Copy code buttons with "Copied!" feedback
   - ✅ Official Playground / REPL Direct Links

3. **Learning Mode** (`learn.html` + `learn.js` + `learn.css`):
   - ✅ Interactive language learning curricula (e.g. Python to Go, Python to Rust, JS to TS)
   - ✅ Mental Model Shift matrix comparing paradigms side-by-side
   - ✅ Transferable Skills vs New Conceptual Hurdles
   - ✅ Progressive step-by-step lessons with split code views
   - ✅ Interactive Practice Challenges with starter code, hint, solution reveal, correctness heuristics, and `localStorage` progress tracking

4. **Code Translation & Migration Assistant** (`translate.html` + `translate.js` + `translate.css`):
   - ✅ Multi-language code translation workbench with preset templates (Error handling, HTTP APIs, Dictionaries, Classes, Concurrency)
   - ✅ Semantic difference explanations and idiomaticity ratings (Syntax, Semantics, Idioms)
   - ✅ Project-level Migration Assistant: detects architecture concepts in source code and generates phased migration plans

5. **AI Language Intelligence Agent** (`agent.html` + `agent-ui.js` + `agent-engine.js` + `agent-tools.js`):
   - ✅ Grounded tool-driven reasoning console supporting slash commands (`/compare`, `/translate`, `/explain`, `/learn`, `/recommend`, `/migrate`)
   - ✅ Fact grounding model distinguishing `[FACT]` (Webisaurus data), `[EVIDENCE]` (Retrieved profiles), and `[ANALYSIS]` (Synthesis)
   - ✅ Direct deep-link citations back to Webisaurus references
   - ✅ 100% offline zero-backend deterministic engine + optional BYOK LLM settings (OpenAI, Gemini, Ollama)
   - ✅ WebMCP tool auto-registration (`navigator.modelContext` / `document.modelContext`)

6. **Fast Client-Side Search & Filter**:
   - ✅ Instant language name filtering in sidebar (#search-input)
   - ✅ Sidebar Paradigm Filter Badges (Systems, Web, Enterprise, Functional, Data, Compiled, Dynamic, Static)

7. **Dark & Light Theme**:
   - ✅ CSS Custom Property tokens for all colors
   - ✅ localStorage persistence (`webisaurus-theme`)
   - ✅ System prefers-color-scheme fallback
   - ✅ Prism.js syntax tokens styled for both themes

8. **High-Speed Caching & State Persistence**:
   - ✅ Two-tier data caching: in-memory Map + `localStorage` with Stale-While-Revalidate (SWR) for 0ms initial render
   - ✅ Automatic quota management with safe snippet cache eviction
   - ✅ Service Worker (`src/sw.js`, Cache v7) with Cache API for static assets and offline availability
   - ✅ State persistence across page refreshes

9. **Command Palette (`Ctrl+K` / `Cmd+K` / `/`)**:
   - ✅ Global keyboard-accessible modal switcher (`src/js/command-palette.js`)
   - ✅ Instant fuzzy search across all 140 languages, 24 concepts, and quick navigation across Explorer, Comparator, Learn, Translate, and Agent

10. **PWA Standalone & Offline Installation**:
    - ✅ Web App Manifest (`src/manifest.json`) with vector/PNG icons
    - ✅ Standalone window capability, installable on desktop and mobile
    - ✅ 100% functional in air-gapped environments via Service Worker Cache API

11. **Multilingual Interface (i18n)** (`src/js/i18n.js`):
    - ✅ Five locales: English (`en`), Russian (`ru`), Indonesian (`id`), Chinese/Mandarin (`zh`), Spanish (`es`)
    - ✅ Navbar language switcher injected globally, persisted via `localStorage` (`webisaurus-locale`) with `navigator.languages` auto-detection
    - ✅ `data-i18n`, `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-aria-label` attribute engine with English fallback
    - ✅ Localized navigation, buttons, placeholders, concept/category names, command palette, Learn, Translate, Agent, privacy and terms framing
    - ✅ Sets `<html lang>` dynamically for accessibility; cache bumped to `webisaurus-static-v9`
    - ✅ Crawlable locale URLs via `?locale=<code>` (URL wins over stored preference; switcher keeps the address bar shareable)
    - ✅ Localized meta descriptions, page titles, Open Graph titles/descriptions, and `og:locale`

12. **SEO & AISEO (Multilingual)**:
    - ✅ Every page has a unique meta description/keywords, canonical URL, Open Graph + Twitter Card tags, and JSON-LD (`WebSite` + `Organization` + `WebApplication` on the home page; `WebPage` + `BreadcrumbList` elsewhere) with `inLanguage`/`availableLanguage`
    - ✅ `hreflang` alternates (`en`, `ru`, `id`, `zh`, `es`, `x-default`) in each page head and `xhtml:link` alternates on the 7 core sitemap entries
    - ✅ `<link rel="alternate" type="text/markdown" href="/llms.txt">` on every page for answer engines
    - ✅ `llms.txt` documents endpoints, locales, and structured content; `robots.txt` explicitly welcomes major AI crawlers and points to the LLM guide, AI catalog, agent card, and sitemap
    - ✅ `.well-known/ai-catalog.json` and `agent-card.json` declare the 5 supported languages and localization URL template

---

## 🎨 UI/UX & Design Directives (Enforced)
- **Anti-Overdecoration Policy**: Minimalist, utilitarian, high-contrast, distraction-free developer tool UI.
- **Theme Support**: First-class **True Black Dark Theme** (neutral OLED black, zero blue tint) and **Pure White Light Theme** with adaptive Prism.js syntax coloring.
- **Typography**: Monospace (`JetBrains Mono`, `Fira Code`, `Consolas`) for code, system sans-serif for UI.

---

## 🏗️ Technical Stack (Implemented)
- **Markup**: Semantic HTML5 (`src/index.html`, `src/compare.html`, `src/learn.html`, `src/translate.html`, `src/agent.html`)
- **Styles**: Vanilla CSS (`src/css/main.css`, `src/css/compare.css`, `src/css/learn.css`, `src/css/translate.css`, `src/css/agent.css`, `src/css/syntax-theme.css`)
- **Logic**: Vanilla ES6+ Modules (`app.js`, `compare.js`, `learn.js`, `translate.js`, `agent-ui.js`, `agent-engine.js`, `agent-tools.js`, `intent-parser.js`, `data-loader.js`, `theme.js`, `i18n.js`)
- **Caching & Offline**: Service Worker (`src/sw.js`) + `localStorage` SWR engine
- **Highlighter**: Prism.js 1.29.0 locally bundled (`src/js/vendor/prism.min.js`)
- **Server**: Nginx Alpine (`Dockerfile`, `nginx.conf`, `docker-compose.yml`)

---

## 📊 Data Model & Content (140 Languages / 3,360 Snippets / Rich Architectural Profiles)
- `src/data/registry.json`: 140 programming languages indexed across 9 categories.
- `src/data/language-profiles.json`: 140 architectural profiles detailing type system, memory model, concurrency, error model, execution, difficulty, and best suited for.
- `src/data/concepts.json`: 7 structured categories, 24 comprehensive syntax concepts.
- `src/data/semantic-knowledge.json`: Paradigm mechanisms, canonical idioms, common pitfalls, progressive curricula, and migration transformation catalogs.
- `src/data/snippets/`: 140 language snippet JSON files × 24 concepts = 3,360 idiomatic snippets and technical explanations.

---

## 🗺️ Roadmap & Milestones
- [x] **Milestone 0-7**: Foundation, full 140-language dataset, 24 syntax concepts, PWA, URL deep linking, Command Palette.
- [x] **Milestone 8**: AI Language Intelligence Platform — Intent-Based Search, Language Profiles, Semantic Comparison Panel, Learning Mode (`learn.html`), Code Translation Workbench & Migration Assistant (`translate.html`), and Grounded Intelligence Agent Console with WebMCP Tool Architecture (`agent.html`).


---

## 📌 Project Overview
- **Project Name**: Webisaurus (polyglot-syntax)
- **Tagline**: Static Polyglot Syntax Reference & Multi-Language Code Comparator
- **Type**: 100% Client-side Static Web Application (Zero backend, zero build tool dependency)
- **Deployment**: Nginx Alpine (`nginx:alpine`) Docker container (< 25MB RAM footprint)

---

## 🎯 Core Features (All Implemented ✅)
1. **Multi-Language Code Comparator** (`compare.html` + `compare.js`):
   - ✅ Side-by-side comparison of 2 or 3 programming languages for a selected syntax concept
   - ✅ Concept selector dropdown with optgroup categories
   - ✅ Language selector slots with default Python / JavaScript
   - ✅ Add/Remove 3rd language slot (dynamic grid 2→3 columns)
   - ✅ Slot swapping between any two slots
   - ✅ Copy code per slot with ✓ feedback
   - ✅ Responsive: stacks to single column on mobile (< 768px)

2. **Single Language Syntax Explorer** (`index.html` + `app.js`):
   - ✅ Language sidebar with selectable items
   - ✅ Version and paradigm badges in content header
   - ✅ Concept cards grid with Prism.js syntax highlighting
   - ✅ Copy code buttons with "Copied!" feedback
   - ✅ Missing snippet placeholder
   - ✅ Auto-selects first language on load

3. **Fast Client-Side Search & Filter**:
   - ✅ Instant language name filtering in sidebar (#search-input)

4. **Dark & Light Theme**:
   - ✅ CSS Custom Property tokens for all colors
   - ✅ localStorage persistence (`webisaurus-theme`)
   - ✅ System prefers-color-scheme fallback
   - ✅ Prism.js syntax tokens styled for both themes

5. **High-Speed Caching & State Persistence**:
   - ✅ Two-tier data caching: in-memory Map + `localStorage` with Stale-While-Revalidate (SWR) for 0ms initial render
   - ✅ Automatic quota management with safe snippet cache eviction
   - ✅ Service Worker (`src/sw.js`) with Cache API for static assets and offline availability
   - ✅ State persistence across page refreshes: remembers selected language in Explorer, selected concept, slot languages, and 3rd slot status in Comparator

6. **PWA Standalone & Offline Installation**:
   - ✅ Web App Manifest (`src/manifest.json`) with crisp vector/PNG icons
   - ✅ Standalone window capability, installable on Chrome/Edge/macOS/mobile
   - ✅ 100% functional in air-gapped environments via Service Worker Cache API

7. **URL Deep-Linking & Shareable State (P1)**:
   - ✅ Explorer: `?lang=<lang_id>#<concept_id>` with smooth auto-scroll to concept
   - ✅ Comparator: `?concept=<concept_id>&slots=<lang1>,<lang2>,<lang3>`
   - ✅ URL state synchronizes via `history.replaceState` without page reloads
   - ✅ "🔗 Share" buttons on both pages for instant clipboard copy with visual feedback

8. **Seamless Cross-Navigation (P2)**:
   - ✅ Explorer to Comparator: `⇄ Compare` button on each concept card jumps directly into comparator with that concept preselected
   - ✅ Comparator to Explorer: `↗ Explore` link on each slot header jumps to that language's full 24-concept reference

9. **Command Palette (`Ctrl+K` / `Cmd+K` / `/`) (P3)**:
   - ✅ Global keyboard-accessible modal switcher (`src/js/command-palette.js`)
   - ✅ Instant fuzzy search across all 140 languages and 24 concepts
   - ✅ Arrow-key navigation, enter to select, escape/backdrop to dismiss
   - ✅ Quick actions (Explorer, Comparator, Theme toggle, Share link)

10. **Sidebar Paradigm Filter Badges (P4)**:
    - ✅ Category & paradigm filter chips (`Systems`, `Web`, `Enterprise`, `Functional`, `Data`, `Compiled`, `Dynamic`, `Static`)
    - ✅ Live filtered language counter and integrated text query search

11. **Direct Links to Official Playgrounds & REPLs (Feature 8)**:
    - ✅ Direct links in language header to official sandboxes (`src/js/playground.js`): Rust Playground, Go Playground, TypeScript Playground, Compiler Explorer, etc.


---

## 🎨 UI/UX & Design Directives (Enforced)
- **Anti-Overdecoration Policy**: Minimalist, utilitarian, high-contrast, distraction-free developer tool UI.
- **Theme Support**: First-class **True Black Dark Theme** (neutral OLED black, zero blue tint) and **Pure White Light Theme** with adaptive Prism.js syntax coloring and native `color-scheme` support.
- **Typography**: Monospace (`JetBrains Mono`, `Fira Code`, `Consolas`) for code, system sans-serif for UI.

---

## 🏗️ Technical Stack (Implemented)
- **Markup**: Semantic HTML5 (`src/index.html`, `src/compare.html`)
- **Styles**: Vanilla CSS (`src/css/main.css`, `src/css/compare.css`, `src/css/syntax-theme.css`)
- **Logic**: Vanilla ES6+ Modules (`src/js/app.js`, `src/js/compare.js`, `src/js/data-loader.js`, `src/js/theme.js`)
- **Caching & Offline**: Service Worker (`src/sw.js`) + `localStorage` SWR engine
- **Highlighter**: Prism.js 1.29.0 locally bundled (`src/js/vendor/prism.min.js`) with 58 components (92 grammars)
- **Server**: Nginx Alpine (`Dockerfile`, `nginx.conf`, `docker-compose.yml`)

---

## 📊 Data Model & Content (140 Languages / 3,360 Snippets)
- `src/data/registry.json`: 140 programming languages indexed across 9 categories (Systems, Web & Scripting, Enterprise, Functional, Data Science, Mobile, Database, HDL, Historical).
- `src/data/concepts.json`: 7 structured categories, 24 comprehensive syntax concepts (Fundamentals, Strings, Control Flow, Loops, Functions & OOP, Data Structures & Collections, Error Handling).
- `src/data/snippets/`: 140 language snippet JSON files × 24 concepts = 3,360 idiomatic snippets and technical explanations.
- `src/js/vendor/prism.min.js`: 58 Prism components bundled with UTF-8 encoding covering 92 syntax grammars + comprehensive alias resolution via `getPrismLanguage()`.

---

## 🗺️ Roadmap & Milestones
- [x] **Milestone 0**: Project instructions, guidelines, and context memory system
- [x] **Milestone 1**: Core HTML/CSS boilerplate, responsive comparator grid, theme toggle, JSON loader
- [x] **Milestone 2**: Prism.js integration, theme-adaptive syntax styling, slot swapping, copy-to-clipboard
- [x] **Milestone 3**: Seed dataset for 6 Tier 1 languages across 10 fundamental concepts
- [x] **Milestone 4**: Docker containerization (Dockerfile, nginx.conf, docker-compose.yml)
- [x] **Milestone 5**: Full PRD Language Coverage — all 140 languages across 9 domains implemented
- [x] **Milestone 6**: Expand concept taxonomy (24 core syntax concepts: variables, comments, numbers, data types, type casting, strings, string formatting, booleans, operators, conditionals, pattern matching, while/for loops, range, iterators, functions, OOP/classes, arrays, lists, tuples, sets, maps/dictionaries, modules/import, error handling)
- [x] **Milestone 7**: Fast search across concepts/languages, Command Palette (Ctrl+K), paradigm/type filtering, PWA standalone, URL deep-linking, cross-nav, and online playgrounds.

