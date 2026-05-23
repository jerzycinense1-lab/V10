/**
 * SEO Tools Pro - Advanced Tools Modules v4.0
 */
if (typeof window.SEOTools === 'undefined') {
    window.SEOTools = {};
}
(function() {
    'use strict';
    var GDI = window.GDI || {};
    
    // ──────────────────────────────────────────────
    // 🔧 FIX: Ensure $GDI exists for page DOM queries
    // ──────────────────────────────────────────────
    if (!window.$GDI) {
      window.$GDI = {
        $(selector, scope = document) {
          try { return scope.querySelector(selector); } catch (e) { return null; }
        },
        $$(selector, scope = document) {
          try { return Array.from(scope.querySelectorAll(selector)); } catch (e) { return []; }
        },
        id(id) { return document.getElementById(id); },
        matches(el, selector) {
          try { return el && el.matches && el.matches(selector); } catch (e) { return false; }
        },
        closest(el, selector) {
          try { return el && el.closest ? el.closest(selector) : null; } catch (e) { return null; }
        }
      };
    }
    // ──────────────────────────────────────────────
    
    const DT = window.DESIGN_TOKENS || {};

// ==================== ADVANCED SEO TEXT COMPARE TOOL ====================

function advancedSEOCompare(contextInfo = {}) {
  const DEBOUNCE_MS = 500;
  let debounceTimer;

  // Unified, comprehensive stop words list
  const STOP_WORDS = new Set(['the','and','for','are','but','not','you','all','can','had','her','was','one','our','out','day','get','has','him','his','how','its','may','new','now','old','see','two','who','boy','did','she','use','way','many','oil','sit','set','run','eat','far','sea','eye','ago','off','too','any','say','man','try','ask','end','why','let','put','own','tell','very','when','much','would','there','their','what','said','each','which','will','about','could','other','after','first','never','these','think','where','being','every','great','might','shall','still','those','while','this','that','with','have','from','they','know','want','been','good','some','time','come','here','just','like','long','make','over','such','take','than','them','well','were','into','also','your','then']);

  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', gap: '16px', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '⚖️ Enterprise Content Intelligence',
    'Compare your content against competitors using NLP, Readability, and TF-IDF analysis.',
    'linear-gradient(135deg, #0EA5E9 0%, #4F46E5 100%)'
  ));

  // ─── HEADER TOOLBAR ───
  const headerToolbar = GDI.createElement('div', {
    styles: { display: 'flex', gap: '8px', flexShrink: '0', flexWrap: 'wrap', alignItems: 'center' }
  });

  const swapBtn = GDI.createButton('⇄ Swap Panels', swapPanels, { variant: 'secondary', size: 'sm', fullWidth: false });
  const syncScrollBtn = GDI.createToggle({ label: 'Sync Scroll', checked: true, onChange: (val) => syncScroll = val });
  syncScrollBtn.wrapper.style.marginRight = 'auto'; 
  syncScrollBtn.wrapper.style.marginBottom = '0'; 
  
  const exportCsvBtn = GDI.createButton('⬇ Export Analysis', () => exportResults('csv'), { variant: 'primary', size: 'sm', fullWidth: false });

  headerToolbar.appendChild(swapBtn);
  headerToolbar.appendChild(syncScrollBtn.wrapper);
  headerToolbar.appendChild(exportCsvBtn);

  // ─── MAIN EDITORS ───
  const mainArea = GDI.createElement('div', {
    styles: {
      flex: '1', display: 'flex', overflow: 'hidden', gap: '16px', minHeight: '200px'
    }
  });

  const leftPanel = buildComparePanel('left', 'A: Your Content');
  const rightPanel = buildComparePanel('right', 'B: Competitor Content');

  mainArea.appendChild(leftPanel);
  mainArea.appendChild(rightPanel);

  // ─── RESULTS PANEL ───
  const resultsArea = GDI.createElement('div', {
    styles: {
      border: `1px solid var(--gdi-border)`,
      borderRadius: window.DESIGN_TOKENS.radii.xl,
      background: 'var(--gdi-surface)',
      height: '45%', overflow: 'hidden', flexShrink: '0',
      display: 'flex', flexDirection: 'column',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.05)'
    }
  });

  // Tab Navigation
  const tabBar = GDI.createElement('div', {
    styles: {
      display: 'flex', gap: '4px', padding: '0 20px',
      borderBottom: `1px solid var(--gdi-border)`,
      background: 'var(--gdi-surface-secondary)',
      alignItems: 'center'
    }
  });

  const tabs = [
    { id: 'overview', label: '📊 Executive Summary' },
    { id: 'keywords', label: '🔑 NLP & Entities' },
    { id: 'structure', label: '🏗️ Document Structure' },
    { id: 'diff', label: '📝 Exact Diff View' }
  ];

  let activeTab = 'overview';
  const tabButtons = {};

  tabs.forEach(tab => {
    const btn = GDI.createElement('button', {
      text: tab.label,
      styles: {
        padding: '14px 16px', border: 'none', background: 'none', cursor: 'pointer',
        fontSize: '13px', fontWeight: '700', color: 'var(--gdi-text-secondary)',
        borderBottom: '3px solid transparent', transition: 'all 0.2s'
      }
    });
    btn.addEventListener('click', () => switchTab(tab.id));
    tabButtons[tab.id] = btn;
    tabBar.appendChild(btn);
  });

  const scoreContainer = GDI.createElement('div', {
      styles: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }
  });
  const similarityBadge = GDI.createBadge('0% Match', 'info');
  scoreContainer.appendChild(similarityBadge);
  tabBar.appendChild(scoreContainer);

  const resultsContent = GDI.createElement('div', {
    styles: { padding: '20px', flex: '1', overflowY: 'auto', background: 'var(--gdi-surface)' },
    attrs: { className: 'gdi-scrollbar' }
  });

  resultsArea.appendChild(tabBar);
  resultsArea.appendChild(resultsContent);

  content.appendChild(headerToolbar);
  content.appendChild(mainArea);
  content.appendChild(resultsArea);

  GDI.createModal('Advanced SEO Compare', content, {
    width: '95vw', maxWidth: '1400px'
  });

  let syncScroll = true;
  let lastResults = null;

  // ─── PANEL BUILDER ───
  function buildComparePanel(side, titleText) {
    const panel = GDI.createElement('div', {
      styles: {
        flex: '1', display: 'flex', flexDirection: 'column',
        border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.lg,
        overflow: 'hidden', minWidth: '0', background: 'var(--gdi-surface)'
      }
    });

    const toolbar = GDI.createElement('div', {
      styles: {
        padding: '10px 14px', background: 'var(--gdi-surface-secondary)',
        borderBottom: `1px solid var(--gdi-border)`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px',
        flexWrap: 'wrap', flexShrink: '0'
      }
    });

    const select = GDI.createElement('select', {
      styles: {
        padding: '6px 10px', border: `1px solid var(--gdi-border)`,
        borderRadius: window.DESIGN_TOKENS.radii.md, fontSize: '12px', cursor: 'pointer',
        background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', outline: 'none'
      },
      children: [
        GDI.createElement('option', { attrs: { value: 'paste' }, text: '📝 Paste Text' }),
        GDI.createElement('option', { attrs: { value: 'selection' }, text: '📋 Current Selection' }),
        GDI.createElement('option', { attrs: { value: 'page' }, text: '🌐 Entire Page' }),
        GDI.createElement('option', { attrs: { value: 'headings' }, text: '📑 All Headings' })
      ]
    });

    const loadBtn = GDI.createButton('Load', null, { variant: 'primary', size: 'sm', fullWidth: false });
    const clearBtn = GDI.createButton('✕', null, { variant: 'ghost', size: 'sm', fullWidth: false });

    toolbar.appendChild(GDI.createElement('div', {
      styles: { display: 'flex', alignItems: 'center', gap: '12px' },
      children: [
        GDI.createElement('strong', { text: titleText, styles: { fontSize: '13px', color: side === 'left' ? 'var(--gdi-primary)' : 'var(--gdi-error)' } }),
        select, loadBtn
      ]
    }));
    toolbar.appendChild(clearBtn);

    const textarea = GDI.createElement('textarea', {
      attrs: { id: `${side}-textarea`, placeholder: `Paste content for Panel ${titleText.split(':')[0]} here...` },
      styles: {
        flex: '1', padding: '16px', border: 'none', resize: 'none',
        fontFamily: 'system-ui, sans-serif', fontSize: '14px',
        lineHeight: '1.6', outline: 'none', color: 'var(--gdi-text-primary)',
        background: 'transparent'
      },
      className: 'gdi-scrollbar'
    });

    const statsBar = GDI.createElement('div', {
      attrs: { id: `${side}-stats` },
      styles: {
        padding: '8px 16px', background: 'var(--gdi-surface-tertiary)',
        borderTop: `1px solid var(--gdi-border)`,
        fontSize: '11px', color: 'var(--gdi-text-secondary)', fontWeight: '600',
        display: 'flex', gap: '16px', flexWrap: 'wrap', flexShrink: '0'
      }
    });

    // ─── EVENTS ───
    loadBtn.addEventListener('click', () => {
      let textContent = '';
      switch (select.value) {
        case 'selection': textContent = window.getSelection().toString().trim() || 'No text selected.'; break;
        case 'page': textContent = document.body.innerText; break;
        case 'headings':
          textContent = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6'))
            .map(h => `[${h.tagName}] ${h.textContent.trim()}`).join('\n'); break;
        case 'paste': default: return;
      }
      textarea.value = textContent;
      scheduleComparison();
    });

    clearBtn.addEventListener('click', () => { textarea.value = ''; scheduleComparison(); });

    textarea.addEventListener('input', scheduleComparison);
    textarea.addEventListener('scroll', () => {
      if (!syncScroll) return;
      const otherSide = side === 'left' ? 'right' : 'left';
      const other = content.querySelector(`#${otherSide}-textarea`);
      if (other) other.scrollTop = textarea.scrollTop;
    });

    panel.appendChild(toolbar);
    panel.appendChild(textarea);
    panel.appendChild(statsBar);

    return panel;
  }

  // ─── UTILITIES ───
  function scheduleComparison() {
    clearTimeout(debounceTimer);
    similarityBadge.textContent = '⏳ Analyzing...';
    similarityBadge.style.background = 'var(--gdi-warning-light)';
    similarityBadge.style.color = 'var(--gdi-warning)';
    debounceTimer = setTimeout(performComparison, DEBOUNCE_MS);
  }

  function swapPanels() {
    const left = content.querySelector('#left-textarea');
    const right = content.querySelector('#right-textarea');
    if (!left || !right) return;
    const temp = left.value;
    left.value = right.value;
    right.value = temp;
    performComparison();
  }

  function switchTab(tabId) {
    activeTab = tabId;
    Object.keys(tabButtons).forEach(id => {
      const btn = tabButtons[id];
      const isActive = id === tabId;
      btn.style.color = isActive ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      btn.style.borderBottomColor = isActive ? 'var(--gdi-primary)' : 'transparent';
    });
    renderResults();
  }

  // ─── ANALYSIS ENGINE ───
  function getWords(text) {
    return (text.toLowerCase().match(/\b[a-z0-9]+\b/g) || []);
  }

  // Extract Capitalized Phrases (Fake Named Entity Recognition)
  function extractEntities(text) {
    const regex = /([A-Z][a-z0-9]+\s?)+/g;
    const matches = text.match(regex) || [];
    const entities = {};
    matches.forEach(m => {
        const clean = m.trim();
        if (clean.length > 3 && !['The', 'A', 'An', 'This', 'That'].includes(clean)) {
            entities[clean] = (entities[clean] || 0) + 1;
        }
    });
    return Object.entries(entities).sort((a,b) => b[1] - a[1]).slice(0, 15);
  }

  function getTermFreq(text) {
    const words = getWords(text);
    const freq = {};
    words.forEach(w => freq[w] = (freq[w] || 0) + 1);
    return freq;
  }

  function calculateSimilarity(text1, text2) {
    // Fast Jaccard Similarity for UI speed
    const set1 = new Set(getWords(text1));
    const set2 = new Set(getWords(text2));
    if (set1.size === 0 || set2.size === 0) return 0;
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    return Math.round((intersection.size / union.size) * 100);
  }

  function countSyllables(word) {
    word = word.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length <= 3) return 1;
    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    word = word.replace(/^y/, '');
    const m = word.match(/[aeiouy]{1,2}/g);
    return m ? m.length : 1;
  }

  function calculateReadability(text) {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.match(/\b[a-zA-Z]{2,}\b/g) || [];
    if (sentences.length === 0 || words.length === 0) return { flesch: 0, kincaid: 0 };

    const totalSyllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
    const avgWPS = words.length / sentences.length;
    const avgSPW = totalSyllables / words.length;

    const flesch = Math.max(0, Math.min(100, Math.round(206.835 - (1.015 * avgWPS) - (84.6 * avgSPW))));
    const kincaid = Math.max(0, Math.round((0.39 * avgWPS) + (11.8 * avgSPW) - 15.59));

    return { flesch, kincaid, avgWPS: avgWPS.toFixed(1) };
  }

  function getSEOMetrics(text) {
    const words = getWords(text);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);

    return {
      charCount: text.length,
      wordCount: words.length,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      uniqueWords: new Set(words).size,
      readingTime: Math.max(1, Math.ceil(words.length / 200))
    };
  }

  function calculateKeywordDensity(text, topN = 15) {
    const words = getWords(text);
    if (!words.length) return [];
    const freq = {};
    words.forEach(w => { if (!STOP_WORDS.has(w) && w.length > 2) freq[w] = (freq[w] || 0) + 1; });
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([word, count]) => ({ word, count, density: ((count / words.length) * 100).toFixed(2) }));
  }

  function findKeywordGaps(text1, text2) {
    const d1 = calculateKeywordDensity(text1, 100);
    const d2 = calculateKeywordDensity(text2, 100);
    const m1 = Object.fromEntries(d1.map(d => [d.word, d.count]));
    const m2 = Object.fromEntries(d2.map(d => [d.word, d.count]));

    const missingInA = d2.filter(d => !m1[d.word]).slice(0, 15).map(d => ({ word: d.word, count: d.count }));
    const missingInB = d1.filter(d => !m2[d.word]).slice(0, 15).map(d => ({ word: d.word, count: d.count }));

    return { missingInA, missingInB };
  }

  function generateDiff(text1, text2) {
    const limit = 800; // Hard cap for UI performance
    const words1 = text1.split(/(\s+)/).filter(w => w.length > 0).slice(0, limit);
    const words2 = text2.split(/(\s+)/).filter(w => w.length > 0).slice(0, limit);

    // Basic heuristic diffing for speed
    let html1 = '', html2 = '';
    const set2 = new Set(words2);
    const set1 = new Set(words1);

    words1.forEach(w => {
        if (!w.trim()) { html1 += w; return; }
        if (!set2.has(w)) html1 += `<mark style="background:var(--gdi-error-light);color:var(--gdi-error);border-radius:3px;padding:0 2px;">${GDI.escapeHtml(w)}</mark>`;
        else html1 += GDI.escapeHtml(w);
    });

    words2.forEach(w => {
        if (!w.trim()) { html2 += w; return; }
        if (!set1.has(w)) html2 += `<mark style="background:var(--gdi-success-light);color:var(--gdi-success);border-radius:3px;padding:0 2px;">${GDI.escapeHtml(w)}</mark>`;
        else html2 += GDI.escapeHtml(w);
    });

    const warning = (text1.split(' ').length > limit || text2.split(' ').length > limit) 
      ? `<div style="background:var(--gdi-warning-light); color:#92400E; padding:8px 12px; font-size:11px; margin-bottom:12px; border-radius:6px; font-weight:bold;">⚠️ Diff view truncated to first ${limit} words for performance.</div>` 
      : '';

    return { left: warning + html1, right: warning + html2 };
  }

  function updateStats(panelId, metrics) {
    const statsDiv = content.querySelector(`#${panelId}-stats`);
    if (!statsDiv) return;
    statsDiv.innerHTML = `
      <span title="Words">📝 ${metrics.wordCount.toLocaleString()} Words</span>
      <span title="Sentences">📏 ${metrics.sentenceCount.toLocaleString()} Sentences</span>
      <span title="Paragraphs">¶ ${metrics.paragraphCount} Paragraphs</span>
      <span title="Reading Time">⏱️ ${metrics.readingTime} min read</span>
    `;
  }

  // ─── RENDERERS ───
  function renderOverview(data) {
    const m1 = data.metrics1, m2 = data.metrics2;
    const r1 = data.readability1, r2 = data.readability2;
    
    // Generate AI-like Action Plan
    const actions = [];
    if (m1.wordCount < m2.wordCount * 0.8) {
        actions.push(`❌ Your content is significantly shorter (${m1.wordCount} vs ${m2.wordCount} words). Expand your coverage.`);
    } else if (m1.wordCount > m2.wordCount * 1.2) {
        actions.push(`✅ Your content is much more comprehensive (${m1.wordCount} vs ${m2.wordCount} words).`);
    } else {
        actions.push(`ℹ️ Word counts are highly competitive.`);
    }

    if (r1.flesch < r2.flesch - 10) {
        actions.push(`⚠️ Your content is harder to read (Grade ${r1.kincaid} vs ${r2.kincaid}). Simplify your sentences.`);
    }

    if (data.gaps.missingInA.length > 5) {
        actions.push(`🚨 You are missing several core topics the competitor covers (e.g. ${data.gaps.missingInA.slice(0,3).map(k=>k.word).join(', ')}).`);
    }

    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:20px;">
        
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:12px;">📈 Competitor Action Plan</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${actions.map(a => `<div style="font-size:13px;color:var(--gdi-text-primary);line-height:1.5;padding:10px;background:var(--gdi-surface);border:1px solid var(--gdi-border-light);border-radius:8px;">${a}</div>`).join('')}
          </div>
        </div>

        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:16px;">⚖️ Head-to-Head Stats</div>
          
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:11px;font-weight:bold;color:var(--gdi-text-secondary);border-bottom:1px solid var(--gdi-border);padding-bottom:4px;">
            <span style="width:40%">Metric</span>
            <span style="width:30%;color:var(--gdi-primary)">A: Yours</span>
            <span style="width:30%;color:var(--gdi-error)">B: Competitor</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;font-weight:600;color:var(--gdi-text-primary);">
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Word Count</span>
              <span style="width:30%">${m1.wordCount.toLocaleString()}</span>
              <span style="width:30%">${m2.wordCount.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Reading Grade</span>
              <span style="width:30%">Grade ${r1.kincaid}</span>
              <span style="width:30%">Grade ${r2.kincaid}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Words/Sentence</span>
              <span style="width:30%">${r1.avgWPS}</span>
              <span style="width:30%">${r2.avgWPS}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Unique Words</span>
              <span style="width:30%">${m1.uniqueWords.toLocaleString()}</span>
              <span style="width:30%">${m2.uniqueWords.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  function renderKeywords(data) {
    const renderDensity = (list, color) => list.length ? `
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${list.map(k => `<span style="background:var(--gdi-${color}-light);color:var(--gdi-${color});padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;">${GDI.escapeHtml(k.word)} <span style="opacity:0.6;margin-left:4px;">${k.count}</span></span>`).join('')}
      </div>
    ` : '<em style="color:var(--gdi-text-muted);font-size:12px;">No keywords found</em>';

    const renderEntities = (list) => list.length ? `
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${list.map(k => `<span style="background:var(--gdi-surface-tertiary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700;">${GDI.escapeHtml(k[0])}</span>`).join('')}
      </div>
    ` : '<em style="color:var(--gdi-text-muted);font-size:12px;">No entities found</em>';

    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-error);text-transform:uppercase;margin-bottom:10px;">🚨 Content Gaps (Missing in A)</div>
          <div style="background:var(--gdi-surface-secondary);padding:16px;border-radius:12px;border:1px solid var(--gdi-border);">
            ${renderDensity(data.gaps.missingInA, 'error')}
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-success);text-transform:uppercase;margin-bottom:10px;">✨ Your Unique Keywords (Missing in B)</div>
          <div style="background:var(--gdi-surface-secondary);padding:16px;border-radius:12px;border:1px solid var(--gdi-border);">
            ${renderDensity(data.gaps.missingInB, 'success')}
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;margin-bottom:10px;">🏛️ Entities in A (Proper Nouns)</div>
          <div style="padding:16px;border-radius:12px;">
            ${renderEntities(data.entities1)}
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-error);text-transform:uppercase;margin-bottom:10px;">🏛️ Entities in B (Proper Nouns)</div>
          <div style="padding:16px;border-radius:12px;">
            ${renderEntities(data.entities2)}
          </div>
        </div>
      </div>
    `;
  }

  function renderDiff(data) {
    if (!data.text1 && !data.text2) return '<div style="text-align:center;padding:40px;color:var(--gdi-text-muted);">Enter text in both panels</div>';
    const diff = generateDiff(data.text1, data.text2);
    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;height:100%;">
        <div class="gdi-scrollbar" style="background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:${window.DESIGN_TOKENS.radii.lg};padding:16px;overflow-y:auto;font-family:var(--gdi-font-mono);font-size:13px;line-height:1.8;color:var(--gdi-text-primary);">
          <div style="font-size:10px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:12px;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">Panel A (Red = Missing in B)</div>
          <div style="word-break:break-word;">${diff.left || '<em style="color:var(--gdi-text-muted);">Empty</em>'}</div>
        </div>
        <div class="gdi-scrollbar" style="background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:${window.DESIGN_TOKENS.radii.lg};padding:16px;overflow-y:auto;font-family:var(--gdi-font-mono);font-size:13px;line-height:1.8;color:var(--gdi-text-primary);">
          <div style="font-size:10px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:12px;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">Panel B (Green = Added in B)</div>
          <div style="word-break:break-word;">${diff.right || '<em style="color:var(--gdi-text-muted);">Empty</em>'}</div>
        </div>
      </div>
    `;
  }

  function renderStructure(data) {
    // Quick heuristic structure parse
    const extractStruct = (txt) => {
        const lines = txt.split('\n');
        const h = [];
        lines.forEach(l => {
            const match = l.match(/^(\[H[1-6]\]|#{1,6})\s+(.+)/i);
            if (match) h.push(match[2].trim());
        });
        return h;
    };

    const s1 = extractStruct(data.text1);
    const s2 = extractStruct(data.text2);

    const renderList = (arr) => arr.length ? `<ul style="margin:0;padding-left:20px;color:var(--gdi-text-primary);font-size:13px;line-height:1.6;">${arr.map(a => `<li>${GDI.escapeHtml(a)}</li>`).join('')}</ul>` : '<em style="color:var(--gdi-text-muted);font-size:13px;">No explicit headings found in text</em>';

    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;margin-bottom:16px;">📑 Headings in A</div>
          ${renderList(s1)}
        </div>
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-error);text-transform:uppercase;margin-bottom:16px;">📑 Headings in B</div>
          ${renderList(s2)}
        </div>
      </div>
    `;
  }

  function renderResults() {
    if (!lastResults) return;
    switch (activeTab) {
      case 'diff': resultsContent.innerHTML = renderDiff(lastResults); break;
      case 'structure': resultsContent.innerHTML = renderStructure(lastResults); break;
      case 'keywords': resultsContent.innerHTML = renderKeywords(lastResults); break;
      case 'overview': default: resultsContent.innerHTML = renderOverview(lastResults); break;
    }
  }

  // ─── EXPORT ───
  function exportResults(format) {
    if (!lastResults) { GDI.showNotification('No analysis to export', 'warning'); return; }
    
    const rows = [
      ['Metric', 'A (Your Content)', 'B (Competitor)'],
      ['Words', lastResults.metrics1.wordCount, lastResults.metrics2.wordCount],
      ['Sentences', lastResults.metrics1.sentenceCount, lastResults.metrics2.sentenceCount],
      ['Kincaid Grade', lastResults.readability1.kincaid, lastResults.readability2.kincaid],
      ['Unique Entities', lastResults.entities1.length, lastResults.entities2.length],
      ['Missing Core Keywords', lastResults.gaps.missingInA.length, '0']
    ];
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url; a.download = `content-intelligence-${Date.now()}.csv`; a.click(); URL.revokeObjectURL(url);
    GDI.showNotification('Exported CSV', 'success');
  }

  // Auto-fill selection from Context Menu
  if (contextInfo.selectionText) {
    setTimeout(() => {
      const leftTextarea = content.querySelector('#left-textarea');
      if (leftTextarea) {
        leftTextarea.value = contextInfo.selectionText;
        scheduleComparison();
      }
    }, 100);
  }

  // ─── MAIN COMPARISON ───
  function performComparison() {
    const text1 = content.querySelector('#left-textarea')?.value || '';
    const text2 = content.querySelector('#right-textarea')?.value || '';

    const metrics1 = getSEOMetrics(text1);
    const metrics2 = getSEOMetrics(text2);
    
    updateStats('left', metrics1);
    updateStats('right', metrics2);

    if (!text1 && !text2) {
      resultsContent.innerHTML = `<div style="text-align:center;padding:60px;color:var(--gdi-text-muted);"><h3>⚖️ Waiting for content</h3><p style="font-size:13px;">Paste your content and competitor content above to begin.</p></div>`;
      similarityBadge.textContent = '0% Match';
      similarityBadge.style.background = 'var(--gdi-surface-tertiary)';
      similarityBadge.style.color = 'var(--gdi-text-secondary)';
      lastResults = null;
      return;
    }

    const similarity = calculateSimilarity(text1, text2);
    const readability1 = calculateReadability(text1);
    const readability2 = calculateReadability(text2);
    const gaps = findKeywordGaps(text1, text2);
    const density1 = calculateKeywordDensity(text1);
    const density2 = calculateKeywordDensity(text2);
    const entities1 = extractEntities(text1);
    const entities2 = extractEntities(text2);

    lastResults = {
      text1, text2, similarity, 
      readability1, readability2, metrics1, metrics2, gaps,
      density1, density2, entities1, entities2
    };

    const simColor = similarity > 70 ? 'success' : similarity > 30 ? 'warning' : 'error';
    similarityBadge.style.background = `var(--gdi-${simColor}-light)`;
    similarityBadge.style.color = `var(--gdi-${simColor})`;
    similarityBadge.textContent = `${similarity}% Keyword Overlap`;

    renderResults();
  }
}
// ==================== ADVANCED SEO IMAGE TOOLKIT ====================

function advancedImageToolkit() {
  const contentContainer = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  // ─── TABS NAVIGATION ───
  const tabsContainer = GDI.createElement('div', {
    styles: {
      display: 'flex', background: GDI.ThemeEngine.token('colors.surfaceSecondary'),
      borderBottom: `1px solid ${GDI.ThemeEngine.token('colors.border')}`,
      padding: '0 24px', gap: '8px', flexShrink: '0', overflowX: 'auto'
    },
    attrs: { className: 'gdi-scrollbar' }
  });
  
  const tabs = [
    { id: 'creator', name: '🎨 Design Studio' },
    { id: 'resizer', name: '📐 Image Resizer' },
    { id: 'converter', name: '🔄 Image Converter' },
    { id: 'sources', name: '📷 Free Image Sources' },
    { id: 'optimizer', name: '⚡ Image Optimizer' },
    { id: 'analyzer', name: '🔍 SEO Analyzer' }
  ];
  
  const tabButtons = [];
  const tabPanels = {};
  
  const panelsContainer = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', padding: '24px', background: GDI.ThemeEngine.token('colors.surface') },
    attrs: { className: 'gdi-scrollbar' }
  });

  tabs.forEach((tab, index) => {
    const btn = GDI.createElement('button', {
      styles: {
        padding: '14px 20px', background: 'none', border: 'none', cursor: 'pointer',
        fontSize: '13px', fontWeight: '600',
        color: index === 0 ? GDI.ThemeEngine.token('colors.primary') : GDI.ThemeEngine.token('colors.textSecondary'),
        borderBottom: `3px solid ${index === 0 ? GDI.ThemeEngine.token('colors.primary') : 'transparent'}`,
        transition: `all ${GDI.DESIGN_TOKENS.transitions.fast}`, whiteSpace: 'nowrap'
      },
      text: tab.name
    });
    
    const panel = GDI.createElement('div', {
      styles: { display: index === 0 ? 'block' : 'none' }
    });
    
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.style.color = GDI.ThemeEngine.token('colors.textSecondary');
        b.style.borderBottomColor = 'transparent';
      });
      btn.style.color = GDI.ThemeEngine.token('colors.primary');
      btn.style.borderBottomColor = GDI.ThemeEngine.token('colors.primary');
      
      Object.values(tabPanels).forEach(p => p.style.display = 'none');
      panel.style.display = 'block';
    });
    
    tabsContainer.appendChild(btn);
    panelsContainer.appendChild(panel);
    tabButtons.push(btn);
    tabPanels[tab.id] = panel;
  });

  contentContainer.appendChild(tabsContainer);
  contentContainer.appendChild(panelsContainer);

  // ==================== DESIGN STUDIO TAB (PRO) ====================
  const creatorPanel = tabPanels['creator'];
  creatorPanel.style.display = 'flex';
  creatorPanel.style.flexDirection = 'column';

  // Toolbar for modes
  const creatorToolbar = GDI.createElement('div', {
      styles: { display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: `1px solid var(--gdi-border)`, paddingBottom: '16px', overflowX: 'auto' },
      attrs: { className: 'gdi-scrollbar' }
  });

  let currentDesignMode = 'featured';
  const modes = [
      { id: 'featured', name: '🏞️ Featured Photo (1200x630)' },
      { id: 'logo', name: '✍️ Logo Maker (800x250)' },
      { id: 'icon', name: '🎨 App Icon Maker (512x512)' }
  ];

  const designForms = {};

  // Layout
  const creatorLayout = GDI.createElement('div', { styles: { display: 'flex', gap: '24px', flexWrap: 'wrap' }});
  
  const creatorControls = GDI.createElement('div', { 
    styles: { flex: '1', minWidth: '320px', background: 'var(--gdi-surface-secondary)', padding: '20px', borderRadius: window.DESIGN_TOKENS.radii.lg, border: '1px solid var(--gdi-border)' }
  });
  
  const creatorPreview = GDI.createElement('div', { 
    styles: { flex: '2', minWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--gdi-surface-tertiary)', padding: '30px', borderRadius: window.DESIGN_TOKENS.radii.lg, border: '1px solid var(--gdi-border)', backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23cbd5e1\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")' }
  });

  // Canvas
  const designCanvas = document.createElement('canvas');
  designCanvas.style.maxWidth = '100%';
  designCanvas.style.maxHeight = '450px';
  designCanvas.style.borderRadius = '8px';
  designCanvas.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
  designCanvas.style.background = '#FFFFFF';
  designCanvas.style.transition = 'all 0.3s ease';
  creatorPreview.appendChild(designCanvas);

  const downloadDesignBtn = GDI.createButton('⬇️ Download HD PNG', () => {
      const link = document.createElement('a');
      link.download = `seo-${currentDesignMode}-${Date.now()}.png`;
      link.href = designCanvas.toDataURL('image/png', 1.0);
      link.click();
  }, { variant: 'success', fullWidth: false });
  downloadDesignBtn.style.marginTop = '24px';
  downloadDesignBtn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
  creatorPreview.appendChild(downloadDesignBtn);

  creatorLayout.appendChild(creatorControls);
  creatorLayout.appendChild(creatorPreview);
  
  creatorPanel.appendChild(creatorToolbar);
  creatorPanel.appendChild(creatorLayout);

  // Helper for text wrapping on canvas
  function wrapTextCanvas(ctx, text, x, y, maxWidth, lineHeight) {
      const words = text.split(' ');
      let line = '';
      for(let n = 0; n < words.length; n++) {
          let testLine = line + words[n] + ' ';
          let metrics = ctx.measureText(testLine);
          let testWidth = metrics.width;
          if (testWidth > maxWidth && n > 0) {
              ctx.fillText(line, x, y);
              line = words[n] + ' ';
              y += lineHeight;
          } else {
              line = testLine;
          }
      }
      ctx.fillText(line, x, y);
  }

  const currentDomain = window.location.hostname.replace(/^www\./, '');

  // --- FORM: FEATURED PHOTO ---
  const formFeatured = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' }});
  
  const fpTheme = GDI.createSelect({
      label: 'Design Theme',
      options: [
          { value: 'tech-grid', label: '🌐 Tech Grid (Modern B2B)' },
          { value: 'dark-glow', label: '🌙 Dark Glow (SaaS)' },
          { value: 'vibrant', label: '🌈 Vibrant Gradient' },
          { value: 'clean', label: '⚪ Clean Minimalist' }
      ]
  });

  const fpUploadWrap = GDI.createElement('div');
  fpUploadWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; margin-bottom:6px; color:var(--gdi-text-secondary);">Custom Background Image (Overrides Theme)</label><input type="file" accept="image/*" style="width:100%; font-size: 13px; color: var(--gdi-text-primary);">`;
  const fpUpload = fpUploadWrap.querySelector('input');
  
  const fpTitle = GDI.createTextarea({ label: 'Article Headline', defaultValue: 'The Ultimate Guide to Modern SEO in 2026', rows: 3 });
  const fpTag = GDI.createInputField({ label: 'Category Badge', defaultValue: 'TUTORIAL' });
  
  const fpDomainRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const fpDomain = GDI.createInputField({ label: 'Author / Brand', defaultValue: currentDomain || 'SearchWorks' });
  const fpMeta = GDI.createInputField({ label: 'Meta Info (Time/Date)', defaultValue: '5 Min Read' });
  fpDomain.wrapper.style.flex = '1'; fpMeta.wrapper.style.flex = '1';
  fpDomainRow.append(fpDomain.wrapper, fpMeta.wrapper);
  
  const fpColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const fpAccentColor = GDI.createInputField({ label: 'Accent Color', type: 'color', defaultValue: '#3B82F6' });
  const fpOverlayColor = GDI.createInputField({ label: 'Base / Overlay Color', type: 'color', defaultValue: '#0F172A' });
  fpAccentColor.input.style.height = '40px'; fpAccentColor.input.style.padding = '2px'; fpAccentColor.wrapper.style.flex = '1';
  fpOverlayColor.input.style.height = '40px'; fpOverlayColor.input.style.padding = '2px'; fpOverlayColor.wrapper.style.flex = '1';
  fpColorRow.append(fpAccentColor.wrapper, fpOverlayColor.wrapper);

  const fpOpacity = GDI.createElement('div');
  fpOpacity.innerHTML = `<label style="display:block;font-size:12px;font-weight:bold;margin-bottom:6px;color:var(--gdi-text-secondary);">Image Overlay Opacity</label><input type="range" min="0" max="100" value="75" style="width:100%; cursor:pointer;">`;
  
  formFeatured.append(fpTheme.wrapper, fpUploadWrap, fpTitle.wrapper, fpTag.wrapper, fpDomainRow, fpColorRow, fpOpacity);
  designForms['featured'] = formFeatured;

  // --- FORM: LOGO MAKER ---
  const formLogo = GDI.createElement('div', { styles: { display: 'none', flexDirection: 'column', gap: '12px' }});
  
  const lmLayout = GDI.createSelect({
      label: 'Logo Layout & Style',
      options: [
          { value: 'horizontal-emoji', label: '➡️ Horizontal + Emoji' },
          { value: 'horizontal-initial', label: '➡️ Horizontal + Monogram' },
          { value: 'stacked-emoji', label: '⬇️ Stacked + Emoji' },
          { value: 'stacked-initial', label: '⬇️ Stacked + Monogram' }
      ]
  });

  const lmEmoji = GDI.createInputField({ label: 'Icon (Emoji or 1 Letter)', defaultValue: 'S' });
  const lmBrand = GDI.createInputField({ label: 'Brand Name', defaultValue: 'SearchWorks' });
  const lmTagline = GDI.createInputField({ label: 'Tagline', defaultValue: 'Digital Excellence' });
  
  const lmFont = GDI.createSelect({
      label: 'Font Style',
      options: [
          { value: 'system-ui, -apple-system, sans-serif', label: 'Modern Sans' },
          { value: 'Georgia, serif', label: 'Classic Serif' },
          { value: 'Impact, sans-serif', label: 'Bold Impact' },
          { value: 'monospace', label: 'Technical Mono' }
      ]
  });
  
  const lmColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const lmTextCol = GDI.createInputField({ label: 'Text/Icon Color', type: 'color', defaultValue: '#0F172A' });
  const lmAccentCol = GDI.createInputField({ label: 'Accent Color', type: 'color', defaultValue: '#3B82F6' });
  const lmBgCol = GDI.createInputField({ label: 'Background', type: 'color', defaultValue: '#FFFFFF' });
  lmTextCol.input.style.height = '40px'; lmTextCol.input.style.padding = '2px'; lmTextCol.wrapper.style.flex = '1';
  lmAccentCol.input.style.height = '40px'; lmAccentCol.input.style.padding = '2px'; lmAccentCol.wrapper.style.flex = '1';
  lmBgCol.input.style.height = '40px'; lmBgCol.input.style.padding = '2px'; lmBgCol.wrapper.style.flex = '1';
  lmColorRow.append(lmTextCol.wrapper, lmAccentCol.wrapper, lmBgCol.wrapper);
  
  formLogo.append(lmLayout.wrapper, lmEmoji.wrapper, lmBrand.wrapper, lmTagline.wrapper, lmFont.wrapper, lmColorRow);
  designForms['logo'] = formLogo;

  // --- FORM: ICON MAKER ---
  const formIcon = GDI.createElement('div', { styles: { display: 'none', flexDirection: 'column', gap: '12px' }});
  
  const icStyle = GDI.createSelect({
      label: 'Icon Visual Effect',
      options: [
          { value: '3d-glass', label: '✨ 3D Glass / iOS Style' },
          { value: 'soft-shadow', label: '☁️ Soft Shadow' },
          { value: 'flat', label: '📏 Modern Flat' }
      ]
  });

  const icType = GDI.createSelect({
      label: 'Icon Content',
      options: [
          { value: 'emoji', label: '😀 Emoji' },
          { value: 'text', label: '🔠 Initial / Text' }
      ]
  });

  const icEmoji = GDI.createInputField({ label: 'Icon Content', defaultValue: '🚀' });
  
  const icColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const icBgStart = GDI.createInputField({ label: 'Gradient Top', type: 'color', defaultValue: '#3B82F6' });
  const icBgEnd = GDI.createInputField({ label: 'Gradient Bottom', type: 'color', defaultValue: '#1D4ED8' });
  icBgStart.input.style.height = '40px'; icBgStart.input.style.padding = '2px'; icBgStart.wrapper.style.flex = '1';
  icBgEnd.input.style.height = '40px'; icBgEnd.input.style.padding = '2px'; icBgEnd.wrapper.style.flex = '1';
  icColorRow.append(icBgStart.wrapper, icBgEnd.wrapper);

  const icRadius = GDI.createElement('div');
  icRadius.innerHTML = `<label style="display:block;font-size:12px;font-weight:bold;margin-bottom:6px;color:var(--gdi-text-secondary);">Border Radius</label><input type="range" min="0" max="50" value="22" style="width:100%; cursor:pointer;">`;
  
  formIcon.append(icStyle.wrapper, icType.wrapper, icEmoji.wrapper, icColorRow, icRadius);
  designForms['icon'] = formIcon;

  Object.values(designForms).forEach(form => creatorControls.appendChild(form));

  // --- DRAWING ENGINE ---
  let uploadedBgImage = null;

  fpUpload.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
              const img = new Image();
              img.onload = () => { uploadedBgImage = img; drawDesign(); };
              img.src = ev.target.result;
          };
          reader.readAsDataURL(file);
      }
  });

  function drawDesign() {
      const ctx = designCanvas.getContext('2d');
      
      // Clear previous canvas & shadows
      ctx.clearRect(0, 0, designCanvas.width, designCanvas.height);
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.globalAlpha = 1.0;

      if (currentDesignMode === 'featured') {
          designCanvas.width = 1200; designCanvas.height = 630;
          
          const theme = fpTheme.select.value;
          const accent = fpAccentColor.input.value;
          const baseColor = fpOverlayColor.input.value;
          const opacity = fpOpacity.querySelector('input').value / 100;
          
          let textBaseColor = '#FFFFFF';

          // 1. Backgrounds
          if (uploadedBgImage) {
              const scale = Math.max(1200 / uploadedBgImage.width, 630 / uploadedBgImage.height);
              const w = uploadedBgImage.width * scale;
              const h = uploadedBgImage.height * scale;
              ctx.drawImage(uploadedBgImage, (1200 - w) / 2, (630 - h) / 2, w, h);
              
              // Image Overlay
              ctx.globalAlpha = opacity;
              ctx.fillStyle = baseColor;
              ctx.fillRect(0, 0, 1200, 630);
              ctx.globalAlpha = 1.0;
          } else {
              // Themes
              ctx.fillStyle = baseColor;
              ctx.fillRect(0, 0, 1200, 630);

              if (theme === 'tech-grid') {
                  // Draw geometric dot grid
                  ctx.fillStyle = accent;
                  ctx.globalAlpha = 0.3;
                  for(let x = 0; x <= 1200; x += 40) {
                      for(let y = 0; y <= 630; y += 40) {
                          ctx.beginPath();
                          ctx.arc(x, y, 2, 0, Math.PI * 2);
                          ctx.fill();
                      }
                  }
                  // Draw glow orb
                  const grad = ctx.createRadialGradient(1000, 100, 0, 1000, 100, 500);
                  grad.addColorStop(0, accent);
                  grad.addColorStop(1, 'transparent');
                  ctx.fillStyle = grad;
                  ctx.globalAlpha = 0.15;
                  ctx.fillRect(0, 0, 1200, 630);
                  ctx.globalAlpha = 1.0;

              } else if (theme === 'vibrant') {
                  const grad = ctx.createLinearGradient(0, 0, 1200, 630);
                  grad.addColorStop(0, baseColor);
                  grad.addColorStop(1, accent);
                  ctx.fillStyle = grad;
                  ctx.fillRect(0, 0, 1200, 630);

              } else if (theme === 'clean') {
                  ctx.fillStyle = '#FFFFFF';
                  ctx.fillRect(0, 0, 1200, 630);
                  
                  // Top accent bar
                  ctx.fillStyle = accent;
                  ctx.fillRect(0, 0, 1200, 16);
                  textBaseColor = '#0F172A'; // Dark text for clean theme
              } else {
                  // Dark Glow (Default)
                  const grad = ctx.createRadialGradient(600, 0, 0, 600, 0, 1000);
                  grad.addColorStop(0, accent);
                  grad.addColorStop(1, baseColor);
                  ctx.fillStyle = grad;
                  ctx.globalAlpha = 0.3;
                  ctx.fillRect(0, 0, 1200, 630);
                  ctx.globalAlpha = 1.0;
              }
          }

          // 2. Elements
          const tag = fpTag.input.value.trim().toUpperCase();
          const title = fpTitle.textarea.value.trim();
          const author = fpDomain.input.value.trim();
          const metaInfo = fpMeta.input.value.trim();
          
          let currentY = 130;

          // Tag Badge
          if (tag) {
              ctx.font = 'bold 22px system-ui, sans-serif';
              const metrics = ctx.measureText(tag);
              
              if (theme !== 'clean' && !uploadedBgImage) {
                  ctx.shadowColor = accent;
                  ctx.shadowBlur = 15;
              }
              
              ctx.fillStyle = accent;
              ctx.beginPath();
              ctx.roundRect(100, currentY, metrics.width + 40, 46, 8);
              ctx.fill();

              ctx.shadowColor = 'transparent'; // Reset shadow
              ctx.fillStyle = '#FFFFFF';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(tag, 100 + (metrics.width + 40)/2, currentY + 23);
              
              currentY += 85;
          }

          // Title Text with Drop Shadow
          if (title) {
              ctx.fillStyle = textBaseColor;
              ctx.font = '900 84px system-ui, -apple-system, sans-serif';
              ctx.textAlign = 'left';
              ctx.textBaseline = 'top';
              
              if (theme !== 'clean' || uploadedBgImage) {
                  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
                  ctx.shadowBlur = 20;
                  ctx.shadowOffsetY = 10;
              }
              
              wrapTextCanvas(ctx, title, 100, currentY, 1000, 105);
              ctx.shadowColor = 'transparent'; // Reset
          }

          // Bottom Signature Area
          if (author || metaInfo) {
              const bottomY = 540;
              
              // Avatar Circle Placeholder
              ctx.beginPath();
              ctx.arc(125, bottomY - 5, 25, 0, Math.PI * 2);
              ctx.fillStyle = accent;
              ctx.fill();

              // Text
              ctx.fillStyle = textBaseColor;
              ctx.textAlign = 'left';
              
              if (author) {
                  ctx.font = 'bold 24px system-ui, sans-serif';
                  ctx.textBaseline = 'bottom';
                  ctx.fillText(author, 165, bottomY);
              }
              
              if (metaInfo) {
                  ctx.font = '500 18px system-ui, sans-serif';
                  ctx.textBaseline = 'top';
                  ctx.globalAlpha = 0.7;
                  ctx.fillText(metaInfo, 165, bottomY + 5);
                  ctx.globalAlpha = 1.0;
              }
          }

      } else if (currentDesignMode === 'logo') {
          designCanvas.width = 800; designCanvas.height = 250;
          
          ctx.fillStyle = lmBgCol.input.value;
          ctx.fillRect(0, 0, 800, 250);

          const iconText = lmEmoji.input.value.substring(0,2); // Keep short
          const brand = lmBrand.input.value;
          const tagline = lmTagline.input.value;
          const font = lmFont.select.value;
          const layout = lmLayout.select.value;
          
          const tColor = lmTextCol.input.value;
          const aColor = lmAccentCol.input.value;

          const isStacked = layout.includes('stacked');
          const isInitial = layout.includes('initial');

          if (isStacked) {
              // Stacked Layout
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              
              let yOffset = tagline ? 70 : 90;
              
              if (iconText) {
                  if (isInitial) {
                      ctx.fillStyle = aColor;
                      ctx.beginPath(); ctx.roundRect(360, yOffset - 40, 80, 80, 16); ctx.fill();
                      ctx.fillStyle = '#FFF'; ctx.font = 'bold 48px system-ui'; ctx.fillText(iconText, 400, yOffset + 4);
                  } else {
                      ctx.font = '72px Arial'; ctx.fillText(iconText, 400, yOffset);
                  }
                  yOffset += 75;
              }

              ctx.fillStyle = tColor;
              ctx.font = `bold 64px ${font}`;
              ctx.fillText(brand, 400, yOffset);

              if (tagline) {
                  ctx.globalAlpha = 0.6;
                  ctx.font = `italic 22px ${font}`;
                  ctx.fillText(tagline, 400, yOffset + 45);
                  ctx.globalAlpha = 1.0;
              }
          } else {
              // Horizontal Layout
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';

              let startX = 60;
              
              // Left alignment calculation for vertical centering
              let mainY = tagline ? 105 : 125;

              if (iconText) {
                  if (isInitial) {
                      ctx.fillStyle = aColor;
                      ctx.beginPath(); ctx.roundRect(startX, mainY - 45, 90, 90, 20); ctx.fill();
                      ctx.fillStyle = '#FFF'; ctx.font = 'bold 56px system-ui'; ctx.textAlign='center'; ctx.fillText(iconText, startX + 45, mainY + 4);
                  } else {
                      ctx.font = '90px Arial'; ctx.textAlign='center'; ctx.fillText(iconText, startX + 45, mainY + 5);
                  }
                  startX += 130;
              }

              ctx.textAlign = 'left';
              ctx.fillStyle = tColor;
              ctx.font = `bold 72px ${font}`;
              ctx.fillText(brand, startX, mainY);

              if (tagline) {
                  ctx.globalAlpha = 0.6;
                  ctx.font = `italic 24px ${font}`;
                  ctx.fillText(tagline, startX + 4, mainY + 60);
                  ctx.globalAlpha = 1.0;
              }
          }

      } else if (currentDesignMode === 'icon') {
          designCanvas.width = 512; designCanvas.height = 512;
          
          const startColor = icBgStart.input.value;
          const endColor = icBgEnd.input.value;
          const radius = (icRadius.querySelector('input').value / 100) * 256;
          const contentText = icEmoji.input.value.substring(0,3);
          const style = icStyle.select.value;
          const isText = icType.select.value === 'text';

          // Background Rect
          ctx.beginPath();
          ctx.roundRect(0, 0, 512, 512, radius);
          
          // Gradients
          const grad = ctx.createLinearGradient(0, 0, 512, 512);
          grad.addColorStop(0, startColor);
          grad.addColorStop(1, endColor);
          ctx.fillStyle = grad;
          ctx.fill();

          // 3D Glass Effects (Inner Shadows/Highlights)
          if (style === '3d-glass') {
              // Top inner highlight
              ctx.beginPath(); ctx.roundRect(0, 0, 512, 512, radius);
              ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 16; ctx.stroke();
              // Dark bottom vignette
              const vig = ctx.createLinearGradient(0, 256, 0, 512);
              vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,0.4)');
              ctx.fillStyle = vig; ctx.fill();
          }

          // Content
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          
          if (style !== 'flat') {
              ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
              ctx.shadowBlur = style === '3d-glass' ? 30 : 15;
              ctx.shadowOffsetY = style === '3d-glass' ? 15 : 8;
          }
          
          if (isText) {
              ctx.fillStyle = '#FFFFFF';
              ctx.font = 'bold 220px system-ui, sans-serif';
              ctx.fillText(contentText, 256, 275); 
          } else {
              ctx.font = '240px Arial';
              ctx.fillText(contentText, 256, 280); 
          }
      }
  }

  // Bind events to trigger redraw
  [fpTheme.select, fpTitle.textarea, fpTag.input, fpDomain.input, fpMeta.input, fpAccentColor.input, fpOverlayColor.input, fpOpacity.querySelector('input'),
   lmEmoji.input, lmBrand.input, lmTagline.input, lmLayout.select, lmFont.select, lmTextCol.input, lmAccentCol.input, lmBgCol.input,
   icEmoji.input, icType.select, icStyle.select, icBgStart.input, icBgEnd.input, icRadius.querySelector('input')].forEach(el => {
      el.addEventListener('input', drawDesign);
  });

  // Mode switching
  modes.forEach(mode => {
      const btn = GDI.createButton(mode.name, () => {
          currentDesignMode = mode.id;
          
          // Update buttons
          creatorToolbar.querySelectorAll('button').forEach(b => {
              b.style.background = 'var(--gdi-surface-tertiary)';
              b.style.color = 'var(--gdi-text-primary)';
          });
          btn.style.background = 'var(--gdi-primary)';
          btn.style.color = '#fff';

          // Update forms
          Object.values(designForms).forEach(f => f.style.display = 'none');
          designForms[mode.id].style.display = 'flex';

          drawDesign();
      }, { variant: 'secondary' });

      if (mode.id === 'featured') {
          btn.style.background = 'var(--gdi-primary)';
          btn.style.color = '#fff';
      }
      creatorToolbar.appendChild(btn);
  });

  // Initial draw
  setTimeout(drawDesign, 100);

  // ==================== IMAGE RESIZER TAB ====================
  const resizerPanel = tabPanels['resizer'];
  resizerPanel.style.display = 'none';
  resizerPanel.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
  resizerPanel.style.gap = '24px';

  // Upload Area
  const resizerUploadArea = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` }
  });
  resizerUploadArea.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 15px; color:${GDI.ThemeEngine.token('colors.textPrimary')}">📤 Upload Image</h3>`;
  
  const resizeDropZone = GDI.createElement('div', {
    styles: { border: `2px dashed ${GDI.ThemeEngine.token('colors.border')}`, borderRadius: GDI.DESIGN_TOKENS.radii.md, padding: '40px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s' },
    html: `<div style="font-size: 32px; margin-bottom: 12px;">📸</div><div style="color:${GDI.ThemeEngine.token('colors.textPrimary')}">Drag & drop image or click to upload</div><div style="font-size: 11px; color: ${GDI.ThemeEngine.token('colors.textMuted')}; margin-top: 8px;">Supports: JPG, PNG, WebP</div>`
  });
  
  const resizeFileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  const resizePreviewWrap = GDI.createElement('div', { styles: { marginTop: '20px', display: 'none', textAlign: 'center' } });
  const resizePreviewImg = GDI.createElement('img', { styles: { maxWidth: '100%', maxHeight: '300px', borderRadius: GDI.DESIGN_TOKENS.radii.md, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` } });
  resizePreviewWrap.appendChild(resizePreviewImg);
  
  resizerUploadArea.appendChild(resizeDropZone);
  resizerUploadArea.appendChild(resizeFileInput);
  resizerUploadArea.appendChild(resizePreviewWrap);

  // Controls Area
  const resizerControls = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` }
  });
  resizerControls.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 15px; color:${GDI.ThemeEngine.token('colors.textPrimary')}">📏 Resize Options</h3>`;
  
  const presetSelect = GDI.createSelect({
    label: 'Preset Sizes',
    options: [
      { value: 'custom', label: 'Custom Size' },
      { value: '150x150', label: 'Thumbnail (150x150)' },
      { value: '600x400', label: 'Medium (600x400)' },
      { value: '1200x800', label: 'Large (1200x800)' },
      { value: '1200x630', label: 'Social / Open Graph (1200x630)' },
      { value: '800x418', label: 'Twitter Card (800x418)' }
    ],
    defaultValue: 'custom'
  });

  const dimsRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const widthInput = GDI.createInputField({ label: 'Width (px)', type: 'number', placeholder: 'Auto' });
  const heightInput = GDI.createInputField({ label: 'Height (px)', type: 'number', placeholder: 'Auto' });
  widthInput.wrapper.style.flex = '1'; heightInput.wrapper.style.flex = '1';
  dimsRow.appendChild(widthInput.wrapper); dimsRow.appendChild(heightInput.wrapper);

  const aspectToggle = GDI.createToggle({ label: 'Maintain aspect ratio', checked: true });
  aspectToggle.wrapper.style.marginBottom = '16px';

  const qWrap = GDI.createElement('div', { styles: { marginBottom: '20px' } });
  qWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:600; color:${GDI.ThemeEngine.token('colors.textPrimary')}; margin-bottom:8px;">Quality: <span id="gdi-rz-qval">90%</span></label>`;
  const qSlider = GDI.createElement('input', { attrs: { type: 'range', min: '1', max: '100', value: '90' }, styles: { width: '100%', cursor: 'pointer' } });
  qSlider.addEventListener('input', () => qWrap.querySelector('#gdi-rz-qval').textContent = `${qSlider.value}%`);
  qWrap.appendChild(qSlider);

  const resizeBtn = GDI.createButton('Resize Image', null, { variant: 'primary', disabled: true });
  const dlResizedBtn = GDI.createButton('Download Resized Image', null, { variant: 'success' });
  dlResizedBtn.style.display = 'none';
  dlResizedBtn.style.marginTop = '10px';

  resizerControls.appendChild(presetSelect.wrapper);
  resizerControls.appendChild(dimsRow);
  resizerControls.appendChild(aspectToggle.wrapper);
  resizerControls.appendChild(qWrap);
  resizerControls.appendChild(resizeBtn);
  resizerControls.appendChild(dlResizedBtn);

  resizerPanel.appendChild(resizerUploadArea);
  resizerPanel.appendChild(resizerControls);

  // Resizer Logic
  let currentFile = null; let resizedBlob = null; let origW = 0; let origH = 0;
  
  resizeDropZone.addEventListener('click', () => resizeFileInput.click());
  resizeFileInput.addEventListener('change', (e) => { if(e.target.files[0]) loadResizeImg(e.target.files[0]); });
  
  function loadResizeImg(file) {
    currentFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        origW = img.width; origH = img.height;
        resizePreviewImg.src = e.target.result;
        resizePreviewWrap.style.display = 'block';
        widthInput.input.value = origW; heightInput.input.value = origH;
        resizeBtn.disabled = false;
        resizeBtn.style.opacity = '1';
        dlResizedBtn.style.display = 'none';
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  presetSelect.select.addEventListener('change', (e) => {
    const val = e.target.value;
    if(val !== 'custom') {
      const [w, h] = val.split('x');
      widthInput.input.value = w; heightInput.input.value = h;
    }
  });

  resizeBtn.addEventListener('click', () => {
    if(!currentFile) return;
    let tw = parseInt(widthInput.input.value) || origW;
    let th = parseInt(heightInput.input.value) || origH;

    if (aspectToggle.getValue()) {
      const ratio = origW / origH;
      if ((tw / th) > ratio) tw = Math.round(th * ratio);
      else th = Math.round(tw / ratio);
      widthInput.input.value = tw; heightInput.input.value = th;
    }

    const img = new Image();
    img.onload = () => {
      const canvas = GDI.createElement('canvas');
      canvas.width = tw; canvas.height = th;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, tw, th);
      canvas.toBlob((blob) => {
        resizedBlob = blob;
        dlResizedBtn.style.display = 'flex';
        GDI.showNotification(`Image resized to ${tw}x${th}`, 'success');
      }, currentFile.type, qSlider.value / 100);
    };
    img.src = resizePreviewImg.src;
  });

  dlResizedBtn.addEventListener('click', () => {
    if (resizedBlob) {
      const url = URL.createObjectURL(resizedBlob);
      const a = GDI.createElement('a');
      a.href = url; a.download = `resized_${currentFile.name}`;
      a.click(); URL.revokeObjectURL(url);
    }
  });

  // ==================== IMAGE CONVERTER TAB ====================
  const converterPanel = tabPanels['converter'];
  converterPanel.style.display = 'none';
  converterPanel.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
  converterPanel.style.gap = '24px';

  const convUploadArea = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` }
  });
  convUploadArea.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 15px; color:${GDI.ThemeEngine.token('colors.textPrimary')}">📤 Upload Image</h3>`;
  
  const convDropZone = GDI.createElement('div', {
    styles: { border: `2px dashed ${GDI.ThemeEngine.token('colors.border')}`, borderRadius: GDI.DESIGN_TOKENS.radii.md, padding: '40px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s' },
    html: `<div style="font-size: 32px; margin-bottom: 12px;">🔄</div><div style="color:${GDI.ThemeEngine.token('colors.textPrimary')}">Click to upload image for conversion</div>`
  });
  const convFileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  const convPreviewWrap = GDI.createElement('div', { styles: { marginTop: '20px', display: 'none', textAlign: 'center' } });
  const convPreviewImg = GDI.createElement('img', { styles: { maxWidth: '100%', maxHeight: '300px', borderRadius: GDI.DESIGN_TOKENS.radii.md, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` } });
  convPreviewWrap.appendChild(convPreviewImg);
  convUploadArea.appendChild(convDropZone); convUploadArea.appendChild(convFileInput); convUploadArea.appendChild(convPreviewWrap);

  const convControls = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` }
  });
  convControls.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 15px; color:${GDI.ThemeEngine.token('colors.textPrimary')}">🔄 Convert To</h3>`;

  const formatsGrid = GDI.createElement('div', { styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' } });
  const formats = ['JPEG', 'PNG', 'WEBP', 'BMP'];
  let selectedFormat = 'image/jpeg';
  const formatBtns = [];

  formats.forEach((fmt, i) => {
    const btn = GDI.createButton(fmt, () => {
      formatBtns.forEach(b => { b.style.background = GDI.ThemeEngine.token('colors.surfaceTertiary'); b.style.color = GDI.ThemeEngine.token('colors.textPrimary'); });
      btn.style.background = GDI.ThemeEngine.token('colors.primary'); btn.style.color = '#fff';
      selectedFormat = `image/${fmt.toLowerCase()}`;
    }, { variant: 'secondary' });
    if(i === 0) { btn.style.background = GDI.ThemeEngine.token('colors.primary'); btn.style.color = '#fff'; }
    formatBtns.push(btn);
    formatsGrid.appendChild(btn);
  });

  const cqWrap = GDI.createElement('div', { styles: { marginBottom: '20px' } });
  cqWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:600; color:${GDI.ThemeEngine.token('colors.textPrimary')}; margin-bottom:8px;">Quality: <span id="gdi-cv-qval">85%</span></label>`;
  const cqSlider = GDI.createElement('input', { attrs: { type: 'range', min: '1', max: '100', value: '85' }, styles: { width: '100%', cursor: 'pointer' } });
  cqSlider.addEventListener('input', () => cqWrap.querySelector('#gdi-cv-qval').textContent = `${cqSlider.value}%`);
  cqWrap.appendChild(cqSlider);

  const convertBtn = GDI.createButton('Convert Image', null, { variant: 'primary', disabled: true });
  const dlConvertedBtn = GDI.createButton('Download Converted Image', null, { variant: 'success' });
  dlConvertedBtn.style.display = 'none'; dlConvertedBtn.style.marginTop = '10px';

  convControls.appendChild(formatsGrid); convControls.appendChild(cqWrap);
  convControls.appendChild(convertBtn); convControls.appendChild(dlConvertedBtn);

  converterPanel.appendChild(convUploadArea); converterPanel.appendChild(convControls);

  // Converter Logic
  let convFile = null; let convertedBlob = null;
  convDropZone.addEventListener('click', () => convFileInput.click());
  convFileInput.addEventListener('change', (e) => {
    if(e.target.files[0]) {
      convFile = e.target.files[0];
      const r = new FileReader();
      r.onload = ev => {
        convPreviewImg.src = ev.target.result;
        convPreviewWrap.style.display = 'block';
        convertBtn.disabled = false; convertBtn.style.opacity = '1';
        dlConvertedBtn.style.display = 'none';
      };
      r.readAsDataURL(convFile);
    }
  });

  convertBtn.addEventListener('click', () => {
    if(!convFile) return;
    const img = new Image();
    img.onload = () => {
      const cvs = GDI.createElement('canvas');
      cvs.width = img.width; cvs.height = img.height;
      cvs.getContext('2d').drawImage(img, 0, 0);
      cvs.toBlob(blob => {
        convertedBlob = blob;
        dlConvertedBtn.style.display = 'flex';
        GDI.showNotification(`Converted to ${selectedFormat.split('/')[1].toUpperCase()}`, 'success');
      }, selectedFormat, cqSlider.value / 100);
    };
    img.src = convPreviewImg.src;
  });

  dlConvertedBtn.addEventListener('click', () => {
    if(convertedBlob) {
      const url = URL.createObjectURL(convertedBlob);
      const a = GDI.createElement('a');
      a.href = url; a.download = `converted.${selectedFormat.split('/')[1]}`;
      a.click(); URL.revokeObjectURL(url);
    }
  });

  // ==================== IMAGE OPTIMIZER TAB ====================
  const optPanel = tabPanels['optimizer'];
  optPanel.style.display = 'none';
  optPanel.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
  optPanel.style.gap = '24px';

  const optUploadArea = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` }
  });
  optUploadArea.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 15px; color:${GDI.ThemeEngine.token('colors.textPrimary')}">📤 Upload Image</h3>`;
  const optDropZone = GDI.createElement('div', {
    styles: { border: `2px dashed ${GDI.ThemeEngine.token('colors.border')}`, borderRadius: GDI.DESIGN_TOKENS.radii.md, padding: '40px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s' },
    html: `<div style="font-size: 32px; margin-bottom: 12px;">⚡</div><div style="color:${GDI.ThemeEngine.token('colors.textPrimary')}">Upload image for optimization</div>`
  });
  const optFileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  const optPreviewWrap = GDI.createElement('div', { styles: { marginTop: '20px', display: 'none', textAlign: 'center' } });
  const optPreviewImg = GDI.createElement('img', { styles: { maxWidth: '100%', maxHeight: '250px', borderRadius: GDI.DESIGN_TOKENS.radii.md, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` } });
  optPreviewWrap.appendChild(optPreviewImg);
  optUploadArea.appendChild(optDropZone); optUploadArea.appendChild(optFileInput); optUploadArea.appendChild(optPreviewWrap);

  const optControls = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}` }
  });
  
  const resultsBox = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surface'), padding: '16px', borderRadius: GDI.DESIGN_TOKENS.radii.md, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`, marginBottom: '16px', fontSize: '13px', color: GDI.ThemeEngine.token('colors.textPrimary') },
    html: `
      <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Original Size:</span><strong id="gdi-opt-orig">-</strong></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Optimized Size:</span><strong id="gdi-opt-new" style="color:${GDI.ThemeEngine.token('colors.success')}">-</strong></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Savings:</span><strong id="gdi-opt-save">-</strong></div>
    `
  });

  const oqWrap = GDI.createElement('div', { styles: { marginBottom: '16px' } });
  oqWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:600; color:${GDI.ThemeEngine.token('colors.textPrimary')}; margin-bottom:8px;">Compression Level: <span id="gdi-opt-qval">80%</span></label>`;
  const oqSlider = GDI.createElement('input', { attrs: { type: 'range', min: '1', max: '100', value: '80' }, styles: { width: '100%', cursor: 'pointer' } });
  oqSlider.addEventListener('input', () => oqWrap.querySelector('#gdi-opt-qval').textContent = `${oqSlider.value}%`);
  oqWrap.appendChild(oqSlider);

  const webpToggle = GDI.createToggle({ label: 'Convert to WebP (Best savings)', checked: true });
  webpToggle.wrapper.style.marginBottom = '20px';

  const optimizeBtn = GDI.createButton('Optimize Image', null, { variant: 'primary', disabled: true });
  const dlOptBtn = GDI.createButton('Download Optimized Image', null, { variant: 'success' });
  dlOptBtn.style.display = 'none'; dlOptBtn.style.marginTop = '10px';

  optControls.appendChild(resultsBox);
  optControls.appendChild(oqWrap);
  optControls.appendChild(webpToggle.wrapper);
  optControls.appendChild(optimizeBtn);
  optControls.appendChild(dlOptBtn);

  optPanel.appendChild(optUploadArea);
  optPanel.appendChild(optControls);

  // Optimizer Logic
  let optFile = null; let optimizedBlob = null;
  optDropZone.addEventListener('click', () => optFileInput.click());
  optFileInput.addEventListener('change', (e) => {
    if(e.target.files[0]) {
      optFile = e.target.files[0];
      resultsBox.querySelector('#gdi-opt-orig').textContent = GDI.formatFileSize(optFile.size);
      const r = new FileReader();
      r.onload = ev => {
        optPreviewImg.src = ev.target.result;
        optPreviewWrap.style.display = 'block';
        optimizeBtn.disabled = false; optimizeBtn.style.opacity = '1';
        dlOptBtn.style.display = 'none';
        resultsBox.querySelector('#gdi-opt-new').textContent = '-';
        resultsBox.querySelector('#gdi-opt-save').textContent = '-';
      };
      r.readAsDataURL(optFile);
    }
  });

  optimizeBtn.addEventListener('click', () => {
    if(!optFile) return;
    const img = new Image();
    img.onload = () => {
      const cvs = GDI.createElement('canvas');
      cvs.width = img.width; cvs.height = img.height;
      cvs.getContext('2d').drawImage(img, 0, 0);
      const mime = webpToggle.getValue() ? 'image/webp' : optFile.type;
      
      cvs.toBlob(blob => {
        optimizedBlob = blob;
        const saved = optFile.size - blob.size;
        const pct = ((saved / optFile.size) * 100).toFixed(1);
        resultsBox.querySelector('#gdi-opt-new').textContent = GDI.formatFileSize(blob.size);
        resultsBox.querySelector('#gdi-opt-save').textContent = `${pct}% (${GDI.formatFileSize(saved)})`;
        dlOptBtn.style.display = 'flex';
        optPreviewImg.src = URL.createObjectURL(blob); // show optimized result
        GDI.showNotification(`Saved ${pct}%!`, 'success');
      }, mime, oqSlider.value / 100);
    };
    img.src = optPreviewImg.src;
  });

  dlOptBtn.addEventListener('click', () => {
    if(optimizedBlob) {
      const url = URL.createObjectURL(optimizedBlob);
      const a = GDI.createElement('a');
      a.href = url; 
      const ext = webpToggle.getValue() ? 'webp' : optFile.name.split('.').pop();
      a.download = `optimized_${Date.now()}.${ext}`;
      a.click(); URL.revokeObjectURL(url);
    }
  });

  // ==================== FREE IMAGE SOURCES TAB ====================
  const sourcesPanel = tabPanels['sources'];
  sourcesPanel.style.display = 'none';
  
  const imageSources = [
    { name: 'Unsplash', url: 'https://unsplash.com', desc: 'High-quality free stock photos', cat: 'Stock Photos' },
    { name: 'Pexels', url: 'https://pexels.com', desc: 'Free stock photos & videos', cat: 'Stock Photos' },
    { name: 'Pixabay', url: 'https://pixabay.com', desc: 'Free images, illustrations, vectors', cat: 'All Types' },
    { name: 'Burst', url: 'https://burst.shopify.com', desc: 'Free stock photos for websites', cat: 'E-commerce' },
    { name: 'Freepik', url: 'https://freepik.com', desc: 'Free vectors & illustrations', cat: 'Vectors' },
    { name: 'Flaticon', url: 'https://flaticon.com', desc: 'Free icons for websites', cat: 'Icons' }
  ];

  const searchWrap = GDI.createInputField({ placeholder: '🔍 Search sources...', id: 'src-search' });
  sourcesPanel.appendChild(searchWrap.wrapper);

  const sourcesGrid = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }
  });

  function renderSources(filter = '') {
    sourcesGrid.innerHTML = '';
    imageSources.forEach(src => {
      if(filter && !src.name.toLowerCase().includes(filter.toLowerCase()) && !src.desc.toLowerCase().includes(filter.toLowerCase())) return;
      
      const card = GDI.createElement('div', {
        styles: {
          background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '16px',
          borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`,
          cursor: 'pointer', transition: `all ${GDI.DESIGN_TOKENS.transitions.fast}`
        },
        html: `
          <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
            <h4 style="margin:0; font-size:15px; color:${GDI.ThemeEngine.token('colors.primary')}">${src.name}</h4>
          </div>
          <p style="margin:0 0 12px; font-size:12px; color:${GDI.ThemeEngine.token('colors.textSecondary')}">${src.desc}</p>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="background:${GDI.ThemeEngine.token('colors.surfaceTertiary')}; padding:4px 8px; border-radius:4px; font-size:11px; color:${GDI.ThemeEngine.token('colors.textPrimary')}">${src.cat}</span>
            <span style="color:${GDI.ThemeEngine.token('colors.primary')}; font-size:12px; font-weight:bold;">Open ↗</span>
          </div>
        `
      });
      card.addEventListener('mouseenter', () => card.style.borderColor = GDI.ThemeEngine.token('colors.primary'));
      card.addEventListener('mouseleave', () => card.style.borderColor = GDI.ThemeEngine.token('colors.border'));
      card.addEventListener('click', () => window.open(src.url, '_blank'));
      sourcesGrid.appendChild(card);
    });
  }
  
  renderSources();
  searchWrap.input.addEventListener('input', (e) => renderSources(e.target.value));
  sourcesPanel.appendChild(sourcesGrid);

  // ==================== SEO ANALYZER TAB ====================
  const analyzerPanel = tabPanels['analyzer'];
  analyzerPanel.style.display = 'none';

  const analyzerContent = GDI.createElement('div', {
    styles: { background: GDI.ThemeEngine.token('colors.surfaceSecondary'), padding: '40px 20px', borderRadius: GDI.DESIGN_TOKENS.radii.lg, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`, textAlign: 'center' }
  });

  const runAnalysisBtn = GDI.createButton('Analyze Page Images', () => {
    const images = document.querySelectorAll('img');
    let noAlt = 0, emptyAlt = 0, lazy = 0, noDims = 0;
    const missingList = [];

    images.forEach(img => {
      const alt = img.getAttribute('alt');
      if (alt === null) { noAlt++; missingList.push(img.src || 'Unknown'); }
      else if (alt === '') emptyAlt++;
      if (img.loading === 'lazy') lazy++;
      if (!img.width || !img.height) noDims++;
    });

    analyzerContent.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; margin-bottom: 24px; text-align: left;">
        <div style="background:${GDI.ThemeEngine.token('colors.infoLight')}; padding:16px; border-radius:8px; border-left:4px solid ${GDI.ThemeEngine.token('colors.info')}">
          <div style="font-size:24px; font-weight:bold; color:${GDI.ThemeEngine.token('colors.info')}">${images.length}</div>
          <div style="font-size:12px; color:${GDI.ThemeEngine.token('colors.textSecondary')}">Total Images</div>
        </div>
        <div style="background:${GDI.ThemeEngine.token('colors.errorLight')}; padding:16px; border-radius:8px; border-left:4px solid ${GDI.ThemeEngine.token('colors.error')}">
          <div style="font-size:24px; font-weight:bold; color:${GDI.ThemeEngine.token('colors.error')}">${noAlt + emptyAlt}</div>
          <div style="font-size:12px; color:${GDI.ThemeEngine.token('colors.textSecondary')}">Missing/Empty Alt</div>
        </div>
        <div style="background:${GDI.ThemeEngine.token('colors.warningLight')}; padding:16px; border-radius:8px; border-left:4px solid ${GDI.ThemeEngine.token('colors.warning')}">
          <div style="font-size:24px; font-weight:bold; color:${GDI.ThemeEngine.token('colors.warning')}">${noDims}</div>
          <div style="font-size:12px; color:${GDI.ThemeEngine.token('colors.textSecondary')}">Missing Dimensions</div>
        </div>
      </div>
      <div style="text-align: left; background:${GDI.ThemeEngine.token('colors.surface')}; border:1px solid ${GDI.ThemeEngine.token('colors.border')}; padding:16px; border-radius:8px;">
        <strong style="color:${GDI.ThemeEngine.token('colors.textPrimary')}">📋 Recommendations:</strong>
        <ul style="margin: 12px 0 0; padding-left: 20px; font-size:13px; color:${GDI.ThemeEngine.token('colors.textSecondary')}; line-height:1.6;">
          ${(noAlt + emptyAlt) > 0 ? `<li style="color:${GDI.ThemeEngine.token('colors.error')}">⚠️ Add descriptive alt text to ${noAlt + emptyAlt} images.</li>` : '<li>✅ All images have alt text.</li>'}
          ${noDims > 0 ? `<li style="color:${GDI.ThemeEngine.token('colors.warning')}">⚠️ ${noDims} images missing width/height (causes layout shifts).</li>` : '<li>✅ All images have dimensions set.</li>'}
          ${lazy < images.length ? `<li>💡 Consider adding <code>loading="lazy"</code> to offscreen images.</li>` : '<li>✅ Good use of lazy loading!</li>'}
        </ul>
      </div>
    `;
  }, { variant: 'primary', fullWidth: false });
  
  runAnalysisBtn.style.margin = '0 auto';
  
  analyzerContent.innerHTML = `<div style="font-size:48px; margin-bottom:16px;">🔍</div><p style="color:${GDI.ThemeEngine.token('colors.textSecondary')}; margin-bottom:20px; font-size:14px;">Click below to check SEO metrics for all images currently loaded on this page.</p>`;
  analyzerContent.appendChild(runAnalysisBtn);
  analyzerPanel.appendChild(analyzerContent);

  // Use the native GDI Modal
  GDI.createModal('Advanced Image Toolkit', contentContainer, { 
    width: '95vw', 
    maxWidth: '1200px',
    icon: '🖼️',
    subtitle: 'Professional SEO Image Generator & Optimizer'
  });
}
// ==================== ENHANCED SITE STRUCTURE ====================

function visualizeSiteStructure() {
  var {  $, $$, cleanText: clean, escapeHtml, copyToClipboard: copy, showNotification: toast  } = GDI;

  // ============ DATA COLLECTION ENGINE ============
  const collectData = () => {
    const domain = window.location.hostname.replace(/^www\./, '');
    const currentPath = window.location.pathname;
    const fullUrl = window.location.href;
    const origin = window.location.origin;

    // Links analysis
    const links = $GDI.$$('a[href]');
    const internalLinks = [];
    const externalLinks = [];
    const linkMap = new Map();
    const brokenLinks = [];
    const nofollowLinks = [];
    const sponsoredLinks = [];
    const ugcLinks = [];
    const anchorTextMap = new Map();

    links.forEach(link => {
      try {
        const href = link.getAttribute('href') || '';
        if (!href || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:') || href === '#') return;

        const url = new URL(href, origin);
        const isInternal = url.hostname === window.location.hostname;
        const text = clean(link.textContent).substring(0, 120) || '[No Text]';
        const rel = (link.getAttribute('rel') || '').toLowerCase();
        const isNofollow = rel.includes('nofollow');
        const isSponsored = rel.includes('sponsored');
        const isUgc = rel.includes('ugc');
        const target = link.getAttribute('target') || '';
        const title = link.getAttribute('title') || '';

        const linkData = { url: href, text, isInternal, isNofollow, isSponsored, isUgc, target, title };

        if (isInternal) {
          const path = url.pathname + url.search;
          if (!linkMap.has(path)) {
            linkMap.set(path, { path, texts: [text], count: 1, fullUrls: [href] });
          } else {
            const existing = linkMap.get(path);
            existing.count++;
            existing.texts.push(text);
            existing.fullUrls.push(href);
          }
          internalLinks.push(linkData);

          if (!anchorTextMap.has(path)) anchorTextMap.set(path, new Set());
          anchorTextMap.get(path).add(text);
        } else {
          externalLinks.push(linkData);
        }

        if (isNofollow) nofollowLinks.push(linkData);
        if (isSponsored) sponsoredLinks.push(linkData);
        if (isUgc) ugcLinks.push(linkData);
      } catch (e) {
        brokenLinks.push({ url: link.href, error: e.message });
      }
    });

    // Headings with hierarchy validation
    const headings = [];
    const headingHierarchy = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0 };
    const hierarchyIssues = [];
    let lastLevel = 0;

    for (let i = 1; i <= 6; i++) {
      $GDI.$$(`h${i}`).forEach(h => {
        const text = clean(h.textContent).substring(0, 100);
        const id = h.id || '';
        headings.push({ level: i, text, id, element: h });
        headingHierarchy[`h${i}`]++;

        if (lastLevel > 0 && i > lastLevel + 1) {
          hierarchyIssues.push(`Skipped from H${lastLevel} to H${i}`);
        }
        lastLevel = i;
      });
    }

    // Breadcrumbs detection
    const breadcrumbs = [];
    const breadcrumbSelectors = [
      '[class*="breadcrumb"] a', '[aria-label*="breadcrumb"] a', '.breadcrumbs a',
      '[itemtype*="BreadcrumbList"] a', 'nav[aria-label*="breadcrumb"] a', '.breadcrumb-trail a',
      '[class*="breadcrumbs"] li', '[class*="breadcrumb"] li'
    ];
    breadcrumbSelectors.forEach(sel => {
      $GDI.$$(sel).forEach(b => {
        const text = clean(b.textContent);
        if (text && !breadcrumbs.includes(text)) breadcrumbs.push(text);
      });
    });

    // Navigation
    const navItems = [];
    const navSelectors = [
      'nav a', '.menu a', '.navigation a', '[role="navigation"] a',
      'header a', '.navbar a', '.main-menu a', '#menu a', '.nav a'
    ];
    navSelectors.forEach(sel => {
      $GDI.$$(sel).forEach(n => {
        const text = clean(n.textContent).substring(0, 50);
        const href = n.href;
        if (text && !navItems.find(item => item.text === text)) {
          navItems.push({ text, href });
        }
      });
    });

    // Schema
    const schemaData = [];
    $GDI.$$('script[type="application/ld+json"]').forEach(script => {
      try { schemaData.push(JSON.parse(script.textContent)); } catch (e) {}
    });

    // Meta tags
    const metaTags = {};
    $GDI.$$('meta').forEach(meta => {
      const name = meta.getAttribute('name') || meta.getAttribute('property') || meta.getAttribute('http-equiv');
      const content = meta.getAttribute('content');
      if (name && content) metaTags[name] = content;
    });

    // Images
    const images = [];
    const imagesWithoutAlt = [];
    const imagesWithoutDimensions = [];
    $GDI.$$('img').forEach(img => {
      const src = img.currentSrc || img.src || img.getAttribute('data-src') || '';
      const alt = img.alt || '';
      const width = img.naturalWidth || img.width || parseInt(img.getAttribute('width')) || '';
      const height = img.naturalHeight || img.height || parseInt(img.getAttribute('height')) || '';
      const lazy = img.getAttribute('loading') === 'lazy';
      const isDecorative = img.getAttribute('role') === 'presentation' || img.getAttribute('aria-hidden') === 'true';

      images.push({ src, alt, width, height, lazy, isDecorative });
      if (!alt && !isDecorative) imagesWithoutAlt.push(src);
      if ((!width || !height) && !isDecorative) imagesWithoutDimensions.push(src);
    });

    // Forms
    const forms = $GDI.$$('form').map(f => ({
      action: f.getAttribute('action') || '',
      method: f.getAttribute('method') || 'get',
      id: f.id || '',
      inputs: $GDI.$('input, textarea, select, button', f).length
    }));

    // Canonical & lang
    const canonical = GDI.$('link[rel="canonical"]')?.href || fullUrl;
    const htmlLang = document.documentElement.lang || 'Not specified';

    // Scripts & styles
    const scripts = $GDI.$$('script[src]').map(s => s.src);
    const stylesheets = $GDI.$$('link[rel="stylesheet"]').map(l => l.href);
    const inlineStyles = $GDI.$$('[style]').length;

    // DOM stats
    const domStats = {
      totalElements: $GDI.$$('*').length,
      maxDepth: 0,
      deepestPath: ''
    };

    const getDepth = (el, depth = 0) => {
      if (depth > domStats.maxDepth) {
        domStats.maxDepth = depth;
        const cls = typeof el.className === 'string' ? el.className : '';
        domStats.deepestPath = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (cls ? '.' + cls.split(' ').slice(0, 2).join('.') : '');
      }
      Array.from(el.children).forEach(c => getDepth(c, depth + 1));
    };
    getDepth(document.documentElement);

    // Page size
    const pageSizeKB = (document.documentElement.outerHTML.length / 1024).toFixed(2);
    const viewport = GDI.$('meta[name="viewport"]')?.getAttribute('content') || '';

    return {
      domain, currentPath, fullUrl, origin,
      internalLinks, externalLinks, linkMap, brokenLinks, nofollowLinks, sponsoredLinks, ugcLinks, anchorTextMap,
      headings, headingHierarchy, hierarchyIssues,
      breadcrumbs, navItems,
      schemaData, metaTags,
      images, imagesWithoutAlt, imagesWithoutDimensions,
      forms,
      canonical, htmlLang,
      scripts, stylesheets, inlineStyles,
      domStats, pageSizeKB,
      viewport, hasViewport: !!viewport, urlDepth: currentPath.split('/').filter(Boolean).length
    };
  };

  const data = collectData();

  // ============ SEO SCORING ============
  const calculateSEOScore = () => {
    let score = 100;
    const issues = [];
    const warnings = [];

    if (data.headingHierarchy.h1 === 0) { score -= 15; issues.push('Missing H1 tag'); }
    else if (data.headingHierarchy.h1 > 1) { score -= 10; warnings.push(`Multiple H1 tags (${data.headingHierarchy.h1})`); }

    const desc = data.metaTags.description || '';
    if (!desc) { score -= 10; issues.push('Missing meta description'); }
    else if (desc.length < 50) { score -= 5; warnings.push('Meta description too short (<50 chars)'); }
    else if (desc.length > 160) { score -= 3; warnings.push('Meta description too long (>160 chars)'); }

    if (!data.metaTags['og:title'] && !data.metaTags['twitter:title']) { score -= 5; warnings.push('Missing social title tags'); }

    if (data.imagesWithoutAlt.length > 0) {
      score -= Math.min(12, data.imagesWithoutAlt.length * 2);
      issues.push(`${data.imagesWithoutAlt.length} images missing alt text`);
    }

    if (data.canonical !== data.fullUrl) { score -= 5; warnings.push(`Canonical mismatch: ${data.canonical}`); }
    if (data.urlDepth > 4) { score -= 5; warnings.push(`URL depth too deep (${data.urlDepth} levels)`); }
    if (data.htmlLang === 'Not specified') { score -= 5; issues.push('Missing language declaration'); }
    if (!data.hasViewport) { score -= 5; issues.push('Missing viewport meta tag'); }
    if (data.internalLinks.length < 5) { score -= 5; warnings.push('Low internal link count'); }

    if (data.hierarchyIssues.length > 0) {
      score -= Math.min(8, data.hierarchyIssues.length * 2);
      warnings.push(...data.hierarchyIssues.slice(0, 3));
    }

    if (parseFloat(data.pageSizeKB) > 500) { score -= 5; warnings.push(`Large page size (${data.pageSizeKB} KB)`); }

    return { score: Math.max(0, score), issues, warnings };
  };

  const seo = calculateSEOScore();

  // ============ UI STATE ============
  let activeTab = 'overview';
  let expandedNodes = new Set();
  let viewMode = 'cards';

  const tColor = (path) => GDI.ThemeEngine.token(path);

  // ============ DOM TREE BUILDER ============
  const buildDomTree = (element, depth = 0, maxDepth = 3) => {
    if (depth > maxDepth) return null;
    const tag = element.tagName.toLowerCase();
    const id = element.id ? `#${element.id}` : '';
    const classes = element.className && typeof element.className === 'string' ? '.' + element.className.split(' ').slice(0, 2).join('.') : '';
    const children = Array.from(element.children).map(c => buildDomTree(c, depth + 1, maxDepth)).filter(Boolean);

    return { tag, id, classes, name: `${tag}${id}${classes}`, childCount: element.children.length, textLength: element.textContent?.length || 0, children: children.length > 0 ? children : null, depth };
  };

  const domTree = buildDomTree(document.body, 0, 2);

  // ============ RENDER ============
  const content = GDI.createElement('div');
  content.style.cssText = 'display:flex;flex-direction:column;height:80vh;overflow:hidden;';
  
  const render = () => {
    const uniqueInternal = [...data.linkMap.values()].sort((a, b) => b.count - a.count);
    const externalDomains = [...new Set(data.externalLinks.map(l => {
      try { return new URL(l.url).hostname; } catch { return ''; }
    }))].filter(Boolean);

    content.innerHTML = `
      <style>
        .ss-tab { padding:12px 20px; font-size:13px; font-weight:700; color:var(--gdi-text-secondary); background:transparent; border:none; border-bottom:2px solid transparent; cursor:pointer; transition:all .2s; }
        .ss-tab.active { color:var(--gdi-primary); border-bottom-color:var(--gdi-primary); }
        .ss-tab:hover:not(.active) { color:var(--gdi-text-primary); background:var(--gdi-surface-secondary); }
        .ss-card { background:var(--gdi-surface); border:1px solid var(--gdi-border); border-radius:16px; padding:20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
        .ss-h3 { margin:0 0 16px; font-size:15px; font-weight:800; color:var(--gdi-text-primary); display:flex; align-items:center; gap:8px; }
        .ss-item { padding:10px 12px; border-radius:8px; background:var(--gdi-surface-secondary); border:1px solid var(--gdi-border); }
        
        /* THE FIX: Replaced fake css variables with the real ones! */
        .ss-text-main { color: var(--gdi-text-primary); }
        .ss-text-sec { color: var(--gdi-text-secondary); }
        .ss-text-muted { color: var(--gdi-text-muted); }
      </style>

      <div style="padding:0 24px; border-bottom:1px solid var(--gdi-border); background:var(--gdi-surface); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; flex-shrink:0;">
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          <button data-tab="overview" class="ss-tab ${activeTab === 'overview' ? 'active' : ''}">📊 Overview</button>
          <button data-tab="structure" class="ss-tab ${activeTab === 'structure' ? 'active' : ''}">🏗️ Structure</button>
          <button data-tab="links" class="ss-tab ${activeTab === 'links' ? 'active' : ''}">🔗 Links</button>
          <button data-tab="seo" class="ss-tab ${activeTab === 'seo' ? 'active' : ''}">🎯 SEO</button>
          <button data-tab="technical" class="ss-tab ${activeTab === 'technical' ? 'active' : ''}">⚙️ Technical</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center; padding: 8px 0;">
          ${activeTab === 'structure' ? `
            <div style="display:flex;gap:4px;background:var(--gdi-surface-secondary);padding:4px;border-radius:8px;">
              <button data-view="cards" class="ss-view-btn ${viewMode === 'cards' ? 'active' : ''}" style="padding:6px 12px;border:none;border-radius:6px;background:${viewMode === 'cards' ? 'var(--gdi-surface)' : 'transparent'};color:${viewMode === 'cards' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font-size:12px;font-weight:700;cursor:pointer;">Cards</button>
              <button data-view="tree" class="ss-view-btn ${viewMode === 'tree' ? 'active' : ''}" style="padding:6px 12px;border:none;border-radius:6px;background:${viewMode === 'tree' ? 'var(--gdi-surface)' : 'transparent'};color:${viewMode === 'tree' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font-size:12px;font-weight:700;cursor:pointer;">Tree</button>
              <button data-view="graph" class="ss-view-btn ${viewMode === 'graph' ? 'active' : ''}" style="padding:6px 12px;border:none;border-radius:6px;background:${viewMode === 'graph' ? 'var(--gdi-surface)' : 'transparent'};color:${viewMode === 'graph' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font-size:12px;font-weight:700;cursor:pointer;">Graph</button>
            </div>
          ` : ''}
          <button id="ss-export" style="padding:8px 14px; font-size:12px; font-weight:bold; border-radius:8px; border:none; background:var(--gdi-primary); color:#fff; cursor:pointer;">📤 Export</button>
        </div>
      </div>

      <div class="gdi-scrollbar" style="flex:1;overflow-y:auto;padding:24px;background:var(--gdi-surface-secondary);">
        ${activeTab === 'overview' ? renderOverview(uniqueInternal, externalDomains) : ''}
        ${activeTab === 'structure' ? renderStructure() : ''}
        ${activeTab === 'links' ? renderLinks(uniqueInternal, externalDomains) : ''}
        ${activeTab === 'seo' ? renderSEO() : ''}
        ${activeTab === 'technical' ? renderTechnical() : ''}
      </div>
    `;

    bindEvents();
  };

  const renderOverview = (uniqueInternal, externalDomains) => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:24px;">
        <div class="ss-card">
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px;">
            <div style="font-size:11px;font-weight:800;color:var(--gdi-text-secondary);text-transform:uppercase;letter-spacing:.5px;">SEO Score</div>
            <div style="padding:4px 10px;border-radius:20px;background:${seo.score >= 80 ? tColor('colors.successLight') : seo.score >= 60 ? tColor('colors.warningLight') : tColor('colors.errorLight')};color:${seo.score >= 80 ? tColor('colors.success') : seo.score >= 60 ? tColor('colors.warning') : tColor('colors.error')};font-size:11px;font-weight:700;">${seo.score >= 80 ? 'Good' : seo.score >= 60 ? 'Fair' : 'Poor'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="font-size:36px;font-weight:800;color:${seo.score >= 80 ? tColor('colors.success') : seo.score >= 60 ? tColor('colors.warning') : tColor('colors.error')};">${seo.score}</div>
            <div style="flex:1;">
              <div style="font-size:13px;color:var(--gdi-text-sec);line-height:1.5;">
                ${seo.issues.length ? `<div style="color:${tColor('colors.error')};margin-bottom:4px;">${seo.issues.length} critical issues</div>` : ''}
                ${seo.warnings.length ? `<div style="color:${tColor('colors.warning')};">${seo.warnings.length} warnings</div>` : ''}
                ${!seo.issues.length && !seo.warnings.length ? `<div style="color:${tColor('colors.success')};">✅ All checks passed</div>` : ''}
              </div>
            </div>
          </div>
        </div>

        <div class="ss-card">
          <div style="font-size:11px;font-weight:800;color:var(--gdi-text-sec);text-transform:uppercase;letter-spacing:.5px;margin-bottom:12px;">Link Profile</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-primary);">${data.internalLinks.length}</div>
              <div style="font-size:12px;color:var(--gdi-text-muted);">Internal</div>
            </div>
            <div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-primary);">${data.externalLinks.length}</div>
              <div style="font-size:12px;color:var(--gdi-text-muted);">External</div>
            </div>
          </div>
        </div>

        <div class="ss-card">
          <div style="font-size:11px;font-weight:800;color:var(--gdi-text-sec);text-transform:uppercase;letter-spacing:.5px;margin-bottom:12px;">Content Structure</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13px;color:var(--gdi-text-sec);">Total Headings</span>
              <span style="font-size:13px;font-weight:700;color:var(--gdi-text-main);">${data.headings.length}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13px;color:var(--gdi-text-sec);">Images</span>
              <span style="font-size:13px;font-weight:700;color:var(--gdi-text-main);">${data.images.length}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13px;color:var(--gdi-text-sec);">Forms</span>
              <span style="font-size:13px;font-weight:700;color:var(--gdi-text-main);">${data.forms.length}</span>
            </div>
          </div>
        </div>
      </div>

      ${seo.issues.length > 0 ? `
        <div class="ss-card" style="margin-bottom:24px;">
          <h3 class="ss-h3">🚨 Critical Issues</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${seo.issues.map(issue => `
              <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:${tColor('colors.errorLight')};border:1px solid ${tColor('colors.error')};">
                <div style="font-weight:700;color:${tColor('colors.error')};font-size:13px;">${GDI.escapeHtml(issue)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ss-card">
        <h3 class="ss-h3">🔗 Most Linked Internal Pages</h3>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${uniqueInternal.slice(0, 8).map((item, i) => `
            <div class="ss-item" style="display:flex;align-items:center;gap:12px;">
              <span style="width:28px;height:28px;border-radius:50%;background:var(--gdi-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;">${i + 1}</span>
              <div style="flex:1;min-width:0;">
                <div style="font-family:monospace;font-size:12px;color:var(--gdi-text-main);word-break:break-all;">${GDI.escapeHtml(item.path)}</div>
                <div style="font-size:11px;color:var(--gdi-text-muted);margin-top:2px;">${[...new Set(item.texts)].slice(0, 2).join(' • ')}</div>
              </div>
              <span style="padding:4px 12px;border-radius:20px;background:${tColor('colors.infoLight')};color:${tColor('colors.info')};font-size:12px;font-weight:700;flex-shrink:0;">${item.count} links</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const renderStructure = () => {
    if (viewMode === 'tree') return renderTreeView();
    if (viewMode === 'graph') return renderGraphView();
    return renderCardsView();
  };

  const renderCardsView = () => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">📑 Heading Hierarchy</h3>
          <div class="gdi-scrollbar" style="display:flex;flex-direction:column;gap:6px;max-height:400px;overflow-y:auto;">
            ${data.headings.map(h => `
              <div class="ss-item" style="margin-left:${(h.level - 1) * 16}px; border-left:3px solid var(--gdi-primary);">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="font-size:11px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;">H${h.level}</span>
                  <span style="font-size:13px;color:var(--gdi-text-main);font-weight:600;">${GDI.escapeHtml(h.text)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🧭 Navigation Items</h3>
          <div class="gdi-scrollbar" style="display:flex;flex-wrap:wrap;gap:6px;max-height:300px;overflow-y:auto;">
            ${data.navItems.slice(0, 40).map(item => `
              <span style="padding:6px 12px;border-radius:8px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);font-size:12px;color:var(--gdi-text-sec);font-weight:500;">${GDI.escapeHtml(item.text)}</span>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🌳 DOM Snapshot</h3>
          <div class="gdi-scrollbar" style="font-family:monospace;font-size:12px;color:var(--gdi-text-sec);line-height:1.6;background:var(--gdi-surface-secondary);padding:16px;border-radius:10px;overflow-x:auto;">
            ${renderDomNode(domTree, 0)}
          </div>
        </div>
      </div>
    `;
  };

  const renderDomNode = (node, depth) => {
    if (!node) return '';
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.name) || depth < 1;

    return `
      <div style="margin-left:${depth * 12}px;">
        <div style="display:flex;align-items:center;gap:4px;cursor:pointer;padding:2px 0;" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'block':'none';">
          ${hasChildren ? `<span>${isExpanded ? '▼' : '▶'}</span>` : '<span style="width:14px;"></span>'}
          <span style="color:var(--gdi-primary);font-weight:700;">${node.tag}</span>
          ${node.id ? `<span style="color:${tColor('colors.success')};">${node.id}</span>` : ''}
          ${node.classes ? `<span style="color:${tColor('colors.warning')};">${node.classes}</span>` : ''}
        </div>
        ${hasChildren ? `
          <div style="${isExpanded ? '' : 'display:none;'}">
            ${node.children.map(c => renderDomNode(c, depth + 1)).join('')}
          </div>
        ` : ''}
      </div>
    `;
  };

  const renderTreeView = () => {
    const buildTree = (node, prefix = '', isLast = true) => {
      if (!node) return '';
      const connector = prefix + (isLast ? '└── ' : '├── ');
      const childPrefix = prefix + (isLast ? '    ' : '│   ');
      let result = `<div style="font-family:monospace;font-size:12px;color:var(--gdi-text-sec);padding:2px 0;white-space:nowrap;">${connector}<span style="color:var(--gdi-primary);font-weight:700;">${node.tag}</span>${node.id || ''}${node.classes || ''}</div>`;
      if (node.children) node.children.forEach((child, i) => { result += buildTree(child, childPrefix, i === node.children.length - 1); });
      return result;
    };

    return `
      <div class="ss-card gdi-scrollbar" style="overflow-x:auto;">
        <h3 class="ss-h3">🌳 DOM Tree View</h3>
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:12px;">
          ${buildTree(domTree)}
        </div>
      </div>
    `;
  };

  const renderGraphView = () => {
    const nodes = [{ id: 'root', label: data.currentPath || '/', type: 'root', x: 400, y: 50 }];
    const edges = [];
    const uniqueInternal = [...data.linkMap.values()].slice(0, 15);
    
    uniqueInternal.forEach((item, i) => {
      const angle = (i / uniqueInternal.length) * Math.PI * 2 - Math.PI / 2;
      nodes.push({ id: `node-${i}`, label: item.path.length > 25 ? item.path.substring(0, 22) + '...' : item.path, count: item.count, x: 400 + Math.cos(angle) * 200, y: 250 + Math.sin(angle) * 120 });
      edges.push({ from: 'root', to: `node-${i}`, weight: item.count });
    });

    const maxCount = Math.max(...edges.map(e => e.weight), 1);

    return `
      <div class="ss-card">
        <h3 class="ss-h3">🕸️ Link Graph Visualization</h3>
        <div style="position:relative;width:100%;height:500px;background:var(--gdi-surface-secondary);border-radius:12px;overflow:hidden;">
          <svg width="100%" height="100%" viewBox="0 0 800 400" style="position:absolute;top:0;left:0;">
            ${edges.map(e => {
              const fNode = nodes.find(n => n.id === e.from);
              const tNode = nodes.find(n => n.id === e.to);
              return `<line x1="${fNode.x}" y1="${fNode.y}" x2="${tNode.x}" y2="${tNode.y}" stroke="var(--gdi-border)" stroke-width="${1 + (e.weight / maxCount) * 3}" opacity="0.6"/>`;
            }).join('')}
            ${nodes.map(n => `
              <g transform="translate(${n.x},${n.y})">
                <circle r="${n.type === 'root' ? 30 : 20 + (n.count || 0) * 2}" fill="var(--gdi-primary)" opacity="0.9"/>
                <text y="4" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${n.type === 'root' ? '🏠' : n.count || ''}</text>
              </g>
            `).join('')}
          </svg>
          ${nodes.map(n => `
            <div style="position:absolute;left:${(n.x / 800) * 100}%;top:${(n.y / 400) * 100}%;transform:translate(-50%,${n.type === 'root' ? '-120%' : '120%'});text-align:center;pointer-events:none;">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-text-primary);background:var(--gdi-surface);padding:4px 8px;border-radius:6px;border:1px solid var(--gdi-border);">
                ${GDI.escapeHtml(n.label)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const renderLinks = (uniqueInternal, externalDomains) => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">🔗 Internal Links (${data.internalLinks.length})</h3>
          <div class="gdi-scrollbar" style="max-height:400px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${uniqueInternal.slice(0, 20).map(item => `
              <div class="ss-item">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                  <span style="font-family:monospace;font-size:12px;color:var(--gdi-text-main);word-break:break-all;">${GDI.escapeHtml(item.path)}</span>
                  <span style="background:${tColor('colors.infoLight')};color:${tColor('colors.info')};font-size:11px;padding:2px 8px;border-radius:12px;font-weight:bold;">${item.count}×</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🌐 External Domains (${externalDomains.length})</h3>
          <div class="gdi-scrollbar" style="max-height:400px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${externalDomains.slice(0, 25).map(domain => `
              <div class="ss-item" style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:13px;color:var(--gdi-text-main);font-weight:600;">${GDI.escapeHtml(domain)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  };

  const renderSEO = () => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">📝 Meta Tags</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${Object.entries(data.metaTags).slice(0, 10).map(([name, content]) => `
              <div class="ss-item">
                <div style="font-size:11px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;margin-bottom:2px;">${GDI.escapeHtml(name)}</div>
                <div style="font-size:12px;color:var(--gdi-text-main);word-break:break-all;">${GDI.escapeHtml(content)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🖼️ Image SEO</h3>
          <div style="display:flex;gap:10px;">
            <div class="ss-item" style="flex:1;text-align:center;">
              <div style="font-size:24px;font-weight:800;color:var(--gdi-text-main);">${data.images.length}</div>
              <div style="font-size:11px;color:var(--gdi-text-muted);">Total Images</div>
            </div>
            <div class="ss-item" style="flex:1;text-align:center;background:${data.imagesWithoutAlt.length ? tColor('colors.errorLight') : tColor('colors.successLight')}">
              <div style="font-size:24px;font-weight:800;color:${data.imagesWithoutAlt.length ? tColor('colors.error') : tColor('colors.success')};">${data.imagesWithoutAlt.length}</div>
              <div style="font-size:11px;color:var(--gdi-text-muted);">Missing Alt</div>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const renderTechnical = () => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">📄 Page Information</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">
              <span class="ss-text-sec" style="font-size:13px;">Canonical URL</span>
              <span class="ss-text-main" style="font-size:12px;font-weight:600;">${GDI.escapeHtml(data.canonical)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">
              <span class="ss-text-sec" style="font-size:13px;">Page Size</span>
              <span class="ss-text-main" style="font-size:13px;font-weight:600;">${data.pageSizeKB} KB</span>
            </div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">
              <span class="ss-text-sec" style="font-size:13px;">DOM Elements</span>
              <span class="ss-text-main" style="font-size:13px;font-weight:600;">${data.domStats.totalElements.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const bindEvents = () => {
    $GDI.$$('.ss-tab', content).forEach(t => {
      t.addEventListener('click', () => { activeTab = t.dataset.tab; render(); });
    });
    $GDI.$$('.ss-view-btn', content).forEach(b => {
      b.addEventListener('click', () => { viewMode = b.dataset.view; render(); });
    });

    GDI.$('#ss-export', content)?.addEventListener('click', () => {
      const summary = `Site Structure Report — ${data.domain}\nSEO Score: ${seo.score}/100\nInternal Links: ${data.internalLinks.length}\nExternal Links: ${data.externalLinks.length}\nImages: ${data.images.length} (${data.imagesWithoutAlt.length} missing alt)\nPage Size: ${data.pageSizeKB} KB`;
      copy(summary).then(() => toast('Report copied to clipboard!', 'success'));
    });
  };

  // ============ INIT ============
  render();
  GDI.createModal('Site Structure Visualizer', content, { 
    width: '95vw', maxWidth: '1200px', icon: '🏗️', subtitle: 'Interactive site architecture analysis' 
  });
}

// ==================== GOOGLE MAPS SCRAPER ====================
function scrapeGoogleMaps() {
  // ============ UTILITIES ============
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = GDI.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;left:-9999px;';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); document.body.removeChild(ta);
      return ok;
    }
  };

  const toast = (msg, type = 'success') => {
    const palette = {
      success: { bg: 'var(--gdi-success)', icon: '✓' },
      error: { bg: 'var(--gdi-error)', icon: '✕' },
      info: { bg: 'var(--gdi-primary)', icon: 'ℹ' },
      warning: { bg: 'var(--gdi-warning)', icon: '!' }
    };
    const t = palette[type] || palette.info;
    const el = GDI.createElement('div');
    el.style.cssText = `
      position:fixed !important;bottom:24px !important;right:24px !important;z-index:2147483647 !important;
      background:${t.bg} !important;color:#fff !important;padding:14px 20px !important;border-radius:14px !important;
      font:600 14px/1.4 system-ui,sans-serif !important;box-shadow:0 20px 40px rgba(0,0,0,.25),0 0 0 1px rgba(255,255,255,.1) inset !important;
      display:flex !important;align-items:center !important;gap:10px !important;max-width:380px !important;pointer-events:none !important;
      animation:gmsToastIn .4s cubic-bezier(.16,1,.3,1) forwards !important;opacity:1 !important;
    `;
    el.innerHTML = `<span style="display:flex;align-items:center;justify-content:center;width:24px;height:24px;background:rgba(255,255,255,.2);border-radius:50%;font-size:13px;">${t.icon}</span><span>${msg}</span>`;
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'gmsToastOut .3s ease forwards !important';
      setTimeout(() => el.remove(), 300);
    }, 3000);
  };

  // ============ MODAL SYSTEM ============
  let overlay, modal, isMinimized = false;

  const buildModal = () => {
    overlay = GDI.createElement('div');
    overlay.id = 'gms-overlay';
    overlay.style.cssText = `
      position:fixed !important;inset:0 !important;z-index:2147483646 !important;
      background:var(--gdi-overlay) !important;backdrop-filter:blur(12px) !important;
      display:flex !important;align-items:center !important;justify-content:center !important;
      padding:16px !important;box-sizing:border-box !important;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif !important;
      animation:gmsFadeIn .25s ease !important; opacity: 1 !important;
    `;

    modal = GDI.createElement('div');
    modal.id = 'gms-modal';
    modal.style.cssText = `
      background:var(--gdi-surface) !important;border-radius:20px !important;width:100% !important;max-width:1000px !important;
      max-height:92vh !important;display:flex !important;flex-direction:column !important;
      box-shadow:0 25px 80px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.1) inset !important;
      animation:gmsModalUp .35s cubic-bezier(.16,1,.3,1) !important;
      overflow:hidden !important;position:relative !important;
      color: var(--gdi-text-primary) !important; opacity: 1 !important;
    `;

    overlay.appendChild(modal);
    overlay.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(overlay);

    overlay.addEventListener('click', (e) => { if (e.target === overlay && !isMinimized) destroy(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') isMinimized ? restore() : destroy();
      if (e.ctrlKey && e.key === 'e') { e.preventDefault(); GDI.$('#gms-btn-auto')?.click(); }
      if (e.ctrlKey && e.key === 's') { e.preventDefault(); GDI.$('#gms-btn-stop')?.click(); }
      if (e.ctrlKey && e.key === 'm') { e.preventDefault(); toggleMinimize(); }
    });
  };

  const destroy = () => { stopAll(); overlay?.remove(); };
  const toggleMinimize = () => isMinimized ? restore() : minimize();

  const minimize = () => {
    isMinimized = true;
    modal.style.display = 'none';
    overlay.style.background = 'transparent';
    overlay.style.backdropFilter = 'none';
    overlay.style.pointerEvents = 'none';

    const pill = GDI.createElement('div');
    pill.id = 'gms-pill';
    pill.style.cssText = `
      position:fixed !important;bottom:20px !important;right:20px !important;z-index:2147483647 !important;
      background:var(--gdi-surface-secondary) !important;color:var(--gdi-text-primary) !important;
      padding:10px 18px !important;border-radius:50px !important;
      font:700 13px system-ui,sans-serif !important;box-shadow:0 10px 30px rgba(0,0,0,.3) !important;
      display:flex !important;align-items:center !important;gap:10px !important;cursor:pointer !important;pointer-events:auto !important;
      animation:gmsPillIn .3s ease !important;border:1px solid var(--gdi-border) !important;opacity:1 !important;
    `;
    pill.innerHTML = `
      <span style="font-size:16px;">🗺️</span>
      <span id="gms-pill-count" style="color:var(--gdi-primary);">${scraped.length}</span>
      <span style="width:1px;height:16px;background:var(--gdi-border);"></span>
      <span style="font-size:11px;opacity:.8;color:var(--gdi-text-muted);">Ctrl+M</span>
    `;
    pill.onclick = restore;
    pill.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(pill);
    toast('Minimized — Ctrl+M to restore', 'info');
  };

  const restore = () => {
    isMinimized = false;
    GDI.ShadowRoot.querySelector('#gms-pill')?.remove();
    modal.style.display = 'flex';
    overlay.style.background = 'var(--gdi-overlay)';
    overlay.style.backdropFilter = 'blur(12px)';
    overlay.style.pointerEvents = 'auto';
    render();
  };

  // ============ STATE ============
  const isGM = window.location.hostname.includes('google.') &&
    (window.location.pathname.includes('/maps') || window.location.search.includes('maps'));
  let scraped = [];
  let isManual = false;
  let manualHandler = null;
  let scrollInterval = null;
  let mutObs = null;
  let isScrolling = false;
  let activeTab = 'extract'; // 'extract' | 'results'

  // ============ EXTRACTION ENGINE ============
  const findScrollContainer = () => {
    const sels = [
      'div[role="feed"]',
      'div[role="main"] div[style*="overflow-y: auto"]',
      'div[role="main"] div[style*="overflow: auto"]',
      'div[class*="m6QErb"][style*="overflow"]',
      'div[role="main"]',
    ];
    for (const s of sels) {
      const el = $GDI.$(s);
      if (el) {
        const st = window.getComputedStyle(el);
        if (st.overflowY === 'auto' || st.overflowY === 'scroll' || el.scrollHeight > el.clientHeight + 10) return el;
      }
    }
    const cands = $GDI.$$('div').filter(d => {
      const st = window.getComputedStyle(d);
      return (st.overflowY === 'auto' || st.overflowY === 'scroll') && d.scrollHeight > 500 && d.getBoundingClientRect().left < 100;
    });
    return cands.sort((a, b) => b.scrollHeight - a.scrollHeight)[0] || null;
  };

  const findFeed = () => $GDI.$('div[role="feed"]') || $GDI.$('div[role="main"]');

  const extractCoords = (url) => {
    if (!url) return null;
    const m1 = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (m1) return { lat: m1[1], lng: m1[2] };
    const m2 = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    if (m2) return { lat: m2[1], lng: m2[2] };
    return null;
  };

  const extractBiz = (container) => {
    try {
      if (!container || container.nodeType !== 1) return null;
      const fullText = container.textContent || '';
      const link = container.querySelector('a[href*="/maps/place/"]') || container.closest('a[href*="/maps/place/"]');
      
      if (!link) return null; // A business must have a place link

      let name = link.getAttribute('aria-label') || '';
      if (!name) {
          const nameEls = [
            container.querySelector('div.fontHeadlineSmall'),
            container.querySelector('div.qBF1Pd'),
            container.querySelector('div.NrDZNb'),
            container.querySelector('span[class*="headline"]'),
            container.querySelector('div[role="heading"]'),
            container.querySelector('h3'), container.querySelector('h2'), container.querySelector('h1'),
          ];
          for (const el of nameEls) { if (el) { name = clean(el.textContent); if (name.length > 1) break; } }
      }
      name = clean(name);
      name = name.replace(/\s*\d+(\.\d+)?\s*stars?\s*$/i, '').replace(/\s*[·•]\s*$/g, '').trim();
      if (!name || name.length < 2 || /^\d+\.?\d*$/.test(name)) return null;

      let rating = '', reviews = '';
      const rImg = container.querySelector('[role="img"][aria-label*="star"], span[aria-label*="star"]');
      if (rImg) {
        const l = rImg.getAttribute('aria-label') || '';
        const m = l.match(/([\d.]+)\s*stars?/i); if (m) rating = m[1];
        const rm = l.match(/\(([\d,]+)\)/); if (rm) reviews = rm[1];
      }
      if (!rating) { const m = fullText.match(/(\d+\.\d+)\s*⭐/); if (m) rating = m[1]; }
      if (!reviews) { const m = fullText.match(/\(([\d,]+)\s*review/i) || fullText.match(/([\d,]+)\s*review/i); if (m) reviews = m[1]; }

      let category = '';
      const parts = fullText.split(/[·•]/).map(clean).filter(Boolean);
      if (parts.length >= 2) { const c = parts[1]; if (c.length < 60 && !c.match(/^\d/) && !c.includes('$') && c !== name) category = c; }

      let address = '';
      const am = fullText.match(/(\d+[^,]{5,}(street|st|avenue|ave|road|rd|blvd|drive|dr|lane|ln|way|plaza|center|pl|court|ct)\b[^·•]{0,80})/i);
      if (am) address = clean(am[0]);
      if (!address) {
        for (const sp of $GDI.$$('span', container)) {
          const t = clean(sp.textContent);
          if (t.length > 8 && t.match(/\d/) && !t.match(/stars?|review|open|closed/i) && t !== name && t !== category) { address = t; break; }
        }
      }

      let phone = '';
      const pm = fullText.match(/(\+?[\d\s\-\(\)]{10,})/);
      if (pm) { const p = pm[1].replace(/\s+/g, ' ').trim(); if (p.length >= 10 && p.match(/\d{3}/)) phone = p; }

      let website = '';
      const wl = container.querySelector('a[href^="http"]:not([href*="google.com/maps"])');
      if (wl) website = wl.href;

      let priceLevel = '';
      const prm = fullText.match(/([€£$¥₹]{1,4})/);
      if (prm) priceLevel = prm[1];

      let status = '';
      const sm = fullText.match(/(Open\s*24\s*hours|Open\s*now|Closed|Closes?\s+(?:soon|at|in)|Opens?\s+(?:soon|at|in|tomorrow|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday))/i);
      if (sm) status = sm[0];

      let mapsUrl = '', coords = null;
      if (link) { const raw = link.getAttribute('href') || link.href; mapsUrl = raw.startsWith('http') ? raw : 'https://www.google.com' + raw; coords = extractCoords(mapsUrl); }

      let image = '';
      const img = container.querySelector('img[src*="googleusercontent"], img[src*="gstatic"], img[src*="maps.gstatic"]');
      if (img) image = img.src;

      let placeId = '';
      if (mapsUrl) { const pm = mapsUrl.match(/place\/([^/@]+)/); if (pm) placeId = decodeURIComponent(pm[1]); }

      return {
        name, rating, reviews, category, address, phone, website,
        priceLevel, status, mapsUrl, image, placeId,
        lat: coords?.lat || '', lng: coords?.lng || '',
        _key: `${name.toLowerCase().trim()}|${(address || '').toLowerCase().trim()}`
      };
    } catch (e) { return null; }
  };

  const extractAll = () => {
    const results = []; const seen = new Set();
    const add = (b) => { if (!b?.name) return; if (seen.has(b._key)) return; seen.add(b._key); results.push(b); };
    $GDI.$$('div[role="article"]').forEach(el => add(extractBiz(el)));
    const feed = findFeed();
    if (feed) Array.from(feed.children).forEach(c => add(extractBiz(c)));
    $GDI.$$('[data-result-index], [data-result-id]').forEach(el => add(extractBiz(el)));
    $GDI.$$('a[href*="/maps/place/"]').forEach(link => {
      let p = link.parentElement;
      for (let i = 0; i < 7 && p; i++) { if (p.getAttribute('role') === 'article' || p.getAttribute('data-result-index')) { add(extractBiz(p)); return; } p = p.parentElement; }
      add(extractBiz(link.closest('div') || link));
    });
    $GDI.$$('.fontHeadlineSmall, .qBF1Pd, .NrDZNb').forEach(el => {
      const p = el.closest('div[role="article"], [data-result-index], div[jsaction*="mouseover"]') || el.parentElement?.parentElement?.parentElement;
      if (p) add(extractBiz(p));
    });
    return results;
  };

  // ============ SCROLL LOGIC ============
  const stopAll = () => {
    if (scrollInterval) { clearInterval(scrollInterval); scrollInterval = null; }
    if (mutObs) { mutObs.disconnect(); mutObs = null; }
    isScrolling = false;
  };

  const startAutoScroll = () => {
    if (isScrolling) return;
    isScrolling = true;
    activeTab = 'extract'; render();

    const sc = findScrollContainer();
    if (!sc) { toast('Scroll container not found. Scroll the sidebar manually first.', 'error'); isScrolling = false; render(); return; }

    const feed = findFeed();
    let lastCount = scraped.length;

    const onMut = () => {
      clearTimeout(window._gmsDebounce);
      window._gmsDebounce = setTimeout(() => {
        const added = merge(extractAll());
        if (added) render();
      }, 250);
    };

    mutObs = new MutationObserver(onMut);
    mutObs.observe(feed || sc, { childList: true, subtree: true });
    onMut();

    let scrolls = 0, stagnant = 0, lastH = sc.scrollHeight;

    scrollInterval = setInterval(() => {
      const old = sc.scrollTop;
      sc.scrollTop += Math.min(700, sc.clientHeight * 0.6);
      scrolls++;
      const didMove = sc.scrollTop > old;
      const h = sc.scrollHeight;

      if (scraped.length === lastCount && h === lastH && !didMove) stagnant++; else { stagnant = 0; lastCount = scraped.length; lastH = h; }

      render();

      if (scrolls >= 60 || stagnant >= 6) {
        stopAll();
        toast(`Done! ${scraped.length} businesses extracted.`, 'success');
        render();
      }
    }, 800);
  };

  const merge = (items) => {
    const before = scraped.length;
    const map = new Map(scraped.map(b => [b._key, b]));
    items.forEach(b => { if (b?._key && !map.has(b._key)) { map.set(b._key, b); scraped.push(b); } });
    return scraped.length - before;
  };

  // ============ UI RENDERERS ============
  const stats = () => {
    if (!scraped.length) return null;
    const avg = scraped.filter(b => b.rating).reduce((a, b) => a + (+b.rating || 0), 0) / scraped.filter(b => b.rating).length || 0;
    const cats = {};
    scraped.forEach(b => { if (b.category) cats[b.category] = (cats[b.category] || 0) + 1; });
    const topCat = Object.entries(cats).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
    return { count: scraped.length, avg: avg.toFixed(1), topCat, withPhone: scraped.filter(b => b.phone).length };
  };

  const render = () => {
    if (!modal) return;
    const st = stats();

    // Header
    const headerHTML = `
      <div style="padding:16px 24px;border-bottom:1px solid var(--gdi-border);display:flex;justify-content:space-between;align-items:center;background:var(--gdi-surface-secondary); opacity: 1 !important;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:40px;height:40px;border-radius:12px;background:var(--gdi-primary-gradient);display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 12px rgba(37,99,235,0.4);">🗺️</div>
          <div>
            <h1 style="margin:0;font-size:17px;font-weight:800;color:var(--gdi-text-primary);letter-spacing:-.3px;">Maps Scraper</h1>
            <div style="font-size:12px;color:var(--gdi-text-secondary);font-weight:500;margin-top:1px;">${isGM ? 'Ready to extract' : 'Navigate to Google Maps'}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${st ? `<div style="background:var(--gdi-surface);padding:6px 14px;border-radius:20px;border:1px solid var(--gdi-border);font-size:13px;font-weight:700;color:var(--gdi-text-primary);box-shadow:0 1px 2px rgba(0,0,0,.04);"><span style="color:var(--gdi-primary);">${st.count}</span> extracted</div>` : ''}
          <button id="gms-minimize" style="background:var(--gdi-surface-tertiary);border:1px solid var(--gdi-border);width:32px;height:32px;border-radius:8px;cursor:pointer;color:var(--gdi-text-secondary);font-size:16px;display:flex;align-items:center;justify-content:center;" title="Minimize (Ctrl+M)">−</button>
          <button id="gms-close" style="background:var(--gdi-error-light);border:1px solid var(--gdi-error);width:32px;height:32px;border-radius:8px;cursor:pointer;color:var(--gdi-error);font-size:18px;display:flex;align-items:center;justify-content:center;" title="Close (Esc)">×</button>
        </div>
      </div>
    `;

    // Tabs
    const tabsHTML = `
      <div style="display:flex;gap:0;border-bottom:1px solid var(--gdi-border);background:var(--gdi-surface);padding:0 24px; opacity: 1 !important;">
        <button data-tab="extract" class="gms-tab ${activeTab === 'extract' ? 'active' : ''}" style="padding:14px 20px;font-size:13px;font-weight:700;color:${activeTab === 'extract' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};background:transparent;border:none;border-bottom:2px solid ${activeTab === 'extract' ? 'var(--gdi-primary)' : 'transparent'};cursor:pointer;transition:all .2s;position:relative;">Extract</button>
        <button data-tab="results" class="gms-tab ${activeTab === 'results' ? 'active' : ''}" style="padding:14px 20px;font-size:13px;font-weight:700;color:${activeTab === 'results' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};background:transparent;border:none;border-bottom:2px solid ${activeTab === 'results' ? 'var(--gdi-primary)' : 'transparent'};cursor:pointer;transition:all .2s;position:relative;">
          Results
          ${scraped.length ? `<span style="display:inline-flex;margin-left:6px;padding:2px 8px;background:var(--gdi-primary);color:#fff;border-radius:10px;font-size:11px;min-width:18px;text-align:center;">${scraped.length}</span>` : ''}
        </button>
      </div>
    `;

    // Extract Tab
    const extractHTML = !isGM ? `
      <div style="text-align:center;padding:64px 24px;">
        <div style="font-size:64px;margin-bottom:20px;filter:grayscale(.2);">🗺️</div>
        <h2 style="margin:0 0 8px;font-size:20px;color:var(--gdi-text-primary);">You're not on Google Maps</h2>
        <p style="margin:0 0 28px;color:var(--gdi-text-secondary);max-width:360px;margin-left:auto;margin-right:auto;line-height:1.6;">Open Google Maps, search for businesses, then run this scraper again.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button id="gms-open-maps" class="gms-btn gms-primary">Open Google Maps</button>
          <div style="display:flex;gap:8px;">
            <input id="gms-search-q" placeholder="Search query..." style="padding:10px 14px;border:1px solid var(--gdi-border);border-radius:10px;font-size:14px;min-width:220px;outline:none;background:var(--gdi-surface);color:var(--gdi-text-primary);">
            <button id="gms-search-btn" class="gms-btn gms-primary">Search</button>
          </div>
        </div>
      </div>
    ` : `
      <div style="padding:24px;">
        ${st ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:24px;">
            <div style="background:var(--gdi-info-light);padding:16px;border-radius:14px;border:1px solid var(--gdi-info);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-info);text-transform:uppercase;letter-spacing:.5px;">Extracted</div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-info);margin-top:4px;">${st.count}</div>
            </div>
            <div style="background:var(--gdi-warning-light);padding:16px;border-radius:14px;border:1px solid var(--gdi-warning);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-warning);text-transform:uppercase;letter-spacing:.5px;">Avg Rating</div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-warning);margin-top:4px;">${st.avg}★</div>
            </div>
            <div style="background:var(--gdi-success-light);padding:16px;border-radius:14px;border:1px solid var(--gdi-success);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-success);text-transform:uppercase;letter-spacing:.5px;">With Phone</div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-success);margin-top:4px;">${st.withPhone}</div>
            </div>
            <div style="background:var(--gdi-surface-tertiary);padding:16px;border-radius:14px;border:1px solid var(--gdi-border);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-text-secondary);text-transform:uppercase;letter-spacing:.5px;">Top Category</div>
              <div style="font-size:14px;font-weight:700;color:var(--gdi-text-primary);margin-top:8px;line-height:1.3;">${GDI.escapeHtml(st.topCat)}</div>
            </div>
          </div>
        ` : ''}

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
          <button id="gms-btn-auto" class="gms-btn gms-primary" ${isScrolling ? 'disabled' : ''}>
            <span>${isScrolling ? '⏳ Extracting...' : '🔄 Auto-Scroll'}</span>
          </button>
          <button id="gms-btn-stop" class="gms-btn gms-danger" style="${isScrolling ? '' : 'display:none;'}">⏹ Stop</button>
          <button id="gms-btn-visible" class="gms-btn gms-secondary" ${isScrolling ? 'disabled' : ''}>📋 Extract Visible</button>
          <button id="gms-btn-manual" class="gms-btn gms-warning" ${isScrolling ? 'disabled' : ''}>${isManual ? '⏹ Stop Manual' : '🎯 Manual Select'}</button>
        </div>

        ${isScrolling ? `
          <div style="background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:14px;padding:20px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:10px;height:10px;background:var(--gdi-success);border-radius:50%;animation:gmsPulse 1.5s infinite;box-shadow:0 0 0 4px var(--gdi-success-light);"></div>
                <span style="font-size:14px;font-weight:700;color:var(--gdi-text-primary);">Auto-scrolling in progress</span>
              </div>
              <span style="font-size:13px;font-weight:800;color:var(--gdi-primary);background:var(--gdi-primary-light);padding:4px 12px;border-radius:20px;">${scraped.length} found</span>
            </div>
            <div style="height:8px;background:var(--gdi-surface-tertiary);border-radius:999px;overflow:hidden;">
              <div style="height:100%;background:var(--gdi-primary-gradient);width:${Math.min((scraped.length / 50) * 100, 100)}%;border-radius:999px;transition:width .5s ease;"></div>
            </div>
            <div style="font-size:12px;color:var(--gdi-text-secondary);margin-top:10px;">Scrolling the results sidebar and capturing new listings as they load...</div>
          </div>
        ` : ''}

        ${isManual ? `
          <div style="background:var(--gdi-warning-light);border:2px dashed var(--gdi-warning);border-radius:14px;padding:16px 20px;text-align:center;margin-bottom:20px;animation:gmsFadeIn .3s ease;">
            <div style="font-size:20px;margin-bottom:6px;">👆</div>
            <div style="font-size:14px;font-weight:800;color:var(--gdi-warning);">Manual Mode Active</div>
            <div style="font-size:12px;color:var(--gdi-warning);margin-top:4px;">Click any business card in the sidebar to add it. Colored outline = selected. Click again to remove.</div>
          </div>
        ` : ''}

        ${!st && !isScrolling ? `
          <div style="text-align:center;padding:48px 24px;background:var(--gdi-surface-secondary);border-radius:16px;border:2px dashed var(--gdi-border);">
            <div style="font-size:48px;margin-bottom:16px;">📭</div>
            <div style="font-size:16px;font-weight:800;color:var(--gdi-text-primary);margin-bottom:6px;">No businesses yet</div>
            <div style="font-size:13px;color:var(--gdi-text-secondary);max-width:320px;margin:0 auto;line-height:1.6;">Auto-Scroll will scroll through all results automatically. Manual Select lets you pick individual listings.</div>
          </div>
        ` : ''}
      </div>
    `;

    // Results Tab
    const resultsHTML = !scraped.length ? `
      <div style="text-align:center;padding:64px 24px;">
        <div style="font-size:56px;margin-bottom:16px;">📋</div>
        <div style="font-size:16px;font-weight:800;color:var(--gdi-text-primary);margin-bottom:6px;">No results to show</div>
        <div style="font-size:13px;color:var(--gdi-text-secondary);">Switch to the Extract tab and scrape some businesses first.</div>
      </div>
    ` : (() => {
      const filterVal = (modal.querySelector('#gms-filter-input')?.value || '').toLowerCase();
      const filtered = filterVal ? scraped.filter(b =>
        b.name.toLowerCase().includes(filterVal) ||
        (b.category || '').toLowerCase().includes(filterVal) ||
        (b.address || '').toLowerCase().includes(filterVal)
      ) : scraped;

      return `
        <div style="padding:24px;">
          <div style="display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;">
            <div style="position:relative;flex:1;min-width:200px;">
              <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--gdi-text-muted);">🔍</span>
              <input id="gms-filter-input" value="${GDI.escapeHtml(filterVal)}" placeholder="Filter by name, category, address..." style="width:100%;padding:10px 12px 10px 36px;border:1px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);border-radius:10px;font-size:13px;outline:none;box-sizing:border-box;">
            </div>
            <button id="gms-export-trigger" class="gms-btn gms-secondary">📤 Export</button>
            <button id="gms-clear" class="gms-btn gms-danger">🗑 Clear</button>
          </div>

          <div style="font-size:12px;color:var(--gdi-text-secondary);margin-bottom:12px;font-weight:600;">
            Showing ${filtered.length} of ${scraped.length} result${scraped.length !== 1 ? 's' : ''}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;">
            ${filtered.map((b, i) => `
              <div style="background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:16px;padding:16px;transition:all .2s;position:relative;box-shadow:var(--gdi-shadow-xs);" onmouseenter="this.style.boxShadow='var(--gdi-shadow-md)';this.style.transform='translateY(-2px)'" onmouseleave="this.style.boxShadow='var(--gdi-shadow-xs)';this.style.transform='translateY(0)'">
                <div style="display:flex;gap:12px;">
                  ${b.image ? `<img src="${GDI.escapeHtml(b.image)}" style="width:56px;height:56px;object-fit:cover;border-radius:12px;border:1px solid var(--gdi-border);flex-shrink:0;">` : `<div style="width:56px;height:56px;background:var(--gdi-surface-tertiary);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">🏢</div>`}
                  <div style="flex:1;min-width:0;">
                    <div style="font-weight:800;color:var(--gdi-text-primary);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${GDI.escapeHtml(b.name)}</div>
                    ${b.category ? `<div style="font-size:11px;color:var(--gdi-primary);font-weight:700;margin-top:3px;">${GDI.escapeHtml(b.category)}</div>` : ''}
                    <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
                      ${b.rating ? `<span style="font-size:13px;font-weight:800;color:var(--gdi-warning);">★ ${GDI.escapeHtml(b.rating)}</span>` : ''}
                      ${b.reviews ? `<span style="font-size:11px;color:var(--gdi-text-secondary);">(${GDI.escapeHtml(b.reviews)})</span>` : ''}
                      ${b.priceLevel ? `<span style="font-size:11px;color:var(--gdi-success);font-weight:700;background:var(--gdi-success-light);padding:2px 6px;border-radius:4px;">${GDI.escapeHtml(b.priceLevel)}</span>` : ''}
                    </div>
                  </div>
                  <button class="gms-del" data-idx="${scraped.indexOf(b)}" style="background:var(--gdi-error-light);border:1px solid var(--gdi-error);width:28px;height:28px;border-radius:8px;cursor:pointer;color:var(--gdi-error);font-size:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">×</button>
                </div>
                ${b.address ? `<div style="margin-top:10px;font-size:12px;color:var(--gdi-text-secondary);line-height:1.5;display:flex;align-items:flex-start;gap:6px;"><span>📍</span><span>${GDI.escapeHtml(b.address)}</span></div>` : ''}
                ${b.phone ? `<div style="margin-top:4px;font-size:12px;color:var(--gdi-text-secondary);display:flex;align-items:center;gap:6px;"><span>📞</span><span>${GDI.escapeHtml(b.phone)}</span></div>` : ''}
                ${b.status ? `<div style="margin-top:6px;font-size:11px;color:var(--gdi-success);font-weight:700;background:var(--gdi-success-light);display:inline-block;padding:3px 10px;border-radius:20px;">🕒 ${GDI.escapeHtml(b.status)}</div>` : ''}
                <div style="display:flex;gap:8px;margin-top:12px;">
                  ${b.mapsUrl ? `<a href="${GDI.escapeHtml(b.mapsUrl)}" target="_blank" style="flex:1;text-align:center;padding:8px;background:var(--gdi-surface-secondary);border-radius:8px;font-size:12px;font-weight:700;color:var(--gdi-text-secondary);text-decoration:none;border:1px solid var(--gdi-border);transition:all .15s;">🗺️ Maps</a>` : ''}
                  ${b.website ? `<a href="${GDI.escapeHtml(b.website)}" target="_blank" style="flex:1;text-align:center;padding:8px;background:var(--gdi-primary-gradient);color:#fff;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;border:none;transition:all .15s;">🌐 Website</a>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    })();

    // Assemble HTML with injected inline CSS fallbacks to bypass Google Maps transparent overlays
    modal.innerHTML = `
      <style>
        @keyframes gmsFadeIn{from{opacity:0}to{opacity:1}}
        @keyframes gmsModalUp{from{opacity:0;transform:translateY(20px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes gmsToastIn{from{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}}
        @keyframes gmsToastOut{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(100px)}}
        @keyframes gmsPulse{0%,100%{opacity:1}50%{opacity:.4}}
        @keyframes gmsPillIn{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
        .gms-btn{padding:10px 16px;border:none;border-radius:10px;cursor:pointer;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;transition:all .15s;white-space:nowrap;}
        .gms-btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,.12);}
        .gms-btn:active:not(:disabled){transform:translateY(0);}
        .gms-btn:disabled{opacity:.5;cursor:not-allowed;}
        .gms-primary{background:var(--gdi-primary-gradient);color:#fff;}
        .gms-secondary{background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);}
        .gms-danger{background:var(--gdi-error-light);color:var(--gdi-error);border:1px solid var(--gdi-error);}
        .gms-warning{background:var(--gdi-warning-light);color:var(--gdi-warning);border:1px solid var(--gdi-warning);}
      </style>
      ${headerHTML}
      ${tabsHTML}
      <div style="flex:1;overflow-y:auto;background:var(--gdi-surface); opacity: 1 !important;">
        ${activeTab === 'extract' ? extractHTML : resultsHTML}
      </div>
      ${isGM ? `
        <div style="padding:10px 24px;border-top:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);font-size:11px;color:var(--gdi-text-secondary);display:flex;justify-content:space-between;align-items:center; opacity: 1 !important;">
          <span>Shortcuts: <b>Ctrl+E</b> Auto-scroll • <b>Ctrl+S</b> Stop • <b>Ctrl+M</b> Minimize • <b>Esc</b> Close</span>
          <span>${isScrolling ? '⏳ Extracting...' : '✓ Ready'}</span>
        </div>
      ` : ''}
    `;

    bindEvents();
  };

  const bindEvents = () => {
    const $ui = (s) => modal.querySelector(s);
    const $$ui = (s) => Array.from(modal.querySelectorAll(s));

    $ui('#gms-close')?.addEventListener('click', destroy);
    $ui('#gms-minimize')?.addEventListener('click', toggleMinimize);

    $$ui('.gms-tab').forEach(t => {
      t.addEventListener('click', () => { activeTab = t.dataset.tab; render(); });
    });

    $ui('#gms-open-maps')?.addEventListener('click', () => window.open('https://www.google.com/maps', '_blank'));
    $ui('#gms-search-btn')?.addEventListener('click', () => {
      const q = $ui('#gms-search-q')?.value.trim();
      if (q) window.open(`https://www.google.com/maps/search/${encodeURIComponent(q)}`, '_blank');
    });
    $ui('#gms-search-q')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') $ui('#gms-search-btn')?.click(); });

    $ui('#gms-btn-auto')?.addEventListener('click', () => { startAutoScroll(); render(); });
    $ui('#gms-btn-stop')?.addEventListener('click', () => { stopAll(); toast('Stopped', 'info'); render(); });
    $ui('#gms-btn-visible')?.addEventListener('click', () => {
      const added = merge(extractAll());
      render();
      toast(added ? `Added ${added} businesses` : 'No new businesses found', added ? 'success' : 'warning');
    });

    $ui('#gms-btn-manual')?.addEventListener('click', toggleManual);

    $ui('#gms-filter-input')?.addEventListener('input', () => render());
    $ui('#gms-clear')?.addEventListener('click', () => {
      if (!confirm(`Clear all ${scraped.length} extracted businesses?`)) return;
      scraped = []; stopAll(); render(); toast('Cleared', 'info');
    });

    $ui('#gms-export-trigger')?.addEventListener('click', showExportMenu);

    $$ui('.gms-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        scraped.splice(idx, 1);
        render();
        toast('Removed', 'info');
      });
    });
  };

  // ============ MANUAL MODE ============
  const toggleManual = () => {
    const btn = modal.querySelector('#gms-btn-manual');
    if (isManual) {
      isManual = false;
      if (manualHandler) { document.removeEventListener('click', manualHandler, true); manualHandler = null; }
      $GDI.$$('.gms-selected-item').forEach(el => { el.style.outline = ''; el.style.cursor = ''; el.classList.remove('gms-selected-item'); });
      render();
      toast('Manual mode off', 'info');
      return;
    }
    isManual = true; render();
    toast('Manual mode on — click listings to add', 'info');

    manualHandler = (e) => {
      const target = e.target.closest('div[role="article"], a[href*="/maps/place/"], [data-result-index]');
      if (!target) return;
      const container = target.closest('div[role="article"]') || target.closest('[data-result-index]') || target;

      if (container.classList.contains('gms-selected-item')) {
        container.classList.remove('gms-selected-item');
        container.style.outline = ''; container.style.cursor = '';
        const idx = scraped.findIndex(b => b._key === (container._gmsKey || ''));
        if (idx > -1) { scraped.splice(idx, 1); render(); }
        return;
      }

      e.preventDefault(); e.stopPropagation();
      const business = extractBiz(container);
      if (business?.name) {
        container._gmsKey = business._key;
        container.classList.add('gms-selected-item');
        container.style.cssText += ';outline:3px solid var(--gdi-primary) !important;border-radius:12px !important;cursor:pointer !important;';
        if (!scraped.find(b => b._key === business._key)) {
          scraped.push(business); render();
          toast(`Added: ${business.name}`, 'success');
        }
      }
    };
    document.addEventListener('click', manualHandler, true);
  };

  // ============ EXPORT MENU ============
  const showExportMenu = () => {
    const existing = modal.querySelector('#gms-export-menu');
    if (existing) { existing.remove(); return; }

    const menu = GDI.createElement('div');
    menu.id = 'gms-export-menu';
    menu.style.cssText = `
      position:absolute;right:24px;bottom:80px;z-index:10;
      background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:14px;
      box-shadow:var(--gdi-shadow-lg);padding:8px;min-width:200px;
      animation:gmsFadeIn .2s ease;
    `;
    menu.innerHTML = `
      <div style="padding:8px 12px;font-size:11px;font-weight:700;color:var(--gdi-text-muted);text-transform:uppercase;letter-spacing:.5px;">Export Format</div>
      <button id="gms-exp-csv" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📊</span> CSV Spreadsheet</button>
      <button id="gms-exp-json" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📦</span> JSON Data</button>
      <button id="gms-exp-md" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📝</span> Markdown Table</button>
      <div style="height:1px;background:var(--gdi-border);margin:6px 0;"></div>
      <button id="gms-exp-copy" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📋</span> Copy to Clipboard</button>
    `;
    modal.appendChild(menu);

    const closeMenu = (e) => { if (!menu.contains(e.target)) { menu.remove(); document.removeEventListener('click', closeMenu); } };
    setTimeout(() => document.addEventListener('click', closeMenu), 10);

    menu.querySelectorAll('.gms-menu-item').forEach(item => {
      item.addEventListener('mouseenter', () => item.style.background = 'var(--gdi-surface-secondary)');
      item.addEventListener('mouseleave', () => item.style.background = 'transparent');
    });

    GDI.$('#gms-exp-csv', menu).addEventListener('click', () => { doExport('csv'); menu.remove(); });
    GDI.$('#gms-exp-json', menu).addEventListener('click', () => { doExport('json'); menu.remove(); });
    GDI.$('#gms-exp-md', menu).addEventListener('click', () => { doExport('md'); menu.remove(); });
    GDI.$('#gms-exp-copy', menu).addEventListener('click', async () => {
      const lines = scraped.map(b => `${b.name} | ${b.rating || 'N/A'}★ | ${b.category || ''} | ${b.address || ''}`);
      const ok = await copy(lines.join('\n'));
      toast(ok ? 'Copied!' : 'Failed', ok ? 'success' : 'error');
      menu.remove();
    });
  };

  const doExport = (type) => {
    if (!scraped.length) return;
    let blob, filename, mime;

    if (type === 'csv') {
      const h = ['Name', 'Rating', 'Reviews', 'Category', 'Address', 'Phone', 'Website', 'Price Level', 'Status', 'Lat', 'Lng', 'Place ID', 'Maps URL', 'Image URL'];
      const rows = scraped.map(b => [b.name, b.rating, b.reviews, b.category, b.address, b.phone, b.website, b.priceLevel, b.status, b.lat, b.lng, b.placeId, b.mapsUrl, b.image]);
      const csv = [h, ...rows].map(r => r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(',')).join('\n');
      blob = new Blob(['\ufeff' + csv], { type: 'text/csv' }); filename = `maps-${new Date().toISOString().split('T')[0]}.csv`;
    } else if (type === 'json') {
      blob = new Blob([JSON.stringify({ source: location.href, extractedAt: new Date().toISOString(), count: scraped.length, businesses: scraped }, null, 2)], { type: 'application/json' });
      filename = `maps-${new Date().toISOString().split('T')[0]}.json`;
    } else {
      let md = `# Google Maps Extraction — ${new Date().toLocaleString()}\n\n| # | Business | Rating | Category | Address | Phone | Maps |\n|---|----------|--------|----------|---------|-------|------|\n`;
      scraped.forEach((b, i) => {
        md += `| ${i + 1} | ${b.name.replace(/\|/g, '\\|')} | ${b.rating ? `★ ${b.rating}` : ''} | ${(b.category || '').replace(/\|/g, '\\|')} | ${(b.address || '').replace(/\|/g, '\\|')} | ${b.phone || ''} | ${b.mapsUrl ? `[Link](${b.mapsUrl})` : ''} |\n`;
      });
      blob = new Blob([md], { type: 'text/markdown' }); filename = `maps-${new Date().toISOString().split('T')[0]}.md`;
    }

    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    toast(`${type.toUpperCase()} downloaded`, 'success');
  };

  // ============ INIT ============
  buildModal();
  render();
}
// ==================== TOOL: KEYWORD RANK TRACKER ====================

function keywordRankTracker() {
  const CONFIG = {
    MAX_RESULTS: 100,
    MAX_PAGES: 10,
    REQUEST_DELAY: { min: 600, max: 1000 },
    USER_AGENT: navigator.userAgent
  };

  if (!window.location.hostname.includes('google.')) {
    GDI.showNotification('This keyword ranking tool only works on Google search result pages', 'error');
    return;
  }

  const EXCLUDE_PATTERNS = [
    /google\.(com|co\.|ca|de|fr|it|es|co\.uk|com\.au|co\.jp)/i,
    /youtube\.com\/(watch|channel|user|c\/|playlist)/i,
    /youtu\.be\//i,
    /vimeo\.com\//i,
    /dailymotion\.com\//i,
    /maps\.google/i,
    /webcache\.googleusercontent/i,
    /translate\.google/i,
    /books\.google/i,
    /scholar\.google/i,
    /patents\.google/i,
    /support\.google/i,
    /news\.google/i,
    /shopping\.google/i,
    /flights\.google/i,
    /^javascript:/i,
    /^mailto:/i,
    /^tel:/i,
    /\.(jpg|jpeg|png|gif|bmp|webp|svg|ico|tiff)(\?|$)/i,
    /\.(mp4|avi|mov|wmv|flv|webm|mkv)(\?|$)/i,
    /\.(mp3|wav|flac|aac|ogg)(\?|$)/i,
    /\/images\//i,
    /\/video\//i
  ];

  const INVALID_TITLE_PATTERNS = [
    /^Images for /i,
    /^Videos for /i,
    /^News for /i,
    /^Shopping results for /i,
    /^More results/i,
    /^Related searches/i,
    /^People also ask/i,
    /^Sponsored/i,
    /^Ad\s/i,
    /duration:/i,
    /\d+:\d+/i
  ];

  let allResults = [];
  let extractionCancelled = false;
  let targetDomain = '';

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const getRandomDelay = () => Math.floor(Math.random() * (CONFIG.REQUEST_DELAY.max - CONFIG.REQUEST_DELAY.min + 1)) + CONFIG.REQUEST_DELAY.min;

  function isValidResult(url, title) {
    if (!url || !url.startsWith('http')) return false;
    if (EXCLUDE_PATTERNS.some(pattern => pattern.test(url))) return false;
    if (!title || title.trim() === '') return false;
    if (INVALID_TITLE_PATTERNS.some(pattern => pattern.test(title))) return false;
    return true;
  }

  function cleanGoogleUrl(url) {
    if (url.includes('/url?q=')) {
      const match = url.match(/url\?q=(.+?)&/);
      if (match && match[1]) {
        return decodeURIComponent(match[1]).split('#')[0];
      }
      return null;
    }
    return url.split('&')[0].split('#')[0];
  }

 function extractRankings(doc = document, pageNumber = 1) {
    // Use only the most reliable organic result selectors
const containers = doc.querySelectorAll('.g');
    const seenUrls = new Set(allResults.map(r => r.url));
    const extracted = [];

    containers.forEach((container) => {
      if (allResults.length >= CONFIG.MAX_RESULTS) return;
      
      // Skip ad blocks and non-organic sections
      if (container.closest('#pfa, #botstuff, .ads, #tads, [data-text-ad]')) return;
      
      // Skip containers inside non-organic sections (broader check)
      const parentSection = container.closest('[data-initq], [jsname], g-section-with-header');
      if (parentSection) {
        const sectionText = parentSection.textContent.toLowerCase();
        if (sectionText.includes('people also ask') ||
            sectionText.includes('featured snippet') ||
            sectionText.includes('knowledge panel') ||
            sectionText.includes('related searches') ||
            sectionText.includes('videos') ||
            sectionText.includes('images for') ||
            sectionText.includes('top stories') ||
            sectionText.includes('twitter') ||
            sectionText.includes('discussions and forums')) {
          return;
        }
      }

      // Check container text for ads/PAAs
      const containerText = container.textContent.toLowerCase();
      if (containerText.includes('sponsored') || containerText.includes('ad ·')) return;

      // Check if this container is inside a "People Also Ask" section
      if (container.closest('.related-question-pair') ||
          container.closest('[jsname="yEVEwb"]') ||
          container.closest('.wQiwMc') ||
          container.closest('#botstuff') ||
          container.closest('[data-initq]') ||
          container.closest('g-expandable-container')) {
        return;
      }

      // Broader PAA text check on parent section
      const section = container.closest('div[id^="_"]');
      if (section && section.textContent.toLowerCase().includes('people also ask')) {
        return;
      }

      // Stricter link selector — prefer .yuRUbf for organic results
      const linkElement = container.querySelector('.yuRUbf a') || 
                          container.querySelector('a[data-ved]');
      const titleElement = container.querySelector('h3');

      if (!linkElement?.href || !titleElement) return;

      const url = cleanGoogleUrl(linkElement.href);
      if (!url) return;

      const title = titleElement.textContent.trim();

      // Additional check: skip if title matches invalid patterns
      if (INVALID_TITLE_PATTERNS.some(pattern => pattern.test(title))) return;

      try {
        const urlObj = new URL(url);
        const domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();

        if (isValidResult(url, title) && !seenUrls.has(url)) {
          const result = {
            rank: allResults.length + 1,
            url,
            domain,
            title,
            page: pageNumber,
            isTarget: targetDomain && domain.includes(targetDomain.toLowerCase())
          };
          
          allResults.push(result);
          extracted.push(result);
          seenUrls.add(url);
        }
      } catch (e) {
        console.warn('Error processing URL:', url);
      }
    });

    return extracted;
  }

  function createStatusDiv() {
    const statusDiv = GDI.createElement('div', {
        attrs: { id: 'ranking-status' },
        styles: {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: GDI.ThemeEngine.token('colors.surface'),
            color: GDI.ThemeEngine.token('colors.textPrimary'),
            padding: '16px 20px',
            borderRadius: GDI.DESIGN_TOKENS.radii.lg,
            zIndex: '100000',
            fontFamily: GDI.DESIGN_TOKENS.typography.fontFamily,
            fontSize: GDI.DESIGN_TOKENS.typography.sizes.md,
            minWidth: '320px',
            boxShadow: GDI.ThemeEngine.isDark() ? GDI.DESIGN_TOKENS.shadows.dark.xl : GDI.DESIGN_TOKENS.shadows.xl,
            borderLeft: `4px solid ${GDI.ThemeEngine.token('colors.success')}`,
            border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`
        }
    });
    
    statusDiv.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <strong style="font-size: 16px;">📊 Keyword Rank Tracker</strong>
      </div>
      <div id="status-message" style="color: ${GDI.ThemeEngine.token('colors.textSecondary')}">Starting ranking analysis...</div>
      <div style="margin-top: 12px; height: 6px; background: ${GDI.ThemeEngine.token('colors.surfaceTertiary')}; border-radius: 4px; overflow: hidden;">
        <div id="status-progress-bar" style="height: 100%; background: ${GDI.ThemeEngine.token('colors.success')}; width: 0%; transition: width 0.3s;"></div>
      </div>
    `;

    const cancelBtn = GDI.createButton('Cancel', () => {
        extractionCancelled = true;
        statusDiv.remove();
    }, { variant: 'danger', size: 'sm', fullWidth: true });
    
    cancelBtn.style.marginTop = '12px';
    statusDiv.appendChild(cancelBtn);
    
    statusDiv.classList.add('gdi-pointer-auto'); // Ensures it remains clickable
  GDI.ShadowRoot.appendChild(statusDiv);
    return statusDiv;
  }

  function updateStatus(statusDiv, message, progress = null) {
    if (!statusDiv?.parentNode) return;
    
    const msgEl = statusDiv.querySelector('#status-message');
    const progressBar = statusDiv.querySelector('#status-progress-bar');
    
    if (msgEl) msgEl.textContent = message;
    if (progressBar && progress !== null) {
      progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
  }

  function promptForTargetDomain() {
    return new Promise((resolve) => {
        const content = GDI.createElement('div', {
            styles: { padding: '20px', textAlign: 'center' }
        });

        const { wrapper, input } = GDI.createInputField({
            label: 'Enter domain to highlight its ranking position (optional)',
            id: 'targetDomainInput',
            placeholder: 'e.g., example.com or amazon.com'
        });

        content.appendChild(wrapper);

        const btnRow = GDI.createElement('div', {
            styles: { display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }
        });

        btnRow.appendChild(GDI.createButton('Skip', () => {
            closeModal();
            resolve();
        }, { variant: 'secondary', fullWidth: false }));

        btnRow.appendChild(GDI.createButton('Track Rankings', () => {
            targetDomain = input.value.trim();
            closeModal();
            resolve();
        }, { variant: 'success', fullWidth: false }));

        content.appendChild(btnRow);

        const { close: closeModal } = GDI.createModal('🎯 Track Keyword Rankings', content, { width: '400px' });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                targetDomain = input.value.trim();
                closeModal();
                resolve();
            }
        });
        
        setTimeout(() => input.focus(), 100);
    });
  }

  async function extractRankingsFromPages() {
    await promptForTargetDomain();
    if(extractionCancelled) return;
    
    const statusDiv = createStatusDiv();
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    
    if (!query) {
      updateStatus(statusDiv, '❌ No search query found in URL');
      setTimeout(() => statusDiv.remove(), 2000);
      return;
    }
    
    updateStatus(statusDiv, `🔍 Analyzing rankings for: "${query}"`, 5);
    extractRankings(document, 1);
    
    let targetRank = allResults.find(r => r.isTarget)?.rank;
    if (targetRank) {
      updateStatus(statusDiv, `📍 Target domain found at position #${targetRank} on page 1`, 15);
    } else {
      updateStatus(statusDiv, `📄 Page 1 complete: ${allResults.length} results`, 15);
    }
    
    for (let page = 2; page <= CONFIG.MAX_PAGES; page++) {
      if (extractionCancelled || allResults.length >= CONFIG.MAX_RESULTS) break;
      
      const start = (page - 1) * 10;
      const nextPageUrl = `${window.location.origin}/search?q=${encodeURIComponent(query)}&start=${start}`;
      const progress = 15 + ((page - 1) * 8);
      
      try {
        const response = await fetch(nextPageUrl, {
          headers: {
            'User-Agent': CONFIG.USER_AGENT,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
          }
        });
        
        if (!response.ok) continue;
        
        const htmlText = await response.text();
        const doc = new DOMParser().parseFromString(htmlText, 'text/html');
        const extracted = extractRankings(doc, page);
        
        const newTargetRank = allResults.find(r => r.isTarget && r.page === page)?.rank;
        if (newTargetRank) {
          updateStatus(statusDiv, `🎯 Target domain found at position #${newTargetRank} on page ${page}!`, progress + 8);
        } else {
          updateStatus(statusDiv, `📄 Page ${page} complete: +${extracted.length} results (Total: ${allResults.length})`, progress + 8);
        }
        
        await delay(getRandomDelay());
      } catch (error) {
        console.error(`Error on page ${page}:`, error);
        await delay(2000);
      }
    }
    
    const targetResults = allResults.filter(r => r.isTarget);
    if (targetResults.length > 0) {
      const ranks = targetResults.map(r => `#${r.rank}`).join(', ');
      updateStatus(statusDiv, `✅ Complete! Target domain found at: ${ranks}`, 100);
    } else if (targetDomain) {
      updateStatus(statusDiv, `❌ Target domain "${targetDomain}" not found in top ${allResults.length} results`, 100);
    } else {
      updateStatus(statusDiv, `✅ Complete! Found ${allResults.length} rankings`, 100);
    }
    
    setTimeout(() => {
      statusDiv.remove();
      if(!extractionCancelled) showRankingReport();
    }, 2000);
  }

  function showRankingReport() {
      const content = GDI.createElement('div', {
          styles: { display: 'flex', flexDirection: 'column', height: '80vh' }
      });
      
      const targetResults = allResults.filter(r => r.isTarget);
      const uniqueDomains = new Set(allResults.map(r => r.domain)).size;
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get('q');

      // Header Section
      const headerSection = GDI.createElement('div', {
          styles: { marginBottom: '20px' }
      });

      const titleRow = GDI.createElement('div', {
          styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
          children: [
              GDI.createElement('div', {
                  children: [
                      GDI.createElement('div', { styles: { fontSize: '14px', color: GDI.ThemeEngine.token('colors.textSecondary'), marginBottom: '4px' }, text: 'Search Query:' }),
                      GDI.createElement('div', { styles: { fontSize: '18px', fontWeight: 'bold', color: GDI.ThemeEngine.token('colors.primary') }, text: query || 'No search query' })
                  ]
              }),
              GDI.createElement('div', {
                  styles: { display: 'flex', gap: '8px' },
                  children: [
                      GDI.createBadge(`${allResults.length} Results`, 'primary'),
                      GDI.createBadge(`${uniqueDomains} Domains`, 'info')
                  ]
              })
          ]
      });
      headerSection.appendChild(titleRow);

      if (targetDomain) {
          const targetStatus = GDI.createElement('div', {
              styles: {
                  padding: '16px',
                  borderRadius: GDI.DESIGN_TOKENS.radii.md,
                  background: targetResults.length > 0 ? GDI.ThemeEngine.token('colors.successLight') : GDI.ThemeEngine.token('colors.errorLight'),
                  border: `1px solid ${targetResults.length > 0 ? GDI.ThemeEngine.token('colors.success') : GDI.ThemeEngine.token('colors.error')}`,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }
          });

          if (targetResults.length > 0) {
              const ranksHTML = targetResults.map(r => `<span style="background: ${GDI.ThemeEngine.token('colors.success')}; color: white; padding: 4px 12px; border-radius: 20px; font-weight: bold; margin-left: 8px;">#${r.rank}</span>`).join('');
              targetStatus.innerHTML = `
                  <div>
                      <strong style="color: ${GDI.ThemeEngine.token('colors.success')}; font-size: 16px;">🎯 ${targetDomain}</strong>
                      <span style="color: ${GDI.ThemeEngine.token('colors.textSecondary')}; margin-left: 10px;">found at position${targetResults.length > 1 ? 's' : ''}:</span>
                  </div>
                  <div>${ranksHTML}</div>
              `;
          } else {
              targetStatus.innerHTML = `
                  <div style="color: ${GDI.ThemeEngine.token('colors.error')}; font-weight: bold;">
                      ❌ ${targetDomain} not found in top ${allResults.length} results
                  </div>
              `;
          }
          headerSection.appendChild(targetStatus);
      }
      content.appendChild(headerSection);

      // Search & Actions
      const actionRow = GDI.createElement('div', {
          styles: { display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }
      });
      
      const { wrapper: searchWrap, input: searchInput } = GDI.createInputField({
          id: 'rankings-search',
          placeholder: '🔍 Filter domains or titles...',
      });
      searchWrap.style.flex = '1';
      searchWrap.style.marginBottom = '0';
      actionRow.appendChild(searchWrap);

      const btnGroup = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', alignItems: 'center' }});
      
      btnGroup.appendChild(GDI.createButton('📥 CSV', () => {
          const csv = 'Rank,Domain,URL,Title,Page,Target\n' + allResults.map(r => 
              `${r.rank},"${r.domain}","${r.url}","${r.title.replace(/"/g, '""')}",${r.page},${r.isTarget ? 'Yes' : 'No'}`
          ).join('\n');
          downloadFile(csv, 'keyword-rankings.csv', 'text/csv');
          GDI.showNotification('CSV exported!', 'success');
      }, { variant: 'success', size: 'sm', fullWidth: false }));

      btnGroup.appendChild(GDI.createButton('📄 TXT', () => {
          const txt = allResults.map(r => `${r.isTarget ? '🎯 ' : ''}#${r.rank} ${r.domain}`).join('\n');
          downloadFile(txt, 'ranked-domains.txt', 'text/plain');
          GDI.showNotification('Rank list exported!', 'success');
      }, { variant: 'secondary', size: 'sm', fullWidth: false }));

      btnGroup.appendChild(GDI.createButton('📋 Copy Domains', () => {
          const domains = [...new Set(allResults.map(r => r.domain))].join('\n');
          GDI.copyToClipboard(domains).then(() => GDI.showNotification(`Copied ${domains.split('\n').length} domains!`, 'success'));
      }, { variant: 'primary', size: 'sm', fullWidth: false }));

      actionRow.appendChild(btnGroup);
      content.appendChild(actionRow);

      // Results Table
      const tableContainer = GDI.createElement('div', {
          styles: { flex: '1', overflowY: 'auto', border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`, borderRadius: GDI.DESIGN_TOKENS.radii.md }
      });

      function renderResults(filterText = '') {
          tableContainer.innerHTML = '';
          const filter = filterText.toLowerCase();
          
          allResults.forEach(result => {
              if (filter && !result.domain.includes(filter) && !result.title.toLowerCase().includes(filter)) return;
              
              const row = GDI.createElement('div', {
                  styles: {
                      padding: '12px 16px',
                      borderBottom: `1px solid ${GDI.ThemeEngine.token('colors.borderLight')}`,
                      display: 'flex', gap: '16px',
                      background: result.isTarget ? GDI.ThemeEngine.token('colors.successLight') : GDI.ThemeEngine.token('colors.surface')
                  }
              });

              const rankBadge = GDI.createElement('div', {
                  styles: {
                      background: result.isTarget ? GDI.ThemeEngine.token('colors.success') : GDI.ThemeEngine.token('colors.primary'),
                      color: 'white', padding: '4px 12px', borderRadius: '20px',
                      fontSize: '14px', fontWeight: 'bold', minWidth: '45px', textAlign: 'center', height: 'fit-content'
                  },
                  text: `#${result.rank}`
              });

              const infoCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' }});
              
              infoCol.appendChild(GDI.createElement('div', {
                  styles: { fontWeight: 'bold', color: result.isTarget ? GDI.ThemeEngine.token('colors.success') : GDI.ThemeEngine.token('colors.primary'), fontSize: '16px', marginBottom: '4px' },
                  text: result.domain
              }));

              infoCol.appendChild(GDI.createElement('div', {
                  styles: { fontSize: '12px', color: GDI.ThemeEngine.token('colors.textSecondary'), marginBottom: '4px' },
                  text: `Page ${result.page}`
              }));

              infoCol.appendChild(GDI.createElement('div', {
                  styles: { color: GDI.ThemeEngine.token('colors.textPrimary'), fontSize: '13px', marginBottom: '4px' },
                  text: result.title
              }));

              infoCol.appendChild(GDI.createElement('div', {
                  styles: { color: GDI.ThemeEngine.token('colors.textMuted'), fontSize: '11px', wordBreak: 'break-all' },
                  text: result.url
              }));

              row.appendChild(rankBadge);
              row.appendChild(infoCol);
              tableContainer.appendChild(row);
          });
      }

      renderResults();
      searchInput.addEventListener('input', (e) => renderResults(e.target.value));

      content.appendChild(tableContainer);

      GDI.createModal('📈 Keyword Ranking Report', content, { width: '1000px', maxWidth: '95vw' });
  }
  
  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
  
  extractionCancelled = false;
  extractRankingsFromPages();
}

// ==================== TOOL: IMAGE OCR EXTRACTOR (PRO) ====================

function toolImageOCR(contextInfo = {}) {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '👁️ Image OCR Extractor Pro',
    'Extract text from images with AI, featuring auto-enhancement and drag & drop.',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // --- 1. Settings Bar ---
  const settingsRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '16px', flexWrap: 'wrap' }
  });

  const langSelect = GDI.createSelect({
    label: 'Language',
    options: [
      { value: 'eng', label: 'English' },
      { value: 'spa', label: 'Spanish' },
      { value: 'fre', label: 'French' },
      { value: 'ger', label: 'German' },
      { value: 'ita', label: 'Italian' }
    ],
    defaultValue: 'eng'
  });
  langSelect.wrapper.style.flex = '1';
  langSelect.wrapper.style.marginBottom = '0';

  const enhanceToggle = GDI.createToggle({
    label: 'Enhance Image (B&W Contrast)',
    checked: true
  });
  enhanceToggle.wrapper.style.marginBottom = '8px';

  settingsRow.appendChild(langSelect.wrapper);
  settingsRow.appendChild(enhanceToggle.wrapper);
  content.appendChild(GDI.createSection('⚙️ OCR Settings', [settingsRow]));

  // --- 2. Upload & Paste Area ---
  const uploadArea = GDI.createElement('div', {
    styles: { 
      background: GDI.ThemeEngine.token('colors.surfaceSecondary'), 
      padding: '24px', 
      borderRadius: GDI.DESIGN_TOKENS.radii.lg, 
      border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`,
      marginBottom: '20px',
      position: 'relative'
    }
  });
  
  const dropZone = GDI.createElement('div', {
    attrs: { tabindex: '0' },
    styles: { 
      border: `2px dashed ${GDI.ThemeEngine.token('colors.primary')}`, 
      borderRadius: GDI.DESIGN_TOKENS.radii.md, 
      padding: '40px 20px', 
      textAlign: 'center', 
      cursor: 'pointer', 
      transition: 'all 0.3s',
      background: `${GDI.ThemeEngine.token('colors.primary')}08`,
      outline: 'none'
    },
    html: `
      <div style="font-size: 36px; margin-bottom: 12px; pointer-events: none;">📸</div>
      <div style="color:${GDI.ThemeEngine.token('colors.textPrimary')}; font-weight: 700; font-size: 15px; pointer-events: none;">Drag & Drop, Paste (Ctrl+V), or Click to upload</div>
      <div style="font-size: 12px; color: ${GDI.ThemeEngine.token('colors.textMuted')}; margin-top: 8px; pointer-events: none;">Supports JPG, PNG, WebP</div>
    `
  });
  
  const fileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  
  const previewWrap = GDI.createElement('div', { styles: { marginTop: '20px', display: 'none', textAlign: 'center', position: 'relative' } });
  const previewImg = GDI.createElement('img', { styles: { maxWidth: '100%', maxHeight: '250px', borderRadius: GDI.DESIGN_TOKENS.radii.md, border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`, boxShadow: GDI.DESIGN_TOKENS.shadows.md } });
  
  const clearImgBtn = GDI.createButton('✕', () => resetUI(), { variant: 'danger', size: 'sm', fullWidth: false });
  clearImgBtn.style.position = 'absolute';
  clearImgBtn.style.top = '-10px';
  clearImgBtn.style.right = '-10px';
  clearImgBtn.style.borderRadius = '50%';
  clearImgBtn.style.width = '30px';
  clearImgBtn.style.height = '30px';
  clearImgBtn.style.padding = '0';
  clearImgBtn.title = "Clear Image";

  previewWrap.appendChild(previewImg);
  previewWrap.appendChild(clearImgBtn);
  
  uploadArea.appendChild(dropZone);
  uploadArea.appendChild(fileInput);
  uploadArea.appendChild(previewWrap);
  content.appendChild(uploadArea);
// >>> ADD THIS NEW CAPTURE BUTTON <<<
  const captureBtn = GDI.createButton('📸 Auto-Capture Current Page', () => {
    if (isProcessing) return;
    
    resultsArea.style.display = 'block';
    statusDisplay.textContent = '📸 Capturing visible screen...';
    statusDisplay.style.background = GDI.ThemeEngine.token('colors.infoLight');
    statusDisplay.style.color = GDI.ThemeEngine.token('colors.info');
    
    // Call your existing background.js capture function
    chrome.runtime.sendMessage({ action: 'captureVisibleTab' }, (response) => {
      if (chrome.runtime.lastError || !response || !response.dataUrl) {
        GDI.showNotification('Failed to capture screen.', 'error');
        statusDisplay.textContent = '❌ Capture failed.';
        return;
      }
      
      // Feed the automatic screenshot directly into the OCR processor
      processImage(response.dataUrl);
    });
  }, { variant: 'primary', size: 'lg' });
  
  captureBtn.style.marginBottom = '20px';
  content.appendChild(captureBtn);
  // --- 3. Results Area ---
  const resultsArea = GDI.createElement('div', { styles: { display: 'none' } });
  
  const statusDisplay = GDI.createElement('div', {
    styles: {
      padding: '12px', background: GDI.ThemeEngine.token('colors.infoLight'),
      color: GDI.ThemeEngine.token('colors.info'), borderRadius: GDI.DESIGN_TOKENS.radii.md,
      marginBottom: '16px', fontWeight: 'bold', textAlign: 'center', fontSize: '13px'
    }
  });

  const { wrapper: textWrapper, textarea: resultTextarea } = GDI.createTextarea({
    label: 'Extracted Text',
    id: 'ocr-result',
    rows: 8
  });
  
  // Toolbar for extracted text
  const actionToolbar = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' } });
  
  actionToolbar.appendChild(GDI.createButton('📋 Copy', () => {
    GDI.copyToClipboard(resultTextarea.value).then(() => GDI.showNotification('Text copied!', 'success'));
  }, { variant: 'primary', fullWidth: false }));

  actionToolbar.appendChild(GDI.createButton('🧹 Clean Line Breaks', () => {
    // Replaces multiple newlines with a single space, fixing broken OCR paragraphs
    const cleaned = resultTextarea.value.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    resultTextarea.value = cleaned;
    GDI.showNotification('Text formatted!', 'info');
  }, { variant: 'secondary', fullWidth: false }));

  resultsArea.appendChild(statusDisplay);
  resultsArea.appendChild(textWrapper);
  resultsArea.appendChild(actionToolbar);
  content.appendChild(resultsArea);

  // --- 4. Logic: Image Processing & API ---
  let isProcessing = false;

  const resetUI = () => {
    previewWrap.style.display = 'none';
    resultsArea.style.display = 'none';
    dropZone.style.display = 'block';
    resultTextarea.value = '';
    fileInput.value = '';
  };

  const processImage = async (imageSrc) => {
    if (isProcessing) return;
    isProcessing = true;
    
    dropZone.style.display = 'none';
    previewImg.src = imageSrc;
    previewWrap.style.display = 'block';
    resultsArea.style.display = 'block';
    
    statusDisplay.textContent = '☁️ Optimizing & Enhancing image...';
    statusDisplay.style.background = GDI.ThemeEngine.token('colors.warningLight');
    statusDisplay.style.color = GDI.ThemeEngine.token('colors.warning');
    resultTextarea.value = '';

    try {
      const compressedImage = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const canvas = GDI.createElement('canvas');
          let { width, height } = img;
          const maxDim = 1500; 
          
          if (width > maxDim || height > maxDim) {
            if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; } 
            else { width = Math.round((width * maxDim) / height); height = maxDim; }
          }
          canvas.width = width; canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Enhancement Engine: Convert to High-Contrast Grayscale if toggled
          if (enhanceToggle.getValue()) {
            const imgData = ctx.getImageData(0, 0, width, height);
            const data = imgData.data;
            for (let i = 0; i < data.length; i += 4) {
              const brightness = 0.34 * data[i] + 0.5 * data[i + 1] + 0.16 * data[i + 2];
              // Threshold binarization to make text pop against background
              const threshold = brightness > 128 ? 255 : 0; 
              data[i] = data[i + 1] = data[i + 2] = threshold;
            }
            ctx.putImageData(imgData, 0, 0);
          }

          resolve(canvas.toDataURL('image/jpeg', 0.9)); 
        };
        img.src = imageSrc;
      });

      // Update preview to show the enhanced version to the user
      previewImg.src = compressedImage;

      statusDisplay.textContent = '☁️ Extracting text via Secure Background Worker...';

      chrome.runtime.sendMessage(
        { 
          action: 'performOCR', 
          base64Image: compressedImage, 
          language: langSelect.select.value 
        }, 
        (response) => {
          if (chrome.runtime.lastError) throw new Error(chrome.runtime.lastError.message);
          if (!response || !response.success) throw new Error(response?.error || 'Unknown extension error');
          
          const data = response.data;
          if (data.IsErroredOnProcessing) throw new Error(data.ErrorMessage?.[0] || 'API Processing Error');

          const text = data.ParsedResults?.[0]?.ParsedText || '';
          resultTextarea.value = text.trim();
          
          if (text.trim()) {
            statusDisplay.textContent = '✅ Extraction Complete!';
            statusDisplay.style.background = GDI.ThemeEngine.token('colors.successLight');
            statusDisplay.style.color = GDI.ThemeEngine.token('colors.success');
          } else {
            statusDisplay.textContent = '⚠️ No readable text found in this image.';
          }
          isProcessing = false;
        }
      );

    } catch (error) {
      console.error('OCR Error:', error);
      statusDisplay.textContent = '❌ Error processing image. Please try again.';
      statusDisplay.style.background = GDI.ThemeEngine.token('colors.errorLight');
      statusDisplay.style.color = GDI.ThemeEngine.token('colors.error');
      isProcessing = false;
    }
  };

  // --- 5. Event Listeners ---
  
  // Click to upload
  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => processImage(e.target.result);
      reader.readAsDataURL(file);
    }
  });

  // Paste (Ctrl+V)
  uploadArea.addEventListener('paste', (e) => {
    e.preventDefault();
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let index in items) {
      const item = items[index];
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const blob = item.getAsFile();
        const reader = new FileReader();
        reader.onload = (event) => processImage(event.target.result);
        reader.readAsDataURL(blob);
        return;
      }
    }
    GDI.showNotification('No image found in clipboard!', 'warning');
  });

  // Real Drag & Drop
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = GDI.ThemeEngine.token('colors.primaryDark');
    dropZone.style.background = `${GDI.ThemeEngine.token('colors.primary')}20`;
  });

  dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = GDI.ThemeEngine.token('colors.primary');
    dropZone.style.background = `${GDI.ThemeEngine.token('colors.primary')}08`;
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = GDI.ThemeEngine.token('colors.primary');
    dropZone.style.background = `${GDI.ThemeEngine.token('colors.primary')}08`;
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (ev) => processImage(ev.target.result);
        reader.readAsDataURL(file);
      } else {
        GDI.showNotification('Please drop an image file.', 'error');
      }
    }
  });

  setTimeout(() => dropZone.focus(), 100);

  GDI.createModal('Image OCR Extractor Pro', content, { width: '650px' });
  
  if (contextInfo.srcUrl) {
    setTimeout(() => {
        processImage(contextInfo.srcUrl);
    }, 200);
  }
}
// ==================== IMPROVED KEYWORD EXTRACTION UTILITY ====================

function extractKeywords(text, maxKeywords = 3) {
  // Normalize text: lowercase, remove special characters, collapse spaces
  const cleanText = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  // Extended stop words list for better filtering
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'how', 'to', 'in', 'on', 'at', 
    'by', 'is', 'it', 'a', 'an', 'of', 'what', 'why', 'guide',
    'best', 'top', 'new', 'your', 'my', 'are', 'you', 'this',
    'that', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
    'had', 'do', 'does', 'did', 'but', 'or', 'if', 'while',
    'not', 'no', 'can', 'will', 'just', 'about', 'above',
    'after', 'again', 'all', 'also', 'any', 'as', 'from',
    'into', 'more', 'most', 'other', 'some', 'such', 'than',
    'then', 'these', 'they', 'use', 'used', 'using', 'very',
    'way', 'we', 'when', 'which', 'who', 'make', 'made',
    'many', 'may', 'now', 'only', 'our', 'out', 'over',
    'see', 'should', 'so', 'still', 'them', 'there', 'through',
    'too', 'under', 'up', 'well', 'were', 'would'
  ]);
  
  // Split into words and filter
  const words = cleanText.split(/\s+/)
    .filter(w => w.length > 2 && !stopWords.has(w));
  
  // Frequency analysis for better keyword selection
  const wordFrequency = {};
  words.forEach(word => {
    wordFrequency[word] = (wordFrequency[word] || 0) + 1;
  });
  
  // Score words based on frequency and position
  const scoredWords = words.map((word, index) => ({
    word,
    frequency: wordFrequency[word],
    position: index,
    score: (wordFrequency[word] * 2) + (1 / (index + 1)) // Frequency weighted + position bonus
  }));
  
  // Remove duplicates and sort by score
  const uniqueWords = [];
  const seen = new Set();
  scoredWords.forEach(item => {
    if (!seen.has(item.word)) {
      seen.add(item.word);
      uniqueWords.push(item);
    }
  });
  
  uniqueWords.sort((a, b) => b.score - a.score);
  
  // Return top keywords
  return uniqueWords.slice(0, maxKeywords).map(item => item.word);
}

function getBestKeyword(text) {
  const keywords = extractKeywords(text, 3);
  
  // Prefer longer, more specific words
  const specificKeywords = keywords.filter(w => w.length > 4);
  
  if (specificKeywords.length > 0) {
    return specificKeywords[0];
  }
  
  // Fallback to the highest scored keyword
  return keywords[0] || 'abstract';
}

// ==================== TOOL: AUTO FEATURED IMAGE GENERATOR ====================

function toolAutoFeaturedImage() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' }
  });

  // 1. Auto-Extract Data from the current page
  const pageTitle = document.querySelector('h1')?.textContent?.trim() || document.title.split(/[-|]/)[0].trim() || 'Awesome Article Title';
  const domain = window.location.hostname.replace(/^www\./, '');
  
  // Use improved keyword extraction
  const mainKeyword = getBestKeyword(pageTitle) || 'technology';

  content.appendChild(GDI.createToolHeader(
    '🎨 Auto Featured Image',
    'AI automatically generates an Open Graph (1200x630) image based on the page title.',
    'linear-gradient(135deg, #F43F5E 0%, #BE123C 100%)'
  ));

  // --- Layout ---
  const layout = GDI.createElement('div', { styles: { display: 'flex', gap: '20px', flexWrap: 'wrap' }});
  const controlsCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '12px' }});
  const previewCol = GDI.createElement('div', { styles: { flex: '2', minWidth: '400px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }});

  // --- 📥 DOCUMENT UPLOAD ---
  const docUploadWrap = GDI.createElement('div', { 
    styles: { marginBottom: '16px', padding: '16px', background: 'var(--gdi-surface-secondary)', border: '1px dashed var(--gdi-border)', borderRadius: window.DESIGN_TOKENS.radii.lg }
  });
  docUploadWrap.innerHTML = `
    <label style="display:block; font-size:13px; font-weight:bold; margin-bottom:6px; color:var(--gdi-text-primary);">📥 Import Article (.txt, .md, .html)</label>
    <input type="file" id="afi-doc-upload" accept=".txt,.md,.html" style="width:100%; font-size: 13px; color: var(--gdi-text-secondary); cursor: pointer;">
    <div style="font-size:11px; color:var(--gdi-text-muted); margin-top:6px;">Upload your draft to auto-extract the H1 Title.</div>
  `;
  controlsCol.appendChild(docUploadWrap);

  // --- Controls ---
  const { wrapper: titleWrap, textarea: titleInput } = GDI.createTextarea({ label: 'Article Title', id: 'afi-title', defaultValue: pageTitle, rows: 3 });
  
  const kwRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', alignItems: 'flex-end', marginBottom: '16px' } });
  const { wrapper: kwWrap, input: kwInput } = GDI.createInputField({ label: 'Background Keyword', id: 'afi-kw', defaultValue: mainKeyword });
  kwWrap.style.flex = '1';
  kwWrap.style.marginBottom = '0';
  
  // Gemini AI Button for Single Title
  const aiOptimizeBtn = GDI.createButton('🪄 AI Optimize (Gemini)', () => {
      aiOptimizeBtn.textContent = '⏳...';
      aiOptimizeBtn.disabled = true;
      
      const prompt = `You are a stock photo researcher. Provide exactly one search keyword (a broad, simple English noun) for this article heading to find a relevant background image on Pexels. Return ONLY the single word string. No quotes, no markdown, no intro text.\n\nHeading: "${titleInput.value}"`;

      chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 50 }, (response) => {
        aiOptimizeBtn.textContent = '🪄 AI Optimize (Gemini)';
        aiOptimizeBtn.disabled = false;

        if (chrome.runtime.lastError || !response || !response.success) {
          console.error("Gemini error:", chrome.runtime.lastError || response?.error);
          GDI.showNotification(response?.error || '❌ Failed to optimize keyword.', 'error');
          return;
        }

        const keyword = response.text.trim().replace(/[^a-zA-Z]/g, '');
        if (keyword) {
          kwInput.value = keyword;
          GDI.showNotification('✅ Keyword optimized by Gemini!', 'success');
          fetchPexelsBackground(); 
        }
      });
  }, { variant: 'primary', fullWidth: false });
  aiOptimizeBtn.style.marginBottom = '2px';
  aiOptimizeBtn.style.padding = '12px 14px';

  kwRow.appendChild(kwWrap);
  kwRow.appendChild(aiOptimizeBtn);

  const { wrapper: brandWrap, input: brandInput } = GDI.createInputField({ label: 'Brand / Author', id: 'afi-brand', defaultValue: domain });
  
  const themeSelect = GDI.createSelect({
      label: 'Overlay Theme',
      options: [
          { value: 'dark', label: 'Dark Gradient Overlay' },
          { value: 'primary', label: 'Brand Color Overlay' },
          { value: 'glass', label: 'Glassmorphism Box' }
      ]
  });

  const generateBtn = GDI.createButton('🔄 Fetch New Background', () => fetchPexelsBackground(), { variant: 'secondary' });

  controlsCol.appendChild(titleWrap);
  controlsCol.appendChild(kwRow);
  controlsCol.appendChild(brandWrap);
  controlsCol.appendChild(themeSelect.wrapper);
  controlsCol.appendChild(generateBtn);

  // --- File Upload Logic ---
  docUploadWrap.querySelector('input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
          const text = ev.target.result;
          let title = '';
          const h1Html = text.match(/<h1[^>]*>(.*?)<\/h1>/i);
          const h1Md = text.match(/^#\s+(.+)$/m);
          
          if (h1Html) title = h1Html[1].replace(/<[^>]+>/g, '').trim();
          else if (h1Md) title = h1Md[1].trim();
          else title = text.split('\n').find(l => l.trim().length > 5)?.trim() || '';
          
          if (title) {
              titleInput.value = title;
              // Update keyword based on new title
              const newKeyword = getBestKeyword(title);
              kwInput.value = newKeyword;
              aiOptimizeBtn.click();
              GDI.showNotification('Article imported! Title extracted.', 'success');
          } else {
              GDI.showNotification('Could not detect a title in the document.', 'warning');
          }
      };
      reader.readAsText(file);
  });

  // --- Canvas Preview ---
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  canvas.style.width = '100%';
  canvas.style.maxWidth = '600px';
  canvas.style.borderRadius = '8px';
  canvas.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
  
  const statusDisplay = GDI.createElement('div', {
    styles: { fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-primary)' },
    text: '⏳ Generating image...'
  });

const downloadBtn = GDI.createButton('⬇️ Download Featured Image', () => {
      const link = document.createElement('a');
      // Changed to .webp
      link.download = `featured-${kwInput.value.trim()}-${Date.now()}.webp`;
      // Changed to image/webp at 90% quality
      link.href = canvas.toDataURL('image/webp', 0.90); 
      link.click();
  }, { variant: 'success', fullWidth: false });

  previewCol.appendChild(statusDisplay);
  previewCol.appendChild(canvas);
  previewCol.appendChild(downloadBtn);

  layout.appendChild(controlsCol);
  layout.appendChild(previewCol);
  content.appendChild(layout);

  // --- Rendering Engine ---
  let currentBgImage = null;
  let currentPhotographer = null;

  function wrapTextCanvas(ctx, text, x, y, maxWidth, lineHeight) {
      const words = text.split(' ');
      let line = '';
      for(let n = 0; n < words.length; n++) {
          let testLine = line + words[n] + ' ';
          let metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && n > 0) {
              ctx.fillText(line, x, y);
              line = words[n] + ' ';
              y += lineHeight;
          } else {
              line = testLine;
          }
      }
      ctx.fillText(line, x, y);
  }

  function drawCanvas() {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 1200, 630);

      if (currentBgImage) {
          const scale = Math.max(1200 / currentBgImage.width, 630 / currentBgImage.height);
          const w = currentBgImage.width * scale;
          const h = currentBgImage.height * scale;
          ctx.drawImage(currentBgImage, (1200 - w) / 2, (630 - h) / 2, w, h);
          
          // Add Pexels attribution if required
          if (currentPhotographer) {
              ctx.font = '12px system-ui, sans-serif';
              ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
              ctx.textAlign = 'right';
              ctx.fillText(`Photo by ${currentPhotographer} on Pexels`, 1160, 610);
          }
      } else {
          const grad = ctx.createLinearGradient(0, 0, 1200, 630);
          grad.addColorStop(0, '#0F172A');
          grad.addColorStop(1, '#1E293B');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1200, 630);
      }

      const theme = themeSelect.select.value;

      if (theme === 'dark') {
          const grad = ctx.createLinearGradient(0, 0, 1200, 630);
          grad.addColorStop(0, 'rgba(15, 23, 42, 0.9)');
          grad.addColorStop(1, 'rgba(15, 23, 42, 0.4)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1200, 630);
      } else if (theme === 'primary') {
          const primaryColor = GDI.ThemeEngine.token('colors.primary') || '#2563EB';
          const grad = ctx.createLinearGradient(0, 0, 1200, 630);
          grad.addColorStop(0, primaryColor);
          grad.addColorStop(1, 'rgba(0,0,0,0.8)');
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1200, 630);
          ctx.globalAlpha = 1.0;
      } else if (theme === 'glass') {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
          ctx.beginPath();
          ctx.roundRect(80, 80, 1040, 470, 24);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.lineWidth = 2;
          ctx.stroke();
      }

      const title = titleInput.value.trim();
      const brand = brandInput.value.trim();

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      if (brand) {
          ctx.font = 'bold 24px system-ui, sans-serif';
          ctx.fillStyle = GDI.ThemeEngine.token('colors.primary') || '#3B82F6';
          const metrics = ctx.measureText(brand.toUpperCase());
          
          ctx.beginPath();
          ctx.roundRect(120, 120, metrics.width + 40, 46, 8);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(brand.toUpperCase(), 140, 130);
      }

      if (title) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '900 84px system-ui, -apple-system, sans-serif';
          ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 4;
          wrapTextCanvas(ctx, title, 120, 220, 960, 105);
          ctx.shadowColor = 'transparent'; 
      }
  }

  async function fetchPexelsBackground() {
      const keyword = kwInput.value.trim();
      statusDisplay.textContent = `⏳ Searching Pexels for "${keyword}"...`;
      statusDisplay.style.color = 'var(--gdi-warning)';
      
      chrome.storage.sync.get({ customApis: [] }, async (settings) => {
          const pexelsProfile = settings.customApis.find(api => api.name.toLowerCase().includes('pexels'));
          const apiKey = pexelsProfile ? pexelsProfile.key.trim() : null;

          if (!apiKey) {
              statusDisplay.textContent = `⚠️ No "Pexels" API Key found in Settings. Using fallback gradient.`;
              statusDisplay.style.color = 'var(--gdi-error)';
              drawCanvas();
              return;
          }

          try {
              const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(keyword)}&per_page=15`, {
                  headers: { 'Authorization': apiKey }
              });
              
              if (!res.ok) throw new Error('API Error');
              const data = await res.json();
              
              if (data.photos && data.photos.length > 0) {
                  const randomPhoto = data.photos[Math.floor(Math.random() * data.photos.length)];
                  const img = new Image();
                  img.crossOrigin = 'Anonymous'; 
                  img.onload = () => {
                      currentBgImage = img;
                      currentPhotographer = randomPhoto.photographer;
                      drawCanvas();
                      statusDisplay.textContent = `✅ Generated using photo by ${randomPhoto.photographer}`;
                      statusDisplay.style.color = 'var(--gdi-success)';
                  };
                  img.onerror = () => { 
                      currentBgImage = null;
                      currentPhotographer = null;
                      drawCanvas();
                      statusDisplay.textContent = `⚠️ Failed to load image. Using fallback gradient.`;
                      statusDisplay.style.color = 'var(--gdi-error)';
                  };
                  img.src = randomPhoto.src.large2x;
              } else {
                  throw new Error('No photos found');
              }
          } catch (e) {
              console.error(e);
              statusDisplay.textContent = `⚠️ Pexels search failed. Using fallback gradient.`;
              statusDisplay.style.color = 'var(--gdi-error)';
              currentBgImage = null;
              currentPhotographer = null;
              drawCanvas();
          }
      });
  }

  // Update keyword when title changes
  titleInput.addEventListener('input', () => {
      const newKeyword = getBestKeyword(titleInput.value);
      if (newKeyword && newKeyword !== kwInput.value) {
          kwInput.value = newKeyword;
      }
      drawCanvas();
  });

  [brandInput, themeSelect.select].forEach(el => {
      el.addEventListener('input', drawCanvas);
  });
  
  kwInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') fetchPexelsBackground(); });

  GDI.createModal('Auto Featured Image', content, { width: '850px', maxWidth: '95vw' });
  fetchPexelsBackground();
}

// ==================== TOOL: BULK INLINE ARTICLE IMAGES (H2) ====================

function toolInlineArticleImages() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '🖼️ Auto H2 Article Images',
    'Automatically generate matching 800x400 inline content images for every H2 in an article.',
    'linear-gradient(135deg, #EC4899 0%, #BE123C 100%)'
  ));

  // --- 📥 DOCUMENT UPLOAD ---
  const uploadRow = GDI.createElement('div', { 
    styles: { display: 'flex', gap: '16px', marginBottom: '16px', flexShrink: '0', background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: window.DESIGN_TOKENS.radii.lg, border: '1px dashed var(--gdi-primary)' }
  });
  uploadRow.innerHTML = `
    <div style="flex:1;">
        <div style="font-weight:bold; font-size:14px; margin-bottom:4px; color:var(--gdi-text-primary);">📥 Import Article Document (.txt, .md, .html)</div>
        <div style="font-size:12px; color:var(--gdi-text-muted);">Extracts H2 subheadings from the uploaded file instead of the current webpage.</div>
    </div>
    <div style="display:flex; align-items:center;">
        <input type="file" id="h2-doc-upload" accept=".txt,.md,.html" style="font-size: 13px; color: var(--gdi-text-primary); cursor: pointer;">
    </div>
  `;
  content.appendChild(uploadRow);

  // --- UI Layout ---
  const controlsRow = GDI.createElement('div', { styles: { display: 'flex', gap: '16px', marginBottom: '16px', flexShrink: '0', flexWrap: 'wrap' }});
  
  const themeSelect = GDI.createSelect({
      label: 'Image Filter (Optional)',
      options: [
          { value: 'none', label: 'None (Pure Image)' },
          { value: 'dark', label: 'Dark Tint Overlay' },
          { value: 'primary', label: 'Brand Color Tint' },
          { value: 'glass', label: 'Glassmorphism Border' }
      ],
      defaultValue: 'none'
  });
  themeSelect.wrapper.style.flex = '1';
  themeSelect.wrapper.style.marginBottom = '0';

  controlsRow.appendChild(themeSelect.wrapper);
  content.appendChild(GDI.createSection('⚙️ Global Settings', [controlsRow]));

 // --- 🪄 GEMINI AI BULK OPTIMIZE BUTTON ---
  const aiBulkBtn = GDI.createButton('🪄 AI Optimize All Keywords (Gemini)', () => {
      if (imageBlocks.length === 0) return;

      aiBulkBtn.textContent = '⏳ Thinking...';
      aiBulkBtn.disabled = true;

      const headings = imageBlocks.map(b => b.headingText);
      
      // Stricter prompt to save tokens
      const prompt = `Return ONLY a valid JSON array of strings. No markdown, no backticks, no intro text. For each heading below, provide exactly one simple English noun search keyword for stock photos.\n\nHeadings: ${JSON.stringify(headings)}`;

      // Increased maxTokens from 500 to 2500 to prevent cut-offs on long articles
      chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 2500 }, (response) => {
        aiBulkBtn.textContent = '🪄 AI Optimize All Keywords (Gemini)';
        aiBulkBtn.disabled = false;

        if (chrome.runtime.lastError || !response || !response.success) {
          console.error("Gemini bulk error:", chrome.runtime.lastError || response?.error);
          GDI.showNotification(response?.error || '❌ Failed to optimize keywords.', 'error');
          return;
        }

        try {
          // Clean out any formatting Gemini might have snuck in
          let cleanText = response.text.replace(/```json/gi, '').replace(/```/g, '').trim();
          
          // Failsafe: If it STILL got cut off, auto-close the JSON array safely
          if (!cleanText.endsWith(']')) {
              cleanText = cleanText.replace(/,\s*$/, '').replace(/"\s*$/, '') + '"]';
          }
          
          const keywords = JSON.parse(cleanText);
          
          if (Array.isArray(keywords)) {
            imageBlocks.forEach((b, i) => {
              if (keywords[i]) b.kwInput.value = keywords[i].replace(/[^a-zA-Z\s]/g, '').trim();
            });
            GDI.showNotification(`✅ Optimized ${keywords.length} keywords!`, 'success');
          }
        } catch (e) {
          console.error("Failed to parse Gemini response:", response.text);
          GDI.showNotification('❌ Gemini returned an invalid format.', 'error');
        }
      });
  }, { variant: 'secondary', fullWidth: true });
  
  const aiWrap = GDI.createElement('div', { styles: { marginBottom: '16px', flexShrink: '0' } });
  aiWrap.appendChild(aiBulkBtn);
  content.appendChild(aiWrap);

  const resultsArea = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(resultsArea);

  const generateAllBtnRow = GDI.createElement('div', { styles: { marginTop: '16px', flexShrink: '0' }});
  content.appendChild(generateAllBtnRow);

  // 1. Initial State (Extract from current page)
  let h2s = Array.from(document.querySelectorAll('h2'))
    .map(h => h.textContent.trim())
    .filter(text => text.length > 10 && text.length < 120);

  let imageBlocks = [];

  // --- File Upload Logic ---
  uploadRow.querySelector('input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
          const text = ev.target.result;
          let extracted = [];
          
          // Try extracting HTML H2s
          const htmlMatches = [...text.matchAll(/<h2[^>]*>(.*?)<\/h2>/gim)];
          htmlMatches.forEach(m => extracted.push(m[1].replace(/<[^>]+>/g, '').trim()));
          
          // Try extracting Markdown H2s
          const mdMatches = [...text.matchAll(/^##\s+(.+)$/gm)];
          mdMatches.forEach(m => extracted.push(m[1].trim()));

          // Fallback: If no headings found, just grab non-empty lines
          if (extracted.length === 0) {
              extracted = text.split('\n').map(l => l.trim()).filter(l => l.length > 10 && l.length < 120);
          }

          extracted = [...new Set(extracted)].filter(t => t.length > 5 && t.length < 120);

          if (extracted.length > 0) {
              h2s = extracted;
              renderHeadings();
              GDI.showNotification(`Extracted ${extracted.length} headings from document!`, 'success');
              // Auto-trigger Gemini
              setTimeout(() => aiBulkBtn.click(), 500);
          } else {
              GDI.showNotification('No valid headings found in document.', 'warning');
          }
      };
      reader.readAsText(file);
  });

  // --- Render Headings ---
  function renderHeadings() {
      resultsArea.innerHTML = '';
      imageBlocks = [];
      generateAllBtnRow.innerHTML = '';

      if (h2s.length === 0) {
          resultsArea.innerHTML = '<div style="text-align:center; padding:40px; color:var(--gdi-text-muted);"><h3>No H2 headings found.</h3><p>Upload a document above or run this tool on a blog post.</p></div>';
          return;
      }

      h2s.forEach((heading, index) => {
        const block = GDI.createElement('div', {
          styles: { background: 'var(--gdi-surface-secondary)', padding: '20px', borderRadius: window.DESIGN_TOKENS.radii.lg, border: `1px solid var(--gdi-border)` }
        });

        // Clean Header showing the H2
        const header = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'flex-start', gap: '16px' }});
        
        const titleDiv = GDI.createElement('div', { styles: { flex: '1' } });
        titleDiv.innerHTML = `<h4 style="margin: 0; font-size: 14px; color: var(--gdi-primary);">H2 #${index + 1}</h4>
                              <div style="font-size: 13px; color: var(--gdi-text-primary); margin-top: 4px; font-weight: 600; line-height: 1.4;">"${GDI.escapeHtml(heading)}"</div>`;
        
        const kwWrap = GDI.createElement('div', { styles: { flexShrink: '0' }});
        kwWrap.innerHTML = `<div style="font-size: 10px; font-weight: 700; color: var(--gdi-text-muted); text-transform: uppercase; margin-bottom: 4px;">Pexels Search</div>`;
        const kwInput = GDI.createElement('input', {
          attrs: { type: 'text', value: getBestKeyword(heading), placeholder: 'Pexels keyword' },
          styles: { padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--gdi-border)', fontSize: '13px', width: '160px', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)' }
        });
        kwWrap.appendChild(kwInput);
        
        header.appendChild(titleDiv);
        header.appendChild(kwWrap);
        block.appendChild(header);

        const canvas = document.createElement('canvas');
        canvas.width = 800; // Standard inline blog width
        canvas.height = 400; // 2:1 aspect ratio
        canvas.style.width = '100%';
        canvas.style.borderRadius = '8px';
        canvas.style.background = '#0F172A';
        block.appendChild(canvas);

        const statusText = GDI.createElement('div', {
          styles: { fontSize: '11px', color: 'var(--gdi-text-muted)', marginTop: '8px', minHeight: '16px' }
        });
        block.appendChild(statusText);

        const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginTop: '12px' }});
        
        const fetchBtn = GDI.createButton('🔄 Generate Image', () => generateCanvas(index), { variant: 'secondary', size: 'sm', fullWidth: false });
        const dlBtn = GDI.createButton('⬇️ Download', () => {
          const link = document.createElement('a');
          const cleanName = kwInput.value.trim().replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'image';
          // Changed to .webp
          link.download = `article-${cleanName}-${index + 1}.webp`;
          // Changed to image/webp at 90% quality
          link.href = canvas.toDataURL('image/webp', 0.90);
          link.click();
        }, { variant: 'success', size: 'sm', fullWidth: false });
        
        actionRow.appendChild(fetchBtn);
        actionRow.appendChild(dlBtn);
        block.appendChild(actionRow);

        resultsArea.appendChild(block);

        imageBlocks.push({
          canvas, kwInput, headingText: heading, fetchBtn, statusText
        });
      });

      // Render the "Generate All" button with rate limiting
      generateAllBtnRow.appendChild(GDI.createButton(`🚀 Auto-Generate All ${h2s.length} Images`, () => {
        generateAllWithRateLimit();
        GDI.showNotification('Generating all images with rate limiting...', 'info');
      }, { variant: 'primary', fullWidth: true }));
  }

  // --- Rate Limited Bulk Generation ---
  async function generateAllWithRateLimit() {
      const RATE_LIMIT_DELAY = 1000; // 1 second between Pexels API calls
      for (let i = 0; i < imageBlocks.length; i++) {
          await generateCanvas(i);
          if (i < imageBlocks.length - 1) {
              await new Promise(resolve => setTimeout(resolve, RATE_LIMIT_DELAY));
          }
      }
  }

  // --- Rendering Engine ---
  async function generateCanvas(index) {
      const block = imageBlocks[index];
      const keyword = block.kwInput.value.trim();
      const theme = themeSelect.select.value;
      const ctx = block.canvas.getContext('2d');
      
      block.fetchBtn.textContent = '⏳...';
      block.fetchBtn.disabled = true;
      block.statusText.textContent = `Searching Pexels for "${keyword}"...`;

      chrome.storage.sync.get({ customApis: [] }, async (settings) => {
          const pexelsProfile = settings.customApis.find(api => api.name.toLowerCase().includes('pexels'));
          const apiKey = pexelsProfile ? pexelsProfile.key.trim() : null;

          let bgImage = null;
          let photographer = null;

          if (apiKey && keyword) {
              try {
                  const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(keyword)}&per_page=10`, {
                      headers: { 'Authorization': apiKey }
                  });
                  if (res.ok) {
                      const data = await res.json();
                      if (data.photos && data.photos.length > 0) {
                          const randomPhoto = data.photos[Math.floor(Math.random() * data.photos.length)];
                          photographer = randomPhoto.photographer;
                          bgImage = await new Promise((resolve) => {
                              const img = new Image();
                              img.crossOrigin = 'Anonymous';
                              img.onload = () => resolve(img);
                              img.onerror = () => resolve(null);
                              img.src = randomPhoto.src.large;
                          });
                      }
                  }
              } catch (e) { 
                  console.error("Pexels error:", e); 
              }
          }

          // 1. Draw Background
          ctx.clearRect(0, 0, 800, 400);
          if (bgImage) {
              const scale = Math.max(800 / bgImage.width, 400 / bgImage.height);
              const w = bgImage.width * scale;
              const h = bgImage.height * scale;
              ctx.drawImage(bgImage, (800 - w) / 2, (400 - h) / 2, w, h);
              
              // Add attribution
              if (photographer) {
                  ctx.font = '10px system-ui, sans-serif';
                  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
                  ctx.textAlign = 'right';
                  ctx.fillText(`Photo by ${photographer} on Pexels`, 780, 390);
              }
          } else {
              const grad = ctx.createLinearGradient(0, 0, 800, 400);
              grad.addColorStop(0, '#1E293B');
              grad.addColorStop(1, '#0F172A');
              ctx.fillStyle = grad;
              ctx.fillRect(0, 0, 800, 400);
          }

          // 2. Overlays (Optional, but no text is drawn)
          if (theme !== 'none') {
              if (theme === 'dark') {
                  const grad = ctx.createLinearGradient(0, 0, 800, 400);
                  grad.addColorStop(0, 'rgba(15, 23, 42, 0.4)');
                  grad.addColorStop(1, 'rgba(15, 23, 42, 0.1)');
                  ctx.fillStyle = grad;
                  ctx.fillRect(0, 0, 800, 400);
              } else if (theme === 'primary') {
                  const grad = ctx.createLinearGradient(0, 0, 800, 400);
                  grad.addColorStop(0, GDI.ThemeEngine.token('colors.primary') || '#2563EB');
                  grad.addColorStop(1, 'rgba(0,0,0,0.2)');
                  ctx.globalAlpha = 0.3;
                  ctx.fillStyle = grad;
                  ctx.fillRect(0, 0, 800, 400);
                  ctx.globalAlpha = 1.0;
              } else if (theme === 'glass') {
                  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
                  ctx.beginPath();
                  ctx.roundRect(40, 40, 720, 320, 16);
                  ctx.fill();
                  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                  ctx.lineWidth = 2;
                  ctx.stroke();
              }
          }

          block.fetchBtn.textContent = '🔄 Regenerate';
          block.fetchBtn.disabled = false;
          block.statusText.textContent = photographer ? 
              `✅ Generated - Photo by ${photographer}` : 
              '✅ Generated with gradient fallback';
      });
  }

  // Initialize
  renderHeadings();

  GDI.createModal('Auto H2 Article Images', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: AUTO PROSPECT SCRAPER (MULTI-ENGINE) ====================

function toolAutoProspectScraper() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '🤖 Auto SERP Prospector',
    'Automatically scrape Google for high-quality link building targets.',
    'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)'
  ));

  // --- CONFIG ---
  const configRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px', flexShrink: '0' }});

  const { wrapper: kwWrap, input: kwInput } = GDI.createInputField({ label: 'Target Keyword', id: 'aps-kw', placeholder: 'e.g., SEO, Fitness, Finance' });
  kwWrap.style.flex = '2'; kwWrap.style.minWidth = '200px'; kwWrap.style.marginBottom = '0';

  const typeSelect = GDI.createSelect({
    label: 'Campaign Type',
    options: [
      { value: 'guest_post', label: '✍️ Guest Posting' },
      { value: 'resource', label: '📚 Resource Pages' },
      { value: 'links', label: '🔗 Link Pages' },
      { value: 'sponsored', label: '💰 Sponsored Posts' },
      { value: 'custom', label: '⚙️ Custom Search String' }
    ]
  });
  typeSelect.wrapper.style.flex = '1.5'; typeSelect.wrapper.style.minWidth = '150px'; typeSelect.wrapper.style.marginBottom = '0';

  const tldSelect = GDI.createSelect({
    label: 'Domain Filter (TLD)',
    options: [
      { value: '', label: 'Any Domain' },
      { value: 'site:.edu', label: '🎓 .EDU (Universities)' },
      { value: 'site:.gov', label: '🏛️ .GOV (Government)' },
      { value: 'site:.org', label: '🌍 .ORG (Non-Profits)' }
    ],
    defaultValue: ''
  });
  tldSelect.wrapper.style.flex = '1'; tldSelect.wrapper.style.minWidth = '140px'; tldSelect.wrapper.style.marginBottom = '0';

  const countrySelect = GDI.createSelect({
    label: 'Target Country',
    options: [
      { value: 'us', label: '🇺🇸 United States' },
      { value: 'gb', label: '🇬🇧 United Kingdom' },
      { value: 'ca', label: '🇨🇦 Canada' },
      { value: 'au', label: '🇦🇺 Australia' },
      { value: 'in', label: '🇮🇳 India' },
      { value: 'ph', label: '🇵🇭 Philippines' },
      { value: 'sg', label: '🇸🇬 Singapore' },
      { value: '', label: '🌍 Global (Default)' }
    ],
    defaultValue: 'us'
  });
  countrySelect.wrapper.style.flex = '1'; countrySelect.wrapper.style.minWidth = '140px'; countrySelect.wrapper.style.marginBottom = '0';

  const engineSelect = GDI.createSelect({
    label: 'Scraping Engine',
    options: [
      { value: 'scraperapi', label: '🚀 ScraperAPI (Best for Google)' },
      { value: 'firecrawl', label: '🔥 Firecrawl' },
      { value: 'local', label: '💻 Local Browser (Ghost Tab)' }
    ],
    defaultValue: 'scraperapi'
  });
  engineSelect.wrapper.style.flex = '1.5'; engineSelect.wrapper.style.minWidth = '180px'; engineSelect.wrapper.style.marginBottom = '0';

  const { wrapper: countWrap, input: countInput } = GDI.createInputField({ label: 'Max Results', type: 'number', defaultValue: '50', min: 10, max: 200 });
  countWrap.style.flex = '0.8'; countWrap.style.minWidth = '80px'; countWrap.style.marginBottom = '0';

  configRow.append(kwWrap, typeSelect.wrapper, tldSelect.wrapper, countrySelect.wrapper, engineSelect.wrapper, countWrap);
  content.appendChild(GDI.createSection('⚙️ Scraper Settings', [configRow]));

  // --- STATUS & ACTIONS ---
  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginBottom: '16px', alignItems: 'center', flexShrink: '0' } });
  const startBtn = GDI.createButton('🚀 Start Scraping', startScraping, { variant: 'primary', fullWidth: false });
  const stopBtn = GDI.createButton('⏹ Stop', stopScraping, { variant: 'danger', fullWidth: false });
  stopBtn.style.display = 'none';

  const statusText = GDI.createElement('div', { styles: { flex: '1', fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-muted)', textAlign: 'right' }, text: 'Ready to scrape. Enter a keyword.' });

  actionRow.append(startBtn, stopBtn, statusText);
  content.appendChild(actionRow);

  // --- RESULTS TABLE ---
  const tableWrap = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', border: '1px solid var(--gdi-border)', borderRadius: window.DESIGN_TOKENS.radii.md, background: 'var(--gdi-surface)' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(tableWrap);

  // --- EXPORT ROW ---
  const exportRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' } });
  const exportCsvBtn = GDI.createButton('📊 Export CSV', exportCsv, { variant: 'secondary' });
  const sendToCrmBtn = GDI.createButton('✅ Send to CRM (Approved)', sendToCrm, { variant: 'success' });
  exportRow.append(exportCsvBtn, sendToCrmBtn);
  content.appendChild(exportRow);

  // --- LOGIC ---
  let isScraping = false;
  let results = [];
  let scrapedDomains = new Set();

  const footprints = {
    'guest_post': '"{kw}" "write for us" OR "guest post" OR "submit article" {tld}',
    'resource': '"{kw}" inurl:resources OR intitle:resources OR "helpful resources" {tld}',
    'links': '"{kw}" "useful links" OR inurl:links {tld}',
    'sponsored': '"{kw}" "sponsored post" OR "this is a sponsored post" {tld}',
    'custom': '{kw} {tld}'
  };

  const excludeDomains = ['google.com', 'facebook.com', 'twitter.com', 'instagram.com', 'youtube.com', 'linkedin.com', 'pinterest.com', 'reddit.com', 'quora.com', 'amazon.com'];

  function renderTable() {
    tableWrap.innerHTML = '';
    if (results.length === 0) {
      tableWrap.innerHTML = '<div style="padding:40px; text-align:center; color:var(--gdi-text-muted);">No prospects found yet.</div>';
      return;
    }

    const table = GDI.createElement('table', { styles: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' } });
    const thead = GDI.createElement('thead');
    thead.innerHTML = '<tr style="background:var(--gdi-surface-secondary); position:sticky; top:0;"><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">#</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">Domain</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">URL</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">Title</th></tr>';
    table.appendChild(thead);

    const tbody = GDI.createElement('tbody');
    results.forEach((r, i) => {
      const tr = GDI.createElement('tr', { styles: { borderBottom: '1px solid var(--gdi-border-light)' } });
      tr.innerHTML = `
        <td style="padding:10px; color:var(--gdi-text-muted);">${i + 1}</td>
        <td style="padding:10px; font-weight:bold; color:var(--gdi-primary);">${GDI.escapeHtml(r.domain)}</td>
        <td style="padding:10px; max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><a href="${GDI.escapeHtml(r.url)}" target="_blank" style="color:var(--gdi-text-secondary); text-decoration:none;">${GDI.escapeHtml(r.url)}</a></td>
        <td style="padding:10px; max-width:300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--gdi-text-primary);">${GDI.escapeHtml(r.title)}</td>
      `;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableWrap.appendChild(table);
  }

  function stopScraping() {
    isScraping = false;
    startBtn.style.display = 'block';
    stopBtn.style.display = 'none';
    statusText.textContent = `Stopped. Found ${results.length} targets.`;
  }

  async function startScraping() {
    const kw = kwInput.value.trim();
    if (!kw) { GDI.showNotification('Enter a keyword first!', 'warning'); return; }

    chrome.storage.sync.get({ firecrawlApiKey: '', scraperApiKey: '' }, async (settings) => {
      const fcKey = settings.firecrawlApiKey.trim();
      const scKey = settings.scraperApiKey.trim();
      const engine = engineSelect.select.value;

      if (engine === 'scraperapi' && !scKey) {
          GDI.showNotification('ScraperAPI Key missing! Add it in Settings.', 'error');
          return;
      }
      if (engine === 'firecrawl' && !fcKey) {
          GDI.showNotification('Firecrawl API Key missing! Add it in Settings.', 'error');
          return;
      }

      isScraping = true;
      results = [];
      scrapedDomains.clear();
      renderTable();

      startBtn.style.display = 'none';
      stopBtn.style.display = 'block';

      const targetCount = parseInt(countInput.value) || 50;
      const tld = tldSelect.select.value;
      const queryTemplate = footprints[typeSelect.select.value];
      const searchQuery = queryTemplate.replace(/\{kw\}/g, kw).replace(/\{tld\}/g, tld).replace(/\s+/g, ' ').trim();
      const countryCode = countrySelect.select.value;

      statusText.textContent = `Scraping Google for: ${searchQuery}`;
      
      let page = 0;
      
      while (isScraping && results.length < targetCount && page < 5) {
        // ScraperAPI can fetch up to 100 results securely at a time
        const numResults = engine === 'scraperapi' ? 100 : 50; 
        const startParam = page * numResults;
        const glParam = countryCode ? `&gl=${countryCode}` : '';
        const url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}&num=${numResults}&start=${startParam}${glParam}&hl=en&pws=0`;
        
        try {
          statusText.innerHTML = `Fetching page ${page + 1}... <span style="color:var(--gdi-primary)">(${results.length}/${targetCount} found)</span>`;
          
          let response;
          
          if (engine === 'scraperapi') {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchScraperApi', url: url, apiKey: scKey, countryCode: countryCode }, resolve);
            });
          } else if (engine === 'firecrawl') {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchFirecrawl', url: url, apiKey: fcKey }, resolve);
            });
          } else {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchHtml', url: url }, resolve);
            });
          }

          if (!response || !response.success) {
            if (response?.error === 'CAPTCHA_REQUIRED') {
              GDI.showNotification('Google blocked the request. Please solve the CAPTCHA in the new tab, then try again.', 'error');
              stopScraping();
              break;
            } else if (response?.error === 'CONSENT_REQUIRED') {
              GDI.showNotification('Google requires Cookie Consent. Please accept it in the new tab, then try again.', 'warning');
              stopScraping();
              break;
            } else {
              throw new Error(response?.error || 'Failed to fetch');
            }
          }

          const parser = new DOMParser();
          const doc = parser.parseFromString(response.html, 'text/html');

          // 1. Universal Block Detection
          if (response.html.includes('detected unusual traffic') || doc.querySelector('form[action*="CaptchaRedirect"]')) {
            GDI.showNotification('Google triggered a CAPTCHA. Please try again later or use ScraperAPI.', 'error');
            stopScraping();
            break;
          }

          // 2. UNIVERSAL LINK EXTRACTION (Works on Desktop, Mobile, and Raw HTML from APIs)
          let extractedLinks = [];
          
          doc.querySelectorAll('a[href]').forEach(link => {
              let href = link.getAttribute('href');
              if (!href || (href.startsWith('/') && !href.startsWith('/url?'))) return;
              if (href.includes('google.com') && !href.startsWith('/url?')) return;
              
              let titleEl = link.querySelector('h3, div[role="heading"]');
              if (!titleEl && link.parentElement) {
                  titleEl = link.parentElement.querySelector('h3, div[role="heading"]');
              }
              
              if (titleEl && titleEl.textContent.trim() && titleEl.textContent.trim() !== 'More results') {
                  extractedLinks.push({ link, titleEl });
              }
          });
          
          if (extractedLinks.length === 0) {
            statusText.textContent = `No results found on page ${page + 1}. Stopping.`;
            break; 
          }

          extractedLinks.forEach(({link, titleEl}) => {
              let href = link.getAttribute('href');
              
              if (href.startsWith('/url?q=')) {
                href = decodeURIComponent(href.split('/url?q=')[1].split('&')[0]);
              }
              
              if (href.startsWith('http') && !href.includes('google.com')) {
                  try {
                    const urlObj = new URL(href);
                    const domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();
                    
                    if (!excludeDomains.some(d => domain.includes(d)) && !scrapedDomains.has(domain)) {
                      scrapedDomains.add(domain);
                      results.push({
                        domain: domain,
                        url: href,
                        title: titleEl.textContent.trim()
                      });
                    }
                  } catch(e) {}
              }
          });

          renderTable();
          page++;
          
          if (isScraping && results.length < targetCount) {
            // Scraper API handles rotation, so we can go faster. Local requires a slower delay.
            const delayTime = engine === 'scraperapi' ? 500 : (engine === 'firecrawl' ? 1000 : 3000 + Math.random() * 2000);
            await new Promise(r => setTimeout(r, delayTime));
          }

        } catch (error) {
          console.error('Scraping error:', error);
          GDI.showNotification('Error during scraping. See console.', 'error');
          stopScraping();
          break;
        }
      }

      if (isScraping) stopScraping();
      statusText.textContent = `✅ Finished! Found ${results.length} unique targets.`;
    });
  }

  function exportCsv() {
    if (results.length === 0) return;
    let csv = 'Domain,URL,Title\n';
    results.forEach(r => {
      csv += `"${r.domain}","${r.url}","${r.title.replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a'); a.href = url; a.download = `auto-prospects-${Date.now()}.csv`; a.click();
    GDI.showNotification('CSV Exported!', 'success');
  }

  function sendToCrm() {
    if (results.length === 0) return;
    chrome.storage.local.get(['approvedSites', 'pbnBlacklist'], (res) => {
      const approved = res.approvedSites || [];
      const pbn = (res.pbnBlacklist || []).map(i => typeof i === 'string' ? i : i.domain);
      
      let added = 0;
      let skipped = 0;
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

      results.forEach(r => {
        if (pbn.includes(r.domain)) { skipped++; return; }
        if (!approved.some(a => a.domain === r.domain)) {
          approved.push({ domain: r.domain, emails: 'No email found', date: dateStr, status: 'Pending' });
          added++;
        }
      });

      chrome.storage.local.set({ approvedSites: approved }, () => {
        GDI.showNotification(`${added} targets sent to CRM! (${skipped} skipped PBNs)`, 'success');
      });
    });
  }

  GDI.createModal('Auto Prospect Scraper', content, { width: '900px', maxWidth: '95vw' });
}
    Object.assign(window.SEOTools, {
      advancedSEOCompare, toolAutoFeaturedImage,toolInlineArticleImages,
      advancedImageToolkit, 
      visualizeSiteStructure, 
      scrapeGoogleMaps, 
      keywordRankTracker, 
      toolImageOCR, toolAutoProspectScraper
    });
})();