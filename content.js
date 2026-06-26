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
// --- 🔥 NEW: AUTO-NUMBERING ENGINE (PERSISTENT ACROSS PAGES) ---
  function autoNumberGoogleResults() {
    if (!window.location.hostname.includes('google.')) return;
    if (sessionStorage.getItem('gdi_auto_number') !== 'true') return;

    const urlParams = new URLSearchParams(window.location.search);
    const query = (urlParams.get('q') || '').toLowerCase().trim();
    const currentStart = parseInt(urlParams.get('start')) || 0;
    
    // 1. SMART MEMORY: Load previous page count tallies
    let tracker;
    try { tracker = JSON.parse(sessionStorage.getItem('gdi_rank_tracker')); } catch(e) {}
    if (!tracker || tracker.query !== query) {
        tracker = { query: query, pages: {} }; // Reset if you searched a new keyword
    }

    // Determine the exact starting rank for the current page
    let baseRank = 0;
    if (currentStart === 0) {
        baseRank = 0;
    } else if (tracker.pages[currentStart] !== undefined) {
        baseRank = tracker.pages[currentStart];
    } else {
        baseRank = currentStart; // Fallback if user jumped pages
    }
    
    const targetDomain = sessionStorage.getItem('gdi_target_domain') || '';
    
    let validIndex = 0;
    const seenUrls = new Set();
    
    const EXCLUDE_PATTERNS = [
      /google\.(com|co\.|ca|de|fr|it|es|co\.uk|com\.au|co\.jp)/i,
      /youtube\.com/i, /youtu\.be/i, /vimeo\.com/i, /dailymotion\.com/i,
      /facebook\.com/i, /twitter\.com/i, /x\.com/i, /instagram\.com/i,
      /linkedin\.com/i, /pinterest\.com/i, /reddit\.com/i, /quora\.com/i, /tiktok\.com/i,
      /maps\.google/i, /webcache\.googleusercontent/i, /translate\.google/i,
      /books\.google/i, /scholar\.google/i, /patents\.google/i, /support\.google/i,
      /news\.google/i, /shopping\.google/i, /flights\.google/i
    ];

    document.querySelectorAll('h3').forEach((h3) => {
      const linkElement = h3.closest('a') || h3.parentElement.closest('a') || h3.parentElement.querySelector('a');
      if (!linkElement || !linkElement.href) return;
      
      if (h3.closest('#pfa, #botstuff, .ads, #tads, [data-text-ad], .related-question-pair, [jsname="yEVEwb"]')) return;
      
      const container = h3.closest('.g') || h3.parentElement;
      if (!container) return;
      const containerText = container.textContent.toLowerCase();
      if (containerText.includes('sponsored') || containerText.includes('ad ·')) return;

      let url = linkElement.href;
      if (url.includes('/url?q=')) {
        const match = url.match(/url\?q=(.+?)&/);
        if (match && match[1]) url = decodeURIComponent(match[1]).split('#')[0];
        else url = url.split('&')[0].split('#')[0];
      } else {
        url = url.split('&')[0].split('#')[0];
      }

      const title = h3.textContent.trim();
      if (/^Images for |^Videos for |^News for |^Shopping results for |^More results|^Related searches|^People also ask|^Sponsored|^Ad\s|duration:|\d+:\d+/i.test(title)) return;
      if (EXCLUDE_PATTERNS.some(pattern => pattern.test(url))) return;
      if (seenUrls.has(url)) return;

      seenUrls.add(url);
      validIndex++;
      const rankNum = baseRank + validIndex;

      let badge = h3.querySelector('.gdi-rank-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'gdi-rank-badge';
        badge.style.cssText = 'background: #2563EB; color: white; padding: 2px 8px; border-radius: 12px; margin-right: 8px; font-size: 14px; font-weight: bold; display: inline-block; vertical-align: middle; line-height: 1.2; box-shadow: 0 2px 4px rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.2);';
        h3.prepend(badge);
      }
      
      // Update badge dynamically
      badge.textContent = `#${rankNum}`;

      // Highlight target domain if requested
      if (targetDomain) {
        try {
          const domain = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
          if (domain.includes(targetDomain.toLowerCase())) {
            badge.style.background = '#10B981';
            if (container && container.classList.contains('g')) {
              container.style.borderLeft = '4px solid #10B981';
              container.style.paddingLeft = '12px';
              container.style.background = 'rgba(16, 185, 129, 0.05)';
              container.style.borderRadius = '8px';
            }
          }
        } catch(e) {}
      }
    });

    // 2. SMART MEMORY: Save the calculated offset for the NEXT page
    if (validIndex > 0) {
        const nextLink = document.querySelector('a#pnnext');
        let nextStart = currentStart + 10; 
        if (nextLink) {
            try {
                const nextUrl = new URL(nextLink.href);
                const p = parseInt(nextUrl.searchParams.get('start'));
                if (!isNaN(p)) nextStart = p;
            } catch(e) {}
        }
        // Example: If baseRank is 0 and validIndex is 7, the next page gets baseRank = 7
        tracker.pages[nextStart] = baseRank + validIndex;
        sessionStorage.setItem('gdi_rank_tracker', JSON.stringify(tracker));
    }
  }

  // Run automatically on page load & continuous scroll
  autoNumberGoogleResults();
  setInterval(autoNumberGoogleResults, 1500);

  // Listen for manual trigger from the popup tool
  window.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'GDI_RUN_AUTO_NUMBER') {
          autoNumberGoogleResults();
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