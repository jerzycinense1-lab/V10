/**
 * SEO Tools Pro - Advanced Tools Modules v6.3
 */
if (typeof window.SEOTools === 'undefined') {
    window.SEOTools = {};
}
(function() {
    'use strict';
    var GDI = window.GDI || {};
    
    // ──────────────────────────────────────────────
    // 🔧 FIX: Ensure $GDI exists for page DOM queries
    // ──────────────────────────────────────────────
    if (!window.$GDI) {
      window.$GDI = {
        $(selector, scope = document) {
          try { return scope.querySelector(selector); } catch (e) { return null; }
        },
        $$(selector, scope = document) {
          try { return Array.from(scope.querySelectorAll(selector)); } catch (e) { return []; }
        },
        id(id) { return document.getElementById(id); },
        matches(el, selector) {
          try { return el && el.matches && el.matches(selector); } catch (e) { return false; }
        },
        closest(el, selector) {
          try { return el && el.closest ? el.closest(selector) : null; } catch (e) { return null; }
        }
      };
    }
    // ──────────────────────────────────────────────
    
    const DT = window.DESIGN_TOKENS || {};
// Advanced Workspace Studio v6.3 — scoped UI layer, using live GDI theme tokens.
function advancedWorkspaceStyle() {
  const root = GDI.ShadowRoot;
  if (!root || root.querySelector('#gdi-advanced-studio-v63')) return;
  const style = document.createElement('style');
  style.id = 'gdi-advanced-studio-v63';
  style.textContent = `
    .gdi-advanced-studio { --adv-tone:var(--gdi-primary); }
    .gdi-advanced-studio[data-adv-kind="media"] { --adv-tone:#8b5cf6; }
    .gdi-advanced-studio[data-adv-kind="discovery"] { --adv-tone:#0d9488; }
    .gdi-advanced-studio[data-adv-kind="report"] { --adv-tone:#0891b2; }
    .gdi-advanced-studio[data-adv-kind="planning"] { --adv-tone:#d97706; }
    .gdi-advanced-studio .gdi-workspace-body { background:var(--gdi-surface-secondary) !important; }
    .gdi-advanced-studio .adv-guide { display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:11px 14px;margin:0 0 12px;border:1px solid var(--gdi-border);border-radius:11px;background:linear-gradient(110deg,color-mix(in srgb,var(--adv-tone) 9%,var(--gdi-surface)),var(--gdi-surface));color:var(--gdi-text-secondary);font-size:13px;line-height:1.5;flex-shrink:0; }
    .gdi-advanced-studio .adv-guide strong { color:var(--gdi-text-primary);font-size:12px;letter-spacing:.02em; }
    .gdi-advanced-studio .adv-step { display:inline-grid;place-items:center;width:24px;height:24px;border-radius:7px;background:color-mix(in srgb,var(--adv-tone) 16%,var(--gdi-surface));color:var(--gdi-text-primary);font-weight:800;flex:none; }
    .gdi-advanced-studio .adv-image-grid { grid-template-columns:minmax(0,1.12fr) minmax(0,1fr) !important;align-items:start;padding:0 2px 4px !important;gap:14px !important; }
    .gdi-advanced-studio .adv-card { min-width:0;padding:18px !important;gap:14px !important;border-radius:14px !important;box-shadow:0 3px 12px #00000008 !important;border-top:3px solid color-mix(in srgb,var(--adv-tone) 65%,var(--gdi-primary)) !important; }
    .gdi-advanced-studio :is(.adv-section-card,.gdi-ui-section) { min-width:0; border-radius:13px !important; border-top:2px solid color-mix(in srgb,var(--adv-tone) 55%,var(--gdi-border)) !important; box-shadow:0 3px 12px #00000008; }
    .gdi-advanced-studio .adv-section-card > :first-child:not(img):not(video):not(canvas) { font-size:14px !important; }
    .gdi-advanced-studio .adv-search-panel { background:linear-gradient(120deg,color-mix(in srgb,var(--adv-tone) 8%,var(--gdi-surface)),var(--gdi-surface)) !important; border:1px solid var(--gdi-border);border-radius:12px;margin-bottom:10px; }
    .gdi-advanced-studio .adv-media-card { border-radius:14px !important;overflow:hidden;box-shadow:0 4px 14px #0000000d; }
    .gdi-advanced-studio .adv-flex-layout > * { min-width:0 !important; }
    @media(max-width:760px) { .gdi-advanced-studio .adv-responsive-grid { grid-template-columns:minmax(0,1fr) !important; } .gdi-advanced-studio .adv-flex-layout > * { flex-basis:100% !important;max-width:100% !important; } }
    .gdi-advanced-studio .adv-card h3 { display:flex;align-items:center;gap:9px;font-size:16px !important;margin:0 0 3px !important;padding-bottom:10px;border-bottom:1px solid var(--gdi-border); }
    .gdi-advanced-studio .adv-card :is(label,button) { font-size:13px !important; }
    .gdi-advanced-studio :is(input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]):not([type=file]):not([type=hidden]),select,textarea) { font-size:13px !important;border-radius:9px !important; }
    .gdi-advanced-studio :is(input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]):not([type=file]):not([type=hidden]),select) { min-height:38px; }
    .gdi-advanced-studio input[type=range] { accent-color:var(--gdi-primary); }
    .gdi-advanced-studio :is(input,select,textarea,button,a):focus-visible { outline:2px solid var(--gdi-primary);outline-offset:2px; }
    .gdi-advanced-studio .adv-card button:not([aria-label="Remove image"]) { min-height:34px; }
    .gdi-advanced-studio .adv-file-meta { overflow-wrap:anywhere;font-size:12px;color:var(--gdi-text-secondary);line-height:1.6;padding:10px 12px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:9px; }
    .gdi-advanced-studio .adv-file-meta[hidden] { display:none !important; }
    .gdi-advanced-studio .adv-preview { background:repeating-conic-gradient(color-mix(in srgb,var(--gdi-text-muted) 13%,var(--gdi-surface)) 0% 25%,var(--gdi-surface) 0% 50%) 50% / 18px 18px !important;padding:20px !important;border-radius:12px !important; }
    .gdi-advanced-studio table { border-collapse:separate !important;border-spacing:0; font-size:12px !important; }
    .gdi-advanced-studio thead th { background:color-mix(in srgb,var(--adv-tone) 9%,var(--gdi-surface-secondary)) !important;color:var(--gdi-text-primary) !important;text-align:left; }
    .gdi-advanced-studio tbody tr:nth-child(even) { background:color-mix(in srgb,var(--gdi-surface-secondary) 55%,var(--gdi-surface)); }
    .gdi-advanced-studio tbody tr:hover { background:color-mix(in srgb,var(--adv-tone) 8%,var(--gdi-surface)); }
    .gdi-advanced-studio :is(td,th) { padding:10px 12px !important;vertical-align:middle; }
    .gdi-advanced-studio .adv-audit-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px; }
    .gdi-advanced-studio .adv-audit-card { background:linear-gradient(145deg,color-mix(in srgb,var(--metric-tone) 9%,var(--gdi-surface)),var(--gdi-surface));border:1px solid var(--gdi-border);border-top:3px solid var(--metric-tone);border-radius:12px;padding:15px; }
    .gdi-advanced-studio .adv-audit-card b { display:block;font-size:29px;line-height:1.2;color:var(--gdi-text-primary);font-variant-numeric:tabular-nums; }
    .gdi-advanced-studio .adv-audit-card span { font-size:12px;color:var(--gdi-text-secondary); }
    .gdi-advanced-studio .adv-toolbar { display:flex;align-items:center;flex-wrap:wrap;gap:9px;padding:12px;background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:11px; }
    .gdi-advanced-studio .adv-toolbar button { min-height:36px; }
    .gdi-advanced-studio .adv-audit-table { min-height:100px;flex:1;overflow:auto;border:1px solid var(--gdi-border);border-radius:12px;background:var(--gdi-surface); }
    .gdi-advanced-studio .adv-audit-table th { position:sticky;top:0;z-index:1; }
    .gdi-advanced-studio .adv-audit-table td { overflow-wrap:anywhere; }
    .gdi-advanced-studio .adv-audit-table a { color:var(--gdi-primary); }
    .gdi-advanced-studio .adv-audit-table img { width:54px;height:42px;object-fit:contain;border-radius:5px;background:var(--gdi-surface-secondary); }
    .gdi-advanced-studio .adv-audit-footer { display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--gdi-text-secondary); }
    @media(max-width:760px) { .gdi-advanced-studio .adv-image-grid { grid-template-columns:minmax(0,1fr) !important; } .gdi-advanced-studio .adv-card { padding:12px !important; } }
    #gms-pro-modal { border-top:4px solid var(--gdi-primary) !important; }
    #gms-pro-modal :is(input,select,textarea) { font-size:13px !important; }
    #gms-pro-modal :is(button,a):focus-visible { outline:2px solid var(--gdi-primary);outline-offset:2px; }
    #gms-pro-modal tbody tr:nth-child(even) { background:var(--gdi-surface-secondary); }
  `;
  root.appendChild(style);
}
function advancedWorkspaceModal(title, content, options = {}) {
  advancedWorkspaceStyle();
  const clean = title.replace(/^[^\p{L}\p{N}]+/u,'');
  const isImage = content.querySelector('.adv-image-grid');
  const kind = /rank|audit/i.test(clean) ? 'report' : /prospect/i.test(clean) ? 'discovery' : /scheduler/i.test(clean) ? 'planning' : 'media';
  const instance = GDI.createModal(clean, content, {...options, width:isImage?'1120px':options.width, subtitle:`SEO Tools Pro · ${{media:'Media workspace',report:'SEO intelligence',discovery:'Prospecting workspace',planning:'Content planning'}[kind]}`});
  instance.modal.classList.add('gdi-advanced-studio');
  instance.modal.dataset.advKind=kind;
  if (isImage) {
    for(const heading of isImage.querySelectorAll('.adv-card h3')){const text=heading.textContent.replace(/^[^\p{L}\p{N}]+/u,'').trim();const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('width','20');icon.setAttribute('height','20');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('fill','none');icon.setAttribute('stroke','var(--adv-tone)');icon.setAttribute('stroke-width','1.8');icon.setAttribute('stroke-linecap','round');icon.setAttribute('stroke-linejoin','round');icon.setAttribute('aria-hidden','true');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',/upload/i.test(text)?'M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4':'M4 7h16M4 17h16M8 4v6m8 4v6');icon.append(path);heading.replaceChildren(icon,document.createTextNode(text));}
    const guide = GDI.createElement('div',{attrs:{className:'adv-guide'}});
    ['Upload a source','Adjust settings','Preview & export'].forEach((label,i)=>{ const step=GDI.createElement('span',{attrs:{className:'adv-step'},text:String(i+1)}); guide.append(step,GDI.createElement('strong',{text:label})); });
    isImage.before(guide);
  }
  return instance;
}
function advancedCsvCell(value) {
  let s=String(value??''); if (/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s)) s="'"+s;
  return '"'+s.replace(/"/g,'""')+'"';
}

// ==================== SHARED IMAGE UTILITIES ====================

const SHARED_IMAGE_STYLE = { 
  background: 'var(--gdi-surface)', padding: '16px', 
  borderRadius: '10px', border: `1px solid var(--gdi-border)`,
  boxShadow: 'none', display: 'flex', flexDirection: 'column', gap: '12px' 
};

function createStandardUploadZone(titleText, icon, acceptedText, onFileSelected) {
  const area = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });
  let revision=0; let reader=null;
  const fileMeta=GDI.createElement('div',{attrs:{className:'adv-file-meta','aria-live':'polite'}});fileMeta.hidden=true;
  area.innerHTML = `<h3 style="margin: 0 0 20px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">📤 ${titleText}</h3>`;
  
  const dropZone = GDI.createElement('div', {
    attrs:{className:'gdi-upload-zone',role:'button',tabindex:'0','aria-label':`Choose image for ${titleText}`},
    styles: { 
      border: `2px dashed var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.lg, 
      padding: '36px 16px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s ease',
      background: 'var(--gdi-surface-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
    },
    html: `
      <div style="font-size: 40px; margin-bottom: 8px; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));" class="dz-icon"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="var(--gdi-primary)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg></div>
      <div style="color:var(--gdi-text-primary); font-weight: 800; font-size: 15px;">Drag & drop image here</div>
      <div style="font-size: 13px; color: var(--gdi-text-muted);">or click to browse files</div>
      <div style="font-size: 11px; font-weight: 700; color: var(--gdi-primary); background: var(--gdi-primary-light); padding: 4px 12px; border-radius: 20px; margin-top: 12px;">${acceptedText}</div>
    `
  });

  dropZone.addEventListener('mouseenter', () => {
    dropZone.style.borderColor = 'var(--gdi-primary)';
    dropZone.style.background = 'var(--gdi-surface)';

  });
  dropZone.addEventListener('mouseleave', () => {
    dropZone.style.borderColor = 'var(--gdi-border)';
    dropZone.style.background = 'var(--gdi-surface-secondary)';

  });
  
  const fileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  
  const previewWrap = GDI.createElement('div', { attrs:{className:'adv-preview'}, 
    styles: { 
      marginTop: '12px', display: 'none', textAlign: 'center', position: 'relative',
      background: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23cbd5e1\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
      borderRadius: window.DESIGN_TOKENS.radii.lg, padding: '20px', border: '1px solid var(--gdi-border)'
    } 
  });
  
  const previewImg = GDI.createElement('img', { 
    styles: { maxWidth: '100%', maxHeight: '350px', objectFit: 'contain', borderRadius: window.DESIGN_TOKENS.radii.md, boxShadow: window.DESIGN_TOKENS.shadows.md } 
  });
  
  const clearBtn = GDI.createButton('✕', (e) => {
    e.stopPropagation();
    revision++;if(reader?.readyState===1)reader.abort();
    fileInput.value = '';previewImg.removeAttribute('src');fileMeta.hidden=true;
    previewWrap.style.display = 'none';
    dropZone.style.display = 'flex';
    if(onFileSelected) onFileSelected(null, null, null);
  }, { variant: 'danger', size: 'sm', fullWidth: false });
  
  clearBtn.style.position = 'absolute';
  clearBtn.style.top = '-12px';
  clearBtn.style.right = '-12px';
  clearBtn.style.width = '32px';
  clearBtn.style.height = '32px';
  clearBtn.style.padding = '0';
  clearBtn.style.borderRadius = '50%';
  clearBtn.style.boxShadow = window.DESIGN_TOKENS.shadows.md;
  clearBtn.title = "Remove Image"; clearBtn.setAttribute("aria-label","Remove image");

  previewWrap.appendChild(previewImg);
  previewWrap.appendChild(clearBtn);
  
  area.appendChild(dropZone);
  area.appendChild(fileInput);
  area.appendChild(previewWrap);
  area.appendChild(fileMeta);

  dropZone.addEventListener('click', () => fileInput.click());
  dropZone.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fileInput.click();}});
  function acceptFile(file) {
    if(!file) return;
    if(!file.type.startsWith('image/') && !/\.(?:png|jpe?g|webp|gif|bmp|ico|svg|avif)$/i.test(file.name)){GDI.showNotification?.('Choose a supported image file.','warning');return;}
    if(file.size>40*1024*1024){GDI.showNotification?.('Choose an image smaller than 40 MB.','warning');return;}
    const token=++revision;if(reader?.readyState===1)reader.abort();reader=new FileReader();
    reader.onerror=()=>{if(token===revision)GDI.showNotification?.('Could not read the image.','error');};
    reader.onload=ev=>{if(token!==revision)return;const data=String(ev.target.result||'');const probe=new Image();probe.onload=()=>{if(token!==revision)return; if(probe.naturalWidth*probe.naturalHeight>40e6){GDI.showNotification?.('Image exceeds the 40 megapixel processing limit.','warning');return;} previewImg.src=data;dropZone.style.display='none';previewWrap.style.display='block';fileMeta.hidden=false;fileMeta.textContent=`${file.name} · ${probe.naturalWidth} × ${probe.naturalHeight} px · ${(file.size/1024).toFixed(1)} KB`;onFileSelected?.(file,data,previewImg);};probe.onerror=()=>{if(token===revision)GDI.showNotification?.('This browser could not decode the image.','error');};probe.src=data;};reader.readAsDataURL(file);
  }
  fileInput.addEventListener('change',e=>{acceptFile(e.target.files[0]);fileInput.value='';});

  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.borderColor = 'var(--gdi-primary)'; dropZone.style.background = 'var(--gdi-surface)'; });
  dropZone.addEventListener('dragleave', (e) => { e.preventDefault(); dropZone.style.borderColor = 'var(--gdi-border)'; dropZone.style.background = 'var(--gdi-surface-secondary)'; });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = 'var(--gdi-border)'; dropZone.style.background = 'var(--gdi-surface-secondary)';
    acceptFile(e.dataTransfer.files[0]);
  });

  return { area, previewImg, previewWrap, dropZone };
}

function triggerDownloadAnchor(anchor) {
  if (!anchor) return false;

  const doc = anchor.ownerDocument || document;
  const root = doc.body || doc.documentElement;

  if (!root) {
    console.error('Download failed: document root is unavailable.');
    return false;
  }

  // Keep the anchor in the DOM briefly. Using anchor.click() is more reliable
  // from an extension content-script/isolated world than calling the native
  // HTMLAnchorElement prototype directly.
  anchor.style.position = 'fixed';
  anchor.style.left = '-9999px';
  anchor.style.top = '-9999px';
  anchor.style.width = '1px';
  anchor.style.height = '1px';
  anchor.style.opacity = '0';
  anchor.style.pointerEvents = 'none';

  if (!anchor.isConnected) root.appendChild(anchor);

  try {
    if (typeof anchor.click === 'function') {
      anchor.click();
    } else {
      anchor.dispatchEvent(new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window
      }));
    }
    return true;
  } catch (error) {
    console.error('Download trigger failed:', error);

    // Last-resort synthetic click for unusual page environments.
    try {
      anchor.dispatchEvent(new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window
      }));
      return true;
    } catch (fallbackError) {
      console.error('Download fallback failed:', fallbackError);
      return false;
    }
  } finally {
    // Do not remove the element synchronously; some Chromium builds/pages
    // need the node to survive until the download navigation is queued.
    setTimeout(() => {
      try { anchor.remove(); } catch (e) {}
    }, 250);
  }
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    if (!blob) {
      reject(new Error('No image data was generated.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Could not read generated image data.'));
    reader.readAsDataURL(blob);
  });
}

async function setPreviewFromBlob(img, blob) {
  if (!img || !blob) return '';

  const dataUrl = await blobToDataUrl(blob);

  if (!dataUrl) {
    throw new Error('Generated preview was empty.');
  }

  img.src = dataUrl;
  img.style.display = 'block';
  return dataUrl;
}
// ==================== TOOL: DESIGN STUDIO ====================
/* Design Studio Pro 7.0 — local projects and editable overlay layers.
 * Bundled into tools-advanced.js; no new script or permission is required.
 * Template artwork is deliberately not presented as independently editable layers.
 */
function createDesignStudioPlus(api) {
  'use strict';
  const MAX_PIXELS = 16000000, MAX_FILE = 15 * 1048576, MAX_PROJECT = 32 * 1048576;
  const PROJECT_PREFIX = 'gdi_dspro_project_v1_', BRAND_PREFIX = 'gdi_dspro_brand_v1_';
  const MODES = ['featured', 'logo', 'icon'];
  const FONTS = ['system-ui, sans-serif', 'Arial, sans-serif', 'Georgia, serif', 'Impact, sans-serif', 'ui-monospace, monospace'];
  const TYPES = ['text', 'rect', 'ellipse', 'line', 'arrow', 'image'];
  const clone = x => JSON.parse(JSON.stringify(x));
  const uid = () => {if(typeof crypto.randomUUID==='function')return crypto.randomUUID();const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const h=Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);};
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const blank = () => ({base:'template', background:'#0f172a', gradient:'#2563eb', layers:[]});
  const states = Object.fromEntries(MODES.map(m => [m, blank()]));
  const encodingMeta = new WeakMap();
  let assets = new Map(), selected = null, drag = null, closed = false, busy = false;
  let revision = 0, savedRevision = 0, libraryRevision = 0, ioEpoch = 0, raf = 0;
  let inspectorSelected = '', selectedMode = '', bindings = [], storageListener;
  const controller = new AbortController(), signal = controller.signal;
  const state = () => states[api.mode()];
  const layer = () => state().layers.find(x => x.id === selected);
  const node = (tag, text, cls) => {const e=document.createElement(tag); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e;};
  const listen = (e, type, fn, opts={}) => e.addEventListener(type, fn, {...opts, signal});
  function button(text, fn, primary=false) {
    const b=node('button',text,'dsp-button'+(primary?' primary':'')); b.type='button';
    listen(b,'click',() => {try{Promise.resolve(fn()).catch(e=>api.toast(e.message||String(e),'error'));}catch(e){api.toast(e.message||String(e),'error');}});
    return b;
  }
  function input(type, value, label, min, max, step=1) {
    const e=node('input'); e.type=type; e.setAttribute('aria-label',label);
    if(type==='checkbox')e.checked=!!value;else e.value=value??'';
    if(min!==undefined)e.min=min; if(max!==undefined)e.max=max; if(type==='number'||type==='range')e.step=step;
    return e;
  }
  function select(options, value, label) {
    const e=node('select'); e.setAttribute('aria-label',label);
    for(const o of options){const [v,t]=Array.isArray(o)?o:[o,o];const item=node('option',t);item.value=v;e.append(item);} e.value=value;return e;
  }
  const row = (...items) => {const e=node('div',undefined,'dsp-row');e.append(...items);return e;};
  const field = (label, control) => {const l=node('label',undefined,'dsp-field');l.append(node('span',label),control);return l;};
  const note = t => node('p',t,'ds-muted');
  const card = title => {const e=node('section',undefined,'ds-card dsp-card');e.append(node('h3',title));return e;};
  const details = title => {const e=node('details',undefined,'dsp-details');e.append(node('summary',title));return e;};
  function size(w,h,scale=1) {if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w*scale>8192||h*scale>8192||w*h*scale*scale>MAX_PIXELS)throw Error('Output must fit within 8,192 px per side and 16 megapixels. Reduce the canvas or export scale.');}
  function mark() {if(closed)return;revision++;saveStatus.textContent='Unsaved changes';saveStatus.dataset.dirty='true';}
  function commit() {api.draw();api.record();sync();pruneAssets();}
  function pruneAssets() {
    const used=new Set(Object.values(states).flatMap(s=>s.layers.map(l=>l.asset).filter(Boolean)));
    for(const e of api.historyExtras())for(const l of e?.layers||[])if(l.asset)used.add(l.asset);
    for(const id of assets.keys())if(!used.has(id))assets.delete(id);
  }
  function drawShape(c,l) {
    const w=l.w,h=l.h;
    c.beginPath();
    if(l.type==='ellipse')c.ellipse(w/2,h/2,w/2,h/2,0,0,Math.PI*2);
    else if(l.type==='line'||l.type==='arrow') {
      c.moveTo(0,h/2);c.lineTo(w,h/2);
      if(l.type==='arrow'){const a=Math.min(w*.3,Math.max(10,l.strokeWidth*4));c.moveTo(w-a,h/2-a*.6);c.lineTo(w,h/2);c.lineTo(w-a,h/2+a*.6);}
    } else {const r=Math.min(l.radius,w/2,h/2);c.roundRect(0,0,w,h,r);}
    if(!['line','arrow'].includes(l.type)&&l.fillEnabled)c.fill();
    if(l.strokeWidth>0||['line','arrow'].includes(l.type)){c.lineWidth=Math.max(1,l.strokeWidth);c.stroke();}
  }
  function textLines(c,text,width) {
    const out=[];
    for(const para of String(text).split('\n')) {
      if(!para){out.push('');continue;}
      let line='';
      for(const word of para.split(/\s+/)) {
        const next=line?line+' '+word:word;
        if(c.measureText(next).width<=width){line=next;continue;}
        if(line){out.push(line);line='';}
        // Break an overlong token rather than silently discarding it.
        for(const ch of word){if(line&&c.measureText(line+ch).width>width){out.push(line);line='';}line+=ch;}
      }
      out.push(line);
      if(out.length>600)break;
    }
    return out.slice(0,600);
  }
  function drawLayer(c,l) {
    if(!l.visible)return;
    c.save();c.globalAlpha=l.opacity;c.translate(l.x+l.w/2,l.y+l.h/2);c.rotate(l.rotation*Math.PI/180);c.translate(-l.w/2,-l.h/2);
    c.fillStyle=l.color;c.strokeStyle=l.stroke;c.lineJoin='round';c.lineCap='round';
    if(l.shadow){c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=l.shadow;c.shadowOffsetY=l.shadow/3;}
    if(l.type==='text') {
      c.font=`${l.italic?'italic ':''}${l.bold?'800':'400'} ${l.fontSize}px ${l.font}`;
      c.textAlign=l.align;c.textBaseline='top';
      const lines=textLines(c,l.text,l.w),lineHeight=l.fontSize*l.lineHeight;
      // Bounding height is explicit and preview/export use the same clipping.
      c.beginPath();c.rect(0,0,l.w,l.h);c.clip();
      lines.forEach((t,i)=>{if(i*lineHeight>=l.h)return;const x=l.align==='center'?l.w/2:l.align==='right'?l.w:0;
        if(l.strokeWidth){c.lineWidth=l.strokeWidth;c.strokeText(t,x,i*lineHeight);}c.fillText(t,x,i*lineHeight);});
    } else if(l.type==='image') {
      const image=assets.get(l.asset)?.image;
      if(image){
        c.shadowColor='transparent';c.beginPath();c.roundRect(0,0,l.w,l.h,Math.min(l.radius,l.w/2,l.h/2));c.clip();
        c.translate(l.flipX?l.w:0,l.flipY?l.h:0);c.scale(l.flipX?-1:1,l.flipY?-1:1);
        c.filter=`brightness(${l.brightness}%) contrast(${l.contrast}%) saturate(${l.saturation}%) blur(${l.blur}px)`;
        const scale=l.fit==='cover'?Math.max(l.w/image.naturalWidth,l.h/image.naturalHeight):Math.min(l.w/image.naturalWidth,l.h/image.naturalHeight);
        const w=image.naturalWidth*scale,h=image.naturalHeight*scale;c.drawImage(image,(l.w-w)/2,(l.h-h)/2,w,h);
      }
    } else drawShape(c,l);
    c.restore();
  }
  function drawBase(c,w,h) {
    const s=state();if(s.base==='template')return false;
    if(s.base!=='transparent'){
      let fill=s.background;if(s.base==='gradient'){fill=c.createLinearGradient(0,0,w,h);fill.addColorStop(0,s.background);fill.addColorStop(1,s.gradient);}
      c.fillStyle=fill;c.fillRect(0,0,w,h);
    }
    return true;
  }
  function draw(c) {for(const l of state().layers)drawLayer(c,l);}
  const overlay=node('canvas',undefined,'dsp-overlay');overlay.tabIndex=0;
  overlay.setAttribute('aria-label','Editable design layers. Drag to move; use bottom-right handle to resize. Arrow keys move the selected layer.');
  api.artboard.append(overlay);
  function overlayPaint() {
    if(closed)return;const {w,h}=api.dimensions();overlay.width=w;overlay.height=h;
    const c=overlay.getContext('2d'),rect=overlay.getBoundingClientRect(),px=w/(rect.width||w);
    if(gridToggle.checked){c.save();c.strokeStyle='rgba(148,163,184,.45)';c.lineWidth=px;const step=Number(gridSize.value)||20;c.beginPath();for(let x=0;x<=w;x+=step){c.moveTo(x,0);c.lineTo(x,h);}for(let y=0;y<=h;y+=step){c.moveTo(0,y);c.lineTo(w,y);}c.stroke();c.restore();}
    const l=layer();if(!l||!l.visible)return;
    c.save();c.translate(l.x+l.w/2,l.y+l.h/2);c.rotate(l.rotation*Math.PI/180);c.translate(-l.w/2,-l.h/2);
    c.strokeStyle=l.locked?'#f59e0b':'#60a5fa';c.lineWidth=2*px;c.setLineDash(l.locked?[5*px,4*px]:[]);c.strokeRect(0,0,l.w,l.h);
    if(!l.locked){c.setLineDash([]);c.fillStyle='#fff';c.fillRect(l.w-5*px,l.h-5*px,10*px,10*px);c.strokeRect(l.w-5*px,l.h-5*px,10*px,10*px);}
    c.restore();
  }
  function localPoint(l,p) {const a=-l.rotation*Math.PI/180,dx=p.x-l.x-l.w/2,dy=p.y-l.y-l.h/2;return {x:dx*Math.cos(a)-dy*Math.sin(a)+l.w/2,y:dx*Math.sin(a)+dy*Math.cos(a)+l.h/2};}
  function point(e) {const r=overlay.getBoundingClientRect(),{w,h}=api.dimensions();return {x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height};}
  function hit(p) {return state().layers.slice().reverse().find(l=>{if(!l.visible||l.locked)return false;const t=localPoint(l,p);return t.x>=0&&t.y>=0&&t.x<=l.w&&t.y<=l.h;});}
  function setSelected(id) {selected=id;inspectorSelected='';sync();overlayPaint();}
  listen(overlay,'pointerdown',e=>{
    if(e.button!==0||busy)return;const p=point(e),cur=layer(),px=api.dimensions().w/overlay.getBoundingClientRect().width;
    let target,kind='move';if(cur&&cur.visible&&!cur.locked){const t=localPoint(cur,p);if(Math.abs(t.x-cur.w)<=12*px&&Math.abs(t.y-cur.h)<=12*px){target=cur;kind='resize';}}
    if(!target)target=hit(p);setSelected(target?.id||null);overlay.focus({preventScroll:true});if(!target)return;
    api.record();drag={id:target.id,mode:api.mode(),pointerId:e.pointerId,start:p,before:clone(target),kind};
    overlay.setPointerCapture(e.pointerId);e.preventDefault();
  });
  listen(overlay,'pointermove',e=>{
    if(!drag||drag.pointerId!==e.pointerId||drag.mode!==api.mode())return;
    const l=layer();if(!l)return;const p=point(e),old=drag.before;
    const snap=v=>snapToggle.checked?Math.round(v/(Number(gridSize.value)||20))*(Number(gridSize.value)||20):v;
    if(drag.kind==='move'){l.x=clamp(snap(old.x+p.x-drag.start.x),-32768,32768);l.y=clamp(snap(old.y+p.y-drag.start.y),-32768,32768);}
    else {
      // Resize in the layer's own axes while keeping its rotated top-left fixed.
      const a=old.rotation*Math.PI/180,dx=p.x-drag.start.x,dy=p.y-drag.start.y;
      let w=clamp(snap(old.w+dx*Math.cos(a)+dy*Math.sin(a)),8,8192),h=clamp(snap(old.h-dx*Math.sin(a)+dy*Math.cos(a)),8,8192);
      if(e.shiftKey||(l.type==='image'&&!e.altKey)){const scale=Math.max(w/old.w,h/old.h);w=clamp(old.w*scale,8,8192);h=clamp(old.h*scale,8,8192);}
      l.w=w;l.h=h;l.x=old.x+(old.w-w)/2+((w-old.w)*Math.cos(a)-(h-old.h)*Math.sin(a))/2;
      l.y=old.y+(old.h-h)/2+((w-old.w)*Math.sin(a)+(h-old.h)*Math.cos(a))/2;
    }
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;api.draw();refreshBindings();});
  });
  function finishDrag(cancel=false) {
    if(!drag)return;const old=drag;drag=null;const s=states[old.mode],i=s.layers.findIndex(l=>l.id===old.id);
    if(cancel&&i>=0)s.layers[i]=old.before;
    if(raf){cancelAnimationFrame(raf);raf=0;}
    try{if(overlay.hasPointerCapture(old.pointerId))overlay.releasePointerCapture(old.pointerId);}catch{}
    api.draw();if(!cancel)api.record();sync();
  }
  listen(overlay,'pointerup',()=>finishDrag());listen(overlay,'pointercancel',()=>finishDrag(true));listen(overlay,'lostpointercapture',()=>finishDrag());
  function defaults(type) {
    const {w,h}=api.dimensions(),palette=api.palette(),width=type==='text'?w*.6:w*.27,height=type==='text'?h*.22:type==='line'||type==='arrow'?32:h*.26;
    return {id:uid(),type,name:({text:'Text',rect:'Rectangle',ellipse:'Ellipse',line:'Line',arrow:'Arrow',image:'Image'})[type],x:Math.round((w-width)/2),y:Math.round((h-height)/2),w:Math.round(width),h:Math.round(height),rotation:0,opacity:1,visible:true,locked:false,color:type==='text'?palette.ink:palette.accent,stroke:palette.ink,strokeWidth:['line','arrow'].includes(type)?5:0,fillEnabled:true,radius:12,shadow:0,text:'Your text here',font:FONTS[0],fontSize:Math.max(16,Math.round(w/24)),bold:true,italic:false,lineHeight:1.2,align:'left',asset:'',fit:'contain',flipX:false,flipY:false,brightness:100,contrast:100,saturation:100,blur:0};
  }
  function add(type,extra={}) {
    if(busy)return;if(state().layers.length>=40)throw Error('This canvas supports up to 40 added layers.');
    api.record();const l={...defaults(type),...extra,id:uid()};state().layers.push(l);selected=l.id;inspectorSelected='';api.showPanel('layers');commit();return l;
  }
  function mutate(fn) {if(busy)return;const l=layer();if(!l)return;api.record();fn(l);commit();}
  function duplicate() {const l=layer();if(!l)return;add(l.type,{...clone(l),name:(l.name+' copy').slice(0,100),x:l.x+20,y:l.y+20,locked:false});}
  function remove() {const l=layer();if(!l||l.locked)return;mutate(()=>{state().layers=state().layers.filter(x=>x.id!==selected);selected=null;});}
  function reorder(delta) {mutate(l=>{const a=state().layers,i=a.indexOf(l),to=clamp(i+delta,0,a.length-1);a.splice(i,1);a.splice(to,0,l);});}
  function align(where) {mutate(l=>{if(l.locked)return;const {w,h}=api.dimensions(),a=l.rotation*Math.PI/180,bw=Math.abs(l.w*Math.cos(a))+Math.abs(l.h*Math.sin(a)),bh=Math.abs(l.w*Math.sin(a))+Math.abs(l.h*Math.cos(a));if(where==='left')l.x=(bw-l.w)/2;if(where==='center')l.x=(w-l.w)/2;if(where==='right')l.x=w-(bw+l.w)/2;if(where==='top')l.y=(bh-l.h)/2;if(where==='middle')l.y=(h-l.h)/2;if(where==='bottom')l.y=h-(bh+l.h)/2;});}
  // --------------------------- Workspace controls ---------------------------
  const css=node('style');css.textContent=`
    .ds-studio .dsp-projectbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 12px;margin-bottom:8px;border:1px solid var(--gdi-border);border-radius:11px;background:var(--gdi-surface-secondary)}
    .ds-studio .dsp-projectbar>input{flex:1 1 170px;min-width:100px;max-width:340px;font-weight:650}
    .ds-studio .dsp-projectbar .dsp-save-status{font-size:11px;color:var(--gdi-text-muted);margin-right:auto;line-height:1.4}
    .ds-studio .dsp-save-status[data-dirty=true]{color:var(--gdi-warning)}
    .ds-studio .dsp-button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:8px 10px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface);color:var(--gdi-text-primary);font:600 12px system-ui,sans-serif;cursor:pointer;min-height:33px;line-height:1.3}
    .ds-studio .dsp-button.primary{background:var(--gdi-primary);color:var(--gdi-primary-ink,#fff);border-color:transparent}
    .ds-studio .dsp-button:hover{filter:brightness(.96)}.ds-studio .dsp-button:disabled{opacity:.45;cursor:default}
    .ds-studio .dsp-card{display:flex;flex-direction:column;gap:12px;background:var(--gdi-surface);border:1px solid var(--gdi-border);padding:14px}
    .ds-studio .dsp-card h3{font-size:14px;line-height:1.4;margin:0}.ds-studio .dsp-card h4{font-size:12px;line-height:1.4;margin:8px 0 2px}
    .ds-studio .dsp-row{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
    .ds-studio .dsp-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .ds-studio .dsp-field{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:11px;line-height:1.4}
    .ds-studio .dsp-check{display:flex;align-items:center;gap:7px;font-size:12px;line-height:1.5;cursor:pointer}
    .ds-studio .dsp-card input:not([type=checkbox]),.ds-studio .dsp-card select,.ds-studio .dsp-card textarea,.ds-studio .dsp-projectbar input,.ds-studio .dsp-export-tools input,.ds-studio .dsp-export-tools select{width:100%;min-width:0;padding:8px 9px;border:1px solid var(--gdi-border);border-radius:7px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font:13px system-ui,sans-serif;line-height:1.4}
    .ds-studio .dsp-card input[type=color]{height:35px;padding:3px}.ds-studio .dsp-card input[type=range]{padding:0;accent-color:var(--gdi-primary)}
    .ds-studio .dsp-card input[type=checkbox],.ds-studio .dsp-export-tools input[type=checkbox]{width:16px;height:16px;accent-color:var(--gdi-primary);flex-shrink:0}
    .ds-studio .dsp-card textarea{resize:vertical;min-height:72px}.ds-studio .dsp-card input:disabled,.ds-studio .dsp-card select:disabled{opacity:.5}
    .ds-studio .dsp-details{border:1px solid var(--gdi-border);border-radius:9px;padding:10px;background:var(--gdi-surface-secondary);display:block}
    .ds-studio .dsp-details>summary{cursor:pointer;font-size:12px;font-weight:650;line-height:1.5}.ds-studio .dsp-details[open]>summary{margin-bottom:10px}
    .ds-studio .dsp-details>div,.ds-studio .dsp-details>p,.ds-studio .dsp-details>label{margin-top:8px}
    .ds-studio .dsp-layer-list{display:grid;gap:5px;max-height:170px;overflow:auto}
    .ds-studio .dsp-layer-row{display:grid;grid-template-columns:minmax(0,1fr) 31px 31px;gap:4px;border:1px solid var(--gdi-border);border-radius:8px;padding:4px;background:var(--gdi-surface-secondary)}
    .ds-studio .dsp-layer-row[data-selected=true]{border-color:var(--gdi-primary);box-shadow:inset 3px 0 var(--gdi-primary)}
    .ds-studio .dsp-layer-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;justify-content:flex-start;background:transparent;border:0;font-size:12px}
    .ds-studio .dsp-layer-row>button:not(:first-child){padding:3px;font-size:11px;min-height:29px;min-width:0}
    .ds-studio .dsp-layer-editor{display:grid;gap:10px}.ds-studio .dsp-overlay{position:absolute;inset:0;width:100%;height:100%;box-shadow:none!important;touch-action:none;z-index:3;cursor:crosshair}
    .ds-studio .dsp-overlay:focus-visible{outline:2px solid var(--gdi-primary);outline-offset:3px}
    .ds-studio .dsp-export-tools{flex:none;background:var(--gdi-surface);border:1px solid var(--gdi-border);padding:10px 12px;border-radius:10px}
    .ds-studio .dsp-export-tools>.dsp-row{margin:10px 0}.ds-studio .dsp-export-tools .dsp-field{flex:1 1 135px}.ds-studio .dsp-export-tools label{font-size:12px!important}
    .ds-studio .ds-tabbar{grid-template-columns:repeat(3,minmax(0,1fr))!important}
    .ds-studio .dsp-layer-tools{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.ds-studio .dsp-layer-tools button{padding:7px 4px}
    .ds-studio .dsp-busy{pointer-events:none;opacity:.65}.ds-studio .dsp-spacer{height:1px;background:var(--gdi-border);margin:2px 0}
    .ds-studio [data-dsp-warning]{color:var(--gdi-warning);font-size:11px;line-height:1.5;white-space:pre-line}
    .ds-studio .dsp-selected-label{font-size:11px;color:var(--gdi-text-muted);margin-left:auto}
    @container(max-width:650px){.ds-studio .ds-workspace{flex-wrap:nowrap!important;overflow-x:hidden!important}.ds-studio .ds-canvas-column,.ds-studio .ds-inspector{width:100%!important;max-width:100%!important}.ds-studio .ds-preview{min-width:0!important;flex:none!important;height:auto!important}.ds-studio .ds-stage{flex:none!important;height:260px!important}.ds-studio .dsp-projectbar{gap:6px}.ds-studio .dsp-projectbar input{max-width:none}.ds-studio .dsp-projectbar .dsp-save-status{flex-basis:100%}}
  `;api.content.prepend(css);
  const projectName=input('text','Untitled design','Project name');projectName.maxLength=100;
  const saveStatus=node('span','Local project · not saved','dsp-save-status');saveStatus.setAttribute('role','status');
  const saveBtn=button('Save project',()=>saveProject(),true),projectsBtn=button('Projects',()=>{api.showPanel('project');refreshLibrary();});
  const projectbar=node('div',undefined,'dsp-projectbar');projectbar.append(projectName,saveStatus,saveBtn,projectsBtn);
  api.content.insertBefore(projectbar,api.toolbar);listen(projectName,'input',mark);
  const layersCard=card('Layers'),projectCard=card('Project & canvas');
  api.addPanel('layers','Layers',layersCard);api.addPanel('project','Project',projectCard);
  const toolGrid=node('div',undefined,'dsp-layer-tools');
  for(const [kind,label] of [['text','+ Text'],['rect','+ Rectangle'],['ellipse','+ Ellipse'],['line','+ Line'],['arrow','+ Arrow']])toolGrid.append(button(label,()=>add(kind)));
  const fileInput=input('file','','Add image layer');fileInput.accept='image/png,image/jpeg,image/webp';fileInput.hidden=true;
  toolGrid.append(button('+ Image',()=>fileInput.click()));layersCard.append(toolGrid,fileInput);
  layersCard.append(note('Added layers sit above the template. Choose a layer here or drag it on the canvas. Uploaded files stay local.'));
  const layerCount=node('span','','dsp-selected-label'),layerList=node('div',undefined,'dsp-layer-list');
  layersCard.append(row(node('strong','Layer stack'),layerCount),layerList);
  const editor=node('div',undefined,'dsp-layer-editor');layersCard.append(editor);
  const viewOptions=details('Grid & snapping');
  const gridToggle=input('checkbox',false,'Show grid'),snapToggle=input('checkbox',false,'Snap to grid'),gridSize=select(['10','20','40','80'],'20','Grid spacing');
  function check(label,control){const l=node('label',undefined,'dsp-check');l.append(control,document.createTextNode(label));return l;}
  viewOptions.append(row(check('Show grid',gridToggle),check('Snap to grid',snapToggle)),field('Grid spacing (pixels)',gridSize),note('Grid, selection outlines and safe guides are not exported. Images keep their ratio during corner resize; hold Alt to stretch.'));
  layersCard.append(viewOptions);
  [gridToggle,snapToggle,gridSize].forEach(e=>listen(e,'change',overlayPaint));
  function bind(container,key,label,kind='number',options={}) {
    const l=layer();if(!l)return;
    const control=kind==='select'?select(options.items,l[key],label):kind==='textarea'?node('textarea'):input(kind,l[key],label,options.min,options.max,options.step||1);
    if(kind==='textarea'){control.value=l[key];control.rows=3;control.maxLength=5000;control.setAttribute('aria-label',label);}
    if(kind==='text')control.maxLength=100;
    const wrap=kind==='checkbox'?check(label,control):field(label,control);container.append(wrap);
    control.disabled=l.locked;bindings.push([key,control]);
    listen(control,'focus',()=>api.record());
    const apply=()=>{const current=layer();if(!current||current.locked||busy)return;
      let value=kind==='checkbox'?control.checked:kind==='number'||kind==='range'?Number(control.value):control.value;
      if((kind==='number'||kind==='range')&&(control.value===''||!Number.isFinite(value)||value<(options.min??-Infinity)||value>(options.max??Infinity)))return;
      if(kind==='color'&&!/^#[a-f0-9]{6}$/i.test(value))return;
      current[key]=value;api.draw();mark();updateWarnings();
    };
    listen(control,'input',apply);listen(control,'change',()=>{apply();api.record();refreshLayerList();refreshBindings();});
    return control;
  }
  const layerWarning=node('p');layerWarning.dataset.dspWarning='';
  function updateWarnings(){const l=layer();if(!l)return;const {w,h}=api.dimensions(),messages=[];
    if(l.x<0||l.y<0||l.x+l.w>w||l.y+l.h>h)messages.push('This layer extends outside the canvas. Outside content is clipped.');
    if(l.type==='text'){const c=document.createElement('canvas').getContext('2d');c.font=`${l.italic?'italic ':''}${l.bold?'800':'400'} ${l.fontSize}px ${l.font}`;const lines=textLines(c,l.text,l.w);if(lines.length*l.fontSize*l.lineHeight>l.h)messages.push('Text exceeds this box height. Increase height or reduce font size.');}
    layerWarning.textContent=messages.join('\n');layerWarning.hidden=!messages.length;
  }
  function refreshBindings(){const l=layer();if(!l)return;for(const [key,e] of bindings){if(e.type==='checkbox')e.checked=!!l[key];else e.value=typeof l[key]==='number'?Math.round(l[key]*100)/100:l[key];e.disabled=l.locked;}updateWarnings();}
  function refreshLayerList(){layerList.replaceChildren();layerCount.textContent=state().layers.length+' / 40';
    if(!state().layers.length)layerList.append(note('No added layers. Start with Text or Image.'));
    for(const l of state().layers.slice().reverse()){
      const r=node('div',undefined,'dsp-layer-row');r.dataset.selected=String(l.id===selected);r.dataset.layerId=l.id;
      const name=button(l.name,()=>setSelected(l.id));name.classList.add('dsp-layer-name');name.title=l.type+' · '+l.name;name.setAttribute('aria-pressed',String(l.id===selected));
      const visibility=button(l.visible?'On':'Off',()=>{api.record();l.visible=!l.visible;commit();});visibility.setAttribute('aria-label',(l.visible?'Hide ':'Show ')+l.name);
      const lock=button(l.locked?'L':'U',()=>{api.record();l.locked=!l.locked;inspectorSelected='';commit();});lock.setAttribute('aria-label',(l.locked?'Unlock ':'Lock ')+l.name);lock.title=l.locked?'Unlock layer':'Lock layer';
      r.append(name,visibility,lock);layerList.append(r);
    }
  }
  function renderEditor(){bindings=[];editor.replaceChildren();const l=layer();
    if(!l){editor.append(note('Select a layer to edit. The original template remains editable through Content, Style and Background.'));return;}
    bind(editor,'name','Layer name','text');
    const actions=row(button('Duplicate',duplicate),button('Forward',()=>reorder(1)),button('Backward',()=>reorder(-1)),button('Delete',remove));
    actions.lastElementChild.disabled=l.locked;editor.append(actions);
    if(l.locked)editor.append(note('Layer locked. Use the L button in its row to unlock editing.'));
    if(l.type==='text')bind(editor,'text','Text content','textarea');
    const geometry=node('div',undefined,'dsp-grid');editor.append(geometry);
    for(const [key,label,min,max] of [['x','X',-32768,32768],['y','Y',-32768,32768],['w','Width',8,8192],['h','Height',8,8192],['rotation','Rotation (degrees)',-360,360],['opacity','Opacity (0–1)',0,1]])bind(geometry,key,label,'number',{min,max,step:key==='opacity'?.05:1});
    const alignControls=node('div',undefined,'dsp-layer-tools');
    for(const [key,label] of [['left','Left'],['center','Center'],['right','Right'],['top','Top'],['middle','Middle'],['bottom','Bottom']]){const b=button(label,()=>align(key));b.disabled=l.locked;alignControls.append(b);}editor.append(alignControls);
    if(l.type==='text'){
      const typography=details('Typography');typography.open=true;
      bind(typography,'font','Font','select',{items:FONTS});const g=node('div',undefined,'dsp-grid');typography.append(g);
      bind(g,'fontSize','Font size','number',{min:8,max:512});bind(g,'lineHeight','Line height','number',{min:.8,max:3,step:.05});
      bind(typography,'align','Text alignment','select',{items:['left','center','right']});const r=row();bind(r,'bold','Bold','checkbox');bind(r,'italic','Italic','checkbox');typography.append(r);editor.append(typography);
    }
    if(l.type==='image'){
      const photo=details('Image adjustments');photo.open=true;
      bind(photo,'fit','Fit','select',{items:[['contain','Fit entire image'],['cover','Fill / center crop']]});
      const flips=row();bind(flips,'flipX','Flip horizontal','checkbox');bind(flips,'flipY','Flip vertical','checkbox');photo.append(flips);
      const g=node('div',undefined,'dsp-grid');photo.append(g);
      for(const [key,label,min,max] of [['brightness','Brightness %',25,200],['contrast','Contrast %',0,200],['saturation','Saturation %',0,200],['blur','Blur (px)',0,20]])bind(g,key,label,'number',{min,max});
      editor.append(photo);
    }
    const style=details('Color, border & effects');style.open=l.type!=='image';const g=node('div',undefined,'dsp-grid');style.append(g);
    if(l.type!=='image'){bind(g,'color','Fill / text','color');bind(g,'stroke','Outline color','color');bind(g,'strokeWidth','Outline width','number',{min:0,max:64});if(l.type!=='text'&&!['line','arrow'].includes(l.type))bind(style,'fillEnabled','Fill shape','checkbox');}
    if(['rect','image'].includes(l.type))bind(g,'radius','Corner radius','number',{min:0,max:512});
    if(l.type!=='image')bind(g,'shadow','Shadow strength','number',{min:0,max:64});
    editor.append(style,layerWarning);updateWarnings();
  }
  function sync(){if(closed)return;if(selectedMode!==api.mode()){finishDrag(true);selected=null;selectedMode=api.mode();inspectorSelected='';}
    if(selected&&!layer())selected=null;refreshLayerList();const key=api.mode()+':'+(selected||'')+':'+!!layer()?.locked;
    if(key!==inspectorSelected){renderEditor();inspectorSelected=key;}else refreshBindings();
    canvasW.value=api.dimensions().w;canvasH.value=api.dimensions().h;baseSelect.value=state().base;bg1.value=state().background;bg2.value=state().gradient;
    overlayPaint();
  }
  // Blank canvas keeps the original templates and their settings intact.
  const canvasSection=details('Canvas size & base');canvasSection.open=true;
  const canvasW=input('number',1200,'Canvas width',64,4096),canvasH=input('number',630,'Canvas height',64,4096);
  const scaleLayers=input('checkbox',true,'Scale added layers with canvas');
  canvasSection.append(row(field('Width',canvasW),field('Height',canvasH)),check('Scale added layers with canvas',scaleLayers),button('Apply canvas size',()=>resizeCanvas(Number(canvasW.value),Number(canvasH.value))));
  const quickSize=select([['','Choose preset…'],['625x445','Blog · 625 × 445'],['1200x630','Featured / OG · 1200 × 630'],['1080x1080','Square · 1080 × 1080'],['1080x1350','Portrait · 1080 × 1350'],['1080x1920','Story · 1080 × 1920'],['1280x720','Video thumbnail · 1280 × 720'],['1000x1500','Pin · 1000 × 1500'],['800x250','Logo · 800 × 250'],['512x512','App icon · 512 × 512']],'','Canvas size preset');
  listen(quickSize,'change',()=>{if(!quickSize.value)return;try{resizeCanvas(...quickSize.value.split('x').map(Number));}catch(e){api.toast(e.message,'error');}quickSize.value='';});canvasSection.append(field('Quick sizes',quickSize));
  const baseSelect=select([['template','Original template'],['solid','Blank · solid color'],['gradient','Blank · gradient'],['transparent','Blank · transparent']],'template','Canvas base');
  const bg1=input('color','#0f172a','Blank canvas color'),bg2=input('color','#2563eb','Blank gradient end');
  canvasSection.append(field('Base artwork',baseSelect),row(field('Color A',bg1),field('Color B',bg2)),note('Blank bases hide the template without deleting it. Custom overlays work in all three modes.'));
  for(const [e,key] of [[baseSelect,'base'],[bg1,'background'],[bg2,'gradient']])listen(e,'change',()=>{api.record();state()[key]=e.value;commit();});
  projectCard.append(canvasSection);
  function resizeCanvas(w,h){if(busy)return;if(!Number.isInteger(w)||!Number.isInteger(h)||w<64||h<64||w>4096||h>4096)throw Error('Canvas dimensions must be whole numbers from 64 to 4,096.');size(w,h);api.record();
    const old=api.dimensions();if(scaleLayers.checked){const sx=w/old.w,sy=h/old.h;for(const l of state().layers){l.x=clamp(l.x*sx,-32768,32768);l.y=clamp(l.y*sy,-32768,32768);l.w=clamp(l.w*sx,8,8192);l.h=clamp(l.h*sy,8,8192);l.fontSize=clamp(l.fontSize*Math.min(sx,sy),8,512);}}
    api.resize(w,h);commit();
  }
  // Prevent the website receiving design shortcuts. Form fields retain native text editing.
  listen(api.content,'keydown',e=>{
    if(busy)return;const target=e.composedPath()[0],typing=target?.matches?.('input,select,textarea,[contenteditable=true]');
    const mod=e.ctrlKey||e.metaKey,key=e.key.toLowerCase();
    if(mod&&key==='s'){e.preventDefault();e.stopPropagation();saveProject().catch(err=>api.toast(err.message,'error'));return;}
    if(typing)return;
    let handled=true;
    try {
    if(mod&&key==='z'){e.shiftKey?api.redo():api.undo();sync();mark();}
    else if(mod&&key==='y'){api.redo();sync();mark();}
    else if(mod&&key==='d')duplicate();
    else if(e.key==='Delete'||e.key==='Backspace')remove();
    else if(e.key==='Escape'&&selected){if(drag)finishDrag(true);else setSelected(null);}
    else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&layer()&&!layer().locked){const step=e.shiftKey?10:1;mutate(l=>{l.x=clamp(l.x+(e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0),-32768,32768);l.y=clamp(l.y+(e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0),-32768,32768);});}
    else handled=false;
    } catch(err) {api.toast(err.message||String(err),'error');}
    if(handled){e.preventDefault();e.stopPropagation();}
  });
  // --------------------- Local assets and project portability ---------------------
  async function exclusive(fn) {
    if(busy)throw Error('Another studio operation is still running.');
    const token=++ioEpoch;busy=true;api.content.inert=true;api.content.setAttribute('aria-busy','true');
    try{return await fn(()=>{if(closed||token!==ioEpoch)throw Error('Studio closed; operation cancelled.');});}
    finally{if(!closed){busy=false;api.content.inert=false;api.content.removeAttribute('aria-busy');}}
  }
  const fileText=f=>f.text();
  function fileData(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(Error('Could not read this image.'));r.readAsDataURL(file);});}
  function imageData(data) {return new Promise((resolve,reject)=>{const img=new Image();const timer=setTimeout(()=>{img.onload=null;img.onerror=null;img.src='';reject(Error('Image decoding timed out.'));},15000);img.onload=()=>{clearTimeout(timer);resolve(img);};img.onerror=()=>{clearTimeout(timer);reject(Error('Image could not be decoded.'));};img.src=data;});}
  function rasterData(image) {
    const w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
    if(!w||!h||w*h>36000000)throw Error('Source image exceeds 36 megapixels or is not decoded.');
    const factor=Math.min(1,2560/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*factor));c.height=Math.max(1,Math.round(h*factor));
    const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(image,0,0,c.width,c.height);
    let data;try{data=c.toDataURL('image/png');}catch{throw Error('This photo cannot be embedded because its server blocks canvas access. Upload a local copy instead.');}finally{c.width=c.height=1;}
    if(data.length>12*1048576)throw Error('An embedded image exceeds 12 MB. Use a smaller local image.');return data;
  }
  async function addImage(file) {
    if(!file)return;if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>MAX_FILE||!file.size)throw Error('Choose a PNG, JPEG or WebP image up to 15 MB.');
    if(state().layers.length>=40)throw Error('Maximum 40 added layers per canvas.');pruneAssets();
    if(assets.size>=24)throw Error('This session holds 24 image assets including undo history. Save and reopen the project to release old history.');
    const prepared=await exclusive(async check=>{const source=await imageData(await fileData(file));check();const data=rasterData(source),image=await imageData(data);check();return {data,image};});
    if(closed)return;if([...assets.values()].reduce((n,a)=>n+a.image.naturalWidth*a.image.naturalHeight,prepared.image.naturalWidth*prepared.image.naturalHeight)>36000000)throw Error('Image assets exceed the 36-megapixel session limit. Save and reopen to release old undo images, or use smaller images.');const id=uid();assets.set(id,prepared);const {w,h}=api.dimensions(),factor=Math.min(w*.65/prepared.image.naturalWidth,h*.65/prepared.image.naturalHeight,1);
    const iw=prepared.image.naturalWidth*factor,ih=prepared.image.naturalHeight*factor;
    add('image',{asset:id,name:file.name.replace(/\.[^.]+$/,'').slice(0,80)||'Image',w:Math.max(8,iw),h:Math.max(8,ih),x:(w-iw)/2,y:(h-ih)/2});
    api.toast('Image added. Embedded assets are capped at 2,560 px on the longest side.','success');
  }
  listen(fileInput,'change',()=>{const file=fileInput.files[0];fileInput.value='';addImage(file).catch(e=>api.toast(e.message,'error'));});
  listen(api.artboard,'dragover',e=>{if(e.dataTransfer?.types?.includes('Files')){e.preventDefault();e.dataTransfer.dropEffect='copy';}});
  listen(api.artboard,'drop',e=>{if(!e.dataTransfer?.files?.length)return;e.preventDefault();e.stopPropagation();if(e.dataTransfer.files.length>1)api.toast('One image is added per drop. Add the others separately.','info');addImage(e.dataTransfer.files[0]).catch(err=>api.toast(err.message,'error'));});
  function capture(mode){return clone(states[mode]);}
  function restore(mode,data){states[mode]=data?clone(data):blank();selected=null;inspectorSelected='';}
  function collectProject() {
    api.record();
    const p={format:'seo-tools-design-studio',version:1,name:projectName.value.trim().slice(0,100)||'Untitled design',mode:api.mode(),designs:{},assets:{},output:{...api.output(),targetKB:Number(targetKB.value)||0}};
    const backgrounds=new Map();
    for(const mode of MODES){const s=api.snapshot(mode),extra=capture(mode);let background=null;
      if(s.image){let id=backgrounds.get(s.image);if(!id){id=uid();backgrounds.set(s.image,id);p.assets[id]=rasterData(s.image);}background={asset:id,meta:cleanMeta(s.meta)};}
      for(const l of extra.layers){if(!l.asset)continue;const a=assets.get(l.asset);if(!a)throw Error('An image asset is missing. Remove its layer or reload the project.');p.assets[l.asset]=a.data;}
      p.designs[mode]={values:clone(s.values),w:s.w,h:s.h,background,extra};
    }
    const json=JSON.stringify(p);if(new Blob([json]).size>MAX_PROJECT)throw Error('Project exceeds 32 MB. Remove unused images or use smaller image files.');
    validateProject(p);
    const uniqueImages=new Set();let pixels=0;for(const mode of MODES){const snap=api.snapshot(mode);if(snap.image&&!uniqueImages.has(snap.image)){uniqueImages.add(snap.image);const f=Math.min(1,2560/Math.max(snap.image.naturalWidth,snap.image.naturalHeight));pixels+=Math.round(snap.image.naturalWidth*f)*Math.round(snap.image.naturalHeight*f);}}for(const [id,a] of assets){if(Object.hasOwn(p.assets,id))pixels+=a.image.naturalWidth*a.image.naturalHeight;}if(pixels>36000000)throw Error('Embedded images exceed the 36-megapixel project limit. Remove an image or use smaller assets.');
    return p;
  }
  function cleanMeta(meta){if(!meta)return null;return {author:String(meta.author||'').slice(0,200),source:String(meta.source||'upload').slice(0,50),sourcePage:safeSource(meta.sourcePage),id:String(meta.id||'').slice(0,100)};}
  function safeSource(raw){try{const u=new URL(raw);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u.href.slice(0,2000):'';}catch{return '';}}
  const requireValue=(condition,message)=>{if(!condition)throw Error('Invalid project: '+message);};
  const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const color=x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x);
  function validateLayer(raw,ids) {
    requireValue(isObj(raw)&&TYPES.includes(raw.type),'unsupported layer type');
    const out=defaults(raw.type);out.id=raw.id;
    requireValue(typeof out.id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(out.id)&&!ids.has(out.id),'duplicate or missing layer ID');ids.add(out.id);
    const ranges={x:[-32768,32768],y:[-32768,32768],w:[8,8192],h:[8,8192],rotation:[-360,360],opacity:[0,1],fontSize:[8,512],lineHeight:[.8,3],radius:[0,512],strokeWidth:[0,64],shadow:[0,64],brightness:[25,200],contrast:[0,200],saturation:[0,200],blur:[0,20]};
    for(const [k,[min,max]] of Object.entries(ranges)){requireValue(typeof raw[k]==='number'&&Number.isFinite(raw[k])&&raw[k]>=min&&raw[k]<=max,'invalid '+k);out[k]=raw[k];}
    for(const k of ['name','text']){requireValue(typeof raw[k]==='string'&&raw[k].length<=(k==='text'?5000:100),'invalid '+k);out[k]=raw[k];}
    for(const k of ['visible','locked','bold','italic','fillEnabled','flipX','flipY']){requireValue(typeof raw[k]==='boolean','invalid '+k);out[k]=raw[k];}
    for(const k of ['color','stroke']){requireValue(color(raw[k]),'invalid color');out[k]=raw[k];}
    requireValue(FONTS.includes(raw.font)&&['left','center','right'].includes(raw.align)&&['cover','contain'].includes(raw.fit),'unsupported font, alignment or fit');
    out.font=raw.font;out.align=raw.align;out.fit=raw.fit;
    out.asset=raw.type==='image'?raw.asset:'';if(out.asset)requireValue(typeof out.asset==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(out.asset),'invalid image reference');
    if(raw.type==='image')requireValue(!!out.asset,'missing image reference');return out;
  }
  function validateProject(raw) {
    requireValue(isObj(raw)&&raw.format==='seo-tools-design-studio'&&raw.version===1,'unsupported file format');
    requireValue(typeof raw.name==='string'&&raw.name.length<=100&&MODES.includes(raw.mode)&&isObj(raw.designs)&&isObj(raw.assets),'missing project information');
    const clean={format:raw.format,version:1,name:raw.name,mode:raw.mode,designs:{},assets:Object.create(null),output:{}};
    let bytes=0;requireValue(Object.keys(raw.assets).length<=24,'maximum 24 embedded images');
    for(const [id,data] of Object.entries(raw.assets)){
      requireValue(/^[a-zA-Z0-9_-]{1,80}$/.test(id)&&!['__proto__','constructor','prototype'].includes(id),'invalid asset ID');
      requireValue(typeof data==='string'&&data.length<=12*1048576&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(data),'images must be embedded PNG, JPEG or WebP data');
      bytes+=data.length;requireValue(bytes<MAX_PROJECT,'assets exceed 32 MB');clean.assets[id]=data;
    }
    const referenced=new Set();
    for(const mode of MODES){const d=raw.designs[mode];requireValue(isObj(d),'missing '+mode+' canvas');size(d.w,d.h);requireValue(d.w>=64&&d.h>=64&&d.w<=4096&&d.h<=4096,'canvas outside 64–4096 px');
      const fs=api.fields[mode];requireValue(Array.isArray(d.values)&&d.values.length===fs.length,'template field mismatch');
      const values=d.values.map((v,i)=>{const el=fs[i];if(el.type==='checkbox'){requireValue(typeof v==='boolean','invalid checkbox');return v;}
        requireValue(typeof v==='string'&&v.length<=5000,'invalid template value');if(el.tagName==='SELECT')requireValue([...el.options].some(o=>o.value===v),'invalid template option');
        if(el.type==='color')requireValue(color(v),'invalid template color');if(el.type==='range'||el.type==='number')requireValue(v!==''&&Number.isFinite(Number(v))&&Number(v)>=Number(el.min||-Infinity)&&Number(v)<=Number(el.max||Infinity),'invalid template number');return v;});
      const e=d.extra;requireValue(isObj(e)&&['template','solid','gradient','transparent'].includes(e.base)&&color(e.background)&&color(e.gradient)&&Array.isArray(e.layers)&&e.layers.length<=40,'invalid layer collection');
      const ids=new Set(),layers=e.layers.map(l=>validateLayer(l,ids));for(const l of layers)if(l.asset)referenced.add(l.asset);
      let background=null;if(d.background){requireValue(mode==='featured'&&isObj(d.background)&&typeof d.background.asset==='string','invalid template background');background={asset:d.background.asset,meta:cleanMeta(d.background.meta)};referenced.add(background.asset);}
      clean.designs[mode]={w:d.w,h:d.h,values,background,extra:{base:e.base,background:e.background,gradient:e.gradient,layers}};
    }
    for(const id of referenced)requireValue(Object.hasOwn(clean.assets,id),'image asset not found');
    // Do not decode unused payloads from an imported document.
    for(const id of Object.keys(clean.assets))if(!referenced.has(id))delete clean.assets[id];
    const o=raw.output;requireValue(isObj(o)&&['image/png','image/jpeg','image/webp'].includes(o.format)&&[1,2,3].includes(Number(o.scale))&&Number.isFinite(Number(o.quality))&&Number(o.quality)>=50&&Number(o.quality)<=100&&typeof o.name==='string'&&o.name.length<=200,'invalid export options');
    requireValue(typeof o.targetKB==='number'&&Number.isFinite(o.targetKB)&&o.targetKB>=0&&o.targetKB<=20000,'invalid file-size target');
    clean.output={format:o.format,scale:String(o.scale),quality:Number(o.quality),name:o.name,targetKB:o.targetKB};return clean;
  }
  async function importProject(raw) {
    const p=validateProject(raw);
    if(revision!==savedRevision&&!confirm('Replace the current studio session? Save or download your current project first to keep its unsaved changes.'))return;
    await exclusive(async check=>{
      const decoded=new Map();let pixels=0;
      for(const [id,data] of Object.entries(p.assets)){const image=await imageData(data);check();pixels+=image.naturalWidth*image.naturalHeight;requireValue(image.naturalWidth<=4096&&image.naturalHeight<=4096&&pixels<=36000000,'embedded images exceed the 36-megapixel total decode limit');decoded.set(id,{data,image});}
      check();finishDrag(true);assets=decoded;selected=null;inspectorSelected='';
      const snaps={};for(const mode of MODES){const d=p.designs[mode];states[mode]=clone(d.extra);snaps[mode]={values:d.values,w:d.w,h:d.h,image:d.background?decoded.get(d.background.asset).image:null,meta:d.background?.meta||null,selected:null,plus:clone(d.extra)};}
      api.replaceAll(snaps,p.mode);api.setOutput(p.output);targetKB.value=p.output.targetKB;projectName.value=p.name;revision++;savedRevision=revision;
      saveStatus.textContent='Project loaded · local session';saveStatus.dataset.dirty='false';sync();api.toast('Project loaded. Original CRM and extension settings were not changed.','success');
    });
  }
  async function storeGet(keys) {if(!globalThis.chrome?.storage?.local)throw Error('Extension storage is unavailable. Download a project JSON file instead.');return chrome.storage.local.get(keys);}
  async function storeSet(data) {if(!globalThis.chrome?.storage?.local)throw Error('Extension storage is unavailable. Download a project JSON file instead.');return chrome.storage.local.set(data);}
  async function storeRemove(key) {return chrome.storage.local.remove(key);}
  function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;if(!api.download(a)){URL.revokeObjectURL(url);throw Error('Download could not be started.');}setTimeout(()=>URL.revokeObjectURL(url),30000);}
  const library=details('Saved projects');library.open=true;
  const projectSelect=select([['','No saved projects']],'','Saved projects'),libraryNote=note('Saved copies are private to this extension/browser profile, not encrypted.');
  library.append(projectSelect,row(button('Open saved',async()=>{const key=projectSelect.value;if(!key)return;const saved=(await storeGet(key))[key];if(!saved?.project)throw Error('Project no longer exists.');await importProject(saved.project);}),button('Delete saved',async()=>{const key=projectSelect.value;if(!key||!confirm('Delete this saved copy? The open canvas is not deleted.'))return;await storeRemove(key);await refreshLibrary();})),libraryNote);
  const projectFile=input('file','','Import project JSON');projectFile.accept='.json,application/json';projectFile.hidden=true;
  library.append(row(button('Download JSON',()=>{const p=collectProject();download(new Blob([JSON.stringify(p)],{type:'application/json'}),api.slug(p.name)+'.design.json');api.toast('Project file prepared, including embedded images.','success');}),button('Import JSON',()=>projectFile.click())),projectFile,note('Each Save creates a new copy (up to 20). Download JSON for backups or another computer. Undo history is not included.'));
  listen(projectFile,'change',async()=>{const f=projectFile.files[0];projectFile.value='';if(!f)return;try{if(f.size>MAX_PROJECT)throw Error('Project JSON must be 32 MB or smaller.');await importProject(JSON.parse(await fileText(f)));}catch(e){api.toast(e.message||'Invalid project file.','error');}});
  projectCard.append(library);
  async function saveProject(){return exclusive(async check=>{const before=await storeGet(null);check();if(Object.keys(before).filter(k=>k.startsWith(PROJECT_PREFIX)).length>=20)throw Error('20 saved projects reached. Download or delete an older copy before saving.');
    const p=collectProject(),version=revision,id=uid(),key=PROJECT_PREFIX+id;
    // Unique immutable snapshots avoid last-write-wins edits across website tabs.
    await storeSet({[key]:{id,name:p.name,savedAt:new Date().toISOString(),project:p}});check();savedRevision=version;saveStatus.textContent='Saved locally · '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});saveStatus.dataset.dirty=String(revision!==savedRevision);await refreshLibrary(key);api.toast('New project copy saved in this browser.','success');
  });}
  const brandSection=details('Brand presets');
  const brandName=input('text','','Brand preset name');brandName.placeholder='e.g. Client brand';brandName.maxLength=80;
  const brandSelect=select([['','No saved brand presets']],'','Brand presets');
  brandSection.append(brandName,button('Save current brand',async()=>{const name=brandName.value.trim();if(!name)throw Error('Enter a brand preset name.');const all=await storeGet(null);if(Object.keys(all).filter(k=>k.startsWith(BRAND_PREFIX)).length>=20)throw Error('Maximum 20 brand presets. Delete an old preset first.');const id=uid(),palette=api.palette();await storeSet({[BRAND_PREFIX+id]:{id,name,palette,savedAt:new Date().toISOString()}});await refreshLibrary();api.toast('Brand colors and name saved locally.','success');}),brandSelect,row(button('Apply brand',async()=>{const key=brandSelect.value;if(!key)return;const r=(await storeGet(key))[key];if(!r?.palette)throw Error('Brand preset unavailable.');const p=r.palette;if(![p.accent,p.base,p.ink].every(color))throw Error('Invalid brand colors.');api.record();api.applyPalette(p);state().background=p.base;state().gradient=p.accent;commit();api.toast('Brand applied to the current template and blank base. Existing layer colors are unchanged.','success');}),button('Delete brand',async()=>{const key=brandSelect.value;if(key&&confirm('Delete this brand preset?')){await storeRemove(key);await refreshLibrary();}})),note('Saves the active template’s brand name and three colors. Added layer colors remain independent.'));
  projectCard.append(brandSection);
  async function refreshLibrary(selectedKey='') {
    const token=++libraryRevision;
    try{const all=await storeGet(null);if(closed||token!==libraryRevision)return;
      const fill=(control,prefix,empty,desired)=>{const old=desired||control.value,rows=Object.entries(all).filter(([k,v])=>k.startsWith(prefix)&&v&&typeof v.name==='string').sort((a,b)=>String(b[1].savedAt).localeCompare(String(a[1].savedAt)));control.replaceChildren();const placeholder=node('option',rows.length?'Choose saved copy…':empty);placeholder.value='';control.append(placeholder);for(const [key,r] of rows){const o=node('option',r.name+(prefix===PROJECT_PREFIX?' · '+new Date(r.savedAt).toLocaleString():''));o.value=key;control.append(o);}control.value=rows.some(([k])=>k===old)?old:'';};
      fill(projectSelect,PROJECT_PREFIX,'No saved projects',selectedKey);fill(brandSelect,BRAND_PREFIX,'No saved brand presets');
    }catch(e){libraryNote.textContent=e.message;}
  }
  // ------------------------------- Export tools -------------------------------
  const exportTools=details('Export options · clipboard & size packs');exportTools.classList.add('dsp-export-tools');api.previewColumn.append(exportTools);
  const targetKB=input('number',0,'Target maximum KB',0,20000,1);
  exportTools.append(row(field('Target maximum KB · 0 = off',targetKB)),note('JPEG/WebP only. Best-effort quality reduction without changing dimensions. A smaller file is not guaranteed. PNG is lossless and ignores this target.'));
  listen(targetKB,'change',()=>{if(!Number.isFinite(Number(targetKB.value))||Number(targetKB.value)<0||Number(targetKB.value)>20000)targetKB.value='0';mark();});
  const copyBtn=button('Copy PNG',async()=>{
    if(!navigator.clipboard?.write||typeof ClipboardItem==='undefined')throw Error('Image clipboard is unavailable on this page. Export PNG instead.');
    // Supply a Blob promise while still in the trusted click handler.
    const canvas=api.canvas();size(canvas.width,canvas.height);
    await navigator.clipboard.write([new ClipboardItem({'image/png':api.toBlob(canvas,'image/png',1).then(b=>{if(!b)throw Error('PNG encoding failed.');return b;})})]);
    api.toast('PNG copied to clipboard.','success');
  });exportTools.append(row(copyBtn));
  const packKind=select([['social','Blog & social sizes'],['icons','App icon sizes']],'social','Export size pack');
  const packFit=select([['contain','Fit entire design / pad'],['cover','Fill / center crop']],'contain','Size pack fit');
  const packList=node('div',undefined,'dsp-row');let packChecks=[];
  function showPack(){packChecks=[];packList.replaceChildren();const sizes=packKind.value==='icons'?[[16,16],[32,32],[48,48],[128,128],[192,192],[512,512]]:[[625,445],[1200,630],[1080,1080],[1080,1350],[1080,1920],[1280,720]];sizes.forEach(([w,h],i)=>{const c=input('checkbox',packKind.value==='icons'||i<2,w+' × '+h);packList.append(check(w+' × '+h,c));packChecks.push({w,h,input:c});});}
  listen(packKind,'change',showPack);showPack();
  const packBtn=button('Download size pack ZIP',()=>exportPack());
  exportTools.append(row(field('Pack',packKind),field('Resize behavior',packFit)),packList,packBtn,note('Size packs resize the finished artwork; they do not reflow text. Review different aspect ratios. Fit adds transparent padding in PNG/WebP and white padding in JPEG.'));
  function syncOutput(){targetKB.disabled=api.output().format==='image/png';}
  async function encode(canvas,type,quality) {
    size(canvas.width,canvas.height);const target=type==='image/png'?0:Number(targetKB.value)*1024;
    if(!Number.isFinite(target)||target<0||target>20000*1024)throw Error('Enter a target size from 0 to 20,000 KB.');
    let blob=await api.toBlob(canvas,type,quality);if(!blob)throw Error('Canvas encoder returned no image.');
    if(blob.type!==type)throw Error('This browser cannot encode '+type+'. Choose another format.');
    if(target&&blob.size>target){
      let low=.05,high=quality,best=null,smallest=blob;
      const lowBlob=await api.toBlob(canvas,type,low);if(!lowBlob)throw Error('Image encoding failed.');if(lowBlob.size<smallest.size)smallest=lowBlob;if(lowBlob.size<=target)best=lowBlob;
      for(let i=0;i<7;i++){const q=(low+high)/2,b=await api.toBlob(canvas,type,q);if(!b)throw Error('Image encoding failed.');if(b.size<smallest.size)smallest=b;if(b.size<=target){best=b;low=q;}else high=q;}
      blob=best||smallest;
    }
    encodingMeta.set(blob,{target});
    return blob;
  }
  function resultNote(blob){const target=encodingMeta.get(blob)?.target||0;return target&&blob.size>target?'File-size target could not be reached; the smallest attempted encoding was exported.':'';}
  const crcTable=Uint32Array.from({length:256},(_,i)=>{for(let k=0;k<8;k++)i=i&1?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
  function crc(a){let c=0xffffffff;for(const b of a)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
  async function makeZip(items){let offset=0,centralSize=0;const locals=[],centrals=[],encoder=new TextEncoder();
    if(items.reduce((sum,x)=>sum+x.blob.size,0)>100*1048576)throw Error('Archive exceeds 100 MB. Export fewer sizes.');
    for(const it of items){const name=encoder.encode(it.name),data=new Uint8Array(await it.blob.arrayBuffer()),checksum=crc(data);
      const local=new Uint8Array(30+name.length),v=new DataView(local.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,33,true);v.setUint32(14,checksum,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);local.set(name,30);
      const central=new Uint8Array(46+name.length),c=new DataView(central.buffer);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,33,true);c.setUint32(16,checksum,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);central.set(name,46);locals.push(local,data);centrals.push(central);offset+=local.length+data.length;centralSize+=central.length;
    }
    const end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,items.length,true);v.setUint16(10,items.length,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true);return new Blob([...locals,...centrals,end],{type:'application/zip'});
  }
  async function exportPack(){const chosen=packChecks.filter(x=>x.input.checked);if(!chosen.length)throw Error('Select at least one export size.');
    await exclusive(async check=>{const original=api.canvas(),o=api.output(),mime=packKind.value==='icons'?'image/png':o.format,ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[mime];
      const stem=api.slug(o.name||projectName.value||'design'),items=[];let missed=0;
      for(const {w,h} of chosen){check();size(w,h);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';if(mime==='image/jpeg'){x.fillStyle='#ffffff';x.fillRect(0,0,w,h);}
        const scale=packFit.value==='cover'?Math.max(w/original.width,h/original.height):Math.min(w/original.width,h/original.height),dw=original.width*scale,dh=original.height*scale;x.drawImage(original,(w-dw)/2,(h-dh)/2,dw,dh);
        const blob=await encode(c,mime,Number(o.quality)/100);if(mime!=='image/png'&&Number(targetKB.value)&&blob.size>Number(targetKB.value)*1024)missed++;
        items.push({name:`${stem}-${w}x${h}.${ext}`,blob});c.width=c.height=1;
      }
      check();const archive=await makeZip(items);check();download(archive,stem+'-'+packKind.value+'-pack.zip');api.toast(`${items.length} images packed${missed?' · '+missed+' exceeded the requested KB target':''}.`,missed?'warning':'success');
    });
  }
  function clear(mode){states[mode]=blank();selected=null;inspectorSelected='';}
  function dispose(){closed=true;ioEpoch++;controller.abort();if(raf)cancelAnimationFrame(raf);assets.clear();if(storageListener)chrome.storage.onChanged.removeListener(storageListener);}
  if(globalThis.chrome?.storage?.onChanged){storageListener=(changes,area)=>{if(area==='local'&&Object.keys(changes).some(k=>k.startsWith(PROJECT_PREFIX)||k.startsWith(BRAND_PREFIX)))refreshLibrary();};chrome.storage.onChanged.addListener(storageListener);}
  refreshLibrary();syncOutput();
  return {drawBase,draw,capture,restore,clear,sync,overlay:overlayPaint,mark,dispose,encode,resultNote,syncOutput,size};
}

function toolImageCreator() {
  // ============================================================
  // DESIGN STUDIO PRO
  // Featured images, logos and app icons with safer rendering,
  // stock-photo search, custom uploads and non-destructive export.
  // ============================================================

  const currentDomain = window.location.hostname.replace(/^www\./, '') || 'Your Brand';

  const safeText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

  const toast = (message, type = 'info') => {
    if (GDI.showNotification) GDI.showNotification(message, type);
  };

  const slugify = (value) => {
    return safeText(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70) || 'design';
  };

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '84vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    'Design Studio Pro',
    'Create featured images, logos and app icons. Choose a canvas, customize its content, then export.',
    'var(--gdi-primary-gradient)'
  ));

  // ============================================================
  // STATE
  // ============================================================

  let currentDesignMode = 'featured';
  let currentBackgroundImage = null;
  let currentBackgroundMeta = null;
  let stockCandidates = [];
  let selectedCandidateId = null;
  let activeStockController = null;
  let stockRequestId = 0;
  let photoRevision = 0;
  let disposed = false;
  let studioPlus = null;

  const modeConfig = {
    featured: { w: 1200, h: 630, label: 'Featured Image' },
    logo: { w: 800, h: 250, label: 'Logo' },
    icon: { w: 512, h: 512, label: 'App Icon' }
  };

  // ============================================================
  // HELPERS
  // ============================================================

  function hexToRgb(hex) {
    const raw = String(hex || '#3B82F6').replace('#', '');
    const normalized = raw.length === 3
      ? raw.split('').map(ch => ch + ch).join('')
      : raw.padEnd(6, '0').slice(0, 6);

    const n = parseInt(normalized, 16);

    return {
      r: (n >> 16) & 255,
      g: (n >> 8) & 255,
      b: n & 255
    };
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));

    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function getCoverRect(img, canvasW, canvasH, focal = 'center', zoom = 1) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    if (!iw || !ih) {
      return { x: 0, y: 0, w: canvasW, h: canvasH };
    }

    const baseScale = Math.max(canvasW / iw, canvasH / ih);
    const scale = baseScale * Math.max(1, zoom);

    const w = iw * scale;
    const h = ih * scale;

    let x = (canvasW - w) / 2;
    let y = (canvasH - h) / 2;

    if (focal === 'top') y = 0;
    if (focal === 'bottom') y = canvasH - h;
    if (focal === 'left') x = 0;
    if (focal === 'right') x = canvasW - w;

    return { x, y, w, h };
  }

  function splitLines(ctx, text, maxWidth, maxLines = 4) {
    const words = safeText(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const testLine = line ? `${line} ${word}` : word;

      if (ctx.measureText(testLine).width <= maxWidth) {
        line = testLine;
        continue;
      }

      if (line) {
        lines.push(line);
        line = word;
      } else {
        let clipped = word;

        while (
          clipped.length > 1 &&
          ctx.measureText(`${clipped}…`).width > maxWidth
        ) {
          clipped = clipped.slice(0, -1);
        }

        lines.push(`${clipped}…`);
        line = '';
      }

      if (lines.length >= maxLines) break;
    }

    if (line && lines.length < maxLines) {
      lines.push(line);
    }

    if (lines.length) {
      const original = words.join(' ');
      const shown = lines.join(' ').replace(/…$/, '');

      if (
        shown.length < original.length &&
        !lines[lines.length - 1].endsWith('…')
      ) {
        let last = lines[lines.length - 1];

        while (
          last.length > 1 &&
          ctx.measureText(`${last}…`).width > maxWidth
        ) {
          last = last.slice(0, -1);
        }

        lines[lines.length - 1] = `${last}…`;
      }
    }

    return lines;
  }

  function fitText(ctx, {
    text,
    maxWidth,
    maxHeight,
    initialSize,
    minSize,
    maxLines = 4,
    fontWeight = 800,
    fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    lineHeightMultiplier = 1.08
  }) {
    let fontSize = initialSize;

    while (fontSize >= minSize) {
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;

      const lineHeight = fontSize * lineHeightMultiplier;
      const lines = splitLines(ctx, text, maxWidth, maxLines);

      if (
        !lines.some(line => line.endsWith('…')) &&
        lines.every(line => ctx.measureText(line).width <= maxWidth) &&
        lines.length * lineHeight <= maxHeight
      ) {
        return { fontSize, lineHeight, lines };
      }

      fontSize -= 2;
    }

    ctx.font = `${fontWeight} ${minSize}px ${fontFamily}`;

    return {
      fontSize: minSize,
      lineHeight: minSize * lineHeightMultiplier,
      lines: splitLines(ctx, text, maxWidth, maxLines)
    };
  }

  function fitSingleLine(ctx, text, maxWidth, initialSize, minSize, fontSpec) {
    let size = initialSize;

    while (size >= minSize) {
      ctx.font = fontSpec(size);
      if (ctx.measureText(text).width <= maxWidth) return size;
      size -= 2;
    }

    return minSize;
  }

  function loadImage(url, signal) {
    return new Promise((resolve, reject) => {
      if (!url) {
        reject(new Error('Image URL is empty'));
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';

      let settled = false;

      const cleanup = () => {
        img.onload = null;
        img.onerror = null;
        if (signal) signal.removeEventListener('abort', onAbort);
      };

      const onAbort = () => {
        if (settled) return;
        settled = true;
        cleanup();
        img.src = '';
        reject(new DOMException('Aborted', 'AbortError'));
      };

      img.onload = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(img);
      };

      img.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Could not load the image (network/CORS).'));
      };

      if (signal) {
        if (signal.aborted) {
          onAbort();
          return;
        }
        signal.addEventListener('abort', onAbort, { once: true });
      }

      img.src = url;
    });
  }

  function createRange({ label, min, max, value, step = 1, suffix = '' }) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '9px 10px',
        background: 'var(--gdi-surface-secondary)',
        border: '1px solid var(--gdi-border)',
        borderRadius: '8px'
      }
    });

    const row = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        marginBottom: '6px'
      }
    });

    const labelEl = GDI.createElement('span', {
      styles: {
        fontSize: '12px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)'
      },
      text: label
    });

    const valueEl = GDI.createElement('span', {
      styles: {
        fontSize: '12px',
        fontWeight: '900',
        color: 'var(--gdi-primary)'
      },
      text: `${value}${suffix}`
    });

    const input = document.createElement('input');
    input.type = 'range';
    input.setAttribute('aria-label',label);
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.step = String(step);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);cursor:pointer;';

    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });

    row.append(labelEl, valueEl);
    wrap.append(row, input);

    return { wrap, input, valueEl };
  }

  function styleField(field) {
    field.wrapper.style.marginBottom = '0';

    const label = field.wrapper.querySelector('label');
    if (label) label.style.fontSize = '12px';

    if (field.input) {
      field.input.style.padding = '8px 9px';
      field.input.style.fontSize = '13px';
    }

    if (field.select) {
      field.select.style.padding = '8px 9px';
      field.select.style.fontSize = '13px';
    }

    if (field.textarea) {
      field.textarea.style.padding = '8px 9px';
      field.textarea.style.fontSize = '13px';
    }
  }

  function sectionCard(title) {
    const wrap = GDI.createElement('div', {
      styles: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        padding: '13px',
        border: '1px solid var(--gdi-border)',
        borderRadius: window.DESIGN_TOKENS?.radii?.lg || '12px',
        background: 'var(--gdi-surface)',
        boxShadow: '0 1px 3px rgba(0,0,0,.03)'
      }
    });

    wrap.appendChild(GDI.createElement('div', {
      styles: {
        fontSize: '12px',
        fontWeight: '900',
        color: 'var(--gdi-text-primary)'
      },
      text: title
    }));

    return wrap;
  }

  // ============================================================
  // MODE TOOLBAR
  // ============================================================

  const modeToolbar = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      padding: '10px 14px',
      overflowX: 'auto',
      flexShrink: '0',
      borderBottom: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const modes = [
    { id: 'featured', label: 'Featured image' },
    { id: 'logo', label: 'Logo maker' },
    { id: 'icon', label: 'App icon' }
  ];

  const modeButtons = {};

  modes.forEach(mode => {
    const button = GDI.createButton(mode.label, () => {
      recordHistory(); currentDesignMode = mode.id;
      switchMode();
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });

    button.dataset.dsMode = mode.id;
    button.style.whiteSpace = 'nowrap';
    button.style.borderRadius = '999px';
    modeToolbar.appendChild(button);
    modeButtons[mode.id] = button;
  });

  content.appendChild(modeToolbar);

  // ============================================================
  // WORKSPACE
  // ============================================================

  const workspace = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      padding: '16px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      background: 'var(--gdi-surface-secondary)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const controls = GDI.createElement('div', {
    styles: {
      flex: '1 1 340px',
      minWidth: '300px',
      maxWidth: '430px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      alignSelf: 'flex-start'
    }
  });

  const previewColumn = GDI.createElement('div', {
    styles: {
      flex: '2 1 560px',
      minWidth: '340px',
      minHeight: '500px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }
  });

  const previewCard = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '420px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      padding: '12px',
      background: 'var(--gdi-surface)',
      border: '1px solid var(--gdi-border)',
      borderRadius: window.DESIGN_TOKENS?.radii?.xl || '16px',
      boxShadow: '0 4px 12px rgba(0,0,0,.04)'
    }
  });

  const previewHeader = GDI.createElement('div', {
    styles: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '8px',
      flexWrap: 'wrap'
    }
  });

  const previewLabel = GDI.createElement('div', {
    styles: {
      fontSize: '12px',
      fontWeight: '900',
      color: 'var(--gdi-text-primary)'
    },
    text: 'Live Preview'
  });

  const previewStatus = GDI.createElement('div', {
    styles: {
      fontSize: '12px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)'
    },
    text: 'Ready'
  });

  previewHeader.append(previewLabel, previewStatus);

  const canvasStage = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '360px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'auto',
      padding: '14px',
      border: '1px solid var(--gdi-border)',
      borderRadius: '10px',
      backgroundColor: 'var(--gdi-surface-tertiary)',
      backgroundImage:
        'linear-gradient(45deg,rgba(148,163,184,.12) 25%,transparent 25%),linear-gradient(-45deg,rgba(148,163,184,.12) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,rgba(148,163,184,.12) 75%),linear-gradient(-45deg,transparent 75%,rgba(148,163,184,.12) 75%)',
      backgroundSize: '20px 20px',
      backgroundPosition: '0 0,0 10px,10px -10px,-10px 0'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const designCanvas = document.createElement('canvas');
  designCanvas.width = 1200;
  designCanvas.height = 630;
  designCanvas.style.cssText =
    'display:block;width:100%;height:auto;box-shadow:0 16px 36px rgba(0,0,0,.18);';

  const artboard = document.createElement('div');
  artboard.className = 'ds-artboard';
  const guide = document.createElement('div');
  guide.className = 'ds-guide'; guide.hidden = true; guide.setAttribute('aria-hidden','true');
  artboard.append(designCanvas, guide); canvasStage.appendChild(artboard);
  previewCard.append(previewHeader, canvasStage);

  // ============================================================
  // EXPORT PANEL
  // ============================================================

  const exportBar = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
      flexWrap: 'wrap',
      padding: '10px 12px',
      background: 'var(--gdi-surface)',
      border: '1px solid var(--gdi-border)',
      borderRadius: '10px'
    }
  });

  const exportFormat = GDI.createSelect({
    label: '',
    options: [
      { value: 'image/png', label: 'PNG' },
      { value: 'image/webp', label: 'WebP' },
      { value: 'image/jpeg', label: 'JPEG' }
    ],
    defaultValue: 'image/png'
  });

  const exportScale = GDI.createSelect({
    label: '',
    options: [
      { value: '1', label: '1×' },
      { value: '2', label: '2×' },
      { value: '3', label: '3×' }
    ],
    defaultValue: '1'
  });

  exportFormat.wrapper.style.marginBottom = '0';
  exportScale.wrapper.style.marginBottom = '0';

  exportFormat.wrapper.querySelector('label').textContent = 'Format';
  exportScale.wrapper.querySelector('label').textContent = 'Scale';

  exportFormat.select.style.padding = '8px';
  exportScale.select.style.padding = '8px';
  exportFormat.select.style.fontSize = '13px';
  exportScale.select.style.fontSize = '13px';

  const exportQuality = createRange({
    label: 'Quality',
    min: 50,
    max: 100,
    value: 92,
    suffix: '%'
  });
  exportQuality.wrap.style.flex = '1 1 160px';
  exportQuality.wrap.style.padding = '7px 9px';

  const resetBtn = GDI.createButton('Reset design', () => { resetCurrentMode(); recordHistory(); }, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const downloadBtn = GDI.createButton('Export image', () => downloadDesign(), {
    variant: 'success',
    size: 'sm',
    fullWidth: false
  });

  exportBar.append(
    exportFormat.wrapper,
    exportScale.wrapper,
    exportQuality.wrap,
    downloadBtn
  );

  previewColumn.append(previewCard, exportBar);

  workspace.append(previewColumn, controls);
  content.appendChild(workspace);

  // ============================================================
  // FEATURED IMAGE CONTROLS
  // ============================================================

  const featuredForm = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  });

  const featuredTextCard = sectionCard('Content');

  const fpTitle = GDI.createTextarea({
    label: 'Article Headline',
    defaultValue: 'The Ultimate Guide to Modern SEO in 2026',
    rows: 3
  });

  const fpTag = GDI.createInputField({
    label: 'Category Badge',
    defaultValue: 'TUTORIAL'
  });

  const fpBrand = GDI.createInputField({
    label: 'Author / Brand',
    defaultValue: currentDomain
  });

  const fpMeta = GDI.createInputField({
    label: 'Meta Info',
    defaultValue: '5 Min Read'
  });

  [fpTitle, fpTag, fpBrand, fpMeta].forEach(styleField);

  const featuredMetaGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '8px'
    }
  });

  featuredMetaGrid.append(fpBrand.wrapper, fpMeta.wrapper);
  featuredTextCard.append(fpTitle.wrapper, fpTag.wrapper, featuredMetaGrid);

  // ---------- Featured appearance ----------
  const featuredStyleCard = sectionCard('Appearance');

  const featuredGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '8px'
    }
  });

  const fpTheme = GDI.createSelect({
    label: 'Theme',
    options: [
      { value: 'dark-left', label: 'Dark Left' },
      { value: 'dark-bottom', label: 'Dark Bottom' },
      { value: 'brand', label: 'Brand Gradient' },
      { value: 'glass', label: 'Glass Panel' },
      { value: 'tech-grid', label: 'Tech Grid' },
      { value: 'clean', label: 'Clean Minimal' }
    ],
    defaultValue: 'dark-left'
  });

  const fpAlign = GDI.createSelect({
    label: 'Text Align',
    options: [
      { value: 'left', label: 'Left' },
      { value: 'center', label: 'Center' }
    ],
    defaultValue: 'left'
  });

  const fpFocal = GDI.createSelect({
    label: 'Photo Focus',
    options: [
      { value: 'center', label: 'Center' },
      { value: 'top', label: 'Top' },
      { value: 'bottom', label: 'Bottom' },
      { value: 'left', label: 'Left' },
      { value: 'right', label: 'Right' }
    ],
    defaultValue: 'center'
  });

  const fpTextColor = GDI.createInputField({
    label: 'Text Color',
    type: 'color',
    defaultValue: '#FFFFFF'
  });

  const fpAccentColor = GDI.createInputField({
    label: 'Accent',
    type: 'color',
    defaultValue: '#3B82F6'
  });

  const fpBaseColor = GDI.createInputField({
    label: 'Base / Overlay',
    type: 'color',
    defaultValue: '#0F172A'
  });

  [fpTheme, fpAlign, fpFocal].forEach(styleField);
  [fpTextColor, fpAccentColor, fpBaseColor].forEach(styleField);

  [fpTextColor, fpAccentColor, fpBaseColor].forEach(field => {
    field.input.style.height = '34px';
    field.input.style.padding = '3px';
  });

  featuredGrid.append(
    fpTheme.wrapper,
    fpAlign.wrapper,
    fpFocal.wrapper,
    fpTextColor.wrapper,
    fpAccentColor.wrapper,
    fpBaseColor.wrapper
  );

  const fpOverlay = createRange({
    label: 'Overlay Strength',
    min: 0,
    max: 100,
    value: 70,
    suffix: '%'
  });

  const fpHeadlineScale = createRange({
    label: 'Headline Scale',
    min: 70,
    max: 125,
    value: 100,
    suffix: '%'
  });

  const fpPhotoZoom = createRange({
    label: 'Photo Zoom',
    min: 100,
    max: 160,
    value: 100,
    suffix: '%'
  });

  featuredStyleCard.append(
    featuredGrid,
    fpOverlay.wrap,
    fpHeadlineScale.wrap,
    fpPhotoZoom.wrap
  );

  // ---------- Stock background ----------
  const featuredBgCard = sectionCard('Background');

  const stockSearchRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '7px',
      flexWrap: 'wrap'
    }
  });

  const stockInput = document.createElement('input');
  stockInput.type = 'search';
  stockInput.placeholder = 'Search stock photos...';
  stockInput.style.cssText =
    'flex:1 1 170px;min-width:140px;padding:8px 9px;border:1px solid var(--gdi-border);border-radius:7px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font:600 13px system-ui,sans-serif;outline:none;';

  const stockSource = document.createElement('select');
  [
    ['pexels', 'Pexels'],
    ['pixabay', 'Pixabay']
  ].forEach(([value, label]) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    stockSource.appendChild(option);
  });
  stockSource.style.cssText =
    'padding:8px;border:1px solid var(--gdi-border);border-radius:7px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font:600 13px system-ui,sans-serif;';

  const stockSearchBtn = GDI.createButton('Search', () => searchStockPhotos(), {
    variant: 'primary',
    size: 'sm',
    fullWidth: false
  });

  stockSearchRow.append(stockInput, stockSource, stockSearchBtn);

  const stockStatus = GDI.createElement('div', {
    styles: {
      fontSize: '12px',
      color: 'var(--gdi-text-muted)',
      fontWeight: '600'
    },
    text: 'API keys are read from Settings → API Integrations.'
  });

  const stockResults = GDI.createElement('div', {
    styles: {
      display: 'none',
      gap: '7px',
      overflowX: 'auto',
      paddingBottom: '4px'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const localBgInput = document.createElement('input');
  localBgInput.type = 'file';
  localBgInput.accept = 'image/*';
  localBgInput.style.display = 'none';

  const bgActions = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '7px',
      flexWrap: 'wrap'
    }
  });

  const uploadBgBtn = GDI.createButton('Upload image', () => localBgInput.click(), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const clearBgBtn = GDI.createButton('Clear photo', () => {
    cancelPhotoWork();
    currentBackgroundImage = null;
    currentBackgroundMeta = null;
    selectedCandidateId = null;
    highlightSelectedCandidate();
    drawDesign();
    recordHistory();
    stockStatus.textContent = 'Photo cleared. Theme background is active.';
    stockStatus.style.color = 'var(--gdi-text-muted)';
  }, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  bgActions.append(uploadBgBtn, clearBgBtn, localBgInput);

  featuredBgCard.append(
    stockSearchRow,
    stockStatus,
    stockResults,
    bgActions
  );

  featuredForm.append(
    featuredTextCard,
    featuredStyleCard,
    featuredBgCard
  );

  // ============================================================
  // LOGO CONTROLS
  // ============================================================

  const logoForm = GDI.createElement('div', {
    styles: {
      display: 'none',
      flexDirection: 'column',
      gap: '12px'
    }
  });

  const logoContentCard = sectionCard('Logo content');

  const lmLayout = GDI.createSelect({
    label: 'Layout',
    options: [
      { value: 'horizontal-mark', label: 'Horizontal + Mark' },
      { value: 'horizontal-monogram', label: 'Horizontal + Monogram' },
      { value: 'stacked-mark', label: 'Stacked + Mark' },
      { value: 'stacked-monogram', label: 'Stacked + Monogram' },
      { value: 'wordmark', label: 'Wordmark Only' }
    ],
    defaultValue: 'horizontal-mark'
  });

  const lmMark = GDI.createInputField({
    label: 'Mark / Emoji / Initial',
    defaultValue: 'S'
  });

  const lmBrand = GDI.createInputField({
    label: 'Brand Name',
    defaultValue: 'SearchWorks'
  });

  const lmTagline = GDI.createInputField({
    label: 'Tagline',
    defaultValue: 'Digital Excellence'
  });

  const lmFont = GDI.createSelect({
    label: 'Font Style',
    options: [
      { value: 'system-ui, -apple-system, sans-serif', label: 'Modern Sans' },
      { value: 'Arial, sans-serif', label: 'Neutral Sans' },
      { value: 'Georgia, serif', label: 'Classic Serif' },
      { value: 'Impact, sans-serif', label: 'Bold Display' },
      { value: 'ui-monospace, SFMono-Regular, Menlo, monospace', label: 'Technical Mono' }
    ],
    defaultValue: 'system-ui, -apple-system, sans-serif'
  });

  [lmLayout, lmMark, lmBrand, lmTagline, lmFont].forEach(styleField);

  logoContentCard.append(
    lmLayout.wrapper,
    lmMark.wrapper,
    lmBrand.wrapper,
    lmTagline.wrapper,
    lmFont.wrapper
  );

  const logoStyleCard = sectionCard('Logo style');

  const logoColorGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: '8px'
    }
  });

  const lmTextColor = GDI.createInputField({
    label: 'Text',
    type: 'color',
    defaultValue: '#0F172A'
  });

  const lmAccentColor = GDI.createInputField({
    label: 'Accent',
    type: 'color',
    defaultValue: '#3B82F6'
  });

  const lmBgColor = GDI.createInputField({
    label: 'Background',
    type: 'color',
    defaultValue: '#FFFFFF'
  });

  [lmTextColor, lmAccentColor, lmBgColor].forEach(field => {
    styleField(field);
    field.input.style.height = '34px';
    field.input.style.padding = '3px';
  });

  logoColorGrid.append(
    lmTextColor.wrapper,
    lmAccentColor.wrapper,
    lmBgColor.wrapper
  );

  const lmTransparent = GDI.createElement('label', {
    styles: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 9px',
      border: '1px solid var(--gdi-border)',
      borderRadius: '8px',
      background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-secondary)',
      fontSize: '12px',
      fontWeight: '800',
      cursor: 'pointer'
    }
  });

  const lmTransparentInput = document.createElement('input');
  lmTransparentInput.type = 'checkbox';
  lmTransparentInput.checked = false;
  lmTransparentInput.style.accentColor = 'var(--gdi-primary)';
  lmTransparent.append(lmTransparentInput, document.createTextNode('Transparent background'));

  const lmScale = createRange({
    label: 'Logo Scale',
    min: 70,
    max: 120,
    value: 100,
    suffix: '%'
  });

  logoStyleCard.append(logoColorGrid, lmTransparent, lmScale.wrap);
  logoForm.append(logoContentCard, logoStyleCard);

  // ============================================================
  // ICON CONTROLS
  // ============================================================

  const iconForm = GDI.createElement('div', {
    styles: {
      display: 'none',
      flexDirection: 'column',
      gap: '12px'
    }
  });

  const iconContentCard = sectionCard('Icon content');

  const icStyle = GDI.createSelect({
    label: 'Visual Style',
    options: [
      { value: 'glass', label: 'Glass / iOS' },
      { value: 'soft', label: 'Soft Shadow' },
      { value: 'flat', label: 'Flat' },
      { value: 'outline', label: 'Outline' }
    ],
    defaultValue: 'glass'
  });

  const icType = GDI.createSelect({
    label: 'Content Type',
    options: [
      { value: 'emoji', label: 'Emoji' },
      { value: 'text', label: 'Initial / Text' }
    ],
    defaultValue: 'emoji'
  });

  const icContent = GDI.createInputField({
    label: 'Icon Content',
    defaultValue: '🚀'
  });

  [icStyle, icType, icContent].forEach(styleField);
  iconContentCard.append(icStyle.wrapper, icType.wrapper, icContent.wrapper);

  const iconStyleCard = sectionCard('Icon style');

  const iconColorGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: '8px'
    }
  });

  const icBgStart = GDI.createInputField({
    label: 'Gradient A',
    type: 'color',
    defaultValue: '#3B82F6'
  });

  const icBgEnd = GDI.createInputField({
    label: 'Gradient B',
    type: 'color',
    defaultValue: '#1D4ED8'
  });

  const icContentColor = GDI.createInputField({
    label: 'Text Color',
    type: 'color',
    defaultValue: '#FFFFFF'
  });

  [icBgStart, icBgEnd, icContentColor].forEach(field => {
    styleField(field);
    field.input.style.height = '34px';
    field.input.style.padding = '3px';
  });

  iconColorGrid.append(
    icBgStart.wrapper,
    icBgEnd.wrapper,
    icContentColor.wrapper
  );

  const icRadius = createRange({
    label: 'Corner Radius',
    min: 0,
    max: 50,
    value: 22,
    suffix: '%'
  });

  const icContentScale = createRange({
    label: 'Content Scale',
    min: 55,
    max: 120,
    value: 100,
    suffix: '%'
  });

  const icShadow = createRange({
    label: 'Shadow Strength',
    min: 0,
    max: 100,
    value: 55,
    suffix: '%'
  });

  iconStyleCard.append(
    iconColorGrid,
    icRadius.wrap,
    icContentScale.wrap,
    icShadow.wrap
  );

  iconForm.append(iconContentCard, iconStyleCard);

  controls.append(featuredForm, logoForm, iconForm);

  // ============================================================
  // STOCK SEARCH
  // ============================================================

  function getApiKey(source, settings) {
    const profiles = Array.isArray(settings?.customApis)
      ? settings.customApis
      : [];

    const profile = profiles.find(api => {
      const name = String(api?.name || '').toLowerCase();
      return name === source || name.includes(source);
    });

    return String(profile?.key || '').trim();
  }

  async function searchPexels(query, apiKey, signal) {
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=15&orientation=landscape`,
      {
        headers: { Authorization: apiKey },
        signal
      }
    );

    if (!response.ok) {
      throw new Error(`Pexels API ${response.status}`);
    }

    const json = await response.json();

    return (json.photos || []).map(photo => ({
      id: `pexels-${photo.id}`,
      thumb: photo.src?.medium || photo.src?.small || '',
      full: photo.src?.large2x || photo.src?.original || photo.src?.large || '',
      author: safeText(photo.photographer),
      source: 'pexels',
      sourcePage: photo.url || ''
    })).filter(item => item.full);
  }

  async function searchPixabay(query, apiKey, signal) {
    const response = await fetch(
      `https://pixabay.com/api/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(query)}&image_type=photo&orientation=horizontal&per_page=15&safesearch=true`,
      { signal }
    );

    if (!response.ok) {
      throw new Error(`Pixabay API ${response.status}`);
    }

    const json = await response.json();

    return (json.hits || []).map(photo => ({
      id: `pixabay-${photo.id}`,
      thumb: photo.webformatURL || photo.previewURL || '',
      full: photo.largeImageURL || photo.webformatURL || '',
      author: safeText(photo.user),
      source: 'pixabay',
      sourcePage: photo.pageURL || ''
    })).filter(item => item.full);
  }

  function cancelPhotoWork() {
    photoRevision++; stockRequestId++; activeStockController?.abort(); finishStockSearch();
  }

  function searchStockPhotos() {
    const query = safeText(stockInput.value);
    const source = stockSource.value;

    if (!query) {
      toast('Enter a stock-photo search term.', 'warning');
      return;
    }

    if (activeStockController) {
      activeStockController.abort();
    }

    photoRevision++;
    activeStockController = new AbortController();
    const requestId = ++stockRequestId;

    stockSearchBtn.disabled = true;
    stockSearchBtn.textContent = '⏳';
    stockStatus.textContent = `Searching ${source} for “${query}”...`;
    stockStatus.style.color = 'var(--gdi-warning)';

    chrome.storage.sync.get({ customApis: [] }, async settings => {
      if (requestId !== stockRequestId) return;

      const apiKey = getApiKey(source, settings);

      if (!apiKey) {
        finishStockSearch();
        stockStatus.textContent =
          `No ${source.charAt(0).toUpperCase() + source.slice(1)} API key found.`;
        stockStatus.style.color = 'var(--gdi-error)';
        return;
      }

      try {
        const results = source === 'pexels'
          ? await searchPexels(query, apiKey, activeStockController.signal)
          : await searchPixabay(query, apiKey, activeStockController.signal);

        if (requestId !== stockRequestId) return;

        stockCandidates = results;
        renderStockResults();

        if (!results.length) {
          stockStatus.textContent = 'No photos found. Try a broader search.';
          stockStatus.style.color = 'var(--gdi-warning)';
        } else {
          stockStatus.textContent =
            `${results.length} results found. Click one to apply.`;
          stockStatus.style.color = 'var(--gdi-success)';
        }
      } catch (error) {
        if (error?.name === 'AbortError') return;
        if (requestId !== stockRequestId) return;

        console.error('Design Studio stock search error:', error);

        stockCandidates = [];
        renderStockResults();

        stockStatus.textContent = `Search failed: ${error.message}`;
        stockStatus.style.color = 'var(--gdi-error)';
      } finally {
        if (requestId === stockRequestId) {
          finishStockSearch();
        }
      }
    });
  }

  function finishStockSearch() {
    stockSearchBtn.disabled = false;
    stockSearchBtn.textContent = 'Search';
  }

  function renderStockResults() {
    stockResults.innerHTML = '';

    if (!stockCandidates.length) {
      stockResults.style.display = 'none';
      return;
    }

    stockResults.style.display = 'flex';

    stockCandidates.forEach(candidate => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.candidateId = candidate.id;
      button.title = candidate.author
        ? `Photo by ${candidate.author}`
        : 'Apply photo';

      button.style.cssText = [
        'position:relative',
        'flex:0 0 118px',
        'height:76px',
        'padding:0',
        'border-radius:8px',
        'overflow:hidden',
        'border:2px solid transparent',
        'background:var(--gdi-surface-secondary)',
        'cursor:pointer'
      ].join(';');

      const img = document.createElement('img');
      img.src = candidate.thumb || candidate.full;
      img.alt = '';
      img.loading = 'lazy';
      img.style.cssText =
        'display:block;width:100%;height:100%;object-fit:cover;';

      const tag = document.createElement('span');
      tag.textContent = candidate.source;
      tag.style.cssText =
        'position:absolute;left:4px;bottom:4px;padding:2px 4px;border-radius:4px;background:rgba(0,0,0,.68);color:#fff;font:700 8px system-ui,sans-serif;text-transform:uppercase;';

      button.append(img, tag);

      button.addEventListener('click', async () => {
        if (activeStockController) {
          activeStockController.abort();
        }

        cancelPhotoWork();
        activeStockController = new AbortController();
        const revision = photoRevision;

        stockStatus.textContent = 'Loading full-resolution photo...';
        stockStatus.style.color = 'var(--gdi-warning)';

        try {
          const fullImage = await loadImage(
            candidate.full,
            activeStockController.signal
          );

          if (disposed || revision !== photoRevision) return;
          if (fullImage.naturalWidth * fullImage.naturalHeight > 36000000) throw new Error('Image exceeds 36 megapixels.');
          currentBackgroundImage = fullImage;
          currentBackgroundMeta = candidate;
          selectedCandidateId = candidate.id;

          highlightSelectedCandidate();
          drawDesign();

          recordHistory('featured');
          stockStatus.textContent = candidate.author
            ? `Applied photo by ${candidate.author}.`
            : 'Photo applied.';
          stockStatus.style.color = 'var(--gdi-success)';
        } catch (error) {
          if (error?.name === 'AbortError') return;

          stockStatus.textContent = error.message;
          stockStatus.style.color = 'var(--gdi-error)';
        }
      });

      stockResults.appendChild(button);
    });

    highlightSelectedCandidate();
  }

  function highlightSelectedCandidate() {
    stockResults.querySelectorAll('button[data-candidate-id]').forEach(button => {
      const selected = button.dataset.candidateId === selectedCandidateId;

      button.style.borderColor =
        selected
          ? 'var(--gdi-primary)'
          : 'transparent';

      button.style.boxShadow =
        selected
          ? '0 0 0 2px var(--gdi-primary-light)'
          : 'none';
    });
  }

  stockInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      searchStockPhotos();
    }
  });

  localBgInput.addEventListener('change', () => {
    const file = localBgInput.files?.[0];
    localBgInput.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast('Please choose a valid image file.', 'warning');
      return;
    }

    if (file.size > 15 * 1024 * 1024) { toast('Choose an image under 15 MB.', 'warning'); return; }
    cancelPhotoWork();
    const revision = photoRevision;
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        if (disposed || revision !== photoRevision) return;
        if (img.naturalWidth * img.naturalHeight > 36000000) { toast('Image exceeds 36 megapixels.', 'warning'); return; }
        currentBackgroundImage = img;
        currentBackgroundMeta = {
          id: `upload-${Date.now()}`,
          author: '',
          source: 'upload'
        };
        selectedCandidateId = null;

        highlightSelectedCandidate();
        drawDesign();

        recordHistory('featured');
        stockStatus.textContent =
          `Custom image applied · ${img.naturalWidth || img.width}×${img.naturalHeight || img.height}`;
        stockStatus.style.color = 'var(--gdi-success)';
      };

      img.onerror = () => {
        toast('Could not decode that image.', 'error');
      };

      img.src = reader.result;
    };

    reader.onerror = () => toast('Could not read that image.', 'error');
    reader.readAsDataURL(file);
  });

  // ============================================================
  // DRAW FEATURED
  // ============================================================

  function drawFeatured(ctx, w, h) {
    const theme = fpTheme.select.value;
    const align = fpAlign.select.value;
    const focal = fpFocal.select.value;
    const accent = fpAccentColor.input.value || '#3B82F6';
    const base = fpBaseColor.input.value || '#0F172A';
    const textColor = fpTextColor.input.value || '#FFFFFF';
    const overlayStrength = Number(fpOverlay.input.value) / 100;
    const headlineScale = Number(fpHeadlineScale.input.value) / 100;
    const zoom = Number(fpPhotoZoom.input.value) / 100;

    // ---------- Background ----------
    if (currentBackgroundImage) {
      const rect = getCoverRect(
        currentBackgroundImage,
        w,
        h,
        focal,
        zoom
      );

      ctx.drawImage(
        currentBackgroundImage,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
    } else {
      if (theme === 'clean') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
      } else if (theme === 'brand') {
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, base);
        gradient.addColorStop(1, accent);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, w, h);

        if (theme === 'tech-grid') {
          ctx.save();

          const step = Math.max(34, Math.round(w / 30));

          ctx.globalAlpha = 0.20;
          ctx.fillStyle = accent;

          for (let x = 0; x <= w; x += step) {
            for (let y = 0; y <= h; y += step) {
              ctx.beginPath();
              ctx.arc(x, y, Math.max(1.5, w / 600), 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const glow = ctx.createRadialGradient(
            w * 0.82,
            h * 0.16,
            0,
            w * 0.82,
            h * 0.16,
            w * 0.50
          );

          glow.addColorStop(0, accent);
          glow.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.globalAlpha = 0.16;
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          ctx.restore();
        }
      }
    }

    // ---------- Overlay ----------
    if (currentBackgroundImage || theme !== 'clean') {
      ctx.save();

      const baseRgb = hexToRgb(base);

      if (theme === 'dark-left' || theme === 'tech-grid') {
        const gradient = ctx.createLinearGradient(0, 0, w, 0);

        gradient.addColorStop(
          0,
          `rgba(${baseRgb.r},${baseRgb.g},${baseRgb.b},${Math.min(0.98, overlayStrength + 0.16)})`
        );

        gradient.addColorStop(
          0.62,
          `rgba(${baseRgb.r},${baseRgb.g},${baseRgb.b},${overlayStrength * 0.62})`
        );

        gradient.addColorStop(
          1,
          `rgba(${baseRgb.r},${baseRgb.g},${baseRgb.b},${overlayStrength * 0.10})`
        );

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      if (theme === 'dark-bottom') {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);

        gradient.addColorStop(0, `rgba(2,6,23,${overlayStrength * 0.10})`);
        gradient.addColorStop(0.44, `rgba(2,6,23,${overlayStrength * 0.32})`);
        gradient.addColorStop(1, `rgba(2,6,23,${Math.min(0.97, overlayStrength + 0.18)})`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      if (theme === 'brand') {
        const accentRgb = hexToRgb(accent);
        const gradient = ctx.createLinearGradient(0, 0, w, h);

        gradient.addColorStop(
          0,
          `rgba(${accentRgb.r},${accentRgb.g},${accentRgb.b},${Math.min(0.94, overlayStrength)})`
        );

        gradient.addColorStop(
          1,
          `rgba(${baseRgb.r},${baseRgb.g},${baseRgb.b},${Math.min(0.96, overlayStrength + 0.10)})`
        );

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      if (theme === 'glass') {
        ctx.fillStyle = `rgba(2,6,23,${0.16 + overlayStrength * 0.26})`;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.restore();
    }

    // ---------- Glass panel ----------
    const sidePad = Math.max(72, w * 0.075);
    const topPad = Math.max(62, h * 0.10);
    const contentW = w - sidePad * 2;

    if (theme === 'glass') {
      ctx.save();

      roundRectPath(
        ctx,
        sidePad,
        topPad,
        contentW,
        h - topPad * 2,
        24
      );

      ctx.fillStyle = 'rgba(2,6,23,.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    }

    const innerPad = theme === 'glass' ? 38 : 0;
    const left = sidePad + innerPad;
    const right = w - sidePad - innerPad;
    const maxTextWidth = right - left;

    const anchorX =
      align === 'center'
        ? w / 2
        : left;

    let y = topPad + innerPad;

    const tag = safeText(fpTag.input.value)
      .toUpperCase()
      .slice(0, 34);

    const title = safeText(fpTitle.textarea.value);
    const brand = safeText(fpBrand.input.value);
    const meta = safeText(fpMeta.input.value);

    const effectiveTextColor =
      theme === 'clean' && !currentBackgroundImage
        ? '#0F172A'
        : textColor;

    // Badge
    if (tag) {
      ctx.font = `800 ${Math.max(18, Math.round(w / 55))}px system-ui, sans-serif`;

      const tagWidth =
        Math.min(
          maxTextWidth,
          ctx.measureText(tag).width + 30
        );

      const tagHeight = Math.max(34, Math.round(h / 15));

      const badgeX =
        align === 'center'
          ? anchorX - tagWidth / 2
          : left;

      ctx.save();

      roundRectPath(
        ctx,
        badgeX,
        y,
        tagWidth,
        tagHeight,
        8
      );

      ctx.fillStyle = accent;
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillText(
        tag,
        badgeX + tagWidth / 2,
        y + tagHeight / 2 + 1
      );

      ctx.restore();

      y += tagHeight + Math.max(18, h * 0.035);
    }

    // Headline
    if (title) {
      const reservedBottom = Math.max(86, h * 0.17);
      const maxTitleHeight =
        h - y - reservedBottom - topPad * 0.35;

      const desiredSize =
        Math.round(
          Math.min(
            w / 14.2,
            h / 7.1
          ) * headlineScale
        );

      const fitted = fitText(ctx, {
        text: title,
        maxWidth: maxTextWidth,
        maxHeight: maxTitleHeight,
        initialSize: Math.max(54, desiredSize),
        minSize: Math.max(34, Math.round(w / 36)),
        maxLines: 4,
        fontWeight: 900
      });

      ctx.save();

      ctx.font =
        `900 ${fitted.fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;

      ctx.fillStyle = effectiveTextColor;
      ctx.textAlign = align === 'center' ? 'center' : 'left';
      ctx.textBaseline = 'top';

      if (theme !== 'clean' || currentBackgroundImage) {
        ctx.shadowColor = 'rgba(0,0,0,.40)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 4;
      }

      fitted.lines.forEach((line, index) => {
        ctx.fillText(
          line,
          anchorX,
          y + index * fitted.lineHeight,
          maxTextWidth
        );
      });

      ctx.restore();
    }

    // Footer identity
    if (brand || meta) {
      const footerY = h - Math.max(70, h * 0.11);
      const dotSize = Math.max(18, Math.round(h / 30));
      const textX = align === 'center' ? w / 2 : left;

      ctx.save();

      if (align === 'left') {
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(
          left + dotSize,
          footerY,
          dotSize,
          0,
          Math.PI * 2
        );
        ctx.fill();

        const initial =
          safeText(brand).charAt(0).toUpperCase() || '•';

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.max(14, dotSize)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(initial, left + dotSize, footerY + 1);

        const footerTextX = left + dotSize * 2 + 14;

        ctx.textAlign = 'left';
        ctx.fillStyle = effectiveTextColor;

        if (brand) {
          ctx.font = `800 ${Math.max(18, Math.round(w / 50))}px system-ui, sans-serif`;
          ctx.textBaseline = 'bottom';
          ctx.fillText(brand, footerTextX, footerY - 1);
        }

        if (meta) {
          ctx.globalAlpha = 0.72;
          ctx.font = `600 ${Math.max(13, Math.round(w / 72))}px system-ui, sans-serif`;
          ctx.textBaseline = 'top';
          ctx.fillText(meta, footerTextX, footerY + 6);
        }
      } else {
        const footer = [brand, meta].filter(Boolean).join(' · ');

        ctx.fillStyle = effectiveTextColor;
        ctx.globalAlpha = 0.80;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.max(15, Math.round(w / 66))}px system-ui, sans-serif`;
        ctx.fillText(footer, textX, footerY);
      }

      ctx.restore();
    }

    // Accent line
    ctx.save();
    ctx.fillStyle = accent;

    const lineWidth =
      align === 'center'
        ? Math.min(180, maxTextWidth * 0.25)
        : Math.min(135, maxTextWidth * 0.18);

    const lineX =
      align === 'center'
        ? w / 2 - lineWidth / 2
        : left;

    ctx.fillRect(
      lineX,
      h - Math.max(30, h * 0.045),
      lineWidth,
      5
    );

    ctx.restore();

    // Attribution
    if (
      currentBackgroundMeta?.author &&
      currentBackgroundMeta.source !== 'upload'
    ) {
      ctx.save();

      ctx.font = `500 ${Math.max(10, Math.round(w / 105))}px system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,.66)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(0,0,0,.45)';
      ctx.shadowBlur = 3;

      ctx.fillText(
        `${currentBackgroundMeta.author} · ${currentBackgroundMeta.source}`,
        w - 14,
        h - 9
      );

      ctx.restore();
    }
  }

  // ============================================================
  // DRAW LOGO
  // ============================================================

  function drawLogo(ctx, w, h) {
    const layout = lmLayout.select.value;
    const mark = safeText(lmMark.input.value).slice(0, 3);
    const brand = safeText(lmBrand.input.value) || 'Brand';
    const tagline = safeText(lmTagline.input.value);
    const fontFamily = lmFont.select.value;
    const textColor = lmTextColor.input.value || '#0F172A';
    const accent = lmAccentColor.input.value || '#3B82F6';
    const bg = lmBgColor.input.value || '#FFFFFF';
    const transparent = lmTransparentInput.checked;
    const scale = Number(lmScale.input.value) / 100;

    if (!transparent) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    const isStacked = layout.startsWith('stacked');
    const monogram = layout.includes('monogram');
    const wordmarkOnly = layout === 'wordmark';

    if (wordmarkOnly) {
      const fontSize = fitSingleLine(
        ctx,
        brand,
        w - 100,
        88 * scale,
        34,
        size => `900 ${size}px ${fontFamily}`
      );

      ctx.fillStyle = textColor;
      ctx.font = `900 ${fontSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = tagline ? 'alphabetic' : 'middle';

      const y = tagline ? 128 : h / 2;
      ctx.fillText(brand, w / 2, y);

      if (tagline) {
        const taglineSize = fitSingleLine(
          ctx,
          tagline,
          w - 180,
          24 * scale,
          14,
          size => `600 ${size}px ${fontFamily}`
        );

        ctx.globalAlpha = 0.62;
        ctx.font = `600 ${taglineSize}px ${fontFamily}`;
        ctx.textBaseline = 'top';
        ctx.fillText(tagline, w / 2, y + 20);
        ctx.globalAlpha = 1;
      }

      return;
    }

    if (isStacked) {
      let centerY = tagline ? 80 : 96;
      const markSize = Math.max(56, 78 * scale);

      if (mark) {
        if (monogram) {
          const box = markSize;

          roundRectPath(
            ctx,
            w / 2 - box / 2,
            centerY - box / 2,
            box,
            box,
            box * 0.20
          );

          ctx.fillStyle = accent;
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = `900 ${box * 0.55}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(mark, w / 2, centerY + 2);
        } else {
          ctx.font = `${markSize}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(mark, w / 2, centerY);
        }

        centerY += markSize * 0.75;
      }

      const brandSize = fitSingleLine(
        ctx,
        brand,
        w - 100,
        68 * scale,
        30,
        size => `900 ${size}px ${fontFamily}`
      );

      ctx.fillStyle = textColor;
      ctx.font = `900 ${brandSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(brand, w / 2, centerY + 14);

      if (tagline) {
        const tagSize = fitSingleLine(
          ctx,
          tagline,
          w - 160,
          22 * scale,
          13,
          size => `600 ${size}px ${fontFamily}`
        );

        ctx.globalAlpha = 0.60;
        ctx.font = `600 ${tagSize}px ${fontFamily}`;
        ctx.fillText(tagline, w / 2, centerY + 60);
        ctx.globalAlpha = 1;
      }

      return;
    }

    // Horizontal logo
    const leftPad = 54;
    const markSize = Math.max(64, 88 * scale);
    let brandStartX = leftPad;

    if (mark) {
      if (monogram) {
        roundRectPath(
          ctx,
          leftPad,
          h / 2 - markSize / 2,
          markSize,
          markSize,
          markSize * 0.20
        );

        ctx.fillStyle = accent;
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${markSize * 0.55}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          mark,
          leftPad + markSize / 2,
          h / 2 + 2
        );
      } else {
        ctx.font = `${markSize}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          mark,
          leftPad + markSize / 2,
          h / 2 + 2
        );
      }

      brandStartX += markSize + 30;
    }

    const maxBrandWidth = w - brandStartX - 48;

    const brandSize = fitSingleLine(
      ctx,
      brand,
      maxBrandWidth,
      72 * scale,
      28,
      size => `900 ${size}px ${fontFamily}`
    );

    const mainY = tagline ? h / 2 - 15 : h / 2;

    ctx.fillStyle = textColor;
    ctx.font = `900 ${brandSize}px ${fontFamily}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(brand, brandStartX, mainY);

    if (tagline) {
      const tagSize = fitSingleLine(
        ctx,
        tagline,
        maxBrandWidth,
        22 * scale,
        12,
        size => `600 ${size}px ${fontFamily}`
      );

      ctx.globalAlpha = 0.60;
      ctx.font = `600 ${tagSize}px ${fontFamily}`;
      ctx.fillText(
        tagline,
        brandStartX + 2,
        mainY + 50
      );
      ctx.globalAlpha = 1;
    }
  }

  // ============================================================
  // DRAW ICON
  // ============================================================

  function drawIcon(ctx, w, h) {
    const style = icStyle.select.value;
    const type = icType.select.value;
    const contentText = safeText(icContent.input.value).slice(0, 4);
    const startColor = icBgStart.input.value || '#3B82F6';
    const endColor = icBgEnd.input.value || '#1D4ED8';
    const contentColor = icContentColor.input.value || '#FFFFFF';
    const radius =
      (Number(icRadius.input.value) / 100) *
      Math.min(w, h) / 2;
    const contentScale =
      Number(icContentScale.input.value) / 100;
    const shadowStrength =
      Number(icShadow.input.value) / 100;

    ctx.save();

    roundRectPath(ctx, 0, 0, w, h, radius);
    ctx.clip();

    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, startColor);
    gradient.addColorStop(1, endColor);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    if (style === 'glass') {
      const shine = ctx.createLinearGradient(0, 0, 0, h * 0.70);
      shine.addColorStop(0, 'rgba(255,255,255,.34)');
      shine.addColorStop(0.44, 'rgba(255,255,255,.08)');
      shine.addColorStop(1, 'rgba(255,255,255,0)');

      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, w, h * 0.70);

      const vignette = ctx.createRadialGradient(
        w / 2,
        h * 0.30,
        0,
        w / 2,
        h / 2,
        w * 0.78
      );

      vignette.addColorStop(0, 'rgba(255,255,255,0)');
      vignette.addColorStop(1, 'rgba(0,0,0,.20)');

      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
    }

    if (style === 'outline') {
      ctx.strokeStyle = 'rgba(255,255,255,.75)';
      ctx.lineWidth = 12;
      roundRectPath(
        ctx,
        8,
        8,
        w - 16,
        h - 16,
        Math.max(0, radius - 4)
      );
      ctx.stroke();
    }

    ctx.restore();

    // Inner shadow/content
    ctx.save();

    if (style === 'soft' || style === 'glass') {
      ctx.shadowColor =
        `rgba(0,0,0,${0.18 + shadowStrength * 0.30})`;
      ctx.shadowBlur =
        10 + shadowStrength * 28;
      ctx.shadowOffsetY =
        5 + shadowStrength * 12;
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (type === 'text') {
      const maxFont = Math.round(220 * contentScale);

      const textSize = fitSingleLine(
        ctx,
        contentText || 'A',
        w * 0.72,
        maxFont,
        70,
        size => `900 ${size}px system-ui, sans-serif`
      );

      ctx.fillStyle = contentColor;
      ctx.font = `900 ${textSize}px system-ui, sans-serif`;
      ctx.fillText(contentText || 'A', w / 2, h / 2 + 10);
    } else {
      const emojiSize = Math.round(230 * contentScale);
      ctx.font =
        `${emojiSize}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
      ctx.fillText(contentText || '🚀', w / 2, h / 2 + 12);
    }

    ctx.restore();

    if (style === 'glass') {
      ctx.save();

      roundRectPath(
        ctx,
        8,
        8,
        w - 16,
        h - 16,
        Math.max(0, radius - 5)
      );

      ctx.strokeStyle = 'rgba(255,255,255,.34)';
      ctx.lineWidth = 8;
      ctx.stroke();

      ctx.restore();
    }
  }

  // ============================================================
  // MASTER DRAW
  // ============================================================

  function drawDesign(targetCanvas = designCanvas, exportScaleFactor = 1) {
    // Event listeners pass an Event object as the first argument.
    // Normalize anything that is not a real canvas back to the live preview canvas.
    if (!targetCanvas || typeof targetCanvas.getContext !== 'function') {
      targetCanvas = designCanvas;
      exportScaleFactor = 1;
    }

    const mode = modeConfig[currentDesignMode];
    const w = mode.w;
    const h = mode.h;

    studioPlus?.size(w, h, exportScaleFactor);
    targetCanvas.width = w * exportScaleFactor;
    targetCanvas.height = h * exportScaleFactor;

    const ctx = targetCanvas.getContext('2d');

    ctx.setTransform(
      exportScaleFactor,
      0,
      0,
      exportScaleFactor,
      0,
      0
    );

    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    const blankBase = studioPlus?.drawBase(ctx, w, h);
    if (!blankBase) {
      if (currentDesignMode === 'featured') drawFeatured(ctx, w, h);
      if (currentDesignMode === 'logo') drawLogo(ctx, w, h);
      if (currentDesignMode === 'icon') drawIcon(ctx, w, h);
    }
    studioPlus?.draw(ctx, w, h);

    if (targetCanvas === designCanvas) {
      previewLabel.textContent = `${mode.label} · ${w} × ${h}`;
      updateOutput();
      fitCanvas();
      studioPlus?.overlay();
    }
  }

  // ============================================================
  // EXPORT
  // ============================================================

  function canvasToBlob(canvas, type, quality) {
    return new Promise(resolve => {
      canvas.toBlob(resolve, type, quality);
    });
  }

  async function downloadDesign() {
    if (downloadBtn.disabled) return;
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Exporting…';
    try {
    const modeAtExport = currentDesignMode;
    const type = exportFormat.select.value;
    const scale =
      Math.max(
        1,
        Math.min(
          3,
          parseInt(exportScale.select.value, 10) || 1
        )
      );

    const quality =
      Math.max(
        0.50,
        Math.min(
          1,
          Number(exportQuality.input.value) / 100
        )
      );

    const exportCanvasEl = document.createElement('canvas');

    drawDesign(exportCanvasEl, scale);

    let finalCanvas = exportCanvasEl;

    if (type === 'image/jpeg') {
      const jpegCanvas = document.createElement('canvas');

      jpegCanvas.width = exportCanvasEl.width;
      jpegCanvas.height = exportCanvasEl.height;

      const jpegCtx = jpegCanvas.getContext('2d');

      jpegCtx.fillStyle = '#FFFFFF';
      jpegCtx.fillRect(
        0,
        0,
        jpegCanvas.width,
        jpegCanvas.height
      );

      jpegCtx.drawImage(exportCanvasEl, 0, 0);

      finalCanvas = jpegCanvas;
    }

    const requestedName = filenameInput.value.trim();
    const fileBase = requestedName ? slugify(requestedName) : defaultFilename();
    const blob = studioPlus ? await studioPlus.encode(finalCanvas, type, quality) : await canvasToBlob(finalCanvas, type, quality);

    if (!blob) {
      toast('Could not encode this design.', 'error');
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    const actualExtension = blob.type === 'image/webp' ? 'webp' : blob.type === 'image/jpeg' ? 'jpg' : 'png';

    link.href = url;
    link.download =
      `${fileBase}.${actualExtension}`;

    const dispatched = triggerDownloadAnchor(link);
    if (!dispatched) { URL.revokeObjectURL(url); throw new Error('Download could not be started.'); }

    setTimeout(() => URL.revokeObjectURL(url), 5000);

    if (currentDesignMode === modeAtExport) previewStatus.textContent = `Exported ${finalCanvas.width} × ${finalCanvas.height} · ${Math.round(blob.size/1024)} KB`;
    const exportWarning = studioPlus?.resultNote(blob);
    toast(exportWarning || 'Image export prepared.', exportWarning ? 'warning' : 'success');
    } catch (error) { toast('Export failed: '+error.message, 'error'); }
    finally { downloadBtn.disabled = false; downloadBtn.textContent = 'Export image'; }
  }

  // ============================================================
  // MODE SWITCHING / RESET
  // ============================================================

  function switchMode() {
    featuredForm.style.display =
      currentDesignMode === 'featured'
        ? 'flex'
        : 'none';

    logoForm.style.display =
      currentDesignMode === 'logo'
        ? 'flex'
        : 'none';

    iconForm.style.display =
      currentDesignMode === 'icon'
        ? 'flex'
        : 'none';

    Object.entries(modeButtons).forEach(([id, button]) => {
      const active = id === currentDesignMode;

      button.style.background =
        active
          ? 'var(--gdi-primary)'
          : 'var(--gdi-surface)';

      button.style.color =
        active
          ? '#FFFFFF'
          : 'var(--gdi-text-secondary)';

      button.style.borderColor =
        active
          ? 'var(--gdi-primary)'
          : 'var(--gdi-border)';
    });

    syncInspector();
    previewStatus.textContent='Live preview';
    drawDesign();
    syncHistoryButtons();
    studioPlus?.sync();
  }

  function resetCurrentMode() {
    studioPlus?.clear(currentDesignMode);
    if (currentDesignMode === 'logo') Object.assign(modeConfig.logo, {w:800,h:250});
    if (currentDesignMode === 'icon') Object.assign(modeConfig.icon, {w:512,h:512});
    if (currentDesignMode === 'featured') {
      cancelPhotoWork();
      modeConfig.featured.w=1200;modeConfig.featured.h=630;
      sizeSelect.value='1200x630';
      fpTitle.textarea.value =
        'The Ultimate Guide to Modern SEO in 2026';
      fpTag.input.value = 'TUTORIAL';
      fpBrand.input.value = currentDomain;
      fpMeta.input.value = '5 Min Read';

      fpTheme.select.value = 'dark-left';
      fpAlign.select.value = 'left';
      fpFocal.select.value = 'center';

      fpTextColor.input.value = '#FFFFFF';
      fpAccentColor.input.value = '#3B82F6';
      fpBaseColor.input.value = '#0F172A';

      fpOverlay.input.value = '70';
      fpOverlay.valueEl.textContent = '70%';

      fpHeadlineScale.input.value = '100';
      fpHeadlineScale.valueEl.textContent = '100%';

      fpPhotoZoom.input.value = '100';
      fpPhotoZoom.valueEl.textContent = '100%';

      currentBackgroundImage = null;
      currentBackgroundMeta = null;
      selectedCandidateId = null;
      highlightSelectedCandidate();
    }

    if (currentDesignMode === 'logo') {
      lmLayout.select.value = 'horizontal-mark';
      lmMark.input.value = 'S';
      lmBrand.input.value = 'SearchWorks';
      lmTagline.input.value = 'Digital Excellence';
      lmFont.select.value =
        'system-ui, -apple-system, sans-serif';

      lmTextColor.input.value = '#0F172A';
      lmAccentColor.input.value = '#3B82F6';
      lmBgColor.input.value = '#FFFFFF';

      lmTransparentInput.checked = false;

      lmScale.input.value = '100';
      lmScale.valueEl.textContent = '100%';
    }

    if (currentDesignMode === 'icon') {
      icStyle.select.value = 'glass';
      icType.select.value = 'emoji';
      icContent.input.value = '🚀';

      icBgStart.input.value = '#3B82F6';
      icBgEnd.input.value = '#1D4ED8';
      icContentColor.input.value = '#FFFFFF';

      icRadius.input.value = '22';
      icRadius.valueEl.textContent = '22%';

      icContentScale.input.value = '100';
      icContentScale.valueEl.textContent = '100%';

      icShadow.input.value = '55';
      icShadow.valueEl.textContent = '55%';
    }

    drawDesign();
    studioPlus?.sync();
    toast(`${modeConfig[currentDesignMode].label} reset.`, 'info');
  }

  // ============================================================
  // LIVE UPDATE EVENTS
  // ============================================================

  const featuredLive = [
    fpTitle.textarea,
    fpTag.input,
    fpBrand.input,
    fpMeta.input,
    fpTheme.select,
    fpAlign.select,
    fpFocal.select,
    fpTextColor.input,
    fpAccentColor.input,
    fpBaseColor.input,
    fpOverlay.input,
    fpHeadlineScale.input,
    fpPhotoZoom.input
  ];

  const logoLive = [
    lmLayout.select,
    lmMark.input,
    lmBrand.input,
    lmTagline.input,
    lmFont.select,
    lmTextColor.input,
    lmAccentColor.input,
    lmBgColor.input,
    lmTransparentInput,
    lmScale.input
  ];

  const iconLive = [
    icStyle.select,
    icType.select,
    icContent.input,
    icBgStart.input,
    icBgEnd.input,
    icContentColor.input,
    icRadius.input,
    icContentScale.input,
    icShadow.input
  ];

  [
    ...featuredLive,
    ...logoLive,
    ...iconLive
  ].forEach(element => {
    element.addEventListener('input', () => drawDesign());
    element.addEventListener('change', () => drawDesign());
  });

  exportFormat.select.addEventListener('change', () => {
    exportQuality.wrap.style.opacity =
      exportFormat.select.value === 'image/png'
        ? '0.55'
        : '1';
  });

  exportScale.select.addEventListener('change', () => {
    const mode = modeConfig[currentDesignMode];
    const scale =
      parseInt(exportScale.select.value, 10) || 1;

    previewStatus.textContent =
      `Export ${mode.w * scale}×${mode.h * scale}`;
  });

  // ==================== STUDIO WORKSPACE ====================
  const dsStyle = document.createElement('style');
  dsStyle.textContent = `
    .ds-studio {font-size:14px;color:var(--gdi-text-primary);container-type:inline-size;}
    .ds-studio .gdi-tool-intro {display:none!important}
    .ds-toolbar {display:flex!important;flex-wrap:wrap;align-items:center;gap:7px!important;padding:8px 10px!important;background:var(--gdi-surface)!important;border:1px solid var(--gdi-border);border-radius:12px;}
    .ds-toolbar button {font-size:13px!important;border-radius:8px!important;min-height:36px;}
    .ds-toolbar [data-ds-mode][aria-pressed=true] {background:var(--gdi-primary)!important;color:var(--gdi-primary-ink,#fff)!important;}
    .ds-workspace {display:grid!important;grid-template-columns:minmax(0,1fr) 340px;gap:12px!important;padding:12px 0 0!important;overflow:hidden!important;background:transparent!important;}
    .ds-workspace.ds-focus {grid-template-columns:minmax(0,1fr)}
    .ds-focus .ds-inspector {display:none!important}
    .ds-inspector {min-width:0!important;max-width:none!important;min-height:0;max-height:100%;overflow-y:auto;align-self:stretch!important;gap:10px!important;padding:0 3px 4px 0;}
    .ds-canvas-column {min-width:0!important;min-height:0!important;gap:10px!important;overflow-y:auto;}
    .ds-preview {min-height:260px!important;padding:12px!important;gap:10px!important;border-radius:14px!important;}
    .ds-stage {min-height:210px!important;display:block!important;position:relative;padding:18px!important;overflow:auto!important;border-radius:10px!important;background-color:var(--gdi-surface-tertiary)!important;background-image:radial-gradient(rgba(148,163,184,.35) 1px,transparent 1px)!important;background-size:16px 16px!important;}
    .ds-artboard {position:relative;margin:auto;isolation:isolate;line-height:0;}
    .ds-artboard canvas {border-radius:0!important;max-width:none!important;max-height:none!important;}
    .ds-guide {position:absolute;inset:8%;border:1px dashed #fff;outline:1px dashed #334155;pointer-events:none;z-index:2;}
    .ds-guide:not([hidden]):after,.ds-guide:not([hidden]):before {content:'';position:absolute;pointer-events:none;}
    .ds-guide:after {left:50%;top:0;bottom:0;border-left:1px dashed #94a3b8;}
    .ds-guide:before {top:50%;left:0;right:0;border-top:1px dashed #94a3b8;}
    .ds-card {border-radius:12px!important;gap:12px!important;padding:14px!important;}
    .ds-card>div:first-child {font-size:14px!important;display:flex;align-items:center;gap:8px;}
    .ds-card>div:first-child:before {content:'';width:4px;height:18px;background:#8b5cf6;border-radius:3px;}
    .ds-studio label,.ds-studio .gdi-ui-field label {font-size:12px!important;font-weight:650!important;}
    .ds-studio .gdi-ui-control {font-size:13px!important;}
    .ds-tabbar {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:5px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);position:sticky;top:0;z-index:2;}
    .ds-tabbar button {padding:8px 4px!important;font-size:12px!important;border:1px solid transparent!important;}
    .ds-tabbar button[aria-pressed=true]{background:var(--gdi-surface)!important;border-color:var(--gdi-border)!important;color:var(--gdi-primary)!important;}
    .ds-export {display:grid!important;grid-template-columns:minmax(100px,1fr) 95px 75px minmax(125px,1fr) auto;align-items:end!important;gap:9px!important;padding:12px!important;border-radius:12px!important;}
    .ds-export label {margin-bottom:4px!important;}
    .ds-export .gdi-ui-field {margin:0!important;}
    .ds-export button {min-height:39px;white-space:nowrap;}
    .ds-preview-tools {display:flex;align-items:center;gap:7px;flex-wrap:wrap;}
    .ds-preview-tools button {min-height:33px;font-size:12px!important;}
    .ds-preview-tools select {padding:7px;border:1px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);border-radius:7px;}
    .ds-muted {font-size:12px;color:var(--gdi-text-secondary);line-height:1.45;}
    .ds-palette {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;}
    .ds-swatch {display:flex;gap:7px;align-items:center;padding:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);border-radius:8px;cursor:pointer;font-size:12px;}
    .ds-swatch span {display:block;width:22px;height:22px;border-radius:6px;border:1px solid #94a3b8;flex-shrink:0;}
    .ds-studio button:focus-visible,.ds-studio select:focus-visible {outline:2px solid var(--gdi-primary);outline-offset:2px;}
    @container (max-width:850px) {.ds-workspace{grid-template-columns:minmax(0,1fr) 300px}.ds-export{grid-template-columns:repeat(2,minmax(0,1fr))}.ds-export button{grid-column:1/-1;}}
    @container (max-width:650px) {.ds-workspace{display:flex!important;flex-direction:column;overflow-y:auto!important;}.ds-canvas-column,.ds-inspector{flex:none!important;overflow:visible!important;max-height:none;}.ds-preview{height:330px;}.ds-toolbar button{font-size:12px!important;}.ds-tabbar{position:static;}}
  `;
  content.classList.add('ds-studio'); content.prepend(dsStyle);
  modeToolbar.classList.add('ds-toolbar');workspace.classList.add('ds-workspace');controls.classList.add('ds-inspector');previewColumn.classList.add('ds-canvas-column');previewCard.classList.add('ds-preview');canvasStage.classList.add('ds-stage');exportBar.classList.add('ds-export');
  const fieldGroups={featured:featuredLive,logo:logoLive,icon:iconLive};
  const history={featured:{past:[],future:[]},logo:{past:[],future:[]},icon:{past:[],future:[]}};
  let restoring=false, inspectorTab='content',resizeObserver;
  const spacer=document.createElement('span');spacer.style.flex='1';modeToolbar.append(spacer);
  const btn=(label,action)=>GDI.createButton(label,action,{variant:'secondary',size:'sm',fullWidth:false});
  const undoBtn=btn('Undo',()=>undoDesign());const redoBtn=btn('Redo',()=>redoDesign());
  const focusBtn=btn('Focus canvas',()=>{const active=workspace.classList.toggle('ds-focus');focusBtn.textContent=active?'Show inspector':'Focus canvas';focusBtn.setAttribute('aria-pressed',String(active));requestAnimationFrame(fitCanvas);});
  modeToolbar.append(undoBtn,redoBtn,resetBtn,focusBtn);
  const zoomSelect=document.createElement('select');zoomSelect.setAttribute('aria-label','Preview zoom');
  for(const [value,label] of [['fit','Fit canvas'],['25','25%'],['50','50%'],['75','75%'],['100','100%'],['150','150%']]){const o=document.createElement('option');o.value=value;o.textContent=label;zoomSelect.append(o);}
  zoomSelect.addEventListener('change',fitCanvas);
  const guideBtn=btn('Safe guides',()=>{guide.hidden=!guide.hidden;guideBtn.setAttribute('aria-pressed',String(!guide.hidden));});guideBtn.setAttribute('aria-pressed','false');
  const previewTools=document.createElement('div');previewTools.className='ds-preview-tools';previewTools.append(zoomSelect,guideBtn);previewHeader.append(previewTools);
  previewLabel.style.fontSize='15px';previewStatus.style.fontSize='12px';previewStatus.setAttribute('role','status');
  const filename=GDI.createInputField({label:'File name (optional)',placeholder:'Auto from design'});const filenameInput=filename.input;exportBar.prepend(filename.wrapper);styleField(filename);filenameInput.maxLength=200;filenameInput.addEventListener('input',()=>studioPlus?.mark());
  const exportSummary=document.createElement('div');exportSummary.className='ds-muted';exportSummary.style.gridColumn='1/-1';exportBar.append(exportSummary);
  const sizeField=GDI.createSelect({label:'Canvas dimensions',options:[{value:'1200x630',label:'Featured / Open Graph · 1200 × 630'},{value:'625x445',label:'Blog image · 625 × 445'},{value:'1080x1080',label:'Square post · 1080 × 1080'},{value:'1080x1350',label:'Portrait post · 1080 × 1350'},{value:'1920x1080',label:'Landscape · 1920 × 1080'}],defaultValue:'1200x630'});
  const sizeSelect=sizeField.select;styleField(sizeField);featuredTextCard.insertBefore(sizeField.wrapper,fpTitle.wrapper);
  sizeSelect.addEventListener('change',()=>{[modeConfig.featured.w,modeConfig.featured.h]=sizeSelect.value.split('x').map(Number);drawDesign();recordHistory();});
  const tabs=document.createElement('div');tabs.className='ds-tabbar';tabs.setAttribute('aria-label','Design inspector');controls.prepend(tabs);
  const groups={featured:{content:featuredTextCard,style:featuredStyleCard,background:featuredBgCard},logo:{content:logoContentCard,style:logoStyleCard},icon:{content:iconContentCard,style:iconStyleCard}};
  const tabButtons={};for(const [key,label] of [['content','Content'],['style','Style'],['background','Background']]){const button=btn(label,()=>{inspectorTab=key;syncInspector();});button.dataset.dsTab=key;tabs.append(button);tabButtons[key]=button;}
  const paletteSets=[['Ocean','#2563eb','#0f172a','#ffffff'],['Amethyst','#8b5cf6','#312e81','#ffffff'],['Forest','#10b981','#064e3b','#ffffff'],['Sunset','#f97316','#7c2d12','#ffffff'],['Editorial','#334155','#f8fafc','#0f172a'],['Rose','#db2777','#831843','#ffffff']];
  for(const [mode,card] of [['featured',featuredStyleCard],['logo',logoStyleCard],['icon',iconStyleCard]]){
    const title=document.createElement('div');title.className='ds-muted';title.textContent='Color palettes';const grid=document.createElement('div');grid.className='ds-palette';
    for(const [label,accent,base,ink] of paletteSets){const button=document.createElement('button');button.type='button';button.className='ds-swatch';const swatch=document.createElement('span');swatch.style.background=`linear-gradient(135deg,${accent} 50%,${base} 50%)`;button.append(swatch,document.createTextNode(label));button.addEventListener('click',()=>{if(mode==='featured'){fpAccentColor.input.value=accent;fpBaseColor.input.value=base;fpTextColor.input.value=ink;fpTheme.select.value=label==='Editorial'?'clean':'brand';}if(mode==='logo'){lmAccentColor.input.value=accent;lmBgColor.input.value=base;lmTextColor.input.value=ink;}if(mode==='icon'){icBgStart.input.value=accent;icBgEnd.input.value=base;icContentColor.input.value=ink;}drawDesign();recordHistory();});grid.append(button);}
    card.append(title,grid);
  }
  Object.values(groups).forEach(group=>Object.values(group).forEach(card=>card.classList.add('ds-card')));
  function syncInspector(){const group=groups[currentDesignMode];if(!group[inspectorTab])inspectorTab='content';for(const [key,button] of Object.entries(tabButtons)){button.hidden=!group[key];button.style.display=group[key]?'flex':'none';button.setAttribute('aria-pressed',String(key===inspectorTab));}tabs.style.gridTemplateColumns=`repeat(${Object.keys(group).length},minmax(0,1fr))`;for(const [key,card] of Object.entries(group))card.style.display=key===inspectorTab?'flex':'none';for(const [key,button] of Object.entries(modeButtons))button.setAttribute('aria-pressed',String(key===currentDesignMode));}
  function snapshot(mode){return {values:fieldGroups[mode].map(el=>el.type==='checkbox'?el.checked:el.value),w:modeConfig[mode].w,h:modeConfig[mode].h,image:mode==='featured'?currentBackgroundImage:null,meta:mode==='featured'?currentBackgroundMeta:null,selected:mode==='featured'?selectedCandidateId:null,plus:studioPlus?.capture(mode)||null};}
  function equalSnapshot(a,b){return a&&b&&a.w===b.w&&a.h===b.h&&a.image===b.image&&JSON.stringify(a.values)===JSON.stringify(b.values)&&JSON.stringify(a.plus)===JSON.stringify(b.plus);}
  function recordHistory(mode=currentDesignMode){if(restoring)return;const h=history[mode],snap=snapshot(mode);if(!equalSnapshot(h.past.at(-1),snap)){studioPlus?.mark();h.past.push(snap);if(h.past.length>25)h.past.shift();h.future=[];if(mode==='featured'){while(new Set(h.past.map(x=>x.image).filter(Boolean)).size>3)h.past.shift();}}syncHistoryButtons();}
  function syncHistoryButtons(){const h=history[currentDesignMode];const pending=!equalSnapshot(h.past.at(-1),snapshot(currentDesignMode));undoBtn.disabled=h.past.length<2&&!pending;redoBtn.disabled=!h.future.length||pending;}
  function restoreSnapshot(snap){restoring=true;const mode=currentDesignMode;try{fieldGroups[mode].forEach((el,i)=>{if(el.type==='checkbox')el.checked=snap.values[i];else el.value=snap.values[i];if(el.type==='range'){const value=el.parentElement?.querySelector('div span:last-child');if(value)value.textContent=el.value+'%';}});modeConfig[mode].w=snap.w;modeConfig[mode].h=snap.h;if(mode==='featured'){cancelPhotoWork();currentBackgroundImage=snap.image;currentBackgroundMeta=snap.meta;selectedCandidateId=snap.selected;{const v=`${snap.w}x${snap.h}`;if(![...sizeSelect.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=`Custom · ${snap.w} × ${snap.h}`;sizeSelect.append(o);}sizeSelect.value=v;}highlightSelectedCandidate();stockStatus.textContent=snap.image?'Background restored.':'Theme background is active.';}studioPlus?.restore(mode,snap.plus);drawDesign();studioPlus?.sync();}finally{restoring=false;syncHistoryButtons();}}
  function undoDesign(){recordHistory();const h=history[currentDesignMode];if(h.past.length<2)return;h.future.push(h.past.pop());restoreSnapshot(h.past.at(-1));studioPlus?.mark();}
  function redoDesign(){const h=history[currentDesignMode];if(!h.future.length)return;const snap=h.future.pop();h.past.push(snap);restoreSnapshot(snap);studioPlus?.mark();}
  function defaultFilename(){return currentDesignMode==='featured'?slugify(fpTitle.textarea.value):currentDesignMode==='logo'?`logo-${slugify(lmBrand.input.value)}`:`icon-${slugify(icContent.input.value||'app')}`;}
  function updateOutput(){const m=modeConfig[currentDesignMode],scale=Number(exportScale.select.value)||1,type=exportFormat.select.value;exportSummary.textContent=`Output: ${m.w*scale} × ${m.h*scale} px · ${type==='image/jpeg'?'JPEG · white background':type==='image/webp'?'WebP':'PNG · lossless'}${type==='image/png'?'':' · '+exportQuality.input.value+'% quality'}`;exportQuality.input.disabled=type==='image/png';filenameInput.placeholder=defaultFilename();studioPlus?.syncOutput();}
  function fitCanvas(){const m=modeConfig[currentDesignMode];const availableW=Math.max(1,canvasStage.clientWidth-38),availableH=Math.max(1,canvasStage.clientHeight-38);const scale=zoomSelect.value==='fit'?Math.min(availableW/m.w,availableH/m.h,1):Number(zoomSelect.value)/100;artboard.style.width=Math.max(1,Math.floor(m.w*scale))+'px';artboard.style.marginTop=Math.max(0,Math.floor((availableH-m.h*scale)/2))+'px';}
  function initializeStudio(){for(const mode of Object.keys(fieldGroups)){history[mode].past.push(snapshot(mode));fieldGroups[mode].forEach(el=>{el.addEventListener('input',()=>{syncHistoryButtons();if(!restoring)studioPlus?.mark();});el.addEventListener('change',()=>recordHistory(mode));});}for(const el of [exportFormat.select,exportScale.select,exportQuality.input]){el.addEventListener('input',updateOutput);el.addEventListener('change',()=>{updateOutput();studioPlus?.mark();});}if(typeof ResizeObserver==='function'){resizeObserver=new ResizeObserver(fitCanvas);resizeObserver.observe(canvasStage);}requestAnimationFrame(fitCanvas);syncHistoryButtons();}
  // ============================================================
  // INIT
  // ============================================================

  // Plus is local to this editor instance: no global tool or CRM state is replaced.
  studioPlus = createDesignStudioPlus({
    content,toolbar:modeToolbar,artboard,previewColumn,fields:fieldGroups,
    mode:()=>currentDesignMode,
    dimensions:(mode=currentDesignMode)=>({w:modeConfig[mode].w,h:modeConfig[mode].h}),
    resize:(w,h)=>{modeConfig[currentDesignMode].w=w;modeConfig[currentDesignMode].h=h;
      if(currentDesignMode==='featured'){
        const value=`${w}x${h}`;if(![...sizeSelect.options].some(o=>o.value===value)){const o=document.createElement('option');o.value=value;o.textContent=`Custom · ${w} × ${h}`;sizeSelect.append(o);}sizeSelect.value=value;
      }
    },
    draw:()=>drawDesign(),record:()=>recordHistory(),undo:undoDesign,redo:redoDesign,
    snapshot,historyExtras:()=>Object.values(history).flatMap(h=>[...h.past,...h.future].map(s=>s.plus)),
    addPanel:(key,label,card)=>{for(const mode of Object.keys(groups))groups[mode][key]=card;controls.append(card);const b=btn(label,()=>{inspectorTab=key;syncInspector();studioPlus?.sync();});b.dataset.dsTab=key;tabs.append(b);tabButtons[key]=b;},
    showPanel:key=>{inspectorTab=key;syncInspector();studioPlus?.sync();},
    palette:()=>currentDesignMode==='featured'?{name:fpBrand.input.value,accent:fpAccentColor.input.value,base:fpBaseColor.input.value,ink:fpTextColor.input.value}:currentDesignMode==='logo'?{name:lmBrand.input.value,accent:lmAccentColor.input.value,base:lmBgColor.input.value,ink:lmTextColor.input.value}:{name:icContent.input.value,accent:icBgStart.input.value,base:icBgEnd.input.value,ink:icContentColor.input.value},
    applyPalette:p=>{const name=String(p.name||'').slice(0,100);if(currentDesignMode==='featured'){fpBrand.input.value=name;fpAccentColor.input.value=p.accent;fpBaseColor.input.value=p.base;fpTextColor.input.value=p.ink;}else if(currentDesignMode==='logo'){lmBrand.input.value=name;lmAccentColor.input.value=p.accent;lmBgColor.input.value=p.base;lmTextColor.input.value=p.ink;}else{icContent.input.value=name;icBgStart.input.value=p.accent;icBgEnd.input.value=p.base;icContentColor.input.value=p.ink;}},
    output:()=>({format:exportFormat.select.value,scale:exportScale.select.value,quality:Number(exportQuality.input.value),name:filenameInput.value}),
    setOutput:o=>{exportFormat.select.value=o.format;exportScale.select.value=String(o.scale);exportQuality.input.value=String(o.quality);exportQuality.valueEl.textContent=o.quality+'%';filenameInput.value=o.name;updateOutput();},
    replaceAll:(snaps,mode)=>{cancelPhotoWork();for(const m of Object.keys(fieldGroups)){currentDesignMode=m;restoreSnapshot(snaps[m]);}for(const m of Object.keys(fieldGroups)){history[m].past=[snapshot(m)];history[m].future=[];}currentDesignMode=mode;switchMode();},
    canvas:()=>{const c=document.createElement('canvas');drawDesign(c,1);return c;},
    toBlob:canvasToBlob,download:triggerDownloadAnchor,slug:slugify,toast
  });
  initializeStudio();
  switchMode();

  GDI.createModal('Design Studio Pro', content, {
    width: '1420px', maxWidth: '96vw', maxHeight:'94dvh', closeOnOverlay:false,
    subtitle:'SEO Tools Pro · Media Studio',
    onClose:()=>{disposed=true;cancelPhotoWork();resizeObserver?.disconnect();studioPlus?.dispose();}
  });
}


// ============================================================================
// IMAGE RESIZER PRO
// ============================================================================
function toolImageResizer() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '📐 Image Resizer Pro',
    'Resize, fit, crop, and export images for web and social media without accidental distortion.',
    'var(--gdi-primary-gradient)'
  ));

  let sourceFile = null;
  let sourceImage = null;
  let outputBlob = null;
  let outputPreviewDataUrl = '';
  let lastEdited = 'width';
  let sourceDataUrl='', renderRevision=0;

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const {
    area: uploadArea,
    previewImg,
    previewWrap
  } = createStandardUploadZone(
    'Upload Image',
    '📐',
    'JPG, PNG, WebP and other browser-decodable images',
    (file, dataUrl) => {
      renderRevision++;
      if (!file) {
        sourceDataUrl='';compareBtn.disabled=true;compareBtn.textContent='Show original';
        sourceFile = null;
        sourceImage = null;
        outputBlob = null;
        outputPreviewDataUrl = '';
        processBtn.disabled = true;
        downloadBtn.disabled = true;
        stats.textContent = 'No image loaded';
        return;
      }

      const img = new Image();
      const loadRevision=renderRevision;
      img.onload = () => {
        if(loadRevision!==renderRevision)return;sourceDataUrl=dataUrl;compareBtn.disabled=true;compareBtn.textContent='Show original';
        sourceFile = file;
        sourceImage = img;
        widthInput.value = String(img.naturalWidth || img.width);
        heightInput.value = String(img.naturalHeight || img.height);
        processBtn.disabled = false;
        downloadBtn.disabled = true;
        outputBlob = null;
        outputPreviewDataUrl = '';

        stats.textContent =
          `Original: ${img.naturalWidth || img.width}×${img.naturalHeight || img.height} · ${formatBytes(file.size)}`;

        updateEstimate();
      };

      img.onerror = () => {
        if(loadRevision!==renderRevision)return;
        sourceFile = null;
        sourceImage = null;
        processBtn.disabled = true;
        toast('Could not decode this image.', 'error');
      };

      img.src = dataUrl;
    }
  );

  const stats = GDI.createElement('div', {
    styles: {
      fontSize: '11px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)',
      textAlign: 'center',
      marginTop: '8px'
    },
    text: 'No image loaded'
  });
  uploadArea.appendChild(stats);
  const compareBtn=GDI.createButton('Show original',()=>{const showingOriginal=compareBtn.textContent==='Show original';previewImg.src=showingOriginal?sourceDataUrl:outputPreviewDataUrl;compareBtn.textContent=showingOriginal?'Show result':'Show original';},{variant:'secondary',disabled:true});uploadArea.append(compareBtn);

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  controls.appendChild(GDI.createElement('h3', {
    styles: {
      margin: '0 0 12px',
      fontSize: '16px',
      fontWeight: '800',
      color: 'var(--gdi-text-primary)'
    },
    text: '⚙️ Resize Settings'
  }));

  const presets = [
    ['IG Square', 1080, 1080],
    ['IG Portrait', 1080, 1350],
    ['IG Story', 1080, 1920],
    ['YouTube', 1280, 720],
    ['X Post', 1200, 675],
    ['Open Graph', 1200, 630],
    ['Blog Image',625,445]
  ];

  const presetRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      flexWrap: 'wrap',
      marginBottom: '12px'
    }
  });

  presets.forEach(([label, w, h]) => {
    const btn = GDI.createButton(label, () => {
      widthInput.value = String(w);
      heightInput.value = String(h);
      lockAspect.checked = false;
      fitSelect.select.value = 'cover';
      invalidateOutput();
      updateEstimate();
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });

    btn.style.fontSize = '10px';
    presetRow.appendChild(btn);
  });

  const dimensionRow = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }
  });

  const widthWrap = createNumberField('Width (px)', 1200);
  const heightWrap = createNumberField('Height (px)', 630);
  const widthInput = widthWrap.input;
  const heightInput = heightWrap.input;
  dimensionRow.append(widthWrap.wrap, heightWrap.wrap);

  const lockWrap = GDI.createElement('label', {
    styles: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '11px',
      fontWeight: '700',
      color: 'var(--gdi-text-secondary)',
      cursor: 'pointer',
      margin: '4px 0 10px'
    }
  });
  const lockAspect = document.createElement('input');
  lockAspect.type = 'checkbox';
  lockAspect.checked = true;
  lockAspect.style.accentColor = 'var(--gdi-primary)';
  lockWrap.append(lockAspect, document.createTextNode('Maintain source aspect ratio'));

  const selectGrid = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }
  });

  const fitSelect = createSelectEl('Fit Mode', [
    ['contain', 'Contain · no crop'],
    ['cover', 'Cover · crop'],
    ['stretch', 'Stretch · exact size']
  ], 'contain');

  const formatSelect = createSelectEl('Output', [
    ['image/webp', 'WebP'],
    ['image/jpeg', 'JPEG'],
    ['image/png', 'PNG']
  ], 'image/webp');

  selectGrid.append(fitSelect.wrap, formatSelect.wrap);

  const bgColor = createColorField('Background', '#FFFFFF');

  const quality = createRange('Quality', 40, 100, 90, '%');

  const estimate = GDI.createElement('div', {
    styles: {
      fontSize: '10px',
      color: 'var(--gdi-text-muted)',
      background: 'var(--gdi-surface-secondary)',
      borderRadius: '8px',
      padding: '8px 10px'
    },
    text: 'Output dimensions: —'
  });

  const processBtn = GDI.createButton('Resize Preview', process, {
    variant: 'primary',
    disabled: true
  });

  const downloadBtn = GDI.createButton('Download Resized Image', download, {
    variant: 'success',
    disabled: true
  });

  controls.append(
    presetRow,
    dimensionRow,
    lockWrap,
    selectGrid,
    bgColor.wrap,
    quality.wrap,
    estimate,
    processBtn,
    downloadBtn
  );

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  function invalidateOutput() {
    renderRevision++;compareBtn.disabled=true;compareBtn.textContent='Show original';if(sourceDataUrl)previewImg.src=sourceDataUrl;
    outputBlob = null;
    outputPreviewDataUrl = '';
    downloadBtn.disabled = true;
  }

  widthInput.addEventListener('input', () => {
    lastEdited = 'width';
    syncAspect();
    invalidateOutput();
    updateEstimate();
  });

  heightInput.addEventListener('input', () => {
    lastEdited = 'height';
    syncAspect();
    invalidateOutput();
    updateEstimate();
  });

  lockAspect.addEventListener('change', () => {
    syncAspect();
    invalidateOutput();
    updateEstimate();
  });

  [fitSelect.select, formatSelect.select, bgColor.input, quality.input].forEach(el => {
    el.addEventListener('input', () => {
      invalidateOutput();
      updateEstimate();
    });
    el.addEventListener('change', () => {
      invalidateOutput();
      updateEstimate();
    });
  });

  function createNumberField(label, value) {
    const wrap = GDI.createElement('div');
    const lab = GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    });

    const input = document.createElement('input');
    input.type = 'number';
    input.min = '1';
    input.max = '20000';
    input.value = String(value);
    input.style.cssText =
      'width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:12px;';

    input.id=GDI.generateId('image-field'); lab.htmlFor=input.id; wrap.append(lab, input);
    return { wrap, input };
  }

  function createSelectEl(label, options, value) {
    const wrap = GDI.createElement('div');
    const lab = GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    });
    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:12px;';
    options.forEach(([v, t]) => {
      const option = document.createElement('option');
      option.value = v;
      option.textContent = t;
      select.appendChild(option);
    });
    select.value = value;
    select.id=GDI.generateId('image-field'); lab.htmlFor=select.id; wrap.append(lab, select);
    return { wrap, select };
  }

  function createColorField(label, value) {
    const wrap = GDI.createElement('div', { styles: { marginTop: '8px' } });
    const lab = GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    });
    const input = document.createElement('input');
    input.type = 'color';
    input.value = value;
    input.style.cssText =
      'width:100%;height:34px;padding:3px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface);';
    input.id=GDI.generateId('image-field'); lab.htmlFor=input.id; wrap.append(lab, input);
    return { wrap, input };
  }

  function createRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        marginTop: '8px',
        padding: '10px',
        borderRadius: '8px',
        background: 'var(--gdi-surface-secondary)'
      }
    });
    const row = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '6px'
      }
    });
    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });
    row.append(document.createTextNode(label), valueEl);

    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });

    wrap.append(row, input);
    return { wrap, input };
  }

  function syncAspect() {
    if (!lockAspect.checked || !sourceImage) return;

    const sw = sourceImage.naturalWidth || sourceImage.width;
    const sh = sourceImage.naturalHeight || sourceImage.height;
    if (!sw || !sh) return;

    const ratio = sw / sh;

    if (lastEdited === 'width') {
      const w = clampDimension(widthInput.value, sw);
      heightInput.value = String(Math.max(1, Math.round(w / ratio)));
    } else {
      const h = clampDimension(heightInput.value, sh);
      widthInput.value = String(Math.max(1, Math.round(h * ratio)));
    }
  }

  function clampDimension(value, fallback) {
    return Math.max(1, Math.min(20000, parseInt(value, 10) || fallback || 1));
  }

  function updateEstimate() {
    if (!sourceImage) {
      estimate.textContent = 'Output dimensions: —';
      return;
    }

    const w = clampDimension(widthInput.value, sourceImage.width);
    const h = clampDimension(heightInput.value, sourceImage.height);
    const megapixels = (w * h / 1e6).toFixed(2);

    estimate.textContent =
      `Output: ${w}×${h} · ${megapixels} MP · ${fitSelect.select.options[fitSelect.select.selectedIndex].text}`;
  }

  function renderToCanvas() {
    const tw = clampDimension(widthInput.value, sourceImage.width);
    const th = clampDimension(heightInput.value, sourceImage.height);
    const sw = sourceImage.naturalWidth || sourceImage.width;
    const sh = sourceImage.naturalHeight || sourceImage.height;

    const canvas = document.createElement('canvas');
    canvas.width = tw;
    canvas.height = th;

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const mime = formatSelect.select.value;
    const fit = fitSelect.select.value;

    if (mime === 'image/jpeg' || fit === 'contain') {
      ctx.fillStyle = bgColor.input.value || '#FFFFFF';
      ctx.fillRect(0, 0, tw, th);
    }

    if (fit === 'stretch') {
      ctx.drawImage(sourceImage, 0, 0, tw, th);
    } else {
      const scale = fit === 'cover'
        ? Math.max(tw / sw, th / sh)
        : Math.min(tw / sw, th / sh);

      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (tw - dw) / 2;
      const dy = (th - dh) / 2;

      ctx.drawImage(sourceImage, dx, dy, dw, dh);
    }

    return canvas;
  }

  function process() {
    if (!sourceImage || !sourceFile) return;

    const w=clampDimension(widthInput.value,sourceImage.width),h=clampDimension(heightInput.value,sourceImage.height);if(w*h>40e6){toast('Output is larger than 40 megapixels. Reduce the dimensions.','warning');return;}
    const token=++renderRevision;outputBlob=null;outputPreviewDataUrl='';downloadBtn.disabled=true;compareBtn.disabled=true;compareBtn.textContent='Show original';
    const canvas = renderToCanvas();
    const mime = formatSelect.select.value;
    const q = Number(quality.input.value) / 100;

    canvas.toBlob(blob => {
      if(token!==renderRevision)return;
      if (!blob) {
        toast('This browser could not encode the selected format.', 'error');
        return;
      }

      outputBlob = blob;

      blobToDataUrl(blob)
        .then(dataUrl => { if(token!==renderRevision)return;outputPreviewDataUrl=dataUrl;previewImg.src=dataUrl;compareBtn.disabled=false; })
        .catch(error => {
          outputPreviewDataUrl = '';
          console.error('Image Resizer preview error:', error);
          toast(`Preview failed: ${error.message}`, 'error');
        });

      downloadBtn.disabled = false;

      stats.textContent =
        `Output: ${canvas.width}×${canvas.height} · ${formatBytes(blob.size)}`;

      toast(`Resized to ${canvas.width}×${canvas.height}.`, 'success');
    }, mime, mime === 'image/png' ? undefined : q);
  }

  function download() {
    if (!outputBlob || !sourceFile) return;

    const actual=outputBlob.type||formatSelect.select.value;const ext=actual==='image/jpeg'?'jpg':actual.split('/')[1];

    const a = document.createElement('a');
    const url = URL.createObjectURL(outputBlob);
    a.href = url;
    a.download = `resized-${baseName(sourceFile.name)}.${ext}`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function formatBytes(bytes) {
    if (GDI.formatFileSize) return GDI.formatFileSize(bytes);
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Image Resizer Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// SMART CROPPER & ROTATOR PRO
// ============================================================================
function toolImageCropper() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '✂️ Smart Cropper & Rotator Pro',
    'Crop by aspect ratio, reposition the focal point, rotate, flip, and export safely.',
    'var(--gdi-primary-gradient)'
  ));

  let sourceFile = null;
  let sourceImage = null;
  let rotation = 0;
  let flipH = 1;
  let flipV = 1;
  let outputBlob = null;
  let previewUrl = '';

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const {
    area: uploadArea,
    previewImg
  } = createStandardUploadZone(
    'Upload Image',
    '✂️',
    'Crop, rotate, and flip locally in your browser',
    (file, dataUrl) => {
      if (!file) {
        sourceFile = null;
        sourceImage = null;
        processBtn.disabled = true;
        downloadBtn.disabled = true;
        return;
      }

      const img = new Image();
      img.onload = () => {
        sourceFile = file;
        sourceImage = img;
        rotation = 0;
        flipH = 1;
        flipV = 1;
        processBtn.disabled = false;
        downloadBtn.disabled = true;
        drawPreview();
      };
      img.onerror = () => toast('Could not decode this image.', 'error');
      img.src = dataUrl;
    }
  );

  const status = GDI.createElement('div', {
    styles: {
      fontSize: '10px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)',
      textAlign: 'center',
      marginTop: '8px'
    },
    text: 'No crop generated'
  });
  uploadArea.appendChild(status);

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const transformRow = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '6px',
      marginBottom: '10px'
    }
  });

  const rotateLeft = GDI.createButton('↺ -90°', () => {
    rotation = (rotation + 270) % 360;
    drawPreview();
  }, { variant: 'secondary', size: 'sm', fullWidth: false });

  const rotateRight = GDI.createButton('↻ +90°', () => {
    rotation = (rotation + 90) % 360;
    drawPreview();
  }, { variant: 'secondary', size: 'sm', fullWidth: false });

  const flipHBtn = GDI.createButton('↔ Flip', () => {
    flipH *= -1;
    drawPreview();
  }, { variant: 'secondary', size: 'sm', fullWidth: false });

  const flipVBtn = GDI.createButton('↕ Flip', () => {
    flipV *= -1;
    drawPreview();
  }, { variant: 'secondary', size: 'sm', fullWidth: false });

  transformRow.append(rotateLeft, rotateRight, flipHBtn, flipVBtn);

  const ratio = createSelect('Aspect Ratio', [
    ['original', 'Original'],
    ['1', '1:1 Square'],
    ['1.7777778', '16:9 Widescreen'],
    ['1.3333333', '4:3 Standard'],
    ['0.8', '4:5 Portrait'],
    ['0.5625', '9:16 Story'],
    ['1.9047619', '1.91:1 Open Graph']
  ], '1.7777778');

  const focalX = createRange('Horizontal Focal Point', 0, 100, 50, '%');
  const focalY = createRange('Vertical Focal Point', 0, 100, 50, '%');

  const format = createSelect('Output Format', [
    ['image/webp', 'WebP'],
    ['image/jpeg', 'JPEG'],
    ['image/png', 'PNG']
  ], 'image/webp');

  const quality = createRange('Quality', 40, 100, 92, '%');

  const processBtn = GDI.createButton('Apply Crop', () => {
    if (!sourceImage) return;
    createResult(true);
  }, { variant: 'primary', disabled: true });

  const downloadBtn = GDI.createButton('Download Cropped Image', download, {
    variant: 'success',
    disabled: true
  });

  controls.append(
    transformRow,
    ratio.wrap,
    focalX.wrap,
    focalY.wrap,
    format.wrap,
    quality.wrap,
    processBtn,
    downloadBtn
  );

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  [
    ratio.select,
    focalX.input,
    focalY.input,
    format.select,
    quality.input
  ].forEach(el => {
    el.addEventListener('input', drawPreview);
    el.addEventListener('change', drawPreview);
  });

  function createSelect(label, options, value) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '9px' } });
    wrap.appendChild(GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    }));

    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    options.forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = t;
      select.appendChild(o);
    });
    select.value = value;
    wrap.appendChild(select);
    return { wrap, select };
  }

  function createRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '10px',
        marginBottom: '9px',
        background: 'var(--gdi-surface-secondary)',
        borderRadius: '8px'
      }
    });
    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '6px'
      }
    });
    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });
    head.append(document.createTextNode(label), valueEl);

    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });

    wrap.append(head, input);
    return { wrap, input };
  }

  function makeTransformedCanvas() {
    const iw = sourceImage.naturalWidth || sourceImage.width;
    const ih = sourceImage.naturalHeight || sourceImage.height;
    const swap = rotation === 90 || rotation === 270;

    const tw = swap ? ih : iw;
    const th = swap ? iw : ih;

    const canvas = document.createElement('canvas');
    canvas.width = tw;
    canvas.height = th;

    const ctx = canvas.getContext('2d');
    ctx.translate(tw / 2, th / 2);
    ctx.rotate(rotation * Math.PI / 180);
    ctx.scale(flipH, flipV);
    ctx.drawImage(sourceImage, -iw / 2, -ih / 2);

    return canvas;
  }

  function cropCanvas() {
    const transformed = makeTransformedCanvas();
    const sw = transformed.width;
    const sh = transformed.height;

    let targetRatio = sw / sh;
    if (ratio.select.value !== 'original') {
      targetRatio = Number(ratio.select.value);
    }

    let cw = sw;
    let ch = sh;

    if (sw / sh > targetRatio) {
      cw = sh * targetRatio;
    } else {
      ch = sw / targetRatio;
    }

    cw = Math.max(1, Math.round(cw));
    ch = Math.max(1, Math.round(ch));

    const maxX = sw - cw;
    const maxY = sh - ch;

    const sx = Math.max(
      0,
      Math.min(maxX, maxX * (Number(focalX.input.value) / 100))
    );

    const sy = Math.max(
      0,
      Math.min(maxY, maxY * (Number(focalY.input.value) / 100))
    );

    const out = document.createElement('canvas');
    out.width = cw;
    out.height = ch;

    out.getContext('2d').drawImage(
      transformed,
      sx, sy, cw, ch,
      0, 0, cw, ch
    );

    return out;
  }

  function drawPreview() {
    if (!sourceImage) return;
    outputBlob = null;
    downloadBtn.disabled = true;
    createResult(false);
  }

  function createResult(commit) {
    const canvas = cropCanvas();
    const mime = format.select.value;
    const q = Number(quality.input.value) / 100;

    canvas.toBlob(blob => {
      if (!blob) return;

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = '';
      }

      setPreviewFromBlob(previewImg, blob).catch(error => {
        console.error('Cropper preview error:', error);
        toast(`Preview failed: ${error.message}`, 'error');
      });

      status.textContent = `Preview: ${canvas.width}×${canvas.height}`;

      if (commit) {
        outputBlob = blob;
        downloadBtn.disabled = false;
        toast('Crop applied.', 'success');
      }
    }, mime, mime === 'image/png' ? undefined : q);
  }

  function download() {
    if (!outputBlob || !sourceFile) return;

    const ext = format.select.value === 'image/jpeg'
      ? 'jpg'
      : format.select.value.split('/')[1];

    const url = URL.createObjectURL(outputBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cropped-${baseName(sourceFile.name)}.${ext}`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Smart Cropper & Rotator Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// IMAGE FILTERS PRO
// ============================================================================
function toolImageFilters() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '🪄 Image Filters Pro',
    'Apply non-destructive color adjustments with presets, live preview, and safe export.',
    'var(--gdi-primary-gradient)'
  ));

  let sourceFile = null;
  let outputBlob = null;
  let showOriginal=false;

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const { area: uploadArea, previewImg } = createStandardUploadZone(
    'Upload Image',
    '🪄',
    'All adjustments stay local in your browser',
    (file) => {
      sourceFile = file || null;
      outputBlob = null;
      downloadBtn.disabled = !file;compareBtn.disabled=!file;showOriginal=false;compareBtn.textContent='Show original';
      if (file) {
        applyPreview();
      } else {
        previewImg.style.filter = 'none';
      }
    }
  );

  const compareBtn=GDI.createButton('Show original',()=>{showOriginal=!showOriginal;compareBtn.textContent=showOriginal?'Show adjustments':'Show original';applyPreview();},{variant:'secondary',disabled:true});uploadArea.append(compareBtn);
  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const presets = {
    Reset: [100, 100, 100, 0, 0, 0, 0],
    Vibrant: [104, 112, 145, 0, 0, 0, 0],
    Noir: [100, 125, 100, 100, 0, 0, 0],
    Vintage: [96, 108, 82, 0, 48, -12, 0],
    Moody: [84, 128, 80, 0, 12, -8, 0],
    Warm: [103, 106, 112, 0, 18, -16, 0],
    Cool: [101, 105, 108, 0, 0, 20, 0],
    Soft: [108, 88, 92, 0, 0, 0, 1]
  };

  const presetRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      flexWrap: 'wrap',
      marginBottom: '10px'
    }
  });

  const configs = [
    ['Brightness', 0, 200, 100, '%'],
    ['Contrast', 0, 200, 100, '%'],
    ['Saturation', 0, 200, 100, '%'],
    ['Grayscale', 0, 100, 0, '%'],
    ['Sepia', 0, 100, 0, '%'],
    ['Hue Rotate', -180, 180, 0, '°'],
    ['Blur', 0, 20, 0, 'px']
  ];

  const ranges = configs.map(args => makeRange(...args));

  Object.entries(presets).forEach(([name, values]) => {
    const btn = GDI.createButton(name, () => {
      ranges.forEach((range, i) => {
        range.input.value = String(values[i]);
        range.valueEl.textContent = `${values[i]}${configs[i][4]}`;
      });
      applyPreview();
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });
    btn.style.fontSize = '10px';
    presetRow.appendChild(btn);
  });

  const exportGrid = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }
  });

  const format = makeSelect('Format', [
    ['image/webp', 'WebP'],
    ['image/jpeg', 'JPEG'],
    ['image/png', 'PNG']
  ], 'image/webp');

  const quality = makeRange('Quality', 40, 100, 92, '%');
  quality.wrap.style.marginBottom = '0';

  exportGrid.append(format.wrap, quality.wrap);

  const downloadBtn = GDI.createButton('Apply & Download', exportImage, {
    variant: 'success',
    disabled: true
  });

  controls.append(presetRow);
  ranges.forEach(range => controls.appendChild(range.wrap));
  controls.append(exportGrid, downloadBtn);

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  ranges.forEach(range => {
    range.input.addEventListener('input', applyPreview);
  });

  function makeRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '9px 10px',
        background: 'var(--gdi-surface-secondary)',
        borderRadius: '8px',
        marginBottom: '7px'
      }
    });

    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      }
    });

    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });

    head.append(document.createTextNode(label), valueEl);

    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });

    wrap.append(head, input);
    return { wrap, input, valueEl };
  }

  function makeSelect(label, options, value) {
    const wrap = GDI.createElement('div');
    wrap.appendChild(GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    }));

    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';

    options.forEach(([v, t]) => {
      const option = document.createElement('option');
      option.value = v;
      option.textContent = t;
      select.appendChild(option);
    });
    select.value = value;
    wrap.appendChild(select);

    return { wrap, select };
  }

  function getFilter() {
    return [
      `brightness(${ranges[0].input.value}%)`,
      `contrast(${ranges[1].input.value}%)`,
      `saturate(${ranges[2].input.value}%)`,
      `grayscale(${ranges[3].input.value}%)`,
      `sepia(${ranges[4].input.value}%)`,
      `hue-rotate(${ranges[5].input.value}deg)`,
      `blur(${ranges[6].input.value}px)`
    ].join(' ');
  }

  function applyPreview() {
    if (!sourceFile) return;
    previewImg.style.filter = showOriginal?'none':getFilter();
  }

  function exportImage() {
    if (!sourceFile || !previewImg.src) return;

    const file=sourceFile, selectedFilter=getFilter(), mime=format.select.value, q=Number(quality.input.value)/100;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;

      const ctx = canvas.getContext('2d');


      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.filter = selectedFilter;
      ctx.drawImage(img, 0, 0);

      canvas.toBlob(blob => {
        if (!blob) {
          toast('Could not encode filtered image.', 'error');
          return;
        }

        outputBlob = blob;
        const ext = mime === 'image/jpeg' ? 'jpg' : mime.split('/')[1];
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `filtered-${baseName(file.name)}.${ext}`;
        triggerDownloadAnchor(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        toast('Filtered image downloaded.', 'success');
      }, mime, mime === 'image/png' ? undefined : q);
    };
    img.src = previewImg.src;
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Image Filters Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// WATERMARK ENGINE PRO
// ============================================================================
function toolImageWatermark() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '©️ Watermark Engine Pro',
    'Add text or logo watermarks with live positioning, tiling, rotation, opacity, and export controls.',
    'var(--gdi-primary-gradient)'
  ));

  let sourceFile = null;
  let sourceImage = null;
  let logoImage = null;
  let outputBlob = null;
  let previewUrl = '';

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const { area: uploadArea, previewImg } = createStandardUploadZone(
    'Upload Base Image',
    '🖼️',
    'Add a text or logo watermark',
    (file, dataUrl) => {
      if (!file) {
        sourceFile = null;
        sourceImage = null;
        downloadBtn.disabled = true;
        return;
      }

      const img = new Image();
      img.onload = () => {
        sourceFile = file;
        sourceImage = img;
        drawPreview();
      };
      img.onerror = () => toast('Could not decode base image.', 'error');
      img.src = dataUrl;
    }
  );

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const type = makeSelect('Watermark Type', [
    ['text', 'Text'],
    ['logo', 'Image / Logo']
  ], 'text');

  const textGroup = GDI.createElement('div');
  const textInput = makeText('Watermark Text', '© YourBrand.com');
  const textColor = makeColor('Text Color', '#FFFFFF');
  const shadowColor = makeColor('Shadow', '#000000');

  const textColors = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }
  });
  textColors.append(textColor.wrap, shadowColor.wrap);
  textGroup.append(textInput.wrap, textColors);

  const logoGroup = GDI.createElement('div', {
    styles: { display: 'none' }
  });

  const logoFile = document.createElement('input');
  logoFile.type = 'file';
  logoFile.accept = 'image/png,image/webp,image/svg+xml,image/*';
  logoFile.style.cssText =
    'width:100%;font-size:11px;color:var(--gdi-text-secondary);margin-bottom:8px;';

  const logoStatus = GDI.createElement('div', {
    styles: { fontSize: '10px', color: 'var(--gdi-text-muted)' },
    text: 'Upload a transparent logo for best results.'
  });
  logoGroup.append(logoFile, logoStatus);

  const position = makeSelect('Position', [
    ['bottom-right', 'Bottom Right'],
    ['bottom-left', 'Bottom Left'],
    ['top-right', 'Top Right'],
    ['top-left', 'Top Left'],
    ['center', 'Center'],
    ['tiled', 'Tiled Pattern']
  ], 'bottom-right');

  const opacity = makeRange('Opacity', 5, 100, 70, '%');
  const size = makeRange('Size', 2, 50, 14, '%');
  const padding = makeRange('Edge Padding', 0, 15, 3, '%');
  const rotation = makeRange('Rotation', -60, 60, 0, '°');
  const tileGap = makeRange('Tile Spacing', 80, 300, 160, '%');

  const exportGrid = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }
  });
  const format = makeSelect('Output', [
    ['image/webp', 'WebP'],
    ['image/jpeg', 'JPEG'],
    ['image/png', 'PNG']
  ], 'image/webp');
  const quality = makeRange('Quality', 40, 100, 92, '%');
  quality.wrap.style.marginBottom = '0';
  exportGrid.append(format.wrap, quality.wrap);

  const downloadBtn = GDI.createButton('Download Watermarked Image', download, {
    variant: 'success',
    disabled: true
  });

  controls.append(
    type.wrap,
    textGroup,
    logoGroup,
    position.wrap,
    opacity.wrap,
    size.wrap,
    padding.wrap,
    rotation.wrap,
    tileGap.wrap,
    exportGrid,
    downloadBtn
  );

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  type.select.addEventListener('change', () => {
    const isText = type.select.value === 'text';
    textGroup.style.display = isText ? 'block' : 'none';
    logoGroup.style.display = isText ? 'none' : 'block';
    drawPreview();
  });

  logoFile.addEventListener('change', () => {
    const file = logoFile.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        logoImage = img;
        logoStatus.textContent =
          `Loaded ${img.naturalWidth || img.width}×${img.naturalHeight || img.height}`;
        logoStatus.style.color = 'var(--gdi-success)';
        drawPreview();
      };
      img.onerror = () => {
        logoStatus.textContent = 'Could not decode logo.';
        logoStatus.style.color = 'var(--gdi-error)';
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  [
    textInput.input,
    textColor.input,
    shadowColor.input,
    position.select,
    opacity.input,
    size.input,
    padding.input,
    rotation.input,
    tileGap.input,
    format.select,
    quality.input
  ].forEach(el => {
    el.addEventListener('input', drawPreview);
    el.addEventListener('change', drawPreview);
  });

  function makeSelect(label, options, value) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '9px' } });
    wrap.appendChild(labelEl(label));
    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    options.forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = t;
      select.appendChild(o);
    });
    select.value = value;
    wrap.appendChild(select);
    return { wrap, select };
  }

  function makeText(label, value) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '8px' } });
    wrap.appendChild(labelEl(label));
    const input = document.createElement('input');
    input.type = 'text';
    input.value = value;
    input.style.cssText =
      'width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    wrap.appendChild(input);
    return { wrap, input };
  }

  function makeColor(label, value) {
    const wrap = GDI.createElement('div');
    wrap.appendChild(labelEl(label));
    const input = document.createElement('input');
    input.type = 'color';
    input.value = value;
    input.style.cssText =
      'width:100%;height:34px;padding:3px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface);';
    wrap.appendChild(input);
    return { wrap, input };
  }

  function makeRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '9px 10px',
        background: 'var(--gdi-surface-secondary)',
        borderRadius: '8px',
        marginBottom: '7px'
      }
    });
    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      }
    });
    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });
    head.append(document.createTextNode(label), valueEl);

    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });

    wrap.append(head, input);
    return { wrap, input, valueEl };
  }

  function labelEl(text) {
    return GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text
    });
  }

  function drawWatermark(ctx, width, height) {
    const alpha = Number(opacity.input.value) / 100;
    const scale = Number(size.input.value) / 100;
    const edge = Number(padding.input.value) / 100;
    const angle = Number(rotation.input.value) * Math.PI / 180;
    const pos = position.select.value;

    ctx.save();
    ctx.globalAlpha = alpha;

    if (type.select.value === 'logo' && logoImage) {
      const targetW = Math.max(20, width * scale);
      const targetH =
        (logoImage.naturalHeight || logoImage.height) *
        (targetW / (logoImage.naturalWidth || logoImage.width));

      if (pos === 'tiled') {
        const spacing = Number(tileGap.input.value) / 100;
        const stepX = targetW * spacing;
        const stepY = Math.max(targetH * spacing * 1.5, targetH + 10);

        for (let y = -stepY; y < height + stepY; y += stepY) {
          for (let x = -stepX; x < width + stepX; x += stepX) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.drawImage(logoImage, -targetW / 2, -targetH / 2, targetW, targetH);
            ctx.restore();
          }
        }
      } else {
        const p = positionPoint(pos, width, height, targetW, targetH, edge);
        ctx.translate(p.x + targetW / 2, p.y + targetH / 2);
        ctx.rotate(angle);
        ctx.drawImage(logoImage, -targetW / 2, -targetH / 2, targetW, targetH);
      }
    }

    if (type.select.value === 'text') {
      const text = textInput.input.value.trim();
      if (!text) {
        ctx.restore();
        return;
      }

      const fontSize = Math.max(14, Math.round(width * scale));
      ctx.font = `800 ${fontSize}px system-ui, sans-serif`;
      ctx.fillStyle = textColor.input.value;
      ctx.shadowColor = shadowColor.input.value;
      ctx.shadowBlur = Math.max(2, fontSize * 0.13);
      ctx.shadowOffsetX = Math.max(1, fontSize * 0.04);
      ctx.shadowOffsetY = Math.max(1, fontSize * 0.04);

      const metrics = ctx.measureText(text);
      const tw = metrics.width;
      const th = fontSize * 1.15;

      if (pos === 'tiled') {
        const spacing = Number(tileGap.input.value) / 100;
        const stepX = (tw + fontSize) * spacing;
        const stepY = th * spacing * 2.1;

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let y = -stepY; y < height + stepY; y += stepY) {
          for (let x = -stepX; x < width + stepX; x += stepX) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.fillText(text, 0, 0);
            ctx.restore();
          }
        }
      } else {
        const p = positionPoint(pos, width, height, tw, th, edge);
        ctx.translate(p.x + tw / 2, p.y + th / 2);
        ctx.rotate(angle);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 0, 0);
      }
    }

    ctx.restore();
  }

  function positionPoint(pos, width, height, itemW, itemH, edgePct) {
    const px = width * edgePct;
    const py = height * edgePct;

    if (pos === 'center') {
      return {
        x: (width - itemW) / 2,
        y: (height - itemH) / 2
      };
    }

    return {
      x: pos.includes('right') ? width - itemW - px : px,
      y: pos.includes('bottom') ? height - itemH - py : py
    };
  }

  function renderCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = sourceImage.naturalWidth || sourceImage.width;
    canvas.height = sourceImage.naturalHeight || sourceImage.height;

    const ctx = canvas.getContext('2d');

    if (format.select.value === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.drawImage(sourceImage, 0, 0);
    drawWatermark(ctx, canvas.width, canvas.height);

    return canvas;
  }

  function drawPreview() {
    if (!sourceImage) return;

    const canvas = renderCanvas();
    canvas.toBlob(blob => {
      if (!blob) return;

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = '';
      }

      setPreviewFromBlob(previewImg, blob).catch(error => {
        console.error('Watermark preview error:', error);
        toast(`Preview failed: ${error.message}`, 'error');
      });

      outputBlob = blob;
      downloadBtn.disabled = false;
    }, format.select.value, format.select.value === 'image/png'
      ? undefined
      : Number(quality.input.value) / 100);
  }

  function download() {
    if (!outputBlob || !sourceFile) return;

    const ext = format.select.value === 'image/jpeg'
      ? 'jpg'
      : format.select.value.split('/')[1];

    const url = URL.createObjectURL(outputBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `watermarked-${baseName(sourceFile.name)}.${ext}`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Watermark Engine Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// IMAGE CONVERTER PRO
// ============================================================================
function toolImageConverter() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '🔄 Image Converter Pro',
    'Convert images to real PNG, JPEG, WebP, BMP, or PNG-backed ICO output.',
    'var(--gdi-primary-gradient)'
  ));

  let sourceFile = null;
  let sourceImage = null;
  let convertedBlob = null;
  let selectedFormat = 'image/webp';

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const { area: uploadArea, previewImg } = createStandardUploadZone(
    'Upload Image',
    '🔄',
    'Convert locally — no upload to a remote server',
    (file, dataUrl) => {
      if (!file) {
        sourceFile = null;
        sourceImage = null;
        convertBtn.disabled = true;
        downloadBtn.disabled = true;
        return;
      }

      const img = new Image();
      img.onload = () => {
        sourceFile = file;
        sourceImage = img;
        convertBtn.disabled = false;
        downloadBtn.disabled = true;
        convertedBlob = null;
        stats.textContent =
          `Source: ${img.naturalWidth || img.width}×${img.naturalHeight || img.height} · ${formatBytes(file.size)}`;
      };
      img.onerror = () => toast('Could not decode this image.', 'error');
      img.src = dataUrl;
    }
  );

  const stats = GDI.createElement('div', {
    styles: {
      textAlign: 'center',
      marginTop: '8px',
      fontSize: '10px',
      color: 'var(--gdi-text-muted)',
      fontWeight: '700'
    },
    text: 'No image loaded'
  });
  uploadArea.appendChild(stats);

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const formats = [
    ['image/webp', 'WEBP', 'Modern web'],
    ['image/jpeg', 'JPEG', 'Universal photo'],
    ['image/png', 'PNG', 'Transparency'],
    ['image/bmp', 'BMP', '24-bit bitmap'],
    ['image/x-icon', 'ICO', 'PNG-backed favicon']
  ];

  const formatGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: '7px',
      marginBottom: '10px'
    }
  });

  const formatButtons = [];

  formats.forEach(([mime, label, note], index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText =
      'padding:10px;border-radius:8px;border:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);cursor:pointer;text-align:center;';
    btn.innerHTML =
      `<strong style="display:block;font-size:12px;">${label}</strong><span style="font-size:9px;color:var(--gdi-text-muted);">${note}</span>`;

    btn.addEventListener('click', () => {
      selectedFormat = mime;
      convertedBlob = null;
      downloadBtn.disabled = true;
      formatButtons.forEach(({ button, value }) => {
        const active = value === selectedFormat;
        button.style.borderColor = active ? 'var(--gdi-primary)' : 'var(--gdi-border)';
        button.style.background = active ? 'var(--gdi-primary-light)' : 'var(--gdi-surface-secondary)';
      });
      quality.wrap.style.opacity =
        selectedFormat === 'image/png' ||
        selectedFormat === 'image/bmp' ||
        selectedFormat === 'image/x-icon'
          ? '0.5'
          : '1';
    });

    formatButtons.push({ button: btn, value: mime });
    formatGrid.appendChild(btn);

    if (index === 0) {
      btn.style.borderColor = 'var(--gdi-primary)';
      btn.style.background = 'var(--gdi-primary-light)';
    }
  });

  const quality = makeRange('Lossy Quality', 40, 100, 92, '%');

  const bgColor = makeColor('JPEG / BMP Background', '#FFFFFF');

  const iconSize = makeSelect('ICO Size', [
    ['16', '16×16'],
    ['32', '32×32'],
    ['48', '48×48'],
    ['64', '64×64'],
    ['128', '128×128'],
    ['256', '256×256']
  ], '256');

  const info = GDI.createElement('div', {
    styles: {
      fontSize: '10px',
      lineHeight: '1.5',
      color: 'var(--gdi-text-muted)',
      padding: '9px',
      borderRadius: '8px',
      background: 'var(--gdi-surface-secondary)'
    },
    html:
      '<b>Note:</b> GIF animation encoding is intentionally not offered because browser Canvas does not natively create GIF files. ICO output embeds a real PNG image inside an ICO container.'
  });

  const convertBtn = GDI.createButton('Convert Image', convert, {
    variant: 'primary',
    disabled: true
  });

  const downloadBtn = GDI.createButton('Download Converted File', download, {
    variant: 'success',
    disabled: true
  });

  controls.append(
    formatGrid,
    quality.wrap,
    bgColor.wrap,
    iconSize.wrap,
    info,
    convertBtn,
    downloadBtn
  );

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  function invalidateConverted() {
    convertedBlob = null;
    downloadBtn.disabled = true;
  }

  [quality.input, bgColor.input, iconSize.select].forEach(el => {
    el.addEventListener('input', invalidateConverted);
    el.addEventListener('change', invalidateConverted);
  });

  function makeRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '10px',
        marginBottom: '8px',
        borderRadius: '8px',
        background: 'var(--gdi-surface-secondary)'
      }
    });

    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '6px'
      }
    });

    const val = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });
    head.append(document.createTextNode(label), val);

    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      val.textContent = `${input.value}${suffix}`;
    });

    wrap.append(head, input);
    return { wrap, input };
  }

  function makeColor(label, value) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '8px' } });
    wrap.appendChild(GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    }));
    const input = document.createElement('input');
    input.type = 'color';
    input.value = value;
    input.style.cssText =
      'width:100%;height:34px;padding:3px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface);';
    wrap.appendChild(input);
    return { wrap, input };
  }

  function makeSelect(label, options, value) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '8px' } });
    wrap.appendChild(GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text: label
    }));
    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    options.forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = t;
      select.appendChild(o);
    });
    select.value = value;
    wrap.appendChild(select);
    return { wrap, select };
  }

  async function convert() {
    if (!sourceImage || !sourceFile) return;

    convertBtn.disabled = true;
    convertBtn.textContent = '⏳ Converting...';

    try {
      if (selectedFormat === 'image/bmp') {
        convertedBlob = encodeBmp(sourceImage, bgColor.input.value);
      } else if (selectedFormat === 'image/x-icon') {
        convertedBlob = await encodeIco(sourceImage, Number(iconSize.select.value));
      } else {
        convertedBlob = await encodeNative(
          sourceImage,
          selectedFormat,
          Number(quality.input.value) / 100,
          bgColor.input.value
        );
      }

      if (!convertedBlob) {
        throw new Error('Browser encoder returned no output');
      }

      setPreviewFromBlob(previewImg, convertedBlob).catch(error => {
        console.warn('Converted preview unavailable:', error);
      });

      downloadBtn.disabled = false;
      stats.textContent =
        `Converted: ${formatBytes(convertedBlob.size)}`;

      toast('Conversion complete.', 'success');
    } catch (error) {
      convertedBlob = null;
      downloadBtn.disabled = true;
      toast(`Conversion failed: ${error.message}`, 'error');
    } finally {
      convertBtn.disabled = false;
      convertBtn.textContent = 'Convert Image';
    }
  }

  function encodeNative(img, mime, q, background) {
    return new Promise(resolve => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');

      if (mime === 'image/jpeg') {
        ctx.fillStyle = background || '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(img, 0, 0);

      canvas.toBlob(blob => resolve(blob), mime, mime === 'image/png' ? undefined : q);
    });
  }

  function encodeBmp(img, background) {
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = background || '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0);

    const pixels = ctx.getImageData(0, 0, width, height).data;
    const rowSize = Math.ceil((24 * width) / 32) * 4;
    const pixelBytes = rowSize * height;
    const fileSize = 54 + pixelBytes;

    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);

    view.setUint8(0, 0x42);
    view.setUint8(1, 0x4D);
    view.setUint32(2, fileSize, true);
    view.setUint32(10, 54, true);
    view.setUint32(14, 40, true);
    view.setInt32(18, width, true);
    view.setInt32(22, height, true);
    view.setUint16(26, 1, true);
    view.setUint16(28, 24, true);
    view.setUint32(34, pixelBytes, true);

    let offset = 54;

    for (let y = height - 1; y >= 0; y--) {
      const rowStart = offset;
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        bytes[offset++] = pixels[i + 2];
        bytes[offset++] = pixels[i + 1];
        bytes[offset++] = pixels[i];
      }

      while (offset - rowStart < rowSize) {
        bytes[offset++] = 0;
      }
    }

    return new Blob([buffer], { type: 'image/bmp' });
  }

  async function encodeIco(img, size) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);

    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.min(size / iw, size / ih);
    const dw = iw * scale;
    const dh = ih * scale;

    ctx.drawImage(
      img,
      (size - dw) / 2,
      (size - dh) / 2,
      dw,
      dh
    );

    const pngBlob = await new Promise(resolve => {
      canvas.toBlob(resolve, 'image/png');
    });

    if (!pngBlob) throw new Error('PNG encoder unavailable');

    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
    const header = new ArrayBuffer(6 + 16);
    const view = new DataView(header);

    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true);
    view.setUint16(4, 1, true);

    view.setUint8(6, size >= 256 ? 0 : size);
    view.setUint8(7, size >= 256 ? 0 : size);
    view.setUint8(8, 0);
    view.setUint8(9, 0);
    view.setUint16(10, 1, true);
    view.setUint16(12, 32, true);
    view.setUint32(14, pngBytes.length, true);
    view.setUint32(18, 22, true);

    return new Blob([header, pngBytes], { type: 'image/x-icon' });
  }

  function download() {
    if (!convertedBlob || !sourceFile) return;

    const ext =
      selectedFormat === 'image/jpeg' ? 'jpg' :
      selectedFormat === 'image/webp' ? 'webp' :
      selectedFormat === 'image/png' ? 'png' :
      selectedFormat === 'image/bmp' ? 'bmp' :
      'ico';

    const url = URL.createObjectURL(convertedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `converted-${baseName(sourceFile.name)}.${ext}`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function formatBytes(bytes) {
    if (GDI.formatFileSize) return GDI.formatFileSize(bytes);
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Image Converter Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// IMAGE OPTIMIZER PRO
// ============================================================================
function toolImageOptimizer() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '⚡ Image Optimizer Pro',
    'Reduce image weight with WebP/JPEG/PNG output, optional downscaling, and real before/after statistics.',
    'var(--gdi-primary-gradient)'
  ));

  let sourceFile = null;
  let sourceImage = null;
  let optimizedBlob = null;
  let previewObjectUrl = '';

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const { area: uploadArea, previewImg } = createStandardUploadZone(
    'Upload Original Image',
    '⚡',
    'Optimize locally for web delivery',
    (file, dataUrl) => {
      if (!file) {
        sourceFile = null;
        sourceImage = null;
        optimizeBtn.disabled = true;
        downloadBtn.disabled = true;
        clearStats();
        return;
      }

      const img = new Image();
      img.onload = () => {
        sourceFile = file;
        sourceImage = img;
        optimizeBtn.disabled = false;
        downloadBtn.disabled = true;
        optimizedBlob = null;

        originalSize.value.textContent = formatBytes(file.size);
        dimensions.value.textContent =
          `${img.naturalWidth || img.width}×${img.naturalHeight || img.height}`;
        optimizedSize.value.textContent = '—';
        savings.value.textContent = '—';
      };
      img.onerror = () => toast('Could not decode this image.', 'error');
      img.src = dataUrl;
    }
  );

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const format = makeSelect('Output Format', [
    ['image/webp', 'WebP · recommended'],
    ['image/jpeg', 'JPEG · photos'],
    ['image/png', 'PNG · lossless pixels/transparency']
  ], 'image/webp');

  const quality = makeRange('Lossy Quality', 35, 100, 78, '%');

  const maxWidth = makeNumber('Maximum Width', 0, '0 = keep original');

  const statsBox = GDI.createElement('div', {
    styles: {
      padding: '12px',
      borderRadius: '8px',
      background: 'var(--gdi-surface-secondary)',
      fontSize: '11px',
      color: 'var(--gdi-text-secondary)'
    }
  });

  const originalSize = statRow('Original Size');
  const optimizedSize = statRow('Optimized Size');
  const savings = statRow('Savings');
  const dimensions = statRow('Dimensions');

  statsBox.append(
    originalSize.row,
    optimizedSize.row,
    savings.row,
    dimensions.row
  );

  const note = GDI.createElement('div', {
    styles: {
      fontSize: '10px',
      color: 'var(--gdi-text-muted)',
      lineHeight: '1.5'
    },
    text:
      'PNG export is pixel-lossless after browser decoding/re-encoding, but the resulting file can be larger than the original. WebP/JPEG quality is lossy.'
  });

  const optimizeBtn = GDI.createButton('Optimize Image', optimize, {
    variant: 'primary',
    disabled: true
  });

  const downloadBtn = GDI.createButton('Download Optimized Image', download, {
    variant: 'success',
    disabled: true
  });

  controls.append(
    format.wrap,
    quality.wrap,
    maxWidth.wrap,
    statsBox,
    note,
    optimizeBtn,
    downloadBtn
  );

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  function invalidateOptimized() {
    optimizedBlob = null;
    downloadBtn.disabled = true;
  }

  format.select.addEventListener('change', () => {
    quality.wrap.style.opacity =
      format.select.value === 'image/png' ? '0.5' : '1';
    invalidateOptimized();
  });

  [quality.input, maxWidth.input].forEach(el => {
    el.addEventListener('input', invalidateOptimized);
    el.addEventListener('change', invalidateOptimized);
  });

  function makeSelect(label, options, value) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '8px' } });
    wrap.appendChild(labelEl(label));
    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    options.forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = t;
      select.appendChild(o);
    });
    select.value = value;
    wrap.appendChild(select);
    return { wrap, select };
  }

  function makeRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '10px',
        marginBottom: '8px',
        borderRadius: '8px',
        background: 'var(--gdi-surface-secondary)'
      }
    });
    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '6px'
      }
    });
    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });
    head.append(document.createTextNode(label), valueEl);
    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });
    wrap.append(head, input);
    return { wrap, input };
  }

  function makeNumber(label, value, help) {
    const wrap = GDI.createElement('div', { styles: { marginBottom: '8px' } });
    wrap.appendChild(labelEl(label));
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.max = '12000';
    input.value = String(value);
    input.style.cssText =
      'width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    wrap.append(input, GDI.createElement('div', {
      styles: {
        marginTop: '4px',
        fontSize: '9px',
        color: 'var(--gdi-text-muted)'
      },
      text: help
    }));
    return { wrap, input };
  }

  function labelEl(text) {
    return GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text
    });
  }

  function statRow(label) {
    const row = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '10px',
        padding: '5px 0',
        borderBottom: '1px solid var(--gdi-border)'
      }
    });
    const value = GDI.createElement('strong', {
      styles: { color: 'var(--gdi-text-primary)' },
      text: '—'
    });
    row.append(document.createTextNode(label), value);
    return { row, textContent: '', value };
  }

  async function optimize() {
    if (!sourceImage || !sourceFile) return;

    optimizeBtn.disabled = true;
    optimizeBtn.textContent = '⏳ Optimizing...';

    try {
      const sourceW = sourceImage.naturalWidth || sourceImage.width;
      const sourceH = sourceImage.naturalHeight || sourceImage.height;
      const maxW = Math.max(0, parseInt(maxWidth.input.value, 10) || 0);

      let targetW = sourceW;
      let targetH = sourceH;

      if (maxW > 0 && sourceW > maxW) {
        targetW = maxW;
        targetH = Math.max(1, Math.round(sourceH * (maxW / sourceW)));
      }

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (format.select.value === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetW, targetH);
      }

      ctx.drawImage(sourceImage, 0, 0, targetW, targetH);

      optimizedBlob = await new Promise(resolve => {
        canvas.toBlob(
          resolve,
          format.select.value,
          format.select.value === 'image/png'
            ? undefined
            : Number(quality.input.value) / 100
        );
      });

      if (!optimizedBlob) throw new Error('Encoder returned no data');

      if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
        previewObjectUrl = '';
      }

      await setPreviewFromBlob(previewImg, optimizedBlob);

      optimizedSize.value.textContent = formatBytes(optimizedBlob.size);
      dimensions.value.textContent = `${targetW}×${targetH}`;

      const delta = sourceFile.size - optimizedBlob.size;
      const pct = sourceFile.size
        ? (delta / sourceFile.size) * 100
        : 0;

      if (delta > 0) {
        savings.value.textContent =
          `${pct.toFixed(1)}% · ${formatBytes(delta)}`;
        savings.value.style.color = 'var(--gdi-success)';
      } else {
        savings.value.textContent =
          `${Math.abs(pct).toFixed(1)}% larger`;
        savings.value.style.color = 'var(--gdi-warning)';
      }

      downloadBtn.disabled = false;
      toast('Optimization complete.', 'success');
    } catch (error) {
      optimizedBlob = null;
      downloadBtn.disabled = true;
      toast(`Optimization failed: ${error.message}`, 'error');
    } finally {
      optimizeBtn.disabled = false;
      optimizeBtn.textContent = 'Optimize Image';
    }
  }

  function download() {
    if (!optimizedBlob || !sourceFile) return;

    const ext =
      format.select.value === 'image/jpeg'
        ? 'jpg'
        : format.select.value.split('/')[1];

    const url = URL.createObjectURL(optimizedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `optimized-${baseName(sourceFile.name)}.${ext}`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function clearStats() {
    [originalSize, optimizedSize, savings, dimensions].forEach(item => {
      item.value.textContent = '—';
      item.value.style.color = 'var(--gdi-text-primary)';
    });
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function formatBytes(bytes) {
    if (GDI.formatFileSize) return GDI.formatFileSize(bytes);
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Image Optimizer Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// EXIF / METADATA STRIPPER PRO
// ============================================================================
function toolExifStripper() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '🕵️ Metadata Stripper Pro',
    'Re-encode decoded pixels to remove embedded EXIF/IPTC/XMP metadata from common image files.',
    'var(--gdi-error-gradient)'
  ));

  let sourceFile = null;
  let sourceImage = null;
  let cleanBlob = null;
  let cleanUrl = '';

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const { area: uploadArea, previewImg } = createStandardUploadZone(
    'Upload Image',
    '🕵️',
    'Pixels are decoded and re-encoded locally',
    (file, dataUrl) => {
      if (!file) {
        sourceFile = null;
        sourceImage = null;
        cleanBlob = null;
        stripBtn.disabled = true;
        downloadBtn.disabled = true;
        setStatus('⚪ Waiting', 'var(--gdi-text-muted)');
        return;
      }

      const img = new Image();
      img.onload = () => {
        sourceFile = file;
        sourceImage = img;
        cleanBlob = null;
        stripBtn.disabled = false;
        downloadBtn.disabled = true;
        originalSize.value.textContent = formatBytes(file.size);
        cleanSize.value.textContent = '—';
        difference.value.textContent = '—';
        setStatus('🟠 Ready to sanitize', 'var(--gdi-warning)');
      };
      img.onerror = () => toast('Could not decode this image.', 'error');
      img.src = dataUrl;
    }
  );

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const statusBadge = GDI.createElement('div', {
    styles: {
      display: 'inline-flex',
      alignSelf: 'flex-start',
      padding: '5px 9px',
      borderRadius: '999px',
      fontSize: '10px',
      fontWeight: '900',
      background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-muted)',
      marginBottom: '8px'
    },
    text: '⚪ Waiting'
  });

  const note = GDI.createElement('div', {
    styles: {
      fontSize: '11px',
      lineHeight: '1.55',
      color: 'var(--gdi-text-secondary)',
      padding: '10px',
      borderRadius: '8px',
      background: 'var(--gdi-surface-secondary)'
    },
    text:
      'This tool does not pretend to scan or list metadata. It sanitizes by decoding the visible pixels and creating a new image file, which normally removes EXIF, GPS, IPTC, XMP, camera serials, and other original metadata.'
  });

  const format = makeSelect('Sanitized Output', [
    ['image/jpeg', 'JPEG'],
    ['image/png', 'PNG'],
    ['image/webp', 'WebP']
  ], 'image/jpeg');

  const quality = makeRange('JPEG / WebP Quality', 50, 100, 95, '%');

  const stats = GDI.createElement('div', {
    styles: {
      padding: '10px',
      background: '#0F172A',
      color: '#94A3B8',
      borderRadius: '8px',
      fontSize: '11px',
      fontFamily: 'ui-monospace,monospace'
    }
  });

  const originalSize = statRow('[ORIGINAL]');
  const cleanSize = statRow('[SANITIZED]');
  const difference = statRow('[SIZE_CHANGE]');

  stats.append(originalSize.row, cleanSize.row, difference.row);

  const stripBtn = GDI.createButton('Sanitize Image', sanitize, {
    variant: 'primary',
    disabled: true
  });

  const downloadBtn = GDI.createButton('Download Sanitized Image', download, {
    variant: 'success',
    disabled: true
  });

  controls.append(
    statusBadge,
    note,
    format.wrap,
    quality.wrap,
    stats,
    stripBtn,
    downloadBtn
  );

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  function invalidateSanitized() {
    cleanBlob = null;
    downloadBtn.disabled = true;
  }

  format.select.addEventListener('change', () => {
    quality.wrap.style.opacity =
      format.select.value === 'image/png' ? '0.5' : '1';
    invalidateSanitized();
  });

  quality.input.addEventListener('input', invalidateSanitized);
  quality.input.addEventListener('change', invalidateSanitized);

  function makeSelect(label, options, value) {
    const wrap = GDI.createElement('div', { styles: { marginTop: '8px' } });
    wrap.appendChild(labelEl(label));
    const select = document.createElement('select');
    select.style.cssText =
      'width:100%;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;';
    options.forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = t;
      select.appendChild(o);
    });
    select.value = value;
    wrap.appendChild(select);
    return { wrap, select };
  }

  function makeRange(label, min, max, value, suffix) {
    const wrap = GDI.createElement('div', {
      styles: {
        marginTop: '8px',
        padding: '10px',
        background: 'var(--gdi-surface-secondary)',
        borderRadius: '8px'
      }
    });
    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '6px'
      }
    });
    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });
    head.append(document.createTextNode(label), valueEl);
    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.style.cssText = 'width:100%;accent-color:var(--gdi-primary);';
    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });
    wrap.append(head, input);
    return { wrap, input };
  }

  function labelEl(text) {
    return GDI.createElement('label', {
      styles: {
        display: 'block',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)',
        marginBottom: '5px'
      },
      text
    });
  }

  function statRow(label) {
    const row = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '5px 0'
      }
    });
    const value = GDI.createElement('strong', {
      styles: { color: '#F8FAFC' },
      text: '—'
    });
    row.append(document.createTextNode(label), value);
    return { row, value };
  }

  function setStatus(text, color) {
    statusBadge.textContent = text;
    statusBadge.style.color = color;
  }

  async function sanitize() {
    if (!sourceImage || !sourceFile) return;

    stripBtn.disabled = true;
    stripBtn.textContent = '⏳ Sanitizing...';
    setStatus('🟡 Re-encoding pixels', 'var(--gdi-warning)');

    try {
      const canvas = document.createElement('canvas');
      canvas.width = sourceImage.naturalWidth || sourceImage.width;
      canvas.height = sourceImage.naturalHeight || sourceImage.height;

      const ctx = canvas.getContext('2d');

      if (format.select.value === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(sourceImage, 0, 0);

      cleanBlob = await new Promise(resolve => {
        canvas.toBlob(
          resolve,
          format.select.value,
          format.select.value === 'image/png'
            ? undefined
            : Number(quality.input.value) / 100
        );
      });

      if (!cleanBlob) throw new Error('Encoder returned no output');

      if (cleanUrl) {
        URL.revokeObjectURL(cleanUrl);
        cleanUrl = '';
      }

      await setPreviewFromBlob(previewImg, cleanBlob);

      cleanSize.value.textContent = formatBytes(cleanBlob.size);

      const delta = cleanBlob.size - sourceFile.size;
      difference.value.textContent =
        delta === 0
          ? 'same size'
          : delta < 0
            ? `${formatBytes(Math.abs(delta))} smaller`
            : `${formatBytes(delta)} larger`;

      setStatus('🟢 Sanitized', 'var(--gdi-success)');
      downloadBtn.disabled = false;
      toast('Sanitized copy created.', 'success');
    } catch (error) {
      cleanBlob = null;
      downloadBtn.disabled = true;
      setStatus('🔴 Failed', 'var(--gdi-error)');
      toast(`Sanitization failed: ${error.message}`, 'error');
    } finally {
      stripBtn.disabled = false;
      stripBtn.textContent = 'Sanitize Image';
    }
  }

  function download() {
    if (!cleanBlob || !sourceFile) return;

    const ext = format.select.value === 'image/jpeg'
      ? 'jpg'
      : format.select.value.split('/')[1];

    const url = URL.createObjectURL(cleanBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sanitized-${baseName(sourceFile.name)}.${ext}`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function formatBytes(bytes) {
    if (GDI.formatFileSize) return GDI.formatFileSize(bytes);
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Metadata Stripper Pro', content, {
    width: '900px',
    maxWidth: '96vw'
  });
}


// ============================================================================
// BASE64 ENCODER PRO
// ============================================================================
function toolBase64Encoder() {
  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '💻 Base64 Encoder Pro',
    'Create Data URIs and ready-to-paste HTML, CSS, and JavaScript snippets with size guidance.',
    'var(--gdi-primary-gradient)'
  ));

  let currentFile = null;
  let currentDataUri = '';
  let currentBase64 = '';

  const layout = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px'
    },
    attrs: { className: 'gdi-scrollbar adv-image-grid' }
  });

  const { area: uploadArea } = createStandardUploadZone(
    'Upload Image / Icon',
    '💻',
    'Best for small assets — Base64 increases text size',
    (file, dataUrl) => {
      currentFile = file || null;

      if (!file) {
        currentDataUri = '';
        currentBase64 = '';
        outputBlocks.forEach(block => block.textarea.value = '');
        stats.textContent = 'No file encoded';
        downloadTextBtn.disabled = true;
        return;
      }

      currentDataUri = dataUrl;
      currentBase64 = dataUrl.includes(',')
        ? dataUrl.split(',')[1]
        : '';

      updateOutputs();

      const encodedBytes = new TextEncoder().encode(currentDataUri).length;
      const overhead = file.size
        ? ((encodedBytes - file.size) / file.size) * 100
        : 0;

      stats.textContent =
        `${file.name} · source ${formatBytes(file.size)} · Data URI ${formatBytes(encodedBytes)} · ${overhead.toFixed(1)}% text overhead`;

      stats.style.color =
        file.size > 100 * 1024
          ? 'var(--gdi-warning)'
          : 'var(--gdi-text-muted)';

      downloadTextBtn.disabled = false;

      if (file.size > 100 * 1024) {
        toast('Large Base64 assets can hurt HTML/CSS size and caching. Consider using a normal image URL.', 'warning');
      } else {
        toast('Image encoded.', 'success');
      }
    }
  );

  const stats = GDI.createElement('div', {
    styles: {
      marginTop: '8px',
      fontSize: '10px',
      color: 'var(--gdi-text-muted)',
      fontWeight: '700',
      textAlign: 'center'
    },
    text: 'No file encoded'
  });
  uploadArea.appendChild(stats);

  const controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE, attrs:{className:'adv-card'} });

  const altText = document.createElement('input');
  altText.type = 'text';
  altText.placeholder = 'Alt text';
  altText.value = 'embedded-image';
  altText.style.cssText =
    'width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;margin-bottom:8px;';

  const note = GDI.createElement('div', {
    styles: {
      padding: '9px',
      borderRadius: '8px',
      background: 'var(--gdi-surface-secondary)',
      fontSize: '10px',
      lineHeight: '1.5',
      color: 'var(--gdi-text-muted)',
      marginBottom: '9px'
    },
    text:
      'Base64 is usually best for tiny icons. It adds roughly one-third encoding overhead and prevents the image from being cached independently.'
  });

  const outputBlocks = [
    createOutput('Data URI'),
    createOutput('Raw Base64'),
    createOutput('HTML <img>'),
    createOutput('CSS background-image'),
    createOutput('JavaScript constant')
  ];

  outputBlocks.forEach(block => controls.appendChild(block.wrap));

  const downloadTextBtn = GDI.createButton('Download Snippets .txt', downloadText, {
    variant: 'secondary',
    disabled: true
  });

  controls.prepend(note, altText);
  controls.appendChild(downloadTextBtn);

  layout.append(uploadArea, controls);
  content.appendChild(layout);

  altText.addEventListener('input', updateOutputs);

  function createOutput(title) {
    const wrap = GDI.createElement('div', {
      styles: {
        border: '1px solid var(--gdi-border)',
        borderRadius: '8px',
        background: 'var(--gdi-surface-secondary)',
        padding: '9px',
        marginBottom: '7px'
      }
    });

    const header = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '6px'
      }
    });

    header.appendChild(GDI.createElement('span', {
      styles: {
        fontSize: '10px',
        fontWeight: '900',
        color: 'var(--gdi-text-primary)'
      },
      text: title
    }));

    const copyBtn = GDI.createButton('Copy', async () => {
      if (!textarea.value) return;

      try {
        await GDI.copyToClipboard(textarea.value);
        toast(`${title} copied.`, 'success');
      } catch (error) {
        toast('Copy failed.', 'error');
      }
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });

    header.appendChild(copyBtn);

    const textarea = document.createElement('textarea');
    textarea.readOnly = true;
    textarea.rows = 3;
    textarea.style.cssText =
      'width:100%;box-sizing:border-box;resize:vertical;padding:8px;border:1px solid var(--gdi-border);border-radius:6px;background:var(--gdi-surface);color:var(--gdi-text-secondary);font:10px ui-monospace,monospace;';

    wrap.append(header, textarea);

    return { wrap, textarea, title };
  }

  function updateOutputs() {
    if (!currentDataUri) return;

    const alt = String(altText.value || 'embedded-image')
      .replace(/"/g, '&quot;');

    outputBlocks[0].textarea.value = currentDataUri;
    outputBlocks[1].textarea.value = currentBase64;
    outputBlocks[2].textarea.value =
      `<img src="${currentDataUri}" alt="${alt}" />`;
    outputBlocks[3].textarea.value =
      `background-image: url("${currentDataUri}");`;
    outputBlocks[4].textarea.value =
      `const imageDataUri = ${JSON.stringify(currentDataUri)};`;
  }

  function downloadText() {
    if (!currentDataUri || !currentFile) return;

    const text = [
      `File: ${currentFile.name}`,
      '',
      '=== DATA URI ===',
      outputBlocks[0].textarea.value,
      '',
      '=== RAW BASE64 ===',
      outputBlocks[1].textarea.value,
      '',
      '=== HTML ===',
      outputBlocks[2].textarea.value,
      '',
      '=== CSS ===',
      outputBlocks[3].textarea.value,
      '',
      '=== JAVASCRIPT ===',
      outputBlocks[4].textarea.value
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName(currentFile.name)}-base64.txt`;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function baseName(name) {
    return String(name || 'image').replace(/\.[^.]+$/, '');
  }

  function formatBytes(bytes) {
    if (GDI.formatFileSize) return GDI.formatFileSize(bytes);
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  }

  function toast(message, type) {
    GDI.showNotification?.(message, type);
  }

  advancedWorkspaceModal('Base64 Encoder Pro', content, {
    width: '950px',
    maxWidth: '96vw'
  });
}


// ==================== TOOL: STOCK MEDIA EXPLORER ====================
function toolFreeImageSources() {
  // ============================================================
  // STOCK MEDIA EXPLORER PRO
  // Pexels + Pixabay search with provider-aware filters,
  // pagination, caching, previews, attribution and safer downloads.
  // ============================================================

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '86vh',
      minHeight: '560px',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '📷 Stock Media Explorer Pro',
    'Search Pexels and Pixabay with provider-aware filters, previews, attribution, and download controls.',
    'var(--gdi-primary-gradient)'
  ));

  // ============================================================
  // STATE
  // ============================================================

  const state = {
    query: '',
    source: 'pexels',
    type: 'photo',
    orientation: 'all',
    order: 'popular',
    page: 1,
    perPage: 30,
    total: null,
    hasNext: false,
    loading: false,
    results: [],
    requestId: 0,
    controller: null,
    pexelsRateRemaining: null
  };

  // Short-session cache prevents repeatedly spending API quota on the
  // same search while the modal remains open.
  const searchCache = new Map();

  const providerInfo = {
    pexels: {
      name: 'Pexels',
      url: 'https://www.pexels.com/',
      licenseUrl: 'https://www.pexels.com/license/',
      supports: ['photo', 'video']
    },
    pixabay: {
      name: 'Pixabay',
      url: 'https://pixabay.com/',
      licenseUrl: 'https://pixabay.com/service/license-summary/',
      supports: ['photo', 'video', 'illustration', 'vector']
    }
  };

  // ============================================================
  // MAIN LAYOUT
  // ============================================================

  const body = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      flex: '1',
      minHeight: '0',
      overflow: 'hidden'
    }
  });

  content.appendChild(body);

  const searchPanel = GDI.createElement('div', {
    attrs:{className:'adv-search-panel'},
    styles: {
      flexShrink: '0',
      padding: '14px 16px',
      borderBottom: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface)'
    }
  });

  const searchRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  });

  const queryInput = document.createElement('input');
  queryInput.type = 'search';queryInput.setAttribute('aria-label','Search stock media');
  queryInput.placeholder = 'Search photos, videos, illustrations...';
  queryInput.autocomplete = 'off';
  queryInput.style.cssText = [
    'flex:2 1 280px',
    'min-width:180px',
    'padding:10px 12px',
    'border:1px solid var(--gdi-border)',
    'border-radius:8px',
    'background:var(--gdi-surface-secondary)',
    'color:var(--gdi-text-primary)',
    'font:600 12px system-ui,sans-serif',
    'outline:none'
  ].join(';');

  const sourceSelect = createSelect([
    ['pexels', 'Pexels'],
    ['pixabay', 'Pixabay']
  ], 'pexels', 'Provider');

  const typeSelect = createSelect([
    ['photo', '📷 Photos'],
    ['video', '🎥 Videos'],
    ['illustration', '🎨 Illustrations'],
    ['vector', '✒️ Vectors']
  ], 'photo', 'Media type');

  const searchBtn = GDI.createButton('🔎 Search', () => runSearch(true), {
    variant: 'primary',
    size: 'sm',
    fullWidth: false
  });

  searchRow.append(
    queryInput,
    sourceSelect,
    typeSelect,
    searchBtn
  );

  const filtersRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      alignItems: 'center',
      marginTop: '8px'
    }
  });

  const orientationSelect = createSelect([
    ['all', 'Any orientation'],
    ['landscape', 'Landscape'],
    ['portrait', 'Portrait'],
    ['square', 'Square']
  ], 'all', 'Orientation');

  const orderSelect = createSelect([
    ['popular', 'Popular'],
    ['latest', 'Latest']
  ], 'popular', 'Order');

  const pageSizeSelect = createSelect([
    ['20', '20 / page'],
    ['30', '30 / page'],
    ['50', '50 / page']
  ], '30', 'Results per page');

  const clearBtn = GDI.createButton('✕ Clear', clearSearch, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  filtersRow.append(
    orientationSelect,
    orderSelect,
    pageSizeSelect,
    clearBtn
  );

  const providerNotice = GDI.createElement('div', {
    styles: {
      marginTop: '8px',
      padding: '8px 10px',
      borderRadius: '8px',
      background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-muted)',
      fontSize: '10px',
      lineHeight: '1.45'
    }
  });

  const statusRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '10px',
      flexWrap: 'wrap',
      alignItems: 'center',
      marginTop: '8px'
    }
  });

  const statusText = GDI.createElement('div', {
    styles: {
      fontSize: '11px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)'
    },
    text: 'Enter a search term to begin.'
  });

  const rateText = GDI.createElement('div', {
    styles: {
      fontSize: '10px',
      color: 'var(--gdi-text-muted)'
    },
    text: ''
  });

  statusRow.append(statusText, rateText);

  searchPanel.append(
    searchRow,
    filtersRow,
    providerNotice,
    statusRow
  );

  body.appendChild(searchPanel);

  // ============================================================
  // RESULTS
  // ============================================================

  const resultsShell = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '14px 16px',
      background: 'var(--gdi-surface-secondary)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const resultsGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
      gap: '14px',
      alignContent: 'start'
    }
  });

  const emptyState = GDI.createElement('div', {
    styles: {
      display: 'flex',
      minHeight: '280px',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: 'var(--gdi-text-muted)'
    }
  });

  emptyState.innerHTML = `
    <div style="max-width:420px;padding:32px 20px;">
      <div style="font-size:44px;margin-bottom:10px;opacity:.65;">🖼️</div>
      <div style="font-size:15px;font-weight:900;color:var(--gdi-text-primary);">Search free stock media</div>
      <div style="font-size:11px;line-height:1.55;margin-top:6px;">
        Search Pexels for photos/videos or Pixabay for photos, videos, illustrations, and vector listings.
      </div>
    </div>
  `;

  const paginationBar = GDI.createElement('div', {
    styles: {
      display: 'none',
      justifyContent: 'center',
      gap: '8px',
      alignItems: 'center',
      flexWrap: 'wrap',
      marginTop: '16px',
      paddingBottom: '4px'
    }
  });

  const prevBtn = GDI.createButton('← Previous', () => changePage(-1), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const pageLabel = GDI.createElement('span', {
    styles: {
      fontSize: '11px',
      fontWeight: '800',
      color: 'var(--gdi-text-secondary)',
      padding: '0 5px'
    },
    text: 'Page 1'
  });

  const nextBtn = GDI.createButton('Next →', () => changePage(1), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const loadMoreBtn = GDI.createButton('＋ Load More', () => runSearch(false, true), {
    variant: 'primary',
    size: 'sm',
    fullWidth: false
  });

  paginationBar.append(
    prevBtn,
    pageLabel,
    nextBtn,
    loadMoreBtn
  );

  resultsShell.append(emptyState, resultsGrid, paginationBar);
  body.appendChild(resultsShell);

  // ============================================================
  // PROVIDER / LICENSE FOOTER
  // ============================================================

  const footer = GDI.createElement('div', {
    styles: {
      flexShrink: '0',
      padding: '9px 16px',
      borderTop: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface)',
      display: 'flex',
      justifyContent: 'space-between',
      gap: '10px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  });

  const attributionLinks = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '7px',
      alignItems: 'center',
      flexWrap: 'wrap',
      fontSize: '10px',
      color: 'var(--gdi-text-muted)'
    }
  });

  attributionLinks.append(
    GDI.createElement('span', {
      text: 'Media providers:'
    }),
    makeExternalLink('Pexels', providerInfo.pexels.url),
    makeExternalLink('Pixabay', providerInfo.pixabay.url)
  );

  const licenseNote = GDI.createElement('div', {
    styles: {
      fontSize: '9px',
      color: 'var(--gdi-text-muted)',
      lineHeight: '1.4'
    },
    text: 'Review the source page and provider license before publishing or redistributing an asset.'
  });

  footer.append(attributionLinks, licenseNote);
  body.appendChild(footer);

  // ============================================================
  // EVENT HANDLERS
  // ============================================================

  queryInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      runSearch(true);
    }
  });

  sourceSelect.addEventListener('change', () => {
    applyProviderCompatibility(true);
  });

  typeSelect.addEventListener('change', () => {
    applyProviderCompatibility(true);
  });

  orientationSelect.addEventListener('change', () => {
    applyProviderCompatibility(false);
  });

  orderSelect.addEventListener('change', () => {
    updateProviderNotice();
  });

  pageSizeSelect.addEventListener('change', () => {
    state.perPage = Number(pageSizeSelect.value) || 30;
  });

  applyProviderCompatibility(false);
  updateProviderNotice();

  // ============================================================
  // UI HELPERS
  // ============================================================

  function createSelect(options, value, title) {
    const select = document.createElement('select');
    select.title = title || '';
    select.style.cssText = [
      'padding:9px 10px',
      'border:1px solid var(--gdi-border)',
      'border-radius:8px',
      'background:var(--gdi-surface-secondary)',
      'color:var(--gdi-text-primary)',
      'font:600 11px system-ui,sans-serif',
      'cursor:pointer',
      'max-width:180px'
    ].join(';');

    options.forEach(([optionValue, label]) => {
      const option = document.createElement('option');
      option.value = optionValue;
      option.textContent = label;
      select.appendChild(option);
    });

    select.value = value;
    return select;
  }

  function makeExternalLink(label, url) {
    const link = document.createElement('button');
    link.type = 'button';
    link.textContent = label;
    link.style.cssText = [
      'border:0',
      'padding:3px 7px',
      'border-radius:999px',
      'background:var(--gdi-surface-secondary)',
      'color:var(--gdi-primary)',
      'font:800 10px system-ui,sans-serif',
      'cursor:pointer'
    ].join(';');

    link.addEventListener('click', () => safeOpen(url));
    return link;
  }

  function safeText(value) {
    return String(value ?? '').replace(/\s+/g, ' ').trim();
  }

  function safeOpen(url) {
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) return;
      window.open(parsed.href, '_blank', 'noopener,noreferrer');
    } catch (error) {}
  }

  function toast(message, type = 'info') {
    GDI.showNotification?.(message, type);
  }

  async function copyText(value, successMessage = 'Copied.') {
    if (!value) return;

    try {
      if (GDI.copyToClipboard) {
        await GDI.copyToClipboard(value);
      } else {
        await navigator.clipboard.writeText(value);
      }

      toast(successMessage, 'success');
    } catch (error) {
      toast('Could not copy to clipboard.', 'error');
    }
  }

  function escapeHtml(value) {
    if (GDI.escapeHtml) return GDI.escapeHtml(String(value ?? ''));

    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[char]));
  }

  function getApiKey(source, settings) {
    const profiles = Array.isArray(settings?.customApis)
      ? settings.customApis
      : [];

    const profile = profiles.find(api => {
      const name = String(api?.name || '').toLowerCase();
      return name === source || name.includes(source);
    });

    return String(profile?.key || '').trim();
  }

  function getChromeStorageSync(defaults) {
    return new Promise(resolve => {
      chrome.storage.sync.get(defaults, result => {
        resolve({
          result,
          error: chrome.runtime.lastError?.message || ''
        });
      });
    });
  }

  function setStatus(icon, text, color = 'var(--gdi-text-muted)') {
    statusText.textContent = `${icon} ${text}`;
    statusText.style.color = color;
  }

  // ============================================================
  // PROVIDER COMPATIBILITY
  // ============================================================

  function applyProviderCompatibility(showToast) {
    let source = sourceSelect.value;
    let type = typeSelect.value;

    // Pexels API currently exposes photos and videos, not a separate
    // illustration/vector search type. Route those searches to Pixabay.
    if (
      source === 'pexels' &&
      (type === 'illustration' || type === 'vector')
    ) {
      sourceSelect.value = 'pixabay';
      source = 'pixabay';

      if (showToast) {
        toast(
          `${type === 'vector' ? 'Vector' : 'Illustration'} search uses Pixabay because Pexels does not expose that media type through its search API.`,
          'info'
        );
      }
    }

    // Pixabay orientation supports horizontal/vertical/all, not square.
    if (
      source === 'pixabay' &&
      orientationSelect.value === 'square'
    ) {
      orientationSelect.value = 'all';

      if (showToast) {
        toast(
          'Pixabay does not expose a square-only orientation filter, so orientation was reset to Any.',
          'info'
        );
      }
    }

    orderSelect.disabled = source !== 'pixabay';
    orderSelect.style.opacity = source === 'pixabay' ? '1' : '0.55';

    updateProviderNotice();
  }

  function updateProviderNotice() {
    const source = sourceSelect.value;
    const type = typeSelect.value;

    if (source === 'pexels') {
      providerNotice.innerHTML =
        '<b>Pexels:</b> photos/videos only. Orientation filters are supported. Creator credit and a visible link back to Pexels are recommended by its API guidelines.';
    } else if (type === 'vector') {
      providerNotice.innerHTML =
        '<b>Pixabay vectors:</b> search results are vector listings, but the API image URL used here is a raster preview. Visit the source page when you need the original vector asset.';
    } else {
      providerNotice.innerHTML =
        '<b>Pixabay:</b> supports photos, videos, illustrations, vector listings, safe search, pagination, orientation, and popular/latest ordering.';
    }
  }

  // ============================================================
  // SEARCH
  // ============================================================

  async function runSearch(resetPage = true, append = false) {
    const query = safeText(queryInput.value).slice(0, 100);

    if (!query) {
      setStatus('🟠', 'Enter a search term first.', 'var(--gdi-warning)');
      queryInput.focus();
      return;
    }

    applyProviderCompatibility(false);

    if (state.loading && state.controller) {
      state.controller.abort();
    }

    const source = sourceSelect.value;
    const type = typeSelect.value;
    const orientation = orientationSelect.value;
    const order = orderSelect.value;
    const perPage = Number(pageSizeSelect.value) || 30;

    if (resetPage) {
      state.page = 1;
      append = false;
    } else if (append) {
      state.page += 1;
    }

    state.query = query;
    state.source = source;
    state.type = type;
    state.orientation = orientation;
    state.order = order;
    state.perPage = perPage;
    state.loading = true;

    state.controller = new AbortController();
    const requestId = ++state.requestId;

    setLoading(true);

    if (!append) {
      resultsGrid.innerHTML = '';
      emptyState.style.display = 'none';
      paginationBar.style.display = 'none';
    }

    setStatus(
      '🟡',
      `Searching ${providerInfo[source].name} for ${type}s...`,
      'var(--gdi-warning)'
    );

    try {
      const cacheKey = getCacheKey();

      let responseData = searchCache.get(cacheKey);

      if (!responseData) {
        const storage = await getChromeStorageSync({ customApis: [] });

        if (storage.error) {
          throw new Error(storage.error);
        }

        if (requestId !== state.requestId) return;

        const apiKey = getApiKey(source, storage.result);

        if (!apiKey) {
          throw new Error(
            `No ${providerInfo[source].name} API key found. Add it in Settings → API Integrations.`
          );
        }

        responseData =
          source === 'pexels'
            ? await searchPexels(apiKey, state.controller.signal)
            : await searchPixabay(apiKey, state.controller.signal);

        // Cache successful pages only.
        searchCache.set(cacheKey, responseData);
      }

      if (requestId !== state.requestId) return;

      state.total = Number.isFinite(responseData.total)
        ? responseData.total
        : null;

      state.hasNext = Boolean(responseData.hasNext);

      if (append) {
        const existingIds = new Set(state.results.map(item => item.id));
        const additions = responseData.items.filter(item => !existingIds.has(item.id));
        state.results.push(...additions);
        renderItems(additions, true);
      } else {
        state.results = responseData.items;
        renderItems(state.results, false);
      }

      updatePagination();

      if (!state.results.length) {
        showNoResults();
        setStatus(
          '🟠',
          'No results found. Try a broader keyword or different filter.',
          'var(--gdi-warning)'
        );
      } else {
        const totalText =
          state.total !== null
            ? ` of ${state.total.toLocaleString()}`
            : '';

        setStatus(
          '🟢',
          `Showing ${state.results.length}${append ? '+' : ''}${totalText} result${state.results.length === 1 ? '' : 's'} · page ${state.page}`,
          'var(--gdi-success)'
        );
      }
    } catch (error) {
      if (error?.name === 'AbortError') return;
      if (requestId !== state.requestId) return;

      console.error('Stock Media Explorer search error:', error);

      if (!append) {
        state.results = [];
        resultsGrid.innerHTML = '';
        showErrorState(error.message);
      }

      setStatus('🔴', error.message, 'var(--gdi-error)');
    } finally {
      if (requestId === state.requestId) {
        state.loading = false;
        setLoading(false);
        updatePagination();
      }
    }
  }

  function getCacheKey() {
    return [
      state.source,
      state.type,
      state.query.toLowerCase(),
      state.orientation,
      state.order,
      state.page,
      state.perPage
    ].join('|');
  }

  function setLoading(loading) {
    searchBtn.disabled = loading;
    prevBtn.disabled = loading;
    nextBtn.disabled = loading;
    loadMoreBtn.disabled = loading;

    searchBtn.textContent = loading
      ? '⏳ Searching...'
      : '🔎 Search';
  }

  // ============================================================
  // PEXELS
  // ============================================================

  async function searchPexels(apiKey, signal) {
    const isVideo = state.type === 'video';

    const endpoint = isVideo
      ? 'https://api.pexels.com/v1/videos/search'
      : 'https://api.pexels.com/v1/search';

    const params = new URLSearchParams({
      query: state.query,
      page: String(state.page),
      per_page: String(Math.min(80, state.perPage))
    });

    if (state.orientation !== 'all') {
      params.set('orientation', state.orientation);
    }

    const response = await fetch(`${endpoint}?${params}`, {
      headers: {
        Authorization: apiKey
      },
      signal
    });

    updatePexelsRate(response);

    if (!response.ok) {
      throw new Error(
        `Pexels API returned ${response.status}${response.statusText ? ` ${response.statusText}` : ''}.`
      );
    }

    const data = await response.json();

    if (isVideo) {
      const items = (data.videos || [])
        .map(normalizePexelsVideo)
        .filter(Boolean);

      return {
        items,
        total: Number(data.total_results) || null,
        hasNext: Boolean(data.next_page)
      };
    }

    const items = (data.photos || [])
      .map(normalizePexelsPhoto)
      .filter(Boolean);

    return {
      items,
      total: Number(data.total_results) || null,
      hasNext: Boolean(data.next_page)
    };
  }

  function updatePexelsRate(response) {
    const remaining = response.headers.get('X-Ratelimit-Remaining');

    if (remaining !== null) {
      state.pexelsRateRemaining = Number(remaining);
      rateText.textContent =
        Number.isFinite(state.pexelsRateRemaining)
          ? `Pexels requests remaining: ${state.pexelsRateRemaining.toLocaleString()}`
          : '';
    }
  }

  function normalizePexelsPhoto(photo) {
    const full =
      photo?.src?.original ||
      photo?.src?.large2x ||
      photo?.src?.large ||
      '';

    if (!full) return null;

    return {
      id: `pexels-photo-${photo.id}`,
      provider: 'pexels',
      type: 'photo',
      isVideo: false,
      thumb:
        photo?.src?.medium ||
        photo?.src?.landscape ||
        photo?.src?.small ||
        full,
      preview:
        photo?.src?.large2x ||
        photo?.src?.large ||
        full,
      downloadUrl: full,
      pageUrl: photo.url || '',
      author: safeText(photo.photographer) || 'Pexels contributor',
      authorUrl: photo.photographer_url || '',
      width: Number(photo.width) || null,
      height: Number(photo.height) || null,
      duration: null,
      alt: safeText(photo.alt),
      extension: guessExtension(full, 'jpg'),
      rasterPreviewOnly: false
    };
  }

  function normalizePexelsVideo(video) {
    const file = choosePexelsVideoFile(video.video_files || []);

    if (!file?.link) return null;

    return {
      id: `pexels-video-${video.id}`,
      provider: 'pexels',
      type: 'video',
      isVideo: true,
      thumb: video.image || '',
      preview: file.link,
      downloadUrl: file.link,
      pageUrl: video.url || '',
      author: safeText(video.user?.name) || 'Pexels contributor',
      authorUrl: video.user?.url || '',
      width: Number(file.width || video.width) || null,
      height: Number(file.height || video.height) || null,
      duration: Number(video.duration) || null,
      alt: '',
      extension: guessExtension(file.link, 'mp4'),
      rasterPreviewOnly: false
    };
  }

  function choosePexelsVideoFile(files) {
    const candidates = files
      .filter(file => file?.link)
      .filter(file =>
        !file.file_type ||
        String(file.file_type).toLowerCase().includes('mp4')
      )
      .sort((a, b) => {
        const aArea = (Number(a.width) || 0) * (Number(a.height) || 0);
        const bArea = (Number(b.width) || 0) * (Number(b.height) || 0);
        return bArea - aArea;
      });

    // Prefer up to roughly Full HD for a practical in-tool preview/download.
    return (
      candidates.find(file => Number(file.width) <= 1920 && Number(file.width) >= 1280) ||
      candidates.find(file => Number(file.width) <= 1920) ||
      candidates[0] ||
      null
    );
  }

  // ============================================================
  // PIXABAY
  // ============================================================

  async function searchPixabay(apiKey, signal) {
    const isVideo = state.type === 'video';

    const endpoint = isVideo
      ? 'https://pixabay.com/api/videos/'
      : 'https://pixabay.com/api/';

    const params = new URLSearchParams({
      key: apiKey,
      q: state.query,
      page: String(state.page),
      per_page: String(Math.max(3, Math.min(200, state.perPage))),
      safesearch: 'true',
      order: state.order
    });

    if (!isVideo) {
      params.set(
        'image_type',
        ['photo', 'illustration', 'vector'].includes(state.type)
          ? state.type
          : 'photo'
      );

      if (state.orientation === 'landscape') {
        params.set('orientation', 'horizontal');
      } else if (state.orientation === 'portrait') {
        params.set('orientation', 'vertical');
      } else {
        params.set('orientation', 'all');
      }
    }

    const response = await fetch(`${endpoint}?${params}`, {
      signal
    });

    if (!response.ok) {
      throw new Error(
        `Pixabay API returned ${response.status}${response.statusText ? ` ${response.statusText}` : ''}.`
      );
    }

    const data = await response.json();
    const totalHits = Number(data.totalHits) || Number(data.total) || null;

    const items = (data.hits || [])
      .map(hit =>
        isVideo
          ? normalizePixabayVideo(hit)
          : normalizePixabayImage(hit)
      )
      .filter(Boolean);

    const estimatedShown =
      state.page * state.perPage;

    return {
      items,
      total: totalHits,
      hasNext:
        totalHits !== null
          ? estimatedShown < totalHits
          : items.length === state.perPage
    };
  }

  function normalizePixabayImage(image) {
    const full =
      image.largeImageURL ||
      image.webformatURL ||
      image.previewURL ||
      '';

    if (!full) return null;

    return {
      id: `pixabay-${state.type}-${image.id}`,
      provider: 'pixabay',
      type: state.type,
      isVideo: false,
      thumb:
        image.webformatURL ||
        image.previewURL ||
        full,
      preview: full,
      downloadUrl: full,
      pageUrl: image.pageURL || '',
      author: safeText(image.user) || 'Pixabay contributor',
      authorUrl:
        image.user_id && image.user
          ? `https://pixabay.com/users/${encodeURIComponent(String(image.user).toLowerCase().replace(/\s+/g, '-'))}-${image.user_id}/`
          : '',
      width: Number(image.imageWidth) || null,
      height: Number(image.imageHeight) || null,
      duration: null,
      alt: safeText(image.tags),
      extension: guessExtension(full, 'jpg'),
      rasterPreviewOnly: state.type === 'vector'
    };
  }

  function normalizePixabayVideo(video) {
    const file = choosePixabayVideoFile(video.videos || {});

    if (!file?.url) return null;

    return {
      id: `pixabay-video-${video.id}`,
      provider: 'pixabay',
      type: 'video',
      isVideo: true,
      thumb:
        video.picture_id
          ? `https://i.vimeocdn.com/video/${video.picture_id}_640x360.jpg`
          : '',
      preview: file.url,
      downloadUrl: file.url,
      pageUrl: video.pageURL || '',
      author: safeText(video.user) || 'Pixabay contributor',
      authorUrl:
        video.user_id && video.user
          ? `https://pixabay.com/users/${encodeURIComponent(String(video.user).toLowerCase().replace(/\s+/g, '-'))}-${video.user_id}/`
          : '',
      width: Number(file.width) || null,
      height: Number(file.height) || null,
      duration: Number(video.duration) || null,
      alt: safeText(video.tags),
      extension: guessExtension(file.url, 'mp4'),
      rasterPreviewOnly: false
    };
  }

  function choosePixabayVideoFile(videos) {
    const candidates = [
      videos.large,
      videos.medium,
      videos.small,
      videos.tiny
    ].filter(item => item?.url);

    return candidates[0] || null;
  }

  // ============================================================
  // RESULT RENDERING
  // ============================================================

  function renderItems(items, append) {
    emptyState.style.display = 'none';

    if (!append) {
      resultsGrid.innerHTML = '';
    }

    items.forEach(item => {
      resultsGrid.appendChild(createMediaCard(item));
    });
  }

  function createMediaCard(item) {
    const card = GDI.createElement('article', {
      styles: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
        overflow: 'hidden',
        border: '1px solid var(--gdi-border)',
        borderRadius: '12px',
        background: 'var(--gdi-surface)',
        boxShadow: '0 2px 7px rgba(0,0,0,.035)'
      }
    });

    const previewButton = document.createElement('button');
    previewButton.type = 'button';
    previewButton.title = 'Open preview';
    previewButton.style.cssText = [
      'position:relative',
      'display:block',
      'width:100%',
      'height:170px',
      'padding:0',
      'border:0',
      'overflow:hidden',
      'background:var(--gdi-surface-tertiary)',
      'cursor:zoom-in'
    ].join(';');

    if (item.thumb) {
      const image = document.createElement('img');
      image.src = item.thumb;
      image.alt = item.alt || '';
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      image.style.cssText =
        'display:block;width:100%;height:100%;object-fit:cover;transition:transform .25s ease;';

      previewButton.addEventListener('mouseenter', () => {
        image.style.transform = 'scale(1.035)';
      });

      previewButton.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1)';
      });

      image.addEventListener('error', () => {
        image.style.display = 'none';
        previewButton.appendChild(makePreviewFallback(item));
      });

      previewButton.appendChild(image);
    } else {
      previewButton.appendChild(makePreviewFallback(item));
    }

    const providerBadge = GDI.createElement('span', {
      styles: {
        position: 'absolute',
        top: '8px',
        left: '8px',
        padding: '4px 7px',
        borderRadius: '999px',
        background: 'rgba(2,6,23,.72)',
        color: '#FFFFFF',
        fontSize: '9px',
        fontWeight: '900',
        textTransform: 'uppercase',
        backdropFilter: 'blur(5px)'
      },
      text: item.provider
    });

    const typeBadge = GDI.createElement('span', {
      styles: {
        position: 'absolute',
        top: '8px',
        right: '8px',
        padding: '4px 7px',
        borderRadius: '999px',
        background: 'rgba(2,6,23,.72)',
        color: '#FFFFFF',
        fontSize: '9px',
        fontWeight: '800',
        backdropFilter: 'blur(5px)'
      },
      text:
        item.isVideo
          ? '▶ Video'
          : item.type === 'vector'
            ? '✒ Vector'
            : item.type === 'illustration'
              ? '🎨 Illustration'
              : '📷 Photo'
    });

    previewButton.append(providerBadge, typeBadge);

    if (item.isVideo) {
      const play = GDI.createElement('div', {
        styles: {
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(2,6,23,.72)',
          color: '#FFFFFF',
          fontSize: '20px',
          pointerEvents: 'none',
          backdropFilter: 'blur(5px)'
        },
        text: '▶'
      });

      previewButton.appendChild(play);
    }

    previewButton.addEventListener('click', () => {
      openLightbox(item);
    });

    const meta = GDI.createElement('div', {
      styles: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '11px',
        flex: '1'
      }
    });

    const authorRow = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        alignItems: 'center'
      }
    });

    const authorBtn = document.createElement('button');
    authorBtn.type = 'button';
    authorBtn.textContent = `👤 ${item.author}`;
    authorBtn.title = item.authorUrl
      ? 'Open creator profile'
      : item.author;

    authorBtn.style.cssText = [
      'min-width:0',
      'max-width:72%',
      'padding:0',
      'border:0',
      'background:transparent',
      'color:var(--gdi-text-secondary)',
      'font:800 11px system-ui,sans-serif',
      'white-space:nowrap',
      'overflow:hidden',
      'text-overflow:ellipsis',
      'text-align:left',
      item.authorUrl ? 'cursor:pointer' : 'cursor:default'
    ].join(';');

    if (item.authorUrl) {
      authorBtn.addEventListener('click', () => safeOpen(item.authorUrl));
    }

    const dimensions = GDI.createElement('span', {
      styles: {
        flexShrink: '0',
        fontSize: '9px',
        color: 'var(--gdi-text-muted)'
      },
      text: getDimensionsText(item)
    });

    authorRow.append(authorBtn, dimensions);

    const description = GDI.createElement('div', {
      styles: {
        minHeight: '28px',
        fontSize: '10px',
        lineHeight: '1.4',
        color: 'var(--gdi-text-muted)',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: '2',
        overflow: 'hidden'
      },
      text:
        item.rasterPreviewOnly
          ? 'Vector listing · API provides a raster preview. Visit the source page for the original vector asset.'
          : item.alt || buildCreditText(item)
    });

    const buttons = GDI.createElement('div', {
      styles: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
        gap: '6px',
        marginTop: 'auto'
      }
    });

    const sourceBtn = GDI.createButton('Source', () => {
      safeOpen(item.pageUrl || providerInfo[item.provider].url);
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: true
    });

    const previewBtn = GDI.createButton('Preview', () => {
      openLightbox(item);
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: true
    });

    const creditBtn = GDI.createButton('Copy Credit', () => {
      copyText(
        buildCreditText(item),
        'Attribution copied.'
      );
    }, {
      variant: 'secondary',
      size: 'sm',
      fullWidth: true
    });

    const downloadBtn = GDI.createButton(
      item.rasterPreviewOnly ? '⬇ Preview' : '⬇ Download',
      () => downloadMedia(item, downloadBtn),
      {
        variant: 'primary',
        size: 'sm',
        fullWidth: true
      }
    );

    buttons.append(
      sourceBtn,
      previewBtn,
      creditBtn,
      downloadBtn
    );

    meta.append(
      authorRow,
      description,
      buttons
    );

    card.append(
      previewButton,
      meta
    );

    return card;
  }

  function makePreviewFallback(item) {
    return GDI.createElement('div', {
      styles: {
        position: 'absolute',
        inset: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '6px',
        color: 'var(--gdi-text-muted)',
        fontSize: '11px'
      },
      html: `
        <div style="font-size:34px;">${item.isVideo ? '🎥' : '🖼️'}</div>
        <div>Preview unavailable</div>
      `
    });
  }

  function getDimensionsText(item) {
    const dimensions =
      item.width && item.height
        ? `${item.width}×${item.height}`
        : '';

    const duration =
      item.isVideo && item.duration
        ? `${formatDuration(item.duration)}`
        : '';

    return [dimensions, duration]
      .filter(Boolean)
      .join(' · ');
  }

  function formatDuration(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const mins = Math.floor(total / 60);
    const secs = total % 60;

    return mins
      ? `${mins}:${String(secs).padStart(2, '0')}`
      : `${secs}s`;
  }

  function buildCreditText(item) {
    const provider = providerInfo[item.provider]?.name || item.provider;

    if (item.pageUrl) {
      return `${item.isVideo ? 'Video' : 'Media'} by ${item.author} on ${provider}: ${item.pageUrl}`;
    }

    return `${item.isVideo ? 'Video' : 'Media'} by ${item.author} on ${provider}`;
  }

  // ============================================================
  // LIGHTBOX
  // ============================================================

  function openLightbox(item) {
    const overlay = GDI.createElement('div', {
      styles: {
        position: 'fixed',
        inset: '0',
        zIndex: '99999',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px',
        background: 'rgba(2,6,23,.94)',
        backdropFilter: 'blur(10px)'
      }
    });

    overlay.classList.add('gdi-pointer-auto');

    const panel = GDI.createElement('div', {
      styles: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: 'min(1100px,94vw)',
        maxHeight: '92vh'
      }
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.title = 'Close preview';
    closeBtn.style.cssText = [
      'position:absolute',
      'right:0',
      'top:-38px',
      'width:32px',
      'height:32px',
      'border:1px solid rgba(255,255,255,.25)',
      'border-radius:50%',
      'background:rgba(15,23,42,.88)',
      'color:#fff',
      'cursor:pointer',
      'z-index:2'
    ].join(';');

    const mediaWrap = GDI.createElement('div', {
      styles: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: '1',
        minHeight: '260px',
        maxHeight: '76vh',
        overflow: 'hidden',
        borderRadius: '12px',
        background: '#020617'
      }
    });

    if (item.isVideo) {
      const video = document.createElement('video');
      video.src = item.preview || item.downloadUrl;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.style.cssText =
        'display:block;max-width:100%;max-height:76vh;object-fit:contain;outline:none;';
      mediaWrap.appendChild(video);
    } else {
      const image = document.createElement('img');
      image.src = item.preview || item.downloadUrl;
      image.alt = item.alt || '';
      image.style.cssText =
        'display:block;max-width:100%;max-height:76vh;object-fit:contain;';
      mediaWrap.appendChild(image);
    }

    const infoRow = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '10px',
        alignItems: 'center',
        flexWrap: 'wrap',
        color: '#CBD5E1'
      }
    });

    const caption = GDI.createElement('div', {
      styles: {
        fontSize: '11px',
        lineHeight: '1.45'
      },
      text: `${item.author} · ${providerInfo[item.provider]?.name || item.provider}${getDimensionsText(item) ? ` · ${getDimensionsText(item)}` : ''}`
    });

    const lightboxActions = GDI.createElement('div', {
      styles: {
        display: 'flex',
        gap: '6px',
        flexWrap: 'wrap'
      }
    });

    lightboxActions.append(
      GDI.createButton('Source', () => {
        safeOpen(item.pageUrl || providerInfo[item.provider].url);
      }, {
        variant: 'secondary',
        size: 'sm',
        fullWidth: false
      }),
      GDI.createButton('Copy Credit', () => {
        copyText(buildCreditText(item), 'Attribution copied.');
      }, {
        variant: 'secondary',
        size: 'sm',
        fullWidth: false
      }),
      GDI.createButton(
        item.rasterPreviewOnly ? 'Download Preview' : 'Download',
        event => {
          downloadMedia(
            item,
            event?.currentTarget || null
          );
        },
        {
          variant: 'primary',
          size: 'sm',
          fullWidth: false
        }
      )
    );

    infoRow.append(caption, lightboxActions);

    panel.append(
      closeBtn,
      mediaWrap,
      infoRow
    );

    overlay.appendChild(panel);

    const root =
      GDI.ShadowRoot ||
      document.body;

    root.appendChild(overlay);

    const close = () => {
      overlay.querySelectorAll('video').forEach(video => {
        try {
          video.pause();
          video.removeAttribute('src');
          video.load();
        } catch (error) {}
      });

      overlay.remove();
      document.removeEventListener('keydown', onKeydown);
    };

    const onKeydown = event => {
      if (event.key === 'Escape') {
        close();
      }
    };

    closeBtn.addEventListener('click', close);

    overlay.addEventListener('click', event => {
      if (event.target === overlay) {
        close();
      }
    });

    document.addEventListener('keydown', onKeydown);
  }

  // ============================================================
  // DOWNLOAD
  // ============================================================

  async function downloadMedia(item, button) {
    if (!item.downloadUrl) {
      toast('No downloadable media URL is available.', 'warning');
      return;
    }

    const originalText = button?.textContent || '';

    if (button) {
      button.disabled = true;
      button.textContent = '⏳';
    }

    try {
      const response = await fetch(item.downloadUrl, {
        mode: 'cors'
      });

      if (!response.ok) {
        throw new Error(`Download request returned ${response.status}`);
      }

      const blob = await response.blob();

      if (!blob.size) {
        throw new Error('Downloaded file was empty');
      }

      const extension =
        extensionFromMime(blob.type) ||
        item.extension ||
        (item.isVideo ? 'mp4' : 'jpg');

      const filename =
        `${item.provider}-${item.type}-${sanitizeFilename(item.author)}-${Date.now()}.${extension}`;

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      triggerDownloadAnchor(anchor);

      setTimeout(() => URL.revokeObjectURL(url), 5000);

      toast('Download started.', 'success');
    } catch (error) {
      console.warn('Direct media download failed, opening source URL instead:', error);

      toast(
        'Direct browser download was blocked by the media host. Opening the media URL instead.',
        'warning'
      );

      safeOpen(item.downloadUrl);
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  }

  function extensionFromMime(mime) {
    const clean = String(mime || '').split(';')[0].toLowerCase();

    const map = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/gif': 'gif',
      'image/svg+xml': 'svg',
      'video/mp4': 'mp4',
      'video/webm': 'webm'
    };

    return map[clean] || '';
  }

  function guessExtension(url, fallback) {
    try {
      const path = new URL(url).pathname;
      const match = path.match(/\.([a-z0-9]{2,5})$/i);
      return match?.[1]?.toLowerCase() || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function sanitizeFilename(value) {
    return safeText(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'media';
  }

  // ============================================================
  // PAGINATION
  // ============================================================

  function changePage(delta) {
    if (state.loading) return;

    const nextPage = state.page + delta;

    if (nextPage < 1) return;
    if (delta > 0 && !state.hasNext) return;

    state.page = nextPage;

    // Keep current controls synchronized with the state.
    queryInput.value = state.query;
    sourceSelect.value = state.source;
    typeSelect.value = state.type;
    orientationSelect.value = state.orientation;
    orderSelect.value = state.order;
    pageSizeSelect.value = String(state.perPage);

    runSearch(false, false);

    resultsShell.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function updatePagination() {
    if (!state.results.length) {
      paginationBar.style.display = 'none';
      return;
    }

    paginationBar.style.display = 'flex';

    prevBtn.disabled =
      state.loading ||
      state.page <= 1;

    nextBtn.disabled =
      state.loading ||
      !state.hasNext;

    loadMoreBtn.disabled =
      state.loading ||
      !state.hasNext;

    pageLabel.textContent =
      state.total !== null
        ? `Page ${state.page} · ${state.total.toLocaleString()} total`
        : `Page ${state.page}`;
  }

  // ============================================================
  // EMPTY / ERROR / CLEAR
  // ============================================================

  function showNoResults() {
    resultsGrid.innerHTML = '';
    emptyState.style.display = 'flex';

    emptyState.innerHTML = `
      <div style="max-width:420px;padding:32px 20px;">
        <div style="font-size:42px;margin-bottom:10px;">🔎</div>
        <div style="font-size:15px;font-weight:900;color:var(--gdi-text-primary);">No matching media</div>
        <div style="font-size:11px;line-height:1.55;margin-top:6px;">
          Try a shorter keyword, different media type, or broader orientation.
        </div>
      </div>
    `;

    paginationBar.style.display = 'none';
  }

  function showErrorState(message) {
    resultsGrid.innerHTML = '';
    emptyState.style.display = 'flex';

    const wrap = GDI.createElement('div', {
      styles: {
        maxWidth: '480px',
        padding: '32px 20px'
      }
    });

    wrap.append(
      GDI.createElement('div', {
        styles: {
          fontSize: '42px',
          marginBottom: '10px'
        },
        text: '⚠️'
      }),
      GDI.createElement('div', {
        styles: {
          fontSize: '15px',
          fontWeight: '900',
          color: 'var(--gdi-text-primary)'
        },
        text: 'Search could not be completed'
      }),
      GDI.createElement('div', {
        styles: {
          fontSize: '11px',
          lineHeight: '1.55',
          marginTop: '6px',
          color: 'var(--gdi-text-muted)'
        },
        text: message
      })
    );

    emptyState.innerHTML = '';
    emptyState.appendChild(wrap);
    paginationBar.style.display = 'none';
  }

  function clearSearch() {
    if (state.controller) {
      state.controller.abort();
    }

    queryInput.value = '';
    state.query = '';
    state.page = 1;
    state.total = null;
    state.hasNext = false;
    state.results = [];
    state.loading = false;

    resultsGrid.innerHTML = '';
    paginationBar.style.display = 'none';

    emptyState.style.display = 'flex';
    emptyState.innerHTML = `
      <div style="max-width:420px;padding:32px 20px;">
        <div style="font-size:44px;margin-bottom:10px;opacity:.65;">🖼️</div>
        <div style="font-size:15px;font-weight:900;color:var(--gdi-text-primary);">Search free stock media</div>
        <div style="font-size:11px;line-height:1.55;margin-top:6px;">
          Search Pexels for photos/videos or Pixabay for photos, videos, illustrations, and vector listings.
        </div>
      </div>
    `;

    setStatus('⚪', 'Search cleared.', 'var(--gdi-text-muted)');
    queryInput.focus();
  }

  // ============================================================
  // MODAL
  // ============================================================

  advancedWorkspaceModal('Stock Media Explorer Pro', content, {
    width: '1180px',
    maxWidth: '96vw'
  });
}


// ==================== TOOL: ON-PAGE IMAGE ANALYZER PRO ====================
function toolImageAnalyzer() {
  const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',minHeight:'0',gap:'12px'}});
  content.append(GDI.createToolHeader('On-Page Image Audit','Review image accessibility, declared dimensions and loading hints on the current rendered page.','var(--gdi-primary-gradient)'));
  const cards=GDI.createElement('div',{attrs:{className:'adv-audit-grid'}});
  const toolbar=GDI.createElement('div',{attrs:{className:'adv-toolbar'}});
  const search=GDI.createElement('input',{attrs:{type:'search',placeholder:'Search image URL or alt text', 'aria-label':'Search images'},styles:{flex:'1',minWidth:'140px',padding:'8px 10px',border:'1px solid var(--gdi-border)',background:'var(--gdi-surface-secondary)',color:'var(--gdi-text-primary)'}});
  const filter=GDI.createElement('select',{attrs:{'aria-label':'Image audit filter'},styles:{padding:'8px',border:'1px solid var(--gdi-border)',background:'var(--gdi-surface)',color:'var(--gdi-text-primary)'}});
  [['all','All images'],['missing','Missing alt attribute'],['empty','Empty alt (review)'],['dims','Missing dimensions'],['lazy','Lazy loading'],['broken','Failed to load']].forEach(([v,t])=>filter.append(new Option(t,v)));
  let rows=[],page=1,highlighted=false; const pageSize=25;
  const auditTable=GDI.createElement('div',{attrs:{className:'adv-audit-table gdi-scrollbar'}});
  const footer=GDI.createElement('div',{attrs:{className:'adv-audit-footer'}});
  const count=GDI.createElement('span',{attrs:{'aria-live':'polite'}});
  const prev=GDI.createButton('Previous',()=>{page--;render();},{variant:'secondary',size:'sm',fullWidth:false});
  const next=GDI.createButton('Next',()=>{page++;render();},{variant:'secondary',size:'sm',fullWidth:false});
  footer.append(count,prev,next);
  const notice=GDI.createElement('div',{attrs:{className:'adv-guide'},text:'Empty alt text may be intentional for decorative images. Missing width/height attributes are a review signal, not proof of layout shift. Loading hints are not a performance score.'});
  const highlight=GDI.createButton('Highlight missing alt',()=>{highlighted=!highlighted;applyHighlights();},{variant:'secondary',size:'sm',fullWidth:false});
  function clearHighlights(){document.querySelectorAll('[data-gdi-image-audit-v63]').forEach(el=>el.removeAttribute('data-gdi-image-audit-v63'));document.getElementById('gdi-image-audit-style-v63')?.remove();}
  function applyHighlights(){clearHighlights();if(highlighted){const style=document.createElement('style');style.id='gdi-image-audit-style-v63';style.textContent='[data-gdi-image-audit-v63]{outline:3px dashed #dc2626!important;outline-offset:-3px!important}';(document.head||document.documentElement).append(style);rows.filter(r=>r.missing&&r.el.isConnected).forEach(r=>r.el.setAttribute('data-gdi-image-audit-v63',''));}highlight.textContent=highlighted?'Remove highlights':'Highlight missing alt';highlight.setAttribute('aria-pressed',String(highlighted));}
  function scan(){rows=Array.from(document.images).map((el,i)=>{const alt=el.getAttribute('alt');const width=el.getAttribute('width'),height=el.getAttribute('height');return {el,index:i+1,url:el.currentSrc||el.getAttribute('src')||'',alt,missing:alt===null,empty:alt!==null&&!alt.trim(),dims:!(Number(width)>0&&Number(height)>0),width,height,naturalWidth:el.naturalWidth,naturalHeight:el.naturalHeight,lazy:el.getAttribute('loading')==='lazy',broken:el.complete&&!!(el.currentSrc||el.getAttribute('src'))&&!el.naturalWidth};});page=1;cards.replaceChildren();[['Total images',rows.length,'#2563eb'],['Missing alt',rows.filter(r=>r.missing).length,'#dc2626'],['Empty alt',rows.filter(r=>r.empty).length,'#d97706'],['Missing dimensions',rows.filter(r=>r.dims).length,'#8b5cf6'],['Lazy loading',rows.filter(r=>r.lazy).length,'#059669']].forEach(([label,value,tone])=>{const card=GDI.createElement('div',{attrs:{className:'adv-audit-card'}});card.style.setProperty('--metric-tone',tone);card.append(GDI.createElement('b',{text:String(value)}),GDI.createElement('span',{text:label}));cards.append(card);});applyHighlights();render();}
  function matching(){const q=search.value.trim().toLowerCase();return rows.filter(r=>(filter.value==='all'||r[filter.value])&&(!q||`${r.url} ${r.alt??''}`.toLowerCase().includes(q)));}
  function render(){const list=matching(),pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.max(1,Math.min(page,pages));auditTable.replaceChildren();count.textContent=`${list.length} of ${rows.length} images · Page ${page} of ${pages}`;prev.disabled=page===1;next.disabled=page===pages;if(!list.length){auditTable.append(GDI.createElement('div',{styles:{padding:'30px',textAlign:'center',color:'var(--gdi-text-muted)'},text:'No matching images.'}));return;}const table=document.createElement('table');table.style.cssText='width:100%;text-align:left';const head=table.createTHead().insertRow();['Image / URL','Alt text','Declared size','Natural size','Loading','Find'].forEach(t=>{const th=document.createElement('th');th.scope='col';th.textContent=t;head.append(th);});const body=table.createTBody();list.slice((page-1)*pageSize,page*pageSize).forEach(r=>{const tr=body.insertRow();const cell=tr.insertCell();cell.style.maxWidth='260px';const name=document.createElement('div');name.textContent=r.url.startsWith('data:')?'Embedded image (data URI)':(r.url||'No source');name.title=r.url.startsWith('data:')?'Embedded image':r.url;cell.append(name);tr.insertCell().textContent=r.missing?'Missing attribute':r.empty?'Empty — review':r.alt;tr.insertCell().textContent=r.dims?'Not declared':`${r.width} × ${r.height}`;tr.insertCell().textContent=r.naturalWidth?`${r.naturalWidth} × ${r.naturalHeight}`:'Unknown';tr.insertCell().textContent=r.broken?'Failed':r.lazy?'Lazy':'Default / eager';const locate=GDI.createButton('Locate',()=>{if(!r.el.isConnected){GDI.showNotification('Image is no longer on the page. Refresh the audit.','warning');return;}r.el.scrollIntoView({block:'center',behavior:'auto'});instance.close();},{size:'sm',variant:'secondary',fullWidth:false});tr.insertCell().append(locate);});auditTable.append(table);}
  const refresh=GDI.createButton('Refresh audit',scan,{variant:'primary',size:'sm',fullWidth:false});
  const exp=GDI.createButton('Export filtered CSV',()=>{const headers=['URL','Alt','Alt state','Width attribute','Height attribute','Natural width','Natural height','Loading','Failed'];const data=matching().map(r=>[r.url,r.alt??'',r.missing?'missing':r.empty?'empty':'present',r.width,r.height,r.naturalWidth,r.naturalHeight,r.lazy?'lazy':'default',r.broken?'yes':'no']);const blob=new Blob(['\ufeff'+[headers,...data].map(r=>r.map(advancedCsvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='page-image-audit.csv';triggerDownloadAnchor(a);setTimeout(()=>URL.revokeObjectURL(url),5000);},{variant:'secondary',size:'sm',fullWidth:false});
  toolbar.append(search,filter,refresh,highlight,exp);search.addEventListener('input',()=>{page=1;render();});filter.addEventListener('change',()=>{page=1;render();});content.append(cards,toolbar,notice,auditTable,footer);
  const instance=advancedWorkspaceModal('On-Page Image Audit',content,{width:'1140px',maxWidth:'96vw',onClose:clearHighlights});scan();
}


// ==================== ADVANCED SEO TEXT COMPARE TOOL ====================

function advancedSEOCompare(contextInfo = {}) {
  // ============================================================
  // ADVANCED SEO CONTENT COMPARE PRO
  // Local, heuristic content comparison:
  // - weighted topical similarity
  // - competitor topic / phrase gaps
  // - readability estimates
  // - structure comparison
  // - target-keyword checks
  // - safe CSV / JSON export
  // ============================================================

  const DEBOUNCE_MS = 350;
  const MAX_ANALYSIS_CHARS = 250000;
  const diffOptions = {mode:'word',view:'split',case:false,space:false};
  let currentDiff = null, changeIndex = 0;
  const initialSelection = String(contextInfo.selectionText || window.getSelection()?.toString() || '');

  let debounceTimer = null;
  let syncScroll = true;
  let syncingScroll = false;
  let activeTab = 'overview';
  let lastResults = null;

  const STOP_WORDS = new Set([
    'a','about','above','after','again','against','all','am','an','and','any','are','as','at',
    'be','because','been','before','being','below','between','both','but','by',
    'can','could',
    'did','do','does','doing','down','during',
    'each',
    'few','for','from','further',
    'had','has','have','having','he','her','here','hers','herself','him','himself','his','how',
    'i','if','in','into','is','it','its','itself',
    'just',
    'me','more','most','my','myself',
    'no','nor','not','now',
    'of','off','on','once','only','or','other','our','ours','ourselves','out','over','own',
    'same','she','should','so','some','such',
    'than','that','the','their','theirs','them','themselves','then','there','these','they',
    'this','those','through','to','too',
    'under','until','up',
    'very',
    'was','we','were','what','when','where','which','while','who','whom','why','will','with',
    'would',
    'you','your','yours','yourself','yourselves'
  ]);

  const ENTITY_STARTER_WORDS = new Set([
    'The','This','That','These','Those','A','An','And','But','For','So','If','When','While',
    'How','Why','What','Where','Who','Which','Your','Our','Their','My','His','Her','Its',
    'In','On','At','From','To','With','Without','After','Before','During','As','By'
  ]);

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      minHeight: '0',
      gap: '10px',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.classList.add('tc-workspace');
  content.appendChild(GDI.createToolHeader(
    'Text Compare Pro',
    'Compare original and revised text, or audit your content against a reference. All analysis runs locally.',
    'var(--gdi-primary-gradient)'
  ));

  // ============================================================
  // TOP TOOLBAR
  // ============================================================

  const headerToolbar = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '7px',
      flexWrap: 'wrap',
      alignItems: 'center',
      padding: '0 2px',
      flexShrink: '0'
    }
  });

  const swapBtn = GDI.createButton('Swap A / B', swapPanels, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const syncScrollToggle = GDI.createToggle({
    label: 'Sync Scroll',
    checked: true,
    onChange: value => {
      syncScroll = Boolean(value);
    }
  });

  syncScrollToggle.wrapper.style.margin = '0';

  const targetWrap = GDI.createElement('div', {
    styles: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      flex: '1 1 250px',
      minWidth: '220px'
    }
  });

  const targetLabel = GDI.createElement('span', {
    styles: {
      flexShrink: '0',
      fontSize: '10px',
      fontWeight: '900',
      color: 'var(--gdi-text-secondary)'
    },
    text: 'Target keyword'
  });

  const targetKeywordInput = document.createElement('input');
  targetKeywordInput.type = 'search';
  targetKeywordInput.placeholder = 'Optional target keyword / phrase';
  targetKeywordInput.autocomplete = 'off';
  targetKeywordInput.style.cssText = [
    'width:100%',
    'padding:8px 9px',
    'border:1px solid var(--gdi-border)',
    'border-radius:8px',
    'background:var(--gdi-surface-secondary)',
    'color:var(--gdi-text-primary)',
    'font:600 11px system-ui,sans-serif',
    'outline:none'
  ].join(';');

  targetWrap.append(targetLabel, targetKeywordInput);

  const copyBriefBtn = GDI.createButton('Copy SEO brief', copyContentBrief, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const exportCsvBtn = GDI.createButton('CSV', () => exportResults('csv'), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const exportJsonBtn = GDI.createButton('JSON', () => exportResults('json'), {
    variant: 'primary',
    size: 'sm',
    fullWidth: false
  });

  const editorToggle = GDI.createButton('Focus results', () => {
    const hidden = mainArea.hidden; mainArea.hidden = !hidden; editorToggle.textContent = hidden ? 'Focus results' : 'Show editors';
    resultsArea.style.flex = hidden ? '1 1 53%' : '1 1 auto';
  }, {variant:'secondary',size:'sm',fullWidth:false});
  headerToolbar.append(
    editorToggle,
    swapBtn,
    syncScrollToggle.wrapper,
    targetWrap,
    copyBriefBtn,
    exportCsvBtn,
    exportJsonBtn
  );

  // ============================================================
  // EDITORS
  // ============================================================

  const mainArea = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))',
      gap: '10px',
      flex: '1',
      minHeight: '180px',
      overflow: 'hidden'
    }
  });

  const leftPanel = buildComparePanel('left', 'A · Original / Your content', 'var(--gdi-primary)');
  const rightPanel = buildComparePanel('right', 'B · Revised / Reference', '#0d9488');

  mainArea.append(leftPanel, rightPanel);

  // ============================================================
  // RESULTS AREA
  // ============================================================

  const resultsArea = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      flex: '1 1 53%',
      minHeight: '220px',
      overflow: 'hidden',
      border: '1px solid var(--gdi-border)',
      borderRadius: window.DESIGN_TOKENS?.radii?.xl || '14px',
      background: 'var(--gdi-surface)',
      boxShadow: '0 -3px 14px rgba(0,0,0,.035)'
    }
  });

  const tabBar = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '2px',
      alignItems: 'center',
      overflowX: 'auto',
      flexShrink: '0',
      padding: '0 10px',
      borderBottom: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface-secondary)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const tabs = [
    ['overview', 'Overview'],
    ['diff', 'Text differences'],
    ['topics', 'Topics & gaps'],
    ['readability', 'Readability'],
    ['structure', 'Structure']
  ];

  const tabButtons = {};

  tabs.forEach(([id, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.tcTab = id;
    button.setAttribute('aria-pressed','false');
    button.textContent = label;
    button.style.cssText = [
      'padding:11px 12px',
      'border:0',
      'border-bottom:3px solid transparent',
      'background:transparent',
      'color:var(--gdi-text-secondary)',
      'font:700 13px system-ui,sans-serif',
      'white-space:nowrap',
      'cursor:pointer'
    ].join(';');

    button.addEventListener('click', () => switchTab(id));
    tabButtons[id] = button;
    tabBar.appendChild(button);
  });

  const scoreContainer = GDI.createElement('div', {
    styles: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      marginLeft: 'auto',
      paddingLeft: '8px',
      flexShrink: '0'
    }
  });

  const similarityBadge = GDI.createBadge('Similarity —', 'info');
  const coverageBadge = GDI.createBadge('Coverage —', 'info');

  scoreContainer.append(similarityBadge, coverageBadge);
  tabBar.appendChild(scoreContainer);

  const resultsContent = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '14px',
      background: 'var(--gdi-surface)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  resultsArea.append(tabBar, resultsContent);

  content.append(headerToolbar, mainArea, resultsArea);
  headerToolbar.classList.add('tc-top'); mainArea.classList.add('tc-editors'); resultsArea.classList.add('tc-results'); tabBar.classList.add('tc-tabs'); resultsContent.classList.add('tc-result-content');
  const studioStyle = document.createElement('style'); studioStyle.textContent = `.tc-workspace {font-size:14px;--tc-teal:#0d9488;min-width:0;}
.tc-workspace .tc-top {padding:8px 10px!important;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:12px;gap:8px!important;}
.tc-workspace .tc-editors[hidden]{display:none!important}
.tc-workspace .tc-editors{flex:1 1 40%!important;overflow:auto!important}
.tc-workspace .tc-panel{border-radius:12px!important;border-top:3px solid var(--gdi-primary)!important;min-width:0}
.tc-workspace .tc-right{border-top-color:var(--tc-teal)!important}
.tc-workspace .tc-panel-head{background:linear-gradient(110deg,color-mix(in srgb,var(--gdi-primary) 9%,var(--gdi-surface)),var(--gdi-surface-secondary))!important}
.tc-workspace .tc-right .tc-panel-head{background:linear-gradient(110deg,color-mix(in srgb,var(--tc-teal) 12%,var(--gdi-surface)),var(--gdi-surface-secondary))!important}
.tc-workspace .tc-panel textarea{width:100%;box-sizing:border-box;min-width:0;}
.tc-workspace .tc-results{border-radius:14px!important;min-width:0}
.tc-workspace .tc-tabs button{border-radius:7px 7px 0 0;min-height:40px}
.tc-workspace .tc-tabs button[aria-pressed=true]{background:var(--gdi-primary-light)}
.tc-workspace .tc-overview-card,.tc-workspace .tc-metric{border-top:3px solid var(--gdi-primary)!important;background:linear-gradient(145deg,color-mix(in srgb,var(--gdi-primary) 8%,var(--gdi-surface)),var(--gdi-surface))!important}
.tc-workspace .tc-card-1,.tc-workspace .tc-green{border-top-color:#0d9488!important}.tc-workspace .tc-card-2,.tc-workspace .tc-purple{border-top-color:#8b5cf6!important}.tc-workspace .tc-card-3,.tc-workspace .tc-red{border-top-color:#d97706!important}
.tc-workspace .tc-overview-card>div:first-child{font-size:11px!important}.tc-workspace .tc-overview-card>div:last-child{font-size:11px!important}
.tc-workspace .tc-diff{display:flex;flex-direction:column;gap:10px;min-width:0}
.tc-workspace .tc-diff-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:10px}
.tc-workspace .tc-metric{display:flex;flex-direction:column;gap:3px;padding:12px;border:1px solid var(--gdi-border);border-radius:11px;min-width:0}
.tc-workspace .tc-metric small{font-size:12px;font-weight:650;color:var(--gdi-text-secondary)}.tc-workspace .tc-metric strong{font-size:25px;line-height:1.15}.tc-workspace .tc-metric span,.tc-workspace .tc-help{font-size:11px;color:var(--gdi-text-secondary)}
.tc-workspace .tc-diff-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 10px;border:1px solid var(--gdi-border);border-radius:9px;background:var(--gdi-surface-secondary);font-size:12px}
.tc-workspace .tc-diff-toolbar label{display:flex;align-items:center;gap:6px;cursor:pointer;font-weight:600}
.tc-workspace .tc-diff-toolbar select,.tc-workspace .tc-diff-toolbar button{font:inherit;padding:6px 9px;color:var(--gdi-text-primary);background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:7px;cursor:pointer}
.tc-workspace .tc-spacer{flex:1}.tc-workspace .tc-nav span:first-child{display:flex;gap:10px}.tc-workspace .tc-key-add{color:var(--gdi-success)}.tc-workspace .tc-key-remove{color:var(--gdi-error)}
.tc-workspace .tc-diff-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:10px}.tc-workspace .tc-unified{grid-template-columns:minmax(0,1fr)}
.tc-workspace .tc-diff-grid section{min-width:0;overflow:hidden;border:1px solid var(--gdi-border);border-radius:11px;background:var(--gdi-surface)}
.tc-workspace .tc-diff-grid h3{font-size:13px;margin:0;padding:10px 12px;background:var(--gdi-surface-secondary);border-bottom:1px solid var(--gdi-border);color:var(--gdi-text-primary)}
.tc-workspace .tc-diff-grid pre{margin:0;padding:14px;white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.8 ui-monospace,SFMono-Regular,Menlo,monospace;max-height:340px;min-height:120px;overflow:auto;color:var(--gdi-text-primary);}
.tc-workspace .tc-diff-grid mark{border-radius:2px;color:var(--gdi-text-primary);white-space:pre-wrap;}
.tc-workspace .tc-diff-grid .tc-add{background:var(--gdi-success-light);text-decoration:underline;text-decoration-color:var(--gdi-success)}.tc-workspace .tc-diff-grid .tc-remove{background:var(--gdi-error-light);text-decoration:line-through;text-decoration-color:var(--gdi-error)}
.tc-workspace .tc-current{outline:2px solid var(--gdi-primary);outline-offset:1px;}.tc-workspace .tc-warning,.tc-workspace .tc-equal{margin:0;padding:10px 12px;border-radius:8px;font-size:12px;background:var(--gdi-warning-light);color:var(--gdi-text-primary)}.tc-workspace .tc-equal{background:var(--gdi-success-light)}.tc-workspace .tc-help{margin:0;line-height:1.5}

.tc-workspace .tc-result-content{overscroll-behavior:contain}
@media(max-width:700px){.tc-workspace.gdi-ui-workspace-content{min-height:760px!important;overflow:visible!important}.tc-workspace .tc-editors{min-height:270px!important}.tc-workspace .tc-panel{min-height:210px!important}.tc-workspace .tc-top{flex-wrap:wrap}.tc-workspace .tc-diff-grid{grid-template-columns:minmax(0,1fr)}}
`; content.prepend(studioStyle);
  resultsContent.addEventListener('change', e => {
    const key = {'tc-mode':'mode','tc-view':'view','tc-case':'case','tc-space':'space'}[e.target.id]; if (!key) return; diffOptions[key] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; renderResults(); resultsContent.querySelector('#'+e.target.id)?.focus();
  });
  resultsContent.addEventListener('click', e => {const id=e.target.closest('button')?.id;if(id==='tc-next')moveChange(1);if(id==='tc-prev')moveChange(-1);if(id==='tc-copy'){flushComparison();if(currentDiff)copyText(diffReport(),'Change report copied.');}});

  // ============================================================
  // PANEL BUILDER
  // ============================================================

  function buildComparePanel(side, titleText, accentColor) {
    const panel = GDI.createElement('section', {
      styles: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
        minHeight: '170px',
        overflow: 'hidden',
        border: '1px solid var(--gdi-border)',
        borderRadius: window.DESIGN_TOKENS?.radii?.lg || '12px',
        background: 'var(--gdi-surface)'
      }
    });

    const toolbar = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '7px',
        alignItems: 'center',
        flexWrap: 'wrap',
        padding: '8px 10px',
        flexShrink: '0',
        borderBottom: '1px solid var(--gdi-border)',
        background: 'var(--gdi-surface-secondary)'
      }
    });

    const title = GDI.createElement('strong', {
      styles: {
        fontSize: '14px',
        color: accentColor
      },
      text: titleText
    });

    panel.classList.add('tc-panel', `tc-${side}`); toolbar.classList.add('tc-panel-head');
    const controls = GDI.createElement('div', {
      styles: {
        display: 'flex',
        gap: '5px',
        alignItems: 'center',
        flexWrap: 'wrap'
      }
    });

    const sourceSelect = document.createElement('select');
    [
      ['paste', 'Paste / Type'],
      ['selection', 'Current Selection'],
      ['main', 'Main Page Content'],
      ['page', 'Entire Page Text'],
      ['headings', 'Headings Outline']
    ].forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      sourceSelect.appendChild(option);
    });

    sourceSelect.setAttribute('aria-label',`Text source ${side}`);
    sourceSelect.style.cssText = [
      'padding:6px 7px',
      'border:1px solid var(--gdi-border)',
      'border-radius:7px',
      'background:var(--gdi-surface)',
      'color:var(--gdi-text-primary)',
      'font:600 12px system-ui,sans-serif'
    ].join(';');

    const loadBtn = GDI.createButton('Load', () => loadPanelSource(side, sourceSelect.value), {
      variant: 'primary',
      size: 'sm',
      fullWidth: false
    });

    const importBtn = GDI.createButton('Import', () => fileInput.click(), {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });
    importBtn.title = 'Import TXT, Markdown, or HTML';

    const clearBtn = GDI.createButton('Clear', () => {
      textarea.value = '';
      fileInput.value = '';
      scheduleComparison();
    }, {
      variant: 'ghost',
      size: 'sm',
      fullWidth: false
    });

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.txt,.md,.markdown,.html,.htm,text/plain,text/markdown,text/html';
    fileInput.style.display = 'none';

    controls.append(sourceSelect, loadBtn, importBtn, clearBtn, fileInput);
    toolbar.append(title, controls);

    const textarea = document.createElement('textarea');
    textarea.id = `${side}-textarea`;
    textarea.setAttribute('aria-label', titleText);
    textarea.placeholder =
      side === 'left'
        ? 'Paste your content here…'
        : 'Paste competitor content here…';

    textarea.style.cssText = [
      'flex:1',
      'min-height:70px',
      'padding:12px',
      'border:0',
      'resize:none',
      'outline:none',
      'background:transparent',
      'color:var(--gdi-text-primary)',
      'font:14px/1.65 system-ui,sans-serif'
    ].join(';');
    textarea.className = 'gdi-scrollbar';

    const statsBar = GDI.createElement('div', {
      attrs: { id: `${side}-stats` },
      styles: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        flexShrink: '0',
        padding: '6px 10px',
        borderTop: '1px solid var(--gdi-border)',
        background: 'var(--gdi-surface-tertiary)',
        color: 'var(--gdi-text-secondary)',
        fontSize: '12px',
        fontWeight: '650'
      },
      text: '0 words'
    });

    textarea.addEventListener('input', scheduleComparison);

    textarea.addEventListener('scroll', () => {
      if (!syncScroll || syncingScroll) return;

      const otherSide = side === 'left' ? 'right' : 'left';
      const other = content.querySelector(`#${otherSide}-textarea`);

      if (!other) return;

      const maxThis = textarea.scrollHeight - textarea.clientHeight;
      const maxOther = other.scrollHeight - other.clientHeight;

      if (maxThis <= 0 || maxOther <= 0) return;

      syncingScroll = true;
      other.scrollTop = (textarea.scrollTop / maxThis) * maxOther;

      requestAnimationFrame(() => {
        syncingScroll = false;
      });
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      fileInput.value = '';

      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {toast('Choose a text file under 5 MB.','warning');return;}

      const reader = new FileReader();

      reader.onload = () => {
        textarea.value = extractImportedText(String(reader.result || ''), file.name);
        scheduleComparison();
        toast(`Loaded ${file.name}.`, 'success');
      };

      reader.onerror = () => toast('Could not read that file.', 'error');
      reader.readAsText(file);
    });

    panel.append(toolbar, textarea, statsBar);
    return panel;
  }

  // ============================================================
  // SOURCE LOADING
  // ============================================================

  function loadPanelSource(side, source) {
    const textarea = content.querySelector(`#${side}-textarea`);
    if (!textarea) return;

    if (source === 'paste') {
      textarea.focus();
      return;
    }

    let value = '';

    if (source === 'selection') {
      value = initialSelection;

      if (!value) {
        toast('No page text is currently selected.', 'warning');
        return;
      }
    }

    if (source === 'main') {
      value = extractPageText(true);
    }

    if (source === 'page') {
      value = extractPageText(false);
    }

    if (source === 'headings') {
      value = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6'))
        .map(heading => {
          const text = safeText(heading.textContent);
          return text ? `[${heading.tagName}] ${text}` : '';
        })
        .filter(Boolean)
        .join('\n');
    }

    textarea.value = value;
    scheduleComparison();

    if (value) {
      toast(`Loaded ${value.length.toLocaleString()} characters into Panel ${side === 'left' ? 'A' : 'B'}.`, 'success');
    }
  }

  function extractPageText(mainOnly) {
    const sourceRoot = mainOnly
      ? document.querySelector('main, article, [role="main"]') || document.body
      : document.body;

    if (!sourceRoot) return '';

    const clone = sourceRoot.cloneNode(true);

    clone.querySelectorAll(
      'script,style,noscript,svg,canvas,iframe,template,nav,footer,form,button,input,select,textarea'
    ).forEach(node => node.remove());

    clone.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(heading => {
      const text = safeText(heading.textContent);
      heading.textContent = text ? `[${heading.tagName}] ${text}` : '';
    });

    return String(clone.innerText || clone.textContent || '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function extractImportedText(raw, fileName) {
    const text = String(raw || '');
    const name = String(fileName || '').toLowerCase();

    const looksHtml = /\.(html?|xhtml)$/i.test(name);

    if (!looksHtml) return text;

    try {
      const doc = new DOMParser().parseFromString(text, 'text/html');

      doc.querySelectorAll(
        'script,style,noscript,svg,canvas,iframe,template,nav,footer,form'
      ).forEach(node => node.remove());

      doc.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(heading => {
        const value = safeText(heading.textContent);
        heading.textContent = value ? `[${heading.tagName}] ${value}` : '';
      });

      const root = doc.querySelector('main, article, [role="main"]') || doc.body;

      return String(root?.innerText || root?.textContent || '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    } catch (error) {
      return text;
    }
  }

  // ============================================================
  // GENERAL HELPERS
  // ============================================================

  function safeText(value) {
    return String(value ?? '').replace(/\s+/g, ' ').trim();
  }

  function esc(value) {
    const str = String(value ?? '');

    if (GDI.escapeHtml) return GDI.escapeHtml(str);

    return str.replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[char]));
  }

  function toast(message, type = 'info') {
    GDI.showNotification?.(message, type);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');

    anchor.href = url;
    anchor.download = filename;
    triggerDownloadAnchor(anchor);

    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  async function copyText(value, successMessage) {
    try {
      if (GDI.copyToClipboard) {
        await GDI.copyToClipboard(value);
      } else {
        await navigator.clipboard.writeText(value);
      }

      toast(successMessage || 'Copied.', 'success');
    } catch (error) {
      toast('Could not copy to clipboard.', 'error');
    }
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function round(value, digits = 1) {
    const factor = 10 ** digits;
    return Math.round(Number(value || 0) * factor) / factor;
  }

  // ============================================================
  // TOKENIZATION
  // ============================================================

  function getWords(text) {
    const lower = String(text || '').toLocaleLowerCase();

    try {
      return lower.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || [];
    } catch (error) {
      return lower.match(/[a-z0-9]+(?:['-][a-z0-9]+)*/g) || [];
    }
  }

  function getContentWords(text) {
    return getWords(text).filter(word => {
      return word.length > 2 && !STOP_WORDS.has(word);
    });
  }

  function getSentences(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];

    const matches = clean.match(/[^.!?]+(?:[.!?]+|$)/g) || [];

    return matches
      .map(sentence => sentence.trim())
      .filter(Boolean);
  }

  function getParagraphs(text) {
    const raw = String(text || '').trim();
    if (!raw) return [];

    const blocks = raw
      .split(/\n\s*\n+/)
      .map(block => block.trim())
      .filter(Boolean);

    if (blocks.length > 1) return blocks;

    return getSentences(raw);
  }

  function frequencyMap(words) {
    const map = new Map();

    words.forEach(word => {
      map.set(word, (map.get(word) || 0) + 1);
    });

    return map;
  }

  // ============================================================
  // READABILITY
  // ============================================================

  function countSyllables(word) {
    let clean = String(word || '')
      .toLowerCase()
      .replace(/[^a-z]/g, '');

    if (!clean) return 0;
    if (clean.length <= 3) return 1;

    clean = clean
      .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/i, '')
      .replace(/^y/, '');

    const groups = clean.match(/[aeiouy]{1,2}/g);
    return Math.max(1, groups ? groups.length : 1);
  }

  function calculateReadability(text) {
    const sentences = getSentences(text);
    const words = (String(text || '').match(/\b[a-zA-Z]+(?:['’-][a-zA-Z]+)?\b/g) || []);

    if (!words.length || !sentences.length) {
      return {
        flesch: 0,
        grade: 0,
        avgWordsPerSentence: 0,
        avgSyllablesPerWord: 0,
        longSentenceCount: 0,
        applicable: false
      };
    }

    const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0);
    const avgWPS = words.length / sentences.length;
    const avgSPW = syllables / words.length;

    const flesch = clamp(
      206.835 - (1.015 * avgWPS) - (84.6 * avgSPW),
      0,
      100
    );

    const grade = clamp(
      (0.39 * avgWPS) + (11.8 * avgSPW) - 15.59,
      0,
      20
    );

    const longSentenceCount = sentences.filter(sentence => {
      return getWords(sentence).length > 25;
    }).length;

    return {
      flesch: round(flesch, 1),
      grade: round(grade, 1),
      avgWordsPerSentence: round(avgWPS, 1),
      avgSyllablesPerWord: round(avgSPW, 2),
      longSentenceCount,
      applicable: true
    };
  }

  // ============================================================
  // STRUCTURE
  // ============================================================

  function extractStructure(text) {
    const raw = String(text || '');
    const headings = [];

    if (/<h[1-6]\b/i.test(raw)) {
      try {
        const doc = new DOMParser().parseFromString(raw, 'text/html');

        doc.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(heading => {
          const textValue = safeText(heading.textContent);

          if (textValue) {
            headings.push({
              level: Number(heading.tagName.slice(1)),
              text: textValue
            });
          }
        });
      } catch (error) {}
    }

    if (!headings.length) {
      raw.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();

        let match = trimmed.match(/^\[H([1-6])\]\s+(.+)/i);

        if (match) {
          headings.push({
            level: Number(match[1]),
            text: safeText(match[2])
          });
          return;
        }

        match = trimmed.match(/^(#{1,6})\s+(.+)/);

        if (match) {
          headings.push({
            level: match[1].length,
            text: safeText(match[2])
          });
        }
      });
    }

    const headingCounts = {
      1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
    };

    headings.forEach(item => {
      headingCounts[item.level] += 1;
    });

    const skips = [];

    for (let i = 1; i < headings.length; i++) {
      const previous = headings[i - 1].level;
      const current = headings[i].level;

      if (current > previous + 1) {
        skips.push({
          from: previous,
          to: current,
          text: headings[i].text
        });
      }
    }

    const paragraphs = getParagraphs(raw);
    const paragraphWordCounts = paragraphs.map(paragraph => getWords(paragraph).length);

    return {
      headings,
      headingCounts,
      headingSkips: skips,
      listItems: raw.split(/\r?\n/).filter(line =>
        /^\s*(?:[-*•]|\d+[.)])\s+\S/.test(line)
      ).length,
      questionCount: (raw.match(/\?/g) || []).length,
      paragraphs: paragraphs.length,
      avgParagraphWords: paragraphWordCounts.length
        ? round(
            paragraphWordCounts.reduce((sum, count) => sum + count, 0) /
            paragraphWordCounts.length,
            1
          )
        : 0
    };
  }

  // ============================================================
  // DOCUMENT ANALYSIS
  // ============================================================

  function analyzeDocument(originalText, targetKeyword) {
    const fullText = String(originalText || '');
    const truncated = fullText.length > MAX_ANALYSIS_CHARS;
    const text = truncated
      ? fullText.slice(0, MAX_ANALYSIS_CHARS)
      : fullText;

    const words = getWords(text);
    const contentWords = getContentWords(text);
    const sentences = getSentences(text);
    const paragraphs = getParagraphs(text);
    const termFreq = frequencyMap(contentWords);
    const structure = extractStructure(text);
    const readability = calculateReadability(text);

    const keywordRows = Array.from(termFreq.entries())
      .map(([word, count]) => ({
        word,
        count,
        density: words.length
          ? (count / words.length) * 100
          : 0
      }))
      .sort((a, b) => {
        if (b.count !== a.count) return b.count - a.count;
        return a.word.localeCompare(b.word);
      });

    const phrases = calculatePhrases(text, 40);
    const entities = extractCapitalizedTerms(text, 20);

    const lexicalDiversity = words.length
      ? new Set(words).size / words.length
      : 0;

    const avgWordLength = words.length
      ? words.reduce((sum, word) => sum + word.length, 0) / words.length
      : 0;

    const target = analyzeTargetKeyword(
      text,
      targetKeyword,
      structure.headings,
      words.length
    );

    return {
      originalChars: fullText.length,
      analyzedChars: text.length,
      truncated,
      text,
      words,
      contentWords,
      termFreq,
      sentences,
      paragraphs,
      keywordRows,
      phrases,
      entities,
      structure,
      readability,
      target,
      metrics: {
        charCount: fullText.length,
        analyzedCharCount: text.length,
        wordCount: words.length,
        contentWordCount: contentWords.length,
        sentenceCount: sentences.length,
        paragraphCount: paragraphs.length,
        uniqueWords: new Set(words).size,
        lexicalDiversity: round(lexicalDiversity * 100, 1),
        avgWordLength: round(avgWordLength, 1),
        readingTime: words.length
          ? Math.max(1, Math.ceil(words.length / 225))
          : 0
      }
    };
  }

  function calculatePhrases(text, topN = 30) {
    const words = getWords(text);
    const map = new Map();

    [2, 3].forEach(size => {
      for (let i = 0; i <= words.length - size; i++) {
        const slice = words.slice(i, i + size);

        if (
          slice.every(word => STOP_WORDS.has(word)) ||
          slice[0].length < 2 ||
          slice[slice.length - 1].length < 2
        ) {
          continue;
        }

        const phrase = slice.join(' ');

        // Require at least one substantial non-stop word.
        if (!slice.some(word => word.length > 3 && !STOP_WORDS.has(word))) {
          continue;
        }

        map.set(phrase, (map.get(phrase) || 0) + 1);
      }
    });

    return Array.from(map.entries())
      .filter(([, count]) => count >= 2)
      .map(([phrase, count]) => ({
        phrase,
        count,
        score: count * Math.log2(phrase.split(' ').length + 1)
      }))
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.count - a.count;
      })
      .slice(0, topN);
  }

  function extractCapitalizedTerms(text, topN = 20) {
    const raw = String(text || '');
    const map = new Map();

    let matches = [];

    try {
      matches =
        raw.match(
          /\b(?:[A-Z][\p{L}\p{N}'’.-]*|[A-Z]{2,})(?:\s+(?:[A-Z][\p{L}\p{N}'’.-]*|[A-Z]{2,})){0,3}\b/gu
        ) || [];
    } catch (error) {
      matches =
        raw.match(/\b(?:[A-Z][A-Za-z0-9'.-]*|[A-Z]{2,})(?:\s+(?:[A-Z][A-Za-z0-9'.-]*|[A-Z]{2,})){0,3}\b/g) || [];
    }

    matches.forEach(match => {
      let value = safeText(match);

      if (!value || value.length < 3) return;

      const parts = value.split(/\s+/);

      if (
        parts.length === 1 &&
        ENTITY_STARTER_WORDS.has(parts[0])
      ) {
        return;
      }

      if (ENTITY_STARTER_WORDS.has(parts[0]) && parts.length > 1) {
        value = parts.slice(1).join(' ');
      }

      if (value.length < 3) return;

      map.set(value, (map.get(value) || 0) + 1);
    });

    return Array.from(map.entries())
      .map(([term, count]) => ({ term, count }))
      .sort((a, b) => {
        if (b.count !== a.count) return b.count - a.count;
        return b.term.length - a.term.length;
      })
      .slice(0, topN);
  }

  // ============================================================
  // TARGET KEYWORD
  // ============================================================

  function analyzeTargetKeyword(text, targetKeyword, headings, totalWords) {
    const target = safeText(targetKeyword);

    if (!target) {
      return {
        keyword: '',
        count: 0,
        density: 0,
        inOpening: false,
        inHeading: false
      };
    }

    const lowerText = String(text || '').toLocaleLowerCase();
    const lowerTarget = target.toLocaleLowerCase();

    const count = countPhrase(lowerText, lowerTarget);
    const opening = getWords(text).slice(0, 120).join(' ');
    const headingText = headings.map(item => item.text.toLocaleLowerCase()).join(' ');

    return {
      keyword: target,
      count,
      density: totalWords
        ? round((count / totalWords) * 100, 2)
        : 0,
      inOpening: opening.includes(lowerTarget),
      inHeading: headingText.includes(lowerTarget)
    };
  }

  function countPhrase(text, phrase) {
    if (!phrase) return 0;

    let count = 0;
    let start = 0;

    while (true) {
      const index = text.indexOf(phrase, start);
      if (index === -1) break;

      count += 1;
      start = index + phrase.length;
    }

    return count;
  }

  // ============================================================
  // SIMILARITY + COVERAGE
  // ============================================================

  function calculateSimilarity(docA, docB) {
    const vocabulary = new Set([
      ...docA.termFreq.keys(),
      ...docB.termFreq.keys()
    ]);

    if (!vocabulary.size) {
      return {
        score: 0,
        cosine: 0,
        jaccard: 0,
        phraseOverlap: 0
      };
    }

    const vectorA = [];
    const vectorB = [];

    vocabulary.forEach(term => {
      const countA = docA.termFreq.get(term) || 0;
      const countB = docB.termFreq.get(term) || 0;

      const df = Number(countA > 0) + Number(countB > 0);

      // Smoothed IDF across the two compared documents.
      const idf = Math.log((2 + 1) / (df + 1)) + 1;

      const tfA = docA.contentWords.length
        ? countA / docA.contentWords.length
        : 0;

      const tfB = docB.contentWords.length
        ? countB / docB.contentWords.length
        : 0;

      vectorA.push(tfA * idf);
      vectorB.push(tfB * idf);
    });

    const cosine = cosineSimilarity(vectorA, vectorB);

    const setA = new Set(docA.termFreq.keys());
    const setB = new Set(docB.termFreq.keys());

    const intersection = Array.from(setA)
      .filter(term => setB.has(term))
      .length;

    const union = new Set([...setA, ...setB]).size;
    const jaccard = union ? intersection / union : 0;

    const phraseSetA = new Set(docA.phrases.slice(0, 20).map(item => item.phrase));
    const phraseSetB = new Set(docB.phrases.slice(0, 20).map(item => item.phrase));
    const phraseUnion = new Set([...phraseSetA, ...phraseSetB]);

    const phraseIntersection = Array.from(phraseSetA)
      .filter(phrase => phraseSetB.has(phrase))
      .length;

    const phraseOverlap = phraseUnion.size
      ? phraseIntersection / phraseUnion.size
      : 0;

    const score = clamp(
      (cosine * 0.70) +
      (jaccard * 0.20) +
      (phraseOverlap * 0.10),
      0,
      1
    );

    return {
      score: Math.round(score * 100),
      cosine: round(cosine * 100, 1),
      jaccard: round(jaccard * 100, 1),
      phraseOverlap: round(phraseOverlap * 100, 1)
    };
  }

  function cosineSimilarity(a, b) {
    let dot = 0;
    let normA = 0;
    let normB = 0;

    const length = Math.min(a.length, b.length);

    for (let i = 0; i < length; i++) {
      dot += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    if (!normA || !normB) return 0;

    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  function compareCoverage(docA, docB) {
    const competitorTerms = docB.keywordRows
      .filter(item => item.count >= 2 || item.density >= 0.35)
      .slice(0, 60)
      .map(item => {
        const countA = docA.termFreq.get(item.word) || 0;

        const densityA = docA.metrics.wordCount
          ? (countA / docA.metrics.wordCount) * 100
          : 0;

        const densityB = item.density;

        const ratio = densityB
          ? densityA / densityB
          : 0;

        const importance =
          densityB * Math.log2(item.count + 1);

        return {
          word: item.word,
          countA,
          countB: item.count,
          densityA,
          densityB,
          ratio,
          importance,
          status:
            countA === 0
              ? 'missing'
              : ratio < 0.55
                ? 'undercovered'
                : 'covered'
        };
      })
      .sort((a, b) => b.importance - a.importance);

    const totalImportance = competitorTerms.reduce(
      (sum, item) => sum + item.importance,
      0
    );

    const coveredImportance = competitorTerms.reduce((sum, item) => {
      return sum + item.importance * clamp(item.ratio, 0, 1);
    }, 0);

    const score = totalImportance
      ? Math.round((coveredImportance / totalImportance) * 100)
      : 0;

    const gaps = competitorTerms
      .filter(item => item.status !== 'covered')
      .slice(0, 25);

    const uniqueA = docA.keywordRows
      .filter(item => !(docB.termFreq.get(item.word) > 0))
      .slice(0, 20);

    const phraseSetA = new Set(
      docA.phrases.map(item => item.phrase)
    );

    const phraseGaps = docB.phrases
      .filter(item => !phraseSetA.has(item.phrase))
      .slice(0, 15);

    return {
      score,
      terms: competitorTerms,
      gaps,
      uniqueA,
      phraseGaps
    };
  }

  // ============================================================
  // RECOMMENDATIONS
  // ============================================================

  function buildRecommendations(data) {
    const recommendations = [];

    const a = data.a;
    const b = data.b;

    if (!a.metrics.wordCount) {
      recommendations.push({
        level: 'error',
        text: 'Panel A is empty. Add your content before using the comparison as an editing brief.'
      });

      return recommendations;
    }

    if (!b.metrics.wordCount) {
      recommendations.push({
        level: 'warning',
        text: 'Panel B is empty. Add competitor/reference content to calculate coverage gaps.'
      });

      return recommendations;
    }

    const wordRatio = b.metrics.wordCount
      ? a.metrics.wordCount / b.metrics.wordCount
      : 1;

    if (wordRatio < 0.7) {
      recommendations.push({
        level: 'warning',
        text:
          `Panel A is ${Math.round((1 - wordRatio) * 100)}% shorter than Panel B. Review whether the competitor covers useful subtopics you have not addressed; do not add words purely to match length.`
      });
    }

    if (data.coverage.score < 65 && data.coverage.gaps.length) {
      recommendations.push({
        level: 'error',
        text:
          `Topical coverage is ${data.coverage.score}%. Review high-priority gaps such as ${data.coverage.gaps.slice(0, 4).map(item => item.word).join(', ')} and add them only where they improve the page.`
      });
    } else if (data.coverage.score >= 85) {
      recommendations.push({
        level: 'success',
        text:
          `Panel A covers most of Panel B's recurring topical vocabulary (${data.coverage.score}% weighted coverage). Focus on originality, evidence, usefulness, and clearer presentation rather than repeating more terms.`
      });
    }

    if (
      a.readability.applicable &&
      b.readability.applicable &&
      a.readability.avgWordsPerSentence >
        b.readability.avgWordsPerSentence + 4
    ) {
      recommendations.push({
        level: 'warning',
        text:
          `Panel A averages ${a.readability.avgWordsPerSentence} words per sentence versus ${b.readability.avgWordsPerSentence}. Consider splitting some long sentences for readability.`
      });
    }

    if (a.readability.longSentenceCount >= 5) {
      recommendations.push({
        level: 'info',
        text:
          `${a.readability.longSentenceCount} sentences in Panel A exceed 25 words. Review them individually; long sentences are not automatically bad, but they often hide unnecessary complexity.`
      });
    }

    if (
      b.structure.headings.length >= 4 &&
      a.structure.headings.length === 0
    ) {
      recommendations.push({
        level: 'warning',
        text:
          `Panel B exposes ${b.structure.headings.length} headings while Panel A has no explicit heading markers. Add a clear section structure if the pasted text represents a full article.`
      });
    }

    if (a.structure.headingSkips.length) {
      recommendations.push({
        level: 'info',
        text:
          `Panel A contains ${a.structure.headingSkips.length} possible heading-level skip${a.structure.headingSkips.length === 1 ? '' : 's'}. Check the hierarchy if these markers reflect real page headings.`
      });
    }

    if (data.targetKeyword) {
      if (!a.target.count) {
        recommendations.push({
          level: 'warning',
          text:
            `The target phrase “${data.targetKeyword}” was not found in Panel A. Use it naturally only if it accurately describes the page.`
        });
      } else if (!a.target.inOpening) {
        recommendations.push({
          level: 'info',
          text:
            `The target phrase appears ${a.target.count} time${a.target.count === 1 ? '' : 's'} in Panel A but not within the first ~120 words. Consider earlier clarification when natural.`
        });
      }

      if (
        a.structure.headings.length &&
        !a.target.inHeading
      ) {
        recommendations.push({
          level: 'info',
          text:
            `The target phrase does not appear in the detected Panel A headings. A close variant in a relevant heading may improve clarity, but exact-match repetition is not required.`
        });
      }
    }

    if (data.similarity.score >= 90) {
      recommendations.push({
        level: 'warning',
        text:
          `The two texts have very high topical/lexical similarity (${data.similarity.score}%). Review Panel A for independent wording, original examples, and added value rather than treating similarity as a goal.`
      });
    }

    if (!recommendations.length) {
      recommendations.push({
        level: 'success',
        text:
          'No major heuristic gaps stand out. Review the detailed tabs for smaller topic, readability, and structure differences.'
      });
    }

    return recommendations.slice(0, 8);
  }

  // ============================================================
  // COMPARISON EXECUTION
  // ============================================================

  function scheduleComparison() {
    clearTimeout(debounceTimer);

    similarityBadge.textContent = 'Analyzing…';
    coverageBadge.textContent = 'Coverage…';

    debounceTimer = setTimeout(performComparison, DEBOUNCE_MS);
  }

  function flushComparison() { if (debounceTimer !== null) performComparison(); }

  function performComparison() {
    clearTimeout(debounceTimer); debounceTimer=null; currentDiff=null;
    const textA =
      content.querySelector('#left-textarea')?.value || '';

    const textB =
      content.querySelector('#right-textarea')?.value || '';

    const targetKeyword = safeText(targetKeywordInput.value);

    const a = analyzeDocument(textA, targetKeyword);
    const b = analyzeDocument(textB, targetKeyword);

    updateStats('left', a);
    updateStats('right', b);

    if (!textA && !textB) {
      lastResults = null;
      similarityBadge.textContent = 'Similarity —';
      coverageBadge.textContent = 'Coverage —';

      resultsContent.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;min-height:220px;text-align:center;color:var(--gdi-text-muted);">
          <div>
            <div style="font-size:30px;margin-bottom:8px;">A / B</div>
            <div style="font-size:15px;font-weight:900;color:var(--gdi-text-primary);">Add content to begin</div>
            <div style="font-size:11px;margin-top:5px;">Panel A is your page. Panel B is the competitor or reference page.</div>
          </div>
        </div>
      `;
      return;
    }

    const similarity =
      textA.trim() && textB.trim()
        ? calculateSimilarity(a, b)
        : {
            score: 0,
            cosine: 0,
            jaccard: 0,
            phraseOverlap: 0
          };

    const coverage =
      textB.trim()
        ? compareCoverage(a, b)
        : {
            score: 0,
            terms: [],
            gaps: [],
            uniqueA: [],
            phraseGaps: []
          };

    lastResults = {
      generatedAt: new Date().toISOString(),
      targetKeyword,
      a,
      b,
      similarity,
      coverage
    };

    lastResults.recommendations =
      buildRecommendations(lastResults);

    updateBadges(lastResults);
    renderResults();
  }

  function updateStats(side, doc) {
    const el = content.querySelector(`#${side}-stats`);
    if (!el) return;

    const metrics = doc.metrics;

    el.innerHTML = [
      `<span>📝 ${metrics.wordCount.toLocaleString()} words</span>`,
      `<span>📏 ${metrics.sentenceCount.toLocaleString()} sentences</span>`,
      `<span>¶ ${metrics.paragraphCount.toLocaleString()} blocks</span>`,
      `<span>⏱ ${metrics.readingTime} min</span>`,
      doc.truncated
        ? '<span style="color:var(--gdi-warning);">⚠ analysis truncated</span>'
        : ''
    ].join('');
  }

  function updateBadges(data) {
    similarityBadge.textContent = data.a.metrics.wordCount && data.b.metrics.wordCount ? `Topical ${data.similarity.score}%` : 'Topical —';

    coverageBadge.textContent =
      data.b.metrics.wordCount
        ? `Coverage ${data.coverage.score}%`
        : 'Coverage —';

    similarityBadge.style.background =
      'var(--gdi-primary-light)';
    similarityBadge.style.color =
      'var(--gdi-primary)';

    const coverageTone =
      data.coverage.score >= 80
        ? 'success'
        : data.coverage.score >= 55
          ? 'warning'
          : 'error';

    coverageBadge.style.background =
      `var(--gdi-${coverageTone}-light)`;
    coverageBadge.style.color =
      `var(--gdi-${coverageTone})`;
  }

  // ============================================================
  // TABS
  // ============================================================

  function switchTab(tabId) {
    activeTab = tabId;

    Object.entries(tabButtons).forEach(([id, button]) => {
      const active = id === tabId;

      button.style.color =
        active
          ? 'var(--gdi-primary)'
          : 'var(--gdi-text-secondary)';

      button.style.borderBottomColor =
        active
          ? 'var(--gdi-primary)'
          : 'transparent';
    });

    renderResults();
  }

  function renderResults() {
    switchTabVisualOnly();

    if (!lastResults) return;

    if (activeTab === 'overview') {
      resultsContent.innerHTML = renderOverview(lastResults);
    } else if (activeTab === 'topics') {
      resultsContent.innerHTML = renderTopics(lastResults);
    } else if (activeTab === 'readability') {
      resultsContent.innerHTML = renderReadability(lastResults);
    } else if (activeTab === 'structure') {
      resultsContent.innerHTML = renderStructure(lastResults);
    } else if (activeTab === 'diff') {
      resultsContent.innerHTML = renderDiff(lastResults);
    }
  }

  function switchTabVisualOnly() {
    Object.entries(tabButtons).forEach(([id, button]) => {
      const active = id === activeTab;
      button.style.color =
        active ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      button.setAttribute('aria-pressed',String(active));
      button.style.borderBottomColor =
        active ? 'var(--gdi-primary)' : 'transparent';
    });
  }

  // ============================================================
  // OVERVIEW RENDERER
  // ============================================================

  function renderOverview(data) {
    const a = data.a;
    const b = data.b;

    const wordDelta =
      b.metrics.wordCount
        ? round(
            ((a.metrics.wordCount - b.metrics.wordCount) /
              b.metrics.wordCount) * 100,
            1
          )
        : null;

    const warning =
      a.truncated || b.truncated
        ? `
          <div style="padding:9px 11px;border-radius:8px;background:var(--gdi-warning-light);color:var(--gdi-warning);font-size:10px;font-weight:700;margin-bottom:12px;">
            ⚠ One or both inputs exceeded ${MAX_ANALYSIS_CHARS.toLocaleString()} characters. The editor keeps the full text, but analysis is limited to the first ${MAX_ANALYSIS_CHARS.toLocaleString()} characters for responsiveness.
          </div>
        `
        : '';

    const metricCards = [
      {
        label: 'Topical Similarity',
        value: a.metrics.wordCount && b.metrics.wordCount ? `${data.similarity.score}%` : '—',
        sub: `Cosine ${data.similarity.cosine}% · Lexical ${data.similarity.jaccard}%`
      },
      {
        label: 'A Coverage vs B',
        value: b.metrics.wordCount ? `${data.coverage.score}%` : '—',
        sub: b.metrics.wordCount
          ? `${data.coverage.gaps.length} prioritized term gaps`
          : 'Add Panel B'
      },
      {
        label: 'Word Count A / B',
        value: `${a.metrics.wordCount.toLocaleString()} / ${b.metrics.wordCount.toLocaleString()}`,
        sub: wordDelta === null
          ? 'No comparison baseline'
          : `${wordDelta >= 0 ? '+' : ''}${wordDelta}%`
      },
      {
        label: 'Reading Grade A / B',
        value:
          a.readability.applicable || b.readability.applicable
            ? `${a.readability.grade} / ${b.readability.grade}`
            : '—',
        sub: 'Approximate English Flesch-Kincaid'
      }
    ];

    const recommendations = data.recommendations
      .map(item => {
        const tone = {
          success: ['var(--gdi-success-light)', 'var(--gdi-success)', '✅'],
          warning: ['var(--gdi-warning-light)', 'var(--gdi-warning)', '⚠️'],
          error: ['var(--gdi-error-light)', 'var(--gdi-error)', '🚨'],
          info: ['var(--gdi-primary-light)', 'var(--gdi-primary)', 'ℹ️']
        }[item.level] || ['var(--gdi-surface-secondary)', 'var(--gdi-text-secondary)', '•'];

        return `
          <div style="padding:9px 10px;border-radius:8px;background:${tone[0]};color:${tone[1]};font-size:11px;line-height:1.45;">
            ${tone[2]} ${esc(item.text)}
          </div>
        `;
      })
      .join('');

    return `
      ${warning}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:9px;margin-bottom:12px;">
        ${metricCards.map((card,index) => `
          <div class="tc-overview-card tc-card-${index}" style="padding:12px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);">
            <div style="font-size:9px;font-weight:900;text-transform:uppercase;color:var(--gdi-text-muted);margin-bottom:5px;">${esc(card.label)}</div>
            <div style="font-size:22px;font-weight:900;color:var(--gdi-text-primary);">${esc(card.value)}</div>
            <div style="font-size:9px;color:var(--gdi-text-muted);margin-top:3px;">${esc(card.sub)}</div>
          </div>
        `).join('')}
      </div>

      ${renderTargetKeywordCard(data)}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;">
        <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface);">
          <div style="font-size:10px;font-weight:900;text-transform:uppercase;color:var(--gdi-text-muted);margin-bottom:8px;">Recommended Review</div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${recommendations}
          </div>
        </div>

        <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface);">
          <div style="font-size:10px;font-weight:900;text-transform:uppercase;color:var(--gdi-text-muted);margin-bottom:8px;">Head-to-Head</div>
          ${renderComparisonTable([
            ['Words', a.metrics.wordCount.toLocaleString(), b.metrics.wordCount.toLocaleString()],
            ['Sentences', a.metrics.sentenceCount.toLocaleString(), b.metrics.sentenceCount.toLocaleString()],
            ['Paragraph / text blocks', a.metrics.paragraphCount.toLocaleString(), b.metrics.paragraphCount.toLocaleString()],
            ['Unique-word rate', `${a.metrics.lexicalDiversity}%`, `${b.metrics.lexicalDiversity}%`],
            ['Avg. word length', `${a.metrics.avgWordLength}`, `${b.metrics.avgWordLength}`],
            ['Headings detected', a.structure.headings.length, b.structure.headings.length],
            ['Questions', a.structure.questionCount, b.structure.questionCount],
            ['List items', a.structure.listItems, b.structure.listItems]
          ])}
        </div>
      </div>
    `;
  }

  function renderTargetKeywordCard(data) {
    if (!data.targetKeyword) return '';

    return `
      <div style="margin-bottom:12px;padding:10px 12px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);">
        <div style="font-size:10px;font-weight:900;color:var(--gdi-primary);margin-bottom:7px;">🎯 TARGET PHRASE · ${esc(data.targetKeyword)}</div>
        ${renderComparisonTable([
          ['Occurrences', data.a.target.count, data.b.target.count],
          ['Approx. density', `${data.a.target.density}%`, `${data.b.target.density}%`],
          ['Opening ~120 words', data.a.target.inOpening ? 'Yes' : 'No', data.b.target.inOpening ? 'Yes' : 'No'],
          ['Detected heading', data.a.target.inHeading ? 'Yes' : 'No', data.b.target.inHeading ? 'Yes' : 'No']
        ])}
      </div>
    `;
  }

  function renderComparisonTable(rows) {
    return `
      <div style="display:grid;grid-template-columns:minmax(120px,1.25fr) minmax(80px,.75fr) minmax(80px,.75fr);font-size:10px;">
        <div style="padding:6px;font-weight:900;color:var(--gdi-text-muted);border-bottom:1px solid var(--gdi-border);">Metric</div>
        <div style="padding:6px;font-weight:900;color:var(--gdi-primary);border-bottom:1px solid var(--gdi-border);">A</div>
        <div style="padding:6px;font-weight:900;color:var(--gdi-error);border-bottom:1px solid var(--gdi-border);">B</div>

        ${rows.map(row => `
          <div style="padding:7px 6px;color:var(--gdi-text-secondary);border-bottom:1px solid var(--gdi-border-light);">${esc(row[0])}</div>
          <div style="padding:7px 6px;font-weight:800;color:var(--gdi-text-primary);border-bottom:1px solid var(--gdi-border-light);">${esc(row[1])}</div>
          <div style="padding:7px 6px;font-weight:800;color:var(--gdi-text-primary);border-bottom:1px solid var(--gdi-border-light);">${esc(row[2])}</div>
        `).join('')}
      </div>
    `;
  }

  // ============================================================
  // TOPICS RENDERER
  // ============================================================

  function renderTopics(data) {
    const gapRows = data.coverage.gaps.length
      ? data.coverage.gaps.map(item => `
          <div style="display:grid;grid-template-columns:minmax(120px,1.4fr) 70px 70px 85px;gap:5px;padding:7px 0;border-bottom:1px solid var(--gdi-border-light);font-size:10px;align-items:center;">
            <strong style="color:var(--gdi-text-primary);overflow:hidden;text-overflow:ellipsis;">${esc(item.word)}</strong>
            <span>${round(item.densityA, 2)}%</span>
            <span>${round(item.densityB, 2)}%</span>
            <span style="font-weight:900;color:${item.status === 'missing' ? 'var(--gdi-error)' : 'var(--gdi-warning)'};">${item.status === 'missing' ? 'Missing' : 'Underused'}</span>
          </div>
        `).join('')
      : '<div style="font-size:11px;color:var(--gdi-text-muted);padding:10px 0;">No prioritized competitor-term gaps detected.</div>';

    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:12px;margin-bottom:12px;">
        <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface-secondary);">
          <div style="font-size:10px;font-weight:900;color:var(--gdi-error);text-transform:uppercase;margin-bottom:8px;">🚨 Prioritized gaps in A</div>
          <div style="display:grid;grid-template-columns:minmax(120px,1.4fr) 70px 70px 85px;gap:5px;font-size:9px;font-weight:900;color:var(--gdi-text-muted);border-bottom:1px solid var(--gdi-border);padding-bottom:5px;">
            <span>Term</span><span>A density</span><span>B density</span><span>Status</span>
          </div>
          ${gapRows}
        </div>

        <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface-secondary);">
          <div style="font-size:10px;font-weight:900;color:var(--gdi-warning);text-transform:uppercase;margin-bottom:8px;">🧩 Repeated phrases in B not repeated in A</div>
          ${renderPhraseChips(data.coverage.phraseGaps, 'warning')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;margin-bottom:12px;">
        ${renderKeywordPanel('A · Top Terms', data.a.keywordRows.slice(0, 20), 'primary')}
        ${renderKeywordPanel('B · Top Terms', data.b.keywordRows.slice(0, 20), 'error')}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;">
        ${renderEntityPanel('A · Capitalized Terms (heuristic)', data.a.entities)}
        ${renderEntityPanel('B · Capitalized Terms (heuristic)', data.b.entities)}
      </div>

      <div style="font-size:9px;color:var(--gdi-text-muted);line-height:1.45;margin-top:10px;">
        “Capitalized terms” are a lightweight text heuristic, not machine-learning named-entity recognition. Density and gap data are editing signals, not keyword-stuffing targets or ranking guarantees.
      </div>
    `;
  }

  function renderKeywordPanel(title, list, tone) {
    return `
      <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface);">
        <div style="font-size:10px;font-weight:900;color:var(--gdi-${tone});text-transform:uppercase;margin-bottom:8px;">${esc(title)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${list.length
            ? list.map(item => `
                <span title="${round(item.density, 2)}% of analyzed words" style="padding:4px 7px;border-radius:999px;background:var(--gdi-${tone}-light);color:var(--gdi-${tone});font-size:9px;font-weight:800;">
                  ${esc(item.word)} <span style="opacity:.65;">${item.count}</span>
                </span>
              `).join('')
            : '<span style="font-size:10px;color:var(--gdi-text-muted);">No terms</span>'
          }
        </div>
      </div>
    `;
  }

  function renderPhraseChips(list, tone) {
    if (!list.length) {
      return '<span style="font-size:10px;color:var(--gdi-text-muted);">No repeated phrase gaps detected.</span>';
    }

    return `
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${list.map(item => `
          <span style="padding:4px 7px;border-radius:7px;background:var(--gdi-${tone}-light);color:var(--gdi-${tone});font-size:9px;font-weight:800;">
            ${esc(item.phrase)} <span style="opacity:.65;">×${item.count}</span>
          </span>
        `).join('')}
      </div>
    `;
  }

  function renderEntityPanel(title, list) {
    return `
      <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface-secondary);">
        <div style="font-size:10px;font-weight:900;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:8px;">${esc(title)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${list.length
            ? list.map(item => `
                <span style="padding:4px 7px;border-radius:6px;border:1px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);font-size:9px;font-weight:700;">
                  ${esc(item.term)} <span style="opacity:.55;">${item.count}</span>
                </span>
              `).join('')
            : '<span style="font-size:10px;color:var(--gdi-text-muted);">None detected</span>'
          }
        </div>
      </div>
    `;
  }

  // ============================================================
  // READABILITY RENDERER
  // ============================================================

  function renderReadability(data) {
    const a = data.a;
    const b = data.b;

    return `
      <div style="padding:9px 10px;border-radius:8px;background:var(--gdi-primary-light);color:var(--gdi-primary);font-size:10px;line-height:1.45;margin-bottom:12px;">
        ℹ️ Flesch Reading Ease and Flesch-Kincaid Grade are English-language estimates. They are useful for relative editing checks, not SEO ranking scores.
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px;">
        ${renderReadabilityPanel('A: Your Content', a, 'primary')}
        ${renderReadabilityPanel('B: Competitor', b, 'error')}
      </div>
    `;
  }

  function renderReadabilityPanel(title, doc, tone) {
    const readability = doc.readability;

    const easeLabel =
      readability.flesch >= 80 ? 'Easy' :
      readability.flesch >= 60 ? 'Standard' :
      readability.flesch >= 40 ? 'Difficult' :
      'Very difficult';

    return `
      <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:13px;background:var(--gdi-surface-secondary);">
        <div style="font-size:11px;font-weight:900;color:var(--gdi-${tone});margin-bottom:10px;">${esc(title)}</div>

        ${renderComparisonTable([
          ['Reading Ease', readability.applicable ? `${readability.flesch} · ${easeLabel}` : '—', ''],
          ['Grade Level', readability.applicable ? readability.grade : '—', ''],
          ['Avg words / sentence', readability.avgWordsPerSentence, ''],
          ['Long sentences >25 words', readability.longSentenceCount, ''],
          ['Unique-word rate', `${doc.metrics.lexicalDiversity}%`, ''],
          ['Average word length', doc.metrics.avgWordLength, ''],
          ['Reading time', `${doc.metrics.readingTime} min`, '']
        ]).replace(
          '<div style="padding:6px;font-weight:900;color:var(--gdi-error);border-bottom:1px solid var(--gdi-border);">B</div>',
          '<div style="padding:6px;font-weight:900;color:var(--gdi-text-muted);border-bottom:1px solid var(--gdi-border);"></div>'
        )}
      </div>
    `;
  }

  // ============================================================
  // STRUCTURE RENDERER
  // ============================================================

  function renderStructure(data) {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px;">
        ${renderStructurePanel('A: Your Content', data.a.structure, 'primary')}
        ${renderStructurePanel('B: Competitor', data.b.structure, 'error')}
      </div>
    `;
  }

  function renderStructurePanel(title, structure, tone) {
    const headingsHtml = structure.headings.length
      ? structure.headings.map((item, index) => `
          <div style="display:flex;gap:7px;align-items:flex-start;padding:6px 0;border-bottom:1px solid var(--gdi-border-light);">
            <span style="flex:0 0 28px;padding:2px 4px;border-radius:4px;background:var(--gdi-${tone}-light);color:var(--gdi-${tone});font-size:8px;font-weight:900;text-align:center;">H${item.level}</span>
            <span style="font-size:10px;line-height:1.4;color:var(--gdi-text-primary);">${esc(item.text)}</span>
          </div>
        `).join('')
      : '<div style="font-size:10px;color:var(--gdi-text-muted);padding:8px 0;">No explicit [H1] / Markdown / HTML headings detected.</div>';

    return `
      <div style="border:1px solid var(--gdi-border);border-radius:10px;padding:12px;background:var(--gdi-surface-secondary);">
        <div style="font-size:11px;font-weight:900;color:var(--gdi-${tone});margin-bottom:8px;">${esc(title)}</div>

        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px;">
          ${[1,2,3,4,5,6].map(level => `
            <span style="padding:3px 6px;border-radius:999px;background:var(--gdi-surface);border:1px solid var(--gdi-border);font-size:9px;color:var(--gdi-text-secondary);">
              H${level}: ${structure.headingCounts[level]}
            </span>
          `).join('')}
          <span style="padding:3px 6px;border-radius:999px;background:var(--gdi-surface);border:1px solid var(--gdi-border);font-size:9px;color:var(--gdi-text-secondary);">Lists: ${structure.listItems}</span>
          <span style="padding:3px 6px;border-radius:999px;background:var(--gdi-surface);border:1px solid var(--gdi-border);font-size:9px;color:var(--gdi-text-secondary);">Questions: ${structure.questionCount}</span>
          <span style="padding:3px 6px;border-radius:999px;background:var(--gdi-surface);border:1px solid var(--gdi-border);font-size:9px;color:var(--gdi-text-secondary);">Avg block: ${structure.avgParagraphWords} words</span>
        </div>

        ${structure.headingSkips.length
          ? `<div style="font-size:9px;color:var(--gdi-warning);font-weight:800;margin-bottom:7px;">⚠ ${structure.headingSkips.length} possible heading-level skip${structure.headingSkips.length === 1 ? '' : 's'} detected.</div>`
          : ''
        }

        <div style="max-height:210px;overflow:auto;" class="gdi-scrollbar">
          ${headingsHtml}
        </div>
      </div>
    `;
  }

  // ============================================================
  // DIFFERENCE VIEW
  // ============================================================

  function generateWordDiff(textA, textB) {
    // Bounded LCS: tokenize only the analyzed prefix; keep original spelling and spacing.
    const cap = diffOptions.mode === 'line' ? 1500 : 2200;
    function tokens(text) {
      const source = String(text || '');
      const all = diffOptions.mode === 'line'
        ? (source.match(/[^\n]*\n|[^\n]+$/g) || [])
        : (source.match(/\s+|[\p{L}\p{N}\p{M}]+(?:['’\-][\p{L}\p{N}\p{M}]+)*|[^\s]/gu) || []);
      const out = []; let pending = '';
      for (const raw of all) {
        if (diffOptions.space && diffOptions.mode === 'word' && /^\s+$/.test(raw)) { pending += raw; continue; }
        let norm = diffOptions.space && diffOptions.mode === 'line' ? raw.replace(/\s+/g,' ').trim() : raw;
        if (diffOptions.case) norm = norm.toLocaleLowerCase();
        out.push({raw:pending+raw,norm}); pending='';
      }
      if (pending && out.length) out[out.length-1].raw += pending;
      // Whitespace-only inputs have no comparable tokens when ignored.
      else if (pending && !diffOptions.space) out.push({raw:pending,norm:''});
      return {items:out.slice(0,cap),truncated:out.length>cap};
    }
    const A=tokens(textA), B=tokens(textB), a=A.items,b=B.items;
    const n=a.length,m=b.length, cols=m+1;
    const matrix=new Uint16Array((n+1)*cols);
    for(let i=1;i<=n;i++) for(let j=1;j<=m;j++) matrix[i*cols+j]=a[i-1].norm===b[j-1].norm?matrix[(i-1)*cols+j-1]+1:Math.max(matrix[(i-1)*cols+j],matrix[i*cols+j-1]);
    const ops=[]; let i=n,j=m;
    while(i||j) {
      if(i&&j&&a[i-1].norm===b[j-1].norm){ops.push({type:'equal',a:a[--i].raw,b:b[--j].raw});}
      else if(i&&(!j||matrix[(i-1)*cols+j]>=matrix[i*cols+j-1]))ops.push({type:'remove',a:a[--i].raw,b:''});
      else ops.push({type:'add',a:'',b:b[--j].raw});
    }
    ops.reverse(); let groups=0, inChange=false, added=0,removed=0,matched=0;
    for(const op of ops){if(op.type==='equal'){inChange=false;matched++;}else{if(!inChange)groups++;inChange=true;op.group=groups;if(op.type==='add')added++;else removed++;}}
    return {ops,added,removed,matched,groups,cap,truncated:A.truncated||B.truncated,agreement:n+m?Math.round(200*matched/(n+m)):100};
  }

  function renderDiff(data) {
    const diff=generateWordDiff(data.a.text,data.b.text);
    currentDiff=diff;
    changeIndex=0;
    const unit=diffOptions.mode==='line'?'lines':'tokens';
    const renderSide=side=>diff.ops.map(op=>{
      const val=op[side];if(!val)return '';
      return op.type==='equal'?esc(val):`<mark class="tc-${op.type}" data-change="${op.group}">${esc(val)}</mark>`;
    }).join('');
    // Unified view uses B's original spelling for matched tokens.
    const unified=diff.ops.map(op=>op.type==='equal'?esc(op.b):`<mark class="tc-${op.type}" data-change="${op.group}">${esc(op.a||op.b)}</mark>`).join('');
    const opt=(value,label,selected)=>`<option value="${value}"${selected?' selected':''}>${label}</option>`;
    return `<div class="tc-diff">
      <div class="tc-diff-metrics">
        <div class="tc-metric"><small>Text agreement</small><strong>${diff.agreement}%</strong><span>Matched ${unit} · not topical similarity</span></div>
        <div class="tc-metric tc-green"><small>Added in B</small><strong>+${diff.added}</strong><span>${unit}</span></div>
        <div class="tc-metric tc-red"><small>Removed from A</small><strong>−${diff.removed}</strong><span>${unit}</span></div>
        <div class="tc-metric tc-purple"><small>Change groups</small><strong>${diff.groups}</strong><span>Navigate each change</span></div>
      </div>
      <div class="tc-diff-toolbar"><label>Compare <select id="tc-mode">${opt('word','Word / punctuation',diffOptions.mode==='word')}${opt('line','Line by line',diffOptions.mode==='line')}</select></label><label>View <select id="tc-view">${opt('split','Side by side',diffOptions.view==='split')}${opt('unified','Unified',diffOptions.view==='unified')}</select></label><label><input type="checkbox" id="tc-case" ${diffOptions.case?'checked':''}> Ignore case</label><label><input type="checkbox" id="tc-space" ${diffOptions.space?'checked':''}> Ignore whitespace</label></div>
      <div class="tc-diff-toolbar tc-nav"><span><b class="tc-key-remove">− Removed</b> <b class="tc-key-add">+ Added</b></span><span class="tc-spacer"></span><button type="button" id="tc-prev" ${diff.groups?'':'disabled'}>‹ Previous</button><span id="tc-position">0 / ${diff.groups}</span><button type="button" id="tc-next" ${diff.groups?'':'disabled'}>Next ›</button><button type="button" id="tc-copy">Copy change report</button></div>
      ${diff.truncated||data.a.truncated||data.b.truncated?`<p class="tc-warning">Partial comparison: up to ${diff.cap.toLocaleString()} ${unit} per side and ${MAX_ANALYSIS_CHARS.toLocaleString()} characters. Counts and agreement describe this preview only.</p>`:''}
      ${!diff.groups?'<p class="tc-equal">No differences found with the current options.</p>':''}
      <div class="tc-diff-grid ${diffOptions.view==='unified'?'tc-unified':''}">${diffOptions.view==='split'?`<section><h3>Original · A</h3><pre>${renderSide('a')||'<em>Empty</em>'}</pre></section><section><h3>Revised · B</h3><pre>${renderSide('b')||'<em>Empty</em>'}</pre></section>`:`<section><h3>Unified changes · A → B</h3><pre>${unified||'<em>Empty</em>'}</pre></section>`}</div>
      <p class="tc-help">Word mode includes punctuation and, unless ignored, whitespace tokens. Line mode highlights entire changed lines. Text agreement is based on ordered matching tokens, not a plagiarism or ranking score.</p>
    </div>`;
  }

  function moveChange(direction) {
    if(!currentDiff?.groups)return;
    changeIndex=changeIndex===0?(direction>0?1:currentDiff.groups):((changeIndex-1+direction+currentDiff.groups)%currentDiff.groups)+1;
    resultsContent.querySelectorAll('[data-change]').forEach(el=>el.classList.toggle('tc-current',Number(el.dataset.change)===changeIndex));
    const matches=resultsContent.querySelectorAll(`[data-change="${changeIndex}"]`);
    const seen=new Set();for(const el of matches){const pre=el.closest('pre');if(pre&&!seen.has(pre)){seen.add(pre);pre.scrollTop += el.getBoundingClientRect().top-pre.getBoundingClientRect().top-pre.clientHeight/2;}}
    resultsContent.querySelector('#tc-position').textContent=`${changeIndex} / ${currentDiff.groups}`;
  }

  function diffReport() {
    const d=currentDiff;if(!d)return '';
    const groupMap=new Map();for(const op of d.ops)if(op.group){const g=groupMap.get(op.group)||{a:'',b:''};g.a+=op.a;g.b+=op.b;groupMap.set(op.group,g);}
    return [`TEXT COMPARE — CHANGE REPORT`, `Mode: ${diffOptions.mode}; ignore case: ${diffOptions.case}; ignore whitespace: ${diffOptions.space}`,`Agreement: ${d.agreement}% | Added: ${d.added} | Removed: ${d.removed} | Change groups: ${d.groups}`,d.truncated||lastResults?.a.truncated||lastResults?.b.truncated?'PARTIAL PREVIEW — input limit reached':'',...Array.from(groupMap,([id,g])=>`\nChange ${id}\n− ${g.a||'(none)'}\n+ ${g.b||'(none)'}`)].filter(Boolean).join('\n');
  }

  // ============================================================
  // SWAP
  // ============================================================

  function swapPanels() {
    const left = content.querySelector('#left-textarea');
    const right = content.querySelector('#right-textarea');

    if (!left || !right) return;

    [left.value, right.value] = [right.value, left.value];
    performComparison();
  }

  // ============================================================
  // EXPORT / BRIEF
  // ============================================================

  function getExportPayload() {
    if (!lastResults) return null;

    return {
      generatedAt: lastResults.generatedAt,
      targetKeyword: lastResults.targetKeyword,
      similarity: lastResults.similarity,
      coverageScore: lastResults.coverage.score,
      recommendations: lastResults.recommendations,
      panelA: {
        metrics: lastResults.a.metrics,
        readability: lastResults.a.readability,
        target: lastResults.a.target,
        structure: {
          headingCounts: lastResults.a.structure.headingCounts,
          headings: lastResults.a.structure.headings,
          listItems: lastResults.a.structure.listItems,
          questionCount: lastResults.a.structure.questionCount,
          avgParagraphWords: lastResults.a.structure.avgParagraphWords
        },
        topKeywords: lastResults.a.keywordRows.slice(0, 30),
        topPhrases: lastResults.a.phrases.slice(0, 20),
        capitalizedTerms: lastResults.a.entities
      },
      panelB: {
        metrics: lastResults.b.metrics,
        readability: lastResults.b.readability,
        target: lastResults.b.target,
        structure: {
          headingCounts: lastResults.b.structure.headingCounts,
          headings: lastResults.b.structure.headings,
          listItems: lastResults.b.structure.listItems,
          questionCount: lastResults.b.structure.questionCount,
          avgParagraphWords: lastResults.b.structure.avgParagraphWords
        },
        topKeywords: lastResults.b.keywordRows.slice(0, 30),
        topPhrases: lastResults.b.phrases.slice(0, 20),
        capitalizedTerms: lastResults.b.entities
      },
      gaps: lastResults.coverage.gaps,
      phraseGaps: lastResults.coverage.phraseGaps
    };
  }

  function exportResults(format) {
    flushComparison();
    const payload = getExportPayload();

    if (!payload) {
      toast('Run a comparison before exporting.', 'warning');
      return;
    }

    if (format === 'json') {
      const blob = new Blob(
        [JSON.stringify(payload, null, 2)],
        { type: 'application/json;charset=utf-8' }
      );

      downloadBlob(
        blob,
        `seo-content-compare-${Date.now()}.json`
      );

      toast('JSON analysis exported.', 'success');
      return;
    }

    const rows = [
      ['Section', 'Metric', 'Panel A', 'Panel B'],
      ['Summary', 'Topical similarity', `${payload.similarity.score}%`, `${payload.similarity.score}%`],
      ['Summary', 'A coverage vs B', `${payload.coverageScore}%`, '100% baseline'],
      ['Content', 'Words', payload.panelA.metrics.wordCount, payload.panelB.metrics.wordCount],
      ['Content', 'Sentences', payload.panelA.metrics.sentenceCount, payload.panelB.metrics.sentenceCount],
      ['Content', 'Paragraph/text blocks', payload.panelA.metrics.paragraphCount, payload.panelB.metrics.paragraphCount],
      ['Content', 'Unique-word rate', `${payload.panelA.metrics.lexicalDiversity}%`, `${payload.panelB.metrics.lexicalDiversity}%`],
      ['Readability', 'Flesch Reading Ease', payload.panelA.readability.flesch, payload.panelB.readability.flesch],
      ['Readability', 'Flesch-Kincaid grade', payload.panelA.readability.grade, payload.panelB.readability.grade],
      ['Readability', 'Avg words per sentence', payload.panelA.readability.avgWordsPerSentence, payload.panelB.readability.avgWordsPerSentence],
      ['Structure', 'Headings', payload.panelA.structure.headings.length, payload.panelB.structure.headings.length],
      ['Structure', 'List items', payload.panelA.structure.listItems, payload.panelB.structure.listItems],
      ['Structure', 'Questions', payload.panelA.structure.questionCount, payload.panelB.structure.questionCount]
    ];

    payload.gaps.forEach(gap => {
      rows.push([
        'Gap',
        gap.word,
        `${round(gap.densityA, 2)}%`,
        `${round(gap.densityB, 2)}%`
      ]);
    });

    payload.phraseGaps.forEach(phrase => {
      rows.push([
        'Phrase Gap',
        phrase.phrase,
        '0 repeated occurrences',
        phrase.count
      ]);
    });

    const csv = rows
      .map(row =>
        row
          .map(cell => `"${String(cell ?? '').replace(/^[\s\u0000-\u001f]*[=+@-]/, m => "'"+m).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');

    const blob = new Blob(
      ['\ufeff' + csv],
      { type: 'text/csv;charset=utf-8' }
    );

    downloadBlob(
      blob,
      `seo-content-compare-${Date.now()}.csv`
    );

    toast('CSV analysis exported.', 'success');
  }

  function buildContentBrief() {
    if (!lastResults) return '';

    const data = lastResults;

    const lines = [
      'SEO CONTENT COMPARISON BRIEF',
      `Generated: ${new Date(data.generatedAt).toLocaleString()}`,
      '',
      `Topical similarity: ${data.similarity.score}%`,
      `Panel A weighted coverage of Panel B: ${data.coverage.score}%`,
      `Words: A ${data.a.metrics.wordCount} / B ${data.b.metrics.wordCount}`,
      `Reading grade: A ${data.a.readability.grade} / B ${data.b.readability.grade}`,
      ''
    ];

    if (data.targetKeyword) {
      lines.push(
        `Target phrase: ${data.targetKeyword}`,
        `A occurrences: ${data.a.target.count}`,
        `A in opening: ${data.a.target.inOpening ? 'Yes' : 'No'}`,
        `A in detected heading: ${data.a.target.inHeading ? 'Yes' : 'No'}`,
        ''
      );
    }

    lines.push('PRIORITY TERM GAPS');

    if (data.coverage.gaps.length) {
      data.coverage.gaps.slice(0, 15).forEach((gap, index) => {
        lines.push(
          `${index + 1}. ${gap.word} — ${gap.status}; A ${round(gap.densityA, 2)}%, B ${round(gap.densityB, 2)}%`
        );
      });
    } else {
      lines.push('No prioritized term gaps detected.');
    }

    lines.push('', 'REPEATED PHRASE GAPS');

    if (data.coverage.phraseGaps.length) {
      data.coverage.phraseGaps.slice(0, 10).forEach((phrase, index) => {
        lines.push(
          `${index + 1}. ${phrase.phrase} — repeated ${phrase.count}× in B`
        );
      });
    } else {
      lines.push('No repeated phrase gaps detected.');
    }

    lines.push('', 'EDITING RECOMMENDATIONS');

    data.recommendations.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.text}`);
    });

    lines.push(
      '',
      'Note: These are heuristic editing signals, not ranking guarantees. Add topics only where they improve relevance, usefulness, clarity, or completeness.'
    );

    return lines.join('\n');
  }

  function copyContentBrief() {
    flushComparison();
    if (!lastResults) {
      toast('Run a comparison before copying a brief.', 'warning');
      return;
    }

    copyText(
      buildContentBrief(),
      'Content brief copied.'
    );
  }

  // ============================================================
  // INIT
  // ============================================================

  targetKeywordInput.addEventListener(
    'input',
    scheduleComparison
  );

  switchTab('diff');

  if (initialSelection) {
    const leftTextarea =
      content.querySelector('#left-textarea');

    if (leftTextarea) {
      leftTextarea.value =
        initialSelection;

      performComparison();
    }
  } else {
    performComparison();
  }

  GDI.createModal('Text Compare Pro', content, {
    width: '1450px',
    maxWidth: '96vw',
    onClose: () => clearTimeout(debounceTimer)
  });
}

// ==================== ENHANCED SITE STRUCTURE ====================

function visualizeSiteStructure() {
  // ============================================================
  // SITE STRUCTURE VISUALIZER PRO
  // Current-page architecture + on-page structure audit.
  // ============================================================

  const esc = (value) => {
    const str = String(value ?? '');
    if (GDI.escapeHtml) return GDI.escapeHtml(str);
    return str.replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[ch]));
  };

  const clean = (value) => {
    if (GDI.cleanText) return GDI.cleanText(value || '');
    return String(value || '').replace(/\s+/g, ' ').trim();
  };

  const toast = (message, type = 'info') => {
    if (GDI.showNotification) GDI.showNotification(message, type);
  };

  const copyText = async (text) => {
    if (GDI.copyToClipboard) return GDI.copyToClipboard(text);
    return navigator.clipboard.writeText(text);
  };

  const normalizeUrlForCompare = (value) => {
    try {
      const url = new URL(value, window.location.href);
      url.hash = '';
      if (url.pathname.length > 1) {
        url.pathname = url.pathname.replace(/\/+$/, '');
      }
      return url.href;
    } catch (e) {
      return String(value || '');
    }
  };

  const getSchemaTypes = (node, out = new Set()) => {
    if (!node) return out;

    if (Array.isArray(node)) {
      node.forEach(item => getSchemaTypes(item, out));
      return out;
    }

    if (typeof node !== 'object') return out;

    const type = node['@type'];
    if (Array.isArray(type)) type.forEach(t => out.add(String(t)));
    else if (type) out.add(String(type));

    if (node['@graph']) getSchemaTypes(node['@graph'], out);
    return out;
  };

  const makeDownload = (filename, contentValue, mime) => {
    const blob = new Blob([contentValue], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    triggerDownloadAnchor(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  // ============================================================
  // DATA COLLECTION
  // ============================================================

  const collectData = () => {
    const origin = window.location.origin;
    const fullUrl = window.location.href;
    const currentUrl = new URL(fullUrl);
    const domain = currentUrl.hostname.replace(/^www\./, '');
    const currentPath = currentUrl.pathname || '/';

    // ---------- Page basics ----------
    const title = clean(document.title);
    const htmlLang = clean(document.documentElement.getAttribute('lang'));
    const viewport = document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';

    const canonicalElement = document.querySelector('link[rel~="canonical"]');
    const canonical = canonicalElement?.href || '';
    const hasCanonical = !!canonicalElement;
    const canonicalMatches = hasCanonical
      ? normalizeUrlForCompare(canonical) === normalizeUrlForCompare(fullUrl)
      : false;

    const robotsMeta = document.querySelector('meta[name="robots" i]')?.getAttribute('content') || '';
    const description = document.querySelector('meta[name="description" i]')?.getAttribute('content') || '';

    const metaTags = [];
    document.querySelectorAll('meta').forEach(meta => {
      const name =
        meta.getAttribute('name') ||
        meta.getAttribute('property') ||
        meta.getAttribute('http-equiv') ||
        '';
      const value = meta.getAttribute('content') || '';
      if (name || value) {
        metaTags.push({
          name: clean(name).toLowerCase(),
          value: clean(value)
        });
      }
    });

    const hreflang = Array.from(document.querySelectorAll('link[rel~="alternate"][hreflang]')).map(link => ({
      lang: link.getAttribute('hreflang') || '',
      href: link.href || link.getAttribute('href') || ''
    }));

    // ---------- Headings in TRUE document order ----------
    const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((el, index) => ({
      index,
      level: Number(el.tagName.substring(1)),
      text: clean(el.textContent),
      id: el.id || '',
      hasId: !!el.id
    }));

    const headingCounts = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0 };
    const headingIssues = [];
    const emptyHeadings = [];

    headings.forEach(h => {
      headingCounts[`h${h.level}`]++;
      if (!h.text) emptyHeadings.push(h);
    });

    for (let i = 1; i < headings.length; i++) {
      const prev = headings[i - 1];
      const curr = headings[i];
      if (curr.level > prev.level + 1) {
        headingIssues.push({
          type: 'skip',
          message: `Heading level skips from H${prev.level} to H${curr.level}`,
          from: prev,
          to: curr
        });
      }
    }

    // ---------- Links ----------
    const internalLinks = [];
    const externalLinks = [];
    const invalidLinks = [];
    const emptyAnchorLinks = [];
    const genericAnchorLinks = [];
    const targetBlankWithoutNoopener = [];
    const linkMap = new Map();
    const externalDomainMap = new Map();

    const genericAnchorPattern = /^(click here|here|read more|learn more|more|link|website|this|details)$/i;

    Array.from(document.querySelectorAll('a[href]')).forEach((link, index) => {
      const rawHref = link.getAttribute('href') || '';
      const anchorText = clean(link.textContent).substring(0, 200);
      const ariaLabel = clean(link.getAttribute('aria-label'));
      const titleAttr = clean(link.getAttribute('title'));
      const imageText = clean(Array.from(link.querySelectorAll('img[alt]')).map(img=>img.getAttribute('alt')).join(' '));
      const accessibleText = ariaLabel || anchorText || imageText || titleAttr;

      // Non-navigation schemes are counted separately from crawlable links.
      if (
        !rawHref ||
        rawHref === '#' ||
        rawHref.startsWith('javascript:') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:')
      ) {
        return;
      }

      let url;
      try {
        url = new URL(rawHref, document.baseURI);
      } catch (e) {
        invalidLinks.push({ href: rawHref, text: accessibleText, error: e.message });
        return;
      }

      if (!['http:', 'https:'].includes(url.protocol)) return;

      if (url.hash && url.origin === currentUrl.origin && url.pathname === currentUrl.pathname && url.search === currentUrl.search) return;

      const normalizedHost = url.hostname.replace(/^www\./, '');
      const isInternal = normalizedHost === domain;
      const rel = (link.getAttribute('rel') || '').toLowerCase();
      const target = link.getAttribute('target') || '';

      const item = {
        index,
        rawHref,
        url: url.href,
        path: url.pathname + url.search,
        text: accessibleText || '[No accessible text]',
        isInternal,
        nofollow: rel.split(/\s+/).includes('nofollow'),
        sponsored: rel.split(/\s+/).includes('sponsored'),
        ugc: rel.split(/\s+/).includes('ugc'),
        targetBlank: target === '_blank'
      };

      if (!accessibleText) emptyAnchorLinks.push(item);
      if (genericAnchorPattern.test(accessibleText)) genericAnchorLinks.push(item);
      if (item.targetBlank && !/\bnoopener\b/.test(rel)) {
        targetBlankWithoutNoopener.push(item);
      }

      if (isInternal) {
        internalLinks.push(item);

        const key = url.pathname + url.search;
        const existing = linkMap.get(key) || {
          path: key,
          count: 0,
          texts: new Set(),
          urls: new Set(),
          nofollowCount: 0
        };

        existing.count++;
        if (accessibleText) existing.texts.add(accessibleText);
        existing.urls.add(url.href);
        if (item.nofollow) existing.nofollowCount++;
        linkMap.set(key, existing);
      } else {
        externalLinks.push(item);
        const host = normalizedHost || url.hostname;
        externalDomainMap.set(host, (externalDomainMap.get(host) || 0) + 1);
      }
    });

    const uniqueInternal = Array.from(linkMap.values())
      .map(item => ({
        ...item,
        texts: Array.from(item.texts),
        urls: Array.from(item.urls)
      }))
      .sort((a, b) => b.count - a.count || a.path.localeCompare(b.path));

    const externalDomains = Array.from(externalDomainMap.entries())
      .map(([host, count]) => ({ host, count }))
      .sort((a, b) => b.count - a.count || a.host.localeCompare(b.host));

    // ---------- Site architecture buckets from current page links ----------
    const pathBuckets = new Map();

    uniqueInternal.forEach(item => {
      let segment = '/';
      try {
        const pathOnly = new URL(item.urls[0], origin).pathname;
        const first = pathOnly.split('/').filter(Boolean)[0];
        segment = first ? `/${first}/` : '/';
      } catch (e) {}

      if (!pathBuckets.has(segment)) {
        pathBuckets.set(segment, { segment, pages: 0, links: 0 });
      }

      const bucket = pathBuckets.get(segment);
      bucket.pages++;
      bucket.links += item.count;
    });

    const architectureBuckets = Array.from(pathBuckets.values())
      .sort((a, b) => b.pages - a.pages || b.links - a.links);

    // ---------- Navigation / landmarks ----------
    const navItems = [];
    const navSeen = new Set();

    document.querySelectorAll('nav a[href], [role="navigation"] a[href], header a[href]').forEach(link => {
      const text = clean(link.textContent || link.getAttribute('aria-label'));
      if (!text) return;

      let href = link.getAttribute('href') || '';
      try { href = new URL(href, document.baseURI).href; } catch (e) {}

      const key = `${text}|${href}`;
      if (navSeen.has(key)) return;
      navSeen.add(key);

      navItems.push({ text: text.substring(0, 100), href });
    });

    const landmarks = {
      header: document.querySelectorAll('header').length,
      nav: document.querySelectorAll('nav,[role="navigation"]').length,
      main: document.querySelectorAll('main,[role="main"]').length,
      article: document.querySelectorAll('article').length,
      section: document.querySelectorAll('section').length,
      aside: document.querySelectorAll('aside').length,
      footer: document.querySelectorAll('footer').length
    };

    // ---------- Breadcrumbs ----------
    const breadcrumbs = [];
    const breadcrumbSeen = new Set();
    document.querySelectorAll(
      '[aria-label*="breadcrumb" i] a, [class*="breadcrumb" i] a, [itemtype*="BreadcrumbList"] a'
    ).forEach(link => {
      const text = clean(link.textContent);
      if (!text || breadcrumbSeen.has(text)) return;
      breadcrumbSeen.add(text);
      breadcrumbs.push(text);
    });

    // ---------- Images ----------
    const images = Array.from(document.images).map((img, index) => {
      const hasAlt = img.hasAttribute('alt');
      const alt = img.getAttribute('alt') ?? '';
      const widthAttr = img.getAttribute('width');
      const heightAttr = img.getAttribute('height');
      const isDecorative =
        (hasAlt && alt === '') ||
        img.getAttribute('role') === 'presentation' ||
        img.getAttribute('aria-hidden') === 'true';

      return {
        index,
        src: img.currentSrc || img.src || img.getAttribute('data-src') || '',
        alt,
        hasAlt,
        isDecorative,
        width: img.naturalWidth || img.width || Number(widthAttr) || 0,
        height: img.naturalHeight || img.height || Number(heightAttr) || 0,
        hasWidthAttr: !!widthAttr,
        hasHeightAttr: !!heightAttr,
        lazy: img.getAttribute('loading') === 'lazy'
      };
    });

    const imagesMissingAlt = images.filter(img => !img.hasAlt && !img.isDecorative);
    const imagesEmptyAlt = images.filter(img => img.hasAlt && img.alt === '');
    const imagesMissingDimensions = images.filter(
      img => !img.isDecorative && (!img.hasWidthAttr || !img.hasHeightAttr)
    );

    // ---------- Forms ----------
    const forms = Array.from(document.forms).map((form, index) => {
      const controls = Array.from(form.querySelectorAll('input, textarea, select, button'));
      const fields = Array.from(form.querySelectorAll('input, textarea, select'));
      const unlabeled = [];

      fields.forEach(field => {
        const type = (field.getAttribute('type') || '').toLowerCase();
        if (type === 'hidden' || type === 'submit' || type === 'button') return;

        const id = field.id;
        const hasForLabel = id ? !!document.querySelector(`label[for="${CSS.escape(id)}"]`) : false;
        const wrappedByLabel = !!field.closest('label');
        const ariaLabel = clean(field.getAttribute('aria-label'));
        const ariaLabelledBy = clean(field.getAttribute('aria-labelledby'));

        if (!hasForLabel && !wrappedByLabel && !ariaLabel && !ariaLabelledBy) {
          unlabeled.push({
            name: field.getAttribute('name') || '',
            type: field.tagName.toLowerCase() === 'input' ? type || 'text' : field.tagName.toLowerCase()
          });
        }
      });

      return {
        index,
        action: form.getAttribute('action') || '',
        method: (form.getAttribute('method') || 'get').toUpperCase(),
        id: form.id || '',
        controlCount: controls.length,
        fieldCount: fields.length,
        unlabeled
      };
    });

    const unlabeledFormFields = forms.reduce((sum, form) => sum + form.unlabeled.length, 0);

    // ---------- JSON-LD schema ----------
    const schemas = [];
    const schemaErrors = [];

    document.querySelectorAll('script[type="application/ld+json"]').forEach((script, index) => {
      try {
        const parsed = JSON.parse(script.textContent);
        const types = Array.from(getSchemaTypes(parsed));
        schemas.push({ index, data: parsed, types });
      } catch (e) {
        schemaErrors.push({ index, error: e.message });
      }
    });

    const schemaTypes = Array.from(new Set(schemas.flatMap(s => s.types))).sort();

    // ---------- Assets ----------
    const scripts = Array.from(document.querySelectorAll('script[src]')).map(s => s.src);
    const asyncScripts = Array.from(document.querySelectorAll('script[src][async]')).length;
    const deferScripts = Array.from(document.querySelectorAll('script[src][defer]')).length;
    const stylesheets = Array.from(document.querySelectorAll('link[rel~="stylesheet"]')).map(l => l.href);
    const inlineStyleElements = document.querySelectorAll('style').length;
    const inlineStyledElements = document.querySelectorAll('[style]').length;

    // ---------- DOM stats ----------
    const totalElements = document.getElementsByTagName('*').length;
    let maxDepth = 0;
    let deepestPath = '';
    const stack = [{ el: document.documentElement, depth: 0 }];

    while (stack.length) {
      const { el, depth } = stack.pop();

      if (depth > maxDepth) {
        maxDepth = depth;
        const className = typeof el.className === 'string'
          ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2)
          : [];

        deepestPath =
          el.tagName.toLowerCase() +
          (el.id ? `#${el.id}` : '') +
          (className.length ? `.${className.join('.')}` : '');
      }

      Array.from(el.children).forEach(child => {
        stack.push({ el: child, depth: depth + 1 });
      });
    }

    const domStats = { totalElements, maxDepth, deepestPath };

    const htmlSizeKB = new Blob([document.documentElement.outerHTML]).size / 1024;

    return {
      capturedAt: new Date().toISOString(),
      domain,
      origin,
      fullUrl,
      currentPath,
      title,
      description,
      htmlLang,
      viewport,
      robotsMeta,
      canonical,
      hasCanonical,
      canonicalMatches,
      metaTags,
      hreflang,

      headings,
      headingCounts,
      headingIssues,
      emptyHeadings,

      internalLinks,
      externalLinks,
      invalidLinks,
      emptyAnchorLinks,
      genericAnchorLinks,
      targetBlankWithoutNoopener,
      uniqueInternal,
      externalDomains,
      architectureBuckets,

      navItems,
      landmarks,
      breadcrumbs,

      images,
      imagesMissingAlt,
      imagesEmptyAlt,
      imagesMissingDimensions,

      forms,
      unlabeledFormFields,

      schemas,
      schemaErrors,
      schemaTypes,

      scripts,
      asyncScripts,
      deferScripts,
      stylesheets,
      inlineStyleElements,
      inlineStyledElements,

      domStats,
      htmlSizeKB,
      urlDepth: currentPath.split('/').filter(Boolean).length
    };
  };

  // ============================================================
  // AUDIT / SCORE
  // ============================================================

  const calculateAudit = (data) => {
    let score = 100;
    const issues = [];
    const warnings = [];
    const passed = [];

    const addIssue = (points, message, group = 'SEO') => {
      score -= points;
      issues.push({ severity: 'error', points, message, group });
    };

    const addWarning = (points, message, group = 'SEO') => {
      score -= points;
      warnings.push({ severity: 'warning', points, message, group });
    };

    const addPass = (message, group = 'SEO') => {
      passed.push({ severity: 'success', message, group });
    };

    // Title
    if (!data.title) addIssue(10, 'Missing document title.', 'Metadata');
    else {
      addPass('Document title is present.', 'Metadata');
      if (data.title.length < 20) addWarning(3, `Title is short (${data.title.length} characters).`, 'Metadata');
      if (data.title.length > 65) addWarning(2, `Title is long (${data.title.length} characters).`, 'Metadata');
    }

    // Description
    if (!data.description) addIssue(8, 'Missing meta description.', 'Metadata');
    else {
      addPass('Meta description is present.', 'Metadata');
      if (data.description.length < 50) addWarning(3, `Meta description is short (${data.description.length} characters).`, 'Metadata');
      if (data.description.length > 160) addWarning(2, `Meta description is long (${data.description.length} characters).`, 'Metadata');
    }

    // Headings
    if (data.headingCounts.h1 === 0) {
      addIssue(12, 'No H1 heading found.', 'Headings');
    } else if (data.headingCounts.h1 > 1) {
      addWarning(6, `Multiple H1 headings found (${data.headingCounts.h1}).`, 'Headings');
    } else {
      addPass('Exactly one H1 heading found.', 'Headings');
    }

    if (data.headingIssues.length) {
      addWarning(
        Math.min(8, data.headingIssues.length * 2),
        `${data.headingIssues.length} heading hierarchy skip${data.headingIssues.length === 1 ? '' : 's'} detected.`,
        'Headings'
      );
    } else if (data.headings.length) {
      addPass('No heading-level skips detected.', 'Headings');
    }

    if (data.emptyHeadings.length) {
      addWarning(
        Math.min(4, data.emptyHeadings.length),
        `${data.emptyHeadings.length} empty heading${data.emptyHeadings.length === 1 ? '' : 's'} found.`,
        'Headings'
      );
    }

    // Canonical
    if (!data.hasCanonical) {
      addWarning(5, 'Canonical link is missing.', 'Indexing');
    } else if (!data.canonicalMatches) {
      addWarning(3, 'Canonical points to a different URL.', 'Indexing');
    } else {
      addPass('Self-referencing canonical detected.', 'Indexing');
    }

    // Language and viewport
    if (!data.htmlLang) addWarning(4, 'HTML lang attribute is missing.', 'Technical');
    else addPass(`HTML language is set to "${data.htmlLang}".`, 'Technical');

    if (!data.viewport) addIssue(6, 'Viewport meta tag is missing.', 'Technical');
    else addPass('Viewport meta tag is present.', 'Technical');

    // Images
    if (data.imagesMissingAlt.length) {
      addIssue(
        Math.min(10, data.imagesMissingAlt.length * 2),
        `${data.imagesMissingAlt.length} image${data.imagesMissingAlt.length === 1 ? '' : 's'} missing an alt attribute.`,
        'Images'
      );
    } else if (data.images.length) {
      addPass('All non-decorative images have alt attributes.', 'Images');
    }

    if (data.imagesMissingDimensions.length) {
      addWarning(
        Math.min(5, data.imagesMissingDimensions.length),
        `${data.imagesMissingDimensions.length} non-decorative image${data.imagesMissingDimensions.length === 1 ? '' : 's'} missing width/height attributes.`,
        'Images'
      );
    }

    // Link quality
    if (data.emptyAnchorLinks.length) {
      addWarning(
        Math.min(5, data.emptyAnchorLinks.length),
        `${data.emptyAnchorLinks.length} link${data.emptyAnchorLinks.length === 1 ? '' : 's'} without accessible anchor text.`,
        'Links'
      );
    }

    if (data.genericAnchorLinks.length >= 3) {
      addWarning(
        2,
        `${data.genericAnchorLinks.length} links use generic anchor text such as "click here" or "read more".`,
        'Links'
      );
    }

    if (data.internalLinks.length < 3) {
      addWarning(4, `Low internal link count (${data.internalLinks.length}).`, 'Links');
    } else {
      addPass(`${data.internalLinks.length} internal link instances found.`, 'Links');
    }

    // Forms
    if (data.unlabeledFormFields) {
      addWarning(
        Math.min(6, data.unlabeledFormFields),
        `${data.unlabeledFormFields} form field${data.unlabeledFormFields === 1 ? '' : 's'} may be missing accessible labels.`,
        'Accessibility'
      );
    }

    // Structured data
    if (data.schemaErrors.length) {
      addWarning(
        Math.min(4, data.schemaErrors.length * 2),
        `${data.schemaErrors.length} invalid JSON-LD block${data.schemaErrors.length === 1 ? '' : 's'} detected.`,
        'Structured Data'
      );
    }

    // DOM / page complexity
    if (data.domStats.totalElements > 2500) {
      addWarning(3, `Large DOM (${data.domStats.totalElements.toLocaleString()} elements).`, 'Performance');
    }

    if (data.domStats.maxDepth > 32) {
      addWarning(2, `Deep DOM nesting (${data.domStats.maxDepth} levels).`, 'Performance');
    }

    if (data.htmlSizeKB > 750) {
      addWarning(3, `Large rendered HTML size (${data.htmlSizeKB.toFixed(1)} KB).`, 'Performance');
    }

    score = Math.max(0, Math.min(100, score));

    return { score, issues, warnings, passed };
  };

  // ============================================================
  // DOM SNAPSHOT
  // ============================================================

  const buildDomTree = (root, maxDepth = 3, maxChildren = 18) => {
    const build = (element, depth, key) => {
      if (!element || depth > maxDepth) return null;

      const tag = element.tagName?.toLowerCase() || 'node';
      const classes = typeof element.className === 'string'
        ? element.className.trim().split(/\s+/).filter(Boolean).slice(0, 2)
        : [];

      const children = Array.from(element.children || [])
        .slice(0, maxChildren)
        .map((child, index) => build(child, depth + 1, `${key}-${index}`))
        .filter(Boolean);

      return {
        key,
        tag,
        id: element.id || '',
        classes,
        childCount: element.children?.length || 0,
        textLength: clean(element.textContent).length,
        truncatedChildren: Math.max(0, (element.children?.length || 0) - maxChildren),
        children
      };
    };

    return build(root, 0, 'root');
  };

  // ============================================================
  // STATE
  // ============================================================

  let data = collectData();
  let audit = calculateAudit(data);
  let domTree = buildDomTree(document.body, 3, 18);

  let activeTab = 'overview';
  let structureView = 'graph';
  let mapQuery = '', mapPage = 0, selectedGroup = null, detailPage = 0, linkPage = 0;
  let graphZoom = 75;
  const pageSize = 12;
  const palettes = ['#2563eb','#0d9488','#7c3aed','#d97706','#0891b2','#db2777'];
  const icons = {overview:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',headings:'<path d="M4 5h16M4 12h10M4 19h13"/>',links:'<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/>',structure:'<rect x="9" y="2" width="6" height="6" rx="1"/><path d="M12 8v5M5 17v-4h14v4"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/>',assets:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-6 5 5 3-3 4 4"/>',technical:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',performance:'<path d="M3 18h18M5 15V9m7 6V4m7 11v-4"/>'};
  const icon = name => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.structure}</svg>`;
  const groupFor = item => { const p = new URL(item.urls[0]).pathname.split('/').filter(Boolean)[0]; return p ? '/' + p + '/' : '/'; };
  const pageControls = (id, page, total, size) => `<div class="ss-pager"><span>${total ? page*size+1 : 0}–${Math.min((page+1)*size,total)} of ${total}</span><button class="ss-action" data-page="${id}:prev" ${page===0?'disabled':''}>Previous</button><button class="ss-action" data-page="${id}:next" ${(page+1)*size>=total?'disabled':''}>Next</button></div>`;
  let linkFilter = 'all';
  let linkQuery = '';
  let headingQuery = '';
  let expandedDomNodes = new Set(['root']);

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '82vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  // ============================================================
  // RENDER HELPERS
  // ============================================================

  const scoreTone = () => {
    if (audit.score >= 85) return {
      label: 'Strong',
      color: 'var(--gdi-success)',
      bg: 'var(--gdi-success-light)'
    };
    if (audit.score >= 65) return {
      label: 'Needs work',
      color: 'var(--gdi-warning)',
      bg: 'var(--gdi-warning-light)'
    };
    return {
      label: 'Weak',
      color: 'var(--gdi-error)',
      bg: 'var(--gdi-error-light)'
    };
  };

  const metricCard = (label, value, sub = '', tone = 'primary') => `
    <div class="ss-card ss-metric" data-tone="${tone}">
      <div class="ss-kicker">${esc(label)}</div>
      <div style="font-size:28px;font-weight:900;color:var(--gdi-${tone});line-height:1.1;">${esc(value)}</div>
      ${sub ? `<div class="ss-muted" style="margin-top:5px;font-size:11px;">${esc(sub)}</div>` : ''}
    </div>
  `;

  const emptyState = (icon, title, message) => `
    <div class="ss-empty">
      <div style="font-size:36px;margin-bottom:10px;">${icon}</div>
      <div style="font-size:14px;font-weight:800;color:var(--gdi-text-primary);">${esc(title)}</div>
      <div class="ss-muted" style="font-size:12px;margin-top:5px;">${esc(message)}</div>
    </div>
  `;

  const renderIssueList = (items, emptyMessage = 'No issues found.') => {
    if (!items.length) {
      return `<div class="ss-pass">✅ ${esc(emptyMessage)}</div>`;
    }

    return items.map(item => {
      const isError = item.severity === 'error';
      const color = isError ? 'var(--gdi-error)' : 'var(--gdi-warning)';
      const bg = isError ? 'var(--gdi-error-light)' : 'var(--gdi-warning-light)';
      const icon = isError ? '🚨' : '⚠️';

      return `
        <div class="ss-audit-item" style="border-left-color:${color};background:${bg};">
          <div style="font-size:16px;">${icon}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:12px;font-weight:800;color:${color};">${esc(item.message)}</div>
            <div class="ss-muted" style="font-size:10px;margin-top:2px;">${esc(item.group)}${item.points ? ` · -${item.points} pts` : ''}</div>
          </div>
        </div>
      `;
    }).join('');
  };

  const renderOverview = () => {
    const tone = scoreTone();
    const totalIssues = audit.issues.length + audit.warnings.length;

    return `
      <div class="ss-grid ss-grid-4" style="margin-bottom:16px;">
        <div class="ss-card ss-metric">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <div class="ss-kicker">Structure Score</div>
              <div style="font-size:38px;font-weight:900;color:${tone.color};line-height:1;">${audit.score}</div>
            </div>
            <span class="ss-pill" style="color:${tone.color};background:${tone.bg};">${tone.label}</span>
          </div>
          <div class="ss-muted" style="font-size:11px;margin-top:8px;">Current-page structural audit, not a full-site crawl.</div>
        </div>

        ${metricCard('Internal links', data.internalLinks.length, `${data.uniqueInternal.length} unique destinations`)}
        ${metricCard('Headings', data.headings.length, `H1: ${data.headingCounts.h1}`)}
        ${metricCard('Audit findings', totalIssues, `${audit.issues.length} critical · ${audit.warnings.length} warnings`, totalIssues ? 'warning' : 'success')}
      </div>

      <div class="ss-grid ss-grid-2" style="margin-bottom:16px;">
        <div class="ss-card ss-visual-card"><div class="ss-section-title">${icon('links')} Link distribution</div><div class="ss-distribution" style="--internal:${data.internalLinks.length+data.externalLinks.length?100*data.internalLinks.length/(data.internalLinks.length+data.externalLinks.length):0}%"><span></span></div><div class="ss-distribution-labels"><span><i></i>Internal <b>${data.internalLinks.length}</b></span><span><i></i>External <b>${data.externalLinks.length}</b></span></div><div class="ss-muted">HTTP(S) links discovered in the rendered document.</div></div>
        <div class="ss-card ss-visual-card"><div class="ss-section-title">${icon('headings')} Heading distribution</div><div class="ss-heading-bars">${Object.entries(data.headingCounts).map(([name,count])=>`<div><span>${name.toUpperCase()}</span><div><i style="width:${100*count/Math.max(1,...Object.values(data.headingCounts))}%"></i></div><b>${count}</b></div>`).join('')}</div></div>
      </div>
      <div class="ss-grid ss-grid-2" style="margin-bottom:16px;">
        <div class="ss-card">
          <div class="ss-section-title">${icon('overview')} Priority Findings</div>
          <div class="ss-stack">
            ${renderIssueList([...audit.issues, ...audit.warnings].slice(0, 8), 'No structural problems detected by these checks.')}
          </div>
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('technical')} Page Identity</div>
          <div class="ss-kv">
            <div><span>URL</span><strong>${esc(data.fullUrl)}</strong></div>
            <div><span>Title</span><strong>${esc(data.title || 'Missing')}</strong></div>
            <div><span>Description</span><strong>${esc(data.description ? `${data.description.length} chars` : 'Missing')}</strong></div>
            <div><span>Canonical</span><strong>${esc(data.hasCanonical ? (data.canonicalMatches ? 'Self-referencing' : 'Different URL') : 'Missing')}</strong></div>
            <div><span>Language</span><strong>${esc(data.htmlLang || 'Missing')}</strong></div>
            <div><span>URL depth</span><strong>${data.urlDepth}</strong></div>
          </div>
        </div>
      </div>

      <div class="ss-grid ss-grid-2">
        <div class="ss-card">
          <div class="ss-section-title">${icon('structure')} Architecture Snapshot</div>
          <div class="ss-recommendation"><div><small>SUGGESTED VIEW</small><strong>${esc(detectArchitecture().label)} · ${mapModes[detectArchitecture().mode]}</strong><span>${esc(detectArchitecture().reason)} Open Structure → Path Map to explore.</span></div></div>
          ${
            data.architectureBuckets.length
              ? `<div class="ss-stack">
                  ${data.architectureBuckets.slice(0, 10).map(bucket => `
                    <div class="ss-row">
                      <div style="min-width:0;">
                        <div class="ss-code">${esc(bucket.segment)}</div>
                        <div class="ss-muted" style="font-size:10px;margin-top:2px;">${bucket.pages} linked page${bucket.pages === 1 ? '' : 's'}</div>
                      </div>
                      <span class="ss-pill">${bucket.links} links</span>
                    </div>
                  `).join('')}
                </div>`
              : emptyState('🗂️', 'No internal architecture found', 'No crawlable internal links were detected on this page.')
          }
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('structure')} Semantic Landmarks</div>
          <div class="ss-landmarks">
            ${Object.entries(data.landmarks).map(([name, count]) => `
              <div>
                <strong>${count}</strong>
                <span>${esc(name)}</span>
              </div>
            `).join('')}
          </div>
          <div class="ss-muted" style="font-size:11px;margin-top:14px;">
            Breadcrumbs: ${data.breadcrumbs.length ? esc(data.breadcrumbs.join(' › ')) : 'Not detected'}
          </div>
        </div>
      </div>
    `;
  };

  const renderHeadings = () => {
    const q = headingQuery.trim().toLowerCase();
    const filtered = data.headings.filter(h =>
      !q || h.text.toLowerCase().includes(q) || `h${h.level}`.includes(q)
    );

    return `
      <div class="ss-toolbar">
        <input id="ss-heading-search" class="ss-input" type="search" value="${esc(headingQuery)}" aria-label="Search headings" placeholder="Search headings...">
        <div class="ss-toolbar-note">
          H1 ${data.headingCounts.h1} · H2 ${data.headingCounts.h2} · H3 ${data.headingCounts.h3} · H4-H6 ${data.headingCounts.h4 + data.headingCounts.h5 + data.headingCounts.h6}
        </div>
      </div>

      <div class="ss-grid ss-grid-2">
        <div class="ss-card">
          <div class="ss-section-title">${icon('headings')} Heading Outline <span class="ss-count">${filtered.length}</span></div>
          ${
            filtered.length
              ? `<div class="ss-stack ss-scroll" style="max-height:520px;">
                  ${filtered.map(h => `
                    <div class="ss-heading-row" style="margin-left:${Math.min((h.level - 1) * 18, 72)}px;">
                      <span class="ss-hlevel">H${h.level}</span>
                      <div style="min-width:0;flex:1;">
                        <div style="font-size:12px;font-weight:700;color:var(--gdi-text-primary);">${esc(h.text || '[Empty heading]')}</div>
                        ${h.id ? `<div class="ss-muted ss-code" style="font-size:10px;margin-top:2px;">#${esc(h.id)}</div>` : ''}
                      </div>
                    </div>
                  `).join('')}
                </div>`
              : emptyState('📭', 'No matching headings', 'Try another search term.')
          }
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('headings')} Hierarchy Checks</div>
          <div class="ss-stack">
            ${
              data.headingIssues.length
                ? data.headingIssues.map(issue => `
                    <div class="ss-audit-item" style="border-left-color:var(--gdi-warning);background:var(--gdi-warning-light);">
                      <div>⚠️</div>
                      <div>
                        <div style="font-size:12px;font-weight:800;color:var(--gdi-warning);">${esc(issue.message)}</div>
                        <div class="ss-muted" style="font-size:10px;margin-top:2px;">
                          "${esc(issue.from.text || '[empty]')}" → "${esc(issue.to.text || '[empty]')}"
                        </div>
                      </div>
                    </div>
                  `).join('')
                : `<div class="ss-pass">✅ No heading-level skips detected.</div>`
            }

            ${
              data.emptyHeadings.length
                ? `<div class="ss-audit-item" style="border-left-color:var(--gdi-warning);background:var(--gdi-warning-light);">
                    <div>⚠️</div>
                    <div style="font-size:12px;font-weight:800;color:var(--gdi-warning);">${data.emptyHeadings.length} empty heading${data.emptyHeadings.length === 1 ? '' : 's'} found.</div>
                  </div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;
  };

  const getFilteredLinks = () => {
    let list = [];

    if (linkFilter === 'internal') list = data.internalLinks;
    else if (linkFilter === 'external') list = data.externalLinks;
    else if (linkFilter === 'nofollow') list = [...data.internalLinks, ...data.externalLinks].filter(l => l.nofollow);
    else if (linkFilter === 'follow') list = [...data.internalLinks, ...data.externalLinks].filter(l => !l.nofollow && !l.sponsored && !l.ugc);
    else if (linkFilter === 'sponsored') list = [...data.internalLinks, ...data.externalLinks].filter(l => l.sponsored);
    else if (linkFilter === 'ugc') list = [...data.internalLinks, ...data.externalLinks].filter(l => l.ugc);
    else if (linkFilter === 'empty') list = data.emptyAnchorLinks;
    else list = [...data.internalLinks, ...data.externalLinks];

    const q = linkQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(item =>
        item.url.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q)
      );
    }

    return list;
  };

  const renderLinks = () => {
    const filtered = getFilteredLinks();

    return `
      <div class="ss-toolbar">
        <input id="ss-link-search" class="ss-input" type="search" value="${esc(linkQuery)}" aria-label="Search links" placeholder="Search URL or anchor text...">
        <select id="ss-link-filter" class="ss-select" aria-label="Filter links">
          <option value="all" ${linkFilter === 'all' ? 'selected' : ''}>All links</option>
          <option value="internal" ${linkFilter === 'internal' ? 'selected' : ''}>Internal</option>
          <option value="external" ${linkFilter === 'external' ? 'selected' : ''}>External</option>
          <option value="nofollow" ${linkFilter === 'nofollow' ? 'selected' : ''}>Nofollow</option>
          <option value="follow" ${linkFilter === 'follow' ? 'selected' : ''}>Unqualified (follow)</option>
          <option value="sponsored" ${linkFilter === 'sponsored' ? 'selected' : ''}>Sponsored</option>
          <option value="ugc" ${linkFilter === 'ugc' ? 'selected' : ''}>UGC</option>
          <option value="empty" ${linkFilter === 'empty' ? 'selected' : ''}>Missing text</option>
        </select>
        <div class="ss-toolbar-note">${filtered.length} shown</div>
      </div>

      <div class="ss-grid ss-grid-3" style="margin-bottom:16px;">
        ${metricCard('Internal', data.internalLinks.length, `${data.uniqueInternal.length} unique`)}
        ${metricCard('External', data.externalLinks.length, `${data.externalDomains.length} domains`)}
        ${metricCard('Anchor issues', data.emptyAnchorLinks.length + data.genericAnchorLinks.length, `${data.emptyAnchorLinks.length} empty · ${data.genericAnchorLinks.length} generic`, (data.emptyAnchorLinks.length + data.genericAnchorLinks.length) ? 'warning' : 'success')}
      </div>

      <div class="ss-grid ss-grid-2">
        <div class="ss-card">
          <div class="ss-section-title">${icon('links')} Link Instances <span class="ss-count">${filtered.length}</span></div>
          ${
            filtered.length
              ? `<div class="ss-stack ss-scroll" style="max-height:500px;">
                  ${filtered.slice(linkPage * 50, (linkPage + 1) * 50).map(item => `
                    <div class="ss-link-row">
                      <div style="min-width:0;flex:1;">
                        <button class="ss-link-open" data-url="${esc(item.url)}">${esc(item.text)}</button>
                        <div class="ss-code ss-muted" style="font-size:10px;margin-top:3px;word-break:break-all;">${esc(item.url)}</div>
                      </div>
                      <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
                        <span class="ss-pill">${item.isInternal ? 'Internal' : 'External'}</span>
                        ${item.nofollow ? '<span class="ss-pill">nofollow</span>' : ''}
                        ${item.sponsored ? '<span class="ss-pill">sponsored</span>' : ''}
                        ${item.ugc ? '<span class="ss-pill">ugc</span>' : ''}
                      </div>
                    </div>
                  `).join('')}
                  ${pageControls('links', linkPage, filtered.length, 50)}
                </div>`
              : emptyState('🔎', 'No matching links', 'Change the link filter or search.')
          }
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('links')} External Domains</div>
          ${
            data.externalDomains.length
              ? `<div class="ss-stack ss-scroll" style="max-height:500px;">
                  ${data.externalDomains.slice(0, 80).map(item => `
                    <div class="ss-row">
                      <span style="font-size:12px;font-weight:700;color:var(--gdi-text-primary);">${esc(item.host)}</span>
                      <span class="ss-pill">${item.count}×</span>
                    </div>
                  `).join('')}
                </div>`
              : emptyState('🌐', 'No external domains', 'No crawlable external links were detected.')
          }
        </div>
      </div>
    `;
  };

  const renderAssets = () => {
    return `
      <div class="ss-grid ss-grid-4" style="margin-bottom:16px;">
        ${metricCard('Images', data.images.length, `${data.imagesMissingAlt.length} missing alt`)}
        ${metricCard('Scripts', data.scripts.length, `${data.asyncScripts} async · ${data.deferScripts} defer`)}
        ${metricCard('Stylesheets', data.stylesheets.length, `${data.inlineStyleElements} style blocks`)}
        ${metricCard('Forms', data.forms.length, `${data.unlabeledFormFields} possibly unlabeled fields`, data.unlabeledFormFields ? 'warning' : 'success')}
      </div>

      <div class="ss-grid ss-grid-2">
        <div class="ss-card">
          <div class="ss-section-title">${icon('assets')} Image Audit</div>
          <div class="ss-kv">
            <div><span>Total images</span><strong>${data.images.length}</strong></div>
            <div><span>Missing alt attribute</span><strong style="color:${data.imagesMissingAlt.length ? 'var(--gdi-error)' : 'var(--gdi-success)'}">${data.imagesMissingAlt.length}</strong></div>
            <div><span>Empty alt (often decorative)</span><strong>${data.imagesEmptyAlt.length}</strong></div>
            <div><span>Missing width/height attrs</span><strong style="color:${data.imagesMissingDimensions.length ? 'var(--gdi-warning)' : 'var(--gdi-success)'}">${data.imagesMissingDimensions.length}</strong></div>
            <div><span>Lazy loaded</span><strong>${data.images.filter(i => i.lazy).length}</strong></div>
          </div>

          ${
            data.imagesMissingAlt.length
              ? `<div class="ss-stack ss-scroll" style="max-height:220px;margin-top:12px;">
                  ${data.imagesMissingAlt.slice(0, 30).map(img => `
                    <div class="ss-code ss-item" style="font-size:10px;word-break:break-all;">${esc(img.src || '[no src]')}</div>
                  `).join('')}
                </div>`
              : ''
          }
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('assets')} Forms & Labels</div>
          ${
            data.forms.length
              ? `<div class="ss-stack">
                  ${data.forms.map((form, index) => `
                    <div class="ss-item">
                      <div class="ss-row" style="padding:0;border:0;background:transparent;">
                        <div>
                          <div style="font-size:12px;font-weight:800;color:var(--gdi-text-primary);">Form ${index + 1}${form.id ? ` · #${esc(form.id)}` : ''}</div>
                          <div class="ss-muted" style="font-size:10px;margin-top:2px;">${esc(form.method)} · ${form.fieldCount} fields · ${form.controlCount} controls</div>
                        </div>
                        <span class="ss-pill" style="${form.unlabeled.length ? 'color:var(--gdi-warning);background:var(--gdi-warning-light);' : 'color:var(--gdi-success);background:var(--gdi-success-light);'}">
                          ${form.unlabeled.length ? `${form.unlabeled.length} unlabeled` : 'Labels OK'}
                        </span>
                      </div>
                    </div>
                  `).join('')}
                </div>`
              : emptyState('📝', 'No forms detected', 'This page does not contain form elements.')
          }
        </div>
      </div>
    `;
  };

  const renderTechnical = () => {
    return `
      <div class="ss-grid ss-grid-2" style="margin-bottom:16px;">
        <div class="ss-card">
          <div class="ss-section-title">${icon('technical')} Technical Signals</div>
          <div class="ss-kv">
            <div><span>Canonical</span><strong>${esc(data.canonical || 'Missing')}</strong></div>
            <div><span>Canonical status</span><strong>${data.hasCanonical ? (data.canonicalMatches ? 'Self-referencing' : 'Different URL') : 'Missing'}</strong></div>
            <div><span>Robots meta</span><strong>${esc(data.robotsMeta || 'Not specified')}</strong></div>
            <div><span>Viewport</span><strong>${data.viewport ? 'Present' : 'Missing'}</strong></div>
            <div><span>HTML lang</span><strong>${esc(data.htmlLang || 'Missing')}</strong></div>
            <div><span>Hreflang links</span><strong>${data.hreflang.length}</strong></div>
            <div><span>Rendered HTML</span><strong>${data.htmlSizeKB.toFixed(1)} KB</strong></div>
          </div>
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('technical')} Structured Data</div>
          <div class="ss-kv">
            <div><span>Valid JSON-LD blocks</span><strong>${data.schemas.length}</strong></div>
            <div><span>Invalid JSON-LD blocks</span><strong style="color:${data.schemaErrors.length ? 'var(--gdi-error)' : 'var(--gdi-success)'}">${data.schemaErrors.length}</strong></div>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
            ${
              data.schemaTypes.length
                ? data.schemaTypes.map(type => `<span class="ss-pill">${esc(type)}</span>`).join('')
                : '<span class="ss-muted" style="font-size:11px;">No schema types detected.</span>'
            }
          </div>
        </div>
      </div>

      <div class="ss-card">
        <div class="ss-section-title">${icon('technical')} Metadata <span class="ss-count">${data.metaTags.length}</span></div>
        ${
          data.metaTags.length
            ? `<div class="ss-stack ss-scroll" style="max-height:400px;">
                ${data.metaTags.slice(0, 100).map(meta => `
                  <div class="ss-item">
                    <div style="font-size:10px;font-weight:900;color:var(--gdi-primary);text-transform:uppercase;">${esc(meta.name || '[unnamed]')}</div>
                    <div style="font-size:11px;color:var(--gdi-text-primary);word-break:break-word;margin-top:3px;">${esc(meta.value)}</div>
                  </div>
                `).join('')}
              </div>`
            : emptyState('🏷️', 'No metadata found', 'No meta tags were detected.')
        }
      </div>
    `;
  };

  const renderDomNode = (node, depth = 0) => {
    if (!node) return '';

    const hasChildren = node.children.length > 0;
    const expanded = expandedDomNodes.has(node.key);

    return `
      <div class="ss-dom-node" style="margin-left:${depth * 14}px;">
        <button class="ss-dom-toggle" data-node-key="${esc(node.key)}" ${hasChildren ? '' : 'disabled'} title="${node.childCount} direct children">
          <span class="ss-dom-arrow">${hasChildren ? (expanded ? '▼' : '▶') : '•'}</span>
          <span style="color:var(--gdi-primary);font-weight:800;">${esc(node.tag)}</span>
          ${node.id ? `<span style="color:var(--gdi-success);">#${esc(node.id)}</span>` : ''}
          ${node.classes.length ? `<span style="color:var(--gdi-warning);">.${esc(node.classes.join('.'))}</span>` : ''}
          <span class="ss-muted">(${node.childCount} children)</span>
        </button>

        ${
          hasChildren && expanded
            ? `<div>
                ${node.children.map(child => renderDomNode(child, depth + 1)).join('')}
                ${node.truncatedChildren ? `<div class="ss-muted" style="margin-left:${(depth + 1) * 14}px;font-size:10px;padding:2px 6px;">… ${node.truncatedChildren} more children not shown</div>` : ''}
              </div>`
            : ''
        }
      </div>
    `;
  };

  // Layout recommendations describe only the links visible in this snapshot.
  const mapModes = {tree:'Tree', network:'Network', silo:'Silo', radial:'Radial'};
  let mapMode = 'auto';
  const detectArchitecture = () => {
    const paths = data.uniqueInternal.map(i=>new URL(i.urls[0]).pathname.split('/').filter(Boolean));
    const total = paths.length, groups = data.architectureBuckets.length;
    const deep = paths.filter(p=>p.length>=2).length;
    const maxDepth = paths.reduce((m,p)=>Math.max(m,p.length),0);
    const repeated = data.architectureBuckets.filter(g=>g.segment!=='/' && g.pages>=3).length;
    const commerce = paths.filter(p=>p.some(s=>/^(products?|collections?|shop|catalog|product-category)$/i.test(s))).length;
    let mode='tree', label='Hierarchical URL pattern', reason=`${deep} of ${total} destinations have nested URL paths (maximum ${maxDepth} segments).`;
    if (!total) {label='Insufficient link data';reason='No internal destinations were detected. Refresh after the page loads.';}
    else if (commerce>=3 && commerce/total>=0.3) {mode='silo';label='Commerce-like URL pattern';reason=`${commerce} destinations contain shop, product, collection or catalog path segments.`;}
    else if (repeated>=3 && maxDepth<=3) {mode='silo';label='Grouped URL pattern';reason=`${repeated} sections contain at least three destinations each. Groups are URL-based, not confirmed topics.`;}
    else if (deep/total<0.25) {mode=total<=8?'radial':'network';label='Flat URL pattern';reason=`${total-deep} of ${total} destinations have at most one path segment.`;}
    return {mode,label,reason,total,groups,maxDepth,deep};
  };
  const effectiveMode = () => mapMode==='auto'?detectArchitecture().mode:mapMode;
  const modeNotes = {
    tree:'Dashed branches are inferred URL prefixes (up to 7 intermediate levels); leaf cards are observed URLs.',
    network:'Solid arrows show actual links from this page to the displayed destinations. No cross-page edges are inferred.',
    silo:'Cards group linked URLs by first path segment. This does not establish semantic topics or link silos.',
    radial:'Dashed spokes show inferred path groups around the current page, not verified links to group roots.'
  };
  const xml = value => String(value??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const shorten = (v,n=29) => {const a=Array.from(String(v));return a.length>n?a.slice(0,n-1).join('')+'…':a.join('');};
  const mapSvg = (items, destinations, group) => {
    const mode=effectiveMode(); let w=760,h=450; const parts=[];
    const fg='var(--gdi-text-primary, #17233a)', muted='var(--gdi-text-secondary, #52627b)', surface='var(--gdi-surface, #ffffff)', bg='var(--gdi-surface-secondary, #f5f7fb)', border='var(--gdi-border, #cbd5e1)';
    const text=(x,y,t,size=12,fill=fg,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${xml(t)}</text>`;
    const line=(x1,y1,x2,y2,dashed=true,arrow=false)=>parts.push(`<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="#94a3b8" stroke-width="1.6" ${dashed?'stroke-dasharray="5 4"':''} ${arrow?'marker-end="url(#ss-arrow)"':''}/>`);
    const card=(x,y,cw,ch,title,sub,color,opts={})=>{
      const attrs=opts.group!==undefined?`data-map-group="${xml(opts.group)}" role="button" tabindex="0" aria-pressed="${opts.group===selectedGroup}" aria-label="Inspect ${xml(opts.group)}"`:opts.url?`data-url="${xml(opts.url)}" class="ss-link-open" role="button" tabindex="0" aria-label="Open ${xml(title)}"`:'';
      parts.push(`<g ${attrs}><title>${xml(opts.full||title)}${sub?' — '+xml(sub):''}</title><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="8" fill="${opts.root?'#142b51':surface}" stroke="${color}" stroke-width="${opts.group===selectedGroup&&opts.group!==undefined?3:1.4}" ${opts.inferred?'stroke-dasharray="4 3"':''}/><rect x="${x+8}" y="${y+10}" width="4" height="${ch-20}" rx="2" fill="${color}"/>${text(x+20,y+21,shorten(title,Math.max(8,Math.floor((cw-30)/7))),12,opts.root?'#ffffff':fg,700)}${sub?text(x+20,y+ch-11,shorten(sub,Math.floor((cw-30)/6)),10,opts.root?'#dbeafe':muted):''}</g>`);
    };
    const heading = () => `${text(22,28,`${mapModes[mode]} view · ${shorten(data.domain||'Current page',55)}`,16,fg,750)}${text(22,48,shorten(data.currentPath,90),11,muted)}`;
    if (!items.length) {parts.push(text(w/2,200,'No matching path groups',16,fg,700,'middle'));}
    else if (mode==='radial') {
      w=850;h=650;const cx=w/2,cy=330,cw=142,ch=49;
      const coords=items.map((g,i)=>({g,x:cx+310*Math.cos(i*2*Math.PI/items.length-Math.PI/2)-cw/2,y:cy+235*Math.sin(i*2*Math.PI/items.length-Math.PI/2)-ch/2}));
      coords.forEach(n=>line(cx,cy,n.x+cw/2,n.y+ch/2));
      card(cx-105,cy-30,210,60,'Current page',data.currentPath,'#2563eb',{root:true,full:data.fullUrl});
      coords.forEach((n,i)=>card(n.x,n.y,cw,ch,n.g.segment,`${n.g.pages} URLs`,palettes[i%palettes.length],{group:n.g.segment}));
    } else if(mode==='silo') {
      w=810;h=80+Math.ceil(items.length/3)*155;
      const examples=new Map(); for(const item of data.uniqueInternal){const k=groupFor(item);if(!examples.has(k))examples.set(k,[]);if(examples.get(k).length<3)examples.get(k).push(item);}
      items.forEach((g,i)=>{const x=20+(i%3)*263,y=65+Math.floor(i/3)*155,c=palettes[i%palettes.length];parts.push(`<rect x="${x}" y="${y}" width="250" height="142" rx="12" fill="${surface}" stroke="${c}" stroke-dasharray="5 3"/>`);card(x+8,y+8,234,48,g.segment,`${g.pages} URLs · ${g.links} links`,c,{group:g.segment});(examples.get(g.segment)||[]).forEach((d,j)=>parts.push(text(x+15,y+76+j*17,shorten(d.path,34),11,fg)));if(g.pages>3)parts.push(text(x+15,y+131,`+ ${g.pages-3} more in inspector`,10,muted));});
    } else if(mode==='network') {
      w=760;h=Math.max(270,90+destinations.length*62);const rootY=70;
      destinations.forEach((d,i)=>line(220,rootY+25,390,70+i*62+24,false,true));
      card(20,rootY,200,50,'Current page',data.currentPath,'#2563eb',{root:true,full:data.fullUrl});
      destinations.forEach((d,i)=>card(390,70+i*62,345,48,d.path,`${d.count} observed link${d.count===1?'':'s'}`, '#0d9488',{url:d.urls[0],full:d.path}));
    } else {
      // Trie of inferred intermediate URL prefixes; full destination paths are separate leaves.
      const root={label:'URL root /',children:new Map(),depth:0};
      for(const d of destinations){const seg=new URL(d.urls[0]).pathname.split('/').filter(Boolean);let n=root;const prefix=seg.slice(0,Math.min(Math.max(0,seg.length-1),7));prefix.forEach((s,i)=>{const key='p:'+s;if(!n.children.has(key))n.children.set(key,{label:s+'/',full:'/'+prefix.slice(0,i+1).join('/')+'/',children:new Map(),depth:n.depth+1});n=n.children.get(key);});n.children.set('d:'+d.path,{label:d.path,full:d.path,children:new Map(),depth:n.depth+1,d});}
      let row=0,depth=0;const nodes=[];const place=n=>{depth=Math.max(depth,n.depth);const children=[...n.children.values()];children.forEach(place);n.y=children.length?children[0].y:80+row++*62;n.x=20+n.depth*190;nodes.push(n);};place(root);w=Math.max(760,40+depth*190+170);h=Math.max(240,100+row*62);nodes.forEach(n=>n.children.forEach(c=>line(n.x+166,n.y+23,c.x,c.y+23)));nodes.forEach(n=>card(n.x,n.y,166,46,n.label,n.d?`${n.d.count} link${n.d.count===1?'':'s'}`:'Inferred prefix',n.d?'#0d9488':'#64748b',{inferred:!n.d,url:n.d?.urls[0],full:n.full||n.label}));
    }
    const scope=mode==='tree'||mode==='network'?`Showing ${destinations.length} destinations in ${group?.segment||'no group'} · current inspector page`:`Showing ${items.length} path groups on this map page`;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="ss-architecture-svg" viewBox="0 0 ${w} ${h+58}" width="${w}" height="${h+58}" font-family="Arial, sans-serif" role="group" aria-label="${mapModes[mode]} architecture visualization"><title>${mapModes[mode]} architecture visualization</title><desc>${xml(modeNotes[mode])}</desc><defs><marker id="ss-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#64748b"/></marker></defs><rect width="${w}" height="${h+58}" rx="10" fill="${bg}"/>${heading()}${parts.join('')}${text(22,h+22,shorten(scope,110),11,fg,600)}${text(22,h+40,shorten(modeNotes[mode],120),10,muted)}<text x="${w-20}" y="${h+52}" text-anchor="end" font-size="9" fill="${muted}">Current-page snapshot · SEO Tools Pro</text></svg>`;
  };
  const exportMap = async format => {
    try {
      const live=content.querySelector('.ss-architecture-svg');if(!live)throw new Error('No map to export');
      const clone=live.cloneNode(true);const computed=getComputedStyle(live);
      for(const el of [clone,...clone.querySelectorAll('*')]){
        for(const a of [...el.attributes]){
          if(a.name.startsWith('data-')||['tabindex','role','aria-pressed','aria-label','class'].includes(a.name))el.removeAttribute(a.name);
          else if(a.value.includes('var('))el.setAttribute(a.name,a.value.replace(/var\((--[\w-]+),\s*([^)]*)\)/g,(_,key,fallback)=>computed.getPropertyValue(key).trim()||fallback));
        }
      }
      const svg=new XMLSerializer().serializeToString(clone);const filename=`site-architecture-${String(data.domain||'page').replace(/[^a-z0-9.-]/gi,'_')}-${effectiveMode()}-${Date.now()}`;
      if(format==='svg'){makeDownload(filename+'.svg',svg,'image/svg+xml;charset=utf-8');toast('SVG map exported.','success');return;}
      const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
      try {const image=new Image();await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error('SVG rendering failed'));image.src=url;});const width=Number(clone.getAttribute('width')),height=Number(clone.getAttribute('height'));const scale=Math.min(2,4096/Math.max(width,height));const canvas=document.createElement('canvas');canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(height*scale);const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');ctx.drawImage(image,0,0,canvas.width,canvas.height);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('PNG encoding failed');makeDownload(filename+'.png',blob,'image/png');toast('PNG map exported.','success');}finally{URL.revokeObjectURL(url);}
    }catch(e){toast('Could not export map: '+e.message,'error');}
  };

  const matchedGroups = () => {
    const q = mapQuery.trim().toLowerCase();
    const matching = new Set(data.uniqueInternal.filter(item => !q || item.path.toLowerCase().includes(q) || item.texts.some(t=>t.toLowerCase().includes(q))).map(groupFor));
    return data.architectureBuckets.filter(g => !q || g.segment.toLowerCase().includes(q) || matching.has(g.segment));
  };
  const groupItems = () => data.uniqueInternal.filter(i=>groupFor(i)===selectedGroup);
  const renderArchitectureGraph = () => {
    const all = matchedGroups();
    mapPage = Math.max(0, Math.min(mapPage, Math.ceil(all.length/pageSize)-1));
    const items = all.slice(mapPage*pageSize,(mapPage+1)*pageSize);
    if (!items.some(g=>g.segment===selectedGroup)) { selectedGroup=items[0]?.segment || null; detailPage=0; }
    const destinations=groupItems();
    detailPage=Math.max(0,Math.min(detailPage,Math.ceil(destinations.length/15)-1));
    const group=items.find(g=>g.segment===selectedGroup);
    const recommendation=detectArchitecture();
    const shown=destinations.slice(detailPage*15,(detailPage+1)*15);
    return `
      <div class="ss-recommendation"><div><small>LAYOUT RECOMMENDATION · CURRENT PAGE</small><strong>${esc(recommendation.label)} · ${mapModes[recommendation.mode]}</strong><span>${esc(recommendation.reason)} This is a heuristic, not a site-wide classification.</span></div><div class="ss-export-map"><button id="ss-export-svg" class="ss-action">↓ SVG</button><button id="ss-export-png" class="ss-action primary">↓ PNG</button></div></div>
      <div class="ss-map-controls"><label class="ss-mode-label">Layout <select id="ss-map-mode" class="ss-select" aria-label="Visualization mode"><option value="auto" ${mapMode==='auto'?'selected':''}>Auto · ${mapModes[recommendation.mode]}</option>${Object.entries(mapModes).map(([k,v])=>`<option value="${k}" ${mapMode===k?'selected':''}>${v}</option>`).join('')}</select></label>
        <input id="ss-map-search" class="ss-input" type="search" aria-label="Search path groups or destinations" placeholder="Search paths or anchor text…" value="${esc(mapQuery)}">
        <label class="ss-zoom-label">Zoom <input id="ss-graph-zoom" type="range" min="75" max="150" step="25" value="${graphZoom}" aria-label="Map zoom"><span id="ss-zoom-value">${graphZoom}%</span></label>
        <button id="ss-map-reset" class="ss-action">Reset view</button>
      </div>
      <div class="ss-explorer">
        <div class="ss-map-panel">
          <div class="ss-map-caption"><span>${icon('structure')} ${mapModes[effectiveMode()]} map</span><span>${all.length} groups · ${data.uniqueInternal.length} destinations total</span></div>
          <div class="ss-group-picker"><label for="ss-group-select">Inspect path group</label><select id="ss-group-select" class="ss-select" ${items.length?'':'disabled'}>${items.map(g=>`<option value="${esc(g.segment)}" ${g.segment===selectedGroup?'selected':''}>${esc(g.segment)} · ${g.pages} URLs</option>`).join('')}</select></div>
          <div class="ss-map-canvas">
            <div class="ss-map-inner" style="--ss-zoom:${graphZoom/100}">
              ${mapSvg(items,shown,group)}
            </div>
          </div>

          ${pageControls('map',mapPage,all.length,pageSize)}
          <div class="ss-map-foot">${esc(modeNotes[effectiveMode()])} Export includes the displayed map page, not all destinations.</div>
        </div>
        <aside class="ss-map-inspector">
          <div class="ss-map-caption"><span>${icon('links')} Destination inspector</span></div>
          ${group?`<div class="ss-inspector-head"><small>SELECTED PATH</small><strong>${esc(group.segment)}</strong><div class="ss-inspector-metrics"><span><b>${group.pages}</b>Unique URLs</span><span><b>${group.links}</b>Link instances</span></div></div><div class="ss-destination-list">${destinations.slice(detailPage*15,(detailPage+1)*15).map(item=>`<div class="ss-destination"><button class="ss-link-open" data-url="${esc(item.urls[0])}">${esc(item.path)} ↗</button><div class="ss-muted">${item.count} links${item.nofollowCount?' · '+item.nofollowCount+' nofollow':''}</div><small>${esc(item.texts.slice(0,3).join(' · ') || 'No anchor text')}</small></div>`).join('')}</div>${pageControls('detail',detailPage,destinations.length,15)}`:'<div class="ss-empty">Select a path group to inspect its destinations.</div>'}
        </aside>
      </div>`;
  };

  const renderStructure = () => {
    return `
      <div class="ss-toolbar">
        <div class="ss-segmented">
          <button class="ss-view-btn ${structureView === 'architecture' ? 'active' : ''}" data-view="architecture">Architecture</button>
          <button class="ss-view-btn ${structureView === 'dom' ? 'active' : ''}" data-view="dom">DOM Tree</button>
          <button class="ss-view-btn ${structureView === 'graph' ? 'active' : ''}" data-view="graph">Path Map</button>
        </div>
        <div class="ss-toolbar-note">Snapshot of the current page + internal destinations linked from it</div>
      </div>

      ${
        structureView === 'architecture'
          ? `<div class="ss-grid ss-grid-2">
              <div class="ss-card">
                <div class="ss-section-title">${icon('structure')} Internal Path Groups</div>
                ${
                  data.architectureBuckets.length
                    ? `<div class="ss-stack">
                        ${data.architectureBuckets.slice(0, 60).map(bucket => `
                          <div class="ss-row">
                            <div>
                              <div class="ss-code">${esc(bucket.segment)}</div>
                              <div class="ss-muted" style="font-size:10px;margin-top:2px;">${bucket.pages} unique linked pages</div>
                            </div>
                            <span class="ss-pill">${bucket.links} links</span>
                          </div>
                        `).join('')}
                      </div>`
                    : emptyState('🗂️', 'No path groups', 'No internal destinations could be grouped.')
                }
              </div>

              <div class="ss-card">
                <div class="ss-section-title">${icon('structure')} Navigation Inventory</div>
                ${
                  data.navItems.length
                    ? `<div class="ss-stack ss-scroll" style="max-height:500px;">
                        ${data.navItems.slice(0, 100).map(item => `
                          <div class="ss-row">
                            <button class="ss-link-open" data-url="${esc(item.href)}">${esc(item.text)}</button>
                          </div>
                        `).join('')}
                      </div>`
                    : emptyState('🧭', 'No navigation links detected', 'No links were found in nav, navigation roles, or the header.')
                }
              </div>
            </div>`
          : structureView === 'dom'
            ? `<div class="ss-card">
                <div class="ss-section-title">${icon('structure')} DOM Snapshot</div>
                <div class="ss-muted" style="font-size:10px;margin-bottom:10px;">Limited to 3 levels and 18 children per node to keep large pages responsive.</div>
                <div class="ss-dom-tree ss-scroll">${renderDomNode(domTree)}</div>
              </div>`
            : `<div class="ss-card">
                <div class="ss-section-title">${icon('structure')} Architecture Explorer</div>
                ${renderArchitectureGraph()}
              </div>`
      }
    `;
  };

  const renderPerformance = () => {
    return `
      <div class="ss-grid ss-grid-4" style="margin-bottom:16px;">
        ${metricCard('DOM elements', data.domStats.totalElements.toLocaleString(), `Depth ${data.domStats.maxDepth}`)}
        ${metricCard('Rendered HTML', `${data.htmlSizeKB.toFixed(1)} KB`, 'Approximate DOM serialization size')}
        ${metricCard('Scripts', data.scripts.length, `${data.asyncScripts} async · ${data.deferScripts} defer`)}
        ${metricCard('Styles', data.stylesheets.length, `${data.inlineStyledElements} inline-style elements`)}
      </div>

      <div class="ss-grid ss-grid-2">
        <div class="ss-card">
          <div class="ss-section-title">${icon('performance')} DOM Complexity</div>
          <div class="ss-kv">
            <div><span>Total elements</span><strong>${data.domStats.totalElements.toLocaleString()}</strong></div>
            <div><span>Maximum depth</span><strong>${data.domStats.maxDepth}</strong></div>
            <div><span>Deepest element seen</span><strong class="ss-code">${esc(data.domStats.deepestPath || 'n/a')}</strong></div>
          </div>
        </div>

        <div class="ss-card">
          <div class="ss-section-title">${icon('assets')} Asset Inventory</div>
          <div class="ss-kv">
            <div><span>External scripts</span><strong>${data.scripts.length}</strong></div>
            <div><span>Stylesheets</span><strong>${data.stylesheets.length}</strong></div>
            <div><span>&lt;style&gt; blocks</span><strong>${data.inlineStyleElements}</strong></div>
            <div><span>Elements with style=""</span><strong>${data.inlineStyledElements}</strong></div>
          </div>
          <div class="ss-muted" style="font-size:10px;margin-top:12px;">
            This inventory does not measure transferred bytes or Core Web Vitals.
          </div>
        </div>
      </div>
    `;
  };

  // ============================================================
  // MAIN RENDER
  // ============================================================

  const render = () => {
    const tone = scoreTone();
    const scrollTop=content.querySelector('.ss-main-scroll')?.scrollTop || 0;
    const canvasTop=content.querySelector('.ss-map-canvas')?.scrollTop || 0;
    const canvasLeft=content.querySelector('.ss-map-canvas')?.scrollLeft || 0;
    content.innerHTML = `
      <style>
        .ss-shell * { box-sizing:border-box; }
        .ss-shell { color:var(--gdi-text-primary); height:100%; display:flex; flex-direction:column; min-height:0; }
        .ss-tabs { display:flex;gap:2px;flex-wrap:wrap; }
        .ss-tab {
          border:0;background:transparent;color:var(--gdi-text-secondary);
          padding:10px 12px;border-radius:8px;font-size:12px;font-weight:800;
          cursor:pointer;white-space:nowrap;
        }
        .ss-tab:hover { background:var(--gdi-surface-secondary);color:var(--gdi-text-primary); }
        .ss-tab.active { background:var(--gdi-primary-light);color:var(--gdi-primary); }
        .ss-card {
          background:var(--gdi-surface);
          border:1px solid var(--gdi-border);
          border-radius:14px;
          padding:16px;
          min-width:0;
          box-shadow:0 1px 3px rgba(0,0,0,.035);
        }
        .ss-grid { display:grid;gap:14px; }
        .ss-grid-2 { grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr)); }
        .ss-grid-3 { grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr)); }
        .ss-grid-4 { grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr)); }
        .ss-kicker {
          color:var(--gdi-text-muted);font-size:10px;font-weight:900;
          text-transform:uppercase;letter-spacing:.55px;margin-bottom:9px;
        }
        .ss-section-title {
          color:var(--gdi-text-primary);font-size:14px;font-weight:900;
          margin-bottom:12px;display:flex;align-items:center;gap:7px;
        }
        .ss-muted { color:var(--gdi-text-muted); }
        .ss-code { font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; }
        .ss-stack { display:flex;flex-direction:column;gap:7px; }
        .ss-scroll { overflow:auto; }
        .ss-item {
          background:var(--gdi-surface-secondary);
          border:1px solid var(--gdi-border);
          border-radius:8px;padding:9px 10px;
        }
        .ss-row {
          display:flex;justify-content:space-between;align-items:center;gap:10px;
          background:var(--gdi-surface-secondary);
          border:1px solid var(--gdi-border);
          border-radius:8px;padding:9px 10px;
        }
        .ss-pill {
          display:inline-flex;align-items:center;justify-content:center;
          padding:3px 7px;border-radius:999px;
          background:var(--gdi-surface-tertiary);
          color:var(--gdi-text-secondary);
          font-size:9px;font-weight:900;white-space:nowrap;
        }
        .ss-count {
          font-size:9px;padding:2px 7px;border-radius:999px;
          background:var(--gdi-primary-light);color:var(--gdi-primary);
        }
        .ss-kv { display:flex;flex-direction:column;gap:0; }
        .ss-kv > div {
          display:flex;justify-content:space-between;gap:14px;
          padding:9px 0;border-bottom:1px solid var(--gdi-border);
          font-size:11px;align-items:flex-start;
        }
        .ss-kv > div:last-child { border-bottom:0; }
        .ss-kv span { color:var(--gdi-text-secondary);flex-shrink:0; }
        .ss-kv strong {
          color:var(--gdi-text-primary);font-weight:800;text-align:right;
          word-break:break-word;max-width:70%;
        }
        .ss-audit-item {
          display:flex;gap:10px;align-items:flex-start;
          border-left:3px solid;border-radius:8px;padding:9px 10px;
        }
        .ss-pass {
          color:var(--gdi-success);background:var(--gdi-success-light);
          border:1px solid var(--gdi-success);border-radius:8px;
          padding:10px;font-size:11px;font-weight:800;
        }
        .ss-empty {
          text-align:center;padding:35px 16px;color:var(--gdi-text-muted);
          border:1px dashed var(--gdi-border);border-radius:10px;
        }
        .ss-toolbar {
          display:flex;gap:8px;align-items:center;flex-wrap:wrap;
          margin-bottom:14px;padding:10px;
          border:1px solid var(--gdi-border);border-radius:10px;
          background:var(--gdi-surface);
        }
        .ss-toolbar-note {
          color:var(--gdi-text-muted);font-size:10px;font-weight:700;
          margin-left:auto;
        }
        .ss-input,.ss-select {
          border:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);
          color:var(--gdi-text-primary);border-radius:8px;padding:8px 10px;
          font:600 11px system-ui,sans-serif;outline:none;
        }
        .ss-input { flex:1 1 220px;min-width:170px; }
        .ss-input:focus,.ss-select:focus { border-color:var(--gdi-primary); }
        .ss-segmented {
          display:flex;gap:3px;padding:3px;border-radius:8px;
          background:var(--gdi-surface-secondary);
        }
        .ss-view-btn {
          border:0;background:transparent;color:var(--gdi-text-secondary);
          padding:6px 9px;border-radius:6px;cursor:pointer;
          font-size:10px;font-weight:800;
        }
        .ss-view-btn.active {
          background:var(--gdi-surface);color:var(--gdi-primary);
          box-shadow:0 1px 2px rgba(0,0,0,.06);
        }
        .ss-heading-row {
          display:flex;gap:8px;align-items:flex-start;
          padding:8px 9px;border-radius:8px;
          background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);
        }
        .ss-hlevel {
          flex-shrink:0;color:var(--gdi-primary);font-size:9px;font-weight:900;
          background:var(--gdi-primary-light);padding:3px 5px;border-radius:4px;
        }
        .ss-link-row {
          display:flex;gap:10px;align-items:flex-start;
          padding:9px;border-radius:8px;
          background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);
        }
        .ss-link-open {
          appearance:none;border:0;background:transparent;padding:0;margin:0;
          color:var(--gdi-primary);font-size:11px;font-weight:800;
          text-align:left;cursor:pointer;word-break:break-word;
        }
        .ss-link-open:hover { text-decoration:underline; }
        .ss-landmarks {
          display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,70px),1fr));gap:7px;
        }
        .ss-landmarks > div {
          padding:9px;text-align:center;background:var(--gdi-surface-secondary);
          border:1px solid var(--gdi-border);border-radius:8px;
        }
        .ss-landmarks strong {
          display:block;font-size:18px;color:var(--gdi-primary);
        }
        .ss-landmarks span {
          display:block;margin-top:2px;font-size:9px;color:var(--gdi-text-muted);
          text-transform:uppercase;font-weight:800;
        }
        .ss-dom-tree {
          max-height:560px;padding:12px;background:var(--gdi-surface-secondary);
          border:1px solid var(--gdi-border);border-radius:10px;
        }
        .ss-dom-toggle {
          appearance:none;width:100%;border:0;background:transparent;
          color:var(--gdi-text-secondary);padding:4px 5px;
          display:flex;gap:4px;align-items:center;text-align:left;
          font:600 10px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
          cursor:pointer;border-radius:5px;
        }
        .ss-dom-toggle:hover:not(:disabled) { background:var(--gdi-surface); }
        .ss-dom-toggle:disabled { cursor:default; }
        .ss-dom-arrow { width:12px;color:var(--gdi-text-muted); }
        .ss-graph-wrap {
          height:520px;width:100%;overflow:auto;
          background:var(--gdi-surface-secondary);
          border:1px solid var(--gdi-border);border-radius:10px;
        }
        .ss-main-scroll {
          flex:1;min-height:0;overflow:auto;padding:18px;
          background:var(--gdi-surface-secondary);
        }
        .ss-topbar {
          flex-shrink:0;display:flex;justify-content:space-between;
          gap:10px;align-items:center;flex-wrap:wrap;
          padding:10px 14px;border-bottom:1px solid var(--gdi-border);
          background:var(--gdi-surface);
        }
        .ss-actions { display:flex;gap:6px;flex-wrap:wrap;align-items:center; }
        .ss-action {
          border:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);
          color:var(--gdi-text-primary);padding:7px 9px;border-radius:7px;
          font-size:10px;font-weight:800;cursor:pointer;
        }
        .ss-action:hover { border-color:var(--gdi-primary);color:var(--gdi-primary); }
        .ss-action.primary {
          border-color:var(--gdi-primary);background:var(--gdi-primary);color:#fff;
        }
        @media (max-width:700px) {
          .ss-main-scroll { padding:12px; }
          .ss-topbar { align-items:flex-start; }
          .ss-toolbar-note { width:100%;margin-left:0; }
          .ss-kv strong { max-width:58%; }
        }

        .ss-shell {font-size:13px;--ss-blue:var(--gdi-primary);--ss-teal:#0d9488;}
        .ss-shell button,.ss-shell input,.ss-shell select {font-family:inherit;}
        .ss-shell button:focus-visible,.ss-shell input:focus-visible,.ss-shell select:focus-visible {outline:2px solid var(--gdi-primary);outline-offset:2px;}
        .ss-shell button:disabled {opacity:.45;cursor:default;}
        .ss-topbar {padding:12px 16px;gap:12px;}
        .ss-tabs {gap:4px;flex:1;}
        .ss-tab {display:flex;align-items:center;gap:7px;padding:10px 12px;font-size:13px;font-weight:700;}
        .ss-tab.active {background:var(--gdi-primary-light);box-shadow:inset 0 -2px var(--gdi-primary);}
        .ss-scope {display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:linear-gradient(110deg,#142444,#213e78);color:#fff;border-radius:12px;padding:16px 20px;margin:0 0 16px;}
        .ss-scope strong {font-size:17px;display:block;overflow-wrap:anywhere;}.ss-scope small {color:#c7dbff;font-size:12px;}.ss-scope-tag {color:#fff;background:#ffffff17;border:1px solid #ffffff30;border-radius:8px;padding:7px 10px;font-size:11px;}
        .ss-main-scroll {padding:16px;}.ss-card {border-radius:14px;box-shadow:0 3px 14px #00000008;padding:18px;}
        .ss-metric {border-top:3px solid var(--gdi-primary);background:linear-gradient(150deg,color-mix(in srgb,var(--gdi-primary) 6%,var(--gdi-surface)),var(--gdi-surface) 78%);}
        .ss-metric[data-tone=warning] {border-top-color:var(--gdi-warning);}.ss-metric[data-tone=success] {border-top-color:var(--gdi-success);}
        .ss-kicker {font-size:11px;letter-spacing:.5px;}.ss-section-title {font-size:15px;gap:9px;}.ss-section-title svg {color:var(--gdi-primary);}
        .ss-action,.ss-view-btn {font-size:12px;padding:9px 12px;}.ss-input,.ss-select {font-size:13px;padding:10px 12px;}.ss-toolbar-note {font-size:11px;}.ss-pill {font-size:10px;}.ss-kv>div {font-size:12px;}
        .ss-distribution {height:12px;border-radius:8px;background:#0d9488;overflow:hidden;margin:14px 0;}.ss-distribution span {display:block;width:var(--internal);height:100%;background:var(--gdi-primary);border-radius:8px;}.ss-distribution-labels {display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;}.ss-distribution-labels i {display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--gdi-primary);margin-right:6px;}.ss-distribution-labels span+span i {background:#0d9488;}
        .ss-heading-bars {display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;}.ss-heading-bars>div {display:flex;gap:8px;align-items:center;}.ss-heading-bars>div>div {height:7px;flex:1;background:var(--gdi-surface-tertiary);border-radius:5px;overflow:hidden;}.ss-heading-bars i {display:block;height:100%;background:var(--gdi-primary);border-radius:5px;}.ss-heading-bars b {min-width:18px;text-align:right;}
        .ss-map-controls {display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:12px;}.ss-zoom-label {display:flex;gap:8px;align-items:center;color:var(--gdi-text-secondary);font-size:12px;}.ss-zoom-label input {width:90px;accent-color:var(--gdi-primary);}
        .ss-explorer {display:grid;grid-template-columns:minmax(0,1.7fr) minmax(240px,1fr);gap:14px;align-items:start;}.ss-map-panel,.ss-map-inspector {min-width:0;border:1px solid var(--gdi-border);border-radius:14px;background:var(--gdi-surface);overflow:hidden;}
        .ss-map-caption {padding:13px 15px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--gdi-border);}.ss-map-caption span:first-child {display:flex;gap:8px;align-items:center;font-size:14px;font-weight:750;}.ss-map-caption span:last-child:not(:first-child) {font-size:11px;color:var(--gdi-text-secondary);}
        .ss-map-canvas {height:390px;overflow:auto;background-color:var(--gdi-surface-secondary);background-image:radial-gradient(var(--gdi-border) 1px,transparent 1px);background-size:18px 18px;padding:18px;}.ss-map-inner {zoom:var(--ss-zoom);width:100%;min-width:260px;display:flex;flex-direction:column;align-items:center;gap:0;}.ss-map-root {display:flex;align-items:center;gap:12px;max-width:90%;border-radius:12px;background:linear-gradient(130deg,#142444,#284d91);color:#fff;padding:14px 18px;box-shadow:0 6px 18px #14244430;}.ss-map-root svg {width:26px;height:26px;flex:none;}.ss-map-root div {min-width:0;}.ss-map-root small,.ss-map-root span {display:block;font-size:10px;color:#d4e2ff;overflow-wrap:anywhere;}.ss-map-root strong {display:block;font-size:15px;overflow-wrap:anywhere;}.ss-map-connector {width:2px;height:22px;background:var(--gdi-primary);opacity:.6;}
        .ss-map-nodes {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;border-top:2px solid color-mix(in srgb,var(--gdi-primary) 40%,transparent);padding-top:12px;}.ss-map-node {display:flex;align-items:center;gap:9px;min-width:0;text-align:left;color:var(--gdi-text-primary);border:1px solid var(--gdi-border);background:var(--gdi-surface);border-radius:10px;padding:12px 10px;cursor:pointer;box-shadow:0 2px 7px #00000008;}.ss-map-node.selected {border-color:var(--node-color);box-shadow:0 0 0 1px var(--node-color);background:color-mix(in srgb,var(--node-color) 7%,var(--gdi-surface));}.ss-node-icon {display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:8px;background:color-mix(in srgb,var(--node-color) 15%,var(--gdi-surface));color:var(--node-color);}.ss-node-text {flex:1;min-width:0;}.ss-node-text strong,.ss-node-text small {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.ss-node-text strong {font-size:12px;}.ss-node-text small {font-size:10px;color:var(--gdi-text-secondary);margin-top:3px;}.ss-node-arrow {font-size:18px;color:var(--node-color);}
        .ss-inspector-head {padding:16px;background:linear-gradient(145deg,var(--gdi-primary-light),var(--gdi-surface));border-bottom:1px solid var(--gdi-border);}.ss-inspector-head>small {display:block;color:var(--gdi-text-secondary);font-size:10px;font-weight:700;letter-spacing:.8px;}.ss-inspector-head>strong {display:block;font-size:20px;overflow-wrap:anywhere;margin:5px 0 12px;}.ss-inspector-metrics {display:grid;grid-template-columns:1fr 1fr;gap:8px;}.ss-inspector-metrics span {padding:10px;border:1px solid var(--gdi-border);background:var(--gdi-surface);border-radius:8px;font-size:11px;color:var(--gdi-text-secondary);}.ss-inspector-metrics b {display:block;font-size:22px;color:var(--gdi-primary);}.ss-destination-list {max-height:320px;overflow:auto;}.ss-destination {padding:12px 15px;border-bottom:1px solid var(--gdi-border);}.ss-destination:nth-child(even) {background:var(--gdi-surface-secondary);}.ss-destination .ss-link-open {font-size:12px;}.ss-destination .ss-muted,.ss-destination small {font-size:11px;display:block;margin-top:4px;overflow-wrap:anywhere;}.ss-pager {display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap;padding:10px 12px;}.ss-pager span {margin-right:auto;font-size:11px;color:var(--gdi-text-secondary);}.ss-map-foot {border-top:1px solid var(--gdi-border);padding:10px 12px;font-size:11px;color:var(--gdi-text-secondary);}
        .ss-recommendation{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 16px;margin-bottom:14px;border:1px solid var(--gdi-border);border-left:4px solid var(--gdi-primary);border-radius:12px;background:linear-gradient(110deg,var(--gdi-primary-light),var(--gdi-surface));}.ss-recommendation small,.ss-recommendation span{display:block;font-size:11px;color:var(--gdi-text-secondary);}.ss-recommendation strong{display:block;font-size:17px;margin:4px 0;}.ss-export-map{display:flex;gap:8px;}.ss-mode-label,.ss-group-picker{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--gdi-text-secondary);}.ss-group-picker{padding:10px 12px;flex-wrap:wrap;border-bottom:1px solid var(--gdi-border);}.ss-group-picker select{min-width:0;max-width:100%;flex:1;}.ss-map-inner{align-items:flex-start;width:max-content;min-width:100%;}.ss-architecture-svg{display:block;flex:none;max-width:none;}.ss-architecture-svg [role="button"]{cursor:pointer;}.ss-architecture-svg [role="button"]:focus-visible{outline:none;}.ss-architecture-svg [role="button"]:focus-visible>rect:first-of-type{stroke:#f59e0b;stroke-width:4px;}.ss-architecture-svg [role="button"]:hover>rect:first-of-type{stroke-width:3px;}
        @media(max-width:800px){.ss-explorer{grid-template-columns:1fr;}.ss-map-canvas{height:300px;}.ss-tab{padding:8px;font-size:12px;}.ss-heading-bars{grid-template-columns:1fr;}}
        @media(max-width:450px){.ss-map-nodes{grid-template-columns:1fr;}.ss-scope{padding:12px;}.ss-zoom-label{width:100%;}.ss-map-inner{min-width:0;}.ss-map-root{max-width:100%;}.ss-map-canvas{padding:10px;}}
      </style>

      <div class="ss-shell">
        <div class="ss-topbar">
          <div class="ss-tabs">
            <button class="ss-tab ${activeTab === 'overview' ? 'active' : ''}" data-tab="overview">${icon('overview')} Overview</button>
            <button class="ss-tab ${activeTab === 'headings' ? 'active' : ''}" data-tab="headings">${icon('headings')} Headings</button>
            <button class="ss-tab ${activeTab === 'links' ? 'active' : ''}" data-tab="links">${icon('links')} Links</button>
            <button class="ss-tab ${activeTab === 'structure' ? 'active' : ''}" data-tab="structure">${icon('structure')} Structure</button>
            <button class="ss-tab ${activeTab === 'assets' ? 'active' : ''}" data-tab="assets">${icon('assets')} Assets</button>
            <button class="ss-tab ${activeTab === 'technical' ? 'active' : ''}" data-tab="technical">${icon('technical')} Technical</button>
            <button class="ss-tab ${activeTab === 'performance' ? 'active' : ''}" data-tab="performance">${icon('performance')} DOM</button>
          </div>

          <div class="ss-actions">
            ${activeTab==='overview'?'':`<span class="ss-pill" style="color:${tone.color};background:${tone.bg};">Score ${audit.score}/100</span>`}
            <button id="ss-refresh" class="ss-action">↻ Refresh</button>
            <button id="ss-copy-summary" class="ss-action">📋 Summary</button>
            <button id="ss-export-json" class="ss-action">{} JSON</button>
            <button id="ss-export-csv" class="ss-action primary">⬇ CSV</button>
          </div>
        </div>

        <div class="ss-main-scroll gdi-scrollbar">
          <div class="ss-scope"><div><small>PAGE INTELLIGENCE · ${esc(new Date(data.capturedAt).toLocaleTimeString())}</small><strong>${esc(data.domain || 'Current document')}${esc(data.currentPath)}</strong></div><span class="ss-scope-tag">Current-page snapshot · Not a site crawl</span></div>
          ${activeTab === 'overview' ? renderOverview() : ''}
          ${activeTab === 'headings' ? renderHeadings() : ''}
          ${activeTab === 'links' ? renderLinks() : ''}
          ${activeTab === 'structure' ? renderStructure() : ''}
          ${activeTab === 'assets' ? renderAssets() : ''}
          ${activeTab === 'technical' ? renderTechnical() : ''}
          ${activeTab === 'performance' ? renderPerformance() : ''}
        </div>
      </div>
    `;

    bindEvents();
    const scroll=content.querySelector('.ss-main-scroll'); if(scroll)scroll.scrollTop=scrollTop;
    const canvas=content.querySelector('.ss-map-canvas'); if(canvas){canvas.scrollTop=canvasTop;canvas.scrollLeft=canvasLeft;}
  };

  // ============================================================
  // EXPORT
  // ============================================================

  const buildSummary = () => {
    const findings = [...audit.issues, ...audit.warnings];

    return [
      `Site Structure Report — ${data.domain}`,
      `URL: ${data.fullUrl}`,
      `Captured: ${new Date(data.capturedAt).toLocaleString()}`,
      `Structure Score: ${audit.score}/100`,
      '',
      `Title: ${data.title || 'Missing'}`,
      `Meta Description: ${data.description ? `${data.description.length} characters` : 'Missing'}`,
      `Canonical: ${data.canonical || 'Missing'}`,
      `H1 Count: ${data.headingCounts.h1}`,
      `Total Headings: ${data.headings.length}`,
      `Internal Links: ${data.internalLinks.length} (${data.uniqueInternal.length} unique destinations)`,
      `External Links: ${data.externalLinks.length} (${data.externalDomains.length} domains)`,
      `Images: ${data.images.length} (${data.imagesMissingAlt.length} missing alt attributes)`,
      `Forms: ${data.forms.length} (${data.unlabeledFormFields} possibly unlabeled fields)`,
      `DOM Elements: ${data.domStats.totalElements}`,
      `DOM Depth: ${data.domStats.maxDepth}`,
      `Rendered HTML: ${data.htmlSizeKB.toFixed(1)} KB`,
      '',
      'Priority Findings:',
      ...(findings.length
        ? findings.slice(0, 15).map(item => `- ${item.message}`)
        : ['- No issues detected by the current checks.'])
    ].join('\n');
  };

  const exportJson = () => {
    const exportData = {
      report: {
        generatedAt: new Date().toISOString(),
        score: audit.score,
        issues: audit.issues,
        warnings: audit.warnings,
        passed: audit.passed
      },
      page: {
        url: data.fullUrl,
        domain: data.domain,
        title: data.title,
        description: data.description,
        canonical: data.canonical,
        language: data.htmlLang,
        viewport: data.viewport,
        robots: data.robotsMeta,
        urlDepth: data.urlDepth
      },
      headings: data.headings,
      links: {
        internalCount: data.internalLinks.length,
        externalCount: data.externalLinks.length,
        uniqueInternal: data.uniqueInternal,
        externalDomains: data.externalDomains,
        emptyAnchorLinks: data.emptyAnchorLinks,
        genericAnchorLinks: data.genericAnchorLinks
      },
      architecture: data.architectureBuckets,
      layoutRecommendation: detectArchitecture(),
      images: {
        total: data.images.length,
        missingAlt: data.imagesMissingAlt,
        missingDimensions: data.imagesMissingDimensions
      },
      forms: data.forms,
      structuredData: {
        types: data.schemaTypes,
        invalidBlocks: data.schemaErrors
      },
      technical: {
        metaTags: data.metaTags,
        hreflang: data.hreflang,
        scripts: data.scripts.length,
        stylesheets: data.stylesheets.length,
        dom: data.domStats,
        renderedHtmlKB: Number(data.htmlSizeKB.toFixed(2))
      }
    };

    makeDownload(
      `site-structure-${data.domain}-${Date.now()}.json`,
      JSON.stringify(exportData, null, 2),
      'application/json;charset=utf-8'
    );

    toast('JSON report exported.', 'success');
  };

  const exportCsv = () => {
    const rows = [['Type', 'Category', 'Value', 'Details']];

    [...audit.issues, ...audit.warnings].forEach(item => {
      rows.push(['Finding', item.group, item.message, `${item.severity}; -${item.points || 0} points`]);
    });

    data.headings.forEach(h => {
      rows.push(['Heading', `H${h.level}`, h.text, h.id ? `#${h.id}` : '']);
    });

    data.uniqueInternal.forEach(item => {
      rows.push(['Internal Link', 'Destination', item.path, `${item.count} links; anchors: ${item.texts.join(' | ')}`]);
    });

    data.externalDomains.forEach(item => {
      rows.push(['External Domain', 'Domain', item.host, `${item.count} links`]);
    });

    data.imagesMissingAlt.forEach(img => {
      rows.push(['Image', 'Missing Alt', img.src, 'alt attribute missing']);
    });

    const csv = rows
      .map(row => row.map(value => `"${String(value ?? '').replace(/^(?:[\s]*[=+@-]|[\t\r\n])/, m=>"'"+m).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    makeDownload(
      `site-structure-${data.domain}-${Date.now()}.csv`,
      '\ufeff' + csv,
      'text/csv;charset=utf-8'
    );

    toast('CSV report exported.', 'success');
  };

  // ============================================================
  // EVENTS
  // ============================================================

  const bindEvents = () => {
    content.querySelectorAll('.ss-tab').forEach(button => {
      button.addEventListener('click', () => {
        activeTab = button.dataset.tab || 'overview';
        render(); content.querySelector('.ss-main-scroll').scrollTop=0; content.querySelector('.ss-tab.active')?.focus({preventScroll:true});
      });
    });

    content.querySelectorAll('.ss-view-btn').forEach(button => {
      button.addEventListener('click', () => {
        structureView = button.dataset.view || 'architecture';
        render(); content.querySelector('.ss-main-scroll').scrollTop=0; content.querySelector('.ss-view-btn.active')?.focus({preventScroll:true});
      });
    });

    content.querySelectorAll('.ss-link-open').forEach(button => {
      button.addEventListener('click', () => {
        const url = button.dataset.url;
        if (!url) return;
        try {
          const parsed = new URL(url, window.location.href);
          if (!['http:', 'https:'].includes(parsed.protocol)) return;
          window.open(parsed.href, '_blank', 'noopener,noreferrer');
        } catch (e) {}
      });
    });

    content.querySelectorAll('.ss-dom-toggle').forEach(button => {
      button.addEventListener('click', () => {
        if (button.disabled) return;
        const key = button.dataset.nodeKey;
        if (!key) return;

        if (expandedDomNodes.has(key)) expandedDomNodes.delete(key);
        else expandedDomNodes.add(key);

        render();
      });
    });

    content.querySelector('#ss-map-mode')?.addEventListener('change', e=>{mapMode=e.target.value;render();const c=content.querySelector('.ss-map-canvas');if(c){c.scrollTop=0;c.scrollLeft=0;}content.querySelector('#ss-map-mode')?.focus({preventScroll:true});});
    content.querySelector('#ss-group-select')?.addEventListener('change', e=>{selectedGroup=e.target.value;detailPage=0;render();content.querySelector('#ss-group-select')?.focus({preventScroll:true});});
    content.querySelector('#ss-export-svg')?.addEventListener('click',()=>exportMap('svg'));
    content.querySelector('#ss-export-png')?.addEventListener('click',()=>exportMap('png'));
    content.querySelectorAll('.ss-architecture-svg [role="button"]').forEach(node=>node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();node.dispatchEvent(new MouseEvent('click',{bubbles:true}));}}));
    content.querySelectorAll('[data-map-group]').forEach(button=>button.addEventListener('click',()=>{selectedGroup=button.dataset.mapGroup;detailPage=0;render();[...content.querySelectorAll('[data-map-group]')].find(b=>b.dataset.mapGroup===selectedGroup)?.focus({preventScroll:true});}));
    content.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>{const [kind,direction]=button.dataset.page.split(':');const delta=direction==='next'?1:-1;if(kind==='map'){mapPage+=delta;detailPage=0;}else if(kind==='detail')detailPage+=delta;else if(kind==='links')linkPage+=delta;render();}));
    content.querySelector('#ss-map-search')?.addEventListener('input',event=>{mapQuery=event.target.value;mapPage=0;detailPage=0;const caret=event.target.selectionStart;render();const next=content.querySelector('#ss-map-search');next?.focus({preventScroll:true});try{next?.setSelectionRange(caret,caret);}catch(e){}});
    content.querySelector('#ss-graph-zoom')?.addEventListener('input',event=>{graphZoom=Number(event.target.value);content.querySelector('.ss-map-inner')?.style.setProperty('--ss-zoom',graphZoom/100);content.querySelector('#ss-zoom-value').textContent=graphZoom+'%';});
    content.querySelector('#ss-map-reset')?.addEventListener('click',()=>{mapQuery='';mapPage=0;detailPage=0;selectedGroup=null;graphZoom=75;mapMode='auto';render();const c=content.querySelector('.ss-map-canvas');if(c){c.scrollTop=0;c.scrollLeft=0;}});
    const headingSearch = content.querySelector('#ss-heading-search');
    if (headingSearch) {
      headingSearch.addEventListener('input', event => {
        headingQuery = event.target.value;
        const caret = event.target.selectionStart;
        render();
        const next = content.querySelector('#ss-heading-search');
        if (next) {
          next.focus();
          try { next.setSelectionRange(caret, caret); } catch (e) {}
        }
      });
    }

    const linkSearch = content.querySelector('#ss-link-search');
    if (linkSearch) {
      linkSearch.addEventListener('input', event => {
        linkQuery = event.target.value; linkPage=0;
        const caret = event.target.selectionStart;
        render();
        const next = content.querySelector('#ss-link-search');
        if (next) {
          next.focus();
          try { next.setSelectionRange(caret, caret); } catch (e) {}
        }
      });
    }

    const linkFilterEl = content.querySelector('#ss-link-filter');
    if (linkFilterEl) {
      linkFilterEl.addEventListener('change', event => {
        linkFilter = event.target.value; linkPage=0;
        render();
      });
    }

    content.querySelector('#ss-refresh')?.addEventListener('click', () => {
      data = collectData();
      audit = calculateAudit(data);
      domTree = buildDomTree(document.body, 3, 18);
      expandedDomNodes = new Set(['root']);
      mapPage=0; detailPage=0; linkPage=0; selectedGroup=null;
      toast('Page structure refreshed.', 'success');
      render();
    });

    content.querySelector('#ss-copy-summary')?.addEventListener('click', async () => {
      try {
        await copyText(buildSummary());
        toast('Structure summary copied.', 'success');
      } catch (e) {
        toast('Could not copy the summary.', 'error');
      }
    });

    content.querySelector('#ss-export-json')?.addEventListener('click', exportJson);
    content.querySelector('#ss-export-csv')?.addEventListener('click', exportCsv);
  };

  // ============================================================
  // INIT
  // ============================================================

  render();

  GDI.createModal('Site Structure Visualizer Pro', content, {
    width: '96vw',
    maxWidth: '1280px',
    subtitle: 'Interactive current-page architecture and structural SEO analysis'
  });
}


// ==================== GOOGLE MAPS SCRAPER ====================
function scrapeGoogleMaps() {
  // ============================================================
  // GOOGLE MAPS RESULT CAPTURE PRO
  // Best-effort DOM extraction from the currently loaded Maps UI.
  // Uses semantic/accessibility selectors first and volatile CSS
  // class names only as fallbacks.
  //
  // IMPORTANT:
  // Google Maps markup changes frequently. This tool does not bypass
  // CAPTCHAs, access controls, rate limits, or authentication.
  // Users are responsible for complying with applicable Google terms.
  // ============================================================

  const CONFIG = {
    maxResultsDefault: 100,
    maxResultsLimit: 1000,
    maxScrollStepsDefault: 80,
    minDelay: 650,
    maxDelay: 1050,
    stagnantLimit: 6,
    renderThrottle: 350
  };

  const root = GDI.ShadowRoot || document.body;

  // ============================================================
  // GENERAL HELPERS
  // ============================================================

  const clean = value =>
    String(value ?? '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const normalize = value =>
    clean(value)
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();

  const esc = value => {
    const str = String(value ?? '');

    if (GDI.escapeHtml) {
      return GDI.escapeHtml(str);
    }

    return str.replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[char]));
  };

  const safeUrl = value => {
    try {
      const parsed = new URL(String(value || ''), location.href);

      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return '';
      }

      return parsed.href;
    } catch (error) {
      return '';
    }
  };

  const openSafe = value => {
    const url = safeUrl(value);
    if (!url) return;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const toast = (message, type = 'info') => {
    if (GDI.showNotification) {
      GDI.showNotification(message, type);
      return;
    }

    console.log(`[Maps Capture] ${message}`);
  };

  const copyText = async value => {
    try {
      if (GDI.copyToClipboard) {
        await GDI.copyToClipboard(String(value || ''));
      } else {
        await navigator.clipboard.writeText(String(value || ''));
      }

      return true;
    } catch (error) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = String(value || '');
        textarea.style.cssText =
          'position:fixed;left:-9999px;top:-9999px;opacity:0;';

        document.body.appendChild(textarea);
        textarea.select();

        const ok = document.execCommand('copy');
        textarea.remove();

        return ok;
      } catch (fallbackError) {
        return false;
      }
    }
  };

  const downloadBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');

    anchor.href = url;
    anchor.download = filename;
    triggerDownloadAnchor(anchor);

    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  const randomDelay = () =>
    CONFIG.minDelay +
    Math.round(Math.random() * (CONFIG.maxDelay - CONFIG.minDelay));

  const formatNumber = value => {
    const num = Number(value);

    if (!Number.isFinite(num)) return String(value || '');

    return num.toLocaleString();
  };

  // ============================================================
  // PAGE DETECTION
  // ============================================================

  const isGoogleHost = /(^|\.)google\./i.test(location.hostname);
  const isMapsHost = /^maps\.google\./i.test(location.hostname);

  const isGoogleMapsPage =
    isMapsHost ||
    (
      isGoogleHost &&
      (
        location.pathname.includes('/maps') ||
        location.search.includes('maps')
      )
    );

  // ============================================================
  // STATE
  // ============================================================

  let records = [];
  let activeTab = 'extract';

  let isMinimized = false;
  let isManual = false;
  let isScrolling = false;

  let manualHandler = null;
  let keydownHandler = null;

  let runToken = 0;
  let renderTimer = null;
  let destroyed = false;

  let modal = null;
  let overlay = null;
  let pill = null;

  const manualStyles = new Map();

  const uiState = {
    filter: '',
    sort: 'discovered',
    completeness: 'all',
    exportScope: 'filtered',
    maxResults: CONFIG.maxResultsDefault,
    maxScrollSteps: CONFIG.maxScrollStepsDefault,
    scrollSteps: 0,
    stagnantSteps: 0,
    status: 'Ready',
    lastAdded: 0
  };

  // ============================================================
  // MAPS DOM DISCOVERY
  // ============================================================

  function findFeed() {
    const candidates = [
      document.querySelector('div[role="feed"]'),
      document.querySelector('[role="main"] div[role="feed"]')
    ].filter(Boolean);

    return candidates[0] || null;
  }

  function findScrollContainer() {
    const feed = findFeed();

    if (feed) {
      const style = getComputedStyle(feed);

      if (
        style.overflowY === 'auto' ||
        style.overflowY === 'scroll' ||
        feed.scrollHeight > feed.clientHeight + 20
      ) {
        return feed;
      }
    }

    const semanticCandidates = Array.from(
      document.querySelectorAll(
        'div[role="main"], div[role="feed"], div[aria-label][tabindex="-1"]'
      )
    );

    const scrollables = semanticCandidates.filter(element => {
      try {
        const style = getComputedStyle(element);

        return (
          (
            style.overflowY === 'auto' ||
            style.overflowY === 'scroll'
          ) &&
          element.scrollHeight > element.clientHeight + 80
        );
      } catch (error) {
        return false;
      }
    });

    scrollables.sort((a, b) => {
      const aScore =
        (a.getAttribute('role') === 'feed' ? 100000 : 0) +
        a.scrollHeight;

      const bScore =
        (b.getAttribute('role') === 'feed' ? 100000 : 0) +
        b.scrollHeight;

      return bScore - aScore;
    });

    if (scrollables[0]) return scrollables[0];

    // Last-resort bounded scan. Avoid querying every div repeatedly.
    const fallback = Array.from(
      document.querySelectorAll(
        '[role="main"] div, [role="feed"] div'
      )
    )
      .slice(0, 800)
      .filter(element => {
        try {
          const style = getComputedStyle(element);

          return (
            (
              style.overflowY === 'auto' ||
              style.overflowY === 'scroll'
            ) &&
            element.scrollHeight >
              Math.max(500, element.clientHeight + 100)
          );
        } catch (error) {
          return false;
        }
      })
      .sort((a, b) => b.scrollHeight - a.scrollHeight);

    return fallback[0] || null;
  }

  function findResultCards() {
    const found = new Set();

    const add = element => {
      if (!(element instanceof Element)) return;

      const placeLink = findPlaceLink(element);
      if (!placeLink) return;

      found.add(element);
    };

    document
      .querySelectorAll('div[role="article"]')
      .forEach(add);

    document
      .querySelectorAll('[data-result-index], [data-result-id]')
      .forEach(add);

    const feed = findFeed();

    if (feed) {
      Array.from(feed.children).forEach(child => {
        const card =
          child.matches?.('div[role="article"]')
            ? child
            : child.querySelector?.('div[role="article"]');

        add(card || child);
      });
    }

    document
      .querySelectorAll('a[href*="/maps/place/"]')
      .forEach(link => {
        const card =
          link.closest('div[role="article"]') ||
          link.closest('[data-result-index]') ||
          link.closest('[data-result-id]') ||
          climbToResultContainer(link);

        add(card || link);
      });

    return Array.from(found);
  }

  function climbToResultContainer(element) {
    let node = element;

    for (let depth = 0; depth < 8 && node; depth++) {
      if (!(node instanceof Element)) break;

      const text = clean(node.textContent);

      if (
        text.length > 20 &&
        node.querySelector?.('a[href*="/maps/place/"]')
      ) {
        return node;
      }

      node = node.parentElement;
    }

    return null;
  }

  function findPlaceLink(container) {
    if (!(container instanceof Element)) return null;

    if (
      container.matches('a[href*="/maps/place/"]')
    ) {
      return container;
    }

    return (
      container.querySelector('a[href*="/maps/place/"]') ||
      container.querySelector('a[href*="/maps?cid="]') ||
      container.querySelector('a[aria-label][href*="/maps/"]') ||
      null
    );
  }

  // ============================================================
  // URL / IDENTIFIER PARSING
  // ============================================================

  function normalizeMapsUrl(value) {
    const url = safeUrl(value);
    if (!url) return '';

    try {
      const parsed = new URL(url);

      // Remove tracking-ish params while keeping query/cid identifiers.
      [
        'entry',
        'g_ep',
        'hl',
        'authuser'
      ].forEach(param => parsed.searchParams.delete(param));

      return parsed.href;
    } catch (error) {
      return url;
    }
  }

  function extractCoordinates(url) {
    const value = String(url || '');

    const atMatch =
      value.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);

    if (atMatch) {
      return {
        lat: atMatch[1],
        lng: atMatch[2]
      };
    }

    const dataMatch =
      value.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);

    if (dataMatch) {
      return {
        lat: dataMatch[1],
        lng: dataMatch[2]
      };
    }

    return null;
  }

  function extractIdentifiers(url) {
    const result = {
      placeId: '',
      cid: '',
      dataId: ''
    };

    const value = String(url || '');

    try {
      const parsed = new URL(value, location.href);

      result.placeId =
        parsed.searchParams.get('query_place_id') ||
        parsed.searchParams.get('place_id') ||
        '';

      result.cid =
        parsed.searchParams.get('cid') ||
        '';
    } catch (error) {}

    if (!result.placeId) {
      const placeIdMatch =
        value.match(/(?:!1s|place_id[:=])((?:ChI|Eh|Eic)[A-Za-z0-9_-]{10,})/);

      if (placeIdMatch) {
        result.placeId = placeIdMatch[1];
      }
    }

    const dataIdMatch =
      value.match(/!1s(0x[0-9a-f]+:0x[0-9a-f]+)/i);

    if (dataIdMatch) {
      result.dataId = dataIdMatch[1];
    }

    return result;
  }

  // ============================================================
  // VALUE EXTRACTION HELPERS
  // ============================================================

  function extractName(container, placeLink) {
    const candidates = [
      placeLink?.getAttribute('aria-label'),
      container.querySelector?.('[role="heading"]')?.textContent,
      container.querySelector?.('h1,h2,h3')?.textContent,

      // Volatile Google class names kept only as last-resort fallbacks.
      container.querySelector?.('.fontHeadlineSmall')?.textContent,
      container.querySelector?.('.qBF1Pd')?.textContent,
      container.querySelector?.('.NrDZNb')?.textContent
    ];

    for (const candidate of candidates) {
      let name = clean(candidate);

      if (!name) continue;

      name = name
        .replace(
          /\s*[·•]\s*[\d.,]+\s*(?:stars?|★).*$/i,
          ''
        )
        .replace(
          /\s+[\d.,]+\s*(?:stars?|★)\s*$/i,
          ''
        )
        .trim();

      if (
        name.length >= 2 &&
        !/^[\d.,]+$/.test(name)
      ) {
        return name;
      }
    }

    return '';
  }

  function extractRatingAndReviews(container) {
    const result = {
      rating: '',
      reviews: ''
    };

    const labelled = Array.from(
      container.querySelectorAll?.(
        '[role="img"][aria-label], [aria-label*="star"], [aria-label*="Star"]'
      ) || []
    );

    for (const element of labelled) {
      const label = clean(
        element.getAttribute('aria-label')
      );

      if (!label) continue;

      if (!result.rating) {
        const ratingMatch =
          label.match(/([\d]+(?:[.,]\d+)?)\s*(?:stars?|★)/i);

        if (ratingMatch) {
          result.rating =
            ratingMatch[1].replace(',', '.');
        }
      }

      if (!result.reviews) {
        const reviewsMatch =
          label.match(
            /([\d][\d.,\s]*[KMB]?)\s*(?:reviews?|ratings?)/i
          ) ||
          label.match(/\(([\d][\d.,\s]*[KMB]?)\)/i);

        if (reviewsMatch) {
          result.reviews =
            clean(reviewsMatch[1]);
        }
      }

      if (result.rating && result.reviews) break;
    }

    const fullText = clean(container.textContent);

    if (!result.rating) {
      const match =
        fullText.match(/\b([1-5](?:[.,]\d)?)\s*★/);

      if (match) {
        result.rating =
          match[1].replace(',', '.');
      }
    }

    if (!result.reviews) {
      const match =
        fullText.match(
          /\b([\d][\d.,\s]*[KMB]?)\s*(?:reviews?|ratings?)\b/i
        ) ||
        fullText.match(
          /\(([\d][\d.,\s]*[KMB]?)\)/
        );

      if (match) {
        result.reviews = clean(match[1]);
      }
    }

    return result;
  }

  function extractPhone(container, text) {
    const telLink =
      container.querySelector?.('a[href^="tel:"]');

    if (telLink) {
      return clean(
        decodeURIComponent(
          telLink.getAttribute('href')
            .replace(/^tel:/i, '')
        )
      );
    }

    const phoneItem =
      container.querySelector?.(
        '[data-item-id^="phone:tel:"]'
      );

    if (phoneItem) {
      const itemId =
        phoneItem.getAttribute('data-item-id') || '';

      const fromId =
        itemId.replace(/^phone:tel:/i, '');

      if (fromId) {
        return clean(
          decodeURIComponent(fromId)
        );
      }

      const aria =
        phoneItem.getAttribute('aria-label') || '';

      const match =
        aria.match(
          /(?:phone|call)[:\s]+(.+)/i
        );

      if (match) {
        return clean(match[1]);
      }
    }

    const phoneMatch =
      String(text || '').match(
        /(?:^|[^\d])(\+?\d[\d\s().\-]{7,}\d)(?:[^\d]|$)/
      );

    if (!phoneMatch) return '';

    const candidate = clean(phoneMatch[1]);
    const digits = candidate.replace(/\D/g, '');

    // Avoid mistaking short review counts/years for phones.
    return digits.length >= 8 && digits.length <= 16
      ? candidate
      : '';
  }

  function extractWebsite(container) {
    const preferred = [
      container.querySelector?.('a[data-item-id="authority"]'),
      container.querySelector?.('a[data-value="Website"]'),
      container.querySelector?.('a[aria-label*="Website"]'),
      container.querySelector?.('a[aria-label*="website"]')
    ].filter(Boolean);

    for (const link of preferred) {
      const url = safeUrl(link.href);
      if (url && !isGoogleUrl(url)) return url;
    }

    const links =
      Array.from(
        container.querySelectorAll?.('a[href^="http"]') || []
      );

    for (const link of links) {
      const url = safeUrl(link.href);

      if (
        url &&
        !isGoogleUrl(url) &&
        !/googleusercontent|gstatic|maps\.app\.goo\.gl/i.test(url)
      ) {
        return url;
      }
    }

    return '';
  }

  function isGoogleUrl(value) {
    try {
      const hostname =
        new URL(value).hostname.toLowerCase();

      return (
        hostname === 'google.com' ||
        hostname.endsWith('.google.com') ||
        /(^|\.)google\.[a-z.]+$/i.test(hostname)
      );
    } catch (error) {
      return false;
    }
  }

  function extractAddress(container, fullText, name, category) {
    const addressItem =
      container.querySelector?.(
        '[data-item-id^="address"]'
      );

    if (addressItem) {
      const aria =
        clean(addressItem.getAttribute('aria-label'));

      const text =
        clean(addressItem.textContent);

      const fromAria =
        aria.replace(/^address[:\s]*/i, '');

      if (fromAria && fromAria !== aria) {
        return fromAria;
      }

      if (text) return text;
    }

    const segments = getTextSegments(container);

    const candidates = segments.filter(segment => {
      const normalized = normalize(segment);

      if (!segment || segment.length < 6) return false;
      if (normalize(name) === normalized) return false;
      if (normalize(category) === normalized) return false;

      if (
        /(?:stars?|reviews?|ratings?|open|closed|closes|opens|website|directions)/i.test(segment)
      ) {
        return false;
      }

      if (
        /^[€£$¥₹]+$/.test(segment)
      ) {
        return false;
      }

      const phoneDigits =
        segment.replace(/\D/g, '');

      if (
        phoneDigits.length >= 8 &&
        phoneDigits.length <= 16 &&
        /[+().\-]/.test(segment)
      ) {
        return false;
      }

      return (
        /\d/.test(segment) ||
        /,\s*[A-Z]{2}\s+\d{4,6}\b/.test(segment) ||
        /\b(?:street|st\.?|avenue|ave\.?|road|rd\.?|boulevard|blvd\.?|drive|dr\.?|lane|ln\.?|highway|hwy\.?|way|court|ct\.?|plaza|square|district|city|province|state)\b/i.test(segment)
      );
    });

    if (candidates.length) {
      return candidates
        .sort((a, b) => b.length - a.length)[0];
    }

    const regexMatch =
      String(fullText || '').match(
        /\b\d{1,6}\s+[^•·\n]{4,120}\b(?:street|st\.?|avenue|ave\.?|road|rd\.?|boulevard|blvd\.?|drive|dr\.?|lane|ln\.?|way|court|ct\.?)\b[^•·\n]{0,100}/i
      );

    return clean(regexMatch?.[0]);
  }

  function extractCategory(container, name, rating, address) {
    const segments = getTextSegments(container);

    for (const segment of segments) {
      if (
        !segment ||
        segment.length < 2 ||
        segment.length > 65
      ) {
        continue;
      }

      const n = normalize(segment);

      if (n === normalize(name)) continue;
      if (n === normalize(address)) continue;

      if (
        rating &&
        segment.includes(rating)
      ) {
        continue;
      }

      if (
        /\d+(?:[.,]\d+)?\s*(?:stars?|★)/i.test(segment) ||
        /(?:reviews?|ratings?|open|closed|closes|opens|directions|website)/i.test(segment) ||
        /^[€£$¥₹]+$/.test(segment) ||
        /https?:\/\//i.test(segment)
      ) {
        continue;
      }

      const digits =
        segment.replace(/\D/g, '');

      if (digits.length >= 8) continue;

      // Category text on result cards is usually short and mostly words.
      if (
        /[\p{L}]/u.test(segment)
      ) {
        return segment;
      }
    }

    return '';
  }

  function getTextSegments(container) {
    const directText = [];

    const walker =
      document.createTreeWalker(
        container,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            const parent = node.parentElement;

            if (!parent) {
              return NodeFilter.FILTER_REJECT;
            }

            if (
              ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)
            ) {
              return NodeFilter.FILTER_REJECT;
            }

            const value = clean(node.nodeValue);

            return value
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT;
          }
        }
      );

    let current;

    while (
      (current = walker.nextNode()) &&
      directText.length < 150
    ) {
      const value = clean(current.nodeValue);

      if (
        value &&
        !directText.includes(value)
      ) {
        directText.push(value);
      }
    }

    return directText;
  }

  function extractPriceLevel(text) {
    const match =
      String(text || '').match(
        /(?:^|[\s·•])([€£$¥₹]{1,4})(?:[\s·•]|$)/
      );

    return match?.[1] || '';
  }

  function extractStatus(text) {
    const match =
      String(text || '').match(
        /\b(?:Open\s*24\s*hours|Open\s*now|Temporarily\s*closed|Permanently\s*closed|Closed|Closes?\s+(?:soon|at\s+[^·•]{1,20}|in\s+[^·•]{1,20})|Opens?\s+(?:soon|at\s+[^·•]{1,20}|in\s+[^·•]{1,20}|tomorrow))\b/i
      );

    return clean(match?.[0]);
  }

  function extractImage(container) {
    const images = Array.from(
      container.querySelectorAll?.('img[src]') || []
    );

    const preferred = images.find(image =>
      /googleusercontent|gstatic|maps\.gstatic/i.test(image.src)
    );

    return safeUrl(preferred?.src || images[0]?.src || '');
  }

  // ============================================================
  // RECORD EXTRACTION
  // ============================================================

  function extractBusiness(container, sourceType = 'result-card') {
    try {
      if (!(container instanceof Element)) return null;

      const placeLink = findPlaceLink(container);

      if (!placeLink && sourceType !== 'detail-pane') {
        return null;
      }

      const fullText = clean(container.textContent);

      const mapsUrl =
        normalizeMapsUrl(
          placeLink?.href ||
          (
            sourceType === 'detail-pane' &&
            location.pathname.includes('/maps/place/')
              ? location.href
              : ''
          )
        );

      const name =
        extractName(container, placeLink);

      if (
        !name ||
        name.length < 2 ||
        /^[\d.,]+$/.test(name)
      ) {
        return null;
      }

      const {
        rating,
        reviews
      } = extractRatingAndReviews(container);

      let address =
        extractAddress(
          container,
          fullText,
          name,
          ''
        );

      const category =
        extractCategory(
          container,
          name,
          rating,
          address
        );

      if (!address) {
        address =
          extractAddress(
            container,
            fullText,
            name,
            category
          );
      }

      const phone =
        extractPhone(container, fullText);

      const website =
        extractWebsite(container);

      const priceLevel =
        extractPriceLevel(fullText);

      const status =
        extractStatus(fullText);

      const coords =
        extractCoordinates(mapsUrl);

      const identifiers =
        extractIdentifiers(mapsUrl);

      const image =
        extractImage(container);

      const discoveredAt =
        new Date().toISOString();

      const record = {
        name,
        rating,
        reviews,
        category,
        address,
        phone,
        website,
        priceLevel,
        status,
        mapsUrl,
        image,

        // Only populated when the URL actually exposes these identifiers.
        placeId: identifiers.placeId,
        cid: identifiers.cid,
        dataId: identifiers.dataId,

        lat: coords?.lat || '',
        lng: coords?.lng || '',

        sourceType,
        discoveredAt
      };

      record._key =
        buildRecordKey(record);

      return record;
    } catch (error) {
      console.debug(
        'Maps Capture extraction skipped a node:',
        error
      );

      return null;
    }
  }

  function extractOpenPlace() {
    const heading =
      document.querySelector(
        'h1, [role="main"] h1, [role="main"] [role="heading"][aria-level="1"]'
      );

    if (!heading) return null;

    const main =
      heading.closest('[role="main"]') ||
      document.querySelector('[role="main"]') ||
      heading.parentElement;

    if (!main) return null;

    return extractBusiness(main, 'detail-pane');
  }

  function extractAllVisible() {
    const items = [];

    findResultCards().forEach(card => {
      const record =
        extractBusiness(card, 'result-card');

      if (record) items.push(record);
    });

    return items;
  }

  function buildRecordKey(record) {
    if (record.placeId) {
      return `place:${record.placeId}`;
    }

    if (record.cid) {
      return `cid:${record.cid}`;
    }

    if (record.dataId) {
      return `data:${record.dataId}`;
    }

    const name = normalize(record.name);
    const address = normalize(record.address);

    if (name && address) {
      return `name-address:${name}|${address}`;
    }

    if (
      name &&
      record.lat &&
      record.lng
    ) {
      return `name-coords:${name}|${record.lat}|${record.lng}`;
    }

    if (name && record.mapsUrl) {
      try {
        const parsed =
          new URL(record.mapsUrl);

        return `name-path:${name}|${parsed.pathname}`;
      } catch (error) {}
    }

    return `name:${name}`;
  }

  function sameBusiness(a, b) {
    if (!a || !b) return false;

    if (
      a.placeId &&
      b.placeId &&
      a.placeId === b.placeId
    ) {
      return true;
    }

    if (
      a.cid &&
      b.cid &&
      a.cid === b.cid
    ) {
      return true;
    }

    if (
      a.dataId &&
      b.dataId &&
      a.dataId === b.dataId
    ) {
      return true;
    }

    const nameA = normalize(a.name);
    const nameB = normalize(b.name);

    if (!nameA || nameA !== nameB) {
      return false;
    }

    const addressA = normalize(a.address);
    const addressB = normalize(b.address);

    if (
      addressA &&
      addressB &&
      addressA === addressB
    ) {
      return true;
    }

    if (
      a.lat &&
      a.lng &&
      b.lat &&
      b.lng &&
      a.lat === b.lat &&
      a.lng === b.lng
    ) {
      return true;
    }

    if (a.mapsUrl && b.mapsUrl) {
      try {
        const pathA =
          new URL(a.mapsUrl).pathname;

        const pathB =
          new URL(b.mapsUrl).pathname;

        if (pathA && pathA === pathB) {
          return true;
        }
      } catch (error) {}
    }

    // If one extraction has incomplete address/URL data, same normalized
    // name is accepted only when one side came from the open detail pane.
    if (
      a.sourceType === 'detail-pane' ||
      b.sourceType === 'detail-pane'
    ) {
      return true;
    }

    return false;
  }

  function mergeRecords(items) {
    let added = 0;
    let updated = 0;

    items.forEach(item => {
      if (!item?.name) return;

      const index =
        records.findIndex(existing =>
          sameBusiness(existing, item)
        );

      if (index === -1) {
        if (
          records.length >= uiState.maxResults
        ) {
          return;
        }

        records.push({
          ...item,
          _uid:
            `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
        });

        added += 1;
        return;
      }

      const before =
        JSON.stringify(records[index]);

      records[index] =
        mergeRecord(
          records[index],
          item
        );

      if (
        JSON.stringify(records[index]) !== before
      ) {
        updated += 1;
      }
    });

    uiState.lastAdded = added;

    return {
      added,
      updated
    };
  }

  function mergeRecord(existing, incoming) {
    const merged = {
      ...existing
    };

    const preferredFields = [
      'rating',
      'reviews',
      'category',
      'address',
      'phone',
      'website',
      'priceLevel',
      'status',
      'mapsUrl',
      'image',
      'placeId',
      'cid',
      'dataId',
      'lat',
      'lng'
    ];

    preferredFields.forEach(field => {
      const current =
        clean(merged[field]);

      const next =
        clean(incoming[field]);

      if (!current && next) {
        merged[field] = incoming[field];
      }
    });

    if (
      incoming.sourceType === 'detail-pane'
    ) {
      [
        'rating',
        'reviews',
        'category',
        'address',
        'phone',
        'website',
        'priceLevel',
        'status',
        'mapsUrl',
        'image',
        'placeId',
        'cid',
        'dataId',
        'lat',
        'lng'
      ].forEach(field => {
        if (clean(incoming[field])) {
          merged[field] = incoming[field];
        }
      });

      merged.sourceType =
        existing.sourceType === 'result-card'
          ? 'result-card + detail'
          : incoming.sourceType;
    }

    merged._key =
      buildRecordKey(merged);

    return merged;
  }

  // ============================================================
  // AUTO-SCROLL
  // ============================================================

  async function startAutoScroll() {
    if (isScrolling || destroyed) return;

    const scrollContainer =
      findScrollContainer();

    if (!scrollContainer) {
      toast(
        'Could not find the Google Maps result-list scroll container. Try scrolling the result sidebar manually, then use Extract Visible.',
        'error'
      );
      return;
    }

    uiState.maxResults =
      clampInt(
        modal?.querySelector('#gms-max-results')?.value,
        1,
        CONFIG.maxResultsLimit,
        CONFIG.maxResultsDefault
      );

    uiState.maxScrollSteps =
      clampInt(
        modal?.querySelector('#gms-max-scrolls')?.value,
        5,
        300,
        CONFIG.maxScrollStepsDefault
      );

    isScrolling = true;
    uiState.scrollSteps = 0;
    uiState.stagnantSteps = 0;
    uiState.status = 'Auto-scrolling';

    const token = ++runToken;

    activeTab = 'extract';

    mergeRecords(extractAllVisible());
    scheduleRender();

    let lastCount = records.length;
    let lastHeight = scrollContainer.scrollHeight;
    let lastTop = scrollContainer.scrollTop;

    while (
      isScrolling &&
      token === runToken &&
      !destroyed
    ) {
      if (
        records.length >= uiState.maxResults
      ) {
        finishAutoScroll(
          `Reached your ${uiState.maxResults}-result limit.`
        );
        break;
      }

      if (
        uiState.scrollSteps >=
        uiState.maxScrollSteps
      ) {
        finishAutoScroll(
          `Stopped after ${uiState.maxScrollSteps} scroll steps.`
        );
        break;
      }

      const beforeTop =
        scrollContainer.scrollTop;

      const step =
        Math.max(
          320,
          Math.min(
            900,
            scrollContainer.clientHeight * 0.72
          )
        );

      scrollContainer.scrollBy({
        top: step,
        behavior: 'auto'
      });

      await sleep(randomDelay());

      if (
        !isScrolling ||
        token !== runToken ||
        destroyed
      ) {
        break;
      }

      const mergeResult =
        mergeRecords(extractAllVisible());

      uiState.scrollSteps += 1;

      const currentHeight =
        scrollContainer.scrollHeight;

      const currentTop =
        scrollContainer.scrollTop;

      const moved =
        currentTop > beforeTop + 2 ||
        currentTop > lastTop + 2;

      const grew =
        currentHeight > lastHeight + 5;

      const gained =
        records.length > lastCount ||
        mergeResult.added > 0;

      if (!moved && !grew && !gained) {
        uiState.stagnantSteps += 1;
      } else if (gained || grew) {
        uiState.stagnantSteps = 0;
      } else {
        uiState.stagnantSteps += 1;
      }

      lastCount = records.length;
      lastHeight = currentHeight;
      lastTop = currentTop;

      uiState.status =
        `Auto-scrolling · step ${uiState.scrollSteps}/${uiState.maxScrollSteps}`;

      scheduleRender();

      if (
        reachedEndOfList(scrollContainer) &&
        uiState.stagnantSteps >= 2
      ) {
        finishAutoScroll(
          `Reached the apparent end of the loaded result list.`
        );
        break;
      }

      if (
        uiState.stagnantSteps >=
        CONFIG.stagnantLimit
      ) {
        finishAutoScroll(
          `Stopped after ${CONFIG.stagnantLimit} stagnant scans.`
        );
        break;
      }
    }
  }

  function reachedEndOfList(scrollContainer) {
    const distance =
      scrollContainer.scrollHeight -
      scrollContainer.clientHeight -
      scrollContainer.scrollTop;

    if (distance <= 4) {
      return true;
    }

    const feed = findFeed();
    const text = clean(feed?.textContent);

    return /you'?ve reached the end of the list|end of the list/i.test(text);
  }

  function stopAutoScroll(message = 'Stopped by user.') {
    if (!isScrolling) return;

    isScrolling = false;
    runToken += 1;
    uiState.status = message;

    scheduleRender();
  }

  function finishAutoScroll(message) {
    isScrolling = false;
    runToken += 1;
    uiState.status = message;

    toast(
      `${message} ${records.length} unique business${records.length === 1 ? '' : 'es'} captured.`,
      'success'
    );

    scheduleRender();
  }

  function clampInt(value, min, max, fallback) {
    const parsed =
      parseInt(value, 10);

    if (!Number.isFinite(parsed)) {
      return fallback;
    }

    return Math.max(
      min,
      Math.min(max, parsed)
    );
  }

  // ============================================================
  // MANUAL CAPTURE MODE
  // ============================================================

  function toggleManual() {
    if (isManual) {
      disableManualMode();
      toast('Manual capture disabled.', 'info');
      render();
      return;
    }

    isManual = true;

    manualHandler = event => {
      if (!isManual || destroyed) return;

      const target =
        event.target?.closest?.(
          'div[role="article"], [data-result-index], [data-result-id], a[href*="/maps/place/"]'
        );

      if (!target) return;

      const container =
        target.closest?.('div[role="article"]') ||
        target.closest?.('[data-result-index]') ||
        target.closest?.('[data-result-id]') ||
        climbToResultContainer(target) ||
        target;

      const business =
        extractBusiness(
          container,
          'manual'
        );

      if (!business?.name) return;

      event.preventDefault();
      event.stopPropagation();

      const existingIndex =
        records.findIndex(item =>
          sameBusiness(item, business)
        );

      if (
        container.classList.contains(
          'gms-manual-selected'
        )
      ) {
        container.classList.remove(
          'gms-manual-selected'
        );

        restoreManualStyle(container);

        if (existingIndex >= 0) {
          records.splice(existingIndex, 1);
        }

        toast(
          `Removed ${business.name}.`,
          'info'
        );

        scheduleRender();
        return;
      }

      rememberManualStyle(container);

      container.classList.add(
        'gms-manual-selected'
      );

      container.style.setProperty(
        'outline',
        '3px solid #2563eb',
        'important'
      );

      container.style.setProperty(
        'outline-offset',
        '2px',
        'important'
      );

      container.style.setProperty(
        'cursor',
        'pointer',
        'important'
      );

      const result =
        mergeRecords([business]);

      toast(
        result.added
          ? `Added ${business.name}.`
          : `Updated ${business.name}.`,
        'success'
      );

      scheduleRender();
    };

    document.addEventListener(
      'click',
      manualHandler,
      true
    );

    toast(
      'Manual capture enabled — click a visible Maps result card to add/remove it.',
      'info'
    );

    render();
  }

  function rememberManualStyle(element) {
    if (manualStyles.has(element)) return;

    manualStyles.set(element, {
      outline:
        element.style.getPropertyValue('outline'),
      outlinePriority:
        element.style.getPropertyPriority('outline'),

      outlineOffset:
        element.style.getPropertyValue('outline-offset'),
      outlineOffsetPriority:
        element.style.getPropertyPriority('outline-offset'),

      cursor:
        element.style.getPropertyValue('cursor'),
      cursorPriority:
        element.style.getPropertyPriority('cursor')
    });
  }

  function restoreManualStyle(element) {
    const saved =
      manualStyles.get(element);

    if (!saved) {
      element.style.removeProperty('outline');
      element.style.removeProperty('outline-offset');
      element.style.removeProperty('cursor');
      return;
    }

    restoreStyleProperty(
      element,
      'outline',
      saved.outline,
      saved.outlinePriority
    );

    restoreStyleProperty(
      element,
      'outline-offset',
      saved.outlineOffset,
      saved.outlineOffsetPriority
    );

    restoreStyleProperty(
      element,
      'cursor',
      saved.cursor,
      saved.cursorPriority
    );

    manualStyles.delete(element);
  }

  function restoreStyleProperty(
    element,
    property,
    value,
    priority
  ) {
    if (value) {
      element.style.setProperty(
        property,
        value,
        priority || ''
      );
    } else {
      element.style.removeProperty(property);
    }
  }

  function disableManualMode() {
    isManual = false;

    if (manualHandler) {
      document.removeEventListener(
        'click',
        manualHandler,
        true
      );

      manualHandler = null;
    }

    manualStyles.forEach(
      (_, element) => {
        element.classList.remove(
          'gms-manual-selected'
        );

        restoreManualStyle(element);
      }
    );

    manualStyles.clear();
  }

  // ============================================================
  // STATS / FILTERING
  // ============================================================

  function parseReviewCount(value) {
    const text =
      clean(value)
        .replace(/\s/g, '')
        .replace(/,/g, '');

    if (!text) return 0;

    const match =
      text.match(
        /^([\d.]+)([KMB])?$/i
      );

    if (!match) {
      const digits =
        Number(text.replace(/[^\d.]/g, ''));

      return Number.isFinite(digits)
        ? digits
        : 0;
    }

    let number =
      Number(match[1]);

    if (!Number.isFinite(number)) {
      return 0;
    }

    const suffix =
      match[2]?.toUpperCase();

    if (suffix === 'K') number *= 1000;
    if (suffix === 'M') number *= 1000000;
    if (suffix === 'B') number *= 1000000000;

    return Math.round(number);
  }

  function getStats() {
    const rated =
      records.filter(item =>
        Number.isFinite(Number(item.rating))
      );

    const avgRating =
      rated.length
        ? rated.reduce(
            (sum, item) =>
              sum + Number(item.rating),
            0
          ) / rated.length
        : 0;

    const categoryCounts = new Map();

    records.forEach(item => {
      if (!item.category) return;

      categoryCounts.set(
        item.category,
        (
          categoryCounts.get(item.category) ||
          0
        ) + 1
      );
    });

    const topCategory =
      Array.from(
        categoryCounts.entries()
      )
        .sort((a, b) => b[1] - a[1])[0]?.[0] ||
      '—';

    return {
      count: records.length,
      avgRating:
        avgRating
          ? avgRating.toFixed(1)
          : '—',
      topCategory,
      withPhone:
        records.filter(item => item.phone).length,
      withWebsite:
        records.filter(item => item.website).length,
      withAddress:
        records.filter(item => item.address).length,
      withCoords:
        records.filter(item =>
          item.lat && item.lng
        ).length
    };
  }

  function getFilteredRecords() {
    const filter =
      normalize(uiState.filter);

    let list =
      records.filter(item => {
        if (filter) {
          const haystack =
            normalize([
              item.name,
              item.category,
              item.address,
              item.phone,
              item.website,
              item.status
            ].join(' '));

          if (!haystack.includes(filter)) {
            return false;
          }
        }

        if (
          uiState.completeness === 'phone' &&
          !item.phone
        ) {
          return false;
        }

        if (
          uiState.completeness === 'website' &&
          !item.website
        ) {
          return false;
        }

        if (
          uiState.completeness === 'address' &&
          !item.address
        ) {
          return false;
        }

        if (
          uiState.completeness === 'missing-contact' &&
          item.phone &&
          item.website
        ) {
          return false;
        }

        return true;
      });

    if (uiState.sort === 'name') {
      list = list.slice().sort(
        (a, b) =>
          a.name.localeCompare(b.name)
      );
    }

    if (uiState.sort === 'rating') {
      list = list.slice().sort(
        (a, b) =>
          (Number(b.rating) || 0) -
          (Number(a.rating) || 0)
      );
    }

    if (uiState.sort === 'reviews') {
      list = list.slice().sort(
        (a, b) =>
          parseReviewCount(b.reviews) -
          parseReviewCount(a.reviews)
      );
    }

    if (uiState.sort === 'complete') {
      list = list.slice().sort(
        (a, b) =>
          completenessScore(b) -
          completenessScore(a)
      );
    }

    return list;
  }

  function completenessScore(item) {
    return [
      item.rating,
      item.reviews,
      item.category,
      item.address,
      item.phone,
      item.website,
      item.mapsUrl,
      item.lat && item.lng
    ].filter(Boolean).length;
  }

  // ============================================================
  // MODAL LIFECYCLE
  // ============================================================

  function buildModal() {
    advancedWorkspaceStyle();
    overlay =
      GDI.createElement('div');

    overlay.id =
      'gms-pro-overlay';

    overlay.classList.add(
      'gdi-pointer-auto'
    );

    overlay.style.cssText = [
      'position:fixed !important',
      'inset:0 !important',
      'z-index:2147483646 !important',
      'display:flex !important',
      'align-items:center !important',
      'justify-content:center !important',
      'padding:14px !important',
      'box-sizing:border-box !important',
      'background:var(--gdi-overlay) !important',
      'backdrop-filter:blur(10px) !important',
      'font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif !important'
    ].join(';');

    modal =
      GDI.createElement('div');

    modal.id =
      'gms-pro-modal';

    modal.style.cssText = [
      'position:relative !important',
      'display:flex !important',
      'flex-direction:column !important',
      'width:100% !important',
      'max-width:1180px !important',
      'max-height:94vh !important',
      'overflow:hidden !important',
      'border:1px solid var(--gdi-border) !important',
      'border-radius:18px !important',
      'background:var(--gdi-surface) !important',
      'color:var(--gdi-text-primary) !important',
      'box-shadow:0 24px 80px rgba(0,0,0,.35) !important'
    ].join(';');

    overlay.appendChild(modal);
    root.appendChild(overlay);

    overlay.addEventListener(
      'click',
      event => {
        if (
          event.target === overlay &&
          !isMinimized
        ) {
          destroy();
        }
      }
    );

    keydownHandler = event => {
      if (destroyed) return;

      if (event.key === 'Escape') {
        if (isMinimized) {
          restore();
        } else {
          destroy();
        }

        return;
      }

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'm'
      ) {
        event.preventDefault();
        toggleMinimize();
      }

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'e'
      ) {
        event.preventDefault();

        if (isGoogleMapsPage) {
          startAutoScroll();
        }
      }

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 's'
      ) {
        if (!isScrolling) return;

        event.preventDefault();
        stopAutoScroll();
      }
    };

    document.addEventListener(
      'keydown',
      keydownHandler
    );
  }

  function destroy() {
    if (destroyed) return;

    destroyed = true;

    stopAutoScroll(
      'Stopped because the tool was closed.'
    );

    disableManualMode();

    if (keydownHandler) {
      document.removeEventListener(
        'keydown',
        keydownHandler
      );

      keydownHandler = null;
    }

    if (renderTimer) {
      clearTimeout(renderTimer);
      renderTimer = null;
    }

    pill?.remove();
    pill = null;

    overlay?.remove();
    overlay = null;
    modal = null;
  }

  function minimize() {
    if (
      isMinimized ||
      !modal ||
      destroyed
    ) {
      return;
    }

    isMinimized = true;

    modal.style.display =
      'none';

    overlay.style.setProperty(
      'background',
      'transparent',
      'important'
    );

    overlay.style.setProperty(
      'backdrop-filter',
      'none',
      'important'
    );

    overlay.style.setProperty(
      'pointer-events',
      'none',
      'important'
    );

    pill =
      GDI.createElement('button');

    pill.type = 'button';

    pill.style.cssText = [
      'position:fixed !important',
      'right:18px !important',
      'bottom:18px !important',
      'z-index:2147483647 !important',
      'display:flex !important',
      'align-items:center !important',
      'gap:8px !important',
      'padding:10px 14px !important',
      'border:1px solid var(--gdi-border) !important',
      'border-radius:999px !important',
      'background:var(--gdi-surface) !important',
      'color:var(--gdi-text-primary) !important',
      'font:800 11px system-ui,sans-serif !important',
      'box-shadow:0 12px 34px rgba(0,0,0,.25) !important',
      'cursor:pointer !important',
      'pointer-events:auto !important'
    ].join(';');

    pill.textContent =
      `🗺️ ${records.length} captured · Restore`;

    pill.addEventListener(
      'click',
      restore
    );

    root.appendChild(pill);
  }

  function restore() {
    if (
      !isMinimized ||
      !modal ||
      destroyed
    ) {
      return;
    }

    isMinimized = false;

    pill?.remove();
    pill = null;

    modal.style.display =
      'flex';

    overlay.style.setProperty(
      'background',
      'var(--gdi-overlay)',
      'important'
    );

    overlay.style.setProperty(
      'backdrop-filter',
      'blur(10px)',
      'important'
    );

    overlay.style.setProperty(
      'pointer-events',
      'auto',
      'important'
    );

    render();
  }

  function toggleMinimize() {
    if (isMinimized) {
      restore();
    } else {
      minimize();
    }
  }

  // ============================================================
  // RENDERING
  // ============================================================

  function scheduleRender() {
    if (
      destroyed ||
      isMinimized
    ) {
      updatePill();
      return;
    }

    if (renderTimer) return;

    renderTimer =
      setTimeout(() => {
        renderTimer = null;
        render();
      }, CONFIG.renderThrottle);
  }

  function updatePill() {
    if (pill) {
      pill.textContent =
        `🗺️ ${records.length} captured · Restore`;
    }
  }

  function render() {
    if (
      destroyed ||
      !modal
    ) {
      return;
    }

    const stats =
      getStats();

    const filtered =
      getFilteredRecords();

    modal.innerHTML = `
      <style>
        .gms-pro-btn{
          border:1px solid var(--gdi-border);
          border-radius:8px;
          padding:8px 10px;
          background:var(--gdi-surface-secondary);
          color:var(--gdi-text-primary);
          font:800 10px system-ui,sans-serif;
          cursor:pointer;
          transition:transform .12s ease,box-shadow .12s ease,border-color .12s ease;
          white-space:nowrap;
        }
        .gms-pro-btn:hover:not(:disabled){
          transform:translateY(-1px);
          box-shadow:0 3px 10px rgba(0,0,0,.08);
          border-color:var(--gdi-primary);
        }
        .gms-pro-btn:disabled{
          opacity:.5;
          cursor:not-allowed;
        }
        .gms-pro-primary{
          background:var(--gdi-primary-gradient);
          color:#fff;
          border-color:transparent;
        }
        .gms-pro-danger{
          background:var(--gdi-error-light);
          color:var(--gdi-error);
          border-color:var(--gdi-error);
        }
        .gms-pro-warning{
          background:var(--gdi-warning-light);
          color:var(--gdi-warning);
          border-color:var(--gdi-warning);
        }
        .gms-pro-input,
        .gms-pro-select{
          box-sizing:border-box;
          padding:8px 9px;
          border:1px solid var(--gdi-border);
          border-radius:8px;
          background:var(--gdi-surface);
          color:var(--gdi-text-primary);
          font:600 10px system-ui,sans-serif;
          outline:none;
        }
        .gms-pro-input:focus,
        .gms-pro-select:focus{
          border-color:var(--gdi-primary);
          box-shadow:0 0 0 2px var(--gdi-primary-light);
        }
        .gms-pro-scroll{
          scrollbar-width:thin;
        }
      </style>

      ${renderHeader(stats)}
      ${renderTabs()}

      <div class="gms-pro-scroll" style="flex:1;min-height:0;overflow-y:auto;background:var(--gdi-surface);">
        ${
          activeTab === 'extract'
            ? renderExtractTab(stats)
            : renderResultsTab(filtered)
        }
      </div>

      ${renderFooter()}
    `;

    bindModalEvents();
    updatePill();
  }

  function renderHeader(stats) {
    return `
      <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;padding:13px 16px;border-bottom:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:var(--gdi-primary-gradient);font-size:19px;">🗺️</div>
          <div>
            <div style="font-size:15px;font-weight:900;color:var(--gdi-text-primary);">Maps Result Capture Pro</div>
            <div style="font-size:10px;color:var(--gdi-text-muted);margin-top:2px;">
              ${
                isGoogleMapsPage
                  ? esc(uiState.status)
                  : 'Open a Google Maps results page to capture visible listings.'
              }
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
          ${
            stats.count
              ? `<span style="padding:5px 9px;border-radius:999px;background:var(--gdi-primary-light);color:var(--gdi-primary);font-size:10px;font-weight:900;">${stats.count} captured</span>`
              : ''
          }

          <button id="gms-minimize" class="gms-pro-btn" title="Minimize (Ctrl/Cmd+M)">−</button>
          <button id="gms-close" class="gms-pro-btn gms-pro-danger" title="Close (Esc)">✕</button>
        </div>
      </div>
    `;
  }

  function renderTabs() {
    return `
      <div style="display:flex;gap:2px;padding:0 14px;border-bottom:1px solid var(--gdi-border);background:var(--gdi-surface);">
        <button
          class="gms-tab"
          data-tab="extract"
          style="padding:10px 12px;border:0;border-bottom:3px solid ${activeTab === 'extract' ? 'var(--gdi-primary)' : 'transparent'};background:transparent;color:${activeTab === 'extract' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font:800 11px system-ui,sans-serif;cursor:pointer;"
        >Extract</button>

        <button
          class="gms-tab"
          data-tab="results"
          style="padding:10px 12px;border:0;border-bottom:3px solid ${activeTab === 'results' ? 'var(--gdi-primary)' : 'transparent'};background:transparent;color:${activeTab === 'results' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font:800 11px system-ui,sans-serif;cursor:pointer;"
        >
          Results
          ${
            records.length
              ? `<span style="margin-left:4px;padding:2px 6px;border-radius:999px;background:var(--gdi-primary);color:#fff;font-size:8px;">${records.length}</span>`
              : ''
          }
        </button>
      </div>
    `;
  }

  function renderExtractTab(stats) {
    if (!isGoogleMapsPage) {
      return `
        <div style="display:flex;align-items:center;justify-content:center;min-height:420px;padding:30px;text-align:center;">
          <div style="max-width:520px;">
            <div style="font-size:54px;margin-bottom:10px;">🗺️</div>
            <div style="font-size:18px;font-weight:900;color:var(--gdi-text-primary);">Google Maps is not open in this tab</div>
            <div style="font-size:11px;line-height:1.55;color:var(--gdi-text-muted);margin-top:7px;">
              Open Google Maps, run a business search, then launch this tool from that tab.
            </div>

            <div style="display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
              <button id="gms-open-maps" class="gms-pro-btn gms-pro-primary">Open Google Maps</button>
              <button id="gms-open-terms" class="gms-pro-btn">Google Terms</button>
            </div>
          </div>
        </div>
      `;
    }

    const progress =
      uiState.maxResults
        ? Math.min(
            100,
            (records.length / uiState.maxResults) * 100
          )
        : 0;

    return `
      <div style="padding:14px 16px;">
        <div style="padding:10px 11px;border-radius:9px;background:var(--gdi-warning-light);color:var(--gdi-warning);font-size:9px;line-height:1.5;margin-bottom:12px;">
          <strong>Usage note:</strong> this is a best-effort DOM helper, not an official Google data API. Google restricts automated access/scraping and Maps content extraction in its applicable terms. Do not use this tool to bypass controls, CAPTCHAs, or access restrictions.
          <button id="gms-open-terms" style="margin-left:5px;border:0;background:transparent;color:inherit;text-decoration:underline;font:inherit;font-weight:900;cursor:pointer;">Review Google terms</button>
        </div>

        ${
          stats.count
            ? `
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:8px;margin-bottom:12px;">
                ${statCard('Captured', stats.count, 'var(--gdi-primary)')}
                ${statCard('Avg Rating', stats.avgRating === '—' ? '—' : `${stats.avgRating}★`, 'var(--gdi-warning)')}
                ${statCard('With Phone', stats.withPhone, 'var(--gdi-success)')}
                ${statCard('With Website', stats.withWebsite, 'var(--gdi-primary)')}
                ${statCard('With Address', stats.withAddress, 'var(--gdi-text-primary)')}
                ${statCard('Coordinates', stats.withCoords, 'var(--gdi-text-secondary)')}
              </div>
            `
            : ''
        }

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px;margin-bottom:12px;">
          <div style="padding:12px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);">
            <div style="font-size:10px;font-weight:900;color:var(--gdi-text-primary);margin-bottom:8px;">Automatic capture</div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:8px;">
              <label style="font-size:9px;font-weight:800;color:var(--gdi-text-muted);">
                Result limit
                <input
                  id="gms-max-results"
                  class="gms-pro-input"
                  type="number"
                  min="1"
                  max="${CONFIG.maxResultsLimit}"
                  value="${uiState.maxResults}"
                  style="width:100%;margin-top:4px;"
                >
              </label>

              <label style="font-size:9px;font-weight:800;color:var(--gdi-text-muted);">
                Max scroll steps
                <input
                  id="gms-max-scrolls"
                  class="gms-pro-input"
                  type="number"
                  min="5"
                  max="300"
                  value="${uiState.maxScrollSteps}"
                  style="width:100%;margin-top:4px;"
                >
              </label>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button id="gms-auto" class="gms-pro-btn gms-pro-primary" ${isScrolling ? 'disabled' : ''}>
                ${isScrolling ? '⏳ Running…' : '▶ Auto-Scroll'}
              </button>

              <button id="gms-stop" class="gms-pro-btn gms-pro-danger" ${isScrolling ? '' : 'disabled'}>
                ⏹ Stop
              </button>
            </div>

            ${
              isScrolling
                ? `
                  <div style="margin-top:9px;">
                    <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--gdi-text-muted);margin-bottom:5px;">
                      <span>${esc(uiState.status)}</span>
                      <span>${records.length}/${uiState.maxResults}</span>
                    </div>
                    <div style="height:7px;border-radius:999px;background:var(--gdi-surface-tertiary);overflow:hidden;">
                      <div style="height:100%;width:${progress}%;background:var(--gdi-primary-gradient);transition:width .2s;"></div>
                    </div>
                  </div>
                `
                : ''
            }
          </div>

          <div style="padding:12px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);">
            <div style="font-size:10px;font-weight:900;color:var(--gdi-text-primary);margin-bottom:8px;">Targeted capture</div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button id="gms-visible" class="gms-pro-btn">📋 Extract Visible</button>
              <button id="gms-detail" class="gms-pro-btn">🏢 Capture Open Place</button>
              <button id="gms-manual" class="gms-pro-btn ${isManual ? 'gms-pro-warning' : ''}">
                ${isManual ? '⏹ Stop Manual' : '🎯 Manual Select'}
              </button>
            </div>

            <div style="font-size:9px;color:var(--gdi-text-muted);line-height:1.45;margin-top:8px;">
              “Capture Open Place” can enrich phone/website/address fields when a business detail panel is currently open.
            </div>
          </div>
        </div>

        ${
          isManual
            ? `
              <div style="padding:10px 12px;border:2px dashed var(--gdi-warning);border-radius:10px;background:var(--gdi-warning-light);color:var(--gdi-warning);font-size:10px;font-weight:800;margin-bottom:12px;">
                🎯 Manual mode is active. Click a visible result card on the Google Maps page to add/remove it.
              </div>
            `
            : ''
        }

        ${
          !records.length
            ? `
              <div style="text-align:center;padding:38px 20px;border:2px dashed var(--gdi-border);border-radius:12px;background:var(--gdi-surface-secondary);">
                <div style="font-size:42px;margin-bottom:7px;">📭</div>
                <div style="font-size:14px;font-weight:900;color:var(--gdi-text-primary);">No businesses captured yet</div>
                <div style="font-size:10px;color:var(--gdi-text-muted);line-height:1.5;margin-top:5px;">
                  Use Extract Visible first. Auto-Scroll can then move through the currently loaded result list and capture newly rendered cards.
                </div>
              </div>
            `
            : `
              <div style="padding:10px 12px;border:1px solid var(--gdi-border);border-radius:10px;background:var(--gdi-surface-secondary);font-size:10px;color:var(--gdi-text-secondary);">
                <strong style="color:var(--gdi-text-primary);">Top category:</strong> ${esc(stats.topCategory)}
                <span style="margin:0 6px;color:var(--gdi-border);">•</span>
                <strong style="color:var(--gdi-text-primary);">Last scan:</strong> ${uiState.lastAdded} newly added
              </div>
            `
        }
      </div>
    `;
  }

  function statCard(label, value, color) {
    return `
      <div style="padding:10px;border:1px solid var(--gdi-border);border-radius:9px;background:var(--gdi-surface-secondary);">
        <div style="font-size:8px;font-weight:900;text-transform:uppercase;color:var(--gdi-text-muted);">${esc(label)}</div>
        <div style="font-size:20px;font-weight:900;color:${color};margin-top:3px;">${esc(value)}</div>
      </div>
    `;
  }

  function renderResultsTab(filtered) {
    if (!records.length) {
      return `
        <div style="display:flex;align-items:center;justify-content:center;min-height:390px;padding:30px;text-align:center;">
          <div>
            <div style="font-size:46px;margin-bottom:8px;">📋</div>
            <div style="font-size:15px;font-weight:900;color:var(--gdi-text-primary);">No results yet</div>
            <div style="font-size:10px;color:var(--gdi-text-muted);margin-top:5px;">Capture visible businesses first.</div>
          </div>
        </div>
      `;
    }

    return `
      <div style="padding:14px 16px;">
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-bottom:9px;">
          <input
            id="gms-filter"
            class="gms-pro-input"
            type="search"
            value="${esc(uiState.filter)}"
            placeholder="Filter name, category, address, phone..."
            style="flex:1 1 260px;min-width:190px;"
          >

          <select id="gms-completeness" class="gms-pro-select">
            ${selectOption('all', 'All records', uiState.completeness)}
            ${selectOption('phone', 'With phone', uiState.completeness)}
            ${selectOption('website', 'With website', uiState.completeness)}
            ${selectOption('address', 'With address', uiState.completeness)}
            ${selectOption('missing-contact', 'Missing phone or website', uiState.completeness)}
          </select>

          <select id="gms-sort" class="gms-pro-select">
            ${selectOption('discovered', 'Discovery order', uiState.sort)}
            ${selectOption('name', 'Name A–Z', uiState.sort)}
            ${selectOption('rating', 'Highest rating', uiState.sort)}
            ${selectOption('reviews', 'Most reviews', uiState.sort)}
            ${selectOption('complete', 'Most complete', uiState.sort)}
          </select>

          <button id="gms-export" class="gms-pro-btn gms-pro-primary">⬇ Export</button>
          <button id="gms-clear" class="gms-pro-btn gms-pro-danger">🗑 Clear</button>
        </div>

        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
          <div style="font-size:9px;color:var(--gdi-text-muted);font-weight:700;">
            Showing ${filtered.length} of ${records.length}
          </div>

          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <select id="gms-export-scope" class="gms-pro-select">
              ${selectOption('filtered', 'Export shown', uiState.exportScope)}
              ${selectOption('all', 'Export all', uiState.exportScope)}
            </select>

            <button id="gms-copy-rows" class="gms-pro-btn">📋 Copy Rows</button>
          </div>
        </div>

        ${
          filtered.length
            ? `
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:10px;">
                ${filtered.map((business, index) =>
                  renderBusinessCard(business, index)
                ).join('')}
              </div>
            `
            : `
              <div style="text-align:center;padding:35px 15px;color:var(--gdi-text-muted);font-size:11px;">
                No captured records match the current filters.
              </div>
            `
        }
      </div>
    `;
  }

  function selectOption(value, label, current) {
    return `
      <option value="${esc(value)}" ${value === current ? 'selected' : ''}>${esc(label)}</option>
    `;
  }

  function renderBusinessCard(business, filteredIndex) {
    const image =
      safeUrl(business.image);

    const mapUrl =
      safeUrl(business.mapsUrl);

    const website =
      safeUrl(business.website);

    const completeness =
      completenessScore(business);

    return `
      <article style="display:flex;flex-direction:column;gap:8px;padding:11px;border:1px solid var(--gdi-border);border-radius:11px;background:var(--gdi-surface);box-shadow:0 2px 7px rgba(0,0,0,.03);min-width:0;">
        <div style="display:flex;gap:9px;align-items:flex-start;">
          ${
            image
              ? `<img src="${esc(image)}" alt="" loading="lazy" referrerpolicy="no-referrer" style="width:52px;height:52px;object-fit:cover;border-radius:9px;border:1px solid var(--gdi-border);flex-shrink:0;">`
              : `<div style="width:52px;height:52px;border-radius:9px;background:var(--gdi-surface-tertiary);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">🏢</div>`
          }

          <div style="min-width:0;flex:1;">
            <div style="font-size:12px;font-weight:900;color:var(--gdi-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(business.name)}">
              ${esc(business.name)}
            </div>

            ${
              business.category
                ? `<div style="font-size:9px;font-weight:800;color:var(--gdi-primary);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(business.category)}</div>`
                : ''
            }

            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px;">
              ${
                business.rating
                  ? `<span style="font-size:10px;font-weight:900;color:var(--gdi-warning);">★ ${esc(business.rating)}</span>`
                  : ''
              }

              ${
                business.reviews
                  ? `<span style="font-size:9px;color:var(--gdi-text-muted);">${esc(business.reviews)} reviews</span>`
                  : ''
              }

              ${
                business.priceLevel
                  ? `<span style="font-size:9px;font-weight:800;color:var(--gdi-success);">${esc(business.priceLevel)}</span>`
                  : ''
              }
            </div>
          </div>

          <button
            class="gms-delete-record gms-pro-btn gms-pro-danger"
            data-filter-index="${filteredIndex}"
            title="Remove"
            style="padding:5px 7px;"
          >✕</button>
        </div>

        ${
          business.address
            ? `<div style="font-size:9px;line-height:1.45;color:var(--gdi-text-secondary);">📍 ${esc(business.address)}</div>`
            : ''
        }

        ${
          business.phone
            ? `<div style="font-size:9px;color:var(--gdi-text-secondary);">📞 ${esc(business.phone)}</div>`
            : ''
        }

        ${
          business.status
            ? `<div style="font-size:9px;font-weight:800;color:var(--gdi-success);">🕒 ${esc(business.status)}</div>`
            : ''
        }

        <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin-top:auto;">
          ${
            mapUrl
              ? `<button class="gms-open-map gms-pro-btn" data-filter-index="${filteredIndex}">🗺️ Maps</button>`
              : ''
          }

          ${
            website
              ? `<button class="gms-open-web gms-pro-btn" data-filter-index="${filteredIndex}">🌐 Site</button>`
              : ''
          }

          <button class="gms-copy-record gms-pro-btn" data-filter-index="${filteredIndex}">📋 Copy</button>

          <span style="margin-left:auto;font-size:8px;color:var(--gdi-text-muted);" title="Data completeness">
            ${completeness}/8 fields
          </span>
        </div>
      </article>
    `;
  }

  function renderFooter() {
    return `
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 14px;border-top:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);font-size:8px;color:var(--gdi-text-muted);">
        <span>Shortcuts: Ctrl/Cmd+E auto-scroll · Ctrl/Cmd+S stop · Ctrl/Cmd+M minimize · Esc close</span>
        <span>${isScrolling ? '⏳ Capturing' : isManual ? '🎯 Manual mode' : '✓ Idle'}</span>
      </div>
    `;
  }

  // ============================================================
  // EVENT BINDING
  // ============================================================

  function bindModalEvents() {
    const query =
      selector => modal.querySelector(selector);

    const queryAll =
      selector =>
        Array.from(
          modal.querySelectorAll(selector)
        );

    query('#gms-close')
      ?.addEventListener(
        'click',
        destroy
      );

    query('#gms-minimize')
      ?.addEventListener(
        'click',
        toggleMinimize
      );

    queryAll('.gms-tab')
      .forEach(button => {
        button.addEventListener(
          'click',
          () => {
            activeTab =
              button.dataset.tab;

            render();
          }
        );
      });

    query('#gms-open-maps')
      ?.addEventListener(
        'click',
        () => openSafe(
          'https://www.google.com/maps'
        )
      );

    query('#gms-open-terms')
      ?.addEventListener(
        'click',
        () => openSafe(
          'https://policies.google.com/terms'
        )
      );

    query('#gms-auto')
      ?.addEventListener(
        'click',
        startAutoScroll
      );

    query('#gms-stop')
      ?.addEventListener(
        'click',
        () => {
          stopAutoScroll();
          toast('Auto-scroll stopped.', 'info');
          render();
        }
      );

    query('#gms-visible')
      ?.addEventListener(
        'click',
        () => {
          const result =
            mergeRecords(
              extractAllVisible()
            );

          uiState.status =
            `Visible scan: ${result.added} added, ${result.updated} updated`;

          render();

          toast(
            result.added || result.updated
              ? `${result.added} added, ${result.updated} updated.`
              : 'No new visible businesses found.',
            result.added || result.updated
              ? 'success'
              : 'warning'
          );
        }
      );

    query('#gms-detail')
      ?.addEventListener(
        'click',
        () => {
          const business =
            extractOpenPlace();

          if (!business) {
            toast(
              'No open business detail panel was detected.',
              'warning'
            );

            return;
          }

          const result =
            mergeRecords([business]);

          uiState.status =
            `Open-place capture: ${result.added} added, ${result.updated} updated`;

          render();

          toast(
            result.added
              ? `Added ${business.name}.`
              : `Updated ${business.name}.`,
            'success'
          );
        }
      );

    query('#gms-manual')
      ?.addEventListener(
        'click',
        toggleManual
      );

    const filter =
      query('#gms-filter');

    filter?.addEventListener(
      'input',
      () => {
        uiState.filter =
          filter.value;

        const caret =
          filter.selectionStart;

        render();

        requestAnimationFrame(() => {
          const replacement =
            modal?.querySelector('#gms-filter');

          if (!replacement) return;

          replacement.focus();

          if (
            Number.isInteger(caret)
          ) {
            replacement.setSelectionRange(
              caret,
              caret
            );
          }
        });
      }
    );

    query('#gms-completeness')
      ?.addEventListener(
        'change',
        event => {
          uiState.completeness =
            event.target.value;

          render();
        }
      );

    query('#gms-sort')
      ?.addEventListener(
        'change',
        event => {
          uiState.sort =
            event.target.value;

          render();
        }
      );

    query('#gms-export-scope')
      ?.addEventListener(
        'change',
        event => {
          uiState.exportScope =
            event.target.value;
        }
      );

    query('#gms-export')
      ?.addEventListener(
        'click',
        showExportMenu
      );

    query('#gms-copy-rows')
      ?.addEventListener(
        'click',
        async () => {
          const rows =
            getExportRecords();

          const text =
            rows.map(record =>
              [
                record.name,
                record.rating,
                record.reviews,
                record.category,
                record.address,
                record.phone,
                record.website,
                record.mapsUrl
              ]
                .map(value => clean(value))
                .join('\t')
            ).join('\n');

          const ok =
            await copyText(text);

          toast(
            ok
              ? `Copied ${rows.length} row${rows.length === 1 ? '' : 's'}.`
              : 'Copy failed.',
            ok ? 'success' : 'error'
          );
        }
      );

    query('#gms-clear')
      ?.addEventListener(
        'click',
        () => {
          if (
            !window.confirm(
              `Clear all ${records.length} captured business${records.length === 1 ? '' : 'es'}?`
            )
          ) {
            return;
          }

          stopAutoScroll(
            'Stopped because results were cleared.'
          );

          disableManualMode();

          records = [];
          uiState.filter = '';
          uiState.status = 'Cleared';
          uiState.lastAdded = 0;

          render();

          toast(
            'Captured results cleared.',
            'info'
          );
        }
      );

    const filtered =
      getFilteredRecords();

    queryAll('.gms-delete-record')
      .forEach(button => {
        button.addEventListener(
          'click',
          () => {
            const business =
              filtered[
                Number(
                  button.dataset.filterIndex
                )
              ];

            if (!business) return;

            const index =
              records.findIndex(item =>
                item._uid === business._uid
              );

            if (index >= 0) {
              records.splice(index, 1);
            }

            render();
          }
        );
      });

    queryAll('.gms-open-map')
      .forEach(button => {
        button.addEventListener(
          'click',
          () => {
            const business =
              filtered[
                Number(
                  button.dataset.filterIndex
                )
              ];

            openSafe(
              business?.mapsUrl
            );
          }
        );
      });

    queryAll('.gms-open-web')
      .forEach(button => {
        button.addEventListener(
          'click',
          () => {
            const business =
              filtered[
                Number(
                  button.dataset.filterIndex
                )
              ];

            openSafe(
              business?.website
            );
          }
        );
      });

    queryAll('.gms-copy-record')
      .forEach(button => {
        button.addEventListener(
          'click',
          async () => {
            const business =
              filtered[
                Number(
                  button.dataset.filterIndex
                )
              ];

            if (!business) return;

            const ok =
              await copyText(
                recordToText(business)
              );

            toast(
              ok
                ? `Copied ${business.name}.`
                : 'Copy failed.',
              ok ? 'success' : 'error'
            );
          }
        );
      });
  }

  function recordToText(record) {
    return [
      `Name: ${record.name || ''}`,
      `Rating: ${record.rating || ''}`,
      `Reviews: ${record.reviews || ''}`,
      `Category: ${record.category || ''}`,
      `Address: ${record.address || ''}`,
      `Phone: ${record.phone || ''}`,
      `Website: ${record.website || ''}`,
      `Status: ${record.status || ''}`,
      `Price: ${record.priceLevel || ''}`,
      `Latitude: ${record.lat || ''}`,
      `Longitude: ${record.lng || ''}`,
      `Place ID: ${record.placeId || ''}`,
      `CID: ${record.cid || ''}`,
      `Google Data ID: ${record.dataId || ''}`,
      `Maps URL: ${record.mapsUrl || ''}`
    ].join('\n');
  }

  // ============================================================
  // EXPORT
  // ============================================================

  function getExportRecords() {
    return uiState.exportScope === 'all'
      ? records
      : getFilteredRecords();
  }

  function showExportMenu() {
    const existing =
      modal.querySelector(
        '#gms-export-menu'
      );

    if (existing) {
      existing.remove();
      return;
    }

    const menu =
      GDI.createElement('div');

    menu.id =
      'gms-export-menu';

    menu.style.cssText = [
      'position:absolute',
      'right:18px',
      'bottom:48px',
      'z-index:20',
      'display:flex',
      'flex-direction:column',
      'gap:4px',
      'min-width:205px',
      'padding:7px',
      'border:1px solid var(--gdi-border)',
      'border-radius:11px',
      'background:var(--gdi-surface)',
      'box-shadow:0 14px 36px rgba(0,0,0,.2)'
    ].join(';');

    [
      ['csv', '📊 CSV'],
      ['json', '📦 JSON'],
      ['tsv', '📋 TSV'],
      ['md', '📝 Markdown']
    ].forEach(([type, label]) => {
      const button =
        document.createElement('button');

      button.type = 'button';
      button.textContent = label;
      button.className =
        'gms-pro-btn';

      button.style.textAlign =
        'left';

      button.addEventListener(
        'click',
        () => {
          exportRecords(type);
          menu.remove();
        }
      );

      menu.appendChild(button);
    });

    modal.appendChild(menu);

    const onOutsideClick =
      event => {
        if (!menu.contains(event.target)) {
          menu.remove();

          document.removeEventListener(
            'click',
            onOutsideClick,
            true
          );
        }
      };

    setTimeout(() => {
      document.addEventListener(
        'click',
        onOutsideClick,
        true
      );
    }, 0);
  }

  function exportRecords(type) {
    const rows =
      getExportRecords();

    if (!rows.length) {
      toast(
        'No records match the current export scope.',
        'warning'
      );

      return;
    }

    const date =
      new Date()
        .toISOString()
        .slice(0, 10);

    const headers = [
      'Name',
      'Rating',
      'Reviews',
      'Category',
      'Address',
      'Phone',
      'Website',
      'Price Level',
      'Status',
      'Latitude',
      'Longitude',
      'Place ID',
      'CID',
      'Google Data ID',
      'Maps URL',
      'Image URL',
      'Source Type',
      'Discovered At'
    ];

    const values =
      rows.map(record => [
        record.name,
        record.rating,
        record.reviews,
        record.category,
        record.address,
        record.phone,
        record.website,
        record.priceLevel,
        record.status,
        record.lat,
        record.lng,
        record.placeId,
        record.cid,
        record.dataId,
        record.mapsUrl,
        record.image,
        record.sourceType,
        record.discoveredAt
      ]);

    if (type === 'json') {
      const cleanRows =
        rows.map(record => {
          const {
            _uid,
            _key,
            ...exportable
          } = record;

          return exportable;
        });

      const blob =
        new Blob(
          [
            JSON.stringify(
              {
                sourcePage:
                  location.href,
                extractedAt:
                  new Date().toISOString(),
                count:
                  cleanRows.length,
                note:
                  'Best-effort DOM extraction from the visible Google Maps interface. Field availability depends on the currently rendered UI.',
                businesses:
                  cleanRows
              },
              null,
              2
            )
          ],
          {
            type:
              'application/json;charset=utf-8'
          }
        );

      downloadBlob(
        blob,
        `maps-capture-${date}.json`
      );

      toast(
        `Exported ${rows.length} JSON record${rows.length === 1 ? '' : 's'}.`,
        'success'
      );

      return;
    }

    if (type === 'md') {
      const lines = [
        `# Google Maps Capture — ${new Date().toLocaleString()}`,
        '',
        `Source: ${location.href}`,
        '',
        '| # | Business | Rating | Reviews | Category | Address | Phone | Website | Maps |',
        '|---:|---|---:|---:|---|---|---|---|---|'
      ];

      rows.forEach((record, index) => {
        lines.push(
          [
            `| ${index + 1}`,
            mdCell(record.name),
            mdCell(record.rating),
            mdCell(record.reviews),
            mdCell(record.category),
            mdCell(record.address),
            mdCell(record.phone),
            record.website
              ? `[Site](${record.website})`
              : '',
            record.mapsUrl
              ? `[Maps](${record.mapsUrl})`
              : ''
          ].join(' | ') + ' |'
        );
      });

      downloadBlob(
        new Blob(
          [lines.join('\n')],
          {
            type:
              'text/markdown;charset=utf-8'
          }
        ),
        `maps-capture-${date}.md`
      );

      toast(
        `Exported ${rows.length} Markdown row${rows.length === 1 ? '' : 's'}.`,
        'success'
      );

      return;
    }

    const delimiter =
      type === 'tsv'
        ? '\t'
        : ',';

    const escapeCell =
      value => {
        const raw = String(value ?? '');
        const text = /^[\s\uFEFF]*[=+\-@]/.test(raw)||/^[\t\r\n]/.test(raw) ? "'"+raw : raw;

        if (type === 'tsv') {
          return text
            .replace(/\t/g, ' ')
            .replace(/\r?\n/g, ' ');
        }

        return `"${text.replace(/"/g, '""')}"`;
      };

    const text =
      [
        headers,
        ...values
      ]
        .map(row =>
          row
            .map(escapeCell)
            .join(delimiter)
        )
        .join('\n');

    downloadBlob(
      new Blob(
        [
          type === 'csv'
            ? '\ufeff' + text
            : text
        ],
        {
          type:
            type === 'tsv'
              ? 'text/tab-separated-values;charset=utf-8'
              : 'text/csv;charset=utf-8'
        }
      ),
      `maps-capture-${date}.${type}`
    );

    toast(
      `Exported ${rows.length} ${type.toUpperCase()} row${rows.length === 1 ? '' : 's'}.`,
      'success'
    );
  }

  function mdCell(value) {
    return String(value ?? '')
      .replace(/\|/g, '\\|')
      .replace(/\r?\n/g, ' ');
  }

  // ============================================================
  // INIT
  // ============================================================

  buildModal();
  render();
}
// ==================== TOOL: KEYWORD RANK TRACKER ====================

function keywordRankTracker() {
  const CONFIG = {
    MAX_RESULTS: 100,
    MAX_PAGES: 10,
    REQUEST_DELAY: { min: 850, max: 1400 },
    FETCH_TIMEOUT: 12000,
    HISTORY_KEY: 'gdi_keyword_rank_history_v2',
    HISTORY_LIMIT: 60
  };

  const googleHost = /(^|\.)google\.[a-z.]+$/i.test(window.location.hostname);
  if (!googleHost || window.location.pathname !== '/search') {
    GDI.showNotification('Open a Google search results page first, then run Keyword Rank Tracker.', 'error');
    return;
  }

  const initialParams = new URLSearchParams(window.location.search);
  const initialQuery = (initialParams.get('q') || '').trim();
  if (!initialQuery) {
    GDI.showNotification('No Google search query was found on this page.', 'error');
    return;
  }

  if (initialParams.get('tbm') && initialParams.get('tbm') !== '') {
    GDI.showNotification('Use Google All/Web results for rank tracking, not Images/News/Shopping search.', 'warning');
    return;
  }

  let allResults = [];
  let extractionCancelled = false;
  let activeController = null;
  let targetDomain = '';
  let includeSubdomains = true;
  let stopWhenFound = false;
  let pagesScanned = 0;
  let previousSnapshot = null;
  let currentRunMeta = null;

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const randomDelay = () => Math.floor(
    Math.random() * (CONFIG.REQUEST_DELAY.max - CONFIG.REQUEST_DELAY.min + 1)
  ) + CONFIG.REQUEST_DELAY.min;

  function normalizeTargetDomain(value) {
    let raw = String(value || '').trim().toLowerCase();
    if (!raw) return '';

    try {
      if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
      raw = new URL(raw).hostname;
    } catch (e) {
      raw = raw.split('/')[0];
    }

    return raw
      .replace(/^www\./, '')
      .replace(/\.$/, '')
      .trim();
  }

  function hostnameFromUrl(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    } catch (e) {
      return '';
    }
  }

  function domainMatchesTarget(domain) {
    if (!targetDomain || !domain) return false;
    const normalized = String(domain).replace(/^www\./, '').toLowerCase();
    if (normalized === targetDomain) return true;
    return includeSubdomains && normalized.endsWith(`.${targetDomain}`);
  }

  function csvEscape(value) {
    return `"${String(value ?? '').replace(/"/g, '""')}"`;
  }

  function cleanGoogleUrl(rawHref) {
    if (!rawHref) return '';

    try {
      const parsed = new URL(rawHref, window.location.origin);

      if (parsed.pathname === '/url') {
        const redirected = parsed.searchParams.get('q') || parsed.searchParams.get('url');
        if (redirected) return new URL(redirected, window.location.origin).href.split('#')[0];
      }

      if (!/^https?:$/.test(parsed.protocol)) return '';

      // Skip Google's own search/navigation URLs, but keep genuine organic
      // Google properties such as support.google.com if they appear as results.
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

  function isNonOrganicCandidate(h3, anchor) {
    const container = h3.closest(
      '#tads, #bottomads, [data-text-ad], [aria-label*="Sponsored" i], .related-question-pair, g-scrolling-carousel, [role="dialog"]'
    );
    if (container) return true;

    const title = (h3.textContent || '').trim();
    if (!title) return true;

    if (
      /^(images|videos|news|shopping results|related searches|people also ask|more results)\b/i.test(title) ||
      /^sponsored\b/i.test(title) ||
      /^ad\s/i.test(title)
    ) {
      return true;
    }

    const resultContainer = h3.closest('div.g, [data-hveid]') || h3.parentElement;
    const text = (resultContainer?.textContent || '').toLowerCase();
    if (/\bsponsored\b/.test(text) && text.length < 1400) return true;

    if (!anchor || !anchor.getAttribute('href')) return true;
    return false;
  }

  function extractRankings(doc, pageNumber) {
    const pageResults = [];
    const pageSeen = new Set();
    const root = doc.querySelector('#search') || doc.querySelector('#rso') || doc.body;
    if (!root) return pageResults;

    const headings = Array.from(root.querySelectorAll('h3'));

    for (const h3 of headings) {
      if (allResults.length >= CONFIG.MAX_RESULTS) break;

      const anchor = h3.closest('a[href]') || h3.parentElement?.closest('a[href]');
      if (isNonOrganicCandidate(h3, anchor)) continue;

      const url = cleanGoogleUrl(anchor.getAttribute('href') || anchor.href);
      if (!url) continue;

      const domain = hostnameFromUrl(url);
      if (!domain) continue;

      const title = (h3.textContent || '').replace(/\s+/g, ' ').trim();
      if (!title) continue;

      // Prevent duplicate DOM representations/sitelink artifacts within one page.
      const dedupeKey = `${url}|${title.toLowerCase()}`;
      if (pageSeen.has(dedupeKey)) continue;
      pageSeen.add(dedupeKey);

      const result = {
        rank: allResults.length + 1,
        page: pageNumber,
        positionOnPage: pageResults.length + 1,
        domain,
        url,
        title,
        isTarget: domainMatchesTarget(domain)
      };

      allResults.push(result);
      pageResults.push(result);
    }

    return pageResults;
  }

  function buildSearchUrl(pageNumber) {
    const params = new URLSearchParams();
    params.set('q', initialQuery);
    params.set('start', String((pageNumber - 1) * 10));
    params.set('num', '10');

    // Preserve ranking context that materially affects the SERP.
    ['hl', 'gl', 'safe', 'pws', 'filter', 'nfpr', 'lr', 'cr', 'uule'].forEach(key => {
      const value = initialParams.get(key);
      if (value) params.set(key, value);
    });

    return `${window.location.origin}/search?${params.toString()}`;
  }

  function looksBlocked(html, finalUrl = '') {
    const sample = String(html || '').slice(0, 160000).toLowerCase();
    const url = String(finalUrl || '').toLowerCase();

    return (
      url.includes('/sorry/') ||
      url.includes('consent.google.') ||
      sample.includes('our systems have detected unusual traffic') ||
      sample.includes('before you continue to google') ||
      sample.includes('detected unusual traffic from your computer network')
    );
  }

  function runtimeMessage(message, timeout = 18000) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error('Background request timed out.'));
      }, timeout);

      try {
        chrome.runtime.sendMessage(message, response => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);

          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
            return;
          }
          resolve(response || {});
        });
      } catch (error) {
        clearTimeout(timer);
        reject(error);
      }
    });
  }

  async function fetchSerpDocument(url) {
    if (extractionCancelled) throw new Error('Cancelled');

    activeController = new AbortController();
    const timeoutId = setTimeout(() => activeController.abort(), CONFIG.FETCH_TIMEOUT);

    try {
      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
        signal: activeController.signal,
        headers: {
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        }
      });

      if (response.ok) {
        const html = await response.text();
        if (!looksBlocked(html, response.url)) {
          return new DOMParser().parseFromString(html, 'text/html');
        }
      }
    } catch (error) {
      if (extractionCancelled) throw new Error('Cancelled');
      console.warn('Direct SERP fetch failed; trying background loader:', error);
    } finally {
      clearTimeout(timeoutId);
      activeController = null;
    }

    // Existing background.js already has a ghost-tab HTML loader. Use it only
    // as a fallback so normal runs stay fast and unobtrusive.
    const fallback = await runtimeMessage({ action: 'fetchHtml', url }, 18000);
    if (!fallback?.success) {
      const reason = fallback?.error || 'Could not load Google results.';
      if (reason === 'CAPTCHA_REQUIRED') {
        throw new Error('Google requested a CAPTCHA. Complete it in the opened tab, then run the tracker again.');
      }
      if (reason === 'CONSENT_REQUIRED') {
        throw new Error('Google consent must be completed before tracking can continue.');
      }
      throw new Error(reason);
    }

    if (looksBlocked(fallback.html, url)) {
      throw new Error('Google returned a consent or anti-bot page instead of search results.');
    }

    return new DOMParser().parseFromString(fallback.html, 'text/html');
  }

  function storageGet(defaults) {
    return new Promise(resolve => {
      chrome.storage.local.get(defaults, result => resolve(result || defaults));
    });
  }

  function storageSet(data) {
    return new Promise(resolve => chrome.storage.local.set(data, resolve));
  }

  function historyIdentity(snapshot) {
    return [
      String(snapshot.query || '').toLowerCase(),
      snapshot.targetDomain || '',
      snapshot.googleOrigin || '',
      snapshot.hl || '',
      snapshot.gl || '',
      snapshot.includeSubdomains ? 'subdomains' : 'exact',
      String(snapshot.requestedResults || '')
    ].join('|');
  }

  async function getPreviousSnapshot(meta) {
    if (!meta.targetDomain) return null;
    const stored = await storageGet({ [CONFIG.HISTORY_KEY]: [] });
    const history = Array.isArray(stored[CONFIG.HISTORY_KEY]) ? stored[CONFIG.HISTORY_KEY] : [];
    const id = historyIdentity(meta);
    return history.find(item => historyIdentity(item) === id) || null;
  }

  async function saveSnapshot(meta) {
    if (!meta.targetDomain) return;

    const stored = await storageGet({ [CONFIG.HISTORY_KEY]: [] });
    const history = Array.isArray(stored[CONFIG.HISTORY_KEY]) ? stored[CONFIG.HISTORY_KEY] : [];

    history.unshift({
      timestamp: Date.now(),
      query: meta.query,
      targetDomain: meta.targetDomain,
      includeSubdomains: meta.includeSubdomains,
      googleOrigin: meta.googleOrigin,
      hl: meta.hl,
      gl: meta.gl,
      requestedResults: meta.requestedResults,
      scannedResults: allResults.length,
      pagesScanned,
      bestRank: meta.bestRank,
      targetRanks: meta.targetRanks
    });

    await storageSet({
      [CONFIG.HISTORY_KEY]: history.slice(0, CONFIG.HISTORY_LIMIT)
    });
  }

  function clearAutoNumberingDecorations() {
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

  function triggerPersistentAutoNumbering() {
    window.postMessage({ type: 'GDI_RUN_AUTO_NUMBER' }, '*');
  }

  function stopPersistentAutoNumbering() {
    window.postMessage({ type: 'GDI_STOP_AUTO_NUMBER' }, '*');
    clearAutoNumberingDecorations();
  }

  function createStatusDiv() {
    const statusDiv = GDI.createElement('div', {
      attrs: { id: 'ranking-status' },
      styles: {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: 'var(--gdi-surface)',
        color: 'var(--gdi-text-primary)',
        padding: '16px 18px',
        borderRadius: window.DESIGN_TOKENS.radii.lg,
        zIndex: '100000',
        fontFamily: window.DESIGN_TOKENS.typography.fontFamily,
        fontSize: window.DESIGN_TOKENS.typography.sizes.md,
        width: '340px',
        maxWidth: 'calc(100vw - 40px)',
        boxShadow: '0 12px 30px rgba(0,0,0,.28)',
        border: '1px solid var(--gdi-border)'
      }
    });

    const heading = GDI.createElement('div', {
      styles: { fontWeight: '800', marginBottom: '7px', fontSize: '14px' },
      text: '📊 Keyword Rank Tracker Pro'
    });
    const statusMessage = GDI.createElement('div', {
      attrs: { id: 'status-message' },
      styles: { color: 'var(--gdi-text-secondary)', fontSize: '11px', lineHeight: '1.5' },
      text: 'Preparing ranking analysis…'
    });
    const progressWrap = GDI.createElement('div', {
      styles: {
        marginTop: '11px',
        height: '7px',
        background: 'var(--gdi-surface-tertiary)',
        borderRadius: '999px',
        overflow: 'hidden'
      }
    });
    const progressBar = GDI.createElement('div', {
      attrs: { id: 'status-progress-bar' },
      styles: {
        width: '0%',
        height: '100%',
        background: 'var(--gdi-success-gradient)',
        transition: 'width .25s ease'
      }
    });
    progressWrap.appendChild(progressBar);

    const cancelBtn = GDI.createButton('Cancel Scan', () => {
      extractionCancelled = true;
      if (activeController) activeController.abort();
      statusMessage.textContent = 'Cancelling…';
      cancelBtn.disabled = true;
    }, { variant: 'danger', size: 'sm', fullWidth: true });
    cancelBtn.style.marginTop = '11px';

    statusDiv.append(heading, statusMessage, progressWrap, cancelBtn);
    statusDiv.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(statusDiv);
    return statusDiv;
  }

  function updateStatus(statusDiv, message, progress = null) {
    if (!statusDiv?.parentNode) return;
    const msg = statusDiv.querySelector('#status-message');
    const bar = statusDiv.querySelector('#status-progress-bar');
    if (msg) msg.textContent = message;
    if (bar && progress !== null) {
      bar.style.width = `${Math.max(0, Math.min(100, progress))}%`;
    }
  }

  function makeCheckbox(label, checked = false) {
    const wrap = GDI.createElement('label', {
      styles: {
        display: 'flex',
        gap: '8px',
        alignItems: 'flex-start',
        cursor: 'pointer',
        fontSize: '11px',
        color: 'var(--gdi-text-secondary)',
        lineHeight: '1.4'
      }
    });
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = checked;
    input.style.marginTop = '2px';
    input.style.accentColor = 'var(--gdi-primary)';
    wrap.append(input, document.createTextNode(label));
    return { wrap, input };
  }

  function promptForTrackerSettings() {
    return new Promise(resolve => {
      const content = GDI.createElement('div', {
        styles: { display: 'flex', flexDirection: 'column', gap: '12px', padding: '4px' }
      });

      const queryCard = GDI.createElement('div', {
        styles: {
          padding: '11px 12px',
          borderRadius: '10px',
          background: 'var(--gdi-surface-secondary)',
          border: '1px solid var(--gdi-border)'
        },
        children: [
          GDI.createElement('div', {
            styles: { fontSize: '9px', fontWeight: '800', color: 'var(--gdi-text-muted)', marginBottom: '4px' },
            text: 'CURRENT GOOGLE QUERY'
          }),
          GDI.createElement('div', {
            styles: { fontSize: '13px', fontWeight: '800', color: 'var(--gdi-primary)', wordBreak: 'break-word' },
            text: initialQuery
          }),
          GDI.createElement('div', {
            styles: { marginTop: '5px', fontSize: '9px', color: 'var(--gdi-text-muted)' },
            text: `Google: ${window.location.hostname} · hl=${initialParams.get('hl') || 'default'} · gl=${initialParams.get('gl') || 'default'}`
          })
        ]
      });
      content.appendChild(queryCard);

      const savedTarget = sessionStorage.getItem('gdi_target_domain') || '';
      const { wrapper: domainWrap, input: domainInput } = GDI.createInputField({
        label: 'Target domain (optional)',
        id: 'rankTargetDomain',
        placeholder: 'example.com',
        defaultValue: savedTarget
      });
      content.appendChild(domainWrap);

      const { wrapper: maxWrap, input: maxInput } = GDI.createInputField({
        label: 'Maximum organic results to scan',
        id: 'rankMaxResults',
        type: 'text',
        defaultValue: '100'
      });
      maxInput.setAttribute('inputmode', 'numeric');
      maxInput.addEventListener('input', () => {
        maxInput.value = maxInput.value.replace(/[^0-9]/g, '').slice(0, 3);
      });
      content.appendChild(maxWrap);

      const subdomainOption = makeCheckbox('Count subdomains as matches (blog.example.com matches example.com)', true);
      const stopOption = makeCheckbox('Stop scanning after the first target-domain result is found', false);
      content.append(subdomainOption.wrap, stopOption.wrap);

      const note = GDI.createElement('div', {
        styles: {
          padding: '9px 10px',
          borderRadius: '8px',
          background: 'var(--gdi-info-light)',
          color: 'var(--gdi-text-secondary)',
          fontSize: '9px',
          lineHeight: '1.45'
        },
        text: 'Deep tracking scans standard organic H3 results and preserves Google locale/personalization parameters when available. CAPTCHA/consent pages are detected instead of being counted as results.'
      });
      content.appendChild(note);

      const buttons = GDI.createElement('div', {
        styles: { display: 'grid', gridTemplateColumns: '1fr', gap: '8px', marginTop: '4px' }
      });

      const autoEnabled = sessionStorage.getItem('gdi_auto_number') === 'true';
      const autoBtn = GDI.createButton(
        autoEnabled ? '🛑 Turn Off SERP Auto-Numbering' : '🔢 Turn On SERP Auto-Numbering',
        () => {
          const normalizedTarget = normalizeTargetDomain(domainInput.value);
          includeSubdomains = subdomainOption.input.checked;

          closeModal();

          if (autoEnabled) {
            sessionStorage.removeItem('gdi_auto_number');
            sessionStorage.removeItem('gdi_target_domain');
            sessionStorage.removeItem('gdi_target_include_subdomains');
            sessionStorage.removeItem('gdi_rank_tracker');
            stopPersistentAutoNumbering();
            GDI.showNotification('SERP auto-numbering is OFF.', 'info');
            resolve('done');
            return;
          }

          sessionStorage.setItem('gdi_auto_number', 'true');
          sessionStorage.setItem('gdi_target_domain', normalizedTarget);
          sessionStorage.setItem('gdi_target_include_subdomains', includeSubdomains ? 'true' : 'false');
          sessionStorage.removeItem('gdi_rank_tracker');
          triggerPersistentAutoNumbering();
          GDI.showNotification('SERP auto-numbering is ON and will persist while you browse Google results.', 'success');
          resolve('done');
        },
        { variant: autoEnabled ? 'danger' : 'secondary', fullWidth: true }
      );

      const deepBtn = GDI.createButton('🚀 Run Deep Rank Scan', () => {
        targetDomain = normalizeTargetDomain(domainInput.value);
        includeSubdomains = subdomainOption.input.checked;
        stopWhenFound = stopOption.input.checked;

        const requested = Math.max(10, Math.min(200, parseInt(maxInput.value, 10) || 100));
        CONFIG.MAX_RESULTS = requested;
        CONFIG.MAX_PAGES = Math.min(20, Math.ceil(requested / 10));

        if (targetDomain) {
          sessionStorage.setItem('gdi_target_domain', targetDomain);
          sessionStorage.setItem('gdi_target_include_subdomains', includeSubdomains ? 'true' : 'false');
        }

        closeModal();
        resolve('deep_track');
      }, { variant: 'primary', fullWidth: true });

      buttons.append(autoBtn, deepBtn);
      content.appendChild(buttons);

      const { close: closeModal } = advancedWorkspaceModal('🎯 Keyword Rank Tracker Pro', content, {
        width: '500px',
        maxWidth: '95vw'
      });

      domainInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') deepBtn.click();
      });
      setTimeout(() => domainInput.focus(), 100);
    });
  }

  function buildRunMeta() {
    const targetResults = allResults.filter(result => result.isTarget);
    const targetRanks = targetResults.map(result => result.rank);
    return {
      query: initialQuery,
      targetDomain,
      includeSubdomains,
      googleOrigin: window.location.origin,
      hl: initialParams.get('hl') || '',
      gl: initialParams.get('gl') || '',
      requestedResults: CONFIG.MAX_RESULTS,
      bestRank: targetRanks.length ? Math.min(...targetRanks) : null,
      targetRanks
    };
  }

  function rankChangeLabel(currentBest, previousBest) {
    if (previousBest == null && currentBest == null) return { text: 'No previous ranking', variant: 'info' };
    if (previousBest == null && currentBest != null) return { text: `New ranking #${currentBest}`, variant: 'success' };
    if (previousBest != null && currentBest == null) return { text: `Dropped from #${previousBest}`, variant: 'error' };

    const delta = previousBest - currentBest;
    if (delta > 0) return { text: `▲ Improved ${delta} position${delta === 1 ? '' : 's'}`, variant: 'success' };
    if (delta < 0) return { text: `▼ Down ${Math.abs(delta)} position${delta === -1 ? '' : 's'}`, variant: 'error' };
    return { text: 'No rank change', variant: 'info' };
  }

  async function runDeepTracker() {
    allResults = [];
    extractionCancelled = false;
    pagesScanned = 0;

    const statusDiv = createStatusDiv();
    updateStatus(statusDiv, `Scanning “${initialQuery}”`, 3);

    try {
      const previewMeta = {
        query: initialQuery,
        targetDomain,
        includeSubdomains,
        googleOrigin: window.location.origin,
        hl: initialParams.get('hl') || '',
        gl: initialParams.get('gl') || '',
        requestedResults: CONFIG.MAX_RESULTS
      };
      previousSnapshot = await getPreviousSnapshot(previewMeta);

      let consecutiveEmptyPages = 0;
      const currentStart = parseInt(initialParams.get('start') || '0', 10) || 0;

      for (let page = 1; page <= CONFIG.MAX_PAGES; page++) {
        if (extractionCancelled || allResults.length >= CONFIG.MAX_RESULTS) break;

        const progress = 5 + ((page - 1) / Math.max(1, CONFIG.MAX_PAGES)) * 88;
        updateStatus(statusDiv, `Loading Google page ${page} of ${CONFIG.MAX_PAGES}…`, progress);

        let doc;
        if (page === 1 && currentStart === 0) {
          doc = document;
        } else {
          doc = await fetchSerpDocument(buildSearchUrl(page));
        }

        if (extractionCancelled) break;

        const before = allResults.length;
        const extracted = extractRankings(doc, page);
        pagesScanned = page;

        if (!extracted.length) consecutiveEmptyPages += 1;
        else consecutiveEmptyPages = 0;

        const targetOnPage = extracted.filter(result => result.isTarget);
        const totalAdded = allResults.length - before;

        if (targetOnPage.length) {
          updateStatus(
            statusDiv,
            `🎯 Found ${targetDomain} at ${targetOnPage.map(r => `#${r.rank}`).join(', ')} · ${allResults.length} organic results scanned`,
            progress + 6
          );
        } else {
          updateStatus(
            statusDiv,
            `Page ${page}: +${totalAdded} organic results · ${allResults.length}/${CONFIG.MAX_RESULTS} scanned`,
            progress + 6
          );
        }

        if (stopWhenFound && allResults.some(result => result.isTarget)) break;
        if (consecutiveEmptyPages >= 2) break;
        if (page < CONFIG.MAX_PAGES) await delay(randomDelay());
      }

      if (extractionCancelled) {
        updateStatus(statusDiv, 'Scan cancelled.', 100);
        setTimeout(() => statusDiv.remove(), 600);
        return;
      }

      if (allResults.length > CONFIG.MAX_RESULTS) {
        allResults = allResults.slice(0, CONFIG.MAX_RESULTS);
        allResults.forEach((result, index) => { result.rank = index + 1; });
      }

      currentRunMeta = buildRunMeta();
      await saveSnapshot(currentRunMeta);

      const targetRanks = currentRunMeta.targetRanks;
      if (targetDomain && targetRanks.length) {
        updateStatus(statusDiv, `✅ Complete · ${targetDomain} found at ${targetRanks.map(rank => `#${rank}`).join(', ')}`, 100);
      } else if (targetDomain) {
        updateStatus(statusDiv, `Complete · ${targetDomain} not found in ${allResults.length} scanned organic results`, 100);
      } else {
        updateStatus(statusDiv, `✅ Complete · ${allResults.length} organic results collected`, 100);
      }

      setTimeout(() => {
        statusDiv.remove();
        showRankingReport();
      }, 900);
    } catch (error) {
      console.error('Keyword Rank Tracker error:', error);
      updateStatus(statusDiv, `❌ ${error.message}`, 100);
      GDI.showNotification(error.message, 'error');
      setTimeout(() => statusDiv.remove(), 3500);
    }
  }

  function createStatCard(label, value, hint = '') {
    const card = GDI.createElement('div', {
      styles: {
        padding: '12px',
        border: '1px solid var(--gdi-border)',
        borderRadius: '10px',
        background: 'var(--gdi-surface-secondary)',
        minWidth: '0'
      }
    });
    card.append(
      GDI.createElement('div', {
        styles: { fontSize: '9px', fontWeight: '800', color: 'var(--gdi-text-muted)', marginBottom: '4px' },
        text: label
      }),
      GDI.createElement('div', {
        styles: { fontSize: '18px', fontWeight: '900', color: 'var(--gdi-text-primary)' },
        text: String(value)
      })
    );
    if (hint) {
      card.appendChild(GDI.createElement('div', {
        styles: { fontSize: '9px', color: 'var(--gdi-text-muted)', marginTop: '3px' },
        text: hint
      }));
    }
    return card;
  }

  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    triggerDownloadAnchor(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function reportFilename(extension) {
    const safeQuery = initialQuery
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 45) || 'keyword';
    return `keyword-rank-${safeQuery}-${new Date().toISOString().slice(0, 10)}.${extension}`;
  }

  function showRankingReport() {
    const meta = currentRunMeta || buildRunMeta();
    const targetResults = allResults.filter(result => result.isTarget);
    const uniqueDomains = new Set(allResults.map(result => result.domain)).size;
    const previousBest = previousSnapshot?.bestRank ?? null;
    const change = rankChangeLabel(meta.bestRank, previousBest);

    const content = GDI.createElement('div', {
      styles: {
        display: 'flex',
        flexDirection: 'column',
        height: '84vh',
        minHeight: '560px',
        overflow: 'hidden'
      }
    });

    const header = GDI.createElement('div', {
      styles: {
        padding: '16px',
        borderBottom: '1px solid var(--gdi-border)',
        background: 'var(--gdi-surface)'
      }
    });

    header.appendChild(GDI.createElement('div', {
      styles: { fontSize: '18px', fontWeight: '900', color: 'var(--gdi-primary)', marginBottom: '4px' },
      text: `“${initialQuery}”`
    }));
    header.appendChild(GDI.createElement('div', {
      styles: { fontSize: '10px', color: 'var(--gdi-text-muted)' },
      text: `${window.location.hostname} · ${pagesScanned} page${pagesScanned === 1 ? '' : 's'} scanned · ${new Date().toLocaleString()}`
    }));

    const stats = GDI.createElement('div', {
      styles: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,140px),1fr))',
        gap: '8px',
        marginTop: '12px'
      }
    });
    stats.append(
      createStatCard('ORGANIC RESULTS', allResults.length, `Requested up to ${CONFIG.MAX_RESULTS}`),
      createStatCard('UNIQUE DOMAINS', uniqueDomains),
      createStatCard('BEST TARGET RANK', meta.bestRank ? `#${meta.bestRank}` : '—', targetDomain || 'No target domain'),
      createStatCard('TARGET OCCURRENCES', targetResults.length, previousSnapshot ? `Previous best: ${previousBest ? `#${previousBest}` : 'not ranked'}` : 'No prior snapshot')
    );
    header.appendChild(stats);

    if (targetDomain) {
      const targetBanner = GDI.createElement('div', {
        styles: {
          marginTop: '10px',
          padding: '10px 12px',
          borderRadius: '9px',
          border: `1px solid ${targetResults.length ? 'var(--gdi-success)' : 'var(--gdi-error)'}`,
          background: targetResults.length ? 'var(--gdi-success-light)' : 'var(--gdi-error-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap'
        }
      });
      targetBanner.append(
        GDI.createElement('div', {
          styles: { fontSize: '11px', fontWeight: '800', color: 'var(--gdi-text-primary)' },
          text: targetResults.length
            ? `🎯 ${targetDomain}: ${targetResults.map(r => `#${r.rank}`).join(', ')}`
            : `❌ ${targetDomain} was not found in the scanned results`
        }),
        GDI.createBadge(change.text, change.variant)
      );
      header.appendChild(targetBanner);
    }

    content.appendChild(header);

    const toolbar = GDI.createElement('div', {
      styles: {
        display: 'flex',
        gap: '8px',
        padding: '10px 16px',
        borderBottom: '1px solid var(--gdi-border)',
        alignItems: 'center',
        flexWrap: 'wrap'
      }
    });

    const search = document.createElement('input');
    search.type = 'search';
    search.placeholder = 'Filter domain, title, or URL…';
    search.style.cssText = 'flex:1;min-width:220px;padding:9px 11px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font-size:11px;outline:none;';

    const targetOnly = makeCheckbox('Target only', false);
    targetOnly.wrap.style.alignItems = 'center';

    const csvBtn = GDI.createButton('CSV', () => {
      const rows = [
        ['Rank', 'Page', 'Page Position', 'Domain', 'URL', 'Title', 'Target'],
        ...allResults.map(r => [r.rank, r.page, r.positionOnPage, r.domain, r.url, r.title, r.isTarget ? 'Yes' : 'No'])
      ];
      const csv = rows.map(row => row.map(csvEscape).join(',')).join('\n');
      downloadFile('\ufeff' + csv, reportFilename('csv'), 'text/csv;charset=utf-8');
      GDI.showNotification('Keyword rankings exported to CSV.', 'success');
    }, { variant: 'success', size: 'sm', fullWidth: false });

    const jsonBtn = GDI.createButton('JSON', () => {
      const payload = {
        generatedAt: new Date().toISOString(),
        ...meta,
        pagesScanned,
        previousSnapshot,
        results: allResults
      };
      downloadFile(JSON.stringify(payload, null, 2), reportFilename('json'), 'application/json;charset=utf-8');
      GDI.showNotification('Keyword rankings exported to JSON.', 'success');
    }, { variant: 'secondary', size: 'sm', fullWidth: false });

    const copyBtn = GDI.createButton(targetDomain ? 'Copy Target URLs' : 'Copy Domains', async () => {
      const values = targetDomain
        ? targetResults.map(r => r.url)
        : [...new Set(allResults.map(r => r.domain))];
      if (!values.length) {
        GDI.showNotification('Nothing to copy.', 'warning');
        return;
      }
      await GDI.copyToClipboard(values.join('\n'));
      GDI.showNotification(`Copied ${values.length} item${values.length === 1 ? '' : 's'}.`, 'success');
    }, { variant: 'primary', size: 'sm', fullWidth: false });

    toolbar.append(search, targetOnly.wrap, csvBtn, jsonBtn, copyBtn);
    content.appendChild(toolbar);

    const table = GDI.createElement('div', {
      styles: {
        flex: '1',
        minHeight: '0',
        overflowY: 'auto',
        background: 'var(--gdi-surface)'
      },
      attrs: { className: 'gdi-scrollbar' }
    });
    content.appendChild(table);

    const empty = GDI.createElement('div', {
      styles: { padding: '35px', textAlign: 'center', color: 'var(--gdi-text-muted)', fontSize: '12px' },
      text: 'No matching results.'
    });

    function renderResults() {
      table.innerHTML = '';
      const filter = search.value.trim().toLowerCase();
      const onlyTarget = targetOnly.input.checked;

      const visible = allResults.filter(result => {
        if (onlyTarget && !result.isTarget) return false;
        if (!filter) return true;
        return result.domain.includes(filter) || result.title.toLowerCase().includes(filter) || result.url.toLowerCase().includes(filter);
      });

      if (!visible.length) {
        table.appendChild(empty);
        return;
      }

      visible.forEach(result => {
        const row = GDI.createElement('div', {
          styles: {
            display: 'grid',
            gridTemplateColumns: '70px minmax(0,1fr) auto',
            gap: '12px',
            alignItems: 'start',
            padding: '12px 16px',
            borderBottom: '1px solid var(--gdi-border-light)',
            background: result.isTarget ? 'var(--gdi-success-light)' : 'transparent'
          }
        });

        const rankCol = GDI.createElement('div');
        rankCol.append(
          GDI.createElement('div', {
            styles: {
              display: 'inline-flex',
              minWidth: '48px',
              justifyContent: 'center',
              padding: '5px 9px',
              borderRadius: '999px',
              background: result.isTarget ? 'var(--gdi-success)' : 'var(--gdi-primary)',
              color: '#fff',
              fontWeight: '900',
              fontSize: '13px'
            },
            text: `#${result.rank}`
          }),
          GDI.createElement('div', {
            styles: { fontSize: '9px', color: 'var(--gdi-text-muted)', marginTop: '4px' },
            text: `P${result.page} · ${result.positionOnPage}`
          })
        );

        const info = GDI.createElement('div', { styles: { minWidth: '0' } });
        info.append(
          GDI.createElement('div', {
            styles: { fontSize: '13px', fontWeight: '900', color: result.isTarget ? 'var(--gdi-success)' : 'var(--gdi-primary)', marginBottom: '3px' },
            text: result.domain
          }),
          GDI.createElement('div', {
            styles: { fontSize: '11px', fontWeight: '700', color: 'var(--gdi-text-primary)', lineHeight: '1.4', marginBottom: '3px' },
            text: result.title
          }),
          GDI.createElement('div', {
            styles: { fontSize: '9px', color: 'var(--gdi-text-muted)', wordBreak: 'break-all', lineHeight: '1.35' },
            text: result.url
          })
        );

        const openBtn = GDI.createButton('Open', () => window.open(result.url, '_blank', 'noopener,noreferrer'), {
          variant: 'secondary',
          size: 'sm',
          fullWidth: false
        });

        row.append(rankCol, info, openBtn);
        table.appendChild(row);
      });
    }

    search.addEventListener('input', renderResults);
    targetOnly.input.addEventListener('change', renderResults);
    renderResults();

    advancedWorkspaceModal('📈 Keyword Ranking Report Pro', content, {
      width: '1080px',
      maxWidth: '96vw'
    });
  }

  (async () => {
    const action = await promptForTrackerSettings();
    if (action === 'deep_track') await runDeepTracker();
  })();
}

// ==================== TOOL: IMAGE OCR EXTRACTOR (PRO) ====================

function toolImageOCR(contextInfo = {}) {
  // ============================================================
  // IMAGE OCR EXTRACTOR PRO
  // Keeps the existing extension background contracts:
  //   { action: 'performOCR', base64Image, language }
  //   { action: 'captureVisibleTab' }
  //
  // Improvements:
  // - Promise-safe runtime messaging
  // - stale-request cancellation
  // - image preprocessing controls
  // - rotation + crop percentages
  // - full ParsedResults aggregation
  // - better text cleanup/export/stats
  // ============================================================

  const MAX_INPUT_BYTES = 18 * 1024 * 1024;
  const MAX_CANVAS_DIMENSION = 3200;
  const DEFAULT_MAX_DIMENSION = 2200;

  let sourceImage = null;
  let sourceDataUrl = '';
  let sourceName = 'ocr-image';
  let processedDataUrl = '';
  let currentObjectUrl = '';

  let isProcessing = false;
  let requestSerial = 0;

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '86vh',
      minHeight: '580px',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '👁️ Image OCR Extractor Pro',
    'Extract text from uploaded images, screenshots, pasted images, or the current visible tab with controllable preprocessing.',
    'var(--gdi-primary-gradient)'
  ));

  // ============================================================
  // WORKSPACE
  // ============================================================

  const workspace = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'minmax(300px,0.85fr) minmax(380px,1.15fr)',
      gap: '14px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '14px'
    },
    attrs: {
      className: 'gdi-scrollbar adv-responsive-grid'
    }
  });

  const leftCol = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      minWidth: '0'
    }
  });

  const rightCol = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      minWidth: '0',
      minHeight: '0'
    }
  });

  workspace.append(leftCol, rightCol);
  content.appendChild(workspace);

  // ============================================================
  // SMALL UI HELPERS
  // ============================================================

  function card(title, subtitle = '') {
    const wrap = GDI.createElement('section', {
      attrs:{className:'adv-section-card'},
      styles: {
        padding: '12px',
        border: '1px solid var(--gdi-border)',
        borderRadius: window.DESIGN_TOKENS?.radii?.lg || '12px',
        background: 'var(--gdi-surface)',
        boxShadow: '0 1px 4px rgba(0,0,0,.035)'
      }
    });

    const heading = GDI.createElement('div', {
      styles: {
        fontSize: '11px',
        fontWeight: '900',
        color: 'var(--gdi-text-primary)'
      },
      text: title
    });

    wrap.appendChild(heading);

    if (subtitle) {
      wrap.appendChild(GDI.createElement('div', {
        styles: {
          marginTop: '3px',
          marginBottom: '9px',
          fontSize: '9px',
          lineHeight: '1.45',
          color: 'var(--gdi-text-muted)'
        },
        text: subtitle
      }));
    } else {
      heading.style.marginBottom = '9px';
    }

    return wrap;
  }

  function makeLabel(text) {
    return GDI.createElement('label', {
      styles: {
        display: 'block',
        marginBottom: '5px',
        fontSize: '9px',
        fontWeight: '900',
        color: 'var(--gdi-text-secondary)'
      },
      text
    });
  }

  function makeSelect(label, options, value) {
    const wrap = GDI.createElement('div');

    wrap.appendChild(makeLabel(label));

    const select = document.createElement('select');

    select.style.cssText = [
      'width:100%',
      'box-sizing:border-box',
      'padding:8px 9px',
      'border:1px solid var(--gdi-border)',
      'border-radius:8px',
      'background:var(--gdi-surface-secondary)',
      'color:var(--gdi-text-primary)',
      'font:600 10px system-ui,sans-serif',
      'outline:none'
    ].join(';');

    options.forEach(([optionValue, optionLabel]) => {
      const option = document.createElement('option');
      option.value = optionValue;
      option.textContent = optionLabel;
      select.appendChild(option);
    });

    select.value = value;

    wrap.appendChild(select);

    return {
      wrap,
      select
    };
  }

  function makeNumber(label, value, min, max, step = 1) {
    const wrap = GDI.createElement('div');

    wrap.appendChild(makeLabel(label));

    const input = document.createElement('input');

    input.type = 'number';
    input.value = String(value);
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);

    input.style.cssText = [
      'width:100%',
      'box-sizing:border-box',
      'padding:8px 9px',
      'border:1px solid var(--gdi-border)',
      'border-radius:8px',
      'background:var(--gdi-surface-secondary)',
      'color:var(--gdi-text-primary)',
      'font:600 10px system-ui,sans-serif',
      'outline:none'
    ].join(';');

    wrap.appendChild(input);

    return {
      wrap,
      input
    };
  }

  function makeRange(label, min, max, value, suffix = '', step = 1) {
    const wrap = GDI.createElement('div', {
      styles: {
        padding: '8px 9px',
        borderRadius: '8px',
        background: 'var(--gdi-surface-secondary)'
      }
    });

    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        marginBottom: '5px',
        fontSize: '9px',
        fontWeight: '900',
        color: 'var(--gdi-text-secondary)'
      }
    });

    const valueEl = GDI.createElement('span', {
      styles: {
        color: 'var(--gdi-primary)'
      },
      text: `${value}${suffix}`
    });

    head.append(
      document.createTextNode(label),
      valueEl
    );

    const input = document.createElement('input');

    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    input.step = String(step);

    input.style.cssText =
      'width:100%;accent-color:var(--gdi-primary);cursor:pointer;';

    input.addEventListener('input', () => {
      valueEl.textContent =
        `${input.value}${suffix}`;
    });

    wrap.append(head, input);

    return {
      wrap,
      input,
      valueEl
    };
  }

  function makeCheckbox(label, checked) {
    const wrap = GDI.createElement('label', {
      styles: {
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        padding: '8px 9px',
        border: '1px solid var(--gdi-border)',
        borderRadius: '8px',
        background: 'var(--gdi-surface-secondary)',
        color: 'var(--gdi-text-secondary)',
        fontSize: '9px',
        fontWeight: '800',
        cursor: 'pointer'
      }
    });

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = Boolean(checked);
    input.style.accentColor = 'var(--gdi-primary)';

    wrap.append(
      input,
      document.createTextNode(label)
    );

    return {
      wrap,
      input
    };
  }

  function toast(message, type = 'info') {
    GDI.showNotification?.(
      message,
      type
    );
  }

  function safeName(value) {
    return String(value || 'ocr-image')
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-z0-9_-]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70) || 'ocr-image';
  }

  function formatBytes(bytes) {
    if (GDI.formatFileSize) {
      return GDI.formatFileSize(bytes);
    }

    const n = Number(bytes) || 0;

    if (n < 1024) {
      return `${n} B`;
    }

    if (n < 1024 ** 2) {
      return `${(n / 1024).toFixed(1)} KB`;
    }

    return `${(n / (1024 ** 2)).toFixed(2)} MB`;
  }

  function setStatus(message, tone = 'info') {
    const palette = {
      info: [
        'var(--gdi-info-light)',
        'var(--gdi-info)'
      ],
      warning: [
        'var(--gdi-warning-light)',
        'var(--gdi-warning)'
      ],
      success: [
        'var(--gdi-success-light)',
        'var(--gdi-success)'
      ],
      error: [
        'var(--gdi-error-light)',
        'var(--gdi-error)'
      ]
    };

    const colors =
      palette[tone] ||
      palette.info;

    statusDisplay.textContent =
      message;

    statusDisplay.style.background =
      colors[0];

    statusDisplay.style.color =
      colors[1];
  }

  function clampNumber(value, min, max, fallback) {
    const parsed =
      Number(value);

    if (!Number.isFinite(parsed)) {
      return fallback;
    }

    return Math.max(
      min,
      Math.min(max, parsed)
    );
  }

  function countWords(text) {
    const value =
      String(text || '').trim();

    if (!value) return 0;

    try {
      return (
        value.match(
          /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu
        ) || []
      ).length;
    } catch (error) {
      return (
        value.match(
          /[a-z0-9]+(?:['-][a-z0-9]+)*/gi
        ) || []
      ).length;
    }
  }

  // ============================================================
  // INPUT CARD
  // ============================================================

  const inputCard = card(
    '📥 Image Source',
    'Upload, drag/drop, paste an image, capture the visible tab, or invoke the tool from an image context menu.'
  );

  const dropZone = GDI.createElement('button', {
    attrs: {
      type: 'button',
      tabindex: '0'
    },
    styles: {
      width: '100%',
      boxSizing: 'border-box',
      minHeight: '130px',
      padding: '20px',
      border: '2px dashed var(--gdi-primary)',
      borderRadius: '10px',
      background: 'var(--gdi-primary-light)',
      color: 'var(--gdi-text-primary)',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'border-color .15s ease,background .15s ease'
    }
  });

  dropZone.innerHTML = `
    <div style="font-size:30px;margin-bottom:7px;pointer-events:none;">📸</div>
    <div style="font-size:11px;font-weight:900;pointer-events:none;">Drop, paste, or choose an image</div>
    <div style="font-size:9px;color:var(--gdi-text-muted);margin-top:5px;pointer-events:none;">PNG · JPEG · WebP · GIF first frame · browser-decodable image formats</div>
  `;

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.style.display = 'none';

  const sourceActions = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      flexWrap: 'wrap',
      marginTop: '8px'
    }
  });

  const chooseBtn = GDI.createButton(
    '📁 Choose Image',
    () => fileInput.click(),
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  const captureBtn = GDI.createButton(
    '📸 Capture Visible Tab',
    captureVisibleTab,
    {
      variant: 'primary',
      size: 'sm',
      fullWidth: false
    }
  );

  const clearImageBtn = GDI.createButton(
    '✕ Clear',
    resetImage,
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  sourceActions.append(
    chooseBtn,
    captureBtn,
    clearImageBtn,
    fileInput
  );

  const sourceInfo = GDI.createElement('div', {
    styles: {
      marginTop: '7px',
      fontSize: '9px',
      lineHeight: '1.45',
      color: 'var(--gdi-text-muted)'
    },
    text: 'No image loaded.'
  });

  inputCard.append(
    dropZone,
    sourceActions,
    sourceInfo
  );

  leftCol.appendChild(inputCard);

  // ============================================================
  // OCR SETTINGS CARD
  // ============================================================

  const settingsCard = card(
    '⚙️ OCR Settings',
    'Preprocessing affects the image sent to your existing OCR background worker. Preview changes locally before running OCR.'
  );

  const settingsGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '7px'
    }
  });

  const langSelect = makeSelect(
    'OCR language',
    [
      ['eng', 'English'],
      ['spa', 'Spanish'],
      ['fre', 'French'],
      ['ger', 'German'],
      ['ita', 'Italian']
    ],
    'eng'
  );

  const preprocessSelect = makeSelect(
    'Preprocessing',
    [
      ['none', 'Original'],
      ['grayscale', 'Grayscale'],
      ['contrast', 'Grayscale + Contrast'],
      ['threshold', 'Black & White Threshold'],
      ['invert-threshold', 'Invert + Threshold']
    ],
    'contrast'
  );

  const rotationSelect = makeSelect(
    'Rotate',
    [
      ['0', '0°'],
      ['90', '90° clockwise'],
      ['180', '180°'],
      ['270', '270° clockwise']
    ],
    '0'
  );

  const maxDimension = makeNumber(
    'Max OCR dimension',
    DEFAULT_MAX_DIMENSION,
    700,
    MAX_CANVAS_DIMENSION,
    100
  );

  settingsGrid.append(
    langSelect.wrap,
    preprocessSelect.wrap,
    rotationSelect.wrap,
    maxDimension.wrap
  );

  const contrastRange = makeRange(
    'Contrast',
    80,
    240,
    150,
    '%'
  );

  const thresholdRange = makeRange(
    'Threshold',
    60,
    220,
    145,
    ''
  );

  const sharpenToggle = makeCheckbox(
    'Light sharpening',
    false
  );

  const preserveAlphaToggle = makeCheckbox(
    'Keep transparent background in preview',
    false
  );

  const toggleGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '7px',
      marginTop: '7px'
    }
  });

  toggleGrid.append(
    sharpenToggle.wrap,
    preserveAlphaToggle.wrap
  );

  settingsCard.append(
    settingsGrid,
    contrastRange.wrap,
    thresholdRange.wrap,
    toggleGrid
  );

  leftCol.appendChild(settingsCard);

  // ============================================================
  // CROP CARD
  // ============================================================

  const cropCard = card(
    '✂️ OCR Region',
    'Use percentages to OCR only part of the image. 0/0/100/100 scans the full image.'
  );

  const cropGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
      gap: '6px'
    }
  });

  const cropX = makeNumber(
    'Left %',
    0,
    0,
    99,
    1
  );

  const cropY = makeNumber(
    'Top %',
    0,
    0,
    99,
    1
  );

  const cropW = makeNumber(
    'Width %',
    100,
    1,
    100,
    1
  );

  const cropH = makeNumber(
    'Height %',
    100,
    1,
    100,
    1
  );

  cropGrid.append(
    cropX.wrap,
    cropY.wrap,
    cropW.wrap,
    cropH.wrap
  );

  const cropActions = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      flexWrap: 'wrap',
      marginTop: '8px'
    }
  });

  const resetCropBtn = GDI.createButton(
    'Reset Region',
    () => {
      cropX.input.value = '0';
      cropY.input.value = '0';
      cropW.input.value = '100';
      cropH.input.value = '100';
      schedulePreview();
    },
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  const previewProcessBtn = GDI.createButton(
    'Refresh Preview',
    refreshProcessedPreview,
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  cropActions.append(
    resetCropBtn,
    previewProcessBtn
  );

  cropCard.append(
    cropGrid,
    cropActions
  );

  leftCol.appendChild(cropCard);

  // ============================================================
  // PREVIEW CARD
  // ============================================================

  const previewCard = card(
    '🖼️ OCR Preview',
    'This is the processed image that will be sent to the OCR worker.'
  );

  const previewStage = GDI.createElement('div', {
    styles: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '250px',
      maxHeight: '420px',
      overflow: 'auto',
      border: '1px solid var(--gdi-border)',
      borderRadius: '9px',
      background:
        'linear-gradient(45deg,rgba(148,163,184,.10) 25%,transparent 25%),linear-gradient(-45deg,rgba(148,163,184,.10) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,rgba(148,163,184,.10) 75%),linear-gradient(-45deg,transparent 75%,rgba(148,163,184,.10) 75%)',
      backgroundSize: '18px 18px',
      backgroundPosition:
        '0 0,0 9px,9px -9px,-9px 0'
    },
    attrs: {
      className: 'gdi-scrollbar'
    }
  });

  const previewImg = document.createElement('img');
  previewImg.alt = 'OCR preview';
  previewImg.style.cssText = [
    'display:none',
    'max-width:100%',
    'max-height:390px',
    'object-fit:contain'
  ].join(';');

  const previewPlaceholder = GDI.createElement('div', {
    styles: {
      padding: '30px',
      textAlign: 'center',
      color: 'var(--gdi-text-muted)',
      fontSize: '10px'
    },
    html: `
      <div style="font-size:34px;margin-bottom:7px;">🖼️</div>
      <div>Load an image to see the OCR preview.</div>
    `
  });

  previewStage.append(
    previewPlaceholder,
    previewImg
  );

  const previewMeta = GDI.createElement('div', {
    styles: {
      marginTop: '7px',
      fontSize: '9px',
      color: 'var(--gdi-text-muted)'
    },
    text: 'Preview not generated.'
  });

  previewCard.append(
    previewStage,
    previewMeta
  );

  rightCol.appendChild(previewCard);

  // ============================================================
  // OCR ACTION CARD
  // ============================================================

  const actionCard = card(
    '🚀 Recognition',
    'OCR runs through your extension’s existing background worker.'
  );

  const statusDisplay = GDI.createElement('div', {
    styles: {
      padding: '9px 10px',
      borderRadius: '8px',
      background: 'var(--gdi-info-light)',
      color: 'var(--gdi-info)',
      fontSize: '10px',
      fontWeight: '800',
      lineHeight: '1.45'
    },
    text: 'Load an image to begin.'
  });

  const runActions = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      flexWrap: 'wrap',
      marginTop: '8px'
    }
  });

  const runOcrBtn = GDI.createButton(
    '👁️ Extract Text',
    runOCR,
    {
      variant: 'primary',
      size: 'md',
      fullWidth: false
    }
  );

  runOcrBtn.disabled = true;

  const cancelBtn = GDI.createButton(
    '⏹ Cancel',
    cancelOCR,
    {
      variant: 'danger',
      size: 'md',
      fullWidth: false
    }
  );

  cancelBtn.disabled = true;

  runActions.append(
    runOcrBtn,
    cancelBtn
  );

  actionCard.append(
    statusDisplay,
    runActions
  );

  rightCol.appendChild(actionCard);

  // ============================================================
  // RESULTS CARD
  // ============================================================

  const resultsCard = card(
    '📝 Extracted Text',
    'The result remains editable before copying or exporting.'
  );

  resultsCard.style.display = 'none';

  const resultTextarea = document.createElement('textarea');
  resultTextarea.rows = 12;
  resultTextarea.spellcheck = false;
  resultTextarea.placeholder = 'OCR output will appear here…';

  resultTextarea.style.cssText = [
    'width:100%',
    'box-sizing:border-box',
    'min-height:210px',
    'resize:vertical',
    'padding:10px',
    'border:1px solid var(--gdi-border)',
    'border-radius:8px',
    'background:var(--gdi-surface-secondary)',
    'color:var(--gdi-text-primary)',
    'font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace',
    'outline:none'
  ].join(';');

  const resultStats = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
      marginTop: '7px',
      fontSize: '9px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)'
    },
    text: '0 characters · 0 words · 0 lines'
  });

  const resultActions = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '6px',
      flexWrap: 'wrap',
      marginTop: '8px'
    }
  });

  const copyBtn = GDI.createButton(
    '📋 Copy',
    async () => {
      if (!resultTextarea.value) {
        toast(
          'There is no extracted text to copy.',
          'warning'
        );

        return;
      }

      try {
        if (GDI.copyToClipboard) {
          await GDI.copyToClipboard(
            resultTextarea.value
          );
        } else {
          await navigator.clipboard.writeText(
            resultTextarea.value
          );
        }

        toast(
          'Extracted text copied.',
          'success'
        );
      } catch (error) {
        toast(
          'Could not copy the text.',
          'error'
        );
      }
    },
    {
      variant: 'primary',
      size: 'sm',
      fullWidth: false
    }
  );

  const cleanLinesBtn = GDI.createButton(
    '🧹 Join Wrapped Lines',
    () => {
      resultTextarea.value =
        cleanWrappedLines(
          resultTextarea.value
        );

      updateResultStats();

      toast(
        'Wrapped lines cleaned.',
        'info'
      );
    },
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  const normalizeSpacesBtn = GDI.createButton(
    '↔ Normalize Spaces',
    () => {
      resultTextarea.value =
        normalizeWhitespace(
          resultTextarea.value
        );

      updateResultStats();

      toast(
        'Whitespace normalized.',
        'info'
      );
    },
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  const downloadTxtBtn = GDI.createButton(
    '⬇ TXT',
    () => downloadResult('txt'),
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  const downloadMdBtn = GDI.createButton(
    '⬇ Markdown',
    () => downloadResult('md'),
    {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    }
  );

  resultActions.append(
    copyBtn,
    cleanLinesBtn,
    normalizeSpacesBtn,
    downloadTxtBtn,
    downloadMdBtn
  );

  resultsCard.append(
    resultTextarea,
    resultStats,
    resultActions
  );

  rightCol.appendChild(resultsCard);

  // ============================================================
  // PREVIEW / PREPROCESSING
  // ============================================================

  let previewTimer = null;

  function schedulePreview() {
    clearTimeout(previewTimer);

    previewTimer = setTimeout(
      refreshProcessedPreview,
      180
    );
  }

  async function refreshProcessedPreview() {
    if (!sourceImage) {
      processedDataUrl = '';
      previewImg.removeAttribute('src');
      previewImg.style.display = 'none';
      previewPlaceholder.style.display = 'block';
      previewMeta.textContent =
        'Preview not generated.';
      return '';
    }

    try {
      const processed =
        await buildProcessedImage();

      processedDataUrl =
        processed.dataUrl;

      previewImg.src =
        processedDataUrl;

      previewImg.style.display =
        'block';

      previewPlaceholder.style.display =
        'none';

      previewMeta.textContent =
        `${processed.width}×${processed.height} · ${processed.modeLabel}`;

      return processedDataUrl;
    } catch (error) {
      console.error(
        'OCR preview processing error:',
        error
      );

      processedDataUrl = '';

      setStatus(
        `❌ Could not preprocess image: ${error.message}`,
        'error'
      );

      return '';
    }
  }

  async function buildProcessedImage() {
    if (!sourceImage) {
      throw new Error(
        'No image loaded'
      );
    }

    const sourceW =
      sourceImage.naturalWidth ||
      sourceImage.width;

    const sourceH =
      sourceImage.naturalHeight ||
      sourceImage.height;

    if (!sourceW || !sourceH) {
      throw new Error(
        'Image dimensions are unavailable'
      );
    }

    const xPct =
      clampNumber(
        cropX.input.value,
        0,
        99,
        0
      );

    const yPct =
      clampNumber(
        cropY.input.value,
        0,
        99,
        0
      );

    const widthPct =
      clampNumber(
        cropW.input.value,
        1,
        100,
        100
      );

    const heightPct =
      clampNumber(
        cropH.input.value,
        1,
        100,
        100
      );

    let sx =
      Math.round(
        sourceW *
        xPct /
        100
      );

    let sy =
      Math.round(
        sourceH *
        yPct /
        100
      );

    let sw =
      Math.round(
        sourceW *
        widthPct /
        100
      );

    let sh =
      Math.round(
        sourceH *
        heightPct /
        100
      );

    sw =
      Math.max(
        1,
        Math.min(
          sw,
          sourceW - sx
        )
      );

    sh =
      Math.max(
        1,
        Math.min(
          sh,
          sourceH - sy
        )
      );

    const rotation =
      Number(
        rotationSelect.select.value
      ) || 0;

    const rotated =
      rotation === 90 ||
      rotation === 270;

    const cropWpx =
      sw;

    const cropHpx =
      sh;

    let targetW =
      rotated
        ? cropHpx
        : cropWpx;

    let targetH =
      rotated
        ? cropWpx
        : cropHpx;

    const userMax =
      clampNumber(
        maxDimension.input.value,
        700,
        MAX_CANVAS_DIMENSION,
        DEFAULT_MAX_DIMENSION
      );

    const largest =
      Math.max(
        targetW,
        targetH
      );

    const scale =
      largest > userMax
        ? userMax / largest
        : 1;

    targetW =
      Math.max(
        1,
        Math.round(
          targetW * scale
        )
      );

    targetH =
      Math.max(
        1,
        Math.round(
          targetH * scale
        )
      );

    // First stage: crop + rotate at source crop resolution.
    const transformCanvas =
      document.createElement('canvas');

    transformCanvas.width =
      rotated
        ? cropHpx
        : cropWpx;

    transformCanvas.height =
      rotated
        ? cropWpx
        : cropHpx;

    const transformCtx =
      transformCanvas.getContext(
        '2d',
        {
          willReadFrequently: false
        }
      );

    transformCtx.imageSmoothingEnabled =
      true;

    transformCtx.imageSmoothingQuality =
      'high';

    transformCtx.save();

    if (rotation === 0) {
      transformCtx.drawImage(
        sourceImage,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        cropWpx,
        cropHpx
      );
    } else if (rotation === 90) {
      transformCtx.translate(
        transformCanvas.width,
        0
      );

      transformCtx.rotate(
        Math.PI / 2
      );

      transformCtx.drawImage(
        sourceImage,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        cropWpx,
        cropHpx
      );
    } else if (rotation === 180) {
      transformCtx.translate(
        transformCanvas.width,
        transformCanvas.height
      );

      transformCtx.rotate(
        Math.PI
      );

      transformCtx.drawImage(
        sourceImage,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        cropWpx,
        cropHpx
      );
    } else if (rotation === 270) {
      transformCtx.translate(
        0,
        transformCanvas.height
      );

      transformCtx.rotate(
        -Math.PI / 2
      );

      transformCtx.drawImage(
        sourceImage,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        cropWpx,
        cropHpx
      );
    }

    transformCtx.restore();

    // Second stage: scale to OCR working size.
    const canvas =
      document.createElement('canvas');

    canvas.width =
      targetW;

    canvas.height =
      targetH;

    const ctx =
      canvas.getContext(
        '2d',
        {
          willReadFrequently: true
        }
      );

    if (!preserveAlphaToggle.input.checked) {
      ctx.fillStyle =
        '#FFFFFF';

      ctx.fillRect(
        0,
        0,
        targetW,
        targetH
      );
    }

    ctx.imageSmoothingEnabled =
      true;

    ctx.imageSmoothingQuality =
      'high';

    ctx.drawImage(
      transformCanvas,
      0,
      0,
      targetW,
      targetH
    );

    const mode =
      preprocessSelect.select.value;

    if (mode !== 'none') {
      applyPreprocessing(
        ctx,
        targetW,
        targetH,
        mode
      );
    }

    if (
      sharpenToggle.input.checked
    ) {
      applyLightSharpen(
        ctx,
        targetW,
        targetH
      );
    }

    const outputMime =
      preserveAlphaToggle.input.checked
        ? 'image/png'
        : 'image/jpeg';

    const dataUrl =
      canvas.toDataURL(
        outputMime,
        outputMime === 'image/jpeg'
          ? 0.94
          : undefined
      );

    const modeLabel = [
      preprocessSelect.select.options[
        preprocessSelect.select.selectedIndex
      ]?.text || 'Original',
      rotation
        ? `${rotation}° rotation`
        : '',
      (
        xPct ||
        yPct ||
        widthPct !== 100 ||
        heightPct !== 100
      )
        ? `crop ${xPct}/${yPct}/${widthPct}/${heightPct}%`
        : ''
    ]
      .filter(Boolean)
      .join(' · ');

    return {
      dataUrl,
      width: targetW,
      height: targetH,
      modeLabel
    };
  }

  function applyPreprocessing(
    ctx,
    width,
    height,
    mode
  ) {
    const imageData =
      ctx.getImageData(
        0,
        0,
        width,
        height
      );

    const data =
      imageData.data;

    const contrast =
      clampNumber(
        contrastRange.input.value,
        80,
        240,
        150
      ) / 100;

    const threshold =
      clampNumber(
        thresholdRange.input.value,
        60,
        220,
        145
      );

    for (
      let i = 0;
      i < data.length;
      i += 4
    ) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      let gray =
        (0.299 * r) +
        (0.587 * g) +
        (0.114 * b);

      if (
        mode === 'contrast' ||
        mode === 'threshold' ||
        mode === 'invert-threshold'
      ) {
        gray =
          ((gray - 128) * contrast) +
          128;
      }

      gray =
        Math.max(
          0,
          Math.min(
            255,
            gray
          )
        );

      if (
        mode === 'threshold' ||
        mode === 'invert-threshold'
      ) {
        gray =
          gray >= threshold
            ? 255
            : 0;
      }

      if (
        mode === 'invert-threshold'
      ) {
        gray =
          255 - gray;
      }

      data[i] =
        gray;

      data[i + 1] =
        gray;

      data[i + 2] =
        gray;
    }

    ctx.putImageData(
      imageData,
      0,
      0
    );
  }

  function applyLightSharpen(
    ctx,
    width,
    height
  ) {
    const imageData =
      ctx.getImageData(
        0,
        0,
        width,
        height
      );

    const src =
      new Uint8ClampedArray(
        imageData.data
      );

    const dst =
      imageData.data;

    const kernel = [
      0, -0.35, 0,
      -0.35, 2.4, -0.35,
      0, -0.35, 0
    ];

    // Skip a 1px border.
    for (
      let y = 1;
      y < height - 1;
      y += 1
    ) {
      for (
        let x = 1;
        x < width - 1;
        x += 1
      ) {
        const base =
          (y * width + x) * 4;

        for (
          let channel = 0;
          channel < 3;
          channel += 1
        ) {
          let sum = 0;
          let ki = 0;

          for (
            let ky = -1;
            ky <= 1;
            ky += 1
          ) {
            for (
              let kx = -1;
              kx <= 1;
              kx += 1
            ) {
              const sourceIndex =
                (
                  (y + ky) *
                  width +
                  (x + kx)
                ) * 4 +
                channel;

              sum +=
                src[sourceIndex] *
                kernel[ki++];

            }
          }

          dst[base + channel] =
            Math.max(
              0,
              Math.min(
                255,
                sum
              )
            );
        }
      }
    }

    ctx.putImageData(
      imageData,
      0,
      0
    );
  }

  // ============================================================
  // IMAGE LOADING
  // ============================================================

  async function loadFile(file) {
    if (!file) return;

    if (
      !String(file.type || '').startsWith(
        'image/'
      )
    ) {
      toast(
        'Please choose an image file.',
        'error'
      );

      return;
    }

    if (
      file.size >
      MAX_INPUT_BYTES
    ) {
      toast(
        `That image is ${formatBytes(file.size)}. Please use an image under ${formatBytes(MAX_INPUT_BYTES)}.`,
        'warning'
      );

      return;
    }

    const dataUrl =
      await readFileAsDataUrl(
        file
      );

    await loadImageSource(
      dataUrl,
      file.name,
      file.size
    );
  }

  function readFileAsDataUrl(file) {
    return new Promise(
      (resolve, reject) => {
        const reader =
          new FileReader();

        reader.onload = () =>
          resolve(
            String(reader.result || '')
          );

        reader.onerror = () =>
          reject(
            reader.error ||
            new Error(
              'Could not read image'
            )
          );

        reader.readAsDataURL(
          file
        );
      }
    );
  }

  async function loadImageSource(
    dataUrl,
    name = 'ocr-image',
    byteSize = null
  ) {
    const img =
      await loadImageElement(
        dataUrl
      );

    sourceImage =
      img;

    sourceDataUrl =
      dataUrl;

    sourceName =
      safeName(name);

    const width =
      img.naturalWidth ||
      img.width;

    const height =
      img.naturalHeight ||
      img.height;

    sourceInfo.textContent =
      `${sourceName} · ${width}×${height}${byteSize !== null ? ` · ${formatBytes(byteSize)}` : ''}`;

    runOcrBtn.disabled =
      false;

    resultsCard.style.display =
      resultTextarea.value
        ? 'block'
        : 'none';

    setStatus(
      '✅ Image loaded. Adjust preprocessing if needed, then extract text.',
      'success'
    );

    await refreshProcessedPreview();
  }

  function loadImageElement(src) {
    return new Promise(
      (resolve, reject) => {
        const img =
          new Image();

        img.onload = () =>
          resolve(img);

        img.onerror = () =>
          reject(
            new Error(
              'The image could not be decoded.'
            )
          );

        img.src =
          src;
      }
    );
  }

  async function loadContextImage(url) {
    const safe =
      String(url || '').trim();

    if (!safe) return;

    setStatus(
      '⏳ Loading the selected page image…',
      'warning'
    );

    try {
      // Try fetching first so the canvas gets same-origin blob/data bytes.
      const response =
        await fetch(
          safe,
          {
            credentials: 'omit'
          }
        );

      if (!response.ok) {
        throw new Error(
          `Image request returned ${response.status}`
        );
      }

      const blob =
        await response.blob();

      if (
        !blob.type.startsWith(
          'image/'
        )
      ) {
        throw new Error(
          'Selected URL did not return an image'
        );
      }

      const file =
        new File(
          [blob],
          'context-image',
          {
            type:
              blob.type
          }
        );

      await loadFile(file);
    } catch (error) {
      console.warn(
        'Could not directly load context image for OCR:',
        error
      );

      setStatus(
        '⚠️ The selected page image could not be fetched for canvas processing, likely because of cross-origin restrictions. Save/upload it or use Capture Visible Tab.',
        'warning'
      );
    }
  }

  function resetImage() {
    requestSerial += 1;
    isProcessing = false;

    sourceImage = null;
    sourceDataUrl = '';
    processedDataUrl = '';
    sourceName = 'ocr-image';

    fileInput.value = '';

    previewImg.removeAttribute(
      'src'
    );

    previewImg.style.display =
      'none';

    previewPlaceholder.style.display =
      'block';

    previewMeta.textContent =
      'Preview not generated.';

    sourceInfo.textContent =
      'No image loaded.';

    runOcrBtn.disabled =
      true;

    cancelBtn.disabled =
      true;

    runOcrBtn.textContent =
      '👁️ Extract Text';

    setStatus(
      'Load an image to begin.',
      'info'
    );
  }

  // ============================================================
  // EXTENSION MESSAGING
  // ============================================================

  function sendRuntimeMessage(message) {
    return new Promise(
      (resolve, reject) => {
        try {
          chrome.runtime.sendMessage(
            message,
            response => {
              const runtimeError =
                chrome.runtime.lastError;

              if (runtimeError) {
                reject(
                  new Error(
                    runtimeError.message
                  )
                );

                return;
              }

              resolve(response);
            }
          );
        } catch (error) {
          reject(error);
        }
      }
    );
  }

  async function captureVisibleTab() {
    if (isProcessing) return;

    setStatus(
      '📸 Capturing the visible browser tab…',
      'warning'
    );

    captureBtn.disabled =
      true;

    try {
      const response =
        await sendRuntimeMessage({
          action:
            'captureVisibleTab'
        });

      if (
        !response?.dataUrl
      ) {
        throw new Error(
          response?.error ||
          'No screenshot data was returned'
        );
      }

      await loadImageSource(
        response.dataUrl,
        'visible-tab-capture'
      );

      toast(
        'Visible tab captured.',
        'success'
      );
    } catch (error) {
      console.error(
        'Visible-tab capture failed:',
        error
      );

      setStatus(
        `❌ Capture failed: ${error.message}`,
        'error'
      );

      toast(
        'Failed to capture the visible tab.',
        'error'
      );
    } finally {
      captureBtn.disabled =
        false;
    }
  }

  // ============================================================
  // OCR
  // ============================================================

  async function runOCR() {
    if (
      isProcessing ||
      !sourceImage
    ) {
      return;
    }

    const localRequest =
      ++requestSerial;

    isProcessing =
      true;

    runOcrBtn.disabled =
      true;

    cancelBtn.disabled =
      false;

    captureBtn.disabled =
      true;

    runOcrBtn.textContent =
      '⏳ OCR Running…';

    resultTextarea.value =
      '';

    resultsCard.style.display =
      'block';

    updateResultStats();

    try {
      setStatus(
        '🛠️ Preparing OCR image…',
        'warning'
      );

      const base64Image =
        await refreshProcessedPreview();

      if (
        localRequest !== requestSerial
      ) {
        return;
      }

      if (!base64Image) {
        throw new Error(
          'Could not prepare the image for OCR'
        );
      }

      setStatus(
        '☁️ Extracting text through the background OCR worker…',
        'info'
      );

      const response =
        await sendRuntimeMessage({
          action:
            'performOCR',

          base64Image,

          language:
            langSelect.select.value
        });

      if (
        localRequest !== requestSerial
      ) {
        return;
      }

      if (
        !response
      ) {
        throw new Error(
          'The OCR worker returned no response'
        );
      }

      if (
        response.success === false
      ) {
        throw new Error(
          response.error ||
          'The OCR worker reported an error'
        );
      }

      const data =
        response.data ??
        response;

      const apiErrors =
        normalizeApiErrors(data);

      if (
        data?.IsErroredOnProcessing ||
        apiErrors.length
      ) {
        throw new Error(
          apiErrors[0] ||
          'OCR processing failed'
        );
      }

      const parsedResults =
        Array.isArray(
          data?.ParsedResults
        )
          ? data.ParsedResults
          : [];

      const texts =
        parsedResults
          .map(result =>
            String(
              result?.ParsedText ||
              ''
            ).trim()
          )
          .filter(Boolean);

      // Preserve page/result boundaries without losing later ParsedResults.
      const extractedText =
        texts.join(
          texts.length > 1
            ? '\n\n'
            : ''
        );

      resultTextarea.value =
        extractedText;

      updateResultStats();

      if (extractedText) {
        const pages =
          parsedResults.length;

        setStatus(
          `✅ OCR complete · ${countWords(extractedText).toLocaleString()} words${pages > 1 ? ` · ${pages} parsed results` : ''}.`,
          'success'
        );

        toast(
          'OCR extraction complete.',
          'success'
        );
      } else {
        setStatus(
          '⚠️ OCR completed but no readable text was returned. Try Original, Grayscale + Contrast, or a different threshold.',
          'warning'
        );
      }
    } catch (error) {
      if (
        localRequest !== requestSerial
      ) {
        return;
      }

      console.error(
        'OCR error:',
        error
      );

      setStatus(
        `❌ OCR failed: ${error.message}`,
        'error'
      );

      toast(
        'OCR processing failed.',
        'error'
      );
    } finally {
      if (
        localRequest === requestSerial
      ) {
        isProcessing =
          false;

        runOcrBtn.disabled =
          !sourceImage;

        cancelBtn.disabled =
          true;

        captureBtn.disabled =
          false;

        runOcrBtn.textContent =
          '👁️ Extract Text';
      }
    }
  }

  function normalizeApiErrors(data) {
    const raw =
      data?.ErrorMessage ??
      data?.errorMessage ??
      data?.error ??
      '';

    if (
      Array.isArray(raw)
    ) {
      return raw
        .map(value =>
          String(value || '').trim()
        )
        .filter(Boolean);
    }

    if (raw) {
      return [
        String(raw).trim()
      ];
    }

    return [];
  }

  function cancelOCR() {
    if (!isProcessing) return;

    requestSerial += 1;
    isProcessing = false;

    runOcrBtn.disabled =
      !sourceImage;

    cancelBtn.disabled =
      true;

    captureBtn.disabled =
      false;

    runOcrBtn.textContent =
      '👁️ Extract Text';

    setStatus(
      '⏹ OCR result was cancelled in this interface. A background request already sent may still finish, but its stale response will be ignored.',
      'warning'
    );
  }

  // ============================================================
  // TEXT CLEANUP / EXPORT
  // ============================================================

  function cleanWrappedLines(text) {
    const value =
      String(text || '')
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n');

    const paragraphs =
      value.split(
        /\n{2,}/
      );

    return paragraphs
      .map(block => {
        const lines =
          block
            .split('\n')
            .map(line => line.trim())
            .filter(Boolean);

        if (
          lines.length <= 1
        ) {
          return lines.join('');
        }

        let result = '';

        lines.forEach(
          (line, index) => {
            if (!result) {
              result = line;
              return;
            }

            const previous =
              lines[index - 1] || '';

            const likelyList =
              /^(?:[-*•]|\d+[.)])\s+/.test(
                line
              );

            const previousLikelyList =
              /^(?:[-*•]|\d+[.)])\s+/.test(
                previous
              );

            if (
              likelyList ||
              previousLikelyList
            ) {
              result +=
                `\n${line}`;

              return;
            }

            const hyphenated =
              /[A-Za-z]-$/.test(
                result
              );

            if (hyphenated) {
              result =
                result.slice(
                  0,
                  -1
                ) +
                line;
            } else {
              result +=
                ` ${line}`;
            }
          }
        );

        return result;
      })
      .join('\n\n')
      .trim();
  }

  function normalizeWhitespace(text) {
    return String(text || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map(line =>
        line
          .replace(/[ \t]+/g, ' ')
          .trimEnd()
      )
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function updateResultStats() {
    const text =
      resultTextarea.value;

    const charCount =
      text.length;

    const wordCount =
      countWords(text);

    const lineCount =
      text
        ? text.split(/\r?\n/)
            .length
        : 0;

    resultStats.textContent =
      `${charCount.toLocaleString()} characters · ${wordCount.toLocaleString()} words · ${lineCount.toLocaleString()} lines`;
  }

  function downloadResult(format) {
    const text =
      resultTextarea.value;

    if (!text) {
      toast(
        'There is no OCR text to download.',
        'warning'
      );

      return;
    }

    const name =
      safeName(sourceName);

    if (format === 'md') {
      const body = [
        `# OCR — ${name}`,
        '',
        text,
        '',
        `> Extracted ${new Date().toLocaleString()}`
      ].join('\n');

      downloadBlob(
        new Blob(
          [body],
          {
            type:
              'text/markdown;charset=utf-8'
          }
        ),
        `${name}-ocr.md`
      );

      return;
    }

    downloadBlob(
      new Blob(
        [text],
        {
          type:
            'text/plain;charset=utf-8'
        }
      ),
      `${name}-ocr.txt`
    );
  }

  function downloadBlob(
    blob,
    filename
  ) {
    const url =
      URL.createObjectURL(
        blob
      );

    const anchor =
      document.createElement('a');

    anchor.href =
      url;

    anchor.download =
      filename;

    triggerDownloadAnchor(anchor);

    setTimeout(
      () =>
        URL.revokeObjectURL(
          url
        ),
      1200
    );
  }

  // ============================================================
  // EVENT HANDLERS
  // ============================================================

  dropZone.addEventListener(
    'click',
    () =>
      fileInput.click()
  );

  fileInput.addEventListener(
    'change',
    async event => {
      const file =
        event.target.files?.[0];

      fileInput.value = '';

      if (!file) return;

      try {
        await loadFile(file);
      } catch (error) {
        console.error(
          'Image load error:',
          error
        );

        setStatus(
          `❌ Could not load image: ${error.message}`,
          'error'
        );
      }
    }
  );

  dropZone.addEventListener(
    'dragover',
    event => {
      event.preventDefault();

      dropZone.style.borderColor =
        'var(--gdi-success)';

      dropZone.style.background =
        'var(--gdi-success-light)';
    }
  );

  dropZone.addEventListener(
    'dragleave',
    event => {
      event.preventDefault();

      dropZone.style.borderColor =
        'var(--gdi-primary)';

      dropZone.style.background =
        'var(--gdi-primary-light)';
    }
  );

  dropZone.addEventListener(
    'drop',
    async event => {
      event.preventDefault();

      dropZone.style.borderColor =
        'var(--gdi-primary)';

      dropZone.style.background =
        'var(--gdi-primary-light)';

      const file =
        event.dataTransfer?.files?.[0];

      if (!file) return;

      try {
        await loadFile(file);
      } catch (error) {
        setStatus(
          `❌ Could not load image: ${error.message}`,
          'error'
        );
      }
    }
  );

  // Paste on the workspace, but do not hijack normal paste while editing
  // the OCR result textarea or any text/number input.
  workspace.addEventListener(
    'paste',
    async event => {
      const target =
        event.target;

      if (
        target instanceof HTMLTextAreaElement ||
        (
          target instanceof HTMLInputElement &&
          ['text', 'search', 'number'].includes(
            target.type
          )
        )
      ) {
        return;
      }

      const items =
        Array.from(
          event.clipboardData?.items ||
          []
        );

      const imageItem =
        items.find(item =>
          item.kind === 'file' &&
          item.type.startsWith(
            'image/'
          )
        );

      if (!imageItem) {
        return;
      }

      event.preventDefault();

      const file =
        imageItem.getAsFile();

      if (!file) return;

      try {
        await loadFile(file);
      } catch (error) {
        setStatus(
          `❌ Could not load pasted image: ${error.message}`,
          'error'
        );
      }
    }
  );

  [
    preprocessSelect.select,
    rotationSelect.select,
    maxDimension.input,
    contrastRange.input,
    thresholdRange.input,
    sharpenToggle.input,
    preserveAlphaToggle.input,
    cropX.input,
    cropY.input,
    cropW.input,
    cropH.input
  ].forEach(element => {
    element.addEventListener(
      'input',
      schedulePreview
    );

    element.addEventListener(
      'change',
      schedulePreview
    );
  });

  resultTextarea.addEventListener(
    'input',
    updateResultStats
  );

  // ============================================================
  // INIT
  // ============================================================

  advancedWorkspaceModal(
    'Image OCR Extractor Pro',
    content,
    {
      width: '1120px',
      maxWidth: '96vw'
    }
  );

  requestAnimationFrame(
    () =>
      dropZone.focus()
  );

  if (
    contextInfo?.srcUrl
  ) {
    setTimeout(
      () =>
        loadContextImage(
          contextInfo.srcUrl
        ),
      120
    );
  }
}
// ==================== IMPROVED KEYWORD EXTRACTION UTILITY ====================

function extractKeywords(text, maxKeywords = 3) {
  // Normalize text: lowercase, remove special characters, collapse spaces
  const cleanText = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  // Extended stop words list for better filtering
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'how', 'to', 'in', 'on', 'at', 
    'by', 'is', 'it', 'a', 'an', 'of', 'what', 'why', 'guide',
    'best', 'top', 'new', 'your', 'my', 'are', 'you', 'this',
    'that', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
    'had', 'do', 'does', 'did', 'but', 'or', 'if', 'while',
    'not', 'no', 'can', 'will', 'just', 'about', 'above',
    'after', 'again', 'all', 'also', 'any', 'as', 'from',
    'into', 'more', 'most', 'other', 'some', 'such', 'than',
    'then', 'these', 'they', 'use', 'used', 'using', 'very',
    'way', 'we', 'when', 'which', 'who', 'make', 'made',
    'many', 'may', 'now', 'only', 'our', 'out', 'over',
    'see', 'should', 'so', 'still', 'them', 'there', 'through',
    'too', 'under', 'up', 'well', 'were', 'would'
  ]);
  
  // Split into words and filter
  const words = cleanText.split(/\s+/)
    .filter(w => w.length > 2 && !stopWords.has(w));
  
  // Frequency analysis for better keyword selection
  const wordFrequency = {};
  words.forEach(word => {
    wordFrequency[word] = (wordFrequency[word] || 0) + 1;
  });
  
  // Score words based on frequency and position
  const scoredWords = words.map((word, index) => ({
    word,
    frequency: wordFrequency[word],
    position: index,
    score: (wordFrequency[word] * 2) + (1 / (index + 1)) // Frequency weighted + position bonus
  }));
  
  // Remove duplicates and sort by score
  const uniqueWords = [];
  const seen = new Set();
  scoredWords.forEach(item => {
    if (!seen.has(item.word)) {
      seen.add(item.word);
      uniqueWords.push(item);
    }
  });
  
  uniqueWords.sort((a, b) => b.score - a.score);
  
  // Return top keywords
  return uniqueWords.slice(0, maxKeywords).map(item => item.word);
}

function getBestKeyword(text) {
  const keywords = extractKeywords(text, 3);
  
  // Prefer longer, more specific words
  const specificKeywords = keywords.filter(w => w.length > 4);
  
  if (specificKeywords.length > 0) {
    return specificKeywords[0];
  }
  
  // Fallback to the highest scored keyword
  return keywords[0] || 'abstract';
}

// ==================== TOOL: AUTO FEATURED IMAGE GENERATOR ====================
function toolAutoFeaturedImage() {
  // ============================================================
  // AUTO FEATURED IMAGE PRO
  // Generates editable Open Graph / social featured images using
  // Pexels or Pixabay, with custom upload fallback.
  // ============================================================

  const BASE_W = 1200;
  const BASE_H = 630;

  const safeText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

  const pageTitle =
    safeText(document.querySelector('h1')?.textContent) ||
    safeText(document.title.split(/[-|]/)[0]) ||
    'Awesome Article Title';

  const domain = window.location.hostname.replace(/^www\./, '') || 'Your Brand';
  const initialKeyword =
    (typeof getBestKeyword === 'function' && getBestKeyword(pageTitle)) ||
    'technology';

  const platformSizes = {
    blog:     { w: 625, h: 445, label: 'Blog image · 625×445' },
    og:       { w: 1200, h: 630, label: 'Open Graph · 1200×630' },
    x:        { w: 1200, h: 675, label: 'X / Twitter · 1200×675' },
    linkedin: { w: 1200, h: 627, label: 'LinkedIn · 1200×627' },
    youtube:  { w: 1280, h: 720, label: 'YouTube · 1280×720' }
  };

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '86vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '🎨 Auto Featured Image Pro',
    'Build polished social/OG images from stock media or your own image, with live text fitting and export controls.',
    'var(--gdi-primary-gradient)'
  ));

  // ============================================================
  // STATE
  // ============================================================

  let currentBgImage = null;
  let currentBgMeta = null;
  let stockCandidates = [];
  let activeRequestController = null;
  let requestSerial = 0;
  let hasGenerated = false;

  // ============================================================
  // LAYOUT
  // ============================================================

  const workspace = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '18px',
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '18px'
    },
    attrs: { className: 'gdi-scrollbar adv-flex-layout' }
  });

  const controls = GDI.createElement('div', {
    styles: {
      flex: '1 1 340px',
      minWidth: '300px',
      maxWidth: '430px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      alignSelf: 'flex-start'
    }
  });

  const previewCol = GDI.createElement('div', {
    styles: {
      flex: '2 1 560px',
      minWidth: '340px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      minHeight: '0'
    }
  });

  // ============================================================
  // CONTROL HELPERS
  // ============================================================

  const card = (title) => {
    const wrap = GDI.createElement('div', {
      attrs:{className:'adv-section-card'},
      styles: {
        background: 'var(--gdi-surface)',
        border: '1px solid var(--gdi-border)',
        borderRadius: window.DESIGN_TOKENS?.radii?.lg || '12px',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        boxShadow: '0 1px 3px rgba(0,0,0,.035)'
      }
    });

    wrap.appendChild(GDI.createElement('div', {
      styles: {
        fontSize: '12px',
        fontWeight: '900',
        color: 'var(--gdi-text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      },
      text: title
    }));

    return wrap;
  };

  const makeRange = ({ label, min, max, value, step = 1, suffix = '' }) => {
    const wrap = GDI.createElement('div', {
      styles: {
        background: 'var(--gdi-surface-secondary)',
        borderRadius: '8px',
        padding: '10px'
      }
    });

    const head = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        marginBottom: '7px',
        fontSize: '10px',
        fontWeight: '800',
        color: 'var(--gdi-text-secondary)'
      }
    });

    const labelEl = GDI.createElement('span', { text: label });
    const valueEl = GDI.createElement('span', {
      styles: { color: 'var(--gdi-primary)' },
      text: `${value}${suffix}`
    });

    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    input.style.cssText = 'width:100%;cursor:pointer;accent-color:var(--gdi-primary);';

    input.addEventListener('input', () => {
      valueEl.textContent = `${input.value}${suffix}`;
    });

    head.append(labelEl, valueEl);
    wrap.append(head, input);

    return { wrap, input, valueEl };
  };

  const styleField = (field) => {
    field.wrapper.style.marginBottom = '0';
    const label = field.wrapper.querySelector('label');
    if (label) label.style.fontSize = '10px';
    if (field.input) {
      field.input.style.padding = '8px 10px';
      field.input.style.fontSize = '11px';
    }
    if (field.select) {
      field.select.style.padding = '8px 10px';
      field.select.style.fontSize = '11px';
    }
    if (field.textarea) {
      field.textarea.style.padding = '8px 10px';
      field.textarea.style.fontSize = '12px';
    }
  };

  // ============================================================
  // CONTENT CARD
  // ============================================================

  const contentCard = card('📝 Content');

  const { wrapper: titleWrap, textarea: titleInput } = GDI.createTextarea({
    label: 'Article Title',
    id: 'afi-title',
    defaultValue: pageTitle,
    rows: 3,
    placeholder: 'Enter the featured-image headline'
  });

  const { wrapper: brandWrap, input: brandInput } = GDI.createInputField({
    label: 'Brand / Author',
    id: 'afi-brand',
    defaultValue: domain,
    placeholder: 'Brand name'
  });

  const { wrapper: badgeWrap, input: badgeInput } = GDI.createInputField({
    label: 'Category Badge',
    id: 'afi-badge',
    defaultValue: 'FEATURED',
    placeholder: 'FEATURED'
  });

  [titleWrap, brandWrap, badgeWrap].forEach(w => w.style.marginBottom = '0');
  styleField({ wrapper: titleWrap, textarea: titleInput });
  styleField({ wrapper: brandWrap, input: brandInput });
  styleField({ wrapper: badgeWrap, input: badgeInput });

  const contentMetaRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  });
  brandWrap.style.flex = '1 1 180px';
  badgeWrap.style.flex = '1 1 120px';
  contentMetaRow.append(brandWrap, badgeWrap);

  const titleCount = GDI.createElement('div', {
    styles: {
      textAlign: 'right',
      fontSize: '10px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)',
      marginTop: '-4px'
    },
    text: `${titleInput.value.length} chars`
  });

  titleWrap.appendChild(titleCount);
  contentCard.append(titleWrap, contentMetaRow);

  // ============================================================
  // ARTICLE IMPORT
  // ============================================================

  const importCard = card('📥 Import / Custom Background');

  const importRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  });

  const articleFileInput = document.createElement('input');
  articleFileInput.type = 'file';
  articleFileInput.accept = '.txt,.md,.markdown,.html,.htm,text/plain,text/markdown,text/html';
  articleFileInput.style.display = 'none';

  const customImageInput = document.createElement('input');
  customImageInput.type = 'file';
  customImageInput.accept = 'image/*';
  customImageInput.style.display = 'none';

  const importArticleBtn = GDI.createButton('📄 Import Article', () => articleFileInput.click(), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const uploadImageBtn = GDI.createButton('🖼️ Upload Background', () => customImageInput.click(), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const clearBgBtn = GDI.createButton('✕ Clear BG', () => {
    currentBgImage = null;
    currentBgMeta = null;
    stockCandidates = [];
    renderCandidateStrip();
    drawCanvas();
    setStatus('🟠', 'Using gradient background', 'var(--gdi-warning)');
  }, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  importRow.append(importArticleBtn, uploadImageBtn, clearBgBtn);
  importCard.append(importRow, articleFileInput, customImageInput);

  // ============================================================
  // BACKGROUND SEARCH CARD
  // ============================================================

  const backgroundCard = card('🔎 Stock Background');

  const { wrapper: kwWrap, input: kwInput } = GDI.createInputField({
    label: 'Search Keyword',
    id: 'afi-kw',
    defaultValue: initialKeyword,
    placeholder: 'technology'
  });
  styleField({ wrapper: kwWrap, input: kwInput });

  const searchGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '8px'
    }
  });

  const sourceSelect = GDI.createSelect({
    label: 'Source',
    options: [
      { value: 'pexels', label: 'Pexels' },
      { value: 'pixabay', label: 'Pixabay' }
    ],
    defaultValue: 'pexels'
  });

  const typeSelect = GDI.createSelect({
    label: 'Media Type',
    options: [
      { value: 'photo', label: '📷 Photo' },
      { value: 'illustration', label: '🎨 Illustration' },
      { value: 'vector', label: '✒️ Vector' },
      { value: 'video', label: '🎥 Video Frame' }
    ],
    defaultValue: 'photo'
  });

  styleField(sourceSelect);
  styleField(typeSelect);
  searchGrid.append(sourceSelect.wrapper, typeSelect.wrapper);

  const searchActions = GDI.createElement('div', {
    styles: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  });

  const optimizeBtn = GDI.createButton('🪄 AI Keyword', () => optimizeKeyword(), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const searchBtn = GDI.createButton('🔎 Search Backgrounds', () => fetchStockCandidates(), {
    variant: 'primary',
    size: 'sm',
    fullWidth: false
  });

  searchActions.append(optimizeBtn, searchBtn);
  backgroundCard.append(kwWrap, searchGrid, searchActions);

  // ============================================================
  // DESIGN CARD
  // ============================================================

  const designCard = card('🎛️ Design');

  const designGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '8px'
    }
  });

  const themeSelect = GDI.createSelect({
    label: 'Overlay',
    options: [
      { value: 'dark-left', label: 'Dark Left' },
      { value: 'dark-bottom', label: 'Dark Bottom' },
      { value: 'brand', label: 'Brand Gradient' },
      { value: 'glass', label: 'Glass Card' },
      { value: 'minimal', label: 'Minimal' }
    ],
    defaultValue: 'dark-left'
  });

  const alignSelect = GDI.createSelect({
    label: 'Text Align',
    options: [
      { value: 'left', label: 'Left' },
      { value: 'center', label: 'Center' }
    ],
    defaultValue: 'left'
  });

  const focalSelect = GDI.createSelect({
    label: 'Image Focus',
    options: [
      { value: 'center', label: 'Center' },
      { value: 'top', label: 'Top' },
      { value: 'bottom', label: 'Bottom' },
      { value: 'left', label: 'Left' },
      { value: 'right', label: 'Right' }
    ],
    defaultValue: 'center'
  });

  const sizeSelect = GDI.createSelect({
    label: 'Canvas Size',
    options: Object.entries(platformSizes).map(([value, item]) => ({
      value,
      label: item.label
    })),
    defaultValue: 'og'
  });

  [themeSelect, alignSelect, focalSelect, sizeSelect].forEach(sel => {
    styleField(sel);
    designGrid.appendChild(sel.wrapper);
  });

  const accentField = GDI.createInputField({
    label: 'Accent',
    type: 'color',
    defaultValue: '#3B82F6'
  });
  styleField(accentField);
  accentField.input.style.height = '34px';
  accentField.input.style.padding = '3px';

  const textColorField = GDI.createInputField({
    label: 'Text',
    type: 'color',
    defaultValue: '#FFFFFF'
  });
  styleField(textColorField);
  textColorField.input.style.height = '34px';
  textColorField.input.style.padding = '3px';

  const colorRow = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }
  });
  colorRow.append(accentField.wrapper, textColorField.wrapper);

  const overlayRange = makeRange({
    label: 'Overlay Strength',
    min: 0,
    max: 100,
    value: 72,
    suffix: '%'
  });

  const textSizeRange = makeRange({
    label: 'Headline Scale',
    min: 70,
    max: 125,
    value: 100,
    suffix: '%'
  });

  designCard.append(designGrid, colorRow, overlayRange.wrap, textSizeRange.wrap);

  // ============================================================
  // EXPORT CARD
  // ============================================================

  const exportCard = card('💾 Export');

  const exportGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '8px'
    }
  });

  const formatSelect = GDI.createSelect({
    label: 'Format',
    options: [
      { value: 'image/webp', label: 'WebP' },
      { value: 'image/jpeg', label: 'JPEG' },
      { value: 'image/png', label: 'PNG' }
    ],
    defaultValue: 'image/webp'
  });

  const resolutionSelect = GDI.createSelect({
    label: 'Resolution',
    options: [
      { value: '1', label: '1× Standard' },
      { value: '2', label: '2× Retina' },
      { value: '3', label: '3× Ultra' }
    ],
    defaultValue: '2'
  });

  styleField(formatSelect);
  styleField(resolutionSelect);
  exportGrid.append(formatSelect.wrapper, resolutionSelect.wrapper);

  const qualityRange = makeRange({
    label: 'JPEG / WebP Quality',
    min: 50,
    max: 100,
    value: 90,
    suffix: '%'
  });

  const downloadBtn = GDI.createButton('⬇️ Download Featured Image', () => downloadImage(), {
    variant: 'success',
    fullWidth: true
  });
  downloadBtn.disabled = false;

  exportCard.append(exportGrid, qualityRange.wrap, downloadBtn);

  controls.append(importCard, contentCard, backgroundCard, designCard, exportCard);

  // ============================================================
  // PREVIEW AREA
  // ============================================================

  const previewCard = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '430px',
      background: 'var(--gdi-surface-secondary)',
      border: '1px solid var(--gdi-border)',
      borderRadius: window.DESIGN_TOKENS?.radii?.xl || '16px',
      padding: '14px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      overflow: 'hidden'
    }
  });

  const previewHeader = GDI.createElement('div', {
    styles: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '10px',
      flexWrap: 'wrap'
    }
  });

  const previewTitle = GDI.createElement('div', {
    styles: {
      fontSize: '12px',
      fontWeight: '900',
      color: 'var(--gdi-text-primary)'
    },
    text: '🖼️ Live Preview'
  });

  const statusText = GDI.createElement('div', {
    styles: {
      fontSize: '10px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)',
      display: 'flex',
      gap: '5px',
      alignItems: 'center'
    },
    text: '⚪ Ready'
  });

  previewHeader.append(previewTitle, statusText);

  const canvasWrap = GDI.createElement('div', {
    styles: {
      width: '100%',
      minHeight: '320px',
      flex: '1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'auto',
      borderRadius: '10px',
      background: 'var(--gdi-surface-tertiary)',
      border: '1px solid var(--gdi-border)',
      padding: '10px'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  const canvas = document.createElement('canvas');
  canvas.width = BASE_W;
  canvas.height = BASE_H;
  canvas.style.cssText = 'display:block;width:100%;height:auto;max-width:900px;border-radius:8px;box-shadow:0 12px 28px rgba(0,0,0,.14);background:#0F172A;';
  canvasWrap.appendChild(canvas);

  const candidatesCard = GDI.createElement('div', {
    styles: {
      background: 'var(--gdi-surface)',
      border: '1px solid var(--gdi-border)',
      borderRadius: '12px',
      padding: '10px',
      display: 'none'
    }
  });

  const candidateHead = GDI.createElement('div', {
    styles: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '8px',
      alignItems: 'center',
      marginBottom: '8px'
    }
  });

  candidateHead.append(
    GDI.createElement('div', {
      styles: {
        fontSize: '10px',
        fontWeight: '900',
        color: 'var(--gdi-text-primary)'
      },
      text: 'Choose a background'
    }),
    GDI.createElement('div', {
      styles: {
        fontSize: '9px',
        color: 'var(--gdi-text-muted)'
      },
      text: 'Click any result to apply'
    })
  );

  const candidateStrip = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '8px',
      overflowX: 'auto',
      paddingBottom: '4px'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  candidatesCard.append(candidateHead, candidateStrip);

  previewCard.append(previewHeader, canvasWrap);
  previewCol.append(previewCard, candidatesCard);

  workspace.append(controls, previewCol);
  content.appendChild(workspace);

  // ============================================================
  // STATUS
  // ============================================================

  function setStatus(icon, text, color = 'var(--gdi-text-muted)') {
    statusText.textContent = `${icon} ${text}`;
    statusText.style.color = color;
  }

  // ============================================================
  // ARTICLE TITLE EXTRACTION
  // ============================================================

  function extractTitleFromArticle(rawText, fileName = '') {
    const text = String(rawText || '');
    const lowerName = fileName.toLowerCase();

    // HTML: use DOMParser instead of regex so nested tags/entities work.
    if (lowerName.endsWith('.html') || lowerName.endsWith('.htm') || /<html|<body|<h1/i.test(text)) {
      try {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        const h1 = safeText(doc.querySelector('h1')?.textContent);
        if (h1) return h1;

        const htmlTitle = safeText(doc.querySelector('title')?.textContent);
        if (htmlTitle) return htmlTitle;
      } catch (e) {}
    }

    // Markdown H1.
    const mdH1 = text.match(/^\s*#\s+(.+?)\s*$/m);
    if (mdH1?.[1]) return safeText(mdH1[1].replace(/\s+#+\s*$/, ''));

    // Common front matter title.
    const frontMatter = text.match(/^\s*title\s*:\s*["']?(.+?)["']?\s*$/mi);
    if (frontMatter?.[1]) return safeText(frontMatter[1]);

    // First useful line.
    const firstUseful = text
      .split(/\r?\n/)
      .map(line => safeText(line.replace(/^#+\s*/, '')))
      .find(line => line.length >= 5 && line.length <= 180);

    return firstUseful || '';
  }

  articleFileInput.addEventListener('change', () => {
    const file = articleFileInput.files?.[0];
    articleFileInput.value = '';
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const extracted = extractTitleFromArticle(reader.result, file.name);

      if (!extracted) {
        toast('Could not detect an article title.', 'warning');
        return;
      }

      titleInput.value = extracted;
      titleCount.textContent = `${titleInput.value.length} chars`;

      if (typeof getBestKeyword === 'function') {
        const guessed = getBestKeyword(extracted);
        if (guessed) kwInput.value = guessed;
      }

      drawCanvas();
      toast('Article title imported.', 'success');
    };

    reader.onerror = () => toast('Could not read that article file.', 'error');
    reader.readAsText(file);
  });

  // ============================================================
  // CUSTOM IMAGE UPLOAD
  // ============================================================

  customImageInput.addEventListener('change', () => {
    const file = customImageInput.files?.[0];
    customImageInput.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast('Please choose a valid image file.', 'warning');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        currentBgImage = img;
        currentBgMeta = {
          source: 'upload',
          author: '',
          fullUrl: reader.result,
          thumbUrl: reader.result,
          id: `upload-${Date.now()}`
        };
        stockCandidates = [];
        renderCandidateStrip();
        drawCanvas();
        setStatus('🟢', `Custom background · ${img.naturalWidth || img.width}×${img.naturalHeight || img.height}`, 'var(--gdi-success)');
      };

      img.onerror = () => toast('Could not decode that image.', 'error');
      img.src = reader.result;
    };

    reader.onerror = () => toast('Could not read that image.', 'error');
    reader.readAsDataURL(file);
  });

  // ============================================================
  // GEMINI KEYWORD OPTIMIZATION
  // ============================================================

  function sanitizeKeywordResponse(value) {
    let text = safeText(value)
      .replace(/^```(?:text)?/i, '')
      .replace(/```$/i, '')
      .replace(/^["'`]+|["'`]+$/g, '')
      .trim();

    // Keep up to four short search terms; stock search works better with
    // a phrase than forcing everything into one alphabetic word.
    text = text
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return text.split(' ').slice(0, 4).join(' ');
  }

  function optimizeKeyword() {
    const title = safeText(titleInput.value);

    if (!title) {
      toast('Enter an article title first.', 'warning');
      return;
    }

    optimizeBtn.disabled = true;
    optimizeBtn.textContent = '⏳ Optimizing...';

    const prompt = [
      'You are selecting a stock-image search query for a featured image.',
      'Return ONLY a concise 1-to-4 word English search phrase.',
      'Prefer concrete visual concepts that stock-photo sites are likely to contain.',
      'Do not use quotes, punctuation, explanations, or markdown.',
      `Article title: ${title}`
    ].join('\n');

    chrome.runtime.sendMessage(
      { action: 'askGemini', prompt, maxTokens: 40 },
      (response) => {
        optimizeBtn.disabled = false;
        optimizeBtn.textContent = '🪄 AI Keyword';

        if (chrome.runtime.lastError || !response?.success) {
          toast(
            response?.error ||
            chrome.runtime.lastError?.message ||
            'Failed to optimize the keyword.',
            'error'
          );
          return;
        }

        const keyword = sanitizeKeywordResponse(response.text);

        if (!keyword) {
          toast('AI did not return a usable stock keyword.', 'warning');
          return;
        }

        kwInput.value = keyword;
        toast(`Keyword: ${keyword}`, 'success');
        fetchStockCandidates();
      }
    );
  }

  // ============================================================
  // STOCK SEARCH
  // ============================================================

  function getApiKey(source, settings) {
    const profiles = Array.isArray(settings?.customApis) ? settings.customApis : [];

    const profile = profiles.find(api => {
      const name = String(api?.name || '').toLowerCase();
      return name === source || name.includes(source);
    });

    return String(profile?.key || '').trim();
  }

  function chooseBestImageFile(videoFiles = {}) {
    const files = Object.values(videoFiles)
      .filter(Boolean)
      .filter(file => file.link)
      .sort((a, b) => {
        const aSize = (a.width || 0) * (a.height || 0);
        const bSize = (b.width || 0) * (b.height || 0);
        return bSize - aSize;
      });

    return files[0]?.link || '';
  }

  async function searchPexels(keyword, type, apiKey, signal) {
    if (type === 'video') {
      const res = await fetch(
        `https://api.pexels.com/videos/search?query=${encodeURIComponent(keyword)}&per_page=12&orientation=landscape`,
        {
          headers: { Authorization: apiKey },
          signal
        }
      );

      if (!res.ok) {
        throw new Error(`Pexels API ${res.status}`);
      }

      const json = await res.json();

      return (json.videos || []).map(video => ({
        id: `pexels-video-${video.id}`,
        thumbUrl: video.image || '',
        fullUrl: video.image || '',
        author: safeText(video.user?.name),
        source: 'pexels',
        type: 'video',
        sourcePage: video.url || ''
      })).filter(item => item.fullUrl);
    }

    // Pexels photo search does not have Pixabay-style illustration/vector
    // filters. For those selections, the media type is added to the query.
    const effectiveQuery =
      type === 'illustration' || type === 'vector'
        ? `${keyword} ${type}`
        : keyword;

    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(effectiveQuery)}&per_page=12&orientation=landscape`,
      {
        headers: { Authorization: apiKey },
        signal
      }
    );

    if (!res.ok) {
      throw new Error(`Pexels API ${res.status}`);
    }

    const json = await res.json();

    return (json.photos || []).map(photo => ({
      id: `pexels-photo-${photo.id}`,
      thumbUrl: photo.src?.medium || photo.src?.small || '',
      fullUrl: photo.src?.large2x || photo.src?.original || photo.src?.large || '',
      author: safeText(photo.photographer),
      source: 'pexels',
      type: 'photo',
      sourcePage: photo.url || ''
    })).filter(item => item.fullUrl);
  }

  async function searchPixabay(keyword, type, apiKey, signal) {
    if (type === 'video') {
      const res = await fetch(
        `https://pixabay.com/api/videos/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(keyword)}&per_page=12&safesearch=true`,
        { signal }
      );

      if (!res.ok) {
        throw new Error(`Pixabay API ${res.status}`);
      }

      const json = await res.json();

      return (json.hits || []).map(video => {
        const preview =
          video.picture_id
            ? `https://i.vimeocdn.com/video/${video.picture_id}_640x360.jpg`
            : '';

        return {
          id: `pixabay-video-${video.id}`,
          thumbUrl: preview,
          fullUrl: preview,
          author: safeText(video.user),
          source: 'pixabay',
          type: 'video',
          sourcePage: video.pageURL || ''
        };
      }).filter(item => item.fullUrl);
    }

    const imageType = ['photo', 'illustration', 'vector'].includes(type)
      ? type
      : 'photo';

    const res = await fetch(
      `https://pixabay.com/api/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(keyword)}&image_type=${encodeURIComponent(imageType)}&orientation=horizontal&per_page=12&safesearch=true`,
      { signal }
    );

    if (!res.ok) {
      throw new Error(`Pixabay API ${res.status}`);
    }

    const json = await res.json();

    return (json.hits || []).map(image => ({
      id: `pixabay-${image.id}`,
      thumbUrl: image.webformatURL || image.previewURL || '',
      fullUrl: image.largeImageURL || image.webformatURL || '',
      author: safeText(image.user),
      source: 'pixabay',
      type: image.type || imageType,
      sourcePage: image.pageURL || ''
    })).filter(item => item.fullUrl);
  }

  function fetchStockCandidates() {
    const keyword = safeText(kwInput.value);
    const source = sourceSelect.select.value;
    const type = typeSelect.select.value;

    if (!keyword) {
      toast('Enter a stock-image keyword.', 'warning');
      return;
    }

    if (activeRequestController) {
      activeRequestController.abort();
    }

    activeRequestController = new AbortController();
    const requestId = ++requestSerial;

    searchBtn.disabled = true;
    optimizeBtn.disabled = true;
    searchBtn.textContent = '⏳ Searching...';
    setStatus('🟡', `Searching ${source} for “${keyword}”...`, 'var(--gdi-warning)');

    chrome.storage.sync.get({ customApis: [] }, async (settings) => {
      const apiKey = getApiKey(source, settings);

      if (!apiKey) {
        if (requestId !== requestSerial) return;
        finishSearchButtons();
        setStatus(
          '🔴',
          `No ${source.charAt(0).toUpperCase() + source.slice(1)} API key found`,
          'var(--gdi-error)'
        );
        toast(`Add your ${source} API key in Settings → API Integrations.`, 'warning');
        return;
      }

      try {
        const candidates =
          source === 'pexels'
            ? await searchPexels(keyword, type, apiKey, activeRequestController.signal)
            : await searchPixabay(keyword, type, apiKey, activeRequestController.signal);

        if (requestId !== requestSerial) return;

        stockCandidates = candidates;

        if (!stockCandidates.length) {
          currentBgImage = null;
          currentBgMeta = null;
          renderCandidateStrip();
          drawCanvas();
          setStatus('🟠', 'No stock results · using gradient fallback', 'var(--gdi-warning)');
          toast('No matching stock media found. Try a broader keyword.', 'warning');
          return;
        }

        renderCandidateStrip();

        // Apply the first result so the preview is immediately useful.
        await applyCandidate(stockCandidates[0], requestId);

        if (requestId !== requestSerial) return;

        setStatus(
          '🟢',
          `${stockCandidates.length} backgrounds found`,
          'var(--gdi-success)'
        );
      } catch (error) {
        if (error?.name === 'AbortError') return;
        if (requestId !== requestSerial) return;

        console.error('Featured image stock search error:', error);
        currentBgImage = null;
        currentBgMeta = null;
        stockCandidates = [];
        renderCandidateStrip();
        drawCanvas();

        setStatus(
          '🟠',
          `Stock search failed · gradient fallback`,
          'var(--gdi-warning)'
        );
        toast(`Background search failed: ${error.message}`, 'error');
      } finally {
        if (requestId === requestSerial) {
          finishSearchButtons();
        }
      }
    });
  }

  function finishSearchButtons() {
    searchBtn.disabled = false;
    optimizeBtn.disabled = false;
    searchBtn.textContent = '🔎 Search Backgrounds';
    optimizeBtn.textContent = '🪄 AI Keyword';
  }

  function loadImage(url, signal) {
    return new Promise((resolve, reject) => {
      if (!url) {
        reject(new Error('Image URL is empty'));
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';

      let settled = false;

      const cleanup = () => {
        img.onload = null;
        img.onerror = null;
        if (signal) signal.removeEventListener('abort', abortHandler);
      };

      const abortHandler = () => {
        if (settled) return;
        settled = true;
        cleanup();
        img.src = '';
        reject(new DOMException('Aborted', 'AbortError'));
      };

      img.onload = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(img);
      };

      img.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Image could not be loaded (network/CORS).'));
      };

      if (signal) {
        if (signal.aborted) {
          abortHandler();
          return;
        }
        signal.addEventListener('abort', abortHandler, { once: true });
      }

      img.src = url;
    });
  }

  async function applyCandidate(candidate, requestId = requestSerial) {
    if (!candidate) return;

    setStatus('🟡', 'Loading selected background...', 'var(--gdi-warning)');

    try {
      const img = await loadImage(
        candidate.fullUrl,
        activeRequestController?.signal
      );

      if (requestId !== requestSerial) return;

      currentBgImage = img;
      currentBgMeta = candidate;
      hasGenerated = true;

      drawCanvas();
      highlightSelectedCandidate();

      setStatus(
        '🟢',
        candidate.author
          ? `Background by ${candidate.author} · ${candidate.source}`
          : `Background loaded · ${candidate.source}`,
        'var(--gdi-success)'
      );
    } catch (error) {
      if (error?.name === 'AbortError') return;
      console.error('Featured image candidate load error:', error);
      toast(error.message, 'error');
    }
  }

  // ============================================================
  // CANDIDATE GALLERY
  // ============================================================

  function renderCandidateStrip() {
    candidateStrip.innerHTML = '';

    if (!stockCandidates.length) {
      candidatesCard.style.display = 'none';
      return;
    }

    candidatesCard.style.display = 'block';

    stockCandidates.forEach((candidate, index) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.dataset.candidateId = candidate.id;
      item.title = candidate.author
        ? `Photo by ${candidate.author}`
        : `Result ${index + 1}`;

      item.style.cssText = [
        'position:relative',
        'flex:0 0 118px',
        'height:76px',
        'padding:0',
        'overflow:hidden',
        'border-radius:8px',
        'border:2px solid transparent',
        'background:var(--gdi-surface-secondary)',
        'cursor:pointer'
      ].join(';');

      const img = document.createElement('img');
      img.src = candidate.thumbUrl || candidate.fullUrl;
      img.alt = '';
      img.loading = 'lazy';
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';

      const sourceTag = document.createElement('span');
      sourceTag.textContent = candidate.source;
      sourceTag.style.cssText = 'position:absolute;left:4px;bottom:4px;padding:2px 4px;border-radius:4px;background:rgba(0,0,0,.68);color:#fff;font:700 8px system-ui,sans-serif;text-transform:uppercase;';

      item.append(img, sourceTag);

      item.addEventListener('click', () => {
        applyCandidate(candidate);
      });

      candidateStrip.appendChild(item);
    });

    highlightSelectedCandidate();
  }

  function highlightSelectedCandidate() {
    candidateStrip.querySelectorAll('button[data-candidate-id]').forEach(btn => {
      const selected = currentBgMeta && btn.dataset.candidateId === currentBgMeta.id;
      btn.style.borderColor = selected ? 'var(--gdi-primary)' : 'transparent';
      btn.style.boxShadow = selected ? '0 0 0 2px var(--gdi-primary-light)' : 'none';
    });
  }

  // ============================================================
  // CANVAS DRAWING
  // ============================================================

  function getCanvasConfig() {
    const size = platformSizes[sizeSelect.select.value] || platformSizes.og;
    const exportScale = Math.max(1, Math.min(3, parseInt(resolutionSelect.select.value, 10) || 1));

    return {
      baseW: size.w,
      baseH: size.h,
      exportScale
    };
  }

  function getCoverRect(img, canvasW, canvasH, focal) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    if (!iw || !ih) {
      return { x: 0, y: 0, w: canvasW, h: canvasH };
    }

    const scale = Math.max(canvasW / iw, canvasH / ih);
    const w = iw * scale;
    const h = ih * scale;

    let x = (canvasW - w) / 2;
    let y = (canvasH - h) / 2;

    if (focal === 'top') y = 0;
    if (focal === 'bottom') y = canvasH - h;
    if (focal === 'left') x = 0;
    if (focal === 'right') x = canvasW - w;

    return { x, y, w, h };
  }

  function roundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);

    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function splitTextIntoLines(ctx, text, maxWidth, maxLines = 4) {
    const words = safeText(text).split(' ').filter(Boolean);
    const lines = [];
    let line = '';

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = line ? `${line} ${word}` : word;

      if (ctx.measureText(test).width <= maxWidth) {
        line = test;
        continue;
      }

      if (line) {
        lines.push(line);
        line = word;
      } else {
        // Very long unbroken word: trim it to the available width.
        let clipped = word;
        while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) {
          clipped = clipped.slice(0, -1);
        }
        lines.push(`${clipped}…`);
        line = '';
      }

      if (lines.length >= maxLines) break;
    }

    if (line && lines.length < maxLines) lines.push(line);

    const consumed = lines.join(' ').replace(/…$/, '').split(/\s+/).filter(Boolean).length;

    if (consumed < words.length && lines.length) {
      let last = lines[lines.length - 1].replace(/…$/, '').trim();

      while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
        last = last.slice(0, -1).trim();
      }

      lines[lines.length - 1] = `${last}…`;
    }

    return lines;
  }

  function fitHeadline(ctx, text, maxWidth, maxHeight, desiredSize, minSize = 38) {
    const maxLines = 4;
    let fontSize = desiredSize;

    while (fontSize >= minSize) {
      ctx.font = `900 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      const lineHeight = fontSize * 1.05;
      const lines = splitTextIntoLines(ctx, text, maxWidth, maxLines);

      if (lines.length * lineHeight <= maxHeight) {
        return { fontSize, lineHeight, lines };
      }

      fontSize -= 2;
    }

    ctx.font = `900 ${minSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;

    return {
      fontSize: minSize,
      lineHeight: minSize * 1.05,
      lines: splitTextIntoLines(ctx, text, maxWidth, maxLines)
    };
  }

  function drawFallbackBackground(ctx, w, h, accent) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(0.62, '#172554');
    grad.addColorStop(1, accent || '#2563EB');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#FFFFFF';

    const dot = Math.max(3, Math.round(w / 300));
    const gap = Math.max(34, Math.round(w / 28));

    for (let x = gap; x < w; x += gap) {
      for (let y = gap; y < h; y += gap) {
        ctx.beginPath();
        ctx.arc(x, y, dot, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawOverlay(ctx, w, h, theme, strength, accent) {
    const alpha = Math.max(0, Math.min(1, strength));

    ctx.save();

    if (theme === 'dark-left') {
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, `rgba(2,6,23,${Math.min(0.98, alpha + 0.18)})`);
      grad.addColorStop(0.58, `rgba(2,6,23,${alpha * 0.70})`);
      grad.addColorStop(1, `rgba(2,6,23,${alpha * 0.10})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (theme === 'dark-bottom') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, `rgba(2,6,23,${alpha * 0.10})`);
      grad.addColorStop(0.40, `rgba(2,6,23,${alpha * 0.40})`);
      grad.addColorStop(1, `rgba(2,6,23,${Math.min(0.98, alpha + 0.20)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (theme === 'brand') {
      const rgb = hexToRgb(accent);
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},${Math.min(0.95, alpha)})`);
      grad.addColorStop(0.55, `rgba(15,23,42,${alpha * 0.70})`);
      grad.addColorStop(1, `rgba(2,6,23,${Math.min(0.95, alpha + 0.1)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (theme === 'minimal') {
      ctx.fillStyle = `rgba(2,6,23,${Math.min(0.75, alpha * 0.55)})`;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.restore();
  }

  function hexToRgb(hex) {
    const cleanHex = String(hex || '#3B82F6').replace('#', '');
    const normalized = cleanHex.length === 3
      ? cleanHex.split('').map(ch => ch + ch).join('')
      : cleanHex.padEnd(6, '0').slice(0, 6);

    const num = parseInt(normalized, 16);

    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function drawCanvas(targetCanvas = canvas, exportScaleOverride = null) {
    const { baseW, baseH, exportScale } = getCanvasConfig();
    const scale = exportScaleOverride ?? (targetCanvas === canvas ? 1 : exportScale);

    targetCanvas.width = baseW * scale;
    targetCanvas.height = baseH * scale;

    const ctx = targetCanvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, baseW, baseH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const accent = accentField.input.value || '#3B82F6';
    const textColor = textColorField.input.value || '#FFFFFF';
    const theme = themeSelect.select.value;
    const alignment = alignSelect.select.value;
    const focal = focalSelect.select.value;
    const overlayStrength = Number(overlayRange.input.value) / 100;
    const headlineScale = Number(textSizeRange.input.value) / 100;

    // ---------- Background ----------
    if (currentBgImage) {
      const rect = getCoverRect(currentBgImage, baseW, baseH, focal);
      ctx.drawImage(currentBgImage, rect.x, rect.y, rect.w, rect.h);
    } else {
      drawFallbackBackground(ctx, baseW, baseH, accent);
    }

    drawOverlay(ctx, baseW, baseH, theme, overlayStrength, accent);

    // ---------- Glass panel ----------
    const outerPad = Math.max(54, baseW * 0.07);
    const panelX = outerPad;
    const panelY = Math.max(48, baseH * 0.09);
    const panelW = baseW - outerPad * 2;
    const panelH = baseH - panelY * 2;

    if (theme === 'glass') {
      ctx.save();
      roundedRect(ctx, panelX, panelY, panelW, panelH, 26);
      ctx.fillStyle = `rgba(2,6,23,${Math.min(0.82, 0.30 + overlayStrength * 0.5)})`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.24)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // ---------- Text layout ----------
    const innerPad = theme === 'glass' ? 38 : 0;
    const contentX = panelX + innerPad;
    const contentW = panelW - innerPad * 2;
    const topY = panelY + innerPad;

    ctx.textBaseline = 'top';
    ctx.textAlign = alignment === 'center' ? 'center' : 'left';

    const anchorX = alignment === 'center'
      ? baseW / 2
      : contentX;

    let cursorY = topY;

    // Badge
    const badge = safeText(badgeInput.value).toUpperCase().slice(0, 30);
    if (badge) {
      ctx.font = '800 18px system-ui, sans-serif';
      const badgeMetrics = ctx.measureText(badge);
      const badgeW = badgeMetrics.width + 28;
      const badgeH = 36;
      const badgeX = alignment === 'center'
        ? anchorX - badgeW / 2
        : contentX;

      ctx.save();
      roundedRect(ctx, badgeX, cursorY, badgeW, badgeH, 9);
      ctx.fillStyle = accent;
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText(badge, badgeX + badgeW / 2, cursorY + badgeH / 2 + 1);
      ctx.restore();

      cursorY += badgeH + 22;
    }

    // Headline
    const title = safeText(titleInput.value);
    const brand = safeText(brandInput.value);

    const attributionReserve = currentBgMeta?.author ? 24 : 0;
    const brandReserve = brand ? 38 : 0;
    const titleMaxHeight = Math.max(
      130,
      panelY + panelH - innerPad - cursorY - brandReserve - attributionReserve - 24
    );

    if (title) {
      const desiredSize = Math.round(
        Math.min(
          baseW / 14.2,
          baseH / 7.2
        ) * headlineScale
      );

      const fitted = fitHeadline(
        ctx,
        title,
        contentW,
        titleMaxHeight,
        Math.max(54, desiredSize),
        Math.max(34, Math.round(baseW / 35))
      );

      ctx.save();
      ctx.font = `900 ${fitted.fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textBaseline = 'top';
      ctx.textAlign = alignment === 'center' ? 'center' : 'left';
      ctx.shadowColor = 'rgba(0,0,0,.35)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;

      fitted.lines.forEach((line, index) => {
        ctx.fillText(line, anchorX, cursorY + index * fitted.lineHeight);
      });

      ctx.restore();

      cursorY += fitted.lines.length * fitted.lineHeight + 24;
    }

    // Brand
    if (brand) {
      ctx.save();
      ctx.textAlign = alignment === 'center' ? 'center' : 'left';
      ctx.textBaseline = 'top';
      ctx.font = `700 ${Math.max(18, Math.round(baseW / 50))}px system-ui, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.globalAlpha = 0.92;
      ctx.fillText(brand, anchorX, Math.min(cursorY, panelY + panelH - 42));
      ctx.restore();
    }

    // Accent line
    if (theme !== 'glass') {
      ctx.save();
      ctx.fillStyle = accent;
      const lineW = alignment === 'center'
        ? Math.min(180, contentW * 0.24)
        : Math.min(130, contentW * 0.18);
      const lineX = alignment === 'center'
        ? baseW / 2 - lineW / 2
        : contentX;
      ctx.fillRect(lineX, baseH - panelY + 2, lineW, 5);
      ctx.restore();
    }

    // Attribution
    if (currentBgMeta?.author && currentBgMeta.source !== 'upload') {
      ctx.save();
      ctx.font = `500 ${Math.max(10, Math.round(baseW / 100))}px system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,.72)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(0,0,0,.45)';
      ctx.shadowBlur = 4;
      ctx.fillText(
        `Image: ${currentBgMeta.author} · ${currentBgMeta.source}`,
        baseW - 22,
        baseH - 14
      );
      ctx.restore();
    }

    hasGenerated = true;
    updatePreviewMeta();
  }

  function updatePreviewMeta() {
    const size = platformSizes[sizeSelect.select.value] || platformSizes.og;
    previewTitle.textContent = `🖼️ Live Preview · ${size.w}×${size.h}`;
  }

  // ============================================================
  // DOWNLOAD — NON-DESTRUCTIVE EXPORT
  // ============================================================

  function slugify(value) {
    return safeText(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'featured-image';
  }

  function downloadImage() {
    if (!hasGenerated) drawCanvas();

    const format = formatSelect.select.value;
    const quality = Math.max(0.5, Math.min(1, Number(qualityRange.input.value) / 100));
    const scale = Math.max(1, Math.min(3, parseInt(resolutionSelect.select.value, 10) || 1));
    const extension =
      format === 'image/jpeg'
        ? 'jpg'
        : format === 'image/png'
          ? 'png'
          : 'webp';

    // Draw to a separate export canvas so JPEG background handling never
    // mutates the live preview.
    const exportCanvas = document.createElement('canvas');
    drawCanvas(exportCanvas, scale);

    let finalCanvas = exportCanvas;

    if (format === 'image/jpeg') {
      const jpegCanvas = document.createElement('canvas');
      jpegCanvas.width = exportCanvas.width;
      jpegCanvas.height = exportCanvas.height;

      const jpegCtx = jpegCanvas.getContext('2d');
      jpegCtx.fillStyle = '#FFFFFF';
      jpegCtx.fillRect(0, 0, jpegCanvas.width, jpegCanvas.height);
      jpegCtx.drawImage(exportCanvas, 0, 0);
      finalCanvas = jpegCanvas;
    }

    finalCanvas.toBlob((blob) => {
      if (!blob) {
        toast('Could not encode the featured image.', 'error');
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = `featured-${slugify(titleInput.value || kwInput.value)}-${Date.now()}.${extension}`;
      triggerDownloadAnchor(link);

      setTimeout(() => URL.revokeObjectURL(url), 5000);

      const size = platformSizes[sizeSelect.select.value] || platformSizes.og;
      toast(
        `Downloaded ${size.w * scale}×${size.h * scale} ${extension.toUpperCase()}.`,
        'success'
      );
    }, format, quality);
  }

  // ============================================================
  // LIVE EVENTS
  // ============================================================

  titleInput.addEventListener('input', () => {
    titleCount.textContent = `${titleInput.value.length} chars`;
    drawCanvas();
  });

  [
    brandInput,
    badgeInput,
    accentField.input,
    textColorField.input,
    overlayRange.input,
    textSizeRange.input
  ].forEach(el => {
    el.addEventListener('input', drawCanvas);
  });

  [
    themeSelect.select,
    alignSelect.select,
    focalSelect.select,
    sizeSelect.select
  ].forEach(el => {
    el.addEventListener('change', drawCanvas);
  });

  // Export settings only change encoding/resolution, not the selected
  // background and therefore never trigger another API request.
  formatSelect.select.addEventListener('change', () => {
    qualityRange.wrap.style.opacity =
      formatSelect.select.value === 'image/png'
        ? '0.55'
        : '1';
  });

  resolutionSelect.select.addEventListener('change', () => {
    const size = platformSizes[sizeSelect.select.value] || platformSizes.og;
    const scale = parseInt(resolutionSelect.select.value, 10) || 1;
    setStatus(
      '⚪',
      `Export: ${size.w * scale}×${size.h * scale}`,
      'var(--gdi-text-muted)'
    );
  });

  sourceSelect.select.addEventListener('change', () => {
    // Do not auto-fetch simply because the source changed.
    stockCandidates = [];
    renderCandidateStrip();
    setStatus('⚪', `Source changed to ${sourceSelect.select.value}`, 'var(--gdi-text-muted)');
  });

  typeSelect.select.addEventListener('change', () => {
    stockCandidates = [];
    renderCandidateStrip();
  });

  kwInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      fetchStockCandidates();
    }
  });

  // ============================================================
  // INITIAL DRAW
  // ============================================================

  drawCanvas();
  setStatus('⚪', 'Ready · search or upload a background', 'var(--gdi-text-muted)');

  advancedWorkspaceModal('Auto Featured Image Pro', content, {
    width: '1180px',
    maxWidth: '96vw'
  });
}


// ==================== TOOL: BULK INLINE ARTICLE IMAGES (H2) ====================
function toolInlineArticleImages() {
  // ============================================================
  // AUTO INLINE ARTICLE IMAGES PRO
  // Generates one reusable inline image for each H2 heading.
  // ============================================================

  const BASE_DEFAULT_W = 800;
  const BASE_DEFAULT_H = 450;

  const safeText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

  const esc = (value) => {
    const str = String(value ?? '');
    if (GDI.escapeHtml) return GDI.escapeHtml(str);
    return str.replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[ch]));
  };

  const toast = (message, type = 'info') => {
    if (GDI.showNotification) GDI.showNotification(message, type);
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const slugify = (value) => {
    return safeText(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70) || 'article-image';
  };

  const sizes = {
    wide: { w: 800, h: 450, label: 'Wide · 800×450' },
    classic: { w: 800, h: 400, label: 'Classic · 800×400' },
    hd: { w: 1200, h: 675, label: 'HD · 1200×675' },
    square: { w: 800, h: 800, label: 'Square · 800×800' }
  };

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '86vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '🖼️ Auto H2 Article Images Pro',
    'Generate, review, regenerate, and export matching inline images for article sections.',
    'var(--gdi-primary-gradient)'
  ));

  // ============================================================
  // STATE
  // ============================================================

  let headings = collectPageH2s();
  let imageBlocks = [];
  let generationStopped = false;
  let bulkGenerating = false;
  let requestSerial = 0;

  // Cache stock-search results so regenerating/cycling the same keyword does
  // not unnecessarily hit the API every time.
  const searchCache = new Map();

  // ============================================================
  // TOP DASHBOARD
  // ============================================================

  const topDashboard = GDI.createElement('div', {
    styles: {
      padding: '14px 18px',
      background: 'var(--gdi-surface-secondary)',
      borderBottom: '1px solid var(--gdi-border)',
      flexShrink: '0',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  });

  const topActionRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  });

  const articleInput = document.createElement('input');
  articleInput.type = 'file';
  articleInput.accept = '.txt,.md,.markdown,.html,.htm,text/plain,text/markdown,text/html';
  articleInput.style.display = 'none';

  const importBtn = GDI.createButton('📥 Import Article', () => articleInput.click(), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const reloadPageBtn = GDI.createButton('↻ Reload Page H2s', () => {
    headings = collectPageH2s();
    renderHeadings();
    toast(`Loaded ${headings.length} H2 heading${headings.length === 1 ? '' : 's'} from this page.`, 'success');
  }, {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const aiBulkBtn = GDI.createButton('🪄 AI Optimize Keywords', () => optimizeAllKeywords(), {
    variant: 'primary',
    size: 'sm',
    fullWidth: false
  });

  const selectAllBtn = GDI.createButton('☑ Select All', () => setAllSelected(true), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  const selectNoneBtn = GDI.createButton('☐ Select None', () => setAllSelected(false), {
    variant: 'secondary',
    size: 'sm',
    fullWidth: false
  });

  topActionRow.append(
    importBtn,
    articleInput,
    reloadPageBtn,
    aiBulkBtn,
    selectAllBtn,
    selectNoneBtn
  );

  // ============================================================
  // SETTINGS
  // ============================================================

  const settingsGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,130px),1fr))',
      gap: '8px'
    }
  });

  const sourceSelect = GDI.createSelect({
    label: 'Source',
    options: [
      { value: 'pexels', label: 'Pexels' },
      { value: 'pixabay', label: 'Pixabay' }
    ],
    defaultValue: 'pexels'
  });

  const typeSelect = GDI.createSelect({
    label: 'Media',
    options: [
      { value: 'photo', label: '📷 Photo' },
      { value: 'illustration', label: '🎨 Illustration' },
      { value: 'vector', label: '✒️ Vector' },
      { value: 'video', label: '🎥 Video Frame' }
    ],
    defaultValue: 'photo'
  });

  const themeSelect = GDI.createSelect({
    label: 'Overlay',
    options: [
      { value: 'none', label: 'None' },
      { value: 'soft-dark', label: 'Soft Dark' },
      { value: 'bottom-dark', label: 'Bottom Dark' },
      { value: 'brand', label: 'Brand Tint' },
      { value: 'glass', label: 'Glass Caption' }
    ],
    defaultValue: 'soft-dark'
  });

  const captionSelect = GDI.createSelect({
    label: 'Heading Text',
    options: [
      { value: 'none', label: 'No Text' },
      { value: 'bottom', label: 'Bottom Caption' },
      { value: 'center', label: 'Centered Title' }
    ],
    defaultValue: 'none'
  });

  const sizeSelect = GDI.createSelect({
    label: 'Canvas',
    options: Object.entries(sizes).map(([value, size]) => ({
      value,
      label: size.label
    })),
    defaultValue: 'wide'
  });

  const focalSelect = GDI.createSelect({
    label: 'Image Focus',
    options: [
      { value: 'center', label: 'Center' },
      { value: 'top', label: 'Top' },
      { value: 'bottom', label: 'Bottom' },
      { value: 'left', label: 'Left' },
      { value: 'right', label: 'Right' }
    ],
    defaultValue: 'center'
  });

  const formatSelect = GDI.createSelect({
    label: 'Format',
    options: [
      { value: 'image/webp', label: 'WebP' },
      { value: 'image/jpeg', label: 'JPEG' },
      { value: 'image/png', label: 'PNG' }
    ],
    defaultValue: 'image/webp'
  });

  const resolutionSelect = GDI.createSelect({
    label: 'Export Scale',
    options: [
      { value: '1', label: '1×' },
      { value: '2', label: '2× Retina' },
      { value: '3', label: '3× Ultra' }
    ],
    defaultValue: '2'
  });

  [
    sourceSelect,
    typeSelect,
    themeSelect,
    captionSelect,
    sizeSelect,
    focalSelect,
    formatSelect,
    resolutionSelect
  ].forEach(select => {
    select.wrapper.style.marginBottom = '0';
    const label = select.wrapper.querySelector('label');
    if (label) label.style.fontSize = '10px';
    select.select.style.padding = '7px 8px';
    select.select.style.fontSize = '11px';
    settingsGrid.appendChild(select.wrapper);
  });

  // Accent color
  const accentWrap = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    }
  });

  const accentLabel = GDI.createElement('label', {
    styles: {
      fontSize: '10px',
      fontWeight: '700',
      color: 'var(--gdi-text-secondary)'
    },
    text: 'Accent'
  });

  const accentInput = document.createElement('input');
  accentInput.type = 'color';
  accentInput.value = '#3B82F6';
  accentInput.style.cssText = 'width:100%;height:31px;padding:2px;border:1px solid var(--gdi-border);border-radius:7px;background:var(--gdi-surface);cursor:pointer;';
  accentWrap.append(accentLabel, accentInput);
  settingsGrid.appendChild(accentWrap);

  topDashboard.append(topActionRow, settingsGrid);
  content.appendChild(topDashboard);

  // ============================================================
  // SUMMARY BAR
  // ============================================================

  const summaryBar = GDI.createElement('div', {
    styles: {
      padding: '8px 18px',
      flexShrink: '0',
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      alignItems: 'center',
      background: 'var(--gdi-surface)',
      borderBottom: '1px solid var(--gdi-border)'
    }
  });

  const totalBadge = makeSummaryBadge('H2s', '0');
  const selectedBadge = makeSummaryBadge('Selected', '0');
  const readyBadge = makeSummaryBadge('Generated', '0');
  const fallbackBadge = makeSummaryBadge('Fallbacks', '0');

  summaryBar.append(
    totalBadge.wrap,
    selectedBadge.wrap,
    readyBadge.wrap,
    fallbackBadge.wrap
  );

  content.appendChild(summaryBar);

  // ============================================================
  // RESULTS AREA
  // ============================================================

  const resultsArea = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))',
      gap: '14px',
      alignContent: 'start',
      background: 'var(--gdi-surface-secondary)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  content.appendChild(resultsArea);

  // ============================================================
  // FOOTER
  // ============================================================

  const stickyFooter = GDI.createElement('div', {
    styles: {
      padding: '12px 18px',
      background: 'var(--gdi-surface)',
      borderTop: '1px solid var(--gdi-border)',
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      flexShrink: '0',
      alignItems: 'center'
    }
  });

  const generateAllBtn = GDI.createButton('🚀 Generate Selected', () => generateSelected(), {
    variant: 'primary',
    fullWidth: false
  });

  const stopBtn = GDI.createButton('⏹ Stop', () => {
    generationStopped = true;
    stopBtn.disabled = true;
    toast('Bulk generation will stop after the current image.', 'info');
  }, {
    variant: 'danger',
    fullWidth: false
  });
  stopBtn.disabled = true;

  const downloadAllBtn = GDI.createButton('⬇️ Download Generated', () => downloadGenerated(), {
    variant: 'success',
    fullWidth: false
  });

  const footerStatus = GDI.createElement('div', {
    styles: {
      marginLeft: 'auto',
      fontSize: '11px',
      fontWeight: '700',
      color: 'var(--gdi-text-muted)'
    },
    text: 'Ready'
  });

  stickyFooter.append(generateAllBtn, stopBtn, downloadAllBtn, footerStatus);
  content.appendChild(stickyFooter);

  // ============================================================
  // ARTICLE / HEADING EXTRACTION
  // ============================================================

  function collectPageH2s() {
    return dedupeHeadings(
      Array.from(document.querySelectorAll('h2'))
        .map(h => safeText(h.textContent))
        .filter(isUsefulHeading)
    );
  }

  function isUsefulHeading(text) {
    const value = safeText(text);
    return value.length >= 3 && value.length <= 180;
  }

  function dedupeHeadings(items) {
    const seen = new Set();
    const output = [];

    items.forEach(item => {
      const text = safeText(item);
      if (!isUsefulHeading(text)) return;

      const key = text.toLowerCase();
      if (seen.has(key)) return;

      seen.add(key);
      output.push(text);
    });

    return output;
  }

  function extractHeadingsFromArticle(rawText, fileName = '') {
    const text = String(rawText || '');
    const name = fileName.toLowerCase();
    const extracted = [];

    const looksHtml =
      name.endsWith('.html') ||
      name.endsWith('.htm') ||
      /<h2[\s>]/i.test(text) ||
      /<html[\s>]/i.test(text);

    if (looksHtml) {
      try {
        const doc = new DOMParser().parseFromString(text, 'text/html');

        doc.querySelectorAll('h2').forEach(h => {
          const heading = safeText(h.textContent);
          if (isUsefulHeading(heading)) extracted.push(heading);
        });
      } catch (e) {}
    }

    // Markdown ## headings.
    if (!extracted.length || /\.(md|markdown)$/i.test(name)) {
      const mdMatches = text.matchAll(/^\s*##(?!#)\s+(.+?)\s*#*\s*$/gm);

      for (const match of mdMatches) {
        const heading = safeText(match[1]);
        if (isUsefulHeading(heading)) extracted.push(heading);
      }
    }

    // Plain-text fallback: only heading-like lines, not every paragraph.
    if (!extracted.length) {
      const lines = text
        .split(/\r?\n/)
        .map(line => safeText(line))
        .filter(Boolean);

      lines.forEach(line => {
        const cleaned = safeText(
          line
            .replace(/^\s*(?:\d+[.)]|[-*•])\s*/, '')
            .replace(/^#+\s*/, '')
        );

        const words = cleaned.split(/\s+/).filter(Boolean);

        const headingLike =
          cleaned.length >= 5 &&
          cleaned.length <= 120 &&
          words.length <= 14 &&
          !/[.!?]$/.test(cleaned);

        if (headingLike) extracted.push(cleaned);
      });
    }

    return dedupeHeadings(extracted);
  }

  articleInput.addEventListener('change', () => {
    const file = articleInput.files?.[0];
    articleInput.value = '';
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const extracted = extractHeadingsFromArticle(reader.result, file.name);

      if (!extracted.length) {
        toast('No usable H2 headings were found in that document.', 'warning');
        return;
      }

      headings = extracted;
      renderHeadings();
      toast(`Imported ${headings.length} section headings.`, 'success');
    };

    reader.onerror = () => toast('Could not read that document.', 'error');
    reader.readAsText(file);
  });

  // ============================================================
  // SUMMARY HELPERS
  // ============================================================

  function makeSummaryBadge(label, initial) {
    const wrap = GDI.createElement('div', {
      styles: {
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        background: 'var(--gdi-surface-secondary)',
        border: '1px solid var(--gdi-border)',
        borderRadius: '999px',
        padding: '4px 8px'
      }
    });

    const name = GDI.createElement('span', {
      styles: {
        fontSize: '9px',
        color: 'var(--gdi-text-muted)',
        fontWeight: '800'
      },
      text: label
    });

    const value = GDI.createElement('span', {
      styles: {
        fontSize: '10px',
        color: 'var(--gdi-text-primary)',
        fontWeight: '900'
      },
      text: initial
    });

    wrap.append(name, value);

    return { wrap, value };
  }

  function updateSummary() {
    const selected = imageBlocks.filter(block => block.selected.checked);
    const generated = imageBlocks.filter(block => block.generated);
    const fallbacks = imageBlocks.filter(block => block.generated && block.usedFallback);

    totalBadge.value.textContent = String(imageBlocks.length);
    selectedBadge.value.textContent = String(selected.length);
    readyBadge.value.textContent = String(generated.length);
    fallbackBadge.value.textContent = String(fallbacks.length);

    generateAllBtn.disabled = !imageBlocks.length || !selected.length || bulkGenerating;
    downloadAllBtn.disabled = !generated.length;
  }

  function setAllSelected(value) {
    imageBlocks.forEach(block => {
      block.selected.checked = value;
    });

    updateSummary();
  }

  // ============================================================
  // RENDER HEADING CARDS
  // ============================================================

  function renderHeadings() {
    resultsArea.innerHTML = '';
    imageBlocks = [];

    if (!headings.length) {
      resultsArea.style.display = 'flex';
      resultsArea.style.alignItems = 'center';
      resultsArea.style.justifyContent = 'center';

      resultsArea.innerHTML = `
        <div style="text-align:center;padding:50px 20px;color:var(--gdi-text-muted);max-width:380px;">
          <div style="font-size:44px;margin-bottom:12px;opacity:.55;">📄</div>
          <div style="font-size:16px;font-weight:800;color:var(--gdi-text-primary);">No H2 headings found</div>
          <div style="font-size:12px;line-height:1.5;margin-top:7px;">
            Import an article, or open this tool on a page containing H2 section headings.
          </div>
        </div>
      `;

      updateSummary();
      return;
    }

    resultsArea.style.display = 'grid';
    resultsArea.style.alignItems = '';
    resultsArea.style.justifyContent = '';

    headings.forEach((heading, index) => {
      const block = createImageBlock(heading, index);
      imageBlocks.push(block);
      resultsArea.appendChild(block.card);
    });

    updateSummary();
  }

  function createImageBlock(heading, index) {
    const card = GDI.createElement('div', {
      styles: {
        minWidth: '0',
        background: 'var(--gdi-surface)',
        border: '1px solid var(--gdi-border)',
        borderRadius: window.DESIGN_TOKENS?.radii?.lg || '12px',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        boxShadow: '0 2px 6px rgba(0,0,0,.035)'
      }
    });

    const header = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '10px'
      }
    });

    const headingWrap = GDI.createElement('div', {
      styles: {
        minWidth: '0',
        flex: '1'
      }
    });

    headingWrap.innerHTML = `
      <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;">
        <span style="font-size:9px;font-weight:900;color:var(--gdi-primary);background:var(--gdi-primary-light);padding:3px 6px;border-radius:999px;">H2 #${index + 1}</span>
      </div>
      <div style="font-size:13px;font-weight:800;color:var(--gdi-text-primary);line-height:1.35;word-break:break-word;">${esc(heading)}</div>
    `;

    const selected = document.createElement('input');
    selected.type = 'checkbox';
    selected.checked = true;
    selected.title = 'Include in bulk actions';
    selected.style.cssText = 'width:17px;height:17px;accent-color:var(--gdi-primary);cursor:pointer;flex-shrink:0;';
    selected.addEventListener('change', updateSummary);

    header.append(headingWrap, selected);

    const keywordRow = GDI.createElement('div', {
      styles: {
        display: 'flex',
        gap: '7px',
        alignItems: 'center',
        flexWrap: 'wrap'
      }
    });

    const kwInput = document.createElement('input');
    kwInput.type = 'text';
    kwInput.value = bestKeywordForHeading(heading);
    kwInput.placeholder = 'Stock search phrase';
    kwInput.style.cssText = 'flex:1 1 160px;min-width:130px;padding:7px 9px;border:1px solid var(--gdi-border);border-radius:7px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);font:700 11px system-ui,sans-serif;outline:none;';
    kwInput.addEventListener('focus', () => kwInput.style.borderColor = 'var(--gdi-primary)');
    kwInput.addEventListener('blur', () => kwInput.style.borderColor = 'var(--gdi-border)');

    const cycleBtn = GDI.createButton('↻ Next', () => cycleCandidate(block), {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });
    cycleBtn.title = 'Use the next stock result without running another search when possible.';

    keywordRow.append(kwInput, cycleBtn);

    const canvasWrap = GDI.createElement('div', {
      styles: {
        width: '100%',
        borderRadius: '9px',
        overflow: 'hidden',
        border: '1px solid var(--gdi-border)',
        background: 'var(--gdi-surface-tertiary)'
      }
    });

    const canvas = document.createElement('canvas');
    canvas.width = BASE_DEFAULT_W;
    canvas.height = BASE_DEFAULT_H;
    canvas.style.cssText = 'display:block;width:100%;height:auto;background:#0F172A;';
    canvasWrap.appendChild(canvas);

    const statusRow = GDI.createElement('div', {
      styles: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        alignItems: 'center',
        flexWrap: 'wrap'
      }
    });

    const statusText = GDI.createElement('div', {
      styles: {
        fontSize: '10px',
        fontWeight: '700',
        color: 'var(--gdi-text-muted)'
      },
      text: '⚪ Waiting'
    });

    const actions = GDI.createElement('div', {
      styles: {
        display: 'flex',
        gap: '5px',
        flexWrap: 'wrap'
      }
    });

    const generateBtn = GDI.createButton('✨ Generate', () => generateBlock(block), {
      variant: 'primary',
      size: 'sm',
      fullWidth: false
    });

    const uploadBtn = GDI.createButton('🖼️', () => block.fileInput.click(), {
      variant: 'secondary',
      size: 'sm',
      fullWidth: false
    });
    uploadBtn.title = 'Use your own background';

    const downloadBtn = GDI.createButton('⬇️', () => downloadBlock(block), {
      variant: 'success',
      size: 'sm',
      fullWidth: false
    });
    downloadBtn.title = 'Download this image';
    downloadBtn.disabled = true;

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';

    actions.append(generateBtn, cycleBtn.cloneNode ? document.createDocumentFragment() : document.createDocumentFragment());

    // Do not append cycleBtn twice; it already lives in keywordRow.
    actions.append(uploadBtn, downloadBtn, fileInput);
    statusRow.append(statusText, actions);

    card.append(header, keywordRow, canvasWrap, statusRow);

    const block = {
      index,
      card,
      headingText: heading,
      selected,
      kwInput,
      cycleBtn,
      canvas,
      statusText,
      generateBtn,
      downloadBtn,
      fileInput,

      candidates: [],
      candidateIndex: -1,
      currentImage: null,
      currentMeta: null,
      generated: false,
      usedFallback: false,
      requestController: null
    };

    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      fileInput.value = '';
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        toast('Please select a valid image file.', 'warning');
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        const img = new Image();

        img.onload = () => {
          block.currentImage = img;
          block.currentMeta = {
            source: 'upload',
            author: '',
            id: `upload-${Date.now()}-${block.index}`
          };
          block.candidates = [];
          block.candidateIndex = -1;
          block.generated = true;
          block.usedFallback = false;

          drawBlockCanvas(block);
          setBlockStatus(block, '🟢', 'Custom background', 'var(--gdi-success)');
          block.downloadBtn.disabled = false;
          updateSummary();
        };

        img.onerror = () => toast('Could not load that image.', 'error');
        img.src = reader.result;
      };

      reader.onerror = () => toast('Could not read that image.', 'error');
      reader.readAsDataURL(file);
    });

    drawPlaceholder(block.canvas, heading);

    return block;
  }

  function bestKeywordForHeading(heading) {
    if (typeof getBestKeyword === 'function') {
      const keyword = safeText(getBestKeyword(heading));
      if (keyword) return keyword;
    }

    const stop = new Set([
      'the', 'and', 'for', 'with', 'from', 'that', 'this', 'your', 'you',
      'how', 'why', 'what', 'when', 'where', 'into', 'about', 'best', 'guide',
      'tips', 'ways', 'using', 'use', 'are', 'can', 'will', 'our'
    ]);

    const words = safeText(heading)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !stop.has(word));

    return words.slice(0, 3).join(' ') || 'business';
  }

  function setBlockStatus(block, icon, text, color = 'var(--gdi-text-muted)') {
    block.statusText.textContent = `${icon} ${text}`;
    block.statusText.style.color = color;
  }

  // ============================================================
  // PLACEHOLDER / CANVAS DRAWING
  // ============================================================

  function drawPlaceholder(canvas, heading) {
    const size = sizes[sizeSelect.select.value] || sizes.wide;
    canvas.width = size.w;
    canvas.height = size.h;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const isDark = document.documentElement.getAttribute('data-gdi-theme') === 'dark';

    const grad = ctx.createLinearGradient(0, 0, size.w, size.h);
    grad.addColorStop(0, isDark ? '#1E293B' : '#F8FAFC');
    grad.addColorStop(1, isDark ? '#334155' : '#E2E8F0');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size.w, size.h);

    ctx.strokeStyle = isDark ? '#475569' : '#CBD5E1';
    ctx.lineWidth = Math.max(2, size.w / 250);
    ctx.setLineDash([12, 12]);
    ctx.strokeRect(12, 12, size.w - 24, size.h - 24);
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
    ctx.font = `700 ${Math.max(18, Math.round(size.w / 34))}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const preview = safeText(heading).slice(0, 65);
    ctx.fillText(preview || 'Waiting to generate', size.w / 2, size.h / 2);
  }

  function getCoverRect(img, canvasW, canvasH, focal) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    if (!iw || !ih) {
      return { x: 0, y: 0, w: canvasW, h: canvasH };
    }

    const scale = Math.max(canvasW / iw, canvasH / ih);
    const w = iw * scale;
    const h = ih * scale;

    let x = (canvasW - w) / 2;
    let y = (canvasH - h) / 2;

    if (focal === 'top') y = 0;
    if (focal === 'bottom') y = canvasH - h;
    if (focal === 'left') x = 0;
    if (focal === 'right') x = canvasW - w;

    return { x, y, w, h };
  }

  function hexToRgb(hex) {
    const cleanHex = String(hex || '#3B82F6').replace('#', '');
    const normalized = cleanHex.length === 3
      ? cleanHex.split('').map(ch => ch + ch).join('')
      : cleanHex.padEnd(6, '0').slice(0, 6);

    const value = parseInt(normalized, 16);

    return {
      r: (value >> 16) & 255,
      g: (value >> 8) & 255,
      b: value & 255
    };
  }

  function roundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);

    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function splitTextLines(ctx, text, maxWidth, maxLines = 3) {
    const words = safeText(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = line ? `${line} ${word}` : word;

      if (ctx.measureText(test).width <= maxWidth) {
        line = test;
      } else {
        if (line) {
          lines.push(line);
          line = word;
        } else {
          let clipped = word;

          while (
            clipped.length > 1 &&
            ctx.measureText(`${clipped}…`).width > maxWidth
          ) {
            clipped = clipped.slice(0, -1);
          }

          lines.push(`${clipped}…`);
          line = '';
        }

        if (lines.length >= maxLines) break;
      }
    }

    if (line && lines.length < maxLines) lines.push(line);

    const originalJoined = words.join(' ');
    const outputJoined = lines.join(' ').replace(/…$/, '');

    if (
      lines.length &&
      outputJoined.length < originalJoined.length &&
      !lines[lines.length - 1].endsWith('…')
    ) {
      let last = lines[lines.length - 1];

      while (
        last.length > 1 &&
        ctx.measureText(`${last}…`).width > maxWidth
      ) {
        last = last.slice(0, -1);
      }

      lines[lines.length - 1] = `${last}…`;
    }

    return lines;
  }

  function fitHeading(ctx, text, maxWidth, maxHeight, initialSize, minSize) {
    let size = initialSize;

    while (size >= minSize) {
      ctx.font = `900 ${size}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;

      const lineHeight = size * 1.08;
      const lines = splitTextLines(ctx, text, maxWidth, 3);

      if (lines.length * lineHeight <= maxHeight) {
        return { size, lineHeight, lines };
      }

      size -= 2;
    }

    ctx.font = `900 ${minSize}px system-ui, sans-serif`;

    return {
      size: minSize,
      lineHeight: minSize * 1.08,
      lines: splitTextLines(ctx, text, maxWidth, 3)
    };
  }

  function drawFallback(ctx, w, h) {
    const accent = accentInput.value || '#3B82F6';

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(0.68, '#1E293B');
    grad.addColorStop(1, accent);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.09;
    ctx.fillStyle = '#FFFFFF';

    const step = Math.max(32, Math.round(w / 18));

    for (let x = step; x < w; x += step) {
      for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(2, w / 400), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function applyTheme(ctx, w, h, theme) {
    const accent = accentInput.value || '#3B82F6';

    if (theme === 'soft-dark') {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, 'rgba(15,23,42,.22)');
      grad.addColorStop(1, 'rgba(2,6,23,.48)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    if (theme === 'bottom-dark') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(2,6,23,.02)');
      grad.addColorStop(0.45, 'rgba(2,6,23,.12)');
      grad.addColorStop(1, 'rgba(2,6,23,.82)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    if (theme === 'brand') {
      const rgb = hexToRgb(accent);
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},.28)`);
      grad.addColorStop(1, 'rgba(2,6,23,.50)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function drawCaption(ctx, block, w, h) {
    const mode = captionSelect.select.value;
    if (mode === 'none') return;

    const heading = safeText(block.headingText);
    if (!heading) return;

    const accent = accentInput.value || '#3B82F6';

    const padX = Math.max(26, w * 0.055);
    const maxWidth = w - padX * 2;

    if (mode === 'bottom') {
      const panelH = Math.max(100, h * 0.34);
      const panelY = h - panelH;

      const grad = ctx.createLinearGradient(0, panelY, 0, h);
      grad.addColorStop(0, 'rgba(2,6,23,.08)');
      grad.addColorStop(0.28, 'rgba(2,6,23,.55)');
      grad.addColorStop(1, 'rgba(2,6,23,.90)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, panelY, w, panelH);

      const initialSize = Math.max(28, Math.round(w / 19));
      const fitted = fitHeading(
        ctx,
        heading,
        maxWidth,
        panelH - 44,
        initialSize,
        Math.max(20, Math.round(w / 34))
      );

      ctx.save();
      ctx.font = `900 ${fitted.size}px system-ui, -apple-system, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const startY = panelY + 24;

      fitted.lines.forEach((line, i) => {
        ctx.fillText(line, padX, startY + i * fitted.lineHeight);
      });

      ctx.fillStyle = accent;
      ctx.fillRect(padX, h - 14, Math.min(110, w * 0.15), 4);

      ctx.restore();
    }

    if (mode === 'center') {
      const panelW = w - padX * 2;
      const panelH = Math.min(h * 0.62, 300);
      const panelX = padX;
      const panelY = (h - panelH) / 2;

      ctx.save();

      roundedRect(ctx, panelX, panelY, panelW, panelH, 18);
      ctx.fillStyle = 'rgba(2,6,23,.68)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.16)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const initialSize = Math.max(30, Math.round(w / 17));
      const fitted = fitHeading(
        ctx,
        heading,
        panelW - 44,
        panelH - 48,
        initialSize,
        Math.max(20, Math.round(w / 35))
      );

      const totalH = fitted.lines.length * fitted.lineHeight;
      const startY = panelY + (panelH - totalH) / 2;

      ctx.font = `900 ${fitted.size}px system-ui, -apple-system, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      fitted.lines.forEach((line, i) => {
        ctx.fillText(line, w / 2, startY + i * fitted.lineHeight);
      });

      ctx.restore();
    }
  }

  function drawBlockCanvas(block, targetCanvas = block.canvas, exportScale = 1) {
    const size = sizes[sizeSelect.select.value] || sizes.wide;

    targetCanvas.width = size.w * exportScale;
    targetCanvas.height = size.h * exportScale;

    const ctx = targetCanvas.getContext('2d');
    ctx.setTransform(exportScale, 0, 0, exportScale, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (block.currentImage) {
      const rect = getCoverRect(
        block.currentImage,
        size.w,
        size.h,
        focalSelect.select.value
      );

      ctx.drawImage(
        block.currentImage,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
    } else {
      drawFallback(ctx, size.w, size.h);
    }

    applyTheme(ctx, size.w, size.h, themeSelect.select.value);

    if (themeSelect.select.value === 'glass' && captionSelect.select.value === 'none') {
      ctx.save();
      roundedRect(
        ctx,
        size.w * 0.07,
        size.h * 0.08,
        size.w * 0.86,
        size.h * 0.84,
        18
      );
      ctx.fillStyle = 'rgba(2,6,23,.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.20)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    drawCaption(ctx, block, size.w, size.h);

    // Attribution
    if (
      block.currentMeta?.author &&
      block.currentMeta.source &&
      block.currentMeta.source !== 'upload'
    ) {
      ctx.save();
      ctx.font = `500 ${Math.max(9, Math.round(size.w / 90))}px system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,.65)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(0,0,0,.45)';
      ctx.shadowBlur = 3;
      ctx.fillText(
        `${block.currentMeta.author} · ${block.currentMeta.source}`,
        size.w - 12,
        size.h - 9
      );
      ctx.restore();
    }

    block.generated = true;
  }

  // ============================================================
  // AI KEYWORD OPTIMIZATION
  // ============================================================

  function sanitizeSearchPhrase(value) {
    return safeText(value)
      .replace(/^```(?:json|text)?/i, '')
      .replace(/```$/i, '')
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .slice(0, 4)
      .join(' ');
  }

  function parseKeywordResponse(raw) {
    let text = String(raw || '').trim();
    text = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const candidates = [text];

    const first = text.indexOf('[');
    const last = text.lastIndexOf(']');

    if (first !== -1 && last > first) {
      candidates.push(text.slice(first, last + 1));
    }

    for (const candidate of candidates) {
      try {
        const parsed = JSON.parse(candidate);

        if (Array.isArray(parsed)) {
          return parsed.map(item => {
            if (typeof item === 'string') return sanitizeSearchPhrase(item);
            if (item && typeof item.keyword === 'string') return sanitizeSearchPhrase(item.keyword);
            return '';
          }).filter(Boolean);
        }
      } catch (e) {}
    }

    // Fallback for line-based AI output.
    return text
      .split(/\r?\n/)
      .map(line => line.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, ''))
      .map(sanitizeSearchPhrase)
      .filter(Boolean);
  }

  function optimizeAllKeywords() {
    if (!imageBlocks.length) {
      toast('No H2 headings are available.', 'warning');
      return;
    }

    const selectedBlocks = imageBlocks.filter(block => block.selected.checked);

    if (!selectedBlocks.length) {
      toast('Select at least one heading first.', 'warning');
      return;
    }

    aiBulkBtn.disabled = true;
    aiBulkBtn.textContent = '⏳ Optimizing...';

    const headingList = selectedBlocks.map(block => block.headingText);

    const prompt = [
      'You are a stock-image researcher.',
      `Return exactly ${headingList.length} search phrases in the same order as the headings.`,
      'Each search phrase must contain 1 to 4 simple English words.',
      'Choose concrete visual concepts likely to return useful landscape stock images.',
      'Do not simply repeat the full heading.',
      'Return ONLY a valid JSON array of strings.',
      `Headings: ${JSON.stringify(headingList)}`
    ].join('\n');

    chrome.runtime.sendMessage(
      {
        action: 'askGemini',
        prompt,
        maxTokens: Math.min(3000, 300 + headingList.length * 45)
      },
      (response) => {
        aiBulkBtn.disabled = false;
        aiBulkBtn.textContent = '🪄 AI Optimize Keywords';

        if (chrome.runtime.lastError || !response?.success) {
          toast(
            response?.error ||
            chrome.runtime.lastError?.message ||
            'Failed to optimize keywords.',
            'error'
          );
          return;
        }

        const phrases = parseKeywordResponse(response.text);

        if (!phrases.length) {
          toast('AI response did not contain usable keywords.', 'error');
          return;
        }

        selectedBlocks.forEach((block, index) => {
          if (phrases[index]) {
            block.kwInput.value = phrases[index];
          }
        });

        toast(
          `Optimized ${Math.min(phrases.length, selectedBlocks.length)} keyword${selectedBlocks.length === 1 ? '' : 's'}.`,
          'success'
        );
      }
    );
  }

  // ============================================================
  // STOCK API
  // ============================================================

  function getApiKey(source, settings) {
    const profiles = Array.isArray(settings?.customApis)
      ? settings.customApis
      : [];

    const profile = profiles.find(api => {
      const name = String(api?.name || '').toLowerCase();
      return name === source || name.includes(source);
    });

    return String(profile?.key || '').trim();
  }

  async function searchPexels(keyword, type, apiKey, signal) {
    if (type === 'video') {
      const response = await fetch(
        `https://api.pexels.com/videos/search?query=${encodeURIComponent(keyword)}&per_page=12&orientation=landscape`,
        {
          headers: { Authorization: apiKey },
          signal
        }
      );

      if (!response.ok) {
        throw new Error(`Pexels API ${response.status}`);
      }

      const json = await response.json();

      return (json.videos || []).map(video => ({
        id: `pexels-video-${video.id}`,
        fullUrl: video.image || '',
        author: safeText(video.user?.name),
        source: 'pexels'
      })).filter(item => item.fullUrl);
    }

    const effectiveQuery =
      type === 'illustration' || type === 'vector'
        ? `${keyword} ${type}`
        : keyword;

    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(effectiveQuery)}&per_page=12&orientation=landscape`,
      {
        headers: { Authorization: apiKey },
        signal
      }
    );

    if (!response.ok) {
      throw new Error(`Pexels API ${response.status}`);
    }

    const json = await response.json();

    return (json.photos || []).map(photo => ({
      id: `pexels-photo-${photo.id}`,
      fullUrl:
        photo.src?.large2x ||
        photo.src?.original ||
        photo.src?.large ||
        '',
      author: safeText(photo.photographer),
      source: 'pexels'
    })).filter(item => item.fullUrl);
  }

  async function searchPixabay(keyword, type, apiKey, signal) {
    if (type === 'video') {
      const response = await fetch(
        `https://pixabay.com/api/videos/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(keyword)}&per_page=12&safesearch=true`,
        { signal }
      );

      if (!response.ok) {
        throw new Error(`Pixabay API ${response.status}`);
      }

      const json = await response.json();

      return (json.hits || []).map(video => ({
        id: `pixabay-video-${video.id}`,
        fullUrl: video.picture_id
          ? `https://i.vimeocdn.com/video/${video.picture_id}_640x360.jpg`
          : '',
        author: safeText(video.user),
        source: 'pixabay'
      })).filter(item => item.fullUrl);
    }

    const imageType = ['photo', 'illustration', 'vector'].includes(type)
      ? type
      : 'photo';

    const response = await fetch(
      `https://pixabay.com/api/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(keyword)}&image_type=${encodeURIComponent(imageType)}&orientation=horizontal&per_page=12&safesearch=true`,
      { signal }
    );

    if (!response.ok) {
      throw new Error(`Pixabay API ${response.status}`);
    }

    const json = await response.json();

    return (json.hits || []).map(image => ({
      id: `pixabay-${image.id}`,
      fullUrl:
        image.largeImageURL ||
        image.webformatURL ||
        '',
      author: safeText(image.user),
      source: 'pixabay'
    })).filter(item => item.fullUrl);
  }

  function loadImage(url, signal) {
    return new Promise((resolve, reject) => {
      if (!url) {
        reject(new Error('Empty image URL'));
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';

      let settled = false;

      const cleanup = () => {
        img.onload = null;
        img.onerror = null;
        if (signal) signal.removeEventListener('abort', onAbort);
      };

      const onAbort = () => {
        if (settled) return;
        settled = true;
        cleanup();
        img.src = '';
        reject(new DOMException('Aborted', 'AbortError'));
      };

      img.onload = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(img);
      };

      img.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Could not load stock image (network/CORS).'));
      };

      if (signal) {
        if (signal.aborted) {
          onAbort();
          return;
        }

        signal.addEventListener('abort', onAbort, { once: true });
      }

      img.src = url;
    });
  }

  async function getCandidates(keyword, source, type, apiKey, signal) {
    const cacheKey = `${source}|${type}|${keyword.toLowerCase()}`;

    if (searchCache.has(cacheKey)) {
      return searchCache.get(cacheKey);
    }

    const results =
      source === 'pexels'
        ? await searchPexels(keyword, type, apiKey, signal)
        : await searchPixabay(keyword, type, apiKey, signal);

    searchCache.set(cacheKey, results);
    return results;
  }

  // ============================================================
  // GENERATION
  // ============================================================

  async function generateBlock(block, options = {}) {
    if (!block) return false;

    const keyword = safeText(block.kwInput.value);
    const source = sourceSelect.select.value;
    const type = typeSelect.select.value;

    if (!keyword) {
      setBlockStatus(block, '🔴', 'Keyword required', 'var(--gdi-error)');
      return false;
    }

    if (block.requestController) {
      block.requestController.abort();
    }

    block.requestController = new AbortController();
    const localSerial = ++requestSerial;

    block.generateBtn.disabled = true;
    block.cycleBtn.disabled = true;
    block.downloadBtn.disabled = true;
    block.generateBtn.textContent = '⏳';
    setBlockStatus(block, '🟡', `Searching ${source}...`, 'var(--gdi-warning)');

    const settings = await new Promise(resolve => {
      chrome.storage.sync.get({ customApis: [] }, resolve);
    });

    if (chrome.runtime.lastError) {
      setBlockStatus(block, '🔴', chrome.runtime.lastError.message, 'var(--gdi-error)');
      resetBlockButtons(block);
      return false;
    }

    const apiKey = getApiKey(source, settings);

    // Missing API key: explicitly use fallback, but tell the user why.
    if (!apiKey) {
      block.currentImage = null;
      block.currentMeta = null;
      block.candidates = [];
      block.candidateIndex = -1;
      block.usedFallback = true;
      block.generated = true;

      drawBlockCanvas(block);
      setBlockStatus(
        block,
        '🟠',
        `No ${source} API key · gradient fallback`,
        'var(--gdi-warning)'
      );

      resetBlockButtons(block);
      block.downloadBtn.disabled = false;
      updateSummary();
      return true;
    }

    try {
      const candidates = await getCandidates(
        keyword,
        source,
        type,
        apiKey,
        block.requestController.signal
      );

      if (!candidates.length) {
        throw new Error('No stock results found');
      }

      block.candidates = candidates;

      // Pick a different candidate when regenerating.
      if (options.forceFirst) {
        block.candidateIndex = 0;
      } else {
        block.candidateIndex =
          block.candidateIndex >= 0
            ? (block.candidateIndex + 1) % candidates.length
            : Math.floor(Math.random() * Math.min(candidates.length, 6));
      }

      const candidate = candidates[block.candidateIndex];

      setBlockStatus(block, '🟡', 'Loading image...', 'var(--gdi-warning)');

      const img = await loadImage(
        candidate.fullUrl,
        block.requestController.signal
      );

      // If another request superseded this block's result, ignore it.
      if (localSerial < requestSerial - imageBlocks.length * 4) {
        return false;
      }

      block.currentImage = img;
      block.currentMeta = candidate;
      block.generated = true;
      block.usedFallback = false;

      drawBlockCanvas(block);

      setBlockStatus(
        block,
        '🟢',
        candidate.author
          ? `${candidate.author} · ${candidate.source}`
          : `Generated · ${candidate.source}`,
        'var(--gdi-success)'
      );

      block.downloadBtn.disabled = false;
      resetBlockButtons(block);
      updateSummary();
      return true;
    } catch (error) {
      if (error?.name === 'AbortError') {
        resetBlockButtons(block);
        return false;
      }

      console.error('Inline article image generation error:', error);

      block.currentImage = null;
      block.currentMeta = null;
      block.candidates = [];
      block.candidateIndex = -1;
      block.generated = true;
      block.usedFallback = true;

      drawBlockCanvas(block);

      setBlockStatus(
        block,
        '🟠',
        `${error.message} · gradient fallback`,
        'var(--gdi-warning)'
      );

      block.downloadBtn.disabled = false;
      resetBlockButtons(block);
      updateSummary();
      return true;
    }
  }

  function resetBlockButtons(block) {
    block.generateBtn.disabled = false;
    block.cycleBtn.disabled = false;
    block.generateBtn.textContent = block.generated ? '↻ Regenerate' : '✨ Generate';
  }

  async function cycleCandidate(block) {
    if (!block) return;

    if (!block.candidates.length) {
      await generateBlock(block, { forceFirst: true });
      return;
    }

    block.cycleBtn.disabled = true;
    block.generateBtn.disabled = true;

    try {
      block.candidateIndex =
        (block.candidateIndex + 1) % block.candidates.length;

      const candidate = block.candidates[block.candidateIndex];

      setBlockStatus(block, '🟡', 'Loading next result...', 'var(--gdi-warning)');

      const img = await loadImage(
        candidate.fullUrl,
        block.requestController?.signal
      );

      block.currentImage = img;
      block.currentMeta = candidate;
      block.generated = true;
      block.usedFallback = false;

      drawBlockCanvas(block);

      setBlockStatus(
        block,
        '🟢',
        candidate.author
          ? `${candidate.author} · result ${block.candidateIndex + 1}/${block.candidates.length}`
          : `Result ${block.candidateIndex + 1}/${block.candidates.length}`,
        'var(--gdi-success)'
      );

      block.downloadBtn.disabled = false;
      updateSummary();
    } catch (error) {
      if (error?.name !== 'AbortError') {
        toast(error.message, 'error');
      }
    } finally {
      resetBlockButtons(block);
    }
  }

  async function generateSelected() {
    if (bulkGenerating) return;

    const selectedBlocks = imageBlocks.filter(block => block.selected.checked);

    if (!selectedBlocks.length) {
      toast('Select at least one heading.', 'warning');
      return;
    }

    generationStopped = false;
    bulkGenerating = true;

    generateAllBtn.disabled = true;
    stopBtn.disabled = false;
    aiBulkBtn.disabled = true;

    let completed = 0;
    let failed = 0;

    try {
      for (let i = 0; i < selectedBlocks.length; i++) {
        if (generationStopped) break;

        const block = selectedBlocks[i];

        footerStatus.textContent =
          `Generating ${i + 1}/${selectedBlocks.length} · ${block.kwInput.value || block.headingText}`;

        const success = await generateBlock(block);

        if (success) completed++;
        else failed++;

        updateSummary();

        // Small stagger helps avoid bursts/rate-limit issues.
        if (!generationStopped && i < selectedBlocks.length - 1) {
          await sleep(sourceSelect.select.value === 'pexels' ? 450 : 650);
        }
      }
    } finally {
      bulkGenerating = false;
      generateAllBtn.disabled = false;
      stopBtn.disabled = true;
      aiBulkBtn.disabled = false;

      footerStatus.textContent = generationStopped
        ? `Stopped · ${completed} completed`
        : `Done · ${completed} generated${failed ? ` · ${failed} failed` : ''}`;

      toast(
        generationStopped
          ? `Stopped after ${completed} image${completed === 1 ? '' : 's'}.`
          : `Generated ${completed} image${completed === 1 ? '' : 's'}.`,
        generationStopped ? 'info' : 'success'
      );

      updateSummary();
    }
  }

  // ============================================================
  // EXPORT
  // ============================================================

  function getExportConfig() {
    const format = formatSelect.select.value;
    const scale = Math.max(
      1,
      Math.min(
        3,
        parseInt(resolutionSelect.select.value, 10) || 1
      )
    );

    const extension =
      format === 'image/jpeg'
        ? 'jpg'
        : format === 'image/png'
          ? 'png'
          : 'webp';

    return {
      format,
      scale,
      extension,
      quality: format === 'image/png' ? 1 : 0.9
    };
  }

  function canvasToBlob(canvas, format, quality) {
    return new Promise(resolve => {
      canvas.toBlob(resolve, format, quality);
    });
  }

  async function createExportBlob(block) {
    const config = getExportConfig();

    const exportCanvas = document.createElement('canvas');
    drawBlockCanvas(block, exportCanvas, config.scale);

    let finalCanvas = exportCanvas;

    // Non-destructive JPEG white background.
    if (config.format === 'image/jpeg') {
      const jpegCanvas = document.createElement('canvas');
      jpegCanvas.width = exportCanvas.width;
      jpegCanvas.height = exportCanvas.height;

      const jpegCtx = jpegCanvas.getContext('2d');
      jpegCtx.fillStyle = '#FFFFFF';
      jpegCtx.fillRect(0, 0, jpegCanvas.width, jpegCanvas.height);
      jpegCtx.drawImage(exportCanvas, 0, 0);

      finalCanvas = jpegCanvas;
    }

    const blob = await canvasToBlob(
      finalCanvas,
      config.format,
      config.quality
    );

    return { blob, config };
  }

  async function downloadBlock(block) {
    if (!block?.generated) {
      toast('Generate this image first.', 'warning');
      return;
    }

    block.downloadBtn.disabled = true;

    try {
      const { blob, config } = await createExportBlob(block);

      if (!blob) {
        throw new Error('Could not encode the image');
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download =
        `article-${String(block.index + 1).padStart(2, '0')}-${slugify(block.headingText)}.${config.extension}`;

      triggerDownloadAnchor(link);

      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (error) {
      toast(error.message, 'error');
    } finally {
      block.downloadBtn.disabled = false;
    }
  }

  async function downloadGenerated() {
    const blocks = imageBlocks.filter(block => block.generated);

    if (!blocks.length) {
      toast('No generated images to download.', 'warning');
      return;
    }

    downloadAllBtn.disabled = true;
    generateAllBtn.disabled = true;

    toast(
      'Preparing downloads. Your browser may ask permission for multiple files.',
      'info'
    );

    try {
      for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i];

        footerStatus.textContent =
          `Downloading ${i + 1}/${blocks.length}`;

        await downloadBlock(block);

        if (i < blocks.length - 1) {
          await sleep(350);
        }
      }

      footerStatus.textContent =
        `Downloaded ${blocks.length} image${blocks.length === 1 ? '' : 's'}`;

      toast('Generated images downloaded.', 'success');
    } finally {
      downloadAllBtn.disabled = false;
      generateAllBtn.disabled = false;
      updateSummary();
    }
  }

  // ============================================================
  // LIVE REDRAW EVENTS
  // ============================================================

  [
    themeSelect.select,
    captionSelect.select,
    sizeSelect.select,
    focalSelect.select
  ].forEach(element => {
    element.addEventListener('change', () => {
      imageBlocks.forEach(block => {
        if (block.generated) drawBlockCanvas(block);
        else drawPlaceholder(block.canvas, block.headingText);
      });
    });
  });

  accentInput.addEventListener('input', () => {
    imageBlocks.forEach(block => {
      if (block.generated) drawBlockCanvas(block);
      else drawPlaceholder(block.canvas, block.headingText);
    });
  });

  sourceSelect.select.addEventListener('change', () => {
    // Keep rendered images, but clear reusable candidate pools because
    // the user changed provider.
    imageBlocks.forEach(block => {
      block.candidates = [];
      block.candidateIndex = -1;
    });

    footerStatus.textContent = `Source: ${sourceSelect.select.value}`;
  });

  typeSelect.select.addEventListener('change', () => {
    imageBlocks.forEach(block => {
      block.candidates = [];
      block.candidateIndex = -1;
    });
  });

  resolutionSelect.select.addEventListener('change', () => {
    const size = sizes[sizeSelect.select.value] || sizes.wide;
    const scale = parseInt(resolutionSelect.select.value, 10) || 1;

    footerStatus.textContent =
      `Export ${size.w * scale}×${size.h * scale}`;
  });

  // ============================================================
  // INIT
  // ============================================================

  renderHeadings();

  advancedWorkspaceModal('Auto H2 Article Images Pro', content, {
    width: '1120px',
    maxWidth: '96vw'
  });
}


// ==================== TOOL: AUTO PROSPECT SCRAPER (MULTI-ENGINE) ====================

function toolAutoProspectScraper() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '🤖 Auto SERP Prospector',
    'Automatically scrape Google for high-quality link building targets.',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // --- CONFIG ---
  const configRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px', flexShrink: '0' }});

  const { wrapper: kwWrap, input: kwInput } = GDI.createInputField({ label: 'Target Keyword', id: 'aps-kw', placeholder: 'e.g., SEO, Fitness, Finance' });
  kwWrap.style.flex = '2'; kwWrap.style.minWidth = '200px'; kwWrap.style.marginBottom = '0';

  const typeSelect = GDI.createSelect({
    label: 'Campaign Type',
    options: [
      { value: 'guest_post', label: '✍️ Guest Posting' },
      { value: 'resource', label: '📚 Resource Pages' },
      { value: 'links', label: '🔗 Link Pages' },
      { value: 'sponsored', label: '💰 Sponsored Posts' },
      { value: 'custom', label: '⚙️ Custom Search String' }
    ]
  });
  typeSelect.wrapper.style.flex = '1.5'; typeSelect.wrapper.style.minWidth = '150px'; typeSelect.wrapper.style.marginBottom = '0';

  const tldSelect = GDI.createSelect({
    label: 'Domain Filter (TLD)',
    options: [
      { value: '', label: 'Any Domain' },
      { value: 'site:.edu', label: '🎓 .EDU (Universities)' },
      { value: 'site:.gov', label: '🏛️ .GOV (Government)' },
      { value: 'site:.org', label: '🌍 .ORG (Non-Profits)' }
    ],
    defaultValue: ''
  });
  tldSelect.wrapper.style.flex = '1'; tldSelect.wrapper.style.minWidth = '140px'; tldSelect.wrapper.style.marginBottom = '0';

  const countrySelect = GDI.createSelect({
    label: 'Target Country',
    options: [
      { value: 'us', label: '🇺🇸 United States' },
      { value: 'gb', label: '🇬🇧 United Kingdom' },
      { value: 'ca', label: '🇨🇦 Canada' },
      { value: 'au', label: '🇦🇺 Australia' },
      { value: 'in', label: '🇮🇳 India' },
      { value: 'ph', label: '🇵🇭 Philippines' },
      { value: 'sg', label: '🇸🇬 Singapore' },
      { value: '', label: '🌍 Global (Default)' }
    ],
    defaultValue: 'us'
  });
  countrySelect.wrapper.style.flex = '1'; countrySelect.wrapper.style.minWidth = '140px'; countrySelect.wrapper.style.marginBottom = '0';

  const engineSelect = GDI.createSelect({
    label: 'Scraping Engine',
    options: [
      { value: 'scraperapi', label: '🚀 ScraperAPI (Best for Google)' },
      { value: 'firecrawl', label: '🔥 Firecrawl' },
      { value: 'local', label: '💻 Local Browser (Ghost Tab)' }
    ],
    defaultValue: 'scraperapi'
  });
  engineSelect.wrapper.style.flex = '1.5'; engineSelect.wrapper.style.minWidth = '180px'; engineSelect.wrapper.style.marginBottom = '0';

  const { wrapper: countWrap, input: countInput } = GDI.createInputField({ label: 'Max Results', type: 'number', defaultValue: '50', min: 10, max: 200 });
  countWrap.style.flex = '0.8'; countWrap.style.minWidth = '80px'; countWrap.style.marginBottom = '0';

  configRow.append(kwWrap, typeSelect.wrapper, tldSelect.wrapper, countrySelect.wrapper, engineSelect.wrapper, countWrap);
  content.appendChild(GDI.createSection('⚙️ Scraper Settings', [configRow]));

  // --- STATUS & ACTIONS ---
  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginBottom: '16px', alignItems: 'center', flexShrink: '0' } });
  const startBtn = GDI.createButton('🚀 Start Scraping', startScraping, { variant: 'primary', fullWidth: false });
  const stopBtn = GDI.createButton('⏹ Stop', stopScraping, { variant: 'danger', fullWidth: false });
  stopBtn.style.display = 'none';

  const statusText = GDI.createElement('div', { styles: { flex: '1', fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-muted)', textAlign: 'right' }, text: 'Ready to scrape. Enter a keyword.' });

  actionRow.append(startBtn, stopBtn, statusText);
  content.appendChild(actionRow);

  const filterBar=GDI.createElement('div',{attrs:{className:'adv-toolbar'}});
  const search=GDI.createElement('input',{attrs:{type:'search',placeholder:'Filter captured domains, URLs or titles','aria-label':'Filter prospects'},styles:{flex:'1',minWidth:'150px',padding:'8px 10px',background:'var(--gdi-surface)',border:'1px solid var(--gdi-border)',color:'var(--gdi-text-primary)'}});const resultCount=GDI.createElement('span',{attrs:{'aria-live':'polite'}});filterBar.append(search,resultCount);content.append(filterBar);search.addEventListener('input',renderTable);
  // --- RESULTS TABLE ---
  const tableWrap = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', border: '1px solid var(--gdi-border)', borderRadius: window.DESIGN_TOKENS.radii.md, background: 'var(--gdi-surface)' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(tableWrap);

  // --- EXPORT ROW ---
  const exportRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' } });
  const exportCsvBtn = GDI.createButton('📊 Export CSV', exportCsv, { variant: 'secondary' });
  const sendToCrmBtn = GDI.createButton('✅ Send to CRM (Approved)', sendToCrm, { variant: 'success' });
  exportRow.append(exportCsvBtn, sendToCrmBtn);
  content.appendChild(exportRow);

  // --- LOGIC ---
  let isScraping = false;let runId=0;let closed=false;
  let results = [];
  let scrapedDomains = new Set();

  const footprints = {
    'guest_post': '"{kw}" "write for us" OR "guest post" OR "submit article" {tld}',
    'resource': '"{kw}" inurl:resources OR intitle:resources OR "helpful resources" {tld}',
    'links': '"{kw}" "useful links" OR inurl:links {tld}',
    'sponsored': '"{kw}" "sponsored post" OR "this is a sponsored post" {tld}',
    'custom': '{kw} {tld}'
  };

  const excludeDomains = ['google.com', 'facebook.com', 'twitter.com', 'instagram.com', 'youtube.com', 'linkedin.com', 'pinterest.com', 'reddit.com', 'quora.com', 'amazon.com'];

  function renderTable() {
    const filtered=results.filter(r=>`${r.domain} ${r.url} ${r.title}`.toLowerCase().includes(search.value.trim().toLowerCase()));resultCount.textContent=`${filtered.length} of ${results.length} prospects`;exportCsvBtn.disabled=!results.length;sendToCrmBtn.disabled=!results.length;
    tableWrap.innerHTML = '';
    if (filtered.length === 0) {
      tableWrap.innerHTML = '<div style="padding:40px; text-align:center; color:var(--gdi-text-muted);">No prospects found yet.</div>';
      return;
    }

    const table = GDI.createElement('table', { styles: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' } });
    const thead = GDI.createElement('thead');
    thead.innerHTML = '<tr style="background:var(--gdi-surface-secondary); position:sticky; top:0;"><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">#</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">Domain</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">URL</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">Title</th></tr>';
    table.appendChild(thead);

    const tbody = GDI.createElement('tbody');
    filtered.forEach((r, i) => {
      const tr = GDI.createElement('tr', { styles: { borderBottom: '1px solid var(--gdi-border-light)' } });
      tr.innerHTML = `
        <td style="padding:10px; color:var(--gdi-text-muted);">${i + 1}</td>
        <td style="padding:10px; font-weight:bold; color:var(--gdi-primary);">${GDI.escapeHtml(r.domain)}</td>
        <td style="padding:10px; max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><a href="${GDI.escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--gdi-text-secondary); text-decoration:none;">${GDI.escapeHtml(r.url)}</a></td>
        <td style="padding:10px; max-width:300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--gdi-text-primary);">${GDI.escapeHtml(r.title)}</td>
      `;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableWrap.appendChild(table);
  }

  function stopScraping() {
    isScraping = false;runId++;
    startBtn.style.display = 'block';
    stopBtn.style.display = 'none';
    statusText.textContent = `Stopped. Found ${results.length} targets.`;
  }

  async function startScraping() {
    if(isScraping||closed)return;const token=++runId;
    const kw = kwInput.value.trim();
    if (!kw) { GDI.showNotification('Enter a keyword first!', 'warning'); return; }

    chrome.storage.sync.get({ firecrawlApiKey: '', scraperApiKey: '' }, async (settings) => {
      if(token!==runId||closed)return;
      const fcKey = settings.firecrawlApiKey.trim();
      const scKey = settings.scraperApiKey.trim();
      const engine = engineSelect.select.value;

      if (engine === 'scraperapi' && !scKey) {
          GDI.showNotification('ScraperAPI Key missing! Add it in Settings.', 'error');
          return;
      }
      if (engine === 'firecrawl' && !fcKey) {
          GDI.showNotification('Firecrawl API Key missing! Add it in Settings.', 'error');
          return;
      }

      isScraping = true;
      results = [];
      scrapedDomains.clear();
      renderTable();

      startBtn.style.display = 'none';
      stopBtn.style.display = 'block';

      const targetCount = Math.max(10,Math.min(200,parseInt(countInput.value)||50));
      const tld = tldSelect.select.value;
      const queryTemplate = footprints[typeSelect.select.value];
      const searchQuery = queryTemplate.replace(/\{kw\}/g, kw).replace(/\{tld\}/g, tld).replace(/\s+/g, ' ').trim();
      const countryCode = countrySelect.select.value;

      statusText.textContent = `Scraping Google for: ${searchQuery}`;
      
      let page = 0;
      
      while (token===runId && isScraping && results.length < targetCount && page < 5) {
        // ScraperAPI can fetch up to 100 results securely at a time
        const numResults = engine === 'scraperapi' ? 100 : 50; 
        const startParam = page * numResults;
        const glParam = countryCode ? `&gl=${countryCode}` : '';
        const url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}&num=${numResults}&start=${startParam}${glParam}&hl=en&pws=0`;
        
        try {
          statusText.innerHTML = `Fetching page ${page + 1}... <span style="color:var(--gdi-primary)">(${results.length}/${targetCount} found)</span>`;
          
          let response;
          
          if (engine === 'scraperapi') {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchScraperApi', url: url, apiKey: scKey, countryCode: countryCode }, resolve);
            });
          } else if (engine === 'firecrawl') {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchFirecrawl', url: url, apiKey: fcKey }, resolve);
            });
          } else {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchHtml', url: url }, resolve);
            });
          }

          if(token!==runId||closed)return;
          if (!response || !response.success) {
            if (response?.error === 'CAPTCHA_REQUIRED') {
              GDI.showNotification('Google blocked the request. Please solve the CAPTCHA in the new tab, then try again.', 'error');
              stopScraping();
              break;
            } else if (response?.error === 'CONSENT_REQUIRED') {
              GDI.showNotification('Google requires Cookie Consent. Please accept it in the new tab, then try again.', 'warning');
              stopScraping();
              break;
            } else {
              throw new Error(response?.error || 'Failed to fetch');
            }
          }

          const parser = new DOMParser();
          const doc = parser.parseFromString(response.html, 'text/html');

          // 1. Universal Block Detection
          if (response.html.includes('detected unusual traffic') || doc.querySelector('form[action*="CaptchaRedirect"]')) {
            GDI.showNotification('Google triggered a CAPTCHA. Please try again later or use ScraperAPI.', 'error');
            stopScraping();
            break;
          }

          // 2. UNIVERSAL LINK EXTRACTION (Works on Desktop, Mobile, and Raw HTML from APIs)
          let extractedLinks = [];
          
          doc.querySelectorAll('a[href]').forEach(link => {
              let href = link.getAttribute('href');
              if (!href || (href.startsWith('/') && !href.startsWith('/url?'))) return;
              if (href.includes('google.com') && !href.startsWith('/url?')) return;
              
              let titleEl = link.querySelector('h3, div[role="heading"]');
              if (!titleEl && link.parentElement) {
                  titleEl = link.parentElement.querySelector('h3, div[role="heading"]');
              }
              
              if (titleEl && titleEl.textContent.trim() && titleEl.textContent.trim() !== 'More results') {
                  extractedLinks.push({ link, titleEl });
              }
          });
          
          if (extractedLinks.length === 0) {
            statusText.textContent = `No results found on page ${page + 1}. Stopping.`;
            break; 
          }

          extractedLinks.forEach(({link, titleEl}) => {
              if(results.length>=targetCount)return;
              let href = link.getAttribute('href');
              
              if (href.startsWith('/url?q=')) {
                href = decodeURIComponent(href.split('/url?q=')[1].split('&')[0]);
              }
              
              if (href.startsWith('http') && !href.includes('google.com')) {
                  try {
                    const urlObj = new URL(href);
                    const domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();
                    
                    if (!excludeDomains.some(d => domain.includes(d)) && !scrapedDomains.has(domain)) {
                      scrapedDomains.add(domain);
                      results.push({
                        domain: domain,
                        url: href,
                        title: titleEl.textContent.trim()
                      });
                    }
                  } catch(e) {}
              }
          });

          renderTable();
          page++;
          
          if (isScraping && results.length < targetCount) {
            // Scraper API handles rotation, so we can go faster. Local requires a slower delay.
            const delayTime = engine === 'scraperapi' ? 500 : (engine === 'firecrawl' ? 1000 : 3000 + Math.random() * 2000);
            await new Promise(r => setTimeout(r, delayTime));
          }

        } catch (error) {
          if(token!==runId||closed)return;
          console.error('Scraping error:', error);
          GDI.showNotification('Error during scraping. See console.', 'error');
          stopScraping();
          break;
        }
      }

      if(token!==runId||closed)return;
      if (isScraping) stopScraping();
      statusText.textContent = `✅ Finished! Found ${results.length} unique targets.`;
    });
  }

  function exportCsv() {
    if (results.length === 0) return;
    let csv = 'Domain,URL,Title\n';
    results.forEach(r => {
      csv += [r.domain,r.url,r.title].map(advancedCsvCell).join(',')+'\n';
    });
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a'); a.href = url; a.download = `auto-prospects-${Date.now()}.csv`; triggerDownloadAnchor(a);setTimeout(()=>URL.revokeObjectURL(url),5000);
    GDI.showNotification('CSV Exported!', 'success');
  }

  function sendToCrm() {
    if (results.length === 0) return;
    chrome.storage.local.get(['approvedSites','pbnBlacklist','linktoolDB','outreachedSites','closedDeals'], (res) => {
      if(chrome.runtime.lastError){GDI.showNotification('Could not read CRM records.','error');return;}
      const norm=v=>String(v||'').trim().toLowerCase().replace(/^www\./,'');
      const known=new Set([...Object.keys(res.linktoolDB||{}),...(res.outreachedSites||[]).map(r=>r.domain),...(res.closedDeals||[]).map(r=>r.domain),...(res.approvedSites||[]).map(r=>r.domain),...(res.pbnBlacklist||[]).map(r=>typeof r==='string'?r:r.domain)].map(norm));
      const approved = res.approvedSites || [];
      const pbn = (res.pbnBlacklist || []).map(i => typeof i === 'string' ? i : i.domain);
      
      let added = 0;
      let skipped = 0;
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

      results.forEach(r => {
        if (known.has(norm(r.domain))) { skipped++; return; }
        if (!approved.some(a => a.domain === r.domain)) {
          approved.push({ domain: r.domain, emails: 'No email found', date: dateStr, status: 'Pending' });
          added++;known.add(norm(r.domain));
        }
      });

      chrome.storage.local.set({ approvedSites: approved }, () => {
        if(chrome.runtime.lastError){GDI.showNotification('CRM save failed.','error');return;}GDI.showNotification(`${added} targets sent to CRM! (${skipped} already in CRM)`, 'success');
      });
    });
  }

  renderTable();advancedWorkspaceModal('Auto Prospect Scraper', content, { width: '1050px', maxWidth: '95vw',onClose:()=>{closed=true;stopScraping();} });
}

// ==================== TOOL: SOCIAL MEDIA SCHEDULER ====================

function toolSocialScheduler() {
  const STORAGE_KEY = 'socialSchedule';

  const PLATFORM = {
    twitter:   { label: '🐦 X (Twitter)', short: '🐦 X', limit: 280, launch: 'https://twitter.com/intent/tweet' },
    linkedin:  { label: '💼 LinkedIn', short: '💼 LinkedIn', limit: 3000, launch: 'https://www.linkedin.com/feed/' },
    facebook:  { label: '📘 Facebook', short: '📘 Facebook', limit: 63206, launch: 'https://www.facebook.com/' },
    instagram: { label: '📸 Instagram', short: '📸 Instagram', limit: 2200, launch: 'https://www.instagram.com/' }
  };

  const platformOptions = Object.entries(PLATFORM).map(([value, cfg]) => ({
    value,
    label: cfg.label
  }));

  const content = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexDirection: 'column',
      height: '85vh',
      overflow: 'hidden',
      background: 'var(--gdi-surface)'
    }
  });

  content.appendChild(GDI.createToolHeader(
    '🗓️ Social Media Scheduler Pro',
    'Plan, generate, organize, launch, and track your social media content calendar.',
    'var(--gdi-primary-gradient)'
  ));

  // Responsive layout: columns sit side-by-side on wide screens and wrap on smaller screens.
  const layout = GDI.createElement('div', {
    styles: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '20px',
      flex: '1',
      overflowY: 'auto',
      minHeight: '0',
      paddingRight: '4px'
    },
    attrs: { className: 'gdi-scrollbar adv-flex-layout' }
  });

  const leftCol = GDI.createElement('div', {
    styles: {
      flex: '1 1 340px',
      minWidth: '300px',
      maxWidth: '430px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignSelf: 'flex-start'
    }
  });

  const rightCol = GDI.createElement('div', {
    styles: {
      flex: '2 1 520px',
      minWidth: '340px',
      minHeight: '560px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      overflow: 'hidden'
    }
  });

  // ---------- Utilities ----------
  let posts = [];

  function makeId(prefix = 'post') {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return `${prefix}_${window.crypto.randomUUID()}`;
    }
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }

  function toLocalInputValue(date) {
    const d = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(d.getTime())) return '';
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().slice(0, 16);
  }

  function getDefaultScheduleTime() {
    const d = new Date();
    d.setHours(d.getHours() + 1, 0, 0, 0);
    return toLocalInputValue(d);
  }

  function getIntervalMs(val) {
    const num = parseInt(val, 10);
    if (!Number.isFinite(num)) return 24 * 60 * 60 * 1000;
    if (val.endsWith('m')) return num * 60 * 1000;
    if (val.endsWith('h')) return num * 60 * 60 * 1000;
    if (val.endsWith('d')) return num * 24 * 60 * 60 * 1000;
    return 24 * 60 * 60 * 1000;
  }

  function getSafeMediaUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try {
      const url = new URL(raw);
      if (!['http:', 'https:'].includes(url.protocol)) return '';
      return url.href;
    } catch (e) {
      return '';
    }
  }

  function validateMedia(value) {
    const raw = String(value || '').trim();
    if (!raw) return true;
    if (!getSafeMediaUrl(raw)) {
      GDI.showNotification('Media must be a valid http:// or https:// URL.', 'warning');
      return false;
    }
    return true;
  }

  function validateText(platform, value, showToast = true) {
    const text = String(value || '').trim();
    if (!text) {
      if (showToast) GDI.showNotification('Please enter post content.', 'warning');
      return false;
    }

    const limit = PLATFORM[platform]?.limit || 3000;
    if (text.length > limit) {
      if (showToast) {
        GDI.showNotification(
          `Post is ${text.length - limit} characters over the ${PLATFORM[platform]?.label || platform} limit.`,
          'warning'
        );
      }
      return false;
    }
    return true;
  }

  function validateFutureDate(dateStr, allowPast = false) {
    if (!dateStr) {
      GDI.showNotification('Please choose a schedule date and time.', 'warning');
      return false;
    }

    const time = new Date(dateStr).getTime();
    if (Number.isNaN(time)) {
      GDI.showNotification('Invalid schedule date.', 'warning');
      return false;
    }

    if (!allowPast && time < Date.now() - 60000) {
      GDI.showNotification('Schedule time must be in the future.', 'warning');
      return false;
    }

    return true;
  }

  function normalizeStoredPost(p) {
    if (!p || typeof p !== 'object') return null;

    const platform = PLATFORM[p.platform] ? p.platform : 'twitter';
    const text = String(p.text || '').trim();
    if (!text) return null;

    const date = p.date && !Number.isNaN(new Date(p.date).getTime())
      ? p.date
      : getDefaultScheduleTime();

    return {
      id: String(p.id || makeId('post')),
      platform,
      text,
      media: String(p.media || '').trim(),
      date,
      status: p.status === 'published' ? 'published' : 'scheduled',
      created: p.created || new Date().toISOString(),
      publishedAt: p.publishedAt || null,
      source: ['single', 'bulk', 'ai', 'duplicate', 'restore'].includes(p.source) ? p.source : 'single'
    };
  }

  function clipToPlatform(text, platform) {
    const limit = PLATFORM[platform]?.limit || 3000;
    const clean = String(text || '').trim();
    if (clean.length <= limit) return clean;
    return clean.slice(0, Math.max(1, limit - 1)).trimEnd() + '…';
  }

  function getPostState(post) {
    if (post.status === 'published') {
      return {
        key: 'published',
        label: 'PUBLISHED',
        color: 'var(--gdi-success)',
        bg: 'var(--gdi-success-light)'
      };
    }

    const time = new Date(post.date).getTime();
    if (!Number.isNaN(time) && time < Date.now()) {
      return {
        key: 'overdue',
        label: 'OVERDUE',
        color: 'var(--gdi-warning)',
        bg: 'var(--gdi-warning-light)'
      };
    }

    return {
      key: 'scheduled',
      label: 'SCHEDULED',
      color: 'var(--gdi-primary)',
      bg: 'var(--gdi-primary-light)'
    };
  }

  function hasConflict(platform, date, ignoreId = null) {
    const target = new Date(date).getTime();
    if (Number.isNaN(target)) return false;

    return posts.some(p => {
      if (p.id === ignoreId || p.status === 'published' || p.platform !== platform) return false;
      const t = new Date(p.date).getTime();
      return !Number.isNaN(t) && Math.abs(t - target) < 60000;
    });
  }

  function savePosts(callback) {
    chrome.storage.local.set({ [STORAGE_KEY]: posts }, () => {
      if (chrome.runtime.lastError) {
        GDI.showNotification(`Could not save calendar: ${chrome.runtime.lastError.message}`, 'error');
        return;
      }
      if (typeof callback === 'function') callback();
    });
  }

  function sortPosts() {
    posts.sort((a, b) => {
      if (a.status !== b.status) {
        if (a.status === 'scheduled') return -1;
        if (b.status === 'scheduled') return 1;
      }
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
  }

  // ---------- Shared options ----------
  const freqOptions = [
    { value: '15m', label: 'Every 15 Mins' },
    { value: '30m', label: 'Every 30 Mins' },
    { value: '1h', label: 'Hourly' },
    { value: '3h', label: 'Every 3 Hours' },
    { value: '12h', label: 'Every 12 Hours' },
    { value: '1d', label: 'Daily' },
    { value: '2d', label: 'Every 2 Days' },
    { value: '7d', label: 'Weekly' }
  ];

  // ---------- Left tabs ----------
  const tabRow = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '4px',
      background: 'var(--gdi-surface-secondary)',
      padding: '6px',
      borderRadius: window.DESIGN_TOKENS.radii.md
    }
  });

  const btnSingle = GDI.createButton('1️⃣ Single', () => switchTab('single'), {
    variant: 'ghost', size: 'sm', fullWidth: false
  });
  const btnManual = GDI.createButton('📥 Bulk', () => switchTab('manual'), {
    variant: 'ghost', size: 'sm', fullWidth: false
  });
  const btnAI = GDI.createButton('🪄 AI Bulk', () => switchTab('ai'), {
    variant: 'ghost', size: 'sm', fullWidth: false
  });

  [btnSingle, btnManual, btnAI].forEach(btn => btn.style.flex = '1');
  tabRow.append(btnSingle, btnManual, btnAI);
  leftCol.appendChild(tabRow);

  // ---------- 1. Single post ----------
  const formSection = GDI.createSection('📝 Draft Single Post', []);

  const platformSelect = GDI.createSelect({
    label: 'Platform',
    options: platformOptions,
    defaultValue: 'twitter'
  });

  const { wrapper: textWrap, textarea: textInput } = GDI.createTextarea({
    label: 'Post Content',
    rows: 6,
    placeholder: 'Write your post here...'
  });

  const charCount = GDI.createElement('div', {
    styles: {
      fontSize: '11px',
      textAlign: 'right',
      marginTop: '4px',
      fontWeight: 'bold',
      color: 'var(--gdi-text-muted)'
    }
  });
  textWrap.appendChild(charCount);

  function updateCount() {
    const platform = platformSelect.select.value;
    const len = textInput.value.length;
    const max = PLATFORM[platform]?.limit || 3000;
    const remaining = max - len;

    charCount.textContent = remaining >= 0
      ? `${len.toLocaleString()} / ${max.toLocaleString()} chars · ${remaining.toLocaleString()} left`
      : `${len.toLocaleString()} / ${max.toLocaleString()} chars · ${Math.abs(remaining).toLocaleString()} over`;

    charCount.style.color = remaining < 0
      ? 'var(--gdi-error)'
      : remaining < Math.min(50, max * 0.1)
        ? 'var(--gdi-warning)'
        : 'var(--gdi-text-muted)';
  }

  textInput.addEventListener('input', updateCount);
  platformSelect.select.addEventListener('change', updateCount);

  const { wrapper: mediaWrap, input: mediaInput } = GDI.createInputField({
    label: 'Link / Media URL (Optional)',
    placeholder: 'https://example.com/page-or-image'
  });

  const dateWrap = GDI.createElement('div', { styles: { marginBottom: '16px' } });
  const dateLabel = GDI.createElement('label', {
    styles: {
      display: 'block',
      fontSize: '12px',
      fontWeight: 'bold',
      color: 'var(--gdi-text-primary)',
      marginBottom: '6px'
    },
    text: 'Schedule Date & Time · Local time'
  });
  const dateInput = document.createElement('input');
  dateInput.type = 'datetime-local';
  dateInput.value = getDefaultScheduleTime();
  dateInput.min = toLocalInputValue(new Date());
  dateInput.style.cssText = 'width:100%;box-sizing:border-box;padding:10px 14px;border-radius:8px;border:1.5px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);font-family:var(--gdi-font-sans);outline:none;';
  dateWrap.append(dateLabel, dateInput);

  const btnRowForms = GDI.createElement('div', {
    styles: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  });

  const saveBtn = GDI.createButton('🗓️ Schedule', () => savePost(), { variant: 'primary' });
  const postNowBtn = GDI.createButton('🚀 Launch Now', () => {
    const platform = platformSelect.select.value;
    const postText = textInput.value.trim();
    const media = mediaInput.value.trim();

    if (!validateText(platform, postText) || !validateMedia(media)) return;
    postDirectly(platform, postText, media);
  }, { variant: 'success' });

  btnRowForms.append(saveBtn, postNowBtn);
  formSection.append(platformSelect.wrapper, textWrap, mediaWrap, dateWrap, btnRowForms);

  // ---------- 2. Manual bulk ----------
  const manualSection = GDI.createSection('📥 Manual Bulk Import', []);
  manualSection.style.display = 'none';

  const mbPlatform = GDI.createSelect({
    label: 'Target Platform',
    options: platformOptions,
    defaultValue: 'twitter'
  });

  const { wrapper: mbTextWrap, textarea: mbTextInput } = GDI.createTextarea({
    label: 'Paste Posts',
    rows: 8,
    placeholder: 'Post 1...\n\nPost 2...\n\nPost 3...'
  });

  const mbSplitMode = GDI.createSelect({
    label: 'How posts are separated',
    options: [
      { value: 'blank', label: 'Blank line = new post' },
      { value: 'line', label: 'Each line = new post' }
    ],
    defaultValue: 'blank'
  });

  const mbRow1 = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }
  });

  const mbInterval = GDI.createSelect({
    label: 'Frequency',
    options: freqOptions,
    defaultValue: '1d'
  });
  mbInterval.wrapper.style.flex = '1';
  mbInterval.wrapper.style.minWidth = '140px';
  mbInterval.wrapper.style.marginBottom = '0';

  const mbDateWrap = GDI.createElement('div', {
    styles: { flex: '1', minWidth: '170px', marginBottom: '0' }
  });
  const mbDateLabel = GDI.createElement('label', {
    styles: {
      display: 'block',
      fontSize: '12px',
      fontWeight: 'bold',
      color: 'var(--gdi-text-primary)',
      marginBottom: '6px'
    },
    text: 'Start Date · Local time'
  });
  const mbDateInput = document.createElement('input');
  mbDateInput.type = 'datetime-local';
  mbDateInput.value = getDefaultScheduleTime();
  mbDateInput.min = toLocalInputValue(new Date());
  mbDateInput.style.cssText = 'width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1.5px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);font-family:var(--gdi-font-sans);outline:none;';
  mbDateWrap.append(mbDateLabel, mbDateInput);

  mbRow1.append(mbInterval.wrapper, mbDateWrap);

  const runMbBtn = GDI.createButton('📥 Import & Auto-Schedule', () => runManualBulkScheduler(), {
    variant: 'primary',
    fullWidth: true
  });

  manualSection.append(
    mbPlatform.wrapper,
    mbTextWrap,
    mbSplitMode.wrapper,
    mbRow1,
    runMbBtn
  );

  // ---------- 3. AI bulk ----------
  const aiSection = GDI.createSection('🪄 AI Auto-Scheduler', []);
  aiSection.style.display = 'none';
  aiSection.style.background = 'var(--gdi-surface-secondary)';
  aiSection.style.border = '1px dashed var(--gdi-primary)';

  const aiPlatform = GDI.createSelect({
    label: 'Target Platform',
    options: platformOptions,
    defaultValue: 'twitter'
  });

  const { wrapper: aiTopicWrap, textarea: aiTopicInput } = GDI.createTextarea({
    label: 'Topic & Instructions',
    rows: 4,
    placeholder: 'e.g., Create actionable posts about local SEO for small business owners.'
  });

  const aiTone = GDI.createSelect({
    label: 'Tone',
    options: [
      { value: 'professional and clear', label: 'Professional' },
      { value: 'friendly and conversational', label: 'Friendly' },
      { value: 'bold and punchy', label: 'Bold / Punchy' },
      { value: 'educational and practical', label: 'Educational' },
      { value: 'thought-provoking', label: 'Thought Leadership' }
    ],
    defaultValue: 'professional and clear'
  });

  const aiRow1 = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }
  });

  const aiCount = GDI.createSelect({
    label: 'Quantity',
    options: [
      { value: '3', label: '3 Posts' },
      { value: '5', label: '5 Posts' },
      { value: '10', label: '10 Posts' },
      { value: '30', label: '30 Posts (1 Month)' }
    ],
    defaultValue: '5'
  });

  const aiInterval = GDI.createSelect({
    label: 'Frequency',
    options: freqOptions,
    defaultValue: '1d'
  });

  aiCount.wrapper.style.flex = '1';
  aiInterval.wrapper.style.flex = '1';
  aiRow1.append(aiCount.wrapper, aiInterval.wrapper);

  const aiDateWrap = GDI.createElement('div', { styles: { marginBottom: '16px' } });
  const aiDateLabel = GDI.createElement('label', {
    styles: {
      display: 'block',
      fontSize: '12px',
      fontWeight: 'bold',
      color: 'var(--gdi-text-primary)',
      marginBottom: '6px'
    },
    text: 'Start Date & Time · Local time'
  });
  const aiDateInput = document.createElement('input');
  aiDateInput.type = 'datetime-local';
  aiDateInput.value = getDefaultScheduleTime();
  aiDateInput.min = toLocalInputValue(new Date());
  aiDateInput.style.cssText = 'width:100%;box-sizing:border-box;padding:10px 14px;border-radius:8px;border:1.5px solid var(--gdi-primary);background:var(--gdi-surface);color:var(--gdi-text-primary);font-family:var(--gdi-font-sans);outline:none;';
  aiDateWrap.append(aiDateLabel, aiDateInput);

  const runAIBtn = GDI.createButton('🪄 Generate & Schedule', () => runAIAutoScheduler(), {
    variant: 'primary',
    fullWidth: true
  });

  aiSection.append(
    aiPlatform.wrapper,
    aiTopicWrap,
    aiTone.wrapper,
    aiRow1,
    aiDateWrap,
    runAIBtn
  );

  function switchTab(tab) {
    const config = [
      [btnSingle, 'single', formSection],
      [btnManual, 'manual', manualSection],
      [btnAI, 'ai', aiSection]
    ];

    config.forEach(([button, id, section]) => {
      const active = tab === id;
      button.style.background = active ? 'var(--gdi-surface)' : 'transparent';
      button.style.color = active ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      button.style.borderColor = active ? 'var(--gdi-border)' : 'transparent';
      section.style.display = active ? 'block' : 'none';
    });
  }

  switchTab('single');
  leftCol.append(formSection, manualSection, aiSection);

  // ---------- Right-side stats ----------
  const statsRow = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, minmax(90px, 1fr))',
      gap: '8px',
      flexShrink: '0'
    }
  });

  function createStat(label, icon) {
    const wrap = GDI.createElement('div', {
      styles: {
        background: 'var(--gdi-surface)',
        border: '1px solid var(--gdi-border)',
        borderRadius: window.DESIGN_TOKENS.radii.md,
        padding: '10px 12px',
        minWidth: '0'
      }
    });

    const value = GDI.createElement('div', {
      styles: {
        fontSize: '20px',
        fontWeight: '800',
        color: 'var(--gdi-text-primary)',
        lineHeight: '1.1'
      },
      text: '0'
    });

    const caption = GDI.createElement('div', {
      styles: {
        marginTop: '4px',
        fontSize: '10px',
        fontWeight: '700',
        color: 'var(--gdi-text-muted)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      },
      text: `${icon} ${label}`
    });

    wrap.append(value, caption);
    statsRow.appendChild(wrap);
    return value;
  }

  const totalStat = createStat('Total', '🗂️');
  const upcomingStat = createStat('Upcoming', '⏰');
  const overdueStat = createStat('Overdue', '⚠️');
  const publishedStat = createStat('Published', '✅');

  // ---------- Calendar shell ----------
  const listSection = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '0',
      background: 'var(--gdi-surface)',
      border: '1px solid var(--gdi-border)',
      borderRadius: window.DESIGN_TOKENS.radii.xl,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
    }
  });

  const listHeader = GDI.createElement('div', {
    styles: {
      padding: '14px 16px',
      background: 'var(--gdi-surface-secondary)',
      borderBottom: '1px solid var(--gdi-border)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '10px',
      flexWrap: 'wrap'
    }
  });

  listHeader.appendChild(GDI.createElement('h3', {
    styles: {
      margin: '0',
      fontSize: '15px',
      fontWeight: 'bold',
      color: 'var(--gdi-text-primary)'
    },
    text: '📅 Content Calendar'
  }));

  const headerActions = GDI.createElement('div', {
    styles: { display: 'flex', gap: '6px', flexWrap: 'wrap' }
  });

  const exportCsvBtn = GDI.createButton('📊 CSV', () => exportSchedule(), {
    variant: 'secondary', size: 'sm', fullWidth: false
  });
  const backupBtn = GDI.createButton('💾 Backup', () => exportBackup(), {
    variant: 'secondary', size: 'sm', fullWidth: false
  });
  const restoreBtn = GDI.createButton('📂 Restore', () => backupInput.click(), {
    variant: 'secondary', size: 'sm', fullWidth: false
  });
  const clearBtn = GDI.createButton('🗑️ Clear', () => clearSchedule(), {
    variant: 'danger', size: 'sm', fullWidth: false
  });

  headerActions.append(exportCsvBtn, backupBtn, restoreBtn, clearBtn);
  listHeader.appendChild(headerActions);

  const backupInput = document.createElement('input');
  backupInput.type = 'file';
  backupInput.accept = 'application/json,.json';
  backupInput.style.display = 'none';
  backupInput.addEventListener('change', restoreBackup);

  // ---------- Filters ----------
  const filterBar = GDI.createElement('div', {
    styles: {
      padding: '10px 14px',
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      borderBottom: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface)'
    }
  });

  const searchInput = GDI.createElement('input', {
    attrs: {
      type: 'search',
      placeholder: '🔎 Search posts...'
    },
    styles: {
      flex: '2 1 180px',
      minWidth: '150px',
      padding: '8px 10px',
      borderRadius: '8px',
      border: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-primary)',
      outline: 'none',
      fontSize: '12px'
    }
  });

  const platformFilter = GDI.createElement('select', {
    styles: {
      flex: '1 1 130px',
      minWidth: '120px',
      padding: '8px',
      borderRadius: '8px',
      border: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-primary)',
      fontSize: '12px'
    }
  });
  [
    ['all', 'All platforms'],
    ['twitter', 'X'],
    ['linkedin', 'LinkedIn'],
    ['facebook', 'Facebook'],
    ['instagram', 'Instagram']
  ].forEach(([value, label]) => {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = label;
    platformFilter.appendChild(opt);
  });

  const statusFilter = GDI.createElement('select', {
    styles: {
      flex: '1 1 130px',
      minWidth: '120px',
      padding: '8px',
      borderRadius: '8px',
      border: '1px solid var(--gdi-border)',
      background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-primary)',
      fontSize: '12px'
    }
  });
  [
    ['all', 'All statuses'],
    ['scheduled', 'Scheduled'],
    ['overdue', 'Overdue'],
    ['published', 'Published']
  ].forEach(([value, label]) => {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = label;
    statusFilter.appendChild(opt);
  });

  searchInput.addEventListener('input', renderPosts);
  platformFilter.addEventListener('change', renderPosts);
  statusFilter.addEventListener('change', renderPosts);

  filterBar.append(searchInput, platformFilter, statusFilter);

  const postsContainer = GDI.createElement('div', {
    styles: {
      flex: '1',
      minHeight: '0',
      overflowY: 'auto',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  listSection.append(listHeader, backupInput, filterBar, postsContainer);
  rightCol.append(statsRow, listSection);

  layout.append(leftCol, rightCol);
  content.appendChild(layout);

  // ---------- Launch helpers ----------
  function postDirectly(platform, text, media) {
    const safeMedia = getSafeMediaUrl(media);
    let targetUrl = PLATFORM[platform]?.launch || '';

    if (platform === 'twitter') {
      const params = new URLSearchParams();
      params.set('text', text);
      if (safeMedia) params.set('url', safeMedia);
      targetUrl = `https://twitter.com/intent/tweet?${params.toString()}`;
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (platform === 'linkedin' && safeMedia) {
      targetUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(safeMedia)}`;
    } else if (platform === 'facebook' && safeMedia) {
      targetUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(safeMedia)}`;
    }

    // Open while the click is still a user gesture, then copy the caption.
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    GDI.copyToClipboard(text)
      .then(() => {
        GDI.showNotification(
          `Caption copied. Paste it into ${PLATFORM[platform]?.label || platform}.`,
          'success'
        );
      })
      .catch(() => {
        GDI.showNotification('Platform opened. Copy the caption manually if needed.', 'info');
      });
  }

  // ---------- Create / bulk ----------
  function savePost() {
    const platform = platformSelect.select.value;
    const postText = textInput.value.trim();
    const media = mediaInput.value.trim();
    const date = dateInput.value;

    if (!validateText(platform, postText) || !validateMedia(media) || !validateFutureDate(date)) return;

    if (hasConflict(platform, date)) {
      const proceed = confirm('Another scheduled post exists for this platform at the same time. Schedule anyway?');
      if (!proceed) return;
    }

    posts.push({
      id: makeId('post'),
      platform,
      text: postText,
      media: getSafeMediaUrl(media),
      date,
      status: 'scheduled',
      created: new Date().toISOString(),
      publishedAt: null,
      source: 'single'
    });

    savePosts(() => {
      GDI.showNotification('✅ Post scheduled successfully!', 'success');
      textInput.value = '';
      mediaInput.value = '';
      dateInput.value = getDefaultScheduleTime();
      updateCount();
      loadPosts();
    });
  }

  function runManualBulkScheduler() {
    const rawText = mbTextInput.value.trim();
    const startDateStr = mbDateInput.value;

    if (!rawText) {
      GDI.showNotification('Paste at least one post.', 'warning');
      return;
    }
    if (!validateFutureDate(startDateStr)) return;

    const splitMode = mbSplitMode.select.value;
    const manualPosts = (splitMode === 'line'
      ? rawText.split(/\r?\n/)
      : rawText.split(/\n\s*\n/)
    ).map(p => p.trim()).filter(Boolean);

    if (!manualPosts.length) {
      GDI.showNotification('No valid posts found.', 'warning');
      return;
    }

    const platform = mbPlatform.select.value;
    const invalid = manualPosts.find(p => !validateText(platform, p, false));
    if (invalid) {
      const limit = PLATFORM[platform].limit;
      GDI.showNotification(`At least one imported post exceeds the ${limit.toLocaleString()} character limit.`, 'warning');
      return;
    }

    const intervalMs = getIntervalMs(mbInterval.select.value);
    const startMs = new Date(startDateStr).getTime();
    const batchId = Date.now();

    manualPosts.forEach((postText, idx) => {
      posts.push({
        id: `post_bulk_${batchId}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        platform,
        text: postText,
        media: '',
        date: toLocalInputValue(new Date(startMs + idx * intervalMs)),
        status: 'scheduled',
        created: new Date().toISOString(),
        publishedAt: null,
        source: 'bulk'
      });
    });

    savePosts(() => {
      GDI.showNotification(`✅ Imported and scheduled ${manualPosts.length} posts.`, 'success');
      mbTextInput.value = '';
      loadPosts();
    });
  }

  function parseAIPosts(raw) {
    let clean = String(raw || '').trim();
    clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

    const candidates = [clean];
    const firstBracket = clean.indexOf('[');
    const lastBracket = clean.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      candidates.push(clean.slice(firstBracket, lastBracket + 1));
    }

    for (const candidate of candidates) {
      try {
        const parsed = JSON.parse(candidate);
        if (Array.isArray(parsed)) {
          return parsed.map(v => typeof v === 'string' ? v : v?.text).filter(v => typeof v === 'string');
        }
        if (parsed && Array.isArray(parsed.posts)) {
          return parsed.posts.map(v => typeof v === 'string' ? v : v?.text).filter(v => typeof v === 'string');
        }
      } catch (e) {}
    }

    // Last-resort parser for numbered/bulleted output.
    return clean
      .split(/\r?\n/)
      .map(line => line.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim())
      .filter(Boolean);
  }

  function runAIAutoScheduler() {
    const topic = aiTopicInput.value.trim();
    const startDateStr = aiDateInput.value;

    if (!topic) {
      GDI.showNotification('Enter a topic or instructions for the AI.', 'warning');
      return;
    }
    if (!validateFutureDate(startDateStr)) return;

    const platform = aiPlatform.select.value;
    const count = Math.max(1, Math.min(30, parseInt(aiCount.select.value, 10) || 5));
    const intervalMs = getIntervalMs(aiInterval.select.value);
    const tone = aiTone.select.value;
    const limit = PLATFORM[platform].limit;

    runAIBtn.textContent = '⏳ Generating...';
    runAIBtn.disabled = true;

    const prompt = [
      `You are an expert social media manager creating content for ${PLATFORM[platform].label}.`,
      `Create exactly ${count} distinct posts about the following topic/instructions: ${topic}`,
      `Tone: ${tone}.`,
      `Each post must be no more than ${limit} characters.`,
      `Avoid repetitive openings and duplicate ideas.`,
      `Use hashtags only when natural for the platform.`,
      `Return ONLY valid JSON as an array of strings.`,
      `Example format: ["Post one", "Post two"]`
    ].join('\n');

    const maxTokens = Math.min(8000, 1200 + count * 220);

    chrome.runtime.sendMessage(
      { action: 'askGemini', prompt, maxTokens },
      (response) => {
        runAIBtn.textContent = '🪄 Generate & Schedule';
        runAIBtn.disabled = false;

        if (chrome.runtime.lastError || !response || !response.success) {
          GDI.showNotification(response?.error || chrome.runtime.lastError?.message || 'Failed to generate posts.', 'error');
          return;
        }

        const generated = parseAIPosts(response.text)
          .map(p => clipToPlatform(p, platform))
          .filter(Boolean)
          .slice(0, count);

        if (!generated.length) {
          GDI.showNotification('AI response did not contain usable posts.', 'error');
          return;
        }

        const startMs = new Date(startDateStr).getTime();
        const batchId = Date.now();

        generated.forEach((postText, idx) => {
          posts.push({
            id: `post_ai_${batchId}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
            platform,
            text: postText,
            media: '',
            date: toLocalInputValue(new Date(startMs + idx * intervalMs)),
            status: 'scheduled',
            created: new Date().toISOString(),
            publishedAt: null,
            source: 'ai'
          });
        });

        savePosts(() => {
          const suffix = generated.length < count
            ? ` AI returned ${generated.length} usable posts instead of ${count}.`
            : '';
          GDI.showNotification(`✅ Scheduled ${generated.length} AI-generated posts.${suffix}`, generated.length < count ? 'info' : 'success');
          aiTopicInput.value = '';
          loadPosts();
        });
      }
    );
  }

  // ---------- Storage ----------
  function loadPosts() {
    chrome.storage.local.get({ [STORAGE_KEY]: [] }, (res) => {
      if (chrome.runtime.lastError) {
        GDI.showNotification(`Could not load calendar: ${chrome.runtime.lastError.message}`, 'error');
        return;
      }

      posts = (Array.isArray(res[STORAGE_KEY]) ? res[STORAGE_KEY] : [])
        .map(normalizeStoredPost)
        .filter(Boolean);

      sortPosts();
      renderPosts();
    });
  }

  function deletePost(id) {
    if (!confirm('Delete this calendar post?')) return;
    posts = posts.filter(p => p.id !== id);
    savePosts(() => {
      GDI.showNotification('Post deleted.', 'info');
      loadPosts();
    });
  }

  function clearSchedule() {
    if (!posts.length) {
      GDI.showNotification('Calendar is already empty.', 'info');
      return;
    }
    if (!confirm('Delete ALL posts from the social content calendar? This cannot be undone.')) return;

    posts = [];
    savePosts(() => {
      GDI.showNotification('Calendar cleared.', 'info');
      loadPosts();
    });
  }

  function markPublished(post) {
    post.status = 'published';
    post.publishedAt = new Date().toISOString();

    savePosts(() => {
      GDI.showNotification('✅ Marked as published.', 'success');
      loadPosts();
    });
  }

  function markScheduled(post) {
    post.status = 'scheduled';
    post.publishedAt = null;
    if (new Date(post.date).getTime() < Date.now()) {
      post.date = getDefaultScheduleTime();
    }

    savePosts(() => {
      GDI.showNotification('Moved back to scheduled.', 'info');
      loadPosts();
    });
  }

  function duplicatePost(post) {
    const originalTime = new Date(post.date).getTime();
    const duplicateTime = !Number.isNaN(originalTime) && originalTime > Date.now()
      ? originalTime + 24 * 60 * 60 * 1000
      : new Date(getDefaultScheduleTime()).getTime();

    posts.push({
      ...post,
      id: makeId('post_copy'),
      date: toLocalInputValue(new Date(duplicateTime)),
      status: 'scheduled',
      created: new Date().toISOString(),
      publishedAt: null,
      source: 'duplicate'
    });

    savePosts(() => {
      GDI.showNotification('✅ Post duplicated for the next day.', 'success');
      loadPosts();
    });
  }

  // ---------- Stats / filters / rendering ----------
  function updateStats() {
    const now = Date.now();
    const scheduled = posts.filter(p => p.status !== 'published');
    const upcoming = scheduled.filter(p => new Date(p.date).getTime() >= now);
    const overdue = scheduled.filter(p => new Date(p.date).getTime() < now);
    const published = posts.filter(p => p.status === 'published');

    totalStat.textContent = String(posts.length);
    upcomingStat.textContent = String(upcoming.length);
    overdueStat.textContent = String(overdue.length);
    publishedStat.textContent = String(published.length);
  }

  function getFilteredPosts() {
    const query = searchInput.value.trim().toLowerCase();
    const platform = platformFilter.value;
    const status = statusFilter.value;

    return posts.filter(post => {
      const state = getPostState(post);

      if (platform !== 'all' && post.platform !== platform) return false;
      if (status !== 'all' && state.key !== status) return false;

      if (query) {
        const haystack = [
          post.text,
          post.media,
          post.platform,
          PLATFORM[post.platform]?.label,
          post.source
        ].join(' ').toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }

  function renderPosts() {
    updateStats();
    postsContainer.innerHTML = '';

    const filtered = getFilteredPosts();

    if (!posts.length) {
      postsContainer.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--gdi-text-muted);">
        <div style="font-size:44px;margin-bottom:14px;opacity:.55;">📭</div>
        <div style="font-weight:800;font-size:16px;color:var(--gdi-text-primary);margin-bottom:6px;">No posts scheduled</div>
        <div style="font-size:13px;line-height:1.5;max-width:300px;margin:0 auto;">Create a single post, import a batch, or generate a campaign with AI.</div>
      </div>`;
      return;
    }

    if (!filtered.length) {
      postsContainer.innerHTML = `<div style="text-align:center;padding:50px 20px;color:var(--gdi-text-muted);">
        <div style="font-size:36px;margin-bottom:12px;">🔎</div>
        <div style="font-weight:700;color:var(--gdi-text-primary);">No matching posts</div>
        <div style="font-size:12px;margin-top:6px;">Try changing the search or filters.</div>
      </div>`;
      return;
    }

    filtered.forEach(post => {
      const postDate = new Date(post.date);
      const state = getPostState(post);

      const card = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)',
          border: '1px solid var(--gdi-border)',
          borderRadius: window.DESIGN_TOKENS.radii.lg,
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          transition: 'border-color .2s ease, box-shadow .2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,.025)'
        }
      });

      card.addEventListener('mouseenter', () => {
        card.style.borderColor = 'var(--gdi-primary)';
        card.style.boxShadow = '0 6px 18px rgba(0,0,0,.06)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.borderColor = 'var(--gdi-border)';
        card.style.boxShadow = '0 2px 4px rgba(0,0,0,.025)';
      });

      const viewMode = GDI.createElement('div', {
        styles: { display: 'flex', flexDirection: 'column', gap: '10px' }
      });

      const header = GDI.createElement('div', {
        styles: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap'
        }
      });

      const infoWrap = GDI.createElement('div', {
        styles: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }
      });

      const platformBadge = GDI.createElement('span', {
        styles: {
          fontSize: '10px',
          fontWeight: '800',
          color: 'var(--gdi-primary)',
          background: 'var(--gdi-primary-light)',
          padding: '4px 7px',
          borderRadius: '6px'
        },
        text: PLATFORM[post.platform]?.short || post.platform
      });

      const stateBadge = GDI.createElement('span', {
        styles: {
          fontSize: '9px',
          fontWeight: '800',
          color: state.color,
          background: state.bg,
          padding: '3px 6px',
          borderRadius: '5px'
        },
        text: state.label
      });

      const dateText = GDI.createElement('span', {
        styles: {
          fontSize: '11px',
          fontWeight: '700',
          color: 'var(--gdi-text-secondary)'
        },
        text: Number.isNaN(postDate.getTime())
          ? 'Invalid date'
          : postDate.toLocaleString([], {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })
      });

      infoWrap.append(platformBadge, stateBadge, dateText);

      const actions = GDI.createElement('div', {
        styles: { display: 'flex', gap: '5px', flexWrap: 'wrap' }
      });

      const launchBtn = GDI.createButton('🚀 Launch', () => {
        postDirectly(post.platform, post.text, post.media);
        GDI.showNotification('Post kept in calendar. Mark it Published after you finish posting.', 'info');
      }, { variant: 'success', size: 'sm', fullWidth: false });
      launchBtn.title = 'Open the platform. This does not delete the calendar item.';

      const publishBtn = GDI.createButton(
        post.status === 'published' ? '↩️ Reschedule' : '✅ Published',
        () => post.status === 'published' ? markScheduled(post) : markPublished(post),
        { variant: post.status === 'published' ? 'secondary' : 'primary', size: 'sm', fullWidth: false }
      );

      const editBtn = GDI.createButton('✏️', () => toggleEdit(true), {
        variant: 'secondary', size: 'sm', fullWidth: false
      });
      editBtn.title = 'Edit post';

      const copyBtn = GDI.createButton('📋', () => {
        GDI.copyToClipboard(post.text)
          .then(() => GDI.showNotification('✅ Content copied.', 'success'));
      }, { variant: 'secondary', size: 'sm', fullWidth: false });
      copyBtn.title = 'Copy content';

      const duplicateBtn = GDI.createButton('⧉', () => duplicatePost(post), {
        variant: 'secondary', size: 'sm', fullWidth: false
      });
      duplicateBtn.title = 'Duplicate for next day';

      const deleteBtn = GDI.createButton('🗑️', () => deletePost(post.id), {
        variant: 'danger', size: 'sm', fullWidth: false
      });
      deleteBtn.title = 'Delete';

      actions.append(launchBtn, publishBtn, editBtn, copyBtn, duplicateBtn, deleteBtn);
      header.append(infoWrap, actions);

      const body = GDI.createElement('div', {
        styles: {
          fontSize: '13px',
          color: 'var(--gdi-text-primary)',
          whiteSpace: 'pre-wrap',
          lineHeight: '1.5',
          wordBreak: 'break-word',
          background: 'var(--gdi-surface-secondary)',
          padding: '11px 12px',
          borderRadius: '8px',
          border: '1px solid var(--gdi-border-light)'
        },
        text: post.text
      });

      const metaLine = GDI.createElement('div', {
        styles: {
          fontSize: '10px',
          color: 'var(--gdi-text-muted)',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap'
        },
        text: `Source: ${post.source || 'single'} · ${post.text.length.toLocaleString()} chars`
      });

      viewMode.append(header, body);

      const safeMedia = getSafeMediaUrl(post.media);
      if (safeMedia) {
        const mediaRow = GDI.createElement('div', {
          styles: {
            fontSize: '11px',
            color: 'var(--gdi-info)',
            wordBreak: 'break-all',
            display: 'flex',
            gap: '6px',
            alignItems: 'center'
          }
        });
        const mediaIcon = document.createTextNode('📎 ');
        const mediaLink = document.createElement('a');
        mediaLink.href = safeMedia;
        mediaLink.target = '_blank';
        mediaLink.rel = 'noopener noreferrer';
        mediaLink.textContent = safeMedia;
        mediaLink.style.color = 'inherit';
        mediaLink.style.textDecoration = 'none';
        mediaRow.append(mediaIcon, mediaLink);
        viewMode.appendChild(mediaRow);
      }

      viewMode.appendChild(metaLine);

      // ---------- Inline editor ----------
      const editMode = GDI.createElement('div', {
        styles: {
          display: 'none',
          flexDirection: 'column',
          gap: '10px',
          background: 'var(--gdi-surface-secondary)',
          padding: '14px',
          borderRadius: '8px',
          border: '1px dashed var(--gdi-primary)'
        }
      });

      const editHeader = GDI.createElement('div', {
        styles: { display: 'flex', gap: '10px', flexWrap: 'wrap' }
      });

      const editPlatform = GDI.createSelect({
        label: 'Platform',
        options: platformOptions,
        defaultValue: post.platform
      });
      editPlatform.wrapper.style.flex = '1';
      editPlatform.wrapper.style.minWidth = '130px';
      editPlatform.wrapper.style.marginBottom = '0';

      const editStatus = GDI.createSelect({
        label: 'Status',
        options: [
          { value: 'scheduled', label: 'Scheduled' },
          { value: 'published', label: 'Published' }
        ],
        defaultValue: post.status
      });
      editStatus.wrapper.style.flex = '1';
      editStatus.wrapper.style.minWidth = '110px';
      editStatus.wrapper.style.marginBottom = '0';

      const editDateWrap = GDI.createElement('div', {
        styles: { flex: '1.5', minWidth: '170px', marginBottom: '0' }
      });
      const editDateLabel = GDI.createElement('label', {
        styles: {
          display: 'block',
          fontSize: '11px',
          fontWeight: 'bold',
          color: 'var(--gdi-text-secondary)',
          marginBottom: '6px'
        },
        text: 'Date & Time'
      });
      const editDate = document.createElement('input');
      editDate.type = 'datetime-local';
      editDate.value = post.date;
      editDate.style.cssText = 'width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);font-family:var(--gdi-font-sans);outline:none;font-size:12px;';
      editDateWrap.append(editDateLabel, editDate);

      editHeader.append(editPlatform.wrapper, editStatus.wrapper, editDateWrap);

      const editText = GDI.createTextarea({
        label: 'Post Content',
        rows: 4,
        defaultValue: post.text
      });

      const editCharCount = GDI.createElement('div', {
        styles: {
          fontSize: '10px',
          textAlign: 'right',
          color: 'var(--gdi-text-muted)',
          marginTop: '3px'
        }
      });
      editText.wrapper.appendChild(editCharCount);

      const updateEditCount = () => {
        const p = editPlatform.select.value;
        const max = PLATFORM[p]?.limit || 3000;
        const len = editText.textarea.value.length;
        editCharCount.textContent = `${len.toLocaleString()} / ${max.toLocaleString()}`;
        editCharCount.style.color = len > max ? 'var(--gdi-error)' : 'var(--gdi-text-muted)';
      };
      editText.textarea.addEventListener('input', updateEditCount);
      editPlatform.select.addEventListener('change', updateEditCount);
      updateEditCount();

      const editMedia = GDI.createInputField({
        label: 'Link / Media URL (Optional)',
        defaultValue: post.media
      });

      const editActions = GDI.createElement('div', {
        styles: {
          display: 'flex',
          gap: '8px',
          justifyContent: 'flex-end',
          marginTop: '2px'
        }
      });

      const cancelEditBtn = GDI.createButton('Cancel', () => toggleEdit(false), {
        variant: 'secondary', size: 'sm', fullWidth: false
      });

      const saveEditBtn = GDI.createButton('💾 Save', () => {
        const newPlatform = editPlatform.select.value;
        const newText = editText.textarea.value.trim();
        const newMedia = editMedia.input.value.trim();
        const newDate = editDate.value;
        const newStatus = editStatus.select.value;

        if (!validateText(newPlatform, newText) || !validateMedia(newMedia)) return;
        if (newStatus === 'scheduled' && !validateFutureDate(newDate, post.status === 'scheduled' && getPostState(post).key === 'overdue')) return;

        if (newStatus === 'scheduled' && hasConflict(newPlatform, newDate, post.id)) {
          if (!confirm('Another post is scheduled for the same platform and time. Save anyway?')) return;
        }

        post.platform = newPlatform;
        post.date = newDate;
        post.text = newText;
        post.media = getSafeMediaUrl(newMedia);
        post.status = newStatus;
        post.publishedAt = newStatus === 'published'
          ? (post.publishedAt || new Date().toISOString())
          : null;

        savePosts(() => {
          GDI.showNotification('✅ Post updated.', 'success');
          loadPosts();
        });
      }, { variant: 'primary', size: 'sm', fullWidth: false });

      editActions.append(cancelEditBtn, saveEditBtn);
      editMode.append(editHeader, editText.wrapper, editMedia.wrapper, editActions);

      function toggleEdit(show) {
        viewMode.style.display = show ? 'none' : 'flex';
        editMode.style.display = show ? 'flex' : 'none';
        card.style.borderColor = show ? 'var(--gdi-primary)' : 'var(--gdi-border)';
      }

      card.append(viewMode, editMode);
      postsContainer.appendChild(card);
    });
  }

  // ---------- Export / backup ----------
  function csvEscape(value) {
    return `"${String(value ?? '').replace(/"/g, '""')}"`;
  }

  function exportSchedule() {
    if (!posts.length) {
      GDI.showNotification('No posts to export.', 'warning');
      return;
    }

    const header = ['Date', 'Time', 'Network', 'Status', 'Source', 'Message', 'Link/Media', 'Published At'];
    const rows = [header.map(csvEscape).join(',')];

    posts.forEach(p => {
      const d = new Date(p.date);
      const dateStr = Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-US');
      const timeStr = Number.isNaN(d.getTime()) ? '' : d.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
      });

      rows.push([
        dateStr,
        timeStr,
        p.platform,
        getPostState(p).key,
        p.source || '',
        p.text,
        p.media || '',
        p.publishedAt || ''
      ].map(csvEscape).join(','));
    });

    const blob = new Blob(['\ufeff' + rows.join('\n')], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `social-content-calendar-${Date.now()}.csv`;
    triggerDownloadAnchor(a);
    URL.revokeObjectURL(url);

    GDI.showNotification('✅ Calendar exported to CSV.', 'success');
  }

  function exportBackup() {
    const payload = {
      version: 2,
      exportedAt: new Date().toISOString(),
      posts
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `social-scheduler-backup-${Date.now()}.json`;
    triggerDownloadAnchor(a);
    URL.revokeObjectURL(url);

    GDI.showNotification('✅ JSON backup downloaded.', 'success');
  }

  function restoreBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const sourcePosts = Array.isArray(parsed) ? parsed : parsed?.posts;

        if (!Array.isArray(sourcePosts)) {
          throw new Error('Backup does not contain a posts array.');
        }

        const restored = sourcePosts
          .map(p => normalizeStoredPost({ ...p, source: p.source || 'restore' }))
          .filter(Boolean);

        if (!restored.length && sourcePosts.length) {
          throw new Error('No valid posts were found in this backup.');
        }

        const replace = confirm(
          `Restore ${restored.length} posts?\n\nOK = replace current calendar\nCancel = merge with current calendar`
        );

        if (replace) {
          posts = restored;
        } else {
          const existingIds = new Set(posts.map(p => p.id));
          restored.forEach(p => {
            if (existingIds.has(p.id)) p.id = makeId('restored');
            posts.push(p);
          });
        }

        savePosts(() => {
          GDI.showNotification(`✅ Restored ${restored.length} posts.`, 'success');
          loadPosts();
        });
      } catch (e) {
        GDI.showNotification(`Could not restore backup: ${e.message}`, 'error');
      }
    };
    reader.readAsText(file);
  }

  // Initialize
  updateCount();
  loadPosts();

  advancedWorkspaceModal('Social Media Scheduler Pro', content, {
    width: '1150px',
    maxWidth: '96vw'
  });
}

  // ==================== EXPORT ====================
    Object.assign(window.SEOTools, {
      advancedSEOCompare, 
      toolAutoFeaturedImage, 
      toolInlineArticleImages,
      visualizeSiteStructure, 
      scrapeGoogleMaps, 
      keywordRankTracker, 
      toolImageOCR, 
      toolAutoProspectScraper,
      // The Separated Image Toolkit Components:
      toolImageCreator,
      toolImageResizer,
      toolImageCropper,
      toolImageFilters,
      toolImageWatermark,
      toolImageConverter,
      toolImageOptimizer,
      toolExifStripper,
      toolBase64Encoder,
      toolFreeImageSources,
      toolImageAnalyzer,
      toolSocialScheduler
    });
})();