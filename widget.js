// SEO Tools Pro — Widget Pro 2.0. Single-file upgrade; no new permissions or dependencies.
(() => {
  'use strict';
  if (window._swWidgetInitialized || window.top !== window || !/^https?:$/.test(location.protocol)) return;
  window._swWidgetInitialized = true;
  const defaults = { enableWidget: false, widgetPosition: 'top', widgetScale: '1.0', widgetOpacity: 100,
    widgetSmartHide: false, widgetAutoExpand: true, widgetRole: 'auto', widgetBlacklist: '',
    darkMode: false, themePrimary: '#2563EB', themeAccent: '#F59E0B', uiFont:'sans', uiDensity:'comfortable', uiAnimations:'standard', disabledTools: [] };
  const builtIn = [
'docs.google.com', 'sheets.google.com', 'slides.google.com', 'forms.google.com',
        'drive.google.com', 'mail.google.com', 'gmail.com', 'youtube.com', 'facebook.com',
        'fb.com', 'instagram.com', 'twitter.com', 'x.com', 'linkedin.com', 'reddit.com',
        'pinterest.com', 'tiktok.com', 'whatsapp.com', 'web.whatsapp.com', 'telegram.org',
        'web.telegram.org', 'discord.com', 'slack.com', 'zoom.us', 'meet.google.com',
        'calendar.google.com', 'outlook.live.com', 'outlook.office.com', 'office.com',
        'onedrive.live.com', 'dropbox.com', 'notion.so', 'figma.com', 'canva.com', 'miro.com',
        'github.com', 'gitlab.com', 'bitbucket.org', 'stackoverflow.com', 'chatgpt.com',
        'chat.openai.com', 'claude.ai', 'gemini.google.com', 'copilot.microsoft.com',
        'perplexity.ai', 'netflix.com', 'hulu.com', 'disneyplus.com', 'spotify.com',
        'twitch.tv', 'bankofamerica.com', 'chase.com', 'wellsfargo.com', 'paypal.com',
        'stripe.com', 'google.com/maps', 'maps.google.com',
        'ahrefs.com', 'websiteseochecker.com', 'link-tool.searchworks.ph'
  ];
  const WORKSPACE_KEY = 'gdi_widget_workspace_v2', NOTE_PREFIX = 'gdi_widget_note_v1:';
  const noteDrafts = new Map();
  let hiddenForTab = false;
  const workspaceDefaults = {layout:'compact', alignment:'center', reserveSpace:false, pins:['full-page-capture','pagespeed']};
  function workspaceOptions(raw) {
    const r = raw && typeof raw === 'object' ? raw : {};
    return {layout:r.layout==='expanded'?'expanded':'compact', alignment:['left','center','right'].includes(r.alignment)?r.alignment:'center',
      reserveSpace:r.reserveSpace===true, pins:[...new Set(Array.isArray(r.pins)?r.pins:workspaceDefaults.pins)].filter(v=>typeof v==='string').slice(0,4)};
  }
  window.addEventListener('beforeunload', event => {
    if ([...noteDrafts.values()].some(d=>d.dirty)) { event.preventDefault(); event.returnValue=''; }
  });
  const crmKeys = ['linktoolDB', 'pbnBlacklist', 'approvedSites', 'outreachedSites', 'closedDeals'];
  let active = null, revision = 0, refreshTimer, settings = {...defaults}, userRole = 'link-builder';
  let previousRoute = location.href, autoOpened = false, ready = false;
  const cleanHost = value => { const raw=String(value||'').trim(); if(!raw)return ''; try {const u=new URL(raw.includes('://')?raw:'https://'+raw); return /^https?:$/.test(u.protocol)?u.hostname.toLowerCase().replace(/^www\./,'').replace(/\.$/,''):'';}catch{return '';} };
  const safeColor = (v, fallback) => /^#[\da-f]{6}$/i.test(v) ? v : fallback;
  const asList = value => Array.isArray(value) ? value : [];
  const domainOf = item => cleanHost(typeof item === 'string' ? item : item?.domain);
  function excluded() {
    const host = cleanHost(location.hostname);
    const custom = String(settings.widgetBlacklist || '').split(/\r?\n/);
    return [...builtIn, ...custom].some(raw => {
      let rule = raw.trim().replace(/^https?:\/\//i, '').replace(/^\*\./, '');
      if (!rule || /\s/.test(rule)) return false;
      try {
        const u = new URL('https://' + rule), domain = cleanHost(u.hostname);
        const path = u.pathname.replace(/\/+$/, '');
        return (host === domain || host.endsWith('.' + domain)) &&
          (!path || location.pathname === path || location.pathname.startsWith(path + '/'));
      } catch { return false; }
    });
  }
  function unmount() {
    if (!active) return;
    const view = active; active = null;
    view.controller.abort(); view.closeModal?.(); view.host?.remove(); view.shift?.remove();
    document.documentElement.classList.remove('gdi-dock-active');
  }
  window._gdiRemoveWidget = () => { clearTimeout(refreshTimer); ++revision; unmount(); };
  async function mount(id) {
    if (!ready || id !== revision || !settings.enableWidget || hiddenForTab || excluded()) return;
    const role = (settings.widgetRole === 'auto' ? userRole : settings.widgetRole) === 'senior-seo' ? 'senior-seo' : 'link-builder';
    try {
      const prefs = await chrome.storage.local.get(['widgetMinimized', WORKSPACE_KEY, NOTE_PREFIX + cleanHost(location.hostname), ...crmKeys]);
      if (id !== revision || !document.body || !window.GDI?.createModal) return;
      active = { controller: new AbortController() };
      initializeWidget({...settings}, role, prefs, active);
    } catch (err) { if (id === revision) { unmount(); console.warn('SEO widget could not mount:', err.message); } }
  }
  function rebuild(delay = 0) {
    clearTimeout(refreshTimer); const id = ++revision; unmount();
    if (ready && settings.enableWidget && !hiddenForTab && !excluded()) refreshTimer = setTimeout(() => mount(id), delay);
  }
  function onRoute() {
    if (location.href === previousRoute) return;
    previousRoute = location.href; autoOpened = false; rebuild(100);
  }
  window.navigation?.addEventListener('currententrychange', onRoute);
  window.addEventListener('popstate', onRoute); window.addEventListener('hashchange', onRoute);
  // Subscribe before reading storage. Preserve events received while the initial read is pending.
  const initialChanges = new Set();
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync') {
      const keys = Object.keys(changes).filter(k => Object.hasOwn(defaults, k));
      if (!keys.length) return;
      for (const k of keys) { settings[k] = changes[k].newValue ?? defaults[k]; if (!ready) initialChanges.add(k); }
      // Pure appearance changes should not close a pitch draft or repeat HTTP probes.
      if (active?.applyTheme && keys.every(k => ['darkMode','themePrimary','themeAccent','uiFont','uiDensity','uiAnimations','disabledTools'].includes(k))) {
        active.applyTheme(); active.applyTools?.(); return;
      }
      if (keys.includes('enableWidget') || keys.includes('widgetRole')) { autoOpened = false; hiddenForTab = false; }
      rebuild(40);
    } else if (area === 'local') {
      if (changes.userRole) {
        userRole = changes.userRole.newValue || 'link-builder'; if (!ready) initialChanges.add('userRole');
        if (settings.widgetRole === 'auto') { autoOpened = false; rebuild(); return; }
      }
      if (changes[WORKSPACE_KEY]) {
        if (active?.applyWorkspace) active.applyWorkspace(changes[WORKSPACE_KEY].newValue);
        else if (ready && settings.enableWidget) rebuild();
      }
      const nk = NOTE_PREFIX + cleanHost(location.hostname);
      if (changes[nk]) {
        if (active?.applyNote) active.applyNote(changes[nk].newValue);
        else if (ready && settings.enableWidget) rebuild();
      }
      if (crmKeys.some(k => changes[k]) || changes.widgetMinimized) {
        if (active?.applyLocal) active.applyLocal(changes);
        else if (ready && settings.enableWidget) rebuild(); // invalidate an older pending snapshot
      }
    }
  });
  Promise.all([chrome.storage.sync.get(defaults), chrome.storage.local.get({userRole: 'link-builder'})])
    .then(([sync, local]) => {
      for (const k of Object.keys(defaults)) if (!initialChanges.has(k)) settings[k] = sync[k];
      if (!initialChanges.has('userRole')) userRole = local.userRole;
      ready = true; rebuild();
    }).catch(err => console.warn('SEO widget settings unavailable:', err.message));
  // Browser-side Googlebot estimate: specific groups override wildcard groups;
  // combine repeated groups and choose the longest matching rule, preferring Allow on ties.
  function googlebotRule(text, requestPath) {
    const groups = []; let group = null;
    for (const raw of text.split(/\r\n?|\n/)) {
      const m = raw.split('#', 1)[0].trim().match(/^([^:]+):\s*(.*)$/); if (!m) continue;
      const kind = m[1].trim().toLowerCase(), path = m[2].trim();
      if (kind === 'user-agent') {
        if (!group || group.started) { group = {agents:[], rules:[], started:false}; groups.push(group); }
        group.agents.push(path.toLowerCase());
      } else if (group && (kind === 'allow' || kind === 'disallow')) {
        group.started = true; if (path && (path[0] === '/' || path[0] === '*')) group.rules.push({kind,path});
      }
    }
    const normalize = s => s.replace(/[^\x00-\x7f]+/gu, v => encodeURIComponent(v)).replace(/%([\da-f]{2})/gi, (v, hex) => {
      const c = String.fromCharCode(parseInt(hex,16)); return /[a-z\d._~-]/i.test(c) ? c : v.toUpperCase();
    });
    const path = normalize(requestPath);
    // Match '*' as literal-separated segments rather than building regexes from remote text.
    function matches(rule) {
      const end = rule.endsWith('$'); const pattern = end ? rule.slice(0,-1) : rule;
      const parts = pattern.split('*'); if (parts.length === 1) return end ? path === pattern : path.startsWith(pattern);
      const first = parts.shift(), last = parts.pop(); if (!path.startsWith(first)) return false;
      let pos = first.length;
      for (const part of parts) { if (!part) continue; const n = path.indexOf(part,pos); if (n < 0) return false; pos = n + part.length; }
      return end ? path.endsWith(last) && path.length - last.length >= pos : path.indexOf(last,pos) >= 0;
    }
    const selected = groups.some(g => g.agents.includes('googlebot')) ? 'googlebot' : '*';
    let best = null, bestLength = -1;
    for (const g of groups) if (g.agents.includes(selected)) for (const rule of g.rules) {
      const pattern = normalize(rule.path), len = pattern.length;
      if ((len > bestLength || len === bestLength && rule.kind === 'allow') && matches(pattern)) { best = rule; bestLength = len; }
    }
    return best;
  }

  function initializeWidget(syncSettings, currentRole, prefs, view) {
    const GDI = window.GDI, signal = view.controller.signal;
    const currentDomain = cleanHost(location.hostname);
    let workspacePrefs = workspaceOptions(prefs[WORKSPACE_KEY]);
    let pageTextCache = null, textTruncated = false;
    // Bounded DOM text scan. Never read form values or editable/private text regions.
    function pageText() {
      if (pageTextCache !== null) return pageTextCache;
      const root = document.body; if (!root) return '';
      let visited = 0, length = 0; const parts = []; textTruncated = false;
      const skip = 'script,style,noscript,template,input,textarea,select,button,[contenteditable]:not([contenteditable="false"]),[hidden],[inert],[aria-hidden="true"],#gdi-mini-widget-host,#gdi-seo-tools-host';
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (node.nodeType === 1) {
            if (node.matches(skip)) return NodeFilter.FILTER_REJECT;
            const css=getComputedStyle(node);
            return css.display==='none'||css.visibility==='hidden'||css.visibility==='collapse'?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      let node;
      while ((node=walker.nextNode())) {
        if (++visited > 20000 || length >= 300000) { textTruncated=true; break; }
        if(node.nodeType!==3)continue;
        const text=(node.nodeValue||'').replace(/\s+/g,' ').trim();
        if (text) { if(text.length>300000-length)textTruncated=true; const value=text.slice(0,300000-length); parts.push(value); length+=value.length; }
      }
      return pageTextCache=parts.join(' ');
    }
    const widgetPosition = syncSettings.widgetPosition === 'bottom' ? 'bottom' : 'top';
    const widgetScale = [0.85,1,1.15].includes(+syncSettings.widgetScale) ? +syncSettings.widgetScale : 1;
    const widgetOpacity = Math.max(30, Math.min(100, Number(syncSettings.widgetOpacity) || 100)) / 100;
    const widgetSmartHide = !!syncSettings.widgetSmartHide, widgetAutoExpand = !!syncSettings.widgetAutoExpand;
    const primaryColor = safeColor(syncSettings.themePrimary, defaults.themePrimary), isDark = !!syncSettings.darkMode;
    const esc = v => GDI.escapeHtml(String(v ?? ''));
    const urlLink = (value, color) => {
      const label = esc(value);
      try { const url = new URL(value); if (/^https?:$/.test(url.protocol))
        return `<a href="${esc(url.href)}" rel="noopener noreferrer" target="_blank" style="color:${color}">${label}</a>`;
      } catch { /* non-web or malformed resource: text only */ }
      return label;
    };
    const icons = {
      brand:'<path d="M4 19V5m0 14h16M8 15v-5m4 5V6m4 9v-7"/>', database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
      link:'<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/>',
      eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
      mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
      price:'<path d="M12 2v20m5-15H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7"/>',
      send:'<path d="m3 3 18 9-18 9 4-9-4-9Zm4 9h14"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM9 9l6 6m0-6-6 6"/>',
      audit:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 10l2 2 5-5M8 16h8"/>',
      refresh:'<path d="M20 11a8 8 0 0 0-14-5L3 9m0-6v6h6m-5 4a8 8 0 0 0 14 5l3-3m0 6v-6h-6"/>',
      minimize:'<path d="M5 12h14"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>'};
    const icon = name => `<svg class="w-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.brand}</svg>`;
    const button = (id,name,label,desc=label) => `<button type="button" id="${id}" class="icon-btn" title="${esc(desc)}" aria-label="${esc(desc)}">${icon(name)}<span>${esc(label)}</span></button>`;
    const openModal = (title, content, opts = {}) => {
      autoOpened = true;
      view.closeInspector?.();
      const opener = shadow.activeElement;
      view.closeModal?.();
      const {icon: ignoredIcon, renderTo: ignoredRoot, ...rest} = opts;
      const dialog = GDI.createModal(title.replace(/^[^\p{L}\p{N}]+/u,''), content, {...rest, renderTo: GDI.ShadowRoot, onClose() {
        if (view.closeModal === dialog.close) { view.closeModal = null; if (!signal.aborted) opener?.focus({preventScroll:true}); }
      }});
      view.closeModal = dialog.close;
      return dialog;
    };
    const copy = async text => {
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch { /* keep fallback data inside this shadow root */
        const before = shadow.activeElement, el = document.createElement('textarea');
        el.value = text; el.style.cssText = 'position:fixed;left:-9999px'; shadow.append(el);
        try { el.select(); ok = document.execCommand('copy'); } catch { ok = false; } finally { el.remove(); before?.focus(); }
      }
      GDI.showNotification(ok ? 'Copied to clipboard.' : 'Copy failed. Select the text and copy it manually.', ok ? 'success' : 'error');
    };
    // Chrome callback failures otherwise look like successful CRM writes.
    const storageFailed = () => {
      const err = chrome.runtime.lastError;
      if (err && !signal.aborted) GDI.showNotification('Storage unavailable: ' + err.message, 'error');
      return !!err || signal.aborted;
    };
    let isPbn, isApproved, isOutreached, clientName, displayPrice, history, closedDeal, domainClosedDeals;
    const shiftStyle = view.shift = document.createElement('style'); shiftStyle.id = 'gdi-page-shift-style';
    document.head.append(shiftStyle);
    const originalPageMargin = getComputedStyle(document.documentElement).getPropertyValue('margin-'+widgetPosition) || '0px';
    const togglePageShift = (isMinimized) => {
      // Overlay by default. Optional reserved space stays stable during smart hide.
      const reserve=workspacePrefs.reserveSpace&&!isMinimized;
      shiftStyle.textContent=reserve?`html.gdi-dock-active { margin-${widgetPosition}:calc(${originalPageMargin} + ${Math.ceil(view.dockHeight||64)+20}px)!important; }`:'';
      document.documentElement.classList.toggle('gdi-dock-active',reserve);
    };
    // One snapshot per mounted page. Recheck invalidates the instance and cancels in-flight I/O.
    let auditPromise, lastAudit, auditVersion=0;
    const checkIndexability = () => {
      if (!auditPromise) { const version=auditVersion;
        auditPromise=collectAudit().then(r=>{if(version===auditVersion&&!signal.aborted){lastAudit=r;view.onAudit?.(r);}return r;});
      }
      return auditPromise;
    };
    async function collectAudit() {
      const page = new URL(location.href); page.hash = '';
      const r = { score: 100, issues: [], warnings: [], isNoindex: false, isNofollow: false,
        canonicalUrl: null, canonicalSelfReferencing: null, canonicalCrossDomain: false,
        hasMetaRefresh: false, metaRefreshUrl: '', robotsTxtChecked: false, robotsTxtDisallowed: false,
        robotsText: 'Not verified', xRobotsTagChecked: false, xRobotsTag: '', httpStatus: null,
        directivesText: '', indexState: 'UNKNOWN', reason: '', checkedAt: new Date().toISOString() };
      const directives = new Set(), evidence = [], note = (msg, n, critical = false) => {
        (critical ? r.issues : r.warnings).push(msg); r.score -= n;
      };
      const expiry = [];
      const record = value => {
        const text = String(value);
        const date = text.match(/unavailable_after\s*:\s*(.+?)(?=,\s*(?:noindex|nofollow|index|follow|none|noarchive|nosnippet|max-[\w-]+)\b|$)/i);
        if (date) expiry.push(date[1].trim());
        text.toLowerCase().split(/[\s,]+/).forEach(d => directives.add(d));
      };
      document.querySelectorAll('meta[name]').forEach(m => {
        const name = m.name.trim().toLowerCase();
        if (name !== 'robots' && name !== 'googlebot') return;
        if (m.content.trim()) { record(m.content); evidence.push(`${name}: ${m.content}`); }
      });
      const c = document.querySelector('link[rel~="canonical" i][href]');
      if (c?.getAttribute('href')?.trim()) {
        r.canonicalUrl = c.href;
        try {
          const u = new URL(c.href); u.hash = '';
          r.canonicalSelfReferencing = u.href === page.href;
          r.canonicalCrossDomain = u.hostname !== page.hostname;
          if (!r.canonicalSelfReferencing) note('Declared canonical points to another URL. This is a hint, not a noindex directive.', 12);
        } catch { note('Invalid declared canonical URL.', 8); }
      } else note('No canonical link found in the rendered page.', 5);
      const refresh = document.querySelector('meta[http-equiv="refresh" i]');
      if (refresh) { r.hasMetaRefresh = true; r.metaRefreshUrl = refresh.content; note('Review the meta refresh directive: ' + refresh.content, 10); }
      const navScript = Array.from(document.querySelectorAll('head script:not([src])')).some(s => /(?:window\.|document\.)?location(?:\.href\s*=|\.replace\s*\(|\s*=)\s*['"]/.test(s.textContent));
      if (navScript) note('Inline script contains a possible redirect; execution was not verified.', 5);
      const quick = getQuickSEO(); r.wordCount = quick.wordCount;
      if (!quick.wordCount) note('No visible page text found in this snapshot.', 5);
      if (!quick.titleLength) note('Missing page title.', 8);
      if (!quick.h1Count) note('No H1 heading found.', 4);
      if (Array.from(page.searchParams.keys()).some(k => /^(utm_|fbclid$|gclid$|sessionid$)/i.test(k))) note('Tracking or session parameters present; review the canonical URL.', 2);
      const request = async (url, method, inspect) => {
        const ctl = new AbortController(); const stop = () => ctl.abort();
        if (signal.aborted) stop(); else signal.addEventListener('abort', stop, {once:true});
        const timer = setTimeout(stop, 5000);
        try { return await inspect(await fetch(url, {method, signal:ctl.signal, cache:'no-store', mode:'same-origin', credentials:'same-origin'})); }
        finally { clearTimeout(timer); signal.removeEventListener('abort', stop); }
      };
      await Promise.all([
        request(page.href, 'HEAD', res => {
          r.httpStatus = res.status;
          if (!res.ok || res.redirected) { note(`Page HEAD returned HTTP ${res.status}${res.redirected ? ' after redirect' : ''}; document headers not verified.`, 0); return; }
          r.xRobotsTagChecked = true; r.xRobotsTag = res.headers.get('x-robots-tag') || '';
          // A bot prefix scopes subsequent comma-separated directives until another prefix appears.
          let agent = '*';
          for (let part of r.xRobotsTag.toLowerCase().split(/,(?!\s*\d{1,2}\s+[a-z]{3}\s+\d{4})/)) {
            const m = part.trim().match(/^([\w*-]+)\s*:\s*(.*)$/);
            if (m && !/^(?:max-snippet|max-image-preview|max-video-preview|unavailable_after)$/.test(m[1])) {
              agent = m[1]; part = m[2];
            }
            if (agent === '*' || agent === 'googlebot') record(part);
          }
        }).catch(() => note('Could not verify the page response headers.', 0)),
        request(page.origin + '/robots.txt', 'GET', async res => {
          if (res.status >= 400 && res.status < 500 && res.status !== 429) {
            r.robotsTxtChecked = true; r.robotsText = `No crawl restrictions from this response (HTTP ${res.status})`; return;
          }
          if (!res.ok || !res.body) { r.robotsText = `Not verified (HTTP ${res.status})`; return; }
          const reader = res.body.getReader(), decoder = new TextDecoder(); let text = '', size = 0;
          // Read at most Google's 500 KiB limit; do not download a huge fallback page.
          try {
            while (size < 512000) { const {done,value} = await reader.read(); if (done) break;
              const chunk = value.subarray(0, 512000 - size); size += chunk.length; text += decoder.decode(chunk, {stream:true}); }
            text += decoder.decode();
          } finally { reader.cancel().catch(() => {}); }
          if (/^\s*</.test(text)) { r.robotsText = 'Not verified (received markup, not a robots file)'; return; }
          const rule = googlebotRule(text, page.pathname + page.search);
          r.robotsTxtChecked = true; r.robotsTxtDisallowed = rule?.kind === 'disallow';
          r.robotsText = rule ? `${r.robotsTxtDisallowed ? 'Disallowed' : 'Allowed'}: ${rule.path}` : 'Allowed: no matching restriction';
          if (r.robotsTxtDisallowed) note('Googlebot crawl blocked by robots.txt. The URL may still appear in search.', 25);
        }).catch(() => {})
      ]);
      if (!r.robotsTxtChecked) note('Googlebot crawl access could not be verified.', 0);
      r.isNoindex = directives.has('noindex') || directives.has('none'); r.isNofollow = directives.has('nofollow') || directives.has('none');
      if (r.isNoindex) note('A Googlebot-applicable noindex directive was observed.', 50, true);
      if (r.isNofollow) note('A Googlebot-applicable nofollow directive was observed.', 0);
      if (directives.has('nosnippet')) note('Snippets are restricted.', 0);
      r.directivesText = evidence.join(' | ') || 'No applicable meta directive found';
      const expired = expiry.some(v => Number.isFinite(Date.parse(v)) && Date.parse(v) <= Date.now());
      if (expiry.length) note('Time-limited availability directive: ' + expiry.join('; '), expired ? 30 : 0, expired);
      if (r.isNoindex) { r.indexState = 'NOINDEX'; r.reason = 'Noindex observed in this browser response or rendered DOM.'; }
      else if (expired) { r.indexState = 'EXPIRED'; r.reason = 'An observed unavailable_after date has passed.'; }
      else if (r.robotsTxtDisallowed) { r.indexState = 'CRAWL BLOCK'; r.reason = 'Crawling is disallowed; index status is unknown.'; }
      else if (!r.xRobotsTagChecked || !r.robotsTxtChecked) { r.indexState = 'PARTIAL'; r.reason = 'At least one network check could not be verified.'; }
      else if (r.hasMetaRefresh || r.canonicalSelfReferencing === false || expiry.length) { r.indexState = 'REVIEW'; r.reason = 'Review the canonical, refresh, or availability signal; actual indexing was not verified.'; }
      else { r.indexState = 'NO BLOCK FOUND'; r.reason = 'No blocking signal detected. Actual search index status was not checked.'; }
      r.score = Math.max(0,Math.min(100,r.score));
      return r;
    }
    const getEssentialPages = () => {
      const aboutKW = ['about', 'about us', 'sobre', 'à propos', 'über uns', 'chi siamo'];
      const contactKW = ['contact', 'contact us', 'contacto', 'kontakt', 'contatti'];
      const blogKW = ['blog', 'articles', 'news', 'journal', 'resources', 'insights'];
      let hasAbout = false, hasContact = false, hasBlog = false;
      for (const link of document.querySelectorAll('a[href]')) {
        if (!/^https?:$/.test(link.protocol) || cleanHost(link.hostname) !== currentDomain) continue;
        if (hasAbout && hasContact && hasBlog) break;
        const text = (link.innerText || '').toLowerCase().trim();
        const href = link.pathname.toLowerCase();
        if (!hasAbout) hasAbout = aboutKW.some(kw => text.includes(kw) || href.includes(kw));
        if (!hasContact) hasContact = contactKW.some(kw => text.includes(kw) || href.includes(kw));
        if (!hasBlog) hasBlog = blogKW.some(kw => text.includes(kw) || href.includes(kw));
      }
      return { hasAbout, hasContact, hasBlog };
    };

    const hasSocialMedia = () => {
      const platforms = ['facebook.com', 'twitter.com', 'x.com', 'linkedin.com', 'instagram.com', 'youtube.com', 'tiktok.com', 'pinterest.com'];
      for (const a of document.querySelectorAll('a[href]')) {
        let url; try { url = new URL(a.href); } catch { continue; }
        const href = url.pathname.toLowerCase();
        if (href.includes('/share') || href.includes('/intent') || href.includes('sharer')) continue;
        if (platforms.some(p => url.hostname === p || url.hostname.endsWith('.' + p))) return true;
      }
      return false;
    };

    const getEmails = () => {
      const emails = new Set();
      const regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi;
      const bodyText = pageText();
      bodyText.replace(regex, (email) => emails.add(email.toLowerCase()));
      document.querySelectorAll('a[href^="mailto:" i]').forEach(a => {
        if (a.closest('form,[contenteditable], [hidden], [aria-hidden="true"]') || !a.getClientRects().length || getComputedStyle(a).visibility!=='visible') return;
        let recipients=a.getAttribute('href').replace(/^mailto:/i,'').split('?')[0];
        try { recipients=decodeURIComponent(recipients); } catch { return; }
        for (const email of recipients.split(/[,;]/).map(e=>e.trim().toLowerCase())) {
          if (/^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) && !/\.(png|jpe?g|webp|svg)$/i.test(email)) emails.add(email);
        }
      });
      return Array.from(emails).filter(e => !/\.(png|jpe?g|webp|svg)$/i.test(e)).slice(0,200);
    };

    const getContactForms = () => {
      const forms = [];
      document.querySelectorAll('form').forEach(form => {
        const hasEmail = form.querySelector('input[type="email"], input[name*="email"]');
        const hasName = form.querySelector('input[name*="name"], input[id*="name"]');
        if (hasEmail) forms.push({ action: form.action || location.href, hasEmail: !!hasEmail, hasName: !!hasName });
      });
      return forms;
    };

    const detectTechStack = () => {
      const html = [...document.querySelectorAll('link[href],img[src]')].slice(0,1500).map(el => el.href || el.src).join(' ');
      const scripts = Array.from(document.scripts).map(s => s.src).join(' ').toLowerCase();
      const meta = Array.from(document.querySelectorAll('meta')).map(m => m.content).join(' ').toLowerCase();
      const allText = (html + scripts + meta).toLowerCase();

      const stack = [];
      
      // CMS & E-commerce
      if (allText.includes('wp-content') || allText.includes('wordpress')) stack.push({ name: 'WordPress', icon: '📝', type: 'CMS' });
      if (allText.includes('cdn.shopify.com')) stack.push({ name: 'Shopify', icon: '🛒', type: 'E-commerce' });
      if (allText.includes('wix.com')) stack.push({ name: 'Wix', icon: '🎨', type: 'CMS' });
      if (allText.includes('squarespace.com')) stack.push({ name: 'Squarespace', icon: '⬛', type: 'CMS' });
      if (allText.includes('magento')) stack.push({ name: 'Magento', icon: '🛍️', type: 'E-commerce' });
      if (allText.includes('joomla')) stack.push({ name: 'Joomla', icon: '🖇️', type: 'CMS' });

      // Frameworks & Libraries
      if (document.querySelector('#__next') || allText.includes('_next/static')) stack.push({ name: 'Next.js', icon: '▲', type: 'Framework' });
      if (document.querySelector('[data-reactroot]') || window.React) stack.push({ name: 'React', icon: '⚛️', type: 'Library' });
      if (document.querySelector('[data-v-app]') || window.Vue || allText.includes('vue.js') || allText.includes('nuxt')) stack.push({ name: 'Vue/Nuxt', icon: '💚', type: 'Framework' });
      if (document.querySelector('[ng-version]') || allText.includes('angular')) stack.push({ name: 'Angular', icon: '🅰️', type: 'Framework' });
      if (allText.includes('svelte')) stack.push({ name: 'Svelte', icon: '🔥', type: 'Framework' });
      if (window.jQuery || allText.includes('jquery')) stack.push({ name: 'jQuery', icon: '📜', type: 'Library' });

      // Analytics & Tracking
      if (allText.includes('google-analytics.com') || allText.includes('gtag')) stack.push({ name: 'Google Analytics', icon: '📈', type: 'Analytics' });
      if (allText.includes('googletagmanager.com')) stack.push({ name: 'GTM', icon: '🏷️', type: 'Tag Manager' });
      if (allText.includes('fbevents.js') || allText.includes('fbq(')) stack.push({ name: 'Meta Pixel', icon: '📘', type: 'Analytics' });
      if (allText.includes('hotjar.com')) stack.push({ name: 'Hotjar', icon: '🔥', type: 'Analytics' });
      if (allText.includes('clarity.ms')) stack.push({ name: 'Clarity', icon: '👁️', type: 'Analytics' });

      // Styling & UI
      if (document.querySelector('[class*="tailwind"]') || allText.includes('tailwindcss')) stack.push({ name: 'Tailwind CSS', icon: '🌊', type: 'Styling' });
      if (allText.includes('bootstrap')) stack.push({ name: 'Bootstrap', icon: '🅱️', type: 'Styling' });
      if (allText.includes('elementor')) stack.push({ name: 'Elementor', icon: '🎨', type: 'Builder' });

      // Infra, CDN, Security
      if (allText.includes('cloudflare')) stack.push({ name: 'Cloudflare', icon: '☁️', type: 'CDN/Security' });
      if (allText.includes('fastly')) stack.push({ name: 'Fastly', icon: '⚡', type: 'CDN' });
      if (allText.includes('recaptcha')) stack.push({ name: 'reCAPTCHA', icon: '🛡️', type: 'Security' });

      // SEO Plugins
      if (allText.includes('yoast')) stack.push({ name: 'Yoast', icon: '🚦', type: 'SEO' });
      if (allText.includes('rank math') || allText.includes('rankmath')) stack.push({ name: 'RankMath', icon: '📈', type: 'SEO' });

      return stack.length > 0 ? stack : [{ name: 'Custom / Unknown', icon: '❓', type: 'Other' }];
    };

    const getPriceIntelligence = (hist, domainClosedDeals) => {
      const parse = value => {const t=String(value??'').trim(); return /^(?:USD\s*|\$\s*)?\d+(?:,\d{3})*(?:\.\d+)?(?:\s*USD)?$/i.test(t)?Number(t.replace(/USD|[$,\s]/gi,'')):NaN;};
      const master = (hist||[]).map(row=>parse(row[0])).filter(n=>Number.isFinite(n)&&n>0);
      const deals = (domainClosedDeals||[]).map(row=>parse(row.price)).filter(n=>Number.isFinite(n)&&n>0);
      const prices = master.length?master:deals;
      if (!prices.length) return null;
      return { count:prices.length, average:Math.round(prices.reduce((a,b)=>a+b,0)/prices.length), lowest:prices.reduce((a,b)=>Math.min(a,b)), highest:prices.reduce((a,b)=>Math.max(a,b)), source:master.length?'Master DB':'Closed Deals' };
    };

    const getQuickSEO = () => {
      const currentUrl = location.href.split('#')[0];
      const canonical = document.querySelector('link[rel~="canonical" i]')?.href || '';
      
      let canonicalMatch = 'Missing';
      if (canonical) {
          const cleanCan = canonical.split('#')[0];
          const cleanCur = currentUrl;
          canonicalMatch = (cleanCan === cleanCur) ? 'Match' : 'Mismatch';
      }
      
      const h1Count = document.querySelectorAll('h1').length;
      const wordCount = (pageText().match(/[\p{L}\p{N}]+/gu) || []).length;
      
      return {
        canonicalMatch, h1Count, wordCount,
        readingTime: Math.max(1, Math.ceil(wordCount / 225)),
        titleLength: (document.title || '').length,
        metaDescLength: (document.querySelector('meta[name="description"]')?.content || '').length,
        robotsDirectives: 'Checking...',
        langAttr: document.documentElement.lang || document.querySelector('html')?.getAttribute('lang') || 'Missing'
      };
    };

    const getSeniorSEOBanners = (indexabilityResult = null) => {
      const banners = [];
      
      if (indexabilityResult) {
        if (indexabilityResult.isNoindex) { banners.push({ text: '🚫 NOINDEX', class: 'seo-fatal', title: indexabilityResult.issues.filter(i => i.includes('noindex')).join(', ') }); }
        if (indexabilityResult.isNofollow) { banners.push({ text: '⚠️ NOFOLLOW', class: 'seo-warn', title: 'Search engines instructed not to follow links' }); }
        if (indexabilityResult.robotsTxtDisallowed) { banners.push({ text: '🚫 BLOCKED (robots.txt)', class: 'seo-fatal', title: 'URL explicitly disallowed in robots.txt' }); }
        if (indexabilityResult.canonicalCrossDomain) { banners.push({ text: '↪️ CROSS-DOMAIN CANONICAL', class: 'seo-warn', title: `Canonical points to: ${indexabilityResult.canonicalUrl}` }); } 
        else if (!indexabilityResult.canonicalSelfReferencing && indexabilityResult.canonicalUrl) { banners.push({ text: '↪️ CANONICALIZED', class: 'seo-warn', title: `Page canonicalizes to: ${indexabilityResult.canonicalUrl}` }); }
        if (indexabilityResult.hasMetaRefresh) { banners.push({ text: '🔄 META REFRESH', class: 'seo-warn', title: `Meta refresh redirect to: ${indexabilityResult.metaRefreshUrl}` }); }
      } else {
        const metaRobots = document.querySelector('meta[name="robots"]')?.getAttribute('content')?.toLowerCase() || '';
        if (metaRobots.includes('noindex')) { banners.push({ text: '🚫 NOINDEX', class: 'seo-fatal', title: 'Meta robots tag contains noindex' }); } 
        else if (metaRobots.includes('nofollow')) { banners.push({ text: '⚠️ NOFOLLOW', class: 'seo-warn', title: 'Meta robots tag contains nofollow' }); }
      }

      const canonicalTag = document.querySelector('link[rel="canonical"]');
      if (!canonicalTag) { banners.push({ text: '⚠️ NO CANONICAL', class: 'seo-warn', title: 'Missing self-referencing canonical tag.' }); }

      const isReact = document.querySelector('#__next, [data-reactroot]');
      const isVue = document.querySelector('[data-v-app], #__nuxt');
      const isAngular = document.querySelector('[ng-version]');
      if (isReact || isVue || isAngular) {
        const fw = isReact ? 'React/Next' : isVue ? 'Vue/Nuxt' : 'Angular';
        banners.push({ text: `⚛️ FRAMEWORK (${fw})`, class: 'seo-info', title: 'Framework marker present; rendering mode not verified.' });
      }

      const schemaScripts = document.querySelectorAll('script[type="application/ld+json"]');
      if (schemaScripts.length > 0) {
        try {
          const json = JSON.parse(schemaScripts[0].textContent);
          let schemaType = json['@type'];
          if (Array.isArray(json) && json[0]) schemaType = json[0]['@type'];
          if (Array.isArray(schemaType)) schemaType = schemaType[0];
          if (typeof schemaType === 'string' && schemaType) { banners.push({ text: `📊 ${schemaType}`, class: 'seo-schema', title: 'Primary structured data entity detected.' }); }
        } catch (e) { banners.push({ text: '⚠️ SCHEMA ERROR', class: 'seo-warn', title: 'Found application/ld+json but failed to parse it.' }); }
      }
      return banners;
    };

    const extractDeepSEOData = async () => {
      const h2Count = document.querySelectorAll('h2').length;
      const h3Count = document.querySelectorAll('h3').length;
      const domSize = document.getElementsByTagName('*').length;

      const schemaTypes = new Set();
      document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
        try {
          const json = JSON.parse(script.textContent);
          const extractTypes = (obj, depth = 0) => {
            if (depth > 15 || !obj) return;
            if (obj['@type']) {
              if (Array.isArray(obj['@type'])) obj['@type'].forEach(t => schemaTypes.add(t));
              else schemaTypes.add(obj['@type']);
            }
            if (Array.isArray(obj)) obj.forEach(item => extractTypes(item, depth + 1));
            else if (typeof obj === 'object') Object.values(obj).forEach(v => extractTypes(v, depth + 1));
          };
          extractTypes(json);
        } catch(e) {}
      });

      const images = document.querySelectorAll('img');
      const imagesWithoutAlt = Array.from(images).filter(img => !img.hasAttribute('alt')).length;
      
      let internalLinks = 0, externalLinks = 0, nofollowLinks = 0;
      document.querySelectorAll('a[href]').forEach(a => {
        if (!/^https?:$/.test(a.protocol)) return;
        if (cleanHost(a.hostname) !== currentDomain) externalLinks++; else internalLinks++;
        if (a.rel.toLowerCase().split(/\s+/).includes('nofollow')) nofollowLinks++;
      });

      let ogStatus = 'Missing';
      if (document.querySelector('meta[property="og:title"]') && document.querySelector('meta[property="og:image"]') && document.querySelector('meta[name="twitter:card"]')) {
        ogStatus = 'Tags present';
      } else if (document.querySelector('meta[property="og:title"]') || document.querySelector('meta[property="og:image"]')) {
        ogStatus = 'Partial Setup';
      }

      let loadTimeSec = 'N/A';
      try {
        const navEntry = performance.getEntriesByType?.('navigation')?.[0];
        if (navEntry && navEntry.loadEventEnd > 0) {
          loadTimeSec = ((navEntry.loadEventEnd - navEntry.startTime) / 1000).toFixed(2) + 's';
        }
      } catch(e) {}

      const idxResult = await checkIndexability();
      const xRobots = idxResult.xRobotsTag || 'Missing';

      return {
        h2Count, h3Count, domSize,
        schemaDisplay: schemaTypes.size > 0 ? Array.from(schemaTypes).join(', ') : 'None Detected',
        totalImages: images.length, imagesWithoutAlt,
        internalLinks, externalLinks, nofollowLinks,
        ogStatus, loadTimeSec, xRobots,
        indexabilityResult: idxResult
      };
    };

    // ─── BUILD SHADOW DOM ───
    const host = view.host = document.createElement('div');
    host.id = 'gdi-mini-widget-host';
    host.style.cssText = `position:fixed!important;${widgetPosition}:0!important;left:0!important;width:100%!important;z-index:2147483647!important;pointer-events:none!important;font-family:system-ui,sans-serif!important;`;
    host.style.setProperty('--w-primary-override', primaryColor);
    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: 'closed' });
    if (isDark) { host.setAttribute('data-gdi-theme', 'dark'); }

    // ─── GDI CSS Variables ───
    const gdiCSS = document.createElement('style');
    gdiCSS.id = 'gdi-widget-design-system';
    gdiCSS.textContent = `
      :host {
        --gdi-primary: ${primaryColor};
        --gdi-primary-light: #3B82F6;
        --gdi-primary-dark: #1D4ED8;
        --gdi-primary-gradient: linear-gradient(135deg, #1B2A4A 0%, ${primaryColor} 100%);
        --gdi-success: #10B981;
        --gdi-success-light: #D1FAE5;
        --gdi-success-gradient: linear-gradient(135deg, #10B981 0%, #059669 100%);
        --gdi-warning: #F59E0B;
        --gdi-warning-light: #FEF3C7;
        --gdi-warning-gradient: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
        --gdi-error: #EF4444;
        --gdi-error-light: #FEE2E2;
        --gdi-error-gradient: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
        --gdi-info: #3B82F6;
        --gdi-info-light: #DBEAFE;
        --gdi-info-gradient: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
        --gdi-surface: #FFFFFF;
        --gdi-surface-secondary: #F8FAFC;
        --gdi-surface-tertiary: #F1F5F9;
        --gdi-text-primary: #111827;
        --gdi-text-secondary: #475569;
        --gdi-text-muted: #9CA3AF;
        --gdi-border: #E2E8F0;
        --gdi-border-light: #F1F5F9;
        --gdi-overlay: rgba(15, 23, 42, 0.65);
        --gdi-background: #FFFFFF;
      }
      
      :host([data-gdi-theme="dark"]) {
        --gdi-primary: ${primaryColor};
        --gdi-primary-light: #60A5FA;
        --gdi-primary-dark: #2563EB;
        --gdi-primary-gradient: linear-gradient(135deg, #0F172A 0%, #1D4ED8 100%);
        --gdi-success-light: #064E3B;
        --gdi-warning-light: #78350F;
        --gdi-error-light: #7F1D1D;
        --gdi-info-light: #1E3A8A;
        --gdi-surface: #0F172A;
        --gdi-surface-secondary: #1E293B;
        --gdi-surface-tertiary: #334155;
        --gdi-text-primary: #F8FAFC;
        --gdi-text-secondary: #CBD5E1;
        --gdi-text-muted: #94A3B8;
        --gdi-border: #334155;
        --gdi-border-light: #475569;
        --gdi-overlay: rgba(0, 0, 0, 0.75);
        --gdi-background: #0F172A;
      }
      
      :host {
        all: initial;
        pointer-events: none;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        font-size: 13px !important;
        line-height: 1.5 !important;
        text-align: left !important;
        color: var(--gdi-text-primary) !important;
        text-transform: none !important;
        letter-spacing: normal !important;
        font-weight: 400 !important;
      }
      *, *::before, *::after { box-sizing: border-box; }
      input, textarea, select, button { font-family: inherit; color: inherit; margin: 0; }
      h1, h2, h3, h4, h5, h6, p, ul, ol, li, figure { margin: 0; padding: 0; }
      ul, ol { list-style: none; }
      a { text-decoration: none; }
      table { border-collapse: collapse; border-spacing: 0; }
      .gdi-modal-overlay, .gdi-pointer-auto { pointer-events: auto; }
      .gdi-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
      .gdi-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .gdi-scrollbar::-webkit-scrollbar-thumb { background: var(--gdi-border); border-radius: 4px; }
      .gdi-scrollbar::-webkit-scrollbar-thumb:hover { background: var(--gdi-primary); }
    `;
    shadow.appendChild(gdiCSS);
    view.applyTheme = () => {
      const dark = !!settings.darkMode, primary = safeColor(settings.themePrimary,defaults.themePrimary);
      host.setAttribute('data-gdi-theme',dark ? 'dark' : 'light');
      host.style.setProperty('--gdi-primary',primary,'important');
      host.style.setProperty('--gdi-primary-gradient',`linear-gradient(135deg,${dark ? '#0F172A' : '#1B2A4A'},${primary})`,'important');
      host.style.setProperty('--gdi-accent',safeColor(settings.themeAccent,defaults.themeAccent),'important');
      const fonts={sans:'system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif',mono:'ui-monospace,monospace',serif:'Georgia,serif',rounded:'ui-rounded,system-ui,sans-serif'};
      host.style.setProperty('--w-font',fonts[settings.uiFont]||fonts.sans);
      host.setAttribute('data-density',['compact','comfortable','spacious'].includes(settings.uiDensity)?settings.uiDensity:'comfortable');
      host.setAttribute('data-motion',settings.uiAnimations==='none'?'none':settings.uiAnimations==='fast'?'fast':'standard');
    };
    view.applyTheme();

    // ─── Widget CSS ───
    const widgetCSS = document.createElement('style');
    widgetCSS.textContent = `
      :host { --w-transition:180ms ease; --w-gap:8px; --w-pad:9px; --w-btn:36px; --w-teal:#0f766e; --w-violet:#6d28d9; --w-red:#b91c1c; --w-green:#047857; --w-amber:#92400e; }
      :host([data-gdi-theme="dark"]) {--w-teal:#5eead4;--w-violet:#c4b5fd;--w-red:#fca5a5;--w-green:#6ee7b7;--w-amber:#fcd34d;}
      :host([data-density="compact"]) {--w-gap:5px;--w-pad:6px;--w-btn:32px;}
      :host([data-density="spacious"]) {--w-gap:11px;--w-pad:12px;--w-btn:40px;}
      :host([data-motion="none"]) {--w-transition:0ms;}
      :host([data-motion="fast"]) {--w-transition:90ms ease;}
      .dock-wrapper {width:${100/widgetScale}%;transform-origin:left ${widgetPosition};transform:scale(${widgetScale});opacity:${widgetOpacity};transition:transform var(--w-transition),opacity var(--w-transition);font-family:var(--w-font,system-ui,sans-serif);}
      .dock-wrapper:hover,.dock-wrapper:focus-within{opacity:1;}
      .dock-container {position:relative;pointer-events:auto;background:var(--gdi-surface);color:var(--gdi-text-primary);border-${widgetPosition==='top'?'bottom':'top'}:1px solid var(--gdi-border);box-shadow:0 7px 24px #0f172a20;display:grid;grid-template-columns:minmax(180px,auto) minmax(0,1fr) auto;gap:var(--w-gap);align-items:center;padding:var(--w-pad) 12px;white-space:nowrap;border-${widgetPosition==='top'?'top':'bottom'}:3px solid var(--gdi-accent);}
      .left-section{display:flex;align-items:center;gap:8px;min-width:0;}
      .brand-mark{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:var(--gdi-primary-gradient);color:white;box-shadow:0 3px 10px #0f172a30;}
      .brand-mark svg{width:23px;height:23px;}
      .domain-block{min-width:0;display:flex;flex-direction:column;gap:3px;max-width:185px;}
      .domain-lbl{display:block;overflow:hidden;text-overflow:ellipsis;font-size:13px;font-weight:800;line-height:1.25;}
      .role-badge{font-size:10px;font-weight:650;color:var(--gdi-text-secondary);line-height:1.1;}
      #banner-pill{max-width:170px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;border:1px solid transparent;text-align:center;}
      .status-pill{font-size:11px;font-weight:750;line-height:1.2;padding:6px 9px;border-radius:7px;display:inline-flex;align-items:center;gap:4px;}
      .deja-fresh{color:var(--w-green);background:color-mix(in srgb,#10b981 13%,var(--gdi-surface));}
      .deja-known,.deja-used{color:var(--w-violet);background:color-mix(in srgb,#8b5cf6 13%,var(--gdi-surface));}
      .deja-pbn{color:var(--w-red);background:color-mix(in srgb,#ef4444 13%,var(--gdi-surface));}
      .deja-approved,.deja-outreached,.deja-closed{color:var(--w-teal);background:color-mix(in srgb,#0d9488 13%,var(--gdi-surface));}
      .stat-group{min-width:0;display:flex;align-items:stretch;gap:5px;overflow-x:auto;scrollbar-width:thin;padding:2px 0;}
      .stat{display:flex;flex-direction:column;justify-content:center;gap:3px;flex:1 0 auto;min-width:52px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;padding:5px 8px;}
      .lbl{font-size:10px;font-weight:650;color:var(--gdi-text-secondary);line-height:1;}.badge,.index-score{font-size:13px;font-weight:780;line-height:1.2;}
      .badge-pass,.index-score.excellent{color:var(--w-green)}.badge-fail,.index-score.poor{color:var(--w-red)}.badge-warn,.index-score.warning{color:var(--w-amber)}.index-score.good{color:var(--w-teal)}
      .sep{display:none}.btn-group{display:flex;align-items:center;gap:5px;min-width:0;}.action-scroll{display:flex;gap:5px;align-items:center;min-width:0;overflow-x:auto;scrollbar-width:thin;padding:3px 0;}
      .icon-btn{font:650 12px var(--w-font,system-ui,sans-serif);background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);border-radius:8px;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:var(--w-btn);padding:6px 9px;cursor:pointer;flex:none;white-space:nowrap;transition:background var(--w-transition),border-color var(--w-transition);}
      .icon-btn:hover:not(:disabled){border-color:var(--gdi-primary);background:color-mix(in srgb,var(--gdi-primary) 9%,var(--gdi-surface));}
      .icon-btn:disabled{opacity:.55;cursor:not-allowed;}.icon-btn[hidden]{display:none!important;}.w-icon{flex:none;}
      #eye-btn,#seo-btn{background:var(--gdi-primary-gradient);color:white;border-color:transparent;} #hl-btn,#outreach-mark-btn{color:var(--w-teal)}#haggle-btn{color:var(--w-violet)}#email-btn{color:var(--w-teal)}#pbn-btn{color:var(--w-red)}
      #recheck-btn,#min-btn{padding:6px 9px;}#recheck-btn span,#min-btn span{display:none;}
      .seo-banner-container{grid-column:1/-1;display:flex;gap:5px;overflow-x:auto;scrollbar-width:thin;align-items:center;}.seo-banner-container:empty{display:none;}.seo-banner-container .status-pill{flex:none;font-size:10px;padding:3px 7px;}
      .seo-fatal{background:var(--gdi-error-light);color:var(--w-red)}.seo-warn{background:var(--gdi-warning-light);color:var(--w-amber)}.seo-info,.seo-schema{background:var(--gdi-surface-tertiary);color:var(--gdi-text-secondary)}
      .dock-container :focus-visible{outline:2px solid var(--gdi-primary);outline-offset:1px;}.dock-wrapper.scroll-hidden{transform:scale(${widgetScale}) translateY(${widgetPosition==='top'?'-120%':'120%'});opacity:0;pointer-events:none;}.scroll-hidden .dock-container{pointer-events:none;}
      .dock-wrapper:has(.minimized){width:100%;transform:none;}.dock-container.minimized{position:fixed;${widgetPosition}:14px;right:14px;display:flex;border:1px solid var(--gdi-border);border-radius:14px;padding:5px;box-shadow:0 8px 28px #0f172a35;}.minimized .left-section,.minimized .stat-group,.minimized .seo-banner-container,.minimized .action-scroll,.minimized #recheck-btn{display:none!important;}.minimized #min-btn span{display:inline;}.minimized #min-btn{background:var(--gdi-primary-gradient);color:white;border:0;padding:8px 14px;}
      .loading-spinner{display:inline-block;width:12px;height:12px;border:2px solid var(--gdi-border);border-top-color:var(--gdi-primary);border-radius:50%;animation:w-spin .8s linear infinite;}@keyframes w-spin{to{transform:rotate(360deg)}}
      @media(max-width:${Math.round(1350*widgetScale)}px){.dock-container{grid-template-columns:minmax(0,1fr) minmax(0,auto);}.stat-group{grid-row:2;grid-column:1/-1;}.seo-banner-container{grid-row:3;}.btn-group{max-width:100%;}.domain-block{max-width:155px;}}
      @media(max-width:${Math.round(780*widgetScale)}px){.dock-container{grid-template-columns:minmax(0,1fr);gap:4px;padding:6px 8px;}.left-section{grid-row:1;padding-right:90px;}.left-section #banner-pill{flex-shrink:0;max-width:118px;}.domain-block{flex:1;}.role-badge{overflow:hidden;text-overflow:ellipsis;}.btn-group{grid-row:3;max-width:100%;}.stat-group{grid-row:2;}.seo-banner-container{grid-row:4;}.action-scroll{flex:1;}#min-btn,#recheck-btn{position:absolute;top:6px;}#min-btn{right:8px;}#recheck-btn{right:48px;}.minimized #min-btn{position:static;}.brand-mark{width:32px;height:32px;}.domain-block{max-width:120px;}.status-pill{font-size:10px;}}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important;}}
    `;
    shadow.appendChild(widgetCSS);
    // ─── LOAD DATABASE & BUILD DOCK ───
    // Keep CRM display current without rebuilding or closing an open draft.
    function readCrm() {
      const matches = item => domainOf(item) === currentDomain;
      const db = prefs.linktoolDB || {};
      history = Object.entries(db).filter(([key])=>cleanHost(key)===currentDomain).flatMap(([,rows])=>asList(rows)).filter(Array.isArray);
      history.sort((a,b)=>(Date.parse(b[2])||0)-(Date.parse(a[2])||0));
      if (!history.length) history = null;
      [displayPrice,clientName] = history?.[0] || ['-', ''];
      isPbn = asList(prefs.pbnBlacklist).some(matches); isApproved = asList(prefs.approvedSites).some(matches);
      isOutreached = asList(prefs.outreachedSites).some(matches);
      domainClosedDeals = asList(prefs.closedDeals).filter(matches); closedDeal = domainClosedDeals[0];
    }
    readCrm();
    {
      const essentials = currentRole === 'link-builder' ? getEssentialPages() : null;
      const socials = currentRole === 'link-builder' && hasSocialMedia();
      
      const seo = currentRole === 'senior-seo' ? getQuickSEO() : null;
      const quickEmails = currentRole === 'link-builder' ? getEmails() : [];

      let statsHTML = '';
      if (currentRole === 'senior-seo') {
        statsHTML = `
          <div class="stat"><span class="lbl">Index signals</span><span id="gdi-index-badge" class="badge"><span class="loading-spinner"></span></span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Canonical</span><span class="badge ${seo.canonicalMatch === 'Match' ? 'badge-pass' : 'badge-fail'}">${seo.canonicalMatch}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">H1</span><span class="badge ${seo.h1Count === 1 ? 'badge-pass' : 'badge-fail'}">${seo.h1Count}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Words</span><span class="badge ">${seo.wordCount.toLocaleString()}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Local score</span><span id="gdi-index-score" class="index-score warning"><span class="loading-spinner"></span></span></div>
        `;
      } else {
        statsHTML = `
          <div class="stat"><span class="lbl">About</span><span class="badge ${essentials.hasAbout ? 'badge-pass' : 'badge-fail'}">${essentials.hasAbout ? 'Yes' : 'No'}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Contact</span><span class="badge ${essentials.hasContact ? 'badge-pass' : 'badge-fail'}">${essentials.hasContact ? 'Yes' : 'No'}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Blog</span><span class="badge ${essentials.hasBlog ? 'badge-pass' : 'badge-fail'}">${essentials.hasBlog ? 'Yes' : 'No'}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Socials</span><span class="badge ${socials ? 'badge-pass' : 'badge-fail'}">${socials ? 'Yes' : 'No'}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Emails</span><span class="badge ${quickEmails.length > 0 ? 'badge-pass' : 'badge-fail'}">${quickEmails.length}</span></div>
        `;
      }

      const buttonsHTML = currentRole==='senior-seo' ?
        button('core-audit-btn','audit','Audits','Run core SEO audits')+button('seo-btn','brand','Tech Data','Technical SEO data') :
        button('hl-btn','link','Links','Highlight link attributes')+button('eye-btn','eye','Review','Review website and contacts')+button('haggle-btn','price','Haggle','Price negotiation calculator')+button('email-btn','mail','Pitch','Draft an AI outreach email')+button('outreach-mark-btn','send','Mark','Mark as outreached');
      const seniorBannersHTML=currentRole==='senior-seo'?`<div class="seo-banner-container" id="seo-banner-container">${getSeniorSEOBanners().map(b=>`<span class="status-pill ${b.class}" title="${esc(b.title)}">${esc(b.text)}</span>`).join('')}</div>`:'';
      const shell=document.createElement('div');
      shell.innerHTML=`<div class="dock-wrapper" id="dock-wrapper"><div class="dock-container" role="region" aria-label="SEO Tools Pro widget">
        <div class="left-section"><span class="brand-mark" aria-hidden="true">${icon('brand')}</span><div class="domain-block"><button type="button" id="copy-page-btn" class="domain-lbl" title="Copy current page URL" aria-label="Copy current page URL">${esc(currentDomain)}</button><span class="role-badge">${currentRole==='link-builder'?'Link Builder':'Senior SEO'} · Live widget</span></div><button type="button" id="banner-pill" class="status-pill" aria-label="View CRM website details"></button></div>
        <div class="stat-group" aria-label="Page metrics" tabindex="0">${statsHTML}</div><div class="btn-group"><div class="action-scroll" aria-label="Website actions">${buttonsHTML}${button('pbn-btn','shield','Flag','Flag or remove blacklist status')}</div>${button('recheck-btn','refresh','Recheck','Recheck page')}${button('min-btn','minimize','Minimize','Minimize SEO widget')}</div>${seniorBannersHTML}
      </div></div>`;
      shadow.append(shell.firstElementChild);
      const minBtn = shadow.getElementById('min-btn');
      shadow.getElementById('recheck-btn').addEventListener('click', () => { autoOpened=true; view.refreshSnapshot?.(); });
      view.applyTools=()=>{const disabled=asList(settings.disabledTools);for(const [id,action] of [['hl-btn','highlight-dofollow'],['core-audit-btn','core-audits']]){const btn=shadow.getElementById(id);if(btn)btn.hidden=disabled.includes(action);}};view.applyTools();
      // ─── ASYNC INDEXABILITY CHECK ───
      const runAsyncIndexabilityCheck = async () => {
        if (currentRole !== 'senior-seo') return;
        
        try {
          const version=auditVersion;
          const idxResult = await checkIndexability();
          if(version!==auditVersion)return;
          
          const indexBadge = shadow.getElementById('gdi-index-badge');
          if (signal.aborted) return;
          if (indexBadge) {
            indexBadge.className = 'badge ' + (['NOINDEX','EXPIRED'].includes(idxResult.indexState) ? 'badge-fail' : idxResult.indexState === 'NO BLOCK FOUND' ? 'badge-pass' : 'badge-warn');
            indexBadge.textContent = idxResult.indexState; indexBadge.title = idxResult.reason;
          }
          const scoreBadge = shadow.getElementById('gdi-index-score');
          if (scoreBadge) {
            scoreBadge.textContent = `${idxResult.score}/100`;
            scoreBadge.className = 'index-score';
            if (idxResult.score >= 90) { scoreBadge.classList.add('excellent'); scoreBadge.title = 'Local audit score; not verified index status'; } 
            else if (idxResult.score >= 70) { scoreBadge.classList.add('good'); scoreBadge.title = 'Local audit score; see Tech Data for findings'; } 
            else if (idxResult.score >= 50) { scoreBadge.classList.add('warning'); scoreBadge.title = 'Indexability concerns detected'; } 
            else { scoreBadge.classList.add('poor'); scoreBadge.title = 'Major indexability issues'; }
          }
          
          const bannerContainer = shadow.getElementById('seo-banner-container');
          if (bannerContainer) {
            const newBanners = getSeniorSEOBanners(idxResult);
            bannerContainer.innerHTML = newBanners.map(b => `<span class="status-pill ${b.class}" title="${esc(b.title)}">${esc(b.text)}</span>`).join('');
          }
          
        } catch (e) {
          console.error('Indexability check failed:', e);
          const indexBadge = shadow.getElementById('gdi-index-badge');
          if (indexBadge) { indexBadge.className = 'badge badge-warn'; indexBadge.textContent = '?'; indexBadge.title = 'Check failed'; }
        }
      };

      // Network probes are explicit, never triggered just by showing the widget.
      for (const id of ['gdi-index-badge','gdi-index-score']) { const el=shadow.getElementById(id);if(el){el.textContent=id==='gdi-index-badge'?'Not checked':'—';el.title='Use Check headers & robots in the inspector.';} }
      view.runIndexability = runAsyncIndexabilityCheck;

      const dock = shadow.querySelector('.dock-container');
      const dockWrapper = shadow.getElementById('dock-wrapper');
      let isMinimized = prefs.widgetMinimized || false;
      let isHiddenByScroll = false;
      
      const measure=()=>{if(signal.aborted)return; if(!isMinimized) view.dockHeight=Math.ceil(dock.getBoundingClientRect().height);togglePageShift(isMinimized,isHiddenByScroll);view.positionInspector?.();};
      measure(); const resizeObserver=new ResizeObserver(measure);resizeObserver.observe(dock);signal.addEventListener('abort',()=>resizeObserver.disconnect(),{once:true});

      // ─── SMART AUTO-HIDE ON SCROLL ───
      if (widgetSmartHide) {
        let lastScrollY = window.scrollY;
        let ticking = false;
        
        window.addEventListener('scroll', () => {
          if (!ticking) {
            window.requestAnimationFrame(() => {
              if (signal.aborted || (shadow.activeElement?.matches(':focus-visible')) || view.closeModal || view.inspectorOpen || dock.matches(':hover')) { ticking = false; return; }
              if (isMinimized) { ticking = false; return; }
              
              const currentScrollY = window.scrollY;
              // Only hide if we scroll down more than 100px from top
              if (currentScrollY > 100) {
                if (currentScrollY > lastScrollY && !isHiddenByScroll) {
                  // Scrolling DOWN -> Hide
                  isHiddenByScroll = true;
                  dockWrapper.classList.add('scroll-hidden');dock.inert=true;
                  togglePageShift(isMinimized, isHiddenByScroll);
                } else if (currentScrollY < lastScrollY && isHiddenByScroll) {
                  // Scrolling UP -> Show
                  isHiddenByScroll = false;
                  dockWrapper.classList.remove('scroll-hidden');dock.inert=false;
                  togglePageShift(isMinimized, isHiddenByScroll);
                }
              } else if (isHiddenByScroll) {
                // At top -> Show
                isHiddenByScroll = false;
                dockWrapper.classList.remove('scroll-hidden');dock.inert=false;
                togglePageShift(isMinimized, isHiddenByScroll);
              }
              
              lastScrollY = currentScrollY;
              ticking = false;
            });
            ticking = true;
          }
        }, {passive:true, signal});
      }
      // ─── PBN TOGGLE ───
      const togglePbn = () => {
        chrome.storage.local.get(['pbnBlacklist', 'approvedSites'], (res) => {
            if (storageFailed()) return;
          let list = asList(res.pbnBlacklist).map(i => typeof i === 'string' ? { domain: i } : i);
          const currentlyPbn = list.some(p => domainOf(p) === currentDomain);
          
          if (!confirm(currentlyPbn ? `Remove ${currentDomain} from the CRM blacklist? Imported Pass restrictions will also be removed.` : `Add ${currentDomain} to the CRM blacklist? This blocks new outreach from the widget.`)) return;
          if (!currentlyPbn) {
            if (asList(res.approvedSites).some(a => domainOf(a) === currentDomain)) { GDI.showNotification('Site is Approved! Remove it first.', 'error'); return; }
            list.push({ domain: currentDomain, date: new Date().toLocaleDateString() });
            chrome.storage.local.set({ pbnBlacklist: list }, () => { if (storageFailed()) return; updatePbnUI(true); GDI.showNotification('Added to CRM blacklist', 'error'); });
          } else {
            list = list.filter(d => domainOf(d) !== currentDomain);
            chrome.storage.local.set({ pbnBlacklist: list }, () => { if (storageFailed()) return; updatePbnUI(false); GDI.showNotification('Removed from CRM blacklist', 'info'); });
          }
        });
      };

      const updatePbnUI = (nowPbn) => {
        isPbn=nowPbn;const banner=shadow.getElementById('banner-pill');const pbnBtn=shadow.getElementById('pbn-btn');const mark=shadow.getElementById('outreach-mark-btn');const pitch=shadow.getElementById('email-btn');
        const state=nowPbn?['deja-pbn','Blacklisted']:closedDeal?['deja-closed','Closed deal']:isOutreached?['deja-outreached','Outreached']:isApproved?['deja-approved','Approved']:history?['deja-known','In Master DB']:['deja-fresh','New prospect'];
        banner.className='status-pill '+state[0];banner.textContent=state[1]+' ›';banner.title=state[1]+' · View CRM details';
        pbnBtn.innerHTML=icon('shield')+`<span>${nowPbn?'Unflag':'Flag'}</span>`;pbnBtn.title=nowPbn?'Remove blacklist status':'Add to blacklist';pbnBtn.setAttribute('aria-label',pbnBtn.title);
        if(pitch){pitch.disabled=nowPbn;pitch.title=nowPbn?'Blacklisted: pitch unavailable':'Draft an AI outreach email';pitch.setAttribute('aria-label',pitch.title);}
        if(mark){mark.disabled=nowPbn||isOutreached;mark.title=nowPbn?'Blacklisted: outreach unavailable':isOutreached?'Already outreached':'Mark as outreached';mark.setAttribute('aria-label',mark.title);}
      };
      const openCrmDetails=()=>{
        const body=GDI.createElement('div',{styles:{display:'grid',gap:'14px'}});
        const make=(tag,text,styles={})=>GDI.createElement(tag,{text,styles});
        body.append(make('div',currentDomain,{fontSize:'23px',fontWeight:'800',overflowWrap:'anywhere'}));
        const states=[['Master Database',!!history],['Approved',isApproved],['Outreached',isOutreached],['Closed Deals',!!closedDeal],['Blacklist',isPbn]];
        const badges=GDI.createElement('div',{styles:{display:'flex',flexWrap:'wrap',gap:'6px'}});
        for(const [label,yes] of states)if(yes)badges.append(make('span',label,{border:'1px solid var(--gdi-border)',background:label==='Blacklist'?'var(--gdi-error-light)':'var(--gdi-surface-secondary)',borderRadius:'8px',padding:'6px 10px',fontWeight:'700'}));
        if(!states.some(x=>x[1]))badges.append(make('span','No matching CRM records.'));body.append(badges);
        const blacklist=asList(prefs.pbnBlacklist).filter(item=>domainOf(item)===currentDomain);
        if(isPbn)body.append(make('p','Blacklisted by your CRM. This may reflect imported Pass status, not a confirmed PBN.',{color:'var(--gdi-error)',fontWeight:'650'}));
        for(const entry of blacklist){if(typeof entry==='object'&&entry){const details=[entry.reason,entry.remarks,entry.source,entry.date].filter(Boolean).join(' · ');if(details)body.append(make('p',details,{fontSize:'12px',overflowWrap:'anywhere'}));}}
        const cards=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:'8px'}});
        const accountCount=new Set((history||[]).map(h=>String(h[1]||'').trim()).filter(x=>x&&x!=='-')).size;
        for(const [label,value,color] of [['Price records',history?.length||0,'#2563EB'],['Accounts',accountCount,'#8B5CF6'],['Closed records',domainClosedDeals.length,'#0D9488']]){
          const tile=GDI.createElement('div',{styles:{border:'1px solid var(--gdi-border)',borderTop:`3px solid ${color}`,borderRadius:'10px',padding:'12px',background:`color-mix(in srgb,${color} 7%,var(--gdi-surface))`,minWidth:'0'}});
          tile.append(make('div',label,{fontSize:'11px',fontWeight:'650',color:'var(--gdi-text-secondary)',overflowWrap:'anywhere'}),make('div',String(value),{fontSize:'24px',fontWeight:'800',marginTop:'4px'}));cards.append(tile);
        }body.append(cards);
        body.append(make('h3','Pricing history',{fontSize:'15px',fontWeight:'750'}));
        if(history){const sc=GDI.createElement('div',{styles:{maxHeight:'240px',overflow:'auto',border:'1px solid var(--gdi-border)',borderRadius:'10px'}});const table=GDI.createElement('table',{styles:{width:'100%',fontSize:'13px'}});const row=(vals,header=false)=>{const tr=document.createElement('tr');vals.forEach(v=>tr.append(make(header?'th':'td',String(v??'—'),{padding:'9px',borderBottom:'1px solid var(--gdi-border)',textAlign:'left',overflowWrap:'anywhere'})));table.append(tr);};row(['Recorded price','Account','Date'],true);for(const h of history.slice(0,200))row(h.slice(0,3));sc.append(table);body.append(sc);if(history.length>200)body.append(make('p','Showing 200 entries. Open CRM for the full history.'));}else body.append(make('p','No Master DB pricing history.'));
        body.append(make('p','Recorded prices are historical observations, not current offers.',{color:'var(--gdi-text-secondary)',fontSize:'12px'}));
        const actions=GDI.createElement('div',{styles:{display:'flex',gap:'8px',flexWrap:'wrap',justifyContent:'flex-end'}});actions.append(GDI.createButton('Copy domain',()=>copy(currentDomain),{variant:'secondary',fullWidth:false}),GDI.createButton('Open CRM',()=>{chrome.runtime.sendMessage({action:'openUrl',url:chrome.runtime.getURL('database.html')}).catch(()=>GDI.showNotification('Could not open CRM','error'));},{variant:'primary',fullWidth:false}));body.append(actions);
        openModal('Website CRM details',body,{width:'650px',subtitle:'Local database snapshot · '+currentDomain});
      };
      shadow.getElementById('banner-pill').addEventListener('click',openCrmDetails);

      // ─── LINK BUILDER PANELS ───
      const openEyeTest = () => {
        const emails = getEmails(); const forms = getContactForms();
        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } });
        
        content.appendChild(GDI.createElement('div', {
          styles: { fontSize: '10px', fontWeight: '700', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
          children: [
            GDI.createElement('span', { text: 'Detected email addresses' }),
            GDI.createElement('span', { styles: { padding: '2px 8px', borderRadius: '4px', fontWeight: '700', fontSize: '10px', background: emails.length > 0 ? 'var(--gdi-success-light)' : 'var(--gdi-error-light)', color: emails.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-error)' }, text: emails.length.toString() })
          ]
        }));

        if (emails.length > 0) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-surface-secondary)', border: '1px solid var(--gdi-border)', borderRadius: '6px', padding: '10px', maxHeight: '160px', overflowY: 'auto', fontSize: '13px' },
            children: emails.map(e => GDI.createElement('div', { text: e, styles: { marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gdi-text-primary)' } }))
          }));
        } else {
          content.appendChild(GDI.createElement('div', { text: 'No emails detected.', styles: { textAlign: 'center', padding: '12px', color: 'var(--gdi-text-muted)', fontSize: '12px' } }));
        }

        content.appendChild(GDI.createElement('div', {
          styles: { fontSize: '10px', fontWeight: '700', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', justifyContent: 'space-between', marginTop: '8px' },
          children: [
            GDI.createElement('span', { text: 'Contact forms' }),
            GDI.createElement('span', { styles: { padding: '2px 8px', borderRadius: '4px', fontWeight: '700', fontSize: '10px', background: forms.length > 0 ? 'var(--gdi-success-light)' : 'var(--gdi-error-light)', color: forms.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-error)' }, text: forms.length.toString() })
          ]
        }));

        if (forms.length > 0) {
          forms.forEach(form => {
            content.appendChild(GDI.createElement('div', {
              styles: { fontSize: '11px', padding: '8px', background: 'var(--gdi-surface)', borderRadius: '6px', border: '1px solid var(--gdi-border)' },
              children: [
                GDI.createElement('div', { text: 'Contact form', styles: { fontWeight: '600', color: 'var(--gdi-text-primary)', marginBottom: '4px' } }),
                GDI.createElement('div', { text: `Action: ${form.action}`, styles: { color: 'var(--gdi-text-muted)', fontSize: '10px' } }),
                GDI.createElement('div', { text: `Fields: ${form.hasEmail ? '✅' : '❌'} Email | ${form.hasName ? '✅' : '❌'} Name`, styles: { color: 'var(--gdi-text-muted)', fontSize: '10px' } })
              ]
            }));
          });
        } else {
          content.appendChild(GDI.createElement('div', { text: 'No contact forms detected.', styles: { fontSize: '12px', color: 'var(--gdi-text-muted)', padding: '8px' } }));
        }

        content.appendChild(GDI.createElement('div', { text: 'Manual qualification checklist', styles: { fontSize: '10px', fontWeight: '700', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '8px' } }));
        const chkDesign = GDI.createToggle({ label: 'Reviewed layout and site identity' });
        const chkGrammar = GDI.createToggle({ label: 'Reviewed content quality and relevance' });
        const chkOutbound = GDI.createToggle({ label: 'Reviewed outbound links' });
        content.appendChild(chkDesign.wrapper); content.appendChild(chkGrammar.wrapper); content.appendChild(chkOutbound.wrapper);

        const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginTop: '8px' } });
        if(emails.length) actions.appendChild(GDI.createButton('Copy detected emails',()=>copy(emails.join('\n')),{variant:'secondary',fullWidth:true}));
        actions.appendChild(GDI.createButton('Approve website', () => {
          if (!chkDesign.input.checked || !chkGrammar.input.checked || !chkOutbound.input.checked) { GDI.showNotification('Please verify all manual checks.', 'error'); return; }
          chrome.storage.local.get(crmKeys, (res) => {
            if (storageFailed()) return;
            if (asList(res.pbnBlacklist).some(p => domainOf(p) === currentDomain)) { GDI.showNotification('Site is on PBN Blacklist! Unflag it first.', 'error'); return; }
            if (asList(res.outreachedSites).some(a=>domainOf(a)===currentDomain)||asList(res.closedDeals).some(a=>domainOf(a)===currentDomain)||Object.keys(res.linktoolDB||{}).some(key=>cleanHost(key)===currentDomain)) {GDI.showNotification('This site already has CRM history. Review it in the database first.','warning');return;}
            let list = asList(res.approvedSites);
            if (list.some(a => domainOf(a) === currentDomain)) { GDI.showNotification('Site already approved.', 'info'); return; }
            const emails = getEmails();
            list.push({ domain: currentDomain, emails: emails.join(', ') || 'No email', date: new Date().toLocaleDateString(), status: 'Pending' });
            chrome.storage.local.set({ approvedSites: list }, () => { if (storageFailed()) return; isApproved = true; updatePbnUI(false); GDI.showNotification('Approved!', 'success'); });
          });
        }, { variant: 'success', fullWidth: true }));
        content.appendChild(actions);

        openModal('Website qualification', content, { width:'590px', subtitle:'Link Builder · Manual review' });
      };

      const openHaggle = () => {
        const intel = getPriceIntelligence(history, domainClosedDeals);
        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } });
        
        if (intel) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-surface)', border: '1px solid var(--gdi-border)', borderRadius: '6px', padding: '10px', fontSize: '11px', color: 'var(--gdi-text-secondary)' },
            children: [
              GDI.createElement('div', { text: '📊 Price Intelligence', styles: { fontWeight: '700', marginBottom: '6px', fontSize: '10px', textTransform: 'uppercase', color: 'var(--gdi-text-muted)' } }),
              GDI.createElement('div', { text: `Average: $${intel.average}`, styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '4px' } }),
              GDI.createElement('div', { text: `Lowest: $${intel.lowest}`, styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: 'var(--gdi-success)' } }),
              GDI.createElement('div', { text: `Highest: $${intel.highest}`, styles: { display: 'flex', justifyContent: 'space-between', color: 'var(--gdi-error)' } }),
              GDI.createElement('div', { text: `Positive price observations: ${intel.count} · ${intel.source}`, styles: { display: 'flex', justifyContent: 'space-between', marginTop: '4px', borderTop: '1px solid var(--gdi-border-light)', paddingTop: '4px', fontStyle: 'italic' } })
            ]
          }));
        }

        const { wrapper: inputWrap, input } = GDI.createInputField({ label: 'Asking price (USD)', type: 'number', placeholder: '150' });
        content.appendChild(inputWrap);
        const resultDiv = GDI.createElement('div', { styles: { display: 'none', marginTop: '8px' } });
        content.appendChild(resultDiv);

        content.appendChild(GDI.createButton('💬 Calculate', () => {
          const ask = parseFloat(input.value) || 0;
          if (!Number.isFinite(ask) || ask < 0.01) { GDI.showNotification('Enter a valid price', 'warning'); return; }
          let target = Math.max(0.01,Math.min(ask,Math.round((intel ? intel.average * 0.8 : ask * 0.5)*100)/100));
          resultDiv.style.display = 'block'; resultDiv.innerHTML = '';
          resultDiv.appendChild(GDI.createElement('div', { styles: { fontSize: '24px', fontWeight: '800', color: 'var(--gdi-success)', textAlign: 'center', marginBottom: '8px' }, text: `$${target}` }));
          resultDiv.appendChild(GDI.createButton('📋 Copy Reply', () => {
            copy(`Hi,\nThanks for the rates! Our budget is tight. Would you consider $${target}?\n\nPlease let me know if that works for you.`);

          }, { variant: 'primary', fullWidth: true }));
        }, { variant: 'primary', fullWidth: true }));

        content.prepend(GDI.createElement('p',{text:'Estimates assume stored numeric quotes are in USD. Master DB prices take precedence over Closed Deals to avoid double-counting. Review before sending.',styles:{fontSize:'12px',color:'var(--gdi-text-secondary)'}}));openModal('Negotiation calculator', content, {width:'520px',subtitle:'Link Builder · Historical pricing'});
      };

      const openEmail = () => {
        const emails = getEmails();
        const domain = window.location.hostname.replace(/^www\./, '');
        const pageTitle = document.title || '';
        const h1 = document.querySelector('h1')?.textContent?.trim() || pageTitle;
        const bodyText = pageText().replace(/\s+/g, ' ').substring(0, 3000);
        
        let author = 'Webmaster';
        const authorSelectors = ['.author', '[rel="author"]', '.byline', '.post-author', '.entry-author'];
        for (const selector of authorSelectors) {
          const el = document.querySelector(selector);
          if (el && el.textContent.trim()) { author = el.textContent.replace(/by/i, '').trim(); break; }
        }

        let topicFocus = h1.toLowerCase().replace(/^(how to|the ultimate guide to|best|top \d+|what is|why)\s+/i, '').trim();
        if (topicFocus.length > 50) topicFocus = topicFocus.substring(0, 50) + '...';
        if (!topicFocus || topicFocus.length < 3) topicFocus = 'your recent content topics';

        const defaultOffers = {
            guest_post: `An expert guest article expanding on ${topicFocus}`,
            link_insertion: `A highly relevant data-driven resource to add to your post about ${topicFocus}`,
            networking: `Connecting to share industry insights regarding ${topicFocus}`,
            broken_link: `A high-quality replacement resource for a dead link on your site`
        };

        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } });
        content.appendChild(GDI.createElement('div', { text: `🎯 Detected Contact: ${emails.length > 0 ? emails[0] : 'None found'}`, styles: { fontSize: '12px', fontWeight: '600', color: 'var(--gdi-primary)', marginBottom: '4px' } }));

        const typeSelect = GDI.createSelect({
          label: 'What are you pitching?',
          options: [
            { value: 'guest_post', label: '✍️ Guest Post Contribution' },
            { value: 'link_insertion', label: '🔗 Link Insertion / Resource Addition' },
            { value: 'networking', label: '🤝 General Networking / Intro' },
            { value: 'broken_link', label: '🚨 Broken Link Replacement' }
          ],
          defaultValue: 'guest_post'
        });

        const { wrapper: offerWrap, input: offerInput } = GDI.createInputField({ label: 'Your Offer (Auto-filled based on page content)', defaultValue: defaultOffers['guest_post'] });
        typeSelect.select.addEventListener('change', (e) => { offerInput.value = defaultOffers[e.target.value] || defaultOffers['guest_post']; });

        content.appendChild(typeSelect.wrapper); content.appendChild(offerWrap);

        const { wrapper: emailWrapper, textarea } = GDI.createTextarea({ label: '✍️ Generated Email', rows: 10, defaultValue: 'Review your auto-filled offer above and click Generate...' });
        content.appendChild(emailWrapper);

        const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' } });
        
        const generateAiBtn = GDI.createButton('🪄 Read Page & Write Email', () => {
          if(isPbn){GDI.showNotification('This website is blacklisted. Pitch generation is blocked.','warning');return;}
          generateAiBtn.textContent = '⏳ Reading Article & Thinking...'; generateAiBtn.disabled = true;
          const offer = offerInput.value.trim() || 'a mutually beneficial content collaboration';
          
          chrome.storage.sync.get({ personas: [] }, (settings) => {
            if (storageFailed()) { generateAiBtn.disabled = false; generateAiBtn.textContent = 'Retry pitch'; return; }
              const personas = settings.personas || [];
              let activeP = personas.find(p => p.isActive);
              if (!activeP && personas.length > 0) activeP = personas[0];
              const senderName = activeP ? activeP.name : 'A fellow marketer';

              const prompt = `You are an expert SEO Outreach Specialist. Write a complete, short, and highly personalized cold email.
              MY INFO: Name: ${senderName} | Offer: ${offer}
              PROSPECT INFO: Site: ${domain} | Author Name: ${author} | Topic: ${h1} | Content Snippet: ${bodyText}
              REQUIRED FORMAT: Subject: [Write a short, catchy subject line here]
              Hi ${author},
              [Write exactly 1 sentence complimenting a specific detail from their Content Snippet]. 
              [Write exactly 1 sentence mentioning your Offer and asking if they accept contributions].
              Best regards, ${senderName}
              INSTRUCTIONS: Output the FULL email matching the format above. Keep it casual. Do NOT offer to send a draft.`;

              chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 2500 }, (response) => {
                if(signal.aborted||!content.isConnected)return;
                generateAiBtn.textContent = 'Regenerate Pitch'; generateAiBtn.disabled = false;
                if (chrome.runtime.lastError || !response || !response.success) { GDI.showNotification(response?.error || '❌ Failed to generate email.', 'error'); return; }
                textarea.value = String(response.text || '').replace(/```/g, '').trim();
                GDI.showNotification('✅ Personalized Pitch Generated!', 'success');
              });
          });
        }, { variant: 'primary', fullWidth: true });

        content.appendChild(GDI.createElement('p', {text:'Generate sends the page title, author, a text excerpt, your offer and sender name to the configured AI provider. It does not send an email.'}));
        actions.appendChild(generateAiBtn);
        actions.appendChild(GDI.createButton('📋 Copy Email', () => {
          copy(textarea.value);
        }, { variant: 'secondary', fullWidth: true }));
        content.appendChild(actions);

        openModal('🪄 AI Personalized Outreach', content, { renderTo: shadow, width: '560px', icon: '🪄' });
      };

      // ─── SENIOR SEO PANEL (COMPLETE WITH ACCURATE INDEX DATA) ───
      const openSEO = async () => {
        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '8px' } });
        content.appendChild(GDI.createElement('div', { text: '⏳ Gathering deep technical data & checking indexability...', styles: { textAlign: 'center', padding: '20px', color: 'var(--gdi-text-muted)', fontSize: '12px' } }));
        const { close } = openModal('Technical SEO overview', content, {width:'740px',subtitle:'Senior SEO · Rendered page signals'});

        const dSEO = await extractDeepSEOData();
        const idxResult = dSEO.indexabilityResult;
        if (signal.aborted || !content.isConnected) return;
        const techStack = detectTechStack();
        
        content.innerHTML = '';
        
        const statRow = (label, value, status, tooltip = '') => GDI.createElement('div', {
          styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--gdi-surface-secondary)', borderRadius: '6px', fontSize: '13px', gap:'16px', overflowWrap:'anywhere', border: '1px solid var(--gdi-border)' },
          attrs: tooltip ? { title: tooltip } : {},
          children: [
            GDI.createElement('span', { text: label, styles: { color: 'var(--gdi-text-muted)', fontWeight: '600' } }),
            GDI.createElement('span', { text: value, styles: { fontWeight: '700', color: `var(--gdi-${status})` } })
          ]
        });

        // Indexability Section
        content.appendChild(GDI.createElement('div', { text: 'Indexability signals', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Local audit score (heuristic)', `${idxResult.score}/100`, idxResult.score >= 90 ? 'success' : idxResult.score >= 70 ? 'info' : 'warning'));
        content.appendChild(statRow('Googlebot signals', idxResult.indexState, idxResult.isNoindex ? 'error' : idxResult.indexState === 'NO BLOCK FOUND' ? 'success' : 'warning', idxResult.reason));
        content.appendChild(statRow('Meta Robots', idxResult.directivesText || 'Not set', idxResult.isNoindex ? 'error' : 'success'));
        content.appendChild(statRow('X-Robots-Tag (HTTP)', idxResult.xRobotsTagChecked ? (idxResult.xRobotsTag || 'None detected') : 'Not verified', idxResult.xRobotsTagChecked ? 'info' : 'warning'));
        content.appendChild(statRow('Robots.txt', idxResult.robotsText, !idxResult.robotsTxtChecked ? 'warning' : idxResult.robotsTxtDisallowed ? 'error' : 'success'));
        content.appendChild(statRow('Canonical', idxResult.canonicalUrl || 'Missing', idxResult.canonicalSelfReferencing ? 'success' : 'warning', idxResult.canonicalUrl ? `Points to: ${idxResult.canonicalUrl}` : 'No canonical tag found'));

        if (idxResult.issues.length > 0) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-error-light)', border: '1px solid var(--gdi-error)', borderRadius: '8px', padding: '10px', marginTop: '4px' },
            children: [
              GDI.createElement('div', { text: 'Critical issues', styles: { fontWeight: '700', color: 'var(--gdi-error)', fontSize: '11px', marginBottom: '6px' } }),
              ...idxResult.issues.map(issue => GDI.createElement('div', { text: `• ${issue}`, styles: { fontSize: '11px', color: 'var(--gdi-text-primary)', marginBottom: '3px', paddingLeft: '4px' } }))
            ]
          }));
        }
        
        if (idxResult.warnings.length > 0) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-warning-light)', border: '1px solid var(--gdi-warning)', borderRadius: '8px', padding: '10px', marginTop: '4px' },
            children: [
              GDI.createElement('div', { text: 'Review warnings', styles: { fontWeight: '700', color: 'var(--gdi-warning)', fontSize: '11px', marginBottom: '6px' } }),
              ...idxResult.warnings.map(warning => GDI.createElement('div', { text: `• ${warning}`, styles: { fontSize: '11px', color: 'var(--gdi-text-primary)', marginBottom: '3px', paddingLeft: '4px' } }))
            ]
          }));
        }

        // Meta & On-Page
        content.appendChild(GDI.createElement('div', { text: 'Metadata & on-page', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        const seo = getQuickSEO();
        content.appendChild(statRow('Title Tag', `${seo.titleLength} chars`, seo.titleLength >= 50 && seo.titleLength <= 60 ? 'success' : 'warning'));
        content.appendChild(statRow('Meta Desc', seo.metaDescLength ? `${seo.metaDescLength} chars` : 'Missing', seo.metaDescLength >= 120 && seo.metaDescLength <= 160 ? 'success' : 'error'));
        content.appendChild(statRow('Lang Attr', seo.langAttr, seo.langAttr !== 'Missing' ? 'success' : 'error'));

        // Structure
        content.appendChild(GDI.createElement('div', { text: 'Page structure', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Headings', `H1:${seo.h1Count} | H2:${dSEO.h2Count} | H3:${dSEO.h3Count}`, seo.h1Count === 1 ? 'success' : 'error'));
        content.appendChild(statRow('DOM Elements', dSEO.domSize.toLocaleString(), dSEO.domSize < 1500 ? 'success' : dSEO.domSize > 3000 ? 'error' : 'warning'));
        content.appendChild(statRow('Schema Detected', dSEO.schemaDisplay, dSEO.schemaDisplay !== 'None Detected' ? 'success' : 'warning'));

        // Tech Stack
        content.appendChild(GDI.createElement('div', { text: 'Detected technologies', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(GDI.createElement('div', {
          styles: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
          children: techStack.map(t => GDI.createElement('span', { html: `${t.icon} <b>${t.name}</b> <span style="opacity:0.6;font-size:9px;margin-left:4px;text-transform:uppercase;">${t.type}</span>`, styles: { padding: '6px 12px', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', borderRadius: '6px', fontSize: '11px', border: '1px solid var(--gdi-border)', display: 'inline-flex', alignItems: 'center', gap: '4px' } }))
        }));

        // Links & Media
        content.appendChild(GDI.createElement('div', { text: 'Links & media', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Missing Alt Text', `${dSEO.imagesWithoutAlt} / ${dSEO.totalImages}`, dSEO.imagesWithoutAlt === 0 ? 'success' : 'error'));
        content.appendChild(statRow('Links (Int / Ext)', `${dSEO.internalLinks} / ${dSEO.externalLinks}`, 'success'));
        content.appendChild(statRow('NoFollow Links', dSEO.nofollowLinks.toString(), dSEO.nofollowLinks > 0 ? 'warning' : 'success'));

        // Performance
        content.appendChild(GDI.createElement('div', { text: 'Social & performance', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Social Cards (OG)', dSEO.ogStatus, dSEO.ogStatus === 'Tags present' ? 'success' : dSEO.ogStatus === 'Partial Setup' ? 'warning' : 'error'));
        content.appendChild(statRow('Reading Time', `~${seo.readingTime} min`, 'success'));
        content.appendChild(statRow('Load Time', dSEO.loadTimeSec, parseFloat(dSEO.loadTimeSec) < 2.5 ? 'success' : 'warning'));

        // Actions
        const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginTop: '12px' } });
        btnRow.appendChild(GDI.createButton('📊 View Full Page Report', () => { close(); openFullSEOReport(); }, { variant: 'primary', fullWidth: true }));
        btnRow.appendChild(GDI.createButton('Copy audit summary', () => copy([
          `SEO review: ${location.href}`, `Checked: ${idxResult.checkedAt}`, `Googlebot signals: ${idxResult.indexState}`,
          idxResult.reason, `Page HEAD: ${idxResult.httpStatus ?? 'Unavailable'}`, `Robots.txt: ${idxResult.robotsText}`,
          `Canonical: ${idxResult.canonicalUrl || 'Missing'}`, `Meta: ${idxResult.directivesText}`, `Score: ${idxResult.score}/100 (local heuristic)`,
          ...idxResult.issues, ...idxResult.warnings].join('\n')), {variant:'secondary'}));
        content.appendChild(btnRow);
      };

      // ─── FULL PAGE SEO REPORT GENERATOR (SEOQUAKE STYLE) ───
      const openFullSEOReport = () => {
        const title = document.title;
        const metaDesc = document.querySelector('meta[name="description"]')?.content || '';
        const canonical = document.querySelector('link[rel~="canonical" i]')?.href || '';
        const wordCount = (pageText().match(/[\p{L}\p{N}]+/gu) || []).length;
        
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({ tag: h.tagName.toUpperCase(), text: h.textContent.trim().substring(0, 100) }));
        const images = Array.from(document.querySelectorAll('img')).map(img => ({ src: img.src || img.currentSrc || '', alt: img.getAttribute('alt'), isMissingAlt: !img.hasAttribute('alt') }));
        const links = Array.from(document.querySelectorAll('a[href]')).map(a => {
          let isInternal = false;
          try { isInternal = new URL(a.href, location.origin).hostname === location.hostname; } catch(e) {}
          return { href: a.href, text: a.textContent.trim().substring(0, 60), isInternal, isNofollow: a.relList?.contains('nofollow') };
        });

        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
        content.appendChild(GDI.createToolHeader('📊 Full Page SEO Report', 'Comprehensive on-page diagnosis & architecture', window.DESIGN_TOKENS.colors.primaryGradient));

        const idxResult = lastAudit;
        const topRow = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--gdi-border)', marginBottom: '16px', padding: '0 8px', flexShrink: '0' } });
        const tabsContainer = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' } });
        
        const exportBtn = GDI.createButton('📥 Export CSV', () => {
          const rows = [['Category','Type','Detail 1','Detail 2']];
          const row = (category,type,a,b='') => rows.push([category,type,a,b]);
          if (idxResult) {
            row('Indexability','Local audit score',idxResult.score + '/100'); row('Indexability','Googlebot signals',idxResult.indexState,idxResult.reason);
            row('Indexability','Page HEAD',idxResult.httpStatus ?? 'Unavailable'); row('Indexability','Meta robots',idxResult.directivesText);
            row('Indexability','X-Robots-Tag',idxResult.xRobotsTagChecked ? idxResult.xRobotsTag || 'None detected' : 'Not verified');
            row('Indexability','Robots.txt',idxResult.robotsText); row('Indexability','Checked at',idxResult.checkedAt);
            idxResult.issues.forEach(v => row('Indexability','Issue',v)); idxResult.warnings.forEach(v => row('Indexability','Warning',v));
          }
          row('Overview','URL',location.href); row('Overview','Title', title); row('Overview','Meta Description',metaDesc);
          row('Overview','Canonical',canonical); row('Overview','Word Count',wordCount);
          headings.forEach(h => row('Heading',h.tag,h.text)); images.forEach(i => row('Image',i.isMissingAlt?'Missing Alt':'Has Alt',i.src,i.alt));
          links.forEach(l => row('Link',l.isInternal?'Internal':'External',l.href,l.text));
          const cell = v => { let x = String(v ?? ''); if (/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g,'""') + '"'; };
          const csv = rows.map(line => line.map(cell).join(',')).join('\r\n');
          const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const a = GDI.createElement('a'); a.href = url; a.download = `seo-report-${window.location.hostname.replace('www.', '')}-${new Date().toISOString().split('T')[0]}.csv`;
          shadow.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); GDI.showNotification('✅ CSV Exported!', 'success');
        }, { variant: 'secondary', size: 'sm', fullWidth: false });
        exportBtn.style.marginBottom = '4px';

        const panelsContainer = GDI.createElement('div', { styles: { flex: '1', overflowY: 'auto', padding: '0 8px' }, attrs: { className: 'gdi-scrollbar' } });

        const tabs = [
          { id: 'overview', name: 'ℹ️ Overview' },
          { id: 'indexability', name: '🔍 Indexability' },
          { id: 'headings', name: `📑 Headings (${headings.length})` },
          { id: 'images', name: `🖼️ Images (${images.length})` },
          { id: 'links', name: `🔗 Links (${links.length})` }
        ];

        const tabBtns = []; const tabPanels = {};

        tabs.forEach((tab, index) => {
          const btn = GDI.createElement('button', {
            styles: { padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: index === 0 ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)', borderBottom: `3px solid ${index === 0 ? 'var(--gdi-primary)' : 'transparent'}`, transition: 'all 0.2s' },
            text: tab.name
          });
          const panel = GDI.createElement('div', { styles: { display: index === 0 ? 'block' : 'none' } });
          btn.addEventListener('click', () => {
            tabBtns.forEach(b => { b.style.color = 'var(--gdi-text-secondary)'; b.style.borderBottomColor = 'transparent'; });
            btn.style.color = 'var(--gdi-primary)'; btn.style.borderBottomColor = 'var(--gdi-primary)';
            Object.values(tabPanels).forEach(p => p.style.display = 'none');
            panel.style.display = 'block';
          });
          tabsContainer.appendChild(btn); panelsContainer.appendChild(panel);
          tabBtns.push(btn); tabPanels[tab.id] = panel;
        });

        topRow.appendChild(tabsContainer); topRow.appendChild(exportBtn);
        content.appendChild(topRow); content.appendChild(panelsContainer);

        // Overview Panel
        tabPanels['overview'].innerHTML = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">URL</div>
              <div style="font-size:13px;word-break:break-all;color:var(--gdi-text-primary);">${esc(window.location.href)}</div>
            </div>
            <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Title (${title.length})</div>
              <div style="font-size:14px;font-weight:600;color:${title.length >= 30 && title.length <= 60 ? 'var(--gdi-success)' : 'var(--gdi-warning)'}">${esc(title || 'Missing')}</div>
            </div>
            <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Meta Description (${metaDesc.length})</div>
              <div style="font-size:13px;color:${metaDesc.length >= 120 && metaDesc.length <= 160 ? 'var(--gdi-success)' : 'var(--gdi-warning)'}">${esc(metaDesc || 'Missing')}</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Canonical</div>
                <div style="font-size:13px;word-break:break-all;color:var(--gdi-text-primary);">${esc(canonical || 'Missing')}</div>
              </div>
              <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Word Count</div>
                <div style="font-size:14px;font-weight:600;color:var(--gdi-text-primary);">${wordCount.toLocaleString()} words</div>
              </div>
            </div>
          </div>
        `;

        // Indexability Panel (FIXED THE DARK TEXT HARDCODES HERE)
        if (idxResult) {
          let idxHtml = '<div style="display:flex;flex-direction:column;gap:12px;">';
          
          const scoreColor = idxResult.score >= 90 ? 'var(--gdi-success)' : idxResult.score >= 70 ? 'var(--gdi-info)' : idxResult.score >= 50 ? 'var(--gdi-warning)' : 'var(--gdi-error)';
          idxHtml += `
            <div style="padding:16px;background:var(--gdi-surface-secondary);border:2px solid ${scoreColor};border-radius:12px;text-align:center;">
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;margin-bottom:8px;">Local audit score (heuristic)</div>
              <div style="font-size:48px;font-weight:800;color:${scoreColor};">${idxResult.score}<span style="font-size:24px;">/100</span></div>
              <div style="font-size:14px;font-weight:600;color:${idxResult.isNoindex ? 'var(--gdi-error)' : 'var(--gdi-text-primary)'};margin-top:4px;">
                ${esc(idxResult.indexState)} · browser check only
              </div>
            </div>
          `;
          
          idxHtml += `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">Meta Robots</div>
                <div style="font-size:13px;color:${idxResult.isNoindex ? 'var(--gdi-error)' : 'var(--gdi-success)'};font-weight:600;">${esc(idxResult.directivesText || 'Not set')}</div>
              </div>
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">X-Robots-Tag</div>
                <div style="font-size:13px;color:${idxResult.xRobotsTagChecked ? 'var(--gdi-text-primary)' : 'var(--gdi-warning)'};font-weight:600;">${idxResult.xRobotsTagChecked ? esc(idxResult.xRobotsTag || 'None detected') : 'Not verified'}</div>
              </div>
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">Robots.txt</div>
                <div style="font-size:13px;color:${!idxResult.robotsTxtChecked ? 'var(--gdi-warning)' : idxResult.robotsTxtDisallowed ? 'var(--gdi-error)' : 'var(--gdi-success)'};font-weight:600;">${esc(idxResult.robotsText)}</div>
              </div>
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">Canonical</div>
                <div style="font-size:13px;color:${idxResult.canonicalSelfReferencing ? 'var(--gdi-success)' : 'var(--gdi-warning)'};font-weight:600;">${idxResult.canonicalSelfReferencing ? 'Self-referencing' : idxResult.canonicalUrl ? 'Different URL' : 'Missing'}</div>
              </div>
            </div>
          `;
          
          if (idxResult.issues.length > 0) {
            idxHtml += `
              <div style="padding:12px;background:var(--gdi-error-light);border:1px solid var(--gdi-error);border-radius:8px;">
                <div style="font-weight:700;color:var(--gdi-error);font-size:12px;margin-bottom:6px;">🚨 Critical Issues</div>
                ${idxResult.issues.map(i => `<div style="font-size:11px;color:var(--gdi-text-primary);margin-bottom:3px;">• ${esc(i)}</div>`).join('')}
              </div>
            `;
          }
          
          if (idxResult.warnings.length > 0) {
            idxHtml += `
              <div style="padding:12px;background:var(--gdi-warning-light);border:1px solid var(--gdi-warning);border-radius:8px;">
                <div style="font-weight:700;color:var(--gdi-warning);font-size:12px;margin-bottom:6px;">⚠️ Warnings</div>
                ${idxResult.warnings.map(w => `<div style="font-size:11px;color:var(--gdi-text-primary);margin-bottom:3px;">• ${esc(w)}</div>`).join('')}
              </div>
            `;
          }
          
          idxHtml += '</div>';
          tabPanels['indexability'].innerHTML = idxHtml;
        } else {
          tabPanels['indexability'].innerHTML = '<div style="padding:20px;text-align:center;color:var(--gdi-text-muted);">Indexability data being gathered...</div>';
        }

        // Headings Panel
        let hHtml = '<table style="width:100%;border-collapse:collapse;font-size:13px;">';
        hHtml += '<tr style="background:var(--gdi-surface-secondary);text-align:left;"><th style="padding:8px;border-bottom:1px solid var(--gdi-border);color:var(--gdi-text-muted);">Tag</th><th style="padding:8px;border-bottom:1px solid var(--gdi-border);color:var(--gdi-text-muted);">Text</th></tr>';
        headings.forEach(h => {
          hHtml += `<tr>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);font-weight:700;color:var(--gdi-primary);width:50px;">${h.tag}</td>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);padding-left:${(parseInt(h.tag[1])-1)*15 + 8}px;color:var(--gdi-text-primary);">${GDI.escapeHtml(h.text)}</td>
          </tr>`;
        });
        hHtml += '</table>';
        tabPanels['headings'].innerHTML = headings.length ? hHtml : '<div style="padding:20px;text-align:center;color:var(--gdi-text-muted);">No headings found.</div>';

        // Images Panel
        let iHtml = '<table style="width:100%;border-collapse:collapse;font-size:13px;table-layout:fixed;">';
        iHtml += '<tr style="background:var(--gdi-surface-secondary);text-align:left;"><th style="padding:8px;border-bottom:1px solid var(--gdi-border);width:60%;color:var(--gdi-text-muted);">Image URL</th><th style="padding:8px;border-bottom:1px solid var(--gdi-border);width:40%;color:var(--gdi-text-muted);">Alt Text</th></tr>';
        images.forEach(img => {
          const altColor = img.isMissingAlt ? 'var(--gdi-error)' : 'var(--gdi-text-secondary)';
          const altText = img.isMissingAlt ? '⚠️ Missing Alt' : `"${GDI.escapeHtml(img.alt)}"`;
          iHtml += `<tr>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${urlLink(img.src,'var(--gdi-info)')}</td>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);color:${altColor};font-weight:${img.isMissingAlt?'bold':'normal'};">${altText}</td>
          </tr>`;
        });
        iHtml += '</table>';
        tabPanels['images'].innerHTML = images.length ? iHtml : '<div style="padding:20px;text-align:center;color:var(--gdi-text-muted);">No images found.</div>';

        // Links Panel
        let lHtml = '<div style="margin-bottom:12px;display:flex;gap:12px;">';
        lHtml += `<div style="padding:6px 12px;background:var(--gdi-success-light);color:var(--gdi-success);border-radius:20px;font-size:12px;font-weight:bold;">Internal: ${links.filter(l=>l.isInternal).length}</div>`;
        lHtml += `<div style="padding:6px 12px;background:var(--gdi-info-light);color:var(--gdi-info);border-radius:20px;font-size:12px;font-weight:bold;">External: ${links.filter(l=>!l.isInternal).length}</div>`;
        lHtml += `</div>`;
        lHtml += '<table style="width:100%;border-collapse:collapse;font-size:13px;table-layout:fixed;">';
        lHtml += '<tr style="background:var(--gdi-surface-secondary);text-align:left;"><th style="padding:8px;border-bottom:1px solid var(--gdi-border);width:15%;color:var(--gdi-text-muted);">Type</th><th style="padding:8px;border-bottom:1px solid var(--gdi-border);width:45%;color:var(--gdi-text-muted);">URL</th><th style="padding:8px;border-bottom:1px solid var(--gdi-border);width:40%;color:var(--gdi-text-muted);">Anchor</th></tr>';
        links.forEach(l => {
          lHtml += `<tr>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);">
              <span style="padding:2px 6px;border-radius:4px;font-size:10px;font-weight:bold;background:${l.isInternal?'var(--gdi-success-light)':'var(--gdi-info-light)'};color:${l.isInternal?'var(--gdi-success)':'var(--gdi-info)'};">${l.isInternal?'INT':'EXT'}</span>
              ${l.isNofollow ? '<span style="padding:2px 6px;border-radius:4px;font-size:10px;font-weight:bold;background:var(--gdi-warning-light);color:var(--gdi-warning);margin-left:4px;">NF</span>' : ''}
            </td>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${urlLink(l.href,'var(--gdi-text-primary)')}</td>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);color:var(--gdi-text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${GDI.escapeHtml(l.text) || '<em>None</em>'}</td>
          </tr>`;
        });
        lHtml += '</table>';
        tabPanels['links'].innerHTML = links.length ? lHtml : '<div style="padding:20px;text-align:center;color:var(--gdi-text-muted);">No links found.</div>';

        openModal('Full Page SEO Report', content, { width:'1040px',maxWidth:'95vw' });
      };

      // ─── WIDGET PRO: NON-MODAL INSPECTOR, SHORTCUTS & LOCAL NOTES ───
      const make = (tag, text, cls) => {
        const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(cls)n.className=cls; return n;
      };
      const uiButton = (label, fn, cls='w-button') => {
        const b=make('button',label,cls);b.type='button';b.addEventListener('click',fn,{signal});return b;
      };
      const noteKey=NOTE_PREFIX+currentDomain;
      const signature = v => JSON.stringify(v||null);
      const noteRecord = v => v && typeof v==='object' && typeof v.text==='string' ? v : null;
      let noteBase=noteRecord(prefs[noteKey]);
      const recoveredDraft=noteDrafts.get(currentDomain);
      let noteDirty=!!recoveredDraft?.dirty, noteBusy=false, noteConflict=false, noteError='';
      let panelTab='overview', pageSnapshot=null, snapshotStale=false, toolQuery='', scanning=false;
      const safeHref = raw => {try{const u=new URL(raw,location.href);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u.href:'';}catch{return '';}};
      const openUrl = async raw => {
        const url=String(raw||'');
        if(!safeHref(url)&&!url.startsWith(chrome.runtime.getURL('')))throw Error('Only web or extension URLs can be opened.');
        const r=await chrome.runtime.sendMessage({action:'openUrl',url});
        if(r?.success===false)throw Error(r.error||'Could not open this page.');
      };
      const perform = async (fn, button) => {
        if(button)button.disabled=true;
        try{await fn();}catch(e){if(!signal.aborted)GDI.showNotification(e.message||'Action failed.','error');}
        finally{if(button&&!signal.aborted)button.disabled=false;}
      };
      const launchBusy=new Set();
      async function launch(action, control) {
        if(asList(settings.disabledTools).includes(action)){GDI.showNotification('This tool is hidden in Settings.','warning');return;}
        if(launchBusy.has(action))return;
        launchBusy.add(action);
        await perform(async()=>{
          const result=await chrome.runtime.sendMessage({action:'executeTool',toolId:action});
          if(result?.success===false)throw Error(result.message||result.error||'Tool could not be opened.');
          closeInspector(false);
        },control);
        launchBusy.delete(action);
      }
      const tools = [
        ['full-page-capture','Screenshot','Capture, crop and redact the page','Media','expand'],
        ['pagespeed','PageSpeed','Open performance testing for this URL','Audit','audit'],
        ['core-audits','Core audits','PageSpeed, schema, robots and sitemap','Audit','audit'],
        ['serp-preview','SERP preview','Inspect title, description and search preview','Audit','eye'],
        ['site-structure','Page structure','Explore headings, links and page architecture','Audit','brand'],
        ['broken-links','Broken links','Check linked destinations','Audit','link'],
        ['highlight-dofollow','Link highlighter','Inspect follow, nofollow, sponsored and UGC','Audit','link'],
        ['robots-txt','Robots.txt','Open this origin’s crawling directives','Audit','audit'],
        ['sitemap','Find sitemap','Look for sitemap references','Audit','audit'],
        ['richresults','Rich Results','Open Google’s structured-data test','Audit','audit'],
        ['email-extract','Page discovery','Find visible contacts and page links','Research','mail'],
        ['guestpost','Guest post pages','Find contribution pages','Research','eye'],
        ['metrics','Domain metrics','Open external authority and traffic tools','Research','brand'],
        ['image-creator','Design Studio','Create artwork and edit image layers','Media','brand'],
        ['smart-image-processing','Image processing','Batch-resize and convert local images','Media','brand'],
        ['image-downloader','Image downloader','Review and download page images','Media','expand'],
        ['database-importer','Linktool CRM','Open your local database workspace','Workspace','database'],
        ['bulk-url','Bulk URL opener','Prepare and open URL batches','Workspace','link'],
        ['copy-url','Copy URL','Copy the full current page address','Workspace','copy'],
        ['copy-domain','Copy domain','Copy the current hostname','Workspace','copy']
      ];
      const toolMap=new Map(tools.map(t=>[t[0],t]));
      const visibleTools=()=>tools.filter(t=>!asList(settings.disabledTools).includes(t[0]));
      const extraStyle=make('style');
      extraStyle.textContent=`
        :host { --w-panel-edge:12px; --w-panel-offset:88px; }
        .dock-wrapper {width:calc((100vw - 24px) / ${widgetScale})!important;max-width:calc(1180px / ${widgetScale});position:relative;margin:10px auto;transform-origin:${widgetPosition} center!important;}
        :host([data-align=left]) .dock-wrapper{margin-left:12px;margin-right:auto;transform-origin:${widgetPosition} left!important;}
        :host([data-align=right]) .dock-wrapper{margin-right:12px;margin-left:auto;transform-origin:${widgetPosition} right!important;}
        .dock-container{grid-template-columns:minmax(200px,1fr) auto!important;gap:8px!important;border:1px solid var(--gdi-border)!important;border-radius:16px;padding:10px 12px!important;box-shadow:0 10px 36px #0f172a24;}
        .left-section{gap:10px;min-width:0!important;grid-row:1!important;padding-right:0!important;}
        .domain-block{max-width:220px!important;flex:1;}
        .domain-lbl{font:750 13px var(--w-font,system-ui);text-align:left;padding:0;border:0;background:transparent;color:var(--gdi-text-primary);max-width:100%;cursor:pointer;}
        .role-badge{font-size:10px;letter-spacing:.015em;}
        .brand-mark{border-radius:10px;box-shadow:none;width:36px;height:36px;}
        #banner-pill{max-width:140px!important;font-size:10px;padding:6px 8px;border-radius:20px;}
        .btn-group{grid-row:1!important;grid-column:2;min-width:0;max-width:100%;}
        .action-scroll{max-width:620px;scrollbar-width:thin;padding:2px;}
        .icon-btn{border-radius:9px;min-height:34px;font-size:11px;padding:6px 8px;}
        .icon-btn .w-icon{width:16px;height:16px;}
        #inspect-btn{background:var(--gdi-primary-gradient);color:#fff;border-color:transparent;}
        #inspect-btn[aria-expanded=true]{box-shadow:0 0 0 2px var(--gdi-surface),0 0 0 3px var(--gdi-primary);}
        #eye-btn{background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border-color:var(--gdi-border);}
        #haggle-btn,#outreach-mark-btn,#pbn-btn{display:none!important;}
        .stat-group{grid-row:2!important;grid-column:1/-1!important;gap:7px;margin:3px 0 0;padding:0;}
        .stat{padding:8px 10px;border-radius:10px;min-width:0;flex:1 0 auto;}
        .stat .lbl{font-size:10px;}.stat .badge{font-size:12px;}
        [data-layout=compact] .stat-group,[data-layout=compact] .seo-banner-container{display:none!important;}
        .seo-banner-container{grid-row:3!important;}
        #min-btn,#recheck-btn{position:static!important;}
        .dock-pins{display:contents;}.dock-pins .icon-btn{background:transparent;}
        .dock-pins .icon-btn span{display:none;}
        .dock-pins:empty{display:none;}
        .dock-wrapper:has(.minimized){max-width:none!important;margin:0!important;width:100%!important;transform:none!important;}
        .dock-container.minimized{display:flex!important;border-radius:13px;padding:4px!important;}
        .minimized .btn-group{display:flex!important;}.minimized #hub-tools-btn{display:none!important;}
        .w-inspector{pointer-events:auto;position:fixed;${widgetPosition}:var(--w-panel-offset);right:var(--w-panel-edge);width:440px;max-width:calc(100vw - 24px);max-height:calc(100dvh - var(--w-panel-offset) - 12px);display:flex;flex-direction:column;border:1px solid var(--gdi-border);border-radius:18px;background:var(--gdi-surface);color:var(--gdi-text-primary);font:13px/1.5 var(--w-font,system-ui);box-shadow:0 20px 60px #0f172a35;overflow:hidden;}
        .w-inspector[hidden]{display:none!important;}
        .w-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:17px 18px;background:var(--gdi-primary-gradient);color:white;flex:none;}
        .w-eyebrow{font-size:9px;font-weight:750;letter-spacing:.13em;text-transform:uppercase;opacity:.8;}
        .w-head h2{font-size:17px;line-height:1.3;letter-spacing:-.3px;margin:3px 0;}.w-head small{display:block;font-size:11px;opacity:.8;overflow-wrap:anywhere;}
        .w-close{color:white!important;background:#ffffff14!important;border-color:#ffffff35!important;width:30px;height:30px;font-size:21px!important;padding:0!important;flex:none;}
        .w-tabs{display:flex;gap:2px;padding:7px 9px;border-bottom:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);flex:none;overflow:auto;}
        .w-tab{flex:1;white-space:nowrap;background:none;border:0;border-radius:7px;padding:9px 6px;font-size:11px;font-weight:700;cursor:pointer;color:var(--gdi-text-secondary);}
        .w-tab[aria-selected=true]{background:var(--gdi-surface);color:var(--gdi-primary);box-shadow:0 1px 5px #0001;}
        .w-body{padding:16px;overflow-y:auto;overscroll-behavior:contain;min-height:0;scrollbar-width:thin;}
        .w-panel{display:grid;gap:12px;min-width:0;}.w-panel[hidden]{display:none!important;}
        .w-muted{font-size:11px;line-height:1.55;color:var(--gdi-text-secondary);overflow-wrap:anywhere;}
        .w-card{border:1px solid var(--gdi-border);border-radius:11px;padding:13px;background:var(--gdi-surface);display:grid;gap:8px;min-width:0;}
        .w-card h3{font-size:12px;font-weight:750;}.w-card p{font-size:12px;overflow-wrap:anywhere;}
        .w-line{display:flex;align-items:center;justify-content:space-between;gap:10px;}
        .w-line>*{min-width:0;}.w-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
        .w-stat{padding:12px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);}
        .w-stat b{font-size:21px;font-variant-numeric:tabular-nums;display:block;line-height:1.4;}.w-stat span{font-size:10px;color:var(--gdi-text-secondary);display:block;}
        .w-kicker{font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:var(--gdi-text-secondary);font-weight:700;}
        .w-value{font-size:12px;overflow-wrap:anywhere;white-space:pre-wrap;}
        .w-status{display:flex;gap:6px;align-items:center;color:var(--w-teal);font-size:11px;}.w-status:before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor;flex:none;}
        .w-status[data-stale=true]{color:var(--w-amber);}
        .w-actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}
        .w-button{font:650 11px/1.4 var(--w-font,system-ui);border:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border-radius:8px;padding:8px 10px;cursor:pointer;min-height:33px;}
        .w-button:hover:not(:disabled){border-color:var(--gdi-primary);background:color-mix(in srgb,var(--gdi-primary) 9%,var(--gdi-surface));}.w-button:disabled{opacity:.55;cursor:default;}
        .w-primary{background:var(--gdi-primary-gradient)!important;color:white!important;border-color:transparent;}.w-danger{color:var(--w-red);}
        .w-inspector :focus-visible{outline:2px solid var(--gdi-primary);outline-offset:2px;}
        .w-input{font:12px/1.6 var(--w-font,system-ui);width:100%;min-width:0;padding:9px 10px;border:1px solid var(--gdi-border);border-radius:9px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);}
        textarea.w-input{min-height:190px;resize:vertical;}.w-field{display:grid;gap:5px;font-size:11px;font-weight:650;}
        .w-check{display:flex;gap:8px;align-items:start;font-size:12px;}.w-check input{margin-top:3px;accent-color:var(--gdi-primary);}
        .w-list{display:grid;gap:6px;}.w-email{font-size:12px;overflow-wrap:anywhere;font-weight:600;}.w-list .w-line{border-bottom:1px solid var(--gdi-border);padding:8px 0;}
        .w-list .w-line:last-child{border:0;}.w-tool-row{display:flex;gap:5px;border:1px solid var(--gdi-border);border-radius:10px;overflow:hidden;}
        .w-tool{display:flex;align-items:center;gap:10px;text-align:left;border:0;background:transparent;color:var(--gdi-text-primary);padding:10px;flex:1;min-width:0;cursor:pointer;}
        .w-tool:hover{background:var(--gdi-surface-secondary);}.w-tool .w-icon{color:var(--gdi-primary);width:19px;height:19px;}
        .w-tool b{display:block;font-size:12px;}.w-tool small{font-size:10px;display:block;color:var(--gdi-text-secondary);margin-top:2px;}
        .w-pin{border:0;background:transparent;color:var(--gdi-text-secondary);padding:8px 12px;cursor:pointer;font-size:17px;}.w-pin[aria-pressed=true]{color:var(--w-amber);}
        .w-findings{display:grid;gap:7px;}.w-findings p{border-left:3px solid var(--w-amber);padding:7px 9px;font-size:11px;background:var(--gdi-surface-secondary);border-radius:0 6px 6px 0;}
        .w-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 16px;border-top:1px solid var(--gdi-border);font-size:10px;color:var(--gdi-text-secondary);flex:none;}
        .w-note-status{font-size:11px;min-height:17px;color:var(--w-teal);}.w-note-status[data-error=true]{color:var(--w-red);}
        @media(max-width:1000px){.dock-container{grid-template-columns:minmax(140px,1fr) auto!important;}.domain-block{max-width:150px!important;}#eye-btn span,#hl-btn span,#email-btn span,#core-audit-btn span,#seo-btn span{display:none;}.dock-container{gap:5px!important;}#banner-pill{max-width:104px!important;}}
        @media(max-width:650px){.dock-wrapper{margin:8px auto!important;}.dock-container{grid-template-columns:minmax(0,1fr) auto!important;padding:8px!important;border-radius:13px;}.left-section{grid-row:1!important;padding-right:0!important;}.left-section #banner-pill{display:none;}.domain-block{max-width:170px!important;}.btn-group{grid-row:2!important;grid-column:1/-1;justify-content:space-between;}.action-scroll{flex:1;}.stat-group{grid-row:3!important;}.seo-banner-container{grid-row:4!important;}.w-inspector{width:440px;}.w-tabs{padding:6px;}.w-tab{font-size:10px;padding:9px 5px;}.w-body{padding:12px;}.minimized .btn-group{grid-row:auto!important;}.w-head{padding:13px 15px;}}
        @media print{:host{display:none!important;}}
      `;
      shadow.append(extraStyle);
      const actionScroll=shadow.querySelector('.action-scroll');
      const inspect=make('button',undefined,'icon-btn');inspect.type='button';inspect.id='inspect-btn';inspect.innerHTML=icon('eye')+'<span>Inspect</span>';inspect.setAttribute('aria-expanded','false');inspect.setAttribute('aria-controls','w-inspector');inspect.title='Open page inspector (Alt + Shift + W)';
      actionScroll.prepend(inspect);
      const pins=make('span',undefined,'dock-pins');actionScroll.append(pins);
      const more=uiButton('Tools',()=>openInspector('tools'),'icon-btn');more.id='hub-tools-btn';more.innerHTML=icon('audit')+'<span>Tools</span>';
      shadow.querySelector('.btn-group').insertBefore(more,shadow.getElementById('recheck-btn'));
      const panel=make('section',undefined,'w-inspector');panel.id='w-inspector';panel.hidden=true;panel.setAttribute('aria-label','SEO page inspector');
      const panelHeader=make('header',undefined,'w-head'), heading=make('div');
      heading.append(make('div','SEO TOOLS PRO / WIDGET','w-eyebrow'),make('h2','Page inspector'),make('small',currentDomain));
      const close=uiButton('×',()=>closeInspector(true),'w-button w-close');close.setAttribute('aria-label','Close page inspector');panelHeader.append(heading,close);
      const tabbar=make('div',undefined,'w-tabs');tabbar.setAttribute('role','tablist');tabbar.setAttribute('aria-label','Inspector sections');
      const body=make('div',undefined,'w-body'), panels={},tabs={};
      for(const [id,name] of [['overview','Overview'],['contacts','Contacts'],['tools','Tools'],['notes','Notes'],['dock','Dock']]){
        const b=uiButton(name,()=>chooseTab(id),'w-tab');b.id='w-tab-'+id;b.setAttribute('role','tab');b.setAttribute('aria-controls','w-panel-'+id);
        b.addEventListener('keydown',event=>{const keys=Object.keys(tabs);let index=keys.indexOf(id);if(event.key==='ArrowRight')index=(index+1)%keys.length;else if(event.key==='ArrowLeft')index=(index+keys.length-1)%keys.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=keys.length-1;else return;event.preventDefault();chooseTab(keys[index]);tabs[keys[index]].focus();},{signal});
        const p=make('div',undefined,'w-panel');p.id='w-panel-'+id;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);p.hidden=true;
        tabs[id]=b;panels[id]=p;tabbar.append(b);body.append(p);
      }
      const footer=make('footer',undefined,'w-footer');footer.append(make('span','Local snapshot · not a live SEO score'));
      const settingsButton=uiButton('Settings',()=>perform(()=>openUrl(chrome.runtime.getURL('settings.html'))));footer.append(settingsButton);
      panel.append(panelHeader,tabbar,body,footer);shadow.append(panel);
      function closeInspector(focus=false){panel.hidden=true;view.inspectorOpen=false;inspect.setAttribute('aria-expanded','false');if(focus&&!signal.aborted)inspect.focus({preventScroll:true});}
      function chooseTab(id){
        panelTab=Object.hasOwn(panels,id)?id:'overview';
        for(const [key,b] of Object.entries(tabs)){b.setAttribute('aria-selected',String(key===panelTab));b.tabIndex=key===panelTab?0:-1;panels[key].hidden=key!==panelTab;}
        if(panelTab==='overview')renderOverview();if(panelTab==='contacts')renderContacts();if(panelTab==='tools')renderTools();if(panelTab==='dock')renderDock();
        body.scrollTop=0;
      }
      function openInspector(id=panelTab,focus=true){
        if(signal.aborted)return;autoOpened=true;
        if(isMinimized)minimized(false);
        isHiddenByScroll=false;dockWrapper.classList.remove('scroll-hidden');dock.inert=false;
        view.closeModal?.();panel.hidden=false;view.inspectorOpen=true;inspect.setAttribute('aria-expanded','true');
        if(!pageSnapshot)scanPage();chooseTab(id);positionInspector();if(focus)tabs[panelTab].focus({preventScroll:true});
      }
      view.openInspector=openInspector;view.closeInspector=closeInspector;
      function positionInspector(){
        if(signal.aborted)return;
        const rect=dock.getBoundingClientRect();
        const offset=Math.max(12,Math.ceil(widgetPosition==='top'?rect.bottom+10:innerHeight-rect.top+10));
        host.style.setProperty('--w-panel-offset',offset+'px');
        const edge=workspacePrefs.alignment==='left'?Math.max(12,rect.left):Math.max(12,innerWidth-rect.right);
        panel.style.left=workspacePrefs.alignment==='left'?edge+'px':'auto';panel.style.right=workspacePrefs.alignment==='left'?'auto':edge+'px';
      }
      view.positionInspector=positionInspector;
      window.addEventListener('resize',positionInspector,{passive:true,signal});
      inspect.addEventListener('click',()=>view.inspectorOpen?closeInspector(true):openInspector(),{signal});
      shadow.getElementById('copy-page-btn').addEventListener('click',()=>copy(location.href),{signal});
      document.addEventListener('pointerdown',e=>{if(view.inspectorOpen&&!e.composedPath().includes(host))closeInspector();},{signal});
      document.addEventListener('keydown',e=>{
        if(e.defaultPrevented||e.isComposing)return;
        if(e.key==='Escape'&&view.inspectorOpen&&!view.closeModal){e.preventDefault();closeInspector(true);return;}
        const target=shadow.activeElement||document.activeElement;
        if(e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey&&e.code==='KeyW'&&!target?.matches('input,textarea,select,[contenteditable]')){e.preventDefault();view.inspectorOpen?closeInspector(true):openInspector();}
      },{signal});
      function card(root,title,subtitle){const c=make('section',undefined,'w-card');if(title)c.append(make('h3',title));if(subtitle)c.append(make('p',subtitle,'w-muted'));root.append(c);return c;}
      function actions(...buttons){const box=make('div',undefined,'w-actions');box.append(...buttons);return box;}
      function field(label,input){input.setAttribute('aria-label',label);const l=make('label',label,'w-field');l.append(input);return l;}
      function scanPage(){
        pageTextCache=null;
        const meta=name=>document.querySelector(`meta[name="${name}" i]`)?.content||'';
        const links=[...document.querySelectorAll('a[href]')].filter(a=>safeHref(a.href)).slice(0,12000);
        const images=[...document.images].slice(0,12000),headings=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].slice(0,2000);
        const seo=getQuickSEO(),essentials=getEssentialPages();
        const socialDomains=['facebook.com','instagram.com','x.com','twitter.com','linkedin.com','youtube.com','tiktok.com','pinterest.com'];
        const socials=links.filter(a=>socialDomains.some(d=>a.hostname===d||a.hostname.endsWith('.'+d))&&!/\/(share|intent|sharer)/i.test(a.pathname));
        const internal=links.filter(a=>cleanHost(a.hostname)===currentDomain),rel=a=>a.rel.toLowerCase().split(/\s+/);
        const contacts=links.filter(a=>cleanHost(a.hostname)===currentDomain&&/contact|about|write.for.us|contribut/i.test(a.pathname+' '+a.textContent));
        pageSnapshot={version:1,url:location.href,domain:currentDomain,checkedAt:new Date().toISOString(),title:document.title,description:meta('description'),
          canonical:document.querySelector('link[rel~="canonical" i]')?.href||'',lang:document.documentElement.lang||'',seo,essentials,
          metaRobots:[...document.querySelectorAll('meta[name]')].filter(m=>['robots','googlebot'].includes(m.name.toLowerCase())).map(m=>`${m.name}: ${m.content}`),
          links:{total:links.length,internal:internal.length,external:links.length-internal.length,nofollow:links.filter(a=>rel(a).includes('nofollow')).length,sponsored:links.filter(a=>rel(a).includes('sponsored')).length,ugc:links.filter(a=>rel(a).includes('ugc')).length},
          images:{total:images.length,missingAlt:images.filter(i=>!i.hasAttribute('alt')).length,emptyAlt:images.filter(i=>i.getAttribute('alt')==='').length},
          headings:headings.map(h=>({tag:h.tagName,text:(h.textContent||'').trim().slice(0,200)})),emails:getEmails(),
          contactPages:[...new Map(contacts.map(a=>[a.href,{label:(a.textContent||a.pathname).trim().slice(0,70),url:a.href}])).values()].slice(0,20),
          socials:[...new Map(socials.map(a=>[a.href,{label:a.hostname.replace(/^www\./,''),url:a.href}])).values()].slice(0,20),
          limited:textTruncated||document.querySelectorAll('a[href]').length>12000||document.images.length>12000||document.querySelectorAll('h1,h2,h3,h4,h5,h6').length>2000};
        snapshotStale=false;return pageSnapshot;
      }
      function summary(){const p=pageSnapshot||scanPage();return [`SEO page snapshot — ${p.url}`,`Captured: ${p.checkedAt}`,`Title: ${p.title||'Missing'}`,`Description: ${p.description||'Missing'}`,`Canonical: ${p.canonical||'Missing'}`,`Language: ${p.lang||'Not set'}`,`Headings: ${p.headings.length} (${p.seo.h1Count} H1)`,`Estimated words: ${p.seo.wordCount}`,`HTTP(S) links: ${p.links.internal} internal / ${p.links.external} external`,`Images: ${p.images.total}; missing alt attribute: ${p.images.missingAlt}; empty alt: ${p.images.emptyAlt}`,`Meta robots: ${p.metaRobots.join(' | ')||'Not observed'}`,lastAudit?`Network check: ${lastAudit.indexState} — ${lastAudit.reason}`:'Headers and robots.txt: not checked',snapshotStale?'CAUTION: The page changed after this snapshot.':'',p.limited?'Scan reached a safety limit; counts may be partial.':'','Rendered page observations only; not verified Google indexing, rankings or Core Web Vitals.'].filter(Boolean).join('\n');}
      function download(content,name,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=make('a');a.href=url;a.download=name;shadow.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
      function renderOverview(){
        const root=panels.overview,p=pageSnapshot||scanPage();root.replaceChildren();
        const top=make('div',undefined,'w-line'),status=make('span',snapshotStale?'Page changed · refresh recommended':'Snapshot '+new Date(p.checkedAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}),'w-status');status.dataset.stale=String(snapshotStale);
        top.append(status,uiButton('Refresh',refreshSnapshot));root.append(top);
        const grid=make('div',undefined,'w-grid');
        for(const [value,title,sub] of [[p.seo.h1Count,'H1 headings',p.headings.length+' total headings'],[p.images.missingAlt,'Missing alt attribute',p.images.total+' images · '+p.images.emptyAlt+' empty alt'],[p.links.total,'Web links',p.links.internal+' internal · '+p.links.external+' external'],[p.seo.wordCount.toLocaleString(),'Estimated words','Rendered, non-editable text']]){const t=make('div',undefined,'w-stat');t.append(make('span',title),make('b',String(value)),make('span',sub));grid.append(t);}root.append(grid);
        const metadata=card(root,'Page metadata');
        for(const [label,value] of [['Title · '+p.title.length+' characters',p.title||'Missing'],['Description · '+p.description.length+' characters',p.description||'Missing'],['Canonical',p.canonical||'Not declared']]){const part=make('div');part.append(make('div',label,'w-kicker'),make('div',value,'w-value'));metadata.append(part);}
        const findings=[];if(!p.title)findings.push('No title found.');if(!p.description)findings.push('No meta description found.');if(p.seo.h1Count!==1)findings.push(p.seo.h1Count?'Multiple H1 headings: review the page structure.':'No H1 heading found.');if(p.images.missingAlt)findings.push(p.images.missingAlt+' image(s) have no alt attribute. Empty alt is counted separately and can be appropriate for decoration.');if(!p.canonical)findings.push('No canonical link observed.');else if(p.seo.canonicalMatch==='Mismatch')findings.push('Canonical points to a different URL; review whether this is intentional.');if(p.metaRobots.some(x=>/\b(noindex|none)\b/i.test(x)))findings.push('A noindex/none meta directive is present. Review the applicable crawler.');
        if(findings.length){const f=card(root,'Review findings');const l=make('div',undefined,'w-findings');findings.forEach(v=>l.append(make('p',v)));f.append(l);}
        const network=card(root,'Headers & crawl signals','Optional: sends a HEAD request to this page and a GET request to this site’s robots.txt.');
        if(lastAudit)network.append(make('strong',lastAudit.indexState),make('p',lastAudit.reason,'w-muted'),make('p',lastAudit.robotsText,'w-muted'));
        const check=uiButton(scanning?'Checking…':'Check headers & robots',()=>verify(check),'w-button w-primary');check.disabled=scanning;network.append(check);
        if(p.limited)root.append(make('p','Scan limit reached. Some text, links, headings or images may be omitted.','w-muted'));
        root.append(actions(uiButton('Copy summary',()=>copy(summary())),uiButton('Download JSON',()=>download(JSON.stringify({...p,stale:snapshotStale,networkAudit:lastAudit||null,scope:'Rendered page snapshot; not verified indexing or Core Web Vitals.'},null,2),'seo-snapshot-'+currentDomain+'.json','application/json'))));
      }
      async function verify(control){if(scanning)return;scanning=true;control.disabled=true;const version=auditVersion;control.textContent='Checking…';try{const result=await checkIndexability();if(signal.aborted||version!==auditVersion)return;lastAudit=result;if(currentRole==='senior-seo')await view.runIndexability();}catch(e){if(!signal.aborted)GDI.showNotification(e.message||'Network check failed.','warning');}finally{scanning=false;if(!signal.aborted&&view.inspectorOpen&&panelTab==='overview')renderOverview();}}
      function renderContacts(){
        const root=panels.contacts,p=pageSnapshot||scanPage();root.replaceChildren();
        root.append(make('p','Current document only. Form values and editable content are excluded. '+(snapshotStale?'The page changed; refresh Overview for new contacts.':''),'w-muted'));
        const box=card(root,'Detected emails · '+p.emails.length);
        if(p.emails.length){const list=make('div',undefined,'w-list');for(const email of p.emails.slice(0,100)){const row=make('div',undefined,'w-line');const b=uiButton('Copy',()=>copy(email));b.setAttribute('aria-label','Copy '+email);row.append(make('span',email,'w-email'),b);list.append(row);}box.append(list,uiButton('Copy all detected emails',()=>copy(p.emails.join('\n'))));if(p.emails.length>100)box.append(make('p','Showing 100; Copy all includes up to 200 detected addresses.','w-muted'));}else box.append(make('p','No visible email addresses found.','w-muted'));
        for(const [label,rows] of [['Contact & about pages',p.contactPages],['Social destinations',p.socials]]){const c=card(root,label);if(!rows.length)c.append(make('p','No matching links found on this page.','w-muted'));for(const row of rows){const line=make('div',undefined,'w-line');line.append(make('span',row.label||row.url,'w-value'),uiButton('Open ↗',()=>perform(()=>openUrl(row.url))));c.append(line);}}
        root.append(uiButton('Review & qualify website',()=>{closeInspector();openEyeTest();},'w-button w-primary'));
      }
      function renderTools(){
        const root=panels.tools;root.replaceChildren();
        const input=make('input',undefined,'w-input');input.type='search';input.placeholder='Search audits, screenshots, design…';input.setAttribute('aria-label','Search widget tools');input.value=toolQuery;
        const results=make('div',undefined,'w-list');root.append(input,make('p','Pin up to four shortcuts to the dock. Hidden tools stay hidden. External checks receive the current URL when launched.','w-muted'),results);
        const draw=()=>{results.replaceChildren();const q=toolQuery.toLowerCase().trim(),rows=visibleTools().filter(t=>(t[1]+' '+t[2]+' '+t[3]).toLowerCase().includes(q));let group='';for(const t of rows){if(group!==t[3]){group=t[3];results.append(make('h3',group,'w-kicker'));}const row=make('div',undefined,'w-tool-row'),b=uiButton('',()=>launch(t[0],b),'w-tool');const text=make('div');text.append(make('b',t[1]),make('small',t[2]));const i=make('span');i.innerHTML=icon(t[4]);b.append(i,text);const pinned=workspacePrefs.pins.includes(t[0]);const pin=uiButton(pinned?'★':'☆',()=>perform(async()=>{const current=(await chrome.storage.local.get(WORKSPACE_KEY))[WORKSPACE_KEY];const next=workspaceOptions(current),has=next.pins.includes(t[0]);if(!has&&next.pins.length>=4)throw Error('Four shortcuts are already pinned. Unpin one first.');next.pins=has?next.pins.filter(x=>x!==t[0]):[...next.pins,t[0]];await chrome.storage.local.set({[WORKSPACE_KEY]:next});},pin),'w-pin');pin.setAttribute('aria-pressed',String(pinned));pin.setAttribute('aria-label',(pinned?'Unpin ':'Pin ')+t[1]);row.append(b,pin);results.append(row);}if(!rows.length)results.append(make('p','No matching enabled tools.','w-muted'));};
        input.addEventListener('input',()=>{toolQuery=input.value;draw();},{signal});draw();
        const workflow=card(root,'CRM & outreach');
        workflow.append(actions(uiButton('CRM details',()=>openCrmDetails()),uiButton('Review website',()=>openEyeTest()),uiButton('Negotiate price',()=>openHaggle())));
        if(currentRole==='link-builder'){
          const pitch=uiButton('Draft pitch',()=>openEmail()),mark=uiButton(isOutreached?'Already outreached':'Mark outreached',()=>shadow.getElementById('outreach-mark-btn')?.click());pitch.disabled=isPbn;mark.disabled=isPbn||isOutreached;
          workflow.append(actions(pitch,mark));
        }
        workflow.append(uiButton(isPbn?'Remove blacklist flag':'Flag in CRM blacklist',()=>togglePbn(),'w-button w-danger'),make('p','Blacklist status takes priority. Historical records are retained. Marking outreach does not send an email.','w-muted'));
        root.append(uiButton('Technical SEO details',()=>openSEO()));
      }
      const noteArea=make('textarea',undefined,'w-input');noteArea.maxLength=10000;noteArea.placeholder='Research notes, next steps, or context for this website…';noteArea.setAttribute('aria-label','Website note');noteArea.value=noteDirty?recoveredDraft.text:(noteBase?.text||'');
      const noteStatus=make('p','','w-note-status');noteStatus.setAttribute('role','status');
      const noteCount=make('p','','w-muted');
      const noteSave=uiButton('Save note',saveNote,'w-button w-primary'),noteReload=uiButton('Reload saved',()=>perform(async()=>{if(noteDirty&&!confirm('Discard the unsaved note and reload the saved version?'))return;const r=(await chrome.storage.local.get(noteKey))[noteKey];if(signal.aborted)return;noteBase=noteRecord(r);noteArea.value=noteBase?.text||'';noteDirty=false;noteConflict=false;noteError='';noteDrafts.delete(currentDomain);paintNote();},noteReload));
      function paintNote(message,error=false){noteSave.disabled=noteBusy||!noteDirty;noteReload.disabled=noteBusy;noteArea.disabled=noteBusy;noteCount.textContent=noteArea.value.length.toLocaleString()+' / 10,000 characters';noteStatus.dataset.error=String(error||noteConflict||!!noteError);noteStatus.textContent=message||noteError|| (noteConflict?'Saved note changed in another tab. Copy your draft or reload saved.':noteDirty?'Unsaved changes — save before leaving this page.':noteBase?.updatedAt?'Saved locally · '+new Date(noteBase.updatedAt).toLocaleString():'No saved note for this website.');}
      noteArea.addEventListener('input',()=>{noteError='';noteDirty=noteArea.value!==(noteBase?.text||'');if(noteDirty)noteDrafts.set(currentDomain,{text:noteArea.value,dirty:true,base:noteBase});else noteDrafts.delete(currentDomain);paintNote();},{signal});
      async function saveNote(){
        if(noteBusy||!noteDirty)return;noteError='';noteBusy=true;paintNote('Saving…');
        try{
          const stored=noteRecord((await chrome.storage.local.get(noteKey))[noteKey]);
          if(signal.aborted)return;
          if(signature(stored)!==signature(noteBase)){noteConflict=true;throw Error('Saved note changed. Your draft is kept; copy it or reload saved.');}
          const next={version:1,domain:currentDomain,text:noteArea.value,updatedAt:new Date().toISOString(),revision:typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')};
          await chrome.storage.local.set({[noteKey]:next});
          noteBase=next;noteDirty=false;noteConflict=false;noteError='';noteDrafts.delete(currentDomain);
          if(!signal.aborted)paintNote('Note saved locally.');
        }catch(e){noteError=e.message||'Note could not be saved.';if(!signal.aborted)paintNote(noteError,true);}finally{noteBusy=false;if(!signal.aborted)paintNote();}
      }
      panels.notes.append(make('p','Website note · '+currentDomain,'w-kicker'),make('p','Stored in this extension’s local storage, not in the visited website or CRM. Notes are not encrypted. Do not store passwords or secrets.','w-muted'),noteArea,noteCount,noteStatus,actions(noteSave,noteReload,uiButton('Copy',()=>copy(noteArea.value)),uiButton('Download note',()=>download(currentDomain+'\n\n'+noteArea.value,'website-note-'+currentDomain+'.txt','text/plain;charset=utf-8'))));
      if(noteDirty&&signature(recoveredDraft.base)!==signature(noteBase)){noteConflict=true;noteBase=recoveredDraft.base;}
      paintNote();
      view.applyNote=raw=>{const next=noteRecord(raw);if(noteBusy)return;if(noteDirty){if(signature(next)!==signature(noteBase))noteConflict=true;}else{noteBase=next;noteArea.value=next?.text||'';}paintNote();};
      function select(options,value){const n=make('select',undefined,'w-input');for(const [v,label]of options){const o=make('option',label);o.value=v;n.append(o);}n.value=value;return n;}
      function checkbox(label,checked){const row=make('label',undefined,'w-check'),input=make('input');input.type='checkbox';input.checked=checked;row.append(input,make('span',label));return {row,input};}
      function renderDock(){
        const root=panels.dock;root.replaceChildren();
        const c=card(root,'Make the dock yours','Preferences apply to this browser’s widget. Existing theme and font settings are retained.');
        const layout=select([['compact','Compact · actions only'],['expanded','Expanded · actions and metrics']],workspacePrefs.layout),alignment=select([['left','Left'],['center','Center'],['right','Right']],workspacePrefs.alignment),position=select([['top','Top'],['bottom','Bottom']],settings.widgetPosition);
        c.append(field('Layout',layout),field('Alignment',alignment),field('Position',position));
        const reserve=checkbox('Reserve page space (otherwise the dock floats over the page)',workspacePrefs.reserveSpace),hide=checkbox('Hide while scrolling down; show when scrolling up',!!settings.widgetSmartHide),expand=checkbox('Open inspector automatically on eligible pages',!!settings.widgetAutoExpand);
        c.append(reserve.row,hide.row,expand.row);
        const save=uiButton('Save dock options',()=>perform(async()=>{
          const latest=workspaceOptions((await chrome.storage.local.get(WORKSPACE_KEY))[WORKSPACE_KEY]);
          await chrome.storage.local.set({[WORKSPACE_KEY]:{...latest,layout:layout.value,alignment:alignment.value,reserveSpace:reserve.input.checked}});
          const change={};for(const [key,value] of [['widgetPosition',position.value],['widgetSmartHide',hide.input.checked],['widgetAutoExpand',expand.input.checked]])if(settings[key]!==value)change[key]=value;
          if(Object.keys(change).length)await chrome.storage.sync.set(change);
          if(!signal.aborted)GDI.showNotification('Widget preferences saved.','success');
        },save),'w-button w-primary');c.append(save);
        const visibility=card(root,'Visibility');visibility.append(uiButton('Hide for this tab',()=>{hiddenForTab=true;unmount();}),uiButton('Hide on this website',()=>perform(async()=>{if(!confirm('Hide the widget on '+currentDomain+' and its subdomains? Remove this entry in Settings → Floating widget to restore it.'))return;const raw=(await chrome.storage.sync.get({widgetBlacklist:''})).widgetBlacklist;const lines=String(raw||'').split(/\r?\n/).filter(Boolean);if(!lines.includes(currentDomain))lines.push(currentDomain);const next=lines.join('\n');if(new TextEncoder().encode(JSON.stringify(next)).length>7800)throw Error('The site exclusion list is too long. Edit it in Settings.');await chrome.storage.sync.set({widgetBlacklist:next});}),'w-button w-danger'),make('p','Tab hiding resets after a page refresh. Website hiding only affects widget visibility, not the CRM blacklist.','w-muted'));
        root.append(make('p','Alt + Shift + W opens or closes the inspector. Escape closes it. This shortcut is ignored while typing in an input or editable field.','w-muted'));
      }
      function paintPins(){pins.replaceChildren();for(const id of workspacePrefs.pins){const t=toolMap.get(id);if(!t||asList(settings.disabledTools).includes(id))continue;const b=uiButton('',()=>launch(id,b),'icon-btn');b.innerHTML=icon(t[4])+'<span>'+esc(t[1])+'</span>';b.title=t[1];b.setAttribute('aria-label',t[1]);b.dataset.tool=id;pins.append(b);}}
      const applyOldTools=view.applyTools;
      view.applyTools=()=>{applyOldTools?.();paintPins();if(view.inspectorOpen&&panelTab==='tools')renderTools();};
      view.applyWorkspace=raw=>{workspacePrefs=workspaceOptions(raw);host.dataset.align=workspacePrefs.alignment;dock.dataset.layout=workspacePrefs.layout;paintPins();measure();if(view.inspectorOpen&&panelTab==='tools')renderTools();};
      view.crmChanged=()=>{if(view.inspectorOpen&&panelTab==='tools')renderTools();};
      function refreshSnapshot(){
        ++auditVersion;auditPromise=null;lastAudit=null;scanPage();
        const s=pageSnapshot,spans=shadow.querySelectorAll('.stat .badge');
        const values=currentRole==='senior-seo'?['Not checked',s.seo.canonicalMatch,s.seo.h1Count,s.seo.wordCount.toLocaleString()]:[s.essentials.hasAbout?'Yes':'No',s.essentials.hasContact?'Yes':'No',s.essentials.hasBlog?'Yes':'No',s.socials.length?'Yes':'No',s.emails.length];
        spans.forEach((el,i)=>{if(values[i]!==undefined){el.textContent=String(values[i]);el.className='badge';}});
        const score=shadow.getElementById('gdi-index-score');if(score){score.textContent='—';score.className='index-score';}
        const banners=shadow.getElementById('seo-banner-container');if(banners)banners.innerHTML=getSeniorSEOBanners().map(b=>`<span class="status-pill ${b.class}" title="${esc(b.title)}">${esc(b.text)}</span>`).join('');
        if(view.inspectorOpen&&panelTab==='overview')renderOverview();if(view.inspectorOpen&&panelTab==='contacts')renderContacts();
      }
      view.refreshSnapshot=refreshSnapshot;
      shadow.getElementById('recheck-btn').title='Refresh local page snapshot';shadow.getElementById('recheck-btn').setAttribute('aria-label','Refresh local page snapshot');
      view.onAudit=()=>{if(view.inspectorOpen&&panelTab==='overview'&&!scanning)renderOverview();};
      // Mutation callbacks only mark a snapshot stale. They never rescan or fetch.
      let staleTimer;
      const observer=new MutationObserver(records=>{
        if(snapshotStale||!pageSnapshot)return;
        const relevant=records.some(r=>{
          const el=r.target.nodeType===1?r.target:r.target.parentElement;
          if(!el||el.closest('#gdi-mini-widget-host,#gdi-seo-tools-host,script,style,input,textarea,select,[contenteditable]'))return false;
          if(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].every(n=>n.nodeType===1&&(/^(gdi-|sw-)/.test(n.id||'')||n.matches('style,script'))))return false;
          return true;
        });
        if(!relevant||staleTimer)return;
        staleTimer=setTimeout(()=>{staleTimer=null;if(signal.aborted)return;snapshotStale=true;if(view.inspectorOpen&&panelTab==='overview'&&!scanning)renderOverview();},900);
      });
      observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['content','href','alt','src','lang','rel']});
      signal.addEventListener('abort',()=>{clearTimeout(staleTimer);observer.disconnect();},{once:true});
      view.applyWorkspace(prefs[WORKSPACE_KEY]);

      // ─── EVENT BINDINGS ───
      if (currentRole === 'link-builder') {
        shadow.getElementById('hl-btn')?.addEventListener('click', () => {
            chrome.runtime.sendMessage({ action: 'executeTool', toolId: 'highlight-dofollow' });
        });

        shadow.getElementById('outreach-mark-btn')?.addEventListener('click', () => {
          chrome.storage.local.get(['outreachedSites','approvedSites','pbnBlacklist'], (res) => {
            if (storageFailed()) return;
            if(asList(res.pbnBlacklist).some(x=>domainOf(x)===currentDomain)){GDI.showNotification('Blacklisted websites cannot be marked as outreached.','warning');return;}
            let list = asList(res.outreachedSites);
            if (!list.some(o => domainOf(o) === currentDomain)) {
              list.push({
                domain: currentDomain,
                emails: getEmails().join(', ') || 'No email',
                date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                status: 'Outreached'
              });
              chrome.storage.local.set({ outreachedSites: list, approvedSites:asList(res.approvedSites).filter(x=>domainOf(x)!==currentDomain) }, () => {
                if (storageFailed()) return;
                isOutreached = true;
                updatePbnUI(isPbn);
                GDI.showNotification('✅ Marked as Outreached!', 'success');
              });
            } else {
              GDI.showNotification('Site is already marked as Outreached', 'info');
            }
          });
        });

        shadow.getElementById('eye-btn')?.addEventListener('click', openEyeTest);
        shadow.getElementById('haggle-btn')?.addEventListener('click', openHaggle);
        shadow.getElementById('email-btn')?.addEventListener('click', openEmail);
      } else {
        shadow.getElementById('seo-btn')?.addEventListener('click', openSEO);
        shadow.getElementById('core-audit-btn')?.addEventListener('click', () => {
            chrome.runtime.sendMessage({ action: 'executeTool', toolId: 'core-audits' });
        });
      }
      
      shadow.getElementById('pbn-btn')?.addEventListener('click', togglePbn);
      
      function minimized(value) {
        isMinimized = !!value; if(isMinimized)view.closeInspector?.(); isHiddenByScroll = false; dockWrapper.classList.remove('scroll-hidden');dock.inert=false;
        dock.classList.toggle('minimized', isMinimized); minBtn.innerHTML = icon(isMinimized?'expand':'minimize')+`<span>${isMinimized?'SEO Tools':'Minimize'}</span>`;
        minBtn.title = isMinimized ? 'Expand SEO widget' : 'Minimize SEO widget';
        minBtn.setAttribute('aria-label', minBtn.title); minBtn.setAttribute('aria-expanded', String(!isMinimized));
        measure();
      }
      minBtn.addEventListener('click', () => { minimized(!isMinimized); chrome.storage.local.set({widgetMinimized:isMinimized}).catch(err => GDI.showNotification(err.message,'error')); });
      minimized(prefs.widgetMinimized); updatePbnUI(isPbn);
      view.applyLocal = changes => {
        let dirty = false;
        for (const k of crmKeys) if (changes[k]) { prefs[k] = changes[k].newValue; dirty = true; }
        if (dirty) { readCrm(); updatePbnUI(isPbn); view.crmChanged?.(); }
        if (changes.widgetMinimized) minimized(changes.widgetMinimized.newValue);
      };
      if (widgetAutoExpand && !autoOpened && !isMinimized) {
        const t = setTimeout(() => {
          if (isMinimized || signal.aborted || view.closeModal) return;
          autoOpened = true; view.openInspector?.('overview',false);
        }, 500);
        signal.addEventListener('abort', () => clearTimeout(t), {once:true});
      }
    }
  }
})();
