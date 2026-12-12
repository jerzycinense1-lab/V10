/**
 * SEO Tools Pro - Unified Utility Library v5.6 — Studio Tool Workspace
 * 🎨 Design System: Glassmorphism + Modern Minimal + Dark Mode
 * 🛡️ Security: Shadow DOM Isolation, XSS-safe DOM construction, CSP-friendly
 * ⚡ Performance: Virtual scrolling, Intersection Observer, event delegation
 */

(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' 
    ? module.exports = factory() 
    : typeof define === 'function' && define.amd 
      ? define(factory) 
      // THE FIX: We use Object.assign to forcibly inject the new methods into GDI 
      // even if an older version of utils.js is still trapped in the browser tab's memory!
      : (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.GDI = Object.assign(global.GDI || {}, factory()));
})(this, function() {
  'use strict';

  // ==================== DESIGN TOKENS ====================

  window.DESIGN_TOKENS = window.DESIGN_TOKENS || {
    colors: {
      primary: '#2563EB', primaryLight: '#3B82F6', primaryDark: '#1D4ED8',
      primaryGradient: 'linear-gradient(135deg, #1B2A4A 0%, #2563EB 100%)',
      success: '#10B981', successLight: '#D1FAE5', successGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      warning: '#F59E0B', warningLight: '#FEF3C7', warningGradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      error: '#EF4444', errorLight: '#FEE2E2', errorGradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      info: '#3B82F6', infoLight: '#DBEAFE', infoGradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      surface: '#FFFFFF', surfaceSecondary: '#F8FAFC', surfaceTertiary: '#F1F5F9',
      textPrimary: '#111827', textSecondary: '#475569', textMuted: '#64748B',
      border: '#E2E8F0', borderLight: '#F1F5F9', overlay: 'rgba(15, 23, 42, 0.65)',
      dark: {
        primary: '#3B82F6', primaryLight: '#60A5FA', primaryDark: '#2563EB',
        primaryGradient: 'linear-gradient(135deg, #0F172A 0%, #1D4ED8 100%)',
        surface: '#0F172A', surfaceSecondary: '#1E293B', surfaceTertiary: '#334155',
        textPrimary: '#F1F5F9', textSecondary: '#CBD5E1', textMuted: '#94A3B8',
        border: '#334155', borderLight: '#1E293B', overlay: 'rgba(0, 0, 0, 0.75)',
        successLight: '#064E3B', warningLight: '#78350F', errorLight: '#7F1D1D', infoLight: '#1E3A8A',
      }
    },
    shadows: {
      xs: '0 1px 2px rgba(0, 0, 0, 0.04)',
      sm: '0 1px 3px rgba(0, 0, 0, 0.06)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.07)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.08)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      glow: (color = '#2563EB') => `0 0 20px ${color}20`,
      dark: {
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
      }
    },
    radii: { sm: '5px', md: '7px', lg: '9px', xl: '12px', '2xl': '14px', full: '9999px' },
    typography: {
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      fontMono: "'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', monospace",
      sizes: { xs: '11px', sm: '12px', base: '13px', md: '14px', lg: '16px', xl: '18px', '2xl': '20px', '3xl': '24px', hero: '32px' },
      weights: { normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
    },
    transitions: {
      fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
      base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
      slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
      spring: '400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
    breakpoints: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' }
  };

  // ==================== THEME ENGINE ====================

  const ThemeEngine = {
    _current: document.getElementById('gdi-seo-tools-host')?.getAttribute('data-gdi-theme') === 'dark' ? 'dark' : 'light',
    _listeners: new Set(),
    
    init() {
      let saved = null; try { saved = localStorage.getItem('gdi-theme'); } catch (_) {}
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.set(saved || (prefersDark ? 'dark' : 'light'), false);
      
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        let saved = null; try { saved = localStorage.getItem('gdi-theme'); } catch (_) {}
        if (!saved && !(typeof chrome!=='undefined' && chrome.storage?.sync)) this.set(e.matches ? 'dark' : 'light', false);
      });
    },
    
    set(mode, persist = true) {
      this._current = mode;
      const root = window.ShadowEngine ? window.ShadowEngine.root : null;
      if (root && root.host) {
        root.host.setAttribute('data-gdi-theme', mode);
      } else {
        document.documentElement.setAttribute('data-gdi-theme', mode);
      }
      if (persist) { try { localStorage.setItem('gdi-theme', mode); } catch (_) {} }
      this._listeners.forEach(cb => cb(mode));
    },
    
    toggle() { this.set(this._current === 'light' ? 'dark' : 'light'); },
    get() { return this._current; },
    isDark() { return this._current === 'dark'; },
    onChange(cb) { this._listeners.add(cb); return () => this._listeners.delete(cb); },
    
    applyCustomColors(primary, accent) {
      if (primary) {
        DESIGN_TOKENS.colors.primary = primary;
        DESIGN_TOKENS.colors.primaryGradient = `linear-gradient(135deg, #1B2A4A 0%, ${primary} 100%)`;
        if (DESIGN_TOKENS.colors.dark) {
          DESIGN_TOKENS.colors.dark.primary = primary;
          DESIGN_TOKENS.colors.dark.primaryGradient = `linear-gradient(135deg, #0F172A 0%, ${primary} 100%)`;
        }
      }
      if (accent) {
        DESIGN_TOKENS.colors.accent = accent;
        if (DESIGN_TOKENS.colors.dark) DESIGN_TOKENS.colors.dark.accent = accent;
      }
      
      let override = ShadowEngine.root.querySelector('#gdi-custom-theme');
      if (!override) {
        override = document.createElement('style');
        override.id = 'gdi-custom-theme';
        ShadowEngine.root.appendChild(override);
      }
      const rgb=(primary||'#2563EB').match(/[0-9a-f]{2}/gi);
      const lum=rgb?.length===3?rgb.map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0):0;
      const primaryInk=lum>.179?'#000000':'#FFFFFF';
      override.textContent = `
        :host {
          --gdi-primary: ${primary || '#2563EB'} !important;
          --gdi-primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${primary || '#2563EB'} 100%) !important;
          --gdi-accent: ${accent || '#F59E0B'} !important;
          --gdi-primary-ink: ${primaryInk};
        }
        :host([data-gdi-theme="dark"]) {
          --gdi-primary: ${primary || '#3B82F6'} !important;
          --gdi-primary-gradient: linear-gradient(135deg, #0F172A 0%, ${primary || '#3B82F6'} 100%) !important;
        }
      `;
    },
    
    token(path) {
      const keys = path.split('.');
      let value = DESIGN_TOKENS;
      for (const key of keys) {
        value = value?.[key];
        if (value === undefined) break;
      }
      if (this.isDark() && path.startsWith('colors.')) {
        const darkValue = keys.reduce((obj, key) => obj?.dark?.[key] ?? obj?.[key], DESIGN_TOKENS);
        if (darkValue && typeof darkValue !== 'object') return darkValue;
      }
      return value;
    }
  };

  // ==================== SHADOW DOM ENGINE ====================

  window.ShadowEngine = window.ShadowEngine || {
    _root: null,
    get root() {
      if (this._root) return this._root;
      
      let host = document.getElementById('gdi-seo-tools-host');
      if (!host) {
        host = document.createElement('div');
        host.id = 'gdi-seo-tools-host';
        host.style.cssText = 'position: fixed; z-index: 2147483647; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none;';
        document.documentElement.appendChild(host);
      }
      
      if (!host.shadowRoot) {
        this._root = host.attachShadow({ mode: 'open' });
      } else {
        this._root = host.shadowRoot;
      }
      
      return this._root;
    }
  };

  // ==================== CSS INJECTION ====================

  (function injectDesignSystem() {
    if (ShadowEngine.root.getElementById('gdi-design-system')) return;
    
    const style = document.createElement('style');
    style.id = 'gdi-design-system';
    style.textContent = `
      /* CSS Resets for Shadow DOM */
      :host {
        all: initial;
        pointer-events: none;
        font-family: ${DESIGN_TOKENS.typography.fontFamily} !important;
        font-size: 13px !important;
        line-height: 1.5 !important;
        text-align: left !important;
        color: var(--gdi-text-primary) !important;
        text-transform: none !important;
        letter-spacing: normal !important;
        font-weight: 400 !important;
      }
      *, *::before, *::after {
        box-sizing: border-box;
      }
      input, textarea, select, button {
        font-family: inherit;
        color: inherit;
        margin: 0;
      }
      h1, h2, h3, h4, h5, h6, p, ul, ol, li, figure {
        margin: 0;
        padding: 0;
      }
      ul, ol {
        list-style: none;
      }
      a {
        text-decoration: none;
      }
      table {
        border-collapse: collapse;
        border-spacing: 0;
      }
      .gdi-modal-overlay, [data-notif-id], .gdi-pointer-auto { pointer-events: auto; }
      
      :host {
        --gdi-primary: ${DESIGN_TOKENS.colors.primary};
        --gdi-primary-light: ${DESIGN_TOKENS.colors.primaryLight};
        --gdi-primary-dark: ${DESIGN_TOKENS.colors.primaryDark};
        --gdi-primary-gradient: ${DESIGN_TOKENS.colors.primaryGradient};
        --gdi-success: ${DESIGN_TOKENS.colors.success};
        --gdi-success-light: ${DESIGN_TOKENS.colors.successLight};
        --gdi-success-gradient: ${DESIGN_TOKENS.colors.successGradient};
        --gdi-warning: ${DESIGN_TOKENS.colors.warning};
        --gdi-warning-light: ${DESIGN_TOKENS.colors.warningLight};
        --gdi-warning-gradient: ${DESIGN_TOKENS.colors.warningGradient};
        --gdi-error: ${DESIGN_TOKENS.colors.error};
        --gdi-error-light: ${DESIGN_TOKENS.colors.errorLight};
        --gdi-error-gradient: ${DESIGN_TOKENS.colors.errorGradient};
        --gdi-info: ${DESIGN_TOKENS.colors.info};
        --gdi-info-light: ${DESIGN_TOKENS.colors.infoLight};
        --gdi-info-gradient: ${DESIGN_TOKENS.colors.infoGradient};
        --gdi-surface: ${DESIGN_TOKENS.colors.surface};
        --gdi-surface-secondary: ${DESIGN_TOKENS.colors.surfaceSecondary};
        --gdi-surface-tertiary: ${DESIGN_TOKENS.colors.surfaceTertiary};
        --gdi-text-primary: ${DESIGN_TOKENS.colors.textPrimary};
        --gdi-text-secondary: ${DESIGN_TOKENS.colors.textSecondary};
        --gdi-text-muted: ${DESIGN_TOKENS.colors.textMuted};
        --gdi-border: ${DESIGN_TOKENS.colors.border};
        --gdi-border-light: ${DESIGN_TOKENS.colors.borderLight};
        --gdi-overlay: ${DESIGN_TOKENS.colors.overlay};
        --gdi-background: ${DESIGN_TOKENS.colors.surface};
      }
      
      :host([data-gdi-theme="dark"]) {
        --gdi-primary: ${DESIGN_TOKENS.colors.dark.primary};
        --gdi-primary-light: ${DESIGN_TOKENS.colors.dark.primaryLight};
        --gdi-primary-dark: ${DESIGN_TOKENS.colors.dark.primaryDark};
        --gdi-primary-gradient: ${DESIGN_TOKENS.colors.dark.primaryGradient};
        --gdi-success-light: ${DESIGN_TOKENS.colors.dark.successLight};
        --gdi-warning-light: ${DESIGN_TOKENS.colors.dark.warningLight};
        --gdi-error-light: ${DESIGN_TOKENS.colors.dark.errorLight};
        --gdi-info-light: ${DESIGN_TOKENS.colors.dark.infoLight};
        --gdi-surface: ${DESIGN_TOKENS.colors.dark.surface};
        --gdi-surface-secondary: ${DESIGN_TOKENS.colors.dark.surfaceSecondary};
        --gdi-surface-tertiary: ${DESIGN_TOKENS.colors.dark.surfaceTertiary};
        --gdi-text-primary: ${DESIGN_TOKENS.colors.dark.textPrimary};
        --gdi-text-secondary: ${DESIGN_TOKENS.colors.dark.textSecondary};
        --gdi-text-muted: ${DESIGN_TOKENS.colors.dark.textMuted};
        --gdi-border: ${DESIGN_TOKENS.colors.dark.border};
        --gdi-border-light: ${DESIGN_TOKENS.colors.dark.borderLight};
        --gdi-overlay: ${DESIGN_TOKENS.colors.dark.overlay};
        --gdi-background: ${DESIGN_TOKENS.colors.dark.surface};
      }
      
      /* --- Animations --- */
      @keyframes gdi-fade-in-up { from { opacity: 0; transform: translateY(12px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
      @keyframes gdi-fade-in { from { opacity: 0; } to { opacity: 1; } }
      @keyframes gdi-slide-in-right { from { opacity: 0; transform: translateX(100px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes gdi-slide-out-right { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(100px); } }
      @keyframes gdi-scale-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
      @keyframes gdi-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      @keyframes gdi-shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      @keyframes gdi-ripple { to { transform: scale(4); opacity: 0; } }
      @keyframes gdi-spin { to { transform: rotate(360deg); } }
      
      /* --- Scrollbar --- */
      .gdi-scrollbar::-webkit-scrollbar { width: 5px; height: 5px; }
      .gdi-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .gdi-scrollbar::-webkit-scrollbar-thumb { background: var(--gdi-border); border-radius: ${DESIGN_TOKENS.radii.full}; }
      .gdi-scrollbar::-webkit-scrollbar-thumb:hover { background: var(--gdi-primary); }
      
      /* --- Focus Styles --- */
      .gdi-focus-ring:focus-visible { outline: 2px solid var(--gdi-primary); outline-offset: 2px; border-radius: 2px; }
      
      /* --- Selection --- */
      .gdi-selection ::selection { background: color-mix(in srgb, var(--gdi-primary) 40%, transparent); color: var(--gdi-text-primary); }
      
      /* --- Glass Effect --- */
      .gdi-glass { background: var(--gdi-surface); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid var(--gdi-border); }
      :host([data-gdi-theme="dark"]) .gdi-glass { background: var(--gdi-surface); border: 1px solid var(--gdi-border); }
      
      /* --- Reduced Motion --- */
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
      }
      
      /* --- Screen Reader Only --- */
      .gdi-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0; }
    `;
    
    ShadowEngine.root.appendChild(style);
    ThemeEngine.init();
  })();

  // Shared workspace styles are scoped to extension-owned dialogs, not the website.
  (function injectWorkspaceStyles() {
    let style = ShadowEngine.root.getElementById('gdi-workspace-ui');
    if (!style) { style = document.createElement('style'); style.id = 'gdi-workspace-ui'; ShadowEngine.root.appendChild(style); }
    style.textContent = `
      :host { --gdi-primary-light: color-mix(in srgb, var(--gdi-primary) 11%, var(--gdi-surface)); }
      :host([data-gdi-theme="dark"]) { --gdi-primary-light: color-mix(in srgb, var(--gdi-primary) 18%, var(--gdi-surface)); color-scheme: dark; }
      .gdi-workspace-modal { color:var(--gdi-text-primary); min-width:0; font-size:14px; line-height:1.55; --gdi-tool-tone:var(--gdi-primary); }
      .gdi-workspace-modal[data-tool-kind="outreach"] { --gdi-tool-tone:#0d9488; }
      .gdi-workspace-modal[data-tool-kind="media"] { --gdi-tool-tone:#8b5cf6; }
      .gdi-workspace-modal[data-tool-kind="content"] { --gdi-tool-tone:#d97706; }
      .gdi-workspace-modal[data-tool-kind="utility"] { --gdi-tool-tone:#0891b2; }
      .gdi-workspace-modal[data-tool-kind="report"] { --gdi-tool-tone:#4f46e5; }
      .gdi-workspace-header { min-width:0; gap:16px; position:relative; isolation:isolate;
        background:linear-gradient(115deg,#101c36 0%, color-mix(in srgb,#101c36 70%,var(--gdi-primary)) 72%,color-mix(in srgb,#101c36 55%,var(--gdi-tool-tone)) 100%) !important; color:#fff;
        border-bottom:3px solid var(--gdi-accent,#f59e0b) !important; }
      .gdi-workspace-header::after { content:''; position:absolute; z-index:-1; inset:0; pointer-events:none; background:radial-gradient(ellipse at 88% 0%,#ffffff12,transparent 60%); }
      .gdi-workspace-header h2 { overflow-wrap:anywhere; color:#fff !important; font-size:20px !important; font-weight:750 !important; letter-spacing:-.025em; }
      .gdi-workspace-kicker { color:#d8e6ff !important; font-weight:650; font-size:11px !important; letter-spacing:.055em; }
      .gdi-workspace-icon { background:linear-gradient(145deg,color-mix(in srgb,var(--gdi-tool-tone) 65%,#17223b),color-mix(in srgb,var(--gdi-tool-tone) 80%,#17223b)) !important; color:#fff !important; box-shadow:0 4px 12px #0003,inset 0 0 0 1px #ffffff38; }
      .gdi-workspace-close { background:#ffffff12 !important; border-color:#ffffff30 !important; color:#fff !important; }
      .gdi-workspace-close:hover { background:#ffffff30 !important; }
      .gdi-workspace-header :where(button):focus-visible { outline-color:#fff !important; }
      .gdi-workspace-body { min-height:0; min-width:0; }
      .gdi-workspace-scroll { min-height:0; min-width:0; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--gdi-border) transparent; }
      .gdi-workspace-modal :where(button,a,input,textarea,select,[tabindex]):focus-visible { outline:2px solid var(--gdi-primary) !important; outline-offset:2px; }
      .gdi-workspace-header .gdi-workspace-close:focus-visible { outline-color:#fff !important; }
      .gdi-workspace-modal :where(input[type=checkbox],input[type=radio],input[type=range]) { accent-color:var(--gdi-primary); }
      .gdi-workspace-modal :where(button):disabled { cursor:not-allowed !important; opacity:.55; }
      .gdi-workspace-modal :where(input,textarea)::placeholder { color:var(--gdi-text-muted); }
      .gdi-workspace-modal :where(input:not([type]),input[type=text],input[type=email],input[type=url],input[type=number],input[type=search],input[type=password],input[type=tel],textarea,select) { font-size:max(12px,1em); }
      .gdi-workspace-modal .gdi-ui-field { min-width:0; }
      .gdi-workspace-modal .gdi-ui-field > label { font-size:13px !important; font-weight:650 !important; }
      .gdi-workspace-modal .gdi-ui-control { min-width:0; max-width:100%; border-radius:10px !important; }
      .gdi-workspace-modal .gdi-ui-control:focus-visible { box-shadow:none !important; outline-offset:1px; }
      .gdi-workspace-modal .gdi-ui-button { max-width:100%; line-height:1.4; border-radius:9px !important; }
      .gdi-workspace-modal .gdi-ui-button[data-variant="primary"] { box-shadow:0 3px 9px color-mix(in srgb,var(--gdi-primary) 22%,transparent); }
      .gdi-workspace-modal .gdi-ui-button[data-variant="secondary"]:hover:not(:disabled) { border-color:var(--gdi-primary) !important; }
      .gdi-workspace-modal .gdi-tool-intro { flex-shrink:0; background:linear-gradient(110deg,color-mix(in srgb,var(--gdi-tool-tone) 9%,var(--gdi-surface)),var(--gdi-surface-secondary)) !important; border-inline-start:3px solid var(--gdi-tool-tone) !important; }
      .gdi-workspace-modal .gdi-tool-intro[data-gdi-redundant-title] > h3 { display:none; }
      .gdi-workspace-modal .gdi-ui-section { box-shadow:0 3px 12px #0f172a08; }
      .gdi-workspace-modal .gdi-section-title { border-bottom:1px solid var(--gdi-border); padding-bottom:10px; }
      .gdi-workspace-modal .gdi-section-mark { width:4px; height:18px; border-radius:4px; flex:none; background:var(--gdi-tool-tone); }
      .gdi-workspace-modal .gdi-ui-stat { min-width:0; overflow-wrap:anywhere; background:linear-gradient(135deg,color-mix(in srgb,var(--gdi-stat-tone,var(--gdi-primary)) 9%,var(--gdi-surface)),var(--gdi-surface) 75%) !important; border-top:3px solid var(--gdi-stat-tone,var(--gdi-primary)) !important; }
      .gdi-workspace-modal .gdi-stat-icon { display:inline-grid; place-items:center; flex:none; width:28px; height:28px; background:color-mix(in srgb,var(--gdi-stat-tone,var(--gdi-primary)) 14%,var(--gdi-surface)); border-radius:8px; font-size:14px; }
      .gdi-workspace-modal .gdi-stat-value { font-variant-numeric:tabular-nums; letter-spacing:-.025em; }
      .gdi-workspace-modal .gdi-ui-data-table { font-variant-numeric:tabular-nums; border-radius:10px !important; }
      .gdi-workspace-modal .gdi-ui-data-table thead tr { background:color-mix(in srgb,var(--gdi-primary) 8%,var(--gdi-surface-secondary)) !important; }
      .gdi-workspace-modal .gdi-ui-data-table tbody tr:nth-child(even) { background:color-mix(in srgb,var(--gdi-surface-secondary) 65%,var(--gdi-surface)) !important; }
      .gdi-workspace-modal .gdi-ui-data-table tbody tr:hover { background:color-mix(in srgb,var(--gdi-primary) 9%,var(--gdi-surface)) !important; }
      .gdi-workspace-modal .gdi-upload-zone { border-color:color-mix(in srgb,var(--gdi-tool-tone) 55%,var(--gdi-border)) !important; background:radial-gradient(ellipse at 50% 15%,color-mix(in srgb,var(--gdi-tool-tone) 12%,var(--gdi-surface)),var(--gdi-surface-secondary) 78%) !important; border-radius:14px !important; }
      .gdi-workspace-modal .gdi-upload-zone:hover { border-color:var(--gdi-tool-tone) !important; }
      .gdi-workspace-modal .gdi-upload-zone:focus-visible { outline:2px solid var(--gdi-primary); outline-offset:3px; }
      @media(max-width:600px) {
        .gdi-modal-overlay.gdi-workspace-overlay { padding:8px !important; }
        .gdi-workspace-modal { max-width:100% !important; border-radius:10px !important; }
        .gdi-workspace-header { padding:12px 14px !important; }
        .gdi-workspace-header h2 { font-size:17px !important; }
        .gdi-workspace-icon { width:38px !important; height:38px !important; }
        .gdi-workspace-scroll { padding:12px !important; }
        .gdi-workspace-modal .gdi-ui-section { padding:12px !important; }
        .gdi-workspace-modal .gdi-ui-workspace-content { overflow:auto !important; }
        .gdi-workspace-modal .gdi-ui-button { min-height:36px; }
      }
      @media(prefers-reduced-motion:reduce) { .gdi-workspace-modal,.gdi-workspace-overlay { transition:none !important; } }
    `;
  })();

  // ==================== UTILITY FUNCTIONS ====================

  function createElement(tag, options = {}) {
    const { attrs = {}, styles = {}, children = [], text = '', html = '', dataset = {} } = options;
    const el = document.createElement(tag);
    
    Object.entries(attrs).forEach(([key, value]) => {
      if (key === 'className') { el.className = value; }
      else if (key.startsWith('data-')) { el.setAttribute(key, value); }
      else if (key === 'ariaLabel') { el.setAttribute('aria-label', value); }
      else if (key in el) { try { el[key] = value; } catch { el.setAttribute(key, value); } }
      else { el.setAttribute(key, value); }
    });
    
    Object.entries(dataset).forEach(([key, value]) => { el.dataset[key] = value; });
    Object.assign(el.style, styles);
    if (html) { el.innerHTML = html; } else if (text) { el.textContent = text; }
    
    if (children.length > 0) {
      const fragment = document.createDocumentFragment();
      children.forEach(child => { if (child instanceof Node) fragment.appendChild(child); });
      if (fragment.childNodes.length) el.appendChild(fragment);
    }
    
    return el;
  }

  function $(selector, scope = document) { return scope.querySelector(selector); }
  function $$(selector, scope = document) { return Array.from(scope.querySelectorAll(selector)); }
  
  function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  
  function cleanText(text) { return (text || '').replace(/\s+/g, ' ').trim(); }
  
  function debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }
  
  function throttle(fn, limit = 100) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) { fn.apply(this, args); inThrottle = true; setTimeout(() => inThrottle = false, limit); }
    };
  }
  
  function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }
  
  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16).substring(0, 8);
  }
  
  function generateId(prefix = 'gdi') {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}-${Date.now().toString(36)}`;
  }

  // ==================== INTERSECTION OBSERVER UTILS ====================

  const IORegistry = {
    observers: new Map(),
    
    observe(el, callback, options = {}) {
      if (!el) return;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            callback(entry.target);
            if (options.once) observer.unobserve(entry.target);
          }
        });
      }, { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px' });
      
      observer.observe(el);
      this.observers.set(el, observer);
      return () => this.unobserve(el);
    },
    
    unobserve(el) {
      const observer = this.observers.get(el);
      if (observer) { observer.disconnect(); this.observers.delete(el); }
    }
  };

  // ==================== CLIPBOARD SYSTEM ====================

  async function copyToClipboard(text) {
    if (typeof text !== 'string' || !text) return false;
    
    if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(text); return true; } catch (err) { /* fallback */ }
    }
    
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;z-index:-1;';
      textarea.setAttribute('readonly', '');
      textarea.setAttribute('aria-hidden', 'true');
      document.body.appendChild(textarea);
      
      const range = document.createRange();
      range.selectNode(textarea);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      
      const success = document.execCommand('copy');
      selection.removeAllRanges();
      document.body.removeChild(textarea);
      return success;
    } catch (err) { return false; }
  }

  // ==================== NOTIFICATION SYSTEM ====================

  const notificationState = { 
    queue: [], dismissers:new WeakMap(), 
    maxVisible: 3, 
    idCounter: 0,
    positions: {
      'top-right': { top: '24px', right: '24px', bottom: 'auto', left: 'auto' },
      'top-left': { top: '24px', left: '24px', bottom: 'auto', right: 'auto' },
      'top-center': { top: '24px', left: '50%', transform: 'translateX(-50%)', bottom: 'auto', right: 'auto' },
      'bottom-right': { bottom: '24px', right: '24px', top: 'auto', left: 'auto' },
      'bottom-left': { bottom: '24px', left: '24px', top: 'auto', right: 'auto' },
      'bottom-center': { bottom: '24px', left: '50%', transform: 'translateX(-50%)', top: 'auto', right: 'auto' },
    }
  };

  const workspaceDefaults={notifDuration:3500,notificationPosition:'bottom-right',uiFont:'sans',uiDensity:'comfortable',uiBlur:12,uiOpacity:100,uiAnimations:'standard',darkMode:false,themePrimary:'#2563EB',themeAccent:'#F59E0B'};
  let workspacePreferences = {...workspaceDefaults};
  function applyWorkspacePreferences(prefs) {
    for(const k of Object.keys(workspaceDefaults))if(Object.hasOwn(prefs,k))workspacePreferences[k]=prefs[k]??workspaceDefaults[k];
    const p=workspacePreferences;
    if(['darkMode','themePrimary','themeAccent'].some(k=>Object.hasOwn(prefs,k))){
      ThemeEngine.set(p.darkMode?'dark':'light',false);
      const hex=(v,d)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:d;
      ThemeEngine.applyCustomColors(hex(p.themePrimary,workspaceDefaults.themePrimary),hex(p.themeAccent,workspaceDefaults.themeAccent));
    }
    const fonts={sans:'system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif',mono:'ui-monospace,monospace',serif:'Georgia,serif',rounded:'ui-rounded,system-ui,sans-serif'};
    const density=['compact','comfortable','spacious'].includes(p.uiDensity)?p.uiDensity:'comfortable';
    const blur=Math.max(0,Math.min(24,Number.isFinite(Number(p.uiBlur))?Number(p.uiBlur):12));
    const opacity=Math.max(30,Math.min(100,Number(p.uiOpacity)||100));
    const root=ShadowEngine.root;
    let style=root.getElementById('gdi-workspace-preferences');
    if(!style){style=document.createElement('style');style.id='gdi-workspace-preferences';root.append(style);}
    style.textContent=`.gdi-workspace-modal,.gdi-workspace-modal :where(button,input,select,textarea) {font-family:${fonts[p.uiFont]||fonts.sans} !important;}
      .gdi-workspace-overlay{backdrop-filter:blur(${blur}px) !important;}
      .gdi-workspace-modal,.gdi-workspace-body{background:color-mix(in srgb,var(--gdi-surface) ${opacity}%,transparent) !important;}
      ${density==='compact'?'.gdi-workspace-scroll:not(:has(.gdi-ui-workspace-content)){padding:12px !important;}.gdi-ui-field{margin-bottom:10px !important;}':density==='spacious'?'.gdi-workspace-scroll:not(:has(.gdi-ui-workspace-content)){padding:26px !important;}.gdi-ui-field{margin-bottom:20px !important;}':''}
      ${p.uiAnimations==='none'?'.gdi-workspace-overlay,.gdi-workspace-modal,.gdi-workspace-modal *{animation-duration:0.01ms !important;transition-duration:0.01ms !important;}':p.uiAnimations==='fast'?'.gdi-workspace-overlay,.gdi-workspace-modal{transition-duration:90ms !important;}':''}`;
  }
  try {
    if(typeof chrome!=='undefined'&&chrome.storage?.sync){
      const keys=Object.keys(workspaceDefaults), seen=new Set();
      chrome.storage.onChanged.addListener((changes,area)=>{if(area==='sync'&&keys.some(k=>changes[k])){const next={};for(const k of keys)if(changes[k]){seen.add(k);next[k]=changes[k].newValue;}applyWorkspacePreferences(next);}});
      chrome.storage.sync.get(workspaceDefaults,p=>{if(!chrome.runtime.lastError)applyWorkspacePreferences(Object.fromEntries(keys.filter(k=>!seen.has(k)).map(k=>[k,p?.[k]??workspaceDefaults[k]])));});
    }
  }catch(_){}
  function showNotification(message, type = 'info', duration = Math.max(1000,Math.min(10000,Number(workspacePreferences.notifDuration)||3500)), options = {}) {
    if (!message) return null;
    
    const requestedPosition=options.position||workspacePreferences.notificationPosition;
    const position=Object.hasOwn(notificationState.positions,requestedPosition)?requestedPosition:'bottom-right';
    const posStyles = notificationState.positions[position] || notificationState.positions['bottom-right'];
    
    let container = ShadowEngine.root.querySelector(`[data-gdi-notif-container="${position}"]`);
    if (!container) {
      container = createElement('div', {
        attrs: { 'data-gdi-notif-container': position, 'aria-live': 'polite', 'aria-atomic': 'true' },
        styles: { position: 'fixed', zIndex: '2000000000', pointerEvents: 'none', ...posStyles }
      });
      ShadowEngine.root.appendChild(container);
    }
    
    if (notificationState.queue.length >= notificationState.maxVisible) {
      notificationState.dismissers.get(notificationState.queue[0])?.();
    }
    
    const id = ++notificationState.idCounter;
    
    const gradientMap = {
      success: '#047857',
      error: '#b91c1c',
      warning: '#92400e',
      info: '#1d4ed8'
    };
    const iconMap = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    
    const notif = createElement('div', {
      attrs: { role: 'status', 'data-notif-id': id, tabindex: '-1' },
      styles: {
        marginTop: position.startsWith('bottom') ? '0' : '8px',
        marginBottom: position.startsWith('top') ? '0' : '8px',
        padding: '14px 20px', borderRadius: DESIGN_TOKENS.radii.lg,
        fontFamily: DESIGN_TOKENS.typography.fontFamily,
        fontSize: DESIGN_TOKENS.typography.sizes.md,
        fontWeight: DESIGN_TOKENS.typography.weights.semibold,
        color: '#FFFFFF', background: gradientMap[type] || gradientMap.info,
        boxShadow: ThemeEngine.isDark() ? DESIGN_TOKENS.shadows.dark.xl : DESIGN_TOKENS.shadows.xl,
        display: 'flex', alignItems: 'center', gap: '10px',
        minWidth: '200px', maxWidth: 'min(400px, calc(100vw - 48px))', cursor: 'pointer',
        opacity: '0', transform: position.includes('right') ? 'translateX(100px)' : position.includes('left') ? 'translateX(-100px)' : 'translateY(20px)',
        transition: DESIGN_TOKENS.transitions.spring, pointerEvents: 'auto',
        border: '1px solid rgba(255, 255, 255, 0.2)', position: 'relative', overflow: 'hidden'
      },
    });
    
    const icon = createElement('span', {
      styles: {
        width: '24px', height: '24px', borderRadius: DESIGN_TOKENS.radii.full,
        background: 'rgba(255, 255, 255, 0.2)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: '0'
      },
      text: iconMap[type] || iconMap.info
    });
    
    const msg = createElement('span', { styles: { lineHeight: '1.4', flex: '1' }, text: message });
    const progress = createElement('div', {
      styles: {
        position: 'absolute', bottom: '0', left: '0', height: '3px',
        background: 'rgba(255, 255, 255, 0.3)', width: '100%',
        borderRadius: `0 0 ${DESIGN_TOKENS.radii.lg} ${DESIGN_TOKENS.radii.lg}`,
        transition: `width ${duration}ms linear`
      }
    });
    
    const closeBtn = createElement('button', {
      attrs: { 'aria-label': 'Dismiss notification', type: 'button' },
      styles: {
        background: 'none', border: 'none', color: 'inherit', cursor: 'pointer',
        fontSize: '16px', padding: '0 4px', opacity: '0.7', lineHeight: '1'
      },
      text: '×'
    });
    closeBtn.addEventListener('click', (e) => { e.stopPropagation(); dismissNotification(notif); });
    
    notif.appendChild(icon); notif.appendChild(msg); notif.appendChild(closeBtn); notif.appendChild(progress);
    container.appendChild(notif);
    notificationState.queue.push(notif);
    
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if(dismissed) return;
        notif.style.opacity = '1';
        notif.style.transform = 'translateX(0) translateY(0)';
        progress.style.width = '0%';
      });
    });
    
    notif.addEventListener('click', () => dismissNotification(notif));
    let dismissed=false;
    const timer = setTimeout(() => dismissNotification(notif), duration);
    notificationState.dismissers.set(notif,()=>dismissNotification(notif));
    function dismissNotification(el) {
      if (dismissed || !el?.parentNode) return;
      dismissed=true; clearTimeout(timer);
      const idx=notificationState.queue.indexOf(el);
      if(idx>-1)notificationState.queue.splice(idx,1);
      notificationState.dismissers.delete(el);
      el.style.opacity = '0';
      el.style.transform = position.includes('right') ? 'translateX(100px)' : position.includes('left') ? 'translateX(-100px)' : 'translateY(-20px)';
      
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
        if (!container.childElementCount && container.parentNode) {
          container.parentNode.removeChild(container);
        }
      }, 300);
    }
    
    return { element: notif, dismiss: () => dismissNotification(notif) };
  }

  // ==================== MODAL SYSTEM ====================

  // One dialog stack, even when the extension re-injects utils.js.
  const modalState = window.__gdiWorkspaceModalState || (window.__gdiWorkspaceModalState = { instances:new Map(), idCounter:0 });
  function deepActiveElement() {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return el;
  }
  function topModal() {
    return Array.from(modalState.instances.values()).filter(x => x.overlay.isConnected && !x.closing).at(-1);
  }
  function syncModalStack() {
    const top = topModal();
    for (const instance of modalState.instances.values()) {
      const inactive = instance !== top;
      instance.overlay.inert = inactive;
      if (inactive) instance.overlay.setAttribute('aria-hidden','true');
      else instance.overlay.removeAttribute('aria-hidden');
    }
  }
  function toolVisual(title) {
    const t=String(title).toLowerCase();
    if(/image|webp|exif|crop|watermark|canvas|favicon|screenshot|photo|design|color picker/.test(t)) return ['media','Media studio','<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>'];
    if(/email|outreach|contact|guest post|prospect|negotiat|follow.up|payment|whatsapp|article request|cancellation/.test(t)) return ['outreach','Prospecting & outreach','<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'];
    if(/report|tracker|tracking|rank|monitor|dashboard/.test(t)) return ['report','Reports & tracking','<path d="M3 3v18h18M7 15l4-5 4 3 5-7"/><path d="M17 6h3v3"/>'];
    if(/keyword|audit|analy|extract|seo|serp|schema|heading|hreflang|robots|sitemap|index|redirect|link|meta|canonical/.test(t)) return ['analysis','SEO intelligence','<path d="M4 19V5m0 14h16M8 15v-4m4 4V7m4 8V9"/><circle cx="18" cy="5" r="2"/>'];
    if(/title|content|article|text|writing|grammar|ai |prompt/.test(t)) return ['content','Content studio','<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/>'];
    return ['utility','SEO utilities','<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'];
  }

  function createModal(title, content, options = {}) {
    const { onClose = null, closeOnOverlay = true, closeOnEscape = true,
      width = '600px', maxWidth = '96vw', showCloseButton = true, className = '', renderTo = null } = options;
    const id = ++modalState.idCounter;
    const [toolKind, toolLabel, toolIcon] = toolVisual(title);
    const previousFocus = deepActiveElement();
    const workspace = content instanceof HTMLElement && /^(?:[0-9.]+)(?:d?vh)$/.test(content.style.height);
    const maxHeight = options.maxHeight || (workspace ? '94dvh' : '90dvh');
    const overlay = createElement('div', {
      attrs: { className: `gdi-modal-overlay gdi-workspace-overlay ${className}` },
      styles: { position:'fixed', inset:'0', zIndex:String(99990+id), background:'var(--gdi-overlay)',
        backdropFilter:'blur(3px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'16px',
        opacity:'0', transition:'opacity 150ms ease', fontFamily:DESIGN_TOKENS.typography.fontFamily }
    });
    const modal = createElement('div', {
      attrs: { className:'gdi-workspace-modal', 'data-tool-kind':toolKind, role:'dialog', 'aria-modal':'true', 'aria-labelledby':`gdi-modal-title-${id}`, tabindex:'-1' },
      styles: { background:'var(--gdi-surface)', borderRadius:'14px', width, maxWidth, maxHeight:`min(${maxHeight}, calc(100dvh - 32px))`,
        display:'flex', flexDirection:'column', overflow:'hidden', boxShadow:'0 20px 65px rgba(0,0,0,.25)',
        border:'1px solid var(--gdi-border)', transform:'translateY(6px)', opacity:'0', transition:'opacity 150ms ease, transform 150ms ease' }
    });
    const header = createElement('div', {attrs:{className:'gdi-workspace-header'}, styles:{padding:'16px 20px', borderBottom:'1px solid var(--gdi-border)',
      display:'flex',justifyContent:'space-between',alignItems:'center',background:'var(--gdi-surface)',flexShrink:'0'}});
    const titleContainer=createElement('div',{styles:{display:'flex',alignItems:'center',gap:'11px',minWidth:'0',flex:'1'}});
    const iconBox=createElement('div',{attrs:{'aria-hidden':'true',className:'gdi-workspace-icon'},styles:{width:'46px',height:'46px',borderRadius:'12px',flexShrink:'0',
      background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',display:'grid',placeItems:'center',fontSize:'17px'},text:options.icon||''});
    if(!options.icon)iconBox.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${toolIcon}</svg>`;
    const titleText=createElement('div',{styles:{minWidth:'0'}});
    const titleH2=createElement('h2',{attrs:{id:`gdi-modal-title-${id}`},styles:{margin:'0',fontSize:'17px',fontWeight:'700',lineHeight:'1.35',color:'var(--gdi-text-primary)'},text:title});
    const subtitle=createElement('div',{attrs:{className:'gdi-workspace-kicker'},styles:{fontSize:'11px',marginTop:'3px'},text:options.subtitle||`SEO Tools Pro · ${toolLabel}`});
    titleText.append(titleH2,subtitle); titleContainer.append(iconBox,titleText); header.append(titleContainer);
    let closeBtn;
    if(showCloseButton){
      closeBtn=createElement('button',{attrs:{className:'gdi-workspace-close',ariaLabel:'Close tool',type:'button'},styles:{width:'38px',height:'38px',borderRadius:'8px',border:'1px solid var(--gdi-border)',background:'transparent',color:'var(--gdi-text-secondary)',fontSize:'22px',lineHeight:'1',cursor:'pointer',flexShrink:'0'},text:'×'});
      header.append(closeBtn);
    }
    const body=createElement('div',{attrs:{className:'gdi-workspace-body'},styles:{flex:'1',overflow:'hidden',display:'flex',flexDirection:'column',background:'var(--gdi-surface)'}});
    const contentWrapper=createElement('div',{attrs:{className:'gdi-workspace-scroll gdi-scrollbar'},styles:{flex:'1',overflow:'auto',padding:workspace?'12px':'20px'},children:[content]});
    // Large editors own their internal scroll regions. Give them the available body height, not another full viewport.
    if(workspace){
      modal.style.height=`min(${maxHeight}, calc(100dvh - 32px))`;
      contentWrapper.style.display='flex'; contentWrapper.style.flexDirection='column';
      content.classList.add('gdi-ui-workspace-content'); content.style.height='auto'; content.style.flex='1 1 auto'; content.style.minHeight='0';
      content.style.minWidth='0';
    }
    // Keep the original intro DOM and description (some tools update it), but suppress a repeated title.
    const intro=content?.querySelector?.('.gdi-tool-intro');
    const canonical=t=>String(t||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\bpro$/,'').trim();
    const sameTitleAliases = {'domain extractor':'external domain extractor','contact form filler':'smart outreach auto filler','link prospect finder':'advanced link prospect finder','link building checklist':'sop link building process','extraction results':'deep google extraction'};
    const introTitle=canonical(intro?.querySelector('h3')?.textContent);
    if(intro && (introTitle===canonical(title)||sameTitleAliases[canonical(title)]===introTitle)) {
      if(introTitle!==canonical(title))titleH2.textContent=intro.querySelector('h3').textContent.replace(/^[^\p{L}\p{N}]+/u,'').trim();
      intro.setAttribute('data-gdi-redundant-title','');
    }
    body.append(contentWrapper); modal.append(header,body); overlay.append(modal);
    (renderTo||ShadowEngine.root).append(overlay);
    const instance={overlay,modal,closing:false}; modalState.instances.set(id,instance); syncModalStack();
    function getFocusable(){return [...modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]')].filter(el=>!el.disabled&&el.tabIndex>=0&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'&&!el.closest('[inert],[hidden]'));}
    function handleKeydown(e){
      if(topModal()!==instance||e.defaultPrevented)return;
      if(closeOnEscape&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return;}
      if(e.key!=='Tab')return;
      const focusable=getFocusable(), current=deepActiveElement();
      if(!focusable.length){e.preventDefault();modal.focus();return;}
      if(!focusable.includes(current)||(e.shiftKey&&current===focusable[0])||(!e.shiftKey&&current===focusable.at(-1))){e.preventDefault();(e.shiftKey?focusable.at(-1):focusable[0]).focus();}
    }
    function handleOverlayClick(e){if(closeOnOverlay&&e.target===overlay&&topModal()===instance)close();}
    document.addEventListener('keydown',handleKeydown);overlay.addEventListener('click',handleOverlayClick);closeBtn?.addEventListener('click',close);
    requestAnimationFrame(()=>{if(instance.closing)return;overlay.style.opacity='1';modal.style.opacity='1';modal.style.transform='none';if(!modal.contains(deepActiveElement())) (closeBtn||modal).focus({preventScroll:true});});
    function close(){
      if(instance.closing||!modalState.instances.has(id))return;
      const wasTop=topModal()===instance;instance.closing=true;
      document.removeEventListener('keydown',handleKeydown);overlay.removeEventListener('click',handleOverlayClick);
      overlay.remove();modalState.instances.delete(id);syncModalStack();
      if(wasTop){if(previousFocus?.isConnected&&!previousFocus.closest?.('[inert]'))previousFocus.focus({preventScroll:true});else topModal()?.modal.focus({preventScroll:true});}
      if(typeof onClose==='function')onClose();
    }
    return {overlay,modal,body:contentWrapper,close,id};
  }

  // ==================== FORM ELEMENTS ====================

  function createInputField(config = {}) {
    const { label, id = generateId('input'), placeholder = '', required = false, type = 'text', defaultValue = '', min, max, pattern, validationMessage, autocomplete = 'off' } = config;
    
    const wrapper = createElement('div', { styles: { marginBottom: '16px' }, attrs: { className: 'gdi-form-field gdi-ui-field' } });
    const labelEl = createElement('label', {
      attrs: { for: id },
      styles: {
        display: 'block', fontWeight: DESIGN_TOKENS.typography.weights.semibold,
        marginBottom: '6px', color: 'var(--gdi-text-primary)',
        fontSize: DESIGN_TOKENS.typography.sizes.base
      },
      text: label + (required ? ' *' : '')
    });
    
    const inputContainer = createElement('div', { styles: { position: 'relative' } });
    const input = createElement('input', {
      attrs: { className:'gdi-ui-control', type, id, name: id, placeholder, value: defaultValue, autocomplete },
      styles: {
        width: '100%', padding: '10px 12px',
        border: '1px solid var(--gdi-border)',
        borderRadius: DESIGN_TOKENS.radii.lg,
        fontSize: DESIGN_TOKENS.typography.sizes.md,
        fontFamily: DESIGN_TOKENS.typography.fontFamily,
        outline: 'none', transition: `all ${DESIGN_TOKENS.transitions.fast}`,
        boxSizing: 'border-box', color: 'var(--gdi-text-primary)',
        background: 'var(--gdi-surface)'
      },
    });
    
    if (required) input.required = true;
    if (min !== undefined) input.min = min;
    if (max !== undefined) input.max = max;
    if (pattern) input.pattern = pattern;
    
    const errorMsg = createElement('div', {
      styles: {
        color: 'var(--gdi-error)', fontSize: DESIGN_TOKENS.typography.sizes.sm,
        marginTop: '4px', display: 'none', fontWeight: DESIGN_TOKENS.typography.weights.medium
      }
    });
    
    function validate() {
      if (!input.validity.valid) {
        input.style.borderColor = 'var(--gdi-error)';
        errorMsg.textContent = validationMessage || input.validationMessage || 'Please check this field';
        errorMsg.style.display = 'block';
        return false;
      } else {
        input.style.borderColor = 'var(--gdi-border)';
        errorMsg.style.display = 'none';
        return true;
      }
    }
    
    input.addEventListener('focus', () => {
      input.style.borderColor = 'var(--gdi-primary)';
      input.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--gdi-primary) 15%, transparent)`;
      input.style.background = 'var(--gdi-surface-secondary)';
    });
    
    input.addEventListener('blur', () => {
      input.style.background = 'var(--gdi-surface)';
      input.style.boxShadow = 'none';
      if (required || pattern) validate();
      else if (!input.value.trim() && required) {
        input.style.borderColor = 'var(--gdi-error)';
      } else {
        input.style.borderColor = 'var(--gdi-border)';
      }
    });
    
    if (required || pattern) {
      input.addEventListener('input', debounce(validate, 300));
    }
    
    inputContainer.appendChild(input);
    wrapper.appendChild(labelEl);
    wrapper.appendChild(inputContainer);
    wrapper.appendChild(errorMsg);
    
    return { wrapper, input, validate, id };
  }

  function createTextarea(config = {}) {
    const { label, id = generateId('textarea'), placeholder = '', required = false, defaultValue = '', rows = 4, maxLength } = config;
    
    const wrapper = createElement('div', { styles: { marginBottom: '16px' }, attrs: { className: 'gdi-form-field gdi-ui-field' } });
    const labelEl = createElement('label', {
      attrs: { for: id },
      styles: {
        display: 'block', fontWeight: DESIGN_TOKENS.typography.weights.semibold,
        marginBottom: '6px', color: 'var(--gdi-text-primary)',
        fontSize: DESIGN_TOKENS.typography.sizes.base
      },
      text: label + (required ? ' *' : '')
    });
    
    const textarea = createElement('textarea', {
      attrs: { className:'gdi-ui-control', id, name: id, placeholder, rows: rows.toString(), maxlength: maxLength },
      styles: {
        width: '100%', padding: '10px 12px',
        border: '1px solid var(--gdi-border)',
        borderRadius: DESIGN_TOKENS.radii.lg,
        fontSize: DESIGN_TOKENS.typography.sizes.md,
        fontFamily: DESIGN_TOKENS.typography.fontFamily,
        outline: 'none', transition: `all ${DESIGN_TOKENS.transitions.fast}`,
        boxSizing: 'border-box', resize: 'vertical', minHeight: '60px',
        color: 'var(--gdi-text-primary)',
        background: 'var(--gdi-surface)'
      },
      text: defaultValue,
    });
    
    if (required) textarea.required = true;
    
    const charCount = createElement('div', {
      styles: {
        textAlign: 'right', fontSize: DESIGN_TOKENS.typography.sizes.xs,
        color: 'var(--gdi-text-muted)', marginTop: '4px'
      }
    });
    
    function updateCharCount() {
      if (maxLength) {
        charCount.textContent = `${textarea.value.length}/${maxLength}`;
        charCount.style.color = textarea.value.length > maxLength * 0.9 
          ? 'var(--gdi-warning)' 
          : 'var(--gdi-text-muted)';
      }
    }
    
    textarea.addEventListener('focus', () => {
      textarea.style.borderColor = 'var(--gdi-primary)';
      textarea.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--gdi-primary) 15%, transparent)`;
    });
    
    textarea.addEventListener('blur', () => {
      textarea.style.boxShadow = 'none';
      if (required && !textarea.value.trim()) {
        textarea.style.borderColor = 'var(--gdi-error)';
      } else {
        textarea.style.borderColor = 'var(--gdi-border)';
      }
    });
    
    if (maxLength) {
      textarea.addEventListener('input', updateCharCount);
      updateCharCount();
    }
    
    wrapper.appendChild(labelEl);
    wrapper.appendChild(textarea);
    if (maxLength) wrapper.appendChild(charCount);
    
    return { wrapper, textarea, id };
  }

  function createSelect(config = {}) {
    const { label, id = generateId('select'), options = [], required = false, defaultValue = '' } = config;
    
    const wrapper = createElement('div', { attrs:{className:'gdi-ui-field'}, styles: { marginBottom: '16px' } });
    const labelEl = createElement('label', {
      attrs: { for: id },
      styles: {
        display: 'block', fontWeight: DESIGN_TOKENS.typography.weights.semibold,
        marginBottom: '6px', color: 'var(--gdi-text-primary)',
        fontSize: DESIGN_TOKENS.typography.sizes.base
      },
      text: label + (required ? ' *' : '')
    });
    
    const select = createElement('select', {
      attrs: { className:'gdi-ui-control', id, name: id, required },
      styles: {
        width: '100%', padding: '10px 12px',
        border: '1px solid var(--gdi-border)',
        borderRadius: DESIGN_TOKENS.radii.lg,
        fontSize: DESIGN_TOKENS.typography.sizes.md,
        fontFamily: DESIGN_TOKENS.typography.fontFamily,
        outline: 'none', transition: `all ${DESIGN_TOKENS.transitions.fast}`,
        boxSizing: 'border-box', color: 'var(--gdi-text-primary)',
        background: 'var(--gdi-surface)', cursor: 'pointer',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748B' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center', paddingRight: '40px'
      }
    });
    
    options.forEach(opt => {
      const option = createElement('option', {
        attrs: { value: opt.value, selected: opt.value === defaultValue },
        text: opt.label
      });
      select.appendChild(option);
    });
    
    select.addEventListener('focus', () => {
      select.style.borderColor = 'var(--gdi-primary)';
      select.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--gdi-primary) 15%, transparent)`;
    });
    select.addEventListener('blur', () => {
      select.style.borderColor = 'var(--gdi-border)';
      select.style.boxShadow = 'none';
    });
    
    wrapper.appendChild(labelEl);
    wrapper.appendChild(select);
    return { wrapper, select, id };
  }

  function createButton(text, onClick, options = {}) {
    const { variant = 'primary', fullWidth = true, size = 'md', disabled = false, loading = false } = options;

    const variantStyles = {
      primary: { background: 'var(--gdi-primary)', color: 'var(--gdi-primary-ink,#FFFFFF)' },
      secondary: { background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', border: `1px solid var(--gdi-border)` },
      danger: { background: '#b91c1c', color: '#FFFFFF' },
      success: { background: '#047857', color: '#FFFFFF' },
      ghost: { background: 'transparent', color: 'var(--gdi-text-secondary)', border: 'none' }
    };

    const sizeStyles = {
      sm: { padding: '7px 11px', fontSize: DESIGN_TOKENS.typography.sizes.sm },
      md: { padding: '11px 15px', fontSize: DESIGN_TOKENS.typography.sizes.md },
      lg: { padding: '13px 18px', fontSize: DESIGN_TOKENS.typography.sizes.lg }
    };

    const btn = createElement('button', {
      attrs: { className:'gdi-ui-button', 'data-variant':variant, type: 'button', disabled: disabled || loading, 'aria-busy': loading },
      styles: {
        ...variantStyles[variant] || variantStyles.primary,
        ...sizeStyles[size] || sizeStyles.md,
        width: fullWidth ? '100%' : 'auto', border: variantStyles[variant]?.border || 'none',
        borderRadius: DESIGN_TOKENS.radii.lg,
        cursor: (disabled || loading) ? 'not-allowed' : 'pointer',
        fontWeight: DESIGN_TOKENS.typography.weights.semibold,
        fontFamily: DESIGN_TOKENS.typography.fontFamily,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '8px', transition: 'filter 150ms ease, background-color 150ms ease',
        position: 'relative', overflow: 'hidden', opacity: (disabled || loading) ? '0.6' : '1'
      },
    });

    if (loading) {
      const spinner = createElement('span', {
        styles: {
          width: '16px', height: '16px', border: '2px solid currentColor',
          borderRightColor: 'transparent', borderRadius: '50%',
          display: 'inline-block', animation: 'gdi-spin 0.75s linear infinite'
        }
      });
      btn.appendChild(spinner);
      btn.appendChild(createElement('span', { text }));
    } else {
      btn.textContent = text;
    }

    // Buttons in many tools are intentionally created disabled and enabled later.
    // Always attach the handlers now; a native disabled button will suppress clicks
    // until btn.disabled is changed to false.
    const isInactive = () => btn.disabled || btn.getAttribute('aria-busy') === 'true';

    const syncInteractiveState = () => {
      const inactive = isInactive();
      btn.style.cursor = inactive ? 'not-allowed' : 'pointer';
      btn.style.opacity = inactive ? '0.6' : '1';
      
    };

    syncInteractiveState();

    // Keep the visual state in sync when tools later do btn.disabled = false/true.
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(syncInteractiveState);
      observer.observe(btn, {
        attributes: true,
        attributeFilter: ['disabled', 'aria-busy']
      });
    }

    btn.addEventListener('mouseenter', () => { if (!isInactive()) btn.style.filter = 'brightness(.96)'; });
    btn.addEventListener('mouseleave', () => { btn.style.filter = ''; });
    btn.addEventListener('click', e => { if (!isInactive() && typeof onClick === 'function') onClick(e); });

    return btn;
  }

  function createBadge(text, variant = 'primary') {
    const variantStyles = {
      primary: { bg: `var(--gdi-primary-light)`, color: 'var(--gdi-primary)' },
      success: { bg: 'var(--gdi-success-light)', color: 'var(--gdi-success)' },
      warning: { bg: 'var(--gdi-warning-light)', color: 'var(--gdi-warning)' },
      error: { bg: 'var(--gdi-error-light)', color: 'var(--gdi-error)' },
      info: { bg: 'var(--gdi-info-light)', color: 'var(--gdi-info)' }
    };
    
    return createElement('span', {
      styles: {
        display: 'inline-flex', alignItems: 'center', padding: '3px 10px',
        borderRadius: DESIGN_TOKENS.radii.full,
        background: variantStyles[variant]?.bg,
        color: variantStyles[variant]?.color,
        fontSize: DESIGN_TOKENS.typography.sizes.xs,
        fontWeight: DESIGN_TOKENS.typography.weights.bold,
        letterSpacing: '0.3px'
      },
      text: text
    });
  }

  function createProgressBar(value = 0, color = null, height = 8) {
    const actualColor = color || 'var(--gdi-primary)';
    const container = createElement('div', {
      styles: {
        width: '100%', height: `${height}px`,
        background: 'var(--gdi-surface-tertiary)',
        borderRadius: DESIGN_TOKENS.radii.full, overflow: 'hidden'
      }
    });
    const fill = createElement('div', {
      styles: {
        width: `${Math.min(Math.max(value, 0), 100)}%`, height: '100%',
        background: actualColor, borderRadius: DESIGN_TOKENS.radii.full,
        transition: `width 0.5s ease`
      }
    });
    container.appendChild(fill);
    
    // Backwards Compatibility: Attach `setValue` to the container directly
    container.setValue = (v) => { fill.style.width = `${Math.min(Math.max(v, 0), 100)}%`; };
    
    return { container, fill, setValue: container.setValue };
  }

  function createScoreRing(score = 0, size = 100) {
    const color = score >= 80 ? 'var(--gdi-success)' : score >= 60 ? 'var(--gdi-warning)' : 'var(--gdi-error)';
    const radius = (size / 2) - 8;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(Math.max(score, 0), 100) / 100) * circumference;
    
    const container = createElement('div', {
      styles: {
        position: 'relative', width: `${size}px`, height: `${size}px`,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
      }
    });
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.style.transform = 'rotate(-90deg)';
    
    const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bgCircle.setAttribute('cx', size / 2);
    bgCircle.setAttribute('cy', size / 2);
    bgCircle.setAttribute('r', radius);
    bgCircle.setAttribute('fill', 'none');
    bgCircle.setAttribute('stroke', 'var(--gdi-surface-tertiary)');
    bgCircle.setAttribute('stroke-width', '7');
    
    const fgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    fgCircle.setAttribute('cx', size / 2);
    fgCircle.setAttribute('cy', size / 2);
    fgCircle.setAttribute('r', radius);
    fgCircle.setAttribute('fill', 'none');
    fgCircle.setAttribute('stroke', color);
    fgCircle.setAttribute('stroke-width', '7');
    fgCircle.setAttribute('stroke-dasharray', circumference);
    fgCircle.setAttribute('stroke-dashoffset', offset);
    fgCircle.setAttribute('stroke-linecap', 'round');
    fgCircle.style.transition = 'stroke-dashoffset 1s ease';
    
    svg.appendChild(bgCircle);
    svg.appendChild(fgCircle);
    container.appendChild(svg);
    
    const text = createElement('div', {
      styles: { position: 'absolute', textAlign: 'center', lineHeight: '1.1' }
    });
    const scoreText = createElement('div', {
      styles: {
        fontSize: `${size * 0.28}px`,
        fontWeight: DESIGN_TOKENS.typography.weights.extrabold,
        color: color
      },
      text: score.toString()
    });
    const label = createElement('div', {
      styles: {
        fontSize: `${size * 0.1}px`,
        color: 'var(--gdi-text-secondary)',
        fontWeight: DESIGN_TOKENS.typography.weights.semibold
      },
      text: '/100'
    });
    
    text.appendChild(scoreText);
    text.appendChild(label);
    container.appendChild(text);
    
    // Attach setScore directly to the DOM node
    container.setScore = (s) => {
      const newColor = s >= 80 ? 'var(--gdi-success)' : s >= 60 ? 'var(--gdi-warning)' : 'var(--gdi-error)';
      const newOffset = circumference - (Math.min(Math.max(s, 0), 100) / 100) * circumference;
      fgCircle.setAttribute('stroke-dashoffset', newOffset);
      fgCircle.style.stroke = newColor;
      scoreText.textContent = s.toString();
      scoreText.style.color = newColor;
    };
    
    return container;
  }

  function createStatCard(config = {}) {
    const { label, value, icon = '📊', color = 'var(--gdi-primary)', trend = null } = config;
    
    const card = createElement('div', { attrs:{className:'gdi-ui-stat'},
      styles: {
        background: 'var(--gdi-surface)',
        border: `1px solid var(--gdi-border)`,
        borderRadius: DESIGN_TOKENS.radii.xl, padding: '16px',
        boxShadow: 'none',
        transition: `all ${DESIGN_TOKENS.transitions.fast}`
      }
    });
    
    card.style.setProperty('--gdi-stat-tone',color===DESIGN_TOKENS.colors.primary?'var(--gdi-primary)':color);
    const header = createElement('div', {
      styles: {
        fontSize: DESIGN_TOKENS.typography.sizes.sm,
        fontWeight: DESIGN_TOKENS.typography.weights.bold,
        color: 'var(--gdi-text-secondary)',
        textTransform: 'none', letterSpacing: '0',
        marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px'
      },
      children:[createElement('span',{attrs:{className:'gdi-stat-icon','aria-hidden':'true'},text:String(icon)}),createElement('span',{text:String(label)})]
    });
    
    const valueRow = createElement('div', {
      styles: { display: 'flex', alignItems: 'baseline', gap: '8px' }
    });
    
    const valueEl = createElement('div', {
      attrs:{className:'gdi-stat-value'},styles: {
        fontSize: DESIGN_TOKENS.typography.sizes['3xl'],
        fontWeight: DESIGN_TOKENS.typography.weights.extrabold,
        color: 'color-mix(in srgb, var(--gdi-stat-tone) 38%, var(--gdi-text-primary))'
      },
      text: String(value)
    });
    
    valueRow.appendChild(valueEl);
    
    if (trend !== null) {
      const trendEl = createElement('span', {
        styles: {
          fontSize: DESIGN_TOKENS.typography.sizes.sm,
          color: trend >= 0 ? 'var(--gdi-success)' : 'var(--gdi-error)',
          fontWeight: DESIGN_TOKENS.typography.weights.semibold
        },
        text: `${trend >= 0 ? '↑' : '↓'} ${Math.abs(trend)}%`
      });
      valueRow.appendChild(trendEl);
    }
    
    card.appendChild(header);
    card.appendChild(valueRow);
    return card;
  }

  // ==================== VIRTUAL DATA TABLE ====================

  function createDataTable(config = {}) {
    const { columns = [], rows = [], maxHeight = 400, rowHeight = 44, virtual = rows.length > 100 } = config;
    
    const container = createElement('div', {
      styles: {
        maxHeight: `${maxHeight}px`, overflow: 'auto',
        border: `1px solid var(--gdi-border)`,
        borderRadius: DESIGN_TOKENS.radii.lg,
        position: 'relative'
      },
      attrs: { className: 'gdi-scrollbar gdi-ui-data-table' }
    });
    
    const table = createElement('table', {
      styles: {
        width: '100%', borderCollapse: 'collapse',
        fontSize: DESIGN_TOKENS.typography.sizes.base,
        background: 'var(--gdi-surface)'
      }
    });
    
    const thead = createElement('thead');
    const headerRow = createElement('tr', {
      styles: {
        background: 'var(--gdi-surface-secondary)',
        position: 'sticky', top: '0', zIndex: '1'
      }
    });
    
    columns.forEach(col => {
      const th = createElement('th', {
        styles: {
          padding: '12px 14px', textAlign: 'left',
          fontWeight: DESIGN_TOKENS.typography.weights.semibold,
          color: 'var(--gdi-text-primary)',
          borderBottom: `2px solid var(--gdi-border)`,
          fontSize: DESIGN_TOKENS.typography.sizes.xs,
          textTransform: 'uppercase', letterSpacing: '0.5px',
          width: col.width || 'auto'
        },
        text: col.label
      });
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = createElement('tbody');
    
    tbody.addEventListener('mouseover', (e) => {
      const row = e.target.closest('tr');
      if (row) row.style.background = 'var(--gdi-surface-secondary)';
    });
    tbody.addEventListener('mouseout', (e) => {
      const row = e.target.closest('tr');
      if (row) row.style.background = 'var(--gdi-surface)';
    });

    if (!virtual) {
      const fragment = document.createDocumentFragment();
      rows.forEach((row, index) => {
        const tr = createElement('tr', {
          styles: {
            borderBottom: `1px solid var(--gdi-border-light)`,
            transition: `background ${DESIGN_TOKENS.transitions.fast}`
          },
          attrs: { 'data-row-index': index }
        });
        
        columns.forEach(col => {
          const td = createElement('td', {
            styles: {
              padding: '10px 14px',
              color: 'var(--gdi-text-secondary)',
              fontSize: DESIGN_TOKENS.typography.sizes.base,
              borderBottom: `1px solid var(--gdi-border-light)`
            },
            text: String(row[col.key] ?? '')
          });
          tr.appendChild(td);
        });
        fragment.appendChild(tr);
      });
      tbody.appendChild(fragment);
    } else {
      const totalHeight = rows.length * rowHeight;
      const spacer = createElement('div', { styles: { height: `${totalHeight}px`, position: 'relative' } });
      
      function renderVisibleRows() {
        const scrollTop = container.scrollTop;
        const containerHeight = container.clientHeight;
        const startIdx = Math.floor(scrollTop / rowHeight);
        const endIdx = Math.min(startIdx + Math.ceil(containerHeight / rowHeight) + 2, rows.length);
        
        tbody.innerHTML = '';
        const fragment = document.createDocumentFragment();
        
        for (let i = startIdx; i < endIdx; i++) {
          const row = rows[i];
          const tr = createElement('tr', {
            styles: {
              position: 'absolute', top: `${i * rowHeight}px`,
              height: `${rowHeight}px`, width: '100%',
              display: 'table', tableLayout: 'fixed',
              borderBottom: `1px solid var(--gdi-border-light)`,
              background: 'var(--gdi-surface)',
              transition: `background ${DESIGN_TOKENS.transitions.fast}`
            },
            attrs: { 'data-row-index': i }
          });
          
          columns.forEach(col => {
            const td = createElement('td', {
              styles: {
                padding: '10px 14px',
                color: 'var(--gdi-text-secondary)',
                fontSize: DESIGN_TOKENS.typography.sizes.base,
                borderBottom: `1px solid var(--gdi-border-light)`,
                width: col.width || 'auto'
              },
              text: String(row[col.key] ?? '')
            });
            tr.appendChild(td);
          });
          fragment.appendChild(tr);
        }
        tbody.appendChild(fragment);
      }
      
      container.addEventListener('scroll', throttle(renderVisibleRows, 50));
      renderVisibleRows();
    }
    
    table.appendChild(tbody);
    container.appendChild(table);
    
    container.updateRows = (newRows) => {
      rows.length = 0;
      rows.push(...newRows);
      if (!virtual) {
        tbody.innerHTML = '';
        const fragment = document.createDocumentFragment();
        rows.forEach((row, index) => {
          const tr = createElement('tr', {
            styles: { borderBottom: `1px solid var(--gdi-border-light)`, transition: `background ${DESIGN_TOKENS.transitions.fast}` },
            attrs: { 'data-row-index': index }
          });
          columns.forEach(col => {
            const td = createElement('td', {
              styles: { padding: '10px 14px', color: 'var(--gdi-text-secondary)', fontSize: DESIGN_TOKENS.typography.sizes.base, borderBottom: `1px solid var(--gdi-border-light)` },
              text: String(row[col.key] ?? '')
            });
            tr.appendChild(td);
          });
          fragment.appendChild(tr);
        });
        tbody.appendChild(fragment);
      }
    };
    
    container.tableElement = table;
    container.tbodyElement = tbody;

    return container;
  }

  // ==================== TOGGLE / SWITCH ====================

  function createToggle(config = {}) {
    const { label, id = generateId('toggle'), checked = false, onChange = null } = config;
    
    const wrapper = createElement('label', {
      attrs: { for: id },
      styles: {
        display: 'inline-flex', alignItems: 'center', gap: '10px',
        cursor: 'pointer', userSelect: 'none'
      }
    });
    
    const input = createElement('input', {
      attrs: { type: 'checkbox', id, checked },
      styles: { position: 'absolute', opacity: '0', width: '0', height: '0' }
    });
    
    const track = createElement('span', {
      styles: {
        position: 'relative', width: '44px', height: '24px',
        background: checked ? 'var(--gdi-primary)' : 'var(--gdi-border)',
        borderRadius: DESIGN_TOKENS.radii.full,
        transition: `background ${DESIGN_TOKENS.transitions.fast}`,
        flexShrink: '0'
      }
    });
    
    const thumb = createElement('span', {
      styles: {
        position: 'absolute', top: '2px', left: checked ? '22px' : '2px',
        width: '20px', height: '20px', background: '#FFFFFF',
        borderRadius: '50%', transition: `transform ${DESIGN_TOKENS.transitions.fast}`,
        boxShadow: DESIGN_TOKENS.shadows.sm
      }
    });
    
    track.appendChild(thumb);
    
    const labelText = createElement('span', {
      styles: {
        fontSize: DESIGN_TOKENS.typography.sizes.md,
        color: 'var(--gdi-text-primary)',
        fontWeight: DESIGN_TOKENS.typography.weights.medium
      },
      text: label
    });
    
    input.addEventListener('change', (e) => {
      const isChecked = e.target.checked;
      track.style.background = isChecked ? 'var(--gdi-primary)' : 'var(--gdi-border)';
      thumb.style.transform = isChecked ? 'translateX(20px)' : 'translateX(0)';
      if (typeof onChange === 'function') onChange(isChecked);
    });
    
    wrapper.appendChild(input);
    wrapper.appendChild(track);
    wrapper.appendChild(labelText);
    
    return { wrapper, input, id, getValue: () => input.checked, setValue: (v) => { input.checked = v; input.dispatchEvent(new Event('change')); } };
  }

  // ==================== SKELETON LOADER ====================

  function createSkeleton(config = {}) {
    const { width = '100%', height = '16px', circle = false } = config;
    
    return createElement('div', {
      styles: {
        width, height,
        borderRadius: circle ? '50%' : DESIGN_TOKENS.radii.md,
        background: `linear-gradient(90deg, var(--gdi-surface-secondary) 25%, var(--gdi-surface-tertiary) 50%, var(--gdi-surface-secondary) 75%)`,
        backgroundSize: '200% 100%',
        animation: 'gdi-shimmer 1.5s infinite',
        display: 'inline-block'
      }
    });
  }

  // ==================== TOOLTIP ====================

  function createTooltip(target, content, options = {}) {
    const { position = 'top', delay = 200 } = options;
    
    let tooltip = null;
    let timer = null;
    
    const positions = {
      top: { bottom: '100%', left: '50%', transform: 'translateX(-50%) translateY(-8px)' },
      bottom: { top: '100%', left: '50%', transform: 'translateX(-50%) translateY(8px)' },
      left: { right: '100%', top: '50%', transform: 'translateY(-50%) translateX(-8px)' },
      right: { left: '100%', top: '50%', transform: 'translateY(-50%) translateX(8px)' }
    };
    
    function show() {
      if (tooltip) return;
      timer = setTimeout(() => {
        tooltip = createElement('div', {
          attrs: { role: 'tooltip' },
          styles: {
            position: 'absolute', zIndex: '99999',
            padding: '6px 10px', borderRadius: DESIGN_TOKENS.radii.md,
            background: 'var(--gdi-text-primary)',
            color: 'var(--gdi-surface)',
            fontSize: DESIGN_TOKENS.typography.sizes.sm,
            fontWeight: DESIGN_TOKENS.typography.weights.medium,
            whiteSpace: 'nowrap', pointerEvents: 'none',
            opacity: '0', transition: `opacity ${DESIGN_TOKENS.transitions.fast}`,
            ...positions[position]
          },
          text: content
        });
        
        target.style.position = 'relative';
        target.appendChild(tooltip);
        requestAnimationFrame(() => { tooltip.style.opacity = '1'; });
      }, delay);
    }
    
    function hide() {
      clearTimeout(timer);
      if (tooltip) {
        tooltip.style.opacity = '0';
        setTimeout(() => {
          if (tooltip?.parentNode) tooltip.parentNode.removeChild(tooltip);
          tooltip = null;
        }, 150);
      }
    }
    
    target.addEventListener('mouseenter', show);
    target.addEventListener('mouseleave', hide);
    target.addEventListener('focus', show);
    target.addEventListener('blur', hide);
    
    return {
      destroy: () => {
        target.removeEventListener('mouseenter', show);
        target.removeEventListener('mouseleave', hide);
        target.removeEventListener('focus', show);
        target.removeEventListener('blur', hide);
        hide();
      },
      update: (newContent) => { content = newContent; if (tooltip) tooltip.textContent = newContent; }
    };
  }

  // ==================== LAYOUT COMPONENTS ====================

  function createToolHeader(title, subtitle, gradient = null) {
    return createElement('div', {attrs:{className:'gdi-tool-intro'},styles:{
      background:'var(--gdi-surface-secondary)',color:'var(--gdi-text-primary)',padding:'12px 14px',borderRadius:'9px',
      border:'1px solid var(--gdi-border)',marginBottom:'12px',flexShrink:'0'},children:[
      createElement('h3',{styles:{margin:'0 0 4px',fontSize:'15px',fontWeight:'700',lineHeight:'1.4'},text:title}),
      createElement('p',{styles:{margin:'0',color:'var(--gdi-text-secondary)',fontSize:'13px',lineHeight:'1.5'},text:subtitle})
    ]});
  }
  function createSection(title, content, options = {}) {
    const {padding='16px',marginBottom='12px'}=options;
    const section=createElement('div',{attrs:{className:'gdi-ui-section'},styles:{background:'var(--gdi-surface)',border:'1px solid var(--gdi-border)',borderRadius:'10px',padding,marginBottom,minWidth:'0'}});
    if(title)section.append(createElement('h4',{attrs:{className:'gdi-section-title'},styles:{margin:'0 0 14px',fontSize:'15px',fontWeight:'700',color:'var(--gdi-text-primary)',display:'flex',alignItems:'center',gap:'9px'},children:[createElement('span',{attrs:{className:'gdi-section-mark','aria-hidden':'true'}}),createElement('span',{text:title})]}));
    (Array.isArray(content)?content:[content]).forEach(child=>{if(child instanceof Node)section.append(child);});
    return section;
  }

  // ==================== EXPORT ====================

  return {
    // Core
    DESIGN_TOKENS,
    ThemeEngine,
    get ShadowRoot() { return ShadowEngine.root; },
    createElement, $, $$, escapeHtml, cleanText,
    debounce, throttle, formatFileSize, hashString, generateId,
    
    // Observers
    IORegistry,
    
    // Systems
    copyToClipboard,
    showNotification,
    createModal,
    createTooltip,
    
    // Form Elements
    createInputField,
    createTextarea,
    createSelect,
    createButton,
    createToggle,
    
    // Display
    createBadge,
    createProgressBar,
    createScoreRing,
    createStatCard,
    createDataTable,
    createSkeleton,

    // Layout
    createToolHeader,
    createSection
  };
});