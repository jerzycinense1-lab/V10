'use strict';
const DEFAULT_TEMPLATES = {
  'advance-payment': {
    id: 'advance-payment',
    name: 'Advance Payment Request (PayPal)',
    category: 'payment',
    description: 'Request advance payment via PayPal',
    content: `Hi,\n\nThis is an Advance PayPal payment request for {{account}} account. Here are the details:\n\nPayPal Account Name: {{paypalName}}\nPayPal Details/Invoice: {{paypalDetails}}\nAmount: {{amount}}\nCurrency: {{currency}}\nArticle Title: {{articleTitle}}\nWebsite: {{website}}\n\nPlease let me know if you have any questions. Thank you.\n\nRegards,\n{{yourName}}`
  },
  'payment-paypal': {
    id: 'payment-paypal',
    name: 'Payment Request (PayPal)',
    category: 'payment',
    description: 'Request payment via PayPal after publication',
    content: `Hi,\n\nThis is a PayPal payment request for the {{clientAccount}} account.\n\nPayPal Account Name: {{paypalAccountName}}\nPayPal Invoice: {{paypalInvoice}}\nAmount: {{amount}}\nCurrency: {{currency}}\nArticle Title: {{articleTitle}}\nWebsite: {{website}}\nPublished Link: {{publishedLink}}\n\nPlease let me know if you have any questions. Thank you.\n\nRegards,\n{{yourName}}`
  },
  'payment-gcash': {
    id: 'payment-gcash',
    name: 'Payment Request (GCash)',
    category: 'payment',
    description: 'Request payment via GCash',
    content: `Hi,\n\nThis is a GCash payment request for the {{clientAccount}}.\n\nGCash Account Name: {{gcashName}}\nGCash Account Number: {{gcashNumber}}\nAmount: {{amount}}\nCurrency: Php\nArticle Title: {{articleTitle}}\nWebsite: {{website}}\nPublished Link: {{publishedLink}}\n\nPlease let me know if you have any questions. Thank you.\n\nRegards,\n{{yourName}}`
  },
  'send-article': {
    id: 'send-article',
    name: 'Sending Article (Detailed)',
    category: 'article',
    description: 'Send article with full guidelines',
    content: `Hi {{webmaster}},\n\nI hope this email finds you well. The article is now ready for publication on {{website}}. Payment of {{amount}} will be processed upon publication.\n\nGuidelines:\n• Do-follow link only\n• No sponsored tags\n• No external links (or mark as no-follow)\n• URL slug: {{articleTitle}}\n• Article active for 12+ months\n• Publish as-is\n• TAT: 24-48hrs\n\nPayPal is preferred for payment. Please send invoice with live URL after publication.\n\nBest regards,\n{{yourName}}`
  },
  'send-quick-article': {
    id: 'send-quick-article',
    name: 'Quick Article',
    category: 'article',
    description: 'Quick article submission',
    content: `Hi {{webmasterName}},\n\nAttached is another article for publication on {{website}}, under the same terms as before.\n\nPlease let me know if you have any questions.\n\nBest regards,\n{{yourName}}`
  },
  'article-followup': {
    id: 'article-followup',
    name: 'Article Follow-up (1st)',
    category: 'article',
    description: 'First follow-up',
    content: `Hi,\n\nJust checking in to see if you've had a chance to review the article for {{website}}. Please let me know if everything looks good.\n\nLooking forward to your feedback.`
  },
  'second-followup': {
    id: 'second-followup',
    name: '2nd Follow-up',
    category: 'article',
    description: 'Second follow-up',
    content: `Hi,\n\nI wanted to follow up on my previous email regarding the article for {{website}}. I understand you're busy.\n\nPlease let me know if you need any additional information.\n\nThank you for your time.`
  },
  'final-notice': {
    id: 'final-notice',
    name: 'Final Notice',
    category: 'article',
    description: 'Final notice before cancellation',
    content: `Hi,\n\nThis is my final follow-up regarding the article for {{website}}. I'm giving you a 12-hour window to respond before I consider this opportunity closed.\n\nPlease let me know your decision ASAP.`
  },
  'cancel': {
    id: 'cancel',
    name: 'Cancellation Notice',
    category: 'article',
    description: 'Cancel article submission',
    content: `Hi,\n\nI am writing to inform you that I am canceling my submission for {{website}} {{reason}}.\n\nDespite my previous attempts to follow up, I have not received any feedback. I have decided to withdraw my submission.\n\nThank you for your time.\n\nBest regards,`
  },
  'declined': {
    id: 'declined',
    name: 'Declined Response',
    category: 'outreach',
    description: 'Response when declined',
    content: `Hi,\n\nThank you for getting back to me. I really appreciate you taking the time.\n\nI completely understand. Do you happen to know of any other websites open to guest contributions?\n\nAny leads would be greatly appreciated. Thanks again!`
  },
  'email-outreach': {
    id: 'email-outreach',
    name: 'Email Outreach',
    category: 'outreach',
    description: 'Initial outreach email',
    content: `Hi {{webmaster}} team,\n\nI hope you're doing well! I'm reaching out to ask if you currently accept guest contributions on your website.\n\nIf so, I'd be happy to share topic ideas for your audience. Could you share your guidelines?\n\nLooking forward to your response!`
  },
  'nego': {
    id: 'nego',
    name: 'Negotiation Template',
    category: 'outreach',
    description: 'Price negotiation ($50 offer)',
    content: `Hi,\n\nThank you for your response.\n\nUnfortunately, I cannot afford your guest posting fee. I only have $50 available per article. I'm hoping you could consider it.\n\nLooking forward to your kind response. Thank you!`
  },
  'send-invoice': {
    id: 'send-invoice',
    name: 'Send Invoice',
    category: 'payment',
    description: 'Invoice confirmation email',
    content: `Hi {{webmaster}},\n\nI'm pleased to confirm that the payment has been successfully processed. Please see the attached invoice.\n\nLooking forward to more collaborations!\n\nBest regards,\n{{yourName}}`
  }
};

const $ = id => document.getElementById(id);
const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
const CATEGORIES = {payment:'Payment Requests', article:'Article Communication', outreach:'Outreach & Negotiation', custom:'Custom'};
const SETTINGS = {customTemplates:{},darkMode:false,themePrimary:'#2563EB',themeAccent:'#F59E0B',userName:'Your Name',defaultAmount:'50',defaultCurrency:'USD',uiFont:'sans',uiDensity:'comfortable'};
const SAMPLES = {yourName:'Your Name',webmaster:'John Doe',website:'example.com',amount:'50',currency:'USD',articleTitle:'Sample Article',clientAccount:'Client Account',publishedLink:'https://example.com/article',paypalName:'Sample PayPal name',paypalDetails:'INV-123',gcashName:'Sample GCash name',gcashNumber:'09XX XXX XXXX',reason:'due to lack of response',webmasterName:'John Doe',account:'Client Account',paypalAccountName:'Sample PayPal name',paypalInvoice:'INV-123'};
const COMMON = ['yourName','webmaster','website','amount','currency','articleTitle','clientAccount','publishedLink'];
const FIELD_IDS = ['templateName','templateCategory','templateDescription','templateContent'];
const VALID_VARIABLE = /^[A-Za-z][A-Za-z0-9_]*$/;
const RESERVED = new Set(['constructor','prototype','__proto__','toString','valueOf','hasOwnProperty','isPrototypeOf','propertyIsEnumerable','toLocaleString']);
let customTemplates = Object.create(null), appSettings = {}, current = null, baseline = null, samples = Object.create(null), category = 'all', busy = false, externalChange = false, importEntries = [], toastTimer, pendingFile = 0, selectionEpoch = 0;
const safeMap = value => Object.assign(Object.create(null), value && typeof value === 'object' && !Array.isArray(value) ? value : {});
function storageGet(defaults) { return new Promise((resolve,reject)=>chrome.storage.sync.get(defaults,result=>{const e=chrome.runtime.lastError; e?reject(new Error(e.message)):resolve(result); })); }
function storageSet(value) {return new Promise((resolve,reject)=>chrome.storage.sync.set(value,()=>{const e=chrome.runtime.lastError;e?reject(new Error(e.message)):resolve();}));}
function notify(text,type='success') { const el=$('notification'); $('notificationMessage').textContent=text; el.className='notification '+type;el.hidden=false; clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,type==='error'?9000:4500); }
function normalizeTemplate(id,t) {return {id,name:typeof t.name==='string'?t.name:'Untitled',category:own(CATEGORIES,t.category)?t.category:'custom',description:typeof t.description==='string'?t.description:'',content:typeof t.content==='string'?t.content:''};}
function validRecord(t){return t && typeof t==='object' && !Array.isArray(t) && typeof t.name==='string' && typeof t.content==='string';}
function listTemplates(){return [...Object.entries(DEFAULT_TEMPLATES).filter(([id])=>!own(customTemplates,id)).map(([id,t])=>({...normalizeTemplate(id,t),kind:'builtin'})),...Object.entries(customTemplates).filter(([,t])=>validRecord(t)).map(([id,t])=>({...normalizeTemplate(id,t),kind:'custom'}))].sort((a,b)=>a.name.localeCompare(b.name));}
function freshId(used=customTemplates){let id;do{id='custom-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));}while(own(used,id)||own(DEFAULT_TEMPLATES,id));return id;}
function readFields(){return {id:current?.id||'',name:$('templateName').value.trim(),category:$('templateCategory').value,description:$('templateDescription').value.trim(),content:$('templateContent').value};}
function equal(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function dirty(){return !!current&&current.kind!=='builtin'&&(current.kind==='draft'||!equal(readFields(),baseline));}
function canLeave(){return !busy&&(!dirty()||confirm('Discard unsaved changes to this template?'));}
function applyTheme(){const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);let primary=hex(appSettings.themePrimary)?appSettings.themePrimary:'#2563EB';document.body.classList.toggle('dark-mode',!!appSettings.darkMode);document.body.classList.toggle('compact',appSettings.uiDensity==='compact');document.documentElement.style.setProperty('--primary',primary);document.documentElement.style.setProperty('--accent',hex(appSettings.themeAccent)?appSettings.themeAccent:'#F59E0B');const rgb=primary.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);const lum=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;document.documentElement.style.setProperty('--on-primary',lum>.179?'#111827':'#fff');const fonts={sans:'system-ui, sans-serif',serif:'Georgia, serif',mono:'ui-monospace, monospace'};document.documentElement.style.setProperty('--font',fonts[appSettings.uiFont]||fonts.sans);}
function make(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function resetFilters(){category='all';$('templateSearch').value='';$('templateSource').value='all';}
function renderLibrary(){const all=listTemplates();const type=$('templateSource').value;const search=$('templateSearch').value.trim().toLowerCase();const base=all.filter(t=>(type==='all'||t.kind===type)&&(!search||[t.name,t.description,CATEGORIES[t.category],t.content].some(s=>s.toLowerCase().includes(search))));const filters=$('categoryFilters');filters.replaceChildren();for(const [key,label] of [['all','All categories'],...Object.entries(CATEGORIES)]){const b=make('button');b.type='button';b.setAttribute('aria-pressed',String(category===key));b.append(make('span',label),make('span',String(base.filter(t=>key==='all'||t.category===key).length)));b.addEventListener('click',()=>{category=key;renderLibrary();filters.querySelector('[aria-pressed=true]')?.focus();});filters.append(b);}const visible=base.filter(t=>category==='all'||t.category===category);$('templateCount').textContent=String(all.length);$('visibleCount').textContent=`${visible.length} shown`;const list=$('templateList');const scroll=list.scrollTop;list.replaceChildren();for(const t of visible){const b=make('button',undefined,'template-item');b.type='button';b.dataset.id=t.id;b.setAttribute('aria-current',String(current?.id===t.id));b.append(make('span',t.name,'item-name'),make('span',`${CATEGORIES[t.category]} · ${t.kind==='builtin'?'Built-in':'Custom'}`,'item-meta'));b.addEventListener('click',()=>{if(current?.id===t.id||!canLeave())return;selectTemplate(t);list.querySelector('[aria-current=true]')?.focus();});list.append(b);}if(!visible.length)list.append(make('p','No matching templates. Try a different filter.','empty-list'));list.scrollTop=scroll;}
function selectTemplate(t){selectionEpoch++;externalChange=false;current=t?{...t}:null;baseline=t?normalizeTemplate(t.id,t):null;samples=Object.create(null);$('emptyEditor').hidden=!!t;$('editorFields').hidden=!t;$('editorFooter').hidden=!t;for(const [id,key] of FIELD_IDS.map((id,i)=>[id,['name','category','description','content'][i]]))$(id).value=t?.[key]||(key==='category'?'custom':'');$('sampleSettings').open=false;$('moreVariables').open=false;renderLibrary();renderEditor();}
function tokens(content){return [...new Set(Array.from(content.matchAll(/\{\{([^}]+)\}\}/g),m=>m[1]))];}
function invalidTokens(content){const found=tokens(content).filter(k=>!VALID_VARIABLE.test(k)||RESERVED.has(k));const remaining=content.replace(/\{\{[^}]+\}\}/g,'');if(remaining.includes('{{')||remaining.includes('}}'))found.push('unmatched braces');return found;}
function variableLabel(k){return k.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/_/g,' ').replace(/^./,x=>x.toUpperCase());}
function sampleDefault(key){if(key==='yourName')return String(appSettings.userName||SAMPLES.yourName);if(key==='amount')return String(appSettings.defaultAmount??SAMPLES.amount);if(key==='currency')return String(appSettings.defaultCurrency||SAMPLES.currency);return own(SAMPLES,key)?SAMPLES[key]:`[${variableLabel(key)}]`;}
function updatePreview(){const content=current?$('templateContent').value:'';let result=current?content.replace(/\{\{([^}]+)\}\}/g,(_,key)=>own(samples,key)?samples[key]:sampleDefault(key)):'Choose a template to see its preview.';$('templatePreview').textContent=result||'Your preview will appear here.';$('copyPreview').disabled=!current||!result.trim();}
function updateVariables(){const content=$('templateContent').value;const keys=current?tokens(content):[];$('contentStats').textContent=`${content.trim()?content.trim().split(/\s+/).length:0} words · ${content.length} characters`;$('variableCount').textContent=`${keys.length} used`;$('sampleCount').textContent=keys.length;const invalid=invalidTokens(content);$('variableWarning').hidden=!invalid.length;$('variableWarning').textContent=invalid.length?'Use simple variable names (letters, numbers, underscores): '+invalid.join(', '):'';const primary=[...new Set([...keys.filter(k=>VALID_VARIABLE.test(k)&&!RESERVED.has(k)),...COMMON])].slice(0,10);const extra=[...new Set([...keys.filter(k=>VALID_VARIABLE.test(k)&&!RESERVED.has(k)),...Object.keys(SAMPLES)])].filter(k=>!primary.includes(k));for(const [id,items] of [['variableTags',primary],['extraVariables',extra]]){const root=$(id);root.replaceChildren();for(const key of items){const b=make('button',`{{${key}}}`,'variable-tag');b.type='button';b.disabled=busy||!current||current.kind==='builtin';b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',()=>insertVariable(key));root.append(b);}}$('moreVariables').hidden=!extra.length;const root=$('sampleFields');const prev=Array.from(root.children).map(x=>x.dataset.key);if(!equal(prev,keys)){root.replaceChildren();for(const k of keys){const wrap=make('div',undefined,'field');wrap.dataset.key=k;const label=make('label',variableLabel(k));const input=make('input');input.id='sample-'+root.children.length;input.type='text';input.value=own(samples,k)?samples[k]:sampleDefault(k);label.htmlFor=input.id;input.addEventListener('input',()=>{samples[k]=input.value;updatePreview();});wrap.append(label,input);root.append(wrap);}}$('sampleSettings').hidden=!keys.length;updatePreview();}
function renderEditor(){const built=current?.kind==='builtin',draft=current?.kind==='draft';$('editorType').textContent=built?'BUILT-IN TEMPLATE':draft?'NEW TEMPLATE':'TEMPLATE EDITOR';$('editorTitle').textContent=current?($('templateName').value.trim()||'Untitled template'):'Select a template';$('builtinNotice').hidden=!built;$('editorFooter').hidden=!current||built;for(const id of FIELD_IDS)$(id).disabled=busy||!current||built;$('duplicateTemplate').hidden=draft;$('deleteTemplate').hidden=draft;$('deleteTemplate').disabled=busy;$('duplicateTemplate').disabled=busy;$('duplicateBuiltin').disabled=busy;$('resetTemplate').disabled=busy||!dirty();$('saveTemplate').disabled=busy||!current||built||!dirty();$('saveTemplate').textContent=busy?'Saving…':'Save template';$('saveStatus').textContent=busy?'Working…':externalChange?'Changed in another tab':built?'Read only':dirty()?'Unsaved changes':current?'Saved':'';$('saveStatus').classList.toggle('dirty',dirty()||externalChange);$('addNewTemplate').disabled=busy;$('importTemplates').disabled=busy;$('exportTemplates').disabled=busy;updateVariables();}
function startDraft(source){resetFilters();const id=freshId();const t=source?{...normalizeTemplate(id,source),name:(source.name+' (copy)').slice(0,150)}:{id,name:'',category:'custom',description:'',content:'Hi {{webmaster}},\n\n\n\nBest regards,\n{{yourName}}'};selectTemplate({...t,kind:'draft'});$('templateName').focus();$('templateName').select();}
function insertVariable(key){if(!current||busy||current.kind==='builtin')return;const el=$('templateContent');el.setRangeText(`{{${key}}}`,el.selectionStart,el.selectionEnd,'end');el.focus();renderEditor();}
function assertValid(t){if(!t.name||!t.content.trim())throw new Error('Enter a template name and message content.');if(!own(CATEGORIES,t.category))throw new Error('Choose a valid category.');if(t.name.length>150||t.description.length>500)throw new Error('Template name or description is too long.');const bad=invalidTokens(t.content);if(bad.length)throw new Error('Fix invalid variables before saving: '+bad.join(', '));}
async function latest(){return safeMap((await storageGet({customTemplates:{}})).customTemplates);}
async function saveTemplate(){if(busy||!current||current.kind==='builtin'||!dirty())return;let data=readFields();try{assertValid(data);}catch(e){notify(e.message,'error');return;}const selected={...current};busy=true;renderEditor();try{let live=await latest();if(selected.kind==='custom'&&(!validRecord(live[selected.id])||!equal(normalizeTemplate(selected.id,live[selected.id]),baseline)))throw new Error('This template changed in another tab. Discard your draft to load the latest version, or duplicate it.');if(selected.kind==='draft'&&own(live,data.id))data.id=freshId(live);live[data.id]={...(live[data.id]||{}),...data};await storageSet({customTemplates:live});customTemplates=live;selectTemplate({...data,kind:'custom'});notify('Template saved.');}catch(e){notify('Save failed: '+e.message,'error');}finally{busy=false;renderLibrary();renderEditor();}}
async function discard(){if(busy||!current||!dirty())return;if(!confirm('Discard unsaved changes?'))return;const selected=current;const epoch=selectionEpoch;try{customTemplates=await latest();if(epoch!==selectionEpoch)return;const t=selected.kind==='draft'?listTemplates()[0]:listTemplates().find(t=>t.id===selected.id)||listTemplates()[0];selectTemplate(t);}catch(e){notify(e.message,'error');}}
async function removeCurrent(){if(!current||current.kind!=='custom'||busy)return;if(!confirm(`Delete “${current.name}”? This removes the saved template${dirty()?' and unsaved edits':''}.`))return;const selected=current;busy=true;renderEditor();try{const live=await latest();if(!validRecord(live[selected.id])||!equal(normalizeTemplate(selected.id,live[selected.id]),baseline))throw new Error('Template changed elsewhere; reload before deleting.');delete live[selected.id];await storageSet({customTemplates:live});customTemplates=live;selectTemplate(listTemplates()[0]);notify('Template deleted.');}catch(e){notify('Delete failed: '+e.message,'error');}finally{busy=false;renderEditor();}}
async function exportTemplates(){if(busy)return;try{const live=await latest();if(!Object.keys(live).length){notify('No custom templates to export.','warning');return;}const url=URL.createObjectURL(new Blob([JSON.stringify({customTemplates:live,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'}));const a=make('a');a.href=url;a.download=`gdi-templates-${new Date().toISOString().slice(0,10)}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Saved custom templates exported.');}catch(e){notify('Export failed: '+e.message,'error');}}
function openImport(){if(busy)return;pendingFile++;importEntries=[];$('importFile').value='';$('importSummary').hidden=true;$('importOptions').hidden=true;$('commitImport').disabled=true;$('conflictMode').value='skip';$('importDialog').showModal();}
function summarizeImport(){const conflicts=importEntries.filter(t=>own(customTemplates,t.id)||own(DEFAULT_TEMPLATES,t.id)).length;$('importSummary').textContent=`${importEntries.length} valid templates · ${conflicts} existing or built-in ID conflicts.`;$('importSummary').hidden=false;const root=$('importPreview');root.replaceChildren();for(const t of importEntries.slice(0,40)){root.append(make('div',`${t.name} · ${CATEGORIES[t.category]}${own(customTemplates,t.id)||own(DEFAULT_TEMPLATES,t.id)?' · ID conflict':''}`,'import-row'));}if(importEntries.length>40)root.append(make('div',`…and ${importEntries.length-40} more`,'import-row'));$('importOptions').hidden=!importEntries.length;$('commitImport').disabled=!importEntries.length;}
async function readImport(){const request=++pendingFile;importEntries=[];$('importOptions').hidden=true;$('commitImport').disabled=true;const file=$('importFile').files[0];if(!file)return;try{if(file.size>1024*1024)throw new Error('Backup exceeds the 1 MB preview limit.');const data=JSON.parse(await file.text());if(request!==pendingFile||!$('importDialog').open)return;if(!data.customTemplates||typeof data.customTemplates!=='object'||Array.isArray(data.customTemplates))throw new Error('Invalid backup: customTemplates object required.');let invalid=0;for(const [id,t] of Object.entries(data.customTemplates)){try{if(!validRecord(t)||!id||['__proto__','prototype','constructor'].includes(id))throw new Error();const normalized=normalizeTemplate(id,t);assertValid(normalized);importEntries.push(normalized);}catch{invalid++;}}summarizeImport();if(invalid)$('importSummary').textContent+=` ${invalid} invalid entries will be skipped.`;}catch(e){if(request!==pendingFile)return;$('importSummary').hidden=false;$('importSummary').textContent=e.message;}}
async function commitImport(){if(busy||!importEntries.length)return;const mode=$('conflictMode').value;if(dirty()&&!confirm('Discard unsaved editor changes before importing?'))return;if(mode==='replace'&&!confirm('Replace matching saved custom templates? Export a backup first if needed.'))return;busy=true;$('commitImport').disabled=true;$('importFile').disabled=true;$('conflictMode').disabled=true;document.querySelectorAll('#importDialog button[value=cancel]').forEach(b=>b.disabled=true);renderEditor();try{const live=await latest();let added=0,skipped=0,replaced=0;for(const t of importEntries){let id=t.id;const isBuiltin=own(DEFAULT_TEMPLATES,id);const collision=own(live,id)||isBuiltin;if(collision&&mode==='skip'){skipped++;continue;}if(collision&&mode==='replace'&&!isBuiltin&&/^custom-[A-Za-z0-9_-]+$/.test(id)){replaced++;}else{if(collision||!/^custom-[A-Za-z0-9_-]+$/.test(id))id=freshId(live);added++;}live[id]={...t,id};}if(added||replaced)await storageSet({customTemplates:live});customTemplates=live;$('importDialog').close();const next=listTemplates().find(t=>t.id===current?.id)||listTemplates()[0];selectTemplate(next);notify(`${added} added · ${replaced} replaced · ${skipped} skipped.`);}catch(e){$('importSummary').hidden=false;$('importSummary').textContent='Import failed: '+e.message;}finally{busy=false;$('importFile').disabled=false;$('conflictMode').disabled=false;document.querySelectorAll('#importDialog button[value=cancel]').forEach(b=>b.disabled=false);$('commitImport').disabled=!importEntries.length;renderEditor();}}
async function init(){try{appSettings=await storageGet(SETTINGS);customTemplates=safeMap(appSettings.customTemplates);applyTheme();}catch(e){notify('Could not load Chrome storage: '+e.message,'error');return;}for(const id of FIELD_IDS)$(id).addEventListener('input',renderEditor);$('templateSearch').addEventListener('input',renderLibrary);$('templateSource').addEventListener('change',renderLibrary);$('addNewTemplate').addEventListener('click',()=>{if(canLeave())startDraft();});$('duplicateBuiltin').addEventListener('click',()=>{if(!busy&&current)startDraft(readFields());});$('duplicateTemplate').addEventListener('click',()=>{if(!busy&&current&&(!dirty()||confirm('Create a copy of the current draft? Unsaved changes will not be saved to the original.')))startDraft(readFields());});$('deleteTemplate').addEventListener('click',removeCurrent);$('saveTemplate').addEventListener('click',saveTemplate);$('resetTemplate').addEventListener('click',discard);$('copyPreview').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('templatePreview').textContent);notify('Preview copied.');}catch{notify('Clipboard unavailable. Select and copy the preview manually.','error');}});$('importTemplates').addEventListener('click',openImport);$('exportTemplates').addEventListener('click',exportTemplates);$('importFile').addEventListener('change',readImport);$('commitImport').addEventListener('click',commitImport);$('importDialog').addEventListener('cancel',e=>{if(busy)e.preventDefault();});$('closeNotification').addEventListener('click',()=>{$('notification').hidden=true;});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();if(!$('importDialog').open)saveTemplate();}});window.addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue='';}});chrome.storage.onChanged.addListener((changes,area)=>{if(area!=='sync')return;for(const key of Object.keys(SETTINGS))if(key!=='customTemplates'&&own(changes,key))appSettings[key]=changes[key].newValue??SETTINGS[key];applyTheme();if(changes.customTemplates&&!busy){const wasDirty=dirty();customTemplates=safeMap(changes.customTemplates.newValue);if(current?.kind==='custom'){const latestRecord=listTemplates().find(t=>t.id===current.id);if(wasDirty){externalChange=!latestRecord||!equal(normalizeTemplate(current.id,latestRecord),baseline);renderLibrary();renderEditor();}else selectTemplate(latestRecord||listTemplates()[0]);}else{renderLibrary();renderEditor();}}else{for(const wrap of $('sampleFields').children){if(!own(samples,wrap.dataset.key))wrap.querySelector('input').value=sampleDefault(wrap.dataset.key);}updatePreview();}});selectTemplate(listTemplates().find(t=>t.id==='email-outreach')||listTemplates()[0]);}
document.addEventListener('DOMContentLoaded',init);
