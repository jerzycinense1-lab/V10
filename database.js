// ==================== LINKTOOL INTELLIGENCE SUITE v2.9 ====================

(function() {
  'use strict';

  // ==================== THEME & DARK MODE SYNC ====================
  const ThemeManager = {
    applyColor(color) {
      if (!color) return;
      let styleEl = document.getElementById('gdi-theme-override');
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'gdi-theme-override';
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = `
        :root {
          --primary: ${color} !important;
          --primary-hover: ${color} !important;
          --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${color} 100%) !important;
        }
        body.dark-theme {
          --primary: ${color} !important;
          --primary-hover: ${color} !important;
          --primary-gradient: linear-gradient(135deg, #0F172A 0%, ${color} 100%) !important;
        }
      `;
    },
    applyDark(isDark) {
      const apply = () => {
        if (isDark) document.body.classList.add('dark-theme');
        else document.body.classList.remove('dark-theme');
      };
      if (document.body) apply();
      else window.addEventListener('DOMContentLoaded', apply);
    },
    init() {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.sync.get(['themePrimary', 'darkMode'], (res) => {
          if (res.themePrimary) this.applyColor(res.themePrimary);
          this.applyDark(res.darkMode === true);
        });
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area === 'sync') {
            if (changes.themePrimary && changes.themePrimary.newValue) this.applyColor(changes.themePrimary.newValue);
            if (changes.darkMode !== undefined) this.applyDark(changes.darkMode.newValue === true);
          }
        });
      }
    }
  };
  ThemeManager.init();

  // ==================== STATE MANAGEMENT ====================
  const State = {
    dbEntries: [],
    approvedEntries: [],
    outreachedEntries: [],
    closedDealEntries: [],
    pbnEntries: [],
    activeTab: 'db',
    selectedRows: new Set(),
    currentPages: { 
      db: 1, approved: 1, outreached: 1, 
      closedDeals: 1, pbn: 1 
    },
    rowsPerPage: 50,
    sortConfig: {
      db: { field: 'domain', direction: 'asc' },
      approved: { field: 'date', direction: 'desc' },
      outreached: { field: 'date', direction: 'desc' },
      closedDeals: { field: 'domain', direction: 'asc' },
      pbn: { field: 'domain', direction: 'asc' }
    },
    filters: {
      db: { search: '', client: '', priceMin: '', priceMax: '' },
      approved: { search: '' },
      outreached: { search: '' },
      closedDeals: { search: '', category: '' },
      pbn: { search: '' }
    },
    editingCell: null
  };

  const VIEW_MAP = {
    'db': 'viewDB',
    'approved': 'viewApproved',
    'outreached': 'viewOutreached',
    'closedDeals': 'viewClosedDeals',
    'pbn': 'viewPBN'
  };

  const TABLE_MAP = {
    'db': 'tableDB',
    'approved': 'tableApproved',
    'outreached': 'tableOutreached',
    'closedDeals': 'tableClosed',
    'pbn': 'tablePBN'
  };

  // ==================== TOAST NOTIFICATIONS ====================
  const Toast = {
    show(message, type = 'info') {
      const container = document.getElementById('toastContainer');
      if (!container) return;

      const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span>${message}</span>
      `;

      container.appendChild(toast);
      
      requestAnimationFrame(() => {
        requestAnimationFrame(() => toast.classList.add('show'));
      });

      // Increase timeout slightly so user can click undo
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
      }, 5000); 
    }
  };

  // ==================== UNDO MANAGER ====================
  const UndoManager = {
    stack: [],
    
    pushAction(type, data, restoreCallback) {
      this.stack.push({ type, data, restoreCallback });
      
      Toast.show(`Action executed. <a id="btnToastUndo" style="color:var(--primary); font-weight:bold; cursor:pointer; text-decoration:underline; margin-left:8px;">Undo</a>`, 'info');
      
      setTimeout(() => {
        const undoBtn = document.getElementById('btnToastUndo');
        if (undoBtn) {
          undoBtn.onclick = () => {
            const action = this.stack.pop();
            if (action && action.restoreCallback) {
              action.restoreCallback(action.data);
              Toast.show('↩️ Action reverted!', 'success');
            }
          };
        }
      }, 50);
    }
  };

  // ==================== STORAGE BACKUP ====================
  const StorageBackup = {
    createSnapshot(reason = 'auto') {
      chrome.storage.local.get(['linktoolDB', 'approvedSites', 'outreachedSites', 'closedDeals', 'pbnBlacklist'], (res) => {
        const snapshot = {
          timestamp: new Date().toISOString(),
          reason: reason,
          data: res
        };
        chrome.storage.local.set({ gdi_last_backup: snapshot }, () => {
          console.log(`🛡️ Database Auto-Snapshot created (${reason})`);
        });
      });
    },

    restoreLastSnapshot() {
      chrome.storage.local.get(['gdi_last_backup'], (res) => {
        if (!res.gdi_last_backup) {
          Toast.show('No backup snapshot found.', 'warning');
          return;
        }
        if (confirm(`Restore database backup from ${new Date(res.gdi_last_backup.timestamp).toLocaleString()}?`)) {
          chrome.storage.local.set(res.gdi_last_backup.data, () => {
            DataLoader.loadAll();
            Toast.show('✅ Database restored from backup!', 'success');
          });
        }
      });
    }
  };

  // ==================== DEEP EMAIL VERIFICATION ENGINE ====================
  const EmailVerifier = {
    rolePrefixes: ['info', 'contact', 'admin', 'sales', 'support', 'hello', 'team', 'enquiries', 'webmaster', 'editor'],
    freeDomains: ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'icloud.com', 'protonmail.com'],
    disposableDomains: ['tempmail.com', '10minutemail.com', 'guerrillamail.com', 'mailinator.com', 'yopmail.com', 'throwawaymail.com'],
    
    async verify(email) {
      // Strip any existing status emojis
      let cleanEmail = email.replace(/[✅🟢⚠️❌❓\s]/g, '').trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!emailRegex.test(cleanEmail)) return `❌ ${cleanEmail}`; // Invalid Syntax
      
      const [localPart, domain] = cleanEmail.toLowerCase().split('@');
      
      if (this.disposableDomains.includes(domain)) return `❌ ${cleanEmail}`; // Disposable/Fake
      
      try {
        // Live DNS Check for Mail Exchange (MX) Records
        const res = await fetch(`https://dns.google/resolve?name=${domain}&type=MX`);
        const data = await res.json();
        
        if (!data.Answer || data.Answer.length === 0) {
          return `❌ ${cleanEmail}`; // Dead Domain / No Mail Server
        }
        
        // Categorize Valid Emails
        if (this.freeDomains.includes(domain)) {
          return `🟢 ${cleanEmail}`; // Valid: Free/Personal Address
        } else if (this.rolePrefixes.includes(localPart)) {
          return `⚠️ ${cleanEmail}`; // Valid: Catch-all / Role Address
        } else {
          return `✅ ${cleanEmail}`; // Valid: Direct Corporate Address
        }
      } catch (err) {
        return `❓ ${cleanEmail}`; // DNS Timeout or Network Error
      }
    }
  };

  // ==================== HELPER FUNCTIONS ====================
  function escapeHtml(text) {
    if (typeof text !== 'string') return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function cleanDomain(raw) {
    return raw.trim().toLowerCase()
      .replace(/"/g, '')
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .split('/')[0]
      .split('?')[0];
  }

  function formatDisplayPrice(price) {
    if (!price || price === '-') return '-';
    const num = parseFloat(String(price).replace(/[^0-9.]/g, ''));
    return isNaN(num) ? price : '$' + price;
  }

  function matchesAdvancedQuery(entry, query, tab) {
    if (!query) return true;
    let q = query.toLowerCase().trim();

    // Handle price comparison operator (e.g., price:>50 or price:<200)
    const priceMatch = q.match(/price:(>|<|>=|<=)?(\d+)/);
    if (priceMatch && (tab === 'db' || tab === 'closedDeals')) {
      const operator = priceMatch[1] || '==';
      const targetPrice = parseFloat(priceMatch[2]);
      const rawPrice = tab === 'db' ? entry.latestPrice : entry.price;
      const price = parseFloat(String(rawPrice || '').replace(/[^0-9.]/g, '')) || 0;

      switch (operator) {
        case '>': if (!(price > targetPrice)) return false; break;
        case '<': if (!(price < targetPrice)) return false; break;
        case '>=': if (!(price >= targetPrice)) return false; break;
        case '<=': if (!(price <= targetPrice)) return false; break;
        default: if (price !== targetPrice) return false;
      }
      q = q.replace(priceMatch[0], '').trim();
    }

    if (!q) return true;

    // Fallback to full text match
    const searchStr = JSON.stringify(entry).toLowerCase();
    return searchStr.includes(q);
  }

  function downloadFile(content, filename, type) {
    const blob = new Blob(['\ufeff' + content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  // ==================== INLINE EDITING SYSTEM ====================
  function makeCellEditable(tab, field, value, saveCallback) {
    let originalValue = value;
    
    const getInputType = (field) => {
      if (field === 'dummyEmail') return 'textarea';
      return 'input';
    };
    
    const displaySpan = document.createElement('span');
    displaySpan.className = 'editable-cell';
    displaySpan.style.cssText = 'display: block; padding: 2px 20px 2px 4px; min-height: 20px;';
    displaySpan.title = 'Double-click to edit';
    displaySpan.textContent = value || '-';
    
    const editIcon = document.createElement('span');
    editIcon.className = 'edit-icon';
    editIcon.textContent = '✎';
    displaySpan.appendChild(editIcon);
    
    displaySpan.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      startEditing();
    });
    
    displaySpan.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    
    function startEditing() {
      if (State.editingCell) {
        State.editingCell.cancelEditing();
      }
      
      const inputType = getInputType(field);
      let inputEl;
      
      if (inputType === 'textarea') {
        inputEl = document.createElement('textarea');
        inputEl.style.cssText = 'width: 100%; padding: 6px 8px; border: none; background: transparent; color: var(--text-primary); font-family: inherit; font-size: inherit; outline: none; box-sizing: border-box; resize: vertical; min-height: 60px;';
      } else {
        inputEl = document.createElement('input');
        inputEl.type = 'text';
        inputEl.style.cssText = 'width: 100%; padding: 6px 8px; border: none; background: transparent; color: var(--text-primary); font-family: inherit; font-size: inherit; outline: none; box-sizing: border-box;';
      }
      
      const cleanValue = (originalValue === '-' || originalValue === 'No email found' || originalValue === 'No email') ? '' : originalValue;
      inputEl.value = cleanValue;
      
      const parent = displaySpan.parentNode;
      parent.classList.add('editing');
      parent.replaceChild(inputEl, displaySpan);
      inputEl.focus();
      inputEl.select();
      
      State.editingCell = {
        cancelEditing: () => {
          parent.classList.remove('editing');
          if (inputEl.parentNode === parent) {
            parent.replaceChild(displaySpan, inputEl);
          }
          State.editingCell = null;
        }
      };
      
      function saveEdit() {
        const newValue = inputEl.value.trim();
        parent.classList.remove('editing');
        
        if (inputEl.parentNode === parent) {
            parent.replaceChild(displaySpan, inputEl);
        }
        State.editingCell = null;
        
        if (newValue !== cleanValue) {
          saveCallback(newValue || (field === 'emails' ? 'No email found' : '-'));
          
          displaySpan.textContent = newValue || (field === 'emails' ? 'No email found' : '-');
          displaySpan.appendChild(editIcon);
          originalValue = newValue || (field === 'emails' ? 'No email found' : '-');
        }
      }
      
      inputEl.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && (inputType === 'input' || e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          saveEdit();
        }
        if (e.key === 'Escape') {
          e.preventDefault();
          State.editingCell.cancelEditing();
        }
      });
      
      inputEl.addEventListener('blur', function() {
        setTimeout(() => {
          if (State.editingCell && document.activeElement !== inputEl) {
            saveEdit();
          }
        }, 150);
      });
      
      inputEl.addEventListener('click', function(e) {
        e.stopPropagation();
      });
    }
    
    return displaySpan;
  }

  // ==================== DATA LOADING & SANITIZATION ====================
  const DataLoader = {
    sanitizeDatabase(callback) {
      chrome.storage.local.get(['approvedSites', 'outreachedSites', 'closedDeals', 'pbnBlacklist'], (res) => {
        let changed = false;
        
        const pbnSet = new Set();
        const pbnClean = [];
        (res.pbnBlacklist || []).forEach(item => {
            const obj = typeof item === 'string' ? { domain: item, date: 'Legacy' } : item;
            const d = cleanDomain(obj.domain);
            if(d && !pbnSet.has(d)) { pbnSet.add(d); obj.domain = d; pbnClean.push(obj); }
            else changed = true;
        });

        const closedSet = new Set();
        const closedClean = [];
        (res.closedDeals || []).forEach(item => {
            const d = cleanDomain(item.domain || '');
            if(d && !closedSet.has(d)) { closedSet.add(d); item.domain = d; closedClean.push(item); }
            else changed = true;
        });

        const outreachedSet = new Set();
        const outreachedClean = [];
        (res.outreachedSites || []).forEach(item => {
            const d = cleanDomain(item.domain);
            if(d && !outreachedSet.has(d)) {
                outreachedSet.add(d);
                item.domain = d;
                outreachedClean.push(item);
            } else changed = true;
        });

        const approvedSet = new Set();
        const approvedClean = [];
        (res.approvedSites || []).forEach(item => {
            const d = cleanDomain(item.domain);
            if(d && !pbnSet.has(d) && !closedSet.has(d) && !outreachedSet.has(d) && !approvedSet.has(d)) {
                approvedSet.add(d);
                item.domain = d;
                approvedClean.push(item);
            } else changed = true;
        });

        if (changed) {
            console.log('🧹 Sanitize Engine ran. Legacy duplicates scrubbed.');
            chrome.storage.local.set({
                pbnBlacklist: pbnClean,
                closedDeals: closedClean,
                outreachedSites: outreachedClean,
                approvedSites: approvedClean
            }, () => {
                if(callback) callback();
            });
        } else {
            if(callback) callback();
        }
      });
    },

    loadAll() {
      this.loadMasterDB();
      this.loadApproved();
      this.loadOutreached();
      this.loadClosedDeals();
      this.loadPBN();
    },

    loadCategory(storageKey, stateKey, mapCallback) {
      chrome.storage.local.get([storageKey], (res) => {
        if (chrome.runtime.lastError) return;
        
        const rawData = res[storageKey] || [];
        State[stateKey] = mapCallback ? rawData.map(mapCallback) : rawData;
        
        const tabMap = {
          'approvedSites': 'approved',
          'outreachedSites': 'outreached',
          'closedDeals': 'closedDeals',
          'pbnBlacklist': 'pbn'
        };
        
        this.updateStatsAndRender(tabMap[storageKey]);
      });
    },

    loadMasterDB() {
      chrome.storage.local.get(['linktoolDB'], (res) => {
        if (chrome.runtime.lastError) return;
        const db = res.linktoolDB || {};
        State.dbEntries = Object.entries(db).map(([domain, history]) => {
          const [latestPrice, latestClient, latestDate] = history[0] || ['-', '-', '-'];
          return { domain, history, latestPrice, latestClient, latestDate, historyCount: history.length };
        });
        this.updateStatsAndRender('db');
      });
    },

    loadApproved() { this.loadCategory('approvedSites', 'approvedEntries', item => ({ ...item, status: item.status || 'Pending' })); },
    loadOutreached() { this.loadCategory('outreachedSites', 'outreachedEntries', item => ({ ...item, status: item.status || 'Outreached' })); },
    loadClosedDeals() { this.loadCategory('closedDeals', 'closedDealEntries', null); },
    loadPBN() { this.loadCategory('pbnBlacklist', 'pbnEntries', item => typeof item === 'string' ? { domain: item, date: 'Legacy' } : item); },

    updateStatsAndRender(tab) {
      this.updateQuickStats();
      this.updateTabBadges();
      if (tab && State.activeTab === tab) this.renderView(tab);
    },

    updateQuickStats() {
      const totalEl = document.getElementById('statTotal');
      const approvedEl = document.getElementById('statApproved');
      const outreachedEl = document.getElementById('statOutreached');
      const closedEl = document.getElementById('statClosedDeals');
      const avgPriceEl = document.getElementById('statAvgPrice');
      const pbnEl = document.getElementById('statPBN');

      if (totalEl) totalEl.textContent = State.dbEntries.length.toLocaleString();
      if (approvedEl) approvedEl.textContent = State.approvedEntries.length.toLocaleString();
      if (outreachedEl) outreachedEl.textContent = State.outreachedEntries.length.toLocaleString();
      if (closedEl) closedEl.textContent = State.closedDealEntries.length.toLocaleString();
      if (pbnEl) pbnEl.textContent = State.pbnEntries.length.toLocaleString();

      if (avgPriceEl) {
        const prices = State.dbEntries
          .map(e => parseFloat(String(e.latestPrice).replace(/[^0-9.]/g, '')) || 0)
          .filter(p => p > 0);
        const avg = prices.length > 0 ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
        avgPriceEl.textContent = '$' + avg.toLocaleString();
      }
    },

    updateTabBadges() {
      const badgeMap = {
        'badgeDB': State.dbEntries.length,
        'badgeApproved': State.approvedEntries.length,
        'badgeOutreached': State.outreachedEntries.length,
        'badgeClosedDeals': State.closedDealEntries.length,
        'badgePBN': State.pbnEntries.length
      };
      Object.entries(badgeMap).forEach(([id, count]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = count;
      });
    },

    renderView(tab) {
      State.activeTab = tab;
      const viewId = VIEW_MAP[tab];
      if (!viewId) return;

      document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
      const viewPanel = document.getElementById(viewId);
      if (viewPanel) viewPanel.classList.add('active');

      document.querySelectorAll('.nav-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tab);
      });

      switch (tab) {
        case 'db': Renderer.renderMasterDB(); break;
        case 'approved': Renderer.renderApproved(); break;
        case 'outreached': Renderer.renderOutreached(); break;
        case 'closedDeals': Renderer.renderClosedDeals(); break;
        case 'pbn': Renderer.renderPBN(); break;
      }

      Renderer.updateBulkActionBar();
    }
  };

  // ==================== RENDERER ====================
  const Renderer = {
    getSortIcon(tab, field) {
      const config = State.sortConfig[tab];
      if (config.field === field) {
        return config.direction === 'asc' 
          ? '<span class="sort-icon" style="color: var(--primary);">▼</span>'
          : '<span class="sort-icon" style="color: var(--primary);">▲</span>';
      }
      return '<span class="sort-icon">↕</span>';
    },

    createSortableHeader(label, field, tab) {
      const config = State.sortConfig[tab];
      const isSorted = config.field === field;
      const cellClass = isSorted ? `sorted sorted-${config.direction}` : '';
      
      return `<th class="${cellClass}" data-sort-tab="${tab}" data-sort-field="${field}">
        ${label} ${this.getSortIcon(tab, field)}
      </th>`;
    },

    renderMasterDB() {
      const tbody = document.querySelector('#tableDB tbody');
      if (!tbody) return;

      const { search, client, priceMin, priceMax } = State.filters.db;
      let filtered = [...State.dbEntries];

      if (search) {
        filtered = filtered.filter(e => matchesAdvancedQuery(e, search, 'db'));
      }
      if (client) {
        filtered = filtered.filter(e => e.latestClient.toLowerCase() === client.toLowerCase());
      }
      const minP = parseFloat(priceMin) || 0;
      const maxP = parseFloat(priceMax) || Infinity;
      filtered = filtered.filter(e => {
        const price = parseFloat(String(e.latestPrice).replace(/[^0-9.]/g, '')) || 0;
        return price >= minP && price <= maxP;
      });

      filtered = this.sortDB(filtered);

      const totalPages = Math.ceil(filtered.length / State.rowsPerPage) || 1;
      let page = State.currentPages.db;
      if (page > totalPages) page = totalPages;
      if (page < 1) page = 1;
      State.currentPages.db = page;

      const start = (page - 1) * State.rowsPerPage;
      const pageData = filtered.slice(start, start + State.rowsPerPage);

      const thead = document.querySelector('#tableDB thead tr');
      if (thead) {
        thead.innerHTML = `
          <th style="width: 40px;"><input type="checkbox" id="selectAllDB" class="custom-checkbox"></th>
          ${this.createSortableHeader('Domain', 'domain', 'db')}
          ${this.createSortableHeader('Price', 'latestPrice', 'db')}
          ${this.createSortableHeader('Client', 'latestClient', 'db')}
          ${this.createSortableHeader('Last Updated', 'latestDate', 'db')}
          <th style="width: 10%;">Actions</th>
        `;
        const selectAll = document.getElementById('selectAllDB');
        if (selectAll) {
          selectAll.addEventListener('change', (e) => {
            document.querySelectorAll('#tableDB tbody .row-checkbox').forEach(cb => {
              cb.checked = e.target.checked;
              const domain = cb.dataset.domain;
              if (e.target.checked) State.selectedRows.add(domain);
              else State.selectedRows.delete(domain);
            });
            this.updateBulkActionBar();
          });
        }
      }

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-muted);">
          <div class="empty-state-icon">📂</div>
          <h2>No entries found</h2>
          <p>${search || client ? 'Try adjusting your filters.' : 'Import data to get started.'}</p>
        </td></tr>`;
      } else {
        tbody.innerHTML = '';
        
        pageData.forEach(entry => {
          const displayPrice = formatDisplayPrice(entry.latestPrice);
          const isSelected = State.selectedRows.has(entry.domain);
          
          const tr = document.createElement('tr');
          tr.dataset.domain = entry.domain;
          tr.className = isSelected ? 'selected' : '';
          
          // Checkbox
          const tdCheck = document.createElement('td');
          tdCheck.style.textAlign = 'center';
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.className = 'custom-checkbox row-checkbox';
          checkbox.dataset.domain = entry.domain;
          checkbox.checked = isSelected;
          checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            if (e.target.checked) State.selectedRows.add(entry.domain);
            else State.selectedRows.delete(entry.domain);
            this.updateBulkActionBar();
          });
          tdCheck.appendChild(checkbox);
          tr.appendChild(tdCheck);
          
          // Domain
          const tdDomain = document.createElement('td');
          const domainCell = document.createElement('div');
          domainCell.className = 'domain-cell';
          const domainLink = document.createElement('a');
          domainLink.href = `https://${entry.domain}`;
          domainLink.target = '_blank';
          domainLink.rel = 'noopener';
          domainLink.className = 'domain-link';
          domainLink.textContent = entry.domain;
          const domainMeta = document.createElement('div');
          domainMeta.className = 'domain-meta';
          domainMeta.innerHTML = `<span>📊 ${entry.historyCount} entries</span>${entry.latestDate ? `<span>📅 ${escapeHtml(entry.latestDate)}</span>` : ''}`;
          domainCell.appendChild(domainLink);
          domainCell.appendChild(domainMeta);
          tdDomain.appendChild(domainCell);
          tr.appendChild(tdDomain);
          
          // Price (editable with Optimistic UI)
          const tdPrice = document.createElement('td');
          tdPrice.className = 'price-cell';
          const priceEditable = makeCellEditable('db', 'latestPrice', String(displayPrice), (newValue) => {
            chrome.storage.local.get(['linktoolDB'], (res) => {
              const db = res.linktoolDB || {};
              if (db[entry.domain] && db[entry.domain].length > 0) {
                db[entry.domain][0][0] = newValue;
                chrome.storage.local.set({ linktoolDB: db }, () => {
                  const stateEntry = State.dbEntries.find(e => e.domain === entry.domain);
                  if (stateEntry) stateEntry.latestPrice = newValue;
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdPrice.appendChild(priceEditable);
          tr.appendChild(tdPrice);
          
          // Client (editable with Optimistic UI)
          const tdClient = document.createElement('td');
          tdClient.className = 'client-cell';
          const clientEditable = makeCellEditable('db', 'latestClient', entry.latestClient || '-', (newValue) => {
            chrome.storage.local.get(['linktoolDB'], (res) => {
              const db = res.linktoolDB || {};
              if (db[entry.domain] && db[entry.domain].length > 0) {
                db[entry.domain][0][1] = newValue;
                chrome.storage.local.set({ linktoolDB: db }, () => {
                  const stateEntry = State.dbEntries.find(e => e.domain === entry.domain);
                  if (stateEntry) stateEntry.latestClient = newValue;
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdClient.appendChild(clientEditable);
          tr.appendChild(tdClient);
          
          // Date
          const tdDate = document.createElement('td');
          tdDate.style.cssText = 'font-size:12px;color:var(--text-secondary);';
          tdDate.textContent = entry.latestDate || '-';
          tr.appendChild(tdDate);
          
          // Actions
          const tdActions = document.createElement('td');
          const actionBtn = document.createElement('button');
          actionBtn.className = 'row-action-btn action-trigger';
          actionBtn.dataset.domain = entry.domain;
          actionBtn.textContent = '⋮';
          actionBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.showActions(e, entry.domain, null);
          });
          tdActions.appendChild(actionBtn);
          tr.appendChild(tdActions);
          
          tbody.appendChild(tr);
        });
      }

      this.renderPagination('db', filtered.length, page, totalPages);
      this.populateClientFilter();
    },

    renderApproved() {
      const tbody = document.querySelector('#tableApproved tbody');
      if (!tbody) return;

      const { search } = State.filters.approved;
      let filtered = [...State.approvedEntries];

      if (search) {
        filtered = filtered.filter(e => matchesAdvancedQuery(e, search, 'approved'));
      }

      filtered = this.sortApproved(filtered);

      const totalPages = Math.ceil(filtered.length / State.rowsPerPage) || 1;
      let page = State.currentPages.approved;
      if (page > totalPages) page = totalPages;
      if (page < 1) page = 1;
      State.currentPages.approved = page;

      const start = (page - 1) * State.rowsPerPage;
      const pageData = filtered.slice(start, start + State.rowsPerPage);

      const thead = document.querySelector('#tableApproved thead tr');
      if (thead) {
        thead.innerHTML = `
          <th style="width: 40px;"><input type="checkbox" id="selectAllApproved" class="custom-checkbox"></th>
          ${this.createSortableHeader('Domain', 'domain', 'approved')}
          ${this.createSortableHeader('Emails Found', 'emails', 'approved')}
          ${this.createSortableHeader('Status', 'status', 'approved')}
          <th style="width: 10%;">Actions</th>
        `;
        const selectAll = document.getElementById('selectAllApproved');
        if (selectAll) {
          selectAll.addEventListener('change', (e) => {
            document.querySelectorAll('#tableApproved tbody .row-checkbox').forEach(cb => {
              cb.checked = e.target.checked;
              const domain = cb.dataset.domain;
              if (e.target.checked) State.selectedRows.add(domain);
              else State.selectedRows.delete(domain);
            });
            this.updateBulkActionBar();
          });
        }
      }

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--text-muted);">
          <div class="empty-state-icon">✅</div>
          <h2>No approved targets</h2>
          <p>Add domains to start tracking outreach targets.</p>
        </td></tr>`;
      } else {
        tbody.innerHTML = '';
        
        pageData.forEach(entry => {
          const statusClass = entry.status === 'Outreached' ? 'active' : 'pending';
          const isSelected = State.selectedRows.has(entry.domain);
          
          const tr = document.createElement('tr');
          tr.dataset.domain = entry.domain;
          tr.className = (isSelected ? 'selected ' : '') + (entry.status === 'Outreached' ? 'approved-row' : '');
          
          // Checkbox
          const tdCheck = document.createElement('td');
          tdCheck.style.textAlign = 'center';
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.className = 'custom-checkbox row-checkbox';
          checkbox.dataset.domain = entry.domain;
          checkbox.checked = isSelected;
          checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            if (e.target.checked) State.selectedRows.add(entry.domain);
            else State.selectedRows.delete(entry.domain);
            this.updateBulkActionBar();
          });
          tdCheck.appendChild(checkbox);
          tr.appendChild(tdCheck);
          
          // Domain
          const tdDomain = document.createElement('td');
          const domainCell = document.createElement('div');
          domainCell.className = 'domain-cell';
          const domainLink = document.createElement('a');
          domainLink.href = `https://${entry.domain}`;
          domainLink.target = '_blank';
          domainLink.rel = 'noopener';
          domainLink.className = 'domain-link';
          domainLink.textContent = entry.domain;
          const domainMeta = document.createElement('div');
          domainMeta.className = 'domain-meta';
          domainMeta.innerHTML = `<span>📅 ${escapeHtml(entry.date || 'Unknown')}</span>`;
          domainCell.appendChild(domainLink);
          domainCell.appendChild(domainMeta);
          tdDomain.appendChild(domainCell);
          tr.appendChild(tdDomain);
          
          // Emails (editable with Optimistic UI)
          const tdEmails = document.createElement('td');
          tdEmails.style.cssText = 'font-size:12px;color:var(--text-secondary);';
          const emailsEditable = makeCellEditable('approved', 'emails', entry.emails || 'No email found', (newValue) => {
            chrome.storage.local.get(['approvedSites'], (res) => {
              const list = res.approvedSites || [];
              const idx = list.findIndex(item => item.domain === entry.domain);
              if (idx > -1) {
                list[idx].emails = newValue || 'No email found';
                chrome.storage.local.set({ approvedSites: list }, () => {
                  const stateEntry = State.approvedEntries.find(e => e.domain === entry.domain);
                  if (stateEntry) stateEntry.emails = newValue || 'No email found';
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdEmails.appendChild(emailsEditable);
          tr.appendChild(tdEmails);
          
          // Status
          const tdStatus = document.createElement('td');
          const statusSpan = document.createElement('span');
          statusSpan.className = `status-badge ${statusClass} status-toggle`;
          statusSpan.dataset.domain = entry.domain;
          statusSpan.style.cursor = 'pointer';
          statusSpan.title = 'Click to transfer to Outreached';
          statusSpan.textContent = entry.status;
          statusSpan.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.toggleApprovedStatus(entry.domain);
          });
          tdStatus.appendChild(statusSpan);
          tr.appendChild(tdStatus);
          
          // Actions
          const tdActions = document.createElement('td');
          const actionBtn = document.createElement('button');
          actionBtn.className = 'row-action-btn action-trigger';
          actionBtn.dataset.domain = entry.domain;
          actionBtn.textContent = '⋮';
          actionBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.showActions(e, entry.domain, null);
          });
          tdActions.appendChild(actionBtn);
          tr.appendChild(tdActions);
          
          tbody.appendChild(tr);
        });
      }

      this.renderPagination('approved', filtered.length, page, totalPages);
    },

    renderOutreached() {
      const tbody = document.querySelector('#tableOutreached tbody');
      if (!tbody) return;

      const { search } = State.filters.outreached;
      let filtered = [...State.outreachedEntries];

      if (search) {
        filtered = filtered.filter(e => matchesAdvancedQuery(e, search, 'outreached'));
      }

      filtered = this.sortApproved(filtered);

      const totalPages = Math.ceil(filtered.length / State.rowsPerPage) || 1;
      let page = State.currentPages.outreached;
      if (page > totalPages) page = totalPages;
      if (page < 1) page = 1;
      State.currentPages.outreached = page;

      const start = (page - 1) * State.rowsPerPage;
      const pageData = filtered.slice(start, start + State.rowsPerPage);

      const thead = document.querySelector('#tableOutreached thead tr');
      if (thead) {
        thead.innerHTML = `
          <th style="width: 40px;"><input type="checkbox" id="selectAllOutreached" class="custom-checkbox"></th>
          ${this.createSortableHeader('Domain', 'domain', 'outreached')}
          ${this.createSortableHeader('Email Contacted', 'emails', 'outreached')}
          ${this.createSortableHeader('Date Sent', 'date', 'outreached')}
          ${this.createSortableHeader('Status', 'status', 'outreached')}
          <th style="width: 10%;">Actions</th>
        `;
        const selectAll = document.getElementById('selectAllOutreached');
        if (selectAll) {
          selectAll.addEventListener('change', (e) => {
            document.querySelectorAll('#tableOutreached tbody .row-checkbox').forEach(cb => {
              cb.checked = e.target.checked;
              const domain = cb.dataset.domain;
              if (e.target.checked) State.selectedRows.add(domain);
              else State.selectedRows.delete(domain);
            });
            this.updateBulkActionBar();
          });
        }
      }

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-muted);">
          <div class="empty-state-icon">📨</div>
          <h2>No outreached sites</h2>
          <p>Transfer from Approved or add manually.</p>
        </td></tr>`;
      } else {
        tbody.innerHTML = '';
        
        pageData.forEach(entry => {
          const statusClass = entry.status === 'Replied' ? 'active' : 
                              entry.status === 'Needs Follow-Up' ? 'blocked' : 'outreached';
          const isSelected = State.selectedRows.has(entry.domain);
          
          const MS_PER_DAY = 1000 * 60 * 60 * 24;
          const sentDate = new Date(entry.date);
          const daysSinceSent = Math.floor((Date.now() - sentDate.getTime()) / MS_PER_DAY);

          let isStale = false;
          if (entry.status === 'Outreached' && daysSinceSent >= 7) {
            isStale = true;
          }
          
          const tr = document.createElement('tr');
          tr.dataset.domain = entry.domain;
          tr.className = `${isSelected ? 'selected' : ''} ${isStale ? 'stale-warning' : ''}`;
          
          // Checkbox
          const tdCheck = document.createElement('td');
          tdCheck.style.textAlign = 'center';
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.className = 'custom-checkbox row-checkbox';
          checkbox.dataset.domain = entry.domain;
          checkbox.checked = isSelected;
          checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            if (e.target.checked) State.selectedRows.add(entry.domain);
            else State.selectedRows.delete(entry.domain);
            this.updateBulkActionBar();
          });
          tdCheck.appendChild(checkbox);
          tr.appendChild(tdCheck);
          
          // Domain
          const tdDomain = document.createElement('td');
          const domainCell = document.createElement('div');
          domainCell.className = 'domain-cell';
          const domainLink = document.createElement('a');
          domainLink.href = `https://${entry.domain}`;
          domainLink.target = '_blank';
          domainLink.rel = 'noopener';
          domainLink.className = 'domain-link';
          domainLink.textContent = entry.domain;
          const domainMeta = document.createElement('div');
          domainMeta.className = 'domain-meta';
          domainMeta.innerHTML = `<span>📅 ${escapeHtml(entry.date || 'Unknown')}</span>`;
          domainCell.appendChild(domainLink);
          domainCell.appendChild(domainMeta);
          tdDomain.appendChild(domainCell);
          tr.appendChild(tdDomain);
          
          // Email (editable with Optimistic UI)
          const tdEmail = document.createElement('td');
          tdEmail.style.cssText = 'font-size:12px;color:var(--text-secondary);';
          const emailEditable = makeCellEditable('outreached', 'emails', entry.emails || 'No email', (newValue) => {
            chrome.storage.local.get(['outreachedSites'], (res) => {
              const list = res.outreachedSites || [];
              const idx = list.findIndex(item => item.domain === entry.domain);
              if (idx > -1) {
                list[idx].emails = newValue || 'No email found';
                chrome.storage.local.set({ outreachedSites: list }, () => {
                  const stateEntry = State.outreachedEntries.find(e => e.domain === entry.domain);
                  if (stateEntry) stateEntry.emails = newValue || 'No email found';
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdEmail.appendChild(emailEditable);
          tr.appendChild(tdEmail);
          
          // Date
          const tdDate = document.createElement('td');
          tdDate.style.cssText = 'font-size:12px;color:var(--text-secondary);';
          tdDate.innerHTML = isStale 
            ? `<span style="color:var(--error); font-weight:bold;">⚠️ ${entry.date} (${daysSinceSent}d ago)</span>` 
            : entry.date || '-';
          tr.appendChild(tdDate);
          
          // Status
          const tdStatus = document.createElement('td');
          const statusSpan = document.createElement('span');
          statusSpan.className = `status-badge ${statusClass} status-toggle-out`;
          statusSpan.dataset.domain = entry.domain;
          statusSpan.style.cursor = 'pointer';
          statusSpan.title = 'Click to cycle: Outreached → Replied → Needs Follow-Up';
          statusSpan.textContent = entry.status;
          statusSpan.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.toggleOutreachedStatus(entry.domain);
          });
          tdStatus.appendChild(statusSpan);
          tr.appendChild(tdStatus);
          
          // Actions
          const tdActions = document.createElement('td');
          const actionBtn = document.createElement('button');
          actionBtn.className = 'row-action-btn action-trigger';
          actionBtn.dataset.domain = entry.domain;
          actionBtn.textContent = '⋮';
          actionBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.showActions(e, entry.domain, null);
          });
          tdActions.appendChild(actionBtn);
          tr.appendChild(tdActions);
          
          tbody.appendChild(tr);
        });
      }

      this.renderPagination('outreached', filtered.length, page, totalPages);
    },

    renderClosedDeals() {
      const tbody = document.querySelector('#tableClosed tbody');
      if (!tbody) return;

      const { search, category } = State.filters.closedDeals;
      let filtered = [...State.closedDealEntries];

      if (search) {
        filtered = filtered.filter(e => matchesAdvancedQuery(e, search, 'closedDeals'));
      }
      if (category) {
        filtered = filtered.filter(e => (e.category || '').toLowerCase() === category.toLowerCase());
      }

      filtered = this.sortClosed(filtered);

      const totalPages = Math.ceil(filtered.length / State.rowsPerPage) || 1;
      let page = State.currentPages.closedDeals;
      if (page > totalPages) page = totalPages;
      if (page < 1) page = 1;
      State.currentPages.closedDeals = page;

      const start = (page - 1) * State.rowsPerPage;
      const pageData = filtered.slice(start, start + State.rowsPerPage);

      const thead = document.querySelector('#tableClosed thead tr');
      if (thead) {
        thead.innerHTML = `
          <th style="width: 40px;"><input type="checkbox" id="selectAllClosed" class="custom-checkbox"></th>
          ${this.createSortableHeader('Category', 'category', 'closedDeals')}
          ${this.createSortableHeader('Domain', 'domain', 'closedDeals')}
          ${this.createSortableHeader('Contact', 'contact', 'closedDeals')}
          ${this.createSortableHeader('Price', 'price', 'closedDeals')}
          ${this.createSortableHeader('Dummy Email', 'dummyEmail', 'closedDeals')}
          <th style="width: 10%;">Actions</th>
        `;
        const selectAll = document.getElementById('selectAllClosed');
        if (selectAll) {
          selectAll.addEventListener('change', (e) => {
            document.querySelectorAll('#tableClosed tbody .row-checkbox').forEach(cb => {
              cb.checked = e.target.checked;
              const idx = cb.dataset.index;
              if (e.target.checked) State.selectedRows.add(`closed-${idx}`);
              else State.selectedRows.delete(`closed-${idx}`);
            });
            this.updateBulkActionBar();
          });
        }
      }

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--text-muted);">
          <div class="empty-state-icon">🤝</div>
          <h2>No closed deals</h2>
          <p>Add completed deals to track your success.</p>
        </td></tr>`;
      } else {
        tbody.innerHTML = '';
        
        pageData.forEach((entry) => {
          const displayPrice = formatDisplayPrice(entry.price);
          const actualIndex = State.closedDealEntries.indexOf(entry);
          const key = `closed-${actualIndex}`;
          const isSelected = State.selectedRows.has(key);
          
          const tr = document.createElement('tr');
          tr.dataset.index = actualIndex;
          tr.className = isSelected ? 'selected' : '';
          
          // Checkbox
          const tdCheck = document.createElement('td');
          tdCheck.style.textAlign = 'center';
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.className = 'custom-checkbox row-checkbox';
          checkbox.dataset.index = actualIndex;
          checkbox.checked = isSelected;
          checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            if (e.target.checked) State.selectedRows.add(key);
            else State.selectedRows.delete(key);
            this.updateBulkActionBar();
          });
          tdCheck.appendChild(checkbox);
          tr.appendChild(tdCheck);
          
          // Category (editable with Optimistic UI)
          const tdCategory = document.createElement('td');
          tdCategory.style.cssText = 'font-weight:600;color:var(--text-secondary);';
          const catEditable = makeCellEditable('closedDeals', 'category', entry.category || '-', (newValue) => {
            chrome.storage.local.get(['closedDeals'], (res) => {
              const list = res.closedDeals || [];
              if (actualIndex >= 0 && actualIndex < list.length) {
                list[actualIndex].category = newValue;
                chrome.storage.local.set({ closedDeals: list }, () => {
                  if(State.closedDealEntries[actualIndex]) State.closedDealEntries[actualIndex].category = newValue;
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdCategory.appendChild(catEditable);
          tr.appendChild(tdCategory);
          
          // Domain
          const tdDomain = document.createElement('td');
          const domainCell = document.createElement('div');
          domainCell.className = 'domain-cell';
          const domainLink = document.createElement('a');
          domainLink.href = `https://${entry.domain || ''}`;
          domainLink.target = '_blank';
          domainLink.rel = 'noopener';
          domainLink.className = 'domain-link';
          domainLink.textContent = entry.domain || '-';
          domainCell.appendChild(domainLink);
          tdDomain.appendChild(domainCell);
          tr.appendChild(tdDomain);
          
          // Contact (editable with Optimistic UI)
          const tdContact = document.createElement('td');
          tdContact.style.cssText = 'font-size:13px;';
          const contactEditable = makeCellEditable('closedDeals', 'contact', entry.contact || '-', (newValue) => {
            chrome.storage.local.get(['closedDeals'], (res) => {
              const list = res.closedDeals || [];
              if (actualIndex >= 0 && actualIndex < list.length) {
                list[actualIndex].contact = newValue;
                chrome.storage.local.set({ closedDeals: list }, () => {
                  if(State.closedDealEntries[actualIndex]) State.closedDealEntries[actualIndex].contact = newValue;
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdContact.appendChild(contactEditable);
          tr.appendChild(tdContact);
          
          // Price (editable with Optimistic UI)
          const tdPrice = document.createElement('td');
          tdPrice.className = 'price-cell';
          const priceEditable = makeCellEditable('closedDeals', 'price', String(displayPrice), (newValue) => {
            chrome.storage.local.get(['closedDeals'], (res) => {
              const list = res.closedDeals || [];
              if (actualIndex >= 0 && actualIndex < list.length) {
                list[actualIndex].price = newValue;
                chrome.storage.local.set({ closedDeals: list }, () => {
                  if(State.closedDealEntries[actualIndex]) State.closedDealEntries[actualIndex].price = newValue;
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdPrice.appendChild(priceEditable);
          tr.appendChild(tdPrice);
          
          // Dummy Email (editable with Optimistic UI)
          const tdEmail = document.createElement('td');
          tdEmail.style.cssText = 'font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);';
          const dummyEditable = makeCellEditable('closedDeals', 'dummyEmail', entry.dummyEmail || '-', (newValue) => {
            chrome.storage.local.get(['closedDeals'], (res) => {
              const list = res.closedDeals || [];
              if (actualIndex >= 0 && actualIndex < list.length) {
                list[actualIndex].dummyEmail = newValue;
                chrome.storage.local.set({ closedDeals: list }, () => {
                  if(State.closedDealEntries[actualIndex]) State.closedDealEntries[actualIndex].dummyEmail = newValue;
                  Toast.show('✅ Updated!', 'success');
                });
              }
            });
          });
          tdEmail.appendChild(dummyEditable);
          tr.appendChild(tdEmail);
          
          // Actions
          const tdActions = document.createElement('td');
          const actionBtn = document.createElement('button');
          actionBtn.className = 'row-action-btn action-trigger';
          actionBtn.dataset.index = actualIndex;
          actionBtn.textContent = '⋮';
          actionBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.showActions(e, entry.domain || '', actualIndex);
          });
          tdActions.appendChild(actionBtn);
          tr.appendChild(tdActions);
          
          tbody.appendChild(tr);
        });
      }

      this.renderPagination('closedDeals', filtered.length, page, totalPages);
      this.populateCategoryFilter();
    },

    renderPBN() {
      const tbody = document.querySelector('#tablePBN tbody');
      if (!tbody) return;

      const { search } = State.filters.pbn;
      let filtered = [...State.pbnEntries];

      if (search) {
        filtered = filtered.filter(e => matchesAdvancedQuery(e, search, 'pbn'));
      }

      filtered = this.sortPBN(filtered);

      const totalPages = Math.ceil(filtered.length / State.rowsPerPage) || 1;
      let page = State.currentPages.pbn;
      if (page > totalPages) page = totalPages;
      if (page < 1) page = 1;
      State.currentPages.pbn = page;

      const start = (page - 1) * State.rowsPerPage;
      const pageData = filtered.slice(start, start + State.rowsPerPage);

      const thead = document.querySelector('#tablePBN thead tr');
      if (thead) {
        thead.innerHTML = `
          <th style="width: 40px;"><input type="checkbox" id="selectAllPBN" class="custom-checkbox"></th>
          ${this.createSortableHeader('Toxic Domain', 'domain', 'pbn')}
          ${this.createSortableHeader('Date Flagged', 'date', 'pbn')}
          <th style="width: 10%;">Actions</th>
        `;
        const selectAll = document.getElementById('selectAllPBN');
        if (selectAll) {
          selectAll.addEventListener('change', (e) => {
            document.querySelectorAll('#tablePBN tbody .row-checkbox').forEach(cb => {
              cb.checked = e.target.checked;
              const domain = cb.dataset.domain;
              if (e.target.checked) State.selectedRows.add(domain);
              else State.selectedRows.delete(domain);
            });
            this.updateBulkActionBar();
          });
        }
      }

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:40px;color:var(--text-muted);">
          <div class="empty-state-icon">🛡️</div>
          <h2>Blacklist is clean</h2>
          <p>No toxic PBN sites flagged yet.</p>
        </td></tr>`;
      } else {
        tbody.innerHTML = '';
        
        pageData.forEach(entry => {
          const isSelected = State.selectedRows.has(entry.domain);
          
          const tr = document.createElement('tr');
          tr.dataset.domain = entry.domain;
          tr.className = `pbn-row ${isSelected ? 'selected' : ''}`;
          
          // Checkbox
          const tdCheck = document.createElement('td');
          tdCheck.style.textAlign = 'center';
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.className = 'custom-checkbox row-checkbox';
          checkbox.dataset.domain = entry.domain;
          checkbox.checked = isSelected;
          checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            if (e.target.checked) State.selectedRows.add(entry.domain);
            else State.selectedRows.delete(entry.domain);
            this.updateBulkActionBar();
          });
          tdCheck.appendChild(checkbox);
          tr.appendChild(tdCheck);
          
          // Domain
          const tdDomain = document.createElement('td');
          const domainCell = document.createElement('div');
          domainCell.className = 'domain-cell';
          const domainLink = document.createElement('a');
          domainLink.href = `https://${entry.domain}`;
          domainLink.target = '_blank';
          domainLink.rel = 'noopener';
          domainLink.className = 'domain-link';
          domainLink.textContent = entry.domain;
          domainCell.appendChild(domainLink);
          tdDomain.appendChild(domainCell);
          tr.appendChild(tdDomain);
          
          // Date
          const tdDate = document.createElement('td');
          tdDate.style.cssText = 'font-size:12px;color:var(--text-secondary);';
          const dateSpan = document.createElement('span');
          dateSpan.className = 'status-badge blocked';
          dateSpan.textContent = `🏴 ${entry.date || 'Legacy'}`;
          tdDate.appendChild(dateSpan);
          tr.appendChild(tdDate);
          
          // Actions
          const tdActions = document.createElement('td');
          const actionBtn = document.createElement('button');
          actionBtn.className = 'row-action-btn action-trigger';
          actionBtn.dataset.domain = entry.domain;
          actionBtn.textContent = '⋮';
          actionBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ActionHandler.showActions(e, entry.domain, null);
          });
          tdActions.appendChild(actionBtn);
          tr.appendChild(tdActions);
          
          tbody.appendChild(tr);
        });
      }

      this.renderPagination('pbn', filtered.length, page, totalPages);
    },

    // --- SORTING ---
    sortDB(data) {
      const { field, direction } = State.sortConfig.db;
      return [...data].sort((a, b) => {
        let valA, valB;
        switch (field) {
          case 'domain': valA = a.domain.toLowerCase(); valB = b.domain.toLowerCase(); break;
          case 'latestPrice': valA = parseFloat(String(a.latestPrice).replace(/[^0-9.]/g, '')) || 0; valB = parseFloat(String(b.latestPrice).replace(/[^0-9.]/g, '')) || 0; break;
          case 'latestClient': valA = (a.latestClient || '').toLowerCase(); valB = (b.latestClient || '').toLowerCase(); break;
          case 'latestDate': valA = new Date(a.latestDate || 0).getTime(); valB = new Date(b.latestDate || 0).getTime(); break;
          default: return 0;
        }
        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    },

    sortApproved(data) {
      const { field, direction } = State.sortConfig.approved;
      return [...data].sort((a, b) => {
        let valA, valB;
        switch (field) {
          case 'domain': valA = a.domain.toLowerCase(); valB = b.domain.toLowerCase(); break;
          case 'emails': valA = (a.emails || '').toLowerCase(); valB = (b.emails || '').toLowerCase(); break;
          case 'status': valA = (a.status || '').toLowerCase(); valB = (b.status || '').toLowerCase(); break;
          case 'date': valA = new Date(a.date || 0).getTime(); valB = new Date(b.date || 0).getTime(); break;
          default: return 0;
        }
        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    },

    sortClosed(data) {
      const { field, direction } = State.sortConfig.closedDeals;
      return [...data].sort((a, b) => {
        let valA, valB;
        switch (field) {
          case 'domain': valA = (a.domain || '').toLowerCase(); valB = (b.domain || '').toLowerCase(); break;
          case 'category': valA = (a.category || '').toLowerCase(); valB = (b.category || '').toLowerCase(); break;
          case 'contact': valA = (a.contact || '').toLowerCase(); valB = (b.contact || '').toLowerCase(); break;
          case 'price': valA = parseFloat(String(a.price || '').replace(/[^0-9.]/g, '')) || 0; valB = parseFloat(String(b.price || '').replace(/[^0-9.]/g, '')) || 0; break;
          case 'dummyEmail': valA = (a.dummyEmail || '').toLowerCase(); valB = (b.dummyEmail || '').toLowerCase(); break;
          default: return 0;
        }
        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    },

    sortPBN(data) {
      const { field, direction } = State.sortConfig.pbn;
      return [...data].sort((a, b) => {
        let valA, valB;
        switch (field) {
          case 'domain': valA = a.domain.toLowerCase(); valB = b.domain.toLowerCase(); break;
          case 'date': valA = new Date(a.date || 0).getTime(); valB = new Date(b.date || 0).getTime(); break;
          default: return 0;
        }
        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    },

    // --- PAGINATION ---
    renderPagination(tab, totalItems, currentPage, totalPages) {
      const infoIdMap = {
        'db': 'paginationInfoDB', 'approved': 'paginationInfoApproved',
        'outreached': 'paginationInfoOutreached', 'closedDeals': 'paginationInfoClosed',
        'pbn': 'paginationInfoPBN'
      };
      const controlsIdMap = {
        'db': 'paginationControlsDB', 'approved': 'paginationControlsApproved',
        'outreached': 'paginationControlsOutreached', 'closedDeals': 'paginationControlsClosed',
        'pbn': 'paginationControlsPBN'
      };

      const infoEl = document.getElementById(infoIdMap[tab]);
      const controlsEl = document.getElementById(controlsIdMap[tab]);
      if (!infoEl || !controlsEl) return;

      const start = totalItems === 0 ? 0 : (currentPage - 1) * State.rowsPerPage + 1;
      const end = Math.min(currentPage * State.rowsPerPage, totalItems);
      infoEl.textContent = `Showing ${start}–${end} of ${totalItems} entries`;

      let html = '';
      html += `<button class="page-btn" data-page="1" ${currentPage === 1 ? 'disabled' : ''}>««</button>`;
      html += `<button class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>‹</button>`;

      const maxVisible = 5;
      let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
      let endPage = Math.min(totalPages, startPage + maxVisible - 1);
      if (endPage - startPage < maxVisible - 1) startPage = Math.max(1, endPage - maxVisible + 1);

      for (let i = startPage; i <= endPage; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
      }

      html += `<button class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>›</button>`;
      html += `<button class="page-btn" data-page="${totalPages}" ${currentPage === totalPages ? 'disabled' : ''}>»»</button>`;

      controlsEl.innerHTML = html;

      const pageKeyMap = { db: 'db', approved: 'approved', outreached: 'outreached', closedDeals: 'closedDeals', pbn: 'pbn' };
      const pageKey = pageKeyMap[tab];

      controlsEl.querySelectorAll('.page-btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => {
          const newPage = parseInt(btn.dataset.page);
          if (newPage >= 1 && newPage <= totalPages) {
            State.currentPages[pageKey] = newPage;
            DataLoader.renderView(tab);
          }
        });
      });
    },

    // --- FILTERS ---
    populateClientFilter() {
      const select = document.getElementById('clientFilterDB');
      if (!select) return;
      const clients = new Set();
      State.dbEntries.forEach(e => { if (e.latestClient && e.latestClient !== '-') clients.add(e.latestClient); });
      const currentValue = select.value;
      select.innerHTML = '<option value="">All Clients</option>';
      Array.from(clients).sort().forEach(client => {
        const opt = document.createElement('option');
        opt.value = client; opt.textContent = client;
        select.appendChild(opt);
      });
      select.value = currentValue;
    },

    populateCategoryFilter() {
      const select = document.getElementById('categoryFilterClosed');
      if (!select) return;
      const categories = new Set();
      State.closedDealEntries.forEach(e => { if (e.category?.trim()) categories.add(e.category.trim()); });
      const currentValue = select.value;
      select.innerHTML = '<option value="">All Categories</option>';
      Array.from(categories).sort().forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat; opt.textContent = cat;
        select.appendChild(opt);
      });
      select.value = currentValue;
    },

    // --- BULK ACTION BAR ---
    updateBulkActionBar() {
      const bar = document.getElementById('bulkActionBar');
      const countEl = document.getElementById('selectedCount');
      if (!bar || !countEl) return;
      const count = State.selectedRows.size;
      
      if (count > 0) { 
        bar.classList.add('active'); 
        countEl.textContent = `${count} selected`; 
        
        // Show/Hide Email buttons based on active tab
        const isEmailTab = State.activeTab === 'approved' || State.activeTab === 'outreached';
        const verifyBtn = document.getElementById('btnBulkVerify');
        const draftBtn = document.getElementById('btnBulkDraft');
        const transferBtn = document.getElementById('btnBulkTransfer');
        
        if (verifyBtn) verifyBtn.style.display = isEmailTab ? 'inline-block' : 'none';
        if (draftBtn) draftBtn.style.display = isEmailTab ? 'inline-block' : 'none';
        if (transferBtn) transferBtn.style.display = State.activeTab === 'approved' ? 'inline-block' : 'none';
        
      } else {
        bar.classList.remove('active');
      }
    }
  };

  // ==================== ACTION HANDLER ====================
  const ActionHandler = {
    showActions(event, domain, index) {
      event.stopPropagation();
      const existing = document.querySelector('.action-menu.open');
      if (existing) existing.remove();
      
      const menu = document.createElement('div');
      menu.className = 'action-menu open';
      menu.style.cssText = 'position:fixed;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);z-index:1000;min-width:180px;padding:4px;animation:fadeSlideIn 0.15s ease;';
      
      // Keep menu on screen
      const x = Math.min(event.clientX - 160, window.innerWidth - 180);
      menu.style.left = x + 'px';
      menu.style.top = event.clientY + 8 + 'px';

      const items = this.getMenuItems(State.activeTab, domain, index);
      menu.innerHTML = items.map(item => `
        <div class="action-menu-item ${item.danger ? 'danger' : ''}" data-action="${item.action}" data-domain="${item.domain || ''}" data-index="${item.index || ''}">
          ${item.icon} ${item.label}
        </div>
      `).join('');

      document.body.appendChild(menu);
      
      const closeHandler = (e) => {
        if (!menu.contains(e.target)) { menu.remove(); document.removeEventListener('click', closeHandler); }
      };
      setTimeout(() => document.addEventListener('click', closeHandler), 10);
      
      menu.querySelectorAll('.action-menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = item.dataset.action;
          const d = item.dataset.domain;
          const idx = item.dataset.index;
          menu.remove();
          this.execute(action, d, idx);
        });
      });
    },

    getMenuItems(tab, domain, index) {
      switch (tab) {
        case 'db': return [
          { action: 'copy-domain', label: 'Copy Domain', icon: '📋', domain },
          { action: 'copy-price', label: 'Copy Price', icon: '💰', domain },
          { action: 'open-site', label: 'Open Site', icon: '🌐', domain },
          { action: 'delete-db', label: 'Delete Entry', icon: '🗑️', domain, danger: true }
        ];
        case 'approved': return [
          { action: 'compose-gmail', label: 'Draft in Gmail', icon: '✉️', domain },
          { action: 'copy-domain', label: 'Copy Domain', icon: '📋', domain },
          { action: 'copy-email', label: 'Copy Email', icon: '📧', domain },
          { action: 'verify-email', label: 'Verify Email', icon: '✅', domain },
          { action: 'open-site', label: 'Open Site', icon: '🌐', domain },
          { action: 'transfer-outreach', label: 'Move to Outreached', icon: '📨', domain },
          { action: 'delete-approved', label: 'Remove', icon: '🗑️', domain, danger: true }
        ];
        case 'outreached': return [
          { action: 'compose-gmail', label: 'Draft in Gmail', icon: '✉️', domain },
          { action: 'copy-domain', label: 'Copy Domain', icon: '📋', domain },
          { action: 'copy-email', label: 'Copy Email', icon: '📧', domain },
          { action: 'verify-email', label: 'Verify Email', icon: '✅', domain },
          { action: 'open-site', label: 'Open Site', icon: '🌐', domain },
          { action: 'delete-outreached', label: 'Remove', icon: '🗑️', domain, danger: true }
        ];
        case 'closedDeals': return [
          { action: 'copy-domain', label: 'Copy Domain', icon: '📋', domain },
          { action: 'open-site', label: 'Open Site', icon: '🌐', domain },
          { action: 'delete-closed', label: 'Remove Deal', icon: '🗑️', domain, index, danger: true }
        ];
        case 'pbn': return [
          { action: 'copy-domain', label: 'Copy Domain', icon: '📋', domain },
          { action: 'open-site', label: 'Open Site', icon: '🌐', domain },
          { action: 'unflag-pbn', label: 'Remove from Blacklist', icon: '✅', domain }
        ];
        default: return [];
      }
    },

    execute(action, domain, index) {
      switch (action) {
        case 'compose-gmail': this.openGmailDrafter(domain); break;
        case 'copy-domain': navigator.clipboard.writeText(domain).then(() => Toast.show('✅ Copied!', 'success')); break;
        case 'copy-price': {
          const dbEntry = State.dbEntries.find(e => e.domain === domain);
          if (dbEntry) navigator.clipboard.writeText(String(dbEntry.latestPrice)).then(() => Toast.show('✅ Copied!', 'success'));
          break;
        }
        case 'copy-email': {
          const entry = State.approvedEntries.find(e => e.domain === domain) || State.outreachedEntries.find(e => e.domain === domain);
          if (entry?.emails) {
            const cleanEmail = entry.emails.split(',')[0].replace(/[✅🟢⚠️❌❓\s]/g, '').trim();
            navigator.clipboard.writeText(cleanEmail).then(() => Toast.show('✅ Copied!', 'success'));
          }
          break;
        }
        case 'verify-email': {
          let isApproved = true;
          let entry = State.approvedEntries.find(e => e.domain === domain);
          if (!entry) {
            entry = State.outreachedEntries.find(e => e.domain === domain);
            isApproved = false;
          }
          
          if (entry && entry.emails && entry.emails !== 'No email found' && entry.emails !== 'No email') {
            this.verifyAndSaveEmails(entry, isApproved);
          } else {
            Toast.show('No emails to verify', 'warning');
          }
          break;
        }
        case 'open-site': window.open(`https://${domain}`, '_blank'); break;
        
        // --- Single Deletions using Undo Buffer ---
        case 'delete-db':
          chrome.storage.local.get(['linktoolDB'], (res) => {
            const db = res.linktoolDB || {};
            const deletedData = db[domain];
            delete db[domain];
            chrome.storage.local.set({ linktoolDB: db }, () => {
              State.selectedRows.delete(domain);
              DataLoader.loadMasterDB();
              UndoManager.pushAction('delete-db', { domain, data: deletedData }, (payload) => {
                chrome.storage.local.get(['linktoolDB'], (res2) => {
                  const db2 = res2.linktoolDB || {};
                  db2[payload.domain] = payload.data;
                  chrome.storage.local.set({ linktoolDB: db2 }, () => DataLoader.loadMasterDB());
                });
              });
            });
          });
          break;
        case 'delete-approved':
          chrome.storage.local.get(['approvedSites'], (res) => {
            let list = res.approvedSites || [];
            const idx = list.findIndex(item => item.domain === domain);
            if (idx > -1) {
              const deletedData = list[idx];
              list.splice(idx, 1);
              chrome.storage.local.set({ approvedSites: list }, () => {
                State.selectedRows.delete(domain);
                DataLoader.loadApproved();
                UndoManager.pushAction('delete-approved', { data: deletedData }, (payload) => {
                  chrome.storage.local.get(['approvedSites'], (res2) => {
                    const l2 = res2.approvedSites || [];
                    l2.push(payload.data);
                    chrome.storage.local.set({ approvedSites: l2 }, () => DataLoader.loadApproved());
                  });
                });
              });
            }
          });
          break;
        case 'delete-outreached':
          chrome.storage.local.get(['outreachedSites'], (res) => {
            let list = res.outreachedSites || [];
            const idx = list.findIndex(item => item.domain === domain);
            if (idx > -1) {
              const deletedData = list[idx];
              list.splice(idx, 1);
              chrome.storage.local.set({ outreachedSites: list }, () => {
                State.selectedRows.delete(domain);
                DataLoader.loadOutreached();
                UndoManager.pushAction('delete-outreached', { data: deletedData }, (payload) => {
                  chrome.storage.local.get(['outreachedSites'], (res2) => {
                    const l2 = res2.outreachedSites || [];
                    l2.push(payload.data);
                    chrome.storage.local.set({ outreachedSites: l2 }, () => DataLoader.loadOutreached());
                  });
                });
              });
            }
          });
          break;
        case 'delete-closed':
          chrome.storage.local.get(['closedDeals'], (res) => {
            let list = res.closedDeals || [];
            const idx = parseInt(index);
            if (idx >= 0 && idx < list.length) {
              const deletedData = list[idx];
              list.splice(idx, 1);
              chrome.storage.local.set({ closedDeals: list }, () => {
                State.selectedRows.delete(`closed-${idx}`);
                DataLoader.loadClosedDeals();
                UndoManager.pushAction('delete-closed', { data: deletedData }, (payload) => {
                  chrome.storage.local.get(['closedDeals'], (res2) => {
                    const l2 = res2.closedDeals || [];
                    l2.push(payload.data);
                    chrome.storage.local.set({ closedDeals: l2 }, () => DataLoader.loadClosedDeals());
                  });
                });
              });
            }
          });
          break;
        case 'transfer-outreach': this.toggleApprovedStatus(domain); break;
        case 'unflag-pbn':
          chrome.storage.local.get(['pbnBlacklist'], (res) => {
            let list = (res.pbnBlacklist || []).map(item => typeof item === 'string' ? { domain: item } : item);
            const idx = list.findIndex(item => item.domain === domain);
            if (idx > -1) {
              const deletedData = list[idx];
              list.splice(idx, 1);
              chrome.storage.local.set({ pbnBlacklist: list }, () => {
                State.selectedRows.delete(domain);
                DataLoader.loadPBN();
                UndoManager.pushAction('unflag-pbn', { data: deletedData }, (payload) => {
                  chrome.storage.local.get(['pbnBlacklist'], (res2) => {
                    const l2 = res2.pbnBlacklist || [];
                    l2.push(payload.data);
                    chrome.storage.local.set({ pbnBlacklist: l2 }, () => DataLoader.loadPBN());
                  });
                });
              });
            }
          });
          break;
      }
    },

    openGmailDrafter(domain) {
      const entry = State.approvedEntries.find(e => e.domain === domain) || State.outreachedEntries.find(e => e.domain === domain);
      let targetEmail = '';
      if (entry && entry.emails && !entry.emails.includes('No email')) {
          targetEmail = entry.emails.split(',')[0].replace(/[✅🟢⚠️❌❓\s]/g, '').trim();
      }

      chrome.storage.sync.get(['personas', 'customTemplates'], (res) => {
          const personas = res.personas || [{ name: 'Your Name', email: '', isActive: true }];
          const customTemplates = res.customTemplates || {};

          const defaultTemplates = {
              'outreach-standard': { name: 'Standard Outreach', subject: 'Collaboration Inquiry: {{website}}', content: "Hi {{webmaster}},\n\nI hope you're doing well! I'm reaching out to see if you're accepting guest post contributions on {{website}}.\n\nIf so, I'd be happy to share some topic ideas that would be a great fit for your audience.\n\nLooking forward to your response!\n\nBest,\n{{yourName}}" },
              'outreach-pro': { name: 'Professional Pitch', subject: 'Content Contribution for {{website}}', content: "Hi {{webmaster}},\n\nI'm reaching out to ask if you currently accept guest contributions on {{website}}. I'd be happy to provide original, well-researched content that aligns with your audience's interests.\n\nIf guest submissions are welcome, I'd appreciate it if you could share your guidelines.\n\nThanks!\n\nBest regards,\n{{yourName}}" }
          };
          const allTemplates = { ...defaultTemplates, ...customTemplates };

          // Build overlay & modal
          const overlay = document.createElement('div');
          overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15, 23, 42, 0.65); backdrop-filter:blur(8px); z-index:10000; display:flex; align-items:center; justify-content:center; padding:20px; opacity:0; transition:opacity 0.2s;';
          
          const modal = document.createElement('div');
          modal.style.cssText = 'background:var(--surface); width:100%; max-width:600px; border-radius:16px; box-shadow:0 20px 25px -5px rgba(0,0,0,0.1); border:1px solid var(--border); display:flex; flex-direction:column; max-height:90vh; transform:translateY(20px); transition:transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);';

          // Header
          const header = document.createElement('div');
          header.style.cssText = 'padding:20px 24px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; background:var(--surface-secondary); border-radius:16px 16px 0 0; flex-shrink:0;';
          header.innerHTML = '<h2 style="margin:0; font-size:18px; color:var(--text-primary);">✉️ Gmail Draft Generator</h2>';
          const closeBtn = document.createElement('button');
          closeBtn.innerHTML = '✕';
          closeBtn.style.cssText = 'background:var(--error-light); color:var(--error); border:none; width:32px; height:32px; border-radius:50%; cursor:pointer; font-weight:bold; display:flex; align-items:center; justify-content:center;';
          const destroyModal = () => {
              overlay.style.opacity = '0';
              modal.style.transform = 'translateY(20px)';
              setTimeout(() => overlay.remove(), 200);
          };
          closeBtn.onclick = destroyModal;
          header.appendChild(closeBtn);

          // Body
          const body = document.createElement('div');
          body.style.cssText = 'padding:24px; overflow-y:auto; display:flex; flex-direction:column; gap:16px;';
          
          // Helper for select styles
          const selectStyle = 'width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--border); background:var(--surface); color:var(--text-primary); outline:none; font-family:var(--font-sans); cursor:pointer;';
          const inputStyle = 'width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--border); background:var(--surface); color:var(--text-primary); outline:none; font-family:var(--font-sans); box-sizing:border-box;';

          // Settings Row
          const settingsRow = document.createElement('div');
          settingsRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap;';

          const personaWrapper = document.createElement('div');
          personaWrapper.style.cssText = 'flex:1; min-width:150px;';
          personaWrapper.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">👤 Sender Persona</label>
            <select id="gm-persona" style="${selectStyle}">
                ${personas.map((p, i) => `<option value="${i}" ${p.isActive ? 'selected' : ''}>${escapeHtml(p.name)} ${p.email ? `(${escapeHtml(p.email)})` : ''}</option>`).join('')}
            </select>`;
          
          const templateWrapper = document.createElement('div');
          templateWrapper.style.cssText = 'flex:1; min-width:150px;';
          templateWrapper.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">📄 Outreach Template</label>
            <select id="gm-template" style="${selectStyle}">
                ${Object.entries(allTemplates).map(([id, t]) => `<option value="${id}">${escapeHtml(t.name)}</option>`).join('')}
            </select>`;
          
          settingsRow.append(personaWrapper, templateWrapper);
          body.appendChild(settingsRow);

          // Email Fields
          const fieldsWrap = document.createElement('div');
          fieldsWrap.style.cssText = 'background:var(--surface-secondary); padding:20px; border-radius:12px; border:1px solid var(--border); display:flex; flex-direction:column; gap:16px;';
          
          let moveCheckboxHtml = '';
          if (State.approvedEntries.some(e => e.domain === domain)) {
             moveCheckboxHtml = `
               <div style="margin-top: 8px; padding: 12px; background: var(--info-light); border: 1px solid var(--info); border-radius: 8px;">
                 <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:12px; font-weight:bold; color:var(--info);">
                    <input type="checkbox" id="gm-move-outreached" checked style="width:16px; height:16px; accent-color:var(--info);">
                    Move to 'Outreached' in CRM after opening
                 </label>
               </div>
             `;
          }

          fieldsWrap.innerHTML = `
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">To:</label>
              <input type="email" id="gm-to" value="${escapeHtml(targetEmail)}" style="${inputStyle}">
            </div>
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">Subject:</label>
              <input type="text" id="gm-subject" style="${inputStyle}">
            </div>
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">Message Body:</label>
              <textarea id="gm-body" rows="8" style="${inputStyle} resize:vertical; min-height:150px;"></textarea>
            </div>
            ${moveCheckboxHtml}
          `;
          body.appendChild(fieldsWrap);
          
          const tip = document.createElement('div');
          tip.style.cssText = 'font-size:11px; color:var(--text-muted); text-align:center;';
          tip.innerHTML = '💡 <b>Tip:</b> If you manage multiple emails, Gmail allows you to select your "From" address directly in the compose window.';
          body.appendChild(tip);

          modal.append(header, body);

          // Footer & Action Button
          const footer = document.createElement('div');
          footer.style.cssText = 'padding:16px 24px; border-top:1px solid var(--border); background:var(--surface-secondary); border-radius:0 0 16px 16px; display:flex; gap:10px; flex-shrink:0;';
          
          const openBtn = document.createElement('button');
          openBtn.className = 'btn btn-primary';
          openBtn.style.flex = '1';
          openBtn.style.padding = '12px';
          openBtn.style.fontSize = '14px';
          openBtn.innerHTML = '🚀 Open Draft in Gmail';
          
          footer.appendChild(openBtn);
          modal.appendChild(footer);
          overlay.appendChild(modal);
          document.body.appendChild(overlay);

          // Update Logic
          const updatePreview = () => {
              const pIdx = document.getElementById('gm-persona').value;
              const tId = document.getElementById('gm-template').value;
              const persona = personas[pIdx];
              const template = allTemplates[tId] || defaultTemplates['outreach-standard'];
              
              let webmaster = 'Webmaster';
              const toEmail = document.getElementById('gm-to').value.trim();
              if (toEmail) {
                  const namePart = toEmail.split('@')[0];
                  webmaster = namePart.charAt(0).toUpperCase() + namePart.slice(1).replace(/[^a-zA-Z]/g, '');
              }

              const mapVars = (str) => {
                  if (!str) return '';
                  return str
                      .replace(/\{\{website\}\}/g, domain)
                      .replace(/\{\{yourName\}\}/g, persona.name || 'Your Name')
                      .replace(/\{\{webmaster\}\}/g, webmaster);
              };

              document.getElementById('gm-subject').value = mapVars(template.subject || template.name);
              document.getElementById('gm-body').value = mapVars(template.content);
          };

          // Bind Events
          document.getElementById('gm-persona').addEventListener('change', updatePreview);
          document.getElementById('gm-template').addEventListener('change', updatePreview);
          document.getElementById('gm-to').addEventListener('input', updatePreview);

          // Trigger animation
          requestAnimationFrame(() => {
              overlay.style.opacity = '1';
              modal.style.transform = 'translateY(0)';
          });
          
          updatePreview(); // Initial render

          // Open Action
          openBtn.onclick = () => {
              const to = document.getElementById('gm-to').value.trim();
              const subject = document.getElementById('gm-subject').value.trim();
              const bodyText = document.getElementById('gm-body').value.trim();
              
              const moveCheckbox = document.getElementById('gm-move-outreached');
              const shouldMove = moveCheckbox ? moveCheckbox.checked : false;

              const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
              window.open(gmailUrl, '_blank');
              
              if (shouldMove) {
                  ActionHandler.toggleApprovedStatus(domain);
              }
              destroyModal();
          };
      });
    },

    async verifyAndSaveEmails(entry, isApproved) {
      const emails = entry.emails.split(',').map(e => e.trim()).filter(Boolean);
      const originalEmails = entry.emails; // Save state for Undo
      let verifiedEmails = [];
      let hasWarnings = false;

      Toast.show(`Verifying ${emails.length} email(s)...`, 'info');

      // Process sequentially for a single row
      for (let email of emails) {
        const result = await EmailVerifier.verify(email);
        verifiedEmails.push(result);
        if (result.includes('❌') || result.includes('❓') || result.includes('⚠️')) hasWarnings = true;
      }

      const newEmailStr = verifiedEmails.join(', ');
      entry.emails = newEmailStr;
      
      chrome.storage.local.get([isApproved ? 'approvedSites' : 'outreachedSites'], (res) => {
        const list = res[isApproved ? 'approvedSites' : 'outreachedSites'] || [];
        const idx = list.findIndex(item => item.domain === entry.domain);
        
        if (idx > -1) {
          list[idx].emails = newEmailStr;
          chrome.storage.local.set({ [isApproved ? 'approvedSites' : 'outreachedSites']: list }, () => {
            if (isApproved) DataLoader.loadApproved();
            else DataLoader.loadOutreached();
            
            // Push to Undo Buffer
            UndoManager.pushAction('verify-single', { 
              key: isApproved ? 'approvedSites' : 'outreachedSites', 
              domain: entry.domain, 
              oldEmails: originalEmails 
            }, (payload) => {
              chrome.storage.local.get([payload.key], (resUndo) => {
                const undoList = resUndo[payload.key] || [];
                const uIdx = undoList.findIndex(i => i.domain === payload.domain);
                if (uIdx > -1) {
                  undoList[uIdx].emails = payload.oldEmails;
                  chrome.storage.local.set({ [payload.key]: undoList }, () => {
                    if (payload.key === 'approvedSites') DataLoader.loadApproved();
                    else DataLoader.loadOutreached();
                  });
                }
              });
            });

            if (!hasWarnings) Toast.show(`✅ Verification complete!`, 'success');
            else Toast.show(`Verification complete (with warnings)`, 'warning');
          });
        }
      });
    },

    async bulkVerify() {
      if (State.selectedRows.size === 0) return;
      const domains = Array.from(State.selectedRows);
      const isApproved = State.activeTab === 'approved';
      const storageKey = isApproved ? 'approvedSites' : 'outreachedSites';
      
      const list = isApproved ? State.approvedEntries : State.outreachedEntries;
      const entriesToVerify = list.filter(e => domains.includes(e.domain) && e.emails && !e.emails.includes('No email'));

      if (entriesToVerify.length === 0) {
        Toast.show('No valid emails to verify among selected rows.', 'warning');
        return;
      }

      if (!confirm(`Ready to verify emails for ${entriesToVerify.length} sites?`)) return;

      const btn = document.getElementById('btnBulkVerify');
      const origText = btn.innerHTML;
      btn.disabled = true;

      StorageBackup.createSnapshot('Pre-BulkVerify');

      let completed = 0;
      const CONCURRENCY_LIMIT = 5; // Verifies 5 domains simultaneously

      // Processor for the Concurrency Pool
      const processTarget = async (entry) => {
        const emails = entry.emails.split(',').map(e => e.trim()).filter(Boolean);
        const verifiedEmails = [];
        
        for (let email of emails) {
          verifiedEmails.push(await EmailVerifier.verify(email));
        }
        
        entry.emails = verifiedEmails.join(', ');
        completed++;
        btn.innerHTML = `⏳ Verifying ${completed}/${entriesToVerify.length}...`;
      };

      // Run in parallel chunks
      for (let i = 0; i < entriesToVerify.length; i += CONCURRENCY_LIMIT) {
        const chunk = entriesToVerify.slice(i, i + CONCURRENCY_LIMIT);
        await Promise.all(chunk.map(entry => processTarget(entry)));
      }

      // Save processed chunk to DB
      chrome.storage.local.get([storageKey], (res) => {
        const savedList = res[storageKey] || [];
        const originalData = JSON.parse(JSON.stringify(savedList)); // Clone for Undo

        entriesToVerify.forEach(verifiedEntry => {
          const idx = savedList.findIndex(item => item.domain === verifiedEntry.domain);
          if (idx > -1) savedList[idx].emails = verifiedEntry.emails;
        });

        chrome.storage.local.set({ [storageKey]: savedList }, () => {
          btn.innerHTML = origText;
          btn.disabled = false;
          
          if (isApproved) DataLoader.loadApproved();
          else DataLoader.loadOutreached();
          
          // Protect with Undo Buffer
          UndoManager.pushAction('bulk-verify', { list: originalData, key: storageKey }, (payload) => {
             chrome.storage.local.set({ [payload.key]: payload.list }, () => {
                 if (payload.key === 'approvedSites') DataLoader.loadApproved();
                 else DataLoader.loadOutreached();
             });
          });
          
          Toast.show(`✅ Bulk verification complete for ${completed} sites!`, 'success');
        });
      });
    },

    bulkDrafts() {
      if (State.selectedRows.size === 0) return;
      const domains = Array.from(State.selectedRows);
      const isApproved = State.activeTab === 'approved';
      const list = isApproved ? State.approvedEntries : State.outreachedEntries;

      const entriesToDraft = list.filter(e => domains.includes(e.domain) && e.emails && !e.emails.includes('No email'));

      if (entriesToDraft.length === 0) {
        Toast.show('No valid emails to draft among selected rows.', 'warning');
        return;
      }

      chrome.storage.sync.get(['personas', 'customTemplates'], (res) => {
        const personas = res.personas || [{ name: 'Your Name', email: '', isActive: true }];
        const customTemplates = res.customTemplates || {};

        const defaultTemplates = {
            'outreach-standard': { name: 'Standard Outreach', subject: 'Collaboration Inquiry: {{website}}', content: "Hi {{webmaster}},\n\nI hope you're doing well! I'm reaching out to see if you're accepting guest post contributions on {{website}}.\n\nIf so, I'd be happy to share some topic ideas that would be a great fit for your audience.\n\nLooking forward to your response!\n\nBest,\n{{yourName}}" },
            'outreach-pro': { name: 'Professional Pitch', subject: 'Content Contribution for {{website}}', content: "Hi {{webmaster}},\n\nI'm reaching out to ask if you currently accept guest contributions on {{website}}. I'd be happy to provide original, well-researched content that aligns with your audience's interests.\n\nIf guest submissions are welcome, I'd appreciate it if you could share your guidelines.\n\nThanks!\n\nBest regards,\n{{yourName}}" }
        };
        const allTemplates = { ...defaultTemplates, ...customTemplates };

        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15, 23, 42, 0.65); backdrop-filter:blur(8px); z-index:10000; display:flex; align-items:center; justify-content:center; padding:20px; opacity:0; transition:opacity 0.2s;';

        const modal = document.createElement('div');
        modal.style.cssText = 'background:var(--surface); width:100%; max-width:500px; border-radius:16px; box-shadow:0 20px 25px -5px rgba(0,0,0,0.1); border:1px solid var(--border); display:flex; flex-direction:column; max-height:90vh; transform:translateY(20px); transition:transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);';

        const header = document.createElement('div');
        header.style.cssText = 'padding:20px 24px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; background:var(--surface-secondary); border-radius:16px 16px 0 0; flex-shrink:0;';
        header.innerHTML = `<h2 style="margin:0; font-size:18px; color:var(--text-primary);">✉️ Bulk Gmail Drafts (${entriesToDraft.length} targets)</h2>`;
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '✕';
        closeBtn.style.cssText = 'background:var(--error-light); color:var(--error); border:none; width:32px; height:32px; border-radius:50%; cursor:pointer; font-weight:bold; display:flex; align-items:center; justify-content:center;';
        const destroyModal = () => { overlay.style.opacity = '0'; modal.style.transform = 'translateY(20px)'; setTimeout(() => overlay.remove(), 200); };
        closeBtn.onclick = destroyModal;
        header.appendChild(closeBtn);

        const body = document.createElement('div');
        body.style.cssText = 'padding:24px; overflow-y:auto; display:flex; flex-direction:column; gap:16px;';

        const selectStyle = 'width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--border); background:var(--surface); color:var(--text-primary); outline:none; font-family:var(--font-sans); cursor:pointer;';

        body.innerHTML = `
          <div style="background:var(--warning-light); color:var(--warning); padding:12px; border-radius:8px; border:1px solid var(--warning); font-size:13px; font-weight:bold;">
            ⚠️ Warning: Opening ${entriesToDraft.length} tabs at once may trigger pop-up blockers. Make sure you allow pop-ups for this extension! Tabs will open with a slight delay.
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">👤 Sender Persona</label>
            <select id="bgm-persona" style="${selectStyle}">
                ${personas.map((p, i) => `<option value="${i}" ${p.isActive ? 'selected' : ''}>${escapeHtml(p.name)} ${p.email ? `(${escapeHtml(p.email)})` : ''}</option>`).join('')}
            </select>
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:bold; color:var(--text-secondary); margin-bottom:6px;">📄 Outreach Template</label>
            <select id="bgm-template" style="${selectStyle}">
                ${Object.entries(allTemplates).map(([id, t]) => `<option value="${id}">${escapeHtml(t.name)}</option>`).join('')}
            </select>
          </div>
          ${isApproved ? `
          <div style="margin-top: 8px; padding: 12px; background: var(--info-light); border: 1px solid var(--info); border-radius: 8px;">
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:12px; font-weight:bold; color:var(--info);">
               <input type="checkbox" id="bgm-move-outreached" checked style="width:16px; height:16px; accent-color:var(--info);">
               Move all to 'Outreached' in CRM after opening
            </label>
          </div>` : ''}
        `;

        modal.append(header, body);

        const footer = document.createElement('div');
        footer.style.cssText = 'padding:16px 24px; border-top:1px solid var(--border); background:var(--surface-secondary); border-radius:0 0 16px 16px; display:flex; gap:10px; flex-shrink:0;';

        const openBtn = document.createElement('button');
        openBtn.className = 'btn btn-primary';
        openBtn.style.flex = '1';
        openBtn.style.padding = '12px';
        openBtn.style.fontSize = '14px';
        openBtn.innerHTML = `🚀 Open ${entriesToDraft.length} Drafts`;

        footer.appendChild(openBtn);
        modal.appendChild(footer);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        requestAnimationFrame(() => { overlay.style.opacity = '1'; modal.style.transform = 'translateY(0)'; });

        openBtn.onclick = () => {
          const pIdx = document.getElementById('bgm-persona').value;
          const tId = document.getElementById('bgm-template').value;
          const persona = personas[pIdx];
          const template = allTemplates[tId];
          
          const moveCheckbox = document.getElementById('bgm-move-outreached');
          const shouldMove = moveCheckbox ? moveCheckbox.checked : false;

          let openedCount = 0;
          let movedDomains = [];

          entriesToDraft.forEach((entry, i) => {
            setTimeout(() => {
              let toEmail = entry.emails.split(',')[0].replace(/[✅🟢⚠️❌❓\s]/g, '').trim();
              let webmaster = 'Webmaster';
              if (toEmail) {
                const namePart = toEmail.split('@')[0];
                webmaster = namePart.charAt(0).toUpperCase() + namePart.slice(1).replace(/[^a-zA-Z]/g, '');
              }

              const mapVars = (str) => {
                return str ? str.replace(/\{\{website\}\}/g, entry.domain)
                                .replace(/\{\{yourName\}\}/g, persona.name || 'Your Name')
                                .replace(/\{\{webmaster\}\}/g, webmaster) : '';
              };

              const subject = mapVars(template.subject || template.name);
              const bodyText = mapVars(template.content);

              const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(toEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
              window.open(gmailUrl, '_blank');
              
              if (isApproved && shouldMove) {
                movedDomains.push(entry.domain);
              }
              
              openedCount++;

              if (openedCount === entriesToDraft.length) {
                if (movedDomains.length > 0) {
                   chrome.storage.local.get(['approvedSites', 'outreachedSites'], (res) => {
                     let approved = res.approvedSites || [];
                     let outreached = res.outreachedSites || [];

                     movedDomains.forEach(dom => {
                       const idx = approved.findIndex(item => item.domain === dom);
                       if (idx > -1) {
                         const site = approved[idx];
                         if (!outreached.find(o => o.domain === dom)) {
                           outreached.push({ domain: site.domain, emails: site.emails || 'No email found', date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }), status: 'Outreached' });
                         }
                         approved.splice(idx, 1);
                       }
                     });

                     chrome.storage.local.set({ approvedSites: approved, outreachedSites: outreached }, () => {
                       DataLoader.loadApproved();
                       DataLoader.loadOutreached();
                       State.selectedRows.clear();
                       Renderer.updateBulkActionBar();
                       Toast.show('✅ Transferred to Outreached tab!', 'success');
                     });
                   });
                } else {
                    State.selectedRows.clear();
                    Renderer.updateBulkActionBar();
                }
              }
            }, i * 800); 
          });

          destroyModal();
          Toast.show(`Opening ${entriesToDraft.length} drafts... Please allow popups if prompted.`, 'info');
        };
      });
    },

    bulkTransferOutreach() {
      if (State.selectedRows.size === 0) return;
      if (!confirm(`Move ${State.selectedRows.size} selected sites to Outreached?`)) return;

      chrome.storage.local.get(['approvedSites', 'outreachedSites'], (res) => {
        let approved = res.approvedSites || [];
        let outreached = res.outreachedSites || [];
        const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        let movedCount = 0;

        const selectedDomains = Array.from(State.selectedRows);

        selectedDomains.forEach(domain => {
          const idx = approved.findIndex(item => item.domain === domain);
          if (idx > -1) {
            const site = approved[idx];
            if (!outreached.find(o => o.domain === domain)) {
              outreached.push({
                domain: site.domain,
                emails: site.emails || 'No email found',
                date: dateStr,
                status: 'Outreached'
              });
            }
            approved.splice(idx, 1);
            movedCount++;
          }
        });

        if (movedCount > 0) {
          StorageBackup.createSnapshot('Pre-BulkTransfer');
          chrome.storage.local.set({ approvedSites: approved, outreachedSites: outreached }, () => {
            State.selectedRows.clear();
            DataLoader.loadApproved();
            DataLoader.loadOutreached();
            Toast.show(`✅ Transferred ${movedCount} sites to Outreached!`, 'success');
          });
        }
      });
    },

    toggleApprovedStatus(domain) {
      chrome.storage.local.get(['approvedSites', 'outreachedSites'], (res) => {
        let approved = res.approvedSites || [];
        let outreached = res.outreachedSites || [];
        const idx = approved.findIndex(item => item.domain === domain);
        if (idx > -1) {
          const site = approved[idx];
          if (!outreached.find(o => o.domain === domain)) {
            outreached.push({ domain: site.domain, emails: site.emails || 'No email found', date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }), status: 'Outreached' });
          }
          approved.splice(idx, 1);
          chrome.storage.local.set({ approvedSites: approved, outreachedSites: outreached }, () => {
            State.selectedRows.delete(domain);
            DataLoader.loadApproved();
            DataLoader.loadOutreached();
            Toast.show('✅ Transferred to Outreached tab!', 'success');
          });
        }
      });
    },

    toggleOutreachedStatus(domain) {
      chrome.storage.local.get(['outreachedSites'], (res) => {
        const list = res.outreachedSites || [];
        const idx = list.findIndex(item => item.domain === domain);
        if (idx > -1) {
          const current = list[idx].status || 'Outreached';
          let next = 'Outreached';
          if (current === 'Outreached') next = 'Replied';
          else if (current === 'Replied') next = 'Needs Follow-Up';
          list[idx].status = next;
          chrome.storage.local.set({ outreachedSites: list }, () => {
            DataLoader.loadOutreached();
            Toast.show(`Status: ${next}`, 'info');
          });
        }
      });
    },

    bulkDelete() {
      if (State.selectedRows.size === 0) return;
      if (!confirm(`Delete ${State.selectedRows.size} selected items? This cannot be undone.`)) return;

      StorageBackup.createSnapshot('Pre-BulkDelete');

      const tab = State.activeTab;
      const selected = Array.from(State.selectedRows);

      switch (tab) {
        case 'db':
          chrome.storage.local.get(['linktoolDB'], (res) => {
            const db = res.linktoolDB || {};
            selected.forEach(domain => delete db[domain]);
            chrome.storage.local.set({ linktoolDB: db }, () => {
              State.selectedRows.clear();
              DataLoader.loadMasterDB();
              Toast.show(`✅ Deleted ${selected.length} entries`, 'success');
            });
          });
          break;
        case 'approved':
          chrome.storage.local.get(['approvedSites'], (res) => {
            const list = (res.approvedSites || []).filter(item => !selected.includes(item.domain));
            chrome.storage.local.set({ approvedSites: list }, () => { State.selectedRows.clear(); DataLoader.loadApproved(); Toast.show(`✅ Removed ${selected.length} targets`, 'success'); });
          });
          break;
        case 'outreached':
          chrome.storage.local.get(['outreachedSites'], (res) => {
            const list = (res.outreachedSites || []).filter(item => !selected.includes(item.domain));
            chrome.storage.local.set({ outreachedSites: list }, () => { State.selectedRows.clear(); DataLoader.loadOutreached(); Toast.show(`✅ Removed ${selected.length} items`, 'success'); });
          });
          break;
        case 'closedDeals':
          chrome.storage.local.get(['closedDeals'], (res) => {
            const list = res.closedDeals || [];
            const indices = selected.map(k => parseInt(k.replace('closed-', ''))).sort((a, b) => b - a);
            indices.forEach(idx => list.splice(idx, 1));
            chrome.storage.local.set({ closedDeals: list }, () => { State.selectedRows.clear(); DataLoader.loadClosedDeals(); Toast.show(`✅ Removed ${indices.length} deals`, 'success'); });
          });
          break;
        case 'pbn':
          chrome.storage.local.get(['pbnBlacklist'], (res) => {
            let list = (res.pbnBlacklist || []).map(item => typeof item === 'string' ? { domain: item } : item);
            list = list.filter(item => !selected.includes(item.domain));
            chrome.storage.local.set({ pbnBlacklist: list }, () => { State.selectedRows.clear(); DataLoader.loadPBN(); Toast.show(`✅ Unflagged ${selected.length} domains`, 'success'); });
          });
          break;
      }
    }
  };

  // ==================== AUTO-SCRAPER LOGIC (CONCURRENT) ====================
  async function autoScrapeEmails() {
    const targets = State.approvedEntries.filter(e => !e.emails || e.emails === 'No email found' || e.emails === 'No email');
    if (targets.length === 0) {
      Toast.show('All approved sites already have emails!', 'info');
      return;
    }

    if (!confirm(`Ready to scan ${targets.length} sites concurrently for emails?\n\nThis will check their Home, Contact, and About pages automatically. It may take a few minutes.`)) return;

    const btn = document.getElementById('btnAutoScrapeEmails');
    if (!btn) return;
    const origText = btn.innerHTML;
    btn.disabled = true;

    let completed = 0;
    let foundCount = 0;
    const CONCURRENCY_LIMIT = 4; // Run 4 sites in parallel

    const scrapeEmailsFromUrl = async (url) => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000); 
        const res = await fetch(url, { 
          signal: controller.signal, 
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' } 
        });
        clearTimeout(timeoutId);
        if (!res.ok) return [];
        const text = await res.text();
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
        return text.match(emailRegex) || [];
      } catch (e) {
        return [];
      }
    };

    const processTarget = async (entry) => {
      try {
        let emails = [];
        emails.push(...(await scrapeEmailsFromUrl(`https://${entry.domain}`)));
        if (emails.length === 0) emails.push(...(await scrapeEmailsFromUrl(`https://${entry.domain}/contact`)));
        if (emails.length === 0) emails.push(...(await scrapeEmailsFromUrl(`https://${entry.domain}/about`)));

        if (emails.length > 0) {
          const cleanEmails = [...new Set(emails.map(e => e.toLowerCase()))].filter(email => {
            const domainPart = email.split('@')[1];
            if (!domainPart) return false;
            if (['example.com', 'test.com', 'wixpress.com', 'sentry.io', 'google.com'].some(d => domainPart.includes(d))) return false;
            if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].some(ext => email.endsWith(ext))) return false;
            if (email.startsWith('u003e') || email.startsWith('u003c')) return false;
            return true;
          }).slice(0, 3);

          if (cleanEmails.length > 0) {
            entry.emails = cleanEmails.join(', ');
            foundCount++;
          }
        }
      } catch (err) {
        console.warn(`Failed scraping ${entry.domain}`);
      } finally {
        completed++;
        btn.innerHTML = `⏳ Scanned ${completed}/${targets.length}...`;
      }
    };

    // Run in chunks of CONCURRENCY_LIMIT
    for (let i = 0; i < targets.length; i += CONCURRENCY_LIMIT) {
      const chunk = targets.slice(i, i + CONCURRENCY_LIMIT);
      await Promise.all(chunk.map(entry => processTarget(entry)));
    }

    // Save changes
    chrome.storage.local.get(['approvedSites'], (res) => {
      const list = res.approvedSites || [];
      list.forEach(savedItem => {
        const updatedItem = targets.find(t => t.domain === savedItem.domain);
        if (updatedItem && updatedItem.emails !== 'No email found' && updatedItem.emails !== 'No email') {
          savedItem.emails = updatedItem.emails;
        }
      });
      
      chrome.storage.local.set({ approvedSites: list }, () => {
        btn.innerHTML = origText;
        btn.disabled = false;
        DataLoader.loadApproved();
        Toast.show(`✅ Scan complete! Found emails for ${foundCount} sites.`, 'success');
      });
    });
  }

  // ==================== INITIALIZATION ====================
  function initialize() {
    console.log('🗄️ Initializing Linktool Intelligence Suite v2.9');

    // Attach event listeners to the native bulk action buttons
    const btnBulkVerify = document.getElementById('btnBulkVerify');
    if (btnBulkVerify) btnBulkVerify.addEventListener('click', () => ActionHandler.bulkVerify());

    const btnBulkDraft = document.getElementById('btnBulkDraft');
    if (btnBulkDraft) btnBulkDraft.addEventListener('click', () => ActionHandler.bulkDrafts());

    const btnBulkTransfer = document.getElementById('btnBulkTransfer');
    if (btnBulkTransfer) btnBulkTransfer.addEventListener('click', () => ActionHandler.bulkTransferOutreach());

    // Run sanitization on startup only, then load all data
    DataLoader.sanitizeDatabase(() => {
      DataLoader.loadAll();
    });

    // Event delegation for sortable headers
    document.addEventListener('click', (e) => {
      const th = e.target.closest('th[data-sort-tab][data-sort-field]');
      if (!th) return;
      
      const tab = th.getAttribute('data-sort-tab');
      const field = th.getAttribute('data-sort-field');
      if (!tab || !field) return;
      
      const config = State.sortConfig[tab];
      if (config.field === field) {
        config.direction = config.direction === 'asc' ? 'desc' : 'asc';
      } else {
        config.field = field;
        config.direction = 'asc';
      }
      
      State.sortConfig[tab] = config;
      State.currentPages[tab] = 1;
      DataLoader.renderView(tab);
    });

    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => DataLoader.renderView(tab.dataset.tab));
    });
    document.querySelectorAll('.stat-tile[data-tab]').forEach(tile => {
      tile.addEventListener('click', () => DataLoader.renderView(tile.dataset.tab));
    });

    // Global search
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
      globalSearch.addEventListener('input', (e) => {
        const query = e.target.value;
        const filterKeys = { db: 'db', approved: 'approved', outreached: 'outreached', closedDeals: 'closedDeals', pbn: 'pbn' };
        const filterKey = filterKeys[State.activeTab] || 'db';
        State.filters[filterKey].search = query;
        State.currentPages[filterKey] = 1;
        DataLoader.renderView(State.activeTab);
      });
    }

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        globalSearch?.focus();
      }
    });

    // Filter handlers
    document.getElementById('clientFilterDB')?.addEventListener('change', (e) => {
      State.filters.db.client = e.target.value; State.currentPages.db = 1; DataLoader.renderView('db');
    });
    document.getElementById('categoryFilterClosed')?.addEventListener('change', (e) => {
      State.filters.closedDeals.category = e.target.value; State.currentPages.closedDeals = 1; DataLoader.renderView('closedDeals');
    });
    document.getElementById('priceMinDB')?.addEventListener('input', (e) => {
      State.filters.db.priceMin = e.target.value; State.currentPages.db = 1; DataLoader.renderView('db');
    });
    document.getElementById('priceMaxDB')?.addEventListener('input', (e) => {
      State.filters.db.priceMax = e.target.value; State.currentPages.db = 1; DataLoader.renderView('db');
    });
    document.getElementById('pageJumpDB')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const page = parseInt(e.target.value);
        if (page > 0) { State.currentPages.db = page; DataLoader.renderView('db'); }
      }
    });

    // Action menu
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('action-trigger')) {
        ActionHandler.showActions(e, e.target.dataset.domain, e.target.dataset.index);
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.action-menu') && !e.target.closest('.action-trigger')) {
        const openMenu = document.querySelector('.action-menu.open');
        if (openMenu) openMenu.remove();
      }
    });

    // Import zone
    const importZoneDB = document.getElementById('importZoneDB');
    if (importZoneDB) {
      importZoneDB.addEventListener('click', () => document.getElementById('fileInputDB')?.click());
      importZoneDB.addEventListener('dragover', (e) => { e.preventDefault(); importZoneDB.classList.add('dragover'); });
      importZoneDB.addEventListener('dragleave', () => importZoneDB.classList.remove('dragover'));
      importZoneDB.addEventListener('drop', (e) => {
        e.preventDefault(); importZoneDB.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file) {
          const dt = new DataTransfer(); dt.items.add(file);
          document.getElementById('fileInputDB').files = dt.files;
        }
      });
    }

    // Import buttons
    document.getElementById('fileInputDB')?.addEventListener('change', processMasterDBImport);
    document.getElementById('btnProcessDB')?.addEventListener('click', processMasterDBImport);
    document.getElementById('btnProcessApproved')?.addEventListener('click', processApprovedImport);
    document.getElementById('btnProcessOutreached')?.addEventListener('click', processOutreachedImport);
    document.getElementById('btnProcessClosed')?.addEventListener('click', processClosedImport);
    document.getElementById('btnProcessPBN')?.addEventListener('click', processPBNImport);

    // Selection & bulk actions
    document.getElementById('btnSelectAll')?.addEventListener('click', selectAllRows);
    document.getElementById('btnDeselectAll')?.addEventListener('click', deselectAllRows);
    document.getElementById('btnRefreshData')?.addEventListener('click', () => { State.selectedRows.clear(); DataLoader.loadAll(); Toast.show('🔄 Data refreshed', 'info'); });
    document.getElementById('btnWipeData')?.addEventListener('click', wipeAllData);
    document.getElementById('btnBulkDelete')?.addEventListener('click', () => ActionHandler.bulkDelete());
    document.getElementById('btnBulkClear')?.addEventListener('click', deselectAllRows);
    document.getElementById('btnBulkExport')?.addEventListener('click', exportSelected);

    // Export & Action buttons
    document.getElementById('btnExportAll')?.addEventListener('click', () => exportCSV(State.activeTab));
    document.getElementById('btnExportCSV')?.addEventListener('click', () => exportCSV('db'));
    document.getElementById('btnExportApproved')?.addEventListener('click', () => exportCSV('approved'));
    document.getElementById('btnExportOutreached')?.addEventListener('click', () => exportCSV('outreached'));
    document.getElementById('btnExportClosed')?.addEventListener('click', () => exportCSV('closedDeals'));
    document.getElementById('btnExportPBN')?.addEventListener('click', exportPBNTxt);
    document.getElementById('btnImportFile')?.addEventListener('click', () => document.getElementById('fileInputDB')?.click());
    document.getElementById('btnQuickAdd')?.addEventListener('click', () => {
      document.getElementById('textInputDB')?.focus();
      document.getElementById('textInputDB')?.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Backup UI listener
    document.getElementById('btnRestoreBackup')?.addEventListener('click', () => StorageBackup.restoreLastSnapshot());
    
    // Auto-Scrape Emails Listener
    document.getElementById('btnAutoScrapeEmails')?.addEventListener('click', autoScrapeEmails);

    // Storage change listener
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local') return;
        const needsRefresh = ['linktoolDB', 'approvedSites', 'outreachedSites', 'closedDeals', 'pbnBlacklist'].some(key => changes[key]);
        if (needsRefresh) DataLoader.loadAll();
      });
    }

    console.log('✅ Linktool Intelligence Suite v2.9 ready');
  }

  // ==================== IMPORT FUNCTIONS ====================
  function processMasterDBImport() {
    const file = document.getElementById('fileInputDB')?.files?.[0];
    const text = document.getElementById('textInputDB')?.value?.trim();
    if (!file && !text) { Toast.show('Please upload a file or paste data.', 'warning'); return; }

    StorageBackup.createSnapshot('Pre-Import MasterDB');

    const btn = document.getElementById('btnProcessDB');
    if (btn) { btn.textContent = '⏳ Processing...'; btn.disabled = true; }

    const processText = (rawText) => {
      const lines = rawText.replace(/\r\n/g, '\n').split('\n').filter(line => line.trim());
      if (lines.length === 0) { Toast.show('No data found.', 'error'); resetBtn(); return; }

      const separator = rawText.includes('\t') ? '\t' : ',';
      const headers = lines[0].split(separator).map(h => h.trim().toLowerCase().replace(/"/g, ''));
      let dIdx = 0, pIdx = 1, cIdx = 2, dtIdx = 3;
      if (headers.some(h => h.includes('domain') || h.includes('price'))) {
        dIdx = headers.findIndex(h => h.includes('domain') || h.includes('url') || h.includes('website'));
        pIdx = headers.findIndex(h => h.includes('price') || h.includes('cost') || h.includes('$'));
        cIdx = headers.findIndex(h => h.includes('client') || h.includes('used'));
        dtIdx = headers.findIndex(h => h.includes('date') || h.includes('month'));
        if (dIdx === -1) dIdx = 0; if (pIdx === -1) pIdx = 1; if (cIdx === -1) cIdx = 2; if (dtIdx === -1) dtIdx = 3;
        lines.shift();
      }

      chrome.storage.local.get(['linktoolDB'], (res) => {
        const db = res.linktoolDB || {};
        let newCount = 0, updateCount = 0;
        lines.forEach(line => {
          const parts = parseCSVLine(line, separator);
          const domain = cleanDomain(parts[dIdx] || '');
          const price = (parts[pIdx] || '').trim().replace(/"/g, '');
          const client = (parts[cIdx] || '').trim().replace(/"/g, '');
          const date = (parts[dtIdx] || '').trim().replace(/"/g, '');
          if (!domain || !domain.includes('.')) return;
          const entry = [price || '-', client || '-', date || new Date().toISOString().split('T')[0]];
          if (!db[domain]) { db[domain] = [entry]; newCount++; }
          else if (!db[domain].some(e => e[0] === price && e[2] === date)) { db[domain].unshift(entry); updateCount++; }
        });
        chrome.storage.local.set({ linktoolDB: db }, () => {
          document.getElementById('fileInputDB').value = '';
          document.getElementById('textInputDB').value = '';
          resetBtn();
          State.currentPages.db = 1;
          // Apply sanitization after import before loading
          DataLoader.sanitizeDatabase(() => {
             DataLoader.loadMasterDB();
             Toast.show(`✅ New: ${newCount} | Updated: ${updateCount}`, 'success');
          });
        });
      });
    };

    if (file) { const reader = new FileReader(); reader.onload = (e) => processText(e.target.result); reader.readAsText(file); }
    else processText(text);

    function resetBtn() { const b = document.getElementById('btnProcessDB'); if (b) { b.textContent = '💾 Process Data'; b.disabled = false; } }
  }

  function parseCSVLine(line, separator) {
    if (separator !== ',') return line.split('\t');
    const parts = []; let current = '', inQuotes = false;
    for (const char of line) {
      if (char === '"') { inQuotes = !inQuotes; continue; }
      if (char === ',' && !inQuotes) { parts.push(current.trim()); current = ''; continue; }
      current += char;
    }
    parts.push(current.trim());
    return parts;
  }

  function processApprovedImport() {
    const text = document.getElementById('textInputApproved')?.value?.trim();
    if (!text) { Toast.show('Please paste data first.', 'warning'); return; }

    StorageBackup.createSnapshot('Pre-Import Approved');

    const lines = text.split('\n').filter(l => l.trim());
    chrome.storage.local.get(['approvedSites', 'pbnBlacklist', 'outreachedSites', 'closedDeals', 'linktoolDB'], (res) => {
      const pbns = (res.pbnBlacklist || []).map(item => typeof item === 'string' ? { domain: item } : item);
      const outreached = res.outreachedSites || [];
      const closed = res.closedDeals || [];
      const masterDb = res.linktoolDB || {};
      const approved = res.approvedSites || [];
      
      let added = 0, skipped = 0;
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      lines.forEach(line => {
        const parts = line.split(/[\s,]+/).filter(p => p.trim());
        if (parts.length === 0) return;
        const domain = cleanDomain(parts[0]);
        if (!domain || !domain.includes('.')) return;
        
        if (pbns.some(p => p.domain === domain) || 
            outreached.some(o => o.domain === domain) || 
            closed.some(c => (c.domain || '').toLowerCase() === domain) || 
            masterDb[domain]) { 
            skipped++; return; 
        }
        
        const emails = parts.slice(1).join(', ') || 'No email found';
        const existing = approved.findIndex(item => item.domain === domain);
        if (existing > -1) { approved[existing].emails = emails; approved[existing].date = dateStr; }
        else { approved.push({ domain, emails, date: dateStr, status: 'Pending' }); added++; }
      });
      
      chrome.storage.local.set({ approvedSites: approved }, () => {
        document.getElementById('textInputApproved').value = '';
        State.currentPages.approved = 1;
        DataLoader.sanitizeDatabase(() => {
            DataLoader.loadApproved();
            let msg = `✅ Added: ${added}`;
            if (skipped > 0) msg += ` | Skipped: ${skipped} (Already contacted/in DB)`;
            Toast.show(msg, 'success');
        });
      });
    });
  }

  function processOutreachedImport() {
    const text = document.getElementById('textInputOutreached')?.value?.trim();
    if (!text) { Toast.show('Please paste data first.', 'warning'); return; }

    StorageBackup.createSnapshot('Pre-Import Outreached');

    const lines = text.split('\n').filter(l => l.trim());
    chrome.storage.local.get(['outreachedSites', 'approvedSites'], (res) => {
      const outreached = res.outreachedSites || [];
      const approved = res.approvedSites || [];
      let added = 0;
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      lines.forEach(line => {
        const parts = line.split(/[\s,]+/).filter(p => p.trim());
        if (parts.length === 0) return;
        const domain = cleanDomain(parts[0]);
        if (!domain || !domain.includes('.')) return;
        const emails = parts.slice(1).join(', ') || 'No email found';
        if (!outreached.find(item => item.domain === domain)) {
          outreached.push({ domain, emails, date: dateStr, status: 'Outreached' });
          added++;
        }
        // Auto-remove from Approved if it's there
        const appIdx = approved.findIndex(a => a.domain === domain);
        if (appIdx > -1) approved.splice(appIdx, 1);
      });
      chrome.storage.local.set({ outreachedSites: outreached, approvedSites: approved }, () => {
        document.getElementById('textInputOutreached').value = '';
        State.currentPages.outreached = 1;
        DataLoader.sanitizeDatabase(() => {
            DataLoader.loadOutreached();
            DataLoader.loadApproved(); 
            Toast.show(`✅ Added: ${added}`, 'success');
        });
      });
    });
  }

  function processClosedImport() {
    const text = document.getElementById('textInputClosed')?.value?.trim();
    if (!text) { Toast.show('Please paste data first.', 'warning'); return; }

    StorageBackup.createSnapshot('Pre-Import Deals');

    const lines = text.split('\n').filter(l => l.trim());
    chrome.storage.local.get(['closedDeals', 'approvedSites', 'outreachedSites'], (res) => {
      const list = res.closedDeals || [];
      const approved = res.approvedSites || [];
      const outreached = res.outreachedSites || [];
      let added = 0;
      lines.forEach(line => {
        const parts = line.includes('\t') ? line.split('\t') : line.split(/ {2,}|,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
        if (parts.length >= 2) {
          const domain = cleanDomain(parts[1] || '');
          list.push({ category: (parts[0] || '').trim(), domain: domain, contact: (parts[2] || '').trim(), price: (parts[3] || '').trim().replace(/[^0-9.]/g, ''), dummyEmail: (parts[4] || '').trim() });
          added++;
          
          // Clean up from earlier pipeline stages
          const appIdx = approved.findIndex(a => a.domain === domain);
          if (appIdx > -1) approved.splice(appIdx, 1);
          const outIdx = outreached.findIndex(a => a.domain === domain);
          if (outIdx > -1) outreached.splice(outIdx, 1);
        }
      });
      if (added > 0) {
        chrome.storage.local.set({ closedDeals: list, approvedSites: approved, outreachedSites: outreached }, () => {
          document.getElementById('textInputClosed').value = '';
          State.currentPages.closedDeals = 1;
          DataLoader.sanitizeDatabase(() => {
              DataLoader.loadClosedDeals();
              DataLoader.loadApproved();
              DataLoader.loadOutreached();
              Toast.show(`✅ Added: ${added}`, 'success');
          });
        });
      } else Toast.show('Could not parse any deals.', 'error');
    });
  }

  function processPBNImport() {
    const text = document.getElementById('textInputPBN')?.value?.trim();
    if (!text) { Toast.show('Please paste data first.', 'warning'); return; }

    StorageBackup.createSnapshot('Pre-Import PBN');

    const domains = text.split(/[\s,]+/).map(d => cleanDomain(d)).filter(d => d && d.includes('.'));
    if (domains.length === 0) { Toast.show('No valid domains found.', 'error'); return; }
    chrome.storage.local.get(['pbnBlacklist', 'approvedSites'], (res) => {
      const list = (res.pbnBlacklist || []).map(item => typeof item === 'string' ? { domain: item, date: 'Legacy' } : item);
      const approved = res.approvedSites || [];
      let added = 0, skipped = 0;
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      domains.forEach(domain => {
        if (approved.some(a => a.domain === domain)) { skipped++; return; }
        if (!list.some(item => item.domain === domain)) { list.push({ domain, date: dateStr }); added++; }
      });
      if (added > 0) {
        chrome.storage.local.set({ pbnBlacklist: list }, () => {
          document.getElementById('textInputPBN').value = '';
          State.currentPages.pbn = 1;
          DataLoader.sanitizeDatabase(() => {
             DataLoader.loadPBN();
             let msg = `✅ Flagged: ${added}`;
             if (skipped > 0) msg += ` | Skipped: ${skipped} (approved)`;
             Toast.show(msg, 'success');
          });
        });
      } else Toast.show('All already blacklisted or approved.', 'warning');
    });
  }

  // ==================== EXPORT FUNCTIONS ====================
  function exportCSV(tab) {
    let csv = '', filename = '';
    const date = new Date().toISOString().split('T')[0];
    switch (tab) {
      case 'db': csv = 'Domain,Price,Client,Date,History Count\n' + State.dbEntries.map(e => `"${e.domain}","${e.latestPrice}","${e.latestClient}","${e.latestDate}","${e.historyCount}"`).join('\n'); filename = `master-db-${date}.csv`; break;
      case 'approved': csv = 'Domain,Emails,Status,Date\n' + State.approvedEntries.map(e => `"${e.domain}","${e.emails || ''}","${e.status}","${e.date || ''}"`).join('\n'); filename = `approved-sites-${date}.csv`; break;
      case 'outreached': csv = 'Domain,Email Contacted,Date Sent,Status\n' + State.outreachedEntries.map(e => `"${e.domain}","${e.emails || ''}","${e.date || ''}","${e.status}"`).join('\n'); filename = `outreached-${date}.csv`; break;
      case 'closedDeals': csv = 'Category,Domain,Contact,Price,Dummy Email\n' + State.closedDealEntries.map(e => `"${e.category || ''}","${e.domain || ''}","${e.contact || ''}","${e.price || ''}","${e.dummyEmail || ''}"`).join('\n'); filename = `closed-deals-${date}.csv`; break;
      case 'pbn': csv = 'Domain,Date Flagged\n' + State.pbnEntries.map(e => `"${e.domain}","${e.date || ''}"`).join('\n'); filename = `pbn-blacklist-${date}.csv`; break;
    }
    downloadFile(csv, filename, 'text/csv;charset=utf-8');
    Toast.show('✅ Exported!', 'success');
  }

  function exportPBNTxt() {
    let txt = '# SearchWorks PBN Blacklist Export\n# Exported: ' + new Date().toISOString().split('T')[0] + '\n\n';
    State.pbnEntries.forEach(e => { txt += `# Flagged: ${e.date}\ndomain:${e.domain}\n\n`; });
    downloadFile(txt, `pbn-disavow-${new Date().toISOString().split('T')[0]}.txt`, 'text/plain');
    Toast.show('✅ Disavow file exported!', 'success');
  }

  function exportSelected() {
    if (State.selectedRows.size === 0) {
      Toast.show('No rows selected to export.', 'warning');
      return;
    }

    const tab = State.activeTab;
    const selected = Array.from(State.selectedRows);
    const date = new Date().toISOString().split('T')[0];
    let csv = '', filename = `selected-${tab}-${date}.csv`;

    switch (tab) {
      case 'db': {
        const items = State.dbEntries.filter(e => selected.includes(e.domain));
        csv = 'Domain,Price,Client,Date,History Count\n' +
          items.map(e => `"${e.domain}","${e.latestPrice}","${e.latestClient}","${e.latestDate}","${e.historyCount}"`).join('\n');
        break;
      }
      case 'approved': {
        const items = State.approvedEntries.filter(e => selected.includes(e.domain));
        csv = 'Domain,Emails,Status,Date\n' +
          items.map(e => `"${e.domain}","${e.emails || ''}","${e.status}","${e.date || ''}"`).join('\n');
        break;
      }
      case 'outreached': {
        const items = State.outreachedEntries.filter(e => selected.includes(e.domain));
        csv = 'Domain,Email Contacted,Date Sent,Status\n' +
          items.map(e => `"${e.domain}","${e.emails || ''}","${e.date || ''}","${e.status}"`).join('\n');
        break;
      }
      case 'closedDeals': {
        const selectedIndices = selected.map(k => parseInt(k.replace('closed-', '')));
        const items = State.closedDealEntries.filter((_, idx) => selectedIndices.includes(idx));
        csv = 'Category,Domain,Contact,Price,Dummy Email\n' +
          items.map(e => `"${e.category || ''}","${e.domain || ''}","${e.contact || ''}","${e.price || ''}","${e.dummyEmail || ''}"`).join('\n');
        break;
      }
      case 'pbn': {
        const items = State.pbnEntries.filter(e => selected.includes(e.domain));
        csv = 'Domain,Date Flagged\n' +
          items.map(e => `"${e.domain}","${e.date || ''}"`).join('\n');
        break;
      }
    }

    downloadFile(csv, filename, 'text/csv;charset=utf-8');
    Toast.show(`✅ Exported ${selected.length} selected items!`, 'success');
  }

  // ==================== SELECTION HELPERS ====================
  function selectAllRows() {
    const tableId = TABLE_MAP[State.activeTab];
    document.querySelectorAll(`#${tableId} tbody .row-checkbox`).forEach(cb => {
      cb.checked = true;
      const key = cb.dataset.domain || `closed-${cb.dataset.index}`;
      State.selectedRows.add(key);
    });
    Renderer.updateBulkActionBar();
  }

  function deselectAllRows() {
    document.querySelectorAll('.row-checkbox').forEach(cb => cb.checked = false);
    State.selectedRows.clear();
    Renderer.updateBulkActionBar();
  }

  function wipeAllData() {
    if (!confirm('⚠️ This will permanently delete ALL database records. Are you SURE?')) return;
    if (!confirm('This action CANNOT be undone. Continue?')) return;
    
    StorageBackup.createSnapshot('Pre-Wipe');

    chrome.storage.local.remove(['linktoolDB', 'approvedSites', 'outreachedSites', 'closedDeals', 'pbnBlacklist'], () => {
      State.dbEntries = []; State.approvedEntries = []; State.outreachedEntries = [];
      State.closedDealEntries = []; State.pbnEntries = []; State.selectedRows.clear();
      DataLoader.loadAll();
      Toast.show('🗑️ All database records wiped', 'error');
    });
  }

  // ==================== START ====================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

})();