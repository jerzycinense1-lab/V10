// ==================== SECURE PASSWORD VAULT MANAGER v1.1 ====================

(function() {
  'use strict';

  // ==================== ENCRYPTION UTILITIES ====================
  
  const ENCRYPTION_ALGORITHM = 'AES-GCM';
  const KEY_LENGTH = 256;
  const SALT_LENGTH = 16;
  const IV_LENGTH = 12;
  const ITERATIONS = 100000;
  const HASH_ALGORITHM = 'SHA-256';

  // Derive encryption key from master password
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
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: ITERATIONS,
        hash: HASH_ALGORITHM
      },
      keyMaterial,
      { name: ENCRYPTION_ALGORITHM, length: KEY_LENGTH },
      false,
      ['encrypt', 'decrypt']
    );
  }

  // Encrypt data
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
    
    // Combine salt + iv + encrypted data
    const combined = new Uint8Array(salt.length + iv.length + encrypted.byteLength);
    combined.set(salt, 0);
    combined.set(iv, salt.length);
    combined.set(new Uint8Array(encrypted), salt.length + iv.length);
    
    return arrayBufferToBase64(combined);
  }

  // Decrypt data
  async function decrypt(encryptedData, password) {
    try {
      const combined = base64ToArrayBuffer(encryptedData);
      const salt = combined.slice(0, SALT_LENGTH);
      const iv = combined.slice(SALT_LENGTH, SALT_LENGTH + IV_LENGTH);
      const data = combined.slice(SALT_LENGTH + IV_LENGTH);
      
      const key = await deriveKey(password, salt);
      
      const decrypted = await crypto.subtle.decrypt(
        { name: ENCRYPTION_ALGORITHM, iv },
        key,
        data
      );
      
      const decoder = new TextDecoder();
      return JSON.parse(decoder.decode(decrypted));
    } catch (e) {
      return null;
    }
  }

  // Hash password for verification
  async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest(HASH_ALGORITHM, data);
    return arrayBufferToBase64(new Uint8Array(hash));
  }

  // Convert ArrayBuffer to Base64
  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  // Convert Base64 to ArrayBuffer
  function base64ToArrayBuffer(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  // ==================== PASSWORD ANALYSIS ====================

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
    
    // Penalize common patterns
    if (/^[A-Za-z]+$/.test(password)) score = Math.min(score, 3);
    if (/^[0-9]+$/.test(password)) score = Math.min(score, 2);
    if (/(.)\1{2,}/.test(password)) score = Math.max(0, score - 2);
    if (/123|abc|qwerty|password/i.test(password)) score = Math.max(0, score - 3);
    
    if (score <= 2) return { level: 'weak', score };
    if (score <= 4) return { level: 'medium', score };
    return { level: 'strong', score };
  }

  function generateStrongPassword(length = 20) {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const all = uppercase + lowercase + numbers + symbols;
    
    let password = '';
    // Ensure at least one of each type
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    
    // Fill the rest randomly
    for (let i = password.length; i < length; i++) {
      password += all[Math.floor(Math.random() * all.length)];
    }
    
    // Shuffle
    return password.split('').sort(() => Math.random() - 0.5).join('');
  }

  // Check if password appears in known breaches (using k-anonymity)
  async function checkPasswordBreach(password) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hash = await crypto.subtle.digest('SHA-1', data);
      const hashHex = Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
      
      const prefix = hashHex.substring(0, 5);
      const suffix = hashHex.substring(5);
      
      const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
      if (!response.ok) return false;
      
      const text = await response.text();
      const hashes = text.split('\n');
      
      return hashes.some(line => {
        const [hashSuffix] = line.split(':');
        return hashSuffix.trim() === suffix;
      });
    } catch (e) {
      return null; // Unknown - API might be down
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

  // ==================== STORAGE ====================

  function saveToStorage() {
    try {
      const data = {
        masterPasswordHash,
        encryptedVault,
        lastModified: new Date().toISOString()
      };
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
        // Apply dark mode
        if (res.darkMode) {
          document.body.classList.add('dark-theme');
        } else {
          document.body.classList.remove('dark-theme');
        }
        
        // Apply custom primary color
        if (res.themePrimary) {
          applyThemeColor(res.themePrimary);
        }
        
        // Apply accent color
        if (res.themeAccent) {
          applyAccentColor(res.themeAccent);
        }
        
        updateThemeToggleUI();
      });

      // Listen for theme changes in real-time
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
          
          if (changes.themePrimary !== undefined && changes.themePrimary.newValue) {
            applyThemeColor(changes.themePrimary.newValue);
          }
          
          if (changes.themeAccent !== undefined && changes.themeAccent.newValue) {
            applyAccentColor(changes.themeAccent.newValue);
          }
        }
      });
    } else {
      // Fallback to localStorage
      try {
        const darkMode = localStorage.getItem('gdi-dark-mode');
        if (darkMode && JSON.parse(darkMode)) {
          document.body.classList.add('dark-theme');
        }
        const themePrimary = localStorage.getItem('gdi-theme-primary');
        if (themePrimary) {
          applyThemeColor(themePrimary);
        }
        const themeAccent = localStorage.getItem('gdi-theme-accent');
        if (themeAccent) {
          applyAccentColor(themeAccent);
        }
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
      :root {
        --primary: ${color};
        --primary-hover: ${adjustColor(color, -10)};
        --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${color} 100%);
      }
      body.dark-theme {
        --primary: ${adjustColor(color, 20)};
        --primary-hover: ${color};
        --primary-gradient: linear-gradient(135deg, #0F172A 0%, ${adjustColor(color, -5)} 100%);
      }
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
      :root {
        --accent: ${color};
        --accent-hover: ${adjustColor(color, -10)};
        --accent-gradient: linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -15)} 100%);
      }
      body.dark-theme {
        --accent: ${adjustColor(color, 15)};
        --accent-hover: ${color};
        --accent-gradient: linear-gradient(135deg, ${adjustColor(color, 10)} 0%, ${color} 100%);
      }
    `;
  }

  // Helper to adjust color brightness
  function adjustColor(hex, amount) {
    hex = hex.replace('#', '');
    
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);
    
    r = Math.max(0, Math.min(255, r + amount));
    g = Math.max(0, Math.min(255, g + amount));
    b = Math.max(0, Math.min(255, b + amount));
    
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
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

  // ==================== RENDER ====================

  function renderPasswordGrid() {
    const grid = document.getElementById('passwordGrid');
    if (!grid) return;

    const searchQuery = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    const filterValue = document.getElementById('filterSelect')?.value || 'all';

    let filtered = passwordEntries.slice();

    if (filterValue === 'strong') filtered = filtered.filter(e => e.strength === 'strong');
    if (filterValue === 'medium') filtered = filtered.filter(e => e.strength === 'medium');
    if (filterValue === 'weak') filtered = filtered.filter(e => e.strength === 'weak');
    if (filterValue === 'breached') filtered = filtered.filter(e => e.breached);
    if (filterValue === 'reused') filtered = filtered.filter(e => e.isReused);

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
      
      card.innerHTML = `
        <div class="card-header">
          <div class="card-title">
            <img class="card-favicon" 
                 src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(entry.url || entry.website)}&sz=32" 
                 onerror="this.style.display='none'"
                 alt="">
            ${escapeHtml(entry.website)}
          </div>
          <div class="card-actions">
            <button class="card-icon-btn copy-username" data-index="${index}" title="Copy Username">\uD83D\uDC64</button>
            <button class="card-icon-btn copy-password" data-index="${index}" title="Copy Password">\uD83D\uDCCB</button>
            <button class="card-icon-btn edit-entry" data-index="${index}" title="Edit">\u270F\uFE0F</button>
            <button class="card-icon-btn delete-entry" data-index="${index}" title="Delete" style="color: var(--error);">\uD83D\uDDD1\uFE0F</button>
          </div>
        </div>
        
        <div class="card-field">
          <div class="card-label">Username / Email</div>
          <div class="card-value">${escapeHtml(entry.username)}</div>
        </div>
        
        <div class="card-field">
          <div class="card-label">Password</div>
          <div class="password-field">
            <div class="card-value" id="pwd-${index}">${'\u2022'.repeat(Math.min(entry.password.length, 20))}</div>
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
          <div class="strength-bar">
            <div class="strength-fill ${entry.strength}"></div>
          </div>
          <div class="strength-text" style="color: ${entry.strength === 'strong' ? 'var(--success)' : entry.strength === 'medium' ? 'var(--warning)' : 'var(--error)'};">
            ${entry.strength.toUpperCase()}
            ${entry.breached ? ' \u2022 \u26A0\uFE0F BREACHED' : ''}
            ${entry.isReused ? ' \u2022 \uD83D\uDD04 REUSED' : ''}
          </div>
        </div>
        
        ${entry.notes ? `
          <div class="card-field" style="margin-top: 8px;">
            <div class="card-label">Notes</div>
            <div class="card-value" style="font-family: var(--font-sans); font-size: 12px;">${escapeHtml(entry.notes.substring(0, 100))}${entry.notes.length > 100 ? '...' : ''}</div>
          </div>
        ` : ''}
        
        <div class="card-footer">
          <span>${entry.category ? '\uD83D\uDCC2 ' + escapeHtml(entry.category) + ' \u2022 ' : ''}Last modified: ${formatDate(entry.lastModified)}</span>
          ${entry.breached ? '<span class="breach-badge breached">\u26A0\uFE0F Breached</span>' : '<span class="breach-badge safe">\u2705 Safe</span>'}
        </div>
      `;

      grid.appendChild(card);
    });

    attachCardHandlers(grid);
    updateStats();
  }

  function attachCardHandlers(container) {
    container.querySelectorAll('.copy-username').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.index);
        const entry = getFilteredEntry(index);
        if (entry) {
          copyToClipboard(entry.username);
          showToast('Username copied!', 'success');
        }
      });
    });

    container.querySelectorAll('.copy-password').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.index);
        const entry = getFilteredEntry(index);
        if (entry) {
          copyToClipboard(entry.password);
          showToast('Password copied! Will clear from clipboard in 30s', 'success');
          setTimeout(() => copyToClipboard(''), 30000);
        }
      });
    });

    container.querySelectorAll('.toggle-password').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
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
        const index = parseInt(btn.dataset.index);
        const entry = getFilteredEntry(index);
        if (entry) openPasswordModal(entry);
      });
    });

    container.querySelectorAll('.delete-entry').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.index);
        const entry = getFilteredEntry(index);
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
      website,
      url: document.getElementById('urlInput').value.trim(),
      username,
      password,
      notes: document.getElementById('notesInput').value.trim(),
      category: document.getElementById('categoryInput').value.trim(),
      strength: strength.level,
      breached,
      isReused,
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
    encryptedVault = await encrypt(passwordEntries, password);
    saveToStorage();
    
    document.getElementById('masterPasswordModal').style.display = 'none';
    isUnlocked = true;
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
    passwordEntries = decrypted;
    updateReusedStatus();
    isUnlocked = true;
    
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
        localStorage.removeItem('gdi-password-vault');
        
        document.getElementById('unlockVaultModal').style.display = 'none';
        document.getElementById('unlockPasswordInput').value = '';
        renderPasswordGrid();
        showToast('Vault has been reset', 'info');
      }
    }
  }

  // ==================== EXPORT / IMPORT ====================

  function exportVault() {
    if (!isUnlocked || passwordEntries.length === 0) {
      showToast('No passwords to export', 'warning');
      return;
    }

    if (!confirm('Export your passwords as an unencrypted JSON file? Keep this file secure!')) return;

    const exportData = {
      exportedAt: new Date().toISOString(),
      count: passwordEntries.length,
      entries: passwordEntries
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `password-vault-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Vault exported! Keep the file secure.', 'warning');
  }

  function importVault() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const data = JSON.parse(event.target.result);
          
          if (!data.entries || !Array.isArray(data.entries)) {
            showToast('Invalid vault file', 'error');
            return;
          }

          if (!confirm(`Import ${data.entries.length} passwords? Existing passwords with the same website will be updated.`)) return;

          data.entries.forEach(entry => {
            entry.strength = analyzePasswordStrength(entry.password).level;
            entry.isReused = false;
            if (!entry.id) entry.id = generateId();
            if (!entry.lastModified) entry.lastModified = new Date().toISOString();
            
            const existing = passwordEntries.findIndex(e => e.website === entry.website && e.username === entry.username);
            if (existing > -1) passwordEntries[existing] = entry;
            else passwordEntries.push(entry);
          });

          updateReusedStatus();
          await encryptAndSave();
          renderPasswordGrid();
          showToast(`Imported ${data.entries.length} passwords!`, 'success');
        } catch (error) {
          showToast('Failed to parse vault file', 'error');
        }
      };
      reader.readAsText(file);
    });
    
    input.click();
  }

  async function checkAllBreaches() {
    if (!isUnlocked) {
      showToast('Unlock vault first', 'warning');
      return;
    }

    const unchecked = passwordEntries.filter(e => e.breached === null || e.breached === undefined);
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
      showToast(`${breachedCount} passwords found in known breaches! Change them immediately.`, 'error');
    } else {
      showToast('No passwords found in known breaches. \u2705', 'success');
    }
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

  function updatePasswordStrengthIndicator() {
    const password = document.getElementById('passwordInput').value;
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
                       strength.level === 'medium' ? 'var(--warning)' : 'var(--error)';
  }

  // ==================== INITIALIZATION ====================

  function init() {
    syncTheme();
    loadFromStorage();

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Show appropriate modal
    if (!masterPasswordHash) {
      document.getElementById('masterPasswordModal').style.display = 'flex';
      document.getElementById('masterPasswordInput').focus();
    } else if (!isUnlocked) {
      document.getElementById('unlockVaultModal').style.display = 'flex';
      document.getElementById('unlockPasswordInput').focus();
    }

    // Add Password button
    document.getElementById('addPasswordBtn').addEventListener('click', () => {
      if (!isUnlocked) {
        showToast('Unlock vault first', 'warning');
        return;
      }
      openPasswordModal();
    });

    // Modal close
    document.getElementById('closeModal').addEventListener('click', closePasswordModal);
    document.getElementById('cancelBtn').addEventListener('click', closePasswordModal);
    document.getElementById('passwordModal').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closePasswordModal();
    });

    // Save password
    document.getElementById('savePasswordBtn').addEventListener('click', savePassword);

    // Password input - live strength check
    document.getElementById('passwordInput').addEventListener('input', updatePasswordStrengthIndicator);

    // Toggle password visibility in modal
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

    // Generate password
    document.getElementById('generatePasswordBtn').addEventListener('click', () => {
      const password = generateStrongPassword();
      document.getElementById('passwordInput').value = password;
      document.getElementById('passwordInput').type = 'text';
      document.getElementById('togglePassword').textContent = '\uD83D\uDE48';
      updatePasswordStrengthIndicator();
      
      const display = document.getElementById('generatedPassword');
      display.textContent = 'Generated: ' + password;
      display.style.display = 'block';
      
      setTimeout(() => {
        display.style.display = 'none';
      }, 5000);
    });

    // Master Password
    document.getElementById('setMasterPasswordBtn').addEventListener('click', setMasterPassword);
    document.getElementById('masterPasswordInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        document.getElementById('confirmMasterPasswordInput').focus();
      }
    });
    document.getElementById('confirmMasterPasswordInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') setMasterPassword();
    });

    // Toggle master password visibility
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

    // Unlock vault
    document.getElementById('unlockVaultBtn').addEventListener('click', unlockVault);
    document.getElementById('unlockPasswordInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') unlockVault();
    });

    // Toggle unlock password visibility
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

    // Reset vault
    document.getElementById('resetVaultBtn').addEventListener('click', resetVault);

    // Export/Import
    document.getElementById('exportBtn').addEventListener('click', exportVault);
    document.getElementById('importBtn').addEventListener('click', importVault);

    // Search and filter
    document.getElementById('searchInput').addEventListener('input', renderPasswordGrid);
    document.getElementById('filterSelect').addEventListener('change', renderPasswordGrid);

    // Sort
    document.getElementById('sortBtn').addEventListener('click', () => {
      sortAscending = !sortAscending;
      document.getElementById('sortBtn').textContent = sortAscending ? '\uD83D\uDD24 Sort A-Z' : '\uD83D\uDD24 Sort Z-A';
      renderPasswordGrid();
    });

    // Check breaches
    document.getElementById('checkAllBreachesBtn').addEventListener('click', checkAllBreaches);

    // Close modals on overlay click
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

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        if (isUnlocked) openPasswordModal();
      }
      if (e.key === 'Escape') {
        closePasswordModal();
      }
    });

    renderPasswordGrid();
    console.log('\uD83D\uDD10 Password Vault v1.1 initialized');
    console.log('\uD83C\uDFA8 Theme sync active');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();