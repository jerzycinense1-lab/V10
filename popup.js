const launchParams = new URLSearchParams(location.search);
const expandedMode = launchParams.get('expanded') === '1';
const sourceTabId = Number(launchParams.get('source'));
let sourceWindowId = null;
if (expandedMode) { document.body.classList.add('expanded-mode'); document.documentElement.classList.add('expanded-mode'); }
let appSettings = {};
let customTemplates = {};
let customShortcuts = { search: '/', templates: 't', settings: 's', darkMode: 'd' };
let disabledTools = [];
let windowState = {
  currentTabId: null,
  currentDomain: '',
  currentUrl: '',
};


// Settings and launcher share the same defaults and persisted sync keys.
const popupDefaults = {...Object.fromEntries(Object.entries(SETTINGS_FIELDS).map(([k,f])=>[k,f.default])),
  userName:'',userEmail:'',userPhone:'',userLinkedin:'',personas:[],customApis:[],favorites:[],disabledTools:[],recentlyUsed:[],
  customShortcuts:{search:'/',templates:'t',settings:'s',darkMode:'d'},customTemplates:{},themePreset:'royal',settingsAppearancePresets:[]};
let syncRevision=0, initialized=false, initializing=false;
const uiKeys=new Set(['compactMode','darkMode','themePrimary','themeAccent','uiFont','uiDensity','uiAnimations','notifDuration','notificationPosition','customShortcuts']);
const renderKeys=new Set(['favorites','recentlyUsed','disabledTools','popupShowRecent','popupRecentLimit','popupContextSuggestions','customTemplates']);
function normalizePopup(){
  for(const k of ['favorites','disabledTools','recentlyUsed','customApis','personas'])if(!Array.isArray(appSettings[k]))appSettings[k]=[];
  disabledTools=appSettings.disabledTools;
  customShortcuts={...popupDefaults.customShortcuts,...(appSettings.customShortcuts||{})};
  customTemplates=appSettings.customTemplates&&typeof appSettings.customTemplates==='object'?appSettings.customTemplates:{};
  const persona=appSettings.personas.find(p=>p?.isActive===true);
  if(persona)for(const [k,v] of Object.entries({userName:persona.name,userEmail:persona.email,userPhone:persona.phone,userLinkedin:persona.linkedin}))appSettings[k]=typeof v==='string'?v:'';
}
function readPopupSettings(){return new Promise((resolve,reject)=>chrome.storage.sync.get(popupDefaults,r=>{const e=chrome.runtime.lastError;if(e)reject(new Error(e.message));else resolve(r||{});}));}
async function loadSettings(){
  // Ignore a snapshot superseded by a storage event during the read.
  const rev=syncRevision, saved=await readPopupSettings();
  if(rev!==syncRevision)return loadSettings();
  appSettings={...popupDefaults,...saved};normalizePopup();return appSettings;
}
async function loadTemplates(){return customTemplates;}
function onPopupStorage(changes,area){
  if(area==='local'){if(initialized&&changes.userRole&&changes.userRole.newValue!==role)applyRole(changes.userRole.newValue,false);return;}
  if(area!=='sync')return;
  const keys=Object.keys(changes).filter(k=>Object.hasOwn(popupDefaults,k));if(!keys.length)return;
  ++syncRevision;
  for(const k of keys)appSettings[k]=changes[k].newValue??popupDefaults[k];
  normalizePopup();
  if(!initialized)return;
  if(keys.some(k=>uiKeys.has(k)))applyPopupPreferences();
  if(keys.some(k=>renderKeys.has(k)&&k!=='recentlyUsed')||(keys.includes('recentlyUsed')&&activeTab==='favorites'&&!$('searchInput').value))render();
}

async function updateCurrentSite() {
  return new Promise(resolve => {
    const finish = tab => {
      windowState.currentTabId = null;
      windowState.currentDomain = '';
      windowState.currentUrl = '';
      sourceWindowId = null;
      let label = expandedMode ? 'Original tab unavailable' : 'N/A';
      if (tab?.url) {
        try {
          const url = new URL(tab.url);
          windowState.currentDomain = /^https?:$/.test(url.protocol) ? url.hostname.replace(/^www\./, '') : '';
          windowState.currentUrl = tab.url;
          windowState.currentTabId = tab.id;
          sourceWindowId = Number.isInteger(tab.windowId) ? tab.windowId : null;
          label = windowState.currentDomain || 'Browser page';
        } catch {}
      }
      const domain = document.getElementById('currentDomain');
      domain.textContent = label;
      domain.title = label;
      document.getElementById('copyDomainBtn').disabled = !windowState.currentDomain;
      resolve();
    };
    if (expandedMode) {
      if (!Number.isInteger(sourceTabId) || sourceTabId <= 0) return finish(null);
      chrome.tabs.get(sourceTabId, tab => finish(chrome.runtime.lastError ? null : tab));
    } else chrome.tabs.query({active:true,currentWindow:true}, tabs => finish(tabs?.[0]));
  });
}
function openToolTab(options) {
  if (expandedMode && sourceWindowId !== null) options = {...options, windowId:sourceWindowId};
  return chrome.tabs.create(options);
}
async function openExpandedWorkspace() {
  if (expandedMode) return;
  await updateCurrentSite();
  if (!windowState.currentTabId) { showNotification('Open a website tab first.', 'warning'); return; }
  try {
    await chrome.windows.create({url:chrome.runtime.getURL('popup.html')+'?expanded=1&source='+encodeURIComponent(windowState.currentTabId),type:'popup',width:1200,height:820,focused:true});
  } catch { showNotification('Could not open larger workspace.', 'error'); }
}


const runningTools = new Set();
async function handleToolClick(e) {
  const btn = e.currentTarget;
  const action = btn.dataset.action;
  if (!action || btn.classList.contains('loading') || runningTools.has(action)) return;
  try {await loadSettings();} catch {showNotification('Could not read saved settings. Try again.','error');return;}
  if(disabledTools.includes(action)||runningTools.has(action))return;
  const registered=ToolRegistry.get(action);
  if(registered?.engine==='page'){try{await openToolTab({url:chrome.runtime.getURL(registered.page)});trackRecent(action,btn.dataset.label||btn.textContent);}catch(e){showNotification('Could not open workspace: '+e.message,'error');}return;}

  if (expandedMode) {
    await updateCurrentSite();
    if (!windowState.currentTabId) { showNotification('The original website tab is no longer available. Reopen the launcher from a website.', 'error'); return; }
  }
  if (runningTools.has(action)) return;
  // Restricted Domain Protection for Modals
  const restrictedDomains = ['docs.google.com', 'sheets.google.com', 'slides.google.com', 'drive.google.com', 'chrome://', 'edge://'];
  const isRestricted = restrictedDomains.some(d => (windowState.currentUrl || '').includes(d));

  // 🔥 FIX: Added 'social-scheduler' to modal tools
  const modalTools = [
    'advanced-text-compare', 'image-toolkit', 'html-cleaner', 'report-builder', 
    'auto-prospect-scraper', 'ai-meta-generator', 'alt-generator', 'title-generator', 
    'generate-topics', 'social-preview', 'image-downloader', 'link-prospects', 
    'resource-pages', 'local-keyword-finder', 'hreflang-generator', 'audit-checklist', 
    'citation-finder', 'contact-form', 'send-article', 'send-quick-article', 
    'send-invoice', 'cancel', 'advance-payment', 'payment-paypal', 'payment-gcash', 
    'article-followup', 'second-followup', 'final-notice', 'bulk-currency', 
    'currency-copier', 'searchoperators', 'email-extract', 'social-extract', 
    'domainextract', 'linkextract', 'urlslug', 'whatsapp-link', 'multi-device',
    'image-creator', 'image-resizer', 'image-cropper', 'image-filters',
    'image-watermark', 'image-converter', 'image-optimizer', 'image-exif',
    'image-base64', 'image-analyzer', 'image-sources', 'auto-featured-image', 'inline-article-images',
    'social-scheduler','url-optimizer','core-audits','mobile-usability','serp-preview' 
  ];

  if (isRestricted && modalTools.includes(action)) {
    showNotification('⚠️ Google Workspace blocks extensions from opening windows. Please switch to a normal webpage to use this tool!', 'warning');
    return;
  }
  
  runningTools.add(action);
  trackRecent(action, btn.dataset.label || btn.textContent);
  btn.classList.add('loading');
  
  try {
    if (!windowState.currentTabId) await updateCurrentSite();
    
    if (expandedMode && sourceWindowId !== null) {
      try { await chrome.tabs.update(windowState.currentTabId,{active:true}); await chrome.windows.update(sourceWindowId,{focused:true}); } catch { showNotification('The original website tab is unavailable.', 'error'); return; }
    }
    const response = await sendMessageToContent({
      action: action,
      settings: Object.fromEntries(Object.entries(appSettings).filter(([key])=>!['sheetsWebhookUrl','slidesWebhookUrl','settingsAppearancePresets','customTemplates'].includes(key))),
      templates: customTemplates
    });
    
    if (response?.success) {
      showNotification(response.message || '✅ Tool executed!', 'success');
      showButtonSuccess(btn, '✅ Done!');
      
      if (modalTools.includes(action) || action.startsWith('custom-')) {
        setTimeout(() => window.close(), 400); 
      }
    } else {
      if(response?.message && !['wayback','whois','pingdom','pagespeed','mobile-friendly','schema','richresults','amp','authority','spamscore','domainrating','traffic','advsearch','metrics'].includes(action))showNotification(response.message,'error');else executeToolDirect(action);
    }
  } catch (error) {
    console.error('Tool execution error:', error);
    executeToolDirect(action);
  } finally {
    runningTools.delete(action);
    btn.classList.remove('loading');
    document.querySelectorAll('.tool-btn').forEach(b=>{if(b.dataset.action===action)b.classList.remove('loading');});
  }
}

function handleExternalLink(e) {
  const url = e.currentTarget.dataset.url;
  if (url && !disabledTools.includes(url)) {
    trackRecent(url, e.currentTarget.dataset.label || e.currentTarget.textContent);
    openToolTab({ url });
    showNotification('Opening external link...', 'success');
  }
}

async function sendMessageToContent(message){
 if(!windowState.currentTabId)return {success:false,message:'No website tab'};
 return chrome.runtime.sendMessage({action:'launchRegisteredTool',tabId:windowState.currentTabId,payload:message});
}

function executeToolDirect(action) {
  const domain = windowState.currentDomain || '';
  const url = windowState.currentUrl || '';
  const encodedDomain = encodeURIComponent(domain);
  const encodedUrl = encodeURIComponent(url);

  const toolUrls = {
    'wayback': `https://web.archive.org/web/*/${url}`,
    'whois': `https://www.whois.com/whois/${encodedDomain}`,
    'pingdom': `https://tools.pingdom.com/?url=${encodedUrl}`,
    'pagespeed': `https://developers.google.com/speed/pagespeed/insights/?url=${encodedUrl}`,
    'mobile-friendly': `https://search.google.com/test/mobile-friendly?url=${encodedUrl}`,
    'schema': `https://validator.schema.org/#url=${encodedUrl}`,
    'richresults': `https://search.google.com/test/rich-results?url=${encodedUrl}`,
    'amp': `https://search.google.com/test/amp?url=${encodedUrl}`,
    'authority': `https://www.semrush.com/free-tools/website-authority-checker/?url=${encodedDomain}`,
    'spamscore': `https://websiteseochecker.com/spam-score-checker/?url=${encodedDomain}`,
    'domainrating': `https://ahrefs.com/website-authority-checker/?input=${encodedDomain}`,
    'traffic': `https://ahrefs.com/traffic-checker/?input=${encodedDomain}&mode=subdomains`,
    'advsearch': 'https://www.google.com/advanced_search',
  };

  if (toolUrls[action] || action === 'metrics') {
    if (action === 'metrics') {
      ['authority', 'spamscore', 'domainrating', 'traffic'].forEach(tool => {
        if (toolUrls[tool]) openToolTab({ url: toolUrls[tool], active: false });
      });
      showNotification('Opening all metrics tools...', 'success');
    } else if (toolUrls[action]) {
      openToolTab({ url: toolUrls[action] });
      showNotification('Opening tool...', 'success');
    }
  } else { showNotification('Tool could not run on this page. Try a normal website tab.','error'); }
}

function cloudBackupToGoogleSheets() {
  const btn = document.getElementById('cloudBackupBtn');
  if (btn?.disabled || !confirm('Send all local extension storage to your configured Google Sheets webhook? This may contain confidential CRM records and other saved data. Continue only if you trust the destination.')) return;
  if (btn) { btn.disabled=true; btn.setAttribute('aria-busy','true'); }
  chrome.storage.sync.get({ sheetsWebhookUrl: '' }, (settings) => {
    const WEB_APP_URL = String(settings.sheetsWebhookUrl || '').trim();
    if (!/^https:\/\//i.test(WEB_APP_URL)) {
      showNotification('❌ Please set your Google Sheets Webhook URL in Settings -> API Integrations.', 'error');
      if (btn) { btn.disabled=false; btn.removeAttribute('aria-busy'); }
      return;
    }
    chrome.storage.local.get(null, (allData) => {
      fetch(WEB_APP_URL, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(allData)
      }).then(response => { if (!response.ok) throw new Error("HTTP " + response.status); return response.json(); }).then(result => {
        if(result?.success===false||result?.error)throw new Error('Webhook rejected backup');
        showNotification('Webhook accepted the local-storage backup.', 'success');
        if (btn) { btn.disabled=false; btn.removeAttribute('aria-busy'); }
      }).catch(err => {
        console.error("Backup failed:", err);
        showNotification('❌ Cloud backup failed.', 'error');
        if (btn) { btn.disabled=false; btn.removeAttribute('aria-busy'); }
      });
    });
  });
}


const SENIOR_SEO_PASSWORD = "admin";
const $=id=>document.getElementById(id);
const icons={browser:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M7 13h10M7 16h6"/>',expand:'<path d="M14 3h7v7m0-7-7 7M10 21H3v-7m0 7 7-7"/>',logo:'<path d="M4 18V9m5 9V5m5 13v-6m5 6V3"/><path d="M3 21h18"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.6l6.2-.9z"/>',moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m10 2 4 0 1 3 3 1 3-1 1 4-2 2v3l2 2-2 4-3-1-3 1-1 2h-4l-1-3-3-1-3 1-1-4 2-2v-3L1 9l2-4 3 1 3-1z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',scan:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',external:'<path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7"/>',book:'<path d="M12 5C9 3 5 3 2 4v16c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1Zm0 0v16"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',link:'<path d="m10 13 4-4m-6 7-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(1 0)"/>',chart:'<path d="M3 3v18h18M7 16l5-6 4 3 5-8"/>',key:'<circle cx="8" cy="9" r="5"/><path d="m12 13 8 8m-4-4 3-3"/>',wrench:'<path d="M15 3a6 6 0 0 0-7 8L3 16a3 3 0 0 0 4 4l5-5a6 6 0 0 0 8-7l-4 4-4-4Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chevron:'<path d="m9 5 7 7-7 7"/>',check:'<path d="m4 12 5 5L20 6"/>'};
function icon(name){const el=document.createElement('span');el.className='svg-icon';el.setAttribute('aria-hidden','true');el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.wrench}</svg>`;return el;}
function setIcon(el,name){el.replaceChildren(icon(name));}
const navNames={favorites:['Favorites','Your most useful tools, in one place.'],all:['All tools','Browse the tools available in this profile.'],apps:['Internal apps','SearchWorks applications and SEO resources.'],'prospect-outreach':['Prospect & outreach','Discover, qualify and contact new websites.'],'content-manage':['Content & manage','Prepare content, track campaigns and manage daily tasks.'],'tech-audit':['Tech & audit','Inspect pages, diagnose issues and build reports.'],'media-utils':['Media & utilities','Image tools, advanced utilities and database management.']};
let activeTab='favorites', role='link-builder', searchIndex=-1, collapsed={};
try {collapsed=JSON.parse(localStorage.getItem('gdi-popup-collapsed-v51')||'{}')||{};}catch{}
const allowedTabs=()=>role==='senior-seo'?['tech-audit','media-utils','apps']:['prospect-outreach','content-manage','apps'];
const allGroups=()=>POPUP_CATALOG.map(g=>g.id==='custom-templates-group'?{...g,items:Object.values(customTemplates||{}).filter(t=>t&&typeof t.id==='string'&&typeof t.name==='string').map(t=>({id:t.id,name:t.name,description:t.description||'Custom template',kind:'action'}))}:g);
const enabled=item=>!disabledTools.includes(item.id);
const coreGroups=ToolRegistry.studios;
const coreGroup=id=>coreGroups.find(g=>g.ids.includes(id));
const displayKey=t=>coreGroup(t.id)?.ids[0]||t.id;
const unique=items=>{const seen=new Set();return items.filter(t=>{const k=displayKey(t);if(seen.has(k))return false;seen.add(k);return true;});};
const decorateCore=t=>{const g=coreGroup(t.id);return g?{...t,name:g.name,description:g.description,keywords:g.keywords+' '+g.ids.join(' ')}:t;};
function entries(groups=allGroups()){return groups.flatMap(g=>g.items.map(t=>({...t,group:g.name,groupId:g.id,tab:g.tab}))).filter(enabled).map(decorateCore);}
function findTool(id){return entries().find(t=>t.id===id);}
function toolIcon(t){if(t.kind==='external')return 'external';if(/password/.test(t.id))return 'key';if(/database|backup/.test(t.id))return 'database';if(/image|capture|ocr/.test(t.id))return 'image';if(/email|contact|followup|payment|nego|invoice/.test(t.id))return 'mail';if(/link|url|domain|dofollow/.test(t.id))return 'link';if(/metric|traffic|rank|density|authority|score|report/.test(t.id))return 'chart';if(/audit|analy|schema|headings/.test(t.id))return 'scan';if(/prospect|search|finder/.test(t.id))return 'target';return 'wrench';}
function applyPopupPreferences(){document.body.classList.toggle('compact-mode',!!appSettings.compactMode);document.body.classList.toggle('dark-mode',!!appSettings.darkMode);document.body.dataset.density=['compact','spacious'].includes(appSettings.uiDensity)?appSettings.uiDensity:'comfortable';document.body.dataset.motion=appSettings.uiAnimations==='none'?'none':appSettings.uiAnimations==='fast'?'fast':'standard';const fonts={sans:'system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif',mono:'ui-monospace,monospace',serif:'Georgia,serif',rounded:'ui-rounded,system-ui,sans-serif'};const hex=(v,d)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:d;document.documentElement.style.setProperty('--font',fonts[appSettings.uiFont]||fonts.sans);document.documentElement.style.setProperty('--primary',hex(appSettings.themePrimary,'#2563EB'));document.documentElement.style.setProperty('--accent',hex(appSettings.themeAccent,'#F59E0B'));const c=hex(appSettings.themePrimary,'#2563EB');const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);const lum=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];document.documentElement.style.setProperty('--on-primary',lum>.179?'#111827':'#ffffff');setIcon($('themeBtn'),appSettings.darkMode?'sun':'moon');$('themeBtn').setAttribute('aria-pressed',String(!!appSettings.darkMode));setIcon($('viewToggleBtn'),appSettings.compactMode?'list':'grid');$('viewToggleBtn').title=appSettings.compactMode?'Switch to grid view':'Switch to list view';$('viewToggleBtn').setAttribute('aria-label',$('viewToggleBtn').title);$('viewToggleBtn').setAttribute('aria-pressed',String(!!appSettings.compactMode));$('searchHint').textContent=customShortcuts.search||'/';}
function setSync(key,value){const old=appSettings[key],rev=syncRevision;appSettings[key]=value;chrome.storage.sync.set({[key]:value},async()=>{const error=chrome.runtime.lastError;if(error){try{await loadSettings();}catch{if(rev===syncRevision&&appSettings[key]===value)appSettings[key]=old;normalizePopup();}applyPopupPreferences();render();showNotification('Could not save preference. Please try again.','error');}});}
function trackRecent(action,name){if(appSettings.popupShowRecent===false)return;const limit=Math.max(1,Math.min(10,Math.floor(Number(appSettings.popupRecentLimit)||5)));const current=Array.isArray(appSettings.recentlyUsed)?appSettings.recentlyUsed:[];const next=[{action,name},...current.filter(r=>r.action!==action)].slice(0,limit);setSync('recentlyUsed',next);}
function showNotification(message,type='success'){const n=$('notification');n.querySelector('.notification-message').textContent=message;n.className='notification show '+type;const pos=appSettings.notificationPosition||'bottom-right';n.dataset.position=/^(top|bottom)-(left|center|right)$/.test(pos)?pos:'bottom-right';clearTimeout(n._timeout);n._timeout=setTimeout(hideNotification,Math.max(1000,Math.min(10000,Number(appSettings.notifDuration)||3500)));}
function hideNotification(){$('notification').classList.remove('show');}
function showButtonSuccess(btn, msg='Copied!'){if(!btn||btn.classList.contains('btn-success'))return;btn.classList.add('btn-success');const title=btn.title;btn.title=msg;setTimeout(()=>{btn.classList.remove('btn-success');btn.title=title;},1200);}
function card(t){const wrap=document.createElement('div');wrap.className='tool-card';wrap.dataset.tone=toolIcon(t);const b=document.createElement('button');b.className='tool-btn';b.dataset.label=t.name;b.dataset.tool=t.id;const title=document.createElement('span');title.className='tool-name';title.textContent=t.name;const text=document.createElement('span');text.className='tool-text';text.append(title);const desc=document.createElement('span');desc.className='tool-description';desc.textContent=t.description||t.group; text.append(desc);b.append(icon(toolIcon(t)),text);b.title=t.description||t.name;if(t.kind==='action'){b.dataset.action=t.id;b.classList.toggle('loading',runningTools.has(t.id));b.addEventListener('click',handleToolClick);}else if(t.kind==='external'){b.dataset.url=t.id;b.addEventListener('click',handleExternalLink);}else{b.id=t.id;b.addEventListener('click',cloudBackupToGoogleSheets);}wrap.append(b);if(t.kind!=='special'){const pin=document.createElement('button');pin.className='pin-btn';pin.append(icon('star'));const ids=coreGroup(t.id)?.ids||[t.id];const pinned=(appSettings.favorites||[]).some(id=>ids.includes(id)&&!disabledTools.includes(id));pin.classList.toggle('pinned',pinned);pin.setAttribute('aria-pressed',String(pinned));pin.setAttribute('aria-label',`${pinned?'Unpin':'Pin'} ${t.name}`);pin.title=pinned?'Remove from favorites':'Add to favorites';pin.onclick=()=>{const prev=appSettings.favorites||[];const next=pinned?prev.filter(id=>!ids.includes(id)):[...prev,t.id];setSync('favorites',next);render();const same=[...document.querySelectorAll('.tool-card')].find(c=>c.querySelector('.tool-btn')?.dataset.tool===t.id);same?.querySelector('.pin-btn')?.focus();try{chrome.runtime.sendMessage({action:'refreshContextMenu'}).catch(()=>{});}catch{}};wrap.append(pin);}return wrap;}
function section(name,items,key,canCollapse=true){if(!items.length)return;const s=document.createElement('section');s.className='tool-section';s.dataset.section=key;const h=document.createElement('button');h.className='section-heading';h.type='button';const l=document.createElement('span');l.textContent=name;const count=document.createElement('span');count.className='section-count';count.textContent=items.length;h.append(l,count);const grid=document.createElement('div');grid.className='tool-grid';items.forEach(t=>grid.append(card(t)));if(canCollapse){h.append(icon('chevron'));h.setAttribute('aria-expanded',String(!collapsed[key]));grid.hidden=!!collapsed[key];h.onclick=()=>{collapsed[key]=!grid.hidden;grid.hidden=collapsed[key];h.setAttribute('aria-expanded',String(!grid.hidden));localStorage.setItem('gdi-popup-collapsed-v51',JSON.stringify(collapsed));};}else{h.disabled=true;}s.append(h,grid);$('toolResults').append(s);}
function empty(title,detail,action){const e=document.createElement('div');e.className='empty';e.append(icon(action?'star':'search'));const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=detail;e.append(h,p);if(action){const b=document.createElement('button');b.className='primary';b.textContent='Browse all tools';b.onclick=()=>switchTab('all');e.append(b);} $('toolResults').append(e);}
function suggestedIds(){if(appSettings.popupContextSuggestions===false)return [];const u=windowState.currentUrl||'';if(/google\.com\/maps|maps\.google\.com/.test(u))return ['maps-scraper','local-keyword-finder'];if(/google\.com\/search/.test(u))return ['bulk-google-domains','serp-preview','searchoperators'];if(/linkedin\.com|facebook\.com|twitter\.com|x\.com|instagram\.com|youtube\.com/.test(u))return ['social-extract','social-preview'];if(/\/blog|\/article|\/news/.test(u))return ['content-analyzer','keyword-density','analyze-headings'];return [];}
function render(){const q=$('searchInput').value.trim().toLowerCase();const tabs=allowedTabs();const eligible=unique(entries(allGroups().filter(g=>tabs.includes(g.tab))));const favorites=unique((appSettings.favorites||[]).map(findTool).filter(Boolean));const recent=unique((appSettings.popupShowRecent===false?[]:(appSettings.recentlyUsed||[]).map(r=>findTool(r.action)).filter(Boolean)).filter(t=>!favorites.some(f=>displayKey(f)===displayKey(t)))).slice(0,Math.max(1,Math.min(10,Number(appSettings.popupRecentLimit)||5)));$('toolResults').replaceChildren();$('recentlyUsedRow').hidden=true;$('clearSearch').hidden=!q;$('searchHint').hidden=!!q;searchIndex=-1;document.querySelector('.profile-label').textContent=role==='senior-seo'?'Senior SEO':'Link Builder';document.querySelectorAll('[data-tab]').forEach(b=>{const id=b.dataset.tab;b.hidden=!!b.dataset.profile&&b.dataset.profile!==role;b.classList.toggle('active',!q&&id===activeTab);if(!q&&id===activeTab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');const n=b.querySelector('.nav-count');if(n)n.textContent=id==='favorites'?favorites.length:id==='all'?eligible.length:eligible.filter(t=>t.tab===id).length;});$('toolCount').textContent=`${eligible.length} available in profile`;let total=0;
 if(q){$('viewTitle').textContent='Search results';$('viewDescription').textContent='Matches in your current profile and internal apps.';const matches=eligible.filter(t=>q.split(/\s+/).every(w=>[t.name,t.id,t.description,t.group,t.keywords||''].join(' ').toLowerCase().includes(w)));total=matches.length;section('Matching tools',matches,'search',false);if(!total)empty('No tools found','Try another keyword or check hidden tools in Settings.');}
 else{const [title,desc]=navNames[activeTab];$('viewTitle').textContent=title;$('viewDescription').textContent=desc;if(activeTab==='favorites'){total=favorites.length+recent.length;section('Pinned tools',favorites,'pinned',false);if(!favorites.length)empty('Make this workspace yours','Pin any tool using its star. Your favorites appear here in your saved order.',true);section('Recently used',recent,'recent',false);const suggestions=unique(suggestedIds().map(id=>eligible.find(t=>t.id===id||coreGroup(id)?.ids.includes(t.id))).filter(t=>t&&!favorites.some(x=>displayKey(x)===displayKey(t))&&!recent.some(x=>displayKey(x)===displayKey(t))));section('Suggested for this page',suggestions,'suggested',false);total+=suggestions.length;}else{const seen=new Set();for(const g of allGroups().filter(g=>activeTab==='all'?tabs.includes(g.tab):g.tab===activeTab)){const items=entries([g]).filter(t=>{if(seen.has(displayKey(t)))return false;seen.add(displayKey(t));return true;});total+=items.length;section(g.name,items,g.id);}if(!total)empty('No enabled tools','Enable tools in Settings to see them here.');}}
 $('resultCount').textContent=`${total} ${total===1?'tool':'tools'}`;}
function switchTab(tab){activeTab=tab;$('searchInput').value='';render();$('content').scrollTop=0;}
function applyRole(newRole,persist=true){role=newRole==='senior-seo'?'senior-seo':'link-builder';document.body.dataset.role=role;$('roleSelect').value=role;if(persist)chrome.storage.local.set({userRole:role});switchTab('favorites');}
function setupEvents(){$('expandBtn').hidden=expandedMode;$('expandBtn').onclick=openExpandedWorkspace;if(expandedMode){chrome.tabs.onUpdated?.addListener((id,changes)=>{if(id===sourceTabId&&changes.url)updateCurrentSite().then(render);});chrome.tabs.onRemoved?.addListener(id=>{if(id===sourceTabId)updateCurrentSite().then(render);});}document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));$('searchInput').oninput=()=>{render();$('content').scrollTop=0;};$('clearSearch').onclick=()=>{$('searchInput').value='';render();$('searchInput').focus();};$('searchInput').onkeydown=e=>{const tools=[...$('toolResults').querySelectorAll('.tool-btn')].filter(b=>b.getClientRects().length&&!b.disabled);if(!tools.length)return;if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();searchIndex=e.key==='ArrowDown'?(searchIndex+1)%tools.length:(searchIndex<0?tools.length-1:(searchIndex-1+tools.length)%tools.length);tools.forEach((b,i)=>b.classList.toggle('keyboard-focus',i===searchIndex));tools[searchIndex].scrollIntoView({block:'nearest'});}else if(e.key==='Enter'){e.preventDefault();tools[Math.max(0,searchIndex)]?.click();}};
 $('copyDomainBtn').onclick=()=>{if(!windowState.currentDomain)return;navigator.clipboard.writeText(windowState.currentDomain).then(()=>{showNotification('Domain copied');showButtonSuccess($('copyDomainBtn'));}).catch(()=>showNotification('Could not copy domain','error'));};$('copyDomainBtn').disabled=!windowState.currentDomain;
 $('viewToggleBtn').onclick=()=>{setSync('compactMode',!appSettings.compactMode);applyPopupPreferences();};$('themeBtn').onclick=()=>{setSync('darkMode',!appSettings.darkMode);applyPopupPreferences();};for(const [id,file] of [['settingsBtn','settings.html'],['templatesBtn','options.html'],['guideBtn','guide.html']])$(id).onclick=()=>openToolTab({url:chrome.runtime.getURL(file)});$('landingBtn').onclick=async()=>{try{await openToolTab({url:chrome.runtime.getURL('landing.html')});}catch(e){showNotification('Could not open the landing page. Check that the landing page files are installed.','error');}};document.querySelector('.notification-close').onclick=hideNotification;
 $('roleSelect').onchange=()=>{const next=$('roleSelect').value;if(next==='senior-seo'&&role!==next){$('roleSelect').value=role;$('rolePassword').value='';$('roleError').hidden=true;$('roleDialog').showModal();$('rolePassword').focus();}else applyRole(next);};$('unlockRole').onclick=e=>{e.preventDefault();if($('rolePassword').value!==SENIOR_SEO_PASSWORD){$('roleError').hidden=false;$('rolePassword').value='';$('rolePassword').focus();return;}$('roleDialog').close();applyRole('senior-seo');};$('rolePassword').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('unlockRole').click();}});$('roleDialog').addEventListener('close',()=>{$('rolePassword').value='';$('roleSelect').focus();});
 document.addEventListener('keydown',e=>{if($('roleDialog').open)return;const k=e.key.toLowerCase(), editing=/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable;if(e.key==='Escape'&&$('searchInput').value){e.preventDefault();$('clearSearch').click();return;}if(!editing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&k===(customShortcuts.search||'/').toLowerCase()){e.preventDefault();$('searchInput').focus();}if(e.ctrlKey||e.metaKey){if(k===(customShortcuts.templates||'t').toLowerCase()){e.preventDefault();$('templatesBtn').click();}else if(k===(customShortcuts.settings||'s').toLowerCase()){e.preventDefault();$('settingsBtn').click();}else if(k===(customShortcuts.darkMode||'d').toLowerCase()){e.preventDefault();$('themeBtn').click();}}});
}
async function initExtension(){if(initializing||initialized)return;initializing=true;document.querySelectorAll('[data-icon]').forEach(el=>setIcon(el,el.dataset.icon));appSettings={...popupDefaults};chrome.storage.onChanged.addListener(onPopupStorage);await loadSettings();await loadTemplates();disabledTools=Array.isArray(disabledTools)?disabledTools:[];customShortcuts=customShortcuts||{};appSettings.favorites=Array.isArray(appSettings.favorites)?appSettings.favorites:[];appSettings.recentlyUsed=Array.isArray(appSettings.recentlyUsed)?appSettings.recentlyUsed:[];await updateCurrentSite();applyPopupPreferences();setupEvents();initialized=true;chrome.storage.local.get({userRole:'link-builder'},r=>applyRole(r.userRole,false));}
document.addEventListener('DOMContentLoaded',()=>initExtension().catch(e=>{console.error(e);showNotification('Could not initialize popup. Reload the extension.','error');}));
