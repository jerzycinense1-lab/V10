// ==================== BULK URL OPENER MANAGER v1.2 FINAL ====================

(function() {
  'use strict';

  // ==================== THEME SYNC SYSTEM ====================

  function applyThemeColor(color) {
    if (!color || typeof color !== 'string') return;
    
    var styleEl = document.getElementById('gdi-theme-override');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'gdi-theme-override';
      document.head.appendChild(styleEl);
    }
    
    styleEl.textContent = 
      ':root {' +
      '  --primary: ' + color + ';' +
      '  --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ' + color + ' 100%);' +
      '}' +
      'body.dark-theme {' +
      '  --primary: ' + color + ';' +
      '  --primary-gradient: linear-gradient(135deg, #0F172A 0%, ' + color + ' 100%);' +
      '}';
  }

  function applyDarkMode(isDark) {
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    updateThemeToggleUI();
  }

  function updateThemeToggleUI() {
    var isDark = document.body.classList.contains('dark-theme');
    var icon = document.getElementById('themeIcon');
    var label = document.getElementById('themeLabel');
    
    if (icon) icon.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
  }

  function toggleDarkMode() {
    var isDark = document.body.classList.contains('dark-theme');
    var newMode = !isDark;
    
    applyDarkMode(newMode);
    
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.set({ darkMode: newMode }, function() {
        if (chrome.runtime.lastError) {
          console.warn('Failed to save dark mode:', chrome.runtime.lastError);
        }
      });
    }
    
    try {
      localStorage.setItem('bulk-url-opener-dark-mode', JSON.stringify(newMode));
    } catch(e) {}
  }

  function syncThemeFromStorage() {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.get(['themePrimary', 'darkMode'], function(result) {
        if (chrome.runtime.lastError) {
          console.warn('Failed to load theme:', chrome.runtime.lastError);
          loadThemeFromLocalStorage();
          return;
        }
        
        if (result.themePrimary) {
          applyThemeColor(result.themePrimary);
        }
        
        var isDark = result.darkMode === true;
        applyDarkMode(isDark);
      });
    } else {
      loadThemeFromLocalStorage();
    }
  }
  
  function loadThemeFromLocalStorage() {
    try {
      var darkMode = localStorage.getItem('bulk-url-opener-dark-mode');
      if (darkMode !== null) {
        applyDarkMode(JSON.parse(darkMode));
      }
    } catch(e) {}
  }

  function setupThemeListener() {
    if (typeof chrome === 'undefined' || !chrome.storage) return;

    chrome.storage.onChanged.addListener(function(changes, areaName) {
      if (areaName !== 'sync') return;
      
      if (changes.themePrimary && changes.themePrimary.newValue) {
        applyThemeColor(changes.themePrimary.newValue);
      }
      
      if (changes.darkMode !== undefined) {
        applyDarkMode(changes.darkMode.newValue === true);
      }
    });
  }

  // ==================== TOAST NOTIFICATIONS ====================

  function showToast(message, type) {
    type = type || 'info';
    var container = document.getElementById('toastContainer');
    if (!container) return;
    
    var toast = document.createElement('div');
    toast.className = 'toast ' + type;
    
    var icons = {
      success: '\u2705',
      error: '\u274C',
      warning: '\u26A0\uFE0F',
      info: '\u2139\uFE0F'
    };
    
    toast.textContent = (icons[type] || icons.info) + ' ' + message;
    
    container.appendChild(toast);
    
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        toast.classList.add('show');
      });
    });

    setTimeout(function() {
      toast.classList.remove('show');
      setTimeout(function() {
        if (toast.parentNode) toast.remove();
      }, 300); 
    }, 3500);
  }

  // ==================== STATE ====================

  var urlEntries = [];
  var openInterval = null;
  var openQueue = [];
  var isOpening = false;
  var isPaused = false;
  
  // Database cache
  var dbCache = {
    approvedSites: [],
    pbnBlacklist: [],
    linktoolDB: {},
    closedDeals: [],
    loaded: false
  };
  
  var BATCH_SIZE = 10;
  var BATCH_DELAY = 2000;

  // ==================== DATABASE CHECKING ====================

  function loadDatabaseCache(callback) {
    if (typeof chrome === 'undefined' || !chrome.storage) {
      dbCache.loaded = true;
      if (callback) callback();
      return;
    }

    chrome.storage.local.get(['approvedSites', 'pbnBlacklist', 'linktoolDB', 'closedDeals'], function(res) {
      dbCache.approvedSites = res.approvedSites || [];
      dbCache.pbnBlacklist = (res.pbnBlacklist || []).map(function(item) {
        return typeof item === 'string' ? { domain: item } : item;
      });
      dbCache.linktoolDB = res.linktoolDB || {};
      dbCache.closedDeals = res.closedDeals || [];
      dbCache.loaded = true;
      
      console.log('Database cache loaded:', {
        approved: dbCache.approvedSites.length,
        pbn: dbCache.pbnBlacklist.length,
        db: Object.keys(dbCache.linktoolDB).length,
        closedDeals: dbCache.closedDeals.length
      });
      
      if (callback) callback();
    });
  }

  function setupDatabaseListener() {
    if (typeof chrome === 'undefined' || !chrome.storage) return;

    chrome.storage.onChanged.addListener(function(changes, areaName) {
      if (areaName !== 'local') return;
      
      var needsRefresh = false;
      
      if (changes.approvedSites) {
        dbCache.approvedSites = changes.approvedSites.newValue || [];
        needsRefresh = true;
      }
      if (changes.pbnBlacklist) {
        dbCache.pbnBlacklist = (changes.pbnBlacklist.newValue || []).map(function(item) {
          return typeof item === 'string' ? { domain: item } : item;
        });
        needsRefresh = true;
      }
      if (changes.linktoolDB) {
        dbCache.linktoolDB = changes.linktoolDB.newValue || {};
        needsRefresh = true;
      }
      if (changes.closedDeals) {
        dbCache.closedDeals = changes.closedDeals.newValue || [];
        needsRefresh = true;
      }
      
      if (needsRefresh) {
        console.log('Database cache refreshed');
        recheckAllUrls();
      }
    });
  }

  function recheckAllUrls() {
    for (var i = 0; i < urlEntries.length; i++) {
      var entry = urlEntries[i];
      var domain = extractDomain(entry.url);
      checkDomainInDatabase(domain, entry);
    }
    renderUrlList();
    showToast('URL statuses updated from database', 'info');
  }

  function checkDomainInDatabase(domain, entry) {
    // Check PBN Blacklist first (highest priority)
    for (var i = 0; i < dbCache.pbnBlacklist.length; i++) {
      if (dbCache.pbnBlacklist[i].domain === domain) {
        entry.inDatabase = 'pbn';
        entry.dbNote = 'PBN Blacklist';
        return;
      }
    }
    
    // Check Closed Deals
    for (var j = 0; j < dbCache.closedDeals.length; j++) {
      var dealDomain = dbCache.closedDeals[j].domain;
      if (dealDomain && dealDomain.toLowerCase() === domain.toLowerCase()) {
        entry.inDatabase = 'closedDeal';
        entry.dbNote = 'Closed Deal: ' + (dbCache.closedDeals[j].category || 'Unknown Category');
        return;
      }
    }
    
    // Check Master Database
    if (dbCache.linktoolDB[domain]) {
      var history = dbCache.linktoolDB[domain];
      var latestPrice = history[0][0];
      var latestClient = history[0][1] || 'Unknown';
      entry.inDatabase = 'masterDB';
      entry.dbNote = 'DB: $' + latestPrice + ' - ' + latestClient;
      return;
    }
    
    // Check Approved Sites
    for (var k = 0; k < dbCache.approvedSites.length; k++) {
      if (dbCache.approvedSites[k].domain === domain) {
        var status = dbCache.approvedSites[k].status || 'Pending';
        entry.inDatabase = 'approved';
        entry.dbNote = 'Approved (' + status + ')';
        return;
      }
    }
    
    // Not found in any database
    entry.inDatabase = null;
    entry.dbNote = null;
  }

  // ==================== PERSISTENCE ====================

  function saveToLocalStorage() {
    try {
      var data = {
        urlEntries: urlEntries,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('bulk-url-opener-data', JSON.stringify(data));
    } catch(e) {
      console.warn('Failed to save URLs to localStorage:', e);
    }
  }

  function loadFromLocalStorage() {
    try {
      var saved = localStorage.getItem('bulk-url-opener-data');
      if (saved) {
        var data = JSON.parse(saved);
        if (data.urlEntries && Array.isArray(data.urlEntries)) {
          urlEntries = data.urlEntries;
          // Recheck database status for loaded URLs
          if (dbCache.loaded) {
            for (var i = 0; i < urlEntries.length; i++) {
              var domain = extractDomain(urlEntries[i].url);
              checkDomainInDatabase(domain, urlEntries[i]);
            }
          }
          return true;
        }
      }
    } catch(e) {
      console.warn('Failed to load URLs from localStorage:', e);
    }
    return false;
  }

  // ==================== URL UTILITIES ====================

  function isValidUrl(urlString) {
    try {
      var url = new URL(urlString);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (e) {
      return false;
    }
  }

  function normalizeUrl(rawUrl) {
    var url = rawUrl.trim();
    if (!url) return null;
    url = url.replace(/^["']|["']$/g, '');
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    return url;
  }

  function extractDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (e) {
      return url;
    }
  }

  function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // ==================== STATS ====================

  function updateStats() {
    var total = urlEntries.length;
    var valid = 0;
    var opened = 0;
    var failed = 0;
    var skipped = 0;
    var inDatabase = 0;
    
    for (var i = 0; i < urlEntries.length; i++) {
      if (urlEntries[i].valid) valid++;
      if (urlEntries[i].status === 'opened') opened++;
      if (urlEntries[i].status === 'failed') failed++;
      if (urlEntries[i].status === 'skipped') skipped++;
      if (urlEntries[i].inDatabase) inDatabase++;
    }
    
    var invalid = total - valid;

    var statTotal = document.getElementById('statTotal');
    var statValid = document.getElementById('statValid');
    var statInvalid = document.getElementById('statInvalid');
    var statOpened = document.getElementById('statOpened');
    var statFailed = document.getElementById('statFailed');
    var openAllBtn = document.getElementById('openAllBtn');

    if (statTotal) statTotal.textContent = total;
    if (statValid) statValid.textContent = valid;
    if (statInvalid) statInvalid.textContent = invalid;
    if (statOpened) statOpened.textContent = opened;
    if (statFailed) statFailed.textContent = failed + skipped;

    // Add database stat if exists, or create it
    var statDatabase = document.getElementById('statDatabase');
    if (!statDatabase) {
      var statsRow = document.querySelector('.stats-row');
      if (statsRow) {
        var newStat = document.createElement('div');
        newStat.className = 'stat-item';
        newStat.innerHTML = 'In DB: <span class="stat-badge" id="statDatabase" style="background: var(--warning-light); color: var(--warning);">0</span>';
        statsRow.appendChild(newStat);
        statDatabase = document.getElementById('statDatabase');
      }
    }
    if (statDatabase) statDatabase.textContent = inDatabase;

    var pendingValid = 0;
    for (var j = 0; j < urlEntries.length; j++) {
      if (urlEntries[j].valid && urlEntries[j].status === 'pending' && !urlEntries[j].inDatabase) pendingValid++;
    }
    
    if (openAllBtn) {
      openAllBtn.disabled = (pendingValid === 0 || isOpening);
      if (pendingValid > 0) {
        openAllBtn.textContent = '\uD83D\uDE80 Open All Valid URLs (' + pendingValid + ')';
      } else {
        openAllBtn.textContent = '\uD83D\uDE80 Open All Valid URLs';
      }
    }
    
    saveToLocalStorage();
  }

  function updateBulkUI() {
    var checkboxes = document.querySelectorAll('.row-checkbox:checked');
    var count = checkboxes.length;
    var bulkBar = document.getElementById('bulkActions');
    
    if (bulkBar) {
      if (count > 0) {
        bulkBar.style.display = 'flex';
        var selectedCount = document.getElementById('selectedCount');
        if (selectedCount) selectedCount.textContent = count;
      } else {
        bulkBar.style.display = 'none';
      }
    }
  }

  // ==================== RENDERING ====================

  function renderUrlList() {
    var container = document.getElementById('urlList');
    if (!container) return;

    var filterSelect = document.getElementById('filterSelect');
    var searchInput = document.getElementById('searchInput');
    
    var filterValue = filterSelect ? filterSelect.value : 'all';
    var searchQuery = searchInput ? searchInput.value.toLowerCase() : '';
    
    // Add database filter options if not present
    addDatabaseFilterOptions(filterSelect);
    
    container.innerHTML = '';

    if (urlEntries.length === 0) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">\uD83D\uDCC2</div><h2>No URLs loaded yet</h2><p>Paste your URLs, import a file, or click a demo chip to get started.</p></div>';
      updateStats();
      return;
    }

    var filteredEntries = urlEntries.slice();
    
    if (filterValue === 'valid') {
      filteredEntries = filteredEntries.filter(function(e) { return e.valid; });
    } else if (filterValue === 'invalid') {
      filteredEntries = filteredEntries.filter(function(e) { return !e.valid; });
    } else if (filterValue === 'pending') {
      filteredEntries = filteredEntries.filter(function(e) { return e.status === 'pending'; });
    } else if (filterValue === 'opened') {
      filteredEntries = filteredEntries.filter(function(e) { return e.status === 'opened'; });
    } else if (filterValue === 'failed') {
      filteredEntries = filteredEntries.filter(function(e) { return e.status === 'failed' || e.status === 'skipped'; });
    } else if (filterValue === 'skipped') {
      filteredEntries = filteredEntries.filter(function(e) { return e.status === 'skipped'; });
    } else if (filterValue === 'in-database') {
      filteredEntries = filteredEntries.filter(function(e) { return e.inDatabase; });
    } else if (filterValue === 'not-in-database') {
      filteredEntries = filteredEntries.filter(function(e) { return !e.inDatabase; });
    } else if (filterValue === 'pbn') {
      filteredEntries = filteredEntries.filter(function(e) { return e.inDatabase === 'pbn'; });
    } else if (filterValue === 'approved') {
      filteredEntries = filteredEntries.filter(function(e) { return e.inDatabase === 'approved'; });
    } else if (filterValue === 'masterDB') {
      filteredEntries = filteredEntries.filter(function(e) { return e.inDatabase === 'masterDB'; });
    } else if (filterValue === 'closedDeal') {
      filteredEntries = filteredEntries.filter(function(e) { return e.inDatabase === 'closedDeal'; });
    }
    
    if (searchQuery) {
      filteredEntries = filteredEntries.filter(function(e) {
        return e.url.toLowerCase().indexOf(searchQuery) !== -1 || 
               extractDomain(e.url).toLowerCase().indexOf(searchQuery) !== -1 ||
               (e.dbNote && e.dbNote.toLowerCase().indexOf(searchQuery) !== -1);
      });
    }

    if (filteredEntries.length === 0) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">\uD83D\uDD0D</div><h2>No URLs match your filter</h2><p>Try changing the filter or search query.</p></div>';
      updateStats();
      return;
    }

    for (var i = 0; i < filteredEntries.length; i++) {
      var entry = filteredEntries[i];
      var originalIndex = urlEntries.indexOf(entry);
      
      var statusLabel = '\u23F3 Pending';
      var statusClass = 'pending';
      var itemClass = '';
      
      if (entry.status === 'opened') {
        statusLabel = '\u2705 Opened';
        statusClass = 'opened';
        itemClass = 'opened';
      } else if (entry.status === 'failed') {
        statusLabel = '\u274C Failed';
        statusClass = 'error';
      } else if (entry.status === 'skipped') {
        statusLabel = '\uD83D\uDEAB DB Blocked';
        statusClass = 'error';
        itemClass = 'invalid';
      } else if (!entry.valid) {
        statusLabel = '\u274C Invalid';
        statusClass = 'error';
        itemClass = 'invalid';
      } else {
        itemClass = 'valid';
      }

      // Database status overlay
      var dbBadgeHtml = '';
      if (entry.inDatabase) {
        var dbBadgeClass = '';
        var dbBadgeIcon = '';
        
        switch(entry.inDatabase) {
          case 'pbn':
            dbBadgeClass = 'error';
            dbBadgeIcon = '\uD83C\uDFF4';
            break;
          case 'closedDeal':
            dbBadgeClass = 'error';
            dbBadgeIcon = '\uD83E\uDD1D';
            break;
          case 'masterDB':
            dbBadgeClass = 'warning';
            dbBadgeIcon = '\uD83D\uDCB0';
            break;
          case 'approved':
            dbBadgeClass = 'success';
            dbBadgeIcon = '\u2705';
            break;
        }
        
        dbBadgeHtml = '<span class="url-status ' + dbBadgeClass + '" style="margin-right: 6px;">' + dbBadgeIcon + ' ' + entry.dbNote + '</span>';
        
        // Make database items stand out
        if (entry.inDatabase === 'pbn' || entry.inDatabase === 'closedDeal') {
          itemClass += ' invalid';
        }
        if (entry.inDatabase === 'approved') {
          itemClass += ' opened';
        }
      }

      var openButtonHtml = '';
      if (entry.valid && entry.status === 'pending') {
        // NEVER show open button for URLs in database
        if (!entry.inDatabase) {
          openButtonHtml = '<button class="icon-action-btn open-single" data-index="' + originalIndex + '" title="Open this URL">\u25B6\uFE0F</button>';
        } else {
          openButtonHtml = '<button class="icon-action-btn" style="opacity: 0.4; cursor: not-allowed;" title="Cannot open - already in database">\uD83D\uDEAB</button>';
        }
      } else if (entry.valid && entry.status === 'failed') {
        if (!entry.inDatabase) {
          openButtonHtml = '<button class="icon-action-btn open-single" data-index="' + originalIndex + '" title="Retry opening this URL">\uD83D\uDD04</button>';
        }
      }

      var metaHtml = '';
      if (entry.status === 'opened') {
        metaHtml = '<span style="color: var(--success);">\u2022 Opened</span>';
      } else if (entry.status === 'failed') {
        metaHtml = '<span style="color: var(--error);">\u2022 Failed to open</span>';
      } else if (entry.status === 'skipped') {
        metaHtml = '<span style="color: var(--error);">\u2022 Blocked by database</span>';
      }

      var item = document.createElement('div');
      item.className = 'url-item ' + itemClass;
      item.innerHTML = 
        '<div class="checkbox-col">' +
          '<input type="checkbox" class="row-checkbox" data-index="' + originalIndex + '">' +
        '</div>' +
        '<div class="url-index">' + (originalIndex + 1) + '</div>' +
        '<div class="url-details">' +
          '<div class="url-full">' + escapeHtml(entry.url) + '</div>' +
          '<div class="url-meta">' +
            '<span>\uD83C\uDF10 ' + escapeHtml(extractDomain(entry.url)) + '</span>' +
            metaHtml +
            (entry.dbNote ? '<span style="color: var(--warning);">\u2022 ' + escapeHtml(entry.dbNote) + '</span>' : '') +
          '</div>' +
        '</div>' +
        dbBadgeHtml +
        '<div class="url-status ' + statusClass + '">' + statusLabel + '</div>' +
        '<div class="url-actions">' +
          openButtonHtml +
          '<button class="icon-action-btn danger remove-single" data-index="' + originalIndex + '" title="Remove">\u2715</button>' +
        '</div>';

      container.appendChild(item);
    }

    attachCheckboxHandlers(container);
    attachSingleOpenHandlers(container);
    attachSingleRemoveHandlers(container);

    updateStats();
    updateBulkUI();
  }

  function addDatabaseFilterOptions(selectElement) {
    if (!selectElement || !dbCache.loaded) return;
    
    // Check if database options already added
    var existingOptions = selectElement.querySelectorAll('option');
    var hasDbOptions = false;
    for (var i = 0; i < existingOptions.length; i++) {
      if (existingOptions[i].value === 'in-database') {
        hasDbOptions = true;
        break;
      }
    }
    
    if (!hasDbOptions) {
      var separator = document.createElement('option');
      separator.disabled = true;
      separator.textContent = '\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500';
      selectElement.appendChild(separator);
      
      var addOption = function(value, text) {
        var opt = document.createElement('option');
        opt.value = value;
        opt.textContent = text;
        selectElement.appendChild(opt);
      };
      
      addOption('skipped', '\uD83D\uDEAB DB Blocked');
      addOption('in-database', '\uD83D\uDCCB In Any Database');
      addOption('not-in-database', '\u274C Not In Database');
      addOption('approved', '\u2705 Approved Sites');
      addOption('masterDB', '\uD83D\uDCB0 Master Database');
      addOption('closedDeal', '\uD83E\uDD1D Closed Deals');
      addOption('pbn', '\uD83C\uDFF4 PBN Blacklist');
    }
  }

  function attachCheckboxHandlers(container) {
    var checkboxes = container.querySelectorAll('.row-checkbox');
    for (var i = 0; i < checkboxes.length; i++) {
      checkboxes[i].addEventListener('change', updateBulkUI);
    }
  }

  function attachSingleOpenHandlers(container) {
    var buttons = container.querySelectorAll('.open-single');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function(e) {
        e.stopPropagation();
        var idx = parseInt(this.getAttribute('data-index'));
        var entry = urlEntries[idx];
        if (entry && entry.valid && !entry.inDatabase) {
          try {
            window.open(entry.url, '_blank');
            entry.status = 'opened';
            renderUrlList();
            showToast('Opened: ' + extractDomain(entry.url), 'success');
          } catch (err) {
            entry.status = 'failed';
            renderUrlList();
            showToast('Failed to open: ' + extractDomain(entry.url), 'error');
          }
        } else if (entry && entry.inDatabase) {
          showToast('\uD83D\uDEAB Cannot open: ' + extractDomain(entry.url) + ' is in the database', 'error');
        }
      });
    }
  }

  function attachSingleRemoveHandlers(container) {
    var buttons = container.querySelectorAll('.remove-single');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function(e) {
        e.stopPropagation();
        var idx = parseInt(this.getAttribute('data-index'));
        if (idx >= 0 && idx < urlEntries.length) {
          var domain = extractDomain(urlEntries[idx].url);
          urlEntries.splice(idx, 1);
          renderUrlList();
          showToast('Removed: ' + domain, 'info');
        }
      });
    }
  }

  // ==================== PROCESSING ====================

  function processInput(text, append) {
    if (!text || !text.trim()) {
      showToast('No URLs to process. Paste some URLs first.', 'warning');
      return;
    }

    // Ensure database cache is loaded
    if (!dbCache.loaded) {
      loadDatabaseCache();
    }

    var lines = text.replace(/\r\n/g, '\n').split('\n').filter(function(line) { return line.trim() !== ''; });
    
    var newEntries = [];
    var dbHits = 0;
    var pbnHits = 0;
    var closedDealHits = 0;
    var approvedHits = 0;
    var masterDBHits = 0;
    
    for (var i = 0; i < lines.length; i++) {
      var rawUrl = lines[i];
      
      if (rawUrl.indexOf(',') !== -1 || rawUrl.indexOf('\t') !== -1) {
        var separator = rawUrl.indexOf('\t') !== -1 ? '\t' : ',';
        var parts = rawUrl.split(separator);
        var firstCol = (parts[0] || '').toLowerCase().trim();
        if (i === 0 && (firstCol.indexOf('url') !== -1 || firstCol.indexOf('domain') !== -1 || firstCol.indexOf('website') !== -1)) {
          continue;
        }
        rawUrl = parts[0];
      }

      var normalized = normalizeUrl(rawUrl);
      if (normalized) {
        var entry = {
          url: normalized,
          valid: isValidUrl(normalized),
          status: 'pending',
          inDatabase: null,
          dbNote: null
        };
        
        // Check against database
        var domain = extractDomain(normalized);
        checkDomainInDatabase(domain, entry);
        
        if (entry.inDatabase) {
          dbHits++;
          entry.status = 'skipped'; // Auto-skip if in database
          if (entry.inDatabase === 'pbn') pbnHits++;
          if (entry.inDatabase === 'closedDeal') closedDealHits++;
          if (entry.inDatabase === 'approved') approvedHits++;
          if (entry.inDatabase === 'masterDB') masterDBHits++;
        }
        
        newEntries.push(entry);
      }
    }

    if (newEntries.length === 0) {
      showToast('No valid URLs could be extracted.', 'error');
      return;
    }

    if (append && urlEntries.length > 0) {
      var existingUrls = {};
      for (var j = 0; j < urlEntries.length; j++) {
        existingUrls[urlEntries[j].url] = true;
      }
      
      var addedCount = 0;
      for (var k = 0; k < newEntries.length; k++) {
        if (!existingUrls[newEntries[k].url]) {
          urlEntries.push(newEntries[k]);
          existingUrls[newEntries[k].url] = true;
          addedCount++;
        }
      }
      
      var message = 'Added ' + addedCount + ' new URLs.';
      if (dbHits > 0) {
        message += ' ' + dbHits + ' already in database (auto-skipped)';
        if (pbnHits > 0) message += ' [' + pbnHits + ' PBN]';
        if (closedDealHits > 0) message += ' [' + closedDealHits + ' deals]';
        if (approvedHits > 0) message += ' [' + approvedHits + ' approved]';
        if (masterDBHits > 0) message += ' [' + masterDBHits + ' DB]';
        message += '.';
      }
      showToast(message, dbHits > 0 ? 'warning' : 'success');
    } else {
      urlEntries = newEntries;
      var message = 'Processed ' + urlEntries.length + ' URLs.';
      if (dbHits > 0) {
        message += ' ' + dbHits + ' found in database (auto-skipped)';
        if (pbnHits > 0) message += ' [' + pbnHits + ' PBN]';
        if (closedDealHits > 0) message += ' [' + closedDealHits + ' deals]';
        message += '.';
      }
      showToast(message, dbHits > 0 ? 'warning' : 'success');
    }

    renderUrlList();
  }

  // ==================== BATCH OPENING LOGIC ====================

  function getBatchSize() {
    var batchSizeSelect = document.getElementById('batchSizeSelect');
    return batchSizeSelect ? parseInt(batchSizeSelect.value) : BATCH_SIZE;
  }

  function getBatchDelay() {
    var batchDelaySelect = document.getElementById('batchDelaySelect');
    return batchDelaySelect ? parseInt(batchDelaySelect.value) : BATCH_DELAY;
  }

  function stopOpening() {
    if (openInterval) {
      clearTimeout(openInterval);
      openInterval = null;
    }
    isOpening = false;
    isPaused = false;
    openQueue = [];
    
    var stopBtn = document.getElementById('stopBtn');
    var resumeBtn = document.getElementById('resumeBtn');
    var progressContainer = document.getElementById('openProgressContainer');
    
    if (stopBtn) stopBtn.style.display = 'none';
    if (resumeBtn) resumeBtn.style.display = 'none';
    if (progressContainer) progressContainer.classList.remove('active');
    
    var openAllBtn = document.getElementById('openAllBtn');
    if (openAllBtn) openAllBtn.disabled = false;
    
    updateStats();
    renderUrlList();
  }

  function pauseOpening() {
    if (openInterval) {
      clearTimeout(openInterval);
      openInterval = null;
    }
    isPaused = true;
    
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('resumeBtn').style.display = 'block';
    
    var progressLabel = document.getElementById('progressLabel');
    if (progressLabel) {
      var remaining = openQueue.length;
      var batchSize = getBatchSize();
      var batchesLeft = Math.ceil(remaining / batchSize);
      progressLabel.textContent = '\u23F8\uFE0F PAUSED - ' + remaining + ' URLs left (~' + batchesLeft + ' batches)';
    }
    
    var progressDetailRight = document.getElementById('progressDetailRight');
    if (progressDetailRight) progressDetailRight.textContent = 'Waiting for confirmation... (PAUSED)';
    
    updateStats();
    renderUrlList();
  }

  function resumeOpening() {
    if (!isPaused) return;
    
    isPaused = false;
    isOpening = true;
    
    document.getElementById('resumeBtn').style.display = 'none';
    document.getElementById('stopBtn').style.display = 'block';
    
    var progressLabel = document.getElementById('progressLabel');
    if (progressLabel) progressLabel.textContent = '\u23F3 Opening URLs...';
    
    // Process the next batch immediately
    processNextBatch();
  }

  function processNextBatch() {
    if (!isOpening || isPaused) return;
    
    var batchSize = getBatchSize();
    var currentBatch = [];
    var skippedDatabase = 0;
    var dbBlockedDomains = [];
    
    // Take next batch from queue, SKIPPING ALL database entries
    while (currentBatch.length < batchSize && openQueue.length > 0) {
      var nextIndex = openQueue.shift();
      var entry = urlEntries[nextIndex];
      
      if (!entry) continue;
      
      // Skip ALL URLs found in ANY database table
      if (entry.inDatabase) {
        skippedDatabase++;
        entry.status = 'skipped';
        
        var reason = '';
        switch(entry.inDatabase) {
          case 'pbn':
            reason = 'PBN Blacklist';
            break;
          case 'closedDeal':
            reason = 'Closed Deal';
            break;
          case 'masterDB':
            reason = 'Master Database';
            break;
          case 'approved':
            reason = 'Approved Site';
            break;
        }
        
        dbBlockedDomains.push(extractDomain(entry.url) + ' (' + reason + ')');
        continue;
      }
      
      currentBatch.push(nextIndex);
    }
    
    // Show notification about skipped database URLs
    if (skippedDatabase > 0) {
      var skipMsg = '\u26A0\uFE0F Skipped ' + skippedDatabase + ' URL(s) found in database:';
      if (dbBlockedDomains.length <= 5) {
        skipMsg += '\n' + dbBlockedDomains.join('\n');
      } else {
        skipMsg += '\n' + dbBlockedDomains.slice(0, 5).join('\n');
        skipMsg += '\n... and ' + (dbBlockedDomains.length - 5) + ' more';
      }
      showToast(skipMsg, 'warning');
    }
    
    if (currentBatch.length === 0) {
      // All done or all remaining are blocked
      stopOpening();
      var opened = 0;
      var failed = 0;
      var skipped = 0;
      for (var i = 0; i < urlEntries.length; i++) {
        if (urlEntries[i].status === 'opened') opened++;
        if (urlEntries[i].status === 'failed') failed++;
        if (urlEntries[i].status === 'skipped') skipped++;
      }
      var message = '\u2705 Done! ' + opened + ' opened, ' + failed + ' failed.';
      if (skipped > 0) message += ' ' + skipped + ' skipped (in database).';
      showToast(message, 'success');
      updateStats();
      renderUrlList();
      return;
    }
    
    // Show confirmation dialog before opening this batch
    // This gives user time to check the first batch before continuing
    var batchUrls = [];
    for (var j = 0; j < currentBatch.length; j++) {
      var batchEntry = urlEntries[currentBatch[j]];
      if (batchEntry) {
        batchUrls.push('\u2022 ' + extractDomain(batchEntry.url));
      }
    }
    
    var remainingAfterThis = openQueue.length;
    var totalOpenedOrFailed = 0;
    for (var m = 0; m < urlEntries.length; m++) {
      if (urlEntries[m].status === 'opened' || urlEntries[m].status === 'failed' || urlEntries[m].status === 'skipped') {
        totalOpenedOrFailed++;
      }
    }
    var totalToProcess = totalOpenedOrFailed + currentBatch.length + remainingAfterThis;
    
    var batchNumber = Math.floor((totalOpenedOrFailed - (skippedDatabase)) / batchSize) + 1;
    
    var message = '\uD83D\uDCE6 Confirm Batch #' + batchNumber + '?\n\n';
    message += 'URLs to open: ' + currentBatch.length + '\n';
    message += 'Already processed: ' + totalOpenedOrFailed + ' / ' + totalToProcess + '\n';
    message += 'Remaining after this: ' + remainingAfterThis + ' URLs\n\n';
    message += 'Domains in this batch:\n' + batchUrls.join('\n');
    
    if (skippedDatabase > 0) {
      message += '\n\n\u26A0\uFE0F ' + skippedDatabase + ' URL(s) were skipped (already in database)';
    }
    
    if (remainingAfterThis > 0) {
      message += '\n\n\u2705 Click OK to open this batch and CONTINUE to next batch confirmation.';
      message += '\n\u274C Click Cancel to PAUSE (you can resume later).';
    } else {
      message += '\n\n\u2705 This is the LAST batch! Click OK to open and finish.';
      message += '\n\u274C Click Cancel to PAUSE.';
    }
    
    // This confirm() blocks execution until user responds
    // User can check the first batch results before clicking OK
    if (!confirm(message)) {
      // User cancelled - put the current batch back into the queue
      for (var k = currentBatch.length - 1; k >= 0; k--) {
        openQueue.unshift(currentBatch[k]);
      }
      pauseOpening();
      showToast('\u23F8\uFE0F Paused. Take your time to check. Click Resume when ready.', 'warning');
      return;
    }
    
    // User confirmed - open current batch
    var openedThisBatch = 0;
    for (var n = 0; n < currentBatch.length; n++) {
      var entry = urlEntries[currentBatch[n]];
      if (!entry) continue;
      
      var skipInvalid = document.getElementById('skipInvalid');
      if (skipInvalid && skipInvalid.checked && !entry.valid) {
        continue;
      }
      
      // FINAL SAFETY CHECK - Don't open if in database
      if (entry.inDatabase) {
        entry.status = 'skipped';
        continue;
      }
      
      try {
        var openInBackground = document.getElementById('openInBackground');
        window.open(entry.url, '_blank');
        entry.status = 'opened';
        openedThisBatch++;
      } catch (e) {
        entry.status = 'failed';
      }
    }
    
    // Update progress immediately so user can see what opened
    updateOpeningProgress(skippedDatabase);
    renderUrlList();
    
    // After opening batch, check if more remain
    if (openQueue.length > 0 && isOpening && !isPaused) {
      // DO NOT auto-proceed to next batch
      // Instead, pause and wait for user confirmation
      var progressLabel = document.getElementById('progressLabel');
      if (progressLabel) {
        progressLabel.textContent = '\u2705 Batch #' + batchNumber + ' opened! Check results, then click Resume.';
      }
      
      // Automatically pause after each batch
      // User must click "Resume" to get next batch confirmation
      showToast('\u2705 Batch #' + batchNumber + ' opened (' + openedThisBatch + ' URLs). ' + openQueue.length + ' remaining. Click Resume when ready.', 'success');
      
      // Pause to let user check
      openInterval = setTimeout(function() {
        if (isOpening && !isPaused) {
          pauseOpening();
          showToast('\u23F8\uFE0F Auto-paused. Check your tabs, then click Resume for next batch.', 'info');
        }
      }, 1000);
      
    } else if (openQueue.length === 0) {
      // All done
      setTimeout(function() {
        stopOpening();
        var opened2 = 0;
        var failed2 = 0;
        var skipped2 = 0;
        for (var i = 0; i < urlEntries.length; i++) {
          if (urlEntries[i].status === 'opened') opened2++;
          if (urlEntries[i].status === 'failed') failed2++;
          if (urlEntries[i].status === 'skipped') skipped2++;
        }
        var finalMsg = '\uD83C\uDF89 All done! ' + opened2 + ' opened, ' + failed2 + ' failed.';
        if (skipped2 > 0) finalMsg += ' ' + skipped2 + ' skipped (in database).';
        showToast(finalMsg, 'success');
        updateStats();
        renderUrlList();
      }, 500);
    }
  }

  function updateOpeningProgress(skippedInBatch) {
    var done = 0;
    var pending = 0;
    var skipped = 0;
    for (var j = 0; j < urlEntries.length; j++) {
      if (urlEntries[j].status === 'opened' || urlEntries[j].status === 'failed') done++;
      if (urlEntries[j].status === 'skipped') skipped++;
      if (urlEntries[j].status === 'pending') pending++;
    }
    
    var total = done + skipped + openQueue.length + pending;
    var processed = done + skipped;
    var progressPct = total > 0 ? Math.round((processed / total) * 100) : 0;
    
    var progressFill = document.getElementById('progressFill');
    var progressText = document.getElementById('progressText');
    var progressDetailLeft = document.getElementById('progressDetailLeft');
    var progressDetailRight = document.getElementById('progressDetailRight');
    
    if (progressFill) progressFill.style.width = progressPct + '%';
    if (progressText) progressText.textContent = processed + ' / ' + total;
    if (progressDetailLeft) {
      var batchSize = getBatchSize();
      var batchesDone = Math.floor(done / batchSize);
      var totalBatches = Math.ceil(total / batchSize);
      var statusText = progressPct + '% complete (Batch ' + batchesDone + ' of ~' + totalBatches + ')';
      if (skipped > 0) statusText += ' | ' + skipped + ' DB skipped';
      progressDetailLeft.textContent = statusText;
    }
    if (progressDetailRight) {
      var remainingMessage = openQueue.length + ' URLs queued';
      if (isPaused) {
        remainingMessage += ' - WAITING FOR CONFIRMATION';
      }
      progressDetailRight.textContent = remainingMessage;
    }
  }

  function openUrls(indices) {
    if (isOpening && !isPaused) {
      showToast('Already opening URLs. Stop or pause first.', 'warning');
      return;
    }

    if (isPaused) {
      resumeOpening();
      return;
    }

    // Refresh database cache before opening
    loadDatabaseCache(function() {
      var skipInvalid = document.getElementById('skipInvalid').checked;

      if (indices === null || indices === undefined) {
        openQueue = [];
        var dbSkipped = 0;
        
        for (var i = 0; i < urlEntries.length; i++) {
          var entry = urlEntries[i];
          if (skipInvalid && !entry.valid) continue;
          
          // SKIP ALL URLs in database
          if (entry.inDatabase) {
            entry.status = 'skipped';
            dbSkipped++;
            continue;
          }
          
          if (entry.status === 'pending') {
            openQueue.push(i);
          }
        }
        
        if (dbSkipped > 0) {
          showToast('\u26A0\uFE0F Skipped ' + dbSkipped + ' URL(s) found in database', 'warning');
        }
      } else {
        openQueue = [];
        var dbSkipped2 = 0;
        
        for (var j = 0; j < indices.length; j++) {
          var idx = indices[j];
          var entry2 = urlEntries[idx];
          if (!entry2) continue;
          if (skipInvalid && !entry2.valid) continue;
          
          // SKIP ALL URLs in database
          if (entry2.inDatabase) {
            entry2.status = 'skipped';
            dbSkipped2++;
            continue;
          }
          
          if (entry2.status === 'pending') {
            openQueue.push(idx);
          }
        }
        
        if (dbSkipped2 > 0) {
          showToast('\u26A0\uFE0F Skipped ' + dbSkipped2 + ' selected URL(s) found in database', 'warning');
        }
      }

      if (openQueue.length === 0) {
        showToast('\u2139\uFE0F No URLs to open. All valid URLs are already opened or in the database.', 'info');
        renderUrlList();
        return;
      }

      // Confirmation dialog before starting
      var batchSize = getBatchSize();
      var estimatedBatches = Math.ceil(openQueue.length / batchSize);
      
      var message = '\uD83D\uDE80 Ready to open ' + openQueue.length + ' URLs?\n\n';
      message += 'Batch size: ' + batchSize + ' URLs per batch\n';
      message += 'Estimated batches: ' + estimatedBatches + '\n\n';
      message += '\u26A0\uFE0F You will be asked to confirm EACH batch before opening.\n';
      message += 'This gives you time to check results between batches.\n\n';
      message += '\uD83D\uDEAB URLs already in the database will be automatically skipped.\n\n';
      message += 'Click OK to begin the first batch confirmation.';
      
      if (!confirm(message)) {
        return;
      }

      isOpening = true;
      isPaused = false;
      
      document.getElementById('stopBtn').style.display = 'block';
      document.getElementById('resumeBtn').style.display = 'none';
      document.getElementById('openProgressContainer').classList.add('active');
      document.getElementById('openAllBtn').disabled = true;
      
      var progressLabel = document.getElementById('progressLabel');
      var progressFill = document.getElementById('progressFill');
      var progressText = document.getElementById('progressText');
      var progressDetailLeft = document.getElementById('progressDetailLeft');
      var progressDetailRight = document.getElementById('progressDetailRight');
      
      if (progressLabel) progressLabel.textContent = '\u23F3 Preparing first batch...';
      if (progressFill) progressFill.style.width = '0%';
      if (progressText) progressText.textContent = '0 / ' + openQueue.length;
      if (progressDetailLeft) progressDetailLeft.textContent = 'Batch size: ' + batchSize + ' | DB URLs will be skipped';
      if (progressDetailRight) progressDetailRight.textContent = openQueue.length + ' URLs queued';

      showToast('\uD83D\uDE80 Starting batch processing... Confirm each batch when ready.', 'info');
      
      processNextBatch();
    });
  }

  // ==================== EXPORT / IMPORT ====================

  function exportUrls() {
    if (urlEntries.length === 0) {
      showToast('No URLs to export!', 'warning');
      return;
    }

    var csv = 'Index,URL,Status,Domain,Database Status\n';
    for (var i = 0; i < urlEntries.length; i++) {
      var e = urlEntries[i];
      csv += '"' + (i + 1) + '","' + e.url + '","' + e.status + '","' + extractDomain(e.url) + '","' + (e.dbNote || 'Not in database') + '"\n';
    }
    
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'bulk-urls-' + new Date().toISOString().split('T')[0] + '.csv';
    link.click();
    
    showToast('URLs exported as CSV!', 'success');
  }

  function importFile(file) {
    var reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById('urlInput').value = e.target.result;
      processInput(e.target.result, false);
    };
    reader.onerror = function() {
      showToast('Failed to read file.', 'error');
    };
    reader.readAsText(file);
  }

  // ==================== BULK SELECTION ====================

  function selectAll() {
    var checkboxes = document.querySelectorAll('.row-checkbox');
    for (var i = 0; i < checkboxes.length; i++) {
      checkboxes[i].checked = true;
    }
    updateBulkUI();
  }

  function deselectAll() {
    var checkboxes = document.querySelectorAll('.row-checkbox');
    for (var i = 0; i < checkboxes.length; i++) {
      checkboxes[i].checked = false;
    }
    updateBulkUI();
  }

  function getSelectedIndices() {
    var checkboxes = document.querySelectorAll('.row-checkbox:checked');
    var indices = [];
    for (var i = 0; i < checkboxes.length; i++) {
      indices.push(parseInt(checkboxes[i].getAttribute('data-index')));
    }
    return indices;
  }

  function openSelected() {
    var indices = getSelectedIndices();
    if (indices.length === 0) {
      showToast('No URLs selected.', 'warning');
      return;
    }
    openUrls(indices);
  }

  function removeSelected() {
    var indices = getSelectedIndices();
    if (indices.length === 0) {
      showToast('No URLs selected.', 'warning');
      return;
    }
    if (!confirm('Remove ' + indices.length + ' selected URL(s)?')) return;
    
    indices.sort(function(a, b) { return b - a; });
    for (var i = 0; i < indices.length; i++) {
      urlEntries.splice(indices[i], 1);
    }
    
    renderUrlList();
    updateStats();
    showToast('Removed ' + indices.length + ' URL(s).', 'info');
  }

  // ==================== INITIALIZATION ====================

  function init() {
    // Load database cache first
    loadDatabaseCache(function() {
      // Then load saved URLs
      var hasSavedData = loadFromLocalStorage();
      
      // Sync theme from storage
      syncThemeFromStorage();
      
      // Set up real-time theme listener
      setupThemeListener();
      
      // Set up database change listener
      setupDatabaseListener();
      
      // Update theme toggle UI
      updateThemeToggleUI();
      
      // Add batch configuration controls
      addBatchControls();
      
      // Theme toggle button
      var themeToggle = document.getElementById('themeToggle');
      if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
      }
      
      // Process Button
      document.getElementById('processBtn').addEventListener('click', function() {
        var text = document.getElementById('urlInput').value;
        processInput(text, true);
      });

      // Open All Button
      document.getElementById('openAllBtn').addEventListener('click', function() { openUrls(); });

      // Stop Button - First click pauses, second click stops
      document.getElementById('stopBtn').addEventListener('click', function() {
        if (isOpening && !isPaused) {
          pauseOpening();
          showToast('\u23F8\uFE0F Opening paused. Check your tabs. Click Resume to continue.', 'warning');
        } else if (isPaused) {
          stopOpening();
          showToast('\u23F9\uFE0F Opening stopped completely.', 'warning');
        }
      });

      // Resume Button
      document.getElementById('resumeBtn').addEventListener('click', function() {
        resumeOpening();
        showToast('\u25B6\uFE0F Resuming batch opening...', 'info');
      });

      // Clear Button
      document.getElementById('clearBtn').addEventListener('click', function() {
        if (urlEntries.length === 0) return;
        if (!confirm('Clear all ' + urlEntries.length + ' URLs?\n\nThis action cannot be undone.')) return;
        stopOpening();
        urlEntries = [];
        document.getElementById('urlInput').value = '';
        document.getElementById('fileInput').value = '';
        localStorage.removeItem('bulk-url-opener-data');
        renderUrlList();
        updateStats();
        showToast('All URLs cleared.', 'info');
      });

      // Export Button
      document.getElementById('exportBtn').addEventListener('click', exportUrls);

      // Import Button
      document.getElementById('importBtn').addEventListener('click', function() {
        document.getElementById('fileInput').click();
      });

      // File Input
      document.getElementById('fileInput').addEventListener('change', function(e) {
        if (e.target.files[0]) {
          importFile(e.target.files[0]);
        }
      });

      // Open Database
      var openDatabaseBtn = document.getElementById('openDatabaseBtn');
      if (openDatabaseBtn) {
        openDatabaseBtn.addEventListener('click', function() {
          if (typeof chrome !== 'undefined' && chrome.runtime) {
            window.open(chrome.runtime.getURL('database.html'), '_blank');
          }
        });
      }

      // Auto-process on paste with append mode
      document.getElementById('urlInput').addEventListener('paste', function() {
        setTimeout(function() {
          var text = document.getElementById('urlInput').value;
          if (text.length > 0) {
            processInput(text, true);
          }
        }, 150);
      });

      // Filters
      document.getElementById('searchInput').addEventListener('input', renderUrlList);
      document.getElementById('filterSelect').addEventListener('change', renderUrlList);

      // Demo chips
      var demoChips = document.querySelectorAll('.demo-chip');
      for (var i = 0; i < demoChips.length; i++) {
        demoChips[i].addEventListener('click', function() {
          var urls = this.getAttribute('data-urls');
          document.getElementById('urlInput').value = urls;
          processInput(urls, false);
        });
      }

      // Bulk actions
      document.getElementById('selectAllBtn').addEventListener('click', selectAll);
      document.getElementById('deselectAllBtn').addEventListener('click', deselectAll);
      document.getElementById('openSelectedBtn').addEventListener('click', openSelected);
      document.getElementById('removeSelectedBtn').addEventListener('click', removeSelected);

      // Keyboard shortcuts
      document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          var text = document.getElementById('urlInput').value;
          processInput(text, true);
        }
        
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'O') {
          e.preventDefault();
          openUrls();
        }
        
        if (e.key === 'Escape') {
          if (isOpening && !isPaused) {
            e.preventDefault();
            pauseOpening();
            showToast('\u23F8\uFE0F Opening paused. Press Escape again to stop.', 'warning');
          } else if (isPaused) {
            e.preventDefault();
            stopOpening();
            showToast('\u23F9\uFE0F Opening stopped.', 'warning');
          }
        }
        
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'X') {
          e.preventDefault();
          if (urlEntries.length > 0 && confirm('Clear all URLs?')) {
            stopOpening();
            urlEntries = [];
            document.getElementById('urlInput').value = '';
            document.getElementById('fileInput').value = '';
            localStorage.removeItem('bulk-url-opener-data');
            renderUrlList();
            updateStats();
            showToast('All URLs cleared.', 'info');
          }
        }
      });

      // Save before page unload
      window.addEventListener('beforeunload', function() {
        saveToLocalStorage();
      });

      // Initial render with saved data if available
      renderUrlList();
      updateStats();
      
      if (hasSavedData && urlEntries.length > 0) {
        var validCount = 0;
        var dbCount = 0;
        for (var i = 0; i < urlEntries.length; i++) {
          if (urlEntries[i].valid) validCount++;
          if (urlEntries[i].inDatabase) dbCount++;
        }
        var msg = '\uD83D\uDCC2 Loaded ' + urlEntries.length + ' saved URLs (' + validCount + ' valid)';
        if (dbCount > 0) msg += ' - ' + dbCount + ' found in database';
        showToast(msg, 'info');
      }
    });
    
    console.log('Bulk URL Opener v1.2 Final initialized');
    console.log('Features: DB checking, batch confirmation, auto-pause, localStorage persistence');
  }

  function addBatchControls() {
    var inputPanel = document.querySelector('.input-panel');
    if (!inputPanel) return;
    
    var delayGroup = document.querySelector('#delaySelect').closest('.filter-group');
    
    // Create batch size control
    var batchSizeGroup = document.createElement('div');
    batchSizeGroup.className = 'filter-group';
    batchSizeGroup.innerHTML = 
      '<label>\uD83D\uDCE6 Batch Size</label>' +
      '<select id="batchSizeSelect">' +
      '  <option value="5">5 URLs per batch</option>' +
      '  <option value="10" selected>10 URLs per batch (Recommended)</option>' +
      '  <option value="15">15 URLs per batch</option>' +
      '  <option value="20">20 URLs per batch</option>' +
      '  <option value="25">25 URLs per batch</option>' +
      '</select>' +
      '<div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;">' +
      '  Number of tabs to open before confirmation' +
      '</div>';
    
    // Create batch delay control
    var batchDelayGroup = document.createElement('div');
    batchDelayGroup.className = 'filter-group';
    batchDelayGroup.innerHTML = 
      '<label>\u23F1\uFE0F Delay Between Batches</label>' +
      '<select id="batchDelaySelect">' +
      '  <option value="1000">1 second</option>' +
      '  <option value="2000" selected>2 seconds (Recommended)</option>' +
      '  <option value="3000">3 seconds</option>' +
      '  <option value="5000">5 seconds</option>' +
      '  <option value="10000">10 seconds</option>' +
      '</select>' +
      '<div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;">' +
      '  Pause between each batch to let tabs load' +
      '</div>';
    
    if (delayGroup && delayGroup.parentNode) {
      delayGroup.parentNode.insertBefore(batchSizeGroup, delayGroup);
      delayGroup.parentNode.insertBefore(batchDelayGroup, delayGroup);
    }
  }

  // Start the app when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();