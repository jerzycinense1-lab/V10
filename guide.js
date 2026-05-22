// V10/guide.js

document.addEventListener('DOMContentLoaded', () => {
  syncTheme();
  setupNavigation();
  
  document.getElementById('closeBtn').addEventListener('click', () => {
    window.close();
  });
});

function setupNavigation() {
  const navBtns = document.querySelectorAll('.guide-nav-btn');
  const panels = document.querySelectorAll('.guide-panel');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      navBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      
      // Add active to clicked
      btn.classList.add('active');
      const targetPanel = document.getElementById(btn.dataset.target);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
      
      // Scroll to top of content area
      document.querySelector('.guide-content').scrollTop = 0;
    });
  });
}

function syncTheme() {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.sync.get(['darkMode', 'themePrimary', 'themeAccent'], (res) => {
      // Apply dark mode
      if (res.darkMode) document.body.classList.add('dark-mode');
      
      // Apply custom primary color
      if (res.themePrimary) applyThemeColor(res.themePrimary);
    });

    // Listen for theme changes in real-time
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'sync') {
        if (changes.darkMode !== undefined) {
          if (changes.darkMode.newValue) document.body.classList.add('dark-mode');
          else document.body.classList.remove('dark-mode');
        }
        if (changes.themePrimary !== undefined && changes.themePrimary.newValue) {
          applyThemeColor(changes.themePrimary.newValue);
        }
      }
    });
  }
}

function applyThemeColor(color) {
  if (!color) return;
  
  let styleEl = document.getElementById('gdi-guide-theme-override');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'gdi-guide-theme-override';
    document.head.appendChild(styleEl);
  }
  
  // Helper to darken color for hover states
  const adjustColor = (hex, amount) => {
    hex = hex.replace('#', '');
    let r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
    let g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
    let b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
  };
  
  styleEl.textContent = `
    :root {
      --primary: ${color};
      --primary-dark: ${adjustColor(color, -20)};
      --primary-light: ${color}20;
      --primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${color} 100%);
    }
    body.dark-mode {
      --primary: ${adjustColor(color, 20)};
      --primary-dark: ${color};
      --primary-light: ${color}30;
      --primary-gradient: linear-gradient(135deg, #0F172A 0%, ${adjustColor(color, -10)} 100%);
    }
  `;
}