// V10/background.js
// GDI SEO Tools Pro - Background Service Worker v5.0

let currentFavorites = [];
let contextMenuInitialized = false;
let isRebuildingMenu = false;

chrome.runtime.onInstalled.addListener((details) => {
  console.log('🚀 SEO Tools Pro v5.0 - Created by SearchWorks.ph');
  
  if (details.reason === 'install') {
    chrome.storage.sync.set({
      userName: '', userEmail: '', userPhone: '', userLinkedin: '',
      defaultCurrency: 'USD', defaultAmount: '50', darkMode: false,
      themePrimary: '#2563EB', themeAccent: '#F59E0B',
      favorites: [], customTemplates: {}, customApis: []
    });
    chrome.tabs.create({ url: 'https://searchworks.ph', active: false });
  }
  loadFavoritesAndCreateMenu();
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && changes.favorites) {
    currentFavorites = changes.favorites.newValue || [];
    rebuildContextMenu();
  }
});

chrome.runtime.onStartup.addListener(loadFavoritesAndCreateMenu);
loadFavoritesAndCreateMenu();

async function loadFavoritesAndCreateMenu() {
  try {
    const result = await chrome.storage.sync.get({ favorites: [], customTemplates: {} });
    currentFavorites = result.favorites || [];
    await rebuildContextMenu(result.customTemplates || {});
  } catch (error) { console.error(error); }
}

async function rebuildContextMenu(customTemplates = {}) {
  if (isRebuildingMenu) return;
  isRebuildingMenu = true;

  try {
    await new Promise(resolve => chrome.contextMenus.removeAll(resolve));
    
    chrome.contextMenus.create({ id: 'seoToolsPro', title: '🛠️ SEO Tools Pro', contexts: ['page', 'selection', 'link', 'image'] });
    chrome.contextMenus.create({ id: 'seoToolsPro-separator-1', parentId: 'seoToolsPro', type: 'separator', contexts: ['page', 'selection', 'link', 'image'] });
    chrome.contextMenus.create({ id: 'favorites-header', parentId: 'seoToolsPro', title: '⭐ FAVORITES', enabled: false, contexts: ['page', 'selection', 'link', 'image'] });
    
    if (currentFavorites.length === 0) {
      chrome.contextMenus.create({ id: 'no-favorites', parentId: 'seoToolsPro', title: 'No pinned tools yet', enabled: false, contexts: ['page', 'selection', 'link', 'image'] });
    } else {
      currentFavorites.forEach((actionId) => {
        const toolInfo = getToolInfo(actionId, customTemplates);
        if (toolInfo) {
          chrome.contextMenus.create({ id: `fav-${actionId}`, parentId: 'seoToolsPro', title: toolInfo.name, contexts: ['page', 'selection', 'link', 'image'] });
        }
      });
    }
    
    chrome.contextMenus.create({ id: 'seoToolsPro-separator-2', parentId: 'seoToolsPro', type: 'separator', contexts: ['page', 'selection', 'link', 'image'] });
    
    // Page Actions
    chrome.contextMenus.create({ id: 'page-header', parentId: 'seoToolsPro', title: '📄 PAGE ACTIONS', enabled: false, contexts: ['page'] });
    chrome.contextMenus.create({ id: 'copy-url', parentId: 'seoToolsPro', title: '📋 Copy Current URL', contexts: ['page'] });
    chrome.contextMenus.create({ id: 'copy-domain', parentId: 'seoToolsPro', title: '🌐 Copy Domain', contexts: ['page'] });
    chrome.contextMenus.create({ id: 'full-page-capture', parentId: 'seoToolsPro', title: '📸 Full Page Capture', contexts: ['page'] });
    chrome.contextMenus.create({ id: 'extract-links', parentId: 'seoToolsPro', title: '🔗 Extract All Links', contexts: ['page'] });
    chrome.contextMenus.create({ id: 'highlight-dofollow', parentId: 'seoToolsPro', title: '✅ Highlight Do-Follow', contexts: ['page'] });
    chrome.contextMenus.create({ id: 'remove-highlights', parentId: 'seoToolsPro', title: '🗑️ Remove Highlights', contexts: ['page'] });

    // Selection Actions
    chrome.contextMenus.create({ id: 'sel-header', parentId: 'seoToolsPro', title: '📝 SELECTION ACTIONS', enabled: false, contexts: ['selection'] });
    chrome.contextMenus.create({ id: 'sel-compare', parentId: 'seoToolsPro', title: '✨ Advanced Text Compare', contexts: ['selection'] });
    chrome.contextMenus.create({ id: 'sel-urlslug', parentId: 'seoToolsPro', title: '🔗 Generate URL Slug', contexts: ['selection'] });
    chrome.contextMenus.create({ id: 'sel-whatsapp', parentId: 'seoToolsPro', title: '💬 WhatsApp Link', contexts: ['selection'] });
    chrome.contextMenus.create({ id: 'sel-search', parentId: 'seoToolsPro', title: '🔍 Search Google', contexts: ['selection'] });

    // Link Actions
    chrome.contextMenus.create({ id: 'link-header', parentId: 'seoToolsPro', title: '🔗 LINK ACTIONS', enabled: false, contexts: ['link'] });
    chrome.contextMenus.create({ id: 'link-broken', parentId: 'seoToolsPro', title: '🚨 Check Broken Links', contexts: ['link'] });
    chrome.contextMenus.create({ id: 'link-domain', parentId: 'seoToolsPro', title: '🌐 Extract Domains', contexts: ['link'] });

    // Image Actions
    chrome.contextMenus.create({ id: 'img-header', parentId: 'seoToolsPro', title: '🖼️ IMAGE ACTIONS', enabled: false, contexts: ['image'] });
    chrome.contextMenus.create({ id: 'img-ocr', parentId: 'seoToolsPro', title: '👁️ Extract Text (OCR)', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'img-download', parentId: 'seoToolsPro', title: '⬇️ Bulk Image Downloader', contexts: ['image'] });
    
    chrome.contextMenus.create({ id: 'seoToolsPro-separator-3', parentId: 'seoToolsPro', type: 'separator', contexts: ['page', 'selection', 'link', 'image'] });
    chrome.contextMenus.create({ id: 'open-popup', parentId: 'seoToolsPro', title: '🚀 Open Full Toolbox', contexts: ['page', 'selection', 'link', 'image'] });
    chrome.contextMenus.create({ id: 'open-settings', parentId: 'seoToolsPro', title: '⚙️ Settings', contexts: ['page', 'selection', 'link', 'image'] });
    
    contextMenuInitialized = true;
  } catch (error) { console.error('Failed to rebuild context menu:', error); } 
  finally { isRebuildingMenu = false; }
}

function getToolInfo(actionId, customTemplates = {}) {
  if (actionId.startsWith('custom-') && customTemplates[actionId]) return { name: '📝 ' + customTemplates[actionId].name };
  const toolMap = {
    'wayback': { name: '📜 Wayback Machine' }, 'whois': { name: '🔎 WHOIS Lookup' }, 'pagespeed': { name: '🚀 PageSpeed Insights' },
    'schema': { name: '📋 Schema Validator' }, 'richresults': { name: '✨ Rich Results Test' }, 'highlight-dofollow': { name: '✅ Highlight Do-Follow' },
    'remove-highlights': { name: '🗑️ Remove Highlights' }, 'keyword-density': { name: '🔤 Keyword Density' }, 'serp-preview': { name: '👁️ SERP Preview' },
    'broken-links': { name: '🚨 Broken Link Checker' }, 'robots-txt': { name: '🤖 Check robots.txt' }, 'sitemap': { name: '🗺️ Find Sitemap' },
    'metrics': { name: '🎯 All Metrics' }, 'linkextract': { name: '🔗 Link Extractor' }, 'domainextract': { name: '🌐 Domain Extractor' },
    'email-extract': { name: '📧 Email Extractor' }, 'social-extract': { name: '📱 Social Media Links' }, 'urlslug': { name: '🔗 URL Slug Generator' },
    'whatsapp-link': { name: '💬 WhatsApp Link' }, 'copy-url': { name: '📋 Copy URL' }, 'copy-domain': { name: '🌐 Copy Domain' },
    'scroll': { name: '⬇️ Scroll to Bottom' }, 'full-page-capture': { name: '📸 Full Page Capture' }, 'html-cleaner': { name: '🧹 HTML Cleaner' },
    'auto-prospect-scraper': { name: '🤖 Auto Prospect Scraper' }
  };
  return toolMap[actionId] || { name: actionId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) };
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const menuId = info.menuItemId;
  const tabId = tab.id;
  
  if (menuId.startsWith('fav-')) {
    await executeToolAction(tabId, menuId.replace('fav-', ''), info);
    return;
  }
  
  const actionMap = {
    'copy-url': 'copy-url', 'copy-domain': 'copy-domain', 'full-page-capture': 'full-page-capture',
    'extract-links': 'linkextract', 'highlight-dofollow': 'highlight-dofollow', 'remove-highlights': 'remove-highlights',
    'sel-urlslug': 'urlslug', 'sel-whatsapp': 'whatsapp-link', 'sel-compare': 'advanced-text-compare',
    'link-broken': 'broken-links', 'link-domain': 'domainextract', 'img-ocr': 'image-ocr',
    'auto-featured-image': 'toolAutoFeaturedImage', 'img-download': 'image-downloader'
  };

  if (menuId === 'sel-search' && info.selectionText) {
    chrome.tabs.create({ url: `https://www.google.com/search?q=${encodeURIComponent(info.selectionText)}` });
    return;
  }

  if (menuId === 'open-popup') return chrome.action.openPopup();
  if (menuId === 'open-settings') return chrome.runtime.openOptionsPage ? chrome.runtime.openOptionsPage() : window.open(chrome.runtime.getURL('options.html'));

  if (actionMap[menuId]) await executeToolAction(tabId, actionMap[menuId], info);
});

async function executeToolAction(tabId, action, contextInfo = {}) {
  try {
    const settings = await chrome.storage.sync.get(null);
    const templates = await chrome.storage.sync.get({ customTemplates: {} });
    
    const messagePayload = {
      action: action, settings: settings, templates: templates.customTemplates,
      contextInfo: { selectionText: contextInfo.selectionText || '', linkUrl: contextInfo.linkUrl || '', pageUrl: contextInfo.pageUrl || '', srcUrl: contextInfo.srcUrl || '' }
    };

    try {
      let response = await chrome.tabs.sendMessage(tabId, messagePayload);
      
      if (response && (response.requireInjection || response.requireAdvanced)) {
         const filesToInject = [];
         if (response.requireInjection) filesToInject.push('utils.js', 'seo-tools.js');
         
         // 🔥 FIX: Added 'social-scheduler'
         const advancedTools = ['advanced-text-compare', 'image-toolkit', 'maps-scraper', 'site-structure', 'keyword-rank-tracker', 'image-ocr', 'auto-featured-image', 'inline-article-images', 'html-cleaner', 'auto-prospect-scraper', 'social-scheduler'];
         if (advancedTools.includes(action) || response.requireAdvanced) filesToInject.push('tools-advanced.js');
         
         await chrome.scripting.executeScript({ target: { tabId: tabId }, files: filesToInject });
         await new Promise(resolve => setTimeout(resolve, 50));
         await chrome.tabs.sendMessage(tabId, messagePayload);
      }
    } catch (injectionError) {
      const filesToInject = ['utils.js', 'seo-tools.js'];
      // 🔥 FIX: Added 'social-scheduler'
      const advancedTools = ['advanced-text-compare', 'image-toolkit', 'maps-scraper', 'site-structure', 'keyword-rank-tracker', 'image-ocr', 'auto-featured-image', 'inline-article-images', 'html-cleaner', 'auto-prospect-scraper', 'social-scheduler'];
      if (advancedTools.includes(action)) filesToInject.push('tools-advanced.js');
      filesToInject.push('content.js');
      
      await chrome.scripting.executeScript({ target: { tabId: tabId }, files: filesToInject });
      await new Promise(resolve => setTimeout(resolve, 100));
      await chrome.tabs.sendMessage(tabId, messagePayload);
    }
  } catch (error) {
    const directUrls = {
      'wayback': () => `https://web.archive.org/web/*/${contextInfo.pageUrl}`,
      'whois': () => `https://www.whois.com/whois/${new URL(contextInfo.pageUrl).hostname}`,
      'pingdom': () => `https://tools.pingdom.com/?url=${encodeURIComponent(contextInfo.pageUrl)}`,
      'pagespeed': () => `https://developers.google.com/speed/pagespeed/insights/?url=${encodeURIComponent(contextInfo.pageUrl)}`,
    };
    if (directUrls[action] && contextInfo.pageUrl) chrome.tabs.create({ url: directUrls[action]() });
  }
}

chrome.commands.onCommand.addListener((command) => {
  if (command === 'toggle-extension') chrome.action.openPopup();
});

// --- HELPER: GEMINI REQUEST ENGINE ---
async function fetchFromGemini(prompt, maxTokens, apiKey) {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`;
    const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: maxTokens || 1000 }
        })
    };
    
    const res = await fetch(apiUrl, options);
    const data = await res.json();
    
    if (data.error) throw data.error; 
    if (data.candidates && data.candidates[0].content.parts[0].text) {
        return data.candidates[0].content.parts[0].text;
    }
    throw new Error('Invalid response format from Gemini');
}

// --- HELPER: GROQ REQUEST ENGINE ---
async function fetchFromGroq(prompt, maxTokens, apiKey) {
    const apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
    const options = {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'llama-3.1-8b-instant', 
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.2,
            max_tokens: maxTokens || 1000
        })
    };
    
    const res = await fetch(apiUrl, options);
    const data = await res.json();
    
    if (data.error) throw new Error(data.error.message);
    if (data.choices && data.choices[0].message.content) {
        return data.choices[0].message.content;
    }
    throw new Error('Invalid response format from Groq');
}

// Message listener
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openUrl') {
    chrome.tabs.create({ url: request.url });
    sendResponse({ success: true });
    return true;
  }
// --- FIRECRAWL SCRAPING API (BULLETPROOF PARSER) ---
  if (request.action === 'fetchFirecrawl') {
    fetch('https://api.firecrawl.dev/v1/scrape', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${request.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        url: request.url,
        formats: ['html'] // Request pure HTML to bypass rendering issues
      })
    })
    .then(res => res.json())
    .then(data => {
      // Safely check every possible location Firecrawl might put the HTML
      let htmlContent = '';
      if (data.data && data.data.html) htmlContent = data.data.html;
      else if (data.data && data.data.content) htmlContent = data.data.content;
      else if (data.html) htmlContent = data.html;
      else if (data.content) htmlContent = data.content;

      if (data.success && htmlContent) {
        sendResponse({ success: true, html: htmlContent });
      } else {
        console.error("Firecrawl Error Dump:", data);
        sendResponse({ success: false, error: data.error || "Firecrawl API returned empty data. Check your account balance." });
      }
    })
    .catch(error => {
      sendResponse({ success: false, error: error.message });
    });
    
    return true; 
  }
  // --- SCRAPER API (BULLETPROOF GOOGLE SEARCH) ---
  if (request.action === 'fetchScraperApi') {
    const targetUrl = encodeURIComponent(request.url);
    // ScraperAPI uses residential proxies to completely bypass Google's 403 blocks
    const apiUrl = `https://api.scraperapi.com/?api_key=${request.apiKey}&url=${targetUrl}&country_code=${request.countryCode || 'us'}`;
    
    fetch(apiUrl)
    .then(res => res.text())
    .then(html => {
      if (html && !html.includes('"error":')) {
        sendResponse({ success: true, html: html });
      } else {
        sendResponse({ success: false, error: 'ScraperAPI returned an error or empty data.' });
      }
    })
    .catch(error => {
      sendResponse({ success: false, error: error.message });
    });
    
    return true; 
  }
  if (request.action === 'captureVisibleTab') {
    chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
      sendResponse({ dataUrl: dataUrl });
    });
    return true;
  }
  
  if (request.action === 'refreshContextMenu') {
    loadFavoritesAndCreateMenu().then(() => {
      sendResponse({ success: true });
    });
    return true;
  }

  if (request.action === 'executeTool' && sender.tab) {
    executeToolAction(sender.tab.id, request.toolId);
    sendResponse({ success: true });
    return true;
  }

  // --- 👻 UPGRADED GHOST TAB SCRAPER (Handles Regional Cookie Consent & Captchas) ---
  if (request.action === 'fetchHtml') {
    chrome.tabs.create({ url: request.url, active: false }, (tab) => {
      const tabId = tab.id;
      let isDone = false;
      
      const timeout = setTimeout(() => {
        if(isDone) return;
        isDone = true;
        chrome.tabs.onUpdated.removeListener(listener);
        chrome.tabs.remove(tabId).catch(() => {});
        sendResponse({ success: false, error: 'Request timed out. Google might be blocking the connection.' });
      }, 15000); // 15 seconds to allow for auto-consent clicking

      const listener = (updatedTabId, changeInfo, tabObj) => {
        if (updatedTabId === tabId && changeInfo.status === 'complete') {
          
          chrome.scripting.executeScript({
            target: { tabId: tabId },
            func: () => {
              const url = window.location.href;
              
              // 1. Detect Captcha
              if (url.includes('/sorry/index') || document.querySelector('form[action*="CaptchaRedirect"]')) {
                return { status: 'CAPTCHA' };
              }
              
              // 2. Detect Google Regional Cookie Consent Page (EU/UK/Asia)
              if (url.includes('consent.google.com')) {
                // Find the "Accept All" or "Agree" button
                const btns = Array.from(document.querySelectorAll('button'));
                const acceptBtn = btns.find(b => /accept all|agree|accept/i.test(b.textContent));
                if (acceptBtn) {
                  acceptBtn.click(); // Click it automatically!
                  return { status: 'CONSENT_CLICKED' };
                }
                return { status: 'CONSENT_PAGE' };
              }
              
              // 3. Normal Search Results
              return { status: 'OK', html: document.documentElement.outerHTML };
            }
          }, (results) => {
            if (chrome.runtime.lastError || !results || !results[0]) {
              if(!isDone) {
                isDone = true;
                clearTimeout(timeout);
                chrome.tabs.remove(tabId).catch(() => {});
                sendResponse({ success: false, error: 'Failed to extract HTML' });
              }
              return;
            }

            const res = results[0].result;
            
            // If we successfully clicked consent, DO NOT resolve yet. Wait for the redirect to finish!
            if (res.status === 'CONSENT_CLICKED') {
              return;
            }
            
            // If we hit a hard block (Captcha or unclickable consent), bring tab to front so user can fix it
            if (res.status === 'CAPTCHA' || res.status === 'CONSENT_PAGE') {
              if(!isDone) {
                isDone = true;
                clearTimeout(timeout);
                chrome.tabs.update(tabId, { active: true }); 
                sendResponse({ success: false, error: res.status === 'CAPTCHA' ? 'CAPTCHA_REQUIRED' : 'CONSENT_REQUIRED' });
              }
              return;
            }

            // Success
            if (res.status === 'OK') {
              if(!isDone) {
                isDone = true;
                clearTimeout(timeout);
                chrome.tabs.remove(tabId).catch(() => {});
                sendResponse({ success: true, html: res.html });
              }
            }
          });
        }
      };
      
      chrome.tabs.onUpdated.addListener(listener);
    });
    
    return true; 
  }

  // --- OCR API ---
  if (request.action === 'performOCR') {
    const formData = new FormData();
    formData.append('base64Image', request.base64Image);
    formData.append('language', request.language || 'eng'); 

    fetch('https://api.ocr.space/parse/image', {
      method: 'POST',
      headers: { 'apikey': 'helloworld' }, 
      body: formData
    })
      .then(response => response.json())
      .then(data => sendResponse({ success: true, data: data }))
      .catch(error => sendResponse({ success: false, error: error.message }));
      
    return true; 
  }
  
  // --- SMART AI ROUTER ---
  if (request.action === 'askGemini') {
    chrome.storage.sync.get({ customApis: [] }, async (settings) => {
      const geminiProfile = settings.customApis.find(api => api.name.toLowerCase().includes('gemini'));
      const groqProfile = settings.customApis.find(api => api.name.toLowerCase().includes('groq'));
      
      const geminiKey = geminiProfile ? geminiProfile.key.trim() : null;
      const groqKey = groqProfile ? groqProfile.key.trim() : null;

      if (!geminiKey && !groqKey) {
        sendResponse({ success: false, error: 'Missing API Key. Add Gemini or Groq in Settings -> Custom LLM Endpoints' });
        return;
      }

      try {
          if (geminiKey) {
              try {
                  const text = await fetchFromGemini(request.prompt, request.maxTokens, geminiKey);
                  sendResponse({ success: true, text: text });
                  return;
              } catch (geminiError) {
                  if (geminiError.code === 429 && groqKey) {
                      console.warn("Gemini Rate Limit Hit! Falling back to Groq...");
                      const text = await fetchFromGroq(request.prompt, request.maxTokens, groqKey);
                      sendResponse({ success: true, text: text });
                      return;
                  } else {
                      throw new Error(geminiError.message || 'Gemini processing failed.');
                  }
              }
          }
          
          if (!geminiKey && groqKey) {
              const text = await fetchFromGroq(request.prompt, request.maxTokens, groqKey);
              sendResponse({ success: true, text: text });
              return;
          }
          
      } catch (error) {
          sendResponse({ success: false, error: error.message });
      }
    });
    return true; 
  }
  
  return true;
});

// Keep alive
try {
  chrome.alarms.create('keepAlive', { periodInMinutes: 1 });
  chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'keepAlive') {
      console.log('🔧 SEO Tools Pro - Service Worker Active');
    }
  });
} catch (e) {
  console.log('Alarms API may not be available');
}