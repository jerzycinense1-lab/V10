// ==================== SECURE PASSWORD VAULT MANAGER v1.3 ====================

(function() {
  'use strict';

  // ==================== ENCRYPTION UTILITIES ====================
  
  const ENCRYPTION_ALGORITHM = 'AES-GCM';
  const KEY_LENGTH = 256;
  const SALT_LENGTH = 16;
  const IV_LENGTH = 12;
  const ITERATIONS = 100000;
  const HASH_ALGORITHM = 'SHA-256';

  async function deriveKey(password, salt) {
    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw', 
      encoder.encode(password), 
      'PBKDF2', 
      false, 
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: salt, iterations: ITERATIONS, hash: HASH_ALGORITHM },
      keyMaterial, 
      { name: ENCRYPTION_ALGORITHM, length: KEY_LENGTH }, 
      false, 
      ['encrypt', 'decrypt']
    );
  }

  async function encrypt(data, password) {
    const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
    const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
    const key = await deriveKey(password, salt);
    
    const encoder = new TextEncoder();
    const encrypted = await crypto.subtle.encrypt(
      { name: ENCRYPTION_ALGORITHM, iv }, 
      key, 
      encoder.encode(JSON.stringify(data))
    );
    
    const combined = new Uint8Array(salt.length + iv.length + encrypted.byteLength);
    combined.set(salt, 0);
    combined.set(iv, salt.length);
    combined.set(new Uint8Array(encrypted), salt.length + iv.length);
    return arrayBufferToBase64(combined);
  }

  async function decrypt(encryptedData, password) {
    try {
      const combined = base64ToArrayBuffer(encryptedData);
      const salt = combined.slice(0, SALT_LENGTH);
      const iv = combined.slice(SALT_LENGTH, SALT_LENGTH + IV_LENGTH);
      const data = combined.slice(SALT_LENGTH + IV_LENGTH);
      
      const key = await deriveKey(password, salt);
      const decrypted = await crypto.subtle.decrypt({ name: ENCRYPTION_ALGORITHM, iv }, key, data);
      
      const decoder = new TextDecoder();
      return JSON.parse(decoder.decode(decrypted));
    } catch (e) { 
      return null; 
    }
  }

  async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest(HASH_ALGORITHM, data);
    return arrayBufferToBase64(new Uint8Array(hash));
  }

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }

  function base64ToArrayBuffer(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  // ==================== PASSWORD ANALYSIS & GENERATION ====================

  function analyzePasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (password.length >= 20) score++;
    
    if (/^[A-Za-z]+$/.test(password)) score = Math.min(score, 3);
    if (/^[0-9]+$/.test(password)) score = Math.min(score, 2);
    if (/(.)\1{2,}/.test(password)) score = Math.max(0, score - 2);
    if (/123|abc|qwerty|password/i.test(password)) score = Math.max(0, score - 3);
    
    if (score <= 2) return { level: 'weak', score };
    if (score <= 4) return { level: 'medium', score };
    return { level: 'strong', score };
  }

  function generateStrongPasswordAdvanced(length, useUpper, useLower, useNum, useSym) {
    let charset = '';
    if (useUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (useNum) charset += '0123456789';
    if (useSym) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!charset) charset = 'abcdefghijklmnopqrstuvwxyz0123456789'; 
    
    let password = '';
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
        password += charset[array[i] % charset.length];
    }
    return password;
  }

  async function checkPasswordBreach(password) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hash = await crypto.subtle.digest('SHA-1', data);
      const hashHex = Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      
      const prefix = hashHex.substring(0, 5);
      const suffix = hashHex.substring(5);
      
      const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
      if (!response.ok) return false;
      const text = await response.text();
      const hashes = text.split('\n');
      return hashes.some(line => line.split(':')[0].trim() === suffix);
    } catch (e) { 
      return null; 
    }
  }

  // ==================== STATE MANAGEMENT ====================

  let passwordEntries = [];
  let masterPasswordHash = null;
  let encryptedVault = null;
  let isUnlocked = false;
  let currentMasterPassword = null;
  let currentEditId = null;
  let sortAscending = true;
  let autoLockTimer = null;

  // ==================== AUTO-LOCK SYSTEM ====================

  function resetAutoLock() {
    if (autoLockTimer) {
        clearTimeout(autoLockTimer);
    }
    
    const select = document.getElementById('autoLockSelect');
    if (!select) return;
    
    const minutes = parseInt(select.value);
    
    if (minutes > 0 && isUnlocked) {
        autoLockTimer = setTimeout(() => {
            isUnlocked = false;
            currentMasterPassword = null;
            passwordEntries = []; // Wipe from memory
            document.getElementById('passwordGrid').innerHTML = ''; // Wipe UI
            updateStats();
            document.getElementById('unlockVaultModal').style.display = 'flex';
            document.getElementById('unlockPasswordInput').focus();
            showToast('Vault auto-locked due to inactivity', 'info');
        }, minutes * 60 * 1000);
    }
  }

  // Monitor activity to reset timer
  ['mousemove', 'keydown', 'click', 'scroll'].forEach(evt => {
      document.addEventListener(evt, resetAutoLock);
  });

  // ==================== STORAGE ====================

  function saveToStorage() {
    try {
      const data = { masterPasswordHash, encryptedVault, lastModified: new Date().toISOString() };
      localStorage.setItem('gdi-password-vault', JSON.stringify(data));
    } catch (e) { 
      showToast('Failed to save vault', 'error'); 
    }
  }

  function loadFromStorage() {
    try {
      const saved = localStorage.getItem('gdi-password-vault');
      if (saved) {
        const data = JSON.parse(saved);
        masterPasswordHash = data.masterPasswordHash || null;
        encryptedVault = data.encryptedVault || null;
        return true;
      }
    } catch (e) {}
    return false;
  }

  // ==================== THEME SYNC ====================

  function syncTheme() {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.get(['darkMode', 'themePrimary', 'themeAccent'], (res) => {
        if (res.darkMode) {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
        
        if (res.themePrimary) applyThemeColor(res.themePrimary);
        if (res.themeAccent) applyAccentColor(res.themeAccent);
        updateThemeToggleUI();
      });
      
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'sync') {
          if (changes.darkMode !== undefined) {
            if (changes.darkMode.newValue) {
                document.body.classList.add('dark-theme');
            } else {
                document.body.classList.remove('dark-theme');
            }
            updateThemeToggleUI();
          }
          if (changes.themePrimary && changes.themePrimary.newValue) {
              applyThemeColor(changes.themePrimary.newValue);
          }
          if (changes.themeAccent && changes.themeAccent.newValue) {
              applyAccentColor(changes.themeAccent.newValue);
          }
        }
      });
    } else {
      try {
        const darkMode = localStorage.getItem('gdi-dark-mode');
        if (darkMode && JSON.parse(darkMode)) {
            document.body.classList.add('dark-theme');
        }
        const themePrimary = localStorage.getItem('gdi-theme-primary');
        if (themePrimary) applyThemeColor(themePrimary);
        
        const themeAccent = localStorage.getItem('gdi-theme-accent');
        if (themeAccent) applyAccentColor(themeAccent);
        
        updateThemeToggleUI();
      } catch(e) {}
    }
  }

  function applyThemeColor(color) {
    if (!color) return;
    let styleEl = document.getElementById('gdi-password-theme-override');
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'gdi-password-theme-override';
        document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      :root { --primary: ${color}; --primary-hover: ${adjustColor(color, -10)}; --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${color} 100%); }
      body.dark-theme { --primary: ${adjustColor(color, 20)}; --primary-hover: ${color}; --primary-gradient: linear-gradient(135deg, #0F172A 0%, ${adjustColor(color, -5)} 100%); }
    `;
  }

  function applyAccentColor(color) {
    if (!color) return;
    let styleEl = document.getElementById('gdi-password-accent-override');
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'gdi-password-accent-override';
        document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      :root { --accent: ${color}; --accent-hover: ${adjustColor(color, -10)}; --accent-gradient: linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -15)} 100%); }
      body.dark-theme { --accent: ${adjustColor(color, 15)}; --accent-hover: ${color}; --accent-gradient: linear-gradient(135deg, ${adjustColor(color, 10)} 0%, ${color} 100%); }
    `;
  }

  function adjustColor(hex, amount) {
    hex = hex.replace('#', '');
    let r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
    let g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
    let b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
    return '#' + [r, g, b].map(x => {
        const hexStr = x.toString(16);
        return hexStr.length === 1 ? '0' + hexStr : hexStr;
    }).join('');
  }

  function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    updateThemeToggleUI();
    if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.sync.set({ darkMode: isDark });
    }
    try {
        localStorage.setItem('gdi-dark-mode', JSON.stringify(isDark));
    } catch(e) {}
  }

  function updateThemeToggleUI() {
    const isDark = document.body.classList.contains('dark-theme');
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon) icon.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
  }

  // ==================== TOAST NOTIFICATIONS ====================

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    
    const icons = { success: '\u2705', error: '\u274C', warning: '\u26A0\uFE0F', info: '\u2139\uFE0F' };
    toast.textContent = (icons[type] || icons.info) + ' ' + message;
    
    container.appendChild(toast);
    
    requestAnimationFrame(() => {
        requestAnimationFrame(() => toast.classList.add('show'));
    });
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.parentNode && toast.remove(), 300);
    }, 3500);
  }

  // ==================== UTILITIES ====================

  function escapeHtml(text) {
      if (typeof text !== 'string') return '';
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
  }

  function copyToClipboard(text) {
      if (navigator.clipboard) {
          navigator.clipboard.writeText(text).catch(() => {});
      } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.cssText = 'position:fixed;top:-9999px;';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
      }
  }

  function generateId() {
      return 'pwd-' + Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9);
  }

  function formatDate(dateString) {
      const date = new Date(dateString);
      const now = new Date();
      const diff = now - date;
      if (diff < 60000) return 'Just now';
      if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago';
      if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago';
      if (diff < 604800000) return Math.floor(diff / 86400000) + 'd ago';
      return date.toLocaleDateString();
  }

  // ⭐ THE FIX: Added back the missing strength indicator function
  function updatePasswordStrengthIndicator() {
      const passwordInput = document.getElementById('passwordInput');
      if (!passwordInput) return;
      
      const password = passwordInput.value;
      const strength = analyzePasswordStrength(password);
      const fill = document.getElementById('strengthFill');
      const text = document.getElementById('strengthText');
      
      if (!password) {
          fill.className = 'strength-fill'; 
          fill.style.width = '0%'; 
          text.textContent = ''; 
          return;
      }
      
      fill.className = 'strength-fill ' + strength.level;
      text.textContent = strength.level.toUpperCase();
      text.style.color = strength.level === 'strong' ? 'var(--success)' : 
                         strength.level === 'medium' ? 'var(--warning)' : 
                         'var(--error)';
  }

  // ==================== VAULT HEALTH AUDIT ====================
  
  function runVaultHealthAudit() {
    if (!isUnlocked) {
        showToast('Unlock vault first', 'warning');
        return;
    }
    
    const breached = passwordEntries.filter(e => e.breached);
    const weak = passwordEntries.filter(e => e.strength === 'weak');
    const reused = passwordEntries.filter(e => e.isReused);
    
    const old = passwordEntries.filter(e => {
      if (!e.lastModified) return false;
      const age = Math.floor((new Date() - new Date(e.lastModified)) / (1000 * 60 * 60 * 24));
      return age > 180;
    });

    const renderList = (items, color, emptyMsg) => {
      if (items.length === 0) return `<div style="color: var(--success); font-weight: bold; font-size: 13px;">✅ ${emptyMsg}</div>`;
      return items.map(item => `
        <div class="audit-item">
          <span><strong>${escapeHtml(item.website)}</strong> <span style="color:var(--text-muted);font-size:11px;">(${escapeHtml(item.username)})</span></span>
          <button class="btn btn-outline btn-sm audit-edit-btn" data-id="${item.id}" style="padding: 4px 10px;">Edit</button>
        </div>
      `).join('');
    };

    const html = `
      <div class="audit-section" style="border-left: 4px solid var(--error);">
        <h3 style="color: var(--error);">🚨 Breached Passwords (${breached.length})</h3>
        <p style="font-size: 11px; color: var(--text-muted); margin-bottom: 8px;">Found in known data breaches. Change immediately.</p>
        ${renderList(breached, 'error', 'No breached passwords found!')}
      </div>
      <div class="audit-section" style="border-left: 4px solid var(--warning);">
        <h3 style="color: var(--warning);">⚠️ Weak Passwords (${weak.length})</h3>
        <p style="font-size: 11px; color: var(--text-muted); margin-bottom: 8px;">Easily guessable or too short.</p>
        ${renderList(weak, 'warning', 'No weak passwords found!')}
      </div>
      <div class="audit-section" style="border-left: 4px solid var(--info);">
        <h3 style="color: var(--info);">🔄 Reused Passwords (${reused.length})</h3>
        <p style="font-size: 11px; color: var(--text-muted); margin-bottom: 8px;">Using the same password across multiple sites is a major risk.</p>
        ${renderList(reused, 'info', 'No reused passwords found!')}
      </div>
      <div class="audit-section" style="border-left: 4px solid var(--text-secondary);">
        <h3 style="color: var(--text-secondary);">⏳ Old Passwords (${old.length})</h3>
        <p style="font-size: 11px; color: var(--text-muted); margin-bottom: 8px;">Not updated in over 6 months (> 180 days).</p>
        ${renderList(old, 'secondary', 'All passwords are fresh!')}
      </div>
    `;

    document.getElementById('vaultHealthBody').innerHTML = html;
    document.getElementById('vaultHealthModal').style.display = 'flex';

    document.querySelectorAll('.audit-edit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const entry = passwordEntries.find(e => e.id === btn.dataset.id);
        if (entry) {
          document.getElementById('vaultHealthModal').style.display = 'none';
          openPasswordModal(entry);
        }
      });
    });
  }

  // ==================== RENDER ====================

  function renderPasswordGrid() {
    const grid = document.getElementById('passwordGrid');
    if (!grid) return;

    if (!isUnlocked) {
        grid.innerHTML = '';
        return;
    }

    const searchQuery = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    const filterValue = document.getElementById('filterSelect')?.value || 'all';

    let filtered = passwordEntries.slice();

    if (filterValue === 'strong') filtered = filtered.filter(e => e.strength === 'strong');
    if (filterValue === 'medium') filtered = filtered.filter(e => e.strength === 'medium');
    if (filterValue === 'weak') filtered = filtered.filter(e => e.strength === 'weak');
    if (filterValue === 'breached') filtered = filtered.filter(e => e.breached);
    if (filterValue === 'reused') filtered = filtered.filter(e => e.isReused);
    
    if (filterValue === 'old') {
        filtered = filtered.filter(e => {
            if (!e.lastModified) return false;
            return Math.floor((new Date() - new Date(e.lastModified)) / (1000 * 60 * 60 * 24)) > 180;
        });
    }

    if (searchQuery) {
      filtered = filtered.filter(e =>
        e.website.toLowerCase().includes(searchQuery) ||
        e.username.toLowerCase().includes(searchQuery) ||
        (e.url && e.url.toLowerCase().includes(searchQuery)) ||
        (e.category && e.category.toLowerCase().includes(searchQuery))
      );
    }

    filtered.sort((a, b) => {
      const comparison = a.website.localeCompare(b.website);
      return sortAscending ? comparison : -comparison;
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">${searchQuery || filterValue !== 'all' ? '\uD83D\uDD0D' : '\uD83D\uDD10'}</div>
          <h2>${searchQuery || filterValue !== 'all' ? 'No passwords match your search' : 'No passwords stored yet'}</h2>
          <p>${searchQuery || filterValue !== 'all' ? 'Try adjusting your search or filter.' : 'Click "Add Password" to store your first credential securely.'}</p>
        </div>
      `;
      updateStats();
      return;
    }

    filtered.forEach((entry, index) => {
      const card = document.createElement('div');
      card.className = 'password-card ' + entry.strength;
      
      const ageInDays = entry.lastModified ? Math.floor((new Date() - new Date(entry.lastModified)) / (1000 * 60 * 60 * 24)) : 0;
      const isOld = ageInDays > 180;
      
      card.innerHTML = `
        <div class="card-header">
          <div class="card-title">
            <img class="card-favicon" src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(entry.url || entry.website)}&sz=32" onerror="this.style.display='none'" alt="">
            ${escapeHtml(entry.website)}
          </div>
          <div class="card-actions">
            <button class="card-icon-btn launch-url" data-index="${index}" title="Launch site & copy password" style="color: var(--primary);">🚀</button>
            <button class="card-icon-btn copy-username" data-index="${index}" title="Copy Username">\uD83D\uDC64</button>
            <button class="card-icon-btn copy-password" data-index="${index}" title="Copy Password">\uD83D\uDCCB</button>
            <button class="card-icon-btn edit-entry" data-index="${index}" title="Edit">\u270F\uFE0F</button>
            <button class="card-icon-btn delete-entry" data-index="${index}" title="Delete" style="color: var(--error);">\uD83D\uDDD1\uFE0F</button>
          </div>
        </div>
        
        <div class="card-field">
          <div class="card-label">Username / Email</div>
          <div class="card-value username-val" data-index="${index}" title="Double-click to copy">${escapeHtml(entry.username)}</div>
        </div>
        
        <div class="card-field">
          <div class="card-label">Password</div>
          <div class="password-field">
            <div class="card-value pwd-val" id="pwd-${index}" data-index="${index}" title="Double-click to copy">${'\u2022'.repeat(Math.min(entry.password.length, 20))}</div>
            <button class="card-icon-btn toggle-password" data-index="${index}" title="Toggle visibility" style="flex-shrink: 0;">\uD83D\uDC41\uFE0F</button>
          </div>
        </div>
        
        ${entry.url ? `
          <div class="card-field">
            <div class="card-label">URL</div>
            <div class="card-value">
              <a href="${escapeHtml(entry.url)}" target="_blank" style="color: var(--primary); text-decoration: none;">${escapeHtml(entry.url.length > 50 ? entry.url.substring(0, 47) + '...' : entry.url)}</a>
            </div>
          </div>
        ` : ''}
        
        <div class="password-strength">
          <div class="strength-bar"><div class="strength-fill ${entry.strength}"></div></div>
          <div class="strength-text" style="color: ${entry.strength === 'strong' ? 'var(--success)' : entry.strength === 'medium' ? 'var(--warning)' : 'var(--error)'};">
            ${entry.strength.toUpperCase()}
            ${entry.breached ? ' \u2022 \u26A0\uFE0F BREACHED' : ''}
            ${entry.isReused ? ' \u2022 \uD83D\uDD04 REUSED' : ''}
          </div>
        </div>
        
        ${entry.notes ? `<div class="card-field" style="margin-top: 8px;"><div class="card-label">Notes</div><div class="card-value" style="font-family: var(--font-sans); font-size: 12px;">${escapeHtml(entry.notes.substring(0, 100))}${entry.notes.length > 100 ? '...' : ''}</div></div>` : ''}
        
        <div class="card-footer">
          <span>${entry.category ? '\uD83D\uDCC2 ' + escapeHtml(entry.category) + ' \u2022 ' : ''}Age: ${ageInDays} days</span>
          <div style="display:flex; gap:4px;">
            ${isOld ? '<span class="breach-badge" style="background: var(--warning-light); color: var(--warning-dark);">\u23F3 Old</span>' : ''}
            ${entry.breached ? '<span class="breach-badge breached">\u26A0\uFE0F Breached</span>' : '<span class="breach-badge safe">\u2705 Safe</span>'}
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    attachCardHandlers(grid);
    updateStats();
  }

  function attachCardHandlers(container) {
    
    // Buttons
    container.querySelectorAll('.copy-username').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const entry = getFilteredEntry(parseInt(btn.dataset.index));
          if (entry) {
              copyToClipboard(entry.username);
              showToast('Username copied!', 'success');
          }
      });
    });

    container.querySelectorAll('.copy-password').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const entry = getFilteredEntry(parseInt(btn.dataset.index));
          if (entry) {
              copyToClipboard(entry.password);
              showToast('Password copied! Will clear from clipboard in 30s', 'success');
              setTimeout(() => copyToClipboard(''), 30000);
          }
      });
    });

    container.querySelectorAll('.launch-url').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetAutoLock();
        const entry = getFilteredEntry(parseInt(btn.dataset.index));
        if (entry && entry.url) {
          copyToClipboard(entry.password);
          showToast('Password copied! Opening site...', 'success');
          window.open(entry.url, '_blank');
          setTimeout(() => copyToClipboard(''), 30000);
        } else {
          showToast('No URL saved for this entry', 'warning');
        }
      });
    });

    // Double click to copy texts
    container.querySelectorAll('.username-val').forEach(el => {
      el.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const entry = getFilteredEntry(parseInt(el.dataset.index));
          if (entry) {
              copyToClipboard(entry.username);
              showToast('Username copied!', 'success');
          }
      });
    });

    container.querySelectorAll('.pwd-val').forEach(el => {
      el.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const entry = getFilteredEntry(parseInt(el.dataset.index));
          if (entry) {
              copyToClipboard(entry.password);
              showToast('Password copied!', 'success');
              setTimeout(() => copyToClipboard(''), 30000);
          }
      });
    });

    container.querySelectorAll('.toggle-password').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const index = parseInt(btn.dataset.index);
          const entry = getFilteredEntry(index);
          const pwdField = document.getElementById('pwd-' + index);
          if (entry && pwdField) {
              const isHidden = pwdField.textContent.includes('\u2022');
              pwdField.textContent = isHidden ? entry.password : '\u2022'.repeat(Math.min(entry.password.length, 20));
              btn.textContent = isHidden ? '\uD83D\uDE48' : '\uD83D\uDC41\uFE0F';
          }
      });
    });

    container.querySelectorAll('.edit-entry').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const entry = getFilteredEntry(parseInt(btn.dataset.index));
          if (entry) openPasswordModal(entry);
      });
    });

    container.querySelectorAll('.delete-entry').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation();
          resetAutoLock();
          const entry = getFilteredEntry(parseInt(btn.dataset.index));
          if (entry && confirm(`Delete password for "${entry.website}"?`)) {
              deletePassword(entry.id);
          }
      });
    });
  }

  function getFilteredEntry(filteredIndex) {
    const searchQuery = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    const filterValue = document.getElementById('filterSelect')?.value || 'all';

    let filtered = passwordEntries.slice();
    if (filterValue === 'strong') filtered = filtered.filter(e => e.strength === 'strong');
    if (filterValue === 'medium') filtered = filtered.filter(e => e.strength === 'medium');
    if (filterValue === 'weak') filtered = filtered.filter(e => e.strength === 'weak');
    if (filterValue === 'breached') filtered = filtered.filter(e => e.breached);
    if (filterValue === 'reused') filtered = filtered.filter(e => e.isReused);
    
    if (filterValue === 'old') {
        filtered = filtered.filter(e => {
            if (!e.lastModified) return false;
            return Math.floor((new Date() - new Date(e.lastModified)) / (1000 * 60 * 60 * 24)) > 180;
        });
    }

    if (searchQuery) {
      filtered = filtered.filter(e =>
          e.website.toLowerCase().includes(searchQuery) ||
          e.username.toLowerCase().includes(searchQuery)
      );
    }
    
    filtered.sort((a, b) => sortAscending ? a.website.localeCompare(b.website) : b.website.localeCompare(a.website));
    return filtered[filteredIndex] || null;
  }

  function updateStats() {
    if (!isUnlocked) {
        ['statTotal', 'statStrong', 'statWeak', 'statBreached', 'statReused'].forEach(id => {
            if(document.getElementById(id)) document.getElementById(id).textContent = '0';
        });
        return;
    }

    const total = passwordEntries.length;
    const strong = passwordEntries.filter(e => e.strength === 'strong').length;
    const weak = passwordEntries.filter(e => e.strength === 'weak').length;
    const breached = passwordEntries.filter(e => e.breached).length;
    
    const passwordMap = {};
    passwordEntries.forEach(e => {
        passwordMap[e.password] = (passwordMap[e.password] || 0) + 1;
    });
    const reused = Object.values(passwordMap).filter(count => count > 1).reduce((sum, count) => sum + count, 0);

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statStrong').textContent = strong;
    document.getElementById('statWeak').textContent = weak;
    document.getElementById('statBreached').textContent = breached;
    document.getElementById('statReused').textContent = reused;
  }

  // ==================== PASSWORD OPERATIONS ====================

  function openPasswordModal(entry = null) {
    currentEditId = entry ? entry.id : null;
    document.getElementById('modalTitle').textContent = entry ? '\u270F\uFE0F Edit Password' : '\u2795 Add New Password';
    document.getElementById('editId').value = entry ? entry.id : '';
    document.getElementById('websiteInput').value = entry ? entry.website : '';
    document.getElementById('urlInput').value = entry ? entry.url || '' : '';
    document.getElementById('usernameInput').value = entry ? entry.username : '';
    document.getElementById('passwordInput').value = entry ? entry.password : '';
    document.getElementById('notesInput').value = entry ? entry.notes || '' : '';
    document.getElementById('categoryInput').value = entry ? entry.category || '' : '';
    
    document.getElementById('passwordInput').type = 'password';
    document.getElementById('togglePassword').textContent = '\uD83D\uDC41\uFE0F';
    document.getElementById('generatedPassword').style.display = 'none';
    document.getElementById('generatorOptions').style.display = 'none';
    
    updatePasswordStrengthIndicator();
    document.getElementById('passwordModal').style.display = 'flex';
    document.getElementById('websiteInput').focus();
  }

  function closePasswordModal() {
    document.getElementById('passwordModal').style.display = 'none';
    currentEditId = null;
  }

  async function savePassword() {
    const website = document.getElementById('websiteInput').value.trim();
    const username = document.getElementById('usernameInput').value.trim();
    const password = document.getElementById('passwordInput').value;

    if (!website || !username || !password) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    const strength = analyzePasswordStrength(password);
    const breached = await checkPasswordBreach(password);
    const isReused = passwordEntries.some(e => e.id !== currentEditId && e.password === password);

    const entry = {
      id: currentEditId || generateId(),
      website: website,
      url: document.getElementById('urlInput').value.trim(),
      username: username,
      password: password,
      notes: document.getElementById('notesInput').value.trim(),
      category: document.getElementById('categoryInput').value.trim(),
      strength: strength.level,
      breached: breached,
      isReused: isReused,
      lastModified: new Date().toISOString()
    };

    if (currentEditId) {
        const index = passwordEntries.findIndex(e => e.id === currentEditId);
        if (index > -1) passwordEntries[index] = entry;
    } else {
        passwordEntries.unshift(entry);
    }

    updateReusedStatus();
    await encryptAndSave();
    closePasswordModal();
    renderPasswordGrid();
    showToast(currentEditId ? 'Password updated!' : 'Password saved!', 'success');
  }

  function updateReusedStatus() {
    const passwordMap = {};
    passwordEntries.forEach(e => {
        passwordMap[e.password] = (passwordMap[e.password] || 0) + 1;
    });
    passwordEntries.forEach(e => {
        e.isReused = passwordMap[e.password] > 1;
    });
  }

  function deletePassword(id) {
    passwordEntries = passwordEntries.filter(e => e.id !== id);
    updateReusedStatus();
    encryptAndSave();
    renderPasswordGrid();
    showToast('Password deleted', 'info');
  }

  async function encryptAndSave() {
    if (!currentMasterPassword) return;
    encryptedVault = await encrypt(passwordEntries, currentMasterPassword);
    saveToStorage();
  }

  // ==================== MASTER PASSWORD ====================

  async function setMasterPassword() {
    const password = document.getElementById('masterPasswordInput').value;
    const confirm = document.getElementById('confirmMasterPasswordInput').value;

    if (!password) {
        showToast('Please enter a master password', 'error');
        return;
    }
    
    if (password !== confirm) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 8) {
        showToast('Master password must be at least 8 characters', 'error');
        return;
    }

    masterPasswordHash = await hashPassword(password);
    currentMasterPassword = password;
    
    // Add defensive upgrade for older plain-text saves
    passwordEntries.forEach(e => {
        if (!e.lastModified) e.lastModified = new Date().toISOString();
    });
    
    encryptedVault = await encrypt(passwordEntries, password);
    saveToStorage();
    
    document.getElementById('masterPasswordModal').style.display = 'none';
    isUnlocked = true;
    resetAutoLock();
    renderPasswordGrid();
    showToast('Vault secured! Remember your master password.', 'success');
  }

  async function unlockVault() {
    const password = document.getElementById('unlockPasswordInput').value;
    if (!password) {
        showToast('Please enter your master password', 'error');
        return;
    }

    const hash = await hashPassword(password);
    if (hash !== masterPasswordHash) {
        showToast('Incorrect master password', 'error');
        return;
    }

    const decrypted = await decrypt(encryptedVault, password);
    if (decrypted === null) {
        showToast('Failed to decrypt vault. Wrong password?', 'error');
        return;
    }

    currentMasterPassword = password;
    
    // Defensive upgrade for old data
    passwordEntries = decrypted.map(e => {
        if (!e.lastModified) e.lastModified = new Date().toISOString();
        return e;
    });
    
    updateReusedStatus();
    isUnlocked = true;
    resetAutoLock();
    
    document.getElementById('unlockVaultModal').style.display = 'none';
    document.getElementById('unlockPasswordInput').value = '';
    renderPasswordGrid();
    showToast('Vault unlocked!', 'success');
  }

  function resetVault() {
    if (confirm('\u26A0\uFE0F This will permanently delete all your stored passwords. Are you sure?')) {
      if (confirm('This action CANNOT be undone. Continue?')) {
        passwordEntries = [];
        encryptedVault = null;
        masterPasswordHash = null;
        currentMasterPassword = null;
        isUnlocked = false;
        
        if (autoLockTimer) clearTimeout(autoLockTimer);
        localStorage.removeItem('gdi-password-vault');
        
        document.getElementById('unlockVaultModal').style.display = 'none';
        document.getElementById('unlockPasswordInput').value = '';
        renderPasswordGrid();
        
        // Show set password modal again
        document.getElementById('masterPasswordModal').style.display = 'flex';
        document.getElementById('masterPasswordInput').value = '';
        document.getElementById('confirmMasterPasswordInput').value = '';
        
        showToast('Vault has been reset', 'info');
      }
    }
  }

  // ==================== CSV PARSER & EXPORT ====================

  function parseCSV(text) {
    const result = [];
    let row = [];
    let inQuotes = false;
    let val = '';
    
    for (let i = 0; i < text.length; i++) {
      let char = text[i];
      if (inQuotes) {
        if (char === '"') {
            if (text[i+1] === '"') { val += '"'; i++; } 
            else { inQuotes = false; }
        } else {
            val += char;
        }
      } else {
        if (char === '"') {
            inQuotes = true;
        } else if (char === ',') {
            row.push(val.trim());
            val = '';
        } else if (char === '\n' || char === '\r') {
            row.push(val.trim());
            if (row.length > 1 || row[0] !== '') result.push(row);
            row = [];
            val = '';
            if (char === '\r' && text[i+1] === '\n') i++;
        } else {
            val += char;
        }
      }
    }
    if (val || row.length > 0) {
        row.push(val.trim());
        result.push(row);
    }
    return result;
  }

  function exportCSV() {
    if (!isUnlocked || passwordEntries.length === 0) {
        showToast('No passwords to export', 'warning');
        return;
    }
    
    if (!confirm('Export your passwords as an unencrypted CSV file? Keep this file secure!')) return;

    let csv = 'name,url,username,password,note\n';
    passwordEntries.forEach(e => {
      const escape = (str) => `"${(str || '').replace(/"/g, '""')}"`;
      csv += `${escape(e.website)},${escape(e.url)},${escape(e.username)},${escape(e.password)},${escape(e.notes)}\n`;
    });

    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Chrome-Passwords-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Vault exported as CSV!', 'warning');
  }

  function importCSV(file) {
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const rows = parseCSV(event.target.result);
        if (rows.length < 2) throw new Error("Empty or invalid CSV");
        
        // Find column indices
        const headers = rows[0].map(h => h.toLowerCase());
        const iName = headers.findIndex(h => h.includes('name') || h.includes('website'));
        const iUrl = headers.findIndex(h => h.includes('url') || h.includes('link'));
        const iUser = headers.findIndex(h => h.includes('username') || h.includes('login') || h.includes('email'));
        const iPwd = headers.findIndex(h => h.includes('password'));
        const iNote = headers.findIndex(h => h.includes('note') || h.includes('extra'));

        if (iName === -1 || iPwd === -1) {
            showToast('CSV missing "name" or "password" columns', 'error');
            return;
        }

        let imported = 0;
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          if (row.length < 2) continue;
          
          const website = row[iName];
          const password = row[iPwd];
          if (!website || !password) continue;

          const entry = {
            id: generateId(),
            website: website,
            url: iUrl > -1 ? row[iUrl] : '',
            username: iUser > -1 ? row[iUser] : '',
            password: password,
            notes: iNote > -1 ? row[iNote] : '',
            category: 'Imported',
            strength: analyzePasswordStrength(password).level,
            breached: false,
            isReused: false,
            lastModified: new Date().toISOString()
          };

          // Check if exists
          const existing = passwordEntries.findIndex(e => e.website === entry.website && e.username === entry.username);
          if (existing > -1) {
              passwordEntries[existing] = entry;
          } else {
              passwordEntries.push(entry);
          }
          imported++;
        }

        if (imported > 0) {
          updateReusedStatus();
          await encryptAndSave();
          renderPasswordGrid();
          showToast(`Imported ${imported} passwords from CSV!`, 'success');
        } else {
            showToast('No valid passwords found to import', 'warning');
        }
      } catch (error) {
          showToast('Failed to parse CSV file', 'error');
      }
    };
    reader.readAsText(file);
  }

  // ==================== EXPORT JSON ====================

  function exportJSON() {
    if (!isUnlocked || passwordEntries.length === 0) {
        showToast('No passwords to export', 'warning');
        return;
    }
    
    if (!confirm('Export your encrypted vault as a JSON file?')) return;
    
    const exportData = {
        exportedAt: new Date().toISOString(),
        masterPasswordHash: masterPasswordHash,
        encryptedVault: encryptedVault
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `password-vault-encrypted-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Encrypted Vault exported!', 'success');
  }

  async function checkAllBreaches() {
    if (!isUnlocked) {
        showToast('Unlock vault first', 'warning');
        return;
    }

    const unchecked = passwordEntries.filter(e => e.breached === null || e.breached === undefined || !e.breached);
    if (unchecked.length === 0) {
        showToast('All passwords have been checked', 'info');
        return;
    }

    showToast(`Checking ${unchecked.length} passwords against known breaches...`, 'info');

    let checked = 0;
    for (const entry of unchecked) {
      const breached = await checkPasswordBreach(entry.password);
      entry.breached = breached;
      checked++;
      if (checked % 5 === 0) {
          renderPasswordGrid();
          updateStats();
      }
    }

    await encryptAndSave();
    renderPasswordGrid();
    
    const breachedCount = passwordEntries.filter(e => e.breached).length;
    if (breachedCount > 0) {
        showToast(`${breachedCount} passwords found in known breaches! Change them.`, 'error');
    } else {
        showToast('No passwords found in known breaches. \u2705', 'success');
    }
  }

  // ==================== INITIALIZATION ====================

  function init() {
    syncTheme();
    loadFromStorage();

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Show appropriate modal on load
    if (!masterPasswordHash) {
        document.getElementById('masterPasswordModal').style.display = 'flex';
        document.getElementById('masterPasswordInput').focus();
    } else if (!isUnlocked) {
        document.getElementById('unlockVaultModal').style.display = 'flex';
        document.getElementById('unlockPasswordInput').focus();
    }

    // Modal Triggers
    document.getElementById('addPasswordBtn').addEventListener('click', () => {
        if (!isUnlocked) {
            showToast('Unlock vault first', 'warning');
            return;
        }
        openPasswordModal();
    });

    document.getElementById('closeModal').addEventListener('click', closePasswordModal);
    document.getElementById('cancelBtn').addEventListener('click', closePasswordModal);
    document.getElementById('passwordModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closePasswordModal();
    });
    
    document.getElementById('closeHealthModal').addEventListener('click', () => {
        document.getElementById('vaultHealthModal').style.display = 'none';
    });
    
    document.getElementById('vaultHealthModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            document.getElementById('vaultHealthModal').style.display = 'none';
        }
    });

    // Vault Health
    document.getElementById('vaultHealthBtn').addEventListener('click', runVaultHealthAudit);

    // Save Password
    document.getElementById('savePasswordBtn').addEventListener('click', savePassword);
    
    // Live Strength Indicator
    document.getElementById('passwordInput').addEventListener('input', updatePasswordStrengthIndicator);

    // Toggle Password Visibility
    document.getElementById('togglePassword').addEventListener('click', () => {
      const input = document.getElementById('passwordInput');
      const btn = document.getElementById('togglePassword');
      if (input.type === 'password') {
          input.type = 'text';
          btn.textContent = '\uD83D\uDE48';
      } else {
          input.type = 'password';
          btn.textContent = '\uD83D\uDC41\uFE0F';
      }
    });

    // Generator Toggles
    document.getElementById('toggleGeneratorBtn').addEventListener('click', () => {
        const opts = document.getElementById('generatorOptions');
        opts.style.display = opts.style.display === 'none' || opts.style.display === '' ? 'block' : 'none';
    });
    
    const pwdLen = document.getElementById('pwdLen');
    pwdLen.addEventListener('input', () => {
        document.getElementById('pwdLenVal').textContent = pwdLen.value;
    });

    // Generate Password
    document.getElementById('generatePasswordBtn').addEventListener('click', () => {
      const length = parseInt(document.getElementById('pwdLen').value);
      const useUpper = document.getElementById('pwdUpper').checked;
      const useLower = document.getElementById('pwdLower').checked;
      const useNum = document.getElementById('pwdNum').checked;
      const useSym = document.getElementById('pwdSym').checked;
      
      const password = generateStrongPasswordAdvanced(length, useUpper, useLower, useNum, useSym);
      document.getElementById('passwordInput').value = password;
      document.getElementById('passwordInput').type = 'text';
      document.getElementById('togglePassword').textContent = '\uD83D\uDE48';
      
      updatePasswordStrengthIndicator();
      
      const display = document.getElementById('generatedPassword');
      display.textContent = 'Generated: ' + password;
      display.style.display = 'block';
      setTimeout(() => display.style.display = 'none', 5000);
    });

    // Set Master Password
    document.getElementById('setMasterPasswordBtn').addEventListener('click', setMasterPassword);
    
    document.getElementById('masterPasswordInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') document.getElementById('confirmMasterPasswordInput').focus();
    });
    
    document.getElementById('confirmMasterPasswordInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') setMasterPassword();
    });
    
    document.getElementById('toggleMasterPassword').addEventListener('click', () => {
      const input = document.getElementById('masterPasswordInput');
      const btn = document.getElementById('toggleMasterPassword');
      if (input.type === 'password') {
          input.type = 'text';
          btn.textContent = '\uD83D\uDE48';
      } else {
          input.type = 'password';
          btn.textContent = '\uD83D\uDC41\uFE0F';
      }
    });

    // Unlock Vault
    document.getElementById('unlockVaultBtn').addEventListener('click', unlockVault);
    document.getElementById('unlockPasswordInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') unlockVault();
    });
    
    document.getElementById('toggleUnlockPassword').addEventListener('click', () => {
      const input = document.getElementById('unlockPasswordInput');
      const btn = document.getElementById('toggleUnlockPassword');
      if (input.type === 'password') {
          input.type = 'text';
          btn.textContent = '\uD83D\uDE48';
      } else {
          input.type = 'password';
          btn.textContent = '\uD83D\uDC41\uFE0F';
      }
    });

    // Reset Vault
    document.getElementById('resetVaultBtn').addEventListener('click', resetVault);

    // Imports / Exports
    document.getElementById('exportBtn').addEventListener('click', exportCSV);
    const importInput = document.getElementById('importCsvInput');
    document.getElementById('importBtn').addEventListener('click', () => {
        if(!isUnlocked) {
            showToast('Unlock vault first', 'warning');
            return;
        }
        importInput.click();
    });
    importInput.addEventListener('change', (e) => {
        if (e.target.files[0]) importCSV(e.target.files[0]);
    });
    
    document.getElementById('exportJsonBtn').addEventListener('click', exportJSON);

    // Filters and Search
    document.getElementById('searchInput').addEventListener('input', () => {
        resetAutoLock();
        renderPasswordGrid();
    });
    
    document.getElementById('filterSelect').addEventListener('change', () => {
        resetAutoLock();
        renderPasswordGrid();
    });
    
    document.getElementById('autoLockSelect').addEventListener('change', resetAutoLock);

    document.getElementById('sortBtn').addEventListener('click', () => {
      resetAutoLock();
      sortAscending = !sortAscending;
      document.getElementById('sortBtn').textContent = sortAscending ? '\uD83D\uDD24 Sort A-Z' : '\uD83D\uDD24 Sort Z-A';
      renderPasswordGrid();
    });

    document.getElementById('checkAllBreachesBtn').addEventListener('click', () => {
        resetAutoLock();
        checkAllBreaches();
    });

    document.getElementById('masterPasswordModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget && masterPasswordHash) {
            document.getElementById('masterPasswordModal').style.display = 'none';
        }
    });
    
    document.getElementById('unlockVaultModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget && isUnlocked) {
            document.getElementById('unlockVaultModal').style.display = 'none';
        }
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
          e.preventDefault();
          if (isUnlocked) openPasswordModal();
      }
      if (e.key === 'Escape') {
          closePasswordModal();
          document.getElementById('vaultHealthModal').style.display = 'none';
      }
    });

    renderPasswordGrid();
  }

  // Boot
  if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
  } else {
      init();
  }
})();