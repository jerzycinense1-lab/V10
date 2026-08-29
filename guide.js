// SEO Tools Pro - Documentation UI v2

(() => {
  'use strict';

  const state = {
    navButtons: [],
    panels: [],
    activeTarget: 'guide-intro',
    searchIndex: [],
    toastTimer: null
  };

  document.addEventListener('DOMContentLoaded', () => {
    state.navButtons = Array.from(document.querySelectorAll('.guide-nav-btn'));
    state.panels = Array.from(document.querySelectorAll('.guide-panel'));

    syncTheme();
    buildSearchIndex();
    enhanceCodeBlocks();
    setupNavigation();
    setupSearch();
    setupMobileNavigation();
    setupHeaderActions();
    setupReadingProgress();
    setupKeyboardShortcuts();
    setupPagerControls();

    const initialTarget = getTargetFromHash() || 'guide-intro';
    navigateTo(initialTarget, { updateHash: false, scroll: false });
  });

  function cleanNavLabel(text = '') {
    return String(text).replace(/^[^\p{L}\p{N}]+/u, '').trim();
  }

  function getTargetFromHash() {
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    return state.panels.some(panel => panel.id === hash) ? hash : null;
  }

  function setupNavigation() {
    state.navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        navigateTo(btn.dataset.target, { updateHash: true, scroll: true });
        closeMobileNav();
      });
    });

    window.addEventListener('hashchange', () => {
      const target = getTargetFromHash();
      if (target && target !== state.activeTarget) {
        navigateTo(target, { updateHash: false, scroll: true });
      }
    });
  }

  function navigateTo(target, options = {}) {
    const { updateHash = true, scroll = true } = options;
    const targetPanel = document.getElementById(target);
    const targetButton = state.navButtons.find(btn => btn.dataset.target === target);
    if (!targetPanel || !targetButton) return;

    state.panels.forEach(panel => panel.classList.toggle('active', panel === targetPanel));
    state.navButtons.forEach(btn => {
      const active = btn === targetButton;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });

    state.activeTarget = target;
    const label = cleanNavLabel(targetButton.textContent);
    setText('breadcrumbCurrent', label);
    setText('sidebarCurrent', label);
    document.title = `${label} · SEO Tools Pro Guide`;

    if (updateHash) {
      history.pushState(null, '', `#${target}`);
    }

    updatePager(target);
    closeSearchResults();

    if (scroll) {
      const content = document.getElementById('guideContent');
      const header = document.getElementById('guideHeader');
      const top = content.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 76) - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }

    requestAnimationFrame(updateReadingProgress);
  }

  function setupPagerControls() {
    state.panels.forEach(panel => {
      if (panel.querySelector('.panel-pager')) return;
      const pager = document.createElement('div');
      pager.className = 'panel-pager';
      pager.innerHTML = `
        <button class="pager-btn prev" type="button"><small>Previous</small><span>—</span></button>
        <button class="pager-btn next" type="button"><small>Next</small><span>—</span></button>
      `;
      panel.appendChild(pager);

      pager.querySelector('.prev').addEventListener('click', () => moveSection(-1));
      pager.querySelector('.next').addEventListener('click', () => moveSection(1));
    });
  }

  function updatePager(target) {
    const idx = state.navButtons.findIndex(btn => btn.dataset.target === target);
    const panel = document.getElementById(target);
    if (!panel) return;
    const prev = panel.querySelector('.pager-btn.prev');
    const next = panel.querySelector('.pager-btn.next');
    if (!prev || !next) return;

    const prevBtn = state.navButtons[idx - 1];
    const nextBtn = state.navButtons[idx + 1];

    prev.disabled = !prevBtn;
    next.disabled = !nextBtn;
    prev.querySelector('span').textContent = prevBtn ? cleanNavLabel(prevBtn.textContent) : 'Start of guide';
    next.querySelector('span').textContent = nextBtn ? cleanNavLabel(nextBtn.textContent) : 'End of guide';
  }

  function moveSection(direction) {
    const idx = state.navButtons.findIndex(btn => btn.dataset.target === state.activeTarget);
    const next = state.navButtons[idx + direction];
    if (next) navigateTo(next.dataset.target, { updateHash: true, scroll: true });
  }

  function buildSearchIndex() {
    state.searchIndex = state.navButtons.map(btn => {
      const panel = document.getElementById(btn.dataset.target);
      const title = cleanNavLabel(btn.textContent);
      const text = (panel?.textContent || '').replace(/\s+/g, ' ').trim();
      const iconMatch = btn.textContent.trim().match(/^\S+/);
      return {
        target: btn.dataset.target,
        title,
        icon: iconMatch ? iconMatch[0] : '📄',
        text,
        haystack: `${title} ${text}`.toLowerCase()
      };
    });
  }

  function setupSearch() {
    const input = document.getElementById('guideSearch');
    const results = document.getElementById('searchResults');
    if (!input || !results) return;

    input.addEventListener('input', () => renderSearchResults(input.value));
    input.addEventListener('focus', () => renderSearchResults(input.value));

    document.addEventListener('click', event => {
      const wrap = document.getElementById('searchWrap');
      if (wrap && !wrap.contains(event.target)) closeSearchResults();
    });
  }

  function renderSearchResults(query = '') {
    const results = document.getElementById('searchResults');
    if (!results) return;

    const q = query.trim().toLowerCase();
    results.innerHTML = '';

    const matches = q
      ? state.searchIndex
          .map(item => ({ ...item, score: scoreSearch(item, q) }))
          .filter(item => item.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 10)
      : state.searchIndex.slice(0, 8).map(item => ({ ...item, score: 1 }));

    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'search-empty';
      empty.textContent = `No documentation matched “${query.trim()}”.`;
      results.appendChild(empty);
      results.classList.add('open');
      return;
    }

    matches.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'search-result';
      button.setAttribute('role', 'option');

      const icon = document.createElement('span');
      icon.className = 'search-result-icon';
      icon.textContent = item.icon;

      const copy = document.createElement('span');
      const title = document.createElement('span');
      title.className = 'search-result-title';
      title.textContent = item.title;
      const excerpt = document.createElement('span');
      excerpt.className = 'search-result-excerpt';
      excerpt.textContent = makeExcerpt(item.text, q);
      copy.append(title, excerpt);

      const go = document.createElement('span');
      go.className = 'search-result-go';
      go.textContent = '›';

      button.append(icon, copy, go);
      button.addEventListener('click', () => {
        navigateTo(item.target, { updateHash: true, scroll: true });
        const input = document.getElementById('guideSearch');
        if (input) input.value = '';
        closeSearchResults();
        document.getElementById('guideHeader')?.classList.remove('search-open');
      });
      results.appendChild(button);
    });

    results.classList.add('open');
  }

  function scoreSearch(item, query) {
    const terms = query.split(/\s+/).filter(Boolean);
    if (!terms.length) return 1;
    let score = 0;
    for (const term of terms) {
      if (item.title.toLowerCase().includes(term)) score += 8;
      if (item.haystack.includes(term)) score += 2;
      else return 0;
    }
    return score;
  }

  function makeExcerpt(text, query) {
    if (!text) return '';
    if (!query) return text.slice(0, 120) + (text.length > 120 ? '…' : '');
    const firstTerm = query.split(/\s+/).filter(Boolean)[0] || '';
    const lower = text.toLowerCase();
    const idx = lower.indexOf(firstTerm);
    const start = Math.max(0, idx > -1 ? idx - 55 : 0);
    const excerpt = text.slice(start, start + 150).trim();
    return `${start > 0 ? '…' : ''}${excerpt}${start + 150 < text.length ? '…' : ''}`;
  }

  function closeSearchResults() {
    document.getElementById('searchResults')?.classList.remove('open');
  }

  function setupMobileNavigation() {
    document.getElementById('menuBtn')?.addEventListener('click', () => {
      const opening = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', opening);
      document.getElementById('menuBtn')?.setAttribute('aria-expanded', String(opening));
    });
    document.getElementById('sidebarBackdrop')?.addEventListener('click', closeMobileNav);
  }

  function closeMobileNav() {
    document.body.classList.remove('nav-open');
    document.getElementById('menuBtn')?.setAttribute('aria-expanded', 'false');
  }

  function setupHeaderActions() {
    document.getElementById('closeBtn')?.addEventListener('click', () => window.close());

    document.getElementById('mobileSearchBtn')?.addEventListener('click', () => {
      const header = document.getElementById('guideHeader');
      header?.classList.toggle('search-open');
      if (header?.classList.contains('search-open')) {
        setTimeout(() => document.getElementById('guideSearch')?.focus(), 0);
      }
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const nextDark = !document.body.classList.contains('dark-mode');
      document.body.classList.toggle('dark-mode', nextDark);
      updateThemeButton(nextDark);
      try {
        if (chrome?.storage?.sync) chrome.storage.sync.set({ darkMode: nextDark });
        else localStorage.setItem('seo-guide-dark-mode', nextDark ? '1' : '0');
      } catch (_) {
        localStorage.setItem('seo-guide-dark-mode', nextDark ? '1' : '0');
      }
    });
  }

  function setupKeyboardShortcuts() {
    const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
    setText('searchShortcut', isMac ? '⌘ K' : 'Ctrl K');

    document.addEventListener('keydown', event => {
      const tag = event.target?.tagName?.toLowerCase();
      const editing = tag === 'input' || tag === 'textarea' || event.target?.isContentEditable;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.getElementById('guideHeader')?.classList.add('search-open');
        document.getElementById('guideSearch')?.focus();
        renderSearchResults(document.getElementById('guideSearch')?.value || '');
        return;
      }

      if (!editing && event.key === '/') {
        event.preventDefault();
        document.getElementById('guideHeader')?.classList.add('search-open');
        document.getElementById('guideSearch')?.focus();
        renderSearchResults('');
        return;
      }

      if (event.key === 'Escape') {
        closeSearchResults();
        closeMobileNav();
        document.getElementById('guideHeader')?.classList.remove('search-open');
        document.getElementById('guideSearch')?.blur();
      }

      if (!editing && event.altKey && event.key === 'ArrowLeft') {
        event.preventDefault();
        moveSection(-1);
      }
      if (!editing && event.altKey && event.key === 'ArrowRight') {
        event.preventDefault();
        moveSection(1);
      }
    });
  }

  function setupReadingProgress() {
    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress, { passive: true });
    updateReadingProgress();
  }

  function updateReadingProgress() {
    const panel = document.getElementById(state.activeTarget);
    const bar = document.getElementById('reading-progress');
    if (!panel || !bar) return;

    const headerH = document.getElementById('guideHeader')?.offsetHeight || 76;
    const rect = panel.getBoundingClientRect();
    const panelTop = window.scrollY + rect.top - headerH;
    const panelHeight = Math.max(1, panel.offsetHeight - window.innerHeight + headerH + 30);
    const progress = Math.max(0, Math.min(1, (window.scrollY - panelTop) / panelHeight));
    bar.style.width = `${progress * 100}%`;
  }

  function enhanceCodeBlocks() {
    document.querySelectorAll('pre.code-block').forEach(pre => {
      if (pre.parentElement?.classList.contains('code-shell')) return;
      const shell = document.createElement('div');
      shell.className = 'code-shell';
      pre.parentNode.insertBefore(shell, pre);
      shell.appendChild(pre);

      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'code-copy';
      copy.textContent = 'Copy code';
      copy.addEventListener('click', async () => {
        const text = pre.innerText;
        const ok = await copyText(text);
        copy.textContent = ok ? 'Copied ✓' : 'Copy failed';
        showToast(ok ? 'Code copied to clipboard.' : 'Could not copy code.');
        setTimeout(() => { copy.textContent = 'Copy code'; }, 1400);
      });
      shell.appendChild(copy);
    });
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (_) {
        return false;
      }
    }
  }

  function showToast(message) {
    const toast = document.getElementById('guideToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function syncTheme() {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
        chrome.storage.sync.get(['darkMode', 'themePrimary'], res => {
          document.body.classList.toggle('dark-mode', Boolean(res.darkMode));
          updateThemeButton(Boolean(res.darkMode));
          if (res.themePrimary) applyThemeColor(res.themePrimary);
        });

        chrome.storage.onChanged.addListener((changes, area) => {
          if (area !== 'sync') return;
          if (changes.darkMode) {
            const dark = Boolean(changes.darkMode.newValue);
            document.body.classList.toggle('dark-mode', dark);
            updateThemeButton(dark);
          }
          if (changes.themePrimary?.newValue) applyThemeColor(changes.themePrimary.newValue);
        });
        return;
      }
    } catch (_) {}

    const dark = localStorage.getItem('seo-guide-dark-mode') === '1' ||
      (!localStorage.getItem('seo-guide-dark-mode') && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
    document.body.classList.toggle('dark-mode', dark);
    updateThemeButton(dark);
  }

  function updateThemeButton(dark) {
    const btn = document.getElementById('themeToggleBtn');
    if (!btn) return;
    btn.textContent = dark ? '☀️' : '🌙';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = dark ? 'Light mode' : 'Dark mode';
  }

  function applyThemeColor(color) {
    const normalized = normalizeHex(color);
    if (!normalized) return;

    let styleEl = document.getElementById('gdi-guide-theme-override');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'gdi-guide-theme-override';
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = `
      :root {
        --primary: ${normalized};
        --primary-dark: ${adjustColor(normalized, -24)};
        --primary-light: ${hexToRgba(normalized, .13)};
        --primary-gradient: linear-gradient(135deg, #172554 0%, ${adjustColor(normalized, -18)} 55%, ${normalized} 100%);
      }
      body.dark-mode {
        --primary: ${adjustColor(normalized, 38)};
        --primary-dark: ${adjustColor(normalized, 55)};
        --primary-light: ${hexToRgba(normalized, .18)};
        --primary-gradient: linear-gradient(135deg, #0B1220 0%, ${adjustColor(normalized, -24)} 58%, ${normalized} 100%);
      }
    `;
  }

  function normalizeHex(value) {
    const raw = String(value || '').trim().replace('#', '');
    if (/^[0-9a-f]{3}$/i.test(raw)) {
      return `#${raw.split('').map(ch => ch + ch).join('')}`.toUpperCase();
    }
    if (/^[0-9a-f]{6}$/i.test(raw)) return `#${raw}`.toUpperCase();
    return null;
  }

  function adjustColor(hex, amount) {
    const normalized = normalizeHex(hex);
    if (!normalized) return hex;
    const raw = normalized.slice(1);
    const values = [0, 2, 4].map(i => Math.max(0, Math.min(255, parseInt(raw.slice(i, i + 2), 16) + amount)));
    return `#${values.map(v => v.toString(16).padStart(2, '0')).join('')}`;
  }

  function hexToRgba(hex, alpha) {
    const normalized = normalizeHex(hex);
    if (!normalized) return `rgba(37,99,235,${alpha})`;
    const raw = normalized.slice(1);
    const r = parseInt(raw.slice(0, 2), 16);
    const g = parseInt(raw.slice(2, 4), 16);
    const b = parseInt(raw.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  }
})();
