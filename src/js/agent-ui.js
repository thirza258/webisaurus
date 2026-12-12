import { initTheme } from './theme.js';
import { initI18n, t } from './i18n.js';
import { loadRegistry, loadConcepts, registerServiceWorker } from './data-loader.js';
import { AgentEngine } from './agent-engine.js';
import { initCommandPalette } from './command-palette.js';

initI18n();

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  registerServiceWorker();

  const [registry, concepts] = await Promise.all([
    loadRegistry(),
    loadConcepts()
  ]);

  const agent = new AgentEngine();
  agent.registerWebMCP();

  const feed = document.querySelector('#agent-feed');
  const form = document.querySelector('#agent-form');
  const input = document.querySelector('#agent-input');
  const cmdChips = document.querySelectorAll('.agent-cmd-chip');
  const providerBadge = document.querySelector('#agent-provider-badge');

  // Settings elements
  const settingsBtn = document.querySelector('#agent-settings-btn');
  const settingsOverlay = document.querySelector('#settings-overlay');
  const settingsCancelBtn = document.querySelector('#settings-cancel-btn');
  const settingsSaveBtn = document.querySelector('#settings-save-btn');
  const providerSelect = document.querySelector('#provider-select');
  const apiKeyInput = document.querySelector('#api-key-input');
  const apiKeyGroup = document.querySelector('#api-key-group');
  const ollamaUrlInput = document.querySelector('#ollama-url-input');
  const ollamaUrlGroup = document.querySelector('#ollama-url-group');

  function updateProviderUI() {
    const prov = localStorage.getItem('webisaurus_agent_provider') || 'deterministic';
    if (providerBadge) {
      if (prov === 'deterministic') providerBadge.textContent = t('agent.deterministicBadge');
      else if (prov === 'ollama') providerBadge.textContent = t('agent.ollamaBadge');
      else providerBadge.textContent = t('agent.byokBadge', { provider: prov.toUpperCase() });
    }
  }
  updateProviderUI();

  // Settings Modal Handlers
  if (settingsBtn && settingsOverlay) {
    settingsBtn.addEventListener('click', () => {
      settingsOverlay.style.display = 'flex';
      if (providerSelect) {
        providerSelect.value = localStorage.getItem('webisaurus_agent_provider') || 'deterministic';
        toggleSettingsFields(providerSelect.value);
      }
      if (apiKeyInput) apiKeyInput.value = localStorage.getItem('webisaurus_agent_api_key') || '';
      if (ollamaUrlInput) ollamaUrlInput.value = localStorage.getItem('webisaurus_agent_ollama_url') || 'http://localhost:11434';
    });

    settingsCancelBtn.addEventListener('click', () => {
      settingsOverlay.style.display = 'none';
    });

    settingsOverlay.addEventListener('click', (e) => {
      if (e.target === settingsOverlay) settingsOverlay.style.display = 'none';
    });

    if (providerSelect) {
      providerSelect.addEventListener('change', () => toggleSettingsFields(providerSelect.value));
    }

    if (settingsSaveBtn) {
      settingsSaveBtn.addEventListener('click', () => {
        const prov = providerSelect.value;
        localStorage.setItem('webisaurus_agent_provider', prov);
        if (apiKeyInput) localStorage.setItem('webisaurus_agent_api_key', apiKeyInput.value.trim());
        if (ollamaUrlInput) localStorage.setItem('webisaurus_agent_ollama_url', ollamaUrlInput.value.trim());
        updateProviderUI();
        settingsOverlay.style.display = 'none';
      });
    }
  }

  function toggleSettingsFields(provider) {
    if (apiKeyGroup) apiKeyGroup.style.display = (provider === 'openai' || provider === 'gemini') ? '' : 'none';
    if (ollamaUrlGroup) ollamaUrlGroup.style.display = (provider === 'ollama') ? '' : 'none';
  }

  // Handle Command Chips
  cmdChips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (input) {
        input.value = chip.dataset.cmd;
        input.focus();
      }
    });
  });

  // Simple Markdown to HTML parser for Agent responses
  function renderMarkdown(md) {
    if (!md) return '';
    let html = md
      // Code blocks with language
      .replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        return `<pre class="code-block"><code class="language-${lang || 'none'}">${escapeHtml(code.trim())}</code></pre>`;
      })
      // Inline code
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Headings
      .replace(/^### (.*$)/gim, '<h3 style="font-size:1.05rem;margin:14px 0 8px 0;color:var(--text-primary);">$1</h3>')
      .replace(/^#### (.*$)/gim, '<h4 style="font-size:0.95rem;margin:12px 0 6px 0;color:var(--text-primary);">$1</h4>')
      // Blockquotes
      .replace(/^\> (.*$)/gim, '<blockquote style="border-left:3px solid var(--accent);padding-left:12px;margin:8px 0;color:var(--text-secondary);font-size:0.88rem;">$1</blockquote>')
      // Bold
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--accent);text-decoration:underline;">$1</a>')
      // Tables (simple conversion)
      .replace(/\|([^\n]+)\|\n\|([-\s|:]+)\|\n((?:\|[^\n]+\|\n?)*)/g, (match, headers, sep, rows) => {
        const headerThs = headers.split('|').filter(h => h.trim()).map(h => `<th style="padding:6px 10px;border:1px solid var(--border-color);background:var(--bg-surface-elevated);">${h.trim()}</th>`).join('');
        const rowTrs = rows.trim().split('\n').map(row => {
          const cols = row.split('|').filter(c => c.trim()).map(c => `<td style="padding:6px 10px;border:1px solid var(--border-color);">${c.trim()}</td>`).join('');
          return `<tr>${cols}</tr>`;
        }).join('');
        return `<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.86rem;"><thead><tr>${headerThs}</tr></thead><tbody>${rowTrs}</tbody></table>`;
      })
      // Unordered lists
      .replace(/^\s*-\s+(.*$)/gim, '<li style="margin-left:18px;">$1</li>')
      // Line breaks
      .replace(/\n\n/g, '<br><br>');

    return html;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  async function handleUserQuery(query) {
    if (!query) return;

    // 1. Append User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'agent-message user';
    userMsg.textContent = query;
    feed.appendChild(userMsg);

    // 2. Append Assistant Placeholder
    const assistantMsg = document.createElement('div');
    assistantMsg.className = 'agent-message assistant';
    assistantMsg.innerHTML = `
      <div class="agent-plan-box" id="active-plan-box">
        <span>⚡</span>
        <span class="plan-status">${t('agent.planning')}</span>
        <div class="agent-plan-tools" id="active-tools-chips"></div>
      </div>
      <div class="assistant-body" style="color: var(--text-muted); font-size: 0.9rem;">${t('agent.retrieving')}</div>
    `;
    feed.appendChild(assistantMsg);
    assistantMsg.scrollIntoView({ behavior: 'smooth' });

    const statusEl = assistantMsg.querySelector('.plan-status');
    const toolsChipsEl = assistantMsg.querySelector('#active-tools-chips');
    const bodyEl = assistantMsg.querySelector('.assistant-body');

    try {
      const response = await agent.processQuery(query, (progress) => {
        if (progress.tool) {
          statusEl.textContent = t('agent.executing', { tool: progress.tool });
          const chip = document.createElement('span');
          chip.className = 'tool-chip';
          chip.textContent = progress.tool;
          toolsChipsEl.appendChild(chip);
        }
      });

      statusEl.textContent = t('agent.groundedVia', { tools: response.tools_called?.join(', ') || 'deterministic' });
      bodyEl.innerHTML = renderMarkdown(response.markdown || response.error || t('agent.noResult'));
      bodyEl.style.color = 'var(--text-primary)';

      if (window.Prism) {
        bodyEl.querySelectorAll('pre code').forEach(block => {
          try { window.Prism.highlightElement(block); } catch (e) {}
        });
      }
    } catch (err) {
      statusEl.textContent = t('agent.executionError');
      bodyEl.innerHTML = `<p style="color:var(--danger);">${t('agent.errorProcessing', { message: escapeHtml(err.message) })}</p>`;
    }

    assistantMsg.scrollIntoView({ behavior: 'smooth' });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      handleUserQuery(text);
    });
  }

  // Handle URL deep-linked prompt
  const urlPrompt = new URLSearchParams(window.location.search).get('prompt');
  if (urlPrompt) {
    if (input) input.value = urlPrompt;
    handleUserQuery(urlPrompt);
  }

  // Command palette integration
  initCommandPalette({
    registry,
    concepts,
    onSelectLanguage: (id) => window.location.href = `index.html?lang=${id}`,
    onSelectConcept: (cId) => window.location.href = `compare.html?concept=${cId}`
  });
});
