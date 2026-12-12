import { initTheme } from './theme.js';
import { initI18n, t, translateCategory, translateConceptName } from './i18n.js';
import { loadRegistry, loadConcepts, loadSnippets, loadLanguageProfiles, loadSemanticKnowledge, getPrismLanguage, preloadSnippets, registerServiceWorker } from './data-loader.js';
import { initCommandPalette } from './command-palette.js';
import { getPlaygroundInfo } from './playground.js';
import { parseIntent } from './intent-parser.js';

initI18n();

document.addEventListener('DOMContentLoaded', async () => {
    initTheme();
    registerServiceWorker();
    
    const [registry, concepts, profiles, semanticData] = await Promise.all([
        loadRegistry(),
        loadConcepts(),
        loadLanguageProfiles(),
        loadSemanticKnowledge()
    ]);

    const languageList = document.querySelector('#language-list');
    const languageCountEl = document.querySelector('#language-count');
    let currentSelectedLangId = null;
    let activeCategoryFilter = 'all';

    // 1. Setup Intent-Based Search (PRD Section 8.1)
    const intentInput = document.querySelector('#intent-search-input');
    const intentSuggestions = document.querySelector('#intent-suggestions');

    if (intentInput && intentSuggestions) {
        intentInput.addEventListener('input', () => {
            const val = intentInput.value.trim();
            if (val.length < 3) {
                intentSuggestions.style.display = 'none';
                intentSuggestions.innerHTML = '';
                return;
            }

            const intent = parseIntent(val);
            if (intent && intent.actions && intent.actions.length > 0) {
                intentSuggestions.style.display = 'flex';
                intentSuggestions.innerHTML = '';
                intent.actions.forEach(act => {
                    const chip = document.createElement('a');
                    chip.className = 'intent-suggestion-chip';
                    chip.href = act.url;
                    chip.innerHTML = `<span>${act.icon}</span> <span>${act.label}</span>`;
                    intentSuggestions.appendChild(chip);
                });
            } else {
                intentSuggestions.style.display = 'none';
            }
        });

        intentInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const firstChip = intentSuggestions.querySelector('.intent-suggestion-chip');
                if (firstChip) {
                    window.location.href = firstChip.href;
                } else if (intentInput.value.trim()) {
                    window.location.href = `agent.html?prompt=${encodeURIComponent(intentInput.value.trim())}`;
                }
            }
        });
    }

    if (registry && languageList) {
        // Group languages by category
        const categories = {};
        registry.forEach(lang => {
            const cat = lang.category || 'Other';
            if (!categories[cat]) categories[cat] = [];
            categories[cat].push(lang);
        });

        Object.entries(categories).forEach(([catName, langs]) => {
            const group = document.createElement('div');
            group.classList.add('language-group');
            group.dataset.category = catName;

            const title = document.createElement('div');
            title.classList.add('category-title');
            title.textContent = translateCategory(catName);
            group.appendChild(title);

            langs.forEach(lang => {
                const btn = document.createElement('button');
                btn.classList.add('language-item');
                btn.dataset.langId = lang.id;
                btn.dataset.category = lang.category || '';
                btn.dataset.paradigm = (lang.paradigm || []).join(' ');
                btn.textContent = lang.name;
                group.appendChild(btn);
            });

            languageList.appendChild(group);
        });

        // Function to select and render a language
        async function selectLanguage(langId, shouldScrollConcept = true) {
            const lang = registry.find(l => l.id === langId);
            if (!lang) return;

            currentSelectedLangId = langId;
            localStorage.setItem('webisaurus_last_selected_lang', langId);

            // Update active state in sidebar
            document.querySelectorAll('.language-item').forEach(el => {
                if (el.dataset.langId === langId) {
                    el.classList.add('active');
                    el.scrollIntoView({ block: 'nearest' });
                } else {
                    el.classList.remove('active');
                }
            });

            // Sync URL parameter without reload (P1)
            const currentUrl = new URL(window.location);
            currentUrl.searchParams.set('lang', langId);
            window.history.replaceState(null, '', currentUrl.pathname + currentUrl.search + window.location.hash);

            // Update header name
            const nameEl = document.querySelector('#current-language-name');
            if (nameEl) nameEl.textContent = lang.name;

            // Update meta badges + Playground / REPL link
            const metaEl = document.querySelector('#language-meta');
            if (metaEl) {
                metaEl.innerHTML = '';
                
                const versionBadge = document.createElement('span');
                versionBadge.classList.add('badge', 'version-badge');
                versionBadge.textContent = lang.version;
                metaEl.appendChild(versionBadge);

                if (lang.file_extension) {
                    const extBadge = document.createElement('span');
                    extBadge.classList.add('badge');
                    extBadge.textContent = lang.file_extension;
                    metaEl.appendChild(extBadge);
                }
                
                if (lang.paradigm && Array.isArray(lang.paradigm)) {
                    lang.paradigm.forEach(p => {
                        const paradigmBadge = document.createElement('span');
                        paradigmBadge.classList.add('badge', 'paradigm-badge');
                        paradigmBadge.textContent = p;
                        metaEl.appendChild(paradigmBadge);
                    });
                }

                // Official Playground / REPL Direct Link
                const playground = getPlaygroundInfo(lang.id, lang);
                if (playground && playground.url) {
                    const playLink = document.createElement('a');
                    playLink.className = 'badge playground-badge';
                    playLink.href = playground.url;
                    playLink.target = '_blank';
                    playLink.rel = 'noopener noreferrer';
                    playLink.title = `Open ${playground.name} in new tab`;
                    playLink.innerHTML = `▶ ${playground.name} ↗`;
                    metaEl.appendChild(playLink);
                }
            }

            // Render Rich Language Profile Card (PRD Section 8.3)
            const profileCard = document.querySelector('#language-profile-card');
            const profile = profiles[langId] || {};
            if (profileCard) {
                profileCard.style.display = '';
                profileCard.innerHTML = `
                    <div class="profile-specs-grid">
                        <div class="profile-spec-item">
                            <span class="profile-spec-label">${t('compare.typeSystem')}</span>
                            <span class="profile-spec-value">${profile.type_system?.typing || t('compare.static')} (${profile.type_system?.strength || t('compare.strong')})</span>
                        </div>
                        <div class="profile-spec-item">
                            <span class="profile-spec-label">${t('compare.memoryModel')}</span>
                            <span class="profile-spec-value">${profile.memory_model?.gc ? t('compare.gc') : (profile.memory_model?.ownership ? t('compare.ownership') : t('compare.manual'))}</span>
                        </div>
                        <div class="profile-spec-item">
                            <span class="profile-spec-label">${t('compare.executionDifficulty')}</span>
                            <span class="profile-spec-value">${profile.execution || t('compare.compiled')} • ${profile.difficulty || t('compare.intermediate')}</span>
                        </div>
                        <div class="profile-spec-item">
                            <span class="profile-spec-label">${t('compare.errorModel')}</span>
                            <span class="profile-spec-value">${profile.error_model?.result_type ? t('compare.resultType') : (profile.error_model?.error_values ? t('compare.errorValues') : t('compare.exceptions'))}</span>
                        </div>
                    </div>
                    <div class="profile-desc-row">
                        <p>${profile.type_system?.details || ''}</p>
                        ${profile.best_suited_for && profile.best_suited_for.length ? `
                            <div class="profile-suited-tags">
                                <span style="font-size:0.75rem;font-weight:600;color:var(--text-muted);align-self:center;">${t('compare.bestSuited')}</span>
                                ${profile.best_suited_for.map(tag => `<span class="profile-tag">${tag}</span>`).join('')}
                                ${profile.official_docs ? `<a href="${profile.official_docs}" target="_blank" rel="noopener noreferrer" class="profile-tag" style="text-decoration:underline;color:var(--accent);">${t('common.docs')}</a>` : ''}
                            </div>
                        ` : ''}
                    </div>
                `;
            }

            // Load snippets
            const snippetsData = await loadSnippets(langId);
            const snippets = snippetsData.snippets || {};
            const conceptsGrid = document.querySelector('#concepts-grid');
            if (!conceptsGrid) return;

            conceptsGrid.innerHTML = '';

            // Default comparison partner for quick cross-navigation (P2)
            const defaultPeer = langId === 'python' ? 'javascript' : (langId === 'rust' ? 'go' : 'python');

            // Render concept cards grouped by category
            concepts.forEach(categoryObj => {
                if (!categoryObj.concepts || categoryObj.concepts.length === 0) return;

                const catHeader = document.createElement('div');
                catHeader.classList.add('concept-category-header');
                
                const catTitle = document.createElement('h2');
                catTitle.classList.add('concept-category-title');
                catTitle.textContent = translateCategory(categoryObj.category);
                catHeader.appendChild(catTitle);

                conceptsGrid.appendChild(catHeader);

                categoryObj.concepts.forEach(concept => {
                    try {
                        const article = document.createElement('article');
                        article.classList.add('concept-card');
                        article.id = `concept-${concept.concept_id}`;
                        article.dataset.conceptId = concept.concept_id;

                        const header = document.createElement('div');
                        header.classList.add('concept-card-header');

                        const title = document.createElement('h3');
                        title.classList.add('concept-title');
                        title.textContent = translateConceptName(concept.concept_id, concept.name);

                        // Action buttons group (Copy + Compare) (P2)
                        const actionsDiv = document.createElement('div');
                        actionsDiv.classList.add('concept-card-actions');

                        // Cross-Navigation: Compare button (P2)
                        const compareLink = document.createElement('a');
                        compareLink.classList.add('concept-action-btn');
                        compareLink.title = t('index.compareTitle');
                        compareLink.href = `compare.html?concept=${concept.concept_id}&slots=${langId},${defaultPeer}`;
                        compareLink.textContent = t('common.compare');
                        actionsDiv.appendChild(compareLink);

                        // Copy code button
                        const copyBtn = document.createElement('button');
                        copyBtn.classList.add('copy-btn');
                        copyBtn.textContent = t('common.copy');
                        actionsDiv.appendChild(copyBtn);

                        header.appendChild(title);
                        header.appendChild(actionsDiv);

                        const pre = document.createElement('pre');
                        pre.classList.add('code-block');

                        const codeEl = document.createElement('code');
                        codeEl.className = `language-${getPrismLanguage(langId)}`;

                        const notesEl = document.createElement('p');
                        notesEl.classList.add('concept-notes');

                        const snippet = snippets[concept.concept_id];
                        if (snippet) {
                            codeEl.textContent = snippet.code;
                            notesEl.textContent = snippet.notes || '';

                            copyBtn.addEventListener('click', async () => {
                                try {
                                    await navigator.clipboard.writeText(snippet.code);
                                    copyBtn.textContent = t('common.copied');
                                    setTimeout(() => {
                                        copyBtn.textContent = t('common.copy');
                                    }, 1800);
                                } catch (err) {
                                    console.error('Failed to copy', err);
                                }
                            });
                        } else {
                            codeEl.textContent = t('common.noSnippet');
                            notesEl.textContent = '';
                            copyBtn.style.display = 'none';
                        }

                        pre.appendChild(codeEl);
                        article.appendChild(header);
                        article.appendChild(pre);
                        article.appendChild(notesEl);

                        // Check for Idioms & Common Mistakes (PRD Section 10 & 32)
                        const semConcept = semanticData.concepts?.[concept.concept_id];
                        if (semConcept) {
                            const idioms = semConcept.idioms?.[langId];
                            const mistake = semConcept.common_mistakes?.[langId];

                            if ((idioms && idioms.length) || mistake) {
                                const semPanel = document.createElement('div');
                                semPanel.className = 'concept-semantics-panel';
                                let semHtml = '';

                                if (idioms && idioms.length) {
                                    semHtml += `
                                        <div class="concept-semantics-title">${t('compare.canonicalIdioms')}</div>
                                        <ul class="concept-idioms-list">
                                            ${idioms.map(i => `<li>${i}</li>`).join('')}
                                        </ul>
                                    `;
                                }

                                if (mistake) {
                                    semHtml += `
                                        <div class="concept-mistake-alert">
                                            <strong>${t('compare.commonMistake')}</strong> ${mistake.mistake}<br>
                                            <span style="color:var(--text-muted);font-size:0.78rem;">${t('compare.why')} ${mistake.why}</span><br>
                                            <span style="color:var(--accent);font-weight:500;">${t('compare.preferred')}</span> ${mistake.preferred}
                                        </div>
                                    `;
                                }

                                semPanel.innerHTML = semHtml;
                                article.appendChild(semPanel);
                            }
                        }

                        conceptsGrid.appendChild(article);

                        if (window.Prism && snippet) {
                            try {
                                window.Prism.highlightElement(codeEl);
                            } catch (err) {
                                console.warn('Prism highlighting fallback:', err);
                            }
                        }
                    } catch (cardErr) {
                        console.error('Failed to render concept card:', concept.concept_id, cardErr);
                    }
                });
            });

            // Handle hash anchor scrolling (P1: Deep link to concept)
            if (shouldScrollConcept && window.location.hash) {
                const targetHash = window.location.hash.replace('#', '');
                const targetEl = document.querySelector(`article[data-concept-id="${targetHash}"]`) || document.querySelector(`#concept-${targetHash}`);
                if (targetEl) {
                    setTimeout(() => {
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 80);
                }
            }
        }

        // Seamless update if background revalidation returns fresh snippets
        window.addEventListener('webisaurus:snippets-loaded', (e) => {
            if (e.detail && e.detail.langId === currentSelectedLangId) {
                selectLanguage(currentSelectedLangId, false);
            }
        });

        // Language click event
        languageList.addEventListener('click', (e) => {
            const btn = e.target.closest('.language-item');
            if (btn) {
                selectLanguage(btn.dataset.langId, false);
            }
        });

        // Sidebar Filtering by Paradigm & Text Query
        function applySidebarFilter() {
            const searchInput = document.querySelector('#sidebar-search');
            const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
            const groups = document.querySelectorAll('.language-group');
            let totalVisible = 0;

            groups.forEach(group => {
                let groupHasVisible = false;
                const items = group.querySelectorAll('.language-item');

                items.forEach(item => {
                    const name = item.textContent.toLowerCase();
                    const cat = (item.dataset.category || '').toLowerCase();
                    const paradigm = (item.dataset.paradigm || '').toLowerCase();

                    // Check search query
                    const matchesQuery = !query || name.includes(query) || cat.includes(query) || paradigm.includes(query);

                    // Check category/paradigm filter chip
                    let matchesFilter = false;
                    if (activeCategoryFilter === 'all') {
                        matchesFilter = true;
                    } else {
                        const targetFilter = activeCategoryFilter.toLowerCase();
                        matchesFilter = cat.includes(targetFilter) || paradigm.includes(targetFilter);
                    }

                    const visible = matchesQuery && matchesFilter;
                    item.style.display = visible ? '' : 'none';
                    if (visible) {
                        groupHasVisible = true;
                        totalVisible++;
                    }
                });

                group.style.display = groupHasVisible ? '' : 'none';
            });

            if (languageCountEl) {
                languageCountEl.textContent = totalVisible;
            }
        }

        // Connect filter chips
        const filterChips = document.querySelectorAll('.filter-chip');
        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                filterChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeCategoryFilter = chip.dataset.filter || 'all';
                applySidebarFilter();
            });
        });

        // Connect sidebar search input
        const sidebarSearch = document.querySelector('#sidebar-search');
        if (sidebarSearch) {
            sidebarSearch.addEventListener('input', applySidebarFilter);
        }

        // Share button for Explorer
        const shareBtn = document.querySelector('#share-view-btn');
        if (shareBtn) {
            shareBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    shareBtn.textContent = t('common.copiedLink');
                    setTimeout(() => {
                        shareBtn.textContent = t('common.share');
                    }, 1800);
                } catch (err) {
                    console.error('Failed to copy share link', err);
                }
            });
        }

        // Initialize Command Palette (P3)
        initCommandPalette({
            registry,
            concepts,
            onSelectLanguage: (langId) => {
                selectLanguage(langId, false);
            },
            onSelectConcept: (conceptId) => {
                window.location.hash = conceptId;
                const el = document.querySelector(`article[data-concept-id="${conceptId}"]`);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });

        // Determine initial language
        const urlParams = new URLSearchParams(window.location.search);
        const urlLangId = urlParams.get('lang');
        const savedLangId = localStorage.getItem('webisaurus_last_selected_lang');
        
        let initialLangId = 'python';
        if (urlLangId && registry.some(l => l.id === urlLangId)) {
            initialLangId = urlLangId;
        } else if (savedLangId && registry.some(l => l.id === savedLangId)) {
            initialLangId = savedLangId;
        }

        selectLanguage(initialLangId, true);

        // Preload popular languages in background
        preloadSnippets(['python', 'javascript', 'typescript', 'go', 'rust', 'cpp', 'java', 'c']);
    }
});
