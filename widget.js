// V10/widget.js
(function() {
  if (window._swWidgetInitialized) return;
  window._swWidgetInitialized = true;

  const currentHostname = window.location.hostname.replace(/^www\./, '').toLowerCase();
  const currentFullUrl = window.location.href.toLowerCase();

  // ================== WAIT FOR GDI ==================
  const MAX_WAIT = 5000;
  const startTime = Date.now();

  function waitForGDI(cb) {
    if (window.GDI && window.GDI.ThemeEngine && window.GDI.createModal && window.GDI.createElement) {
      cb();
      return;
    }
    if (Date.now() - startTime > MAX_WAIT) {
      console.error('GDI Widget: GDI library failed to load.');
      return;
    }
    setTimeout(() => waitForGDI(cb), 100);
  }

  waitForGDI(() => {
    chrome.storage.sync.get({
      enableWidget: false,
      widgetPosition: 'top',
      widgetScale: '1.0',
      widgetOpacity: 100,
      widgetSmartHide: false,
      widgetAutoExpand: true,
      widgetRole: 'auto',
      widgetBlacklist: '',
      darkMode: false,
      themePrimary: '#2563EB',
      themeAccent: '#F59E0B'
    }, (syncSettings) => {
      if (!syncSettings.enableWidget) {
        console.log('🔒 GDI Widget: Disabled in settings.');
        return;
      }

      // Check Blacklist
      const userBlacklist = syncSettings.widgetBlacklist.split('\n').map(d => d.trim().toLowerCase()).filter(Boolean);
      const BLOCKED_DOMAINS = [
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
        'ahrefs.com', 'websiteseochecker.com', 'link-tool.searchworks.ph', ...userBlacklist
      ];

      const isBlocked = BLOCKED_DOMAINS.some(domain => {
        if (currentHostname === domain) return true;
        if (currentHostname.endsWith('.' + domain)) return true;
        if (currentFullUrl.includes(domain + '/')) {
          if (domain === 'google.com' && 
              (currentFullUrl.includes('/maps') || currentFullUrl.includes('/docs') || 
               currentFullUrl.includes('/sheets') || currentFullUrl.includes('/slides') || 
               currentFullUrl.includes('/forms') || currentFullUrl.includes('/drive') || 
               currentFullUrl.includes('/mail') || currentFullUrl.includes('/calendar') || 
               currentFullUrl.includes('/meet'))) return true;
          return true;
        }
        return false;
      });

      if (isBlocked) {
        console.log('🔒 GDI Widget: Domain is on blacklist.');
        return;
      }

      if (syncSettings.widgetRole === 'auto') {
        chrome.storage.local.get({ userRole: 'link-builder' }, (localRes) => {
          initializeWidget(syncSettings, localRes.userRole);
        });
      } else {
        initializeWidget(syncSettings, syncSettings.widgetRole);
      }
    });
  });

  // ================== WIDGET REMOVAL ==================
  window._gdiRemoveWidget = function() {
    const host = document.getElementById('gdi-mini-widget-host');
    if (host) host.remove();
    const shiftStyle = document.getElementById('gdi-page-shift-style');
    if (shiftStyle) shiftStyle.remove();
    document.documentElement.classList.remove('gdi-dock-active');
  };

  // ================== SETTINGS CHANGE LISTENER ==================
  let refreshTimeout = null;

  if (!window._swWidgetSettingsListenerAttached) {
    window._swWidgetSettingsListenerAttached = true;
    
    chrome.storage.onChanged.addListener((changes, area) => {
      const relevantKeys = ['enableWidget', 'widgetPosition', 'widgetScale', 'widgetOpacity', 'widgetSmartHide', 'widgetAutoExpand', 'widgetRole', 'widgetBlacklist', 'darkMode', 'themePrimary', 'themeAccent'];
      const hasRelevantChange = Object.keys(changes).some(key => relevantKeys.includes(key));
      
      if (!hasRelevantChange) return;
      
      clearTimeout(refreshTimeout);
      refreshTimeout = setTimeout(() => {
        if (window._gdiRemoveWidget) window._gdiRemoveWidget();
        
        chrome.storage.sync.get({
          enableWidget: false,
          widgetPosition: 'top',
          widgetScale: '1.0',
          widgetOpacity: 100,
          widgetSmartHide: false,
          widgetAutoExpand: true,
          widgetRole: 'auto',
          widgetBlacklist: '',
          darkMode: false,
          themePrimary: '#2563EB',
          themeAccent: '#F59E0B'
        }, (syncSettings) => {
          if (!syncSettings.enableWidget) return;
          
          const userBlacklist = syncSettings.widgetBlacklist.split('\n').map(d => d.trim().toLowerCase()).filter(Boolean);
          const isBlocked = userBlacklist.some(domain => currentHostname === domain || currentHostname.endsWith('.' + domain) || currentFullUrl.includes(domain + '/'));
          if(isBlocked) return;

          if (syncSettings.widgetRole === 'auto') {
            chrome.storage.local.get({ userRole: 'link-builder' }, (localRes) => {
              initializeWidget(syncSettings, localRes.userRole);
            });
          } else {
            initializeWidget(syncSettings, syncSettings.widgetRole);
          }
        });
      }, 300);
    });
  }

  // ================== MAIN WIDGET ==================
  function initializeWidget(syncSettings, effectiveRole) {
    const GDI = window.GDI;
    
    const widgetPosition = syncSettings.widgetPosition || 'top';
    const widgetScale = syncSettings.widgetScale || '1.0';
    const widgetOpacity = (syncSettings.widgetOpacity !== undefined ? syncSettings.widgetOpacity : 100) / 100;
    const widgetSmartHide = syncSettings.widgetSmartHide || false;
    const widgetAutoExpand = syncSettings.widgetAutoExpand !== false;
    
    const currentRole = effectiveRole || 'link-builder';
    const currentDomain = window.location.hostname.replace(/^www\./, '');
    const primaryColor = syncSettings.themePrimary || '#2563EB';
    const isDark = syncSettings.darkMode || false;
    
    let isPbn = false;
    let isApproved = false;
    let isOutreached = false;
    let clientName = '';
    let displayPrice = '-';
    let history = null;
    let hasAutoExpanded = false;

    // ─── Page Shift Logic ───
    let shiftStyle = document.getElementById('gdi-page-shift-style');
    if (!shiftStyle) {
      shiftStyle = document.createElement('style');
      shiftStyle.id = 'gdi-page-shift-style';
      document.head.appendChild(shiftStyle);
    }
    
    const togglePageShift = (isMinimized, isHiddenByScroll = false) => {
      const prop = widgetPosition === 'top' ? 'margin-top' : 'margin-bottom';
      // If hidden by scroll, we remove the margin to slide page back naturally
      const marginSize = (isMinimized || isHiddenByScroll) ? '0' : `calc(56px * ${widgetScale})`;
      shiftStyle.textContent = `
        html.gdi-dock-active { 
          ${prop}: ${marginSize} !important; 
          transition: ${prop} 0.3s ease; 
        }
      `;
      document.documentElement.classList.toggle('gdi-dock-active', !isMinimized && !isHiddenByScroll);
    };

    // ================== ENHANCED INDEXABILITY CHECKER ==================
    const checkIndexability = async () => {
      const result = {
        isIndexable: true, isNoindex: false, isNofollow: false,
        noarchive: false, nosnippet: false, noimageindex: false,
        notranslate: false, unavailable_after: null, maxSnippet: null,
        maxImagePreview: null, maxVideoPreview: null, indexIfEmbedded: false,
        metaRobotsFound: false, metaRobotsTag: null, metaGooglebotTag: null,
        metaBingbotTag: null, metaSlurpTag: null, metaMsnbotTag: null,
        metaDuckDuckBotTag: null, metaBaiduspiderTag: null, metaYandexTag: null,
        xRobotsTag: null, xRobotsTagChecked: false,
        canonicalUrl: null, canonicalSelfReferencing: null, canonicalCrossDomain: null,
        robotsTxtDisallowed: false, robotsTxtChecked: false, robotsTxtRules: [],
        hasMetaRefresh: false, hasJsRedirect: false, metaRefreshUrl: null,
        hasContent: false, wordCount: 0, contentQualityScore: 0,
        hasTrackingParams: false, hasSessionId: false, hasPaginationParams: false,
        hasSortingParams: false, urlLength: 0, urlDepth: 0,
        directivesText: '', issues: [], warnings: [], score: 100
      };

      const metaTags = document.querySelectorAll('meta[name], meta[property]');
      
      metaTags.forEach(meta => {
        const name = (meta.getAttribute('name') || meta.getAttribute('property') || '').toLowerCase();
        const content = (meta.getAttribute('content') || '').toLowerCase();
        
        if (name === 'robots' || name === 'googlebot' || name === 'bingbot' || 
            name === 'slurp' || name === 'msnbot' || name === 'duckduckbot' ||
            name === 'baiduspider' || name === 'yandex') {
          
          result.metaRobotsFound = true;
          
          if (name === 'robots') result.metaRobotsTag = content;
          if (name === 'googlebot') result.metaGooglebotTag = content;
          if (name === 'bingbot') result.metaBingbotTag = content;
          if (name === 'slurp') result.metaSlurpTag = content;
          if (name === 'msnbot') result.metaMsnbotTag = content;
          if (name === 'duckduckbot') result.metaDuckDuckBotTag = content;
          if (name === 'baiduspider') result.metaBaiduspiderTag = content;
          if (name === 'yandex') result.metaYandexTag = content;
          
          const directives = content.split(/[\s,]+/);
          
          directives.forEach(directive => {
            const clean = directive.trim();
            if (clean === 'noindex') { result.isNoindex = true; result.isIndexable = false; result.score -= 50; result.issues.push('Meta robots tag contains "noindex" directive'); }
            if (clean === 'nofollow') { result.isNofollow = true; result.score -= 10; result.warnings.push('Meta robots tag contains "nofollow" directive'); }
            if (clean === 'noarchive') { result.noarchive = true; result.score -= 5; result.warnings.push('Meta robots tag contains "noarchive" directive'); }
            if (clean === 'nosnippet') { result.nosnippet = true; result.score -= 10; result.issues.push('Meta robots tag contains "nosnippet" - prevents rich snippets'); }
            if (clean === 'noimageindex') { result.noimageindex = true; result.score -= 5; result.warnings.push('Meta robots tag contains "noimageindex" directive'); }
            if (clean === 'notranslate') { result.notranslate = true; }
            if (clean.startsWith('max-snippet:')) { const val = parseInt(clean.split(':')[1]); result.maxSnippet = isNaN(val) ? null : val; }
            if (clean.startsWith('max-image-preview:')) { result.maxImagePreview = clean.split(':')[1].trim(); }
            if (clean.startsWith('max-video-preview:')) { const val = parseInt(clean.split(':')[1]); result.maxVideoPreview = isNaN(val) ? null : val; }
            if (clean.startsWith('unavailable_after:')) { result.unavailable_after = clean.split(':').slice(1).join(':').trim(); result.score -= 20; result.issues.push(`Page set to expire: ${result.unavailable_after}`); }
            if (clean === 'indexifembedded') { result.indexIfEmbedded = true; result.warnings.push('Page uses "indexifembedded" - may not be indexed standalone'); }
          });
        }
      });

      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink && canonicalLink.href) {
        result.canonicalUrl = canonicalLink.href;
        const currentUrl = window.location.href.split('#')[0].split('?')[0].replace(/\/$/, '');
        const canonicalClean = canonicalLink.href.split('#')[0].split('?')[0].replace(/\/$/, '');
        
        if (canonicalClean === currentUrl) { result.canonicalSelfReferencing = true; } else {
          result.canonicalSelfReferencing = false;
          try {
            const canonicalUrlObj = new URL(canonicalLink.href);
            const currentUrlObj = new URL(window.location.href);
            if (canonicalUrlObj.hostname !== currentUrlObj.hostname) {
              result.canonicalCrossDomain = true; result.score -= 40; result.issues.push(`Canonical points to different domain: ${canonicalUrlObj.hostname}`);
            } else {
              result.canonicalCrossDomain = false; result.score -= 15; result.warnings.push('Canonical URL does not match current URL');
            }
          } catch (e) { result.score -= 15; result.warnings.push('Invalid canonical URL format'); }
        }
      } else {
        result.canonicalSelfReferencing = null; result.score -= 5; result.warnings.push('No canonical tag found');
      }

      const metaRefresh = document.querySelector('meta[http-equiv="refresh"]');
      if (metaRefresh) {
        result.hasMetaRefresh = true;
        const content = metaRefresh.getAttribute('content') || '';
        const match = content.match(/url=([^;]+)/i);
        if (match) {
          result.metaRefreshUrl = match[1].trim(); result.score -= 30; result.issues.push(`Meta refresh redirect detected to: ${result.metaRefreshUrl}`);
        }
      }

      const scripts = document.querySelectorAll('script');
      const jsRedirectPatterns = [ /window\.location\s*=\s*['"]([^'"]+)['"]/, /window\.location\.href\s*=\s*['"]([^'"]+)['"]/, /window\.location\.replace\s*\(\s*['"]([^'"]+)['"]\)/, /document\.location\s*=\s*['"]([^'"]+)['"]/, /location\.href\s*=\s*['"]([^'"]+)['"]/ ];
      scripts.forEach(script => {
        const content = script.textContent || '';
        jsRedirectPatterns.forEach(pattern => {
          if (pattern.test(content) && !script.src && !script.closest('body')) {
            result.hasJsRedirect = true; result.score -= 25; result.issues.push('JavaScript redirect detected (may prevent indexing)');
          }
        });
      });

      const bodyText = document.body?.innerText || '';
      result.wordCount = (bodyText.match(/\b\w+\b/g) || []).length;
      result.hasContent = result.wordCount > 0;
      
      if (result.wordCount < 50) { result.score -= 20; result.issues.push('Very low word count (< 50 words) - may be flagged as thin content'); } 
      else if (result.wordCount < 300) { result.score -= 10; result.warnings.push('Low word count (< 300 words) - may need more content'); }
      
      const paragraphs = bodyText.split('\n\n').filter(p => p.trim().length > 0);
      if (paragraphs.length < 2 && result.wordCount > 100) { result.score -= 5; result.warnings.push('Limited content structure - few distinct paragraphs'); }

      const currentUrl = window.location.href;
      result.urlLength = currentUrl.length;
      const urlPath = window.location.pathname.replace(/^\/|\/$/g, '');
      result.urlDepth = urlPath ? urlPath.split('/').length : 0;
      
      if (currentUrl.match(/[?&](utm_|fbclid|gclid|msclkid|mc_cid|mc_eid)/i)) { result.hasTrackingParams = true; result.score -= 5; result.warnings.push('URL contains tracking parameters - consider canonicalization'); }
      if (currentUrl.match(/[?&](sessionid|sid|sess)=/i)) { result.hasSessionId = true; result.score -= 15; result.issues.push('URL contains session ID - may cause duplicate content issues'); }
      if (currentUrl.match(/[?&]page=\d+/i)) { result.hasPaginationParams = true; result.score -= 5; result.warnings.push('Pagination detected - ensure proper rel="next"/"prev" implementation'); }
      if (currentUrl.match(/[?&](sort|order|dir)=/i)) { result.hasSortingParams = true; result.score -= 3; result.warnings.push('Sort parameters detected - consider canonical to main URL'); }
      if (result.urlLength > 115) { result.score -= 3; result.warnings.push('URL is very long - consider shortening'); }
      if (result.urlDepth > 5) { result.score -= 10; result.warnings.push('Deep URL structure (> 5 levels) - may impact crawl priority'); }

      try {
        const response = await fetch(window.location.href, { method: 'HEAD', cache: 'no-store', headers: { 'Accept': 'text/html' } });
        const xRobots = response.headers.get('X-Robots-Tag');
        result.xRobotsTag = xRobots; result.xRobotsTagChecked = true;
        if (xRobots) {
          const xRobotsLower = xRobots.toLowerCase();
          if (xRobotsLower.includes('noindex')) { result.isNoindex = true; result.isIndexable = false; result.score -= 50; result.issues.push('X-Robots-Tag HTTP header contains "noindex"'); }
          if (xRobotsLower.includes('nofollow')) { result.isNofollow = true; result.score -= 10; result.warnings.push('X-Robots-Tag header contains "nofollow"'); }
        }
      } catch (e) { result.xRobotsTag = 'Unknown (fetch failed)'; result.xRobotsTagChecked = true; result.warnings.push('Unable to check HTTP headers for X-Robots-Tag'); }

      try {
        const robotsUrl = `${window.location.origin}/robots.txt`;
        const robotsResponse = await fetch(robotsUrl, { cache: 'no-store' });
        if (robotsResponse.ok) {
          const robotsTxt = await robotsResponse.text();
          result.robotsTxtChecked = true;
          const lines = robotsTxt.split('\n');
          let currentUserAgents = [];
          lines.forEach(line => {
            const trimmed = line.trim();
            if (trimmed.startsWith('User-agent:')) { currentUserAgents = [trimmed.split(':')[1].trim().toLowerCase()]; } 
            else if (trimmed.startsWith('Disallow:') || trimmed.startsWith('Allow:')) {
              const directive = trimmed.startsWith('Disallow:') ? 'Disallow' : 'Allow';
              const path = trimmed.split(':')[1].trim();
              if (currentUserAgents.includes('*') || currentUserAgents.includes('googlebot')) {
                result.robotsTxtRules.push({ userAgent: currentUserAgents.join(', '), directive: directive, path: path });
                if (directive === 'Disallow' && path) {
                  const currentPath = window.location.pathname;
                  const regexPattern = path.replace(/\*/g, '.*').replace(/\$/g, '$');
                  try {
                    const regex = new RegExp(`^${regexPattern}`);
                    if (regex.test(currentPath)) { result.robotsTxtDisallowed = true; result.isIndexable = false; result.score -= 40; result.issues.push(`URL disallowed in robots.txt for ${currentUserAgents.join(', ')}`); }
                  } catch (e) {
                    if (currentPath.startsWith(path) || currentPath === path) { result.robotsTxtDisallowed = true; result.isIndexable = false; result.score -= 40; result.issues.push(`URL disallowed in robots.txt for ${currentUserAgents.join(', ')}`); }
                  }
                }
              }
            }
          });
        }
      } catch (e) { result.robotsTxtChecked = false; }

      const directivesParts = [];
      if (result.metaRobotsTag) directivesParts.push(`meta: ${result.metaRobotsTag}`);
      if (result.metaGooglebotTag && result.metaGooglebotTag !== result.metaRobotsTag) directivesParts.push(`googlebot: ${result.metaGooglebotTag}`);
      if (result.xRobotsTag) directivesParts.push(`header: ${result.xRobotsTag}`);
      result.directivesText = directivesParts.length > 0 ? directivesParts.join(' | ') : 'Defaults to index, follow';
      
      result.score = Math.max(0, Math.min(100, result.score));
      if (result.isNoindex || result.robotsTxtDisallowed || result.hasMetaRefresh || result.canonicalCrossDomain) { result.isIndexable = false; }
      return result;
    };

    const getEssentialPages = () => {
      const aboutKW = ['about', 'about us', 'sobre', 'à propos', 'über uns', 'chi siamo'];
      const contactKW = ['contact', 'contact us', 'contacto', 'kontakt', 'contatti'];
      const blogKW = ['blog', 'articles', 'news', 'journal', 'resources', 'insights'];
      let hasAbout = false, hasContact = false, hasBlog = false;
      for (const link of document.querySelectorAll('a')) {
        if (hasAbout && hasContact && hasBlog) break;
        const text = (link.innerText || '').toLowerCase().trim();
        const href = (link.getAttribute('href') || '').toLowerCase();
        if (!hasAbout) hasAbout = aboutKW.some(kw => text.includes(kw) || href.includes(kw));
        if (!hasContact) hasContact = contactKW.some(kw => text.includes(kw) || href.includes(kw));
        if (!hasBlog) hasBlog = blogKW.some(kw => text.includes(kw) || href.includes(kw));
      }
      return { hasAbout, hasContact, hasBlog };
    };

    const hasSocialMedia = () => {
      const platforms = ['facebook.com', 'twitter.com', 'x.com', 'linkedin.com', 'instagram.com', 'youtube.com', 'tiktok.com', 'pinterest.com'];
      for (const a of document.querySelectorAll('a[href]')) {
        const href = a.href.toLowerCase();
        if (href.includes('/share') || href.includes('/intent') || href.includes('sharer')) continue;
        if (platforms.some(p => href.includes(p))) return true;
      }
      return false;
    };

    const getEmails = () => {
      const emails = new Set();
      const regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi;
      const bodyText = document.body?.innerText || '';
      bodyText.replace(regex, (email) => emails.add(email.toLowerCase()));
      document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
        const email = a.href.replace('mailto:', '').split('?')[0].trim().toLowerCase();
        if (email && !/\.(png|jpg|webp)$/.test(email)) emails.add(email);
      });
      return Array.from(emails).filter(e => !e.includes('example.com') && !e.includes('domain.com'));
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
      const html = document.documentElement.innerHTML;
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
      const prices = [];
      
      if (hist && hist.length > 0) {
        hist.forEach(([price]) => {
          const p = parseFloat(String(price).replace(/[^0-9.]/g, '')) || 0;
          if (p > 0) prices.push(p);
        });
      }

      if (domainClosedDeals && domainClosedDeals.length > 0) {
        domainClosedDeals.forEach(deal => {
          const p = parseFloat(String(deal.price).replace(/[^0-9.]/g, '')) || 0;
          if (p > 0) prices.push(p);
        });
      }

      if (prices.length === 0) return null;
      
      return {
        count: prices.length,
        average: Math.round(prices.reduce((a,b) => a+b, 0) / prices.length),
        lowest: Math.min(...prices),
        highest: Math.max(...prices)
      };
    };

    const getQuickSEO = () => {
      const currentUrl = location.href.split('#')[0];
      const canonical = document.querySelector('link[rel="canonical"]')?.href || '';
      
      let canonicalMatch = 'Missing';
      if (canonical) {
          const cleanCan = canonical.split('?')[0].replace(/\/$/, '');
          const cleanCur = currentUrl.split('?')[0].replace(/\/$/, '');
          canonicalMatch = (cleanCan === cleanCur) ? 'Match' : 'Mismatch';
      }
      
      const h1Count = document.querySelectorAll('h1').length;
      const wordCount = ((document.body?.innerText || '').match(/\b\w+\b/g) || []).length;
      
      return {
        isIndexable: true, // Updated async later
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
      const currentUrl = window.location.href.split('?')[0].replace(/\/$/, '');
      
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
      const isVue = document.querySelector('[data-v-app], #app');
      const isAngular = document.querySelector('[ng-version]');
      if (isReact || isVue || isAngular) {
        const fw = isReact ? 'React/Next' : isVue ? 'Vue/Nuxt' : 'Angular';
        banners.push({ text: `⚛️ JS-RENDERED (${fw})`, class: 'seo-info', title: 'Heavy client-side rendering detected. Verify JavaScript execution for crawling.' });
      }

      const schemaScripts = document.querySelectorAll('script[type="application/ld+json"]');
      if (schemaScripts.length > 0) {
        try {
          const json = JSON.parse(schemaScripts[0].textContent);
          let schemaType = json['@type'];
          if (Array.isArray(json) && json[0]) schemaType = json[0]['@type'];
          if (Array.isArray(schemaType)) schemaType = schemaType[0];
          if (schemaType) { banners.push({ text: `📊 ${schemaType}`, class: 'seo-schema', title: 'Primary structured data entity detected.' }); }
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
      const imagesWithoutAlt = Array.from(images).filter(img => !img.getAttribute('alt')).length;
      
      let internalLinks = 0, externalLinks = 0, nofollowLinks = 0;
      document.querySelectorAll('a[href]').forEach(a => {
        if (a.hostname && a.hostname !== location.hostname) externalLinks++; else internalLinks++;
        if (a.relList?.contains('nofollow')) nofollowLinks++;
      });

      let ogStatus = 'Missing';
      if (document.querySelector('meta[property="og:title"]') && document.querySelector('meta[property="og:image"]') && document.querySelector('meta[name="twitter:card"]')) {
        ogStatus = 'Fully Optimized';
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
    const host = document.createElement('div');
    host.id = 'gdi-mini-widget-host';
    host.style.cssText = `position:fixed!important;${widgetPosition}:0!important;left:0!important;width:100vw!important;z-index:2147483647!important;pointer-events:none!important;font-family:system-ui,sans-serif!important;`;
    host.style.setProperty('--w-primary-override', primaryColor);
    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: 'open' });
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

    // ─── Widget CSS ───
    // ─── Widget CSS ───
    const widgetCSS = document.createElement('style');
    widgetCSS.textContent = `
      :host { --w-transition: 200ms cubic-bezier(0.4, 0, 0.2, 1); }
      
      .dock-wrapper {
        width: 100%;
        transform-origin: center ${widgetPosition === 'top' ? 'top' : 'bottom'};
        transform: scale(${widgetScale});
        transition: transform var(--w-transition), opacity var(--w-transition);
        opacity: ${widgetOpacity};
      }
      
      .dock-wrapper:hover {
        opacity: 1;
      }

      .dock-container {
        background: var(--gdi-surface);
        border-${widgetPosition === 'top' ? 'bottom' : 'top'}: 1px solid var(--gdi-border);
        box-shadow: ${widgetPosition === 'top' ? '0 4px 6px -1px' : '0 -4px 6px -1px'} rgba(0,0,0,0.07);
        pointer-events: auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 24px;
        height: 56px;
        box-sizing: border-box;
        color: var(--gdi-text-primary);
        transition: all var(--w-transition);
        
        /* The Fix: Allow horizontal scrolling on smaller screens */
        overflow-x: auto;
        white-space: nowrap;
        gap: 16px;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none; /* Firefox */
      }
      
      .dock-container::-webkit-scrollbar { display: none; } /* Chrome/Safari */
      
      /* Ensure groups don't shrink inside the scrollable container */
      .left-section, .stat-group, .btn-group { flex-shrink: 0; }
      
      .dock-container.minimized {
        position: fixed;
        ${widgetPosition}: 24px;
        right: 24px;
        left: auto;
        border-radius: 12px;
        border: 1px solid var(--gdi-border);
        box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
        padding: 6px 12px;
        height: auto;
        overflow-x: visible;
      }
      
      .dock-wrapper.scroll-hidden {
        transform: scale(${widgetScale}) translateY(${widgetPosition === 'top' ? '-120%' : '120%'});
        opacity: 0;
        pointer-events: none;
      }
      
      .dock-container.minimized .stat-group,
      .dock-container.minimized .domain-lbl,
      .dock-container.minimized .role-badge,
      .dock-container.minimized .status-pill,
      .dock-container.minimized .seo-banner-container { display: none !important; }

      .status-pill {
        padding: 6px 12px;
        border-radius: 8px;
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        color: white;
        letter-spacing: 0.5px;
        max-width: 250px;
        white-space: normal;
        word-break: break-word;
        display: inline-flex;
        align-items: center;
        text-align: left;
        line-height: 1.2;
        max-height: 42px;
        overflow-y: auto;
      }
      
      .status-pill::-webkit-scrollbar { width: 2px; }
      .status-pill::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.3); border-radius: 2px; }

      .deja-fresh { background: var(--gdi-success); }
      .deja-known { background: var(--gdi-warning); color: #0F172A; }
      .deja-used { background: var(--gdi-error); }
      .deja-pbn { background: #000; color: #fff; }
      .deja-approved { background: var(--gdi-primary); }
      .deja-outreached { background: var(--gdi-info); }
      .deja-closed { background: var(--gdi-primary-gradient); color: white; }
      
      .index-score {
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .index-score.excellent { background: var(--gdi-success-light); color: var(--gdi-success); }
      .index-score.good { background: var(--gdi-info-light); color: var(--gdi-info); }
      .index-score.warning { background: var(--gdi-warning-light); color: var(--gdi-warning); }
      .index-score.poor { background: var(--gdi-error-light); color: var(--gdi-error); }
      
      .seo-banner-container { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
      .seo-fatal { background: var(--gdi-error); color: #FFFFFF; box-shadow: 0 0 0 2px rgba(239,68,68,0.3); animation: gdi-pulse 2s infinite; }
      .seo-warn { background: var(--gdi-warning-light); color: var(--gdi-warning); border: 1px solid var(--gdi-warning); }
      .seo-info { background: var(--gdi-surface-tertiary); color: var(--gdi-text-secondary); border: 1px solid var(--gdi-border); }
      .seo-schema { background: var(--gdi-info-light); color: var(--gdi-info); border: 1px solid var(--gdi-info); }
      
      .domain-lbl { font-size: 13px; font-weight: 700; margin-left: 12px; font-family: monospace; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .left-section { display: flex; align-items: center; }
      
      .role-badge {
        padding: 3px 10px;
        border-radius: 6px;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        margin-left: 10px;
        background: color-mix(in srgb, var(--gdi-primary) 15%, transparent);
        color: var(--gdi-primary);
        border: 1px solid color-mix(in srgb, var(--gdi-primary) 30%, transparent);
      }
      
      .stat-group { display: flex; align-items: center; gap: 16px; margin: 0 auto; flex-wrap: nowrap; }
      .stat { display: flex; align-items: center; gap: 6px; }
      .lbl { font-size: 10px; font-weight: 700; color: var(--gdi-text-muted); text-transform: uppercase; letter-spacing: 0.3px; }
      .sep { width: 1px; height: 16px; background: var(--gdi-border); }
      
      .btn-group { display: flex; gap: 8px; align-items: center; }
      .icon-btn {
        background: var(--gdi-surface-secondary);
        color: var(--gdi-text-primary);
        border: 1px solid var(--gdi-border);
        padding: 6px 12px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all var(--w-transition);
        height: 32px;
        box-sizing: border-box;
        white-space: nowrap;
      }
      .icon-btn:hover { background: var(--gdi-border); transform: translateY(-1px); }
      .icon-btn.active { background: var(--gdi-primary); color: white; border-color: var(--gdi-primary); }
      
      .badge { font-size: 10px; font-weight: 700; }
      .badge-pass { color: var(--gdi-success); }
      .badge-fail { color: var(--gdi-error); }
      .badge-warn { color: var(--gdi-warning); }

      @keyframes gdi-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
      .loading-spinner { display: inline-block; width: 12px; height: 12px; border: 2px solid var(--gdi-border); border-radius: 50%; border-top-color: var(--gdi-primary); animation: gdi-spin 0.8s linear infinite; }
      @keyframes gdi-spin { to { transform: rotate(360deg); } }
      
      /* ==================== WIDGET RESPONSIVENESS ==================== */
      @media (max-width: 1024px) {
        /* Hide complex SEO stats on tablets to prioritize action buttons */
        .stat-group { display: none; }
      }
      
      @media (max-width: 768px) {
        .dock-container { padding: 8px 12px; gap: 12px; }
        .domain-lbl, .role-badge { display: none; } /* Save space */
        .icon-btn { padding: 6px 8px; font-size: 11px; }
      }
    `;
    shadow.appendChild(widgetCSS);
    // ─── LOAD DATABASE & BUILD DOCK ───
    chrome.storage.local.get(['widgetMinimized', 'linktoolDB', 'pbnBlacklist', 'approvedSites', 'outreachedSites', 'closedDeals'], (prefs) => {
      const db = prefs.linktoolDB || {};
      const pbnList = (prefs.pbnBlacklist || []).map(item => typeof item === 'string' ? { domain: item } : item);
      const approvedList = prefs.approvedSites || [];
      const outreachedList = prefs.outreachedSites || [];
      const closedDeals = prefs.closedDeals || [];
      const domainClosedDeals = closedDeals.filter(d => d.domain?.toLowerCase() === currentDomain.toLowerCase());
      
      history = db[currentDomain];
      
      isPbn = pbnList.some(p => p.domain === currentDomain);
      isApproved = approvedList.some(a => a.domain === currentDomain);
      isOutreached = outreachedList.some(o => o.domain === currentDomain);
      const closedDeal = domainClosedDeals.length > 0 ? domainClosedDeals[0] : null;
      
      if (history && history.length > 0) {
        const [price, client] = history[0];
        clientName = client;
        displayPrice = price || '-';
      }

      // Banner
      let bannerClass, bannerText;
      if (isPbn) { bannerClass = 'deja-pbn'; bannerText = '🏴 TOXIC PBN'; }
      else if (closedDeal) { bannerClass = 'deja-closed'; bannerText = `CLOSED: ${closedDeal.category || 'Deal'}`; }
      else if (clientName) { bannerClass = 'deja-used'; bannerText = `USED: ${clientName}`; }
      else if (isOutreached) { bannerClass = 'deja-outreached'; bannerText = '📨 OUTREACHED'; }
      else if (isApproved) { bannerClass = 'deja-approved'; bannerText = '✅ APPROVED'; }
      else if (history) { bannerClass = 'deja-known'; bannerText = `IN DB: ${displayPrice}`; }
      else { bannerClass = 'deja-fresh'; bannerText = 'Fresh Target'; }

      const essentials = getEssentialPages();
      const socials = hasSocialMedia();
      const quickEmails = getEmails();
      const seo = getQuickSEO();

      let statsHTML = '';
      if (currentRole === 'senior-seo') {
        statsHTML = `
          <div class="stat"><span class="lbl">Index</span><span id="gdi-index-badge" class="badge"><span class="loading-spinner"></span></span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Canonical</span><span class="badge ${seo.canonicalMatch === 'Match' ? 'badge-pass' : 'badge-fail'}">${seo.canonicalMatch}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">H1</span><span class="badge ${seo.h1Count === 1 ? 'badge-pass' : 'badge-fail'}">${seo.h1Count}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Words</span><span class="badge ${seo.wordCount >= 300 ? 'badge-pass' : 'badge-fail'}">${seo.wordCount.toLocaleString()}</span></div>
          <div class="sep"></div>
          <div class="stat"><span class="lbl">Score</span><span id="gdi-index-score" class="index-score warning"><span class="loading-spinner"></span></span></div>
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

      let buttonsHTML = '';
      if (currentRole === 'senior-seo') {
        buttonsHTML = `
          <button id="core-audit-btn" class="icon-btn" title="1-Click Core Audits">🚀 Audits</button>
          <button id="seo-btn" class="icon-btn">⚙️ Tech Data</button>
          <button id="pbn-btn" class="icon-btn" style="color:${isPbn ? 'var(--gdi-success)' : 'var(--gdi-error)'};">${isPbn ? '✅ Unflag' : '🏴 Flag'}</button>
          <button id="min-btn" class="icon-btn">🔽</button>
        `;
      } else {
        buttonsHTML = `
          <button id="hl-btn" class="icon-btn" title="Highlight Links">🖍️ Links</button>
          <button id="eye-btn" class="icon-btn">👁️ Test</button>
          <button id="haggle-btn" class="icon-btn">💬 Haggle</button>
          <button id="email-btn" class="icon-btn">📧 Pitch</button>
          <button id="outreach-mark-btn" class="icon-btn" title="Mark as Outreached">📨 Mark</button>
          <button id="pbn-btn" class="icon-btn" style="color:${isPbn ? 'var(--gdi-success)' : 'var(--gdi-error)'};">${isPbn ? '✅ Unflag' : '🏴 Flag'}</button>
          <button id="min-btn" class="icon-btn">🔽</button>
        `;
      }

      let seniorBannersHTML = '';
      if (currentRole === 'senior-seo') {
        const seoBanners = getSeniorSEOBanners();
        if (seoBanners.length > 0) {
          seniorBannersHTML = `<div class="seo-banner-container" id="seo-banner-container">
            ${seoBanners.map(b => `<span class="status-pill ${b.class}" title="${b.title}">${b.text}</span>`).join('')}
          </div>`;
        } else {
          seniorBannersHTML = `<div class="seo-banner-container" id="seo-banner-container"></div>`;
        }
      }

      shadow.innerHTML += `
        <div class="dock-wrapper" id="dock-wrapper">
          <div class="dock-container ${prefs.widgetMinimized ? 'minimized' : ''}">
            <div class="left-section" style="gap: 8px;">
              ${currentRole === 'link-builder' ? 
                `<span class="status-pill ${bannerClass}" id="banner-pill" title="${bannerText}">${bannerText}</span>` : 
                `<span class="status-pill ${bannerClass}" id="banner-pill" style="opacity: 0.7; font-size: 9px; padding: 4px 8px;" title="${bannerText}">DB: ${bannerText.replace('TOXIC ', '').replace('APPROVED', 'APPV')}</span>`
              }
              ${seniorBannersHTML}
              <span class="domain-lbl" style="${currentRole === 'senior-seo' ? 'margin-left: 4px;' : ''}">${currentDomain}</span>
              <span class="role-badge">${currentRole === 'link-builder' ? '🔗 Link Builder' : '🧙‍♂️ Senior SEO'}</span>
            </div>
            <div class="stat-group">${statsHTML}</div>
            <div class="btn-group">${buttonsHTML}</div>
          </div>
        </div>
      `;

      // ─── ASYNC INDEXABILITY CHECK ───
      const runAsyncIndexabilityCheck = async () => {
        if (currentRole !== 'senior-seo') return;
        
        try {
          const idxResult = await checkIndexability();
          
          const indexBadge = shadow.getElementById('gdi-index-badge');
          if (indexBadge) {
            if (idxResult.isIndexable) {
              indexBadge.className = 'badge badge-pass';
              indexBadge.textContent = 'YES';
              indexBadge.title = idxResult.directivesText;
            } else {
              indexBadge.className = 'badge badge-fail';
              if (idxResult.robotsTxtDisallowed) { indexBadge.textContent = 'BLOCKED'; indexBadge.title = 'Disallowed in robots.txt'; } 
              else if (idxResult.isNoindex) { indexBadge.textContent = 'NOINDEX'; indexBadge.title = idxResult.issues.filter(i => i.includes('noindex')).join(', '); } 
              else if (idxResult.hasMetaRefresh) { indexBadge.textContent = 'REDIRECT'; indexBadge.title = 'Meta refresh redirect detected'; } 
              else { indexBadge.textContent = 'NO'; indexBadge.title = idxResult.issues.join('; '); }
            }
          }
          
          const scoreBadge = shadow.getElementById('gdi-index-score');
          if (scoreBadge) {
            scoreBadge.textContent = `${idxResult.score}/100`;
            scoreBadge.className = 'index-score';
            if (idxResult.score >= 90) { scoreBadge.classList.add('excellent'); scoreBadge.title = 'Excellent indexability'; } 
            else if (idxResult.score >= 70) { scoreBadge.classList.add('good'); scoreBadge.title = 'Good indexability'; } 
            else if (idxResult.score >= 50) { scoreBadge.classList.add('warning'); scoreBadge.title = 'Indexability concerns detected'; } 
            else { scoreBadge.classList.add('poor'); scoreBadge.title = 'Major indexability issues'; }
          }
          
          const bannerContainer = shadow.getElementById('seo-banner-container');
          if (bannerContainer) {
            const newBanners = getSeniorSEOBanners(idxResult);
            bannerContainer.innerHTML = newBanners.map(b => `<span class="status-pill ${b.class}" title="${b.title}">${b.text}</span>`).join('');
          }
          
          window._gdiLastIndexabilityResult = idxResult;
        } catch (e) {
          console.error('Indexability check failed:', e);
          const indexBadge = shadow.getElementById('gdi-index-badge');
          if (indexBadge) { indexBadge.className = 'badge badge-warn'; indexBadge.textContent = '?'; indexBadge.title = 'Check failed'; }
        }
      };

      if (currentRole === 'senior-seo') {
        runAsyncIndexabilityCheck();
      }

      const dock = shadow.querySelector('.dock-container');
      const dockWrapper = shadow.getElementById('dock-wrapper');
      let isMinimized = prefs.widgetMinimized || false;
      let isHiddenByScroll = false;
      
      togglePageShift(isMinimized, isHiddenByScroll);

      // ─── SMART AUTO-HIDE ON SCROLL ───
      if (widgetSmartHide) {
        let lastScrollY = window.scrollY;
        let ticking = false;
        
        window.addEventListener('scroll', () => {
          if (!ticking) {
            window.requestAnimationFrame(() => {
              if (isMinimized) { ticking = false; return; }
              
              const currentScrollY = window.scrollY;
              // Only hide if we scroll down more than 100px from top
              if (currentScrollY > 100) {
                if (currentScrollY > lastScrollY && !isHiddenByScroll) {
                  // Scrolling DOWN -> Hide
                  isHiddenByScroll = true;
                  dockWrapper.classList.add('scroll-hidden');
                  togglePageShift(isMinimized, isHiddenByScroll);
                } else if (currentScrollY < lastScrollY && isHiddenByScroll) {
                  // Scrolling UP -> Show
                  isHiddenByScroll = false;
                  dockWrapper.classList.remove('scroll-hidden');
                  togglePageShift(isMinimized, isHiddenByScroll);
                }
              } else if (isHiddenByScroll) {
                // At top -> Show
                isHiddenByScroll = false;
                dockWrapper.classList.remove('scroll-hidden');
                togglePageShift(isMinimized, isHiddenByScroll);
              }
              
              lastScrollY = currentScrollY;
              ticking = false;
            });
            ticking = true;
          }
        });
      }

      // ─── PBN TOGGLE ───
      const togglePbn = () => {
        chrome.storage.local.get(['pbnBlacklist', 'approvedSites'], (res) => {
          let list = (res.pbnBlacklist || []).map(i => typeof i === 'string' ? { domain: i } : i);
          const currentlyPbn = list.some(p => p.domain === currentDomain);
          
          if (!currentlyPbn) {
            if ((res.approvedSites || []).some(a => a.domain === currentDomain)) { GDI.showNotification('Site is Approved! Remove it first.', 'error'); return; }
            list.push({ domain: currentDomain, date: new Date().toLocaleDateString() });
            chrome.storage.local.set({ pbnBlacklist: list }, () => { updatePbnUI(true); GDI.showNotification('Added to PBN Blacklist', 'error'); });
          } else {
            list = list.filter(d => d.domain !== currentDomain);
            chrome.storage.local.set({ pbnBlacklist: list }, () => { updatePbnUI(false); GDI.showNotification('Removed from PBN Blacklist', 'info'); });
          }
        });
      };

      const updatePbnUI = (nowPbn) => {
        isPbn = nowPbn;
        const banner = shadow.getElementById('banner-pill');
        const pbnBtn = shadow.getElementById('pbn-btn');
        
        if (banner) {
          let newText = '';
          if (nowPbn) { banner.className = 'status-pill deja-pbn'; newText = '🏴 TOXIC PBN'; }
          else if (closedDeal) { banner.className = 'status-pill deja-closed'; newText = `CLOSED: ${closedDeal.category || 'Deal'}`; }
          else if (isApproved) { banner.className = 'status-pill deja-approved'; newText = '✅ APPROVED'; }
          else if (clientName) { banner.className = 'status-pill deja-used'; newText = `USED: ${clientName}`; }
          else if (isOutreached) { banner.className = 'status-pill deja-outreached'; newText = '📨 OUTREACHED'; }
          else if (history) { banner.className = 'status-pill deja-known'; newText = `IN DB: ${displayPrice}`; }
          else { banner.className = 'status-pill deja-fresh'; newText = 'Fresh Target'; }
          
          if (currentRole === 'senior-seo') { banner.textContent = `DB: ${newText.replace('TOXIC ', '').replace('APPROVED', 'APPV')}`; } 
          else { banner.textContent = newText; }
          
          banner.title = newText; // ensure title updates
        }
        if (pbnBtn) { pbnBtn.textContent = nowPbn ? '✅ Unflag' : '🏴 Flag'; pbnBtn.style.color = nowPbn ? 'var(--gdi-success)' : 'var(--gdi-error)'; }
      };

      // ─── LINK BUILDER PANELS ───
      const openEyeTest = () => {
        const emails = getEmails(); const forms = getContactForms();
        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } });
        
        content.appendChild(GDI.createElement('div', {
          styles: { fontSize: '10px', fontWeight: '700', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
          children: [
            GDI.createElement('span', { text: '📧 Emails Found' }),
            GDI.createElement('span', { styles: { padding: '2px 8px', borderRadius: '4px', fontWeight: '700', fontSize: '10px', background: emails.length > 0 ? 'var(--gdi-success-light)' : 'var(--gdi-error-light)', color: emails.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-error)' }, text: emails.length.toString() })
          ]
        }));

        if (emails.length > 0) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-surface-secondary)', border: '1px solid var(--gdi-border)', borderRadius: '6px', padding: '10px', maxHeight: '80px', overflowY: 'auto', fontSize: '12px' },
            children: emails.map(e => GDI.createElement('div', { text: `📧 ${e}`, styles: { marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gdi-text-primary)' } }))
          }));
        } else {
          content.appendChild(GDI.createElement('div', { text: 'No emails detected.', styles: { textAlign: 'center', padding: '12px', color: 'var(--gdi-text-muted)', fontSize: '12px' } }));
        }

        content.appendChild(GDI.createElement('div', {
          styles: { fontSize: '10px', fontWeight: '700', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', justifyContent: 'space-between', marginTop: '8px' },
          children: [
            GDI.createElement('span', { text: '📝 Contact Forms' }),
            GDI.createElement('span', { styles: { padding: '2px 8px', borderRadius: '4px', fontWeight: '700', fontSize: '10px', background: forms.length > 0 ? 'var(--gdi-success-light)' : 'var(--gdi-error-light)', color: forms.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-error)' }, text: forms.length.toString() })
          ]
        }));

        if (forms.length > 0) {
          forms.forEach(form => {
            content.appendChild(GDI.createElement('div', {
              styles: { fontSize: '11px', padding: '8px', background: 'var(--gdi-surface)', borderRadius: '6px', border: '1px solid var(--gdi-border)' },
              children: [
                GDI.createElement('div', { text: '📝 Contact Form', styles: { fontWeight: '600', color: 'var(--gdi-text-primary)', marginBottom: '4px' } }),
                GDI.createElement('div', { text: `Action: ${form.action}`, styles: { color: 'var(--gdi-text-muted)', fontSize: '10px' } }),
                GDI.createElement('div', { text: `Fields: ${form.hasEmail ? '✅' : '❌'} Email | ${form.hasName ? '✅' : '❌'} Name`, styles: { color: 'var(--gdi-text-muted)', fontSize: '10px' } })
              ]
            }));
          });
        } else {
          content.appendChild(GDI.createElement('div', { text: 'No contact forms detected.', styles: { fontSize: '12px', color: 'var(--gdi-text-muted)', padding: '8px' } }));
        }

        content.appendChild(GDI.createElement('div', { text: '🔍 Manual Checks', styles: { fontSize: '10px', fontWeight: '700', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '8px' } }));
        const chkDesign = GDI.createToggle({ label: 'Legit Layout (No templates)' });
        const chkGrammar = GDI.createToggle({ label: 'Natural Grammar & Content' });
        const chkOutbound = GDI.createToggle({ label: 'Clean Outbound Links' });
        content.appendChild(chkDesign.wrapper); content.appendChild(chkGrammar.wrapper); content.appendChild(chkOutbound.wrapper);

        const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginTop: '8px' } });
        actions.appendChild(GDI.createButton(isPbn ? '✅ Unflag PBN' : '🏴 Flag PBN', togglePbn, { variant: isPbn ? 'secondary' : 'danger', fullWidth: true }));
        actions.appendChild(GDI.createButton('✅ Approve Site', () => {
          if (!chkDesign.input.checked || !chkGrammar.input.checked || !chkOutbound.input.checked) { GDI.showNotification('Please verify all manual checks.', 'error'); return; }
          chrome.storage.local.get(['approvedSites', 'pbnBlacklist'], (res) => {
            if ((res.pbnBlacklist || []).some(p => (p.domain || p) === currentDomain)) { GDI.showNotification('Site is on PBN Blacklist! Unflag it first.', 'error'); return; }
            let list = res.approvedSites || [];
            const emails = getEmails();
            list.push({ domain: currentDomain, emails: emails.join(', ') || 'No email', date: new Date().toLocaleDateString(), status: 'Pending' });
            chrome.storage.local.set({ approvedSites: list }, () => { isApproved = true; updatePbnUI(false); GDI.showNotification('Approved!', 'success'); });
          });
        }, { variant: 'success', fullWidth: true }));
        content.appendChild(actions);

        GDI.createModal('👁️ Eye Test', content, { renderTo: shadow, width: '450px', icon: '👁️' });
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
              GDI.createElement('div', { text: `Total Entries: ${intel.count}`, styles: { display: 'flex', justifyContent: 'space-between', marginTop: '4px', borderTop: '1px solid var(--gdi-border-light)', paddingTop: '4px', fontStyle: 'italic' } })
            ]
          }));
        }

        const { wrapper: inputWrap, input } = GDI.createInputField({ label: '💰 Asking Price ($)', type: 'number', placeholder: '150' });
        content.appendChild(inputWrap);
        const resultDiv = GDI.createElement('div', { styles: { display: 'none', marginTop: '8px' } });
        content.appendChild(resultDiv);

        content.appendChild(GDI.createButton('💬 Calculate', () => {
          const ask = parseFloat(input.value) || 0;
          if (ask <= 0) { GDI.showNotification('Enter a valid price', 'warning'); return; }
          let target = intel ? Math.floor(intel.average * 0.8) : Math.floor(ask * 0.5);
          resultDiv.style.display = 'block'; resultDiv.innerHTML = '';
          resultDiv.appendChild(GDI.createElement('div', { styles: { fontSize: '24px', fontWeight: '800', color: 'var(--gdi-success)', textAlign: 'center', marginBottom: '8px' }, text: `$${target}` }));
          resultDiv.appendChild(GDI.createButton('📋 Copy Reply', () => {
            navigator.clipboard.writeText(`Hi,\nThanks for the rates! Our budget is tight. Would you consider $${target}?\n\nWe pay instantly via PayPal.`);
            GDI.showNotification('Copied!', 'success');
          }, { variant: 'primary', fullWidth: true }));
        }, { variant: 'primary', fullWidth: true }));

        GDI.createModal('💬 Haggle Calculator', content, { renderTo: shadow, width: '420px', icon: '💬' });
      };

      const openEmail = () => {
        const emails = getEmails();
        const domain = window.location.hostname.replace(/^www\./, '');
        const pageTitle = document.title || '';
        const h1 = document.querySelector('h1')?.textContent?.trim() || pageTitle;
        const bodyText = (document.body?.innerText || '').replace(/\s+/g, ' ').substring(0, 3000);
        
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
          generateAiBtn.textContent = '⏳ Reading Article & Thinking...'; generateAiBtn.disabled = true;
          const offer = offerInput.value.trim() || 'a mutually beneficial content collaboration';
          
          chrome.storage.sync.get({ personas: [] }, (settings) => {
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
                generateAiBtn.textContent = '🪄 Regenerate Pitch'; generateAiBtn.disabled = false;
                if (chrome.runtime.lastError || !response || !response.success) { GDI.showNotification(response?.error || '❌ Failed to generate email.', 'error'); return; }
                textarea.value = response.text.replace(/```/g, '').trim();
                GDI.showNotification('✅ Personalized Pitch Generated!', 'success');
              });
          });
        }, { variant: 'primary', fullWidth: true });

        actions.appendChild(generateAiBtn);
        actions.appendChild(GDI.createButton('📋 Copy Email', () => {
          navigator.clipboard.writeText(textarea.value);
          GDI.showNotification('✅ Copied to clipboard!', 'success');
        }, { variant: 'secondary', fullWidth: true }));
        content.appendChild(actions);

        GDI.createModal('🪄 AI Personalized Outreach', content, { renderTo: shadow, width: '560px', icon: '🪄' });
      };

      // ─── SENIOR SEO PANEL (COMPLETE WITH ACCURATE INDEX DATA) ───
      const openSEO = async () => {
        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '8px' } });
        content.appendChild(GDI.createElement('div', { text: '⏳ Gathering deep technical data & checking indexability...', styles: { textAlign: 'center', padding: '20px', color: 'var(--gdi-text-muted)', fontSize: '12px' } }));
        const { close } = GDI.createModal('⚙️ Technical SEO Data', content, { renderTo: shadow, width: '520px', icon: '⚙️' });

        const dSEO = await extractDeepSEOData();
        const idxResult = dSEO.indexabilityResult || window._gdiLastIndexabilityResult || await checkIndexability();
        const techStack = detectTechStack();
        
        content.innerHTML = '';
        
        const statRow = (label, value, status, tooltip = '') => GDI.createElement('div', {
          styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--gdi-surface-secondary)', borderRadius: '6px', fontSize: '12px', border: '1px solid var(--gdi-border)' },
          attrs: tooltip ? { title: tooltip } : {},
          children: [
            GDI.createElement('span', { text: label, styles: { color: 'var(--gdi-text-muted)', fontWeight: '600' } }),
            GDI.createElement('span', { text: value, styles: { fontWeight: '700', color: `var(--gdi-${status})` } })
          ]
        });

        // Indexability Section
        content.appendChild(GDI.createElement('div', { text: '🔍 Indexability Analysis', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Overall Score', `${idxResult.score}/100`, idxResult.score >= 90 ? 'success' : idxResult.score >= 70 ? 'info' : 'warning'));
        content.appendChild(statRow('Indexable', idxResult.isIndexable ? '✅ Yes' : '❌ No', idxResult.isIndexable ? 'success' : 'error', idxResult.isIndexable ? '' : idxResult.issues.filter(i => i.includes('noindex') || i.includes('BLOCKED')).join('; ')));
        content.appendChild(statRow('Meta Robots', idxResult.directivesText || 'Not set', idxResult.isNoindex ? 'error' : 'success'));
        content.appendChild(statRow('X-Robots-Tag (HTTP)', idxResult.xRobotsTag || 'None', idxResult.xRobotsTag?.includes('noindex') ? 'error' : 'success'));
        content.appendChild(statRow('Robots.txt', idxResult.robotsTxtChecked ? (idxResult.robotsTxtDisallowed ? '❌ Disallowed' : '✅ Allowed') : 'Not checked', idxResult.robotsTxtDisallowed ? 'error' : 'success'));
        content.appendChild(statRow('Canonical', idxResult.canonicalUrl || 'Missing', idxResult.canonicalSelfReferencing ? 'success' : 'warning', idxResult.canonicalUrl ? `Points to: ${idxResult.canonicalUrl}` : 'No canonical tag found'));

        if (idxResult.issues.length > 0) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-error-light)', border: '1px solid var(--gdi-error)', borderRadius: '8px', padding: '10px', marginTop: '4px' },
            children: [
              GDI.createElement('div', { text: '🚨 Critical Issues:', styles: { fontWeight: '700', color: 'var(--gdi-error)', fontSize: '11px', marginBottom: '6px' } }),
              ...idxResult.issues.map(issue => GDI.createElement('div', { text: `• ${issue}`, styles: { fontSize: '11px', color: 'var(--gdi-text-primary)', marginBottom: '3px', paddingLeft: '4px' } }))
            ]
          }));
        }
        
        if (idxResult.warnings.length > 0) {
          content.appendChild(GDI.createElement('div', {
            styles: { background: 'var(--gdi-warning-light)', border: '1px solid var(--gdi-warning)', borderRadius: '8px', padding: '10px', marginTop: '4px' },
            children: [
              GDI.createElement('div', { text: '⚠️ Warnings:', styles: { fontWeight: '700', color: 'var(--gdi-warning)', fontSize: '11px', marginBottom: '6px' } }),
              ...idxResult.warnings.map(warning => GDI.createElement('div', { text: `• ${warning}`, styles: { fontSize: '11px', color: 'var(--gdi-text-primary)', marginBottom: '3px', paddingLeft: '4px' } }))
            ]
          }));
        }

        // Meta & On-Page
        content.appendChild(GDI.createElement('div', { text: '🏷️ Meta & On-Page', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        const seo = getQuickSEO();
        content.appendChild(statRow('Title Tag', `${seo.titleLength} chars`, seo.titleLength >= 50 && seo.titleLength <= 60 ? 'success' : 'warning'));
        content.appendChild(statRow('Meta Desc', seo.metaDescLength ? `${seo.metaDescLength} chars` : 'Missing', seo.metaDescLength >= 120 && seo.metaDescLength <= 160 ? 'success' : 'error'));
        content.appendChild(statRow('Lang Attr', seo.langAttr, seo.langAttr !== 'Missing' ? 'success' : 'error'));

        // Structure
        content.appendChild(GDI.createElement('div', { text: '🏗️ Page Structure', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Headings', `H1:${seo.h1Count} | H2:${dSEO.h2Count} | H3:${dSEO.h3Count}`, seo.h1Count === 1 ? 'success' : 'error'));
        content.appendChild(statRow('DOM Elements', dSEO.domSize.toLocaleString(), dSEO.domSize < 1500 ? 'success' : dSEO.domSize > 3000 ? 'error' : 'warning'));
        content.appendChild(statRow('Schema Detected', dSEO.schemaDisplay, dSEO.schemaDisplay !== 'None Detected' ? 'success' : 'warning'));

        // Tech Stack
        content.appendChild(GDI.createElement('div', { text: '🛠️ Technology Stack', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(GDI.createElement('div', {
          styles: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
          children: techStack.map(t => GDI.createElement('span', { html: `${t.icon} <b>${t.name}</b> <span style="opacity:0.6;font-size:9px;margin-left:4px;text-transform:uppercase;">${t.type}</span>`, styles: { padding: '6px 12px', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', borderRadius: '6px', fontSize: '11px', border: '1px solid var(--gdi-border)', display: 'inline-flex', alignItems: 'center', gap: '4px' } }))
        }));

        // Links & Media
        content.appendChild(GDI.createElement('div', { text: '🔗 Links & Media', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Missing Alt Text', `${dSEO.imagesWithoutAlt} / ${dSEO.totalImages}`, dSEO.imagesWithoutAlt === 0 ? 'success' : 'error'));
        content.appendChild(statRow('Links (Int / Ext)', `${dSEO.internalLinks} / ${dSEO.externalLinks}`, 'success'));
        content.appendChild(statRow('NoFollow Links', dSEO.nofollowLinks.toString(), dSEO.nofollowLinks > 0 ? 'warning' : 'success'));

        // Performance
        content.appendChild(GDI.createElement('div', { text: '🚀 Social & Performance', styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '12px', marginBottom: '4px', padding: '4px 0', borderBottom: '2px solid var(--gdi-primary)' } }));
        content.appendChild(statRow('Social Cards (OG)', dSEO.ogStatus, dSEO.ogStatus === 'Fully Optimized' ? 'success' : dSEO.ogStatus === 'Partial Setup' ? 'warning' : 'error'));
        content.appendChild(statRow('Reading Time', `~${seo.readingTime} min`, 'success'));
        content.appendChild(statRow('Load Time', dSEO.loadTimeSec, parseFloat(dSEO.loadTimeSec) < 2.5 ? 'success' : 'warning'));

        // Actions
        const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginTop: '12px' } });
        btnRow.appendChild(GDI.createButton('📊 View Full Page Report', () => { close(); openFullSEOReport(); }, { variant: 'primary', fullWidth: true }));
        content.appendChild(btnRow);
      };

      // ─── FULL PAGE SEO REPORT GENERATOR (SEOQUAKE STYLE) ───
      const openFullSEOReport = () => {
        const title = document.title;
        const metaDesc = document.querySelector('meta[name="description"]')?.content || '';
        const canonical = document.querySelector('link[rel="canonical"]')?.href || '';
        const wordCount = (document.body.innerText.match(/\b\w+\b/g) || []).length;
        
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({ tag: h.tagName.toUpperCase(), text: h.textContent.trim().substring(0, 100) }));
        const images = Array.from(document.querySelectorAll('img')).map(img => ({ src: img.src || img.currentSrc || '', alt: img.getAttribute('alt'), isMissingAlt: img.getAttribute('alt') === null || img.getAttribute('alt').trim() === '' }));
        const links = Array.from(document.querySelectorAll('a[href]')).map(a => {
          let isInternal = false;
          try { isInternal = new URL(a.href, location.origin).hostname === location.hostname; } catch(e) {}
          return { href: a.href, text: a.textContent.trim().substring(0, 60), isInternal, isNofollow: a.relList?.contains('nofollow') };
        });

        const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
        content.appendChild(GDI.createToolHeader('📊 Full Page SEO Report', 'Comprehensive on-page diagnosis & architecture', window.DESIGN_TOKENS.colors.primaryGradient));

        const idxResult = window._gdiLastIndexabilityResult;
        const topRow = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--gdi-border)', marginBottom: '16px', padding: '0 8px', flexShrink: '0' } });
        const tabsContainer = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' } });
        
        const exportBtn = GDI.createButton('📥 Export CSV', () => {
          let csv = 'Category,Type,Detail 1,Detail 2\n';
          if (idxResult) {
            csv += '"Indexability","Score","' + idxResult.score + '/100",""\n';
            csv += '"Indexability","Indexable","' + (idxResult.isIndexable ? 'Yes' : 'No') + '",""\n';
            csv += '"Indexability","Meta Robots","' + (idxResult.directivesText || 'Not set') + '",""\n';
            csv += '"Indexability","X-Robots-Tag","' + (idxResult.xRobotsTag || 'None') + '",""\n';
            csv += '"Indexability","Robots.txt","' + (idxResult.robotsTxtDisallowed ? 'Disallowed' : 'Allowed') + '",""\n';
            if (idxResult.issues.length > 0) csv += '"Indexability","Issues","' + idxResult.issues.join('; ').replace(/"/g, '""') + '",""\n';
          }
          csv += '"Overview","URL","' + window.location.href + '",""\n';
          csv += '"Overview","Title","' + title.replace(/"/g, '""') + '",""\n';
          csv += '"Overview","Meta Description","' + metaDesc.replace(/"/g, '""') + '",""\n';
          csv += '"Overview","Canonical","' + canonical + '",""\n';
          csv += '"Overview","Word Count","' + wordCount + '",""\n';
          headings.forEach(h => { csv += '"Heading","' + h.tag + '","' + h.text.replace(/"/g, '""') + '",""\n'; });
          images.forEach(img => { csv += '"Image","' + (img.isMissingAlt ? 'Missing Alt' : 'Has Alt') + '","' + img.src + '","' + (img.alt || '').replace(/"/g, '""') + '"\n'; });
          links.forEach(l => { csv += '"Link","' + (l.isInternal ? 'Internal' : 'External') + '","' + l.href + '","' + (l.text || '').replace(/"/g, '""') + '"\n'; });
          const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const a = GDI.createElement('a'); a.href = url; a.download = `seo-report-${window.location.hostname.replace('www.', '')}-${new Date().toISOString().split('T')[0]}.csv`;
          a.click(); URL.revokeObjectURL(url); GDI.showNotification('✅ CSV Exported!', 'success');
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
              <div style="font-size:13px;word-break:break-all;color:var(--gdi-text-primary);">${window.location.href}</div>
            </div>
            <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Title (${title.length})</div>
              <div style="font-size:14px;font-weight:600;color:${title.length >= 30 && title.length <= 60 ? 'var(--gdi-success)' : 'var(--gdi-warning)'}">${title || 'Missing'}</div>
            </div>
            <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Meta Description (${metaDesc.length})</div>
              <div style="font-size:13px;color:${metaDesc.length >= 120 && metaDesc.length <= 160 ? 'var(--gdi-success)' : 'var(--gdi-warning)'}">${metaDesc || 'Missing'}</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div style="padding:12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;">Canonical</div>
                <div style="font-size:13px;word-break:break-all;color:var(--gdi-text-primary);">${canonical || 'Missing'}</div>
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
              <div style="font-size:11px;color:var(--gdi-text-muted);text-transform:uppercase;font-weight:700;margin-bottom:8px;">Indexability Score</div>
              <div style="font-size:48px;font-weight:800;color:${scoreColor};">${idxResult.score}<span style="font-size:24px;">/100</span></div>
              <div style="font-size:14px;font-weight:600;color:${idxResult.isIndexable ? 'var(--gdi-success)' : 'var(--gdi-error)'};margin-top:4px;">
                ${idxResult.isIndexable ? '✅ Indexable' : '❌ Not Indexable'}
              </div>
            </div>
          `;
          
          idxHtml += `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">Meta Robots</div>
                <div style="font-size:13px;color:${idxResult.isNoindex ? 'var(--gdi-error)' : 'var(--gdi-success)'};font-weight:600;">${idxResult.directivesText || 'Not set'}</div>
              </div>
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">X-Robots-Tag</div>
                <div style="font-size:13px;color:${idxResult.xRobotsTag?.includes('noindex') ? 'var(--gdi-error)' : 'var(--gdi-success)'};font-weight:600;">${idxResult.xRobotsTag || 'None'}</div>
              </div>
              <div style="padding:10px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:8px;">
                <div style="font-size:10px;color:var(--gdi-text-muted);text-transform:uppercase;">Robots.txt</div>
                <div style="font-size:13px;color:${idxResult.robotsTxtDisallowed ? 'var(--gdi-error)' : 'var(--gdi-success)'};font-weight:600;">${idxResult.robotsTxtDisallowed ? 'Disallowed' : 'Allowed'}</div>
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
                ${idxResult.issues.map(i => `<div style="font-size:11px;color:var(--gdi-text-primary);margin-bottom:3px;">• ${i}</div>`).join('')}
              </div>
            `;
          }
          
          if (idxResult.warnings.length > 0) {
            idxHtml += `
              <div style="padding:12px;background:var(--gdi-warning-light);border:1px solid var(--gdi-warning);border-radius:8px;">
                <div style="font-weight:700;color:var(--gdi-warning);font-size:12px;margin-bottom:6px;">⚠️ Warnings</div>
                ${idxResult.warnings.map(w => `<div style="font-size:11px;color:var(--gdi-text-primary);margin-bottom:3px;">• ${w}</div>`).join('')}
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
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><a href="${img.src}" target="_blank" style="color:var(--gdi-info);text-decoration:none;">${img.src}</a></td>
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
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><a href="${l.href}" target="_blank" style="color:var(--gdi-text-primary);text-decoration:none;">${l.href}</a></td>
            <td style="padding:8px;border-bottom:1px solid var(--gdi-border-light);color:var(--gdi-text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${GDI.escapeHtml(l.text) || '<em>None</em>'}</td>
          </tr>`;
        });
        lHtml += '</table>';
        tabPanels['links'].innerHTML = links.length ? lHtml : '<div style="padding:20px;text-align:center;color:var(--gdi-text-muted);">No links found.</div>';

        GDI.createModal('Full Page SEO Report', content, { renderTo: shadow, width: '900px', maxWidth: '95vw' });
      };

      // ─── EVENT BINDINGS ───
      if (currentRole === 'link-builder') {
        shadow.getElementById('hl-btn')?.addEventListener('click', () => {
            chrome.runtime.sendMessage({ action: 'executeTool', toolId: 'highlight-dofollow' });
        });

        shadow.getElementById('outreach-mark-btn')?.addEventListener('click', () => {
          chrome.storage.local.get(['outreachedSites'], (res) => {
            let list = res.outreachedSites || [];
            if (!list.some(o => o.domain === currentDomain)) {
              list.push({
                domain: currentDomain,
                emails: quickEmails.join(', ') || 'No email',
                date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                status: 'Outreached'
              });
              chrome.storage.local.set({ outreachedSites: list }, () => {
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
      
      shadow.getElementById('min-btn')?.addEventListener('click', () => {
        isMinimized = !isMinimized;
        dock.classList.toggle('minimized', isMinimized);
        shadow.getElementById('min-btn').textContent = isMinimized ? '🔽' : '🔼';
        chrome.storage.local.set({ widgetMinimized: isMinimized });
        togglePageShift(isMinimized, isHiddenByScroll);
      });

      if (widgetAutoExpand && !hasAutoExpanded && !isMinimized) {
        hasAutoExpanded = true;
        setTimeout(() => {
          if (currentRole === 'senior-seo') shadow.getElementById('seo-btn')?.click();
          else shadow.getElementById('eye-btn')?.click();
        }, 500);
      }

      console.log('🚀 GDI Floating Widget v5.0 active on', currentDomain, '| Role:', currentRole, '| Position:', widgetPosition, '| Scale:', widgetScale);
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'sync' && changes.darkMode) {
        host.setAttribute('data-gdi-theme', changes.darkMode.newValue ? 'dark' : 'light');
      }
    });
  }
})();