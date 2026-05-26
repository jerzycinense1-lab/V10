// V10/settings.js

const THEME_PRESETS = {
  royal: { primary: '#2563EB', accent: '#F59E0B' },
  emerald: { primary: '#10B981', accent: '#34D399' },
  amber: { primary: '#D97706', accent: '#FBBF24' },
  amethyst: { primary: '#8B5CF6', accent: '#A78BFA' },
  cyber: { primary: '#FF007F', accent: '#00FFFF' }
};

document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  applyTheme();
  setupNavigation();
  setupEventListeners();
  setupPresetListeners();
});

async function loadData() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({
      // Profile
      userName: 'Jonathan Harris', userEmail: 'jonathn.p.harris@gmail.com',
      userPhone: '9928524796', userLinkedin: 'https://linkedin.com/in/jonathan-harris',
      personas: [],
      // Payments
      defaultCurrency: 'USD', defaultAmount: '50',
      // UI & Appearance
      darkMode: false, themePrimary: '#2563EB', themeAccent: '#F59E0B', themePreset: 'royal',
      uiFont: 'sans', uiDensity: 'comfortable', uiOpacity: 100, uiBlur: 12, uiAnimations: 'standard',
      enableSounds: false, notifDuration: 3500,
      // Widget
      enableWidget: false, widgetPosition: 'top', widgetScale: '1.0', widgetOpacity: 100, 
      widgetSmartHide: false, widgetAutoExpand: true, widgetRole: 'auto', widgetBlacklist: '',
      // Automation & Defaults
      defaultAiEngine: 'gemini', defaultScraper: 'scraperapi',
      globalBlacklist: 'wikipedia.org\namazon.com\nfacebook.com\ntwitter.com\ninstagram.com\nlinkedin.com\nyoutube.com\npinterest.com\nreddit.com\nquora.com',
      // APIs
      ocrApiKey: 'helloworld', claudeApiKey: '', firecrawlApiKey: '', scraperApiKey: '', 
      zenrowsApiKey: '', scrapingbeeApiKey: '', sheetsWebhookUrl: '', slidesWebhookUrl: '', customApis: []
    }, (settings) => {

      if (!settings.personas || settings.personas.length === 0) {
        settings.personas = [{
          name: settings.userName || 'Jonathan Harris',
          email: settings.userEmail || 'jonathn.p.harris@gmail.com',
          phone: settings.userPhone || '9928524796',
          linkedin: settings.userLinkedin || 'https://linkedin.com/in/jonathan-harris',
          isActive: true
        }];
      }

      renderPersonas(settings.personas);

      const fields = [
        'defaultCurrency', 'defaultAmount', 'themePrimary', 'themeAccent', 
        'uiFont', 'uiDensity', 'uiAnimations', 'widgetPosition', 'widgetScale', 'widgetRole', 'widgetBlacklist',
        'defaultAiEngine', 'defaultScraper', 'globalBlacklist',
        'ocrApiKey', 'claudeApiKey', 'firecrawlApiKey', 'scraperApiKey', 'zenrowsApiKey', 'scrapingbeeApiKey', 
        'sheetsWebhookUrl', 'slidesWebhookUrl'
      ];
      
      fields.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = settings[id];
      });

      ['uiOpacity', 'uiBlur', 'widgetOpacity'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = settings[id];
      });
      document.getElementById('opacityVal').textContent = `${settings.uiOpacity}%`;
      document.getElementById('blurVal').textContent = `${settings.uiBlur}px`;
      document.getElementById('widgetOpacityVal').textContent = `${settings.widgetOpacity}%`;
      
      document.getElementById('notifDuration').value = settings.notifDuration;
      document.getElementById('notifDurationVal').textContent = (settings.notifDuration / 1000) + 's';

      ['darkMode', 'enableWidget', 'widgetAutoExpand', 'widgetSmartHide', 'enableSounds'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = settings[id];
      });

      document.querySelectorAll('.preset-card').forEach(card => {
        card.classList.toggle('active', card.dataset.preset === settings.themePreset);
      });

      renderCustomApis(settings.customApis);
      updateWidgetVisibility();
      resolve();
    });
  });
}

function setupNavigation() {
  const navBtns = document.querySelectorAll('.settings-nav-btn');
  const panels = document.querySelectorAll('.settings-panel');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });
}

function setupPresetListeners() {
  const cards = document.querySelectorAll('.preset-card');
  const primaryInput = document.getElementById('themePrimary');
  const accentInput = document.getElementById('themeAccent');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const presetName = card.dataset.preset;
      if (presetName !== 'custom' && THEME_PRESETS[presetName]) {
        primaryInput.value = THEME_PRESETS[presetName].primary;
        accentInput.value = THEME_PRESETS[presetName].accent;
        applyTheme();
      }
    });
  });
}

function setupEventListeners() {
  document.getElementById('saveBtn').addEventListener('click', saveSettings);
  document.getElementById('closeBtn').addEventListener('click', () => window.close());
  document.getElementById('enableWidget').addEventListener('change', updateWidgetVisibility);

  document.getElementById('addPersonaBtn').addEventListener('click', () => {
    const currentPersonas = getPersonasFromDOM();
    currentPersonas.push({ name: '', email: '', phone: '', linkedin: '', isActive: currentPersonas.length === 0 });
    renderPersonas(currentPersonas);
  });

  document.getElementById('uiOpacity').addEventListener('input', (e) => {
    document.getElementById('opacityVal').textContent = `${e.target.value}%`;
    applyTheme();
  });
  document.getElementById('uiBlur').addEventListener('input', (e) => {
    document.getElementById('blurVal').textContent = `${e.target.value}px`;
    applyTheme();
  });
  document.getElementById('widgetOpacity').addEventListener('input', (e) => {
    document.getElementById('widgetOpacityVal').textContent = `${e.target.value}%`;
  });
  document.getElementById('notifDuration').addEventListener('input', (e) => {
    document.getElementById('notifDurationVal').textContent = (e.target.value / 1000) + 's';
  });

  ['uiFont', 'uiDensity', 'uiAnimations', 'darkMode', 'themePrimary', 'themeAccent'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => {
      if (id === 'themePrimary' || id === 'themeAccent') {
        document.querySelectorAll('.preset-card').forEach(c => c.classList.remove('active'));
        document.querySelector('.preset-card[data-preset="custom"]').classList.add('active');
      }
      applyTheme();
    });
  });

  document.getElementById('addCustomApiBtn').addEventListener('click', () => {
    const currentApis = getCustomApisFromDOM();
    currentApis.push({ name: '', url: '', key: '' });
    renderCustomApis(currentApis);
  });

  document.getElementById('clearCacheBtn').addEventListener('click', () => {
    if (confirm('Wipe cached runtime memory logs?')) {
      chrome.storage.local.clear(() => showNotification('Extension local cache purged.', 'success'));
    }
  });

  document.getElementById('resetSettings').addEventListener('click', () => {
    if (confirm('🚨 Run complete factory purge? All configurations will revert back to defaults.')) {
      chrome.storage.sync.clear(() => window.location.reload());
    }
  });

  document.getElementById('exportSettings').addEventListener('click', () => {
    chrome.storage.sync.get(null, (syncData) => {
      chrome.storage.local.get(null, (localData) => {
        const payload = { system: 'SEO_TOOLS_PRO', sync: syncData, local: localData, created: new Date().toISOString() };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `seo-tools-workspace-engine.json`; a.click(); URL.revokeObjectURL(url);
      });
    });
  });

  document.getElementById('importSettings').addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = '.json';
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = (ev) => {
        try {
          const res = JSON.parse(ev.target.result);
          if (res.sync && res.local) {
            chrome.storage.sync.set(res.sync, () => {
              chrome.storage.local.set(res.local, () => window.location.reload());
            });
          }
        } catch (err) { alert('Archived profile payload corrupted.'); }
      };
      r.readAsText(file);
    });
    input.click();
  });
}

function saveSettings() {
  const btn = document.getElementById('saveBtn');
  btn.textContent = '⏳ Committing...';
  btn.disabled = true;

  const activePresetCard = document.querySelector('.preset-card.active');
  const themePreset = activePresetCard ? activePresetCard.dataset.preset : 'custom';

  const personas = getPersonasFromDOM();
  let activeP = personas.find(p => p.isActive);
  if (!activeP && personas.length > 0) {
    personas[0].isActive = true;
    activeP = personas[0];
  }

  const payload = {
    userName: activeP ? activeP.name : '',
    userEmail: activeP ? activeP.email : '',
    userPhone: activeP ? activeP.phone : '',
    userLinkedin: activeP ? activeP.linkedin : '',
    personas: personas,

    defaultCurrency: document.getElementById('defaultCurrency').value,
    defaultAmount: document.getElementById('defaultAmount').value,
    darkMode: document.getElementById('darkMode').checked,
    themePrimary: document.getElementById('themePrimary').value,
    themeAccent: document.getElementById('themeAccent').value,
    themePreset: themePreset,
    uiFont: document.getElementById('uiFont').value,
    uiDensity: document.getElementById('uiDensity').value,
    uiOpacity: parseInt(document.getElementById('uiOpacity').value, 10),
    uiBlur: parseInt(document.getElementById('uiBlur').value, 10),
    uiAnimations: document.getElementById('uiAnimations').value,
    
    enableSounds: document.getElementById('enableSounds').checked,
    notifDuration: parseInt(document.getElementById('notifDuration').value, 10),
    
    enableWidget: document.getElementById('enableWidget').checked,
    widgetPosition: document.getElementById('widgetPosition').value,
    widgetScale: document.getElementById('widgetScale').value,
    widgetOpacity: parseInt(document.getElementById('widgetOpacity').value, 10),
    widgetSmartHide: document.getElementById('widgetSmartHide').checked,
    widgetAutoExpand: document.getElementById('widgetAutoExpand').checked,
    widgetRole: document.getElementById('widgetRole').value,
    widgetBlacklist: document.getElementById('widgetBlacklist').value.trim(),

    defaultAiEngine: document.getElementById('defaultAiEngine').value,
    defaultScraper: document.getElementById('defaultScraper').value,
    globalBlacklist: document.getElementById('globalBlacklist').value.trim(),

    ocrApiKey: document.getElementById('ocrApiKey').value.trim(),
    claudeApiKey: document.getElementById('claudeApiKey').value.trim(),
    firecrawlApiKey: document.getElementById('firecrawlApiKey').value.trim(),
    scraperApiKey: document.getElementById('scraperApiKey').value.trim(), 
    zenrowsApiKey: document.getElementById('zenrowsApiKey').value.trim(), 
    scrapingbeeApiKey: document.getElementById('scrapingbeeApiKey').value.trim(), 
    sheetsWebhookUrl: document.getElementById('sheetsWebhookUrl').value.trim(),
    slidesWebhookUrl: document.getElementById('slidesWebhookUrl').value.trim(),
    customApis: getCustomApisFromDOM()
  };

  chrome.storage.sync.set(payload, () => {
    btn.textContent = 'Commit Changes to Sync Storage';
    btn.disabled = false;
    
    const status = document.getElementById('saveStatus');
    status.style.display = 'flex';
    setTimeout(() => status.style.display = 'none', 3500);
    showNotification('System environment variables flushed and saved!', 'success');
  });
}

function updateWidgetVisibility() {
  const isEnabled = document.getElementById('enableWidget').checked;
  document.getElementById('widgetSettingsGroup').style.display = isEnabled ? 'block' : 'none';
}

function adjustColor(hex, amt) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c=>c+c).join('');
  let r = parseInt(hex.substring(0,2), 16) + amt;
  let g = parseInt(hex.substring(2,4), 16) + amt;
  let b = parseInt(hex.substring(4,6), 16) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
}

function hexToRgba(hex, a) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c=>c+c).join('');
  return `rgba(${parseInt(hex.substring(0,2), 16)}, ${parseInt(hex.substring(2,4), 16)}, ${parseInt(hex.substring(4,6), 16)}, ${a})`;
}

function applyTheme() {
  const isDark = document.getElementById('darkMode').checked;
  const primary = document.getElementById('themePrimary').value;
  const accent = document.getElementById('themeAccent').value;
  
  const font = document.getElementById('uiFont').value;
  const density = document.getElementById('uiDensity').value;
  const opacity = document.getElementById('uiOpacity').value / 100;
  const blur = document.getElementById('uiBlur').value;
  const animations = document.getElementById('uiAnimations').value;

  if (isDark) document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');

  let style = document.getElementById('settings-theme-override');
  if (!style) {
    style = document.createElement('style');
    style.id = 'settings-theme-override';
    document.head.appendChild(style);
  }

  const fontStacks = {
    sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: "'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', monospace",
    serif: 'Georgia, Cambria, "Times New Roman", Times, serif',
    rounded: "ui-rounded, 'SF Pro Rounded', system-ui, sans-serif"
  };

  const animationDurations = {
    standard: '300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
    fast: '140ms linear',
    none: '0ms linear'
  };

  const densityPaddings = {
    comfortable: { padding: '12px 14px', margin: '20px' },
    compact: { padding: '8px 12px', margin: '12px' },
    spacious: { padding: '16px 20px', margin: '28px' }
  };

  const pLight = hexToRgba(primary, 0.15);
  const pDark = adjustColor(primary, -40);
  const aLight = hexToRgba(accent, 0.15);
  const aDark = adjustColor(accent, -40);

  style.textContent = `
    :root {
      --primary: ${primary} !important; 
      --primary-light: ${pLight} !important;
      --primary-dark: ${pDark} !important;
      --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${primary} 100%) !important;
      
      --accent: ${accent} !important;
      --accent-light: ${aLight} !important;
      --accent-dark: ${aDark} !important;
      
      --font-sans: ${fontStacks[font]} !important;
      --transition-base: ${animationDurations[animations]} !important;
    }
    body.dark-mode {
      --primary: ${primary} !important; 
      --primary-light: ${hexToRgba(primary, 0.25)} !important;
      --primary-dark: ${adjustColor(primary, 40)} !important;
      --primary-gradient: linear-gradient(135deg, #0F172A 0%, ${primary} 100%) !important;
    }
    body { font-family: var(--font-sans) !important; }
    .settings-panel { transition: transform var(--transition-base), opacity var(--transition-base); }
    .setting-field input, .setting-field select, .setting-field textarea { padding: ${densityPaddings[density].padding} !important; }
    .setting-group { margin-bottom: ${densityPaddings[density].margin} !important; }
    .settings-content { 
      background: color-mix(in srgb, var(--surface) ${opacity * 100}%, transparent) !important; 
      backdrop-filter: blur(${blur}px) !important; -webkit-backdrop-filter: blur(${blur}px) !important; 
    }
  `;
}

function renderPersonas(personas) {
  const container = document.getElementById('personasContainer');
  if (!container) return;
  container.innerHTML = '';
  
  if (!personas || personas.length === 0) {
    personas = [{ name: '', email: '', phone: '', linkedin: '', isActive: true }];
  }

  if (!personas.some(p => p.isActive)) personas[0].isActive = true;

  personas.forEach((p, index) => {
    const block = document.createElement('div');
    block.className = 'api-block';
    block.innerHTML = `
      <button class="api-block-remove persona-remove" data-index="${index}" title="Remove Persona">×</button>
      
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px; padding-right: 30px;">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer; color:var(--text-primary); font-weight:700; font-size:13px;">
          <input type="radio" name="activePersona" class="persona-active" data-index="${index}" ${p.isActive ? 'checked' : ''} style="accent-color: var(--primary); width:16px; height:16px; cursor:pointer;">
          Set as Active Persona
        </label>
      </div>

      <div class="setting-field" style="margin-bottom: 12px;">
        <input type="text" class="persona-name" placeholder="Full Name" value="${p.name ? p.name.replace(/"/g, '&quot;') : ''}">
      </div>
      <div class="setting-field" style="margin-bottom: 12px;">
        <input type="email" class="persona-email" placeholder="Email Address" value="${p.email ? p.email.replace(/"/g, '&quot;') : ''}">
      </div>
      <div style="display:flex; gap:12px; margin-bottom: 0;">
        <div class="setting-field" style="flex:1; margin-bottom:0;">
          <input type="text" class="persona-phone" placeholder="Phone" value="${p.phone ? p.phone.replace(/"/g, '&quot;') : ''}">
        </div>
        <div class="setting-field" style="flex:1; margin-bottom:0;">
          <input type="text" class="persona-linkedin" placeholder="LinkedIn URL" value="${p.linkedin ? p.linkedin.replace(/"/g, '&quot;') : ''}">
        </div>
      </div>
    `;
    container.appendChild(block);
  });

  container.querySelectorAll('.persona-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index);
      const currentPersonas = getPersonasFromDOM();
      currentPersonas.splice(idx, 1);
      renderPersonas(currentPersonas);
    });
  });
}

function getPersonasFromDOM() {
  const container = document.getElementById('personasContainer');
  if (!container) return [];
  const personas = [];
  container.querySelectorAll('.api-block').forEach((block) => {
    if (block.querySelector('.persona-name')) {
        const isActive = block.querySelector('.persona-active').checked;
        const name = block.querySelector('.persona-name').value.trim();
        const email = block.querySelector('.persona-email').value.trim();
        const phone = block.querySelector('.persona-phone').value.trim();
        const linkedin = block.querySelector('.persona-linkedin').value.trim();
        if (name || email) {
        personas.push({ name, email, phone, linkedin, isActive });
        }
    }
  });
  return personas;
}

function renderCustomApis(apis) {
  const container = document.getElementById('customApiContainer');
  if (!container) return;
  container.innerHTML = '';
  
  if (!apis || apis.length === 0) {
    apis = [{ name: 'Gemini', url: '', key: '' }];
  }

  apis.forEach((api, index) => {
    const block = document.createElement('div');
    block.className = 'api-block';
    block.innerHTML = `
      <button class="api-block-remove custom-api-remove" data-index="${index}">×</button>
      <div class="setting-field" style="margin-bottom: 12px; padding-right: 30px;">
        <input type="text" class="api-name" placeholder="Profile Name" value="${api.name.replace(/"/g, '"')}">
      </div>
      <div class="setting-field" style="margin-bottom: 12px;">
        <input type="text" class="api-url" placeholder="Endpoint Proxy Address" value="${api.url.replace(/"/g, '"')}">
      </div>
      <div class="setting-field" style="margin-bottom: 0;">
        <input type="password" class="api-key" placeholder="API Authentication Key" value="${api.key.replace(/"/g, '"')}">
      </div>
    `;
    container.appendChild(block);
  });

  container.querySelectorAll('.custom-api-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index);
      const currentApis = getCustomApisFromDOM();
      currentApis.splice(idx, 1);
      renderCustomApis(currentApis);
    });
  });
}

function getCustomApisFromDOM() {
  const container = document.getElementById('customApiContainer');
  if (!container) return [];
  const apis = [];
  container.querySelectorAll('.api-block').forEach(block => {
    if (block.querySelector('.api-name')) {
      const name = block.querySelector('.api-name').value.trim();
      const url = block.querySelector('.api-url').value.trim();
      const key = block.querySelector('.api-key').value.trim();
      if (name || url || key) apis.push({ name, url, key });
    }
  });
  return apis;
}

function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification');
  notification.querySelector('.notification-message').textContent = message;
  notification.className = `notification show ${type}`;
  setTimeout(() => notification.classList.remove('show'), 3500);
}