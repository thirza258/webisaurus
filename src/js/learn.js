import { initTheme } from './theme.js';
import { loadRegistry, loadConcepts, loadSemanticKnowledge, registerServiceWorker, getPrismLanguage } from './data-loader.js';
import { getLearningPath } from './agent-tools.js';
import { initCommandPalette } from './command-palette.js';

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  registerServiceWorker();

  const [registry, concepts, semanticData] = await Promise.all([
    loadRegistry(),
    loadConcepts(),
    loadSemanticKnowledge()
  ]);

  const urlParams = new URLSearchParams(window.location.search);
  let currentFrom = (urlParams.get('from') || 'python').toLowerCase();
  let currentTo = (urlParams.get('to') || 'go').toLowerCase();

  const fromSelect = document.querySelector('#from-lang-select');
  const toSelect = document.querySelector('#to-lang-select');
  const shareBtn = document.querySelector('#share-learn-btn');
  const progressSummary = document.querySelector('#progress-summary');

  // Populate language selectors from registry if not already present
  if (fromSelect && toSelect && registry) {
    const popularLangs = ['python', 'javascript', 'typescript', 'go', 'rust', 'java', 'cpp', 'c', 'csharp', 'kotlin', 'swift', 'ruby', 'zig'];
    
    // Set initial values
    if (fromSelect.querySelector(`option[value="${currentFrom}"]`)) {
      fromSelect.value = currentFrom;
    }
    if (toSelect.querySelector(`option[value="${currentTo}"]`)) {
      toSelect.value = currentTo;
    }

    fromSelect.addEventListener('change', () => {
      currentFrom = fromSelect.value;
      updatePath();
    });

    toSelect.addEventListener('change', () => {
      currentTo = toSelect.value;
      updatePath();
    });
  }

  // Tabs
  const tabBtns = document.querySelectorAll('.learn-tab-btn');
  const tabContents = {
    overview: document.querySelector('#tab-overview'),
    lessons: document.querySelector('#tab-lessons'),
    practice: document.querySelector('#tab-practice')
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      Object.entries(tabContents).forEach(([t, el]) => {
        if (el) el.style.display = t === tab ? '' : 'none';
      });
    });
  });

  // Share button
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        shareBtn.textContent = '✓ Copied Link!';
        setTimeout(() => shareBtn.textContent = '🔗 Share Path', 1800);
      } catch (e) {}
    });
  }

  let activePath = null;
  let activeLessonIndex = 0;
  let activeExerciseIndex = 0;

  async function updatePath() {
    // Sync URL
    const url = new URL(window.location);
    url.searchParams.set('from', currentFrom);
    url.searchParams.set('to', currentTo);
    window.history.replaceState(null, '', url.pathname + url.search);

    activePath = await getLearningPath({ from: currentFrom, to: currentTo });
    activeLessonIndex = 0;
    activeExerciseIndex = 0;

    renderOverview();
    renderLessons();
    renderPractice();
    updateProgressSummary();
  }

  function updateProgressSummary() {
    if (!progressSummary) return;
    const key = `webisaurus_progress_${currentFrom}_${currentTo}`;
    let completed = 0;
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      completed = Object.keys(stored).length;
    } catch (e) {}
    const total = (activePath?.lessons?.length || 0) + (activePath?.practice_exercises?.length || 0);
    progressSummary.textContent = `📊 ${completed}/${total} completed`;
  }

  function markProgress(id) {
    const key = `webisaurus_progress_${currentFrom}_${currentTo}`;
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      stored[id] = true;
      localStorage.setItem(key, JSON.stringify(stored));
      updateProgressSummary();
    } catch (e) {}
  }

  function renderOverview() {
    const titleEl = document.querySelector('#path-title');
    const subtitleEl = document.querySelector('#path-subtitle');
    const mentalGrid = document.querySelector('#mental-grid');
    const transferableList = document.querySelector('#transferable-list');
    const hurdlesList = document.querySelector('#hurdles-list');

    if (titleEl) titleEl.textContent = activePath.title;
    if (subtitleEl) subtitleEl.textContent = activePath.subtitle;

    // Mental model shift grid
    if (mentalGrid) {
      mentalGrid.innerHTML = '';
      (activePath.mental_model_shift || []).forEach(m => {
        const card = document.createElement('div');
        card.className = 'mental-card';
        card.innerHTML = `
          <div class="mental-card-title">${m.concept}</div>
          <div class="mindset-row">
            <div class="mindset-item source">
              <div class="mindset-label">${currentFrom.toUpperCase()} Mindset</div>
              <div>${m.python_mindset || m.source_mindset || 'Implicit/Dynamic abstraction'}</div>
            </div>
            <div class="mindset-item target">
              <div class="mindset-label">${currentTo.toUpperCase()} Mindset</div>
              <div>${m.go_mindset || m.rust_mindset || m.target_mindset || 'Explicit/Static abstraction'}</div>
            </div>
          </div>
        `;
        mentalGrid.appendChild(card);
      });
    }

    // Transferable knowledge
    if (transferableList) {
      transferableList.innerHTML = '';
      (activePath.transferable_skills || []).forEach(s => {
        const li = document.createElement('li');
        li.innerHTML = `<span>✓</span> <span>${s}</span>`;
        transferableList.appendChild(li);
      });
    }

    // Hurdles
    if (hurdlesList) {
      hurdlesList.innerHTML = '';
      (activePath.new_hurdles || []).forEach(h => {
        const li = document.createElement('li');
        li.innerHTML = `<span>⚠</span> <span>${h}</span>`;
        hurdlesList.appendChild(li);
      });
    }
  }

  function renderLessons() {
    const sidebar = document.querySelector('#lesson-sidebar');
    const lessons = activePath.lessons || [];

    if (!sidebar) return;
    sidebar.innerHTML = '';

    if (lessons.length === 0) {
      sidebar.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">No detailed lessons authored for this pair yet. Explore the comparator or ask the Agent!</p>';
      renderActiveLesson(null);
      return;
    }

    lessons.forEach((lesson, idx) => {
      const btn = document.createElement('button');
      btn.className = `lesson-nav-btn ${idx === activeLessonIndex ? 'active' : ''}`;
      btn.textContent = lesson.title;
      btn.addEventListener('click', () => {
        activeLessonIndex = idx;
        sidebar.querySelectorAll('.lesson-nav-btn').forEach((b, i) => {
          b.classList.toggle('active', i === idx);
        });
        renderActiveLesson(lesson);
      });
      sidebar.appendChild(btn);
    });

    renderActiveLesson(lessons[activeLessonIndex]);
  }

  function renderActiveLesson(lesson) {
    const titleEl = document.querySelector('#lesson-title');
    const summaryEl = document.querySelector('#lesson-summary');
    const headerSource = document.querySelector('#pane-header-source');
    const headerTarget = document.querySelector('#pane-header-target');
    const codeSource = document.querySelector('#code-source');
    const codeTarget = document.querySelector('#code-target');
    const explanationEl = document.querySelector('#lesson-explanation');
    const nextBtn = document.querySelector('#next-lesson-btn');
    const markBtn = document.querySelector('#mark-understood-btn');

    if (!lesson) {
      if (titleEl) titleEl.textContent = 'Custom Pair Comparison';
      if (summaryEl) summaryEl.textContent = `Compare ${currentFrom} and ${currentTo} syntax side-by-side.`;
      if (codeSource) codeSource.textContent = '// See Multi-Language Comparator for full syntax';
      if (codeTarget) codeTarget.textContent = '// See Multi-Language Comparator for full syntax';
      if (explanationEl) explanationEl.textContent = 'Use the Compare tab to inspect all 24 concepts side by side.';
      return;
    }

    if (titleEl) titleEl.textContent = lesson.title;
    if (summaryEl) summaryEl.textContent = lesson.summary;
    if (headerSource) headerSource.textContent = currentFrom.toUpperCase();
    if (headerTarget) headerTarget.textContent = currentTo.toUpperCase();

    if (codeSource) {
      codeSource.className = `language-${getPrismLanguage(currentFrom)}`;
      codeSource.textContent = lesson.python_code || lesson.source_code || '';
      if (window.Prism) window.Prism.highlightElement(codeSource);
    }

    if (codeTarget) {
      codeTarget.className = `language-${getPrismLanguage(currentTo)}`;
      codeTarget.textContent = lesson.go_code || lesson.rust_code || lesson.target_code || '';
      if (window.Prism) window.Prism.highlightElement(codeTarget);
    }

    if (explanationEl) {
      explanationEl.innerHTML = `<p>${lesson.explanation}</p>`;
    }

    if (markBtn) {
      markBtn.onclick = () => {
        markProgress(lesson.id);
        markBtn.textContent = '✓ Completed!';
        setTimeout(() => markBtn.textContent = '✓ Mark Understood', 1500);
      };
    }

    if (nextBtn) {
      const lessons = activePath.lessons || [];
      if (activeLessonIndex < lessons.length - 1) {
        nextBtn.style.display = '';
        nextBtn.onclick = () => {
          activeLessonIndex++;
          renderLessons();
        };
      } else {
        nextBtn.style.display = 'none';
      }
    }
  }

  function renderPractice() {
    const exercises = activePath.practice_exercises || [];
    const titleEl = document.querySelector('#practice-title');
    const instructionEl = document.querySelector('#practice-instruction');
    const editor = document.querySelector('#practice-editor');
    const feedbackEl = document.querySelector('#practice-feedback');
    const verifyBtn = document.querySelector('#practice-verify-btn');
    const hintBtn = document.querySelector('#practice-hint-btn');
    const solutionBtn = document.querySelector('#practice-solution-btn');
    const resetBtn = document.querySelector('#practice-reset-btn');

    if (exercises.length === 0) {
      if (titleEl) titleEl.textContent = 'Practice Challenge';
      if (instructionEl) instructionEl.textContent = `Write a function in ${currentTo.toUpperCase()} and test its syntax and idiomaticity.`;
      if (editor) editor.value = `// Write idiomatic ${currentTo} here\n`;
      return;
    }

    const ex = exercises[activeExerciseIndex];
    if (titleEl) titleEl.textContent = `Challenge: ${ex.title}`;
    if (instructionEl) instructionEl.textContent = ex.instruction;
    if (editor) editor.value = ex.starter_code;
    if (feedbackEl) feedbackEl.style.display = 'none';

    if (verifyBtn) {
      verifyBtn.onclick = () => {
        const code = editor.value.trim();
        // Basic heuristic validation against solution keywords
        const solutionKeywords = (ex.solution || '').replace(/[{}();,\n]/g, ' ').split(/\s+/).filter(w => w.length > 3);
        const codeWords = code.replace(/[{}();,\n]/g, ' ').split(/\s+/);
        const matches = solutionKeywords.filter(k => codeWords.includes(k));
        const ratio = matches.length / Math.max(1, solutionKeywords.length);

        if (ratio > 0.4 || code.length > 20 && !code.includes('TODO')) {
          feedbackEl.className = 'practice-feedback success';
          feedbackEl.innerHTML = `<strong>✓ Great job!</strong> Your implementation matches the core idiomatic structure.`;
          markProgress(ex.id);
        } else {
          feedbackEl.className = 'practice-feedback hint';
          feedbackEl.innerHTML = `<strong>Not quite there yet:</strong> Make sure you have resolved all TODOs and applied proper ${currentTo.toUpperCase()} idioms. Check the hint if you need guidance!`;
        }
      };
    }

    if (hintBtn) {
      hintBtn.onclick = () => {
        feedbackEl.className = 'practice-feedback hint';
        feedbackEl.innerHTML = `<strong>💡 Hint:</strong> ${ex.hint || 'Review the lesson above for syntax cues.'}`;
      };
    }

    if (solutionBtn) {
      solutionBtn.onclick = () => {
        if (confirm('Reveal the canonical solution in the editor?')) {
          editor.value = ex.solution;
          feedbackEl.className = 'practice-feedback hint';
          feedbackEl.innerHTML = `<strong>Canonical Solution Revealed.</strong> Examine the structure and idioms.`;
        }
      };
    }

    if (resetBtn) {
      resetBtn.onclick = () => {
        editor.value = ex.starter_code;
        if (feedbackEl) feedbackEl.style.display = 'none';
      };
    }
  }

  // Initialize path
  updatePath();

  // Command palette integration
  initCommandPalette({
    registry,
    concepts,
    onSelectLanguage: (id) => {
      window.location.href = `index.html?lang=${id}`;
    },
    onSelectConcept: (cId) => {
      window.location.href = `compare.html?concept=${cId}`;
    }
  });
});
