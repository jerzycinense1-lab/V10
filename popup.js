/**
 * SEO Tools Pro - Popup Script v5.2
 * - Zero Bloat: Tools are strictly lazy-loaded via messages to content.js
 * - Contains ONLY popup UI management and basic extension functions.
 */

let appSettings = {};
let customTemplates = {};
let customShortcuts = { search: '/', templates: 't', settings: 's', darkMode: 'd' };
let disabledTools = [];
let windowState = {
  currentTabId: null,
  currentDomain: '',
  currentUrl: '',
};

function applyThemeToPopup(primary, accent) {
  let style = document.getElementById('custom-theme-overrides');
  if (!style) {
    style = document.createElement('style');
    style.id = 'custom-theme-overrides';
    document.head.appendChild(style);
  }
  style.textContent = `
    :root {
      ${primary ? `--primary: ${primary} !important; --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${primary} 100%) !important;` : ''}
      ${accent ? `--accent: ${accent} !important;` : ''}
    }
    body.dark-mode {
      ${primary ? `--primary: ${primary} !important; --primary-gradient: linear-gradient(135deg, #0F172A 0%, ${primary} 100%) !important;` : ''}
      ${accent ? `--accent: ${accent} !important;` : ''}
    }
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  initExtension();
});

async function initExtension() {
  await loadSettings();
  await loadTemplates();
  await updateCurrentSite();
  renderCustomTemplates();
  setupEventListeners();
  setupCollapsibleGroups();
  applyContextAwareSorting();
  setupPinning();
  setupKeyboardShortcuts();
  updateToolCount();
  checkDarkMode();
  setupRoleToggle();
  console.log('🚀 SEO Tools Pro v5.2 - Ready');
}

async function loadSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({
      userName: 'Jonathan Harris', userEmail: 'jonathn.p.harris@gmail.com', userPhone: '9928524796', userLinkedin: 'https://linkedin.com/in/jonathan-harris',
      defaultCurrency: 'USD', defaultAmount: '50', darkMode: false, themePrimary: '#2563EB', themeAccent: '#F59E0B', favorites: [], compactMode: false, enableWidget: false, recentlyUsed: [], widgetPosition: 'top', widgetAutoExpand: true, widgetRole: 'auto', ocrApiKey: 'helloworld', claudeApiKey: '', customApis: [],
      disabledTools: [], customShortcuts: { search: '/', templates: 't', settings: 's', darkMode: 'd' }
    }, (settings) => {
      appSettings = settings;
      customShortcuts = settings.customShortcuts;
      disabledTools = settings.disabledTools;

      if (settings.compactMode) document.body.classList.add('compact-mode');
      applyThemeToPopup(settings.themePrimary, settings.themeAccent);
      
      // Load disabled tools using bulletproof CSS
      hideDisabledTools();
      renderRecentlyUsed();
      
      resolve(settings);
    });
  });
}

// BULLETPROOF HIDING ENGINE
function hideDisabledTools() {
    let style = document.getElementById('disabled-tools-override');
    if (!style) {
        style = document.createElement('style');
        style.id = 'disabled-tools-override';
        document.head.appendChild(style);
    }
    
    // Inject !important CSS rules to forcibly hide tools regardless of JS state
    let css = '';
    disabledTools.forEach(id => {
        css += `.tool-btn[data-action="${id}"], .tool-btn[data-url="${id}"], .tool-btn[id="${id}"] { display: none !important; }\n`;
    });
    style.textContent = css;

    // Check if a tool group is now empty, and hide the group header if it is
    document.querySelectorAll('.tool-group').forEach(group => {
        if (group.id === 'grp-pinned' || group.id === 'custom-templates-group') return;
        
        let hasVisible = false;
        group.querySelectorAll('.tool-btn').forEach(btn => {
            const actionId = btn.dataset.action || btn.dataset.url || btn.id;
            if (!disabledTools.includes(actionId)) {
                hasVisible = true;
            }
        });
        
        group.style.display = hasVisible ? 'block' : 'none';
    });
    
    // Refresh associated lists to ensure disabled tools disappear
    if (typeof renderFavorites === 'function') renderFavorites();
    if (typeof renderRecentlyUsed === 'function') renderRecentlyUsed();
}

async function loadTemplates() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({ customTemplates: {} }, (result) => {
      customTemplates = result.customTemplates || {};
      resolve(customTemplates);
    });
  });
}

async function updateCurrentSite() {
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab?.url) {
        try {
          const url = new URL(tab.url);
          windowState.currentDomain = url.hostname.replace(/^www\./, '');
          windowState.currentUrl = tab.url;
          windowState.currentTabId = tab.id;
          document.getElementById('currentDomain').textContent = windowState.currentDomain;
        } catch (e) { document.getElementById('currentDomain').textContent = 'N/A'; }
      } else { document.getElementById('currentDomain').textContent = 'N/A'; }
      resolve();
    });
  });
}

function setupCollapsibleGroups() {
  const savedState = JSON.parse(localStorage.getItem('gdi-collapsed-groups') || '{}');
  document.querySelectorAll('.tool-group').forEach((group) => {
    if (group.querySelector('#favorites-grid') || group.id === 'custom-templates-group') return;
    const header = group.querySelector('h3');
    if (!header) return;
    const groupId = 'group-' + header.textContent.replace(/[^a-z0-9]/gi, '-').toLowerCase();
    if (savedState[groupId]) group.classList.add('collapsed');
    header.addEventListener('click', () => {
      group.classList.toggle('collapsed');
      savedState[groupId] = group.classList.contains('collapsed');
      localStorage.setItem('gdi-collapsed-groups', JSON.stringify(savedState));
    });
  });
}

function applyContextAwareSorting() {
  const url = windowState.currentUrl || '';
  if (!url) return;
  const suggestions = [];
  if (url.includes('google.com/maps') || url.includes('maps.google.com')) suggestions.push('maps-scraper', 'local-keyword-finder');
  else if (url.includes('google.com/search')) suggestions.push('bulk-google-domains', 'serp-preview', 'searchoperators');
  else if (url.match(/linkedin\.com|facebook\.com|twitter\.com|x\.com|instagram\.com|youtube\.com/)) suggestions.push('social-extract', 'social-preview');
  else if (url.match(/\/blog|\/article|\/news/)) suggestions.push('content-analyzer', 'keyword-density', 'analyze-headings');
  
  suggestions.reverse().forEach(action => {
    if (disabledTools.includes(action)) return; // Skip if disabled
    const btn = document.querySelector(`.tool-btn[data-action="${action}"]`);
    if (btn) {
      const grid = btn.closest('.tool-grid');
      const group = btn.closest('.tool-group');
      if (grid && group) {
        grid.prepend(btn);
        group.parentElement.prepend(group);
        btn.classList.add('suggested');
        group.classList.remove('collapsed');
      }
    }
  });
}

function showButtonSuccess(btn, successMsg = '✅ Copied!') {
  if (!btn || btn.classList.contains('btn-success')) return;
  const originalText = btn.innerHTML;
  const originalWidth = btn.offsetWidth;
  btn.style.width = originalWidth + 'px';
  btn.classList.add('btn-success');
  btn.innerHTML = successMsg;
  setTimeout(() => {
    btn.classList.remove('btn-success');
    btn.innerHTML = originalText;
    btn.style.width = '';
  }, 1500);
}

function trackRecent(action, name) {
  if (!appSettings.recentlyUsed) appSettings.recentlyUsed = [];
  let cleanName = name.replace('★', '').trim();
  cleanName = cleanName.replace(/^[\u2700-\u27BF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, '').trim();
  if (!cleanName) cleanName = name.trim();
  const existingIdx = appSettings.recentlyUsed.findIndex(r => r.action === action);
  if (existingIdx > -1) appSettings.recentlyUsed.splice(existingIdx, 1);
  appSettings.recentlyUsed.unshift({ action, name: cleanName });
  if (appSettings.recentlyUsed.length > 5) appSettings.recentlyUsed.pop();
  chrome.storage.sync.set({ recentlyUsed: appSettings.recentlyUsed });
  renderRecentlyUsed();
}

function renderRecentlyUsed() {
  const row = document.getElementById('recentlyUsedRow');
  if (!row) return;
  
  const activeRecent = (appSettings.recentlyUsed || []).filter(item => !disabledTools.includes(item.action));
  if (activeRecent.length === 0) { row.style.display = 'none'; return; }
  
  row.style.display = 'flex';
  row.innerHTML = '<span style="font-size:10px;color:var(--text-muted);display:flex;align-items:center;margin-right:4px;">⏱️ RECENT:</span>';
  activeRecent.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'ru-btn';
    btn.textContent = item.name;
    btn.addEventListener('click', () => {
      const targetBtn = document.querySelector(`.tool-btn[data-action="${item.action}"], .tool-btn[data-url="${item.action}"]`);
      if (targetBtn) targetBtn.click();
    });
    row.appendChild(btn);
  });
}

function setupEventListeners() {
  document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => btn.addEventListener('click', handleTabSwitch));
  document.querySelectorAll('.sub-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.dataset.target;
      const activeTabBtn = document.querySelector('.tab-btn.active');
      if (!activeTabBtn) return;
      const tabId = activeTabBtn.dataset.tab;
      const tabContent = document.getElementById(tabId);
      if (tabContent) {
        tabContent.querySelectorAll('.tool-group').forEach(group => {
          if (group.id === targetId) { group.style.display = 'block'; group.classList.remove('collapsed'); } 
          else { group.style.display = 'none'; }
        });
        document.querySelector('.content').scrollTop = 0;
      }
    });
  });

  document.querySelectorAll('.tool-btn[data-action]').forEach(btn => btn.addEventListener('click', handleToolClick));
  document.querySelectorAll('.tool-btn.external').forEach(btn => btn.addEventListener('click', handleExternalLink));

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
    let currentSearchIndex = -1;
    searchInput.addEventListener('keydown', (e) => {
      const isSearching = searchInput.value.trim() !== '';
      const visibleTools = Array.from(document.querySelectorAll('.tool-btn:not(.hidden)')).filter(btn => !disabledTools.includes(btn.dataset.action || btn.dataset.url || btn.id));
      const activeTools = isSearching ? visibleTools : visibleTools.filter(btn => {
          const tab = btn.closest('.tab-content');
          return tab && tab.style.display !== 'none' && tab.classList.contains('active');
      });
      if (activeTools.length === 0) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); currentSearchIndex = (currentSearchIndex + 1) % activeTools.length; updateSearchFocus(activeTools); } 
      else if (e.key === 'ArrowUp') { e.preventDefault(); currentSearchIndex = (currentSearchIndex - 1 + activeTools.length) % activeTools.length; updateSearchFocus(activeTools); } 
      else if (e.key === 'Enter') { e.preventDefault(); if (currentSearchIndex >= 0 && activeTools[currentSearchIndex]) activeTools[currentSearchIndex].click(); else if (activeTools.length > 0) activeTools[0].click(); }
    });
    function updateSearchFocus(tools) {
      document.querySelectorAll('.tool-btn.keyboard-focus').forEach(b => b.classList.remove('keyboard-focus'));
      if (currentSearchIndex >= 0 && tools[currentSearchIndex]) {
        const btn = tools[currentSearchIndex];
        btn.classList.add('keyboard-focus');
        btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }

  const safeClick = (id, handler) => { const el = document.getElementById(id); if (el) el.addEventListener('click', handler); };
  safeClick('copyDomainBtn', () => {
    const domain = document.getElementById('currentDomain')?.textContent;
    if (domain && domain !== 'N/A') {
      navigator.clipboard.writeText(domain).then(() => { showNotification('✅ Domain copied!', 'success'); showButtonSuccess(document.getElementById('copyDomainBtn')); }).catch(() => showNotification('Failed to copy', 'error'));
    }
  });
  safeClick('viewToggleBtn', () => { document.body.classList.toggle('compact-mode'); appSettings.compactMode = document.body.classList.contains('compact-mode'); chrome.storage.sync.set({ compactMode: appSettings.compactMode }); });
  safeClick('guideBtn', () => { window.open(chrome.runtime.getURL('guide.html')); });
  safeClick('templatesBtn', () => { if (chrome.runtime.openOptionsPage) chrome.runtime.openOptionsPage(); else window.open(chrome.runtime.getURL('options.html')); });
  safeClick('settingsBtn', () => { window.open(chrome.runtime.getURL('settings.html')); });
  safeClick('cloudBackupBtn', cloudBackupToGoogleSheets);
  const notifClose = document.querySelector('.notification-close');
  if (notifClose) notifClose.addEventListener('click', hideNotification);

  // REAL-TIME SYNC LISTENER (Catches changes if popup stays open while settings are modified)
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync') {
      if (changes.disabledTools) {
        disabledTools = changes.disabledTools.newValue || [];
        hideDisabledTools();
        updateToolCount();
      }
      if (changes.customShortcuts) {
        customShortcuts = changes.customShortcuts.newValue || customShortcuts;
      }
    }
  });
}

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    const searchKey = customShortcuts.search || '/';
    const tempKey = customShortcuts.templates || 't';
    const setKey = customShortcuts.settings || 's';
    const darkKey = customShortcuts.darkMode || 'd';

    if (e.key.toLowerCase() === searchKey.toLowerCase() && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
    }
    if (e.key === 'Escape') {
        const si = document.getElementById('searchInput');
        if (document.activeElement === si) {
            si.value = '';
            si.dispatchEvent(new Event('input'));
            si.blur();
        }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === tempKey.toLowerCase()) { e.preventDefault(); document.getElementById('templatesBtn')?.click(); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === setKey.toLowerCase()) { e.preventDefault(); window.open(chrome.runtime.getURL('settings.html')); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === darkKey.toLowerCase()) { e.preventDefault(); appSettings.darkMode = !appSettings.darkMode; chrome.storage.sync.set({ darkMode: appSettings.darkMode }); checkDarkMode(); }
  });
}

function checkDarkMode() {
  if (appSettings.darkMode) document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');
}

function handleTabSwitch(e) {
  const btn = e.currentTarget;
  const tabId = btn.dataset.tab;
  if (!tabId) return;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const targetTab = document.getElementById(tabId);
  if (targetTab) {
    targetTab.classList.add('active');
    targetTab.querySelectorAll('.tool-group').forEach(group => { 
        // Only show group if it has visible tools
        let hasVisible = false;
        group.querySelectorAll('.tool-btn').forEach(b => {
            const actId = b.dataset.action || b.dataset.url || b.id;
            if (!disabledTools.includes(actId)) hasVisible = true;
        });
        if (hasVisible) group.style.display = 'block'; 
    });
  }
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('hidden'));
  if (tabId === 'favorites' && typeof renderFavorites === 'function') renderFavorites();
}

function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase().trim();
  const isSearching = searchTerm !== '';
  document.querySelectorAll('.tab-content').forEach(tab => {
    if (isSearching) { if (tab.id !== 'favorites') tab.style.display = 'block'; else tab.style.display = 'none'; } 
    else { tab.style.display = ''; }
  });

  const toolGroups = document.querySelectorAll('.tool-group');
  toolGroups.forEach(group => {
    if (group.querySelector('#favorites-grid')) return;
    const categoryTitle = group.querySelector('h3')?.textContent.toLowerCase() || '';
    const tools = group.querySelectorAll('.tool-btn');
    let visibleCount = 0;
    tools.forEach(tool => {
      const toolName = tool.textContent.toLowerCase();
      const actionId = tool.dataset.action || tool.dataset.url || tool.id || '';
      
      // Never show disabled tools in search
      if (disabledTools.includes(actionId)) {
          tool.classList.add('hidden');
          return;
      }

      if (toolName.includes(searchTerm) || actionId.toLowerCase().includes(searchTerm) || (categoryTitle.includes(searchTerm) && isSearching)) {
        tool.classList.remove('hidden'); 
        visibleCount++;
      } else { 
        tool.classList.add('hidden'); 
      }
    });
    
    if (isSearching) {
      group.style.display = visibleCount === 0 ? 'none' : 'block'; group.classList.remove('collapsed');
    } else {
      const activeSubBtn = document.querySelector('.sub-btn.active');
      if (activeSubBtn) { group.style.display = (group.id === activeSubBtn.dataset.target && visibleCount > 0) ? 'block' : 'none'; } 
      else {
        group.style.display = visibleCount === 0 ? 'none' : ''; 
        const header = group.querySelector('h3');
        if (header && visibleCount > 0) {
          const savedState = JSON.parse(localStorage.getItem('gdi-collapsed-groups') || '{}');
          const groupId = 'group-' + header.textContent.replace(/[^a-z0-9]/gi, '-').toLowerCase();
          if (savedState[groupId]) group.classList.add('collapsed');
        }
      }
    }
  });

  if (typeof currentSearchIndex !== 'undefined') currentSearchIndex = -1;
  document.querySelectorAll('.tool-btn.keyboard-focus').forEach(b => b.classList.remove('keyboard-focus'));

  if (!isSearching) {
    const activeTabBtn = document.querySelector('.tab-btn.active');
    if (activeTabBtn) {
      const tabId = activeTabBtn.dataset.tab;
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
    }
  }
}

async function handleToolClick(e) {
  const btn = e.currentTarget;
  const action = btn.dataset.action;
  if (!action) return;
  
  if (action === 'bulk-url') { window.open(chrome.runtime.getURL('bulk-url-opener.html'), '_blank'); return; }
  if (action === 'password-manager') { window.open(chrome.runtime.getURL('password-manager.html'), '_blank'); return; }

  // Restricted Domain Protection for Modals
  const restrictedDomains = ['docs.google.com', 'sheets.google.com', 'slides.google.com', 'drive.google.com', 'chrome://', 'edge://'];
  const isRestricted = restrictedDomains.some(d => (windowState.currentUrl || '').includes(d));

  // 🔥 FIX: Added 'social-scheduler' to modal tools
  const modalTools = [
    'advanced-text-compare', 'image-toolkit', 'html-cleaner', 'report-builder', 
    'auto-prospect-scraper', 'ai-meta-generator', 'alt-generator', 'title-generator', 
    'generate-topics', 'social-preview', 'image-downloader', 'link-prospects', 
    'resource-pages', 'local-keyword-finder', 'hreflang-generator', 'audit-checklist', 
    'citation-finder', 'contact-form', 'send-article', 'send-quick-article', 
    'send-invoice', 'cancel', 'advance-payment', 'payment-paypal', 'payment-gcash', 
    'article-followup', 'second-followup', 'final-notice', 'bulk-currency', 
    'currency-copier', 'searchoperators', 'email-extract', 'social-extract', 
    'domainextract', 'linkextract', 'urlslug', 'whatsapp-link', 'multi-device',
    'image-creator', 'image-resizer', 'image-cropper', 'image-filters',
    'image-watermark', 'image-converter', 'image-optimizer', 'image-exif',
    'image-base64', 'image-analyzer', 'image-sources', 'auto-featured-image', 'inline-article-images',
    'social-scheduler' 
  ];

  if (isRestricted && modalTools.includes(action)) {
    showNotification('⚠️ Google Workspace blocks extensions from opening windows. Please switch to a normal webpage to use this tool!', 'warning');
    return;
  }
  
  trackRecent(action, btn.textContent);
  btn.classList.add('loading');
  
  try {
    if (!windowState.currentTabId) await updateCurrentSite();
    
    const response = await sendMessageToContent({
      action: action,
      settings: appSettings,
      templates: customTemplates
    });
    
    if (response?.success) {
      showNotification(response.message || '✅ Tool executed!', 'success');
      showButtonSuccess(btn, '✅ Done!');
      
      if (modalTools.includes(action) || action.startsWith('custom-')) {
        setTimeout(() => window.close(), 400); 
      }
    } else {
      executeToolDirect(action);
    }
  } catch (error) {
    console.error('Tool execution error:', error);
    executeToolDirect(action);
  } finally {
    btn.classList.remove('loading');
  }
}

function handleExternalLink(e) {
  const url = e.currentTarget.dataset.url;
  if (url) {
    chrome.tabs.create({ url });
    showNotification('Opening external link...', 'success');
  }
}

function sendMessageToContent(message) {
  return new Promise((resolve) => {
    if (!windowState.currentTabId) {
      resolve({ success: false });
      return;
    }
    
    chrome.tabs.sendMessage(windowState.currentTabId, message, (response) => {
      if (chrome.runtime.lastError || (response && response.requireInjection) || (response && response.requireAdvanced)) {
        const filesToInject = [];
        if (chrome.runtime.lastError || (response && response.requireInjection)) {
            filesToInject.push('utils.js', 'seo-tools.js', 'content.js');
        }
        
        // 🔥 FIX: Added 'social-scheduler' to advanced tools injection router
        const advancedTools = [
            'advanced-text-compare', 'image-toolkit', 'maps-scraper', 'site-structure', 
            'keyword-rank-tracker', 'image-ocr', 'auto-featured-image', 'inline-article-images', 'html-cleaner', 'auto-prospect-scraper',
            'image-creator', 'image-resizer', 'image-cropper', 'image-filters',
            'image-watermark', 'image-converter', 'image-optimizer', 'image-exif',
            'image-base64', 'image-analyzer', 'image-sources', 'social-scheduler'
        ];
        if (advancedTools.includes(message.action) || (response && response.requireAdvanced)) {
            if (!filesToInject.includes('tools-advanced.js')) filesToInject.push('tools-advanced.js');
        }
        
        chrome.scripting.executeScript({
          target: { tabId: windowState.currentTabId },
          files: filesToInject
        }, () => {
          if (chrome.runtime.lastError) {
             console.error("Injection failed:", chrome.runtime.lastError);
             showNotification('⚠️ Browser security blocked the tool on this specific page. Try on a different tab.', 'error');
             resolve({ success: false });
             return;
          }
          setTimeout(() => { chrome.tabs.sendMessage(windowState.currentTabId, message, resolve); }, 150);
        });
      } else {
        resolve(response);
      }
    });
  });
}

function executeToolDirect(action) {
  const domain = windowState.currentDomain || '';
  const url = windowState.currentUrl || '';
  const encodedDomain = encodeURIComponent(domain);
  const encodedUrl = encodeURIComponent(url);

  const toolUrls = {
    'wayback': `https://web.archive.org/web/*/${url}`,
    'whois': `https://www.whois.com/whois/${encodedDomain}`,
    'pingdom': `https://tools.pingdom.com/?url=${encodedUrl}`,
    'pagespeed': `https://developers.google.com/speed/pagespeed/insights/?url=${encodedUrl}`,
    'mobile-friendly': `https://search.google.com/test/mobile-friendly?url=${encodedUrl}`,
    'schema': `https://validator.schema.org/#url=${encodedUrl}`,
    'richresults': `https://search.google.com/test/rich-results?url=${encodedUrl}`,
    'amp': `https://search.google.com/test/amp?url=${encodedUrl}`,
    'authority': `https://www.semrush.com/free-tools/website-authority-checker/?url=${encodedDomain}`,
    'spamscore': `https://websiteseochecker.com/spam-score-checker/?url=${encodedDomain}`,
    'domainrating': `https://ahrefs.com/website-authority-checker/?input=${encodedDomain}`,
    'traffic': `https://ahrefs.com/traffic-checker/?input=${encodedDomain}&mode=subdomains`,
    'advsearch': 'https://www.google.com/advanced_search',
  };

  if (toolUrls[action]) {
    if (action === 'metrics') {
      ['authority', 'spamscore', 'domainrating', 'traffic'].forEach(tool => {
        if (toolUrls[tool]) chrome.tabs.create({ url: toolUrls[tool], active: false });
      });
      showNotification('Opening all metrics tools...', 'success');
    } else if (toolUrls[action]) {
      chrome.tabs.create({ url: toolUrls[action] });
      showNotification('Opening tool...', 'success');
    }
  }
}

function cloudBackupToGoogleSheets() {
  const btn = document.getElementById('cloudBackupBtn');
  if (btn) btn.textContent = "⏳ Backing up...";
  chrome.storage.sync.get({ sheetsWebhookUrl: '' }, (settings) => {
    const WEB_APP_URL = settings.sheetsWebhookUrl.trim();
    if (!WEB_APP_URL) {
      showNotification('❌ Please set your Google Sheets Webhook URL in Settings -> API Integrations.', 'error');
      if (btn) btn.textContent = "☁️ Cloud Backup to Sheets";
      return;
    }
    chrome.storage.local.get(null, (allData) => {
      fetch(WEB_APP_URL, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(allData)
      }).then(response => response.json()).then(result => {
        showNotification('✅ Full Database backed up to Google Sheets!', 'success');
        if (btn) btn.textContent = "☁️ Cloud Backup to Sheets";
      }).catch(err => {
        console.error("Backup failed:", err);
        showNotification('❌ Cloud backup failed.', 'error');
        if (btn) btn.textContent = "☁️ Cloud Backup to Sheets";
      });
    });
  });
}

function renderCustomTemplates() {
  const group = document.getElementById('custom-templates-group');
  const grid = document.getElementById('custom-templates-grid');
  const subBtn = document.querySelector('.sub-btn[data-target="custom-templates-group"]');
  if (!group || !grid) return;
  const templates = Object.values(customTemplates);
  if (templates.length === 0) { group.style.display = 'none'; if (subBtn) subBtn.style.display = 'none'; return; }
  
  grid.innerHTML = '';
  let visibleCount = 0;
  
  templates.forEach(t => {
    if (!disabledTools.includes(t.id)) {
        const btn = document.createElement('button');
        btn.className = 'tool-btn'; btn.dataset.action = t.id; btn.textContent = `📝 ${t.name}`; btn.title = t.description || 'Custom Template';
        grid.appendChild(btn);
        visibleCount++;
    }
  });
  
  if (visibleCount > 0) {
      group.style.display = 'block'; 
      if (subBtn) subBtn.style.display = 'block'; 
  } else {
      group.style.display = 'none'; 
      if (subBtn) subBtn.style.display = 'none'; 
  }
}

function setupPinning() {
  const allTools = document.querySelectorAll('.tool-btn[data-action], .tool-btn.external');
  allTools.forEach(btn => {
    if (btn.querySelector('.pin-btn')) return;
    const actionId = btn.dataset.action || btn.dataset.url;
    const isPinned = appSettings.favorites?.includes(actionId);
    const pinBtn = document.createElement('button');
    pinBtn.className = `pin-btn ${isPinned ? 'pinned' : ''}`; pinBtn.innerHTML = '★'; pinBtn.title = isPinned ? 'Unpin from Favorites' : 'Pin to Favorites';
    pinBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!appSettings.favorites) appSettings.favorites = [];
      const index = appSettings.favorites.indexOf(actionId);
      if (index > -1) { appSettings.favorites.splice(index, 1); pinBtn.classList.remove('pinned'); pinBtn.title = 'Pin to Favorites'; } 
      else { appSettings.favorites.push(actionId); pinBtn.classList.add('pinned'); pinBtn.title = 'Unpin from Favorites'; }
      chrome.storage.sync.set({ favorites: appSettings.favorites }, () => {
        renderFavorites(); chrome.runtime.sendMessage({ action: 'refreshContextMenu' }).catch(() => {});
      });
    });
    btn.appendChild(pinBtn);
  });
  renderFavorites();
}

function renderFavorites() {
  const grid = document.getElementById('favorites-grid');
  if (!grid) return;
  grid.innerHTML = '';
  if (!appSettings.favorites || appSettings.favorites.length === 0) return;
  appSettings.favorites.forEach(actionId => {
    if(disabledTools.includes(actionId)) return;

    const originalBtn = document.querySelector(`.tool-btn[data-action="${actionId}"], .tool-btn[data-url="${actionId}"]`);
    if (originalBtn) {
      const clonedBtn = originalBtn.cloneNode(true);
      clonedBtn.style.display = ''; // Clear inline styles
      if (clonedBtn.dataset.action) clonedBtn.addEventListener('click', handleToolClick);
      else if (clonedBtn.dataset.url) clonedBtn.addEventListener('click', handleExternalLink);
      const clonePinBtn = clonedBtn.querySelector('.pin-btn');
      if (clonePinBtn) {
        clonePinBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const originalPinBtn = originalBtn.querySelector('.pin-btn');
          if (originalPinBtn) originalPinBtn.click();
        });
      }
      grid.appendChild(clonedBtn);
    }
  });
}

function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification');
  const messageEl = notification.querySelector('.notification-message');
  messageEl.textContent = message; notification.className = 'notification show';
  if (type === 'error') notification.classList.add('error');
  if (type === 'warning') notification.classList.add('warning');
  clearTimeout(notification._timeout);
  notification._timeout = setTimeout(() => hideNotification(), 3500);
}

function hideNotification() { document.getElementById('notification').classList.remove('show'); }

function updateToolCount() {
  const visibleTools = document.querySelectorAll('.tool-btn[data-action]:not([style*="display: none"]), .tool-btn.external:not([style*="display: none"])').length;
  const countElement = document.getElementById('toolCount');
  if (countElement) countElement.textContent = `${visibleTools} tools`;
}

function setupRoleToggle() {
  const roleSelect = document.getElementById('roleSelect');
  if (!roleSelect) return;
  const SENIOR_SEO_PASSWORD = "admin"; 

  const applyRole = (role) => {
    roleSelect.value = role;
    document.body.setAttribute('data-role', role);
    chrome.storage.local.set({ userRole: role });
    const favTab = document.querySelector('.tab-btn[data-tab="favorites"]');
    if (favTab) favTab.click();
    if (typeof updateToolCount === 'function') updateToolCount();
    showNotification(`Profile switched to ${role === 'senior-seo' ? 'Senior SEO' : 'Link Builder'}`, 'info');
  };

  chrome.storage.local.get({ userRole: 'link-builder' }, (result) => { applyRole(result.userRole); });

  roleSelect.addEventListener('change', (e) => {
    const newRole = e.target.value;
    if (newRole === 'senior-seo') {
      roleSelect.value = 'link-builder'; 
      const content = document.createElement('div');
      const wrapper = document.createElement('div');
      wrapper.style.marginBottom = '16px';
      const label = document.createElement('label');
      label.textContent = 'Enter Senior SEO Password';
      label.style.cssText = 'display:block; font-size:12px; font-weight:bold; margin-bottom:6px; color:var(--text-primary);';
      const input = document.createElement('input');
      input.type = 'password'; input.placeholder = '••••••••';
      input.style.cssText = 'width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--border); font-family:monospace;';
      wrapper.appendChild(label); wrapper.appendChild(input);
      
      const errorMsg = document.createElement('div');
      errorMsg.style.cssText = 'color: #EF4444; font-size: 13px; font-weight: bold; margin-bottom: 16px; display: none;';
      errorMsg.textContent = '❌ Incorrect password. Access denied.';
      
      const btnRow = document.createElement('div');
      btnRow.style.cssText = 'display: flex; gap: 10px;';
      
      content.appendChild(wrapper); content.appendChild(errorMsg); content.appendChild(btnRow);
      
      let isAuthenticated = false;
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed; inset:0; background:rgba(0,0,0,0.6); display:flex; align-items:center; justify-content:center; z-index:99999;';
      
      const modal = document.createElement('div');
      modal.style.cssText = 'background:var(--surface); padding:24px; border-radius:16px; width:400px; box-shadow:0 10px 25px rgba(0,0,0,0.2);';
      
      const title = document.createElement('h2');
      title.textContent = '🔒 Authentication Required';
      title.style.cssText = 'margin:0 0 16px 0; font-size:18px; color:var(--text-primary);';
      modal.appendChild(title); modal.appendChild(content); overlay.appendChild(modal); document.body.appendChild(overlay);

      const closeModal = () => { overlay.remove(); if (!isAuthenticated) roleSelect.value = 'link-builder'; };

      const submitAuth = () => {
        if (input.value === SENIOR_SEO_PASSWORD) { isAuthenticated = true; closeModal(); applyRole('senior-seo'); } 
        else { errorMsg.style.display = 'block'; input.value = ''; input.focus(); }
      };
      
      const cancelBtn = document.createElement('button');
      cancelBtn.textContent = 'Cancel'; cancelBtn.className = 'btn-secondary'; cancelBtn.style.flex = '1'; cancelBtn.onclick = closeModal;
      
      const submitBtn = document.createElement('button');
      submitBtn.textContent = 'Unlock'; submitBtn.className = 'btn-primary'; submitBtn.style.flex = '1'; submitBtn.onclick = submitAuth;
      
      btnRow.appendChild(cancelBtn); btnRow.appendChild(submitBtn);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitAuth(); });
      setTimeout(() => input.focus(), 100);
      
    } else {
      applyRole(newRole);
    }
  });
}