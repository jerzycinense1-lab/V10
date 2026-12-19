importScripts('tool-registry.js','tool-loader.js');
// V10/background.js
// GDI SEO Tools Pro - Background Service Worker v5.0

let currentFavorites = [];
let contextMenuInitialized = false;
let isRebuildingMenu = false;
let menuRefreshPending = false;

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
  if (areaName === 'sync' && ['favorites','disabledTools','customTemplates'].some(k=>changes[k])) loadFavoritesAndCreateMenu();
});

chrome.runtime.onStartup.addListener(loadFavoritesAndCreateMenu);
loadFavoritesAndCreateMenu();

async function loadFavoritesAndCreateMenu() {
  if(isRebuildingMenu){menuRefreshPending=true;return;}
  isRebuildingMenu=true;
  try {
    do {
      menuRefreshPending=false;
      const result = await chrome.storage.sync.get({favorites:[],disabledTools:[],customTemplates:{}});
      const hidden=new Set(Array.isArray(result.disabledTools)?result.disabledTools:[]);
      currentFavorites=[...new Set(Array.isArray(result.favorites)?result.favorites:[])].filter(x=>typeof x==='string'&&!hidden.has(x)&&(!x.startsWith('custom-')||result.customTemplates?.[x]));
      await rebuildContextMenu(result.customTemplates||{});
    }while(menuRefreshPending);
  }catch(error){console.error('Could not refresh favorite menu:',error);}
  finally{isRebuildingMenu=false;if(menuRefreshPending)loadFavoritesAndCreateMenu();}
}

async function rebuildContextMenu(customTemplates = {}) {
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
}


function getToolInfo(actionId, customTemplates = {}) {
  if (actionId.startsWith('custom-') && customTemplates[actionId]) return { name: '📝 ' + customTemplates[actionId].name };
  return ToolRegistry.get(actionId)||{name:actionId.replace(/-/g,' ')};
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const menuId = info.menuItemId;
  const tabId = tab.id;
  
  if (menuId.startsWith('fav-')) {
    const action=menuId.slice(4), prefs=await chrome.storage.sync.get({favorites:[],disabledTools:[]});
    if(!Array.isArray(prefs.favorites)||!prefs.favorites.includes(action)||(Array.isArray(prefs.disabledTools)&&prefs.disabledTools.includes(action)))return;
    if(/^https?:\/\//i.test(action)){await chrome.tabs.create({url:action});return;}
    const tool=ToolRegistry.get(action);
    if(tool?.engine==='page'){await chrome.tabs.create({url:chrome.runtime.getURL(tool.page)});return;}
    await executeToolAction(tabId, action, info);
    return;
  }
  
  const actionMap = {
    'copy-url': 'copy-url', 'copy-domain': 'copy-domain', 'full-page-capture': 'full-page-capture',
    'extract-links': 'linkextract', 'highlight-dofollow': 'highlight-dofollow', 'remove-highlights': 'remove-highlights',
    'sel-urlslug': 'urlslug', 'sel-whatsapp': 'whatsapp-link', 'sel-compare': 'advanced-text-compare',
    'link-broken': 'broken-links', 'link-domain': 'domainextract', 'img-ocr': 'image-ocr',
    'auto-featured-image': 'auto-featured-image', 'img-download': 'image-downloader'
  };

  if (menuId === 'sel-search' && info.selectionText) {
    chrome.tabs.create({ url: `https://www.google.com/search?q=${encodeURIComponent(info.selectionText)}` });
    return;
  }

  if (menuId === 'open-popup') return chrome.action.openPopup();
  if (menuId === 'open-settings') return chrome.tabs.create({url:chrome.runtime.getURL('settings.html')});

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

    const tool=ToolRegistry.get(action);
    if(tool?.engine==='page'){await chrome.tabs.create({url:chrome.runtime.getURL(tool.page)});return;}
    const result=await ToolLoader.launch(tabId,messagePayload);
    if(!result?.success)throw new Error(result?.message||'Tool could not run');
  } catch (error) {
    const directUrls = {
      'wayback': () => `https://web.archive.org/web/*/${contextInfo.pageUrl}`,
      'whois': () => `https://www.whois.com/whois/${new URL(contextInfo.pageUrl).hostname}`,
      'pingdom': () => `https://tools.pingdom.com/?url=${encodeURIComponent(contextInfo.pageUrl)}`,
      'pagespeed': () => `https://pagespeed.web.dev/report?url=${encodeURIComponent(contextInfo.pageUrl)}`,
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

// Full Page Screenshot Pro: capture is bound to the requesting top-level tab.
// Nothing is uploaded or persisted. Sessions are invalidated on tab/window changes.
const ScreenshotCaptureService = (() => {
  const sessions = new Map();
  let queue = Promise.resolve(), lastCapture = 0;
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  function fail(message) { throw new Error(message); }
  function senderOK(sender) {
    if (sender.id !== chrome.runtime.id || !Number.isInteger(sender.tab?.id) ||
        !Number.isInteger(sender.tab?.windowId) || sender.frameId !== 0 ||
        !/^https?:\/\//i.test(sender.url || '')) fail('Capture requires a normal website in the top-level tab.');
  }
  function owner(s, sender) {
    return s && s.tabId === sender.tab.id && s.windowId === sender.tab.windowId &&
      s.url === sender.url && (!s.documentId || s.documentId === sender.documentId);
  }
  function requireSession(token, sender) {
    senderOK(sender);
    const s = sessions.get(token);
    if (!owner(s, sender) || s.invalid || Date.now() - s.touched > 120000) {
      fail(s?.invalid || 'Capture session expired. Start a new capture.');
    }
    s.touched = Date.now();
    return s;
  }
  async function active(s) {
    const [tab, win, tabs] = await Promise.all([
      chrome.tabs.get(s.tabId), chrome.windows.get(s.windowId),
      chrome.tabs.query({ active: true, windowId: s.windowId })
    ]);
    if (s.invalid) fail(s.invalid);
    if (win.state === 'minimized' || !win.focused || !tab.active || tabs[0]?.id !== s.tabId ||
        tab.windowId !== s.windowId) fail('Keep the captured tab and its window active. Capture stopped.');
    if (tab.url !== s.url || tab.pendingUrl) fail('The page navigated. Start a new capture.');
  }
  function invalidateWindow(windowId, message) {
    for (const s of sessions.values()) if (s.windowId === windowId) s.invalid = message;
  }
  chrome.tabs.onActivated.addListener(info => invalidateWindow(info.windowId, 'The active tab changed. Capture stopped.'));
  chrome.windows.onFocusChanged.addListener(id => {
    for (const s of sessions.values()) if (id !== s.windowId) s.invalid = 'The active window changed. Capture stopped.';
  });
  chrome.tabs.onRemoved.addListener(id => { for (const [token, s] of sessions) if (s.tabId === id) sessions.delete(token); });
  chrome.tabs.onUpdated.addListener((id, changes) => {
    if (changes.status === 'loading' || changes.url) for (const s of sessions.values()) {
      if (s.tabId === id) s.invalid = 'The page navigated or reloaded. Capture stopped.';
    }
  });
  async function begin(sender) {
    senderOK(sender);
    for (const [token, s] of sessions) if (s.invalid || Date.now() - s.touched > 120000) sessions.delete(token);
    if ([...sessions.values()].some(s => s.windowId === sender.tab.windowId)) fail('A screenshot is already running in this window.');
    const token = crypto.randomUUID(), s = {
      tabId: sender.tab.id, windowId: sender.tab.windowId, documentId: sender.documentId,
      url: sender.url, touched: Date.now(), busy: false, invalid: ''
    };
    // Reserve before awaiting; simultaneous begin requests cannot win the same window.
    sessions.set(token, s);
    try { await active(s); return { success: true, token }; }
    catch (e) { sessions.delete(token); throw e; }
  }
  async function frame(token, sender) {
    const s = requireSession(token, sender);
    if (s.busy) fail('A frame is already being captured.');
    s.busy = true;
    const job = queue.catch(() => {}).then(async () => {
      requireSession(token, sender);
      // Chrome allows 2 captureVisibleTab calls/sec. Serialize all screenshot callers.
      await pause(Math.max(0, 600 - (Date.now() - lastCapture)));
      await active(s);
      requireSession(token, sender);
      lastCapture = Date.now();
      const dataUrl = await chrome.tabs.captureVisibleTab(s.windowId, { format: 'png' });
      await active(s);
      requireSession(token, sender);
      if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/png;base64,')) fail('The browser returned no screenshot.');
      return { success: true, dataUrl };
    });
    queue = job.catch(() => {});
    try { return await job; } finally { s.busy = false; }
  }
  function end(token, sender) {
    senderOK(sender);
    const s = sessions.get(token);
    if (owner(s, sender)) { s.invalid = 'Capture finished or cancelled.'; sessions.delete(token); }
    return { success: true };
  }
  async function handle(request, sender) {
    if (request.action === 'screenshotBegin') return begin(sender);
    if (request.action === 'screenshotFrame') return frame(request.token, sender);
    if (request.action === 'screenshotEnd') return end(request.token, sender);
    // Compatibility for older injected tools. Still never capture a different tab.
    const started = await begin(sender);
    try { return await frame(started.token, sender); } finally { end(started.token, sender); }
  }
  return { handle };
})();

// Message listener
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (['crmCheckHealth','crmReminderSetup'].includes(request.action)) return;
  if(request.action==='launchRegisteredTool'){
    const allowed=sender.id===chrome.runtime.id&&typeof sender.url==='string'&&sender.url.split('?')[0]===chrome.runtime.getURL('popup.html');
    if(!allowed||!Number.isInteger(request.tabId)||typeof request.payload?.action!=='string'){sendResponse({success:false,message:'Invalid launcher request'});return true;}
    ToolLoader.launch(request.tabId,request.payload).then(sendResponse,e=>sendResponse({success:false,message:e.message}));return true;
  }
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
  if (['screenshotBegin', 'screenshotFrame', 'screenshotEnd', 'captureVisibleTab'].includes(request.action)) {
    ScreenshotCaptureService.handle(request, sender).then(sendResponse, error =>
      sendResponse({ success: false, error: error?.message || 'Screenshot failed.' }));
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
// CRM v4: reminders and explicit website checks. No credentials are sent.
try { importScripts('database-engine.js'); } catch (error) { console.error('CRM engine unavailable',error); }
const crmAlarm='linktool-crm-followups';
function crmSetupAlarm(){chrome.alarms.create(crmAlarm,{periodInMinutes:60});}
chrome.runtime.onInstalled.addListener(crmSetupAlarm);
chrome.runtime.onStartup.addListener(crmSetupAlarm);
chrome.alarms.onAlarm.addListener(async alarm=>{
  if(alarm.name!==crmAlarm||!globalThis.CRMEngine)return;
  try{const prefs=await chrome.storage.local.get(['crmReminderEnabled','crmReminderDate']);if(!prefs.crmReminderEnabled||!await chrome.permissions.contains({permissions:['notifications']}))return;
    const now=new Date(),today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    if(prefs.crmReminderDate===today)return;
    const due=(await CRMEngine.getAll('tasks')).filter(t=>t.status!=='Done'&&/^\d{4}-\d{2}-\d{2}$/.test(t.due||'')&&t.due<=today);
    if(due.length){await chrome.notifications.create('crm-followup-daily',{type:'basic',iconUrl:'icons/icon-128.png',title:'Linktool CRM follow-ups',message:`${due.length} follow-up task(s) due or overdue. Open CRM to review.`});await chrome.storage.local.set({crmReminderDate:today});}
  }catch(e){console.warn('CRM reminders:',e.message);}
});
chrome.runtime.onMessage.addListener((request,sender,sendResponse)=>{
  if(!['crmCheckHealth','crmReminderSetup'].includes(request.action))return;
  if(sender.id!==chrome.runtime.id||sender.url!==chrome.runtime.getURL('database.html')){sendResponse({success:false,error:'CRM page only'});return;}
  if(request.action==='crmReminderSetup'){crmSetupAlarm();sendResponse({success:true});return;}
  (async()=>{try{
    const validate=raw=>{const u=new URL(raw);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.port||!CRMEngine.domain(u.hostname)||/^(?:localhost|\d|\[)/i.test(u.hostname)||/\.(?:local|internal|localhost|test|invalid)$/i.test(u.hostname))throw Error('Use a public HTTP(S) website URL without credentials or a custom port');return u;};
    const url=validate(request.url),target=request.target?validate(request.target):null;
    const res=await fetch(url.href,{credentials:'omit',redirect:'manual',signal:AbortSignal.timeout(12000),cache:'no-store'});
    if(res.type==='opaqueredirect'||res.status>=300&&res.status<400){sendResponse({success:true,result:'Redirect — check final URL manually'});return;}
    if(!target||!res.ok){sendResponse({success:true,result:`HTTP ${res.status}${res.ok?' · reachable':''}`});return;}
    const reader=res.body?.getReader();if(!reader)throw Error('No response body');let html='',bytes=0;const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>2000000){await reader.cancel();sendResponse({success:true,result:'Page exceeds 2 MB check limit; backlink status unknown'});return;}html+=decoder.decode(value,{stream:true});}html+=decoder.decode();
    let found=false;for(const match of html.matchAll(/<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)){try{const link=new URL((match[1]||match[2]||match[3]).replace(/&amp;/g,'&'),url);link.hash='';target.hash='';if(link.href===target.href){found=true;break;}}catch{}}
    sendResponse({success:true,result:`HTTP ${res.status} · ${found?'Matching href found':'Matching href not found in fetched HTML (not rendered)'}`});
  }catch(e){sendResponse({success:false,error:e.message||String(e)});}})();return true;
});
