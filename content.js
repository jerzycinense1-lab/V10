// V10/content.js
(function() {
  'use strict';

  // 🛑 GUARD: Prevent double-listener bug if injected multiple times
  if (window._gdiContentRouterInitialized) return;
  window._gdiContentRouterInitialized = true;

  function initializeRouter() {
    
    // ─── LIVE THEME LISTENER ───
    try {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'sync' && window.GDI && window.GDI.ThemeEngine) {
          if (changes.darkMode !== undefined) {
            window.GDI.ThemeEngine.set(changes.darkMode.newValue ? 'dark' : 'light', false);
          }
          if (changes.themePrimary || changes.themeAccent) {
             chrome.storage.sync.get(['themePrimary', 'themeAccent'], (res) => {
                window.GDI.ThemeEngine.applyCustomColors(res.themePrimary, res.themeAccent);
             });
          }
        }
      });
    } catch (e) {}

    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      const { action, settings = {}, templates = {}, contextInfo = {} } = request;
      
      const SEOTools = window.SEOTools;

      // STRICT LAZY LOADING: If tools aren't injected yet, tell the sender to inject them
      if (!SEOTools || Object.keys(SEOTools).length === 0) {
        sendResponse({ success: false, requireInjection: true });
        return true;
      }
      
      // Check if advanced tools are needed but missing
      const advancedTools = [
        'advanced-text-compare', 'image-toolkit', 'maps-scraper', 'site-structure', 
        'keyword-rank-tracker', 'image-ocr', 'auto-featured-image', 'inline-article-images', 'html-cleaner', 'auto-prospect-scraper',
        'image-creator', 'image-resizer', 'image-cropper', 'image-filters',
        'image-watermark', 'image-converter', 'image-optimizer', 'image-exif',
        'image-base64', 'image-analyzer', 'image-sources', 'social-scheduler'
      ];
      
      if (advancedTools.includes(action) && !SEOTools.toolImageCreator) { // Check for a separated tool
        sendResponse({ success: false, requireAdvanced: true });
        return true;
      }
      
      try {
        if (window.GDI && window.GDI.ThemeEngine) {
          if (settings.themePrimary) {
            window.GDI.ThemeEngine.applyCustomColors(settings.themePrimary, settings.themeAccent);
          }
          if (settings.darkMode !== undefined) {
            window.GDI.ThemeEngine.set(settings.darkMode ? 'dark' : 'light', false);
          }
        }

        if (action.startsWith('custom-')) {
          if (SEOTools.toolCustomTemplate) {
            SEOTools.toolCustomTemplate(action, settings, templates);
            sendResponse({ success: true, message: 'Custom template opened!' });
          } else {
            sendResponse({ success: false, message: 'Tool not ready.' });
          }
          return true;
        }

        // Tool routing map
        const toolMap = {
          'wayback': () => { window.open(`https://web.archive.org/web/*/${window.location.href}`, '_blank'); return 'Opening Wayback Machine...'; },
          'whois': () => { window.open(`https://www.whois.com/whois/${window.location.hostname.replace(/^www\./, '')}`, '_blank'); return 'Opening WHOIS...'; },
          'pingdom': () => { window.open(`https://tools.pingdom.com/?url=${encodeURIComponent(window.location.href)}`, '_blank'); return 'Opening Pingdom...'; },
          'schema': () => { window.open(`https://validator.schema.org/#url=${encodeURIComponent(window.location.href)}`, '_blank'); return 'Opening Schema Validator...'; },
          'richresults': () => { window.open(`https://search.google.com/test/rich-results?url=${encodeURIComponent(window.location.href)}`, '_blank'); return 'Opening Rich Results...'; },
          'amp': () => { window.open(`https://search.google.com/test/amp?url=${encodeURIComponent(window.location.href)}`, '_blank'); return 'Opening AMP Test...'; },
          'authority': () => { window.open(`https://www.semrush.com/free-tools/website-authority-checker/?url=${encodeURIComponent(window.location.hostname.replace(/^www\./, ''))}`, '_blank'); return 'Opening...'; },
          'spamscore': () => { window.open(`https://websiteseochecker.com/spam-score-checker/?url=${encodeURIComponent(window.location.hostname.replace(/^www\./, ''))}`, '_blank'); return 'Opening...'; },
          'domainrating': () => { window.open(`https://ahrefs.com/website-authority-checker/?input=${encodeURIComponent(window.location.hostname.replace(/^www\./, ''))}`, '_blank'); return 'Opening...'; },
          'traffic': () => { window.open(`https://ahrefs.com/traffic-checker/?input=${encodeURIComponent(window.location.hostname.replace(/^www\./, ''))}&mode=subdomains`, '_blank'); return 'Opening...'; },
          
          'copy-url': () => { SEOTools.toolCopyUrl(); return 'URL copied!'; },
          'copy-domain': () => { SEOTools.toolCopyDomain(); return 'Domain copied!'; },
          'scroll': () => { SEOTools.toolScrollToBottom(); return 'Scrolled!'; },
          'nextpage': () => { SEOTools.toolNextPage(); return 'Navigating...'; },
          'full-page-capture': () => { SEOTools.toolFullPageCapture(); return 'Capturing...'; },
          'urlslug': () => { SEOTools.toolUrlSlugGenerator(); return 'URL Slug opened!'; },
          'whatsapp-link': () => { SEOTools.toolWhatsappLinkGenerator(); return 'WhatsApp link opened!'; },
          'email-extract': () => { SEOTools.toolEmailExtractor(); return 'Emails extracted!'; },
          'social-extract': () => { SEOTools.toolExtractSocial(); return 'Social links found!'; },
          'linkextract': () => { SEOTools.toolExtractLinks(); return 'Links extracted!'; },
          'domainextract': () => { SEOTools.toolExtractDomains(); return 'Domains extracted!'; },
          'bulk-google-domains': () => { SEOTools.toolExtractBulkGoogleDomains(); return 'Deep extraction started!'; },
          
          'password-manager': () => {
            try { chrome.runtime.sendMessage({ action: 'openUrl', url: chrome.runtime.getURL('password-manager.html') }); } 
            catch(e) { window.open(chrome.runtime.getURL('password-manager.html'), '_blank'); }
            return 'Opening Password Vault...';
          },
          
          'blogs': () => { SEOTools.toolFindBlog(); return 'Searching blog...'; },
          'guestpost': () => { SEOTools.toolFindGuestPost(); return 'Searching guest post...'; },
          'highlight-dofollow': () => { SEOTools.toolHighlightDoFollow(); return 'Highlighted!'; },
          'remove-highlights': () => { SEOTools.toolRemoveHighlights(); return 'Removed!'; },
          'keyword-density': () => { SEOTools.toolAnalyzeKeywordDensity(); return 'Density analyzed!'; },
          'serp-preview': () => { SEOTools.toolShowSerpPreview(); return 'SERP preview opened!'; },
          'broken-links': () => { SEOTools.toolCheckBrokenLinks(); return 'Checking links...'; },
          'pagespeed': () => { SEOTools.toolCheckPageSpeed(); return 'Opening PageSpeed...'; },
          'robots-txt': () => { SEOTools.toolCheckRobotsTxt(); return 'Opening robots.txt...'; },
          'sitemap': () => { SEOTools.toolCheckSitemap(); return 'Checking sitemap...'; },
          'metrics': () => { SEOTools.toolShowMetrics(); return 'Metrics opened!'; },
          
          'advance-payment': () => { SEOTools.toolPaymentForm('advance', settings); return 'Advance payment form opened!'; },
          'payment-paypal': () => { SEOTools.toolPaymentForm('paypal', settings); return 'PayPal form opened!'; },
          'payment-gcash': () => { SEOTools.toolPaymentForm('gcash', settings); return 'GCash form opened!'; },
          'send-article': () => { SEOTools.toolArticleForm('full', settings); return 'Article form opened!'; },
          'send-quick-article': () => { SEOTools.toolArticleForm('quick', settings); return 'Quick article form opened!'; },
          'article-followup': () => { SEOTools.toolFollowupForm(1, settings); return 'Follow-up opened!'; },
          'second-followup': () => { SEOTools.toolFollowupForm(2, settings); return '2nd follow-up opened!'; },
          'final-notice': () => { SEOTools.toolFollowupForm('final', settings); return 'Final notice opened!'; },
          'cancel': () => { SEOTools.toolCancelForm(settings); return 'Cancel form opened!'; },
          'declined': () => { SEOTools.toolDeclinedResponse(); return 'Declined template copied!'; },
          'send-invoice': () => { SEOTools.toolInvoiceForm(settings); return 'Invoice form opened!'; },
          'email-outreach': () => { SEOTools.toolOutreachTemplates(); return 'Templates loaded!'; },
          'nego': () => { SEOTools.toolOutreachTemplates(); return 'Templates loaded!'; },
          'contact-form': () => { SEOTools.toolFillContactForm(settings); return 'Form filler opened!'; },
          
          'searchoperators': () => { SEOTools.toolSearchOperators(); return 'Search operators opened!'; },
          'bulk-url': () => { SEOTools.toolBulkUrlOpener(); return 'Bulk URL opened!'; },
          'extract-fonts': () => { SEOTools.toolExtractTypography(); return 'Typography extracted!'; },
          'extract-colors': () => { SEOTools.toolExtractColorTheme(); return 'Color theme extracted!'; },
          'report-builder': () => { SEOTools.toolReportBuilder(); return 'Report builder opened!'; },
          'link-building-checklist': () => { SEOTools.toolLinkBuildingChecklist(); return 'Checklist opened!'; },
          'core-audits': () => { SEOTools.toolCoreAuditsDashboard(); return 'Core Audits opened!'; },
          'database-importer': () => { SEOTools.toolDatabaseImporter(); return 'DB Manager opened!'; },
          
          'advanced-text-compare': () => { SEOTools.advancedSEOCompare(contextInfo); return 'Advanced Text Compare opened!'; },
          'bulk-currency': () => { SEOTools.toolBulkCurrencyConverter(); return 'Currency converter opened!'; },
          'maps-scraper': () => { SEOTools.scrapeGoogleMaps(); return 'Google Maps Scraper opened!'; },
          'keyword-rank-tracker': () => { SEOTools.keywordRankTracker(); return 'Keyword Rank Tracker opened!'; },
          'site-structure': () => { SEOTools.visualizeSiteStructure(); return 'Site Structure Visualizer opened!'; },
          'social-preview': () => { SEOTools.toolSocialCardPreview(); return 'Social preview generated!'; },
          'image-downloader': () => { SEOTools.toolImageDownloader(); return 'Image downloader opened!'; },
          'clear-site-data': () => { SEOTools.toolClearSiteData(); return 'Clearing site data...'; },
          'multi-device': () => { SEOTools.toolMultiDeviceTester(); return 'Opening device emulators...'; },
          'generate-topics': () => { SEOTools.toolGenerateAITopics(); return 'Opening AI Topic Generator...'; },
          'html-cleaner': () => { SEOTools.toolHtmlCleaner(); return 'HTML Cleaner opened!'; },
          'social-scheduler': () => { SEOTools.toolSocialScheduler(); return 'Social Scheduler opened!'; }, 
          'auto-prospect-scraper': () => { SEOTools.toolAutoProspectScraper(); return 'Auto Prospector opened!'; },
          'ai-meta-generator': () => { SEOTools.toolGenerateAIMeta(); return 'AI meta generated!'; },
          
          // Separated Image Tools
          'image-creator': () => { SEOTools.toolImageCreator(); return 'Design Studio opened!'; },
          'image-resizer': () => { SEOTools.toolImageResizer(); return 'Image Resizer opened!'; },
          'image-cropper': () => { SEOTools.toolImageCropper(); return 'Smart Cropper opened!'; },
          'image-filters': () => { SEOTools.toolImageFilters(); return 'Image Filters opened!'; },
          'image-watermark': () => { SEOTools.toolImageWatermark(); return 'Watermark Engine opened!'; },
          'image-converter': () => { SEOTools.toolImageConverter(); return 'Image Converter opened!'; },
          'image-optimizer': () => { SEOTools.toolImageOptimizer(); return 'WebP Optimizer opened!'; },
          'image-exif': () => { SEOTools.toolExifStripper(); return 'EXIF Stripper opened!'; },
          'image-base64': () => { SEOTools.toolBase64Encoder(); return 'Base64 Encoder opened!'; },
          'image-sources': () => { SEOTools.toolFreeImageSources(); return 'Free Image Sources opened!'; },
          'image-analyzer': () => { SEOTools.toolImageAnalyzer(); return 'Image Analyzer opened!'; },
          'image-ocr': () => { SEOTools.toolImageOCR(contextInfo); return 'OCR Tool opened!'; },
          'auto-featured-image': () => { SEOTools.toolAutoFeaturedImage(); return 'Auto Featured Image opened!'; },
          'inline-article-images': () => { SEOTools.toolInlineArticleImages(); return 'Inline images opened!'; },
          'alt-generator': () => { SEOTools.toolGenerateAltText(); return 'Alt text generated!'; },
          'title-generator': () => { SEOTools.toolGenerateTitles(); return 'Titles generated!'; },
          
          'currency-copier': () => { SEOTools.toolCurrencyCopier(); return 'Currency copier opened!'; },
          'url-optimizer': () => { SEOTools.toolOptimizeUrl(); return 'URL optimized!'; },
          'pubdate-checker': () => { SEOTools.toolCheckPublicationDate(); return 'Date checked!'; },
          'mobile-usability': () => { SEOTools.toolTestMobileUsability(); return 'Mobile test complete!'; },
          'link-prospects': () => { SEOTools.toolFindLinkProspects(); return 'Prospects found!'; },
          'resource-pages': () => { SEOTools.toolFindResourcePages(); return 'Resource pages found!'; },
          'local-keyword-finder': () => { SEOTools.toolFindLocalKeywords(); return 'Local keywords found!'; },
          'hreflang-generator': () => { SEOTools.toolGenerateHreflang(); return 'Hreflang generated!'; },
          'audit-checklist': () => { SEOTools.toolAuditChecklist(); return 'Checklist opened!'; },
          'citation-finder': () => { SEOTools.toolFindLocalCitations(); return 'Citations found!'; },
          
          'advsearch': () => {
            try { chrome.runtime.sendMessage({ action: 'openUrl', url: 'https://www.google.com/advanced_search' }); } catch(e) {}
            return 'Opening Advanced Search...';
          },
        };

        const toolAction = toolMap[action];
        if (toolAction) {
          const msg = toolAction();
          sendResponse({ success: true, message: msg });
        } else {
          sendResponse({ success: false, message: 'Unknown action: ' + action });
        }
      } catch (error) {
        console.error('Tool error:', error);
        sendResponse({ success: false, message: error.message });
      }
      
      return true;
    });
  }
  // --- KEYWORD RANK TRACKER: PERSISTENT SERP AUTO-NUMBERING v2 ---
  function normalizeRankTargetDomain(value) {
    let raw = String(value || '').trim().toLowerCase();
    if (!raw) return '';

    try {
      if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
      raw = new URL(raw).hostname;
    } catch (e) {
      raw = raw.split('/')[0];
    }

    return raw.replace(/^www\./, '').replace(/\.$/, '').trim();
  }

  function cleanRankResultUrl(rawHref) {
    if (!rawHref) return '';

    try {
      const parsed = new URL(rawHref, window.location.origin);

      if (parsed.pathname === '/url') {
        const redirected = parsed.searchParams.get('q') || parsed.searchParams.get('url');
        if (redirected) return new URL(redirected, window.location.origin).href.split('#')[0];
      }

      if (!/^https?:$/.test(parsed.protocol)) return '';

      if (
        parsed.hostname === window.location.hostname &&
        ['/search', '/preferences', '/setprefs', '/advanced_search', '/imgres'].some(path => parsed.pathname.startsWith(path))
      ) {
        return '';
      }

      parsed.hash = '';
      return parsed.href;
    } catch (e) {
      return '';
    }
  }

  function rankDomainMatches(domain, targetDomain, includeSubdomains) {
    if (!targetDomain || !domain) return false;
    const normalized = String(domain).replace(/^www\./, '').toLowerCase();
    if (normalized === targetDomain) return true;
    return includeSubdomains && normalized.endsWith(`.${targetDomain}`);
  }

  function clearRankDecorations() {
    document.querySelectorAll('.gdi-rank-badge').forEach(node => node.remove());

    document.querySelectorAll('[data-gdi-rank-highlighted="1"]').forEach(container => {
      try {
        const previous = JSON.parse(container.dataset.gdiRankPreviousStyle || '{}');
        container.style.borderLeft = previous.borderLeft || '';
        container.style.paddingLeft = previous.paddingLeft || '';
        container.style.background = previous.background || '';
        container.style.borderRadius = previous.borderRadius || '';
      } catch (e) {}

      delete container.dataset.gdiRankHighlighted;
      delete container.dataset.gdiRankPreviousStyle;
    });
  }

  function collectOrganicRankResults() {
    const root = document.querySelector('#search') || document.querySelector('#rso');
    if (!root) return [];

    const results = [];
    const seen = new Set();

    root.querySelectorAll('h3').forEach(h3 => {
      const anchor = h3.closest('a[href]') || h3.parentElement?.closest('a[href]');
      if (!anchor) return;

      if (h3.closest('#tads, #bottomads, [data-text-ad], [aria-label*="Sponsored" i], .related-question-pair, g-scrolling-carousel, [role="dialog"]')) {
        return;
      }

      const title = (h3.textContent || '').replace(/\s+/g, ' ').trim();
      if (!title) return;
      if (/^(images|videos|news|shopping results|related searches|people also ask|more results)\b/i.test(title)) return;
      if (/^sponsored\b/i.test(title) || /^ad\s/i.test(title)) return;

      const url = cleanRankResultUrl(anchor.getAttribute('href') || anchor.href);
      if (!url) return;

      let domain = '';
      try {
        domain = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
      } catch (e) {
        return;
      }

      const key = `${url}|${title.toLowerCase()}`;
      if (seen.has(key)) return;
      seen.add(key);

      const container = h3.closest('div.g, [data-hveid]') || h3.parentElement;
      if (!container) return;

      const containerText = (container.textContent || '').toLowerCase();
      if (/\bsponsored\b/.test(containerText) && containerText.length < 1400) return;

      results.push({ h3, anchor, container, url, domain, title });
    });

    return results;
  }

  function autoNumberGoogleResults() {
    if (!/(^|\.)google\.[a-z.]+$/i.test(window.location.hostname)) return;
    if (window.location.pathname !== '/search') return;

    if (sessionStorage.getItem('gdi_auto_number') !== 'true') {
      clearRankDecorations();
      return;
    }

    if (window.__gdiRankNumberingBusy) return;
    window.__gdiRankNumberingBusy = true;

    try {
      const params = new URLSearchParams(window.location.search);
      const query = (params.get('q') || '').trim().toLowerCase();
      const currentStart = parseInt(params.get('start') || '0', 10) || 0;

      if (!query) {
        clearRankDecorations();
        return;
      }

      const targetDomain = normalizeRankTargetDomain(sessionStorage.getItem('gdi_target_domain') || '');
      const includeSubdomains = sessionStorage.getItem('gdi_target_include_subdomains') !== 'false';

      let tracker;
      try {
        tracker = JSON.parse(sessionStorage.getItem('gdi_rank_tracker') || 'null');
      } catch (e) {
        tracker = null;
      }

      if (!tracker || tracker.query !== query) {
        tracker = { query, pages: {}, updatedAt: Date.now() };
      }

      let baseRank;
      if (currentStart === 0) {
        baseRank = 0;
      } else if (Number.isFinite(tracker.pages[currentStart])) {
        baseRank = tracker.pages[currentStart];
      } else {
        // Google start=20 conventionally means the next organic slot begins at 21.
        // This is the safest fallback when the user jumps directly to a later page.
        baseRank = currentStart;
      }

      clearRankDecorations();

      const organic = collectOrganicRankResults();
      organic.forEach((result, index) => {
        const rank = baseRank + index + 1;
        const isTarget = rankDomainMatches(result.domain, targetDomain, includeSubdomains);

        const badge = document.createElement('span');
        badge.className = 'gdi-rank-badge';
        badge.dataset.gdiRank = String(rank);
        badge.textContent = `#${rank}${isTarget ? ' 🎯' : ''}`;
        badge.style.cssText = [
          'display:inline-flex',
          'align-items:center',
          'justify-content:center',
          'vertical-align:middle',
          'margin-right:8px',
          'padding:2px 8px',
          'border-radius:999px',
          `background:${isTarget ? '#10B981' : '#2563EB'}`,
          'color:#fff',
          'font:800 13px/1.35 Arial,sans-serif',
          'box-shadow:0 2px 5px rgba(0,0,0,.18)',
          'border:1px solid rgba(255,255,255,.22)',
          'pointer-events:none'
        ].join(';');

        result.h3.prepend(badge);

        if (isTarget) {
          if (!result.container.dataset.gdiRankHighlighted) {
            result.container.dataset.gdiRankHighlighted = '1';
            result.container.dataset.gdiRankPreviousStyle = JSON.stringify({
              borderLeft: result.container.style.borderLeft || '',
              paddingLeft: result.container.style.paddingLeft || '',
              background: result.container.style.background || '',
              borderRadius: result.container.style.borderRadius || ''
            });
          }

          result.container.style.borderLeft = '4px solid #10B981';
          result.container.style.paddingLeft = '12px';
          result.container.style.background = 'rgba(16,185,129,.055)';
          result.container.style.borderRadius = '8px';
        }
      });

      if (organic.length) {
        const nextLink = document.querySelector('a#pnnext, a[aria-label="Next page" i]');
        let nextStart = currentStart + 10;

        if (nextLink?.href) {
          try {
            const parsed = new URL(nextLink.href);
            const candidate = parseInt(parsed.searchParams.get('start') || '', 10);
            if (Number.isFinite(candidate)) nextStart = candidate;
          } catch (e) {}
        }

        tracker.pages[nextStart] = baseRank + organic.length;
        tracker.updatedAt = Date.now();
        tracker.currentStart = currentStart;
        tracker.currentCount = organic.length;
        tracker.targetDomain = targetDomain;
        sessionStorage.setItem('gdi_rank_tracker', JSON.stringify(tracker));
      }
    } finally {
      window.__gdiRankNumberingBusy = false;
    }
  }

  function scheduleAutoNumberGoogleResults(delayMs = 180) {
    if (window.__gdiRankNumberingTimer) {
      clearTimeout(window.__gdiRankNumberingTimer);
    }

    window.__gdiRankNumberingTimer = setTimeout(() => {
      window.__gdiRankNumberingTimer = null;
      autoNumberGoogleResults();
    }, delayMs);
  }

  autoNumberGoogleResults();

  if (window.__gdiRankNumberingObserver) {
    window.__gdiRankNumberingObserver.disconnect();
  }

  window.__gdiRankNumberingObserver = new MutationObserver(mutations => {
    if (sessionStorage.getItem('gdi_auto_number') !== 'true') return;

    const onlyOurBadges = mutations.length > 0 && mutations.every(mutation => {
      const nodes = [
        ...Array.from(mutation.addedNodes || []),
        ...Array.from(mutation.removedNodes || [])
      ];
      return nodes.length > 0 && nodes.every(node =>
        node.nodeType === 1 && node.classList?.contains('gdi-rank-badge')
      );
    });

    if (onlyOurBadges) return;
    scheduleAutoNumberGoogleResults();
  });

  window.__gdiRankNumberingObserver.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  window.addEventListener('message', event => {
    if (!event.data) return;

    if (event.data.type === 'GDI_RUN_AUTO_NUMBER') {
      scheduleAutoNumberGoogleResults(0);
    }

    if (event.data.type === 'GDI_STOP_AUTO_NUMBER') {
      if (window.__gdiRankNumberingTimer) {
        clearTimeout(window.__gdiRankNumberingTimer);
        window.__gdiRankNumberingTimer = null;
      }
      clearRankDecorations();
    }
  });

  // Keep alive
  try {
    chrome.alarms.create('keepAlive', { periodInMinutes: 1 });
    chrome.alarms.onAlarm.addListener((alarm) => {
      if (alarm.name === 'keepAlive') {
        console.log('🔧 SEO Tools Pro - Service Worker Active');
      }
    });
  } catch (e) {}

  initializeRouter();
})();