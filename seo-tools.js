/* SEO Tools Pro - Core Studio v6.8 | Dependency: utils.js */
if(typeof window.SEOTools==='undefined'){
  (function(){
    'use strict';window.GDI=window.GDI||{};window.$GDI={$(selector,scope=document){
      try{
        return scope.querySelector(selector);
      }catch(e){
        return null;
      }
    },$$(selector,scope=document){
      try{
        return Array.from(scope.querySelectorAll(selector));
      }catch(e){
        return[];
      }
    },id(id){
      return document.getElementById(id);
    },matches(el,selector){
      try{
        return el&&el.matches&&el.matches(selector);
      }catch(e){
        return false;
      }
    },closest(el,selector){
      try{
        return el&&el.closest?el.closest(selector):null;
      }catch(e){
        return null;
      }
    }
    };window.SEOTools={};const DT=window.DESIGN_TOKENS||{};function createStatGrid(stats=[]){
      return GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(120px, 1fr))',gap:'12px',marginBottom:'20px',},children:stats.map(stat=>GDI.createStatCard({label:stat.label,
      value:stat.value,icon:stat.icon||'📊',color:stat.color||window.DESIGN_TOKENS.colors.primary,})),});
    }
    function toolCopyUrl(){
      const url=window.location.href;GDI.copyToClipboard(url).then(success=>{
        GDI.showNotification(success?'✅ URL copied to clipboard!':'❌ Failed to copy URL',success?'success':'error');
      });
    }
    function toolCopyDomain(){
      const domain=window.location.hostname.replace(/^www\./,'');GDI.copyToClipboard(domain).then(success=>{
        GDI.showNotification(success?`✅ Domain copied: ${domain}`:'❌ Failed to copy domain',success?'success':'error');
      });
    }
    function toolScrollToBottom(){
      const scrollHeight=Math.max(document.body.scrollHeight,document.documentElement.scrollHeight,document.body.offsetHeight,document.documentElement.offsetHeight,document.documentElement.clientHeight);window.scrollTo({top:scrollHeight,
      left:0,behavior:'smooth'});GDI.showNotification('⬇️ Scrolled to bottom','success');
    }
    // Core Studio v6.8 — scoped components, no changes to website CSS.
    function coreEl(tag, text, cls, attrs={}) {
      const el=document.createElement(tag); if(text!==null&&text!==undefined)el.textContent=String(text); if(cls)el.className=cls;
      for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));return el;
    }
    function coreButton(label, action, primary=false){return GDI.createButton(label,action,{variant:primary?'primary':'secondary',fullWidth:false});}
    function coreField(label,el){const wrap=coreEl('label',null,'cs-field');wrap.append(coreEl('span',label),el);return wrap;}
    function coreInput(value='',placeholder=''){const e=coreEl('input',null,'cs-input',{type:'text',placeholder});e.value=value;return e;}
    function coreSelect(options){const e=coreEl('select',null,'cs-input');for(const [v,l] of options)e.append(coreEl('option',l,'',{value:v}));return e;}
    function coreCheck(label,checked=false){const e=coreEl('input',null,'',{type:'checkbox'});e.checked=checked;const w=coreEl('label',null,'cs-check');w.append(e,coreEl('span',label));return {el:e,wrap:w};}
    function coreRow(...nodes){const row=coreEl('div',null,'cs-row');row.append(...nodes);return row;}
    function coreNote(text){return coreEl('p',text,'cs-note');}
    function coreCard(title, ...nodes){const e=coreEl('section',null,'cs-card');if(title)e.append(coreEl('h3',title));e.append(...nodes);return e;}
    function coreStats(items){const e=coreEl('div',null,'cs-stats');for(const [label,value,tone] of items){const card=coreEl('div',null,'cs-stat',{'data-tone':tone||'blue'});card.append(coreEl('span',label),coreEl('strong',value));e.append(card);}return e;}
    async function coreCopy(text){if(!text){GDI.showNotification('No results to copy.','warning');return;}try{const ok=await GDI.copyToClipboard(text);if(ok===false)throw Error('Clipboard rejected');GDI.showNotification('Copied to clipboard.','success');}catch{GDI.showNotification('Clipboard access failed.','error');}}
    function coreCsv(rows){return rows.map(row=>row.map(v=>{let s=String(v??'');if(/^[\s\u0000-\u001f]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}).join(',')).join('\r\n');}
    function coreDownload(name,text,type='text/csv'){const u=URL.createObjectURL(new Blob([type==='text/csv'?'\ufeff':'',text],{type:type+';charset=utf-8'}));const a=coreEl('a',null,'',{href:u,download:name});a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);}
    function coreHttp(raw,base){try{const u=new URL(raw,base);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u:null;}catch{return null;}}
    function coreModal(title,content,options={}){
      // Only this tool's content receives the polish; no global stylesheet or settings mutation.
      content.classList.add('gdi-core-polish');
      const style=coreEl('style',` .gdi-core-polish{min-width:0} .gdi-core-polish .gdi-ui-section{border-radius:13px!important;box-shadow:0 2px 10px #00000008} .gdi-core-polish .gdi-section-title{font-size:16px!important} .gdi-core-polish .gdi-ui-field label{font-size:14px!important} .gdi-core-polish .gdi-ui-button{min-height:34px} .gdi-core-polish .gdi-ui-button:focus-visible,.gdi-core-polish a:focus-visible,.gdi-core-polish input:focus-visible,.gdi-core-polish select:focus-visible,.gdi-core-polish textarea:focus-visible{outline:2px solid var(--gdi-primary);outline-offset:2px} .gdi-core-polish .gdi-ui-stat{border-radius:13px!important} .gdi-core-polish .gdi-ui-section th{font-weight:700} .gdi-core-polish .gdi-ui-section :is(td,th){overflow-wrap:anywhere}
      .gdi-core-studio{font-size:14px;color:var(--gdi-text-primary);display:grid;gap:14px;min-width:0}.gdi-core-studio *{box-sizing:border-box}.gdi-core-studio .cs-note{color:var(--gdi-text-secondary);font-size:13px;line-height:1.55;margin:0}.gdi-core-studio .cs-row{display:flex;flex-wrap:wrap;align-items:center;gap:9px}.gdi-core-studio .cs-row .cs-field{flex:1 1 160px}.gdi-core-studio .cs-row>.cs-input{width:auto;flex:1 1 155px}.gdi-core-studio .cs-row>input.cs-input{flex:3 1 240px}.gdi-core-studio .cs-pill{display:inline-block;padding:4px 8px;margin:2px;border-radius:6px;font-size:12px;font-weight:650;background:color-mix(in srgb,var(--gdi-primary) 12%,var(--gdi-surface));color:var(--gdi-text-primary);border:1px solid color-mix(in srgb,var(--gdi-primary) 28%,var(--gdi-border))}.gdi-core-studio .cs-pill[data-tone=green]{border-color:#05966980;background:#05966916}.gdi-core-studio .cs-pill[data-tone=amber]{border-color:#d9770680;background:#d9770616}.gdi-core-studio .cs-pill[data-tone=purple]{border-color:#8b5cf680;background:#8b5cf616}.gdi-core-studio .cs-card{border:1px solid var(--gdi-border);background:var(--gdi-surface);border-radius:14px;padding:16px;display:grid;gap:12px;min-width:0}.gdi-core-studio h3{font-size:16px;margin:0;font-weight:750}.gdi-core-studio .cs-field{display:grid;gap:6px;font-weight:600;min-width:0}.gdi-core-studio .cs-input{width:100%;min-width:0;border:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);padding:11px 12px;border-radius:9px;font:inherit}.gdi-core-studio .cs-check{display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer}.gdi-core-studio .cs-check input{accent-color:var(--gdi-primary)}.gdi-core-studio .cs-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px}.gdi-core-studio .cs-stat{--tone:var(--gdi-primary);display:grid;gap:8px;padding:15px;border:1px solid var(--gdi-border);border-top:3px solid var(--tone);border-radius:12px;background:linear-gradient(145deg,color-mix(in srgb,var(--tone) 10%,var(--gdi-surface)),var(--gdi-surface));min-width:0}.gdi-core-studio .cs-stat[data-tone=green]{--tone:#059669}.gdi-core-studio .cs-stat[data-tone=purple]{--tone:#8b5cf6}.gdi-core-studio .cs-stat[data-tone=amber]{--tone:#d97706}.gdi-core-studio .cs-stat span{font-size:12px;color:var(--gdi-text-secondary)}.gdi-core-studio .cs-stat strong{font-size:25px;line-height:1.1;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.gdi-core-studio .cs-tabs{display:flex;flex-wrap:wrap;gap:6px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:12px;padding:5px}.gdi-core-studio .cs-tab{border:0;background:transparent;color:var(--gdi-text-secondary);padding:10px 14px;border-radius:8px;font:inherit;font-weight:650;cursor:pointer}.gdi-core-studio .cs-tab[aria-pressed=true]{background:var(--gdi-primary);color:var(--gdi-primary-ink,#fff)}.gdi-core-studio .cs-tablewrap{overflow:auto;border:1px solid var(--gdi-border);border-radius:10px;max-height:440px}.gdi-core-studio table{width:100%;border-collapse:collapse;text-align:left;font-size:13px}.gdi-core-studio th{background:var(--gdi-surface-secondary);color:var(--gdi-text-secondary);position:sticky;top:0;z-index:1}.gdi-core-studio :is(th,td){padding:11px;border-bottom:1px solid var(--gdi-border);vertical-align:top;overflow-wrap:anywhere}.gdi-core-studio tr:nth-child(even){background:var(--gdi-surface-secondary)}.gdi-core-studio a{color:var(--gdi-primary);overflow-wrap:anywhere}.gdi-core-studio .cs-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.gdi-core-studio .cs-output{padding:15px;background:var(--gdi-surface-secondary);border-radius:10px;overflow-wrap:anywhere;font-family:ui-monospace,monospace;line-height:1.6}.gdi-core-studio .cs-finding{padding:10px 12px;border-left:3px solid #059669;background:var(--gdi-surface-secondary);border-radius:5px;line-height:1.5}.gdi-core-studio .cs-finding[data-review=true]{border-color:#d97706}.gdi-core-studio [hidden]{display:none!important}@media(max-width:700px){.gdi-core-studio .cs-split{grid-template-columns:minmax(0,1fr)}.gdi-core-studio .cs-card{padding:12px}.gdi-core-studio .cs-tab{padding:8px}.gdi-core-studio .cs-tablewrap{max-height:350px}}`);
      content.append(style);return GDI.createModal(title,content,options);
    }
    const coreSocialPlatforms={'facebook.com':'Facebook','twitter.com':'Twitter / X','x.com':'Twitter / X','instagram.com':'Instagram','linkedin.com':'LinkedIn','youtube.com':'YouTube','youtu.be':'YouTube','tiktok.com':'TikTok','github.com':'GitHub','discord.com':'Discord','discord.gg':'Discord','whatsapp.com':'WhatsApp','wa.me':'WhatsApp','t.me':'Telegram','twitch.tv':'Twitch','pinterest.com':'Pinterest','reddit.com':'Reddit','medium.com':'Medium'};
    function coreInventory(){
      const here=coreHttp(location.href)||coreHttp(document.baseURI);const host=(here?.hostname||'').replace(/^www\./,'').toLowerCase();const links=[],social=new Map(),domains=new Map(),emails=new Map();
      const normalized=h=>h.replace(/^www\./,'').toLowerCase();const matches=(h,d)=>h===d||h.endsWith('.'+d);
      const emailRe=/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}/g;
      const addEmail=(s,source)=>{for(const e of String(s||'').match(emailRe)||[]){const k=e.toLowerCase();if(k.length>=254)continue;if(!emails.has(k))emails.set(k,{email:k,sources:new Set()});emails.get(k).sources.add(source);}};
      addEmail(document.body?.innerText,'Page text');
      for(const a of document.querySelectorAll('a[href]')){
        const raw=a.getAttribute('href')?.trim();if(!raw)continue;
        if(/^mailto:/i.test(raw)){let addr=raw.slice(7).split('?')[0];try{addr=decodeURIComponent(addr);}catch{continue;}addEmail(addr,'Mailto');continue;}
        if(raw.startsWith('#')||a.hasAttribute('download'))continue;
        const u=coreHttp(raw,document.baseURI);if(!u)continue;
        if(u.hash&&here&&u.origin===here.origin&&u.pathname===here.pathname&&u.search===here.search)continue;
        const d=normalized(u.hostname),external=d!==host,rel=(a.getAttribute('rel')||'').toLowerCase().split(/\s+/).filter(Boolean);const flags=['nofollow','sponsored','ugc'].filter(x=>rel.includes(x));
        const anchor=(a.textContent||'').trim().replace(/\s+/g,' ')||[...a.querySelectorAll('img[alt]')].map(i=>i.getAttribute('alt')).join(' ').trim()||a.getAttribute('aria-label')||'[No anchor text]';
        const l={url:u.href,domain:d,anchor,external,flags,rel:rel.join(' '),newTab:a.target==='_blank'};links.push(l);
        const platform=Object.entries(coreSocialPlatforms).find(([h])=>matches(d,h));if(platform&&!social.has(u.href))social.set(u.href,{platform:platform[1],url:u.href,anchor});
        if(external){if(!domains.has(d))domains.set(d,{domain:d,count:0,firstUrl:u.href,anchor,common:!!platform||['google.com','amazon.com','wikipedia.org'].some(h=>matches(d,h))||/(^|\.)(cdn|static|analytics|tracking|pixel)(\.|$)/.test(d)});domains.get(d).count++;}
      }
      // Do not read entered form values or placeholders: only publicly rendered text and mailto links.
      return {links,domains:[...domains.values()].sort((a,b)=>b.count-a.count||a.domain.localeCompare(b.domain)),social:[...social.values()],emails:[...emails.values()].sort((a,b)=>a.email.localeCompare(b.email)).map(e=>({email:e.email,sources:[...e.sources].join(', ')}))};
    }
    function toolPageInventory(initial='links'){
      let data=coreInventory(),tab=initial,page=1;const root=coreEl('div',null,'gdi-core-studio');const stats=coreEl('div'),tabs=coreEl('div',null,'cs-tabs');const search=coreInput('','Search URL, anchor, domain or contact');search.setAttribute('aria-label','Search inventory');const scope=coreSelect([['all','All links'],['internal','Internal'],['external','External']]);const rel=coreSelect([['all','All attributes'],['follow','Dofollow'],['nofollow','Nofollow'],['sponsored','Sponsored'],['ugc','UGC']]);scope.setAttribute('aria-label','Link scope');rel.setAttribute('aria-label','Link attributes');const common=coreCheck('Exclude common platforms and infrastructure',initial==='domains');const size=coreSelect([['25','25 per page'],['50','50 per page'],['100','100 per page']]);size.setAttribute('aria-label','Rows per page');const results=coreEl('div',null,'cs-tablewrap');const status=coreEl('span','','cs-note',{'aria-live':'polite'});const summary=coreEl('div','','cs-note');const prev=coreButton('Previous',()=>{page--;draw();}),next=coreButton('Next',()=>{page++;draw();});const tabNames={links:'Links',domains:'External domains',emails:'Email contacts',social:'Social links'};
      const tabButtons={};for(const [id,name] of Object.entries(tabNames)){const b=coreEl('button',name,'cs-tab',{type:'button','aria-pressed':id===tab});b.onclick=()=>{tab=id;page=1;search.value='';draw();};tabs.append(b);tabButtons[id]=b;}
      function filtered(){const q=search.value.trim().toLowerCase();return data[tab].filter(r=>{if(tab==='links'&&((scope.value==='internal'&&r.external)||(scope.value==='external'&&!r.external)||(rel.value!=='all'&&(rel.value==='follow'?r.flags.length!==0:!r.flags.includes(rel.value)))))return false;if(tab==='domains'&&common.el.checked&&r.common)return false;return Object.values(r).join(' ').toLowerCase().includes(q);});}
      function cells(r){if(tab==='links')return [r.anchor,r.url,r.external?'External':'Internal',r.flags.join(', ')||'Dofollow',r.newTab?'Yes':'No'];if(tab==='domains')return [r.domain,r.count,r.firstUrl,r.anchor];if(tab==='emails')return [r.email,r.sources];return [r.platform,r.url,r.anchor];}
      function headers(){return ({links:['Anchor','URL','Scope','Rel classification','New tab'],domains:['Domain','References','First URL','Anchor'],emails:['Email','Source'],social:['Platform','URL','Anchor']})[tab];}
      function draw(){for(const [id,b] of Object.entries(tabButtons))b.setAttribute('aria-pressed',String(id===tab));scope.hidden=rel.hidden=tab!=='links';common.wrap.hidden=tab!=='domains';stats.replaceChildren(coreStats([['Links',data.links.length,'blue'],['External domains',data.domains.length,'purple'],['Email contacts',data.emails.length,'green'],['Social links',data.social.length,'amber']]));summary.textContent=tab==='links'?`${data.links.filter(x=>!x.external).length} internal · ${data.links.filter(x=>x.external).length} external · ${data.links.filter(x=>!x.flags.length).length} dofollow · ${data.links.filter(x=>x.flags.includes('nofollow')).length} nofollow · ${data.links.filter(x=>x.flags.includes('sponsored')).length} sponsored · ${data.links.filter(x=>x.flags.includes('ugc')).length} UGC (attributes may overlap)`:'Results are based on the current rendered page.';const list=filtered(),n=Number(size.value),pages=Math.max(1,Math.ceil(list.length/n));page=Math.max(1,Math.min(page,pages));const table=coreEl('table'),head=coreEl('thead'),hr=coreEl('tr');for(const h of [...headers(),'Action'])hr.append(coreEl('th',h));head.append(hr);table.append(head);const body=coreEl('tbody');for(const r of list.slice((page-1)*n,page*n)){const tr=coreEl('tr');for(const [i,v] of cells(r).entries()){const td=coreEl('td');if(tab==='links'&&(i===2||i===3)){for(const f of String(v).split(', '))td.append(coreEl('span',f,'cs-pill',{'data-tone':f==='Dofollow'||f==='Internal'?'green':f==='nofollow'?'amber':f==='sponsored'||f==='ugc'?'purple':'blue'}));}else if(typeof v==='string'&&/^https?:\/\//.test(v)&&coreHttp(v))td.append(coreEl('a',v,'',{href:v,target:'_blank',rel:'noopener noreferrer'}));else td.textContent=String(v);tr.append(td);}const td=coreEl('td');td.append(coreButton('Copy',()=>coreCopy(tab==='emails'?r.email:tab==='domains'?r.domain:r.url)));tr.append(td);body.append(tr);}table.append(body);results.replaceChildren(table);if(!list.length)results.append(coreEl('div','No matching records.','cs-note'));status.textContent=`${list.length?((page-1)*n+1):0}–${Math.min(page*n,list.length)} of ${list.length} · Page ${page}/${pages}`;prev.disabled=page===1;next.disabled=page===pages;}
      for(const e of [search,scope,rel,common.el,size])e.addEventListener(e===search?'input':'change',()=>{page=1;draw();});
      root.append(coreNote('One inventory of the current rendered page. Emails are not verified; social links may be sharing links rather than official profiles. Dofollow means no nofollow, sponsored or UGC token.'),stats,tabs,coreCard('Search & filter',coreRow(search,scope,rel,common.wrap),coreRow(coreButton('Rescan page',()=>{data=coreInventory();page=1;draw();}),coreButton('Copy matching',()=>coreCopy(filtered().map(r=>tab==='emails'?r.email:tab==='domains'?r.domain:r.url).join('\n'))),coreButton('Export matching CSV',()=>coreDownload(`page-${tab}.csv`,coreCsv([headers(),...filtered().map(cells)])),true))),summary,results,coreRow(status,size,prev,next));coreModal('Page Discovery Studio',root,{width:'1160px',maxWidth:'96vw',subtitle:'SEO Tools Pro · Link & contact intelligence'});draw();
    }
    function coreSlug(text,stop,numbers,limit){const words=String(text).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];const stops=new Set('a an the and or but in on at to for of with by from is are was were be been being it this that these those as'.split(' '));let s=words.filter(w=>(!stop||!stops.has(w))&&(numbers||!/^\p{N}+$/u.test(w))).join('-');if(limit&&Array.from(s).length>60){const cut=Array.from(s).slice(0,60).join('');s=(cut.lastIndexOf('-')>0?cut.slice(0,cut.lastIndexOf('-')):cut).replace(/-+$/,'');}return s;}
    function toolUrlStudio(initial='slug'){
      const root=coreEl('div',null,'gdi-core-studio'),tabs=coreEl('div',null,'cs-tabs');const title=coreInput(document.title||'','Enter a page title');const url=coreInput(/^https?:/.test(location.href)?location.href:'https://example.com/','https://example.com/page');const keyword=coreInput('','Optional target keyword');const stop=coreCheck('Remove common English stop words',true),numbers=coreCheck('Keep numeric words',true),limit=coreCheck('Limit generated slug to 60 characters',true),drop=coreCheck('Remove query and fragment from suggestion',false);const output=coreEl('div','','cs-output'),checks=coreEl('div',null,'cs-card');const slugPanel=coreCard('Slug generator',coreField('Title or text',title),stop.wrap,numbers.wrap,limit.wrap);const urlPanel=coreCard('URL optimizer',coreField('URL to review',url),coreField('Target keyword',keyword),drop.wrap,coreNote('Path changes may break existing links or change server routing. Suggestions are drafts; set redirects and review before publishing.'));let mode=initial,suggestion='';const buttons={};for(const [id,label] of [['slug','Slug generator'],['url','URL optimizer']]){const b=coreEl('button',label,'cs-tab',{type:'button','aria-pressed':id===mode});b.onclick=()=>{mode=id;update();};tabs.append(b);buttons[id]=b;}
      function update(){for(const [id,b] of Object.entries(buttons))b.setAttribute('aria-pressed',String(id===mode));slugPanel.hidden=mode!=='slug';urlPanel.hidden=mode!=='url';checks.replaceChildren(coreEl('h3',mode==='slug'?'Slug details':'URL observations'));const add=(s,review=false)=>checks.append(coreEl('div',s,'cs-finding',{'data-review':review}));if(mode==='slug'){suggestion=coreSlug(title.value,stop.el.checked,numbers.el.checked,limit.el.checked);add(`${Array.from(suggestion).length} characters · ${suggestion?suggestion.split('-').length:0} words`);add('Unicode letters and numbers are supported.');}else{const raw=url.value.trim();const u=coreHttp(/^[a-z][a-z0-9+.-]*:/i.test(raw)?raw:'https://'+raw);suggestion='';if(!u||!url.value.trim()){add('Enter a valid HTTP or HTTPS URL.',true);}else{const path=u.pathname;add(`${u.href.length} URL characters · ${path.split('/').filter(Boolean).length} path segments`);add(path===path.toLowerCase()?'Lowercase path':'Uppercase path; changing case may affect routing.',path!==path.toLowerCase());add(path.includes('_')?'Underscores in path':'No underscores in path',path.includes('_'));add(u.search?'Query parameters present; they may be required.':'No query parameters',!!u.search);const k=coreSlug(keyword.value,false,true,false);let readable;try{readable=decodeURIComponent(path).toLowerCase();}catch{readable=path.toLowerCase();}if(k)add(readable.includes(k)?'Target keyword found in path':'Target keyword not found in path',!readable.includes(k));const out=new URL(u);out.pathname=path.split('/').map(segment=>{try{const decoded=decodeURIComponent(segment);if(/[\/\\]/.test(decoded)||/\.[a-z0-9]{1,8}$/i.test(decoded))return segment;return coreSlug(decoded,false,true,false)||segment;}catch{return segment;}}).join('/');if(drop.el.checked){out.search='';out.hash='';}suggestion=out.href;}}output.textContent=suggestion||'No suggestion available';}
      for(const e of [title,url,keyword])e.addEventListener('input',update);for(const e of [stop.el,numbers.el,limit.el,drop.el])e.addEventListener('change',update);root.append(coreNote('Create readable slugs and review existing URLs in one workspace. No webpage URLs are modified.'),tabs,coreRow(coreButton('Use page title',()=>{title.value=document.title||'';mode='slug';update();}),coreButton('Use current URL',()=>{url.value=location.href;mode='url';update();})),slugPanel,urlPanel,coreCard('Suggested output',output,coreRow(coreButton('Copy suggestion',()=>coreCopy(suggestion),true))),checks);coreModal('URL Studio',root,{width:'820px',subtitle:'SEO Tools Pro · URL generator & optimizer'});update();
    }
    function toolUrlSlugGenerator(){return toolUrlStudio('slug');}
    function toolOptimizeUrl(){return toolUrlStudio('url');}
    function toolEmailExtractor(){return toolPageInventory('emails');}
    function toolExtractLinks(){return toolPageInventory('links');}
    function toolExtractDomains(){return toolPageInventory('domains');}
    function toolExtractSocial(){return toolPageInventory('social');}

    function toolWhatsappLinkGenerator(){
      const content=GDI.createElement('div');content.appendChild(GDI.createToolHeader('💬 WhatsApp Link Generator','Create a direct chat link for any phone number',window.DESIGN_TOKENS.colors.primaryGradient));const selection=window.getSelection()
      ?.toString().trim()||'';const cleanNumber=selection.replace(/\D/g,'');const{wrapper:phoneWrapper,input:phoneInput}=GDI.createInputField({label:'📱 Phone Number (with country code)',
      id:'wa-phone',placeholder:'e.g., 14155552671',type:'tel',defaultValue:cleanNumber,});const previewBox=GDI.createElement('div',{styles:{background:'#F0FDF4',border:'1px solid #BBF7D0',
      borderRadius:window.DESIGN_TOKENS.radii.lg,padding:'16px',marginBottom:'16px',display:'none',},});const previewLabel=GDI.createElement('div',{styles:{fontSize:DT.typography.sizes.xs,
      fontWeight:DT.typography.weights.bold,color:'#166534',textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:'6px',},text:'Your WhatsApp Link:',});const previewLink=GDI.createElement('a',
      {attrs:{target:'_blank',rel:'noopener noreferrer'},styles:{fontSize:DT.typography.sizes.base,color:'#128C7E',wordBreak:'break-all',textDecoration:'none',fontWeight:DT.typography.weights.semibold,
      },});previewBox.appendChild(previewLabel);previewBox.appendChild(previewLink);const buttonRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px'},});const openBtn=GDI.createButton('🚀 Open Chat',
      ()=>{
        const num=phoneInput.value.replace(/\D/g,'');if(validatePhone(num)){
          const url=`https://api.whatsapp.com/send?phone=${num}`;window.open(url,'_blank');
        }
      },{variant:'success',fullWidth:true});const copyBtn=GDI.createButton('📋 Copy Link',()=>{
        const num=phoneInput.value.replace(/\D/g,'');if(validatePhone(num)){
          const url=`https://api.whatsapp.com/send?phone=${num}`;GDI.copyToClipboard(url).then(()=>GDI.showNotification('✅ Link copied!','success'));
        }
      },{variant:'primary',fullWidth:true});buttonRow.appendChild(openBtn);buttonRow.appendChild(copyBtn);function validatePhone(num){
        if(num.length<5||num.length>15){
          GDI.showNotification('Enter a valid phone number (5–15 digits).','warning');return false;
        }
        return true;
      }
      function updatePreview(){
        const num=phoneInput.value.replace(/\D/g,'');if(num.length>=5){
          const url=`https://api.whatsapp.com/send?phone=${num}`;previewLink.href=url;previewLink.textContent=url;previewBox.style.display='block';
        }else{
          previewBox.style.display='none';
        }
      }
      phoneInput.addEventListener('input',updatePreview);updatePreview();const section=GDI.createSection('',[phoneWrapper,previewBox,buttonRow]);content.appendChild(section);const{close}=coreModal('WhatsApp Link Generator',
      content,{width:'520px'});setTimeout(()=>phoneInput.focus(),150);
    }
    // Link Highlighter v2 — all state stays in this page's content-script context.
    const linkHighlighter = (() => {
      const MARK = 'data-gdi-link-audit-v2';
      const HOST = 'gdi-link-audit-panel-v2';
      const STYLE = 'gdi-link-audit-style-v2';
      const types = [
        {id:'follow',label:'Dofollow',color:'#16a34a',pattern:'solid'},
        {id:'nofollow',label:'Nofollow',color:'#dc2626',pattern:'dashed'},
        {id:'sponsored',label:'Sponsored',color:'#b45309',pattern:'double'},
        {id:'ugc',label:'UGC',color:'#7c3aed',pattern:'dotted'}
      ];
      let active = false, observer, timer, host, style, summary, scopeSelect, buttons, collapseButton, body, themeObserver;
      let scope = 'all', enabled = new Set(types.map(t=>t.id)), marked = new Set();
      const normalizeHost = h => h.toLowerCase().replace(/^www\./,'');
      function classify(a) {
        const raw = (a.getAttribute('href')||'').trim();
        if (!raw || raw.startsWith('#') || a.hasAttribute('download')) return null;
        if (a.closest('[id="gdi-seo-tools-host"], [id="gdi-link-audit-panel-v2"]')) return null;
        let u;
        try { u = new URL(raw, document.baseURI); } catch (_) { return null; }
        if (!['http:','https:'].includes(u.protocol)) return null;
        if (u.hash && u.origin===location.origin && u.pathname===location.pathname && u.search===location.search) return null;
        const rel = new Set((a.getAttribute('rel')||'').toLowerCase().split(/\s+/).filter(Boolean));
        // Exclusive categories: qualified links never appear as ordinary follow links.
        const type = rel.has('sponsored') ? 'sponsored' : rel.has('ugc') ? 'ugc' : rel.has('nofollow') ? 'nofollow' : 'follow';
        return {type,external:normalizeHost(u.hostname)!==normalizeHost(location.hostname)};
      }
      function scan() {
        if (!active) return;
        const counts = Object.fromEntries(types.map(t=>[t.id,0]));
        const next = new Set(); let total=0, shown=0, skipped=0;
        for (const a of document.querySelectorAll('a[href]')) {
          const info=classify(a);
          if (!info) { skipped++; continue; }
          if ((scope==='external'&&!info.external)||(scope==='internal'&&info.external)) continue;
          counts[info.type]++; total++;
          if (!enabled.has(info.type)) continue;
          next.add(a); shown++;
          if(a.getAttribute(MARK)!==info.type) a.setAttribute(MARK,info.type);
        }
        for(const a of marked) if(!next.has(a)) a.removeAttribute(MARK);
        marked=next;
        for(const t of types) {
          const b=buttons.get(t.id); b.querySelector('.count').textContent=counts[t.id].toLocaleString();
          b.setAttribute('aria-pressed',String(enabled.has(t.id)));
        }
        summary.textContent=`${shown.toLocaleString()} highlighted / ${total.toLocaleString()} in scope · ${skipped.toLocaleString()} skipped`;
      }
      function schedule() { if(active && timer==null) timer=setTimeout(()=>{timer=null;scan();},120); }
      function relevant(n) { return n.nodeType===1 && (n.matches('a,base') || !!n.querySelector('a,base')); }
      function mountPanel() {
        host=document.createElement('div');host.id=HOST;
        host.style.cssText='all:initial!important;position:fixed!important;top:16px!important;right:16px!important;z-index:2147483647!important;width:min(310px,calc(100vw - 32px))!important;max-height:calc(100vh - 32px)!important;pointer-events:auto!important;';
        const root=host.attachShadow({mode:'open'});
        const css=document.createElement('style');css.textContent=`
          :host{color-scheme:light;--panel-accent:#2563eb} :host([data-gdi-theme="dark"]){color-scheme:dark} *{box-sizing:border-box} .panel{font:13px/1.45 system-ui,sans-serif;color:#172033;background:#fff;border:1px solid #dbe2ec;border-radius:14px;box-shadow:0 8px 32px #0f172a30;overflow:auto;max-height:calc(100vh - 32px)}
          header{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #e5eaf0} header strong{font-size:14px;flex:1} button,select{font:inherit;color:inherit;background:transparent;border:1px solid #cbd5e1;border-radius:7px;cursor:pointer} button:focus-visible,select:focus-visible{outline:2px solid #2563eb;outline-offset:2px} .icon{width:29px;height:29px;font-size:18px;line-height:1} .content{padding:12px 14px} .scope{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px} select{padding:5px 8px;max-width:170px;background:#fff} .legend{display:grid;grid-template-columns:1fr 1fr;gap:7px} .type{padding:8px;text-align:left;display:grid;grid-template-columns:12px 1fr;align-items:center;gap:4px 6px;min-width:0} .type[aria-pressed=false]{opacity:.48;border-style:dashed} .swatch{width:11px;height:11px;border:2px var(--pattern) var(--color);border-radius:2px} .count{grid-column:2;font-size:19px;font-weight:700;font-variant-numeric:tabular-nums} .actions{display:flex;gap:6px;margin-top:12px} .actions button{flex:1;padding:6px 4px} .summary{font-size:12px;color:#475569;margin-top:12px} .note{font-size:11px;color:#64748b;margin:6px 0 0} [hidden]{display:none!important}
          :host([data-gdi-theme="dark"]) .panel{background:#0f172a;color:#f1f5f9;border-color:#334155} :host([data-gdi-theme="dark"]) header{border-color:#334155} :host([data-gdi-theme="dark"]) button,:host([data-gdi-theme="dark"]) select{border-color:#475569} :host([data-gdi-theme="dark"]) select{background:#0f172a} :host([data-gdi-theme="dark"]) .summary,:host([data-gdi-theme="dark"]) .note{color:#cbd5e1} .type[aria-pressed=true]{background:color-mix(in srgb,var(--color) 8%,transparent);border-color:var(--color)} .actions button:hover{background:color-mix(in srgb,var(--panel-accent) 8%,transparent)}
        `;root.append(css);
        const panel=document.createElement('section');panel.className='panel';panel.setAttribute('role','region');panel.setAttribute('aria-label','Link highlighter');
        panel.innerHTML=`<header><strong>Link Highlighter</strong><button type="button" class="icon collapse" aria-label="Collapse link highlighter" aria-expanded="true">−</button><button type="button" class="icon close" aria-label="Remove link highlights">×</button></header><div class="content"><label class="scope">Link scope <select aria-label="Link scope"><option value="all">All links</option><option value="external">External only</option><option value="internal">Internal only</option></select></label><div class="legend" aria-label="Link types"></div><div class="actions"><button type="button" class="only">Dofollow only</button><button type="button" class="all">Show all types</button></div><div class="summary" aria-live="polite"></div><p class="note">Counts include DOM links, even hidden ones. Sponsored overrides UGC, then nofollow. Dofollow means no qualifying rel token; not a ranking guarantee.</p></div>`;
        root.append(panel);body=panel.querySelector('.content');summary=panel.querySelector('.summary');scopeSelect=panel.querySelector('select');buttons=new Map();
        for(const t of types){const b=document.createElement('button');b.type='button';b.className='type';b.setAttribute('aria-label',`Toggle ${t.label} highlights`);b.style.setProperty('--color',t.color);b.style.setProperty('--pattern',t.pattern);b.innerHTML=`<span class="swatch" aria-hidden="true"></span><span>${t.label}</span><span class="count">0</span>`;b.addEventListener('click',()=>{if(enabled.has(t.id))enabled.delete(t.id);else enabled.add(t.id);scan();});panel.querySelector('.legend').append(b);buttons.set(t.id,b);}
        scopeSelect.addEventListener('change',()=>{scope=scopeSelect.value;scan();});
        panel.querySelector('.only').addEventListener('click',()=>{enabled=new Set(['follow']);scan();});
        panel.querySelector('.all').addEventListener('click',()=>{enabled=new Set(types.map(t=>t.id));scan();});
        collapseButton=panel.querySelector('.collapse');collapseButton.addEventListener('click',()=>{body.hidden=!body.hidden;collapseButton.textContent=body.hidden?'+':'−';collapseButton.setAttribute('aria-expanded',String(!body.hidden));collapseButton.setAttribute('aria-label',body.hidden?'Expand link highlighter':'Collapse link highlighter');});
        panel.querySelector('.close').addEventListener('click',()=>stop());
        panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();stop();}});
        document.documentElement.append(host);
        const applyTheme=mode=>{if(host)host.setAttribute('data-gdi-theme',mode==='dark'?'dark':'light');};
        applyTheme(GDI.ThemeEngine?.get?.()||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
        const themeHost=GDI.ShadowRoot?.host;
        if(themeHost){
          applyTheme(themeHost.getAttribute('data-gdi-theme')||GDI.ThemeEngine?.get?.());
          themeObserver=new MutationObserver(()=>applyTheme(themeHost.getAttribute('data-gdi-theme')));
          themeObserver.observe(themeHost,{attributes:true,attributeFilter:['data-gdi-theme']});
        }
      }
      function clearLegacy(){for(const a of document.querySelectorAll('.gdi-dofollow-highlight,.gdi-nofollow-highlight')){a.classList.remove('gdi-dofollow-highlight','gdi-nofollow-highlight');delete a.dataset.gdiOriginalStyles;}document.getElementById('gdi-highlight-styles')?.remove();}
      function start(){
        if(active)return;
        clearLegacy(); scope='all';enabled=new Set(types.map(t=>t.id));
        document.getElementById(HOST)?.remove();document.getElementById(STYLE)?.remove();
        document.querySelectorAll(`[${MARK}]`).forEach(a=>a.removeAttribute(MARK));
        style=document.createElement('style');style.id=STYLE;
        style.textContent=types.map(t=>`a[${MARK}="${t.id}"]{outline:2px ${t.pattern} ${t.color}!important;outline-offset:1px!important;background-color:${t.color}24!important;}`).join('\n')+'\n'+`a[${MARK}]:focus-visible{outline:3px solid #2563eb!important;outline-offset:3px!important;}`;
        (document.head||document.documentElement).append(style);mountPanel();active=true;scan();
        observer=new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(relevant)))schedule();});
        observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href','rel','download']});
        window.addEventListener('popstate',schedule);window.addEventListener('hashchange',schedule);
      }
      function stop(notify=true){themeObserver?.disconnect();themeObserver=null;active=false;observer?.disconnect();observer=null;clearTimeout(timer);timer=null;window.removeEventListener('popstate',schedule);window.removeEventListener('hashchange',schedule);for(const a of marked)a.removeAttribute(MARK);marked.clear();document.querySelectorAll(`[${MARK}]`).forEach(a=>a.removeAttribute(MARK));host?.remove();style?.remove();host=style=null;clearLegacy();if(notify)GDI.showNotification('All link highlights removed','success');}
      return {toggle(){if(active){stop();return false;}start();return true;},stop};
    })();
    function toolHighlightDoFollow(){return linkHighlighter.toggle();}
    function toolRemoveHighlights(){linkHighlighter.stop();}
    function toolFindBlog(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      const baseUrl=window.location.origin;
      const blogPaths=[{path:'/blog',weight:10},{path:'/blogs',weight:9},{path:'/news',weight:8},{path:'/articles',weight:7},{path:'/posts',weight:6},{path:'/stories',weight:5},{path:'/journal',
      weight:5},{path:'/insights',weight:4},{path:'/updates',weight:3},];
      const blogKeywords=['blog','article','post','news','story'];
      const headerWrap=GDI.createElement('div',{styles:{flexShrink:'0'}});
      headerWrap.appendChild(GDI.createToolHeader('📰 Blog Page Finder','Deep scanning for blog pages, RSS feeds, and article directories...','var(--gdi-primary-gradient)'));
      content.appendChild(headerWrap);
      const loadingSection=GDI.createSection('🔍 Scanning...',[GDI.createElement('div',{styles:{textAlign:'center',padding:'40px'},children:[GDI.createElement('div',{styles:{fontSize:'40px',
      marginBottom:'16px',animation:'gdi-pulse 1.5s infinite'},text:'🔍',}),GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)',fontSize:'14px'},text:'Scanning common blog paths, internal links, and RSS feeds...',
      }),],}),]);
      content.appendChild(loadingSection);
      const resultsContainer=GDI.createElement('div',{styles:{display:'none',flex:'1',overflowY:'auto',paddingRight:'4px',flexDirection:'column',gap:'16px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(resultsContainer);
      const{close}=coreModal('Blog Page Finder',content,{width:'650px',maxWidth:'95vw'});
      function scanForFeeds(){
        const feeds=[];
        document.querySelectorAll('link[type="application/rss+xml"], link[type="application/atom+xml"]').forEach(link=>{
          if(link.href){
            let url=link.href;if(url.endsWith('/feed')||url.endsWith('/feed/')){
              url=url.replace(/\/feed\/?$/,'');
            }
            feeds.push({url,text:'RSS/Atom Feed Source',keyword:'feed',source:'Meta Tags (High Confidence)',weight:12});
          }
        });
        return feeds;
      }
      function scanPageForBlogLinks(){
        const foundLinks=[];
        const currentDomain=window.location.hostname.replace(/^www\./,'');
        $GDI.$$('a[href]').forEach(anchor=>{
          const href=anchor.getAttribute('href')||'';if(href.startsWith('javascript:')||href.startsWith('mailto:')||href.startsWith('#'))return;try{
            const urlObj=new URL(href,baseUrl);if(urlObj.hostname.replace(/^www\./,'')!==currentDomain)return;const text=GDI.cleanText(anchor.textContent).toLowerCase();const path=urlObj.pathname.toLowerCase();blogKeywords.forEach(keyword=>{
              if(text.includes(keyword)||path.includes(keyword)){
                if(!foundLinks.find(l=>l.url===urlObj.href)){
                  foundLinks.push({url:urlObj.href,text:GDI.cleanText(anchor.textContent)||href,keyword,source:'Internal Link',});
                }
              }
            });
          }catch(e){
          }
        });
        return foundLinks;
      }
      async function checkUrl(url,timeout=3000){
        const controller=new AbortController();
        const timeoutId=setTimeout(()=>controller.abort(),timeout);
        try{
          const response=await fetch(url,{method:'HEAD',signal:controller.signal,headers:{'User-Agent':navigator.userAgent},});
          clearTimeout(timeoutId);
          return response.ok;
        }catch{
          clearTimeout(timeoutId);
          return false;
        }
      }
      async function searchBlogPage(){
        const results=[];
        const feedResults=scanForFeeds();
        results.push(...feedResults);
        const pathResults=await Promise.all(blogPaths.map(async({path,weight})=>{
          const url=baseUrl+path;const ok=await checkUrl(url);return ok?{url,weight,source:'Common Path'}:null;
        }));
        results.push(...pathResults.filter(Boolean));
        const pageLinks=scanPageForBlogLinks();
        const verifiedLinks=await Promise.all(pageLinks.slice(0,5).map(async(link)=>{
          const ok=await checkUrl(link.url);return ok?{...link}:null;
        }));
        results.push(...verifiedLinks.filter(Boolean));
        const uniqueResults=[];
        const seen=new Set();
        results.forEach(r=>{
          const cleanUrl=r.url.replace(/\/$/,'').toLowerCase();if(!seen.has(cleanUrl)){
            seen.add(cleanUrl);uniqueResults.push({...r,score:(r.weight||0)+(r.source==='Internal Link'?5:0),});
          }
        });
        uniqueResults.sort((a,b)=>b.score-a.score);
        return uniqueResults;
      }
      searchBlogPage().then(results=>{
        loadingSection.style.display='none';resultsContainer.style.display='flex';if(results.length===0){
          resultsContainer.appendChild(GDI.createElement('div',{styles:{textAlign:'center',padding:'40px',color:'var(--gdi-text-muted)',fontSize:'14px'},text:'No blog pages found. Try checking the navigation menu or footer for blog links.',
          }));
        }else{
          const statsRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginBottom:'12px',flexShrink:'0'}});statsRow.appendChild(GDI.createBadge(`🔍 ${results.length} Candidates Found`,
          'primary'));const hasHighConfidence=results[0].score>=8;if(hasHighConfidence){
            statsRow.appendChild(GDI.createBadge(`✅ High Confidence Match`,'success'));
          }
          resultsContainer.appendChild(statsRow);const resultsList=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'},});results.forEach((result,i)=>{
            const isTop=i===0&&result.score>=8;const borderColor=isTop?'var(--gdi-success)':'var(--gdi-border)';const bgColor=isTop?'var(--gdi-success-light)':'var(--gdi-surface)';const badgeBg=isTop?'var(--gdi-success)':'var(--gdi-primary)';const card=GDI.createElement('div',
            {styles:{display:'flex',alignItems:'center',gap:'14px',padding:'16px',background:bgColor,border:`2px solid ${borderColor}`,borderRadius:window.DESIGN_TOKENS.radii.lg,cursor:'pointer',
            transition:`all 0.2s`,},});card.addEventListener('click',()=>{
              window.open(result.url,'_blank');
            });card.addEventListener('mouseenter',()=>{
              card.style.transform='translateY(-2px)';card.style.boxShadow='var(--gdi-shadow-md)';
            });card.addEventListener('mouseleave',()=>{
              card.style.transform='translateY(0)';card.style.boxShadow='none';
            });card.appendChild(GDI.createElement('span',{styles:{width:'36px',height:'36px',borderRadius:'50%',background:badgeBg,color:'#FFFFFF',display:'flex',alignItems:'center',justifyContent:'center',
            fontSize:'14px',fontWeight:'bold',flexShrink:'0',},text:isTop?'🏆':String(i+1),}));const info=GDI.createElement('div',{styles:{flex:'1',minWidth:'0'}});info.appendChild(GDI.createElement('div',
            {styles:{fontSize:'14px',fontWeight:'bold',color:'var(--gdi-text-primary)',marginBottom:'4px',fontFamily:'monospace',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',},
            text:result.url,}));info.appendChild(GDI.createElement('div',{styles:{fontSize:'11px',color:'var(--gdi-text-muted)',display:'flex',gap:'10px',flexWrap:'wrap'},children:[GDI.createElement('span',
            {text:`Source: ${result.source}`}),GDI.createElement('span',{text:`Confidence Score: ${result.score}/15`}),],}));card.appendChild(GDI.createButton('Visit →',(e)=>{
              e.stopPropagation();window.open(result.url,'_blank');
            },{variant:isTop?'success':'primary',fullWidth:false,size:'sm'}));card.appendChild(info);resultsList.appendChild(card);
          });resultsContainer.appendChild(resultsList);const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px',flexShrink:'0',flexWrap:'wrap'}});btnRow.appendChild(GDI.createButton('📋 Copy All URLs',
          ()=>{
            const urls=results.map(r=>r.url).join('\n');GDI.copyToClipboard(urls).then(()=>GDI.showNotification('✅ Copied to clipboard!','success'));
          },{variant:'secondary'}));btnRow.appendChild(GDI.createButton('🚀 Open Top Match',()=>{
            window.open(results[0].url,'_blank');
          },{variant:'primary'}));resultsContainer.appendChild(btnRow);
        }
      });
    }
    function toolFindGuestPost(){
      const content=GDI.createElement('div');
      const baseUrl=window.location.origin;
      const gpPaths=[{path:'/write-for-us',weight:10,category:'Direct'},{path:'/guest-post',weight:10,category:'Direct'},{path:'/guest-posting',weight:9,category:'Direct'},{path:'/submit-article',
      weight:9,category:'Submission'},{path:'/submit-guest-post',weight:10,category:'Submission'},{path:'/contribute',weight:9,category:'Contribution'},{path:'/contributors',weight:8,category:'Contribution'},
      {path:'/become-a-contributor',weight:9,category:'Contribution'},{path:'/become-an-author',weight:8,category:'Author'},{path:'/author-guidelines',weight:9,category:'Guidelines'},{path:'/writing-guidelines',
      weight:8,category:'Guidelines'},{path:'/submission-guidelines',weight:9,category:'Guidelines'},{path:'/blog/write-for-us',weight:8,category:'Blog'},{path:'/blog/guest-post',weight:8,
      category:'Blog'},];
      const gpKeywords=['write for us','guest post','submit article','contribute','guest author','become a contributor','guest blogging'];
      const negativeKeywords=['no guest posts','not accepting','submissions closed'];
      content.appendChild(GDI.createToolHeader('✍️ Guest Post Finder','Searching for guest posting opportunities...',window.DESIGN_TOKENS.colors.primaryGradient));
      const loadingSection=GDI.createSection('🔍 Searching...',[GDI.createElement('div',{styles:{textAlign:'center',padding:'40px'},children:[GDI.createElement('div',{styles:{fontSize:'40px',
      marginBottom:'16px',animation:'gdi-pulse 1.5s infinite'},text:'🔍',}),GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)'},text:'Scanning for guest post pages on this site...',
      }),],}),]);
      content.appendChild(loadingSection);
      const resultsContainer=GDI.createElement('div',{styles:{display:'none'}});
      const resultsList=GDI.createElement('div',{styles:{display:'grid',gap:'12px'},});
      resultsContainer.appendChild(GDI.createSection('📋 Opportunities Found',[resultsList]));
      content.appendChild(resultsContainer);
      const{close}=coreModal('Guest Post Finder',content,{width:'750px'});
      async function checkUrl(url,timeout=4000){
        const controller=new AbortController();
        const timeoutId=setTimeout(()=>controller.abort(),timeout);
        try{
          const response=await fetch(url,{method:'GET',signal:controller.signal,headers:{'User-Agent':navigator.userAgent},});
          clearTimeout(timeoutId);
          if(response.ok){
            const text=await response.text();
            const bodyText=text.replace(/<[^>]*>/g,' ').toLowerCase().substring(0,5000);
            if(negativeKeywords.some(k=>bodyText.includes(k))){
              return{url,confidence:0,status:'Closed'};
            }
            let keywordScore=0;
            const matchedKeywords=[];
            gpKeywords.forEach(kw=>{
              const count=(bodyText.match(new RegExp(kw,'gi'))||[]).length;if(count>0){
                keywordScore+=count*2;matchedKeywords.push(kw);
              }
            });
            const hasForm=text.includes('<form');
            const hasEmail=text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
            let confidence=Math.min(keywordScore*5,100);
            if(hasForm)confidence+=15;
            if(hasEmail)confidence+=10;
            const emails=text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)||[];
            return{url,confidence:Math.min(confidence,100),matchedKeywords:[...new Set(matchedKeywords)].slice(0,5),hasForm,emails:[...new Set(emails)].slice(0,3),status:confidence>=50?'Likely':confidence>=25?'Possible':'Unlikely',
            };
          }
          return null;
        }catch{
          clearTimeout(timeoutId);
          return null;
        }
      }
      async function searchGuestPostPages(){
        const results=[];
        const pathResults=await Promise.all(gpPaths.map(async({path,weight,category})=>{
          const result=await checkUrl(baseUrl+path);return result?{...result,weight,category,source:'Known Path'}:null;
        }));
        results.push(...pathResults.filter(Boolean));
        const uniqueResults=[];
        const seen=new Set();
        results.forEach(r=>{
          if(!seen.has(r.url)){
            seen.add(r.url);uniqueResults.push(r);
          }
        });
        uniqueResults.sort((a,b)=>b.confidence-a.confidence);
        return uniqueResults;
      }
      searchGuestPostPages().then(results=>{
        loadingSection.style.display='none';resultsContainer.style.display='block';if(results.length===0){
          resultsList.appendChild(GDI.createElement('div',{styles:{textAlign:'center',padding:'40px',color:'var(--gdi-text-muted)',fontSize:DT.typography.sizes.md},text:'No guest post opportunities found on this site.',
          }));
        }else{
          results.forEach((result,i)=>{
            const confidenceLevel=result.confidence>=70?'high':result.confidence>=40?'medium':'low';const confidenceColors={high:{border:window.DESIGN_TOKENS.colors.success,bg:window.DESIGN_TOKENS.colors.successLight,
            badge:{bg:window.DESIGN_TOKENS.colors.success,text:'HIGH'}},medium:{border:window.DESIGN_TOKENS.colors.warning,bg:window.DESIGN_TOKENS.colors.warningLight,badge:{bg:window.DESIGN_TOKENS.colors.warning,
            text:'MED'}},low:{border:'var(--gdi-text-muted)',bg:'var(--gdi-surface-secondary)',badge:{bg:'var(--gdi-text-muted)',text:'LOW'}},};const style=confidenceColors[confidenceLevel];const card=GDI.createElement('div',
            {styles:{padding:'18px',background:style.bg,border:`2px solid ${style.border}`,borderRadius:window.DESIGN_TOKENS.radii.lg,transition:`all ${DT.transitions.fast}`,},});card.addEventListener('mouseenter',
            ()=>{
              card.style.transform='translateY(-2px)';card.style.boxShadow=DT.shadows.md;
            });card.addEventListener('mouseleave',()=>{
              card.style.transform='translateY(0)';card.style.boxShadow='none';
            });const headerRow=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'10px',flexWrap:'wrap',gap:'8px',},});headerRow.appendChild(GDI.createElement('div',
            {styles:{display:'flex',alignItems:'center',gap:'8px'},children:[GDI.createBadge(`#${i+1}`,'primary'),GDI.createBadge(result.confidence>=70?'HIGH':result.confidence>=40?'MED':'LOW',
            result.confidence>=70?'success':result.confidence>=40?'warning':'info'),GDI.createBadge(result.status,result.status==='Likely'?'success':'warning'),],}));const visitBtn=GDI.createButton('Visit Page →',
            ()=>{
              window.open(result.url,'_blank');
            },{variant:'primary',fullWidth:false});headerRow.appendChild(visitBtn);card.appendChild(headerRow);card.appendChild(GDI.createElement('div',{styles:{fontFamily:DT.typography.fontMono,
            fontSize:DT.typography.sizes.base,color:window.DESIGN_TOKENS.colors.primary,wordBreak:'break-all',marginBottom:'8px',},text:result.url,}));if(result.matchedKeywords?.length>0){
              const kwRow=GDI.createElement('div',{styles:{display:'flex',flexWrap:'wrap',gap:'6px',marginBottom:'8px'},});result.matchedKeywords.forEach(kw=>{
                kwRow.appendChild(GDI.createElement('span',{styles:{padding:'3px 8px',background:'var(--gdi-surface-tertiary)',borderRadius:window.DESIGN_TOKENS.radii.full,fontSize:DT.typography.sizes.xs,
                color:'var(--gdi-text-secondary)',},text:kw,}));
              });card.appendChild(kwRow);
            }
            const metaRow=GDI.createElement('div',{styles:{display:'flex',gap:'12px',fontSize:DT.typography.sizes.sm,color:'var(--gdi-text-muted)',flexWrap:'wrap',},children:[GDI.createElement('span',
            {text:`🎯 Confidence: ${result.confidence}%`}),result.hasForm?GDI.createElement('span',{text:'📝 Has Form'}):null,result.emails?.length>0?GDI.createElement('span',{text:'📧 Has Email'}):null,
            GDI.createElement('span',{text:`📂 ${result.category}`}),].filter(Boolean),});card.appendChild(metaRow);if(result.emails?.length>0){
              const emailRow=GDI.createElement('div',{styles:{display:'flex',flexWrap:'wrap',gap:'6px',marginTop:'8px'},});result.emails.forEach(email=>{
                const chip=GDI.createElement('span',{styles:{padding:'4px 10px',background:'#DBEAFE',color:'#1E40AF',borderRadius:window.DESIGN_TOKENS.radii.full,fontSize:DT.typography.sizes.xs,fontFamily:DT.typography.fontMono,
                cursor:'pointer',},text:email,});chip.addEventListener('click',(e)=>{
                  e.stopPropagation();GDI.copyToClipboard(email).then(()=>GDI.showNotification('✅ Email copied!','success'));
                });emailRow.appendChild(chip);
              });card.appendChild(emailRow);
            }
            resultsList.appendChild(card);
          });resultsContainer.appendChild(GDI.createButton('📊 Export Results as CSV',()=>{
            let csv='Rank,URL,Confidence,Status,Category,Has Form,Emails\n';results.forEach((r,i)=>{
              csv+=`"${i+1}","${r.url}","${r.confidence}%","${r.status}","${r.category}","${r.hasForm}","${(r.emails||[]).join('; ')}"\n`;
            });const blob=new Blob(['\ufeff'+csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`guest-posts-${window.location.hostname}-${new Date().toISOString().slice(0,
            10)}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!','success');
          },{variant:'secondary'}));
        }
      });
    }
    function toolFillContactForm(settings={}){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      content.appendChild(GDI.createToolHeader('📝 Smart Outreach Auto-Filler','Auto-detects site niche and fills forms with personalized pitches',window.DESIGN_TOKENS.colors.primaryGradient));
      let siteName='';
      const title=document.title;
      const separators=['|','-','–','—','•','·',':','»'];
      for(const sep of separators){
        const parts=title.split(sep);
        if(parts.length>1&&parts[0].trim().length>2){
          siteName=parts[0].trim();
          break;
        }
      }
      if(!siteName)siteName=document.querySelector('meta[property="og:site_name"]')?.getAttribute('content')||'';
      if(!siteName){
        const domain=window.location.hostname.replace(/^www\./,'').split('.')[0];
        siteName=domain.charAt(0).toUpperCase()+domain.slice(1);
      }
      function analyzeSiteContent(){
        const headings=Array.from(document.querySelectorAll('h1, h2, h3')).map(h=>(h.innerText||h.textContent).trim()).filter(h=>h.length>10&&h.length<200).slice(0,5);
        const allText=headings.join(' ').toLowerCase();
        if(allText.match(/tech|software|development|programming|code|digital|ai|app/))return'technology';
        if(allText.match(/business|marketing|startup|entrepreneur|finance|sales/))return'business';
        if(allText.match(/health|wellness|fitness|medical|nutrition|diet/))return'health';
        if(allText.match(/travel|adventure|destination|tour|hotel/))return'travel';
        return'general';
      }
      const siteNiche=analyzeSiteContent();
      const subjectTemplates={technology:`Tech Content Contribution for ${siteName}`,business:`Business Article Contribution to ${siteName}`,health:`Health & Wellness Article for ${siteName}`,
      travel:`Travel Guest Post for ${siteName}`,general:`Content Contribution Inquiry for ${siteName}`};
      const messageTemplates={technology:`Hi ${siteName} team,\n\nI've been following your tech coverage and I'm very interested in contributing a high-quality technical article that would resonate with your audience. I specialize in software development and AI/ML and would love to share unique insights.\n\nDo you currently accept editorial contributions? I'd love to share some topic ideas.\n\nBest,\n[Name]`,
      business:`Hi ${siteName} team,\n\nI've been impressed by your business content and I'm eager to contribute a guest article with actionable insights. With my experience in digital marketing and business strategy, I can offer valuable perspectives.\n\nDo you currently accept guest posts? Let me know and I can send over a few pitches.\n\nBest,\n[Name]`,
      health:`Hi ${siteName} team,\n\nYour health content is truly informative, and I'd love to contribute an evidence-based article on a trending wellness topic that your readers would appreciate.\n\nAre you open to guest contributors right now? I have some great ideas in mind.\n\nBest,\n[Name]`,
      travel:`Hi ${siteName} team,\n\nI've enjoyed your travel content and would love to share destination insights and travel tips that your audience would find valuable and engaging.\n\nDo you currently accept guest posts or destination guides? Let me know!\n\nBest,\n[Name]`,
      general:`Hi ${siteName} team,\n\nI've been exploring your content and I'm interested in contributing a high-quality guest article that provides genuine value to your readers.\n\nDo you currently accept editorial contributions or guest posts? I'd love to share some topic ideas that your audience would enjoy.\n\nBest,\n[Name]`};
      const scrollArea=GDI.createElement('div',{styles:{flex:'1',overflowY:'auto',paddingRight:'4px',display:'flex',flexDirection:'column',gap:'16px'},attrs:{className:'gdi-scrollbar'}});
      scrollArea.appendChild(GDI.createElement('div',{styles:{display:'flex',gap:'10px',flexWrap:'wrap',marginBottom:'8px'},children:[GDI.createBadge(`🎯 Detected Site: ${siteName}`,'primary'),
      GDI.createBadge(`📂 Detected Niche: ${siteNiche.toUpperCase()}`,'info')]}));
      const personaSection=GDI.createSection('👤 Your Persona',[GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}})]);
      const{wrapper:nameWrap,input:nameInput}=GDI.createInputField({label:'Full Name',id:'cf-name',defaultValue:settings.userName||'John Doe'});
      const{wrapper:emailWrap,input:emailInput}=GDI.createInputField({label:'Email Address',id:'cf-email',defaultValue:settings.userEmail||'contact@example.com'});
      const{wrapper:phoneWrap,input:phoneInput}=GDI.createInputField({label:'Phone (Optional)',id:'cf-phone',defaultValue:settings.userPhone||''});
      const{wrapper:subWrap,input:subInput}=GDI.createInputField({label:'Subject Line',id:'cf-sub',defaultValue:subjectTemplates[siteNiche]});
      [nameWrap,emailWrap,phoneWrap,subWrap].forEach(w=>w.style.marginBottom='0');
      personaSection.querySelector('div').appendChild(nameWrap);
      personaSection.querySelector('div').appendChild(emailWrap);
      personaSection.querySelector('div').appendChild(phoneWrap);
      personaSection.querySelector('div').appendChild(subWrap);
      scrollArea.appendChild(personaSection);
      const messageSection=GDI.createSection('✉️ Message Payload',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'}})]);
      const{wrapper:msgWrap,textarea:msgInput}=GDI.createTextarea({label:'Message Body',id:'cf-msg',defaultValue:messageTemplates[siteNiche],rows:8});
      msgWrap.style.marginBottom='0';
      messageSection.querySelector('div').appendChild(msgWrap);
      scrollArea.appendChild(messageSection);
      content.appendChild(scrollArea);
      function updateMessage(){
        const name=nameInput.value.trim()||'John Doe';
        msgInput.value=messageTemplates[siteNiche].replace(/\[Name\]/g,name);
      }
      nameInput.addEventListener('input',updateMessage);
      updateMessage();
      function executeFill(){
        const formData={name:nameInput.value.trim(),email:emailInput.value.trim(),phone:phoneInput.value.trim(),subject:subInput.value.trim(),message:msgInput.value.trim()};
        const FIELD_PATTERNS={name:{keywords:['name','full name','author','first','last'],value:formData.name},email:{keywords:['email','mail','e-mail'],value:formData.email},phone:{keywords:['phone',
        'mobile','contact','cell','tel'],value:formData.phone},subject:{keywords:['subject','topic','regarding','title'],value:formData.subject},message:{keywords:['message','comment','body',
        'query','inquiry'],isTextarea:true,value:formData.message},};
        function calculateMatchScore(element,fieldConfig){
          let score=0;
          const text=((element.name||'')+' '+(element.id||'')+' '+(element.placeholder||'')+' '+(element.getAttribute('aria-label')||'')+' '+(element.closest('label')?.textContent||'')).toLowerCase();
          const elementType=(element.type||element.tagName).toLowerCase();
          fieldConfig.keywords.forEach(keyword=>{
            if(text.includes(keyword))score+=10;
          });
          if(fieldConfig.isTextarea&&element.tagName==='TEXTAREA')score+=20;
          if(elementType==='email'&&fieldConfig.keywords.includes('email'))score+=25;
          if(elementType==='tel'&&fieldConfig.keywords.includes('phone'))score+=25;
          return score;
        }
        function setFieldValue(el,val){
          if(!el||!val)return false;
          const nativeSetter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value')?.set;
          if(nativeSetter)nativeSetter.call(el,val);
          else el.value=val;
          ['input','change','blur'].forEach(eventType=>el.dispatchEvent(new Event(eventType,{bubbles:true})));
          const oldBg=el.style.backgroundColor;
          el.style.backgroundColor='var(--gdi-success-light)';
          setTimeout(()=>el.style.backgroundColor=oldBg,1000);
          return true;
        }
        const inputs=document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), textarea');
        const fieldAssignments=new Map();
        let filledCount=0;
        inputs.forEach(el=>{
          const scores={};Object.entries(FIELD_PATTERNS).forEach(([fieldName,config])=>{
            const score=calculateMatchScore(el,config);if(score>0)scores[fieldName]=score;
          });if(Object.keys(scores).length>0)fieldAssignments.set(el,scores);
        });
        const filledFields=new Set();
        const assignedData=new Set();
        fieldAssignments.forEach((scores,el)=>{
          if(filledFields.has(el))return;const bestMatch=Object.entries(scores).filter(([fieldName])=>!assignedData.has(fieldName)).sort((a,b)=>b[1]-a[1])[0];if(bestMatch&&bestMatch[1]>0){
            const[fieldName]=bestMatch;const value=FIELD_PATTERNS[fieldName]?.value;if(value&&setFieldValue(el,value)){
              filledFields.add(el);assignedData.add(fieldName);filledCount++;
            }
          }
        });
        if(filledCount>0){
          GDI.showNotification(`✅ Successfully injected ${filledCount} fields!`,'success');
        }else{
          GDI.showNotification('⚠️ Could not find a recognizable contact form on this page.','warning');
        }
      }
      const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px',flexShrink:'0',flexWrap:'wrap'}});
      btnRow.appendChild(GDI.createButton('⚡ Auto-Fill Page Form',executeFill,{variant:'primary'}));
      btnRow.appendChild(GDI.createButton('📋 Copy Message',()=>{
        GDI.copyToClipboard(msgInput.value).then(()=>GDI.showNotification('✅ Message copied!','success'));
      },{variant:'secondary'}));
      btnRow.appendChild(GDI.createButton('🗑️ Clear Page Form',()=>{
        document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]), textarea').forEach(el=>{
          el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));
        });GDI.showNotification('🧹 Form cleared','info');
      },{variant:'danger'}));
      content.appendChild(btnRow);
      const{close}=coreModal('Contact Form Filler',content,{width:'700px',maxWidth:'95vw'});
    }
    function toolSearchOperators(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'}});
      const currentDomain=window.location.hostname.replace(/^www\./,'');
      const operatorTemplates=[{cat:'Indexation & Tech',name:'Check Total Indexed Pages',template:'site:{domain}'},{cat:'Indexation & Tech',name:'Check Subdomains Only',template:'site:*.{domain} -www'},
      {cat:'Indexation & Tech',name:'Find Non-Secure Pages (HTTP)',template:'site:{domain} -inurl:https'},{cat:'Indexation & Tech',name:'View Google Cache',template:'cache:{domain}'},{cat:'Indexation & Tech',
      name:'Find URL Parameters',template:'site:{domain} inurl:?'},{cat:'Content Audits',name:'Find Keyword in Title',template:'site:{domain} intitle:"{kw}"'},{cat:'Content Audits',name:'Find Keyword in URL',
      template:'site:{domain} inurl:"{kw}"'},{cat:'Content Audits',name:'Find Keyword in Body Text',template:'site:{domain} intext:"{kw}"'},{cat:'Content Audits',name:'Find Exact Match Phrases',
      template:'site:{domain} "{kw}"'},{cat:'File Discovery',name:'Find PDF Documents',template:'site:{domain} filetype:pdf'},{cat:'File Discovery',name:'Find Excel Spreadsheets',template:'site:{domain} filetype:xls OR filetype:xlsx'},
      {cat:'File Discovery',name:'Find Word Documents',template:'site:{domain} filetype:doc OR filetype:docx'},{cat:'File Discovery',name:'Find PowerPoints',template:'site:{domain} filetype:ppt OR filetype:pptx'},
      {cat:'File Discovery',name:'Find Text/Log Files',template:'site:{domain} filetype:txt OR filetype:log'},{cat:'Prospecting & PR',name:'Find Mentions (Excluding Own Site)',template:'"{kw}" -site:{domain}'},
      {cat:'Prospecting & PR',name:'Find Competitor Alternatives',template:'related:{domain}'},{cat:'Prospecting & PR',name:'Find Guest Post Opportunities',template:'"{kw}" "write for us" OR "guest post"'},
      {cat:'Prospecting & PR',name:'Find Forums & Discussions',template:'"{kw}" inurl:forum OR inurl:community'},];
      content.appendChild(GDI.createToolHeader('🔎 Advanced Search Operators','Uncover hidden indexation issues, exposed files, and PR opportunities',window.DESIGN_TOKENS.colors.primaryGradient));
      const settingsSection=GDI.createSection('⚙️ Search Configuration',[GDI.createElement('div',{styles:{display:'flex',gap:'16px',flexWrap:'wrap'}})]);
      const{wrapper:domainWrapper,input:domainInput}=GDI.createInputField({label:'🌐 Target Domain',id:'so-domain',placeholder:'e.g., example.com',defaultValue:currentDomain,});
      domainWrapper.style.flex='1';
      domainWrapper.style.minWidth='200px';
      domainWrapper.style.marginBottom='0';
      const{wrapper:kwWrapper,input:kwInput}=GDI.createInputField({label:'🎯 Target Keyword',id:'so-keyword',placeholder:'e.g., seo, marketing, pricing',defaultValue:'seo',});
      kwWrapper.style.flex='1';
      kwWrapper.style.minWidth='200px';
      kwWrapper.style.marginBottom='0';
      settingsSection.querySelector('div').appendChild(domainWrapper);
      settingsSection.querySelector('div').appendChild(kwWrapper);
      content.appendChild(settingsSection);
      const resultsContainer=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'}});
      content.appendChild(resultsContainer);
      function generateQueries(){
        let domain=domainInput.value.trim().replace(/^https?:\/\//,'').replace(/\/$/,'');
        if(!domain)domain='example.com';
        const kw=kwInput.value.trim()||'keyword';
        const categories={};
        operatorTemplates.forEach(qt=>{
          if(!categories[qt.cat])categories[qt.cat]=[];const finalQuery=qt.template.replace(/\{domain\}/g,domain).replace(/\{kw\}/g,kw).replace(/\s+/g,' ').trim();categories[qt.cat].push({name:qt.name,
          query:finalQuery});
        });
        return categories;
      }
      function renderQueries(){
        resultsContainer.innerHTML='';
        const categories=generateQueries();
        Object.entries(categories).forEach(([catName,queries])=>{
          const catCard=GDI.createElement('div',{styles:{background:'var(--gdi-surface)',border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.lg,overflow:'hidden'}});const header=GDI.createElement('div',
          {styles:{padding:'12px 16px',background:'var(--gdi-surface-secondary)',borderBottom:`1px solid var(--gdi-border)`,display:'flex',justifyContent:'space-between',alignItems:'center'},
          children:[GDI.createElement('div',{styles:{fontWeight:'bold',fontSize:'14px',color:'var(--gdi-text-primary)'},text:`${catName} (${queries.length})`}),GDI.createButton('Open All',()=>{
            queries.forEach((q,i)=>{
              setTimeout(()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`,'_blank'),i*300);
            });GDI.showNotification(`Opening ${queries.length} searches...`,'success');
          },{variant:'secondary',size:'sm',fullWidth:false})]});
          const list=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column'}});
          queries.forEach(q=>{
            const row=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',borderBottom:`1px solid var(--gdi-border-light)`,transition:'background 0.2s',
            gap:'12px'}});row.addEventListener('mouseenter',()=>row.style.background='var(--gdi-surface-secondary)');row.addEventListener('mouseleave',()=>row.style.background='transparent');const info=GDI.createElement('div',
            {styles:{flex:'1',minWidth:'0',pointerEvents:'none'}});info.appendChild(GDI.createElement('div',{styles:{fontSize:'13px',fontWeight:'bold',color:'var(--gdi-text-primary)',marginBottom:'4px'},
            text:q.name}));info.appendChild(GDI.createElement('div',{styles:{fontSize:'12px',color:'var(--gdi-primary)',fontFamily:'monospace',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},
            text:q.query}));const actions=GDI.createElement('div',{styles:{display:'flex',gap:'8px',zIndex:'10',position:'relative'}});actions.appendChild(GDI.createButton('Copy',()=>{
              GDI.copyToClipboard(q.query).then(()=>GDI.showNotification('✅ Copied!','success'));
            },{variant:'secondary',size:'sm',fullWidth:false}));actions.appendChild(GDI.createButton('Search',()=>{
              window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`,'_blank');
            },{variant:'primary',size:'sm',fullWidth:false}));row.appendChild(info);row.appendChild(actions);list.appendChild(row);
          });
          catCard.appendChild(header);
          catCard.appendChild(list);
          resultsContainer.appendChild(catCard);
        });
      }
      const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'8px',flexWrap:'wrap'}});
      btnRow.appendChild(GDI.createButton('🚀 Open All Queries (Caution)',()=>{
        const categories=generateQueries();const allQueries=Object.values(categories).flat();if(confirm(`This will open ${allQueries.length} Google searches in new tabs. Continue?`)){
          allQueries.forEach((sq,i)=>{
            setTimeout(()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(sq.query)}`,'_blank'),i*300);
          });GDI.showNotification(`✅ Opening ${allQueries.length} searches...`,'success');
        }
      },{variant:'primary'}));
      btnRow.appendChild(GDI.createButton('📋 Copy All Strings',()=>{
        const categories=generateQueries();const allQueries=Object.values(categories).flat().map(q=>q.query);GDI.copyToClipboard(allQueries.join('\n')).then(()=>GDI.showNotification('✅ Queries copied!',
        'success'));
      },{variant:'secondary'}));
      btnRow.appendChild(GDI.createButton('📊 Export CSV',()=>{
        const categories=generateQueries();let csv='Category,Description,Search String\n';Object.entries(categories).forEach(([catName,queries])=>{
          queries.forEach(q=>{
            csv+=`"${catName}","${q.name}","${q.query.replace(/"/g,'""')}"\n`;
          });
        });const blob=new Blob(['\ufeff'+csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`search-operators-${Date.now()}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!',
        'success');
      },{variant:'secondary'}));
      content.appendChild(btnRow);
      renderQueries();
      domainInput.addEventListener('input',GDI.debounce(renderQueries,300));
      kwInput.addEventListener('input',GDI.debounce(renderQueries,300));
      coreModal('Advanced Search Operators',content,{width:'800px',maxWidth:'95vw'});
    }
    function toolPaymentForm(type,settings={}){
      const content=GDI.createElement('div');
      const defaults={currency:settings.defaultCurrency||'USD',amount:settings.defaultAmount||'50',yourName:settings.userName||'Your Name',};
      const titles={'advance':'Advance Payment Request (PayPal)','paypal':'Payment Request (PayPal)','gcash':'Payment Request (GCash)',};
      const gradients={'advance':window.DESIGN_TOKENS.colors.primaryGradient,'paypal':window.DESIGN_TOKENS.colors.primaryGradient,'gcash':window.DESIGN_TOKENS.colors.primaryGradient,};
      content.appendChild(GDI.createToolHeader(`💰 ${titles[type]||'Payment Request'}`,'Fill in the details to generate your email template',gradients[type]||window.DESIGN_TOKENS.colors.primaryGradient));
      const fields=[];
      if(type==='advance'){
        fields.push({label:'Client Account',id:'account',placeholder:'e.g., ABC Media',required:true},{label:'PayPal Account Name',id:'paypalName',placeholder:'name@example.com',required:true},
        {label:'PayPal Details / Invoice',id:'paypalDetails',placeholder:'INV-123',required:true},{label:'Amount',id:'amount',placeholder:'50',required:true,defaultValue:defaults.amount},{label:'Currency',
        id:'currency',placeholder:'USD',required:true,defaultValue:defaults.currency},{label:'Article Title',id:'articleTitle',placeholder:'Article title...'},{label:'Website',id:'website',
        placeholder:'example.com',required:true},{label:'Your Name',id:'yourName',placeholder:'Your Name',required:true,defaultValue:defaults.yourName});
      }else if(type==='paypal'){
        fields.push({label:'Your Name',id:'yourName',placeholder:'Your Name',required:true,defaultValue:defaults.yourName},{label:'Client Account',id:'clientAccount',placeholder:'Client Account Name',
        required:true},{label:'PayPal Account Name',id:'paypalAccountName',placeholder:'N/A'},{label:'PayPal Invoice',id:'paypalInvoice',placeholder:'N/A'},{label:'Amount',id:'amount',placeholder:'50',
        required:true,defaultValue:defaults.amount},{label:'Currency',id:'currency',placeholder:'USD',required:true,defaultValue:defaults.currency},{label:'Article Title',id:'articleTitle',
        placeholder:'Article title...'},{label:'Website URL',id:'website',placeholder:window.location.hostname},{label:'Published Link',id:'publishedLink',placeholder:'N/A'});
      }else if(type==='gcash'){
        fields.push({label:'Your Name',id:'yourName',placeholder:'Your Name',required:true,defaultValue:defaults.yourName},{label:'Client Account',id:'clientAccount',placeholder:'Client Account Name',
        required:true},{label:'GCash Account Name',id:'gcashName',placeholder:'N/A',required:true},{label:'GCash Account Number',id:'gcashNumber',placeholder:'N/A',required:true},{label:'Amount',
        id:'amount',placeholder:'50',required:true,defaultValue:defaults.amount},{label:'Article Title',id:'articleTitle',placeholder:'Article title...'},{label:'Website URL',id:'website',placeholder:window.location.hostname},
        {label:'Published Link',id:'publishedLink',placeholder:'N/A'});
      }
      const inputs={};
      const formSection=GDI.createSection('📝 Payment Details',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'},}),]);
      fields.forEach(field=>{
        const{wrapper,input}=GDI.createInputField({label:field.label,id:field.id,placeholder:field.placeholder,required:field.required,defaultValue:field.defaultValue||'',});formSection.querySelector('div').appendChild(wrapper);inputs[field.id]=input;
      });
      content.appendChild(formSection);
      const previewSection=GDI.createSection('👁️ Email Preview',[GDI.createElement('div',{attrs:{id:'email-preview'},styles:{padding:'16px',background:'var(--gdi-surface-secondary)',border:`1px solid ${'var(--gdi-border)'}`,
      borderRadius:window.DESIGN_TOKENS.radii.md,fontFamily:DT.typography.fontFamily,fontSize:DT.typography.sizes.base,whiteSpace:'pre-wrap',lineHeight:'1.6',color:'var(--gdi-text-primary)',
      minHeight:'100px',},text:'Fill in the fields above to generate your email...',}),]);
      content.appendChild(previewSection);
      function generateEmail(){
        const getVal=(id)=>inputs[id]?.value?.trim()||'N/A';
        let email='';
        if(type==='advance'){
          email=`Hi Ms. Rose,

This is an Advance PayPal payment request for ${getVal('account')} account. Here are the details:

PayPal Account Name: ${getVal('paypalName')}
PayPal Details/Invoice: ${getVal('paypalDetails')}
Amount: ${getVal('amount')
          }
Currency: ${getVal('currency')}
Article Title: ${getVal('articleTitle')}
Website: ${getVal('website')}

Please let me know if you have any questions or concerns. Thank you.

Regards,
${getVal('yourName')}`;
        }else if(type==='paypal'){
          email=`Hi Ms. Rose,

This is a PayPal payment request for the ${getVal('clientAccount')} account. Here are the details:

PayPal Account Name: ${getVal('paypalAccountName')}
PayPal Invoice: ${getVal('paypalInvoice')}
Amount: ${getVal('amount')
          }
Currency: ${getVal('currency')}
Article Title: ${getVal('articleTitle')}
Website: ${getVal('website')}
Published Link: ${getVal('publishedLink')}

Please let me know if you have any questions or concerns. Thank you.

Regards,
${getVal('yourName')
          }`;
        }else if(type==='gcash'){
          email=`Hi Ms. Rose,

This is a GCash payment request for the ${getVal('clientAccount')}. Here are the details:

GCash Account Name: ${getVal('gcashName')}
GCash Account Number: ${getVal('gcashNumber')}
Amount: ${getVal('amount')}
Currency: Php
Article Title: ${getVal('articleTitle')
          }
Website: ${getVal('website')}
Published Link: ${getVal('publishedLink')}

Please let me know if you have any questions or concerns. Thank you.

Regards,
${getVal('yourName')}`;
        }
        return email;
      }
      function updatePreview(){
        const preview=content.querySelector('#email-preview');
        if(preview){
          const email=generateEmail();
          preview.textContent=email;
        }
      }
      Object.values(inputs).forEach(input=>{
        input.addEventListener('input',updatePreview);
      });
      setTimeout(updatePreview,100);
      const buttonRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px'},});
      buttonRow.appendChild(GDI.createButton('📋 Copy Email',()=>{
        const email=generateEmail();GDI.copyToClipboard(email).then(()=>GDI.showNotification('✅ Email copied to clipboard!','success'));
      },{variant:'primary'}));
      buttonRow.appendChild(GDI.createButton('🔄 Reset Fields',()=>{
        Object.values(inputs).forEach(input=>{
          input.value=input.defaultValue||'';
        });updatePreview();GDI.showNotification('Fields reset!','info');
      },{variant:'secondary'}));
      content.appendChild(buttonRow);
      const{close}=coreModal(titles[type]||'Payment Request',content,{width:'600px'});
    }
    function toolArticleForm(type,settings={}){
      const content=GDI.createElement('div');
      const defaults={yourName:settings.userName||'Your Name',};
      const title=type==='full'?'Sending Article (Detailed)':'Quick Article';
      content.appendChild(GDI.createToolHeader(`📤 ${title}`,'Generate professional article submission emails',window.DESIGN_TOKENS.colors.primaryGradient));
      const inputs={};
      const fields=[];
      if(type==='full'){
        fields.push({label:'Your Name',id:'yourName',placeholder:'Your Name',required:true,defaultValue:defaults.yourName},{label:"Webmaster's Name",id:'webmaster',placeholder:'Enter Webmaster Name',
        required:true},{label:'Website URL',id:'website',placeholder:'https://example.com',required:true},{label:'Payment Amount',id:'amount',placeholder:'$500',required:true},{label:'Article Title (for URL slug)',
        id:'articleTitle',placeholder:'How to Create Bookmarklets',required:true});
      }else{
        fields.push({label:'Webmaster Name',id:'webmasterName',placeholder:'John Doe',required:true},{label:'Website',id:'website',placeholder:'example.com',required:true},{label:'Your Name',
        id:'yourName',placeholder:'Your Name',required:true,defaultValue:defaults.yourName});
      }
      const formSection=GDI.createSection('📝 Article Details',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'},}),]);
      fields.forEach(field=>{
        const{wrapper,input}=GDI.createInputField({label:field.label,id:field.id,placeholder:field.placeholder,required:field.required,defaultValue:field.defaultValue||'',});formSection.querySelector('div').appendChild(wrapper);inputs[field.id]=input;
      });
      content.appendChild(formSection);
      const previewSection=GDI.createSection('👁️ Email Preview',[GDI.createElement('div',{attrs:{id:'article-preview'},styles:{padding:'16px',background:'var(--gdi-surface-secondary)',border:`1px solid ${'var(--gdi-border)'}`,
      borderRadius:window.DESIGN_TOKENS.radii.md,whiteSpace:'pre-wrap',lineHeight:'1.6',fontSize:DT.typography.sizes.base,color:'var(--gdi-text-primary)',minHeight:'100px',},text:'Fill in the fields above to generate your email...',
      }),]);
      content.appendChild(previewSection);
      function generateEmail(){
        const getVal=(id)=>inputs[id]?.value?.trim()||'';
        if(type==='full'){
          const slug=getVal('articleTitle').toLowerCase().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-');
          return`Hi ${getVal('webmaster')},

I hope this email finds you well. I'm writing to confirm that the article is now ready for publication. Attached, you'll find the finalized article for inclusion on your website ${getVal('website')}. As agreed, the payment of ${getVal('amount')
          } will be processed upon publication.

To ensure a smooth process, kindly adhere to the following guidelines:

• The link included in the article should be a do-follow link.
• Please avoid tagging the post as sponsored or adding any form of compensated disclaimer.
• Please do not include other external links to the article/if you do make sure they are credible websites and marked as no-follow.
• Incorporate the full article topic into the URL slug (${slug}).
• The article and link must remain active for a minimum of 12 months.
• Please publish the article as-is without edits.
• Publication TAT/DATE: 24-48hrs.

For payment, PayPal is the preferred method. Once the article is live, please send a PayPal invoice to my email address and include the live URL for reference.

If you have any questions or need further clarification, feel free to reach out.

Best regards,
${getVal('yourName')
          }`;
        }else{
          return`Hi ${getVal('webmasterName')},

I hope this email finds you well.

Attached is another article for publication on ${getVal('website')}, under the same terms and agreement as before.

Please let me know if you have any questions or need further adjustments.

Looking forward to your feedback.

Best regards,
${getVal('yourName')
          }`;
        }
      }
      function updatePreview(){
        const preview=content.querySelector('#article-preview');
        if(preview){
          preview.textContent=generateEmail();
        }
      }
      Object.values(inputs).forEach(input=>{
        input.addEventListener('input',updatePreview);
      });
      setTimeout(updatePreview,100);
      const buttonRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px'},});
      buttonRow.appendChild(GDI.createButton('📋 Copy Email',()=>{
        GDI.copyToClipboard(generateEmail()).then(()=>GDI.showNotification('✅ Email copied!','success'));
      },{variant:'primary'}));
      content.appendChild(buttonRow);
      const{close}=coreModal(title,content,{width:'600px'});
    }
    function toolFollowupForm(type,settings={}){
      const content=GDI.createElement('div');
      const titles={1:'Article Follow-up (1st)',2:'2nd Follow-up','final':'Final Notice',};
      const templates={1:`Hi,

Just checking in to see if you've had a chance to review the article I sent for {{website}}. Please let me know if everything looks good or if any adjustments are needed.

Looking forward to your feedback.`,
      2:`Hi,

I wanted to follow up on my previous email regarding the article for {{website}}. I understand you're busy, but I wanted to check if you've had a chance to review it.

Please let me know if you need any additional information.

Thank you for your time and consideration.`,
      'final':`Hi,

This is my final follow-up regarding the article for {{website}}. I understand you may be busy, but I wanted to give you a 12-hour window to respond before I consider this opportunity closed.

If I don't hear back from you within the next 12 hours, I'll assume you're no longer interested.

Please let me know your decision ASAP.`,
      };
      content.appendChild(GDI.createToolHeader(`📞 ${titles[type]||'Follow-up'}`,'Generate follow-up email for article submission',window.DESIGN_TOKENS.colors.primaryGradient));
      const{wrapper,input}=GDI.createInputField({label:'Website',id:'followup-website',placeholder:'example.com',required:true,});
      content.appendChild(GDI.createSection('📝 Details',[wrapper]));
      const previewSection=GDI.createSection('👁️ Message Preview',[GDI.createElement('div',{attrs:{id:'followup-preview'},styles:{padding:'16px',background:'var(--gdi-surface-secondary)',
      border:`1px solid ${'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.md,whiteSpace:'pre-wrap',lineHeight:'1.6',fontSize:DT.typography.sizes.base,color:'var(--gdi-text-primary)',
      minHeight:'80px',},text:templates[type].replace('{{website}}','[Website]'),}),]);
      content.appendChild(previewSection);
      function updatePreview(){
        const website=input.value.trim()||'[Website]';
        content.querySelector('#followup-preview').textContent=templates[type].replace('{{website}}',website);
      }
      input.addEventListener('input',updatePreview);
      content.appendChild(GDI.createButton('📋 Copy Message',()=>{
        const website=input.value.trim()||'[Website]';const message=templates[type].replace('{{website}}',website);GDI.copyToClipboard(message).then(()=>GDI.showNotification('✅ Message copied!',
        'success'));
      },{variant:'primary'}));
      const{close}=coreModal(titles[type]||'Follow-up',content,{width:'550px'});
    }
    function toolOutreachTemplates(){
      const content=GDI.createElement('div');
      const templates=[{name:'Standard Outreach',icon:'📧',color:window.DESIGN_TOKENS.colors.primary,template:`Hi {{webmaster}} team,

I hope you're doing well! I'm reaching out to see if you're accepting guest post contributions on your website.

If so, I'd be happy to share some topic ideas that would be a great fit for your audience.

Looking forward to your response!`,
      },{name:'Professional Outreach',icon:'💼',color:window.DESIGN_TOKENS.colors.info,template:`Hi {{webmaster}} team,

I'm reaching out to ask if you currently accept guest contributions on your website. I'd be happy to provide original, well-researched content that aligns with your audience's interests.

If guest submissions are welcome, I'd appreciate it if you could share your guidelines or any requirements for consideration.

Looking forward to hearing from you. Thanks!`,
      },{name:'Casual Outreach',icon:'👋',color:window.DESIGN_TOKENS.colors.success,template:`Hey {{webmaster}} team,

Love what you're doing with the site! I was wondering if you accept guest posts? I've got some great ideas I think your readers would really enjoy.

Let me know if you're open to it!`,
      },];
      const negoTemplates=[{name:'Standard Negotiation',icon:'💬',color:window.DESIGN_TOKENS.colors.warning,template:`Hi,

Thank you for your response.

Unfortunately, I cannot afford your guest posting fee. I only have $50 available per article. I understand this might be below your standard rate, but I'm hoping you could consider it.

Looking forward to your kind response. Thank you!`,
      },{name:'Polite Negotiation',icon:'🤝',color:window.DESIGN_TOKENS.colors.primary,template:`Hi,

Thank you for getting back to me.

Due to budget constraints, I'm currently able to offer $50 for this contribution. I completely understand if this doesn't work for you, but I wanted to ask before moving on.

I appreciate your consideration either way!`,
      },];
      content.appendChild(GDI.createToolHeader('📧 Outreach & Negotiation Templates','Pre-written templates for guest post outreach and price negotiation'));
      const{wrapper:promptWrapper,input:webmasterInput}=GDI.createInputField({label:"Webmaster's Name",id:'webmaster-name',placeholder:'Enter webmaster name (e.g., John)',required:false,defaultValue:'Webmaster',
      });
      content.appendChild(promptWrapper);
      content.appendChild(GDI.createSection('📧 Outreach Templates',[GDI.createElement('div',{styles:{display:'grid',gap:'12px'},children:templates.map(tmpl=>{
        const card=GDI.createElement('div',{styles:{background:'var(--gdi-surface)',border:`1px solid ${'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.lg,overflow:'hidden',},
        });const header=GDI.createElement('div',{styles:{padding:'12px 16px',background:tmpl.color+'15',borderBottom:`1px solid ${'var(--gdi-border)'}`,display:'flex',justifyContent:'space-between',
        alignItems:'center',},children:[GDI.createElement('span',{styles:{fontSize:DT.typography.sizes.md,fontWeight:DT.typography.weights.bold,color:'var(--gdi-text-primary)',display:'flex',
        alignItems:'center',gap:'8px',},html:`${tmpl.icon} ${GDI.escapeHtml(tmpl.name)}`,}),GDI.createButton('Copy',(e)=>{
          const name=webmasterInput.value.trim()||'Webmaster';const text=tmpl.template.replace(/\{\{webmaster\}\}/g,name);GDI.copyToClipboard(text).then(()=>GDI.showNotification('✅ Template copied!',
          'success'));
        },{variant:'secondary',fullWidth:false,size:'sm'}),],});const body=GDI.createElement('div',{styles:{padding:'14px 16px',whiteSpace:'pre-wrap',lineHeight:'1.6',fontSize:DT.typography.sizes.base,
        color:'var(--gdi-text-secondary)',background:'var(--gdi-surface-secondary)',},text:tmpl.template,});card.appendChild(header);card.appendChild(body);return card;
      }),}),]));
      content.appendChild(GDI.createSection('💬 Negotiation Templates',[GDI.createElement('div',{styles:{display:'grid',gap:'12px'},children:negoTemplates.map(tmpl=>{
        const card=GDI.createElement('div',{styles:{background:'var(--gdi-surface)',border:`1px solid ${'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.lg,overflow:'hidden',},
        });const header=GDI.createElement('div',{styles:{padding:'12px 16px',background:tmpl.color+'15',borderBottom:`1px solid ${'var(--gdi-border)'}`,display:'flex',justifyContent:'space-between',
        alignItems:'center',},children:[GDI.createElement('span',{styles:{fontSize:DT.typography.sizes.md,fontWeight:DT.typography.weights.bold,color:'var(--gdi-text-primary)',display:'flex',
        alignItems:'center',gap:'8px',},html:`${tmpl.icon} ${GDI.escapeHtml(tmpl.name)}`,}),GDI.createButton('Copy',()=>{
          GDI.copyToClipboard(tmpl.template).then(()=>GDI.showNotification('✅ Template copied!','success'));
        },{variant:'secondary',fullWidth:false,size:'sm'}),],});const body=GDI.createElement('div',{styles:{padding:'14px 16px',whiteSpace:'pre-wrap',lineHeight:'1.6',fontSize:DT.typography.sizes.base,
        color:'var(--gdi-text-secondary)',background:'var(--gdi-surface-secondary)',},text:tmpl.template,});card.appendChild(header);card.appendChild(body);return card;
      }),}),]));
      const{close}=coreModal('Outreach & Negotiation Templates',content,{width:'700px'});
    }
    function toolCancelForm(settings={}){
      const content=GDI.createElement('div');
      content.appendChild(GDI.createToolHeader('❌ Cancellation Notice','Generate a professional cancellation email',window.DESIGN_TOKENS.colors.errorGradient));
      const{wrapper:w1,input:websiteInput}=GDI.createInputField({label:'Website',id:'cancel-website',placeholder:'example.com',required:true,});
      const{wrapper:w2,input:reasonInput}=GDI.createInputField({label:'Reason (Optional)',id:'cancel-reason',placeholder:'due to lack of response',defaultValue:'due to lack of response',});
      content.appendChild(GDI.createSection('📝 Cancellation Details',[w1,w2]));
      const previewSection=GDI.createSection('👁️ Email Preview',[GDI.createElement('div',{attrs:{id:'cancel-preview'},styles:{padding:'16px',background:'var(--gdi-surface-secondary)',border:`1px solid ${'var(--gdi-border)'}`,
      borderRadius:window.DESIGN_TOKENS.radii.md,whiteSpace:'pre-wrap',lineHeight:'1.6',fontSize:DT.typography.sizes.base,color:'var(--gdi-text-primary)',},text:'Fill in the fields above...',
      }),]);
      content.appendChild(previewSection);
      function generateEmail(){
        const website=websiteInput.value.trim()||'[Website]';
        const reason=reasonInput.value.trim()||'due to lack of response';
        return`Hi,

I hope this email finds you well.

I am writing to inform you that I am canceling my submission for ${website} ${reason}.

Despite my previous attempts to follow up, I have not received any feedback regarding the article I sent. After careful consideration, I have decided to withdraw my submission and redirect my efforts elsewhere.

Thank you for your time, and I wish you all the best.

Best regards,`;
      }
      function updatePreview(){
        content.querySelector('#cancel-preview').textContent=generateEmail();
      }
      websiteInput.addEventListener('input',updatePreview);
      reasonInput.addEventListener('input',updatePreview);
      setTimeout(updatePreview,100);
      content.appendChild(GDI.createButton('📋 Copy Cancellation Email',()=>{
        GDI.copyToClipboard(generateEmail()).then(()=>GDI.showNotification('✅ Email copied!','success'));
      },{variant:'danger'}));
      const{close}=coreModal('Cancellation Notice',content,{width:'550px'});
    }
    function toolNextPage(){
      const nextSelectors=['a[aria-label="Next page"]','a[aria-label="Next"]','a#pnnext','a.next','a[rel="next"]','a:contains("Next")','button:contains("Next")',];
      let nextButton=null;
      for(const selector of nextSelectors){
        try{
          nextButton=GDI.$(selector);
          if(nextButton)break;
        }catch(e){
        }
      }
      if(nextButton){
        nextButton.click();
        GDI.showNotification('➡️ Navigating to next page...','success');
      }else{
        GDI.showNotification('❌ No next page button found','error');
      }
    }
    function toolDeclinedResponse(){
      const template=`Hi,

Thank you for getting back to me. I really appreciate you taking the time to respond.

I completely understand that you're not currently accepting guest posts or link collaborations. I'm reaching out to a few platforms to share valuable content with new audiences, and I was wondering do you happen to know of any other websites or editors who are open to guest contributions?

Any leads or suggestions would be incredibly helpful and greatly appreciated.

Thanks again for your time.`;
      GDI.copyToClipboard(template).then(()=>GDI.showNotification('✅ Declined response template copied!','success'));
    }
    function toolInvoiceForm(settings={}){
      const content=GDI.createElement('div');
      content.appendChild(GDI.createToolHeader('📄 Send Invoice','Generate invoice confirmation email',window.DESIGN_TOKENS.colors.primaryGradient));
      const{wrapper:w1,input:webmasterInput}=GDI.createInputField({label:"Webmaster's Name",id:'invoice-webmaster',placeholder:'Webmaster Name',required:true,});
      const{wrapper:w2,input:yourNameInput}=GDI.createInputField({label:'Your Name',id:'invoice-yourname',placeholder:'Your Name',required:true,defaultValue:settings.userName||'Your Name',
      });
      content.appendChild(GDI.createSection('📝 Details',[w1,w2]));
      const previewSection=GDI.createSection('👁️ Email Preview',[GDI.createElement('div',{attrs:{id:'invoice-preview'},styles:{padding:'16px',background:'var(--gdi-surface-secondary)',border:`1px solid ${'var(--gdi-border)'}`,
      borderRadius:window.DESIGN_TOKENS.radii.md,whiteSpace:'pre-wrap',lineHeight:'1.6',fontSize:DT.typography.sizes.base,color:'var(--gdi-text-primary)',},}),]);
      content.appendChild(previewSection);
      function generateEmail(){
        const webmaster=webmasterInput.value.trim()||'';
        const yourName=yourNameInput.value.trim()||'';
        return`Hi ${webmaster},

I'm pleased to confirm that the payment has now been successfully processed. Please see the attached invoice for your reference.

If there's anything else you need from my end, do let me know.

Looking forward to more collaborations in the future!

Best regards,
${yourName}`;
      }
      function updatePreview(){
        content.querySelector('#invoice-preview').textContent=generateEmail();
      }
      webmasterInput.addEventListener('input',updatePreview);
      yourNameInput.addEventListener('input',updatePreview);
      setTimeout(updatePreview,100);
      content.appendChild(GDI.createButton('📋 Copy Email',()=>{
        GDI.copyToClipboard(generateEmail()).then(()=>GDI.showNotification('✅ Email copied!','success'));
      },{variant:'success'}));
      const{close}=coreModal('Send Invoice',content,{width:'550px'});
    }
    function toolBulkUrlOpener(){
      const content=GDI.createElement('div');
      content.appendChild(GDI.createToolHeader('📂 Bulk URL Opener','Paste a list of URLs to open them all at once',window.DESIGN_TOKENS.colors.primaryGradient));
      const{wrapper:textareaWrapper,textarea:urlTextarea}=GDI.createTextarea({label:'Enter URLs (one per line)',id:'bulk-urls',placeholder:'example.com\nhttps://google.com\nsearchworks.ph',
      rows:8,});
      content.appendChild(GDI.createSection('📝 URL List',[textareaWrapper]));
      const urlCount=GDI.createElement('div',{styles:{fontSize:DT.typography.sizes.sm,color:'var(--gdi-text-muted)',marginBottom:'16px',textAlign:'center',},text:'0 URLs entered',});
      content.appendChild(urlCount);
      function isValidUrl(urlString){
        try{
          const url=new URL(urlString);
          return url.protocol==='http:'||url.protocol==='https:';
        }catch{
          return false;
        }
      }
      function processUrls(text){
        return text.split('\n').map(u=>u.trim()).filter(u=>u.length>0).map(u=>{
          if(!/^https?:\/\//i.test(u)){
            u='https://'+u;
          }
          return u;
        }).filter(isValidUrl);
      }
      urlTextarea.addEventListener('input',()=>{
        const urls=processUrls(urlTextarea.value);urlCount.textContent=`${urls.length} valid URL ${urls.length!==1?'s':''} entered`;urlCount.style.color=urls.length>15?window.DESIGN_TOKENS.colors.warning:urls.length>0?window.DESIGN_TOKENS.colors.success:'var(--gdi-text-muted)';
      });
      const warningBox=GDI.createElement('div',{styles:{padding:'12px',background:window.DESIGN_TOKENS.colors.warningLight,borderRadius:window.DESIGN_TOKENS.radii.md,fontSize:DT.typography.sizes.base,
      color:'#92400E',display:'none',marginBottom:'16px',textAlign:'center',},text:'⚠️ Opening more than 10-15 tabs at once may slow down your browser!',});
      content.appendChild(warningBox);
      urlTextarea.addEventListener('input',()=>{
        const count=processUrls(urlTextarea.value).length;warningBox.style.display=count>15?'block':'none';
      });
      content.appendChild(GDI.createButton('🚀 Open All URLs',()=>{
        const urls=processUrls(urlTextarea.value);if(urls.length===0){
          GDI.showNotification('❌ Please enter at least one valid URL','error');return;
        }
        if(urls.length>15){
          if(!confirm(`You're about to open ${urls.length} tabs. Continue?`))return;
        }
        urls.forEach((url,i)=>{
          setTimeout(()=>{
            window.open(url,'_blank');
          },i*200);
        });GDI.showNotification(`✅ Opening ${urls.length} URL ${urls.length!==1?'s':''}...`,'success');
      },{variant:'primary'}));
      const{close}=coreModal('Bulk URL Opener',content,{width:'600px'});
    }
    // Full Page Screenshot Pro — local raster capture, bounded memory, no dependencies.
    const FullPageScreenshotPro = (() => {
      const LIMITS = Object.freeze({ width: 8192, partHeight: 8000, partPixels: 16000000,
        totalPixels: 64000000, frames: 160, bytes: 120 * 1024 * 1024, maxHeight: 100000 });
      let current = null;
      const element = (tag, text, cls) => {
        const n = document.createElement(tag);
        if (text !== undefined) n.textContent = text;
        if (cls) n.className = cls;
        return n;
      };
      const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
      const bytes = n => n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
      const abortError = message => new DOMException(message || 'Capture cancelled.', 'AbortError');
      function assertLive(signal) { if (signal?.aborted) throw abortError(signal.reason); }
      function wait(ms, signal) {
        assertLive(signal);
        return new Promise((resolve, reject) => {
          const abort = () => { clearTimeout(timer); reject(abortError(signal.reason)); };
          const timer = setTimeout(() => { signal?.removeEventListener('abort', abort); resolve(); }, ms);
          signal?.addEventListener('abort', abort, { once: true });
        });
      }
      async function paint(signal) {
        await Promise.race([new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))), wait(180, signal)]);
        assertLive(signal);
      }
      function send(action, extra = {}) {
        return new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(Error('The extension did not respond. Reload the extension and refresh this page.')), 15000);
          try {
            chrome.runtime.sendMessage({ action, ...extra }, response => {
              clearTimeout(timer);
              const err = chrome.runtime.lastError;
              if (err) reject(Error(err.message));
              else if (!response?.success) reject(Error(response?.error || 'Capture service unavailable. Apply both patch files, reload, and refresh this page.'));
              else resolve(response);
            });
          } catch (e) { clearTimeout(timer); reject(e); }
        });
      }
      function decode(url) {
        return new Promise((resolve, reject) => {
          const image = new Image(), timer = setTimeout(() => done(Error('Image decoding timed out.')), 15000);
          function done(error) { clearTimeout(timer); image.onload = image.onerror = null; error ? reject(error) : resolve(image); }
          image.onload = () => done(); image.onerror = () => done(Error('Could not decode the captured frame.')); image.src = url;
        });
      }
      function encode(canvas, mime = 'image/png', quality = 0.92) {
        return new Promise((resolve, reject) => {
          try { canvas.toBlob(blob => blob ? resolve(blob) : reject(Error('The browser could not encode this image. Try a smaller output scale.')), mime, quality); }
          catch (error) { reject(error); }
        });
      }
      function filename(title) {
        return (String(title || 'screenshot').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
          .replace(/[\\/:*?"<>|\x00-\x1f]/g, '-').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^[.-]+|[.-]+$/g, '').slice(0, 100) || 'screenshot');
      }
      function download(blob, name) {
        const url = URL.createObjectURL(blob), a = element('a'); a.href = url; a.download = name;
        a.style.display = 'none'; document.body.append(a); a.click();
        setTimeout(() => a.remove(), 1000); setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
      // Pure helpers: one output coordinate grid prevents rounded seams between tiles.
      function plan(w, h, vw, vh, requestedScale) {
        if (![w,h,vw,vh,requestedScale].every(n => Number.isFinite(n) && n > 0)) throw Error('Invalid capture dimensions.');
        const nx = Math.ceil(w / vw), ny = Math.ceil(h / vh);
        if (nx * ny > LIMITS.frames) throw Error(`This page needs ${nx * ny} frames. Reduce the height limit, turn off full-width capture, or capture a shorter page.`);
        let scale = Math.min(requestedScale, LIMITS.width / w, Math.sqrt(LIMITS.totalPixels / (w * h)));
        const ow = Math.max(1, Math.floor(w * scale)), oh = Math.max(1, Math.floor(h * scale));
        const band = Math.min(LIMITS.partHeight, Math.max(1, Math.floor(LIMITS.partPixels / ow)));
        const parts = [];
        for (let y = 0; y < oh; y += band) parts.push({ y, w: ow, h: Math.min(band, oh - y) });
        return { w, h, ow, oh, scale, sx: ow / w, sy: oh / h, nx, ny, frames: nx * ny, parts };
      }
      function rect(a, b, w, h) {
        const x = clamp(Math.floor(Math.min(a.x, b.x)), 0, w - 1), y = clamp(Math.floor(Math.min(a.y, b.y)), 0, h - 1);
        return { x, y, w: Math.max(1, clamp(Math.ceil(Math.max(a.x,b.x)), x+1, w) - x),
          h: Math.max(1, clamp(Math.ceil(Math.max(a.y,b.y)), y+1, h) - y) };
      }
      const crcTable = Uint32Array.from({length:256}, (_, i) => { for(let k=0;k<8;k++) i = i&1 ? 0xedb88320^(i>>>1) : i>>>1; return i>>>0; });
      function crc32(a) { let c=0xffffffff; for(const b of a)c=crcTable[(c^b)&255]^(c>>>8); return (c^0xffffffff)>>>0; }
      async function zip(items) {
        if (items.length > 100 || items.reduce((n,i)=>n+i.blob.size,0) > LIMITS.bytes) throw Error('ZIP exceeds the 120 MB export limit. Download parts individually.');
        let offset=0, centralBytes=0;const local=[],central=[],enc=new TextEncoder();
        for (const item of items) {
          const name=enc.encode(item.name), data=new Uint8Array(await item.blob.arrayBuffer()), crc=crc32(data);
          const l=new Uint8Array(30+name.length),v=new DataView(l.buffer);
          v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,33,true);
          v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);l.set(name,30);
          const c=new Uint8Array(46+name.length),d=new DataView(c.buffer);
          d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,33,true);
          d.setUint32(16,crc,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,name.length,true);d.setUint32(42,offset,true);c.set(name,46);
          local.push(l,data);central.push(c);offset+=l.length+data.length;centralBytes+=c.length;
        }
        const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,items.length,true);e.setUint16(10,items.length,true);e.setUint32(12,centralBytes,true);e.setUint32(16,offset,true);
        return new Blob([...local,...central,end],{type:'application/zip'});
      }
      function metrics() {
        const de=document.documentElement,b=document.body;
        return { w:Math.max(de.clientWidth,de.scrollWidth,b?.scrollWidth||0),
          h:Math.max(de.clientHeight,de.scrollHeight,b?.scrollHeight||0,b?.offsetHeight||0),
          vw:de.clientWidth||innerWidth,vh:de.clientHeight||innerHeight,iw:innerWidth,ih:innerHeight };
      }
      // Restore only the inline properties touched by this tool; preserve their priorities.
      function environment() {
        const originals=new Map(), cleanups=[], start={x:scrollX,y:scrollY}, paused=[];
        let restored=false;
        const remember=(node,property)=>{
          let props=originals.get(node);if(!props){props=new Map();originals.set(node,props);}
          if(!props.has(property))props.set(property,[node.style.getPropertyValue(property),node.style.getPropertyPriority(property)]);
        };
        const set=(node,property,value)=>{remember(node,property);node.style.setProperty(property,value,'important');};
        const style=element('style');
        style.textContent='html,body{scroll-behavior:auto!important;scroll-snap-type:none!important;overflow-anchor:none!important}html.gdi-dock-active{margin-top:0!important;margin-bottom:0!important}';
        document.documentElement.append(style);cleanups.push(()=>style.remove());
        for(const node of [document.documentElement,document.body]) if(node){set(node,'scroll-behavior','auto');set(node,'scroll-snap-type','none');set(node,'overflow-anchor','none');}
        const host=document.getElementById('gdi-seo-tools-host'), widget=document.getElementById('gdi-mini-widget-host');
        if(widget){set(widget,'visibility','hidden');set(widget,'opacity','0');}
        function hideUI(hide){if(host){remember(host,'opacity');if(hide)host.style.setProperty('opacity','0','important');else{const [v,p]=originals.get(host).get('opacity');v?host.style.setProperty('opacity',v,p):host.style.removeProperty('opacity');}}}
        async function stabilize(policy, freeze, signal) {
          if(freeze){
            const motion=element('style');motion.textContent='*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}';
            document.documentElement.append(motion);cleanups.push(()=>motion.remove());
            for(const video of document.querySelectorAll('video'))if(!video.paused){try{video.pause();paused.push(video);}catch{}}
          }
          const fixed=[];let count=0;
          if(policy!=='unchanged'){
            const nodes=document.querySelectorAll('body *');
            for(const node of nodes){
              assertLive(signal);
              if(node===host||node===widget||node.closest('#gdi-seo-tools-host,#gdi-mini-widget-host'))continue;
              const position=getComputedStyle(node).position;
              if(position==='sticky'){
                set(node,'position','relative');for(const prop of ['top','bottom','left','right'])set(node,prop,'auto');
              } else if(position==='fixed'){
                fixed.push(node); if(policy==='hide'){set(node,'opacity','0');set(node,'pointer-events','none');}
              }
              if(++count%500===0)await wait(0,signal);
              if(count>=50000)break;
            }
          }
          return { scanned:count, hideFixed:()=>{for(const node of fixed){set(node,'opacity','0');set(node,'pointer-events','none');}} };
        }
        function restore(){
          if(restored)return;restored=true;
          // Restore scrolling while snap/smooth overrides still exist, then remove temporary CSS.
          for(const [node,props] of originals)if(node.isConnected)for(const [prop,[value,priority]] of props){
            if(['scroll-behavior','scroll-snap-type','overflow-anchor'].includes(prop))continue;
            value?node.style.setProperty(prop,value,priority):node.style.removeProperty(prop);
          }
          window.scrollTo({left:start.x,top:start.y,behavior:'instant'});
          for(const [node,props] of originals)if(node.isConnected)for(const [prop,[value,priority]] of props){
            if(!['scroll-behavior','scroll-snap-type','overflow-anchor'].includes(prop))continue;
            value?node.style.setProperty(prop,value,priority):node.style.removeProperty(prop);
          }
          for(const fn of cleanups.reverse())try{fn();}catch{}
          window.scrollTo({left:start.x,top:start.y,behavior:'instant'});
          for(const video of paused)if(video.isConnected)try{video.play()?.catch(()=>{});}catch{}
        }
        return {start,hideUI,stabilize,restore};
      }
      async function visibleImages(signal, maxWait) {
        const pending=[...document.images].filter(img=>{const r=img.getBoundingClientRect();return !img.complete&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;});
        if(pending.length)await Promise.race([Promise.all(pending.map(img=>new Promise(resolve=>{
          const done=()=>{img.removeEventListener('load',done);img.removeEventListener('error',done);resolve();};
          img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true});setTimeout(done,maxWait);
        }))),wait(maxWait,signal)]);
        assertLive(signal);
      }
      async function capture(options, signal, progress, installRestore) {
        const sourceURL=location.href, sourceTitle=document.title, started=Date.now(), notes=[];
        let token, env, output, fixedState, captured=0;
        const check=()=>{assertLive(signal);if(location.href!==sourceURL)throw Error('The page navigated. Capture stopped.');
          if(document.hidden)throw Error('The captured tab is no longer visible.');
          if(Date.now()-started>300000)throw Error('Capture exceeded its five-minute safety limit. Use a shorter page or smaller height limit.');};
        try {
          const begin=await send('screenshotBegin');token=begin.token;check();
          env=environment();installRestore(env.restore);
          const initial=metrics();
          if(initial.vw<80||initial.vh<80)throw Error('The browser viewport is too small.');
          if(window.visualViewport && Math.abs(window.visualViewport.scale-1)>0.01)throw Error('Reset pinch zoom before capturing. Normal browser zoom is supported.');
          if(options.wide&&initial.w>initial.vw&&getComputedStyle(document.documentElement).direction==='rtl')throw Error('Full-width stitching is not supported for RTL horizontal scrolling. Turn off full-width capture.');
          if(document.fonts?.ready)await Promise.race([document.fonts.ready,wait(2000,signal)]);
          if(options.preload&&options.mode==='full'){
            progress('Preparing lazy-loaded content…',2,'Scrolling before capture. Esc cancels.');
            const until=Date.now()+20000;let y=0,steps=0;
            for(;steps<40&&Date.now()<until;steps++){
              check();const m=metrics(),bottom=Math.min(m.h,options.maxHeight)-m.vh;
              window.scrollTo({left:options.wide?0:env.start.x,top:Math.min(y,Math.max(0,bottom)),behavior:'instant'});
              await wait(200,signal);await visibleImages(signal,600);
              if(y>=bottom-1)break;
              y+=Math.max(1,Math.floor(m.vh*.85));
            }
            if(steps>=40||Date.now()>=until)notes.push('Lazy-load preparation reached its limit. Some media may still load during capture.');
          }
          if(options.mode==='full')window.scrollTo({left:options.wide?0:env.start.x,top:0,behavior:'instant'});
          else window.scrollTo({left:env.start.x,top:env.start.y,behavior:'instant'});
          await wait(options.delay,signal);
          fixedState=await env.stabilize(options.mode==='full'?options.fixed:'unchanged',options.freeze,signal);
          if(fixedState.scanned>=50000)notes.push('The fixed/sticky scan was limited to 50,000 elements.');
          await paint(signal);
          const m=metrics(), full=options.mode==='full';
          const origin={x:full&&options.wide?0:scrollX,y:full?0:scrollY};
          const width=full&&options.wide?m.w:m.vw,height=full?Math.min(m.h,options.maxHeight):m.vh;
          if(full&&m.h>height)notes.push(`Partial page: the configured height limit captured ${height.toLocaleString()} of ${m.h.toLocaleString()} CSS pixels.`);
          if(full&&!options.wide&&m.w>m.vw+2)notes.push('Horizontal overflow was not included. Enable full-width capture to include it.');
          const cols=Math.ceil(width/m.vw),rows=Math.ceil(height/m.vh);
          if(cols*rows>LIMITS.frames)throw Error('Too many frames. Reduce the height limit or turn off full-width capture.');
          let scaleX,scaleY,previousImageSize, totalBytes=0;
          for(let row=0;row<rows;row++){
            for(let col=0;col<cols;col++){
              check();
              const tile={x:col*m.vw,y:row*m.vh,w:Math.min(m.vw,width-col*m.vw),h:Math.min(m.vh,height-row*m.vh)};
              if(captured&&options.fixed==='once'&&full)fixedState.hideFixed();
              const x=full&&options.wide?Math.min(origin.x+tile.x,Math.max(0,m.w-m.vw)):origin.x;
              const y=full?Math.min(origin.y+tile.y,Math.max(0,m.h-m.vh)):origin.y;
              window.scrollTo({left:x,top:y,behavior:'instant'});
              progress(`Capturing frame ${captured+1} of ${cols*rows}`,8+Math.round(captured/(cols*rows)*80),'Keep this tab active. Do not scroll. Press Esc to cancel.');
              await wait(options.delay,signal);await visibleImages(signal,1000);await paint(signal);check();
              const now=metrics();
              if(now.iw!==m.iw||now.ih!==m.ih||now.vw!==m.vw||now.vh!==m.vh)throw Error('The viewport changed size. Start a new capture.');
              if(full&&(Math.abs(now.h-m.h)>3||(options.wide&&Math.abs(now.w-m.w)>3)))throw Error('The page changed size during capture. Try a longer settling delay, or capture a stable page.');
              const actual={x:scrollX,y:scrollY};
              if(Math.abs(actual.x-x)>1||Math.abs(actual.y-y)>1)throw Error('The page prevented scrolling. Full-page capture supports the main document, not independently scrolling panels.');
              env.hideUI(true);
              let response;
              try { await paint(signal);await wait(80,signal);check();response=await send('screenshotFrame',{token}); }
              finally { env.hideUI(false); }
              check();
              const afterFrame=metrics();
              if(afterFrame.iw!==m.iw||afterFrame.ih!==m.ih||afterFrame.vw!==m.vw||afterFrame.vh!==m.vh)throw Error('The viewport changed while capturing. Start a new capture.');
              if(full&&(Math.abs(afterFrame.h-m.h)>3||(options.wide&&Math.abs(afterFrame.w-m.w)>3)))throw Error('The page changed size while capturing. Please retry.');
              if(Math.abs(scrollX-actual.x)>.5||Math.abs(scrollY-actual.y)>.5)throw Error('The page moved while a frame was captured. Please retry without scrolling.');
              const image=await decode(response.dataUrl);response=null;
              try {
                check();
                const rx=image.naturalWidth/m.iw,ry=image.naturalHeight/m.ih;
                if(Math.abs(rx-ry)>Math.max(rx,ry)*.025)throw Error('Unexpected screenshot dimensions. Reset browser zoom and retry.');
                if(!output){
                  previousImageSize=[image.naturalWidth,image.naturalHeight];scaleX=rx;scaleY=ry;
                  const desired=options.resolution==='native'?Math.min(rx,ry):options.resolution==='half'?.5:1;
                  const p=plan(width,height,m.vw,m.vh,desired);
                  output={...p,parts:p.parts.map(b=>({...b,canvas:null,blob:null,crop:null,masks:[],undo:[]})),notes,
                    title:sourceTitle,createdAt:new Date().toISOString(),frames:cols*rows,mode:options.mode};
                  if(p.scale<desired-.001)notes.push(`Output resolution was reduced to ${p.ow} × ${p.oh} pixels to stay within memory limits.`);
                }else if(image.naturalWidth!==previousImageSize[0]||image.naturalHeight!==previousImageSize[1])throw Error('Capture resolution changed during the run. Retry without resizing or zooming.');
                const source={x:(origin.x+tile.x-actual.x)*scaleX,y:(origin.y+tile.y-actual.y)*scaleY,w:tile.w*scaleX,h:tile.h*scaleY};
                if(source.x<-.5||source.y<-.5||source.x+source.w>image.naturalWidth+.5||source.y+source.h>image.naturalHeight+.5)throw Error('A frame does not cover its expected page region.');
                const dx=Math.round(tile.x*output.sx),dy=Math.round(tile.y*output.sy);
                const dw=Math.round((tile.x+tile.w)*output.sx)-dx,dh=Math.round((tile.y+tile.h)*output.sy)-dy;
                for(const part of output.parts){
                  const top=Math.max(dy,part.y),bottom=Math.min(dy+dh,part.y+part.h);
                  if(bottom<=top)continue;
                  if(!part.canvas){part.canvas=element('canvas');part.canvas.width=part.w;part.canvas.height=part.h;}
                  const ctx=part.canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('Canvas memory unavailable. Choose a smaller resolution.');
                  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
                  ctx.drawImage(image,source.x,source.y+(top-dy)/dh*source.h,source.w,(bottom-top)/dh*source.h,dx,top-part.y,dw,bottom-top);
                }
                captured++;
              }finally{image.src='';}
            }
            // Encode completed strips immediately; do not retain every decoded frame.
            const covered=Math.round(Math.min(height,(row+1)*m.vh)*output.sy);
            for(const part of output.parts)if(part.canvas&&part.y+part.h<=covered){
              check();part.blob=await encode(part.canvas);check();totalBytes+=part.blob.size;
              part.canvas.width=part.canvas.height=0;part.canvas=null;
              if(totalBytes>LIMITS.bytes)throw Error('Captured images exceed 120 MB. Choose a smaller resolution or height limit.');
            }
          }
          if(!output||output.parts.some(p=>!p.blob))throw Error('Capture did not produce all expected image strips.');
          check();progress('Capture ready',100,'Review the screenshot before exporting.');return output;
        }catch(error){if(output)for(const part of output.parts){if(part.canvas)part.canvas.width=part.canvas.height=0;part.canvas=null;part.blob=null;}throw error;}
        finally{env?.restore();installRestore(null);if(token)await send('screenshotEnd',{token}).catch(()=>{});}
      }
      function open() {
        if(current){current.modal.modal.focus();return;}
        if(!/^https?:$/.test(location.protocol)||window.top!==window||!document.body){GDI.showNotification('Open a normal HTTP or HTTPS webpage first.','warning');return;}
        const s={running:false,exporting:false,closed:false,result:null,index:0,image:null,imageURL:null,load:0,controller:null,restore:null,mode:'inspect',drag:null,modal:null};
        const root=element('div',undefined,'fsp');root.style.height='82vh';
        const css=element('style');css.textContent=`
          .fsp{font:13px/1.5 system-ui,sans-serif;color:var(--gdi-text-primary);display:flex;flex-direction:column;gap:12px;min-width:0}
          .fsp *{box-sizing:border-box}.fsp [hidden]{display:none!important}.fsp h3,.fsp p{margin:0}.fsp h3{font-size:14px}
          .fsp-hero{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 19px;border:1px solid var(--gdi-border);border-radius:12px;background:var(--gdi-surface-secondary)}
          .fsp-hero strong{font-size:19px;letter-spacing:-.5px}.fsp-muted{font-size:12px;color:var(--gdi-text-secondary);line-height:1.55}.fsp-pill{white-space:nowrap;font-size:11px;font-weight:700;padding:6px 9px;border-radius:20px;background:var(--gdi-primary-light);color:var(--gdi-primary)}
          .fsp-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:14px;min-height:0;flex:1}.fsp-side{display:flex;flex-direction:column;gap:12px;overflow:auto;padding-right:2px;min-height:0}
          .fsp-card{border:1px solid var(--gdi-border);border-radius:11px;padding:14px;background:var(--gdi-surface);display:grid;gap:11px;min-width:0}
          .fsp label{font-size:12px;font-weight:650;display:grid;gap:5px}.fsp input,.fsp select{font:inherit;padding:8px 9px;width:100%;min-width:0;border:1px solid var(--gdi-border);border-radius:7px;background:var(--gdi-surface);color:var(--gdi-text-primary)}
          .fsp input[type=checkbox]{width:15px;height:15px;margin:0;accent-color:var(--gdi-primary)}.fsp .fsp-check{display:flex;align-items:flex-start;gap:8px;font-weight:500}
          .fsp button{font:600 12px system-ui,sans-serif;border:1px solid var(--gdi-border);border-radius:7px;padding:8px 11px;background:var(--gdi-surface);color:var(--gdi-text-primary);cursor:pointer;min-height:33px}
          .fsp button.primary{background:var(--gdi-primary);border-color:var(--gdi-primary);color:white}.fsp button[aria-pressed=true]{background:var(--gdi-primary-light);color:var(--gdi-primary);border-color:var(--gdi-primary)}
          .fsp button:disabled{opacity:.45;cursor:default}.fsp :is(button,input,select):focus-visible{outline:2px solid var(--gdi-primary);outline-offset:2px}
          .fsp-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.fsp-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fsp-main{min-width:0;min-height:0;display:flex;flex-direction:column;gap:10px}
          .fsp-preview{flex:1;min-height:230px;overflow:auto;padding:20px;border:1px solid var(--gdi-border);border-radius:11px;background-color:var(--gdi-surface-tertiary);background-image:radial-gradient(#94a3b85c 1px,transparent 1px);background-size:18px 18px}
          .fsp-artboard{position:relative;margin:0 auto;line-height:0}.fsp-artboard canvas{display:block;width:100%;height:auto;box-shadow:0 3px 18px #0002;touch-action:none;max-width:none!important;max-height:none!important}
          .fsp-empty{display:grid;place-content:center;min-height:280px;text-align:center;gap:10px;max-width:360px;margin:auto}.fsp-empty b{font-size:20px;letter-spacing:-.5px}.fsp-empty svg{width:44px;height:44px;margin:0 auto 8px;color:var(--gdi-primary)}
          .fsp-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.fsp-toolbar select{width:auto;max-width:160px}.fsp-progress{height:6px;accent-color:var(--gdi-primary);width:100%;display:block}.fsp-status{font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere;min-height:18px}.fsp-status.error{color:var(--gdi-error)}
          .fsp-export{display:grid;grid-template-columns:1fr 100px 90px auto auto;gap:8px;align-items:end}.fsp-export input,.fsp-export select{height:35px}.fsp-caption{font-size:12px;color:var(--gdi-text-secondary)}
          .fsp details summary{cursor:pointer;font-weight:650}.fsp details[open] summary{margin-bottom:10px}.fsp-notes{white-space:pre-wrap;font-size:12px;color:var(--gdi-warning);margin:0}.fsp-crop-fields{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.fsp-info{padding:10px 12px;border:1px solid var(--gdi-border);border-radius:8px;background:var(--gdi-surface-secondary)}
          @media(max-width:800px){.fsp-layout{grid-template-columns:215px minmax(0,1fr)}.fsp-export{grid-template-columns:1fr 1fr}.fsp-export label:first-child{grid-column:1/-1}.fsp-hero{padding:12px}.fsp-hero strong{font-size:16px}}
          @media(max-width:580px){.fsp-layout{display:flex;flex-direction:column;overflow:auto}.fsp-side{overflow:visible;flex:none}.fsp-main{flex:none;min-height:500px}.fsp-preview{height:350px;flex:none}.fsp-hero{align-items:start}.fsp-pill{display:none}.fsp-crop-fields{grid-template-columns:1fr 1fr}}
        `;root.append(css);
        const hero=element('div',undefined,'fsp-hero'),heroCopy=element('div');heroCopy.append(element('strong','Capture. Review. Export.'),element('p','Full-page screenshots with reliable stitching and local editing.','fsp-muted'));hero.append(heroCopy,element('span','LOCAL • NO UPLOAD','fsp-pill'));root.append(hero);
        const layout=element('div',undefined,'fsp-layout'),side=element('aside',undefined,'fsp-side'),main=element('section',undefined,'fsp-main');layout.append(side,main);root.append(layout);
        const status=element('p','Choose your capture options, then start.','fsp-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
        const progressBar=element('progress',undefined,'fsp-progress');progressBar.max=100;progressBar.value=0;progressBar.setAttribute('aria-label','Capture progress');
        const say=(text,error=false)=>{if(s.closed)return;status.textContent=text;status.classList.toggle('error',error);};
        const action=(label,fn,primary=false)=>{const b=element('button',label,primary?'primary':'');b.type='button';b.addEventListener('click',()=>Promise.resolve().then(fn).catch(e=>say(e.message,true)));return b;};
        const select=(label,options)=>{const wrap=element('label',label),n=element('select');n.setAttribute('aria-label',label);for(const [value,text] of options){const o=element('option',text);o.value=value;n.append(o);}wrap.append(n);return {wrap,n};};
        const input=(label,value,type='number')=>{const wrap=element('label',label),n=element('input');n.type=type;n.value=value;n.setAttribute('aria-label',label);wrap.append(n);return {wrap,n};};
        const check=(label,value)=>{const wrap=element('label',undefined,'fsp-check'),n=element('input');n.type='checkbox';n.checked=value;wrap.append(n,element('span',label));return {wrap,n};};
        const card=(title,...nodes)=>{const c=element('section',undefined,'fsp-card');c.append(element('h3',title),...nodes);return c;};
        const mode=select('Capture area',[['full','Full page'],['visible','Visible area only']]);
        const resolution=select('Output resolution',[['css','Standard · 1× CSS pixels'],['native','Native screen resolution'],['half','Compact · 0.5× CSS pixels']]);
        const delay=select('Settling delay',[['600','Normal · 0.6 sec / frame'],['1200','Slow content · 1.2 sec'],['2000','Heavy pages · 2 sec']]);
        const fixed=select('Floating / sticky elements',[['hide','Hide fixed; unstick sticky'],['once','Fixed on first frame only'],['unchanged','Unchanged · may repeat']]);
        const preload=check('Pre-scroll to load images',true),freeze=check('Pause CSS motion and playing videos',true),wide=check('Include horizontal overflow',false);
        const height=input('Maximum page height (CSS px)','60000');height.n.min=500;height.n.max=LIMITS.maxHeight;height.n.step=500;
        const advanced=element('details');advanced.append(element('summary','Advanced capture settings'),delay.wrap,fixed.wrap,preload.wrap,freeze.wrap,wide.wrap,height.wrap);
        advanced.style.display='grid';
        for(const n of [delay.wrap,fixed.wrap,preload.wrap,freeze.wrap,wide.wrap,height.wrap])n.style.marginTop='10px';
        const captureBtn=action('Start capture',startCapture,true);captureBtn.dataset.fp='start';
        const config=card('01 / Capture',mode.wrap,resolution.wrap,advanced,captureBtn,element('p','The page scrolls during capture. Stay on this tab; press Esc to cancel.','fsp-muted'));side.append(config);
        const dimensions=element('p','', 'fsp-muted');const updateDimensions=()=>{const m=metrics();dimensions.textContent=`Current page: ${m.w.toLocaleString()} × ${m.h.toLocaleString()} CSS px\nViewport: ${m.vw} × ${m.vh} CSS px`;};updateDimensions();
        side.append(card('Capture notes',dimensions,element('p','Normal webpages only. Independently scrolling panels, virtualized lists, protected video and closed shadow roots may not capture fully.','fsp-muted'),element('p','Long results are split into numbered image parts. Capture and edits remain in this tab until you close the tool.','fsp-muted')));
        const toolbar=element('div',undefined,'fsp-toolbar'),partSelect=select('Image part',[['0','No capture yet']]),zoom=select('Preview zoom',[['fit','Fit width'],['50','50%'],['100','100%']]);
        toolbar.append(partSelect.n,zoom.n);
        const editButtons={};for(const [key,label] of [['inspect','Inspect'],['crop','Crop'],['redact','Redact']]){const b=action(label,()=>{s.mode=key;syncButtons();});b.dataset.fp=key;editButtons[key]=b;toolbar.append(b);}
        const undo=action('Undo edit',()=>{const p=part();if(p?.undo.length){const prev=p.undo.pop();p.crop=prev.crop;p.masks=prev.masks;drawPreview();syncButtons();}});
        const reset=action('Reset edits',()=>{const p=part();if(p){remember(p);p.crop=null;p.masks=[];drawPreview();syncButtons();}});toolbar.append(undo,reset);main.append(toolbar);
        const preview=element('div',undefined,'fsp-preview'),empty=element('div',undefined,'fsp-empty');empty.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 4v5M12 12v5m-2-2 2 2 2-2"/></svg>';
        empty.append(element('b','The whole page. In one place.'),element('p','Capture the rendered page, check the result, then crop or cover sensitive information before saving.','fsp-muted'));
        const art=element('div',undefined,'fsp-artboard'),canvas=element('canvas');canvas.setAttribute('aria-label','Screenshot preview. Use the Crop fields for precise keyboard-accessible cropping.');canvas.tabIndex=0;art.append(canvas);art.hidden=true;preview.append(empty,art);main.append(preview);
        const caption=element('p','No screenshot captured.','fsp-caption'),notes=element('p','', 'fsp-notes');main.append(caption,notes);
        const precision=element('details');precision.append(element('summary','Exact crop / redaction rectangle'));
        const fields=Object.fromEntries(['X','Y','Width','Height'].map(k=>[k,input(k,0)]));const fieldGrid=element('div',undefined,'fsp-crop-fields');for(const f of Object.values(fields)){f.n.min=0;f.n.step=1;fieldGrid.append(f.wrap);}
        const exactActions=element('div',undefined,'fsp-row');exactActions.style.marginTop='8px';
        exactActions.append(action('Apply crop',()=>applyExact('crop')),action('Add solid redaction',()=>applyExact('redact')));
        precision.append(fieldGrid,exactActions,element('p','Coordinates are pixels within the selected image part. Redactions are opaque rectangles baked into exported images; originals stay only in this session.','fsp-muted'));main.append(precision);
        const exportPanel=element('div',undefined,'fsp-export');const name=input('File name',filename(document.title),'text');name.n.maxLength=110;
        const format=select('Format',[['image/png','PNG'],['image/jpeg','JPEG'],['image/webp','WebP']]),quality=input('Quality %',92);quality.n.min=10;quality.n.max=100;
        const saveBtn=action('Download image',()=>exportImages(false),true),zipBtn=action('All parts ZIP',()=>exportImages(true));
        exportPanel.append(name.wrap,format.wrap,quality.wrap,saveBtn,zipBtn);main.append(exportPanel,progressBar,status);
        const hud=element('div');hud.className='gdi-pointer-auto';hud.style.cssText='position:fixed;right:18px;top:18px;width:min(330px,calc(100vw - 36px));padding:17px;border:1px solid var(--gdi-border);border-radius:12px;background:var(--gdi-surface);color:var(--gdi-text-primary);box-shadow:0 8px 30px #0003;pointer-events:auto;font:13px system-ui,sans-serif;z-index:2147483647;';
        const hudTitle=element('strong','Preparing screenshot…'),hudDetail=element('p','Esc cancels'),hudBar=element('progress');hudDetail.style.cssText='font-size:12px;line-height:1.5;margin:10px 0';hudBar.style.cssText='width:100%;accent-color:var(--gdi-primary);margin:4px 0 12px';hudBar.max=100;
        const stop=action('Cancel capture',()=>cancel('Capture cancelled.'));stop.style.cssText='padding:8px 12px;border:1px solid var(--gdi-border);border-radius:6px;color:var(--gdi-text-primary);background:var(--gdi-surface-secondary);cursor:pointer';hud.append(hudTitle,hudDetail,hudBar,stop);
        function part(){return s.result?.parts[s.index];}
        function remember(p){p.undo.push({crop:p.crop?{...p.crop}:null,masks:p.masks.map(r=>({...r}))});if(p.undo.length>30)p.undo.shift();}
        function syncButtons(){
          const busy=s.running||s.exporting,ready=!!s.result&&!!s.image&&!busy,p=part();
          captureBtn.disabled=busy;captureBtn.textContent=s.running?'Capturing…':'Start capture';
          for(const n of config.querySelectorAll('input,select'))n.disabled=busy;
          for(const n of [preload.n,wide.n,fixed.n,height.n])n.disabled=busy||mode.n.value==='visible';
          for(const b of Object.values(editButtons)){b.disabled=!ready;b.setAttribute('aria-pressed',String(s.mode===b.dataset.fp));}
          undo.disabled=!ready||!p?.undo.length;reset.disabled=!ready||(!p?.crop&&!p?.masks.length);
          partSelect.n.disabled=!ready;zoom.n.disabled=!ready;
          for(const n of precision.querySelectorAll('input,button'))n.disabled=!ready;
          saveBtn.disabled=zipBtn.disabled=!ready;saveBtn.textContent=s.exporting?'Preparing…':'Download image';
          format.n.disabled=name.n.disabled=busy;quality.n.disabled=busy||format.n.value==='image/png';
          canvas.style.cursor=s.mode==='inspect'?'default':'crosshair';
        }
        function fitPreview(){const p=part();if(!p)return;const width=zoom.n.value==='fit'?Math.min(p.w,Math.max(100,preview.clientWidth-42)):p.w*Number(zoom.n.value)/100;art.style.width=Math.max(1,Math.round(width))+'px';}
        function drawPreview(){
          const p=part();if(!p||!s.image)return;
          const scale=Math.min(1,1400/p.w,5000/p.h),w=Math.max(1,Math.round(p.w*scale)),h=Math.max(1,Math.round(p.h*scale));
          canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');c.setTransform(w/p.w,0,0,h/p.h,0,0);c.drawImage(s.image,0,0,p.w,p.h);
          c.fillStyle='#111827';for(const r of p.masks)c.fillRect(r.x,r.y,r.w,r.h);
          const r=p.crop;
          if(r){c.fillStyle='rgba(15,23,42,.5)';c.fillRect(0,0,p.w,r.y);c.fillRect(0,r.y+r.h,p.w,p.h-r.y-r.h);c.fillRect(0,r.y,r.x,r.h);c.fillRect(r.x+r.w,r.y,p.w-r.x-r.w,r.h);}
          const selected=s.drag?rect(s.drag.start,s.drag.end,p.w,p.h):p.crop;
          if(selected){c.strokeStyle=s.mode==='redact'?'#f97316':'#2563eb';c.lineWidth=2/scale;c.setLineDash([6/scale,4/scale]);c.strokeRect(selected.x,selected.y,selected.w,selected.h);}
          const shown=p.crop||{x:0,y:0,w:p.w,h:p.h};
          caption.textContent=`Part ${s.index+1} / ${s.result.parts.length} · ${p.w.toLocaleString()} × ${p.h.toLocaleString()} px · Export ${shown.w.toLocaleString()} × ${shown.h.toLocaleString()} px · ${p.masks.length} redaction${p.masks.length===1?'':'s'}`;
          fields.X.n.value=shown.x;fields.Y.n.value=shown.y;fields.Width.n.value=shown.w;fields.Height.n.value=shown.h;
          for(const [k,f] of Object.entries(fields))f.n.max=['X','Width'].includes(k)?p.w:p.h;
          fitPreview();
        }
        async function loadPart(){
          const id=++s.load,p=part();s.image=null;syncButtons();if(!p)return;
          const url=URL.createObjectURL(p.blob);
          try{
            const img=await decode(url);
            if(s.closed||id!==s.load){URL.revokeObjectURL(url);return;}
            if(s.imageURL)URL.revokeObjectURL(s.imageURL);s.imageURL=url;s.image=img;
            empty.hidden=true;art.hidden=false;drawPreview();syncButtons();
          }catch(e){URL.revokeObjectURL(url);if(id===s.load&&!s.closed)say(e.message,true);}
        }
        function applyExact(kind){
          const p=part();if(!p||s.running||s.exporting)return;
          const [x,y,w,h]=['X','Y','Width','Height'].map(k=>Number(fields[k].n.value));
          if(![x,y,w,h].every(Number.isInteger)||x<0||y<0||w<1||h<1||x+w>p.w||y+h>p.h)throw Error('Enter a positive rectangle fully inside the selected image part.');
          commitRect(kind,{x,y,w,h});
        }
        function commitRect(kind,r){const p=part();if(!p)return;remember(p);if(kind==='crop')p.crop=r;else p.masks.push(r);drawPreview();syncButtons();}
        function point(event){const b=canvas.getBoundingClientRect(),p=part();return {x:clamp((event.clientX-b.left)/b.width*p.w,0,p.w),y:clamp((event.clientY-b.top)/b.height*p.h,0,p.h)};}
        canvas.addEventListener('pointerdown',e=>{if(e.button!==0||s.mode==='inspect'||!part()||!s.image||s.running||s.exporting)return;e.preventDefault();const start=point(e);s.drag={start,end:start,id:e.pointerId};canvas.setPointerCapture(e.pointerId);});
        canvas.addEventListener('pointermove',e=>{if(s.drag&&e.pointerId===s.drag.id){s.drag.end=point(e);drawPreview();}});
        canvas.addEventListener('pointerup',e=>{if(!s.drag||e.pointerId!==s.drag.id)return;const p=part(),d=s.drag;s.drag=null;try{canvas.releasePointerCapture(e.pointerId);}catch{}if(Math.abs(d.start.x-d.end.x)>=2&&Math.abs(d.start.y-d.end.y)>=2)commitRect(s.mode,rect(d.start,d.end,p.w,p.h));else drawPreview();});
        canvas.addEventListener('pointercancel',()=>{s.drag=null;drawPreview();});
        function cancel(message){if(s.controller&&!s.controller.signal.aborted)s.controller.abort(message);s.restore?.();}
        async function startCapture(){
          if(s.running||s.exporting||s.closed)return;
          const maxHeight=Number(height.n.value);
          if(!Number.isInteger(maxHeight)||maxHeight<500||maxHeight>LIMITS.maxHeight)throw Error('Choose a height limit between 500 and 100,000 CSS pixels.');
          if(s.result&&!confirm('Start a new screenshot? The previous screenshot and its edits will be replaced after a successful capture.'))return;
          const options={mode:mode.n.value,resolution:resolution.n.value,delay:Number(delay.n.value),fixed:fixed.n.value,preload:preload.n.checked,freeze:freeze.n.checked,wide:wide.n.checked,maxHeight};
          s.running=true;s.controller=new AbortController();s.mode='inspect';syncButtons();progressBar.value=0;say('Preparing screenshot…');
          s.modal.overlay.style.display='none';GDI.ShadowRoot.append(hud);
          try{
            const result=await capture(options,s.controller.signal,(text,percent,detail)=>{
              if(s.closed)return;hudTitle.textContent=text;hudDetail.textContent=detail;hudBar.value=progressBar.value=percent;say(text);
            },fn=>s.restore=fn);
            if(s.closed)return;
            s.result=result;s.index=0;
            partSelect.n.replaceChildren(...result.parts.map((p,i)=>{const o=element('option',`Part ${i+1} · ${p.w}×${p.h}`);o.value=i;return o;}));
            notes.textContent=result.notes.join('\n');
            name.n.value=filename(result.title)+'-'+result.createdAt.slice(0,10);
            say(`Captured ${result.ow.toLocaleString()} × ${result.oh.toLocaleString()} pixels in ${result.parts.length} image part${result.parts.length===1?'':'s'}. Review before downloading.`);
          }catch(e){say(e.name==='AbortError'?(e.message||'Capture cancelled.'):e.message,e.name!=='AbortError');}
          finally{
            s.running=false;s.controller=null;s.restore=null;hud.remove();
            if(!s.closed){s.modal.overlay.style.display='flex';updateDimensions();await loadPart();syncButtons();}
          }
        }
        async function flattened(p,mime,q){
          const r=p.crop||{x:0,y:0,w:p.w,h:p.h},url=URL.createObjectURL(p.blob);let c,img;
          try{
            img=await decode(url);if(s.closed)throw abortError('Tool closed.');c=element('canvas');c.width=r.w;c.height=r.h;
            const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas memory unavailable.');
            if(mime==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,r.w,r.h);}
            ctx.drawImage(img,r.x,r.y,r.w,r.h,0,0,r.w,r.h);ctx.fillStyle='#111827';
            for(const m of p.masks)ctx.fillRect(m.x-r.x,m.y-r.y,m.w,m.h);
            const blob=await encode(c,mime,q);
            if(blob.type!==mime)throw Error('This browser did not encode the requested format. Choose PNG.');
            return blob;
          }finally{URL.revokeObjectURL(url);if(img)img.src='';if(c)c.width=c.height=0;}
        }
        async function exportImages(all){
          if(s.running||s.exporting||!s.result||!s.image)return;
          const mime=format.n.value,q=Number(quality.n.value)/100;
          if(!['image/png','image/jpeg','image/webp'].includes(mime)||!Number.isFinite(q)||q<.1||q>1)throw Error('Choose a valid format and quality between 10 and 100%.');
          s.exporting=true;syncButtons();
          const ext=({'image/png':'png','image/jpeg':'jpg','image/webp':'webp'})[mime],stem=filename(name.n.value.replace(/\.(png|jpe?g|webp|zip)$/i,''));
          const indices=all?s.result.parts.map((_,i)=>i):[s.index],items=[];let total=0;
          try{
            for(const i of indices){
              if(s.closed)throw abortError('Tool closed.');say(`Preparing export ${items.length+1} / ${indices.length}…`);
              const blob=await flattened(s.result.parts[i],mime,q);total+=blob.size;
              if(total>LIMITS.bytes)throw Error('Export exceeds 120 MB. Download individual image parts.');
              items.push({name:`${stem}${s.result.parts.length>1?'-part-'+String(i+1).padStart(2,'0'):''}.${ext}`,blob});
            }
            const blob=all?await zip(items):items[0].blob;
            if(s.closed)return;download(blob,all?stem+'.zip':items[0].name);
            say(`Download requested · ${bytes(blob.size)} · ${all?items.length+' flattened image part(s)':items[0].name}. Check your browser downloads.`);
          }finally{s.exporting=false;if(!s.closed)syncButtons();}
        }
        partSelect.n.addEventListener('change',()=>{s.index=Number(partSelect.n.value);s.drag=null;loadPart();});
        zoom.n.addEventListener('change',fitPreview);format.n.addEventListener('change',syncButtons);
        mode.n.addEventListener('change',()=>{for(const n of [preload.n,wide.n,fixed.n,height.n])n.disabled=mode.n.value==='visible';});
        const observer=typeof ResizeObserver==='function'?new ResizeObserver(fitPreview):null;observer?.observe(preview);
        function onKey(e){
          if(s.running){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cancel('Capture cancelled.');}
            else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End',' ','Tab'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();}}
          else if(e.key==='Escape'){e.preventDefault();if(s.drag){s.drag=null;drawPreview();}else s.modal?.close();}
        }
        function preventScroll(e){if(s.running)e.preventDefault();}
        function visibility(){if(s.running&&document.hidden)cancel('The tab became hidden. Capture cancelled.');}
        function pagehide(){cancel('Page closed or navigated.');}
        document.addEventListener('keydown',onKey,true);document.addEventListener('wheel',preventScroll,{passive:false,capture:true});document.addEventListener('touchmove',preventScroll,{passive:false,capture:true});document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',pagehide);
        s.modal=GDI.createModal('Full Page Screenshot Pro',root,{width:'1250px',maxWidth:'96vw',maxHeight:'94dvh',closeOnOverlay:false,closeOnEscape:false,
          subtitle:'SEO Tools Pro · Capture & review',onClose:()=>{
            s.closed=true;cancel('Tool closed. Capture cancelled.');s.load++;hud.remove();observer?.disconnect();
            document.removeEventListener('keydown',onKey,true);document.removeEventListener('wheel',preventScroll,true);document.removeEventListener('touchmove',preventScroll,true);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',pagehide);
            if(s.imageURL)URL.revokeObjectURL(s.imageURL);s.image=null;s.result=null;canvas.width=canvas.height=0;current=null;
          }});
        current=s;syncButtons();
      }
      return { open };
    })();
    function toolFullPageCapture(){ return FullPageScreenshotPro.open(); }

    function toolCheckPageSpeed(){
      const url=encodeURIComponent(window.location.href);
      const pageSpeedUrl=`https://pagespeed.web.dev/report?url=${url}`;
      window.open(pageSpeedUrl,'_blank');
      GDI.showNotification('🚀 Opening PageSpeed Insights...','success');
    }
    function toolCheckRobotsTxt(){
      const robotsUrl=`${window.location.origin}/robots.txt`;
      window.open(robotsUrl,'_blank');
      GDI.showNotification('🤖 Opening robots.txt...','success');
    }
    function toolCheckSitemap(){
      const domain=window.location.origin;
      const sitemapUrls=['/sitemap.xml','/sitemap_index.xml','/sitemap.php','/sitemap.html','/wp-sitemap.xml',];
      GDI.showNotification('🗺️ Searching for sitemap...','info',3000);
      fetch(`${domain}/robots.txt`).then(response=>response.text()).then(text=>{
        const match=text.match(/Sitemap:\s*(.+)/i);if(match){
          window.open(match[1],'_blank');GDI.showNotification('✅ Sitemap found in robots.txt!','success');return;
        }
        Promise.all(sitemapUrls.map(url=>fetch(domain+url,{method:'HEAD'}).then(r=>r.ok?domain+url:null).catch(()=>null))).then(results=>{
          const found=results.find(Boolean);if(found){
            window.open(found,'_blank');GDI.showNotification('✅ Sitemap found!','success');
          }else{
            GDI.showNotification('❌ No sitemap found','error');
          }
        });
      }).catch(()=>{
        GDI.showNotification('❌ Could not check robots.txt','error');
      });
    }
    function toolAnalyzeKeywordDensity(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      function extractContent(){
        const contentSelectors=['main','article','[role="main"]','.content','.post-content','.article-content','.entry-content','#content','.main-content',];
        let textContent='';
        for(const selector of contentSelectors){
          const el=GDI.$(selector);
          if(el){
            textContent+=' '+(el.innerText||el.textContent||'');
          }
        }
        if(!textContent.trim()){
          textContent=document.body.innerText||'';
        }
        return textContent.toLowerCase().replace(/[^a-z0-9\s']/g,' ').replace(/\s+/g,' ').trim();
      }
      const titleText=(document.title||'').toLowerCase();
      const h1Text=Array.from(document.querySelectorAll('h1')).map(h=>h.textContent).join(' ').toLowerCase();
      const h2Text=Array.from(document.querySelectorAll('h2')).map(h=>h.textContent).join(' ').toLowerCase();
      const stopWords=new Set(['the','and','are','for','that','this','with','you','was','have','from','but','they','will','your','about','can','has','not','what','all','when','been','more',
      'their','would','which','there','than','other','some','these','into','just','over','also','after','before','between','such','only','like','then','most','should','could','each','where',
      'much','those','while','during','being','through','very','still','here','does','both','same','another','well','because','how','our','its','had','were','make','them','know','take','them',
      'into','year','your','good','some','them','see','other','than','then','now','look','only','come','its','over','think','also']);
      const text=extractContent();
      const allWords=text.split(/\s+/).filter(w=>w.length>1);
      const meaningfulWords=allWords.filter(word=>{
        if(stopWords.has(word))return false;if(/^\d+$/.test(word))return false;if(word.length<3)return false;if(/\d+x\d+/.test(word))return false;if(/^(jpe?g|png|webp|gif|svg|img|pdf)$/i.test(word))return false;return true;
      });
      const wordCounts={};
      meaningfulWords.forEach(word=>{
        wordCounts[word]=(wordCounts[word]||0)+1;
      });
      const sortedWords=Object.entries(wordCounts).sort((a,b)=>b[1]-a[1]).slice(0,50);
      const bigrams={};
      for(let i=0;i<meaningfulWords.length-1;i++){
        const bigram=meaningfulWords[i]+' '+meaningfulWords[i+1];
        bigrams[bigram]=(bigrams[bigram]||0)+1;
      }
      const sortedBigrams=Object.entries(bigrams).filter(([_,count])=>count>1).sort((a,b)=>b[1]-a[1]).slice(0,25);
      const trigrams={};
      for(let i=0;i<meaningfulWords.length-2;i++){
        const trigram=meaningfulWords[i]+' '+meaningfulWords[i+1]+' '+meaningfulWords[i+2];
        trigrams[trigram]=(trigrams[trigram]||0)+1;
      }
      const sortedTrigrams=Object.entries(trigrams).filter(([_,count])=>count>1).sort((a,b)=>b[1]-a[1]).slice(0,15);
      const totalMeaningful=meaningfulWords.length;
      const totalAll=allWords.length;
      const stuffingThreshold=5;
      const stuffedKeywords=sortedWords.filter(([_,count])=>(count/totalMeaningful*100)>stuffingThreshold);
      const missedOpportunities=sortedWords.slice(0,10).filter(([word])=>{
        return!titleText.includes(word)&&!h1Text.includes(word)&&!h2Text.includes(word);
      });
      const headerWrapper=GDI.createElement('div',{styles:{flexShrink:'0'}});
      headerWrapper.appendChild(GDI.createToolHeader('🔤 Keyword Density Analyzer',`${totalAll.toLocaleString()} total words • ${totalMeaningful.toLocaleString()} meaningful words`));
      headerWrapper.appendChild(createStatGrid([{label:'Total Words',value:totalAll.toLocaleString(),icon:'📝',color:'var(--gdi-primary)'},{label:'Meaningful',value:totalMeaningful.toLocaleString(),
      icon:'🎯',color:'var(--gdi-info)'},{label:'Unique Words',value:new Set(meaningfulWords).size.toLocaleString(),icon:'🔤',color:'var(--gdi-success)'},{label:'Key Phrases',value:sortedBigrams.length,
      icon:'📊',color:'var(--gdi-warning)'},]));
      content.appendChild(headerWrapper);
      const alertsWrapper=GDI.createElement('div',{styles:{display:'flex',gap:'12px',marginBottom:'16px',flexShrink:'0'}});
      if(stuffedKeywords.length>0){
        alertsWrapper.appendChild(GDI.createElement('div',{styles:{flex:'1',padding:'14px',background:'var(--gdi-error-light)',border:`1px solid var(--gdi-error)`,borderRadius:window.DESIGN_TOKENS.radii.md,
        fontSize:'12px',color:'var(--gdi-error)',lineHeight:'1.4'},html:`<strong>⚠️ Keyword Stuffing Risk:</strong> You are overusing: <strong>${stuffedKeywords.map(w=>w[0]).join(', ')}</strong>. Try to keep density below 5%.`,
        }));
      }
      if(missedOpportunities.length>0){
        alertsWrapper.appendChild(GDI.createElement('div',{styles:{flex:'1',padding:'14px',background:'var(--gdi-warning-light)',border:`1px solid var(--gdi-warning)`,borderRadius:window.DESIGN_TOKENS.radii.md,
        fontSize:'12px',color:'#92400E',lineHeight:'1.4'},html:`<strong>💡 Missing SEO Signals:</strong> You use these frequently but they are missing from Title/H1/H2s: <strong>${missedOpportunities.map(w=>w[0]).join(', ')}</strong>.`,
        }));
      }
      if(alertsWrapper.children.length>0)content.appendChild(alertsWrapper);
      const tabBar=GDI.createElement('div',{styles:{display:'flex',gap:'4px',marginBottom:'12px',background:'var(--gdi-surface-secondary)',padding:'6px',borderRadius:window.DESIGN_TOKENS.radii.md,
      flexShrink:'0'},});
      const tabs=[{id:'single',label:'Single Words'},{id:'bigrams',label:'2-Word Phrases'},{id:'trigrams',label:'3-Word Phrases'},];
      let activeTab='single';
      tabs.forEach(tab=>{
        const btn=GDI.createElement('button',{styles:{flex:'1',padding:'10px 16px',border:'none',borderRadius:window.DESIGN_TOKENS.radii.sm,background:tab.id===activeTab?'var(--gdi-primary)':'transparent',
        color:tab.id===activeTab?'#ffffff':'var(--gdi-text-secondary)',fontSize:'13px',fontWeight:'bold',cursor:'pointer',transition:`all 0.2s`,},text:tab.label,});btn.addEventListener('click',
        ()=>{
          activeTab=tab.id;tabBar.querySelectorAll('button').forEach(b=>{
            b.style.background='transparent';b.style.color='var(--gdi-text-secondary)';
          });btn.style.background='var(--gdi-primary)';btn.style.color='#ffffff';showTabContent(tab.id);
        });tabBar.appendChild(btn);
      });
      content.appendChild(tabBar);
      const tabContents=GDI.createElement('div',{styles:{flex:'1',overflowY:'auto',border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.lg,background:'var(--gdi-surface)'},
      attrs:{className:'gdi-scrollbar'}});
      content.appendChild(tabContents);
      function getProminenceBadges(keyword){
        let badges='';
        if(titleText.includes(keyword))badges+=`<span style="background:var(--gdi-info-light); color:var(--gdi-info); padding:2px 6px; border-radius:4px; font-size:9px; margin-right:4px; font-weight:bold;">Title</span>`;
        if(h1Text.includes(keyword))badges+=`<span style="background:var(--gdi-success-light); color:var(--gdi-success); padding:2px 6px; border-radius:4px; font-size:9px; margin-right:4px; font-weight:bold;">H1</span>`;
        if(h2Text.includes(keyword))badges+=`<span style="background:var(--gdi-surface-tertiary); color:var(--gdi-text-secondary); padding:2px 6px; border-radius:4px; font-size:9px; font-weight:bold;">H2</span>`;
        return badges||`<span style="color:var(--gdi-text-muted); font-size:10px; font-style:italic;">Body only</span>`;
      }
      function showTabContent(tabId){
        tabContents.innerHTML='';
        let data;
        switch(tabId){case'single':data=sortedWords;
        break;
        case'bigrams':data=sortedBigrams;
        break;
        case'trigrams':data=sortedTrigrams;
        break;
        }const table=GDI.createElement('table',{styles:{width:'100%',borderCollapse:'collapse',fontSize:'13px'},});
        const thead=GDI.createElement('thead');
        const headerRow=GDI.createElement('tr',{styles:{background:'var(--gdi-surface-secondary)',position:'sticky',top:'0',zIndex:'1'},});
        ['#','Keyword/Phrase','Prominence','Count','Density','Distribution'].forEach(label=>{
          const th=GDI.createElement('th',{styles:{padding:'10px 12px',textAlign:'left',fontWeight:'bold',color:'var(--gdi-text-muted)',borderBottom:`2px solid var(--gdi-border)`,fontSize:'11px',
          textTransform:'uppercase',letterSpacing:'0.5px',},text:label,});headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);
        const tbody=GDI.createElement('tbody');
        data.forEach(([word,count],index)=>{
          const density=(count/totalMeaningful*100);const densityColor=density>5?'var(--gdi-error)':density>2?'var(--gdi-warning)':'var(--gdi-success)';const barWidth=Math.min(density*15,100);const row=GDI.createElement('tr',
          {styles:{borderBottom:`1px solid var(--gdi-border-light)`,transition:`background 0.2s`},});row.addEventListener('mouseenter',()=>row.style.background='var(--gdi-surface-secondary)');row.addEventListener('mouseleave',
          ()=>row.style.background='transparent');row.appendChild(GDI.createElement('td',{styles:{padding:'10px 12px',color:'var(--gdi-text-muted)',fontSize:'12px'},text:String(index+1),}));row.appendChild(GDI.createElement('td',
          {styles:{padding:'10px 12px',fontWeight:'bold',color:'var(--gdi-text-primary)'},text:word,}));row.appendChild(GDI.createElement('td',{styles:{padding:'10px 12px'},html:getProminenceBadges(word),
          }));row.appendChild(GDI.createElement('td',{styles:{padding:'10px 12px',textAlign:'center',fontWeight:'bold',color:'var(--gdi-text-primary)'},text:String(count),}));row.appendChild(GDI.createElement('td',
          {styles:{padding:'10px 12px',color:densityColor,fontWeight:'bold'},text:`${density.toFixed(2)}%`,}));row.appendChild(GDI.createElement('td',{styles:{padding:'10px 12px'},html:`<div style="height:6px; background:var(--gdi-surface-tertiary); border-radius:4px; overflow:hidden;">
                 <div style="width:${barWidth}%; height:100%; background:${densityColor}; border-radius:4px;"></div>
               </div>`})
          );tbody.appendChild(row);
        });
        table.appendChild(tbody);
        tabContents.appendChild(table);
      }
      showTabContent('single');
      const buttonRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px',flexShrink:'0'},});
      buttonRow.appendChild(GDI.createButton('📊 Export CSV',()=>{
        let csv='Rank,Keyword,Prominence,Count,Density\n';sortedWords.forEach(([word,count],i)=>{
          let prom=[];if(titleText.includes(word))prom.push('Title');if(h1Text.includes(word))prom.push('H1');if(h2Text.includes(word))prom.push('H2');csv+=`${i+1},"${word}","${prom.join(' ')}",${count},
          ${((count/totalMeaningful)*100).toFixed(2)}%\n`;
        });const blob=new Blob(['\ufeff'+csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`keyword-density-${new Date().toISOString().slice(0,
        10)}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!','success');
      },{variant:'secondary'}));
      buttonRow.appendChild(GDI.createButton('📋 Copy Report',()=>{
        let report=`KEYWORD DENSITY REPORT\n ${'='.repeat(40)}\n\n`;report+=`TOP KEYWORDS:\n`;sortedWords.slice(0,15).forEach(([word,count],i)=>{
          report+=`  ${i+1}. ${word}: ${count} (${((count/totalMeaningful)*100).toFixed(2)}%)\n`;
        });if(sortedBigrams.length>0){
          report+=`\nTOP PHRASES:\n`;sortedBigrams.slice(0,5).forEach(([phrase,count],i)=>{
            report+=`  ${i+1}. ${phrase}: ${count}\n`;
          });
        }
        GDI.copyToClipboard(report).then(()=>GDI.showNotification('✅ Report copied!','success'));
      },{variant:'primary'}));
      content.appendChild(buttonRow);
      const{close}=coreModal('Keyword Density Analyzer',content,{width:'850px',maxWidth:'95vw'});
    }
   function toolShowSerpPreview() {
  const pageUrl = location.href;
  const clean = v => String(v ?? '').replace(/\s+/g, ' ').trim();
  const escape = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const httpUrl = (v, base) => { if (!clean(v)) return ''; try { const u = base ? new URL(clean(v),base) : new URL(clean(v)); return /^https?:$/.test(u.protocol) && !u.username && !u.password ? u.href : ''; } catch (_) { return ''; } };
  const readMeta = (key, attr='name') => [...document.querySelectorAll(`head meta[${attr}="${key}" i]`)].map(m=>clean(m.getAttribute('content')));
  const titleTags=[...document.querySelectorAll('head title')].map(x=>clean(x.textContent));
  const descriptions=readMeta('description');
  const canonicals=[...document.querySelectorAll('head link[rel~="canonical" i]')].map(x=>({raw:x.getAttribute('href')||'',url:httpUrl(x.getAttribute('href'),document.baseURI)}));
  const robots=readMeta('robots'), googlebot=readMeta('googlebot');
  const h1s=[...document.querySelectorAll('h1')].map(x=>clean(x.textContent)).filter(Boolean);
  const ogTitle=readMeta('og:title','property')[0]||'', ogDescription=readMeta('og:description','property')[0]||'';
  let siteName=readMeta('og:site_name','property')[0]||'';
  if(!siteName) for(const script of document.querySelectorAll('script[type="application/ld+json"]')) { try { const raw=JSON.parse(script.textContent); const queue=Array.isArray(raw)?raw.slice():[raw]; let remaining=500; while(queue.length&&remaining--){const obj=queue.shift(); if(!obj||typeof obj!=='object')continue; if([].concat(obj['@type']||[]).some(t=>String(t).toLowerCase()==='website')&&clean(obj.name)){siteName=clean(obj.name);break;} if(Array.isArray(obj['@graph']))queue.push(...obj['@graph'].slice(0,500));} }catch(_){} if(siteName)break; }
  siteName ||= location.hostname.replace(/^www\./i,'') || 'Example website';
  const observed={title:titleTags[0]||'',description:descriptions[0]||'',canonical:canonicals[0]?.url||'',url:pageUrl,site:siteName,robots,googlebot,h1:h1s,ogTitle,ogDescription,titleTags,descriptions,canonicals};
  const root=document.createElement('div'); root.className='gdi-serp-studio';
  const css=document.createElement('style'); css.textContent=`
  .gdi-serp-studio{color:var(--gdi-text-primary);font-size:14px;line-height:1.5;min-width:0;--serp-blue:var(--gdi-primary);--serp-muted:var(--gdi-text-secondary)}
  .gdi-serp-studio *{box-sizing:border-box} .gdi-serp-studio [hidden]{display:none!important}
  .gdi-serp-studio .sp-intro{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 14px}
  .gdi-serp-studio .sp-intro h3{font-size:19px;margin:0;line-height:1.3}.gdi-serp-studio .sp-kicker{font-size:10px;text-transform:uppercase;letter-spacing:.12em;font-weight:800;color:var(--serp-blue)}
  .gdi-serp-studio .sp-muted{font-size:12px;color:var(--serp-muted);overflow-wrap:anywhere}.gdi-serp-studio .sp-flex{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .gdi-serp-studio .sp-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.25fr);gap:14px;align-items:start}
  .gdi-serp-studio .sp-stack{display:grid;gap:12px;min-width:0}.gdi-serp-studio .sp-card{background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:14px;padding:16px;min-width:0}
  .gdi-serp-studio .sp-card h4{font-size:15px;margin:0 0 12px;font-weight:750;display:flex;align-items:center;gap:9px}.gdi-serp-studio .sp-card h4 svg{color:var(--serp-blue);flex:none}
  .gdi-serp-studio button{font:inherit;cursor:pointer;border:1px solid var(--gdi-border);border-radius:9px;padding:8px 11px;background:var(--gdi-surface);color:var(--gdi-text-primary);font-size:12px;font-weight:650;display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1.4;min-height:34px}
  .gdi-serp-studio button:hover{background:var(--gdi-surface-secondary)}.gdi-serp-studio button:focus-visible,.gdi-serp-studio input:focus-visible,.gdi-serp-studio textarea:focus-visible{outline:2px solid var(--serp-blue);outline-offset:2px}
  .gdi-serp-studio button[aria-pressed=true]{border-color:var(--serp-blue);background:var(--gdi-primary-light);color:var(--serp-blue)}
  .gdi-serp-studio .sp-primary{background:var(--serp-blue);color:var(--gdi-primary-ink,#fff);border-color:var(--serp-blue)}.gdi-serp-studio .sp-primary:hover{filter:brightness(.94);background:var(--serp-blue)}
  .gdi-serp-studio label.sp-field{display:grid;gap:5px;margin:0 0 12px;font-weight:650;font-size:13px}.gdi-serp-studio .sp-field input,.gdi-serp-studio .sp-field textarea{width:100%;min-width:0;box-sizing:border-box;padding:10px 11px;background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);border-radius:9px;font:inherit;font-weight:400;line-height:1.5}.gdi-serp-studio textarea{resize:vertical;min-height:90px}
  .gdi-serp-studio .sp-fieldhead{display:flex;align-items:center;justify-content:space-between;gap:8px}.gdi-serp-studio .sp-meter{height:5px;background:var(--gdi-border);border-radius:10px;overflow:hidden}.gdi-serp-studio .sp-meter span{display:block;height:100%;border-radius:10px}
  .gdi-serp-studio .sp-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}.gdi-serp-studio .sp-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:5px;background:var(--gdi-surface-secondary);border-radius:10px;margin-bottom:12px}.gdi-serp-studio .sp-tabs button{flex:1;background:transparent;border-color:transparent}.gdi-serp-studio .sp-tabs button[aria-pressed=true]{background:var(--gdi-surface);border-color:var(--gdi-border);color:var(--serp-blue)}
  .gdi-serp-studio .sp-preview{background:#eef2f8;border:1px solid #dbe3ef;border-radius:12px;padding:16px;min-height:240px;color:#202124;font-family:Arial,sans-serif;overflow:hidden}.gdi-serp-studio .sp-preview[data-dark=true]{background:#1c1f25;border-color:#41454d;color:#e8eaed}.gdi-serp-studio .sp-device{width:100%;margin:auto;background:#fff;border:1px solid #dfe3eb;border-radius:12px;padding:17px;max-width:620px;min-width:0}.gdi-serp-studio .sp-preview[data-dark=true] .sp-device{background:#202124;border-color:#42454d}.gdi-serp-studio .sp-preview[data-mobile=true] .sp-device{max-width:360px;border-radius:20px;padding:16px 13px}.gdi-serp-studio .sp-browser{display:flex;align-items:center;gap:5px;margin-bottom:14px}.gdi-serp-studio .sp-dot{height:7px;width:7px;border-radius:50%;background:#aab5c5}.gdi-serp-studio .sp-searchline{padding:9px 12px;border:1px solid #dfe3eb;border-radius:30px;font-size:12px;color:inherit;overflow-wrap:anywhere;display:flex;gap:8px;align-items:center;margin-bottom:20px}.gdi-serp-studio .sp-preview[data-dark=true] .sp-searchline{border-color:#53565c}
  .gdi-serp-studio .sp-site{display:flex;align-items:center;gap:9px;min-width:0}.gdi-serp-studio .sp-favicon{display:grid;place-items:center;flex:none;width:32px;height:32px;border:1px solid #dfe3eb;background:#f1f5f9;color:#52627a;border-radius:50%;font-weight:700}.gdi-serp-studio .sp-sitename{font-size:14px;overflow-wrap:anywhere}.gdi-serp-studio .sp-url{font-size:12px;opacity:.78;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.gdi-serp-studio .sp-title{font-size:20px;line-height:26px;color:#1a0dab;margin:7px 0 3px;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden}.gdi-serp-studio .sp-desc{font-size:14px;line-height:22px;color:#4d5156;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.gdi-serp-studio .sp-preview[data-mobile=true] .sp-title{-webkit-line-clamp:2}.gdi-serp-studio .sp-preview[data-mobile=true] .sp-desc{-webkit-line-clamp:3}.gdi-serp-studio .sp-preview[data-dark=true] .sp-title{color:#8ab4f8}.gdi-serp-studio .sp-preview[data-dark=true] .sp-desc{color:#bdc1c6}.gdi-serp-studio .sp-preview[data-full=true] .sp-title,.gdi-serp-studio .sp-preview[data-full=true] .sp-desc{display:block;overflow:visible;-webkit-line-clamp:unset}
  .gdi-serp-studio .sp-stat{border:1px solid var(--gdi-border);border-top:3px solid var(--serp-blue);border-radius:10px;padding:10px 12px;background:var(--gdi-surface-secondary)}.gdi-serp-studio .sp-stat strong{display:block;font-size:21px;line-height:1.3}.gdi-serp-studio .sp-check{display:grid;grid-template-columns:22px 1fr;gap:8px;padding:9px 0;border-bottom:1px solid var(--gdi-border);overflow-wrap:anywhere}.gdi-serp-studio .sp-check:last-child{border:0}.gdi-serp-studio .sp-check b{font-size:13px}.gdi-serp-studio .sp-code{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:10px;padding:12px;font:12px/1.65 ui-monospace,monospace;max-height:300px;overflow:auto}.gdi-serp-studio .sp-source{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--gdi-border);overflow-wrap:anywhere}.gdi-serp-studio .sp-source:last-child{border:0}.gdi-serp-studio .sp-notice{padding:10px 12px;border-radius:9px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);font-size:12px;color:var(--serp-muted)}
  @media(max-width:850px){.gdi-serp-studio .sp-grid{grid-template-columns:1fr}.gdi-serp-studio .sp-card{padding:12px}} @media(max-width:480px){.gdi-serp-studio .sp-pair{grid-template-columns:1fr}.gdi-serp-studio .sp-preview{padding:8px}.gdi-serp-studio .sp-device{padding:12px}.gdi-serp-studio .sp-tabs button{flex:1 1 40%}}
  `; root.append(css);
  const el=(tag,cls='',value='')=>{const n=document.createElement(tag); if(cls)n.className=cls;if(value!=='')n.textContent=value;return n;};
  const icons={edit:'<path d="m14 5 5 5M4 20l4-1 12-12-4-4L4 15z"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',warn:'<path d="M12 3 2 21h20L12 3zM12 9v5m0 3v.1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v6m0-9v.1"/>',error:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',desktop:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',mobile:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'};
  const icon=(name)=>{const span=el('span');span.style.cssText='display:inline-flex;align-items:center;flex:none';span.innerHTML=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.info}</svg>`;return span;};
  const btn=(label,handler,cls='',ic='')=>{const b=el('button',cls);b.type='button';if(ic)b.append(icon(ic));b.append(document.createTextNode(label));b.addEventListener('click',handler);return b;};
  const card=(title,ic)=>{const c=el('section','sp-card');const h=el('h4');h.append(icon(ic),document.createTextNode(title));c.append(h);return c;};
  const intro=el('div','sp-intro');const introText=el('div');introText.append(el('div','sp-kicker','Search appearance studio'),el('h3','','Edit, preview & validate'),el('div','sp-muted','Draft metadata locally without changing the website.'));const introActions=el('div','sp-flex');intro.append(introText,introActions);root.append(intro);
  const grid=el('div','sp-grid'), left=el('div','sp-stack'), right=el('div','sp-stack');grid.append(left,right);root.append(grid);
  const editor=card('Metadata editor','edit');left.append(editor);
  const fields={}; const field=(parent,key,label,value,multiline=false,placeholder='')=>{const wrap=el('label','sp-field');const head=el('span','sp-fieldhead',label);const count=el('span','sp-muted');head.append(count);const input=el(multiline?'textarea':'input','gdi-ui-control');if(!multiline)input.type='text';else input.rows=4;input.value=value;input.placeholder=placeholder;input.autocomplete='off';input.spellcheck=false;input.dataset.serpField=key;wrap.append(head,input);parent.append(wrap);fields[key]={input,count,wrap};return input;};
  const title=field(editor,'title','Title tag',observed.title),desc=field(editor,'description','Meta description',observed.description,true);for(const key of ['title','description']){const m=el('div','sp-meter');m.append(el('span'));fields[key].wrap.append(m);fields[key].meter=m.firstChild;fields[key].hint=el('span','sp-muted');fields[key].wrap.append(fields[key].hint);}
  const url=field(editor,'url','Preview URL',pageUrl,false,'https://example.com/page');const canonical=field(editor,'canonical','Canonical URL (optional)',observed.canonical,false,'Leave blank to omit');const site=field(editor,'site','Site name',siteName);const query=field(editor,'query','Target search query','',false,'Optional keyword or phrase');
  const keywordNote=el('div','sp-notice');editor.append(keywordNote);
  const source=card('Detected title & description sources','search');left.append(source);const sourceItems=[['Document title',observed.title,title],['H1',h1s[0],title],['Open Graph title',ogTitle,title],['Meta description',observed.description,desc],['Open Graph description',ogDescription,desc]];sourceItems.filter(x=>x[1]).forEach(([label,value,target])=>{const row=el('div','sp-source');const t=el('div');t.append(el('b','',label),el('div','sp-muted',value));row.append(t,btn('Use',()=>{target.value=value;update();}));source.append(row);});if(!sourceItems.some(x=>x[1]))source.append(el('div','sp-muted','No title or description sources detected.'));
  const preview=card('Live search preview','search');right.append(preview);const toolbar=el('div','sp-flex');toolbar.style.marginBottom='12px';let mode='desktop',previewDark=false,full=false;const desktop=btn('Desktop',()=>{mode='desktop';update();},'','desktop'),mobile=btn('Mobile',()=>{mode='mobile';update();},'','mobile'),dark=btn('Dark preview',()=>{previewDark=!previewDark;update();}),showFull=btn('Show full text',()=>{full=!full;update();});toolbar.append(desktop,mobile,dark,showFull);preview.append(toolbar);
  const stage=el('div','sp-preview'), device=el('div','sp-device'), browser=el('div','sp-browser');for(let i=0;i<3;i++)browser.append(el('span','sp-dot'));const searchLine=el('div','sp-searchline');searchLine.append(icon('search'));const queryText=el('span');searchLine.append(queryText);const row=el('div','sp-site'),fav=el('div','sp-favicon'),siteText=el('div');siteText.style.minWidth='0';const siteLabel=el('div','sp-sitename'),display=el('div','sp-url');siteText.append(siteLabel,display);row.append(fav,siteText);const headline=el('div','sp-title'),snippet=el('div','sp-desc');device.append(browser,searchLine,row,headline,snippet);stage.append(device);preview.append(stage);const previewHint=el('div','sp-muted');previewHint.style.marginTop='9px';preview.append(previewHint);
  const statRow=el('div','sp-pair');const titleStat=el('div','sp-stat'),descStat=el('div','sp-stat');statRow.append(titleStat,descStat);right.append(statRow);
  const diagnostics=card('Metadata diagnostics','check');right.append(diagnostics);const tabs=el('div','sp-tabs');let active='page';const panels={page:el('div'),draft:el('div'),code:el('div')},tabButtons={};for(const [key,label] of [['page','Page audit'],['draft','Draft checks'],['code','HTML output']]){const b=btn(label,()=>{active=key;renderTabs();});tabs.append(b);tabButtons[key]=b;}diagnostics.append(tabs,...Object.values(panels));const footer=el('div','sp-notice','Preview estimates only. Google may rewrite titles, choose query-dependent snippets, and truncate differently. This tool inspects rendered HTML metadata, not HTTP headers, robots.txt or actual indexing.');right.append(footer);
  const tone={success:'var(--gdi-success)',warning:'var(--gdi-warning)',error:'var(--gdi-error)',info:'var(--gdi-primary)'};
  const normalize=v=>clean(v).toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const has=(v,q)=>normalize(v).includes(normalize(q))&&!!normalize(q);
  const auditPage=()=>{const out=[];const add=(type,label,detail)=>out.push({type,label,detail});add(observed.title?'success':'error',observed.title?'Title found':'Missing or empty title',`${titleTags.length} title tag(s) in the rendered head.`);if(titleTags.length>1)add('warning','Duplicate title tags',`${titleTags.length} tags detected.`);add(observed.description?'success':'warning',observed.description?'Description found':'Missing or empty description',`${descriptions.length} description tag(s) in the rendered head.`);if(descriptions.length>1)add('warning','Duplicate descriptions',`${descriptions.length} tags detected.`);if(!canonicals.length)add('info','Canonical not declared','No canonical link in rendered head.');else if(!observed.canonical)add('warning','Invalid canonical','The first canonical is empty or not a valid HTTP(S) URL.');else add('info','Declared canonical',observed.canonical);if(canonicals.length>1)add('warning','Multiple canonicals',`${canonicals.length} tags detected.`);if(observed.canonical&&httpUrl(pageUrl)&&observed.canonical!==httpUrl(pageUrl))add('info','Canonical differs from page URL','Check that this is intentional.');const directives=[...robots,...googlebot].join(', ').toLowerCase();add(/\b(?:noindex|none)\b/.test(directives)?'error':'info',/\b(?:noindex|none)\b/.test(directives)?'Index restriction detected':'No noindex meta detected',`robots: ${robots.join(' | ')||'not declared'}; googlebot: ${googlebot.join(' | ')||'not declared'}. HTTP directives not checked.`);if(/\bnosnippet\b/.test(directives)||/max-snippet\s*:\s*0\b/.test(directives))add('warning','Snippet restriction detected','Rendered meta contains nosnippet or max-snippet:0.');else if(/max-snippet\s*:\s*-?\d+/.test(directives))add('info','Snippet length directive',directives.match(/max-snippet\s*:\s*-?\d+/g).join(', '));if(!h1s.length)add('info','No H1 detected','No nonempty H1 in the rendered document.');else if(normalize(h1s[0])!==normalize(observed.title))add('info','H1 differs from title','A different visible heading may be a valid alternative title source.');if(ogTitle&&normalize(ogTitle)!==normalize(observed.title))add('info','Open Graph title differs','Check that the difference is intentional.');return out;};
  const draft=()=>Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,clean(v.input.value)]));const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');const measure=(v,font)=>{if(!ctx)return 0;ctx.font=font;return Math.round(ctx.measureText(v).width);};
  const draftAudit=d=>{const out=[];const a=(type,label,detail)=>out.push({type,label,detail});a(d.title?'success':'error',d.title?'Title candidate present':'Title candidate missing',`${d.title.length} characters. Editorial guidance only.`);if(d.title&&measure(d.title,'20px Arial')>600)a('warning','Title above reference width','May be shortened in this preview; 600px is an editorial reference, not a Google limit.');a(d.description?'success':'warning',d.description?'Description candidate present':'Description candidate missing',`${d.description.length} characters. A search engine may select page text instead.`);if(d.description&&measure(d.description,'14px Arial')>920)a('warning','Description above reference width','May be shortened depending on available lines and device.');a(httpUrl(d.url)?'success':'error',httpUrl(d.url)?'Valid preview URL':'Invalid preview URL','Enter an absolute HTTP(S) URL.');if(d.canonical)a(httpUrl(d.canonical)?'success':'error',httpUrl(d.canonical)?'Valid canonical draft':'Invalid canonical draft','Canonical export requires an absolute HTTP(S) URL.');else a('info','Canonical omitted','No canonical tag will be generated.');if(d.query){a(has(d.title,d.query)?'success':'info','Target phrase in title',has(d.title,d.query)?'Found in draft title.':'Not found as a normalized phrase; use naturally where relevant.');a(has(d.description,d.query)?'success':'info','Target phrase in description',has(d.description,d.query)?'Found in draft description.':'Not found as a normalized phrase.');}return out;};
  const metaHtml=d=>[d.title?`<title>${escape(d.title)}</title>`:'',d.description?`<meta name="description" content="${escape(d.description)}">`:'',httpUrl(d.canonical)?`<link rel="canonical" href="${escape(httpUrl(d.canonical))}">`:''].filter(Boolean).join('\n');
  const copy=async(value)=>{try{if(!await GDI.copyToClipboard(value))throw new Error('Copy failed');GDI.showNotification('Copied to clipboard','success');}catch(_){GDI.showNotification('Could not copy to clipboard','error');}};
  const report=()=>({page:observed,draft:draft(),preview:{device:mode,theme:previewDark?'dark':'light'},pageDiagnostics:auditPage(),draftDiagnostics:draftAudit(draft()),metaHtml:metaHtml(draft()),note:'Rendered HTML only; visual preview is approximate.'});
  const exportJSON=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(report(),null,2)],{type:'application/json'}));const a=el('a');a.href=u;a.download='serp-metadata-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
  introActions.append(btn('Reset draft',()=>{for(const [k,v] of Object.entries({title:observed.title,description:observed.description,url:observed.url,canonical:observed.canonical,site:observed.site,query:''}))fields[k].input.value=v;update();}),btn('Copy meta HTML',()=>{const d=draft();if(d.canonical&&!httpUrl(d.canonical)){GDI.showNotification('Correct or remove the invalid canonical URL first','warning');return;}copy(metaHtml(d));},'sp-primary','copy'),btn('Copy audit',()=>{const r=report();copy(['SERP metadata audit',r.page.url,'','OBSERVED PAGE',...r.pageDiagnostics.map(i=>`[${i.type}] ${i.label}: ${i.detail}`),'','DRAFT',r.draft.title,r.draft.description,r.draft.url,r.draft.canonical,...r.draftDiagnostics.map(i=>`[${i.type}] ${i.label}: ${i.detail}`),'',r.note].join('\n'));},'','copy'),btn('Export JSON',exportJSON,'','download'));
  const renderChecks=(panel,items)=>{panel.replaceChildren();for(const i of items){const r=el('div','sp-check');const sym=icon(i.type==='warning'?'warn':i.type==='success'?'check':i.type);sym.style.color=tone[i.type];const body=el('div');body.append(el('b','',i.label),el('div','sp-muted',i.detail));r.append(sym,body);panel.append(r);}};
  const renderTabs=()=>{for(const k of Object.keys(panels)){panels[k].hidden=k!==active;tabButtons[k].setAttribute('aria-pressed',String(k===active));}};
  function update(){const d=draft();stage.dataset.mobile=String(mode==='mobile');stage.dataset.dark=String(previewDark);stage.dataset.full=String(full);for(const [b,v] of [[desktop,mode==='desktop'],[mobile,mode==='mobile'],[dark,previewDark],[showFull,full]])b.setAttribute('aria-pressed',String(v));showFull.lastChild.textContent=full?'Clamp text':'Show full text';
    let host='',crumb='';try{const u=new URL(httpUrl(d.url));host=u.hostname.replace(/^www\./i,'');crumb=u.pathname.split('/').filter(Boolean).slice(0,4).map(p=>{try{return decodeURIComponent(p);}catch(_){return p;}}).join(' › ');}catch(_){}fav.textContent=(d.site||host||'?').slice(0,1).toUpperCase();siteLabel.textContent=d.site||host||'Website name';display.textContent=host?(host+(crumb?' › '+crumb:'')):'Enter a valid preview URL';display.title=display.textContent;queryText.textContent=d.query||'Search query (optional)';headline.textContent=d.title||'Your page title';snippet.replaceChildren();const str=d.description||'A search engine may choose relevant page content when no description is supplied.';if(d.query&&str.toLowerCase().includes(d.query.toLowerCase())){let pos=0;const lower=str.toLowerCase(),q=d.query.toLowerCase();while(pos<str.length){const i=lower.indexOf(q,pos);if(i<0){snippet.append(document.createTextNode(str.slice(pos)));break;}snippet.append(document.createTextNode(str.slice(pos,i)),el('b','',str.slice(i,i+q.length)));pos=i+q.length;}}else snippet.textContent=str;
    for(const [key,limit,font,stat] of [['title',600,'20px Arial',titleStat],['description',920,'14px Arial',descStat]]){const v=d[key],px=measure(v,font),ratio=px/limit;const color=!v?tone.error:ratio>1?tone.warning:tone.success;fields[key].count.textContent=`${v.length} chars`;fields[key].meter.style.width=`${Math.min(100,ratio*100)}%`;fields[key].meter.style.background=color;fields[key].hint.textContent=`~${px}px unwrapped · ${!v?'Missing':ratio>1?'Above reference width':'Within reference width'}`;stat.replaceChildren(el('span','sp-muted',key==='title'?'Title width estimate':'Description width estimate'),el('strong','',`${px}px`),el('span','sp-muted',`Reference ${limit}px · not a Google limit`));stat.style.borderTopColor=color;}
    keywordNote.textContent=d.query?`Target phrase: title ${has(d.title,d.query)?'found':'not found'} · description ${has(d.description,d.query)?'found':'not found'}. This is a text match, not a ranking signal.`:'Add a target query to highlight exact phrase matches in the snippet and check draft coverage.';
    previewHint.textContent=`${mode==='desktop'?'Desktop · one title line / two snippet lines':'Mobile · two title lines / three snippet lines'} · ${full?'full text shown':'visual clamp enabled'}. Actual results vary. Search preview uses a local site initial, not a fetched favicon.`;
    renderChecks(panels.page,auditPage());renderChecks(panels.draft,draftAudit(d));panels.code.replaceChildren(el('div','sp-muted','Generated from the current draft. Preview URL and site name are not exported as canonical tags.'),el('pre','sp-code',metaHtml(d)||'No tags to generate.'));if(d.canonical&&!httpUrl(d.canonical))panels.code.append(el('div','sp-notice','Invalid canonical omitted; correct it before copying.'));renderTabs();}
  for(const f of Object.values(fields))f.input.addEventListener('input',update);
  GDI.createModal('SERP Preview & Meta Debugger Pro',root,{width:'1180px',maxWidth:'96vw',subtitle:'SEO Tools Pro · Search Appearance Studio'});update();
}
    async function toolCheckBrokenLinks(){
      const links=Array.from(document.querySelectorAll('a[href]')).filter(link=>{
        return!link.href.startsWith('javascript:')&&!link.href.startsWith('mailto:')&&!link.href.startsWith('tel:')&&link.href!=='#';
      });
      if(links.length===0){
        GDI.showNotification('No valid links found to check.','warning');
        return;
      }
      const statusDiv=GDI.createElement('div',{styles:{position:'fixed',top:'20px',right:'20px',zIndex:'100000',background:'var(--gdi-surface)',border:`1px solid ${'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.lg,
      padding:'20px',minWidth:'300px',boxShadow:DT.shadows['2xl'],fontFamily:DT.typography.fontFamily,},});
      statusDiv.innerHTML=`
    <div style="font-size: ${DT.typography.sizes.md}; font-weight: ${DT.typography.weights.bold}; margin-bottom: 12px; color: ${'var(--gdi-text-primary)'};">
      🚨 Broken Link Checker
    </div>
    <div id="bl-status" style="font-size: ${DT.typography.sizes.base}; color: ${'var(--gdi-text-secondary)'}; margin-bottom: 12px;">
      Scanning ${links.length} links...
    </div>
    <div style="background: ${'var(--gdi-surface-tertiary)'}; height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 8px;">
      <div id="bl-progress" style="height: 100%; width: 0%; background: ${window.DESIGN_TOKENS.colors.primaryGradient}; border-radius: 4px; transition: width 0.3s;"></div>
    </div>
    <div id="bl-count" style="font-size: ${DT.typography.sizes.sm}; color: ${'var(--gdi-text-muted)'};"></div>
    <button id="bl-close" style="margin-top: 12px; padding: 6px 12px; background: ${'var(--gdi-surface-tertiary)'}; border: 1px solid ${'var(--gdi-border)'}; border-radius: 6px; cursor: pointer; font-size: 12px; color: ${'var(--gdi-text-secondary)'};">Close</button>
  `;
      statusDiv.classList.add('gdi-pointer-auto');
      GDI.ShadowRoot.appendChild(statusDiv);
      const updateStatus=(checked,total,broken)=>{
        const progress=Math.round((checked/total)*100);
        GDI.$('#bl-status').textContent=`Scanning: ${checked}/${total} links...`;
        GDI.$('#bl-progress').style.width=`${progress}%`;
        GDI.$('#bl-count').innerHTML=`Issues found: <strong style="color: ${broken>0?window.DESIGN_TOKENS.colors.error:window.DESIGN_TOKENS.colors.success}">${broken}</strong>`;
      }
      ;
      GDI.$('#bl-close').addEventListener('click',()=>{
        statusDiv.style.opacity='0';statusDiv.style.transition='opacity 0.3s';setTimeout(()=>statusDiv.remove(),300);
      });
      let checked=0;
      const brokenLinks=[];
      const BATCH_SIZE=5;
      async function checkLink(link){
        try{
          const response=await fetch(link.href,{method:'HEAD'});
          if(response.ok){
            link.style.border='2px solid var(--gdi-success)';
            link.style.backgroundColor='var(--gdi-success-light)';
          }else{
            link.style.border='2px solid var(--gdi-error)';
            link.style.backgroundColor='var(--gdi-error-light)';
            brokenLinks.push({url:link.href,text:GDI.cleanText(link.textContent).substring(0,100)||'[No Anchor Text]',status:`HTTP ${response.status}`,});
          }
        }catch(e){
          link.style.border='2px solid var(--gdi-warning)';
          link.style.backgroundColor='var(--gdi-warning-light)';
          brokenLinks.push({url:link.href,text:GDI.cleanText(link.textContent).substring(0,100)||'[No Anchor Text]',status:'Network Error',});
        }finally{
          checked++;
          updateStatus(checked,links.length,brokenLinks.length);
        }
      }
      for(let i=0;i<links.length;i+=BATCH_SIZE){
        const batch=links.slice(i,i+BATCH_SIZE);
        await Promise.all(batch.map(checkLink));
      }
      updateStatus(links.length,links.length,brokenLinks.length);
      if(brokenLinks.length>0){
        const exportBtn=GDI.createElement('button',{styles:{width:'100%',marginTop:'12px',padding:'10px',background:window.DESIGN_TOKENS.colors.primary,color:'#FFFFFF',border:'none',borderRadius:'8px',
        cursor:'pointer',fontWeight:DT.typography.weights.bold,fontSize:DT.typography.sizes.sm,},text:'📥 Export Broken Links CSV',});
        exportBtn.addEventListener('click',()=>{
          let csv='URL,Anchor Text,Status\n';brokenLinks.forEach(l=>{
            csv+=`"${l.url}","${l.text.replace(/"/g,'""')}","${l.status}"\n`;
          });const blob=new Blob(['\ufeff'+csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`broken-links-${new Date().toISOString().slice(0,
          10)}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!','success');
        });
        statusDiv.appendChild(exportBtn);
      }
      GDI.showNotification(`✅ Check complete! Found ${brokenLinks.length} broken link ${brokenLinks.length!==1?'s':''}.`,brokenLinks.length>0?'warning':'success');
      if(brokenLinks.length===0){
        setTimeout(()=>{
          if(statusDiv.parentNode){
            statusDiv.style.opacity='0';statusDiv.style.transition='opacity 0.5s';setTimeout(()=>statusDiv.remove(),500);
          }
        },4000);
      }
    }
    function toolExtractBulkGoogleDomains(){
      const urlParams=new URLSearchParams(window.location.search);
      const originalQuery=urlParams.get('q');
      if(!originalQuery||!window.location.hostname.includes('google.')){
        GDI.showNotification('Please run this on a Google search results page','error');
        return;
      }
      const extractedDomains=new Set();
      const extractedUrls=new Set();
      const excludedExtensions=['.edu','.gov','.edu.ph','.gov.ph','.wordpress.com','.blogspot.com'];
      const excludedKeywords=['google.com','youtube.com','facebook.com','twitter.com','instagram.com','linkedin.com','pinterest.com','reddit.com','quora.com','medium.com','wikipedia.org',
      'amazon.com','ebay.com','yep.com','apple.com','microsoft.com','github.com','stackoverflow.com',];
      const maxPages=50;
      const baseUrl=window.location.href.split('&start=')[0].split('#')[0];
      let extractionCancelled=false;
      const statusDiv=GDI.createElement('div',{styles:{position:'fixed',top:'20px',right:'20px',zIndex:'100000',background:'var(--gdi-surface)',border:'1px solid var(--gdi-border)',borderRadius:window.DESIGN_TOKENS.radii.lg,
      padding:'20px',minWidth:'320px',boxShadow:'0 25px 50px -12px rgba(0,0,0,0.3)',fontFamily:window.DESIGN_TOKENS.typography.fontFamily,borderLeft:'4px solid var(--gdi-primary)',},});
      statusDiv.innerHTML=`
    <div style="font-weight: bold; margin-bottom: 8px; font-size: 14px; color: var(--gdi-text-primary);">
      🌐 Deep Domain & URL Extractor
    </div>
    <div id="dde-status" style="font-size: 13px; color: var(--gdi-text-secondary); margin-bottom: 12px;">
      Starting extraction...
    </div>
    <div style="background: var(--gdi-surface-tertiary); border-radius: 4px; height: 6px; overflow: hidden; margin-bottom: 8px;">
      <div id="dde-progress" style="height: 100%; width: 0%; background: var(--gdi-primary-gradient); border-radius: 4px; transition: width 0.3s;"></div>
    </div>
    <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--gdi-text-muted); margin-bottom: 12px;">
      <span>Domains: <strong id="dde-count">0</strong></span>
      <span>URLs: <strong id="dde-url-count">0</strong></span>
      <span>Pages: <strong id="dde-pages">0</strong></span>
    </div>
    <button id="dde-cancel" style="width: 100%; padding: 8px; background: var(--gdi-error); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 12px;">Cancel Extraction</button>
  `;
      statusDiv.classList.add('gdi-pointer-auto');
      GDI.ShadowRoot.appendChild(statusDiv);
      function updateStatus(message,progress,domains,urls,pages){
        const status=statusDiv.querySelector('#dde-status');
        const progressBar=statusDiv.querySelector('#dde-progress');
        const count=statusDiv.querySelector('#dde-count');
        const urlCount=statusDiv.querySelector('#dde-url-count');
        const pageCount=statusDiv.querySelector('#dde-pages');
        if(status)status.textContent=message;
        if(progressBar)progressBar.style.width=`${Math.min(progress,100)}%`;
        if(count)count.textContent=String(domains);
        if(urlCount)urlCount.textContent=String(urls);
        if(pageCount)pageCount.textContent=String(pages);
      }
      statusDiv.querySelector('#dde-cancel').addEventListener('click',()=>{
        extractionCancelled=true;statusDiv.remove();GDI.showNotification('Extraction cancelled.','warning');if(extractedUrls.size>0)showResults();
      });
      function extractDomainsFromHtml(html,pageNum){
        const tempDiv=GDI.createElement('div');
        tempDiv.innerHTML=html;
        const anchors=tempDiv.querySelectorAll('a[href]');
        let newItemsFound=0;
        anchors.forEach(anchor=>{
          const href=anchor.getAttribute('href');if(href){
            try{
              let finalUrl=null;if(href.startsWith('/url?')){
                const params=new URLSearchParams(href.substring(5));finalUrl=params.get('q')||params.get('url');
              }else if(href.startsWith('http')&&!href.includes('google.com/search')&&!href.includes('googleusercontent.com')){
                finalUrl=href;
              }
              if(finalUrl){
                const url=new URL(finalUrl);const domain=url.hostname.replace(/^www\./,'').toLowerCase();let isExcluded=false;if(excludedExtensions.some(ext=>domain.endsWith(ext)))isExcluded=true;if(excludedKeywords.some(kw=>domain.includes(kw)))isExcluded=true;if(!isExcluded&&domain&&domain.includes('.')
                ){
                  if(!extractedDomains.has(domain)){
                    extractedDomains.add(domain);
                  }
                  const cleanUrl=finalUrl.split('#')[0];if(!extractedUrls.has(cleanUrl)){
                    extractedUrls.add(cleanUrl);newItemsFound++;
                  }
                }
              }
            }catch(e){
            }
          }
        });
        return newItemsFound;
      }
      async function fetchPage(pageNum){
        if(extractionCancelled)return;
        const startNum=pageNum*10;
        const url=baseUrl+'&start='+startNum;
        updateStatus(`Fetching page ${pageNum+1}/${maxPages}...`,Math.round((pageNum/maxPages)*100),extractedDomains.size,extractedUrls.size,pageNum+1);
        try{
          const response=await fetch(url,{headers:{'User-Agent':navigator.userAgent},});
          if(!response.ok)throw new Error('HTTP '+response.status);
          const html=await response.text();
          extractDomainsFromHtml(html,pageNum);
          const hasNext=html.includes('Next</span>')||html.includes('id="pnnext"');
          const hasResults=!html.includes('did not match any documents');
          if(hasNext&&hasResults&&pageNum<maxPages-1){
            setTimeout(()=>fetchPage(pageNum+1),Math.random()*800+400);
          }else{
            updateStatus('Complete!',100,extractedDomains.size,extractedUrls.size,pageNum+1);
            setTimeout(()=>{
              statusDiv.remove();showResults();
            },500);
          }
        }catch(error){
          if(pageNum<maxPages-1){
            setTimeout(()=>fetchPage(pageNum+1),2000);
          }else{
            setTimeout(()=>{
              statusDiv.remove();showResults();
            },500);
          }
        }
      }
      function showResults(){
        if(extractedUrls.size===0){
          GDI.showNotification('No unique domains or URLs found.','error');
          return;
        }
        const sortedDomains=Array.from(extractedDomains).sort();
        const sortedUrls=Array.from(extractedUrls).sort();
        let viewMode='urls';
        const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'75vh'}});
        content.appendChild(GDI.createToolHeader('🌐 Deep Google Extraction',`Successfully extracted ${sortedUrls.length} URLs across ${sortedDomains.length} domains`,'var(--gdi-primary-gradient)'));
        const viewToggle=GDI.createElement('div',{styles:{display:'flex',gap:'8px',marginBottom:'16px'}});
        const btnUrls=GDI.createButton(`Full URLs (${sortedUrls.length})`,()=>switchView('urls'),{variant:'primary',fullWidth:false});
        const btnDomains=GDI.createButton(`Domains Only (${sortedDomains.length})`,()=>switchView('domains'),{variant:'secondary',fullWidth:false});
        viewToggle.appendChild(btnUrls);
        viewToggle.appendChild(btnDomains);
        content.appendChild(viewToggle);
        const actionRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginBottom:'16px',flexWrap:'wrap'}});
        const copyBtn=GDI.createButton('📋 Copy List',()=>{
          const listToCopy=viewMode==='urls'?sortedUrls:sortedDomains;GDI.copyToClipboard(listToCopy.join('\n')).then(()=>{
            GDI.showNotification('✅ Copied!','success');
          });
        },{variant:'secondary',fullWidth:false});
        const exportBtn=GDI.createButton('📊 Export CSV',()=>{
          const listToExport=viewMode==='urls'?sortedUrls:sortedDomains;const headerText=viewMode==='urls'?'URL':'Domain';const csv=headerText+'\n'+listToExport.map(d=>`"${d}"`).join('\n');const blob=new Blob(['\ufeff'+csv],
          {type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`google-${viewMode}-${new Date().toISOString().slice(0,10)}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!',
          'success');
        },{variant:'success',fullWidth:false});
        actionRow.appendChild(copyBtn);
        actionRow.appendChild(exportBtn);
        content.appendChild(actionRow);
        const resultList=GDI.createElement('textarea',{attrs:{readonly:true,wrap:'off'},styles:{flex:'1',width:'100%',padding:'16px',borderRadius:window.DESIGN_TOKENS.radii.md,border:'1px solid var(--gdi-border)',
        fontFamily:window.DESIGN_TOKENS.typography.fontMono,fontSize:'12px',resize:'none',outline:'none',background:'var(--gdi-surface-secondary)',color:'var(--gdi-text-primary)',whiteSpace:'pre'},
        text:sortedUrls.join('\n')});
        content.appendChild(resultList);
        function switchView(mode){
          viewMode=mode;
          btnUrls.style.background=mode==='urls'?'var(--gdi-primary-gradient)':'var(--gdi-surface-tertiary)';
          btnUrls.style.color=mode==='urls'?'#FFFFFF':'var(--gdi-text-primary)';
          btnUrls.style.border=mode==='urls'?'none':'1px solid var(--gdi-border)';
          btnDomains.style.background=mode==='domains'?'var(--gdi-primary-gradient)':'var(--gdi-surface-tertiary)';
          btnDomains.style.color=mode==='domains'?'#FFFFFF':'var(--gdi-text-primary)';
          btnDomains.style.border=mode==='domains'?'none':'1px solid var(--gdi-border)';
          resultList.value=(mode==='urls'?sortedUrls:sortedDomains).join('\n');
        }
        coreModal('Extraction Results',content,{width:'850px',maxWidth:'95vw'});
        GDI.showNotification(`✅ Extraction complete!`,'success');
      }
      extractDomainsFromHtml(document.documentElement.innerHTML,-1);
      fetchPage(0);
    }
    function toolShowMetrics(){
      const domain=window.location.hostname.replace(/^www\./,'');
      const encodedDomain=encodeURIComponent(domain);
      const metricsUrls=[{name:'Authority Score',url:`https://www.semrush.com/free-tools/website-authority-checker/?url=${encodedDomain}`},{name:'Spam Score',url:`https://websiteseochecker.com/spam-score-checker/?url=${encodedDomain}`},
      {name:'Domain Rating',url:`https://ahrefs.com/website-authority-checker/?input=${encodedDomain}`},{name:'Organic Traffic',url:`https://ahrefs.com/traffic-checker/?input=${encodedDomain}&mode=subdomains`},
      ];
      const content=GDI.createElement('div');
      content.appendChild(GDI.createToolHeader('📈 SEO Metrics',`Open third-party tools for domain: ${domain}`));
      content.appendChild(GDI.createSection('🔗 Available Tools',[GDI.createElement('div',{styles:{display:'grid',gap:'10px'},children:metricsUrls.map(metric=>{
        const card=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px',background:'var(--gdi-surface)',border:`1px solid ${'var(--gdi-border)'}`,
        borderRadius:window.DESIGN_TOKENS.radii.md,cursor:'pointer',transition:`all ${DT.transitions.fast}`,},});card.addEventListener('click',()=>window.open(metric.url,'_blank'));card.addEventListener('mouseenter',
        ()=>{
          card.style.borderColor=window.DESIGN_TOKENS.colors.primary;card.style.transform='translateX(4px)';
        });card.addEventListener('mouseleave',()=>{
          card.style.borderColor='var(--gdi-border)';card.style.transform='translateX(0)';
        });card.appendChild(GDI.createElement('span',{styles:{fontSize:DT.typography.sizes.md,fontWeight:DT.typography.weights.semibold,color:'var(--gdi-text-primary)',},text:metric.name,}));card.appendChild(GDI.createElement('span',
        {styles:{color:window.DESIGN_TOKENS.colors.primary},text:'Open →',}));return card;
      }),}),]));
      content.appendChild(GDI.createButton('🚀 Open All Tools',()=>{
        metricsUrls.forEach((metric,i)=>{
          setTimeout(()=>window.open(metric.url,'_blank'),i*150);
        });GDI.showNotification('Opening all metrics tools...','success');
      },{variant:'primary'}));
      const{close}=coreModal('SEO Metrics',content,{width:'500px'});
    }
    function toolCurrencyCopier(){
      const content=GDI.createElement('div');
      const currencies=[{symbol:'$',code:'USD',name:'US Dollar',flag:'🇺🇸'},{symbol:'€',code:'EUR',name:'Euro',flag:'🇪🇺'},{symbol:'£',code:'GBP',name:'British Pound',flag:'🇬🇧'},{symbol:'¥',
      code:'JPY',name:'Japanese Yen',flag:'🇯🇵'},{symbol:'¥',code:'CNY',name:'Chinese Yuan',flag:'🇨🇳'},{symbol:'₹',code:'INR',name:'Indian Rupee',flag:'🇮🇳'},{symbol:'₩',code:'KRW',name:'South Korean Won',
      flag:'🇰🇷'},{symbol:'₱',code:'PHP',name:'Philippine Peso',flag:'🇵🇭'},{symbol:'฿',code:'THB',name:'Thai Baht',flag:'🇹🇭'},{symbol:'A$',code:'AUD',name:'Australian Dollar',flag:'🇦🇺'},
      {symbol:'C$',code:'CAD',name:'Canadian Dollar',flag:'🇨🇦'},{symbol:'CHF',code:'CHF',name:'Swiss Franc',flag:'🇨🇭'},{symbol:'R$',code:'BRL',name:'Brazilian Real',flag:'🇧🇷'},{symbol:'₿',
      code:'BTC',name:'Bitcoin',flag:'🟠'},{symbol:'¢',code:'CENT',name:'Cent',flag:'💰'},];
      content.appendChild(GDI.createToolHeader('💰 Currency Symbol Copier','Click any currency to copy its symbol to clipboard'));
      const grid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(130px, 1fr))',gap:'10px',},children:currencies.map(curr=>{
        const card=GDI.createElement('div',{styles:{padding:'16px',background:'var(--gdi-surface)',border:`1px solid ${'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.lg,textAlign:'center',
        cursor:'pointer',transition:`all ${DT.transitions.fast}`,},});card.addEventListener('click',()=>{
          GDI.copyToClipboard(curr.symbol).then(()=>GDI.showNotification(`✅ Copied ${curr.symbol} (${curr.code})!`,'success'));
        });card.addEventListener('mouseenter',()=>{
          card.style.transform='translateY(-3px)';card.style.boxShadow=DT.shadows.md;card.style.borderColor=window.DESIGN_TOKENS.colors.primary;
        });card.addEventListener('mouseleave',()=>{
          card.style.transform='translateY(0)';card.style.boxShadow='none';card.style.borderColor='var(--gdi-border)';
        });card.appendChild(GDI.createElement('div',{styles:{fontSize:'28px',marginBottom:'8px'},text:curr.flag,}));card.appendChild(GDI.createElement('div',{styles:{fontSize:'24px',fontWeight:DT.typography.weights.extrabold,
        color:'var(--gdi-text-primary)',marginBottom:'4px',},text:curr.symbol,}));card.appendChild(GDI.createElement('div',{styles:{fontSize:DT.typography.sizes.sm,fontWeight:DT.typography.weights.bold,
        color:window.DESIGN_TOKENS.colors.primary,},text:curr.code,}));card.appendChild(GDI.createElement('div',{styles:{fontSize:DT.typography.sizes.xs,color:'var(--gdi-text-muted)',marginTop:'2px',
        },text:curr.name,}));return card;
      }),});
      content.appendChild(GDI.createSection('💱 Available Currencies',[grid]));
      const{close}=coreModal('Currency Symbol Copier',content,{width:'600px'});
    }
    function toolGenerateTitles(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      const h1=document.querySelector('h1')?.textContent.trim()||'';
      const domain=window.location.hostname.replace(/^www\./,'').split('.')[0];
      const defaultBrand=domain.charAt(0).toUpperCase()+domain.slice(1);
      const currentYear=new Date().getFullYear();
      content.appendChild(GDI.createToolHeader('📝 SEO Title Generator','Generate click-optimized Meta Titles with live length validation',window.DESIGN_TOKENS.colors.primaryGradient));
      const settingsSection=GDI.createSection('⚙️ Title Parameters',[GDI.createElement('div',{styles:{display:'flex',gap:'16px',flexWrap:'wrap'}})]);
      const{wrapper:kwWrapper,input:kwInput}=GDI.createInputField({label:'🎯 Target Keyword / Topic',id:'title-keyword',placeholder:'e.g., digital marketing, best running shoes',defaultValue:h1||'SEO Strategy',
      });
      kwWrapper.style.flex='2';
      kwWrapper.style.minWidth='200px';
      kwWrapper.style.marginBottom='0';
      const{wrapper:brandWrapper,input:brandInput}=GDI.createInputField({label:'🏷️ Brand Name (Optional)',id:'title-brand',placeholder:'e.g., TechRadar',defaultValue:defaultBrand,});
      brandWrapper.style.flex='1';
      brandWrapper.style.minWidth='150px';
      brandWrapper.style.marginBottom='0';
      settingsSection.querySelector('div').appendChild(kwWrapper);
      settingsSection.querySelector('div').appendChild(brandWrapper);
      content.appendChild(settingsSection);
      const resultsContainer=GDI.createElement('div',{styles:{flex:'1',overflowY:'auto',paddingRight:'4px',display:'flex',flexDirection:'column',gap:'12px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(resultsContainer);
      const titleTemplates=["How to {kw}: The Ultimate Guide for {year}","The Complete Guide to {kw} ({year} Edition)","Mastering {kw}: Step-by-Step Tutorial","{kw} Explained: Everything You Need to Know",
      "Top 10 Best {kw} to Try in {year}","7 Proven Strategies for {kw}","{year}'s Best {kw}: Reviews & Buying Guide","5 Mistakes to Avoid with {kw}","What is {kw}? A Comprehensive Overview",
      "Is {kw} Worth It? Pros, Cons & Verdict","Why {kw} is Changing the Industry","Affordable {kw} Services & Solutions","Expert {kw} Consulting | Book Today","Get the Best Deals on {kw}"];
      function getLengthColor(length){
        if(length>60)return'var(--gdi-error)';
        if(length>=40)return'var(--gdi-success)';
        return'var(--gdi-warning)';
      }
      function getLengthBg(length){
        if(length>60)return'var(--gdi-error-light)';
        if(length>=40)return'var(--gdi-success-light)';
        return'var(--gdi-warning-light)';
      }
      function renderTitles(){
        resultsContainer.innerHTML='';
        const kw=kwInput.value.trim()||'Keyword';
        const brand=brandInput.value.trim();
        const titleCaseKw=kw.replace(/\w\S*/g,(txt)=>txt.charAt(0).toUpperCase()+txt.substr(1).toLowerCase());
        titleTemplates.forEach((template,index)=>{
          let rawTitle=template.replace(/\{kw\}/g,titleCaseKw).replace(/\{year\}/g,currentYear);if(brand){
            rawTitle+=index%2===0?` | ${brand}`:` - ${brand}`;
          }
          const card=GDI.createElement('div',{styles:{background:'var(--gdi-surface)',border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.md,padding:'12px 16px',display:'flex',
          flexDirection:'column',gap:'8px',transition:'all 0.2s'}});const headerRow=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',alignItems:'center'}});const label=GDI.createElement('span',
          {styles:{fontSize:'12px',fontWeight:'bold',color:'var(--gdi-text-muted)',textTransform:'uppercase'},text:`Idea #${index+1}`});const counterBadge=GDI.createElement('span',{styles:{fontSize:'11px',
          fontWeight:'bold',padding:'4px 8px',borderRadius:'12px',color:getLengthColor(rawTitle.length),background:getLengthBg(rawTitle.length),transition:'all 0.2s'},text:`${rawTitle.length} / 60 chars`});headerRow.appendChild(label);headerRow.appendChild(counterBadge)
          ;card.appendChild(headerRow);const inputRow=GDI.createElement('div',{styles:{display:'flex',gap:'8px',alignItems:'center',zIndex:'10',position:'relative'}});const titleField=GDI.createElement('input',
          {attrs:{type:'text',value:rawTitle},styles:{flex:'1',padding:'10px 12px',border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.sm,fontSize:'14px',color:'var(--gdi-text-primary)',
          background:'var(--gdi-surface-secondary)',outline:'none',transition:'border-color 0.2s'}});titleField.addEventListener('focus',()=>titleField.style.borderColor='var(--gdi-primary)');titleField.addEventListener('blur',
          ()=>titleField.style.borderColor='var(--gdi-border)');titleField.addEventListener('input',()=>{
            const len=titleField.value.length;counterBadge.textContent=`${len} / 60 chars`;counterBadge.style.color=getLengthColor(len);counterBadge.style.background=getLengthBg(len);
          });const copyBtn=GDI.createButton('Copy',()=>{
            GDI.copyToClipboard(titleField.value).then(()=>GDI.showNotification('✅ Title Copied!','success'));
          },{variant:'secondary',size:'sm',fullWidth:false});inputRow.appendChild(titleField);inputRow.appendChild(copyBtn);card.appendChild(inputRow);resultsContainer.appendChild(card);
        });
      }
      const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px',flexShrink:'0',flexWrap:'wrap'}});
      btnRow.appendChild(GDI.createButton('🔄 Generate New Ideas',()=>{
        renderTitles();resultsContainer.style.opacity='0.5';setTimeout(()=>resultsContainer.style.opacity='1',150);
      },{variant:'primary'}));
      btnRow.appendChild(GDI.createButton('📊 Export to CSV',()=>{
        const inputs=resultsContainer.querySelectorAll('input[type="text"]');let csv='Generated Title,Length\n';inputs.forEach(input=>{
          csv+=`"${input.value.replace(/"/g,'""')}",${input.value.length}\n`;
        });const blob=new Blob(['\ufeff'+csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`seo-titles-${Date.now()}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!',
        'success');
      },{variant:'secondary'}));
      content.appendChild(btnRow);
      renderTitles();
      kwInput.addEventListener('input',GDI.debounce(renderTitles,400));
      brandInput.addEventListener('input',GDI.debounce(renderTitles,400));
      coreModal('SEO Title Generator',content,{width:'700px',maxWidth:'95vw'});
    }
    function toolCheckPublicationDate(){
      const PAGE_URL=location.href.split('#')[0];
      const PAGE_DOMAIN=location.hostname.replace(/^www\./i,'');
      const MAX_VISIBLE_CANDIDATES=250;
      const MAX_JSONLD_OBJECTS=1000;
      const FUTURE_TOLERANCE_MS=36*60*60*1000;
      let candidates=[];
      let analysis=null;
      let activeFilter='all';
      const clean=value=>String(value??'').replace(/\u00A0/g,' ').replace(/\s+/g,' ').trim();
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function escapeHtml(value){
        if(typeof GDI.escapeHtml==='function'){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      function safeFilename(value){
        return String(value||'publication-date-audit').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90)||'publication-date-audit';
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function csvEscape(value){
        return(`"${String(value??'').replace(/"/g,'""')}"`);
      }
      async function copyText(text,successMessage='Copied.'){
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(text);
          }else{
            await navigator.clipboard.writeText(text);
          }
          toast(successMessage,'success');
        }catch(error){
          toast('Could not copy to the clipboard.','error');
        }
      }
      function buildSelector(element){
        if(!element)return'';
        const tag=element.tagName?.toLowerCase()||'';
        if(element.id){
          try{
            return(`${tag}#${CSS.escape(element.id)}`);
          }catch(error){
            return`${tag}#${element.id}`;
          }
        }
        let classes=[];
        try{
          classes=Array.from(element.classList||[]).slice(0,3).map(name=>`.${CSS.escape(name)}`);
        }catch(error){
        }
        return(`${tag}${classes.join('')}`);
      }
      function isVisible(element){
        if(!element)return false;
        try{
          const style=getComputedStyle(element);
          if(style.display==='none'||style.visibility==='hidden'||Number(style.opacity)===0){
            return false;
          }
          const rect=element.getBoundingClientRect();
          return(rect.width>0&&rect.height>0);
        }catch(error){
          return false;
        }
      }
      function dayKey(date){
        if(!(date instanceof Date)||Number.isNaN(date.getTime())){
          return'';
        }
        return[date.getUTCFullYear(),String(date.getUTCMonth()+1).padStart(2,'0'),String(date.getUTCDate()).padStart(2,'0')].join('-');
      }
      function precisionLabel(precision){
        if(precision==='datetime'){
          return'date + time';
        }
        if(precision==='day'){
          return'day';
        }
        if(precision==='month'){
          return'month only';
        }
        if(precision==='year'){
          return'year only';
        }
        return'unknown';
      }
      function formatDate(parsed,includeTime=false){
        if(!parsed?.date||Number.isNaN(parsed.date.getTime())){
          return'Unknown';
        }
        if(parsed.precision==='month'){
          return parsed.date.toLocaleDateString(undefined,{year:'numeric',month:'long',timeZone:'UTC'});
        }
        if(parsed.precision==='year'){
          return String(parsed.date.getUTCFullYear());
        }
        const options={year:'numeric',month:'long',day:'numeric'};
        if(includeTime&&parsed.precision==='datetime'){
          options.hour='numeric';
          options.minute='2-digit';
          options.timeZoneName='short';
        }
        return parsed.date.toLocaleString(undefined,options);
      }
      function formatIso(parsed){
        if(!parsed?.date){
          return'';
        }
        if(parsed.precision==='year'){
          return String(parsed.date.getUTCFullYear());
        }
        if(parsed.precision==='month'){
          return(`${parsed.date.getUTCFullYear()}-${String(parsed.date.getUTCMonth()+1).padStart(2,'0')}`);
        }
        if(parsed.precision==='day'){
          return dayKey(parsed.date);
        }
        return parsed.date.toISOString();
      }
      function parseDateValue(value){
        const raw=clean(value);
        if(!raw){
          return{valid:false,raw,reason:'Empty date value'};
        }
        let text=raw.replace(/^(published|posted|updated|modified|last updated|last modified|date)\s*:?\s*/i,'').trim();
        if(/^\d{4}-\d{2}-\d{2}T/i.test(text)){
          const timestamp=Date.parse(text);
          if(Number.isFinite(timestamp)){
            return{valid:true,raw,normalized:new Date(timestamp).toISOString(),date:new Date(timestamp),precision:'datetime',method:'ISO datetime'};
          }
        }
        let match=text.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})(?:\b|$)/);
        if(match){
          const year=Number(match[1]);
          const month=Number(match[2]);
          const day=Number(match[3]);
          if(isValidYmd(year,month,day)){
            const date=new Date(Date.UTC(year,month-1,day,12));
            return{valid:true,raw,normalized:dayKey(date),date,precision:'day',method:'Y-M-D'};
          }
        }
        match=text.match(/^(\d{4})[-\/](\d{1,2})$/);
        if(match){
          const year=Number(match[1]);
          const month=Number(match[2]);
          if(month>=1&&month<=12){
            return{valid:true,raw,normalized:`${year}-${String(month).padStart(2,'0')}`,date:new Date(Date.UTC(year,month-1,15,12)),precision:'month',method:'year-month'};
          }
        }
        match=text.match(/^(\d{4})$/);
        if(match){
          const year=Number(match[1]);
          if(year>=1900&&year<=2200){
            return{valid:true,raw,normalized:String(year),date:new Date(Date.UTC(year,6,1,12)),precision:'year',method:'year'};
          }
        }
        match=text.match(/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/);
        if(match){
          let first=Number(match[1]);
          let second=Number(match[2]);
          let year=Number(match[3]);
          if(year<100){
            year+=year>=70?1900:2000;
          }
          if(first<=12&&second<=12){
            return{valid:false,raw,reason:'Ambiguous numeric date (day/month order unclear)'};
          }
          let month;
          let day;
          let method;
          if(first>12){
            day=first;
            month=second;
            method='D-M-Y';
          }else{
            month=first;
            day=second;
            method='M-D-Y';
          }
          if(isValidYmd(year,month,day)){
            const date=new Date(Date.UTC(year,month-1,day,12));
            return{valid:true,raw,normalized:dayKey(date),date,precision:'day',method};
          }
        }
        if(/(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\b/i.test(text)&&/\b\d{4}\b/.test(text)){
          const timestamp=Date.parse(text);
          if(Number.isFinite(timestamp)){
            const date=new Date(timestamp);
            return{valid:true,raw,normalized:dayKey(date),date,precision:'day',method:'month-name'};
          }
        }
        if(/GMT|UTC|[+-]\d{4}\b/i.test(text)){
          const timestamp=Date.parse(text);
          if(Number.isFinite(timestamp)){
            return{valid:true,raw,normalized:new Date(timestamp).toISOString(),date:new Date(timestamp),precision:'datetime',method:'RFC/timezone date'};
          }
        }
        return{valid:false,raw,reason:'Unrecognized or unsafe date format'};
      }
      function isValidYmd(year,month,day){
        if(year<1900||year>2200||month<1||month>12||day<1||day>31){
          return false;
        }
        const date=new Date(Date.UTC(year,month-1,day));
        return(date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day);
      }
      function addCandidate({kind,source,label,raw,confidence,selector='',context='',schemaType='',note=''}){
        const value=clean(raw);
        if(!value)return;
        const parsed=parseDateValue(value);
        const candidate={id:`date_ ${candidates.length+1}`,kind,source,label,raw:value,confidence:Math.max(1,Math.min(100,Number(confidence)||1)),selector,context:clean(context),schemaType:clean(schemaType),
        note:clean(note),parsed};
        if(parsed.valid&&parsed.date){
          candidate.isFuture=parsed.date.getTime()>Date.now()+FUTURE_TOLERANCE_MS;
        }else{
          candidate.isFuture=false;
        }
        candidates.push(candidate);
      }
      function candidateKindLabel(kind){
        const labels={published:'Published',modified:'Modified',generic:'Visible / Generic',hint:'Weak Hint'};
        return(labels[kind]||kind);
      }
      function confidenceLabel(score){
        if(score>=90){
          return'High';
        }
        if(score>=70){
          return'Medium';
        }
        return'Low';
      }
      function confidenceTone(score){
        if(score>=90){
          return'success';
        }
        if(score>=70){
          return'warning';
        }
        return'default';
      }
      function collectCandidates(){
        candidates=[];
        collectMetaCandidates();
        collectJsonLdCandidates();
        collectMicrodataCandidates();
        collectVisibleCandidates();
        collectUrlHints();
        collectDocumentLastModifiedHint();
        dedupeCandidates();
        analysis=analyzeCandidates(candidates);
      }
      function collectMetaCandidates(){
        const metaRules=[{selector:'meta[property="article:published_time"]',kind:'published',label:'article:published_time',confidence:100},{selector:'meta[property="article:modified_time"]',
        kind:'modified',label:'article:modified_time',confidence:100},{selector:'meta[property="og:updated_time"]',kind:'modified',label:'og:updated_time',confidence:88},{selector:'meta[name="datePublished"]',
        kind:'published',label:'meta datePublished',confidence:92},{selector:'meta[name="dateModified"]',kind:'modified',label:'meta dateModified',confidence:92},{selector:'meta[name="pubdate"]',
        kind:'published',label:'meta pubdate',confidence:82},{selector:'meta[name="publish_date"]',kind:'published',label:'meta publish_date',confidence:82},{selector:'meta[name="publication_date"]',
        kind:'published',label:'meta publication_date',confidence:82},{selector:'meta[name="date"]',kind:'generic',label:'meta date',confidence:65},{selector:'meta[itemprop="datePublished"]',
        kind:'published',label:'meta itemprop=datePublished',confidence:95},{selector:'meta[itemprop="dateModified"]',kind:'modified',label:'meta itemprop=dateModified',confidence:95}];
        metaRules.forEach(rule=>{
          document.querySelectorAll(rule.selector).forEach(meta=>{
            addCandidate({kind:rule.kind,source:'meta',label:rule.label,raw:meta.getAttribute('content'),confidence:rule.confidence,selector:rule.selector});
          });
        });
      }
      function collectJsonLdCandidates(){
        const objects=[];
        document.querySelectorAll('script[type="application/ld+json"]').forEach((script,scriptIndex)=>{
          try{
            walkJsonLd(JSON.parse(script.textContent||''),objects,{scriptIndex});
          }catch(error){
            addCandidate({kind:'generic',source:'json-ld-error',label:`JSON-LD block ${scriptIndex+1}`,raw:'',confidence:1,note:'JSON-LD could not be parsed'});
          }
        });
        objects.slice(0,MAX_JSONLD_OBJECTS).forEach(record=>{
          const object=record.object;if(!object||typeof object!=='object'){
            return;
          }
          const schemaType=normalizeSchemaType(object['@type']);const baseConfidence=schemaDateConfidence(schemaType);if(object.datePublished){
            addCandidate({kind:'published',source:'JSON-LD',label:'datePublished',raw:object.datePublished,confidence:baseConfidence,schemaType,context:object.headline||object.name||'',note:`JSON-LD block ${record.scriptIndex+1}`});
          }
          if(object.dateModified){
            addCandidate({kind:'modified',source:'JSON-LD',label:'dateModified',raw:object.dateModified,confidence:baseConfidence,schemaType,context:object.headline||object.name||'',note:`JSON-LD block ${record.scriptIndex+1}`});
          }
          if(object.dateCreated){
            addCandidate({kind:'generic',source:'JSON-LD',label:'dateCreated',raw:object.dateCreated,confidence:Math.max(55,baseConfidence-25),schemaType,context:object.headline||object.name||'',
            note:'Creation date is not necessarily publication date'});
          }
        });
      }
      function walkJsonLd(value,output,state){
        if(!value||output.length>=MAX_JSONLD_OBJECTS){
          return;
        }
        if(Array.isArray(value)){
          value.forEach(item=>walkJsonLd(item,output,state));
          return;
        }
        if(typeof value!=='object'){
          return;
        }
        output.push({object:value,scriptIndex:state.scriptIndex});
        Object.values(value).forEach(child=>{
          if(child&&typeof child==='object'){
            walkJsonLd(child,output,state);
          }
        });
      }
      function normalizeSchemaType(value){
        if(Array.isArray(value)){
          return value.map(item=>clean(item)).filter(Boolean).join(', ');
        }
        return clean(value);
      }
      function schemaDateConfidence(schemaType){
        const text=String(schemaType||'').toLowerCase();
        if(/newsarticle|blogposting|article|techarticle|report|scholarlyarticle/.test(text)){
          return 98;
        }
        if(/webpage|creativework|videoobject|recipe/.test(text)){
          return 88;
        }
        return 78;
      }
      function collectMicrodataCandidates(){
        const rules=[{selector:'[itemprop="datePublished"]',kind:'published',label:'itemprop=datePublished',confidence:92},{selector:'[itemprop="dateModified"]',kind:'modified',label:'itemprop=dateModified',
        confidence:92}];
        rules.forEach(rule=>{
          document.querySelectorAll(rule.selector).forEach(element=>{
            const raw=element.getAttribute('datetime')||element.getAttribute('content')||clean(element.textContent);addCandidate({kind:rule.kind,source:'microdata',label:rule.label,raw,confidence:rule.confidence,
            selector:buildSelector(element),context:clean(element.textContent)});
          });
        });
      }
      function collectVisibleCandidates(){
        const selector=['time','[class*="date"]','[class*="Date"]','[class*="published"]','[class*="Published"]','[class*="updated"]','[class*="Updated"]','[class*="modified"]','[class*="Modified"]',
        '[class*="posted"]','[class*="Posted"]','[id*="date"]','[id*="published"]','[id*="updated"]','.post-date','.entry-date','.article-date','.byline time','.meta time'].join(',');
        const seenElements=new Set();
        const elements=Array.from(document.querySelectorAll(selector)).filter(element=>{
          if(seenElements.has(element)){
            return false;
          }
          seenElements.add(element);return true;
        }).slice(0,MAX_VISIBLE_CANDIDATES);
        elements.forEach(element=>{
          if(!isVisible(element)){
            return;
          }
          const text=clean(element.textContent);const datetime=clean(element.getAttribute('datetime'));const content=clean(element.getAttribute('content'));const raw=datetime||content||extractDateLikeText(text);if(!raw)return;const signature=[element.className,
          element.id,element.getAttribute('itemprop'),text].map(clean).join(' ').toLowerCase();const role=classifyVisibleDateRole(signature);const inArticle=Boolean(element.closest('article, main, [role="main"]'));const explicitTime=element.tagName.toLowerCase()
          ==='time';let confidence=role.kind==='generic'?58:78;if(inArticle){
            confidence+=5;
          }
          if(explicitTime&&datetime){
            confidence+=6;
          }
          if(element.matches('[itemprop="datePublished"], [itemprop="dateModified"]')){
            confidence+=8;
          }
          confidence=Math.min(90,confidence);addCandidate({kind:role.kind,source:'visible',label:role.label,raw,confidence,selector:buildSelector(element),context:text.slice(0,180),note:explicitTime?'<time> element':'visible page text'});
        });
      }
      function classifyVisibleDateRole(signature){
        if(/\b(updated|modified|last updated|last modified|revised)\b/i.test(signature)){
          return{kind:'modified',label:'visible updated date'};
        }
        if(/\b(published|posted|publish date|publication date|originally published)\b/i.test(signature)){
          return{kind:'published',label:'visible publication date'};
        }
        return{kind:'generic',label:'visible date'};
      }
      function extractDateLikeText(text){
        const value=clean(text);
        if(!value)return'';
        const patterns=[/\b\d{4}-\d{1,2}-\d{1,2}(?:T[^\s,;]+)?\b/i,/\b\d{4}\/\d{1,2}\/\d{1,2}\b/,/\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{1,2}(?:st|nd|rd|th)?[,]?\s+\d{4}\b/i,
        /\b\d{1,2}(?:st|nd|rd|th)?\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}\b/i,
        /\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/];
        for(const pattern of patterns){
          const match=value.match(pattern);
          if(match){
            return match[0].replace(/(\d)(st|nd|rd|th)\b/gi,'$1');
          }
        }
        return'';
      }
      function collectUrlHints(){
        const pathname=location.pathname;
        let match=pathname.match(/\/(\d{4})\/(\d{1,2})\/(\d{1,2})(?:\/|$)/);
        if(match){
          addCandidate({kind:'hint',source:'URL',label:'URL date path',raw:`${match[1]}-${String(match[2]).padStart(2,'0')}-${String(match[3]).padStart(2,'0')}`,confidence:42,note:'URL dates are weak publication hints'});
          return;
        }
        match=pathname.match(/\/(\d{4})\/(\d{1,2})(?:\/|$)/);
        if(match){
          addCandidate({kind:'hint',source:'URL',label:'URL month path',raw:`${match[1]}-${String(match[2]).padStart(2,'0')}`,confidence:32,note:'Month precision only; no day was invented'});
        }
      }
      function collectDocumentLastModifiedHint(){
        const value=clean(document.lastModified);
        if(!value)return;
        const parsed=parseDateValue(value);
        if(parsed.valid){
          addCandidate({kind:'hint',source:'document',label:'document.lastModified',raw:value,confidence:28,note:'Weak browser/server hint; not treated as publication truth'});
        }
      }
      function dedupeCandidates(){
        const map=new Map();
        candidates.forEach(candidate=>{
          const parsedKey=candidate.parsed?.valid?(candidate.parsed.precision==='datetime'?candidate.parsed.date.toISOString():formatIso(candidate.parsed)):normalizeKey(candidate.raw);const key=[candidate.kind,
          candidate.source,candidate.label,parsedKey,candidate.selector].join('|');const existing=map.get(key);if(!existing||candidate.confidence>existing.confidence){
            map.set(key,candidate);
          }
        });
        candidates=Array.from(map.values());
      }
      function analyzeCandidates(all){
        const valid=all.filter(candidate=>candidate.parsed?.valid);
        const invalid=all.filter(candidate=>!candidate.parsed?.valid);
        const published=valid.filter(candidate=>candidate.kind==='published');
        const modified=valid.filter(candidate=>candidate.kind==='modified');
        const generic=valid.filter(candidate=>candidate.kind==='generic');
        const hints=valid.filter(candidate=>candidate.kind==='hint');
        const bestPublished=chooseBestCandidate(published);
        const bestModified=chooseBestCandidate(modified);
        const bestGeneric=chooseBestCandidate(generic);
        const publishedConflicts=findConflicts(published);
        const modifiedConflicts=findConflicts(modified);
        const findings=[];
        if(!bestPublished&&bestGeneric){
          findings.push({level:'info',title:'No explicit publication field',message:'A visible/generic date exists, but it is not promoted to a confirmed publication date.'});
        }
        if(!bestPublished&&hints.length){
          findings.push({level:'info',title:'Only weak publication hints available',message:'URL/document hints are shown separately and do not become a confirmed publication date.'});
        }
        if(publishedConflicts.length){
          findings.push({level:'warning',title:'Publication-date conflict',message:`${publishedConflicts.length+1} materially different strong publication dates were detected.`});
        }
        if(modifiedConflicts.length){
          findings.push({level:'warning',title:'Modification-date conflict',message:`${modifiedConflicts.length+1} materially different strong modification dates were detected.`});
        }
        const futureCandidates=valid.filter(candidate=>candidate.isFuture);
        if(futureCandidates.length){
          findings.push({level:'warning',title:'Future date detected',message:`${futureCandidates.length} parsed date ${futureCandidates.length===1?'':'s'} are more than 36 hours in the future and are excluded from freshness calculations.`});
        }
        if(bestPublished&&bestModified&&bestModified.parsed.date<bestPublished.parsed.date){
          findings.push({level:'warning',title:'Modified date precedes publication',message:'The strongest dateModified signal is earlier than the strongest datePublished signal.'});
        }
        const activityCandidate=chooseActivityCandidate(bestPublished,bestModified);
        const age=activityCandidate?calculateAge(activityCandidate.parsed.date):null;
        const freshness=freshnessBand(age);
        if(invalid.length){
          findings.push({level:'info',title:'Unparsed date values',message:`${invalid.length} date-looking value ${invalid.length===1?'':'s'} could not be parsed safely and were excluded from calculations.`});
        }
        return{valid,invalid,published,modified,generic,hints,bestPublished,bestModified,bestGeneric,publishedConflicts,modifiedConflicts,futureCandidates,activityCandidate,age,freshness,findings};
      }
      function chooseBestCandidate(list){
        const usable=list.filter(candidate=>candidate.parsed?.valid&&!candidate.isFuture);
        if(!usable.length){
          return null;
        }
        const scored=usable.map(candidate=>{
          const agreements=usable.filter(other=>candidate!==other&&datesAgree(candidate,other)).length;const precisionBonus=candidate.parsed.precision==='datetime'?4:candidate.parsed.precision==='day'?3:candidate.parsed.precision==='month'?0:-3;return{candidate,
          score:candidate.confidence+agreements*5+precisionBonus,agreements};
        });
        scored.sort((a,b)=>b.score-a.score||b.candidate.confidence-a.candidate.confidence);
        const winner=scored[0];
        return{...winner.candidate,agreementCount:winner.agreements,consensusScore:winner.score,certainty:winner.candidate.confidence>=90?'High':winner.candidate.confidence>=70?'Medium':'Low'};
      }
      function datesAgree(a,b){
        if(!a.parsed?.valid||!b.parsed?.valid){
          return false;
        }
        const difference=Math.abs(a.parsed.date-b.parsed.date);
        if(a.parsed.precision==='year'||b.parsed.precision==='year'){
          return(a.parsed.date.getUTCFullYear()===b.parsed.date.getUTCFullYear());
        }
        if(a.parsed.precision==='month'||b.parsed.precision==='month'){
          return(a.parsed.date.getUTCFullYear()===b.parsed.date.getUTCFullYear()&&a.parsed.date.getUTCMonth()===b.parsed.date.getUTCMonth());
        }
        return(difference<=36*60*60*1000);
      }
      function findConflicts(list){
        const strong=list.filter(candidate=>candidate.parsed?.valid&&!candidate.isFuture&&candidate.confidence>=75);
        if(strong.length<2){
          return[];
        }
        const groups=[];
        strong.forEach(candidate=>{
          const group=groups.find(existing=>datesAgree(candidate,existing[0]));if(group){
            group.push(candidate);
          }else{
            groups.push([candidate]);
          }
        });
        if(groups.length<=1){
          return[];
        }
        return groups.slice(1).flat();
      }
      function chooseActivityCandidate(published,modified){
        const choices=[published,modified].filter(Boolean).filter(candidate=>!candidate.isFuture);
        if(!choices.length){
          return null;
        }
        return choices.sort((a,b)=>b.parsed.date-a.parsed.date)[0];
      }
      function calculateAge(date){
        if(!(date instanceof Date)||Number.isNaN(date.getTime())){
          return null;
        }
        const diff=Date.now()-date.getTime();
        if(diff<0){
          return{days:0,future:true};
        }
        const days=Math.floor(diff/(1000*60*60*24));
        return{days,future:false};
      }
      function freshnessBand(age){
        if(!age){
          return{label:'Unknown',tone:'default',note:'No reliable publication or modification date was selected.'};
        }
        const days=age.days;
        if(days<7){
          return{label:'Activity within 7 days',tone:'success',note:`${days} day ${days===1?'':'s'} since the strongest latest activity signal.`};
        }
        if(days<30){
          return{label:'Activity within 30 days',tone:'success',note:`${days} days since the strongest latest activity signal.`};
        }
        if(days<90){
          return{label:'Activity within 90 days',tone:'warning',note:`${days} days since the strongest latest activity signal.`};
        }
        if(days<365){
          return{label:'Activity 3–12 months ago',tone:'warning',note:`${days} days since the strongest latest activity signal.`};
        }
        return{label:'Activity over 1 year ago',tone:'error',note:`${days} days since the strongest latest activity signal. This is an age indicator, not a quality judgment.`};
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'87vh',minHeight:'650px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('📅 Publication Date Inspector Pro','Compare publication, modification, visible and weak date signals without mixing them into one misleading timestamp.',
      'var(--gdi-primary-gradient)'));
      const toolbar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',padding:'0 12px 8px',flexShrink:'0'}});
      const filterWrap=GDI.createElement('div',{styles:{display:'flex',gap:'5px',flexWrap:'wrap'}});
      const filterButtons={};
      [['all','All Sources'],['published','Published'],['modified','Modified'],['generic','Visible / Generic'],['hint','Weak Hints'],['invalid','Unparsed']].forEach(([id,label])=>{
        const button=document.createElement('button');button.type='button';button.textContent=label;button.style.cssText=['padding:6px 8px','border:1px solid var(--gdi-border)','border-radius:7px',
        'background:var(--gdi-surface-secondary)','color:var(--gdi-text-secondary)','font:800 8px system-ui,sans-serif','cursor:pointer'].join(';');button.addEventListener('click',()=>{
          activeFilter=id;render();
        });filterButtons[id]=button;filterWrap.appendChild(button);
      });
      const actionWrap=GDI.createElement('div',{styles:{display:'flex',gap:'5px',flexWrap:'wrap'}});
      const rescanBtn=GDI.createButton('↻ Rescan',()=>{
        collectCandidates();render();toast('Publication-date signals rescanned.','success');
      },{variant:'secondary',size:'sm',fullWidth:false});
      const copyReportBtn=GDI.createButton('📋 Copy Report',copyReport,{variant:'primary',size:'sm',fullWidth:false});
      const csvBtn=GDI.createButton('⬇ CSV',exportCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const jsonBtn=GDI.createButton('⬇ JSON',exportJson,{variant:'secondary',size:'sm',fullWidth:false});
      const waybackBtn=GDI.createButton('🕰 Wayback',()=>{
        window.open(`https://web.archive.org/web/*/${encodeURI(PAGE_URL)}`,'_blank','noopener,noreferrer');
      },{variant:'secondary',size:'sm',fullWidth:false});
      actionWrap.append(rescanBtn,copyReportBtn,csvBtn,jsonBtn,waybackBtn);
      toolbar.append(filterWrap,actionWrap);
      content.appendChild(toolbar);
      const scroll=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'9px',flex:'1',minHeight:'0',overflowY:'auto',padding:'0 12px 12px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(scroll);
      const summaryGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(165px,1fr))',gap:'7px'}});
      scroll.appendChild(summaryGrid);
      const findingsWrap=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'6px'}});
      scroll.appendChild(findingsWrap);
      const sourceHeader=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',marginTop:'2px'}});
      sourceHeader.append(GDI.createElement('strong',{styles:{color:'var(--gdi-text-primary)',fontSize:'10px'},text:'📋 Detected Date Signals'}),GDI.createElement('span',{styles:{color:'var(--gdi-text-muted)',
      fontSize:'7px'},text:'High-confidence structured/meta sources are weighted above visible and URL hints.'}));
      scroll.appendChild(sourceHeader);
      const sourcesContainer=GDI.createElement('div',{styles:{overflowX:'auto',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'},attrs:{className:'gdi-scrollbar'}});
      scroll.appendChild(sourcesContainer);
      const methodology=GDI.createElement('details',{styles:{padding:'8px 9px',border:'1px solid var(--gdi-border)',borderRadius:'9px',background:'var(--gdi-surface)'}});
      const methodologySummary=document.createElement('summary');
      methodologySummary.textContent='ℹ️ How this inspector chooses dates';
      methodologySummary.style.cssText='cursor:pointer;font:900 8px system-ui,sans-serif;color:var(--gdi-text-primary);';
      methodology.appendChild(methodologySummary);
      methodology.appendChild(GDI.createElement('div',{styles:{marginTop:'7px',color:'var(--gdi-text-secondary)',fontSize:'8px',lineHeight:'1.55'},html:'<strong>Publication:</strong> explicit publication metadata/structured data only. '+'<strong>Modified:</strong> explicit update/modified signals only. '+'<strong>Visible / generic:</strong> shown separately when the role is unclear. '+'<strong>Weak hints:</strong> URL dates and document.lastModified never override stronger metadata. '+'Agreement between independent strong sources improves confidence. Future dates and unsafe ambiguous numeric dates are excluded from freshness calculations. '+'Freshness is an age indicator, not a statement that the content is good, bad, or requires updating.'})
      );
      scroll.appendChild(methodology);
      function render(){
        if(!analysis){
          return;
        }
        Object.entries(filterButtons).forEach(([id,button])=>{
          const active=id===activeFilter;button.style.background=active?'var(--gdi-primary-light)':'var(--gdi-surface-secondary)';button.style.borderColor=active?'var(--gdi-primary)':'var(--gdi-border)';button.style.color=active?'var(--gdi-primary)':'var(--gdi-text-secondary)';
        });
        renderSummary();
        renderFindings();
        renderSourceTable();
      }
      function renderSummary(){
        summaryGrid.innerHTML='';
        const published=analysis.bestPublished;
        const modified=analysis.bestModified;
        const activity=analysis.activityCandidate;
        summaryGrid.append(summaryCard('Published',published?formatDate(published.parsed):'Not confirmed',published?`${published.source} · ${published.certainty} confidence`:'No explicit publication source selected',
        published?confidenceTone(published.confidence):'default'),summaryCard('Modified',modified?formatDate(modified.parsed):'Not confirmed',modified?`${modified.source} · ${modified.certainty} confidence`:'No explicit modification source selected',
        modified?confidenceTone(modified.confidence):'default'),summaryCard('Latest Reliable Activity',activity?formatDate(activity.parsed):'Unknown',activity?(activity.kind==='modified'?'Uses modification date':'Uses publication date'):'Weak/generic dates are not promoted automatically',
        activity?'success':'default'),summaryCard('Age Band',analysis.freshness.label,analysis.freshness.note,analysis.freshness.tone),summaryCard('Parsed Sources',analysis.valid.length,`${analysis.invalid.length} unparsed`,
        analysis.invalid.length?'warning':'default'),summaryCard('Conflicts',analysis.publishedConflicts.length+analysis.modifiedConflicts.length,'strong-source disagreements',(analysis.publishedConflicts.length||analysis.modifiedConflicts.length)?'warning':'success')
        );
      }
      function summaryCard(label,value,note,tone='default'){
        const palette={default:['var(--gdi-surface)','var(--gdi-text-primary)'],success:['var(--gdi-success-light)','var(--gdi-success)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const colors=palette[tone]||palette.default;
        const card=GDI.createElement('div',{styles:{padding:'9px',border:'1px solid var(--gdi-border)',borderRadius:'9px',background:colors[0],minWidth:'0'}});
        card.append(GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',fontWeight:'900',textTransform:'uppercase'},text:label}),GDI.createElement('div',{styles:{marginTop:'3px',
        color:colors[1],fontSize:'13px',fontWeight:'900',lineHeight:'1.25',overflowWrap:'anywhere'},text:String(value)}),GDI.createElement('div',{styles:{marginTop:'3px',color:'var(--gdi-text-secondary)',
        fontSize:'7px',lineHeight:'1.35'},text:note||''}));
        return card;
      }
      function renderFindings(){
        findingsWrap.innerHTML='';
        if(!analysis.findings.length){
          findingsWrap.appendChild(findingCard({level:'success',title:'Date signals look internally consistent',message:'No major publication/modification conflicts were detected among the parsed signals.'}));
          return;
        }
        analysis.findings.forEach(finding=>{
          findingsWrap.appendChild(findingCard(finding));
        });
      }
      function findingCard(finding){
        const palette={success:['var(--gdi-success-light)','var(--gdi-success)','✓'],warning:['var(--gdi-warning-light)','var(--gdi-warning)','⚠'],error:['var(--gdi-error-light)','var(--gdi-error)',
        '✕'],info:['var(--gdi-primary-light)','var(--gdi-primary)','ℹ']};
        const colors=palette[finding.level]||palette.info;
        const card=GDI.createElement('div',{styles:{padding:'8px 9px',borderRadius:'8px',background:colors[0],color:colors[1],fontSize:'8px',lineHeight:'1.45'}});
        card.append(GDI.createElement('strong',{text:`${colors[2]} ${finding.title}`}),document.createTextNode(` — ${finding.message}`));
        return card;
      }
      function filteredCandidates(){
        if(activeFilter==='all'){
          return candidates;
        }
        if(activeFilter==='invalid'){
          return candidates.filter(candidate=>!candidate.parsed?.valid);
        }
        return candidates.filter(candidate=>candidate.kind===activeFilter);
      }
      function renderSourceTable(){
        sourcesContainer.innerHTML='';
        const rows=filteredCandidates().slice().sort((a,b)=>{
          if(a.parsed.valid!==b.parsed.valid){
            return a.parsed.valid?-1:1;
          }
          return(b.confidence-a.confidence);
        });
        if(!rows.length){
          sourcesContainer.appendChild(GDI.createElement('div',{styles:{padding:'36px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'9px'},text:'No date signals in this category.'}));
          return;
        }
        const table=document.createElement('table');
        table.style.cssText=['width:100%','min-width:1080px','border-collapse:collapse','font:8px/1.4 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const header=document.createElement('tr');
        ['Type','Source','Field / Label','Raw Value','Parsed','Precision','Confidence','Context / Notes'].forEach(label=>{
          const th=document.createElement('th');th.textContent=label;th.style.cssText=['position:sticky','top:0','z-index:2','padding:7px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','font-size:7px','text-transform:uppercase','white-space:nowrap'].join(';');header.appendChild(th);
        });
        thead.appendChild(header);
        const tbody=document.createElement('tbody');
        rows.forEach(candidate=>{
          const tr=document.createElement('tr');tr.style.borderBottom='1px solid var(--gdi-border)';if(candidate.isFuture){
            tr.style.background='var(--gdi-warning-light)';
          }
          const values=[candidateKindLabel(candidate.kind),candidate.source,candidate.label,candidate.raw,candidate.parsed.valid?formatDate(candidate.parsed,true):(`Unparsed: ${candidate.parsed.reason||'invalid'}`),
          candidate.parsed.valid?precisionLabel(candidate.parsed.precision):'—',`${candidate.confidence}/100 · ${confidenceLabel(candidate.confidence)}`,[candidate.schemaType?`Schema: ${candidate.schemaType}`:'',
          candidate.selector?`Selector: ${candidate.selector}`:'',candidate.context,candidate.note,candidate.isFuture?'Future date':''].filter(Boolean).join(' · ')];values.forEach(value=>{
            const td=document.createElement('td');td.textContent=String(value??'');td.title=String(value??'');td.style.cssText=['max-width:320px','padding:7px','vertical-align:top','color:var(--gdi-text-secondary)',
            'overflow-wrap:anywhere'].join(';');tr.appendChild(td);
          });tbody.appendChild(tr);
        });
        table.append(thead,tbody);
        sourcesContainer.appendChild(table);
      }
      function buildReportObject(){
        return{generatedAt:new Date().toISOString(),page:{url:PAGE_URL,domain:PAGE_DOMAIN,title:document.title||''},summary:{publication:analysis.bestPublished?serializeCandidate(analysis.bestPublished):null,
        modification:analysis.bestModified?serializeCandidate(analysis.bestModified):null,genericFallback:analysis.bestGeneric?serializeCandidate(analysis.bestGeneric):null,latestReliableActivity:analysis.activityCandidate?serializeCandidate(analysis.activityCandidate)
        :null,ageDays:analysis.age?.days??null,ageBand:analysis.freshness.label,parsedSignals:analysis.valid.length,unparsedSignals:analysis.invalid.length,publicationConflicts:analysis.publishedConflicts.length,
        modificationConflicts:analysis.modifiedConflicts.length,futureSignals:analysis.futureCandidates.length},findings:analysis.findings,candidates:candidates.map(serializeCandidate),methodology:{explicitPublicationOnly:true,
        explicitModificationOnly:true,genericDatesPromotedToPublication:false,urlHintsPromotedToPublication:false,documentLastModifiedPromoted:false,ambiguousNumericDatesRejected:true,futureToleranceHours:36,
        note:'Freshness is time since the strongest selected publication/modification activity signal, not a content-quality or ranking judgment.'}};
      }
      function serializeCandidate(candidate){
        return{kind:candidate.kind,source:candidate.source,label:candidate.label,raw:candidate.raw,confidence:candidate.confidence,selector:candidate.selector||'',context:candidate.context||'',
        schemaType:candidate.schemaType||'',note:candidate.note||'',isFuture:Boolean(candidate.isFuture),parsed:candidate.parsed?.valid?{valid:true,iso:formatIso(candidate.parsed),precision:candidate.parsed.precision,
        method:candidate.parsed.method,display:formatDate(candidate.parsed,true)}:{valid:false,reason:candidate.parsed?.reason||'Invalid'},certainty:candidate.certainty||null,agreementCount:candidate.agreementCount??null};
      }
      function buildTextReport(){
        const published=analysis.bestPublished;
        const modified=analysis.bestModified;
        const activity=analysis.activityCandidate;
        const lines=['Publication Date Audit',`Page: ${PAGE_URL}`,`Title: ${document.title||''}`,'',`Published: ${published?formatDate(published.parsed,true):'Not confirmed'}`,`Published source: ${published?`${published.source} / ${published.label} / ${published.confidence}%`:'—'}`,
        `Modified: ${modified?formatDate(modified.parsed,true):'Not confirmed'}`,`Modified source: ${modified?`${modified.source} / ${modified.label} / ${modified.confidence}%`:'—'}`,`Latest reliable activity: ${activity?formatDate(activity.parsed,
        true):'Unknown'}`,`Age band: ${analysis.freshness.label}`,`Age days: ${analysis.age?.days??'Unknown'}`,'',`Parsed signals: ${analysis.valid.length}`,`Unparsed signals: ${analysis.invalid.length}`,
        `Publication conflicts: ${analysis.publishedConflicts.length}`,`Modification conflicts: ${analysis.modifiedConflicts.length}`,`Future signals: ${analysis.futureCandidates.length}`,''];
        if(analysis.findings.length){
          lines.push('Findings:');
          analysis.findings.forEach(finding=>{
            lines.push(`- [${finding.level.toUpperCase()}] ${finding.title}: ${finding.message}`);
          });
          lines.push('');
        }
        lines.push('Date Signals:');
        candidates.forEach(candidate=>{
          lines.push(`- ${candidateKindLabel(candidate.kind)} | ${candidate.source} | ${candidate.label} | ${candidate.raw} | ${candidate.parsed.valid?formatIso(candidate.parsed):`UNPARSED: ${candidate.parsed.reason}`} | confidence ${candidate.confidence}%`)
          ;
        });
        lines.push('','Note: Freshness is an age indicator only. Weak URL/document hints are not promoted over explicit metadata.');
        return lines.join('\n');
      }
      async function copyReport(){
        await copyText(buildTextReport(),'Publication-date audit copied.');
      }
      function exportCsv(){
        const headers=['Kind','Source','Label','Raw Value','Parsed ISO','Precision','Parse Method','Confidence','Future','Schema Type','Selector','Context','Note'];
        const rows=candidates.map(candidate=>[candidate.kind,candidate.source,candidate.label,candidate.raw,candidate.parsed.valid?formatIso(candidate.parsed):'',candidate.parsed.valid?candidate.parsed.precision:'',
        candidate.parsed.valid?candidate.parsed.method:candidate.parsed.reason,candidate.confidence,candidate.isFuture?'Yes':'No',candidate.schemaType,candidate.selector,candidate.context,candidate.note]);
        const csv=[headers,...rows].map(row=>row.map(csvEscape).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(PAGE_DOMAIN)}-publication-date-audit.csv`);
        toast('Publication-date CSV exported.','success');
      }
      function exportJson(){
        downloadBlob(new Blob([JSON.stringify(buildReportObject(),null,2)],{type:'application/json;charset=utf-8'}),`${safeFilename(PAGE_DOMAIN)}-publication-date-audit.json`);
        toast('Publication-date JSON audit exported.','success');
      }
      collectCandidates();
      GDI.createModal('Publication Date Inspector Pro',content,{width:'1180px',maxWidth:'96vw'});
      render();
    }
    function toolTestMobileUsability(){
      const viewport=document.querySelector('meta[name="viewport"]')?.content||'';const font=parseFloat(getComputedStyle(document.body).fontSize)||0;
      const targets=[...document.querySelectorAll('a[href],button,[role="button"],input:not([type="hidden"]),select,textarea')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none';});
      const small=targets.filter(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44;});const imgs=[...document.querySelectorAll('img')],missing=imgs.filter(i=>!i.hasAttribute('width')||!i.hasAttribute('height'));const overflow=document.documentElement.scrollWidth>window.innerWidth+1;
      const root=coreEl('div',null,'gdi-core-studio');root.append(coreNote(`Local heuristic check at the current ${window.innerWidth}px viewport. This is not a Google mobile usability verdict; resize your browser and rerun for mobile-width findings.`),coreStats([['Viewport width',window.innerWidth+'px','blue'],['Body font',font+'px','purple'],['Small targets',small.length,'amber'],['Images missing size',missing.length,'green']]),coreCard('Review checklist',...[[viewport?'Viewport declaration present':'Viewport declaration missing',!viewport],[viewport.includes('width=device-width')?'Device-width directive detected':'Device-width directive not detected',!viewport.includes('width=device-width')],[font>=16?'Body font at least 16px':'Body font below 16px; review readability',font<16],[overflow?'Horizontal overflow detected':'No horizontal overflow detected',overflow],[`${small.length} of ${targets.length} rendered interactive elements below 44 × 44px (heuristic; inline links may be exceptions).`,small.length>0],[`${missing.length} of ${imgs.length} images lack explicit width or height attributes. CSS may still reserve space.`,missing.length>0]].map(([t,r])=>coreEl('div',t,'cs-finding',{'data-review':r}))),coreRow(coreButton('Copy findings',()=>coreCopy([`Viewport: ${viewport||'Missing'}`,`Current width: ${window.innerWidth}`,`Body font: ${font}px`,`Small targets: ${small.length}/${targets.length}`,`Images missing width/height: ${missing.length}/${imgs.length}`,`Horizontal overflow: ${overflow}`].join('\n'))),coreButton('Open multi-device tester',()=>toolMultiDeviceTester(),true)));coreModal('Mobile Usability Inspector',root,{width:'800px'});
    }
    function toolGenerateAIMeta(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      const pageTitle=document.title||'';
      const h1=document.querySelector('h1')?.textContent?.trim()||pageTitle;
      const metaDesc=document.querySelector('meta[name="description"]')?.content||'';
      const bodyText=document.body?.innerText?.substring(0,3000)||'';
      content.appendChild(GDI.createToolHeader('🤖 AI Meta Tag Generator','AI-optimized Title and Description suggestions based on live page context',window.DESIGN_TOKENS.colors.primaryGradient));
      const aiBtnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginBottom:'20px',flexShrink:'0'}});
      const generateAiBtn=GDI.createButton('🪄 Generate AI Meta Tags (Gemini)',()=>{
        generateAiBtn.textContent='⏳ Analyzing Page Content...';generateAiBtn.disabled=true;const prompt=`Act as an Expert SEO Copywriter. Analyze this webpage content and generate 3 highly clickable Meta Titles (under 60 chars) and 3 Meta Descriptions (under 155 chars) designed to maximize CTR in Google Search.
    Page H1: ${h1}. 
    Page Content: ${bodyText}.
    Return ONLY a valid JSON object in this exact format:
    {"titles": ["title 1", "title 2", "title 3"], "descriptions": ["desc 1", "desc 2", "desc 3"]}
    DO NOT use double quotes inside the string values. No markdown, no backticks.`;chrome.runtime.sendMessage({action:'askGemini',
        prompt:prompt,maxTokens:2500},(response)=>{
          generateAiBtn.textContent='🪄 Regenerate Meta Tags';generateAiBtn.disabled=false;if(chrome.runtime.lastError||!response||!response.success){
            GDI.showNotification(response?.error||'❌ Failed to generate meta tags.','error');return;
          }
          try{
            let cleanText=response.text.replace(/```json/gi,'').replace(/```/g,'').trim();let data={titles:[],descriptions:[]};try{
              data=JSON.parse(cleanText);
            }catch(e){
              const allStrings=[...cleanText.matchAll(/"([^"\\]*(?:\\.[^"\\]*)*)"/g)].map(m=>m[1]).filter(s=>s.length>10&&s!=="titles"&&s!=="descriptions");data.titles=allStrings.filter(s=>s.length<=80).slice(0,
              3);data.descriptions=allStrings.filter(s=>s.length>80).slice(0,3);if(data.titles.length===0&&data.descriptions.length===0){
                throw new Error("Could not salvage any strings");
              }
            }
            renderSuggestions(data.titles||[],data.descriptions||[]);GDI.showNotification('✅ Meta Tags Generated!','success');
          }catch(e){
            console.error("Gemini Parse Error:",response.text);GDI.showNotification('❌ Gemini returned an invalid format.','error');
          }
        });
      },{variant:'primary',size:'lg'});
      aiBtnRow.appendChild(generateAiBtn);
      content.appendChild(aiBtnRow);
      const currentSection=GDI.createSection('📊 Current Meta Tags',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'}}),]);
      const metaItems=[{label:'Current Title Tag',value:pageTitle,optimal:[50,60]},{label:'Current Meta Description',value:metaDesc,optimal:[150,160]}];
      metaItems.forEach(item=>{
        const len=item.value.length;const statusColor=!item.value?window.DESIGN_TOKENS.colors.error:len>=item.optimal[0]&&len<=item.optimal[1]?window.DESIGN_TOKENS.colors.success:window.DESIGN_TOKENS.colors.warning;currentSection.querySelector('div')
        .appendChild(GDI.createElement('div',{styles:{padding:'14px',background:'var(--gdi-surface)',border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.md},children:[GDI.createElement('div',
        {styles:{display:'flex',justifyContent:'space-between',marginBottom:'6px',alignItems:'center'},children:[GDI.createElement('span',{styles:{fontWeight:'600',fontSize:'13px',color:'var(--gdi-text-primary)'},
        text:item.label}),GDI.createElement('span',{styles:{fontSize:'11px',color:statusColor,fontWeight:'700',padding:'2px 8px',borderRadius:'4px',background:`${statusColor}15`},text:`${len} chars ${!item.value?' — Missing':len<item.optimal[0]?' — Too short':len>item.optimal[1]
        ?' — Too long':' — Optimal'}`}),],}),GDI.createElement('div',{styles:{fontSize:'13px',color:item.value?'var(--gdi-text-secondary)':window.DESIGN_TOKENS.colors.error,lineHeight:'1.5',
        fontStyle:item.value?'normal':'italic'},text:item.value||'Not set',}),],}));
      });
      content.appendChild(currentSection);
      const suggestionsWrap=GDI.createElement('div',{styles:{flex:'1',overflowY:'auto',paddingRight:'4px',display:'flex',flexDirection:'column',gap:'16px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(suggestionsWrap);
      function renderSuggestions(titles,descriptions){
        suggestionsWrap.innerHTML='';
        if(titles.length>0){
          const titleSection=GDI.createSection('📝 AI Title Suggestions',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'10px'}}),]);
          titles.forEach((text,i)=>{
            const card=GDI.createElement('div',{styles:{padding:'14px 16px',background:i===0?`var(--gdi-success-light)`:'var(--gdi-surface)',border:`1px solid ${i===0?'var(--gdi-success)':'var(--gdi-border)'}`,
            borderRadius:window.DESIGN_TOKENS.radii.md,display:'flex',justifyContent:'space-between',alignItems:'center'}});const info=GDI.createElement('div',{styles:{flex:'1',minWidth:'0'}});info.appendChild(GDI.createElement('div',
            {styles:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'},children:[i===0?GDI.createBadge('🏆 Best Pick','success'):null,GDI.createElement('span',{styles:{fontSize:'11px',
            fontWeight:'700',color:text.length>60?'var(--gdi-error)':'var(--gdi-success)'},text:`${text.length} chars`}),].filter(Boolean),}));info.appendChild(GDI.createElement('div',{styles:{fontSize:'14px',
            color:'var(--gdi-text-primary)',fontWeight:'bold'},text:text,}));const copyBtn=GDI.createButton('Copy',()=>{
              GDI.copyToClipboard(text).then(()=>GDI.showNotification('✅ Title copied!','success'));
            },{variant:i===0?'primary':'secondary',fullWidth:false,size:'sm'});card.appendChild(info);card.appendChild(copyBtn);titleSection.querySelector('div').appendChild(card);
          });
          suggestionsWrap.appendChild(titleSection);
        }
        if(descriptions.length>0){
          const descSection=GDI.createSection('📄 AI Meta Descriptions',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'10px'}}),]);
          descriptions.forEach((text,i)=>{
            const card=GDI.createElement('div',{styles:{padding:'14px 16px',background:i===0?`var(--gdi-info-light)`:'var(--gdi-surface)',border:`1px solid ${i===0?'var(--gdi-info)':'var(--gdi-border)'}`,
            borderRadius:window.DESIGN_TOKENS.radii.md,display:'flex',justifyContent:'space-between',alignItems:'center'}});const info=GDI.createElement('div',{styles:{flex:'1',minWidth:'0'}});info.appendChild(GDI.createElement('div',
            {styles:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'},children:[i===0?GDI.createBadge('🏆 Best Pick','info'):null,GDI.createElement('span',{styles:{fontSize:'11px',
            fontWeight:'700',color:text.length>160?'var(--gdi-error)':'var(--gdi-success)'},text:`${text.length} chars`}),].filter(Boolean),}));info.appendChild(GDI.createElement('div',{styles:{fontSize:'13px',
            color:'var(--gdi-text-secondary)',lineHeight:'1.5'},text:text,}));const copyBtn=GDI.createButton('Copy',()=>{
              GDI.copyToClipboard(text).then(()=>GDI.showNotification('✅ Description copied!','success'));
            },{variant:i===0?'primary':'secondary',fullWidth:false,size:'sm'});card.appendChild(info);card.appendChild(copyBtn);descSection.querySelector('div').appendChild(card);
          });
          suggestionsWrap.appendChild(descSection);
        }
      }
      coreModal('AI Meta Tag Generator',content,{width:'800px'});
    }
    function toolGenerateAltText(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      content.appendChild(GDI.createToolHeader('🖼️ AI Alt Text Generator','Analyze, generate, and inject SEO-optimized alt attributes using Gemini AI',window.DESIGN_TOKENS.colors.primaryGradient));
      const{wrapper:kwWrapper,input:kwInput}=GDI.createInputField({label:'🎯 Target Keyword (Optional)',id:'alt-keyword',placeholder:'e.g., seo tools'});
      content.appendChild(GDI.createSection('⚙️ Optimization Settings',[kwWrapper]));
      const imageData=[];
      let needsAlt=[],hasAlt=[],decorative=[];
      let activeFilter='all';
      const statsContainer=GDI.createElement('div',{styles:{flexShrink:'0'}});
      content.appendChild(statsContainer);
      const tabsContainer=GDI.createElement('div',{styles:{display:'flex',gap:'4px',marginBottom:'16px',flexWrap:'wrap',flexShrink:'0'}});
      content.appendChild(tabsContainer);
      const listContainer=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px',flex:'1',overflowY:'auto',paddingRight:'4px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(listContainer);
      const bulkRow=GDI.createElement('div',{styles:{display:'none',gap:'10px',marginTop:'16px',paddingTop:'16px',borderTop:`1px solid var(--gdi-border)`,flexShrink:'0'}});
      content.appendChild(bulkRow);
      function analyzeImages(){
        imageData.length=0;
        const allImages=Array.from(document.querySelectorAll('img, [role="img"], svg'));
        allImages.forEach((el,index)=>{
          let src='',width=0,height=0,tagName=el.tagName.toLowerCase();let existingAlt='',isDecorative=false,isSVG=false;if(tagName==='img'){
            src=el.currentSrc||el.src||el.getAttribute('data-src')||el.getAttribute('data-lazy-src')||'';width=el.naturalWidth||el.width||el.clientWidth||0;height=el.naturalHeight||el.height||el.clientHeight||0;existingAlt=el.getAttribute('alt')||'';isDecorative=el.getAttribute('role')
            ==='presentation'||el.getAttribute('aria-hidden')==='true';if(width>0&&width<15&&height>0&&height<15)return;
          }else if(tagName==='svg'){
            src='SVG inline';isSVG=true;existingAlt=el.querySelector('title')?.textContent||el.getAttribute('aria-label')||'';
          }
          const filename=src?src.split('/').pop()?.split('?')[0]?.split('#')[0]||`image-${index+1}`:`element-${index+1}`;const parent=el.closest('figure, article, section, div, a, picture');const figcaption=el.closest('figure')?.querySelector('figcaption')
          ?.textContent?.trim()||'';const contextText=(parent?.textContent?.trim()||'').substring(0,150);let suggestion=existingAlt||figcaption||`Image related to ${document.title.split('-')[0].trim()}`;let confidence=existingAlt?95:30;let source=existingAlt?'Existing alt':'Heuristic Guess';if(isDecorative)
          {
            suggestion='[Decorative image — no alt needed]';confidence=100;source='Decorative';
          }
          const isMissingAlt=!existingAlt||existingAlt.length<5||existingAlt.match(/^(image|picture|photo|img|pic)\s*\d*$/i);imageData.push({index:index+1,element:el,src,filename,width,height,
          existingAlt,suggestion,context:figcaption||contextText||filename,confidence:Math.min(100,confidence),source,needsAlt:!isDecorative&&isMissingAlt,isDecorative,isSVG});
        });
        needsAlt=imageData.filter(i=>i.needsAlt);
        hasAlt=imageData.filter(i=>!i.needsAlt&&!i.isDecorative);
        decorative=imageData.filter(i=>i.isDecorative);
        updateUI();
      }
      function updateUI(){
        statsContainer.innerHTML='';
        statsContainer.appendChild(createStatGrid([{label:'Total Images',value:imageData.length.toString(),icon:'🖼️',color:'var(--gdi-primary)'},{label:'Need Alt Text',value:needsAlt.length.toString(),
        icon:'⚠️',color:'var(--gdi-warning)'},{label:'Have Alt Text',value:hasAlt.length.toString(),icon:'✅',color:'var(--gdi-success)'}]));
        tabsContainer.innerHTML='';
        const filters=[{key:'all',label:`All (${imageData.length})`},{key:'needs',label:`Needs Alt (${needsAlt.length})`},{key:'has',label:`Has Alt (${hasAlt.length})`}];
        filters.forEach(f=>{
          const btn=GDI.createElement('button',{styles:{padding:'8px 16px',borderRadius:window.DESIGN_TOKENS.radii.md,border:'none',fontSize:'13px',fontWeight:'600',cursor:'pointer',background:activeFilter===f.key?'var(--gdi-primary)':'var(--gdi-surface)',
          color:activeFilter===f.key?'#fff':'var(--gdi-text-secondary)',border:`1px solid var(--gdi-border)`,transition:'all 0.2s'},text:f.label});btn.addEventListener('click',()=>{
            activeFilter=f.key;updateUI();
          });tabsContainer.appendChild(btn);
        });
        renderImageList();
        if(needsAlt.length>0){
          bulkRow.style.display='flex';
          bulkRow.innerHTML='';
          const aiBulkBtn=GDI.createButton(`🪄 AI Generate Alts (${needsAlt.length})`,()=>{
            aiBulkBtn.textContent='⏳ Thinking...';
            aiBulkBtn.disabled=true;
            const targetKw=kwInput.value.trim()||document.title.split('-')[0].trim();
            const contexts=needsAlt.map(i=>({file:i.filename,text_near_image:i.context}));
            const prompt=`Act as an SEO Accessibility expert. Write a concise, descriptive, and SEO-friendly alt text for each image based on its filename and surrounding text context. 
        Try to naturally include the keyword "${targetKw}" if relevant.
        Return ONLY a valid JSON array of strings in the exact same order. No markdown, no backticks.
        Data: ${JSON.stringify(contexts)
            }`;
            chrome.runtime.sendMessage({action:'askGemini',prompt:prompt,maxTokens:2500},(response)=>{
              aiBulkBtn.textContent=`🪄 AI Generate Alts (${needsAlt.length})`;
              aiBulkBtn.disabled=false;
              if(chrome.runtime.lastError||!response||!response.success){
                GDI.showNotification('❌ Failed to generate alt text.','error');
                return;
              }
              try{
                let cleanText=response.text.replace(/```json/gi,'').replace(/```/g,'').trim();
                if(!cleanText.endsWith(']'))cleanText+='"]';
                const generatedAlts=JSON.parse(cleanText);
                if(Array.isArray(generatedAlts)){
                  needsAlt.forEach((item,i)=>{
                    if(generatedAlts[i]){
                      item.suggestion=generatedAlts[i];item.confidence=99;item.source='✨ Gemini AI';
                    }
                  });
                  renderImageList();
                  GDI.showNotification(`✅ Generated ${generatedAlts.length} Alt Texts!`,'success');
                }
              }catch(e){
                console.error(e);
                GDI.showNotification('❌ Gemini returned an invalid format.','error');
              }
            });
          },{variant:'primary',fullWidth:true});
          bulkRow.appendChild(aiBulkBtn);
          bulkRow.appendChild(GDI.createButton(`Inject All Suggestions`,()=>{
            let applied=0;needsAlt.forEach(item=>{
              if(item.element&&!item.isDecorative){
                item.element.setAttribute('alt',item.suggestion);item.existingAlt=item.suggestion;item.needsAlt=false;applied++;
              }
            });GDI.showNotification(`✅ Applied alt text to ${applied} images`,'success');analyzeImages();
          },{variant:'success',fullWidth:true}));
        }else{
          bulkRow.style.display='none';
        }
      }
      function renderImageList(){
        listContainer.innerHTML='';
        let filtered=imageData;
        if(activeFilter==='needs')filtered=needsAlt;
        else if(activeFilter==='has')filtered=hasAlt;
        else if(activeFilter==='decorative')filtered=decorative;
        filtered.forEach(item=>{
          const statusColor=item.needsAlt?'var(--gdi-warning)':item.isDecorative?'var(--gdi-info)':'var(--gdi-success)';const card=GDI.createElement('div',{styles:{padding:'14px',background:'var(--gdi-surface)',
          border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.md,borderLeft:`4px solid ${statusColor}`,marginBottom:'12px'}});const header=GDI.createElement('div',{styles:{display:'flex',
          justifyContent:'space-between',alignItems:'flex-start',marginBottom:'10px',gap:'12px'}});const thumbWrap=GDI.createElement('div',{styles:{width:'60px',height:'60px',borderRadius:window.DESIGN_TOKENS.radii.sm,
          background:'var(--gdi-surface-tertiary)',overflow:'hidden',flexShrink:'0',display:'flex',alignItems:'center',justifyContent:'center'}});if(item.src&&item.src.startsWith('http')){
            const thumb=GDI.createElement('img',{attrs:{src:item.src,loading:'lazy'},styles:{width:'100%',height:'100%',objectFit:'cover'}});thumb.onerror=()=>{
              thumbWrap.innerHTML='<span style="font-size:20px;opacity:0.4">🖼️</span>';
            }
            ;thumbWrap.appendChild(thumb);
          }else{
            thumbWrap.innerHTML='<span style="font-size:20px;opacity:0.4">🖼️</span>';
          }
          header.appendChild(thumbWrap);const meta=GDI.createElement('div',{styles:{flex:'1',minWidth:'0'}});const confColor=item.confidence>80?'success':item.confidence>50?'warning':'error';meta.appendChild(GDI.createElement('div',
          {styles:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px',flexWrap:'wrap'},children:[GDI.createElement('span',{styles:{fontSize:'12px',fontWeight:'700',color:'var(--gdi-text-primary)'},
          text:`Image #${item.index}`}),GDI.createBadge(item.source,confColor)]}));meta.appendChild(GDI.createElement('div',{styles:{fontSize:'11px',color:'var(--gdi-text-muted)',fontFamily:'var(--gdi-font-mono)',
          overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:item.filename}));header.appendChild(meta);card.appendChild(header);if(!item.isDecorative){
            const inputWrap=GDI.createElement('div',{styles:{marginBottom:'10px'}});const input=GDI.createElement('input',{attrs:{type:'text',value:item.suggestion,placeholder:'Enter alt text...'},
            styles:{width:'100%',padding:'10px 12px',border:`1.5px solid ${item.needsAlt?'var(--gdi-warning)':'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.md,fontSize:'13px',color:'var(--gdi-text-primary)',
            background:'var(--gdi-surface)',outline:'none',boxSizing:'border-box'}});input.addEventListener('input',()=>{
              item.suggestion=input.value;
            });inputWrap.appendChild(input);card.appendChild(inputWrap);const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'8px'}});btnRow.appendChild(GDI.createButton('✅ Apply',()=>{
              if(input.value.trim()){
                item.element.setAttribute('alt',input.value.trim());item.existingAlt=input.value.trim();item.needsAlt=false;GDI.showNotification(`✅ Alt text applied to image #${item.index}`,'success');analyzeImages();
              }
            },{variant:'primary',fullWidth:true,size:'sm'}));card.appendChild(btnRow);
          }
          listContainer.appendChild(card);
        });
      }
      kwInput.addEventListener('input',GDI.debounce(analyzeImages,400));
      analyzeImages();
      coreModal('AI Alt Text Generator',content,{width:'750px',maxWidth:'95vw'});
    }
    function toolGenerateAITopics(){
      const content=GDI.createElement('div');
      const pageTitle=document.title||'';
      const h1=document.querySelector('h1')?.textContent?.trim()||pageTitle;
      const h2s=Array.from(document.querySelectorAll('h2')).map(h=>h.textContent.trim()).slice(0,10);
      const bodyText=document.body?.innerText?.substring(0,8000)||'';
      const url=window.location.href;
      const domain=window.location.hostname.replace(/^www\./,'');
      const year=new Date().getFullYear();
      const stopWords=new Set(['the','and','for','with','that','this','from','have','are','was','were','been','have','has','had','will','would','could','should','may','might','must','shall',
      'can','need','dare','ought','used','to','of','in','on','at','by','as','is','it','be','or','an','a','if','up','out','do','does','did','done','get','got','go','went','gone','see','saw',
      'seen','know','knew','known','take','took','taken','come','came','make','made','say','said','tell','told','think','thought','look','looked','use','used','find','found','give','gave',
      'given','work','worked','call','called','try','tried','ask','asked','need','needed','feel','felt','become','became','leave','left','put','mean','meant','keep','kept','let','begin','began',
      'seem','seemed','help','helped','show','showed','hear','heard','play','played','run','ran','move','moved','live','lived','believe','believed','bring','brought','happen','happened','write',
      'wrote','written','provide','provided','sit','sat','stand','stood','lose','lost','pay','paid','meet','met','include','included','continue','continued','set','learn','learned','learnt',
      'change','changed','lead','led','understand','understood','watch','watched','follow','followed','stop','stopped','create','created','speak','spoke','spoken','read','allow','allowed',
      'add','added','spend','spent','grow','grew','grown','open','opened','walk','walked','win','won','offer','offered','remember','remembered','love','loved','consider','considered','appear',
      'appeared','buy','bought','wait','waited','serve','served','die','died','send','sent','expect','expected','build','built','stay','stayed','fall','fell','fallen','cut','reach','reached',
      'kill','killed','remain','remained','suggest','suggested','raise','raised','pass','passed','sell','sold','require','required','report','reported','decide','decided','pull','pulled']);
      const words=bodyText.toLowerCase().match(/\b[a-z]{4,}\b/g)||[];
      const bigrams=[];
      const trigrams=[];
      for(let i=0;i<words.length-1;i++){
        bigrams.push(`${words[i]} ${words[i+1]}`);
        if(i<words.length-2)trigrams.push(`${words[i]} ${words[i+1]} ${words[i+2]}`);
      }
      const freq={};
      words.forEach(w=>{
        if(!stopWords.has(w))freq[w]=(freq[w]||0)+1;
      });
      bigrams.forEach(b=>{
        const parts=b.split(' ');if(!parts.some(p=>stopWords.has(p)))freq[b]=(freq[b]||0)+3;
      });
      trigrams.forEach(t=>{
        const parts=t.split(' ');if(!parts.some(p=>stopWords.has(p)))freq[t]=(freq[t]||0)+5;
      });
      const topKeywords=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([word])=>word);
      const kw1=topKeywords[0]||h1 .split(' ')[0]||'Guide';
      const kw2=topKeywords[1]||'Tips';
      const kw3=topKeywords[2]||'Strategies';
      const kw4=topKeywords[3]||'Tools';
      const kw5=topKeywords[4]||'Best Practices';
      const cap=(str)=>str.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
      const categories=[{name:'📖 How-To Guides',color:window.DESIGN_TOKENS.colors.success,icon:'📖',topics:[{text:`How to ${h1} Like a Pro: Complete ${cap(kw1)} Guide`,type:'tutorial',difficulty:'beginner'},
      {text:`How to Master ${cap(kw1)} in ${year}: Step-by-Step Tutorial`,type:'tutorial',difficulty:'intermediate'},{text:`${cap(kw1)} for Beginners: Everything You Need to Get Started`,
      type:'tutorial',difficulty:'beginner'},{text:`How to ${h1} Faster: ${cap(kw2)} Techniques That Actually Work`,type:'tutorial',difficulty:'advanced'},{text:`The Ultimate ${cap(kw1)} Checklist for ${year}`,
      type:'checklist',difficulty:'beginner'},]},{name:'📊 Listicles & Roundups',color:window.DESIGN_TOKENS.colors.warning,icon:'📊',topics:[{text:`Top 20 ${cap(kw1)} Tools You Need in ${year}`,
      type:'listicle',difficulty:'beginner'},{text:`15 ${cap(kw1)} Mistakes You're Making (And How to Fix Them)`,type:'listicle',difficulty:'intermediate'},{text:`25 Best ${cap(kw2)} Resources for ${cap(kw1)} Professionals`,
      type:'roundup',difficulty:'beginner'},{text:`10 Advanced ${cap(kw1)} Strategies Experts Swear By`,type:'listicle',difficulty:'advanced'},{text:`7 ${cap(kw1)} Trends Shaping ${year}: What You Need to Know`,
      type:'trends',difficulty:'intermediate'},]},{name:'⚔️ Comparisons & Reviews',color:window.DESIGN_TOKENS.colors.error,icon:'⚔️',topics:[{text:`${cap(kw1)} vs ${cap(kw2)}: Which One Should You Choose?`,
      type:'comparison',difficulty:'intermediate'},{text:`${cap(kw1)} Review ${year}: Is It Worth It?`,type:'review',difficulty:'beginner'},{text:`Free vs Paid ${cap(kw1)}: The Honest Comparison`,
      type:'comparison',difficulty:'beginner'},{text:`The Best ${cap(kw1)} Alternatives for ${year} (Tested)`,type:'review',difficulty:'intermediate'},{text:`${cap(kw1)} for Small Business vs Enterprise: Key Differences`,
      type:'comparison',difficulty:'advanced'},]},{name:'❓ Questions & Answers',color:window.DESIGN_TOKENS.colors.info,icon:'❓',topics:[{text:`What is ${cap(kw1)}? A Comprehensive Introduction`,
      type:'explainer',difficulty:'beginner'},{text:`Why ${h1} Matters More Than Ever in ${year}`,type:'opinion',difficulty:'intermediate'},{text:`Is ${cap(kw1)} Right for You? Here's How to Decide`,
      type:'decision',difficulty:'beginner'},{text:`How Much Does ${cap(kw1)} Really Cost? (Full Breakdown)`,type:'explainer',difficulty:'intermediate'},{text:`What Do ${cap(kw1)} Experts Know That You Don't?`,
      type:'insider',difficulty:'advanced'},]},{name:'📈 Case Studies & Data',color:window.DESIGN_TOKENS.colors.primary,icon:'📈',topics:[{text:`How We Used ${cap(kw1)} to Achieve 300% Growth`,
      type:'case-study',difficulty:'intermediate'},{text:`${cap(kw1)} ROI: Real Numbers from Real Businesses`,type:'data',difficulty:'advanced'},{text:`From Zero to Hero: Our ${cap(kw1)} Success Story`,
      type:'case-study',difficulty:'beginner'},{text:`${cap(kw1)} Analytics: What the Data Actually Tells Us`,type:'data',difficulty:'advanced'},{text:`5 Companies Crushing It With ${cap(kw1)} (Case Studies)`,
      type:'case-study',difficulty:'intermediate'},]},{name:'🔮 Future & Trends',color:window.DESIGN_TOKENS.colors.primary,icon:'🔮',topics:[{text:`The Future of ${cap(kw1)}: Predictions for ${year+1} and Beyond`,
      type:'trends',difficulty:'intermediate'},{text:`${cap(kw1)} in ${year}: What's Changed and What's Next`,type:'trends',difficulty:'beginner'},{text:`AI and ${cap(kw1)}: How Technology is Transforming the Industry`,
      type:'trends',difficulty:'advanced'},{text:`Emerging ${cap(kw2)} Trends Every ${cap(kw1)} Professional Should Watch`,type:'trends',difficulty:'intermediate'},{text:`Will ${cap(kw1)} Still Matter in 5 Years? Experts Weigh In`,
      type:'opinion',difficulty:'intermediate'},]}];
      const allTopics=categories.flatMap(c=>c.topics);
      const totalTopics=allTopics.length;
      content.appendChild(GDI.createToolHeader('💡 AI Topic Generator',`${totalTopics} blog topic ideas across ${categories.length} categories`,window.DESIGN_TOKENS.colors.primaryGradient));
      content.appendChild(GDI.createSection('🎯 Extracted Keywords',[GDI.createElement('div',{styles:{display:'flex',flexWrap:'wrap',gap:'8px',alignItems:'center'},children:[...topKeywords.slice(0,
      10).map((kw,i)=>GDI.createElement('span',{styles:{padding:'6px 14px',background:i<3?window.DESIGN_TOKENS.colors.primary:`${window.DESIGN_TOKENS.colors.primary}12`,color:i<3?'#fff':window.DESIGN_TOKENS.colors.primary,
      borderRadius:window.DESIGN_TOKENS.radii.full,fontSize:i<3?'14px':'12px',fontWeight:i<5?'600':'500',cursor:'pointer',transition:'transform 0.2s'},text:kw,})),GDI.createElement('span',
      {styles:{fontSize:'11px',color:'var(--gdi-text-muted)',marginLeft:'4px'},text:`+${topKeywords.length-10} more`})],}),]));
      categories.forEach((cat,catIndex)=>{
        const section=GDI.createSection(`${cat.icon} ${cat.name}`,[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'10px'}}),]);cat.topics.forEach((topic,i)=>{
          const card=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 16px',background:'var(--gdi-surface)',border:`1px solid ${'var(--gdi-border)'}`,
          borderRadius:window.DESIGN_TOKENS.radii.md,borderLeft:`4px solid ${cat.color}`,transition:'all 0.2s',cursor:'pointer',gap:'12px'}});card.addEventListener('mouseenter',()=>{
            card.style.transform='translateX(4px)';card.style.borderColor=cat.color;card.style.boxShadow=`0 2px 8px ${cat.color}15`;
          });card.addEventListener('mouseleave',()=>{
            card.style.transform='translateX(0)';card.style.borderColor='var(--gdi-border)';card.style.boxShadow='none';
          });const info=GDI.createElement('div',{styles:{flex:'1',minWidth:'0'}});info.appendChild(GDI.createElement('div',{styles:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px',
          flexWrap:'wrap'},children:[GDI.createBadge(topic.type,'info'),GDI.createBadge(topic.difficulty,topic.difficulty==='beginner'?'success':topic.difficulty==='intermediate'?'warning':'error'),
          GDI.createElement('span',{styles:{fontSize:'11px',color:'var(--gdi-text-muted)'},text:`${topic.text.length} chars`}),],}));info.appendChild(GDI.createElement('div',{styles:{fontSize:'14px',
          color:'var(--gdi-text-primary)',lineHeight:'1.5',wordBreak:'break-word'},text:topic.text,}));const copyBtn=GDI.createButton('Copy',()=>{
            GDI.copyToClipboard(topic.text).then(()=>GDI.showNotification('✅ Topic copied!','success'));
          },{variant:'secondary',fullWidth:false,size:'sm'});card.appendChild(info);card.appendChild(copyBtn);section.querySelector('div').appendChild(card);
        });content.appendChild(section);
      });
      const actionBar=GDI.createElement('div',{styles:{display:'flex',gap:'12px',marginTop:'20px',paddingTop:'20px',borderTop:`2px solid ${'var(--gdi-border)'}`,flexWrap:'wrap'}});
      actionBar.appendChild(GDI.createButton('📋 Copy All Topics',()=>{
        const text=categories.map(cat=>`=== ${cat.name} ===\n ${cat.topics.map(t=>`• ${t.text}`).join('\n')}`).join('\n\n');GDI.copyToClipboard(text).then(()=>GDI.showNotification(`✅ ${totalTopics} topics copied!`,
        'success'));
      },{variant:'primary'}));
      actionBar.appendChild(GDI.createButton('📄 Export as Markdown',()=>{
        const md=`# Blog Topic Ideas: ${h1}\n\n*Generated from ${domain} on ${new Date().toLocaleDateString()}*\n\n## Keywords\n ${topKeywords.slice(0,8).map(k=>`- ${k}`).join('\n')}\n\n ${categories.map(cat=>`## ${cat.name}\n\n ${cat.topics.map((t,
        i)=>`${i+1}. **${t.text}**\n   - Type: ${t.type} | Difficulty: ${t.difficulty}`).join('\n\n')}`).join('\n\n')}`;GDI.copyToClipboard(md).then(()=>GDI.showNotification('✅ Markdown exported to clipboard!',
        'success'));
      },{variant:'secondary'}));
      actionBar.appendChild(GDI.createButton('🔄 Regenerate',()=>{
        const overlay=document.querySelector('.gdi-modal-overlay');if(overlay){
          overlay.style.opacity='0';setTimeout(()=>{
            overlay.remove();toolGenerateAITopics();
          },200);
        }
      },{variant:'secondary'}));
      content.appendChild(actionBar);
      const{close}=coreModal('AI Topic Generator',content,{width:'800px'});
    }
    function toolFindLinkProspects(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'}});
      const title=(document.title||'').split(/[-|]/)[0].trim().toLowerCase();
      const h1=document.querySelector('h1')?.textContent.trim().toLowerCase()||'';
      const domain=window.location.hostname.replace(/^www\./,'').split('.')[0];
      let defaultKw=h1||title||domain;
      defaultKw=defaultKw.replace(/home|welcome|about|contact/ig,'').trim()||'seo';
      const queryTemplates=[{cat:'Guest Posting',name:'Write for us',template:'"{kw}" "write for us" {tld}'},{cat:'Guest Posting',name:'Guest Post Guidelines',template:'"{kw}" "guest post guidelines" {tld}'},
      {cat:'Guest Posting',name:'Submit Article',template:'"{kw}" "submit an article" OR "submit guest post" {tld}'},{cat:'Guest Posting',name:'Become a Contributor',template:'"{kw}" "become a contributor" OR "contribute to our site" {tld}'},
      {cat:'Guest Posting',name:'Guest Blogger',template:'"{kw}" "guest blogger" OR "guest author" {tld}'},{cat:'Resource Pages & Roundups',name:'Useful Links',template:'"{kw}" "useful links" OR "helpful resources" {tld}'},
      {cat:'Resource Pages & Roundups',name:'Weekly/Monthly Roundup',template:'"{kw}" "weekly roundup" OR "monthly roundup" {tld}'},{cat:'Resource Pages & Roundups',name:'Best Blogs List',
      template:'"{kw}" "best blogs" OR "top blogs" {tld}'},{cat:'Resource Pages & Roundups',name:'Link Roundup',template:'intitle:roundup "{kw}" {tld}'},{cat:'Link Insertions',name:'In-text Mentions',
      template:'intext:"{kw}" -intitle:"{kw}" {tld}'},{cat:'Link Insertions',name:'Recommended Sites',template:'"{kw}" "recommended sites" OR "recommended reading" {tld}'},{cat:'Directories & Submissions',
      name:'Submit Site / URL',template:'"{kw}" "submit site" OR "add url" OR "submit your website" {tld}'},{cat:'Directories & Submissions',name:'Web Directory',template:'"{kw}" "web directory" OR "links directory" {tld}'},
      {cat:'Reviews & Sponsored',name:'Product Reviews',template:'"{kw}" "product reviews" OR "we review" {tld}'},{cat:'Reviews & Sponsored',name:'Sponsored Posts',template:'"{kw}" "sponsored post" OR "this is a sponsored post" {tld}'}];
      content.appendChild(GDI.createToolHeader('🎯 Advanced Link Prospect Finder','Discover high-quality guest posts, resource pages, and link insertion opportunities.',window.DESIGN_TOKENS.colors.primaryGradient));
      const settingsSection=GDI.createSection('⚙️ Search Configuration',[GDI.createElement('div',{styles:{display:'flex',gap:'16px',flexWrap:'wrap'}})]);
      const{wrapper:kwWrapper,input:kwInput}=GDI.createInputField({label:'🎯 Target Keyword / Niche',id:'prospect-keyword',placeholder:'e.g., digital marketing, fitness',defaultValue:defaultKw,
      });
      kwWrapper.style.flex='3';
      kwWrapper.style.minWidth='300px';
      kwWrapper.style.marginBottom='0';
      const tldOptions=[{value:'',label:'Any Domain (Default)'},{value:'site:.edu',label:'🎓 .EDU (Universities)'},{value:'site:.gov',label:'🏛️ .GOV (Government)'},{value:'site:.org',label:'🌍 .ORG (Non-Profits)'},
      {value:'site:.co.uk',label:'🇬🇧 .CO.UK (UK Sites)'},{value:'site:.com.au',label:'🇦🇺 .COM.AU (Aus Sites)'}];
      const tldSelect=GDI.createSelect({label:'Domain Filter (TLD)',id:'prospect-tld',options:tldOptions,defaultValue:''});
      tldSelect.wrapper.style.flex='1';
      tldSelect.wrapper.style.minWidth='150px';
      tldSelect.wrapper.style.marginBottom='0';
      settingsSection.querySelector('div').appendChild(kwWrapper);
      settingsSection.querySelector('div').appendChild(tldSelect.wrapper);
      content.appendChild(settingsSection);
      const resultsContainer=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'}});
      content.appendChild(resultsContainer);
      function generateQueries(){
        const kw=kwInput.value.trim()||defaultKw;
        const tld=tldSelect.select.value;
        const categories={};
        queryTemplates.forEach(qt=>{
          if(!categories[qt.cat])categories[qt.cat]=[];const finalQuery=qt.template.replace(/\{kw\}/g,kw).replace(/\{tld\}/g,tld).replace(/\s+/g,' ').trim();categories[qt.cat].push({name:qt.name,
          query:finalQuery});
        });
        return categories;
      }
      function renderQueries(){
        resultsContainer.innerHTML='';
        const categories=generateQueries();
        Object.entries(categories).forEach(([catName,queries])=>{
          const catCard=GDI.createElement('div',{styles:{background:'var(--gdi-surface)',border:`1px solid var(--gdi-border)`,borderRadius:window.DESIGN_TOKENS.radii.lg,overflow:'hidden'}});const header=GDI.createElement('div',
          {styles:{padding:'12px 16px',background:'var(--gdi-surface-secondary)',borderBottom:`1px solid var(--gdi-border)`,display:'flex',justifyContent:'space-between',alignItems:'center'},
          children:[GDI.createElement('div',{styles:{fontWeight:'bold',fontSize:'14px',color:'var(--gdi-text-primary)'},text:`${catName} (${queries.length})`}),GDI.createButton('Open All',()=>{
            queries.forEach((q,i)=>{
              setTimeout(()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`,'_blank'),i*300);
            });GDI.showNotification(`Opening ${queries.length} searches...`,'success');
          },{variant:'secondary',size:'sm',fullWidth:false})]});
          const list=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column'}});
          queries.forEach(q=>{
            const row=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',borderBottom:`1px solid var(--gdi-border-light)`,transition:'background 0.2s',
            gap:'12px'}});row.addEventListener('mouseenter',()=>row.style.background='var(--gdi-surface-secondary)');row.addEventListener('mouseleave',()=>row.style.background='transparent');const info=GDI.createElement('div',
            {styles:{flex:'1',minWidth:'0'}});info.appendChild(GDI.createElement('div',{styles:{fontSize:'13px',fontWeight:'bold',color:'var(--gdi-text-primary)',marginBottom:'4px'},text:q.name}));info.appendChild(GDI.createElement('div',
            {styles:{fontSize:'12px',color:'var(--gdi-primary)',fontFamily:'monospace',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:q.query}));const actions=GDI.createElement('div',
            {styles:{display:'flex',gap:'8px'}});actions.appendChild(GDI.createButton('Copy',()=>{
              GDI.copyToClipboard(q.query).then(()=>GDI.showNotification('✅ Copied!','success'));
            },{variant:'secondary',size:'sm',fullWidth:false}));actions.appendChild(GDI.createButton('Search',()=>{
              window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`,'_blank');
            },{variant:'primary',size:'sm',fullWidth:false}));row.appendChild(info);row.appendChild(actions);list.appendChild(row);
          });
          catCard.appendChild(header);
          catCard.appendChild(list);
          resultsContainer.appendChild(catCard);
        });
      }
      const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px',flexWrap:'wrap',flexShrink:'0'}});
      btnRow.appendChild(GDI.createButton('🚀 Open All Queries',()=>{
        const categories=generateQueries();const allQueries=Object.values(categories).flat();if(confirm(`This will open ${allQueries.length} Google searches in new tabs. Continue?`)){
          allQueries.forEach((sq,i)=>{
            setTimeout(()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(sq.query)}`,'_blank'),i*300);
          });GDI.showNotification(`✅ Opening ${allQueries.length} searches...`,'success');
        }
      },{variant:'primary',fullWidth:false}));
      btnRow.appendChild(GDI.createButton('📋 Copy All Strings',()=>{
        const categories=generateQueries();const allQueries=Object.values(categories).flat().map(q=>q.query);GDI.copyToClipboard(allQueries.join('\n')).then(()=>GDI.showNotification('✅ Queries copied!',
        'success'));
      },{variant:'secondary',fullWidth:false}));
      btnRow.appendChild(GDI.createButton('📊 Export CSV',()=>{
        const categories=generateQueries();let csv='Category,Description,Search String\n';Object.entries(categories).forEach(([catName,queries])=>{
          queries.forEach(q=>{
            csv+=`"${catName}","${q.name}","${q.query.replace(/"/g,'""')}"\n`;
          });
        });const blob=new Blob(['\ufeff'+csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=url;a.download=`link-prospects-${Date.now()}.csv`;a.click();URL.revokeObjectURL(url);GDI.showNotification('✅ CSV exported!',
        'success');
      },{variant:'secondary',fullWidth:false}));
      content.appendChild(btnRow);
      renderQueries();
      kwInput.addEventListener('input',GDI.debounce(renderQueries,300));
      tldSelect.select.addEventListener('change',renderQueries);
      coreModal('Link Prospect Finder',content,{width:'1000px',maxWidth:'95vw'});
    }
    function toolFindResourcePages(){
      const CURRENT_DOMAIN=location.hostname.replace(/^www\./i,'').toLowerCase();
      const STORAGE_KEY=`resource_prospects_v2_ ${CURRENT_DOMAIN}`;
      const MAX_QUERIES=500;
      const MAX_BATCH_OPEN=12;
      const SAVE_DEBOUNCE_MS=250;
      const QUERY_GROUPS=[{id:'resources',name:'Resource Pages',icon:'📚',baseScore:96,enabled:true,templates:[{name:'URL contains resources',query:'{niche} inurl:resources'},{name:'Title contains resources',
      query:'{niche} intitle:resources'},{name:'Helpful resources',query:'{niche} "helpful resources"'},{name:'Useful resources',query:'{niche} "useful resources"'},{name:'Additional resources',
      query:'{niche} "additional resources"'},{name:'Recommended resources',query:'{niche} "recommended resources"'},{name:'Resource guide',query:'{niche} "resource guide"'}]},{id:'links',
      name:'Curated Link Pages',icon:'🔗',baseScore:93,enabled:true,templates:[{name:'URL contains links',query:'{niche} inurl:links'},{name:'Title contains links',query:'{niche} intitle:links'},
      {name:'Useful links',query:'{niche} "useful links"'},{name:'Helpful links',query:'{niche} "helpful links"'},{name:'Recommended links',query:'{niche} "recommended links"'},{name:'Favorite links',
      query:'{niche} "favorite links"'}]},{id:'reading',name:'Reading & Reference Lists',icon:'📖',baseScore:87,enabled:true,templates:[{name:'Further reading',query:'{niche} "further reading"'},
      {name:'Recommended reading',query:'{niche} "recommended reading"'},{name:'Reference links',query:'{niche} "reference links"'},{name:'External resources',query:'{niche} "external resources"'},
      {name:'Related resources',query:'{niche} "related resources"'}]},{id:'organizations',name:'Organizations & Associations',icon:'🏛️',baseScore:84,enabled:false,templates:[{name:'Organizations',
      query:'{niche} organizations resources'},{name:'Associations',query:'{niche} associations resources'},{name:'Partners and resources',query:'{niche} "partners and resources"'},{name:'Community resources',
      query:'{niche} "community resources"'}]},{id:'education',name:'Educational Resource Hubs',icon:'🎓',baseScore:90,enabled:false,templates:[{name:'Educational resources',query:'{niche} "educational resources"'},
      {name:'Learning resources',query:'{niche} "learning resources"'},{name:'Student resources',query:'{niche} "student resources"'},{name:'Research resources',query:'{niche} "research resources"'}]},
      {id:'submission',name:'Submission / Suggest-a-Link',icon:'✉️',baseScore:98,enabled:true,templates:[{name:'Suggest a resource',query:'{niche} "suggest a resource"'},{name:'Submit a resource',
      query:'{niche} "submit a resource"'},{name:'Suggest a link',query:'{niche} "suggest a link"'},{name:'Submit a link',query:'{niche} "submit a link"'},{name:'Add a resource',query:'{niche} "add a resource"'}]}];
      const DOMAIN_FILTERS=[['','Any domain'],['site:.edu','.EDU'],['site:.gov','.GOV'],['site:.org','.ORG'],['site:.ac.uk','.AC.UK'],['site:.edu.au','.EDU.AU'],['site:.gov.uk','.GOV.UK']];
      const PROSPECT_STATUSES=[['New','New'],['Reviewing','Reviewing'],['Qualified','Qualified'],['Outreach','Outreach'],['Won','Won / Link Added'],['Rejected','Rejected'],['Duplicate','Duplicate']];
      const QUALIFICATION_OPTIONS=[['Unknown','Unknown'],['Strong','Strong fit'],['Possible','Possible fit'],['Weak','Weak fit'],['No Fit','No fit']];
      let model={version:2,prospects:[],updatedAt:''};
      let generatedQueries=[];
      let filteredQueries=[];
      let selectedQueryKeys=new Set();
      let saveTimer=null;
      let renderTimer=null;
      const clean=value=>String(value??'').replace(/\u00A0/g,' ').replace(/\s+/g,' ').trim();
      function normalizeKey(value){
        return clean(value).toLocaleLowerCase();
      }
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function safeUrl(value){
        const raw=clean(value);
        if(!raw)return'';
        try{
          const parsed=new URL(raw,location.href);
          if(!['http:','https:'].includes(parsed.protocol)){
            return'';
          }
          return parsed.href;
        }catch(error){
          return'';
        }
      }
      function safeOpen(url){
        const validated=safeUrl(url);
        if(!validated){
          toast('Invalid HTTP/HTTPS URL.','warning');
          return;
        }
        window.open(validated,'_blank','noopener,noreferrer');
      }
      async function copyText(text,message='Copied.'){
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(String(text||''));
          }else{
            await navigator.clipboard.writeText(String(text||''));
          }
          toast(message,'success');
        }catch(error){
          toast('Could not copy to the clipboard.','error');
        }
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function safeFilename(value){
        return String(value||'resource-prospects').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90)||'resource-prospects';
      }
      function csvEscape(value){
        return(`"${String(value??'').replace(/"/g,'""')}"`);
      }
      function uniqueStrings(values){
        const map=new Map();
        values.forEach(value=>{
          const cleaned=clean(value);if(!cleaned)return;const key=normalizeKey(cleaned);if(!map.has(key)){
            map.set(key,cleaned);
          }
        });
        return Array.from(map.values());
      }
      function parseLines(value){
        return uniqueStrings(String(value||'').split(/\r?\n|;/).map(item=>clean(item)).filter(Boolean));
      }
      function makeInput(type='text',value='',placeholder=''){
        const input=document.createElement('input');
        input.type=type;
        input.value=value;
        input.placeholder=placeholder;
        input.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        return input;
      }
      function makeTextarea(value='',placeholder='',rows=4){
        const textarea=document.createElement('textarea');
        textarea.value=value;
        textarea.placeholder=placeholder;
        textarea.rows=rows;
        textarea.spellcheck=false;
        textarea.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','resize:vertical','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface)',
        'color:var(--gdi-text-primary)','font:600 10px/1.45 system-ui,sans-serif','outline:none'].join(';');
        return textarea;
      }
      function makeSelect(options){
        const select=document.createElement('select');
        select.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        options.forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
        });
        return select;
      }
      function field(label,control,hint=''){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        wrapper.appendChild(control);
        if(hint){
          wrapper.appendChild(GDI.createElement('span',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.35'},text:hint}));
        }
        return wrapper;
      }
      function makeCheck(label,checked,description=''){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',gap:'7px',alignItems:'flex-start',padding:'7px 8px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)',
        cursor:'pointer'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=Boolean(checked);
        input.style.accentColor='var(--gdi-primary)';
        const text=GDI.createElement('div',{styles:{minWidth:'0'}});
        text.appendChild(GDI.createElement('div',{styles:{color:'var(--gdi-text-primary)',fontSize:'8px',fontWeight:'900'},text:label}));
        if(description){
          text.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.3'},text:description}));
        }
        wrapper.append(input,text);
        return{wrapper,input};
      }
      function todayIso(){
        const now=new Date();
        const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);
        return local.toISOString().slice(0,10);
      }
      function extractNicheHints(){
        const candidates=[];
        const h1=clean(document.querySelector('h1')?.textContent);
        const title=clean(document.title);
        const metaKeywords=clean(document.querySelector('meta[name="keywords"]')?.getAttribute('content'));
        const description=clean(document.querySelector('meta[name="description"]')?.getAttribute('content'));
        if(h1){
          candidates.push(h1);
        }
        if(title){
          candidates.push(title.split(/\s+[|–—-]\s+/)[0]);
        }
        if(metaKeywords){
          candidates.push(...metaKeywords.split(',').map(item=>clean(item)));
        }
        const schemaTerms=extractSchemaTerms();
        candidates.push(...schemaTerms);
        Array.from(document.querySelectorAll('h2, h3')).slice(0,20).forEach(heading=>{
          const text=clean(heading.textContent);if(text&&text.length<=70){
            candidates.push(text);
          }
        });
        const cleaned=uniqueStrings(candidates.map(sanitizeNiche).filter(Boolean)).filter(value=>value.length>=3&&value.length<=80).slice(0,8);
        if(cleaned.length){
          return cleaned;
        }
        if(description){
          const words=description.toLowerCase().match(/\b[\p{L}\p{N}][\p{L}\p{N}\-]{3,}\b/gu)||[];
          const stop=new Set(['this','that','with','from','your','their','about','have','will','more','learn','service','services']);
          return uniqueStrings(words.filter(word=>!stop.has(word)).slice(0,3));
        }
        return[CURRENT_DOMAIN.split('.')[0].replace(/[-_]+/g,' ')];
      }
      function sanitizeNiche(value){
        let text=clean(value);
        if(!text)return'';
        text=text.replace(/\b(home|welcome|contact us|about us)\b/gi,' ').replace(/\s+/g,' ').trim();
        if(text.length>80){
          return'';
        }
        return text;
      }
      function extractSchemaTerms(){
        const nodes=[];
        document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{
          try{
            flattenJsonLd(JSON.parse(script.textContent||''),nodes);
          }catch(error){
          }
        });
        const terms=[];
        nodes.forEach(node=>{
          if(node.serviceType){
            if(Array.isArray(node.serviceType)){
              terms.push(...node.serviceType);
            }else{
              terms.push(node.serviceType);
            }
          }
          if(node['@type']&&/Service|Product|Course|HowTo/i.test(Array.isArray(node['@type'])?node['@type'].join(' '):node['@type'])&&node.name){
            terms.push(node.name);
          }
          if(Array.isArray(node.knowsAbout)){
            terms.push(...node.knowsAbout.filter(item=>typeof item==='string').slice(0,8));
          }
        });
        return uniqueStrings(terms.map(value=>typeof value==='string'?value:'').filter(Boolean));
      }
      function flattenJsonLd(value,out){
        if(!value)return;
        if(Array.isArray(value)){
          value.forEach(item=>flattenJsonLd(item,out));
          return;
        }
        if(typeof value!=='object'){
          return;
        }
        if(value['@type']){
          out.push(value);
        }
        if(value['@graph']){
          flattenJsonLd(value['@graph'],out);
        }
      }
      const nicheHints=extractNicheHints();
      function storageGet(key){
        return new Promise(resolve=>{
          if(typeof chrome!=='undefined'&&chrome.storage?.local){
            try{
              chrome.storage.local.get(key,result=>{
                if(chrome.runtime?.lastError){
                  resolve(null);return;
                }
                resolve(result?.[key]||null);
              });return;
            }catch(error){
            }
          }
          try{
            const raw=localStorage.getItem(key);resolve(raw?JSON.parse(raw):null);
          }catch(error){
            resolve(null);
          }
        });
      }
      function storageSet(key,value){
        return new Promise((resolve,reject)=>{
          if(typeof chrome!=='undefined'&&chrome.storage?.local){
            try{
              chrome.storage.local.set({[key]:value},()=>{
                if(chrome.runtime?.lastError){
                  reject(new Error(chrome.runtime.lastError.message));return;
                }
                resolve();
              });return;
            }catch(error){
            }
          }
          try{
            localStorage.setItem(key,JSON.stringify(value));resolve();
          }catch(error){
            reject(error);
          }
        });
      }
      async function loadModel(){
        const stored=await storageGet(STORAGE_KEY);
        if(stored&&typeof stored==='object'){
          model={version:2,prospects:Array.isArray(stored.prospects)?stored.prospects.map(normalizeProspect).filter(Boolean):[],updatedAt:stored.updatedAt||''};
        }
      }
      function scheduleSave(){
        clearTimeout(saveTimer);
        saveTimer=setTimeout(saveModel,SAVE_DEBOUNCE_MS);
      }
      async function saveModel(){
        clearTimeout(saveTimer);
        model.updatedAt=new Date().toISOString();
        try{
          await storageSet(STORAGE_KEY,model);
          saveState.textContent=`Saved · ${new Date(model.updatedAt).toLocaleTimeString()}`;
          saveState.style.color='var(--gdi-success)';
        }catch(error){
          saveState.textContent='Save failed';
          saveState.style.color='var(--gdi-error)';
        }
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'88vh',minHeight:'670px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('📚 Resource Page Prospector Pro','Generate focused resource-page searches, review results manually, and track qualified link prospects.','var(--gdi-primary-gradient)'));
      const tabBar=GDI.createElement('div',{styles:{display:'flex',gap:'3px',padding:'0 12px 8px',flexShrink:'0'}});
      const tabs=[['queries','🔎 Search Queries'],['prospects','🎯 Prospect Workspace']];
      const tabButtons={};
      const tabPanels={};
      tabs.forEach(([id,label])=>{
        const button=document.createElement('button');button.type='button';button.textContent=label;button.style.cssText=['padding:8px 10px','border:1px solid var(--gdi-border)','border-radius:8px',
        'background:var(--gdi-surface-secondary)','color:var(--gdi-text-secondary)','font:800 9px system-ui,sans-serif','cursor:pointer'].join(';');button.addEventListener('click',()=>activateTab(id));tabButtons[id]=button;tabBar.appendChild(button)
        ;
      });
      content.appendChild(tabBar);
      const body=GDI.createElement('div',{styles:{flex:'1',minHeight:'0',overflow:'hidden'}});
      content.appendChild(body);
      const queryPanel=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'9px',height:'100%',overflowY:'auto',padding:'0 12px 12px'},attrs:{className:'gdi-scrollbar'}});
      tabPanels.queries=queryPanel;
      body.appendChild(queryPanel);
      const queryNotice=GDI.createElement('div',{styles:{padding:'8px 9px',border:'1px solid var(--gdi-primary)',borderRadius:'8px',background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',
      fontSize:'8px',lineHeight:'1.45'},text:'Search queries are discovery aids. Review each result for topical fit, editorial quality, outbound-link policy, and whether outreach is appropriate before adding it as a prospect.'});
      queryPanel.appendChild(queryNotice);
      const configCard=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      configCard.appendChild(GDI.createElement('strong',{styles:{display:'block',marginBottom:'8px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:'⚙️ Search Configuration'}));
      const configGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(250px,1.3fr) minmax(190px,.8fr) minmax(170px,.7fr)',gap:'8px'}});
      const nicheInput=makeTextarea(nicheHints.join('\n'),'One niche/topic per line\ncybersecurity\nnetwork security',4);
      const locationInput=makeTextarea('','Optional location modifiers\nTexas\nAustin\nUnited Kingdom',4);
      const domainFilter=makeSelect(DOMAIN_FILTERS);
      configGrid.append(field('Target niches / topics',nicheInput,'One niche per line. Multiple niches generate separate query sets.'),field('Optional locations',locationInput,'When supplied, location variants are generated in addition to non-location queries.')
      ,field('Domain filter',domainFilter,'Optional site: filter appended to every query.'));
      configCard.appendChild(configGrid);
      const exclusionGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(220px,1fr))',gap:'8px',marginTop:'8px'}});
      const includeDomainInput=makeTextarea('','Optional required domains, one per line\nexample.edu\nexample.org',3);
      const excludeDomainInput=makeTextarea(CURRENT_DOMAIN,'Domains to exclude\nfacebook.com\npinterest.com',3);
      exclusionGrid.append(field('Required domains (optional)',includeDomainInput,'Each domain creates a site:domain variant. Leave blank to use the selected domain filter.'),field('Exclude domains',
      excludeDomainInput,'Adds -site:domain operators. Your own domain is excluded by default.'));
      configCard.appendChild(exclusionGrid);
      queryPanel.appendChild(configCard);
      const groupsCard=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      groupsCard.appendChild(GDI.createElement('strong',{styles:{display:'block',marginBottom:'7px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:'🧩 Query Footprints'}));
      const groupGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:'6px'}});
      const groupChecks=new Map();
      QUERY_GROUPS.forEach(group=>{
        const check=makeCheck(`${group.icon} ${group.name}`,group.enabled,`${group.templates.length} patterns`);groupChecks.set(group.id,check.input);check.input.addEventListener('change',scheduleQueryGeneration);groupGrid.appendChild(check.wrapper)
        ;
      });
      groupsCard.appendChild(groupGrid);
      queryPanel.appendChild(groupsCard);
      const queryControlCard=GDI.createElement('section',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const queryControls=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(220px,1fr) minmax(160px,.45fr) minmax(130px,.35fr) auto auto',gap:'6px',alignItems:'end'}});
      const querySearch=makeInput('search','','Filter queries…');
      const groupFilter=makeSelect([['all','All groups']]);
      const scoreFilter=makeSelect([['0','Any score'],['85','Score ≥ 85'],['90','Score ≥ 90'],['95','Score ≥ 95']]);
      const selectShownBtn=GDI.createButton('☑ Select Shown',()=>{
        filteredQueries.forEach(row=>selectedQueryKeys.add(row.key));renderQueryTable();
      },{variant:'secondary',size:'sm',fullWidth:false});
      const clearQuerySelectionBtn=GDI.createButton('☐ Clear',()=>{
        selectedQueryKeys.clear();renderQueryTable();
      },{variant:'secondary',size:'sm',fullWidth:false});
      queryControls.append(querySearch,groupFilter,scoreFilter,selectShownBtn,clearQuerySelectionBtn);
      queryControlCard.appendChild(queryControls);
      queryPanel.appendChild(queryControlCard);
      const queryStats=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(110px,1fr))',gap:'7px'}});
      queryPanel.appendChild(queryStats);
      const queryActionBar=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap'}});
      const queryActionLeft=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const regenerateBtn=GDI.createButton('↻ Generate Queries',generateQueries,{variant:'primary',size:'sm',fullWidth:false});
      const openSelectedBtn=GDI.createButton('↗ Open Selected',openSelectedQueries,{variant:'secondary',size:'sm',fullWidth:false});
      queryActionLeft.append(regenerateBtn,openSelectedBtn);
      const queryActionRight=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const copyQueriesBtn=GDI.createButton('📋 Copy Shown',()=>{
        if(!filteredQueries.length){
          toast('No queries to copy.','warning');return;
        }
        copyText(filteredQueries.map(row=>row.query).join('\n'),`${filteredQueries.length} queries copied.`);
      },{variant:'secondary',size:'sm',fullWidth:false});
      const exportQueriesBtn=GDI.createButton('⬇ Query CSV',exportQueriesCsv,{variant:'secondary',size:'sm',fullWidth:false});
      queryActionRight.append(copyQueriesBtn,exportQueriesBtn);
      queryActionBar.append(queryActionLeft,queryActionRight);
      queryPanel.appendChild(queryActionBar);
      const queryTableContainer=GDI.createElement('div',{styles:{minHeight:'340px',overflowX:'auto',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'},
      attrs:{className:'gdi-scrollbar'}});
      queryPanel.appendChild(queryTableContainer);
      const prospectPanel=GDI.createElement('div',{styles:{display:'none',flexDirection:'column',gap:'9px',height:'100%',overflowY:'auto',padding:'0 12px 12px'},attrs:{className:'gdi-scrollbar'}});
      tabPanels.prospects=prospectPanel;
      body.appendChild(prospectPanel);
      const prospectNotice=GDI.createElement('div',{styles:{padding:'8px 9px',border:'1px solid var(--gdi-warning)',borderRadius:'8px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',
      fontSize:'8px',lineHeight:'1.45'},text:'Prospects are manual records. Add a URL only after reviewing the page. Qualification is your editorial judgment; this tool does not calculate domain authority or guarantee link placement.'});
      prospectPanel.appendChild(prospectNotice);
      const addProspectCard=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      addProspectCard.appendChild(GDI.createElement('strong',{styles:{display:'block',marginBottom:'8px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:'➕ Add Prospect'}));
      const prospectInputGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(240px,1.2fr) minmax(200px,1fr) minmax(180px,.8fr)',gap:'7px'}});
      const prospectUrlInput=makeInput('url','','https://example.org/resources');
      const prospectTitleInput=makeInput('text','','Page title / site name');
      const prospectContactInput=makeInput('text','','Contact email or page');
      prospectInputGrid.append(field('Prospect URL',prospectUrlInput),field('Title / site',prospectTitleInput),field('Contact',prospectContactInput));
      addProspectCard.appendChild(prospectInputGrid);
      const addProspectRow=GDI.createElement('div',{styles:{display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',marginTop:'7px'}});
      const addProspectBtn=GDI.createButton('Add Prospect',addProspectFromInputs,{variant:'primary',size:'sm',fullWidth:false});
      const importUrlsBtn=GDI.createButton('⬆ Import URL List',openUrlImportDialog,{variant:'secondary',size:'sm',fullWidth:false});
      addProspectRow.append(addProspectBtn,importUrlsBtn);
      addProspectCard.appendChild(addProspectRow);
      prospectPanel.appendChild(addProspectCard);
      const prospectStats=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(110px,1fr))',gap:'7px'}});
      prospectPanel.appendChild(prospectStats);
      const prospectFilterCard=GDI.createElement('section',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const prospectFilterGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(220px,1fr) minmax(150px,.5fr) minmax(150px,.5fr)',gap:'6px'}});
      const prospectSearch=makeInput('search','','Filter prospects…');
      const prospectStatusFilter=makeSelect([['All','All statuses'],...PROSPECT_STATUSES]);
      const prospectQualificationFilter=makeSelect([['All','All qualifications'],...QUALIFICATION_OPTIONS]);
      prospectFilterGrid.append(prospectSearch,prospectStatusFilter,prospectQualificationFilter);
      prospectFilterCard.appendChild(prospectFilterGrid);
      prospectPanel.appendChild(prospectFilterCard);
      const prospectActions=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap'}});
      const saveState=GDI.createElement('span',{styles:{color:'var(--gdi-text-muted)',fontSize:'8px'},text:'Loading…'});
      const prospectExportButtons=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const prospectCsvBtn=GDI.createButton('⬇ Prospect CSV',exportProspectsCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const prospectJsonBtn=GDI.createButton('⬇ JSON Backup',exportProspectsJson,{variant:'secondary',size:'sm',fullWidth:false});
      prospectExportButtons.append(prospectCsvBtn,prospectJsonBtn);
      prospectActions.append(saveState,prospectExportButtons);
      prospectPanel.appendChild(prospectActions);
      const prospectTableContainer=GDI.createElement('div',{styles:{minHeight:'360px',overflowX:'auto',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'},
      attrs:{className:'gdi-scrollbar'}});
      prospectPanel.appendChild(prospectTableContainer);
      function activateTab(id){
        Object.entries(tabPanels).forEach(([panelId,panel])=>{
          panel.style.display=panelId===id?'flex':'none';
        });
        Object.entries(tabButtons).forEach(([buttonId,button])=>{
          const active=buttonId===id;button.style.background=active?'var(--gdi-primary-light)':'var(--gdi-surface-secondary)';button.style.borderColor=active?'var(--gdi-primary)':'var(--gdi-border)';button.style.color=active?'var(--gdi-primary)':'var(--gdi-text-secondary)';
        });
      }
      function scheduleQueryGeneration(){
        clearTimeout(renderTimer);
        renderTimer=setTimeout(generateQueries,220);
      }
      function getEnabledGroups(){
        return QUERY_GROUPS.filter(group=>groupChecks.get(group.id)?.checked);
      }
      function buildNegativeOperators(){
        return parseLines(excludeDomainInput.value).map(domain=>{
          const normalized=domain.replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/\/.*$/,'').trim();return normalized?`-site:${normalized}`:'';
        }).filter(Boolean).join(' ');
      }
      function getRequiredSiteVariants(){
        const explicit=parseLines(includeDomainInput.value).map(domain=>domain.replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/\/.*$/,'').trim()).filter(Boolean).map(domain=>`site:${domain}`);
        if(explicit.length){
          return uniqueStrings(explicit);
        }
        return[domainFilter.value||''];
      }
      function generateQueries(){
        const niches=parseLines(nicheInput.value);
        const locations=parseLines(locationInput.value);
        const groups=getEnabledGroups();
        const siteVariants=getRequiredSiteVariants();
        const negatives=buildNegativeOperators();
        const seen=new Map();
        const rows=[];
        const push=(group,template,niche,locationName,siteFilter)=>{
          if(rows.length>=MAX_QUERIES){
            return;
          }
          let query=template.query.replaceAll('{niche}',quoteNiche(niche)).replaceAll('{location}',clean(locationName));
          query=[query,locationName?`"${locationName.replace(/"/g,'')}"`:'',siteFilter,negatives].filter(Boolean).join(' ').replace(/\s+/g,' ').trim();
          const key=normalizeKey(query);
          if(!query||seen.has(key)){
            return;
          }
          const score=scoreQuery(group,template,{location:locationName,siteFilter,negatives});
          const row={key,groupId:group.id,group:group.name,icon:group.icon,footprint:template.name,niche,location:locationName||'',domainFilter:siteFilter||'',query,score,searchUrl:buildSearchUrl(query)};
          seen.set(key,row);
          rows.push(row);
        }
        ;
        niches.forEach(niche=>{
          groups.forEach(group=>{
            group.templates.forEach(template=>{
              siteVariants.forEach(siteFilter=>{
                push(group,template,niche,'',siteFilter);locations.forEach(locationName=>{
                  push(group,template,niche,locationName,siteFilter);
                });
              });
            });
          });
        });
        generatedQueries=rows;
        selectedQueryKeys=new Set(Array.from(selectedQueryKeys).filter(key=>seen.has(key)));
        renderGroupFilter();
        applyQueryFilters();
        if(rows.length>=MAX_QUERIES){
          toast(`Query generation was capped at ${MAX_QUERIES} unique searches.`,'warning');
        }
      }
      function quoteNiche(niche){
        const value=clean(niche).replace(/"/g,'');
        if(!value.includes(' ')){
          return value;
        }
        return`"${value}"`;
      }
      function scoreQuery(group,template,options){
        let score=group.baseScore;
        if(/"suggest a|submit a|add a resource/i.test(template.query)){
          score+=2;
        }
        if(/intitle:|inurl:/i.test(template.query)){
          score+=1;
        }
        if(options.siteFilter){
          score+=1;
        }
        if(options.location){
          score-=1;
        }
        if(options.negatives){
          score+=1;
        }
        return Math.max(50,Math.min(100,Math.round(score)));
      }
      function buildSearchUrl(query){
        return(`https://www.google.com/search?q=${encodeURIComponent(query)}`);
      }
      function renderGroupFilter(){
        const current=groupFilter.value||'all';
        const groups=Array.from(new Map(generatedQueries.map(row=>[row.groupId,`${row.icon} ${row.group}`])));
        groupFilter.innerHTML='';
        [['all','All groups'],...groups].forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;groupFilter.appendChild(option);
        });
        if(Array.from(groupFilter.options).some(option=>option.value===current)){
          groupFilter.value=current;
        }
      }
      function applyQueryFilters(){
        const query=normalizeKey(querySearch.value);
        const group=groupFilter.value||'all';
        const minimumScore=Number(scoreFilter.value)||0;
        filteredQueries=generatedQueries.filter(row=>{
          if(group!=='all'&&row.groupId!==group){
            return false;
          }
          if(row.score<minimumScore){
            return false;
          }
          if(query){
            const haystack=normalizeKey([row.query,row.group,row.footprint,row.niche,row.location,row.domainFilter].join(' '));if(!haystack.includes(query)){
              return false;
            }
          }
          return true;
        }).sort((a,b)=>b.score-a.score||a.query.localeCompare(b.query));
        renderQueryStats();
        renderQueryTable();
      }
      function renderQueryStats(){
        queryStats.innerHTML='';
        const niches=parseLines(nicheInput.value).length;
        const selected=selectedQueryKeys.size;
        const high=generatedQueries.filter(row=>row.score>=95).length;
        queryStats.append(statCard('Niches',niches),statCard('Generated',generatedQueries.length),statCard('Shown',filteredQueries.length),statCard('Score ≥ 95',high,'heuristic'),statCard('Selected',
        selected));
      }
      function statCard(label,value,note=''){
        const card=GDI.createElement('div',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface)'}});
        card.append(GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',fontWeight:'900',textTransform:'uppercase'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        color:'var(--gdi-text-primary)',fontSize:'17px',fontWeight:'900'},text:String(value)}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-muted)',fontSize:'7px'},text:note}));
        }
        return card;
      }
      function renderQueryTable(){
        queryTableContainer.innerHTML='';
        if(!filteredQueries.length){
          queryTableContainer.appendChild(emptyState(generatedQueries.length?'No generated queries match the current filters.':'Enter a niche and generate searches.'));
          return;
        }
        const table=document.createElement('table');
        table.style.cssText=['width:100%','min-width:1050px','border-collapse:collapse','font:8px/1.4 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const header=document.createElement('tr');
        ['','Group','Footprint','Score','Niche','Location','Search Query','Actions'].forEach(label=>{
          const th=document.createElement('th');th.textContent=label;th.style.cssText=['position:sticky','top:0','z-index:2','padding:7px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','font-size:7px','text-transform:uppercase','white-space:nowrap'].join(';');header.appendChild(th);
        });
        thead.appendChild(header);
        const tbody=document.createElement('tbody');
        filteredQueries.slice(0,1000).forEach(row=>{
          tbody.appendChild(createQueryRow(row));
        });
        table.append(thead,tbody);
        queryTableContainer.appendChild(table);
        if(filteredQueries.length>1000){
          queryTableContainer.appendChild(GDI.createElement('div',{styles:{padding:'8px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',fontSize:'8px'},text:`Showing 1,000 of ${filteredQueries.length} rows. Copy/export includes all matching queries.`})
          );
        }
      }
      function createQueryRow(row){
        const tr=document.createElement('tr');
        tr.style.borderBottom='1px solid var(--gdi-border)';
        if(selectedQueryKeys.has(row.key)){
          tr.style.background='var(--gdi-primary-light)';
        }
        const checkCell=tableCell();
        const checkbox=document.createElement('input');
        checkbox.type='checkbox';
        checkbox.checked=selectedQueryKeys.has(row.key);
        checkbox.style.accentColor='var(--gdi-primary)';
        checkbox.addEventListener('change',()=>{
          if(checkbox.checked){
            selectedQueryKeys.add(row.key);
          }else{
            selectedQueryKeys.delete(row.key);
          }
          tr.style.background=checkbox.checked?'var(--gdi-primary-light)':'transparent';renderQueryStats();
        });
        checkCell.appendChild(checkbox);
        const groupCell=tableCell();
        groupCell.textContent=`${row.icon} ${row.group}`;
        const footprintCell=tableCell();
        footprintCell.textContent=row.footprint;
        const scoreCell=tableCell();
        scoreCell.appendChild(scoreBadge(row.score));
        const nicheCell=tableCell();
        nicheCell.textContent=row.niche;
        const locationCell=tableCell();
        locationCell.textContent=row.location||'—';
        const queryCell=tableCell();
        const queryCode=document.createElement('code');
        queryCode.textContent=row.query;
        queryCode.style.cssText='display:block;max-width:420px;color:var(--gdi-primary);font-size:8px;overflow-wrap:anywhere;';
        queryCell.appendChild(queryCode);
        const actionsCell=tableCell();
        const actions=GDI.createElement('div',{styles:{display:'flex',gap:'4px',whiteSpace:'nowrap'}});
        const copyBtn=GDI.createButton('Copy',()=>copyText(row.query,'Search query copied.'),{variant:'secondary',size:'sm',fullWidth:false});
        const searchBtn=GDI.createButton('Search ↗',()=>safeOpen(row.searchUrl),{variant:'primary',size:'sm',fullWidth:false});
        actions.append(copyBtn,searchBtn);
        actionsCell.appendChild(actions);
        [checkCell,groupCell,footprintCell,scoreCell,nicheCell,locationCell,queryCell,actionsCell].forEach(cell=>tr.appendChild(cell));
        return tr;
      }
      function scoreBadge(score){
        let bg='var(--gdi-surface-secondary)';
        let color='var(--gdi-text-muted)';
        if(score>=95){
          bg='var(--gdi-success-light)';
          color='var(--gdi-success)';
        }else if(score>=90){
          bg='var(--gdi-primary-light)';
          color='var(--gdi-primary)';
        }else if(score>=85){
          bg='var(--gdi-warning-light)';
          color='var(--gdi-warning)';
        }
        return GDI.createElement('span',{attrs:{title:'Heuristic query quality score; not SEO authority or success probability.'},styles:{display:'inline-block',padding:'3px 6px',borderRadius:'999px',
        background:bg,color,fontSize:'8px',fontWeight:'900'},text:String(score)});
      }
      function openSelectedQueries(){
        const selected=generatedQueries.filter(row=>selectedQueryKeys.has(row.key));
        if(!selected.length){
          toast('Select one or more search queries first.','warning');
          return;
        }
        if(selected.length>MAX_BATCH_OPEN){
          toast(`Select at most ${MAX_BATCH_OPEN} queries for one batch to avoid popup overload.`,'warning');
          return;
        }
        if(!window.confirm(`Open ${selected.length} search ${selected.length===1?'':'es'} in new tabs?`)){
          return;
        }
        selected.forEach((row,index)=>{
          setTimeout(()=>safeOpen(row.searchUrl),index*220);
        });
      }
      function exportQueriesCsv(){
        if(!filteredQueries.length){
          toast('No queries to export.','warning');
          return;
        }
        const headers=['Group','Footprint','Heuristic Score','Niche','Location','Domain Filter','Search Query','Google URL'];
        const rows=filteredQueries.map(row=>[row.group,row.footprint,row.score,row.niche,row.location,row.domainFilter,row.query,row.searchUrl]);
        const csv=[headers,...rows].map(row=>row.map(csvEscape).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(CURRENT_DOMAIN)}-resource-search-queries.csv`);
        toast('Resource search-query CSV exported.','success');
      }
      function normalizeProspect(value){
        if(!value||typeof value!=='object'){
          return null;
        }
        const url=safeUrl(value.url);
        if(!url)return null;
        return{id:clean(value.id)||`prospect_ ${Date.now()}_ ${Math.random().toString(36).slice(2,8)}`,url,title:clean(value.title),domain:extractDomain(url),contact:clean(value.contact),sourceQuery:clean(value.sourceQuery),
        status:PROSPECT_STATUSES.some(([status])=>status===value.status)?value.status:'New',qualification:QUALIFICATION_OPTIONS.some(([quality])=>quality===value.qualification)?value.qualification:'Unknown',
        notes:clean(value.notes),addedAt:value.addedAt||new Date().toISOString(),lastChecked:clean(value.lastChecked)};
      }
      function extractDomain(url){
        try{
          return new URL(url).hostname.replace(/^www\./i,'').toLowerCase();
        }catch(error){
          return'';
        }
      }
      function prospectDuplicate(url){
        const normalized=safeUrl(url);
        if(!normalized){
          return null;
        }
        return model.prospects.find(prospect=>prospect.url===normalized)||null;
      }
      function addProspectFromInputs(){
        const url=safeUrl(prospectUrlInput.value);
        if(!url){
          toast('Enter a valid prospect URL.','warning');
          return;
        }
        const duplicate=prospectDuplicate(url);
        if(duplicate){
          toast('That prospect URL is already in the workspace.','warning');
          return;
        }
        model.prospects.unshift(normalizeProspect({url,title:prospectTitleInput.value,contact:prospectContactInput.value,status:'New',qualification:'Unknown',sourceQuery:'',notes:'',lastChecked:todayIso()}));
        prospectUrlInput.value='';
        prospectTitleInput.value='';
        prospectContactInput.value='';
        scheduleSave();
        renderProspects();
        toast('Prospect added.','success');
      }
      function openUrlImportDialog(){
        const wrap=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'8px'}});
        const textarea=makeTextarea('','Paste one prospect URL per line',10);
        const importButton=GDI.createButton('Import URLs',()=>{
          const urls=parseLines(textarea.value).map(safeUrl).filter(Boolean);if(!urls.length){
            toast('No valid URLs found.','warning');return;
          }
          let added=0;urls.forEach(url=>{
            if(prospectDuplicate(url)){
              return;
            }
            model.prospects.push(normalizeProspect({url,title:'',contact:'',sourceQuery:'',status:'New',qualification:'Unknown',notes:'',lastChecked:todayIso()}));added+=1;
          });scheduleSave();renderProspects();toast(`${added} prospect URL ${added===1?'':'s'} imported.`,'success');close?.();
        },{variant:'primary',size:'sm',fullWidth:false});
        wrap.append(textarea,importButton);
        const{close}=GDI.createModal('Import Prospect URLs',wrap,{width:'520px',maxWidth:'94vw'});
      }
      function filteredProspects(){
        const query=normalizeKey(prospectSearch.value);
        const status=prospectStatusFilter.value||'All';
        const qualification=prospectQualificationFilter.value||'All';
        return model.prospects.filter(prospect=>{
          if(status!=='All'&&prospect.status!==status){
            return false;
          }
          if(qualification!=='All'&&prospect.qualification!==qualification){
            return false;
          }
          if(query){
            const haystack=normalizeKey([prospect.url,prospect.domain,prospect.title,prospect.contact,prospect.sourceQuery,prospect.status,prospect.qualification,prospect.notes].join(' '));if(!haystack.includes(query)){
              return false;
            }
          }
          return true;
        }).sort((a,b)=>new Date(b.addedAt)-new Date(a.addedAt));
      }
      function renderProspectStats(){
        prospectStats.innerHTML='';
        const counts={Qualified:0,Outreach:0,Won:0,Rejected:0};
        model.prospects.forEach(prospect=>{
          if(counts[prospect.status]!==undefined){
            counts[prospect.status]+=1;
          }
        });
        const strong=model.prospects.filter(prospect=>prospect.qualification==='Strong').length;
        prospectStats.append(statCard('Prospects',model.prospects.length),statCard('Strong Fit',strong),statCard('Qualified',counts.Qualified),statCard('Outreach',counts.Outreach),statCard('Won',
        counts.Won),statCard('Rejected',counts.Rejected));
      }
      function renderProspects(){
        renderProspectStats();
        const rows=filteredProspects();
        prospectTableContainer.innerHTML='';
        if(!rows.length){
          prospectTableContainer.appendChild(emptyState(model.prospects.length?'No prospects match the current filters.':'No prospects saved yet. Review search results, then add promising resource pages here.'));
          return;
        }
        const table=document.createElement('table');
        table.style.cssText=['width:100%','min-width:1320px','border-collapse:collapse','font:8px/1.4 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const header=document.createElement('tr');
        ['Prospect','Qualification','Status','Contact','Source Query','Last Checked','Notes','Actions'].forEach(label=>{
          const th=document.createElement('th');th.textContent=label;th.style.cssText=['position:sticky','top:0','z-index:2','padding:7px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','font-size:7px','text-transform:uppercase','white-space:nowrap'].join(';');header.appendChild(th);
        });
        thead.appendChild(header);
        const tbody=document.createElement('tbody');
        rows.forEach(prospect=>{
          tbody.appendChild(createProspectRow(prospect));
        });
        table.append(thead,tbody);
        prospectTableContainer.appendChild(table);
      }
      function createProspectRow(prospect){
        const tr=document.createElement('tr');
        tr.style.borderBottom='1px solid var(--gdi-border)';
        const prospectCell=tableCell();
        const titleInput=makeInput('text',prospect.title,'Title / site');
        titleInput.style.width='220px';
        titleInput.addEventListener('input',()=>{
          prospect.title=titleInput.value;scheduleSave();
        });
        prospectCell.append(GDI.createElement('a',{attrs:{href:prospect.url,target:'_blank',rel:'noopener noreferrer'},styles:{display:'block',maxWidth:'240px',marginBottom:'5px',color:'var(--gdi-primary)',
        fontSize:'8px',fontWeight:'900',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:prospect.domain}),titleInput);
        const qualityCell=tableCell();
        const qualitySelect=makeSelect(QUALIFICATION_OPTIONS);
        qualitySelect.value=prospect.qualification;
        qualitySelect.style.width='135px';
        qualitySelect.addEventListener('change',()=>{
          prospect.qualification=qualitySelect.value;prospect.lastChecked=todayIso();scheduleSave();renderProspectStats();
        });
        qualityCell.appendChild(qualitySelect);
        const statusCell=tableCell();
        const statusSelect=makeSelect(PROSPECT_STATUSES);
        statusSelect.value=prospect.status;
        statusSelect.style.width='145px';
        statusSelect.addEventListener('change',()=>{
          prospect.status=statusSelect.value;prospect.lastChecked=todayIso();scheduleSave();renderProspectStats();
        });
        statusCell.appendChild(statusSelect);
        const contactCell=tableCell();
        const contactInput=makeInput('text',prospect.contact,'email / contact URL');
        contactInput.style.width='185px';
        contactInput.addEventListener('input',()=>{
          prospect.contact=contactInput.value;scheduleSave();
        });
        contactCell.appendChild(contactInput);
        const queryCell=tableCell();
        const sourceQueryInput=makeInput('text',prospect.sourceQuery,'Search query');
        sourceQueryInput.style.width='220px';
        sourceQueryInput.addEventListener('input',()=>{
          prospect.sourceQuery=sourceQueryInput.value;scheduleSave();
        });
        queryCell.appendChild(sourceQueryInput);
        const checkedCell=tableCell();
        const dateInput=makeInput('date',prospect.lastChecked);
        dateInput.style.width='125px';
        dateInput.addEventListener('change',()=>{
          prospect.lastChecked=dateInput.value;scheduleSave();
        });
        checkedCell.appendChild(dateInput);
        const notesCell=tableCell();
        const notes=document.createElement('textarea');
        notes.value=prospect.notes;
        notes.rows=2;
        notes.placeholder='Why it fits, outreach notes…';
        notes.style.cssText=['width:230px','box-sizing:border-box','padding:6px 7px','resize:vertical','border:1px solid var(--gdi-border)','border-radius:6px','background:var(--gdi-surface)',
        'color:var(--gdi-text-primary)','font:600 8px/1.35 system-ui,sans-serif','outline:none'].join(';');
        notes.addEventListener('input',()=>{
          prospect.notes=notes.value;scheduleSave();
        });
        notesCell.appendChild(notes);
        const actionCell=tableCell();
        const actionWrap=GDI.createElement('div',{styles:{display:'flex',gap:'4px',whiteSpace:'nowrap'}});
        const openBtn=GDI.createButton('Open ↗',()=>safeOpen(prospect.url),{variant:'secondary',size:'sm',fullWidth:false});
        const removeBtn=GDI.createButton('✕',()=>{
          if(!window.confirm(`Remove prospect ${prospect.domain}?`)){
            return;
          }
          model.prospects=model.prospects.filter(item=>item.id!==prospect.id);scheduleSave();renderProspects();
        },{variant:'danger',size:'sm',fullWidth:false});
        actionWrap.append(openBtn,removeBtn);
        actionCell.appendChild(actionWrap);
        [prospectCell,qualityCell,statusCell,contactCell,queryCell,checkedCell,notesCell,actionCell].forEach(cell=>tr.appendChild(cell));
        return tr;
      }
      function tableCell(){
        const td=document.createElement('td');
        td.style.cssText=['padding:7px','vertical-align:top','color:var(--gdi-text-secondary)','max-width:350px','overflow-wrap:anywhere'].join(';');
        return td;
      }
      function emptyState(message){
        return GDI.createElement('div',{styles:{padding:'44px 20px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'10px'},text:message});
      }
      function exportProspectsCsv(){
        if(!model.prospects.length){
          toast('No prospects to export.','warning');
          return;
        }
        const headers=['URL','Domain','Title','Qualification','Status','Contact','Source Query','Last Checked','Notes','Added At'];
        const rows=model.prospects.map(prospect=>[prospect.url,prospect.domain,prospect.title,prospect.qualification,prospect.status,prospect.contact,prospect.sourceQuery,prospect.lastChecked,
        prospect.notes,prospect.addedAt]);
        const csv=[headers,...rows].map(row=>row.map(csvEscape).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(CURRENT_DOMAIN)}-resource-prospects.csv`);
        toast('Prospect CSV exported.','success');
      }
      function exportProspectsJson(){
        const backup={...model,domain:CURRENT_DOMAIN,exportedAt:new Date().toISOString(),disclaimer:'Prospects are manually reviewed records. Qualification is not an authority metric or link guarantee.'};
        downloadBlob(new Blob([JSON.stringify(backup,null,2)],{type:'application/json;charset=utf-8'}),`${safeFilename(CURRENT_DOMAIN)}-resource-prospects.json`);
        toast('Prospect JSON backup exported.','success');
      }
      [nicheInput,locationInput,includeDomainInput,excludeDomainInput].forEach(control=>{
        control.addEventListener('input',scheduleQueryGeneration);
      });
      domainFilter.addEventListener('change',generateQueries);
      querySearch.addEventListener('input',applyQueryFilters);
      groupFilter.addEventListener('change',applyQueryFilters);
      scoreFilter.addEventListener('change',applyQueryFilters);
      prospectSearch.addEventListener('input',renderProspects);
      prospectStatusFilter.addEventListener('change',renderProspects);
      prospectQualificationFilter.addEventListener('change',renderProspects);
      GDI.createModal('Resource Page Prospector Pro',content,{width:'1220px',maxWidth:'96vw'});
      activateTab('queries');
      generateQueries();
      loadModel().then(()=>{
        renderProspects();saveState.textContent=model.updatedAt?`Saved · ${new Date(model.updatedAt).toLocaleString()}`:'Ready';saveState.style.color='var(--gdi-success)';
      }).catch(error=>{
        console.error('Resource prospect load error:',error);saveState.textContent='Load failed';saveState.style.color='var(--gdi-error)';
      });
    }
    function toolFindLocalKeywords(){
      const MAX_KEYWORDS=6000;
      const INPUT_DEBOUNCE_MS=220;
      const STOP_TITLE_PHRASES=new Set(['home','welcome','about','about us','contact','contact us','homepage']);
      const INTENT_GROUPS=[{id:'core',label:'Core Local',icon:'📍',enabled:true,baseScore:96,description:'Strong service + location combinations.',needsLocation:true,templates:['{service} {location}',
      '{service} in {location}','{location} {service}']},{id:'provider',label:'Provider / Company',icon:'🏢',enabled:true,baseScore:91,description:'Provider, company, contractor and specialist variants.',
      needsLocation:true,templates:['{service} company {location}','{service} provider {location}','{service} contractor {location}','{service} specialist {location}']},{id:'quality',label:'Best / Reviews',
      icon:'⭐',enabled:true,baseScore:84,description:'Comparison and reputation-oriented local queries.',needsLocation:true,templates:['best {service} {location}','top rated {service} {location}',
      'local {service} {location}','{service} reviews {location}']},{id:'nearby',label:'Near Me / Nearby',icon:'🧭',enabled:true,baseScore:94,description:'Proximity queries; universal variants are generated once per service.',
      needsLocation:false,templates:['{service} near me','{service} nearby','closest {service}','best {service} near me']},{id:'near-location',label:'Near Location',icon:'📌',enabled:true,
      baseScore:90,description:'Proximity phrasing tied to a named location.',needsLocation:true,templates:['{service} near {location}','{service} around {location}','{service} close to {location}']},
      {id:'quote',label:'Quote / Estimate',icon:'🧾',enabled:true,baseScore:92,description:'High-conversion quote and estimate language.',needsLocation:true,templates:['{service} quote {location}',
      '{service} estimate {location}','free {service} quote {location}','get {service} quote {location}']},{id:'price',label:'Cost / Price',icon:'💰',enabled:true,baseScore:87,description:'Pricing research with local intent.',
      needsLocation:true,templates:['{service} cost {location}','{service} price {location}','cost of {service} in {location}','affordable {service} {location}']},{id:'urgent',label:'Urgent / Emergency',
      icon:'🚨',enabled:false,baseScore:95,description:'Enable only when urgent or emergency service is genuinely offered.',needsLocation:true,templates:['emergency {service} {location}',
      '24 hour {service} {location}','same day {service} {location}','{service} open now {location}']},{id:'commercial',label:'Commercial / B2B',icon:'🏭',enabled:false,baseScore:89,description:'Enable only for services actually sold to businesses.',
      needsLocation:true,templates:['commercial {service} {location}','{service} for businesses {location}','business {service} {location}','industrial {service} {location}']},{id:'residential',
      label:'Residential',icon:'🏠',enabled:false,baseScore:88,description:'Residential/homeowner variants.',needsLocation:true,templates:['residential {service} {location}','home {service} {location}',
      '{service} for homeowners {location}']}];
      let generatedRows=[];
      let filteredRows=[];
      let generationTimer=null;
      let selectedKeys=new Set();
      let currentSort='score';
      const clean=value=>String(value??'').replace(/\u00A0/g,' ').replace(/\s+/g,' ').trim();
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function normalizeKey(value){
        return clean(value).toLocaleLowerCase();
      }
      function titleCaseLoose(value){
        return clean(value).split(' ').map(word=>{
          if(/^[A-Z]{2,3}$/.test(word)){
            return word;
          }
          return(word.charAt(0).toUpperCase()+word.slice(1));
        }).join(' ');
      }
      function uniqueStrings(values){
        const map=new Map();
        values.forEach(value=>{
          const cleaned=clean(value);if(!cleaned)return;const key=normalizeKey(cleaned);if(!map.has(key)){
            map.set(key,cleaned);
          }
        });
        return Array.from(map.values());
      }
      function parseLines(value){
        return uniqueStrings(String(value||'').split(/\r?\n|;/).map(item=>clean(item)).filter(Boolean));
      }
      function makeNativeInput(type='text',value='',placeholder=''){
        const input=document.createElement('input');
        input.type=type;
        input.value=value;
        input.placeholder=placeholder;
        input.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        return input;
      }
      function makeNativeSelect(options){
        const select=document.createElement('select');
        select.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        options.forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
        });
        return select;
      }
      function makeTextarea(value='',placeholder='',rows=5){
        const textarea=document.createElement('textarea');
        textarea.value=value;
        textarea.placeholder=placeholder;
        textarea.rows=rows;
        textarea.spellcheck=false;
        textarea.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','resize:vertical','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface)',
        'color:var(--gdi-text-primary)','font:600 10px/1.45 system-ui,sans-serif','outline:none'].join(';');
        return textarea;
      }
      function field(label,control,hint=''){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        wrapper.appendChild(control);
        if(hint){
          wrapper.appendChild(GDI.createElement('span',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.35'},text:hint}));
        }
        return wrapper;
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function csvEscape(value){
        return(`"${String(value??'').replace(/"/g,'""')}"`);
      }
      function safeFilename(value){
        return String(value||'local-keywords').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90)||'local-keywords';
      }
      function slugify(value){
        return clean(value).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90);
      }
      async function copyText(value,message){
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(value);
          }else{
            await navigator.clipboard.writeText(value);
          }
          toast(message||'Copied.','success');
        }catch(error){
          toast('Could not copy to the clipboard.','error');
        }
      }
      function safeOpenGoogle(keyword){
        const query=clean(keyword);
        if(!query)return;
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`,'_blank','noopener,noreferrer');
      }
      function extractDefaults(){
        const schema=extractSchemaHints();
        const title=clean(document.title);
        const h1=clean(document.querySelector('h1')?.textContent);
        const description=clean(document.querySelector('meta[name="description"]')?.getAttribute('content'));
        const serviceCandidates=[...schema.services,h1,title.split(/\s+[|–—-]\s+/)[0]].map(value=>clean(value)).filter(value=>{
          if(!value)return false;return(!STOP_TITLE_PHRASES.has(normalizeKey(value))&&value.length<=100);
        });
        const services=uniqueStrings(serviceCandidates).slice(0,5);
        const locationCandidates=[...schema.locations,clean(document.querySelector('meta[name="geo.placename"]')?.getAttribute('content'))];
        const locations=uniqueStrings(locationCandidates).slice(0,8);
        return{services:services.length?services:[clean(location.hostname.replace(/^www\./i,'').split('.')[0].replace(/[-_]+/g,' '))||'service'],locations,description};
      }
      function extractSchemaHints(){
        const nodes=[];
        document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{
          try{
            flattenJsonLd(JSON.parse(script.textContent||''),nodes);
          }catch(error){
          }
        });
        const services=[];
        const locations=[];
        nodes.forEach(node=>{
          const types=Array.isArray(node['@type'])?node['@type']:[node['@type']];const typeText=types.join(' ').toLowerCase();if(typeText.includes('service')&&node.name){
            services.push(node.name);
          }
          if(node.serviceType){
            if(Array.isArray(node.serviceType)){
              services.push(...node.serviceType);
            }else{
              services.push(node.serviceType);
            }
          }
          if(Array.isArray(node.knowsAbout)){
            services.push(...node.knowsAbout.filter(item=>typeof item==='string').slice(0,8));
          }
          collectOffers(node,services);collectAreaServed(node.areaServed,locations);const address=node.address&&typeof node.address==='object'?node.address:null;if(address){
            const city=clean(address.addressLocality);const region=clean(address.addressRegion);if(city&&region){
              locations.push(`${city}, ${region}`);
            }else if(city){
              locations.push(city);
            }
          }
        });
        return{services:uniqueStrings(services.map(value=>typeof value==='string'?value:'')),locations:uniqueStrings(locations)};
      }
      function flattenJsonLd(value,out){
        if(!value)return;
        if(Array.isArray(value)){
          value.forEach(item=>flattenJsonLd(item,out));
          return;
        }
        if(typeof value!=='object'){
          return;
        }
        if(value['@type']){
          out.push(value);
        }
        if(value['@graph']){
          flattenJsonLd(value['@graph'],out);
        }
        if(value.mainEntity){
          flattenJsonLd(value.mainEntity,out);
        }
        if(value.itemListElement){
          flattenJsonLd(value.itemListElement,out);
        }
      }
      function collectOffers(node,services){
        const offers=node.offers||node.makesOffer;
        if(!offers)return;
        const list=Array.isArray(offers)?offers:[offers];
        list.forEach(offer=>{
          if(typeof offer!=='object'||!offer){
            return;
          }
          if(offer.name){
            services.push(offer.name);
          }
          if(offer.itemOffered){
            const item=offer.itemOffered;if(typeof item==='string'){
              services.push(item);
            }else if(item?.name){
              services.push(item.name);
            }
          }
        });
      }
      function collectAreaServed(areaServed,locations){
        if(!areaServed)return;
        const list=Array.isArray(areaServed)?areaServed:[areaServed];
        list.forEach(area=>{
          if(typeof area==='string'){
            locations.push(area);return;
          }
          if(!area||typeof area!=='object'){
            return;
          }
          if(area.name){
            locations.push(area.name);
          }
          const address=area.address;if(address&&typeof address==='object'){
            const city=clean(address.addressLocality);const region=clean(address.addressRegion);if(city&&region){
              locations.push(`${city}, ${region}`);
            }else if(city){
              locations.push(city);
            }
          }
        });
      }
      const defaults=extractDefaults();
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'87vh',minHeight:'650px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('📍 Local Keyword Builder Pro','Build service × location keyword sets by search intent, with heuristic local-intent scoring and campaign-ready exports.',
      'var(--gdi-primary-gradient)'));
      const scroll=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'9px',flex:'1',minHeight:'0',overflowY:'auto',padding:'0 12px 12px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(scroll);
      const notice=GDI.createElement('div',{styles:{padding:'8px 9px',border:'1px solid var(--gdi-primary)',borderRadius:'8px',background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',
      fontSize:'8px',lineHeight:'1.45'},text:'Intent Score is a heuristic based on phrase structure and local/commercial intent. It is not search volume, CPC, competition, keyword difficulty or ranking probability.'});
      scroll.appendChild(notice);
      const inputCard=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      const inputHeader=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',marginBottom:'8px'}});
      inputHeader.appendChild(GDI.createElement('strong',{styles:{color:'var(--gdi-text-primary)',fontSize:'10px'},text:'🔧 Services & Locations'}));
      const extractBtn=GDI.createButton('↻ Re-extract from Page',()=>{
        const fresh=extractDefaults();serviceInput.value=fresh.services.join('\n');locationInput.value=fresh.locations.join('\n');scheduleGenerate();toast('Service/location hints refreshed from the current page.',
        'success');
      },{variant:'secondary',size:'sm',fullWidth:false});
      inputHeader.appendChild(extractBtn);
      inputCard.appendChild(inputHeader);
      const inputGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(270px,1fr))',gap:'8px'}});
      const serviceInput=makeTextarea(defaults.services.join('\n'),'One service per line\nplumber\nwater heater repair\ndrain cleaning',5);
      const locationInput=makeTextarea(defaults.locations.join('\n'),'One location per line\nAustin, TX\nRound Rock, TX\nCedar Park, TX',5);
      inputGrid.append(field('Main services / topics',serviceInput,'Use one service per line. Semicolons are also supported. Commas are preserved inside phrases.'),field('Target locations',
      locationInput,'Use one city, neighborhood or service area per line. “City, ST” stays intact.'));
      inputCard.appendChild(inputGrid);
      scroll.appendChild(inputCard);
      const intentCard=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      intentCard.appendChild(GDI.createElement('strong',{styles:{display:'block',marginBottom:'7px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:'🎯 Intent Groups'}));
      const intentGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'6px'}});
      const intentCheckboxes=new Map();
      INTENT_GROUPS.forEach(group=>{
        const label=GDI.createElement('label',{styles:{display:'flex',gap:'7px',alignItems:'flex-start',padding:'7px 8px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)',
        cursor:'pointer'}});const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.checked=group.enabled;checkbox.style.accentColor='var(--gdi-primary)';checkbox.addEventListener('change',
        scheduleGenerate);intentCheckboxes.set(group.id,checkbox);const text=GDI.createElement('div',{styles:{minWidth:'0'}});text.append(GDI.createElement('div',{styles:{color:'var(--gdi-text-primary)',
        fontSize:'8px',fontWeight:'900'},text:`${group.icon} ${group.label}`}),GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.35'},
        text:group.description}));label.append(checkbox,text);intentGrid.appendChild(label);
      });
      intentCard.appendChild(intentGrid);
      scroll.appendChild(intentCard);
      const advancedCard=GDI.createElement('details',{styles:{padding:'9px 10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      const summary=document.createElement('summary');
      summary.textContent='⚙️ Advanced modifiers & landing-page options';
      summary.style.cssText='cursor:pointer;font:900 9px system-ui,sans-serif;color:var(--gdi-text-primary);';
      advancedCard.appendChild(summary);
      const advancedGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(3,minmax(170px,1fr))',gap:'7px',marginTop:'9px'}});
      const customPrefixInput=makeTextarea('','Custom prefixes, one per line\nlicensed\ncertified\nfamily owned',3);
      const customSuffixInput=makeTextarea('','Custom suffixes, one per line\nservices\ncompany\nspecialists',3);
      const slugPrefixInput=makeNativeInput('text','','e.g. services');
      advancedGrid.append(field('Custom prefixes',customPrefixInput,'Each prefix generates “prefix + service + location”.'),field('Custom suffixes',customSuffixInput,'Each suffix generates “service + suffix + location”.'),
      field('Suggested URL prefix',slugPrefixInput,'Optional. Example: services → /services/city/service/'));
      advancedCard.appendChild(advancedGrid);
      const advancedChecks=GDI.createElement('div',{styles:{display:'flex',gap:'12px',flexWrap:'wrap',marginTop:'8px'}});
      const lowercaseCheck=makeCheck('Lowercase generated keywords',true);
      const cityFirstCheck=makeCheck('Include city-first core variant',true);
      const locationShortCheck=makeCheck('Also derive city-only from “City, ST”',false);
      [lowercaseCheck.input,cityFirstCheck.input,locationShortCheck.input].forEach(input=>input.addEventListener('change',scheduleGenerate));
      advancedChecks.append(lowercaseCheck.wrapper,cityFirstCheck.wrapper,locationShortCheck.wrapper);
      advancedCard.appendChild(advancedChecks);
      scroll.appendChild(advancedCard);
      const statsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(105px,1fr))',gap:'7px'}});
      scroll.appendChild(statsGrid);
      const filterCard=GDI.createElement('section',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const filterGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(220px,1fr) minmax(130px,.45fr) minmax(125px,.4fr) minmax(135px,.45fr) auto',gap:'6px',alignItems:'end'}});
      const resultSearch=makeNativeInput('search','','Filter generated keywords…');
      const intentFilter=makeNativeSelect([['all','All intents']]);
      const scoreFilter=makeNativeSelect([['0','Any score'],['80','Score ≥ 80'],['85','Score ≥ 85'],['90','Score ≥ 90'],['95','Score ≥ 95']]);
      const sortSelect=makeNativeSelect([['score','Highest score'],['keyword','Keyword A–Z'],['service','Service A–Z'],['location','Location A–Z'],['intent','Intent']]);
      const selectVisibleBtn=GDI.createButton('☑ Select Shown',()=>{
        filteredRows.forEach(row=>selectedKeys.add(row.key));renderResults();
      },{variant:'secondary',size:'sm',fullWidth:false});
      filterGrid.append(resultSearch,intentFilter,scoreFilter,sortSelect,selectVisibleBtn);
      filterCard.appendChild(filterGrid);
      scroll.appendChild(filterCard);
      const actionBar=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap'}});
      const actionLeft=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const generateBtn=GDI.createButton('↻ Generate',generate,{variant:'primary',size:'sm',fullWidth:false});
      const clearSelectionBtn=GDI.createButton('☐ Clear Selection',()=>{
        selectedKeys.clear();renderResults();
      },{variant:'secondary',size:'sm',fullWidth:false});
      actionLeft.append(generateBtn,clearSelectionBtn);
      const actionRight=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const copySelectedBtn=GDI.createButton('📋 Copy Selected',copySelected,{variant:'primary',size:'sm',fullWidth:false});
      const copyAllBtn=GDI.createButton('📋 Copy All',copyAll,{variant:'secondary',size:'sm',fullWidth:false});
      const csvBtn=GDI.createButton('⬇ CSV',exportCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const jsonBtn=GDI.createButton('⬇ JSON',exportJson,{variant:'secondary',size:'sm',fullWidth:false});
      actionRight.append(copySelectedBtn,copyAllBtn,csvBtn,jsonBtn);
      actionBar.append(actionLeft,actionRight);
      scroll.appendChild(actionBar);
      const resultsContainer=GDI.createElement('div',{styles:{minHeight:'360px',overflowX:'auto',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'},
      attrs:{className:'gdi-scrollbar'}});
      scroll.appendChild(resultsContainer);
      function makeCheck(label,checked){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',gap:'5px',alignItems:'center',color:'var(--gdi-text-secondary)',fontSize:'8px',fontWeight:'800',cursor:'pointer'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=Boolean(checked);
        input.style.accentColor='var(--gdi-primary)';
        wrapper.append(input,document.createTextNode(label));
        return{wrapper,input};
      }
      function statCard(label,value,note=''){
        const card=GDI.createElement('div',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface)'}});
        card.append(GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',fontWeight:'900',textTransform:'uppercase'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        color:'var(--gdi-text-primary)',fontSize:'17px',fontWeight:'900'},text:String(value)}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-muted)',fontSize:'7px'},text:note}));
        }
        return card;
      }
      function scheduleGenerate(){
        clearTimeout(generationTimer);
        generationTimer=setTimeout(generate,INPUT_DEBOUNCE_MS);
      }
      function getServices(){
        return parseLines(serviceInput.value);
      }
      function getLocations(){
        const locations=parseLines(locationInput.value);
        if(!locationShortCheck.input.checked){
          return locations;
        }
        const derived=[...locations];
        locations.forEach(locationName=>{
          if(locationName.includes(',')){
            const city=clean(locationName.split(',')[0]);if(city){
              derived.push(city);
            }
          }
        });
        return uniqueStrings(derived);
      }
      function enabledGroups(){
        return INTENT_GROUPS.filter(group=>intentCheckboxes.get(group.id)?.checked);
      }
      function generate(){
        const services=getServices();
        const locations=getLocations();
        const groups=enabledGroups();
        selectedKeys=new Set(Array.from(selectedKeys));
        if(!services.length){
          generatedRows=[];
          filteredRows=[];
          renderStats();
          renderIntentFilter();
          renderResults();
          toast('Enter at least one service.','warning');
          return;
        }
        const rows=[];
        const seen=new Map();
        let capped=false;
        const pushRow=(keyword,service,locationName,group,template,source='built-in')=>{
          if(rows.length>=MAX_KEYWORDS){
            capped=true;
            return false;
          }
          let finalKeyword=clean(keyword).replace(/\s+([,.;:!?])/g,'$1');
          if(lowercaseCheck.input.checked){
            finalKeyword=finalKeyword.toLocaleLowerCase();
          }
          if(!finalKeyword){
            return true;
          }
          const key=normalizeKey(finalKeyword);
          if(seen.has(key)){
            return true;
          }
          const scoreInfo=scoreKeyword({keyword:finalKeyword,service,location:locationName,group,source});
          const row={key,keyword:finalKeyword,service,location:locationName||'',intentId:group.id,intent:group.label,icon:group.icon,score:scoreInfo.score,scoreReason:scoreInfo.reason,source,
          template,slug:buildSuggestedSlug(service,locationName)};
          seen.set(key,row);
          rows.push(row);
          return true;
        }
        ;
        groups.forEach(group=>{
          if(capped)return;if(group.id==='nearby'){
            services.forEach(service=>{
              group.templates.forEach(template=>{
                pushRow(applyTemplate(template,service,''),service,'',group,template);
              });
            });return;
          }
          if(group.needsLocation&&!locations.length){
            return;
          }
          services.forEach(service=>{
            locations.forEach(locationName=>{
              group.templates.forEach(template=>{
                if(group.id==='core'&&template==='{location} {service}'&&!cityFirstCheck.input.checked){
                  return;
                }
                pushRow(applyTemplate(template,service,locationName),service,locationName,group,template);
              });
            });
          });
        });
        addCustomModifierRows(rows,seen,services,locations,pushRow);
        generatedRows=rows;
        selectedKeys=new Set(Array.from(selectedKeys).filter(key=>seen.has(key)));
        renderIntentFilter();
        applyFilters();
        if(capped){
          toast(`Generation was capped at ${MAX_KEYWORDS.toLocaleString()} unique keywords for browser performance.`,'warning');
        }
      }
      function applyTemplate(template,service,locationName){
        return clean(template.replaceAll('{service}',clean(service)).replaceAll('{location}',clean(locationName)));
      }
      function addCustomModifierRows(rows,seen,services,locations,pushRow){
        const prefixes=parseLines(customPrefixInput.value);
        const suffixes=parseLines(customSuffixInput.value);
        if(!prefixes.length&&!suffixes.length){
          return;
        }
        const customGroup={id:'custom',label:'Custom Modifier',icon:'🧩',baseScore:82};
        services.forEach(service=>{
          const targets=locations.length?locations:[''];targets.forEach(locationName=>{
            prefixes.forEach(prefix=>{
              pushRow(clean(`${prefix} ${service} ${locationName}`),service,locationName,customGroup,'{prefix} {service} {location}','custom-prefix');
            });suffixes.forEach(suffix=>{
              pushRow(clean(`${service} ${suffix} ${locationName}`),service,locationName,customGroup,'{service} {suffix} {location}','custom-suffix');
            });
          });
        });
      }
      function scoreKeyword({keyword,service,location,group,source}){
        let score=group.baseScore||80;
        const reasons=[`${group.label} base ${score}`];
        const normalizedKeyword=normalizeKey(keyword);
        if(location&&normalizedKeyword.includes(normalizeKey(location))){
          score+=2;
          reasons.push('+2 explicit location');
        }
        if(/\b(quote|estimate|book|appointment|emergency|24 hour|same day|open now)\b/i.test(keyword)){
          score+=2;
          reasons.push('+2 strong action/urgency');
        }
        if(/\b(best|top rated|reviews)\b/i.test(keyword)){
          score-=2;
          reasons.push('-2 comparison modifier');
        }
        if(/\b(cheap)\b/i.test(keyword)){
          score-=5;
          reasons.push('-5 low-price modifier');
        }
        const wordCount=clean(keyword).split(/\s+/).filter(Boolean).length;
        if(wordCount>=8){
          score-=4;
          reasons.push('-4 long phrase');
        }else if(wordCount>=6){
          score-=2;
          reasons.push('-2 longer phrase');
        }
        if(source.startsWith('custom')){
          score-=3;
          reasons.push('-3 custom modifier');
        }
        if(hasRepeatedPhraseTerms(service,location)){
          score-=6;
          reasons.push('-6 service/location overlap');
        }
        score=Math.max(50,Math.min(100,Math.round(score)));
        return{score,reason:reasons.join(' · ')};
      }
      function hasRepeatedPhraseTerms(service,locationName){
        if(!service||!locationName){
          return false;
        }
        const serviceWords=new Set(normalizeKey(service).split(/\s+/).filter(word=>word.length>3));
        return normalizeKey(locationName).split(/\s+/).some(word=>word.length>3&&serviceWords.has(word));
      }
      function buildSuggestedSlug(service,locationName){
        const prefix=slugify(slugPrefixInput.value);
        const serviceSlug=slugify(service);
        const locationSlug=slugify(locationName);
        const parts=[prefix,locationSlug,serviceSlug].filter(Boolean);
        if(!parts.length){
          return'/';
        }
        return(`/${parts.join('/')}/`);
      }
      function renderIntentFilter(){
        const current=intentFilter.value||'all';
        const intents=Array.from(new Map(generatedRows.map(row=>[row.intentId,`${row.icon} ${row.intent}`])));
        intentFilter.innerHTML='';
        [['all','All intents'],...intents].forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;intentFilter.appendChild(option);
        });
        if(Array.from(intentFilter.options).some(option=>option.value===current)){
          intentFilter.value=current;
        }
      }
      function applyFilters(){
        const query=normalizeKey(resultSearch.value);
        const intent=intentFilter.value||'all';
        const minimumScore=Number(scoreFilter.value)||0;
        filteredRows=generatedRows.filter(row=>{
          if(intent!=='all'&&row.intentId!==intent){
            return false;
          }
          if(row.score<minimumScore){
            return false;
          }
          if(query){
            const haystack=normalizeKey([row.keyword,row.service,row.location,row.intent,row.slug].join(' '));if(!haystack.includes(query)){
              return false;
            }
          }
          return true;
        });
        sortRows(filteredRows);
        renderStats();
        renderResults();
      }
      function sortRows(rows){
        const sort=sortSelect.value||currentSort;
        currentSort=sort;
        if(sort==='keyword'){
          rows.sort((a,b)=>a.keyword.localeCompare(b.keyword));
        }else if(sort==='service'){
          rows.sort((a,b)=>a.service.localeCompare(b.service)||b.score-a.score);
        }else if(sort==='location'){
          rows.sort((a,b)=>a.location.localeCompare(b.location)||b.score-a.score);
        }else if(sort==='intent'){
          rows.sort((a,b)=>a.intent.localeCompare(b.intent)||b.score-a.score);
        }else{
          rows.sort((a,b)=>b.score-a.score||a.keyword.localeCompare(b.keyword));
        }
      }
      function renderStats(){
        statsGrid.innerHTML='';
        const services=getServices();
        const locations=getLocations();
        const highIntent=generatedRows.filter(row=>row.score>=90).length;
        statsGrid.append(statCard('Services',services.length),statCard('Locations',locations.length),statCard('Unique Keywords',generatedRows.length.toLocaleString()),statCard('Shown',filteredRows.length.toLocaleString()),
        statCard('Score ≥ 90',highIntent.toLocaleString(),'heuristic'),statCard('Selected',selectedKeys.size.toLocaleString()));
      }
      function renderResults(){
        resultsContainer.innerHTML='';
        if(!filteredRows.length){
          resultsContainer.appendChild(GDI.createElement('div',{styles:{padding:'45px 20px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'10px'},text:generatedRows.length?'No keywords match the current filters.':'Enter services and generate keywords.'})
          );
          renderStats();
          return;
        }
        const table=document.createElement('table');
        table.style.cssText=['width:100%','min-width:1050px','border-collapse:collapse','font:8px/1.4 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const header=document.createElement('tr');
        ['','Keyword','Intent','Score','Service','Location','Suggested URL','Actions'].forEach(label=>{
          const th=document.createElement('th');th.textContent=label;th.style.cssText=['position:sticky','top:0','z-index:2','padding:7px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','font-size:7px','text-transform:uppercase','white-space:nowrap'].join(';');header.appendChild(th);
        });
        thead.appendChild(header);
        const tbody=document.createElement('tbody');
        filteredRows.slice(0,1500).forEach(row=>{
          tbody.appendChild(createResultRow(row));
        });
        table.append(thead,tbody);
        resultsContainer.appendChild(table);
        if(filteredRows.length>1500){
          resultsContainer.appendChild(GDI.createElement('div',{styles:{padding:'8px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',fontSize:'8px'},text:`Showing 1,500 of ${filteredRows.length.toLocaleString()} filtered rows for interface performance. Copy/export includes all matching rows.`})
          );
        }
        renderStats();
      }
      function createResultRow(row){
        const tr=document.createElement('tr');
        tr.style.borderBottom='1px solid var(--gdi-border)';
        if(selectedKeys.has(row.key)){
          tr.style.background='var(--gdi-primary-light)';
        }
        const checkCell=makeCell();
        const checkbox=document.createElement('input');
        checkbox.type='checkbox';
        checkbox.checked=selectedKeys.has(row.key);
        checkbox.style.accentColor='var(--gdi-primary)';
        checkbox.addEventListener('change',()=>{
          if(checkbox.checked){
            selectedKeys.add(row.key);
          }else{
            selectedKeys.delete(row.key);
          }
          renderStats();tr.style.background=checkbox.checked?'var(--gdi-primary-light)':'transparent';
        });
        checkCell.appendChild(checkbox);
        const keywordCell=makeCell();
        keywordCell.appendChild(GDI.createElement('div',{attrs:{title:row.keyword},styles:{maxWidth:'320px',color:'var(--gdi-text-primary)',fontSize:'9px',fontWeight:'800',overflow:'hidden',
        textOverflow:'ellipsis',whiteSpace:'nowrap'},text:row.keyword}));
        const intentCell=makeCell();
        intentCell.textContent=`${row.icon} ${row.intent}`;
        const scoreCell=makeCell();
        const badge=GDI.createElement('span',{attrs:{title:row.scoreReason},styles:{display:'inline-block',padding:'3px 6px',borderRadius:'999px',background:scoreBackground(row.score),color:scoreColor(row.score),
        fontSize:'8px',fontWeight:'900'},text:String(row.score)});
        scoreCell.appendChild(badge);
        const serviceCell=makeCell();
        serviceCell.textContent=row.service;
        const locationCell=makeCell();
        locationCell.textContent=row.location||'—';
        const slugCell=makeCell();
        const code=document.createElement('code');
        code.textContent=row.slug;
        code.style.cssText='font-size:7px;color:var(--gdi-text-muted);overflow-wrap:anywhere;';
        slugCell.appendChild(code);
        const actionsCell=makeCell();
        const actions=GDI.createElement('div',{styles:{display:'flex',gap:'4px',whiteSpace:'nowrap'}});
        const copyBtn=GDI.createButton('Copy',()=>copyText(row.keyword,'Keyword copied.'),{variant:'secondary',size:'sm',fullWidth:false});
        const serpBtn=GDI.createButton('SERP ↗',()=>safeOpenGoogle(row.keyword),{variant:'secondary',size:'sm',fullWidth:false});
        actions.append(copyBtn,serpBtn);
        actionsCell.appendChild(actions);
        [checkCell,keywordCell,intentCell,scoreCell,serviceCell,locationCell,slugCell,actionsCell].forEach(cell=>tr.appendChild(cell));
        return tr;
      }
      function makeCell(){
        const td=document.createElement('td');
        td.style.cssText=['padding:7px','vertical-align:middle','color:var(--gdi-text-secondary)','max-width:330px','overflow-wrap:anywhere'].join(';');
        return td;
      }
      function scoreBackground(score){
        if(score>=95){
          return'var(--gdi-success-light)';
        }
        if(score>=90){
          return'var(--gdi-primary-light)';
        }
        if(score>=80){
          return'var(--gdi-warning-light)';
        }
        return'var(--gdi-surface-secondary)';
      }
      function scoreColor(score){
        if(score>=95){
          return'var(--gdi-success)';
        }
        if(score>=90){
          return'var(--gdi-primary)';
        }
        if(score>=80){
          return'var(--gdi-warning)';
        }
        return'var(--gdi-text-muted)';
      }
      function rowsForSelection(){
        const selected=generatedRows.filter(row=>selectedKeys.has(row.key));
        return selected.length?selected:filteredRows;
      }
      async function copySelected(){
        const rows=generatedRows.filter(row=>selectedKeys.has(row.key));
        if(!rows.length){
          toast('Select one or more keywords first.','warning');
          return;
        }
        await copyText(rows.map(row=>row.keyword).join('\n'),`${rows.length.toLocaleString()} selected keywords copied.`);
      }
      async function copyAll(){
        if(!filteredRows.length){
          toast('There are no filtered keywords to copy.','warning');
          return;
        }
        await copyText(filteredRows.map(row=>row.keyword).join('\n'),`${filteredRows.length.toLocaleString()} keywords copied.`);
      }
      function exportCsv(){
        const rows=rowsForSelection();
        if(!rows.length){
          toast('There are no keywords to export.','warning');
          return;
        }
        const headers=['Keyword','Service','Location','Intent','Intent ID','Intent Score','Score Reason','Suggested URL','Template','Source'];
        const data=rows.map(row=>[row.keyword,row.service,row.location,row.intent,row.intentId,row.score,row.scoreReason,row.slug,row.template,row.source]);
        const csv=[headers,...data].map(row=>row.map(csvEscape).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(location.hostname)}-local-keywords.csv`);
        toast(`Exported ${rows.length.toLocaleString()} keyword rows.`,'success');
      }
      function exportJson(){
        const rows=rowsForSelection();
        if(!rows.length){
          toast('There are no keywords to export.','warning');
          return;
        }
        const report={generatedAt:new Date().toISOString(),page:location.href,settings:{services:getServices(),locations:getLocations(),enabledIntents:enabledGroups().map(group=>group.id),customPrefixes:parseLines(customPrefixInput.value),
        customSuffixes:parseLines(customSuffixInput.value),suggestedUrlPrefix:slugPrefixInput.value,lowercase:lowercaseCheck.input.checked,includeCityFirst:cityFirstCheck.input.checked,deriveCityOnly:locationShortCheck.input.checked},
        stats:{generated:generatedRows.length,exported:rows.length,highIntentHeuristic:rows.filter(row=>row.score>=90).length},rows,disclaimer:'Intent Score is a heuristic for local/commercial intent. It is not search volume, CPC, competition, keyword difficulty, ranking probability or advertising data.'};
        downloadBlob(new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}),`${safeFilename(location.hostname)}-local-keywords.json`);
        toast('Local keyword JSON exported.','success');
      }
      resultSearch.addEventListener('input',applyFilters);
      intentFilter.addEventListener('change',applyFilters);
      scoreFilter.addEventListener('change',applyFilters);
      sortSelect.addEventListener('change',applyFilters);
      [serviceInput,locationInput,customPrefixInput,customSuffixInput,slugPrefixInput].forEach(control=>{
        control.addEventListener('input',scheduleGenerate);
      });
      GDI.createModal('Local Keyword Builder Pro',content,{width:'1180px',maxWidth:'96vw'});
      generate();
    }
    function toolGenerateHreflang(){
      const CURRENT_URL=normalizeHttpUrl(location.href,{removeHash:true,stripTracking:true});
      const CURRENT_ORIGIN=location.origin;
      const CURRENT_PATH=location.pathname||'/';
      const EXISTING=inspectCurrentPage();
      const COMMON_LOCALES=[['en','English'],['en-US','English — United States'],['en-GB','English — United Kingdom'],['en-CA','English — Canada'],['en-AU','English — Australia'],['es','Spanish'],
      ['es-ES','Spanish — Spain'],['es-MX','Spanish — Mexico'],['es-US','Spanish — United States'],['fr','French'],['fr-FR','French — France'],['fr-CA','French — Canada'],['de','German'],
      ['de-DE','German — Germany'],['it','Italian'],['pt','Portuguese'],['pt-BR','Portuguese — Brazil'],['pt-PT','Portuguese — Portugal'],['nl','Dutch'],['sv','Swedish'],['no','Norwegian'],
      ['da','Danish'],['fi','Finnish'],['pl','Polish'],['cs','Czech'],['sk','Slovak'],['hu','Hungarian'],['ro','Romanian'],['tr','Turkish'],['el','Greek'],['ru','Russian'],['uk','Ukrainian'],
      ['ar','Arabic'],['he','Hebrew'],['hi','Hindi'],['bn','Bengali'],['id','Indonesian'],['ms','Malay'],['th','Thai'],['vi','Vietnamese'],['ja','Japanese'],['ko','Korean'],['zh-Hans','Chinese — Simplified script'],
      ['zh-Hant','Chinese — Traditional script'],['zh-CN','Chinese — China'],['zh-TW','Chinese — Taiwan'],['zh-HK','Chinese — Hong Kong'],['fil','Filipino'],['x-default','x-default — fallback/default']];
      const TRACKING_PARAMS=new Set(['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','gclid','dclid','fbclid','msclkid','mc_cid','mc_eid']);
      const MAX_GROUPS=1000;
      const MAX_VARIANTS_PER_GROUP=100;
      const MAX_OUTPUT_CHARS=1500000;
      const state={mode:'pattern',outputType:'html',pattern:'subdirectory-prefix',parameterName:'lang',customTemplate:'{origin}/{locale}{path}{query}',selectedLocales:new Set(),includeXDefault:true,
      xDefaultStrategy:'base',xDefaultLocale:'',xDefaultCustom:'',includeCanonical:true,stripTracking:true,trailingSlash:'preserve',outputScope:'reciprocal',groups:[],diagnostics:[],generatedText:''};
      let updateTimer=null;
      function clean(value){
        return String(value??'').replace(/\u00A0/g,' ').trim();
      }
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function escapeHtml(value){
        if(typeof GDI.escapeHtml==='function'){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      function escapeAttr(value){
        return String(value??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,' ');
      }
      function escapeXml(value){
        return String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
      }
      function csvEscape(value){
        return(`"${String(value??'').replace(/"/g,'""')}"`);
      }
      function safeFilename(value){
        return String(value||'hreflang').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90)||'hreflang';
      }
      function downloadBlob(blob,filename){
        const objectUrl=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=objectUrl;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>{
          URL.revokeObjectURL(objectUrl);
        },1200);
      }
      async function copyText(text,successMessage){
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(text);
          }else{
            await navigator.clipboard.writeText(text);
          }
          toast(successMessage||'Copied.','success');
        }catch(error){
          toast('Could not copy to the clipboard.','error');
        }
      }
      function normalizeHttpUrl(value,options={}){
        const raw=clean(value);
        if(!raw)return'';
        try{
          const url=new URL(raw,location.href);
          if(!['http:','https:'].includes(url.protocol)){
            return'';
          }
          if(options.removeHash!==false){
            url.hash='';
          }
          if(options.stripTracking){
            Array.from(url.searchParams.keys()).forEach(key=>{
              if(TRACKING_PARAMS.has(key.toLowerCase())){
                url.searchParams.delete(key);
              }
            });
          }
          return applyTrailingSlash(url.href,options.trailingSlash||'preserve');
        }catch(error){
          return'';
        }
      }
      function applyTrailingSlash(value,mode){
        try{
          const url=new URL(value);
          if(mode==='always'){
            if(!url.pathname.endsWith('/')){
              url.pathname+='/';
            }
          }else if(mode==='never'){
            if(url.pathname.length>1){
              url.pathname=url.pathname.replace(/\/+$/,'')||'/';
            }
          }
          return url.href;
        }catch(error){
          return value;
        }
      }
      function withoutFragment(value){
        try{
          const url=new URL(value);
          url.hash='';
          return url.href;
        }catch(error){
          return value;
        }
      }
      function canonicalizeHreflang(value){
        const raw=clean(value).replace(/_/g,'-');
        if(!raw){
          return{ok:false,value:'',error:'Empty hreflang value'};
        }
        if(raw.toLowerCase()==='x-default'){
          return{ok:true,value:'x-default',language:'x-default',region:'',script:''};
        }
        if(!/^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{2,8}){0,3}$/.test(raw)){
          return{ok:false,value:raw,error:'Locale syntax is not valid'};
        }
        try{
          if(typeof Intl!=='undefined'&&typeof Intl.Locale==='function'){
            const locale=new Intl.Locale(raw);
            const canonical=locale.toString();
            return{ok:true,value:canonical,language:locale.language||'',region:locale.region||'',script:locale.script||''};
          }
        }catch(error){
          return{ok:false,value:raw,error:'Locale is not recognized by Intl.Locale'};
        }
        const parts=raw.split('-');
        const language=parts.shift().toLowerCase();
        let script='';
        let region='';
        parts.forEach(part=>{
          if(/^[A-Za-z]{4}$/.test(part)){
            script=part[0].toUpperCase()+part.slice(1).toLowerCase();
          }else if(/^[A-Za-z]{2}$/.test(part)||/^\d{3}$/.test(part)){
            region=part.toUpperCase();
          }
        });
        return{ok:true,value:[language,script,region].filter(Boolean).join('-'),language,script,region};
      }
      function localeTokenForUrl(hreflang){
        return String(hreflang||'').toLowerCase();
      }
      function inspectCurrentPage(){
        const alternateLinks=Array.from(document.querySelectorAll('link[rel~="alternate"][hreflang][href]'));
        const tags=alternateLinks.map(link=>({hreflang:clean(link.getAttribute('hreflang')),rawHref:clean(link.getAttribute('href')),href:normalizeHttpUrl(link.href,{removeHash:true,stripTracking:false})}));
        const canonical=document.querySelector('link[rel~="canonical"][href]');
        return{htmlLang:clean(document.documentElement?.getAttribute('lang')),canonicalRaw:clean(canonical?.getAttribute('href')),canonical:canonical?normalizeHttpUrl(canonical.href,{removeHash:true,
        stripTracking:false}):'',tags};
      }
      function auditCurrentPage(){
        const issues=[];
        const push=(level,title,message)=>{
          issues.push({level,title,message});
        }
        ;
        if(!EXISTING.tags.length){
          push('info','No existing hreflang links detected','The current DOM does not contain HTML <link rel="alternate" hreflang="…"> annotations.');
          return issues;
        }
        const localeCounts=new Map();
        const hrefCounts=new Map();
        EXISTING.tags.forEach(tag=>{
          const locale=canonicalizeHreflang(tag.hreflang);if(!locale.ok){
            push('error',`Invalid existing hreflang: ${tag.hreflang||'(empty)'}`,locale.error);
          }else{
            localeCounts.set(locale.value,(localeCounts.get(locale.value)||0)+1);
          }
          if(!tag.href){
            push('error',`Invalid URL for ${tag.hreflang||'(unknown)'}`,tag.rawHref||'Missing href');
          }else{
            hrefCounts.set(tag.href,(hrefCounts.get(tag.href)||0)+1);
          }
          if(tag.rawHref&&!/^https?:\/\//i.test(tag.rawHref)){
            push('warning',`Relative hreflang URL for ${tag.hreflang}`,'Google recommends fully qualified alternate URLs in hreflang annotations.');
          }
        });
        localeCounts.forEach((count,locale)=>{
          if(count>1){
            push('error',`Duplicate existing hreflang ${locale}`,`${count} link elements use the same hreflang value.`);
          }
        });
        const currentNormalized=normalizeHttpUrl(CURRENT_URL,{removeHash:true,stripTracking:true});
        const selfTag=EXISTING.tags.find(tag=>normalizeHttpUrl(tag.href,{removeHash:true,stripTracking:true})===currentNormalized);
        if(!selfTag){
          push('warning','No self-referencing hreflang detected','If this page belongs to the alternate cluster, its own URL should normally be included in the cluster.');
        }else{
          push('success','Self-reference detected',`${selfTag.hreflang} → ${selfTag.href}`);
        }
        if(EXISTING.canonical&&currentNormalized&&normalizeHttpUrl(EXISTING.canonical,{removeHash:true,stripTracking:true})!==currentNormalized){
          push('info','Canonical points elsewhere',`Current canonical: ${EXISTING.canonical}. Review canonical/hreflang intent for this localized page.`);
        }
        if(EXISTING.htmlLang){
          const htmlLocale=canonicalizeHreflang(EXISTING.htmlLang);
          if(!htmlLocale.ok){
            push('warning','HTML lang value looks unusual',EXISTING.htmlLang);
          }
        }
        return issues;
      }
      function initializeLocales(){
        const discovered=EXISTING.tags.map(tag=>canonicalizeHreflang(tag.hreflang)).filter(item=>item.ok).map(item=>item.value);
        if(discovered.length){
          discovered.forEach(locale=>{
            if(locale==='x-default'){
              state.includeXDefault=true;
            }else{
              state.selectedLocales.add(locale);
            }
          });
        }else{
          const html=canonicalizeHreflang(EXISTING.htmlLang);
          if(html.ok&&html.value!=='x-default'){
            state.selectedLocales.add(html.value);
          }else{
            state.selectedLocales.add('en');
          }
          state.includeXDefault=true;
        }
      }
      initializeLocales();
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'87vh',minHeight:'650px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('🌐 Hreflang Generator & Validator Pro','Build reciprocal multilingual URL clusters, validate hreflang values, generate HTML/sitemap/header output, and audit the current page.',
      'var(--gdi-primary-gradient)'));
      const body=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(390px,.9fr) minmax(430px,1.1fr)',gap:'11px',flex:'1',minHeight:'0',overflow:'hidden',padding:'0 12px 12px'}});
      content.appendChild(body);
      const left=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'9px',minWidth:'0',overflowY:'auto',paddingRight:'2px'},attrs:{className:'gdi-scrollbar'}});
      const right=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',minWidth:'0',minHeight:'0',overflow:'hidden'}});
      body.append(left,right);
      const sourceCard=editorCard('1. URL Mapping','Pattern mode generates alternate URLs from base content URLs. Manual mode accepts real URL mappings when locale structures differ.');
      const modeSelect=makeSelect([['pattern','Pattern generator'],['manual','Manual mapping']]);
      modeSelect.value=state.mode;
      sourceCard.body.appendChild(fieldWrap('Mapping mode',modeSelect));
      const patternPanel=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'7px'}});
      const baseUrls=makeTextarea(EXISTING.canonical||CURRENT_URL||CURRENT_ORIGIN+CURRENT_PATH,['https://example.com/about','https://example.com/pricing'].join('\n'),5);
      patternPanel.appendChild(fieldWrap('Base content URLs · one per line',baseUrls,'For prefix patterns, enter the path before a locale is inserted. Example: /about becomes /en/about.'));
      const patternSelect=makeSelect([['subdirectory-prefix','Subdirectory prefix · /en/page'],['subdomain','Subdomain · en.example.com/page'],['parameter','Query parameter · /page?lang=en'],
      ['custom-template','Custom URL template']]);
      patternSelect.value=state.pattern;
      patternPanel.appendChild(fieldWrap('URL strategy',patternSelect));
      const parameterInput=makeInput(state.parameterName,'lang');
      const parameterWrap=fieldWrap('Language query parameter',parameterInput);
      parameterWrap.style.display='none';
      patternPanel.appendChild(parameterWrap);
      const templateInput=makeInput(state.customTemplate,'{origin}/{locale}{path}{query}');
      const templateWrap=fieldWrap('Custom template',templateInput,'Tokens: {origin}, {protocol}, {host}, {locale}, {language}, {region}, {script}, {path}, {query}.');
      templateWrap.style.display='none';
      patternPanel.appendChild(templateWrap);
      const manualPanel=GDI.createElement('div',{styles:{display:'none',flexDirection:'column',gap:'7px'}});
      const manualMappings=makeTextarea(buildInitialManualMapping(),['about | en | https://example.com/en/about','about | fr | https://example.com/fr/about','about | x-default | https://example.com/about',
      'pricing | en | https://example.com/en/pricing','pricing | fr | https://example.com/fr/pricing'].join('\n'),9);
      manualPanel.appendChild(fieldWrap('Mappings · group | hreflang | URL',manualMappings,'Two-column rows “hreflang | URL” are also accepted and belong to one default group. Comma or tab separators are accepted when unambiguous.'));
      const manualActions=GDI.createElement('div',{styles:{display:'flex',gap:'5px',flexWrap:'wrap'}});
      const importExistingBtn=GDI.createButton('↳ Load Current Page Tags',()=>{
        manualMappings.value=buildInitialManualMapping(true);scheduleUpdate();
      },{variant:'secondary',size:'sm',fullWidth:false});
      const sampleManualBtn=GDI.createButton('Example',()=>{
        manualMappings.value=[`page-1 | en | ${CURRENT_ORIGIN}/en ${CURRENT_PATH}`,`page-1 | fr | ${CURRENT_ORIGIN}/fr ${CURRENT_PATH}`,`page-1 | x-default | ${CURRENT_URL}`].join('\n');scheduleUpdate();
      },{variant:'secondary',size:'sm',fullWidth:false});
      manualActions.append(importExistingBtn,sampleManualBtn);
      manualPanel.appendChild(manualActions);
      sourceCard.body.append(patternPanel,manualPanel);
      left.appendChild(sourceCard.card);
      const localeCard=editorCard('2. Languages / Regions','Hreflang values are canonicalized where possible. x-default is configured separately because it should point to a real fallback URL, not an invented /x-default/ path.');
      const localeSearch=makeInput('','Filter locales…','search');
      localeCard.body.appendChild(localeSearch);
      const localeGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'5px',maxHeight:'230px',overflowY:'auto',padding:'2px'},attrs:{className:'gdi-scrollbar'}});
      localeCard.body.appendChild(localeGrid);
      const customLocaleRow=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(0,1fr) auto',gap:'5px'}});
      const customLocaleInput=makeInput('','Custom locale, e.g. de-CH');
      const addLocaleBtn=GDI.createButton('+ Add Locale',addCustomLocale,{variant:'secondary',size:'sm',fullWidth:false});
      customLocaleRow.append(customLocaleInput,addLocaleBtn);
      localeCard.body.appendChild(customLocaleRow);
      const selectedLocaleSummary=GDI.createElement('div',{styles:{fontSize:'7px',color:'var(--gdi-text-muted)'}});
      localeCard.body.appendChild(selectedLocaleSummary);
      left.appendChild(localeCard.card);
      const defaultCard=editorCard('3. Fallback & URL Rules','Configure x-default independently and normalize generated URLs.');
      const xDefaultCheck=makeCheckbox('Include x-default',state.includeXDefault);
      defaultCard.body.appendChild(xDefaultCheck.wrapper);
      const xDefaultStrategy=makeSelect([['base','Use each base URL'],['locale','Use one generated locale URL'],['custom','Use custom template / URL']]);
      xDefaultStrategy.value=state.xDefaultStrategy;
      defaultCard.body.appendChild(fieldWrap('x-default target',xDefaultStrategy));
      const xDefaultLocale=makeInput('','e.g. en');
      const xDefaultLocaleWrap=fieldWrap('Locale used for x-default',xDefaultLocale);
      xDefaultLocaleWrap.style.display='none';
      defaultCard.body.appendChild(xDefaultLocaleWrap);
      const xDefaultCustom=makeInput('','https://example.com/language-selector');
      const xDefaultCustomWrap=fieldWrap('Custom x-default URL/template',xDefaultCustom,'May use the same template tokens as the custom URL strategy.');
      xDefaultCustomWrap.style.display='none';
      defaultCard.body.appendChild(xDefaultCustomWrap);
      const optionsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'6px'}});
      const canonicalCheck=makeCheckbox('Include self-canonical in per-page HTML blocks',state.includeCanonical);
      const trackingCheck=makeCheckbox('Strip common tracking parameters',state.stripTracking);
      optionsGrid.append(canonicalCheck.wrapper,trackingCheck.wrapper);
      defaultCard.body.appendChild(optionsGrid);
      const slashSelect=makeSelect([['preserve','Preserve slash style'],['always','Always trailing slash'],['never','No trailing slash']]);
      slashSelect.value=state.trailingSlash;
      defaultCard.body.appendChild(fieldWrap('Trailing slash',slashSelect));
      left.appendChild(defaultCard.card);
      const currentAuditCard=editorCard('Current Page Audit',`${EXISTING.tags.length} hreflang link ${EXISTING.tags.length===1?'':'s'} detected in the current DOM.`);
      const currentAuditList=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'5px'}});
      currentAuditCard.body.appendChild(currentAuditList);
      left.appendChild(currentAuditCard.card);
      const outputToolbar=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(150px,.65fr) minmax(170px,.7fr) auto auto auto',gap:'6px',alignItems:'end',paddingBottom:'8px',
      flexShrink:'0'}});
      const outputType=makeSelect([['html','HTML <link> tags'],['sitemap','XML sitemap'],['header','HTTP Link header'],['csv','CSV mapping']]);
      outputType.value=state.outputType;
      const outputScope=makeSelect([['reciprocal','All reciprocal page blocks'],['cluster','One alternate set per group']]);
      outputScope.value=state.outputScope;
      const copyBtn=GDI.createButton('📋 Copy',()=>{
        if(!state.generatedText){
          toast('There is no valid output to copy.','warning');return;
        }
        copyText(state.generatedText,'Hreflang output copied.');
      },{variant:'primary',size:'sm',fullWidth:false});
      const downloadBtn=GDI.createButton('⬇ Download',downloadCurrentOutput,{variant:'secondary',size:'sm',fullWidth:false});
      const exportCsvBtn=GDI.createButton('⬇ Map CSV',exportMappingCsv,{variant:'secondary',size:'sm',fullWidth:false});
      outputToolbar.append(fieldWrap('Output',outputType),fieldWrap('HTML/header scope',outputScope),copyBtn,downloadBtn,exportCsvBtn);
      right.appendChild(outputToolbar);
      const statsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(4,minmax(90px,1fr))',gap:'6px',marginBottom:'7px',flexShrink:'0'}});
      right.appendChild(statsGrid);
      const diagnosticsBox=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'4px',maxHeight:'150px',overflowY:'auto',padding:'7px',marginBottom:'7px',border:'1px solid var(--gdi-border)',
      borderRadius:'8px',background:'var(--gdi-surface-secondary)',flexShrink:'0'},attrs:{className:'gdi-scrollbar'}});
      right.appendChild(diagnosticsBox);
      const outputBox=document.createElement('textarea');
      outputBox.readOnly=true;
      outputBox.spellcheck=false;
      outputBox.wrap='off';
      outputBox.placeholder='Generated hreflang output will appear here.';
      outputBox.style.cssText=['flex:1','width:100%','min-height:250px','box-sizing:border-box','resize:none','padding:11px','border:1px solid var(--gdi-border)','border-radius:9px','background:#0F172A',
      'color:#E2E8F0','font:10px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace','outline:none','overflow:auto','white-space:pre'].join(';');
      right.appendChild(outputBox);
      const implementationNote=GDI.createElement('div',{styles:{marginTop:'7px',padding:'7px 8px',borderRadius:'7px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',fontSize:'7px',
      lineHeight:'1.45',flexShrink:'0'},text:'Generator only: verify that each alternate URL is indexable/canonical as intended and that every page in a cluster actually publishes the reciprocal annotations. Do not combine multiple alternate hreflang values into one HTML <link> element.'})
      ;
      right.appendChild(implementationNote);
      function editorCard(title,description){
        const card=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
        card.appendChild(GDI.createElement('div',{styles:{fontSize:'10px',fontWeight:'900',color:'var(--gdi-text-primary)'},text:title}));
        if(description){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',marginBottom:'8px',color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.4'},text:description}));
        }
        const cardBody=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'7px'}});
        card.appendChild(cardBody);
        return{card,body:cardBody};
      }
      function makeInput(value='',placeholder='',type='text'){
        const input=document.createElement('input');
        input.type=type;
        input.value=value;
        input.placeholder=placeholder;
        input.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        return input;
      }
      function makeTextarea(value='',placeholder='',rows=5){
        const textarea=document.createElement('textarea');
        textarea.value=value;
        textarea.placeholder=placeholder;
        textarea.rows=rows;
        textarea.spellcheck=false;
        textarea.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','resize:vertical','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface-secondary)',
        'color:var(--gdi-text-primary)','font:9px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace','outline:none'].join(';');
        return textarea;
      }
      function makeSelect(options){
        const select=document.createElement('select');
        select.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        options.forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
        });
        return select;
      }
      function makeCheckbox(label,checked){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',gap:'6px',alignItems:'center',padding:'6px 7px',border:'1px solid var(--gdi-border)',borderRadius:'7px',background:'var(--gdi-surface-secondary)',
        color:'var(--gdi-text-secondary)',fontSize:'8px',fontWeight:'700',cursor:'pointer'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=checked;
        input.style.accentColor='var(--gdi-primary)';
        wrapper.append(input,document.createTextNode(label));
        return{wrapper,input};
      }
      function fieldWrap(label,control,hint=''){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        wrapper.appendChild(control);
        if(hint){
          wrapper.appendChild(GDI.createElement('span',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.35'},text:hint}));
        }
        return wrapper;
      }
      function statCard(label,value,tone='default'){
        const palette={default:['var(--gdi-surface-secondary)','var(--gdi-text-primary)'],success:['var(--gdi-success-light)','var(--gdi-success)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const colors=palette[tone]||palette.default;
        const card=GDI.createElement('div',{styles:{padding:'7px',border:'1px solid var(--gdi-border)',borderRadius:'7px',background:colors[0]}});
        card.append(GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px',fontWeight:'900',textTransform:'uppercase'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        color:colors[1],fontSize:'15px',fontWeight:'900'},text:String(value)}));
        return card;
      }
      function renderLocaleGrid(){
        localeGrid.innerHTML='';
        const query=localeSearch.value.toLowerCase();
        COMMON_LOCALES.filter(([code,name])=>code!=='x-default'&&(!query||code.toLowerCase().includes(query)||name.toLowerCase().includes(query))).forEach(([code,name])=>{
          const canonical=canonicalizeHreflang(code);const value=canonical.ok?canonical.value:code;const label=GDI.createElement('label',{styles:{display:'flex',alignItems:'center',gap:'6px',
          padding:'6px',minWidth:'0',border:'1px solid var(--gdi-border)',borderRadius:'7px',background:'var(--gdi-surface-secondary)',cursor:'pointer'}});const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.checked=state.selectedLocales.has(value)
          ;checkbox.style.accentColor='var(--gdi-primary)';checkbox.addEventListener('change',()=>{
            if(checkbox.checked){
              state.selectedLocales.add(value);
            }else{
              state.selectedLocales.delete(value);
            }
            renderLocaleSummary();scheduleUpdate();
          });const text=GDI.createElement('div',{styles:{minWidth:'0'}});text.append(GDI.createElement('div',{styles:{color:'var(--gdi-text-primary)',fontSize:'8px',fontWeight:'800',overflow:'hidden',
          textOverflow:'ellipsis',whiteSpace:'nowrap'},text:name}),GDI.createElement('code',{styles:{color:'var(--gdi-text-muted)',fontSize:'7px'},text:value}));label.append(checkbox,text);localeGrid.appendChild(label);
        });
        renderLocaleSummary();
      }
      function renderLocaleSummary(){
        const values=Array.from(state.selectedLocales).sort();
        selectedLocaleSummary.textContent=`${values.length} locale ${values.length===1?'':'s'} selected ${state.includeXDefault?' + x-default':''}: ${values.join(', ')||'none'}`;
      }
      function addCustomLocale(){
        const locale=canonicalizeHreflang(customLocaleInput.value);
        if(!locale.ok||locale.value==='x-default'){
          toast(locale.value==='x-default'?'Use the dedicated x-default option instead.':`Invalid locale: ${locale.error}`,'warning');
          return;
        }
        state.selectedLocales.add(locale.value);
        customLocaleInput.value='';
        renderLocaleGrid();
        scheduleUpdate();
        toast(`Added ${locale.value}.`,'success');
      }
      function buildGroups(){
        const diagnostics=[];
        let groups;
        if(state.mode==='manual'){
          groups=buildManualGroups(diagnostics);
        }else{
          groups=buildPatternGroups(diagnostics);
        }
        validateGroups(groups,diagnostics);
        state.diagnostics=diagnostics;
        return groups;
      }
      function buildPatternGroups(diagnostics){
        const rawLines=baseUrls.value.split(/\r?\n/).map(line=>clean(line)).filter(Boolean);
        if(rawLines.length>MAX_GROUPS){
          diagnostics.push({level:'error',title:'Too many base URLs',message:`Maximum ${MAX_GROUPS} page groups per run.`});
        }
        const unique=[];
        const seen=new Set();
        rawLines.slice(0,MAX_GROUPS).forEach((line,index)=>{
          const url=normalizeHttpUrl(line,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});if(!url){
            diagnostics.push({level:'error',title:`Invalid base URL on line ${index+1}`,message:line});return;
          }
          if(seen.has(url)){
            diagnostics.push({level:'warning',title:'Duplicate base URL removed',message:url});return;
          }
          seen.add(url);unique.push(url);
        });
        const locales=Array.from(state.selectedLocales).map(code=>canonicalizeHreflang(code)).filter(locale=>locale.ok&&locale.value!=='x-default').slice(0,MAX_VARIANTS_PER_GROUP);
        if(!locales.length){
          diagnostics.push({level:'error',title:'No language locales selected',message:'Select at least one language/region locale.'});
        }
        return unique.map((baseUrl,index)=>{
          const variants=[];locales.forEach(locale=>{
            const generated=generateVariantUrl(baseUrl,locale,state.pattern,diagnostics);if(generated){
              variants.push({hreflang:locale.value,url:generated,source:'generated'});
            }
          });if(state.includeXDefault){
            const target=buildXDefaultUrl(baseUrl,variants,diagnostics);if(target){
              variants.push({hreflang:'x-default',url:target,source:'x-default'});
            }
          }
          return{id:`page-${index+1}`,baseUrl,variants};
        });
      }
      function generateVariantUrl(baseUrl,locale,pattern,diagnostics){
        let url;
        try{
          url=new URL(baseUrl);
        }catch(error){
          return'';
        }
        const localeToken=localeTokenForUrl(locale.value);
        if(pattern==='subdirectory-prefix'){
          const currentPath=url.pathname||'/';
          const normalizedPath=currentPath.startsWith('/')?currentPath:`/${currentPath}`;
          url.pathname=`/${localeToken}${normalizedPath}`;
          return normalizeHttpUrl(url.href,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});
        }
        if(pattern==='subdomain'){
          const host=url.hostname.replace(/^www\./i,'');
          url.hostname=`${localeToken}.${host}`;
          return normalizeHttpUrl(url.href,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});
        }
        if(pattern==='parameter'){
          const parameter=clean(parameterInput.value)||'lang';
          if(!/^[A-Za-z0-9_.~-]+$/.test(parameter)){
            diagnostics.push({level:'error',title:'Invalid query parameter name',message:parameter});
            return'';
          }
          url.searchParams.set(parameter,localeToken);
          return normalizeHttpUrl(url.href,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});
        }
        if(pattern==='custom-template'){
          return renderUrlTemplate(templateInput.value,url,locale,diagnostics);
        }
        return'';
      }
      function renderUrlTemplate(template,baseUrlObject,locale,diagnostics){
        const source=clean(template);
        if(!source){
          diagnostics.push({level:'error',title:'Custom URL template is empty',message:'Enter a template containing at least {locale} or another locale token.'});
          return'';
        }
        const replacements={'{origin}':baseUrlObject.origin,'{protocol}':baseUrlObject.protocol.replace(/:$/,''),'{host}':baseUrlObject.host,'{hostname}':baseUrlObject.hostname,'{locale}':localeTokenForUrl(locale.value),
        '{hreflang}':locale.value,'{language}':localeTokenForUrl(locale.language||''),'{region}':localeTokenForUrl(locale.region||''),'{script}':localeTokenForUrl(locale.script||''),'{path}':baseUrlObject.pathname||'/',
        '{query}':baseUrlObject.search||''};
        let rendered=source;
        Object.entries(replacements).forEach(([token,value])=>{
          rendered=rendered.split(token).join(value);
        });
        const normalized=normalizeHttpUrl(rendered,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});
        if(!normalized){
          diagnostics.push({level:'error',title:'Custom template produced an invalid URL',message:rendered});
        }
        return normalized;
      }
      function buildXDefaultUrl(baseUrl,variants,diagnostics){
        if(!state.includeXDefault){
          return'';
        }
        if(state.xDefaultStrategy==='base'){
          return normalizeHttpUrl(baseUrl,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});
        }
        if(state.xDefaultStrategy==='locale'){
          const requested=canonicalizeHreflang(xDefaultLocale.value);
          if(!requested.ok||requested.value==='x-default'){
            diagnostics.push({level:'error',title:'Invalid x-default locale target',message:xDefaultLocale.value||'Enter a locale such as en.'});
            return'';
          }
          const match=variants.find(variant=>variant.hreflang===requested.value);
          if(!match){
            diagnostics.push({level:'error',title:'x-default locale target is not selected',message:`Select ${requested.value} or choose another x-default strategy.`});
            return'';
          }
          return match.url;
        }
        if(state.xDefaultStrategy==='custom'){
          const raw=clean(xDefaultCustom.value);
          if(!raw){
            diagnostics.push({level:'error',title:'Custom x-default target is empty',message:'Enter an absolute URL or URL template.'});
            return'';
          }
          let base;
          try{
            base=new URL(baseUrl);
          }catch(error){
            return'';
          }
          const pseudoLocale={value:'x-default',language:'',region:'',script:''};
          if(!/\{(?:origin|protocol|host|hostname|locale|hreflang|language|region|script|path|query)\}/.test(raw)){
            const normalized=normalizeHttpUrl(raw,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});
            if(!normalized){
              diagnostics.push({level:'error',title:'Invalid custom x-default URL',message:raw});
            }
            return normalized;
          }
          return renderUrlTemplate(raw,base,pseudoLocale,diagnostics);
        }
        return'';
      }
      function buildInitialManualMapping(forceExisting=false){
        if(EXISTING.tags.length){
          return EXISTING.tags.map(tag=>`page-1 | ${tag.hreflang} | ${tag.href||tag.rawHref}`).join('\n');
        }
        if(forceExisting){
          return'';
        }
        const html=canonicalizeHreflang(EXISTING.htmlLang);
        const locale=html.ok&&html.value!=='x-default'?html.value:'en';
        return(`page-1 | ${locale} | ${CURRENT_URL}`);
      }
      function buildManualGroups(diagnostics){
        const lines=manualMappings.value.split(/\r?\n/).map((line,index)=>({line:clean(line),lineNumber:index+1})).filter(item=>item.line&&!item.line.startsWith('#'));
        const groups=new Map();
        lines.forEach(item=>{
          const parsed=parseManualLine(item.line);if(!parsed){
            diagnostics.push({level:'error',title:`Could not parse manual row ${item.lineNumber}`,message:item.line});return;
          }
          const locale=canonicalizeHreflang(parsed.hreflang);if(!locale.ok){
            diagnostics.push({level:'error',title:`Invalid hreflang on row ${item.lineNumber}`,message:`${parsed.hreflang}: ${locale.error}`});return;
          }
          const url=normalizeHttpUrl(parsed.url,{removeHash:true,stripTracking:state.stripTracking,trailingSlash:state.trailingSlash});if(!url){
            diagnostics.push({level:'error',title:`Invalid URL on row ${item.lineNumber}`,message:parsed.url});return;
          }
          const key=parsed.group||'page-1';if(!groups.has(key)){
            groups.set(key,{id:key,baseUrl:'',variants:[]});
          }
          groups.get(key).variants.push({hreflang:locale.value,url,source:'manual',lineNumber:item.lineNumber});
        });
        if(groups.size>MAX_GROUPS){
          diagnostics.push({level:'error',title:'Too many manual groups',message:`Maximum ${MAX_GROUPS} groups per run.`});
        }
        return Array.from(groups.values()).slice(0,MAX_GROUPS).map(group=>{
          group.baseUrl=chooseGroupBaseUrl(group);return group;
        });
      }
      function parseManualLine(line){
        let parts;
        if(line.includes('|')){
          parts=line.split('|').map(clean);
        }else if(line.includes('\t')){
          parts=line.split('\t').map(clean);
        }else{
          parts=parseSimpleCsvLine(line);
        }
        if(parts.length>=3){
          return{group:parts[0]||'page-1',hreflang:parts[1],url:parts.slice(2).join('|').trim()};
        }
        if(parts.length===2){
          return{group:'page-1',hreflang:parts[0],url:parts[1]};
        }
        return null;
      }
      function parseSimpleCsvLine(line){
        const values=[];
        let current='';
        let quoted=false;
        for(let index=0;index<line.length;index+=1){
          const char=line[index];
          if(char==='"'){
            if(quoted&&line[index+1]==='"'){
              current+='"';
              index+=1;
            }else{
              quoted=!quoted;
            }
            continue;
          }
          if(char===','&&!quoted){
            values.push(clean(current));
            current='';
            continue;
          }
          current+=char;
        }
        values.push(clean(current));
        return values;
      }
      function chooseGroupBaseUrl(group){
        const xDefault=group.variants.find(variant=>variant.hreflang==='x-default');
        if(xDefault){
          return xDefault.url;
        }
        return(group.variants[0]?.url||'');
      }
      function validateGroups(groups,diagnostics){
        if(!groups.length){
          diagnostics.push({level:'error',title:'No valid URL groups',message:'Add valid base URLs or manual mappings.'});
          return;
        }
        const groupIds=new Set();
        groups.forEach((group,groupIndex)=>{
          if(groupIds.has(group.id)){
            diagnostics.push({level:'error',title:'Duplicate group ID',message:group.id});
          }
          groupIds.add(group.id);if(group.variants.length>MAX_VARIANTS_PER_GROUP){
            diagnostics.push({level:'error',title:`Too many variants in ${group.id}`,message:`Maximum ${MAX_VARIANTS_PER_GROUP}.`});
          }
          if(group.variants.length<2){
            diagnostics.push({level:'warning',title:`Only one alternate in ${group.id}`,message:'Hreflang is useful when a content cluster has multiple language/region versions.'});
          }
          const localeCounts=new Map();const urlToLocales=new Map();group.variants.forEach(variant=>{
            localeCounts.set(variant.hreflang,(localeCounts.get(variant.hreflang)||0)+1);if(!urlToLocales.has(variant.url)){
              urlToLocales.set(variant.url,[]);
            }
            urlToLocales.get(variant.url).push(variant.hreflang);if(/#/.test(variant.url)){
              diagnostics.push({level:'warning',title:`Fragment removed/should be avoided in ${group.id}`,message:variant.url});
            }
          });localeCounts.forEach((count,locale)=>{
            if(count>1){
              diagnostics.push({level:'error',title:`Duplicate hreflang ${locale} in ${group.id}`,message:`${count} URLs claim the same hreflang value.`});
            }
          });urlToLocales.forEach((locales,url)=>{
            const nonDefault=locales.filter(locale=>locale!=='x-default');if(nonDefault.length>1){
              diagnostics.push({level:'warning',title:`One URL is mapped to multiple locales in ${group.id}`,message:`${url} → ${locales.join(', ')}`});
            }
          });const xDefaults=group.variants.filter(variant=>variant.hreflang==='x-default');if(xDefaults.length>1){
            diagnostics.push({level:'error',title:`Multiple x-default entries in ${group.id}`,message:'Use at most one x-default destination per alternate cluster.'});
          }
          if(!xDefaults.length){
            diagnostics.push({level:'info',title:`No x-default in ${group.id}`,message:'x-default is optional but useful when you have a language selector or general fallback page.'});
          }
          if(state.mode==='pattern'&&state.pattern==='subdirectory-prefix'){
            const base=group.baseUrl;try{
              const url=new URL(base);const firstSegment=url.pathname.split('/').filter(Boolean)[0]||'';const selectedTokens=new Set(Array.from(state.selectedLocales).map(localeTokenForUrl));if(selectedTokens.has(firstSegment.toLowerCase())){
                diagnostics.push({level:'warning',title:`Base URL ${groupIndex+1} already starts with a selected locale`,message:`${base}. Prefix generation may create a duplicated locale segment.`});
              }
            }catch(error){
            }
          }
        });
        const errorCount=diagnostics.filter(item=>item.level==='error').length;
        if(!errorCount){
          diagnostics.push({level:'success',title:'Mapping structure passes local validation',message:'No duplicate hreflang values or invalid generated URLs were detected. Deployment reciprocity and indexability still need to be verified on the live alternate pages.'})
          ;
        }
      }
      function generateOutput(groups){
        if(state.diagnostics.some(item=>item.level==='error')){
          return('# Fix validation errors before exporting hreflang output.');
        }
        if(state.outputType==='sitemap'){
          return generateSitemap(groups);
        }
        if(state.outputType==='header'){
          return generateHttpHeaders(groups);
        }
        if(state.outputType==='csv'){
          return generateMappingCsv(groups);
        }
        return generateHtml(groups);
      }
      function generateHtml(groups){
        const blocks=[];
        groups.forEach(group=>{
          const alternateTags=group.variants.map(variant=>`<link rel="alternate" hreflang="${escapeAttr(variant.hreflang)}" href="${escapeAttr(variant.url)}">`);if(state.outputScope==='cluster'){
            blocks.push([`<!-- Hreflang cluster: ${escapeAttr(group.id)} -->`,...alternateTags].join('\n'));return;
          }
          group.variants.filter(variant=>variant.hreflang!=='x-default').forEach(page=>{
            const lines=[`<!-- Install on: ${escapeAttr(page.url)} -->`];if(state.includeCanonical){
              lines.push(`<link rel="canonical" href="${escapeAttr(page.url)}">`);
            }
            lines.push(...alternateTags);blocks.push(lines.join('\n'));
          });
        });
        return blocks.join('\n\n');
      }
      function generateSitemap(groups){
        const lines=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"','        xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
        groups.forEach(group=>{
          const pages=group.variants.filter(variant=>variant.hreflang!=='x-default');pages.forEach(page=>{
            lines.push('  <url>',`    <loc>${escapeXml(page.url)}</loc>`);group.variants.forEach(alternate=>{
              lines.push(`    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(alternate.url)}" />`);
            });lines.push('  </url>');
          });
        });
        lines.push('</urlset>');
        return lines.join('\n');
      }
      function generateHttpHeaders(groups){
        const blocks=[];
        groups.forEach(group=>{
          const linkValue=group.variants.map(variant=>`<${variant.url}>; rel="alternate"; hreflang="${variant.hreflang}"`).join(', ');if(state.outputScope==='cluster'){
            blocks.push([`# Hreflang cluster: ${group.id}`,`Link: ${linkValue}`].join('\n'));return;
          }
          group.variants.filter(variant=>variant.hreflang!=='x-default').forEach(page=>{
            blocks.push([`# Serve on: ${page.url}`,`Link: ${linkValue}`].join('\n'));
          });
        });
        const text=blocks.join('\n\n');
        if(text.length>8000){
          state.diagnostics.push({level:'warning',title:'Large HTTP Link header output',message:'Many servers/proxies impose practical header-size limits. HTML or sitemap hreflang is usually easier for large clusters.'});
        }
        return text;
      }
      function generateMappingCsv(groups){
        const rows=[['Group','Hreflang','URL','Is x-default','Base URL']];
        groups.forEach(group=>{
          group.variants.forEach(variant=>{
            rows.push([group.id,variant.hreflang,variant.url,variant.hreflang==='x-default'?'Yes':'No',group.baseUrl]);
          });
        });
        return rows.map(row=>row.map(csvEscape).join(',')).join('\n');
      }
      function scheduleUpdate(){
        clearTimeout(updateTimer);
        updateTimer=setTimeout(update,120);
      }
      function update(){
        syncStateFromUi();
        updateDynamicUi();
        const groups=buildGroups();
        state.groups=groups;
        const output=generateOutput(groups);
        state.generatedText=output.length>MAX_OUTPUT_CHARS?(output.slice(0,MAX_OUTPUT_CHARS)+'\n\n# Output truncated in UI. Reduce groups/locales or use CSV mapping.'):output;
        outputBox.value=state.generatedText;
        renderDiagnostics();
        renderStats();
        renderLocaleSummary();
      }
      function syncStateFromUi(){
        state.mode=modeSelect.value;
        state.pattern=patternSelect.value;
        state.parameterName=clean(parameterInput.value)||'lang';
        state.customTemplate=templateInput.value;
        state.includeXDefault=xDefaultCheck.input.checked;
        state.xDefaultStrategy=xDefaultStrategy.value;
        state.xDefaultLocale=xDefaultLocale.value;
        state.xDefaultCustom=xDefaultCustom.value;
        state.includeCanonical=canonicalCheck.input.checked;
        state.stripTracking=trackingCheck.input.checked;
        state.trailingSlash=slashSelect.value;
        state.outputType=outputType.value;
        state.outputScope=outputScope.value;
      }
      function updateDynamicUi(){
        patternPanel.style.display=state.mode==='pattern'?'flex':'none';
        manualPanel.style.display=state.mode==='manual'?'flex':'none';
        localeCard.card.style.display=state.mode==='pattern'?'block':'none';
        defaultCard.card.style.display=state.mode==='pattern'?'block':'none';
        parameterWrap.style.display=state.pattern==='parameter'?'flex':'none';
        templateWrap.style.display=state.pattern==='custom-template'?'flex':'none';
        xDefaultLocaleWrap.style.display=state.includeXDefault&&state.xDefaultStrategy==='locale'?'flex':'none';
        xDefaultCustomWrap.style.display=state.includeXDefault&&state.xDefaultStrategy==='custom'?'flex':'none';
        xDefaultStrategy.disabled=!state.includeXDefault;
        outputScope.disabled=!['html','header'].includes(state.outputType);
      }
      function renderStats(){
        statsGrid.innerHTML='';
        const variants=state.groups.reduce((sum,group)=>sum+group.variants.length,0);
        const pages=state.groups.reduce((sum,group)=>sum+group.variants.filter(variant=>variant.hreflang!=='x-default').length,0);
        const errors=state.diagnostics.filter(item=>item.level==='error').length;
        const warnings=state.diagnostics.filter(item=>item.level==='warning').length;
        statsGrid.append(statCard('Page Groups',state.groups.length),statCard('Localized Pages',pages,pages?'success':'default'),statCard('Mappings',variants),statCard('Issues',`${errors} / ${warnings}`,
        errors?'error':warnings?'warning':'success'));
      }
      function renderDiagnostics(){
        diagnosticsBox.innerHTML='';
        const items=state.diagnostics;
        if(!items.length){
          diagnosticsBox.appendChild(diagnosticRow({level:'info',title:'No diagnostics',message:'Add URL mappings to validate.'}));
          return;
        }
        items.slice(0,100).forEach(item=>{
          diagnosticsBox.appendChild(diagnosticRow(item));
        });
      }
      function diagnosticRow(item){
        const palette={success:['var(--gdi-success-light)','var(--gdi-success)','✓'],warning:['var(--gdi-warning-light)','var(--gdi-warning)','⚠'],error:['var(--gdi-error-light)','var(--gdi-error)',
        '✕'],info:['var(--gdi-primary-light)','var(--gdi-primary)','ℹ']};
        const colors=palette[item.level]||palette.info;
        const row=GDI.createElement('div',{styles:{padding:'6px 7px',borderRadius:'6px',background:colors[0],color:colors[1],fontSize:'7px',lineHeight:'1.4'}});
        row.append(GDI.createElement('strong',{text:`${colors[2]} ${item.title}`}),document.createTextNode(item.message?` — ${item.message}`:''));
        return row;
      }
      function renderCurrentAudit(){
        currentAuditList.innerHTML='';
        auditCurrentPage().forEach(item=>{
          currentAuditList.appendChild(diagnosticRow(item));
        });
      }
      function downloadCurrentOutput(){
        if(!state.generatedText){
          toast('There is no valid output to download.','warning');
          return;
        }
        let extension='txt';
        let mime='text/plain;charset=utf-8';
        if(state.outputType==='sitemap'){
          extension='xml';
          mime='application/xml;charset=utf-8';
        }else if(state.outputType==='csv'){
          extension='csv';
          mime='text/csv;charset=utf-8';
        }else if(state.outputType==='html'){
          extension='html';
          mime='text/html;charset=utf-8';
        }
        downloadBlob(new Blob([state.outputType==='csv'?'\ufeff':'',state.generatedText],{type:mime}),`hreflang-${safeFilename(location.hostname)}.${extension}`);
        toast('Hreflang output downloaded.','success');
      }
      function exportMappingCsv(){
        if(!state.groups.length){
          toast('There are no valid mappings to export.','warning');
          return;
        }
        const csv=generateMappingCsv(state.groups);
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`hreflang-map-${safeFilename(location.hostname)}.csv`);
        toast('Hreflang mapping CSV exported.','success');
      }
      [modeSelect,patternSelect,parameterInput,templateInput,baseUrls,manualMappings,xDefaultCheck.input,xDefaultStrategy,xDefaultLocale,xDefaultCustom,canonicalCheck.input,trackingCheck.input,
      slashSelect,outputType,outputScope].forEach(control=>{
        control.addEventListener('input',scheduleUpdate);control.addEventListener('change',scheduleUpdate);
      });
      localeSearch.addEventListener('input',renderLocaleGrid);
      customLocaleInput.addEventListener('keydown',event=>{
        if(event.key==='Enter'){
          event.preventDefault();addCustomLocale();
        }
      });
      GDI.createModal('Hreflang Generator & Validator Pro',content,{width:'1220px',maxWidth:'96vw'});
      renderLocaleGrid();
      renderCurrentAudit();
      updateDynamicUi();
      update();
    }
    function toolAuditChecklist(){
      const content=GDI.createElement('div');
      const domain=window.location.hostname.replace(/^www\./,'');
      const checklist=[{category:'Technical SEO',items:['XML Sitemap exists and is submitted','Robots.txt is properly configured','SSL certificate is valid','Mobile-friendly design','Page load speed under 3 seconds',
      'No broken links (404 errors)','Canonical tags are set correctly','URL structure is SEO-friendly',]},{category:'On-Page SEO',items:['Unique and optimized title tags','Compelling meta descriptions',
      'H1 tag used once per page','Proper heading hierarchy (H1-H6)','Image alt text optimized','Internal linking structure','Content length adequate (300+ words)','Keyword density 1-3%',
      ]},{category:'Content Quality',items:['Original, non-duplicate content','Readability score good','Content answers user intent','Updated regularly','Multimedia included (images/videos)',
      'Proper formatting (bullets, short paragraphs)','Call-to-action present',]},{category:'Local SEO',items:['Google Business Profile claimed','NAP consistent across web','Local citations built',
      'Location pages created','Local schema markup','Reviews managed','Local keywords targeted',]},];
      content.appendChild(GDI.createToolHeader('✅ SEO Audit Checklist','Track your SEO progress interactively'));
      const progressSection=GDI.createElement('div',{styles:{marginBottom:'20px'}});
      const progressLabel=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',marginBottom:'8px',fontSize:DT.typography.sizes.base},children:[GDI.createElement('span',
      {styles:{fontWeight:DT.typography.weights.semibold,color:'var(--gdi-text-primary)'},text:'Overall Progress'}),GDI.createElement('span',{attrs:{id:'audit-progress-text'},styles:{fontWeight:DT.typography.weights.bold,
      color:window.DESIGN_TOKENS.colors.primary},text:'0% Complete'}),],});
      const{container:progressBar,fill:progressFill}=GDI.createProgressBar(0,window.DESIGN_TOKENS.colors.primary,10);
      progressSection.appendChild(progressLabel);
      progressSection.appendChild(progressBar);
      content.appendChild(progressSection);
      chrome.storage.local.get(['seoAuditChecklist'],(result)=>{
        const savedState=result.seoAuditChecklist||{};const checklistContainer=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'},});checklist.forEach((cat,catIndex)=>{
          const catSection=GDI.createSection(cat.category,[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'6px'},children:cat.items.map((item,itemIndex)=>{
            const key=`${catIndex}-${itemIndex}`;const checked=savedState[key]||false;const label=GDI.createElement('label',{styles:{display:'flex',alignItems:'center',gap:'10px',padding:'10px 14px',
            background:checked?window.DESIGN_TOKENS.colors.successLight:'var(--gdi-surface)',border:`1px solid ${checked?window.DESIGN_TOKENS.colors.success:'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.md,
            cursor:'pointer',transition:`all ${DT.transitions.fast}`,},});const checkbox=GDI.createElement('input',{attrs:{type:'checkbox','data-key':key},});checkbox.checked=checked;const textSpan=GDI.createElement('span',
            {styles:{flex:'1',fontSize:DT.typography.sizes.base,color:checked?'var(--gdi-text-muted)':'var(--gdi-text-primary)',textDecoration:checked?'line-through':'none',},text:item,});label.appendChild(checkbox);label.appendChild(textSpan);label.addEventListener('change',
            ()=>{
              const allCheckboxes=content.querySelectorAll('input[type="checkbox"]');const state={};let totalChecked=0;allCheckboxes.forEach(cb=>{
                state[cb.dataset.key]=cb.checked;if(cb.checked)totalChecked++;
              });chrome.storage.local.set({seoAuditChecklist:state});const total=allCheckboxes.length;const percent=total>0?Math.round((totalChecked/total)*100):0;progressFill.style.width=`${percent}%`;const progressText=content.querySelector('#audit-progress-text')
              ;if(progressText)progressText.textContent=`${totalChecked}/${total} items (${percent}%)`;if(checkbox.checked){
                label.style.background=window.DESIGN_TOKENS.colors.successLight;label.style.borderColor=window.DESIGN_TOKENS.colors.success;textSpan.style.textDecoration='line-through';textSpan.style.color='var(--gdi-text-muted)';
              }else{
                label.style.background='var(--gdi-surface)';label.style.borderColor='var(--gdi-border)';textSpan.style.textDecoration='none';textSpan.style.color='var(--gdi-text-primary)';
              }
            });return label;
          }),}),]);checklistContainer.appendChild(catSection);
        });content.appendChild(checklistContainer);const allCheckboxes=content.querySelectorAll('input[type="checkbox"]');let totalChecked=0;allCheckboxes.forEach(cb=>{
          if(cb.checked)totalChecked++;
        });const percent=allCheckboxes.length>0?Math.round((totalChecked/allCheckboxes.length)*100):0;progressFill.style.width=`${percent}%`;const initProgressText=content.querySelector('#audit-progress-text');if(initProgressText)initProgressText.textContent=`${totalChecked}/${allCheckboxes.length} items (${percent}%)`;const btnRow=GDI.createElement('div',
        {styles:{display:'flex',gap:'10px',marginTop:'16px'}});btnRow.appendChild(GDI.createButton('🔄 Reset All',()=>{
          if(confirm('Reset all checklist items?')){
            content.querySelectorAll('input[type="checkbox"]').forEach(cb=>{
              cb.checked=false;cb.dispatchEvent(new Event('change',{bubbles:true}));
            });chrome.storage.local.remove('seoAuditChecklist');GDI.showNotification('✅ Checklist reset!','success');
          }
        },{variant:'danger'}));btnRow.appendChild(GDI.createButton('📤 Export Checklist',()=>{
          const state={};let checkedNum=0;let totalNum=0;content.querySelectorAll('input[type="checkbox"]').forEach(cb=>{
            state[cb.dataset.key]=cb.checked;totalNum++;if(cb.checked)checkedNum++;
          });const report=`SEO Audit Checklist Report\n ${'='.repeat(30)}\nDate: ${new Date().toLocaleDateString()}\nDomain: ${domain}\nProgress: ${checkedNum}/${totalNum} (${Math.round(checkedNum/totalNum*100)}%)\n\n`+checklist.map((cat,
          catIdx)=>`${cat.category}\n ${'-'.repeat(20)}\n ${cat.items.map((item,itemIdx)=>`[${state[`${catIdx}-${itemIdx}`]?'x':' '}] ${item}`).join('\n')}`).join('\n\n');const blob=new Blob([report],
          {type:'text/plain'});const blobUrl=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=blobUrl;a.download=`seo-checklist-${new Date().toISOString().split('T')[0]}.txt`;a.click();URL.revokeObjectURL(blobUrl);GDI.showNotification('✅ Checklist exported!',
          'success');
        },{variant:'secondary'}));content.appendChild(btnRow);
      });
      const{close}=coreModal('SEO Audit Checklist',content,{width:'700px'});
    }
    function toolFindLocalCitations(){
      const CURRENT_DOMAIN=location.hostname.replace(/^www\./i,'').toLowerCase();
      const CURRENT_URL=location.href.split('#')[0];
      const STORAGE_KEY=`citations_v2_ ${CURRENT_DOMAIN}`;
      const LEGACY_STORAGE_KEY=`citations_ ${CURRENT_DOMAIN}`;
      const SAVE_DEBOUNCE_MS=260;
      const STATUS_OPTIONS=[['Unchecked','Unchecked'],['Listed','Listed · consistent'],['Needs Update','Listed · needs update'],['Pending','Pending / submitted'],['Missing','Missing'],['Not Applicable',
      'Not applicable']];
      const NAP_OPTIONS=[['Unknown','NAP unknown'],['Consistent','NAP consistent'],['Mismatch','NAP mismatch'],['Partial','NAP partially verified']];
      const PRIORITY_WEIGHT={Critical:4,High:3,Medium:2,Low:1};
      const DIRECTORY_CATALOG=[{id:'google',name:'Google Business Profile',category:'Maps & Search',priority:'Critical',region:'Global',searchDomain:'google.com',publicDomain:'google.com',
      manageUrl:'https://business.google.com/add',note:'Core Google Search and Maps business profile.'},{id:'bing',name:'Bing Places for Business',category:'Maps & Search',priority:'Critical',
      region:'Global',searchDomain:'bing.com',publicDomain:'bing.com',manageUrl:'https://www.bingplaces.com/',note:'Business listing presence for Bing and Microsoft search experiences.'},
      {id:'apple',name:'Apple Business',category:'Maps & Search',priority:'Critical',region:'Global',searchDomain:'maps.apple.com',publicDomain:'maps.apple.com',manageUrl:'https://businessconnect.apple.com/',
      note:'Customer-facing business information used across Apple services.'},{id:'yelp',name:'Yelp',category:'Reviews',priority:'Critical',region:'Selected markets',searchDomain:'yelp.com',
      publicDomain:'yelp.com',manageUrl:'https://biz.yelp.com/claim',note:'Business profile and review presence.'},{id:'facebook',name:'Facebook Page',category:'Social',priority:'High',region:'Global',
      searchDomain:'facebook.com',publicDomain:'facebook.com',manageUrl:'https://www.facebook.com/pages/create/',note:'Organization/local business social presence.'},{id:'linkedin',name:'LinkedIn Page',
      category:'Social',priority:'High',region:'Global',searchDomain:'linkedin.com/company',publicDomain:'linkedin.com',manageUrl:'https://www.linkedin.com/company/setup/new/',note:'Organization/company profile.'},
      {id:'bbb',name:'Better Business Bureau',category:'Business Directory',priority:'High',region:'US / Canada',searchDomain:'bbb.org',publicDomain:'bbb.org',manageUrl:'https://www.bbb.org/',
      note:'Check applicability and local BBB requirements before submission.'},{id:'yellowpages',name:'Yellow Pages',category:'Business Directory',priority:'Medium',region:'US',searchDomain:'yellowpages.com',
      publicDomain:'yellowpages.com',manageUrl:'https://www.yellowpages.com/',note:'General local business directory.'},{id:'foursquare',name:'Foursquare',category:'Local Data',priority:'Medium',
      region:'Global',searchDomain:'foursquare.com',publicDomain:'foursquare.com',manageUrl:'https://foursquare.com/business/',note:'Location/place data and discovery ecosystem.'},{id:'tripadvisor',
      name:'Tripadvisor',category:'Travel & Reviews',priority:'Medium',region:'Global',searchDomain:'tripadvisor.com',publicDomain:'tripadvisor.com',manageUrl:'https://www.tripadvisor.com/Owners',
      note:'Most relevant to hospitality, attractions, restaurants and travel businesses.'},{id:'mapquest',name:'MapQuest',category:'Maps & Search',priority:'Medium',region:'US',searchDomain:'mapquest.com',
      publicDomain:'mapquest.com',manageUrl:'https://www.mapquest.com/',note:'Check current listing-management route before submission.'},{id:'chamber',name:'ChamberofCommerce.com',category:'Business Directory',
      priority:'Low',region:'US',searchDomain:'chamberofcommerce.com',publicDomain:'chamberofcommerce.com',manageUrl:'https://www.chamberofcommerce.com/',note:'General business directory; value varies by market.'},
      {id:'manta',name:'Manta',category:'Business Directory',priority:'Low',region:'US',searchDomain:'manta.com',publicDomain:'manta.com',manageUrl:'https://www.manta.com/',note:'General small-business directory.'},
      {id:'hotfrog',name:'Hotfrog',category:'Business Directory',priority:'Low',region:'Multiple markets',searchDomain:'hotfrog.com',publicDomain:'hotfrog.com',manageUrl:'https://www.hotfrog.com/',
      note:'General directory; availability and value vary by country.'}];
      let model={version:2,business:null,entries:{},customDirectories:[],updatedAt:''};
      let directories=[];
      let saveTimer=null;
      let activeFilter={query:'',priority:'All',status:'All',category:'All'};
      const clean=value=>String(value??'').replace(/\u00A0/g,' ').replace(/\s+/g,' ').trim();
      model.business=extractBusinessInfo();
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function safeUrl(value){
        const raw=clean(value);
        if(!raw)return'';
        try{
          const parsed=new URL(raw,location.href);
          if(!['http:','https:'].includes(parsed.protocol)){
            return'';
          }
          return parsed.href;
        }catch(error){
          return'';
        }
      }
      function safeOpen(value){
        const url=safeUrl(value);
        if(!url){
          toast('That URL is not a valid HTTP/HTTPS address.','warning');
          return;
        }
        window.open(url,'_blank','noopener,noreferrer');
      }
      async function copyText(text,successMessage='Copied.'){
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(String(text||''));
          }else{
            await navigator.clipboard.writeText(String(text||''));
          }
          toast(successMessage,'success');
        }catch(error){
          toast('Could not copy to the clipboard.','error');
        }
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function safeFilename(value){
        return String(value||'citation-audit').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90)||'citation-audit';
      }
      function todayIso(){
        const now=new Date();
        const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);
        return local.toISOString().slice(0,10);
      }
      function normalizePhone(value){
        return clean(value).replace(/[^\d+]/g,'');
      }
      function normalizedCompare(value){
        return clean(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
      }
      function csvEscape(value){
        return(`"${String(value??'').replace(/"/g,'""')}"`);
      }
      function extractBusinessInfo(){
        const jsonLd=extractBusinessJsonLd();
        const bodyText=document.body?.innerText||'';
        const pageTitle=document.title||'';
        const h1=clean(document.querySelector('h1')?.textContent);
        const ogSiteName=clean(document.querySelector('meta[property="og:site_name"]')?.getAttribute('content'));
        const telHref=document.querySelector('a[href^="tel:"]')?.getAttribute('href')||'';
        const visiblePhone=bodyText.match(/(?:\+\d{1,3}[\s().-]*)?(?:\(?\d{2,4}\)?[\s.-]*)?\d{3,4}[\s.-]\d{3,4}(?:\s*(?:ext\.?|x)\s*\d+)?/i)?.[0]||'';
        const addressElement=clean(document.querySelector('address')?.textContent);
        const postalMatch=bodyText.match(/\b[A-Z]\d[A-Z][ -]?\d[A-Z]\d\b|\b\d{5}(?:-\d{4})?\b|\b\d{4}\b/i)?.[0]||'';
        return{name:clean(jsonLd.name||ogSiteName||h1||pageTitle.split(/[-|–—]/)[0]||CURRENT_DOMAIN.split('.')[0]),phone:clean(jsonLd.telephone||decodeTelHref(telHref)||visiblePhone),street:clean(jsonLd.streetAddress||addressElement),
        city:clean(jsonLd.addressLocality),region:clean(jsonLd.addressRegion),postalCode:clean(jsonLd.postalCode||postalMatch),country:clean(jsonLd.addressCountry),website:safeUrl(jsonLd.url||CURRENT_URL)||CURRENT_URL};
      }
      function decodeTelHref(value){
        const raw=String(value||'');
        if(!raw.toLowerCase().startsWith('tel:')){
          return'';
        }
        try{
          return decodeURIComponent(raw.slice(4));
        }catch(error){
          return raw.slice(4);
        }
      }
      function extractBusinessJsonLd(){
        const candidates=[];
        document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{
          try{
            const parsed=JSON.parse(script.textContent||'');flattenJsonLd(parsed,candidates);
          }catch(error){
          }
        });
        const preferred=candidates.find(item=>isLocalBusinessType(item?.['@type']))||candidates.find(item=>hasType(item?.['@type'],'Organization'))||{};
        const address=preferred.address&&typeof preferred.address==='object'?preferred.address:{};
        return{name:preferred.name||'',telephone:preferred.telephone||'',url:preferred.url||'',streetAddress:address.streetAddress||'',addressLocality:address.addressLocality||'',addressRegion:address.addressRegion||'',
        postalCode:address.postalCode||'',addressCountry:typeof address.addressCountry==='string'?address.addressCountry:(address.addressCountry?.name||'')};
      }
      function flattenJsonLd(value,out){
        if(!value)return;
        if(Array.isArray(value)){
          value.forEach(item=>flattenJsonLd(item,out));
          return;
        }
        if(typeof value!=='object'){
          return;
        }
        if(value['@type']){
          out.push(value);
        }
        if(value['@graph']){
          flattenJsonLd(value['@graph'],out);
        }
      }
      function hasType(value,expected){
        if(Array.isArray(value)){
          return value.some(type=>String(type).toLowerCase()===String(expected).toLowerCase());
        }
        return(String(value||'').toLowerCase()===String(expected).toLowerCase());
      }
      function isLocalBusinessType(value){
        const types=Array.isArray(value)?value:[value];
        return types.some(type=>{
          const text=String(type||'').toLowerCase();return(text==='localbusiness'||text.endsWith('store')||text.includes('restaurant')||text.includes('hotel')||text.includes('medical')||text.includes('professionalservice')||text.includes('automotive')
          ||text.includes('homeandconstruction'));
        });
      }
      function storageGet(keys){
        return new Promise(resolve=>{
          if(typeof chrome!=='undefined'&&chrome.storage?.local){
            try{
              chrome.storage.local.get(keys,result=>{
                const runtimeError=chrome.runtime?.lastError;if(runtimeError){
                  resolve({});return;
                }
                resolve(result||{});
              });return;
            }catch(error){
            }
          }
          const result={};keys.forEach(key=>{
            try{
              const raw=localStorage.getItem(key);if(raw){
                result[key]=JSON.parse(raw);
              }
            }catch(error){
            }
          });resolve(result);
        });
      }
      function storageSet(values){
        return new Promise((resolve,reject)=>{
          if(typeof chrome!=='undefined'&&chrome.storage?.local){
            try{
              chrome.storage.local.set(values,()=>{
                const runtimeError=chrome.runtime?.lastError;if(runtimeError){
                  reject(new Error(runtimeError.message));return;
                }
                resolve();
              });return;
            }catch(error){
            }
          }
          try{
            Object.entries(values).forEach(([key,value])=>{
              localStorage.setItem(key,JSON.stringify(value));
            });resolve();
          }catch(error){
            reject(error);
          }
        });
      }
      function storageRemove(key){
        return new Promise((resolve,reject)=>{
          if(typeof chrome!=='undefined'&&chrome.storage?.local){
            try{
              chrome.storage.local.remove(key,()=>{
                const runtimeError=chrome.runtime?.lastError;if(runtimeError){
                  reject(new Error(runtimeError.message));return;
                }
                resolve();
              });return;
            }catch(error){
            }
          }
          try{
            localStorage.removeItem(key);resolve();
          }catch(error){
            reject(error);
          }
        });
      }
      async function loadModel(){
        const stored=await storageGet([STORAGE_KEY,LEGACY_STORAGE_KEY]);
        const current=stored[STORAGE_KEY];
        if(current&&typeof current==='object'){
          model={...model,...current,business:{...model.business,...(current.business||{})},entries:current.entries&&typeof current.entries==='object'?current.entries:{},customDirectories:Array.isArray(current.customDirectories)?current.customDirectories:[]
          };
        }else{
          migrateLegacyStatuses(stored[LEGACY_STORAGE_KEY]);
        }
        normalizeModel();
      }
      function migrateLegacyStatuses(legacy){
        if(!legacy||typeof legacy!=='object'){
          return;
        }
        Object.entries(legacy).forEach(([id,status])=>{
          const normalizedStatus=['Listed','Pending','Missing','Unchecked'].includes(status)?status:'Unchecked';model.entries[id]={status:normalizedStatus,nap:'Unknown',listingUrl:'',notes:'',
          lastChecked:''};
        });
      }
      function normalizeModel(){
        model.version=2;
        model.business=normalizeBusiness(model.business);
        model.entries=model.entries&&typeof model.entries==='object'?model.entries:{};
        model.customDirectories=Array.isArray(model.customDirectories)?model.customDirectories.map(normalizeCustomDirectory).filter(Boolean):[];
        directories=[...DIRECTORY_CATALOG,...model.customDirectories];
        directories.forEach(directory=>{
          if(!model.entries[directory.id]){
            model.entries[directory.id]=defaultEntry();
          }else{
            model.entries[directory.id]={...defaultEntry(),...model.entries[directory.id]};
          }
        });
      }
      function normalizeBusiness(business){
        const value=business||{};
        return{name:clean(value.name),phone:clean(value.phone),street:clean(value.street),city:clean(value.city),region:clean(value.region),postalCode:clean(value.postalCode),country:clean(value.country),
        website:safeUrl(value.website)||CURRENT_URL};
      }
      function normalizeCustomDirectory(value){
        if(!value||typeof value!=='object'){
          return null;
        }
        const name=clean(value.name);
        if(!name)return null;
        return{id:clean(value.id)||`custom_ ${Date.now()}_ ${Math.random().toString(36).slice(2,8)}`,name,category:clean(value.category)||'Custom',priority:['Critical','High','Medium','Low'].includes(value.priority)?value.priority:'Low',
        region:clean(value.region)||'Custom',searchDomain:clean(value.searchDomain),publicDomain:clean(value.publicDomain||value.searchDomain),manageUrl:safeUrl(value.manageUrl),note:clean(value.note),
        custom:true};
      }
      function defaultEntry(){
        return{status:'Unchecked',nap:'Unknown',listingUrl:'',notes:'',lastChecked:''};
      }
      function scheduleSave(){
        clearTimeout(saveTimer);
        saveTimer=setTimeout(saveModel,SAVE_DEBOUNCE_MS);
      }
      async function saveModel(){
        clearTimeout(saveTimer);
        model.updatedAt=new Date().toISOString();
        try{
          await storageSet({[STORAGE_KEY]:model});
          updateSaveStatus('Saved','success');
        }catch(error){
          console.error('Citation tracker save error:',error);
          updateSaveStatus('Save failed','error');
        }
      }
      function getBusinessFromInputs(){
        return normalizeBusiness({name:nameInput.value,phone:phoneInput.value,street:streetInput.value,city:cityInput.value,region:regionInput.value,postalCode:postalInput.value,country:countryInput.value,
        website:websiteInput.value});
      }
      function syncBusinessFromInputs(){
        model.business=getBusinessFromInputs();
        scheduleSave();
        renderNapSummary();
        updateStats();
      }
      function locationPhrase(business){
        return[business.city,business.region,business.postalCode].filter(Boolean).join(' ');
      }
      function buildDirectoryQuery(directory){
        const business=getBusinessFromInputs();
        const parts=[];
        if(directory.searchDomain){
          parts.push(`site:${directory.searchDomain}`);
        }
        if(business.name){
          parts.push(`"${business.name.replace(/"/g,'')}"`);
        }
        const location=locationPhrase(business);
        if(location){
          parts.push(`"${location.replace(/"/g,'')}"`);
        }
        if(business.phone&&normalizePhone(business.phone).length>=7){
          parts.push(`"${business.phone.replace(/"/g,'')}"`);
        }
        return parts.filter(Boolean).join(' ');
      }
      function buildSearchUrl(directory,engine='google'){
        const query=buildDirectoryQuery(directory);
        if(!query)return'';
        const encoded=encodeURIComponent(query);
        if(engine==='bing'){
          return(`https://www.bing.com/search?q=${encoded}`);
        }
        return(`https://www.google.com/search?q=${encoded}`);
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'87vh',minHeight:'650px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('📍 Local Citation & NAP Tracker Pro',`Audit directory presence, NAP consistency and submission progress for ${CURRENT_DOMAIN}.`,'var(--gdi-primary-gradient)'));
      const scrollArea=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'10px',flex:'1',minHeight:'0',overflowY:'auto',padding:'0 12px 12px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(scrollArea);
      const scopeNotice=GDI.createElement('div',{styles:{padding:'8px 10px',border:'1px solid var(--gdi-primary)',borderRadius:'8px',background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',
      fontSize:'8px',lineHeight:'1.45'},text:'This is an assisted citation auditor. “Check” opens a targeted search; you confirm the real listing/status because browser security prevents reliable cross-origin verification of arbitrary directory pages.'})
      ;
      scrollArea.appendChild(scopeNotice);
      const businessCard=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      const businessHeader=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',marginBottom:'8px'}});
      businessHeader.appendChild(GDI.createElement('strong',{styles:{fontSize:'10px',color:'var(--gdi-text-primary)'},text:'🏢 Canonical Business Information'}));
      const businessHeaderActions=GDI.createElement('div',{styles:{display:'flex',gap:'5px',flexWrap:'wrap'}});
      const refreshBusinessBtn=GDI.createButton('↻ Re-extract Page Data',()=>{
        const fresh=extractBusinessInfo();setBusinessInputs(fresh);syncBusinessFromInputs();toast('Business fields refreshed from the current page.','success');
      },{variant:'secondary',size:'sm',fullWidth:false});
      const copyNapBtn=GDI.createButton('📋 Copy NAP',()=>copyText(buildNapText(getBusinessFromInputs()),'Canonical NAP copied.'),{variant:'secondary',size:'sm',fullWidth:false});
      businessHeaderActions.append(refreshBusinessBtn,copyNapBtn);
      businessHeader.appendChild(businessHeaderActions);
      businessCard.appendChild(businessHeader);
      const businessGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(4,minmax(140px,1fr))',gap:'7px'}});
      const nameInput=makeInput('Business name',model.business.name);
      const phoneInput=makeInput('Phone',model.business.phone,'','tel');
      const streetInput=makeInput('Street address',model.business.street);
      const cityInput=makeInput('City / locality',model.business.city);
      const regionInput=makeInput('State / region',model.business.region);
      const postalInput=makeInput('Postal / ZIP',model.business.postalCode);
      const countryInput=makeInput('Country',model.business.country);
      const websiteInput=makeInput('Website',model.business.website,'','url');
      [nameInput,phoneInput,streetInput,cityInput,regionInput,postalInput,countryInput,websiteInput].forEach(field=>{
        businessGrid.appendChild(field.wrapper);field.input.addEventListener('input',syncBusinessFromInputs);
      });
      businessCard.appendChild(businessGrid);
      const napSummary=GDI.createElement('div',{styles:{marginTop:'8px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'6px'}});
      businessCard.appendChild(napSummary);
      scrollArea.appendChild(businessCard);
      const statsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(110px,1fr))',gap:'7px'}});
      scrollArea.appendChild(statsGrid);
      const controlCard=GDI.createElement('section',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const controls=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(210px,1fr) repeat(3,minmax(125px,.45fr)) auto auto',gap:'6px',alignItems:'end'}});
      const searchInput=makeNativeInput('search','','Search directory/category…');
      const priorityFilter=makeNativeSelect([['All','All priorities'],['Critical','Critical'],['High','High'],['Medium','Medium'],['Low','Low']]);
      const statusFilter=makeNativeSelect([['All','All statuses'],...STATUS_OPTIONS]);
      const categoryFilter=makeNativeSelect([['All','All categories']]);
      const addCustomBtn=GDI.createButton('+ Custom Directory',openCustomDirectoryDialog,{variant:'secondary',size:'sm',fullWidth:false});
      const openUncheckedBtn=GDI.createButton('🔎 Search Next',openNextUnchecked,{variant:'primary',size:'sm',fullWidth:false});
      controls.append(searchInput,priorityFilter,statusFilter,categoryFilter,addCustomBtn,openUncheckedBtn);
      controlCard.appendChild(controls);
      scrollArea.appendChild(controlCard);
      const tableContainer=GDI.createElement('div',{styles:{minHeight:'340px',overflowX:'auto',overflowY:'visible',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'},
      attrs:{className:'gdi-scrollbar'}});
      scrollArea.appendChild(tableContainer);
      const footerActions=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap'}});
      const saveStatus=GDI.createElement('span',{styles:{fontSize:'8px',color:'var(--gdi-text-muted)'},text:'Loading…'});
      const exportActions=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const csvBtn=GDI.createButton('⬇ CSV',exportCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const jsonBtn=GDI.createButton('⬇ JSON Backup',exportJson,{variant:'secondary',size:'sm',fullWidth:false});
      const importBtn=GDI.createButton('⬆ Import JSON',importJson,{variant:'secondary',size:'sm',fullWidth:false});
      const resetBtn=GDI.createButton('↺ Reset Audit',resetAudit,{variant:'danger',size:'sm',fullWidth:false});
      exportActions.append(csvBtn,jsonBtn,importBtn,resetBtn);
      footerActions.append(saveStatus,exportActions);
      scrollArea.appendChild(footerActions);
      function makeInput(label,value='',placeholder='',type='text'){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        const input=makeNativeInput(type,value,placeholder);
        wrapper.appendChild(input);
        return{wrapper,input};
      }
      function makeNativeInput(type='text',value='',placeholder=''){
        const input=document.createElement('input');
        input.type=type;
        input.value=value;
        input.placeholder=placeholder;
        input.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        return input;
      }
      function makeNativeSelect(options){
        const select=document.createElement('select');
        select.style.cssText=['width:100%','box-sizing:border-box','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:600 9px system-ui,sans-serif','outline:none'].join(';');
        options.forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
        });
        return select;
      }
      function statCard(label,value,note='',tone='default'){
        const palette={default:['var(--gdi-surface)','var(--gdi-text-primary)'],success:['var(--gdi-success-light)','var(--gdi-success)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const colors=palette[tone]||palette.default;
        const card=GDI.createElement('div',{styles:{padding:'8px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:colors[0]}});
        card.append(GDI.createElement('div',{styles:{fontSize:'7px',textTransform:'uppercase',fontWeight:'900',color:'var(--gdi-text-muted)'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        fontSize:'17px',fontWeight:'900',color:colors[1]},text:String(value)}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',fontSize:'7px',color:'var(--gdi-text-muted)'},text:note}));
        }
        return card;
      }
      function updateSaveStatus(text,tone='default'){
        const colors={default:'var(--gdi-text-muted)',success:'var(--gdi-success)',error:'var(--gdi-error)',warning:'var(--gdi-warning)'};
        saveStatus.textContent=text;
        saveStatus.style.color=colors[tone]||colors.default;
      }
      function setBusinessInputs(business){
        const normalized=normalizeBusiness(business);
        nameInput.value=normalized.name;
        phoneInput.value=normalized.phone;
        streetInput.value=normalized.street;
        cityInput.value=normalized.city;
        regionInput.value=normalized.region;
        postalInput.value=normalized.postalCode;
        countryInput.value=normalized.country;
        websiteInput.value=normalized.website;
      }
      function buildNapText(business){
        const address=[business.street,[business.city,business.region,business.postalCode].filter(Boolean).join(' '),business.country].filter(Boolean).join(', ');
        return[business.name,address,business.phone,business.website].filter(Boolean).join('\n');
      }
      function renderNapSummary(){
        napSummary.innerHTML='';
        const business=getBusinessFromInputs();
        const values=[['Name',business.name,Boolean(business.name)],['Address',[business.street,business.city,business.region,business.postalCode,business.country].filter(Boolean).join(', '),
        Boolean(business.street||business.city)],['Phone',business.phone,normalizePhone(business.phone).length>=7],['Website',business.website,Boolean(safeUrl(business.website))]];
        values.forEach(([label,value,valid])=>{
          napSummary.appendChild(GDI.createElement('div',{styles:{padding:'6px 7px',borderRadius:'7px',background:valid?'var(--gdi-success-light)':'var(--gdi-warning-light)',color:valid?'var(--gdi-success)':'var(--gdi-warning)',
          fontSize:'8px',lineHeight:'1.35'},text:`${valid?'✓':'⚠'} ${label}: ${value||'Not detected'}`}));
        });
      }
      function populateCategoryFilter(){
        const current=categoryFilter.value||'All';
        const categories=Array.from(new Set(directories.map(directory=>directory.category))).sort();
        categoryFilter.innerHTML='';
        [['All','All categories'],...categories.map(category=>[category,category])].forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;categoryFilter.appendChild(option);
        });
        categoryFilter.value=categories.includes(current)?current:'All';
      }
      function filteredDirectories(){
        return directories.filter(directory=>{
          const entry=model.entries[directory.id]||defaultEntry();if(activeFilter.priority!=='All'&&directory.priority!==activeFilter.priority){
            return false;
          }
          if(activeFilter.status!=='All'&&entry.status!==activeFilter.status){
            return false;
          }
          if(activeFilter.category!=='All'&&directory.category!==activeFilter.category){
            return false;
          }
          const query=activeFilter.query.toLowerCase();if(query){
            const haystack=[directory.name,directory.category,directory.priority,directory.region,directory.note,entry.status,entry.nap,entry.listingUrl,entry.notes].join(' ').toLowerCase();if(!haystack.includes(query)){
              return false;
            }
          }
          return true;
        });
      }
      function updateStats(){
        statsGrid.innerHTML='';
        let listed=0;
        let needsUpdate=0;
        let pending=0;
        let missing=0;
        let unchecked=0;
        let consistent=0;
        let mismatch=0;
        let completedWeight=0;
        let applicableWeight=0;
        directories.forEach(directory=>{
          const entry=model.entries[directory.id]||defaultEntry();const weight=PRIORITY_WEIGHT[directory.priority]||1;if(entry.status!=='Not Applicable'){
            applicableWeight+=weight;
          }
          if(entry.status==='Listed'){
            listed+=1;completedWeight+=weight;
          }else if(entry.status==='Needs Update'){
            needsUpdate+=1;
          }else if(entry.status==='Pending'){
            pending+=1;
          }else if(entry.status==='Missing'){
            missing+=1;
          }else if(entry.status==='Unchecked'){
            unchecked+=1;
          }
          if(entry.nap==='Consistent'){
            consistent+=1;
          }else if(entry.nap==='Mismatch'){
            mismatch+=1;
          }
        });
        const completion=applicableWeight>0?Math.round(completedWeight/applicableWeight*100):0;
        statsGrid.append(statCard('Listed',listed,'','success'),statCard('Needs Update',needsUpdate,'',needsUpdate?'warning':'default'),statCard('Pending',pending),statCard('Missing',missing,
        '',missing?'error':'default'),statCard('Unchecked',unchecked),statCard('NAP Consistent',consistent,mismatch?`${mismatch} mismatch`:''),statCard('Weighted Coverage',`${completion}%`,
        'Listed only'));
      }
      function renderTable(){
        updateStats();
        const rows=filteredDirectories();
        tableContainer.innerHTML='';
        if(!rows.length){
          tableContainer.appendChild(GDI.createElement('div',{styles:{padding:'42px 20px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'10px'},text:'No citation sources match the current filters.'}));
          return;
        }
        const table=document.createElement('table');
        table.style.cssText=['width:100%','min-width:1180px','border-collapse:collapse','font:9px/1.35 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const headerRow=document.createElement('tr');
        ['Source','Priority','Status','NAP','Listing URL','Last checked','Discovery','Manage','Notes'].forEach(label=>{
          const th=document.createElement('th');th.textContent=label;th.style.cssText=['position:sticky','top:0','z-index:2','padding:8px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','font-size:8px','text-transform:uppercase','white-space:nowrap'].join(';');headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        const tbody=document.createElement('tbody');
        rows.forEach(directory=>{
          tbody.appendChild(createDirectoryRow(directory));
        });
        table.append(thead,tbody);
        tableContainer.appendChild(table);
      }
      function createDirectoryRow(directory){
        const entry=model.entries[directory.id]||defaultEntry();
        const row=document.createElement('tr');
        row.style.background=entry.status==='Listed'?'var(--gdi-success-light)':entry.status==='Needs Update'?'var(--gdi-warning-light)':'transparent';
        row.style.borderBottom='1px solid var(--gdi-border)';
        const sourceCell=makeCell();
        sourceCell.append(GDI.createElement('div',{styles:{fontSize:'9px',fontWeight:'900',color:'var(--gdi-text-primary)'},text:directory.name}),GDI.createElement('div',{styles:{marginTop:'2px',
        color:'var(--gdi-text-muted)',fontSize:'7px'},text:`${directory.category} · ${directory.region}`}));
        if(directory.note){
          sourceCell.title=directory.note;
        }
        const priorityCell=makeCell();
        priorityCell.appendChild(priorityBadge(directory.priority));
        const statusCell=makeCell();
        const statusSelect=makeNativeSelect(STATUS_OPTIONS);
        statusSelect.value=entry.status;
        statusSelect.style.minWidth='135px';
        statusSelect.addEventListener('change',()=>{
          entry.status=statusSelect.value;if(entry.status!=='Unchecked'){
            entry.lastChecked=todayIso();
          }
          model.entries[directory.id]=entry;scheduleSave();renderTable();
        });
        statusCell.appendChild(statusSelect);
        const napCell=makeCell();
        const napSelect=makeNativeSelect(NAP_OPTIONS);
        napSelect.value=entry.nap;
        napSelect.style.minWidth='125px';
        napSelect.addEventListener('change',()=>{
          entry.nap=napSelect.value;entry.lastChecked=todayIso();if(entry.nap==='Mismatch'&&entry.status==='Listed'){
            entry.status='Needs Update';
          }
          model.entries[directory.id]=entry;scheduleSave();renderTable();
        });
        napCell.appendChild(napSelect);
        const urlCell=makeCell();
        const listingUrlInput=makeNativeInput('url',entry.listingUrl,'https://listing…');
        listingUrlInput.style.minWidth='190px';
        listingUrlInput.addEventListener('change',()=>{
          entry.listingUrl=safeUrl(listingUrlInput.value);listingUrlInput.value=entry.listingUrl;if(entry.listingUrl&&entry.status==='Unchecked'){
            entry.status='Listed';
          }
          if(entry.listingUrl){
            entry.lastChecked=todayIso();
          }
          model.entries[directory.id]=entry;scheduleSave();renderTable();
        });
        urlCell.appendChild(listingUrlInput);
        if(entry.listingUrl){
          const openListing=GDI.createButton('↗',()=>safeOpen(entry.listingUrl),{variant:'secondary',size:'sm',fullWidth:false});
          openListing.title='Open saved listing';
          openListing.style.marginLeft='4px';
          urlCell.appendChild(openListing);
        }
        const checkedCell=makeCell();
        const dateInput=makeNativeInput('date',entry.lastChecked||'');
        dateInput.style.minWidth='125px';
        dateInput.addEventListener('change',()=>{
          entry.lastChecked=dateInput.value;model.entries[directory.id]=entry;scheduleSave();
        });
        checkedCell.appendChild(dateInput);
        const discoveryCell=makeCell();
        const searchGoogleBtn=GDI.createButton('Google',()=>{
          const url=buildSearchUrl(directory,'google');if(!url){
            toast('Enter a business name or location first.','warning');return;
          }
          entry.lastChecked=todayIso();model.entries[directory.id]=entry;scheduleSave();safeOpen(url);
        },{variant:'secondary',size:'sm',fullWidth:false});
        const queryBtn=GDI.createButton('📋',()=>copyText(buildDirectoryQuery(directory),'Discovery query copied.'),{variant:'secondary',size:'sm',fullWidth:false});
        queryBtn.title='Copy site-search query';
        discoveryCell.append(searchGoogleBtn,queryBtn);
        const manageCell=makeCell();
        const manageBtn=GDI.createButton(entry.status==='Listed'?'Manage':'Claim / Add',()=>{
          if(!directory.manageUrl){
            toast('No management URL is stored for this source.','warning');return;
          }
          safeOpen(directory.manageUrl);
        },{variant:entry.status==='Missing'?'primary':'secondary',size:'sm',fullWidth:false});
        if(!directory.manageUrl){
          manageBtn.disabled=true;
        }
        manageCell.appendChild(manageBtn);
        if(directory.custom){
          const removeBtn=GDI.createButton('✕',()=>removeCustomDirectory(directory.id),{variant:'danger',size:'sm',fullWidth:false});
          removeBtn.title='Remove custom directory';
          removeBtn.style.marginLeft='4px';
          manageCell.appendChild(removeBtn);
        }
        const notesCell=makeCell();
        const notesInput=document.createElement('textarea');
        notesInput.value=entry.notes||'';
        notesInput.placeholder='Mismatch details, claim notes…';
        notesInput.rows=2;
        notesInput.style.cssText=['width:210px','box-sizing:border-box','padding:6px 7px','resize:vertical','border:1px solid var(--gdi-border)','border-radius:6px','background:var(--gdi-surface)',
        'color:var(--gdi-text-primary)','font:600 8px/1.35 system-ui,sans-serif','outline:none'].join(';');
        notesInput.addEventListener('input',()=>{
          entry.notes=notesInput.value;model.entries[directory.id]=entry;scheduleSave();
        });
        notesCell.appendChild(notesInput);
        [sourceCell,priorityCell,statusCell,napCell,urlCell,checkedCell,discoveryCell,manageCell,notesCell].forEach(cell=>row.appendChild(cell));
        return row;
      }
      function makeCell(){
        const td=document.createElement('td');
        td.style.cssText=['padding:7px','vertical-align:top','color:var(--gdi-text-secondary)'].join(';');
        return td;
      }
      function priorityBadge(priority){
        const palette={Critical:['var(--gdi-error-light)','var(--gdi-error)'],High:['var(--gdi-warning-light)','var(--gdi-warning)'],Medium:['var(--gdi-primary-light)','var(--gdi-primary)'],
        Low:['var(--gdi-surface-secondary)','var(--gdi-text-muted)']};
        const colors=palette[priority]||palette.Low;
        return GDI.createElement('span',{styles:{display:'inline-block',padding:'3px 6px',borderRadius:'999px',background:colors[0],color:colors[1],fontSize:'7px',fontWeight:'900'},text:priority});
      }
      function openCustomDirectoryDialog(){
        const modalContent=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'8px'}});
        const name=makeInput('Directory name');
        const domain=makeInput('Public/search domain','','example.com');
        const manage=makeInput('Claim/manage URL','','https://example.com/claim','url');
        const category=makeInput('Category','Custom');
        const region=makeInput('Region','Custom');
        const priorityWrap=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px'}});
        priorityWrap.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:'Priority'}));
        const priority=makeNativeSelect([['Critical','Critical'],['High','High'],['Medium','Medium'],['Low','Low']]);
        priority.value='Low';
        priorityWrap.appendChild(priority);
        const add=GDI.createButton('Add Directory',()=>{
          const normalizedName=clean(name.input.value);if(!normalizedName){
            toast('Enter a directory name.','warning');return;
          }
          const searchDomain=clean(domain.input.value).replace(/^https?:\/\//i,'').replace(/\/.*$/,'');const directory={id:`custom_ ${Date.now()}_ ${Math.random().toString(36).slice(2,8)}`,name:normalizedName,
          category:clean(category.input.value)||'Custom',priority:priority.value,region:clean(region.input.value)||'Custom',searchDomain,publicDomain:searchDomain,manageUrl:safeUrl(manage.input.value),
          note:'',custom:true};model.customDirectories.push(directory);model.entries[directory.id]=defaultEntry();directories.push(directory);scheduleSave();populateCategoryFilter();renderTable();toast('Custom citation source added.',
          'success');close?.();
        },{variant:'primary',size:'sm',fullWidth:false});
        modalContent.append(name.wrapper,domain.wrapper,manage.wrapper,category.wrapper,region.wrapper,priorityWrap,add);
        const{close}=GDI.createModal('Add Custom Citation Source',modalContent,{width:'480px',maxWidth:'94vw'});
      }
      function removeCustomDirectory(id){
        const directory=model.customDirectories.find(item=>item.id===id);
        if(!directory){
          return;
        }
        if(!window.confirm(`Remove custom citation source "${directory.name}"?`)){
          return;
        }
        model.customDirectories=model.customDirectories.filter(item=>item.id!==id);
        directories=directories.filter(item=>item.id!==id);
        delete model.entries[id];
        scheduleSave();
        populateCategoryFilter();
        renderTable();
      }
      function openNextUnchecked(){
        const candidates=filteredDirectories().filter(directory=>{
          const status=model.entries[directory.id]?.status||'Unchecked';return(status==='Unchecked'||status==='Missing'||status==='Needs Update');
        }).sort((a,b)=>(PRIORITY_WEIGHT[b.priority]||1)-(PRIORITY_WEIGHT[a.priority]||1));
        if(!candidates.length){
          toast('No unchecked/missing/update-needed source matches the current filters.','info');
          return;
        }
        const directory=candidates[0];
        const url=buildSearchUrl(directory,'google');
        if(!url){
          toast('Enter the business name/location first.','warning');
          return;
        }
        model.entries[directory.id].lastChecked=todayIso();
        scheduleSave();
        safeOpen(url);
      }
      function exportCsv(){
        const business=getBusinessFromInputs();
        const headers=['Directory','Category','Priority','Region','Status','NAP Status','Listing URL','Last Checked','Manage URL','Discovery Query','Notes','Canonical Business Name','Canonical Phone',
        'Canonical Street','Canonical City','Canonical Region','Canonical Postal','Canonical Country','Canonical Website'];
        const rows=directories.map(directory=>{
          const entry=model.entries[directory.id]||defaultEntry();return[directory.name,directory.category,directory.priority,directory.region,entry.status,entry.nap,entry.listingUrl,entry.lastChecked,
          directory.manageUrl,buildDirectoryQuery(directory),entry.notes,business.name,business.phone,business.street,business.city,business.region,business.postalCode,business.country,business.website];
        });
        const csv=[headers,...rows].map(row=>row.map(csvEscape).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`citation-audit-${safeFilename(CURRENT_DOMAIN)}-${todayIso()}.csv`);
        toast('Citation audit CSV exported.','success');
      }
      function exportJson(){
        model.business=getBusinessFromInputs();
        model.updatedAt=new Date().toISOString();
        const backup={...model,domain:CURRENT_DOMAIN,exportedAt:new Date().toISOString(),catalogVersion:2};
        downloadBlob(new Blob([JSON.stringify(backup,null,2)],{type:'application/json;charset=utf-8'}),`citation-audit-${safeFilename(CURRENT_DOMAIN)}-${todayIso()}.json`);
        toast('Citation audit JSON backup exported.','success');
      }
      function importJson(){
        const input=document.createElement('input');
        input.type='file';
        input.accept='application/json,.json';
        input.addEventListener('change',async()=>{
          const file=input.files?.[0];if(!file){
            return;
          }
          try{
            const parsed=JSON.parse(await file.text());if(!parsed||typeof parsed!=='object'){
              throw new Error('Invalid JSON audit format');
            }
            if(parsed.entries&&typeof parsed.entries==='object'){
              model.entries={...model.entries,...parsed.entries};
            }
            if(parsed.business&&typeof parsed.business==='object'){
              model.business=normalizeBusiness(parsed.business);
            }
            if(Array.isArray(parsed.customDirectories)){
              model.customDirectories=parsed.customDirectories.map(normalizeCustomDirectory).filter(Boolean);
            }
            normalizeModel();setBusinessInputs(model.business);populateCategoryFilter();renderNapSummary();renderTable();await saveModel();toast('Citation audit JSON imported.','success');
          }catch(error){
            toast(`Could not import JSON: ${error.message}`,'error');
          }
        });
        input.click();
      }
      async function resetAudit(){
        if(!window.confirm(`Reset all citation statuses, URLs, notes and custom sources for ${CURRENT_DOMAIN}? Canonical business fields will be re-extracted from this page.`)){
          return;
        }
        try{
          await storageRemove(STORAGE_KEY);
          model={version:2,business:extractBusinessInfo(),entries:{},customDirectories:[],updatedAt:''};
          directories=[...DIRECTORY_CATALOG];
          directories.forEach(directory=>{
            model.entries[directory.id]=defaultEntry();
          });
          setBusinessInputs(model.business);
          populateCategoryFilter();
          renderNapSummary();
          renderTable();
          await saveModel();
          toast('Citation audit reset.','success');
        }catch(error){
          toast(`Could not reset the audit: ${error.message}`,'error');
        }
      }
      searchInput.addEventListener('input',()=>{
        activeFilter.query=searchInput.value;renderTable();
      });
      priorityFilter.addEventListener('change',()=>{
        activeFilter.priority=priorityFilter.value;renderTable();
      });
      statusFilter.addEventListener('change',()=>{
        activeFilter.status=statusFilter.value;renderTable();
      });
      categoryFilter.addEventListener('change',()=>{
        activeFilter.category=categoryFilter.value;renderTable();
      });
      GDI.createModal('Local Citation & NAP Tracker Pro',content,{width:'1220px',maxWidth:'96vw'});
      init();
      async function init(){
        updateSaveStatus('Loading saved audit…');
        await loadModel();
        setBusinessInputs(model.business);
        populateCategoryFilter();
        renderNapSummary();
        renderTable();
        updateSaveStatus(model.updatedAt?`Saved · ${new Date(model.updatedAt).toLocaleString()}`:'Ready','success');
      }
    }
    function toolExtractColorTheme(){
      const MAX_SCAN_ELEMENTS=12000;
      const MAX_CSS_RULES=9000;
      const MAX_VARIABLES=1200;
      const MAX_GRADIENTS=500;
      const MAX_CONTRAST_SAMPLES=700;
      const MAX_CONTRAST_ROWS=120;
      const PSEUDO_TYPES=['::before','::after'];
      const CLUSTER_DISTANCE=28;
      let scanSerial=0;
      let scanResult=null;
      let activeTab='palette';
      let searchQuery='';
      let destroyed=false;
      const normalizeCache=new Map();
      let colorProbe=null;
      const clean=value=>String(value??'').replace(/\u00A0/g,' ').replace(/\s+/g,' ').trim();
      const toast=(message,type='info')=>{
        GDI.showNotification?.(message,type);
      }
      ;
      function clamp(value,min,max,fallback){
        const number=Number(value);
        if(!Number.isFinite(number)){
          return fallback;
        }
        return Math.max(min,Math.min(max,number));
      }
      function escapeHtml(value){
        if(typeof GDI.escapeHtml==='function'){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      function safeFilename(value){
        return String(value||'color-theme').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,90)||'color-theme';
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function directTextOf(element){
        const parts=[];
        element.childNodes.forEach(node=>{
          if(node.nodeType===Node.TEXT_NODE){
            const value=clean(node.nodeValue);if(value){
              parts.push(value);
            }
          }
        });
        return parts.join(' ');
      }
      function buildSimpleSelector(element){
        if(!element)return'';
        const tag=element.tagName?.toLowerCase()||'';
        if(element.id){
          try{
            return(`${tag}#${CSS.escape(element.id)}`);
          }catch(error){
            return`${tag}#${element.id}`;
          }
        }
        let classes=[];
        try{
          classes=Array.from(element.classList||[]).slice(0,3).map(name=>`.${CSS.escape(name)}`);
        }catch(error){
        }
        return(`${tag}${classes.join('')}`);
      }
      function isElementVisible(element,style=null){
        try{
          const computed=style||getComputedStyle(element);
          if(computed.display==='none'||computed.visibility==='hidden'||Number(computed.opacity)===0){
            return false;
          }
          const rect=element.getBoundingClientRect();
          return(rect.width>0&&rect.height>0);
        }catch(error){
          return false;
        }
      }
      function matchesSearch(...values){
        const query=searchQuery.toLowerCase();
        if(!query){
          return true;
        }
        return values.flat(Infinity).join(' ').toLowerCase().includes(query);
      }
      function ensureColorProbe(){
        if(colorProbe&&colorProbe.isConnected){
          return colorProbe;
        }
        colorProbe=document.createElement('span');
        colorProbe.setAttribute('aria-hidden','true');
        colorProbe.style.cssText=['position:fixed','left:-99999px','top:-99999px','width:1px','height:1px','pointer-events:none','visibility:hidden','contain:strict'].join(';');
        (document.body||document.documentElement).appendChild(colorProbe);
        return colorProbe;
      }
      function parseComputedColor(value){
        const text=String(value||'').trim();
        if(!text||text==='none'||text==='transparent'){
          return null;
        }
        const rgbMatch=text.match(/^rgba?\(\s*([\d.]+)%?\s*(?:,|\s)\s*([\d.]+)%?\s*(?:,|\s)\s*([\d.]+)%?(?:\s*(?:,|\/)\s*([\d.]+%?))?\s*\)$/i);
        if(rgbMatch){
          const percent=/%/.test(rgbMatch[0].split(/[\/,]/)[0]);
          const convert=raw=>percent?clamp(Number(raw)*2.55,0,255,0):clamp(Number(raw),0,255,0);
          let alpha=1;
          if(rgbMatch[4]!==undefined){
            alpha=String(rgbMatch[4]).includes('%')?clamp(parseFloat(rgbMatch[4])/100,0,1,1):clamp(parseFloat(rgbMatch[4]),0,1,1);
          }
          return{r:Math.round(convert(rgbMatch[1])),g:Math.round(convert(rgbMatch[2])),b:Math.round(convert(rgbMatch[3])),a:alpha};
        }
        const hexMatch=text.match(/^#([0-9a-f]{3,8})$/i);
        if(hexMatch){
          let hex=hexMatch[1];
          if(hex.length===3||hex.length===4){
            hex=hex.split('').map(char=>char+char).join('');
          }
          if(hex.length===6||hex.length===8){
            return{r:parseInt(hex.slice(0,2),16),g:parseInt(hex.slice(2,4),16),b:parseInt(hex.slice(4,6),16),a:hex.length===8?parseInt(hex.slice(6,8),16)/255:1};
          }
        }
        return null;
      }
      function normalizeColor(value){
        const raw=String(value||'').trim();
        if(!raw||raw==='none'||raw==='transparent'){
          return null;
        }
        if(normalizeCache.has(raw)){
          return normalizeCache.get(raw);
        }
        let parsed=parseComputedColor(raw);
        if(!parsed){
          try{
            if(typeof CSS!=='undefined'&&typeof CSS.supports==='function'&&!CSS.supports('color',raw)){
              normalizeCache.set(raw,null);
              return null;
            }
            const probe=ensureColorProbe();
            probe.style.color='';
            probe.style.color=raw;
            if(!probe.style.color){
              normalizeCache.set(raw,null);
              return null;
            }
            parsed=parseComputedColor(getComputedStyle(probe).color);
          }catch(error){
            parsed=null;
          }
        }
        if(!parsed||parsed.a<=0.02){
          normalizeCache.set(raw,null);
          return null;
        }
        const normalized={...parsed,hex:rgbToHex(parsed),key:colorKey(parsed),css:colorToCss(parsed),hsl:rgbToHsl(parsed),luminance:relativeLuminance(parsed)};
        normalizeCache.set(raw,normalized);
        return normalized;
      }
      function rgbToHex(color){
        const part=value=>Math.round(clamp(value,0,255,0)).toString(16).padStart(2,'0').toUpperCase();
        return(`#${part(color.r)}${part(color.g)}${part(color.b)}`);
      }
      function colorKey(color){
        const alpha=Math.round(clamp(color.a,0,1,1)*1000)/1000;
        return(alpha>=0.999?rgbToHex(color):`${rgbToHex(color)}@${alpha}`);
      }
      function colorToCss(color){
        if(color.a>=0.999){
          return rgbToHex(color);
        }
        return(`rgba(${Math.round(color.r)}, ${Math.round(color.g)}, ${Math.round(color.b)}, ${Number(color.a.toFixed(3))})`);
      }
      function rgbToHsl(color){
        let r=color.r/255;
        let g=color.g/255;
        let b=color.b/255;
        const max=Math.max(r,g,b);
        const min=Math.min(r,g,b);
        let h=0;
        let s=0;
        const l=(max+min)/2;
        const delta=max-min;
        if(delta){
          s=l>0.5?delta/(2-max-min):delta/(max+min);
          switch(max){case r:h=(g-b)/delta+(g<b?6:0);
          break;
          case g:h=(b-r)/delta+2;
          break;
          default:h=(r-g)/delta+4;
          }h/=6;
        }
        return{h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)};
      }
      function relativeLuminance(color){
        const channels=[color.r,color.g,color.b].map(channel=>{
          const value=channel/255;return value<=0.04045?value/12.92:Math.pow((value+0.055)/1.055,2.4);
        });
        return(0.2126*channels[0]+0.7152*channels[1]+0.0722*channels[2]);
      }
      function contrastRatio(colorA,colorB){
        const a=relativeLuminance(colorA);
        const b=relativeLuminance(colorB);
        return(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
      }
      function compositeColor(foreground,background){
        const alpha=clamp(foreground.a,0,1,1);
        const bgAlpha=clamp(background.a,0,1,1);
        const outAlpha=alpha+bgAlpha*(1-alpha);
        if(outAlpha<=0){
          return{r:0,g:0,b:0,a:0};
        }
        return{r:(foreground.r*alpha+background.r*bgAlpha*(1-alpha))/outAlpha,g:(foreground.g*alpha+background.g*bgAlpha*(1-alpha))/outAlpha,b:(foreground.b*alpha+background.b*bgAlpha*(1-alpha))/outAlpha,
        a:outAlpha};
      }
      function perceivedTextColor(background){
        const black={r:0,g:0,b:0,a:1};
        const white={r:255,g:255,b:255,a:1};
        return(contrastRatio(background,black)>=contrastRatio(background,white)?'#000000':'#FFFFFF');
      }
      function colorDistance(a,b){
        return Math.sqrt(Math.pow(a.r-b.r,2)+Math.pow(a.g-b.g,2)+Math.pow(a.b-b.b,2));
      }
      function extractGradientColors(value){
        const text=String(value||'');
        if(!/gradient\(/i.test(text)){
          return[];
        }
        const found=[];
        const patterns=[/#[0-9a-f]{3,8}\b/gi,/rgba?\([^)]*\)/gi,/hsla?\([^)]*\)/gi,/\b(?:transparent|black|white|red|green|blue|yellow|orange|purple|pink|gray|grey)\b/gi];
        patterns.forEach(pattern=>{
          const matches=text.match(pattern)||[];matches.forEach(token=>{
            const color=normalizeColor(token);if(color){
              found.push(color);
            }
          });
        });
        const unique=new Map();
        found.forEach(color=>{
          unique.set(color.key,color);
        });
        return Array.from(unique.values());
      }
      function createScanResult(){
        return{scannedAt:new Date().toISOString(),url:location.href,title:document.title||'',totalDomElements:document.body?.querySelectorAll('*').length||0,scannedElements:0,visibleElements:0,
        textElements:0,truncated:false,colors:new Map(),gradients:new Map(),cssVariables:new Map(),inaccessibleStylesheets:0,cssRulesScanned:0,contrast:{checked:0,flagged:0,skippedComplexBackground:0,
        rows:[]},observations:[],palette:[],clusters:[],tokens:null};
      }
      function ensureColorEntry(result,color){
        if(!result.colors.has(color.key)){
          result.colors.set(color.key,{...color,score:0,count:0,roles:{background:0,text:0,border:0,outline:0,decoration:0,fill:0,stroke:0,gradient:0,pseudo:0},roleCounts:{background:0,text:0,
          border:0,outline:0,decoration:0,fill:0,stroke:0,gradient:0,pseudo:0},selectors:new Set(),samples:[]});
        }
        return result.colors.get(color.key);
      }
      function recordColor(result,rawColor,role,weight,element=null,sampleText=''){
        const color=typeof rawColor==='object'&&rawColor?.key?rawColor:normalizeColor(rawColor);
        if(!color||!Number.isFinite(weight)||weight<=0){
          return;
        }
        const entry=ensureColorEntry(result,color);
        const effectiveWeight=weight*clamp(color.a,0.08,1,1);
        entry.score+=effectiveWeight;
        entry.count+=1;
        if(entry.roles[role]!==undefined){
          entry.roles[role]+=effectiveWeight;
          entry.roleCounts[role]+=1;
        }
        if(element){
          const selector=buildSimpleSelector(element);
          if(selector){
            entry.selectors.add(selector);
          }
          if(entry.samples.length<6){
            entry.samples.push({selector,role,text:clean(sampleText).slice(0,120)});
          }
        }
      }
      async function scanTheme(){
        const serial=++scanSerial;
        rescanBtn.disabled=true;
        setStatus('Scanning rendered colors…','warning');
        const result=createScanResult();
        const allElements=Array.from(document.body?.querySelectorAll('*')||[]);
        const elements=allElements.slice(0,MAX_SCAN_ELEMENTS);
        result.scannedElements=elements.length;
        result.truncated=allElements.length>elements.length;
        for(let index=0;index<elements.length;index+=1){
          if(serial!==scanSerial||destroyed){
            return;
          }
          const element=elements[index];
          let style;
          try{
            style=getComputedStyle(element);
          }catch(error){
            continue;
          }
          if(!isElementVisible(element,style)){
            continue;
          }
          result.visibleElements+=1;
          const rect=element.getBoundingClientRect();
          const width=Math.max(0,rect.width);
          const height=Math.max(0,rect.height);
          const area=Math.max(1,width*height);
          const perimeter=Math.max(1,2*(width+height));
          const directText=directTextOf(element);
          if(directText){
            result.textElements+=1;
          }
          recordColor(result,style.backgroundColor,'background',area,element);
          const gradientColors=extractGradientColors(style.backgroundImage);
          if(gradientColors.length){
            const perStop=area/gradientColors.length;
            gradientColors.forEach(color=>{
              recordColor(result,color,'gradient',perStop,element);
            });
            recordGradient(result,style.backgroundImage,area,element,gradientColors);
          }
          if(directText){
            const fontSize=parseFloat(style.fontSize)||16;
            const approximateInk=Math.max(1,Math.min(area,directText.length*fontSize*fontSize*0.34));
            recordColor(result,style.color,'text',approximateInk,element,directText);
            recordTextDecoration(result,element,style,directText,approximateInk);
            collectContrast(result,element,style,directText);
          }
          recordBorders(result,element,style,width,height,perimeter);
          recordOutline(result,element,style,perimeter);
          if(element instanceof SVGElement){
            recordColor(result,style.fill,'fill',area*0.75,element);
            const strokeWidth=parseFloat(style.strokeWidth)||1;
            recordColor(result,style.stroke,'stroke',perimeter*strokeWidth,element);
          }
          PSEUDO_TYPES.forEach(pseudo=>recordPseudo(result,element,pseudo,area,perimeter));
          if(index%450===0){
            setStatus(`Scanning rendered colors… ${index.toLocaleString()}/${elements.length.toLocaleString()}`,'warning');
            await new Promise(resolve=>setTimeout(resolve,0));
          }
        }
        collectCssVariablesAndRules(result);
        finalizeTheme(result);
        if(serial!==scanSerial||destroyed){
          return;
        }
        scanResult=result;
        render();
        rescanBtn.disabled=false;
        setStatus(`Scan complete · ${result.palette.length.toLocaleString()} exact colors · ${result.clusters.length.toLocaleString()} grouped colors`,'success');
      }
      function recordBorders(result,element,style,width,height,perimeter){
        const sides=[['Top',width],['Right',height],['Bottom',width],['Left',height]];
        sides.forEach(([side,length])=>{
          const borderWidth=parseFloat(style[`border ${side}Width`])||0;const borderStyle=style[`border ${side}Style`];if(borderWidth<=0||borderStyle==='none'||borderStyle==='hidden'){
            return;
          }
          recordColor(result,style[`border ${side}Color`],'border',Math.max(1,length*borderWidth),element);
        });
      }
      function recordOutline(result,element,style,perimeter){
        const width=parseFloat(style.outlineWidth)||0;
        if(width<=0||style.outlineStyle==='none'){
          return;
        }
        recordColor(result,style.outlineColor,'outline',perimeter*width,element);
      }
      function recordTextDecoration(result,element,style,directText,approximateInk){
        const line=clean(style.textDecorationLine);
        if(!line||line==='none'){
          return;
        }
        recordColor(result,style.textDecorationColor,'decoration',approximateInk*0.12,element,directText);
      }
      function recordPseudo(result,element,pseudo,baseArea,basePerimeter){
        let style;
        try{
          style=getComputedStyle(element,pseudo);
        }catch(error){
          return;
        }
        const content=String(style.content||'').trim();
        if(!content||content==='none'||content==='normal'){
          return;
        }
        const width=parseFloat(style.width);
        const height=parseFloat(style.height);
        const pseudoArea=Number.isFinite(width)&&Number.isFinite(height)&&width>0&&height>0?width*height:baseArea*0.18;
        recordColor(result,style.backgroundColor,'pseudo',Math.max(1,pseudoArea),element);
        const fontSize=parseFloat(style.fontSize)||16;
        const textWeight=Math.max(1,content.length*fontSize*fontSize*0.25);
        recordColor(result,style.color,'pseudo',textWeight,element,content);
        const borderWidth=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderRightWidth)||0)+(parseFloat(style.borderBottomWidth)||0)+(parseFloat(style.borderLeftWidth)||0);
        if(borderWidth>0){
          recordColor(result,style.borderColor,'pseudo',basePerimeter*borderWidth*0.25,element);
        }
        const gradientColors=extractGradientColors(style.backgroundImage);
        if(gradientColors.length){
          gradientColors.forEach(color=>recordColor(result,color,'pseudo',pseudoArea/gradientColors.length,element));
        }
      }
      function recordGradient(result,value,weight,element,colors){
        const raw=clean(value);
        if(!raw)return;
        if(!result.gradients.has(raw)){
          result.gradients.set(raw,{css:raw,count:0,score:0,colors:new Map(),selectors:new Set()});
        }
        const entry=result.gradients.get(raw);
        entry.count+=1;
        entry.score+=weight;
        const selector=buildSimpleSelector(element);
        if(selector){
          entry.selectors.add(selector);
        }
        colors.forEach(color=>{
          entry.colors.set(color.key,color);
        });
      }
      function collectContrast(result,element,style,directText){
        if(result.contrast.checked>=MAX_CONTRAST_SAMPLES){
          return;
        }
        const foreground=normalizeColor(style.color);
        if(!foreground){
          return;
        }
        const backgroundInfo=resolveEffectiveBackground(element);
        if(!backgroundInfo||backgroundInfo.complex){
          result.contrast.skippedComplexBackground+=1;
          return;
        }
        const background=backgroundInfo.color;
        const effectiveForeground=foreground.a<0.999?compositeColor(foreground,background):foreground;
        const ratio=contrastRatio(effectiveForeground,background);
        result.contrast.checked+=1;
        const fontSize=parseFloat(style.fontSize)||16;
        let weight=parseInt(style.fontWeight,10);
        if(!Number.isFinite(weight)){
          weight=style.fontWeight==='bold'?700:400;
        }
        const largeText=fontSize>=24||(fontSize>=18.66&&weight>=700);
        const target=largeText?3:4.5;
        if(ratio<target){
          result.contrast.flagged+=1;
          if(result.contrast.rows.length<MAX_CONTRAST_ROWS){
            result.contrast.rows.push({selector:buildSimpleSelector(element),text:directText.slice(0,140),foreground:foreground.css,background:background.css||colorToCss(background),ratio:Number(ratio.toFixed(2)),
            target,fontSize:style.fontSize,fontWeight:style.fontWeight});
          }
        }
      }
      function resolveEffectiveBackground(element){
        let current=element;
        const layers=[];
        for(let depth=0;depth<14&&current;depth+=1){
          let style;
          try{
            style=getComputedStyle(current);
          }catch(error){
            current=current.parentElement;
            continue;
          }
          if(style.backgroundImage&&style.backgroundImage!=='none'){
            return{complex:true,color:null};
          }
          const color=normalizeColor(style.backgroundColor);
          if(color){
            layers.push(color);
            if(color.a>=0.999){
              break;
            }
          }
          current=current.parentElement;
        }
        let composite={r:255,g:255,b:255,a:1,css:'#FFFFFF'};
        for(let index=layers.length-1;index>=0;index-=1){
          composite=compositeColor(layers[index],composite);
        }
        composite.css=colorToCss(composite);
        return{complex:false,color:composite};
      }
      function collectCssVariablesAndRules(result){
        const seenVariables=new Set();
        let visitedRules=0;
        function recordVariable(name,value,source,selector){
          if(result.cssVariables.size>=MAX_VARIABLES){
            return;
          }
          const key=`${name}|${value}|${source}|${selector}`;
          if(seenVariables.has(key)){
            return;
          }
          seenVariables.add(key);
          const color=normalizeColor(value);
          const gradient=/gradient\(/i.test(value)?value:'';
          if(!result.cssVariables.has(name)){
            result.cssVariables.set(name,[]);
          }
          result.cssVariables.get(name).push({name,value:clean(value),color,gradient,source,selector});
        }
        function inspectStyle(style,source,selector){
          if(!style)return;
          for(let index=0;index<style.length;index+=1){
            const property=style[index];
            if(!property||!property.startsWith('--')){
              continue;
            }
            const value=clean(style.getPropertyValue(property));
            if(!value)continue;
            recordVariable(property,value,source,selector);
          }
        }
        function inspectRules(rules,source){
          if(!rules)return;
          for(let index=0;index<rules.length;index+=1){
            if(visitedRules>=MAX_CSS_RULES){
              return;
            }
            visitedRules+=1;
            const rule=rules[index];
            if(!rule)continue;
            result.cssRulesScanned+=1;
            if(rule.style){
              inspectStyle(rule.style,source,rule.selectorText||rule.conditionText||rule.name||`rule ${visitedRules}`);
              collectGradientsFromStyleRule(result,rule,source);
            }
            if(rule.cssRules){
              inspectRules(rule.cssRules,source);
            }
          }
        }
        Array.from(document.styleSheets||[]).forEach(sheet=>{
          try{
            inspectRules(sheet.cssRules,sheet.href||'inline stylesheet');
          }catch(error){
            result.inaccessibleStylesheets+=1;
          }
        });
        try{
          const rootStyle=getComputedStyle(document.documentElement);
          inspectStyle(rootStyle,'computed :root',':root');
        }catch(error){
        }
      }
      function collectGradientsFromStyleRule(result,rule,source){
        if(result.gradients.size>=MAX_GRADIENTS||!rule.style){
          return;
        }
        ['background','background-image'].forEach(property=>{
          const value=clean(rule.style.getPropertyValue(property));if(!value||!/gradient\(/i.test(value)){
            return;
          }
          const colors=extractGradientColors(value);const key=`css:${value}`;if(!result.gradients.has(key)){
            result.gradients.set(key,{css:value,count:0,score:0,colors:new Map(),selectors:new Set(),source});
          }
          const entry=result.gradients.get(key);entry.count+=1;if(rule.selectorText){
            entry.selectors.add(rule.selectorText);
          }
          colors.forEach(color=>entry.colors.set(color.key,color));
        });
      }
      function finalizeTheme(result){
        result.palette=Array.from(result.colors.values()).map(entry=>({...entry,selectors:Array.from(entry.selectors)})).sort((a,b)=>b.score-a.score);
        result.clusters=buildColorClusters(result.palette);
        result.tokens=inferThemeTokens(result.palette);
        result.gradientList=Array.from(result.gradients.values()).map(entry=>({...entry,colors:Array.from(entry.colors.values()),selectors:Array.from(entry.selectors)})).sort((a,b)=>b.score-a.score||b.count-a.count);
        result.variableList=Array.from(result.cssVariables.entries()).map(([name,definitions])=>({name,definitions})).sort((a,b)=>a.name.localeCompare(b.name));
        if(result.truncated){
          result.observations.push({level:'warning',title:'DOM scan capped',message:`Only the first ${MAX_SCAN_ELEMENTS.toLocaleString()} body elements were scanned to keep the tool responsive.`});
        }
        if(result.inaccessibleStylesheets){
          result.observations.push({level:'info',title:'Cross-origin CSS limitation',message:`${result.inaccessibleStylesheets} stylesheet ${result.inaccessibleStylesheets===1?'':'s'} could not be inspected through CSSOM. Rendered computed colors were still scanned.`})
          ;
        }
        if(result.contrast.flagged){
          result.observations.push({level:'warning',title:'Potential text contrast issues',message:`${result.contrast.flagged} of ${result.contrast.checked} sampled text/background pairs fell below the simple WCAG AA threshold used by this heuristic.`})
          ;
        }
        if(result.contrast.skippedComplexBackground){
          result.observations.push({level:'info',title:'Complex backgrounds skipped in contrast audit',message:`${result.contrast.skippedComplexBackground} text sample ${result.contrast.skippedComplexBackground===1?'':'s'} used an image or gradient background and were skipped because a solid contrast ratio would be misleading.`})
          ;
        }
      }
      function buildColorClusters(palette){
        const clusters=[];
        palette.forEach(entry=>{
          if(entry.a<0.85){
            clusters.push(createClusterFromEntry(entry));return;
          }
          let best=null;let bestDistance=Infinity;clusters.forEach(cluster=>{
            if(cluster.a<0.85){
              return;
            }
            const distance=colorDistance(entry,cluster);if(distance<CLUSTER_DISTANCE&&distance<bestDistance){
              best=cluster;bestDistance=distance;
            }
          });if(!best){
            clusters.push(createClusterFromEntry(entry));return;
          }
          const totalScore=best.score+entry.score;best.r=(best.r*best.score+entry.r*entry.score)/totalScore;best.g=(best.g*best.score+entry.g*entry.score)/totalScore;best.b=(best.b*best.score+entry.b*entry.score)/totalScore;best.score=totalScore;best.count+=entry.count;best.members.push(entry)
          ;Object.keys(best.roles).forEach(role=>{
            best.roles[role]+=entry.roles[role]||0;best.roleCounts[role]+=entry.roleCounts[role]||0;
          });best.hex=rgbToHex(best);best.css=best.hex;best.hsl=rgbToHsl(best);best.luminance=relativeLuminance(best);
        });
        return clusters.sort((a,b)=>b.score-a.score);
      }
      function createClusterFromEntry(entry){
        return{r:entry.r,g:entry.g,b:entry.b,a:entry.a,hex:entry.hex,css:entry.css,hsl:{...entry.hsl},luminance:entry.luminance,score:entry.score,count:entry.count,roles:{...entry.roles},roleCounts:{...entry.roleCounts},
        members:[entry]};
      }
      function inferThemeTokens(palette){
        const byRole=role=>palette.filter(entry=>entry.roles[role]>0).sort((a,b)=>b.roles[role]-a.roles[role]);
        const background=byRole('background')[0]||palette[0]||null;
        const text=byRole('text')[0]||null;
        const border=byRole('border')[0]||null;
        const colorful=palette.filter(entry=>entry.a>=0.85&&entry.hsl.s>=35&&entry.hsl.l>=18&&entry.hsl.l<=82).sort((a,b)=>(b.roles.text+b.roles.border+b.roles.fill+b.roles.gradient+b.score*0.08)-(a.roles.text+a.roles.border+a.roles.fill+a.roles.gradient+a.score*0.08)
        );
        const accent=colorful.find(entry=>!background||colorDistance(entry,background)>40)||colorful[0]||null;
        const secondary=colorful.find(entry=>(!accent||colorDistance(entry,accent)>55)&&(!background||colorDistance(entry,background)>40))||null;
        return{background,text,border,accent,secondary};
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'86vh',minHeight:'620px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('🎨 Color Theme Extractor Pro','Audit rendered colors by visual role, group near-duplicates, inspect CSS variables/gradients, and check sampled text contrast.',
      'var(--gdi-primary-gradient)'));
      const toolbar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',padding:'0 12px 8px',flexShrink:'0'}});
      const searchInput=document.createElement('input');
      searchInput.type='search';
      searchInput.placeholder='Filter color, role, selector, CSS variable…';
      searchInput.style.cssText=['flex:1 1 270px','min-width:210px','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
      'font:600 10px system-ui,sans-serif','outline:none'].join(';');
      const rescanBtn=GDI.createButton('↻ Rescan',scanTheme,{variant:'primary',size:'sm',fullWidth:false});
      const copyPaletteBtn=GDI.createButton('📋 Copy Palette',copyPalette,{variant:'secondary',size:'sm',fullWidth:false});
      const copyTokensBtn=GDI.createButton('📋 Copy CSS Tokens',copyCssTokens,{variant:'secondary',size:'sm',fullWidth:false});
      const csvBtn=GDI.createButton('⬇ CSV',exportCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const jsonBtn=GDI.createButton('⬇ JSON',exportJson,{variant:'secondary',size:'sm',fullWidth:false});
      toolbar.append(searchInput,rescanBtn,copyPaletteBtn,copyTokensBtn,csvBtn,jsonBtn);
      content.appendChild(toolbar);
      const statusBar=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',padding:'0 14px 7px',flexShrink:'0',fontSize:'8px',
      color:'var(--gdi-text-muted)'}});
      const statusText=document.createElement('span');
      const statusNote=document.createElement('span');
      statusNote.textContent='Dominance is DOM/CSS-weighted, not a pixel-perfect screenshot histogram.';
      statusBar.append(statusText,statusNote);
      content.appendChild(statusBar);
      const statsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(105px,1fr))',gap:'7px',padding:'0 12px 8px',flexShrink:'0'}});
      content.appendChild(statsGrid);
      const tabs=GDI.createElement('div',{styles:{display:'flex',gap:'2px',padding:'0 12px',flexShrink:'0',overflowX:'auto',borderBottom:'1px solid var(--gdi-border)'},attrs:{className:'gdi-scrollbar'}});
      const tabDefinitions=[['palette','🎨 Exact Palette'],['grouped','🧩 Grouped'],['roles','🎯 Roles'],['variables','🔧 CSS Variables'],['gradients','🌈 Gradients'],['contrast','◐ Contrast'],
      ['notes','🩺 Notes']];
      const tabButtons={};
      tabDefinitions.forEach(([id,label])=>{
        const button=document.createElement('button');button.type='button';button.textContent=label;button.style.cssText=['padding:9px 10px','border:0','border-bottom:3px solid transparent',
        'background:transparent','color:var(--gdi-text-secondary)','font:800 9px system-ui,sans-serif','cursor:pointer','white-space:nowrap'].join(';');button.addEventListener('click',()=>{
          activeTab=id;render();
        });tabButtons[id]=button;tabs.appendChild(button);
      });
      content.appendChild(tabs);
      const view=GDI.createElement('div',{styles:{flex:'1',minHeight:'0',overflowY:'auto',padding:'12px',background:'var(--gdi-surface-secondary)'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(view);
      function setStatus(message,tone='default'){
        const colors={default:'var(--gdi-text-muted)',warning:'var(--gdi-warning)',success:'var(--gdi-success)',error:'var(--gdi-error)'};
        statusText.textContent=message;
        statusText.style.color=colors[tone]||colors.default;
      }
      function statCard(label,value,note=''){
        const card=GDI.createElement('div',{styles:{padding:'8px',minWidth:'0',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface)'}});
        card.append(GDI.createElement('div',{styles:{fontSize:'7px',fontWeight:'900',textTransform:'uppercase',color:'var(--gdi-text-muted)'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        fontSize:'17px',fontWeight:'900',color:'var(--gdi-text-primary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:String(value)}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',fontSize:'7px',color:'var(--gdi-text-muted)'},text:note}));
        }
        return card;
      }
      function renderStats(){
        statsGrid.innerHTML='';
        if(!scanResult){
          statsGrid.appendChild(statCard('Status','Scanning…'));
          return;
        }
        statsGrid.append(statCard('Visible Elements',scanResult.visibleElements.toLocaleString()),statCard('Exact Colors',scanResult.palette.length.toLocaleString()),statCard('Grouped Colors',
        scanResult.clusters.length.toLocaleString()),statCard('CSS Variables',scanResult.variableList.length.toLocaleString()),statCard('Gradients',scanResult.gradientList.length.toLocaleString()),
        statCard('Contrast Flags',scanResult.contrast.flagged.toLocaleString(),`${scanResult.contrast.checked} sampled`),statCard('CSS Rules',scanResult.cssRulesScanned.toLocaleString()));
      }
      function render(){
        renderStats();
        Object.entries(tabButtons).forEach(([id,button])=>{
          const active=id===activeTab;button.style.color=active?'var(--gdi-primary)':'var(--gdi-text-secondary)';button.style.borderBottomColor=active?'var(--gdi-primary)':'transparent';
        });
        view.innerHTML='';
        if(!scanResult){
          view.appendChild(GDI.createElement('div',{styles:{padding:'48px',textAlign:'center',color:'var(--gdi-text-muted)'},html:'<div style="font-size:40px;margin-bottom:8px;">🎨</div><div>Scanning page colors…</div>'}));
          return;
        }
        if(activeTab==='palette'){
          renderExactPalette();
        }else if(activeTab==='grouped'){
          renderGroupedPalette();
        }else if(activeTab==='roles'){
          renderRoles();
        }else if(activeTab==='variables'){
          renderVariables();
        }else if(activeTab==='gradients'){
          renderGradients();
        }else if(activeTab==='contrast'){
          renderContrast();
        }else{
          renderNotes();
        }
      }
      function renderExactPalette(){
        const rows=scanResult.palette.filter(entry=>matchesSearch(entry.hex,entry.css,entry.hsl.h,entry.hsl.s,entry.hsl.l,Object.keys(entry.roles).filter(role=>entry.roles[role]>0),entry.selectors));
        if(!rows.length){
          renderEmpty('No exact colors match the filter.');
          return;
        }
        const grid=paletteGrid();
        rows.forEach((entry,index)=>{
          grid.appendChild(createColorCard(entry,{rank:index+1,subtitle:`${entry.count} computed uses`}));
        });
        view.appendChild(grid);
      }
      function renderGroupedPalette(){
        const rows=scanResult.clusters.filter(cluster=>matchesSearch(cluster.hex,cluster.css,cluster.hsl.h,cluster.hsl.s,cluster.hsl.l,cluster.members.map(member=>member.hex)));
        if(!rows.length){
          renderEmpty('No grouped colors match the filter.');
          return;
        }
        view.appendChild(GDI.createElement('div',{styles:{marginBottom:'9px',padding:'8px 9px',borderRadius:'8px',background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',fontSize:'8px',
        lineHeight:'1.4'},text:`Near colors are clustered using an RGB distance threshold of ${CLUSTER_DISTANCE}. This reduces anti-aliasing/theme shade noise but is intentionally only an approximation.`}));
        const grid=paletteGrid();
        rows.forEach((cluster,index)=>{
          grid.appendChild(createColorCard(cluster,{rank:index+1,subtitle:`${cluster.members.length} exact shade ${cluster.members.length===1?'':'s'} · ${cluster.count} uses`,memberColors:cluster.members.map(member=>member.css).slice(0,
          12)}));
        });
        view.appendChild(grid);
      }
      function paletteGrid(){
        return GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:'9px'}});
      }
      function createColorCard(entry,options={}){
        const card=GDI.createElement('article',{styles:{overflow:'hidden',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)',cursor:'pointer',boxShadow:'0 1px 4px rgba(0,0,0,.04)'}});
        const swatch=GDI.createElement('div',{styles:{position:'relative',height:'88px',background:entry.css||entry.hex,display:'flex',alignItems:'center',justifyContent:'center',color:perceivedTextColor(entry),
        fontSize:'9px',fontWeight:'900'}});
        if(options.rank){
          swatch.appendChild(GDI.createElement('span',{styles:{padding:'3px 6px',borderRadius:'999px',background:perceivedTextColor(entry)==='#FFFFFF'?'rgba(0,0,0,.35)':'rgba(255,255,255,.58)',
          backdropFilter:'blur(4px)'},text:`#${options.rank}`}));
        }
        card.appendChild(swatch);
        const body=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'5px',padding:'9px'}});
        body.append(GDI.createElement('div',{styles:{font:'900 12px ui-monospace,SFMono-Regular,Menlo,monospace',color:'var(--gdi-text-primary)'},text:entry.css||entry.hex}),GDI.createElement('div',
        {styles:{fontSize:'8px',color:'var(--gdi-text-muted)'},text:options.subtitle||`${entry.count||0} uses`}),GDI.createElement('div',{styles:{fontSize:'8px',color:'var(--gdi-text-secondary)'},
        text:`HSL ${entry.hsl.h}° ${entry.hsl.s}% ${entry.hsl.l}%`}));
        const roles=topRoles(entry.roles,4);
        if(roles.length){
          const roleRow=GDI.createElement('div',{styles:{display:'flex',gap:'4px',flexWrap:'wrap'}});
          roles.forEach(role=>{
            roleRow.appendChild(GDI.createElement('span',{styles:{padding:'2px 5px',borderRadius:'999px',background:'var(--gdi-surface-secondary)',color:'var(--gdi-text-secondary)',fontSize:'7px',
            fontWeight:'800'},text:role}));
          });
          body.appendChild(roleRow);
        }
        if(options.memberColors?.length>1){
          const strip=GDI.createElement('div',{styles:{display:'flex',height:'15px',overflow:'hidden',borderRadius:'4px',border:'1px solid var(--gdi-border)'}});
          options.memberColors.forEach(color=>{
            strip.appendChild(GDI.createElement('span',{styles:{flex:'1',background:color}}));
          });
          body.appendChild(strip);
        }
        card.appendChild(body);
        card.addEventListener('click',async()=>{
          const value=entry.css||entry.hex;try{
            if(GDI.copyToClipboard){
              await GDI.copyToClipboard(value);
            }else{
              await navigator.clipboard.writeText(value);
            }
            toast(`Copied ${value}`,'success');
          }catch(error){
            toast('Could not copy the color.','error');
          }
        });
        return card;
      }
      function topRoles(roles,limit){
        return Object.entries(roles||{}).filter(([,score])=>score>0).sort((a,b)=>b[1]-a[1]).slice(0,limit).map(([role])=>role);
      }
      function renderRoles(){
        const tokenCard=GDI.createElement('section',{styles:{marginBottom:'10px',padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
        tokenCard.appendChild(GDI.createElement('strong',{styles:{display:'block',marginBottom:'7px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:'🧠 Inferred Theme Tokens'}));
        tokenCard.appendChild(GDI.createElement('div',{styles:{marginBottom:'8px',color:'var(--gdi-text-muted)',fontSize:'7px',lineHeight:'1.4'},text:'These are heuristic suggestions based on where colors are used. Review them before treating them as a design system.'})
        );
        const tokenGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'7px'}});
        Object.entries(scanResult.tokens||{}).forEach(([name,entry])=>{
          tokenGrid.appendChild(createTokenCard(name,entry));
        });
        tokenCard.appendChild(tokenGrid);
        view.appendChild(tokenCard);
        const roleNames=['background','text','border','outline','decoration','fill','stroke','gradient','pseudo'];
        roleNames.forEach(role=>{
          const rows=scanResult.palette.filter(entry=>entry.roles[role]>0&&matchesSearch(role,entry.css,entry.hex,entry.selectors)).sort((a,b)=>b.roles[role]-a.roles[role]).slice(0,12);if(!rows.length){
            return;
          }
          const section=GDI.createElement('section',{styles:{marginBottom:'10px',padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});section.appendChild(GDI.createElement('strong',
          {styles:{display:'block',marginBottom:'7px',color:'var(--gdi-text-primary)',fontSize:'10px',textTransform:'capitalize'},text:role}));const strip=GDI.createElement('div',{styles:{display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(125px,1fr))',gap:'6px'}});rows.forEach(entry=>{
            strip.appendChild(createRoleSwatch(entry,role));
          });section.appendChild(strip);view.appendChild(section);
        });
      }
      function createTokenCard(name,entry){
        const card=GDI.createElement('div',{styles:{overflow:'hidden',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)'}});
        if(!entry){
          card.appendChild(GDI.createElement('div',{styles:{padding:'12px',color:'var(--gdi-text-muted)',fontSize:'8px'},text:`${name}: not inferred`}));
          return card;
        }
        card.append(GDI.createElement('div',{styles:{height:'42px',background:entry.css}}),GDI.createElement('div',{styles:{padding:'7px'},children:[GDI.createElement('div',{styles:{fontSize:'7px',
        fontWeight:'900',textTransform:'uppercase',color:'var(--gdi-text-muted)'},text:name}),GDI.createElement('code',{styles:{display:'block',marginTop:'2px',color:'var(--gdi-text-primary)',
        fontSize:'9px'},text:entry.css})]}));
        return card;
      }
      function createRoleSwatch(entry,role){
        const card=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'38px minmax(0,1fr)',gap:'6px',alignItems:'center',padding:'6px',border:'1px solid var(--gdi-border)',
        borderRadius:'7px',background:'var(--gdi-surface-secondary)'}});
        card.append(GDI.createElement('div',{styles:{width:'38px',height:'38px',borderRadius:'6px',background:entry.css,border:'1px solid rgba(0,0,0,.08)'}}),GDI.createElement('div',{styles:{minWidth:'0'},
        children:[GDI.createElement('code',{styles:{display:'block',color:'var(--gdi-text-primary)',fontSize:'8px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:entry.css}),
        GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-muted)',fontSize:'7px'},text:`${entry.roleCounts[role]} uses`})]}));
        return card;
      }
      function renderVariables(){
        const rows=scanResult.variableList.filter(row=>matchesSearch(row.name,row.definitions.map(definition=>[definition.value,definition.source,definition.selector,definition.color?.css||''])));
        if(!rows.length){
          renderEmpty('No matching CSS custom properties were found in accessible CSS or computed :root styles.');
          return;
        }
        const list=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'7px'}});
        rows.forEach(row=>{
          const card=GDI.createElement('div',{styles:{padding:'9px',border:'1px solid var(--gdi-border)',borderRadius:'9px',background:'var(--gdi-surface)'}});const header=GDI.createElement('div',
          {styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',marginBottom:'6px'}});header.append(GDI.createElement('code',{styles:{fontSize:'10px',fontWeight:'900',
          color:'var(--gdi-primary)'},text:row.name}),GDI.createElement('span',{styles:{fontSize:'7px',color:'var(--gdi-text-muted)'},text:`${row.definitions.length} definition ${row.definitions.length===1?'':'s'}`}));card.appendChild(header);row.definitions.slice(0,
          12).forEach(definition=>{
            const line=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'28px minmax(150px,1fr) minmax(120px,.8fr)',gap:'7px',alignItems:'center',padding:'5px 0',borderTop:'1px solid var(--gdi-border)'}});line.appendChild(GDI.createElement('span',
            {styles:{width:'26px',height:'26px',borderRadius:'5px',background:definition.color?.css||(definition.gradient?definition.gradient:'transparent'),border:'1px solid var(--gdi-border)'}}));line.appendChild(GDI.createElement('code',
            {styles:{color:'var(--gdi-text-primary)',fontSize:'8px',overflowWrap:'anywhere'},text:definition.value}));line.appendChild(GDI.createElement('div',{styles:{color:'var(--gdi-text-muted)',
            fontSize:'7px',overflowWrap:'anywhere'},text:`${definition.selector} · ${definition.source}`}));card.appendChild(line);
          });list.appendChild(card);
        });
        view.appendChild(list);
      }
      function renderGradients(){
        const rows=scanResult.gradientList.filter(entry=>matchesSearch(entry.css,entry.colors.map(color=>color.css),entry.selectors,entry.source||''));
        if(!rows.length){
          renderEmpty('No matching gradients were discovered.');
          return;
        }
        const grid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'9px'}});
        rows.forEach(entry=>{
          const card=GDI.createElement('article',{styles:{overflow:'hidden',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});card.appendChild(GDI.createElement('div',
          {styles:{height:'110px',background:entry.css,borderBottom:'1px solid var(--gdi-border)'}}));const body=GDI.createElement('div',{styles:{padding:'9px'}});body.append(GDI.createElement('code',
          {styles:{display:'block',maxHeight:'72px',overflow:'auto',color:'var(--gdi-text-primary)',font:'8px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace',overflowWrap:'anywhere'},text:entry.css}),
          GDI.createElement('div',{styles:{marginTop:'5px',color:'var(--gdi-text-muted)',fontSize:'7px'},text:`${entry.count} discovered use ${entry.count===1?'':'s'} · ${entry.colors.length} parsed color ${entry.colors.length===1?'':'s'}`}));if(entry.colors.length)
          {
            const strip=GDI.createElement('div',{styles:{display:'flex',height:'18px',marginTop:'7px',overflow:'hidden',borderRadius:'5px',border:'1px solid var(--gdi-border)'}});entry.colors.forEach(color=>{
              strip.appendChild(GDI.createElement('span',{attrs:{title:color.css},styles:{flex:'1',background:color.css}}));
            });body.appendChild(strip);
          }
          card.appendChild(body);grid.appendChild(card);
        });
        view.appendChild(grid);
      }
      function renderContrast(){
        const summary=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'7px',marginBottom:'9px'}});
        summary.append(statCard('Pairs Checked',scanResult.contrast.checked),statCard('Potential AA Flags',scanResult.contrast.flagged),statCard('Complex BG Skipped',scanResult.contrast.skippedComplexBackground));
        view.appendChild(summary);
        view.appendChild(GDI.createElement('div',{styles:{marginBottom:'9px',padding:'8px 9px',borderRadius:'8px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',fontSize:'8px',
        lineHeight:'1.45'},text:'Contrast uses computed text color against the nearest resolvable solid background. Text over gradients/images is skipped rather than assigned a misleading ratio.'}));
        const rows=scanResult.contrast.rows.filter(row=>matchesSearch(row.selector,row.text,row.foreground,row.background,row.ratio,row.target));
        if(!rows.length){
          renderEmpty('No sampled low-contrast rows match the filter.');
          return;
        }
        const table=createTable(['Preview','Selector','Text','Ratio','AA Target','Size','Weight','Foreground','Background']);
        rows.forEach(row=>{
          const tr=document.createElement('tr');const previewCell=document.createElement('td');const preview=document.createElement('span');preview.textContent='Aa';preview.style.cssText=['display:inline-flex',
          'align-items:center','justify-content:center','width:44px','height:30px','border-radius:5px',`color:${row.foreground}`,`background:${row.background}`,'font:700 14px system-ui,sans-serif',
          'border:1px solid rgba(0,0,0,.08)'].join(';');previewCell.appendChild(preview);styleTd(previewCell);tr.appendChild(previewCell);[row.selector,row.text,row.ratio,row.target,row.fontSize,
          row.fontWeight,row.foreground,row.background].forEach(value=>{
            const td=document.createElement('td');td.textContent=String(value??'');td.title=String(value??'');styleTd(td);tr.appendChild(td);
          });table._tbody.appendChild(tr);
        });
        view.appendChild(table);
      }
      function renderNotes(){
        const notes=[{level:'info',title:'Role-aware dominance',message:'Background area, text usage, borders, SVG paint and gradients receive different weights. This avoids treating a text color as if it fills an entire container.'},
        {level:'info',title:'Not a screenshot histogram',message:'This scanner uses DOM geometry and computed CSS. Overlap, clipping, transforms, blend modes, images, filters and occlusion can make exact painted pixels differ.'},
        {level:'info',title:'Near-color grouping is approximate',message:`The grouped palette merges opaque colors within an RGB distance of ${CLUSTER_DISTANCE}. Exact palette values remain available separately.`},
        ...scanResult.observations];
        const filtered=notes.filter(note=>matchesSearch(note.level,note.title,note.message));
        const list=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'7px'}});
        filtered.forEach(note=>{
          const palette={info:['var(--gdi-primary-light)','var(--gdi-primary)','ℹ'],warning:['var(--gdi-warning-light)','var(--gdi-warning)','⚠'],success:['var(--gdi-success-light)','var(--gdi-success)',
          '✓'],error:['var(--gdi-error-light)','var(--gdi-error)','✕']};const colors=palette[note.level]||palette.info;const row=GDI.createElement('div',{styles:{padding:'9px 10px',borderRadius:'8px',
          background:colors[0],color:colors[1],fontSize:'8px',lineHeight:'1.45'}});row.append(GDI.createElement('strong',{text:`${colors[2]} ${note.title}`}),document.createTextNode(` — ${note.message}`));list.appendChild(row);
        });
        view.appendChild(list);
      }
      function createTable(headers){
        const outer=GDI.createElement('div',{styles:{width:'100%',overflowX:'auto',border:'1px solid var(--gdi-border)',borderRadius:'9px',background:'var(--gdi-surface)'}});
        const table=document.createElement('table');
        table.style.cssText=['width:100%','border-collapse:collapse','font:8px/1.4 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const headerRow=document.createElement('tr');
        headers.forEach(header=>{
          const th=document.createElement('th');th.textContent=header;th.style.cssText=['position:sticky','top:0','z-index:1','padding:7px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','white-space:nowrap'].join(';');headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        const tbody=document.createElement('tbody');
        table.append(thead,tbody);
        outer.appendChild(table);
        outer._tbody=tbody;
        return outer;
      }
      function styleTd(td){
        td.style.cssText=['max-width:320px','padding:7px','border-bottom:1px solid var(--gdi-border)','color:var(--gdi-text-secondary)','vertical-align:top','overflow-wrap:anywhere'].join(';');
      }
      function renderEmpty(message){
        view.appendChild(GDI.createElement('div',{styles:{padding:'44px 20px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'10px'},text:message}));
      }
      function buildCssTokens(){
        if(!scanResult){
          return'';
        }
        const tokens=scanResult.tokens||{};
        const lines=['/* Heuristic color tokens generated from the current rendered page.','   Review naming and usage before adopting in production. */',':root {'];
        const add=(name,entry)=>{
          if(!entry)return;
          lines.push(`  --color-${name}: ${entry.css};`);
        }
        ;
        add('background',tokens.background);
        add('text',tokens.text);
        add('border',tokens.border);
        add('accent',tokens.accent);
        add('secondary',tokens.secondary);
        scanResult.clusters.slice(0,12).forEach((entry,index)=>{
          lines.push(`  --palette-${String(index+1).padStart(2,'0')}: ${entry.css};`);
        });
        lines.push('}');
        return lines.join('\n');
      }
      async function copyCssTokens(){
        const css=buildCssTokens();
        if(!css){
          toast('Run the color scan first.','warning');
          return;
        }
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(css);
          }else{
            await navigator.clipboard.writeText(css);
          }
          toast('Color CSS tokens copied.','success');
        }catch(error){
          toast('Could not copy the CSS tokens.','error');
        }
      }
      async function copyPalette(){
        if(!scanResult){
          toast('Run the color scan first.','warning');
          return;
        }
        const text=scanResult.clusters.slice(0,40).map((entry,index)=>`${String(index+1).padStart(2,'0')}. ${entry.css}`).join('\n');
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(text);
          }else{
            await navigator.clipboard.writeText(text);
          }
          toast('Grouped color palette copied.','success');
        }catch(error){
          toast('Could not copy the palette.','error');
        }
      }
      function exportCsv(){
        if(!scanResult){
          toast('Run the color scan first.','warning');
          return;
        }
        const headers=['Rank','Color','Hex','Alpha','Hue','Saturation','Lightness','Score','Computed Uses','Background Uses','Text Uses','Border Uses','Fill Uses','Stroke Uses','Gradient Uses',
        'Top Roles','Selectors'];
        const rows=scanResult.palette.map((entry,index)=>[index+1,entry.css,entry.hex,entry.a,entry.hsl.h,entry.hsl.s,entry.hsl.l,Math.round(entry.score),entry.count,entry.roleCounts.background,
        entry.roleCounts.text,entry.roleCounts.border,entry.roleCounts.fill,entry.roleCounts.stroke,entry.roleCounts.gradient,topRoles(entry.roles,5).join(' | '),entry.selectors.slice(0,20).join(' | ')]);
        const csv=[headers,...rows].map(row=>row.map(value=>`"${String(value??'').replace(/"/g,'""')}"`).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(location.hostname)}-color-theme.csv`);
        toast('Color theme CSV exported.','success');
      }
      function exportJson(){
        if(!scanResult){
          toast('Run the color scan first.','warning');
          return;
        }
        const serializeColor=entry=>({css:entry.css,hex:entry.hex,rgba:{r:Math.round(entry.r),g:Math.round(entry.g),b:Math.round(entry.b),a:Number(entry.a.toFixed(3))},hsl:entry.hsl,luminance:Number(entry.luminance.toFixed(5)),
        score:Math.round(entry.score),count:entry.count,roles:entry.roles,roleCounts:entry.roleCounts});
        const report={scannedAt:scanResult.scannedAt,url:scanResult.url,title:scanResult.title,limits:{maxScanElements:MAX_SCAN_ELEMENTS,maxCssRules:MAX_CSS_RULES,truncated:scanResult.truncated},
        stats:{totalDomElements:scanResult.totalDomElements,scannedElements:scanResult.scannedElements,visibleElements:scanResult.visibleElements,textElements:scanResult.textElements,exactColors:scanResult.palette.length,
        groupedColors:scanResult.clusters.length,cssVariables:scanResult.variableList.length,gradients:scanResult.gradientList.length,cssRulesScanned:scanResult.cssRulesScanned,inaccessibleStylesheets:scanResult.inaccessibleStylesheets,
        contrastChecked:scanResult.contrast.checked,contrastFlags:scanResult.contrast.flagged,contrastComplexSkipped:scanResult.contrast.skippedComplexBackground},inferredTokens:Object.fromEntries(Object.entries(scanResult.tokens||{}).map(([name,
        entry])=>[name,entry?entry.css:null])),palette:scanResult.palette.map(entry=>({...serializeColor(entry),selectors:entry.selectors,samples:entry.samples})),groupedPalette:scanResult.clusters.map(cluster=>({...serializeColor(cluster),
        members:cluster.members.map(member=>member.css)})),cssVariables:scanResult.variableList.map(row=>({name:row.name,definitions:row.definitions.map(definition=>({value:definition.value,
        color:definition.color?.css||null,gradient:definition.gradient||null,source:definition.source,selector:definition.selector}))})),gradients:scanResult.gradientList.map(entry=>({css:entry.css,
        count:entry.count,score:Math.round(entry.score),colors:entry.colors.map(color=>color.css),selectors:entry.selectors,source:entry.source||null})),contrast:scanResult.contrast,observations:scanResult.observations,
        generatedCssTokens:buildCssTokens(),note:'Color dominance is estimated from rendered DOM geometry and computed CSS by role. It is not a pixel-perfect screenshot histogram.'};
        downloadBlob(new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}),`${safeFilename(location.hostname)}-color-theme-audit.json`);
        toast('Color theme JSON audit exported.','success');
      }
      searchInput.addEventListener('input',()=>{
        searchQuery=searchInput.value;render();
      });
      GDI.createModal('Color Theme Extractor Pro',content,{width:'1180px',maxWidth:'96vw'});
      render();
      setTimeout(scanTheme,0);
    }
    function toolExtractTypography(){
      const MAX_SCAN_ELEMENTS=12000;
      const MAX_HEADING_ROWS=250;
      const MAX_FONT_FACE_RULES=500;
      const SAMPLE_TEXT='The quick brown fox jumps over the lazy dog 0123456789';
      const MONO_SAMPLE='ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789 !?@#$%&';
      let scanSerial=0;
      let scanResult=null;
      let activeTab='families';
      let filterText='';
      let destroyed=false;
      const clean=value=>String(value??'').replace(/\u00A0/g,' ').replace(/\s+/g,' ').trim();
      const toast=(message,type='info')=>{
        GDI.showNotification?.(message,type);
      }
      ;
      function escapeHtml(value){
        if(typeof GDI.escapeHtml==='function'){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function safeFilename(value){
        return String(value||'typography-report').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,90)||'typography-report';
      }
      function normalizeFamilyName(value){
        return clean(value).replace(/^['"]|['"]$/g,'');
      }
      function splitFontFamily(value){
        const raw=String(value||'');
        const result=[];
        let current='';
        let quote='';
        for(let index=0;index<raw.length;index+=1){
          const char=raw[index];
          if((char==='"'||char==="'")){
            if(!quote){
              quote=char;
            }else if(quote===char){
              quote='';
            }
            current+=char;
            continue;
          }
          if(char===','&&!quote){
            if(current.trim()){
              result.push(normalizeFamilyName(current.trim()));
            }
            current='';
            continue;
          }
          current+=char;
        }
        if(current.trim()){
          result.push(normalizeFamilyName(current.trim()));
        }
        return result.filter(Boolean);
      }
      function numericPx(value){
        const match=String(value||'').match(/^(-?\d+(?:\.\d+)?)px$/i);
        return match?Number(match[1]):null;
      }
      function parseRgb(value){
        const text=String(value||'').trim();
        const match=text.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/i);
        if(!match)return null;
        return{r:Math.max(0,Math.min(255,Number(match[1]))),g:Math.max(0,Math.min(255,Number(match[2]))),b:Math.max(0,Math.min(255,Number(match[3]))),a:match[4]===undefined?1:Math.max(0,Math.min(1,
        Number(match[4])))};
      }
      function relativeLuminance(color){
        if(!color)return null;
        const channels=[color.r,color.g,color.b].map(channel=>{
          const value=channel/255;return value<=0.04045?value/12.92:Math.pow((value+0.055)/1.055,2.4);
        });
        return(0.2126*channels[0]+0.7152*channels[1]+0.0722*channels[2]);
      }
      function contrastRatio(foreground,background){
        const fg=relativeLuminance(foreground);
        const bg=relativeLuminance(background);
        if(fg===null||bg===null){
          return null;
        }
        return(Math.max(fg,bg)+0.05)/(Math.min(fg,bg)+0.05);
      }
      function findSolidBackground(element){
        let current=element;
        for(let depth=0;depth<12&&current;depth+=1){
          try{
            const style=getComputedStyle(current);
            const color=parseRgb(style.backgroundColor);
            if(color&&color.a>=0.98){
              return color;
            }
          }catch(error){
          }
          current=current.parentElement;
        }
        try{
          const bodyColor=parseRgb(getComputedStyle(document.body).backgroundColor);
          if(bodyColor&&bodyColor.a>=0.98){
            return bodyColor;
          }
        }catch(error){
        }
        return{r:255,g:255,b:255,a:1};
      }
      function elementCategory(element){
        const tag=element.tagName?.toLowerCase()||'';
        if(/^h[1-6]$/.test(tag)){
          return tag.toUpperCase();
        }
        if(tag==='p')return'Paragraph';
        if(tag==='a')return'Link';
        if(tag==='button')return'Button';
        if(tag==='label')return'Label';
        if(tag==='li')return'List item';
        if(tag==='blockquote')return'Blockquote';
        if(tag==='figcaption')return'Caption';
        if(['input','textarea','select'].includes(tag)){
          return'Form control';
        }
        if(['code','pre','kbd','samp'].includes(tag)){
          return'Code';
        }
        return'Other text';
      }
      function directTextOf(element){
        const parts=[];
        element.childNodes.forEach(node=>{
          if(node.nodeType===Node.TEXT_NODE){
            const value=clean(node.nodeValue);if(value){
              parts.push(value);
            }
          }
        });
        return parts.join(' ');
      }
      function isTextNodeVisible(element){
        try{
          const style=getComputedStyle(element);
          if(style.display==='none'||style.visibility==='hidden'||Number(style.opacity)===0){
            return false;
          }
          const rect=element.getBoundingClientRect();
          return(rect.width>0&&rect.height>0);
        }catch(error){
          return false;
        }
      }
      function addSetValue(set,value){
        const normalized=clean(value);
        if(normalized){
          set.add(normalized);
        }
      }
      function setToSortedArray(set,numeric=false){
        const values=Array.from(set);
        if(numeric){
          return values.sort((a,b)=>parseFloat(a)-parseFloat(b));
        }
        return values.sort((a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true,sensitivity:'base'}));
      }
      async function scanTypography(){
        const serial=++scanSerial;
        setStatus('Scanning visible text…','warning');
        rescanBtn.disabled=true;
        const result={scannedAt:new Date().toISOString(),url:location.href,title:document.title||'',scannedElements:0,textElements:0,visibleTextElements:0,textCharacters:0,truncated:false,families:new Map(),
        stacks:new Map(),signatures:new Map(),headings:[],headingCounts:{H1:0,H2:0,H3:0,H4:0,H5:0,H6:0},categoryCounts:new Map(),fontFaces:[],inaccessibleStylesheets:0,loadedFontFaces:[],contrastSamples:{checked:0,
        low:0,rows:[]},observations:[]};
        const allElements=Array.from(document.body?.querySelectorAll('*')||[]);
        const candidates=allElements.slice(0,MAX_SCAN_ELEMENTS);
        if(allElements.length>MAX_SCAN_ELEMENTS){
          result.truncated=true;
        }
        result.scannedElements=candidates.length;
        for(let index=0;index<candidates.length;index+=1){
          if(serial!==scanSerial||destroyed){
            return;
          }
          const element=candidates[index];
          const directText=directTextOf(element);
          if(!directText){
            continue;
          }
          result.textElements+=1;
          const visible=isTextNodeVisible(element);
          if(!visible){
            continue;
          }
          result.visibleTextElements+=1;
          result.textCharacters+=directText.length;
          let style;
          try{
            style=getComputedStyle(element);
          }catch(error){
            continue;
          }
          collectTypography(result,element,style,directText);
          collectHeading(result,element,style,directText);
          collectContrastSample(result,element,style,directText);
          if(index%600===0){
            setStatus(`Scanning visible text… ${index.toLocaleString()}/${candidates.length.toLocaleString()}`,'warning');
            await new Promise(resolve=>setTimeout(resolve,0));
          }
        }
        collectFontFaceRules(result);
        await collectFontFaceSet(result);
        if(serial!==scanSerial||destroyed){
          return;
        }
        finalizeResult(result);
        scanResult=result;
        render();
        rescanBtn.disabled=false;
        setStatus(`Scan complete · ${result.visibleTextElements.toLocaleString()} visible text-bearing elements`,'success');
      }
      function collectTypography(result,element,style,directText){
        const rawFamily=clean(style.fontFamily);
        const families=splitFontFamily(rawFamily);
        const primaryFamily=families[0]||'(unspecified)';
        const category=elementCategory(element);
        result.categoryCounts.set(category,(result.categoryCounts.get(category)||0)+1);
        if(!result.families.has(primaryFamily)){
          result.families.set(primaryFamily,{name:primaryFamily,elements:0,characters:0,stacks:new Set(),weights:new Set(),styles:new Set(),sizes:new Set(),lineHeights:new Set(),letterSpacing:new Set(),
          stretches:new Set(),variants:new Set(),features:new Set(),variations:new Set(),opticalSizing:new Set(),categories:new Map(),examples:[]});
        }
        const family=result.families.get(primaryFamily);
        family.elements+=1;
        family.characters+=directText.length;
        addSetValue(family.stacks,rawFamily);
        addSetValue(family.weights,style.fontWeight);
        addSetValue(family.styles,style.fontStyle);
        addSetValue(family.sizes,style.fontSize);
        addSetValue(family.lineHeights,style.lineHeight);
        addSetValue(family.letterSpacing,style.letterSpacing);
        addSetValue(family.stretches,style.fontStretch);
        addSetValue(family.variants,style.fontVariant);
        if(style.fontFeatureSettings&&style.fontFeatureSettings!=='normal'){
          addSetValue(family.features,style.fontFeatureSettings);
        }
        if(style.fontVariationSettings&&style.fontVariationSettings!=='normal'){
          addSetValue(family.variations,style.fontVariationSettings);
        }
        if(style.fontOpticalSizing&&style.fontOpticalSizing!=='auto'){
          addSetValue(family.opticalSizing,style.fontOpticalSizing);
        }
        family.categories.set(category,(family.categories.get(category)||0)+1);
        if(family.examples.length<5){
          family.examples.push({tag:element.tagName.toLowerCase(),category,text:directText.slice(0,140),selector:buildSimpleSelector(element)});
        }
        if(!result.stacks.has(rawFamily)){
          result.stacks.set(rawFamily,{raw:rawFamily,families,elements:0,characters:0});
        }
        const stack=result.stacks.get(rawFamily);
        stack.elements+=1;
        stack.characters+=directText.length;
        const signatureKey=[rawFamily,style.fontSize,style.fontWeight,style.fontStyle,style.lineHeight,style.letterSpacing,style.textTransform].join('|');
        if(!result.signatures.has(signatureKey)){
          result.signatures.set(signatureKey,{fontFamily:rawFamily,primaryFamily,fontSize:style.fontSize,fontWeight:style.fontWeight,fontStyle:style.fontStyle,lineHeight:style.lineHeight,letterSpacing:style.letterSpacing,
          textTransform:style.textTransform,elements:0,characters:0,categories:new Set()});
        }
        const signature=result.signatures.get(signatureKey);
        signature.elements+=1;
        signature.characters+=directText.length;
        signature.categories.add(category);
      }
      function collectHeading(result,element,style,directText){
        const tag=element.tagName?.toUpperCase();
        if(!/^H[1-6]$/.test(tag||'')){
          return;
        }
        result.headingCounts[tag]+=1;
        if(result.headings.length>=MAX_HEADING_ROWS){
          return;
        }
        const stack=clean(style.fontFamily);
        result.headings.push({level:Number(tag.slice(1)),tag,text:directText.slice(0,220),selector:buildSimpleSelector(element),fontFamily:stack,primaryFamily:splitFontFamily(stack)[0]||'',
        fontSize:style.fontSize,fontWeight:style.fontWeight,fontStyle:style.fontStyle,lineHeight:style.lineHeight,letterSpacing:style.letterSpacing,textTransform:style.textTransform});
      }
      function collectContrastSample(result,element,style,directText){
        if(result.contrastSamples.checked>=700){
          return;
        }
        const foreground=parseRgb(style.color);
        if(!foreground||foreground.a<0.98){
          return;
        }
        const background=findSolidBackground(element);
        const ratio=contrastRatio(foreground,background);
        if(ratio===null){
          return;
        }
        result.contrastSamples.checked+=1;
        const fontSize=numericPx(style.fontSize);
        const weight=parseInt(style.fontWeight,10);
        const largeText=(fontSize!==null&&fontSize>=24)||(fontSize!==null&&fontSize>=18.66&&Number.isFinite(weight)&&weight>=700);
        const target=largeText?3:4.5;
        if(ratio<target){
          result.contrastSamples.low+=1;
          if(result.contrastSamples.rows.length<80){
            result.contrastSamples.rows.push({selector:buildSimpleSelector(element),text:directText.slice(0,120),ratio:ratio.toFixed(2),target:target.toFixed(1),fontSize:style.fontSize,fontWeight:style.fontWeight,
            color:style.color,background:`rgb(${Math.round(background.r)}, ${Math.round(background.g)}, ${Math.round(background.b)})`});
          }
        }
      }
      function buildSimpleSelector(element){
        if(!element)return'';
        const tag=element.tagName?.toLowerCase()||'';
        if(element.id){
          return(`${tag}#${CSS.escape(element.id)}`);
        }
        const classes=Array.from(element.classList||[]).slice(0,3).map(name=>`.${CSS.escape(name)}`).join('');
        return`${tag}${classes}`;
      }
      function collectFontFaceRules(result){
        const seen=new Set();
        function inspectRules(rules,sourceHref=''){
          if(!rules)return;
          for(let index=0;index<rules.length;index+=1){
            if(result.fontFaces.length>=MAX_FONT_FACE_RULES){
              return;
            }
            const rule=rules[index];
            if(!rule)continue;
            if(rule.type===CSSRule.FONT_FACE_RULE){
              const family=normalizeFamilyName(rule.style?.getPropertyValue('font-family'));
              const source=clean(rule.style?.getPropertyValue('src'));
              const key=[family,source,rule.style?.getPropertyValue('font-weight'),rule.style?.getPropertyValue('font-style'),sourceHref].join('|');
              if(seen.has(key)){
                continue;
              }
              seen.add(key);
              result.fontFaces.push({family,style:clean(rule.style?.getPropertyValue('font-style'))||'normal',weight:clean(rule.style?.getPropertyValue('font-weight'))||'normal',stretch:clean(rule.style?.getPropertyValue('font-stretch'))||'normal',
              display:clean(rule.style?.getPropertyValue('font-display')),unicodeRange:clean(rule.style?.getPropertyValue('unicode-range')),featureSettings:clean(rule.style?.getPropertyValue('font-feature-settings')),
              variationSettings:clean(rule.style?.getPropertyValue('font-variation-settings')),source,stylesheet:sourceHref||'inline stylesheet'});
              continue;
            }
            if(rule.cssRules){
              inspectRules(rule.cssRules,sourceHref);
            }
          }
        }
        Array.from(document.styleSheets||[]).forEach(sheet=>{
          try{
            inspectRules(sheet.cssRules,sheet.href||'');
          }catch(error){
            result.inaccessibleStylesheets+=1;
          }
        });
      }
      async function collectFontFaceSet(result){
        if(!document.fonts){
          return;
        }
        try{
          await Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2500))]);
        }catch(error){
        }
        try{
          let count=0;
          for(const face of document.fonts){
            if(count>=MAX_FONT_FACE_RULES){
              break;
            }
            result.loadedFontFaces.push({family:normalizeFamilyName(face.family),status:clean(face.status),style:clean(face.style),weight:clean(face.weight),stretch:clean(face.stretch),unicodeRange:clean(face.unicodeRange),
            featureSettings:clean(face.featureSettings),variationSettings:clean(face.variationSettings),display:clean(face.display)});
            count+=1;
          }
        }catch(error){
        }
      }
      function finalizeResult(result){
        result.familyList=Array.from(result.families.values()).sort((a,b)=>b.characters-a.characters||b.elements-a.elements);
        result.stackList=Array.from(result.stacks.values()).sort((a,b)=>b.characters-a.characters||b.elements-a.elements);
        result.signatureList=Array.from(result.signatures.values()).map(signature=>({...signature,categories:Array.from(signature.categories).sort()})).sort((a,b)=>b.characters-a.characters||b.elements-a.elements);
        result.categoryList=Array.from(result.categoryCounts.entries()).map(([name,count])=>({name,count})).sort((a,b)=>b.count-a.count);
        result.headingIssues=analyzeHeadingHierarchy(result.headings);
        if(result.truncated){
          result.observations.push({level:'warning',title:'Element scan capped',message:`Only the first ${MAX_SCAN_ELEMENTS.toLocaleString()} body elements were inspected for responsiveness.`});
        }
        if(result.inaccessibleStylesheets){
          result.observations.push({level:'info',title:'Some stylesheets are not introspectable',message:`${result.inaccessibleStylesheets} stylesheet ${result.inaccessibleStylesheets===1?'':'s'} could not be read through CSSOM, commonly because of cross-origin restrictions. Computed styles were still inspected.`})
          ;
        }
        if(result.familyList.length>5){
          result.observations.push({level:'info',title:'Many primary font families',message:`${result.familyList.length} distinct primary computed families were found. This is not automatically a problem, but a smaller type system is often easier to maintain.`})
          ;
        }
        if(result.headingIssues.length){
          result.observations.push({level:'warning',title:'Heading hierarchy skips detected',message:`${result.headingIssues.length} heading transition ${result.headingIssues.length===1?'':'s'} skip one or more levels.`});
        }
        if(result.contrastSamples.low){
          result.observations.push({level:'warning',title:'Potential contrast issues',message:`${result.contrastSamples.low} of ${result.contrastSamples.checked} sampled visible text elements fell below the simple WCAG AA contrast threshold used by this audit. Complex backgrounds/transparency can make this heuristic imperfect.`})
          ;
        }
      }
      function analyzeHeadingHierarchy(headings){
        const issues=[];
        let previousLevel=null;
        headings.forEach((heading,index)=>{
          if(previousLevel!==null&&heading.level>previousLevel+1){
            issues.push({index,from:previousLevel,to:heading.level,text:heading.text,selector:heading.selector});
          }
          previousLevel=heading.level;
        });
        return issues;
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'86vh',minHeight:'620px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('🔤 Typography Inspector Pro','Audit computed font stacks, text styles, headings, accessible @font-face rules, loaded fonts, and sampled text contrast.',
      'var(--gdi-primary-gradient)'));
      const toolbar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',padding:'0 12px 8px',flexShrink:'0'}});
      const searchInput=document.createElement('input');
      searchInput.type='search';
      searchInput.placeholder='Filter family, stack, selector, heading…';
      searchInput.style.cssText=['flex:1 1 260px','min-width:200px','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
      'font:600 10px system-ui,sans-serif','outline:none'].join(';');
      const rescanBtn=GDI.createButton('↻ Rescan',scanTypography,{variant:'primary',size:'sm',fullWidth:false});
      const copyCssBtn=GDI.createButton('📋 Copy Type CSS',copyTypeCss,{variant:'secondary',size:'sm',fullWidth:false});
      const csvBtn=GDI.createButton('⬇ CSV',exportCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const jsonBtn=GDI.createButton('⬇ JSON',exportJson,{variant:'secondary',size:'sm',fullWidth:false});
      toolbar.append(searchInput,rescanBtn,copyCssBtn,csvBtn,jsonBtn);
      content.appendChild(toolbar);
      const statusBar=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',padding:'0 14px 7px',flexShrink:'0',fontSize:'8px',
      color:'var(--gdi-text-muted)'}});
      const statusText=document.createElement('span');
      const statusNote=document.createElement('span');
      statusNote.textContent='Primary family = first family in computed CSS stack, not guaranteed per-glyph rendered font.';
      statusBar.append(statusText,statusNote);
      content.appendChild(statusBar);
      const statsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(110px,1fr))',gap:'7px',padding:'0 12px 8px',flexShrink:'0'}});
      content.appendChild(statsGrid);
      const tabs=GDI.createElement('div',{styles:{display:'flex',gap:'2px',padding:'0 12px',flexShrink:'0',borderBottom:'1px solid var(--gdi-border)'}});
      const tabDefinitions=[['families','🔤 Families'],['styles','📐 Type Styles'],['headings','🏷 Headings'],['faces','📦 Font Faces'],['contrast','◐ Contrast'],['notes','🩺 Notes']];
      const tabButtons={};
      tabDefinitions.forEach(([id,label])=>{
        const button=document.createElement('button');button.type='button';button.textContent=label;button.style.cssText=['padding:9px 10px','border:0','border-bottom:3px solid transparent',
        'background:transparent','color:var(--gdi-text-secondary)','font:800 9px system-ui,sans-serif','cursor:pointer'].join(';');button.addEventListener('click',()=>{
          activeTab=id;render();
        });tabButtons[id]=button;tabs.appendChild(button);
      });
      content.appendChild(tabs);
      const view=GDI.createElement('div',{styles:{flex:'1',minHeight:'0',overflowY:'auto',padding:'12px',background:'var(--gdi-surface-secondary)'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(view);
      function setStatus(message,tone='default'){
        const colors={default:'var(--gdi-text-muted)',warning:'var(--gdi-warning)',success:'var(--gdi-success)',error:'var(--gdi-error)'};
        statusText.textContent=message;
        statusText.style.color=colors[tone]||colors.default;
      }
      function statCard(label,value,note=''){
        const card=GDI.createElement('div',{styles:{padding:'8px',minWidth:'0',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface)'}});
        card.append(GDI.createElement('div',{styles:{fontSize:'7px',fontWeight:'900',textTransform:'uppercase',color:'var(--gdi-text-muted)'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        fontSize:'17px',fontWeight:'900',color:'var(--gdi-text-primary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:String(value)}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',fontSize:'7px',color:'var(--gdi-text-muted)'},text:note}));
        }
        return card;
      }
      function renderStats(){
        statsGrid.innerHTML='';
        if(!scanResult){
          statsGrid.appendChild(statCard('Status','Scanning…'));
          return;
        }
        statsGrid.append(statCard('Visible Text',scanResult.visibleTextElements.toLocaleString(),`${scanResult.textCharacters.toLocaleString()} chars`),statCard('Primary Families',scanResult.familyList.length),
        statCard('Font Stacks',scanResult.stackList.length),statCard('Type Styles',scanResult.signatureList.length),statCard('Headings',scanResult.headings.length),statCard('@font-face',scanResult.fontFaces.length,
        `${scanResult.inaccessibleStylesheets} inaccessible sheets`),statCard('Loaded Faces',scanResult.loadedFontFaces.length),statCard('Contrast Flags',scanResult.contrastSamples.low,`${scanResult.contrastSamples.checked} sampled`));
      }
      function render(){
        renderStats();
        Object.entries(tabButtons).forEach(([id,button])=>{
          const active=id===activeTab;button.style.color=active?'var(--gdi-primary)':'var(--gdi-text-secondary)';button.style.borderBottomColor=active?'var(--gdi-primary)':'transparent';
        });
        view.innerHTML='';
        if(!scanResult){
          view.appendChild(GDI.createElement('div',{styles:{padding:'45px',textAlign:'center',color:'var(--gdi-text-muted)'},html:'<div style="font-size:38px;margin-bottom:8px;">🔤</div><div>Scanning typography…</div>'}));
          return;
        }
        if(activeTab==='families'){
          renderFamilies();
        }else if(activeTab==='styles'){
          renderSignatures();
        }else if(activeTab==='headings'){
          renderHeadings();
        }else if(activeTab==='faces'){
          renderFontFaces();
        }else if(activeTab==='contrast'){
          renderContrast();
        }else{
          renderNotes();
        }
      }
      function matchesFilter(...values){
        const query=filterText.toLowerCase();
        if(!query)return true;
        return values.join(' ').toLowerCase().includes(query);
      }
      function renderFamilies(){
        const rows=scanResult.familyList.filter(family=>matchesFilter(family.name,...family.stacks,...family.weights,...family.sizes,...family.examples.map(example=>`${example.text} ${example.selector}`)));
        if(!rows.length){
          renderEmpty('No font families match the filter.');
          return;
        }
        const grid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:'10px'}});
        rows.forEach(family=>{
          const card=GDI.createElement('article',{styles:{display:'flex',flexDirection:'column',gap:'8px',padding:'11px',minWidth:'0',border:'1px solid var(--gdi-border)',borderRadius:'10px',
          background:'var(--gdi-surface)'}});const heading=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'flex-start'}});heading.append(GDI.createElement('div',
          {styles:{minWidth:'0',fontSize:'14px',fontWeight:'900',color:'var(--gdi-text-primary)',overflow:'hidden',textOverflow:'ellipsis'},text:family.name}),GDI.createElement('span',{styles:{flexShrink:'0',
          padding:'3px 6px',borderRadius:'999px',background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',fontSize:'7px',fontWeight:'900'},text:`${family.elements} elements`}));card.appendChild(heading);const preview=GDI.createElement('div',
          {styles:{padding:'11px',minHeight:'56px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)',color:'var(--gdi-text-primary)',fontFamily:family.stacks.values().next().value||family.name,
          fontSize:'22px',lineHeight:'1.3',overflowWrap:'anywhere'},text:SAMPLE_TEXT});card.appendChild(preview);card.appendChild(detailRows([['Usage',`${family.characters.toLocaleString()} direct text characters`],
          ['Weights',setToSortedArray(family.weights,true).join(', ')||'—'],['Sizes',setToSortedArray(family.sizes,true).join(', ')||'—'],['Line heights',setToSortedArray(family.lineHeights,true).join(', ')||'—'],
          ['Styles',setToSortedArray(family.styles).join(', ')||'—'],['Letter spacing',setToSortedArray(family.letterSpacing,true).join(', ')||'—']]));const categories=Array.from(family.categories.entries()).sort((a,
          b)=>b[1]-a[1]).map(([name,count])=>`${name} ${count}`).join(' · ');card.appendChild(GDI.createElement('div',{styles:{padding:'6px 7px',borderRadius:'7px',background:'var(--gdi-surface-secondary)',
          color:'var(--gdi-text-secondary)',fontSize:'8px',lineHeight:'1.4'},text:`Usage: ${categories||'—'}`}));const stacks=setToSortedArray(family.stacks);if(stacks.length){
            const stackText=GDI.createElement('code',{styles:{display:'block',padding:'7px 8px',overflowWrap:'anywhere',borderRadius:'7px',background:'#0F172A',color:'#E2E8F0',font:'9px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace'},
            text:stacks.join('\n')});card.appendChild(stackText);
          }
          if(family.variations.size||family.features.size||family.opticalSizing.size){
            card.appendChild(detailRows([['Variation settings',setToSortedArray(family.variations).join(' · ')||'normal'],['Feature settings',setToSortedArray(family.features).join(' · ')||'normal'],
            ['Optical sizing',setToSortedArray(family.opticalSizing).join(', ')||'auto']]));
          }
          grid.appendChild(card);
        });
        view.appendChild(grid);
      }
      function renderSignatures(){
        const rows=scanResult.signatureList.filter(row=>matchesFilter(row.primaryFamily,row.fontFamily,row.fontSize,row.fontWeight,row.fontStyle,row.lineHeight,row.letterSpacing,row.textTransform,
        ...row.categories));
        if(!rows.length){
          renderEmpty('No type styles match the filter.');
          return;
        }
        const table=createTable(['Primary family','Size','Weight','Line height','Letter spacing','Transform','Usage','Categories']);
        rows.slice(0,500).forEach(row=>{
          appendTableRow(table,[row.primaryFamily,row.fontSize,row.fontWeight,row.lineHeight,row.letterSpacing,row.textTransform,`${row.elements} el · ${row.characters.toLocaleString()} chars`,
          row.categories.join(', ')]);
        });
        view.appendChild(table);
        if(rows.length>500){
          view.appendChild(renderLimitNote(rows.length,500));
        }
      }
      function renderHeadings(){
        const summary=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(6,minmax(75px,1fr))',gap:'6px',marginBottom:'9px'}});
        Object.entries(scanResult.headingCounts).forEach(([level,count])=>{
          summary.appendChild(statCard(level,count));
        });
        view.appendChild(summary);
        if(scanResult.headingIssues.length){
          const issue=GDI.createElement('div',{styles:{marginBottom:'9px',padding:'8px 9px',border:'1px solid var(--gdi-warning)',borderRadius:'8px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',
          fontSize:'8px',lineHeight:'1.45'},text:`${scanResult.headingIssues.length} heading hierarchy skip ${scanResult.headingIssues.length===1?'':'s'} detected.`});
          view.appendChild(issue);
        }
        const rows=scanResult.headings.filter(heading=>matchesFilter(heading.tag,heading.text,heading.selector,heading.primaryFamily,heading.fontSize,heading.fontWeight));
        if(!rows.length){
          renderEmpty('No headings match the filter.');
          return;
        }
        const list=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'6px'}});
        rows.forEach((heading,index)=>{
          const hierarchyIssue=scanResult.headingIssues.some(issue=>issue.index===scanResult.headings.indexOf(heading));const row=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'44px minmax(190px,1.4fr) minmax(170px,1fr) minmax(95px,.6fr)',
          gap:'8px',alignItems:'center',padding:'8px',border:`1px solid ${hierarchyIssue?'var(--gdi-warning)':'var(--gdi-border)'}`,borderRadius:'8px',background:hierarchyIssue?'var(--gdi-warning-light)':'var(--gdi-surface)'}});row.append(GDI.createElement('strong',
          {styles:{color:hierarchyIssue?'var(--gdi-warning)':'var(--gdi-primary)',fontSize:'10px'},text:heading.tag}),GDI.createElement('div',{attrs:{title:heading.text},styles:{minWidth:'0',
          fontSize:'9px',fontWeight:'800',color:'var(--gdi-text-primary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:heading.text||'(empty heading)'}),GDI.createElement('div',
          {styles:{minWidth:'0',fontSize:'8px',color:'var(--gdi-text-secondary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:`${heading.primaryFamily} · ${heading.fontSize} · ${heading.fontWeight}`}),
          GDI.createElement('code',{styles:{fontSize:'7px',color:'var(--gdi-text-muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:heading.selector}));list.appendChild(row);
        });
        view.appendChild(list);
      }
      function renderFontFaces(){
        const intro=GDI.createElement('div',{styles:{marginBottom:'9px',padding:'8px 9px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface)',color:'var(--gdi-text-secondary)',
        fontSize:'8px',lineHeight:'1.45'},text:'@font-face rules come from stylesheets that are readable through CSSOM. FontFaceSet entries show fonts exposed by document.fonts. Cross-origin stylesheet rules can be inaccessible even when their fonts render normally.'})
        ;
        view.appendChild(intro);
        const rules=scanResult.fontFaces.filter(face=>matchesFilter(face.family,face.weight,face.style,face.stretch,face.display,face.source,face.stylesheet));
        if(rules.length){
          const title=GDI.createElement('strong',{styles:{display:'block',marginBottom:'6px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:`Accessible @font-face rules · ${rules.length}`});
          view.appendChild(title);
          const table=createTable(['Family','Weight','Style','Stretch','Display','Source','Stylesheet']);
          rules.slice(0,400).forEach(face=>{
            appendTableRow(table,[face.family||'—',face.weight,face.style,face.stretch,face.display||'—',face.source||'—',face.stylesheet]);
          });
          view.appendChild(table);
        }
        const loaded=scanResult.loadedFontFaces.filter(face=>matchesFilter(face.family,face.status,face.weight,face.style,face.stretch));
        if(loaded.length){
          const title=GDI.createElement('strong',{styles:{display:'block',margin:'14px 0 6px',color:'var(--gdi-text-primary)',fontSize:'10px'},text:`document.fonts entries · ${loaded.length}`});
          view.appendChild(title);
          const table=createTable(['Family','Status','Weight','Style','Stretch','Display','Variation']);
          loaded.slice(0,400).forEach(face=>{
            appendTableRow(table,[face.family||'—',face.status||'—',face.weight||'—',face.style||'—',face.stretch||'—',face.display||'—',face.variationSettings||'—']);
          });
          view.appendChild(table);
        }
        if(!rules.length&&!loaded.length){
          renderEmpty('No matching accessible font-face information was found.');
        }
      }
      function renderContrast(){
        const summary=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'7px',marginBottom:'9px'}});
        summary.append(statCard('Sampled',scanResult.contrastSamples.checked),statCard('Potential AA Flags',scanResult.contrastSamples.low));
        view.appendChild(summary);
        view.appendChild(GDI.createElement('div',{styles:{marginBottom:'9px',padding:'8px 9px',borderRadius:'8px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',fontSize:'8px',
        lineHeight:'1.45'},text:'Contrast is a heuristic sampled from computed solid text/background colors. Gradients, images, transparency, blending and overlays can make the real visual contrast different.'}));
        const rows=scanResult.contrastSamples.rows.filter(row=>matchesFilter(row.selector,row.text,row.fontSize,row.fontWeight,row.color,row.background));
        if(!rows.length){
          renderEmpty('No sampled low-contrast rows match the filter.');
          return;
        }
        const table=createTable(['Selector','Text','Ratio','Target','Size','Weight','Text color','Background']);
        rows.forEach(row=>{
          appendTableRow(table,[row.selector,row.text,row.ratio,row.target,row.fontSize,row.fontWeight,row.color,row.background]);
        });
        view.appendChild(table);
      }
      function renderNotes(){
        const notes=[{level:'info',title:'Computed font stacks are not exact glyph attribution',message:'Browsers can fall back per glyph, language or unicode range. The inspector reports the computed CSS stack and accessible font-face information rather than claiming exact rendered glyph families.'},
        {level:'info',title:'Hidden text is excluded from usage counts',message:'Visible typography analysis skips elements with display:none, visibility:hidden, zero opacity, or zero rendered box size.'},
        {level:'info',title:'Direct text nodes are counted',message:'Usage counts are based on each element’s own text nodes rather than repeatedly counting all descendant text through parent containers.'},
        ...scanResult.observations];
        const filtered=notes.filter(note=>matchesFilter(note.level,note.title,note.message));
        const list=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'7px'}});
        filtered.forEach(note=>{
          const palette={info:['var(--gdi-primary-light)','var(--gdi-primary)','ℹ'],warning:['var(--gdi-warning-light)','var(--gdi-warning)','⚠'],success:['var(--gdi-success-light)','var(--gdi-success)',
          '✓'],error:['var(--gdi-error-light)','var(--gdi-error)','✕']};const colors=palette[note.level]||palette.info;const row=GDI.createElement('div',{styles:{padding:'9px 10px',borderRadius:'8px',
          background:colors[0],color:colors[1],fontSize:'8px',lineHeight:'1.45'}});row.append(GDI.createElement('strong',{text:`${colors[2]} ${note.title}`}),document.createTextNode(` — ${note.message}`));list.appendChild(row);
        });
        view.appendChild(list);
      }
      function detailRows(rows){
        const wrap=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'5px'}});
        rows.forEach(([label,value])=>{
          const item=GDI.createElement('div',{styles:{padding:'6px 7px',minWidth:'0',borderRadius:'7px',background:'var(--gdi-surface-secondary)'}});item.append(GDI.createElement('div',{styles:{fontSize:'7px',
          fontWeight:'900',color:'var(--gdi-text-muted)',textTransform:'uppercase'},text:label}),GDI.createElement('div',{attrs:{title:String(value)},styles:{marginTop:'2px',fontSize:'8px',color:'var(--gdi-text-secondary)',
          overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:String(value)}));wrap.appendChild(item);
        });
        return wrap;
      }
      function createTable(headers){
        const outer=GDI.createElement('div',{styles:{width:'100%',overflowX:'auto',border:'1px solid var(--gdi-border)',borderRadius:'9px',background:'var(--gdi-surface)'}});
        const table=document.createElement('table');
        table.style.cssText=['width:100%','border-collapse:collapse','font:8px/1.4 system-ui,sans-serif'].join(';');
        const thead=document.createElement('thead');
        const headerRow=document.createElement('tr');
        headers.forEach(header=>{
          const th=document.createElement('th');th.textContent=header;th.style.cssText=['position:sticky','top:0','z-index:1','padding:7px','border-bottom:1px solid var(--gdi-border)','background:var(--gdi-surface-tertiary)',
          'color:var(--gdi-text-secondary)','text-align:left','white-space:nowrap'].join(';');headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        const tbody=document.createElement('tbody');
        table.append(thead,tbody);
        outer.appendChild(table);
        outer._tbody=tbody;
        return outer;
      }
      function appendTableRow(tableOuter,values){
        const tr=document.createElement('tr');
        values.forEach(value=>{
          const td=document.createElement('td');td.textContent=String(value??'');td.title=String(value??'');td.style.cssText=['max-width:300px','padding:7px','border-bottom:1px solid var(--gdi-border)',
          'color:var(--gdi-text-secondary)','vertical-align:top','overflow-wrap:anywhere'].join(';');tr.appendChild(td);
        });
        tableOuter._tbody.appendChild(tr);
      }
      function renderEmpty(message){
        view.appendChild(GDI.createElement('div',{styles:{padding:'42px 20px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'10px'},text:message}));
      }
      function renderLimitNote(total,shown){
        return GDI.createElement('div',{styles:{marginTop:'7px',padding:'7px 8px',borderRadius:'7px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',fontSize:'8px'},text:`Showing ${shown.toLocaleString()} of ${total.toLocaleString()
        } rows for interface performance. Export includes the full scanned data.`});
      }
      function buildTypeCss(){
        if(!scanResult){
          return'';
        }
        const family=scanResult.familyList[0];
        const headings=scanResult.headings;
        const bodySignature=scanResult.signatureList.find(signature=>signature.categories.includes('Paragraph'))||scanResult.signatureList[0];
        const lines=['/* Typography snapshot generated from computed styles.','   Review selectors/tokens before using in production. */',''];
        if(family){
          const stack=Array.from(family.stacks)[0]||family.name;
          lines.push(':root {',`  --font-primary: ${stack};`);
          const headingFamily=headings[0]?.fontFamily;
          if(headingFamily&&headingFamily!==stack){
            lines.push(`  --font-heading: ${headingFamily};`);
          }else{
            lines.push('  --font-heading: var(--font-primary);');
          }
          if(bodySignature){
            lines.push(`  --text-base-size: ${bodySignature.fontSize};`,`  --text-base-line-height: ${bodySignature.lineHeight};`);
          }
          lines.push('}','');
        }
        if(bodySignature){
          lines.push('body {',`  font-family: ${bodySignature.fontFamily};`,`  font-size: ${bodySignature.fontSize};`,`  font-weight: ${bodySignature.fontWeight};`,`  line-height: ${bodySignature.lineHeight};`,
          `  letter-spacing: ${bodySignature.letterSpacing};`,'}','');
        }
        const firstByLevel=new Map();
        headings.forEach(heading=>{
          if(!firstByLevel.has(heading.level)){
            firstByLevel.set(heading.level,heading);
          }
        });
        firstByLevel.forEach((heading,level)=>{
          lines.push(`h ${level} {`,`  font-family: ${heading.fontFamily};`,`  font-size: ${heading.fontSize};`,`  font-weight: ${heading.fontWeight};`,`  font-style: ${heading.fontStyle};`,`  line-height: ${heading.lineHeight};`,
          `  letter-spacing: ${heading.letterSpacing};`,`  text-transform: ${heading.textTransform};`,'}','');
        });
        return lines.join('\n').trim();
      }
      async function copyTypeCss(){
        const css=buildTypeCss();
        if(!css){
          toast('Run the typography scan first.','warning');
          return;
        }
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(css);
          }else{
            await navigator.clipboard.writeText(css);
          }
          toast('Typography CSS snapshot copied.','success');
        }catch(error){
          toast('Could not copy the typography CSS.','error');
        }
      }
      function exportCsv(){
        if(!scanResult){
          toast('Run the typography scan first.','warning');
          return;
        }
        const headers=['Primary Family','Computed Font Stack','Elements','Characters','Weights','Sizes','Line Heights','Styles','Letter Spacing','Categories'];
        const rows=[];
        scanResult.familyList.forEach(family=>{
          rows.push([family.name,Array.from(family.stacks).join(' | '),family.elements,family.characters,setToSortedArray(family.weights,true).join(' | '),setToSortedArray(family.sizes,true).join(' | '),
          setToSortedArray(family.lineHeights,true).join(' | '),setToSortedArray(family.styles).join(' | '),setToSortedArray(family.letterSpacing,true).join(' | '),Array.from(family.categories.entries()).map(([name,
          count])=>`${name}:${count}`).join(' | ')]);
        });
        const csv=[headers,...rows].map(row=>row.map(value=>`"${String(value??'').replace(/"/g,'""')}"`).join(',')).join('\n');
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(location.hostname)}-typography.csv`);
        toast('Typography CSV exported.','success');
      }
      function exportJson(){
        if(!scanResult){
          toast('Run the typography scan first.','warning');
          return;
        }
        const report={scannedAt:scanResult.scannedAt,url:scanResult.url,title:scanResult.title,limits:{maxScanElements:MAX_SCAN_ELEMENTS,truncated:scanResult.truncated},stats:{scannedElements:scanResult.scannedElements,
        textElements:scanResult.textElements,visibleTextElements:scanResult.visibleTextElements,textCharacters:scanResult.textCharacters,primaryFamilies:scanResult.familyList.length,fontStacks:scanResult.stackList.length,
        typeStyles:scanResult.signatureList.length,headings:scanResult.headings.length,accessibleFontFaceRules:scanResult.fontFaces.length,loadedFontFaces:scanResult.loadedFontFaces.length,
        inaccessibleStylesheets:scanResult.inaccessibleStylesheets,contrastSamples:scanResult.contrastSamples.checked,contrastFlags:scanResult.contrastSamples.low},families:scanResult.familyList.map(family=>({name:family.name,
        elements:family.elements,characters:family.characters,stacks:setToSortedArray(family.stacks),weights:setToSortedArray(family.weights,true),sizes:setToSortedArray(family.sizes,true),
        lineHeights:setToSortedArray(family.lineHeights,true),styles:setToSortedArray(family.styles),letterSpacing:setToSortedArray(family.letterSpacing,true),stretches:setToSortedArray(family.stretches),
        variants:setToSortedArray(family.variants),features:setToSortedArray(family.features),variations:setToSortedArray(family.variations),opticalSizing:setToSortedArray(family.opticalSizing),
        categories:Object.fromEntries(family.categories),examples:family.examples})),stacks:scanResult.stackList,typeStyles:scanResult.signatureList,headings:scanResult.headings,headingCounts:scanResult.headingCounts,
        headingIssues:scanResult.headingIssues,fontFaces:scanResult.fontFaces,loadedFontFaces:scanResult.loadedFontFaces,contrast:scanResult.contrastSamples,observations:scanResult.observations,
        generatedCssSnapshot:buildTypeCss(),note:'Primary family means the first family in the computed CSS font-family stack. It is not guaranteed to be the exact font used for every glyph.'};
        downloadBlob(new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}),`${safeFilename(location.hostname)}-typography-audit.json`);
        toast('Typography JSON audit exported.','success');
      }
      searchInput.addEventListener('input',()=>{
        filterText=searchInput.value;render();
      });
      GDI.createModal('Typography Inspector Pro',content,{width:'1180px',maxWidth:'96vw'});
      render();
      setTimeout(scanTypography,0);
    }
    function toolSocialCardPreview(){
      const PAGE_URL=location.href.split('#')[0];
      const PAGE_DOMAIN=location.hostname.replace(/^www\./i,'');
      const PREVIEW_DEBOUNCE=120;
      const IMAGE_PROBE_TIMEOUT=7000;
      let previewTimer=null;
      let imageProbeSerial=0;
      let imageProbeTimer=null;
      let activePreview='facebook';
      let lastImageProbe=null;
      const clean=value=>String(value??'').replace(/\s+/g,' ').trim();
      const toast=(message,type='info')=>{
        GDI.showNotification?.(message,type);
      }
      ;
      function escapeHtml(value){
        if(typeof GDI.escapeHtml==='function'){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      function escapeAttr(value){
        return String(value??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,' ');
      }
      function safeUrl(value,allowData=false){
        const raw=String(value||'').trim();
        if(!raw)return'';
        if(allowData&&/^data:image\//i.test(raw)){
          return raw;
        }
        try{
          const parsed=new URL(raw,document.baseURI||location.href);
          if(!['http:','https:'].includes(parsed.protocol)){
            return'';
          }
          return parsed.href;
        }catch(error){
          return'';
        }
      }
      function makeInput(label,value='',placeholder='',type='text'){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        const input=document.createElement('input');
        input.type=type;
        input.value=value;
        input.placeholder=placeholder;
        input.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
        'font:600 10px system-ui,sans-serif','outline:none'].join(';');
        wrapper.appendChild(input);
        return{wrapper,input};
      }
      function makeTextarea(label,value='',placeholder='',rows=3){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        const textarea=document.createElement('textarea');
        textarea.value=value;
        textarea.placeholder=placeholder;
        textarea.rows=rows;
        textarea.spellcheck=true;
        textarea.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','resize:vertical','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)',
        'color:var(--gdi-text-primary)','font:600 10px/1.45 system-ui,sans-serif','outline:none'].join(';');
        wrapper.appendChild(textarea);
        return{wrapper,textarea};
      }
      function makeSelect(label,options,value){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        const select=document.createElement('select');
        select.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
        'font:600 10px system-ui,sans-serif','outline:none'].join(';');
        options.forEach(([optionValue,labelText])=>{
          const option=document.createElement('option');option.value=optionValue;option.textContent=labelText;select.appendChild(option);
        });
        select.value=value;
        wrapper.appendChild(select);
        return{wrapper,select};
      }
      function makeCheck(label,checked){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',alignItems:'center',gap:'6px',padding:'7px 8px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)',
        color:'var(--gdi-text-secondary)',fontSize:'8px',fontWeight:'800',cursor:'pointer'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=Boolean(checked);
        input.style.accentColor='var(--gdi-primary)';
        wrapper.append(input,document.createTextNode(label));
        return{wrapper,input};
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function safeFilename(value){
        return String(value||'social-card-meta').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,90)||'social-card-meta';
      }
      function getMetaValues(key){
        const nodes=Array.from(document.querySelectorAll('meta[property], meta[name]'));
        const target=key.toLowerCase();
        return nodes.filter(node=>{
          const property=(node.getAttribute('property')||node.getAttribute('name')||'').trim().toLowerCase();return property===target;
        }).map(node=>clean(node.getAttribute('content'))).filter(Boolean);
      }
      function getMeta(key){
        return(getMetaValues(key)[0]||'');
      }
      function getLink(rel){
        const target=String(rel||'').toLowerCase();
        const link=Array.from(document.querySelectorAll('link[rel][href]')).find(node=>node.relList?node.relList.contains(target):String(node.getAttribute('rel')||'').toLowerCase().split(/\s+/).includes(target));
        return clean(link?.getAttribute('href'));
      }
      function extractCurrentMetadata(){
        const ogTitle=getMeta('og:title');
        const ogDescription=getMeta('og:description');
        const ogUrl=getMeta('og:url');
        const ogType=getMeta('og:type');
        const ogSiteName=getMeta('og:site_name');
        const ogLocale=getMeta('og:locale');
        const ogImages=getMetaValues('og:image');
        const ogImage=ogImages[0]||getMeta('og:image:url')||getMeta('og:image:secure_url');
        const twitterTitle=getMeta('twitter:title');
        const twitterDescription=getMeta('twitter:description');
        const twitterImage=getMeta('twitter:image')||getMeta('twitter:image:src');
        return{title:ogTitle||document.title||'',description:ogDescription||getMeta('description')||'',url:safeUrl(ogUrl||getLink('canonical')||PAGE_URL)||PAGE_URL,type:ogType||'website',siteName:ogSiteName||PAGE_DOMAIN,
        locale:ogLocale||document.documentElement.lang?.replace('-','_')||'',image:safeUrl(ogImage),imageAlt:getMeta('og:image:alt'),imageWidth:Number(getMeta('og:image:width'))||0,imageHeight:Number(getMeta('og:image:height'))||0,
        imageType:getMeta('og:image:type'),twitter:{card:getMeta('twitter:card')||'summary_large_image',title:twitterTitle,description:twitterDescription,image:safeUrl(twitterImage),imageAlt:getMeta('twitter:image:alt'),
        site:getMeta('twitter:site'),creator:getMeta('twitter:creator')},duplicates:{ogTitle:getMetaValues('og:title').length,ogDescription:getMetaValues('og:description').length,ogUrl:getMetaValues('og:url').length,
        ogImage:ogImages.length,twitterCard:getMetaValues('twitter:card').length},original:{ogTitle:getMeta('og:title'),ogDescription:getMeta('og:description'),ogUrl:getMeta('og:url'),ogType:getMeta('og:type'),
        ogImage:ogImage,twitterCard:getMeta('twitter:card'),canonical:safeUrl(getLink('canonical'))}};
      }
      const extracted=extractCurrentMetadata();
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'86vh',minHeight:'620px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('📱 Social Card Preview & Meta Debugger Pro','Inspect Open Graph/X metadata, edit platform overrides, validate images, and generate clean social meta tags.',
      'var(--gdi-primary-gradient)'));
      const body=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(340px,.9fr) minmax(400px,1.1fr)',gap:'12px',flex:'1',minHeight:'0',overflow:'hidden',padding:'0 12px 12px'}});
      content.appendChild(body);
      const editorCol=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'9px',minWidth:'0',overflowY:'auto',paddingRight:'2px'},attrs:{className:'gdi-scrollbar'}});
      const previewCol=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',minWidth:'0',minHeight:'0',overflow:'hidden'}});
      body.append(editorCol,previewCol);
      const baseCard=createEditorCard('🌐 Open Graph / Shared Defaults','These values are used by Open Graph consumers and as fallbacks for the X preview when X-specific overrides are blank.');
      const titleField=makeInput('Title · og:title',extracted.title,'Page title');
      const descField=makeTextarea('Description · og:description',extracted.description,'One or two sentence summary',3);
      const urlField=makeInput('Canonical share URL · og:url',extracted.url,PAGE_URL,'url');
      const siteField=makeInput('Site name · og:site_name',extracted.siteName,PAGE_DOMAIN);
      const typeField=makeSelect('Object type · og:type',[['website','website'],['article','article'],['profile','profile'],['video.movie','video.movie'],['video.episode','video.episode'],
      ['video.other','video.other'],['music.song','music.song'],['music.album','music.album']],extracted.type);
      if(!Array.from(typeField.select.options).some(option=>option.value===extracted.type)){
        const custom=document.createElement('option');
        custom.value=extracted.type;
        custom.textContent=extracted.type;
        typeField.select.prepend(custom);
        typeField.select.value=extracted.type;
      }
      const localeField=makeInput('Locale · og:locale',extracted.locale,'en_US');
      const baseGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'7px'}});
      baseGrid.append(siteField.wrapper,typeField.wrapper,localeField.wrapper,urlField.wrapper);
      const titleCount=createCountLine();
      const descCount=createCountLine();
      titleField.wrapper.appendChild(titleCount);
      descField.wrapper.appendChild(descCount);
      baseCard.body.append(titleField.wrapper,descField.wrapper,baseGrid);
      editorCol.appendChild(baseCard.card);
      const imageCard=createEditorCard('🖼️ Share Image','Open Graph supports structured image metadata such as width, height, MIME type, and alt text.');
      const imageField=makeInput('Image URL · og:image',extracted.image,'https://example.com/social-image.jpg','url');
      const imageAltField=makeInput('Image alt · og:image:alt',extracted.imageAlt,'Describe the image');
      const imageWidthField=makeInput('Declared width · og:image:width',extracted.imageWidth?String(extracted.imageWidth):'','1200','number');
      imageWidthField.input.min='1';
      const imageHeightField=makeInput('Declared height · og:image:height',extracted.imageHeight?String(extracted.imageHeight):'','630','number');
      imageHeightField.input.min='1';
      const imageTypeField=makeInput('MIME · og:image:type',extracted.imageType,'image/jpeg');
      const imageMetaGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:'7px'}});
      imageMetaGrid.append(imageWidthField.wrapper,imageHeightField.wrapper,imageTypeField.wrapper);
      const imageProbeStatus=GDI.createElement('div',{styles:{padding:'7px 8px',borderRadius:'7px',background:'var(--gdi-surface-secondary)',color:'var(--gdi-text-muted)',fontSize:'8px',lineHeight:'1.4'},
      text:'Image has not been probed yet.'});
      const imageActionRow=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap'}});
      const probeImageBtn=GDI.createButton('📐 Probe Image',probeCurrentImage,{variant:'secondary',size:'sm',fullWidth:false});
      const applyDimensionsBtn=GDI.createButton('↳ Use Probed Dimensions',applyProbedDimensions,{variant:'secondary',size:'sm',fullWidth:false});
      applyDimensionsBtn.disabled=true;
      imageActionRow.append(probeImageBtn,applyDimensionsBtn);
      imageCard.body.append(imageField.wrapper,imageAltField.wrapper,imageMetaGrid,imageProbeStatus,imageActionRow);
      editorCol.appendChild(imageCard.card);
      const xCard=createEditorCard('𝕏 X Card Overrides','Leave override fields blank to preview the Open Graph/default values above.');
      const xCardTypeField=makeSelect('twitter:card',[['summary_large_image','summary_large_image'],['summary','summary']],extracted.twitter.card);
      const xTitleField=makeInput('twitter:title override',extracted.twitter.title,'Blank = og:title');
      const xDescField=makeTextarea('twitter:description override',extracted.twitter.description,'Blank = og:description',2);
      const xImageField=makeInput('twitter:image override',extracted.twitter.image,'Blank = og:image','url');
      const xImageAltField=makeInput('twitter:image:alt override',extracted.twitter.imageAlt,'Blank = og:image:alt');
      const xSiteField=makeInput('twitter:site',extracted.twitter.site,'@site');
      const xCreatorField=makeInput('twitter:creator',extracted.twitter.creator,'@creator');
      const xGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'7px'}});
      xGrid.append(xCardTypeField.wrapper,xSiteField.wrapper,xCreatorField.wrapper);
      xCard.body.append(xGrid,xTitleField.wrapper,xDescField.wrapper,xImageField.wrapper,xImageAltField.wrapper);
      editorCol.appendChild(xCard.card);
      const outputCard=createEditorCard('⚙️ Generator Options','Choose whether to emit optional structured tags and X-specific fallback values.');
      const includeOgStructured=makeCheck('Include structured og:image tags',true);
      const includeTwitterFallbacks=makeCheck('Emit X title/description/image even when they match OG',false);
      const includeCanonical=makeCheck('Include canonical <link>',false);
      const outputOptionsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'6px'}});
      outputOptionsGrid.append(includeOgStructured.wrapper,includeTwitterFallbacks.wrapper,includeCanonical.wrapper);
      outputCard.body.appendChild(outputOptionsGrid);
      editorCol.appendChild(outputCard.card);
      const diagnosticsCard=createEditorCard('🩺 Diagnostics','Checks the current edited values plus duplicate metadata detected in the page source.');
      const diagnosticsList=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'5px'}});
      diagnosticsCard.body.appendChild(diagnosticsList);
      editorCol.appendChild(diagnosticsCard.card);
      const previewToolbar=GDI.createElement('div',{styles:{display:'flex',gap:'4px',alignItems:'center',flexWrap:'wrap',padding:'0 0 8px',flexShrink:'0'}});
      const platformTabs=[['facebook','📘 Facebook / OG'],['linkedin','💼 LinkedIn'],['x','𝕏 X'],['slack','💬 Slack-like'],['meta','⌨ Meta Output']];
      const tabButtons={};
      platformTabs.forEach(([id,label])=>{
        const button=document.createElement('button');button.type='button';button.textContent=label;button.style.cssText=['padding:7px 9px','border:1px solid var(--gdi-border)','border-radius:7px',
        'background:var(--gdi-surface-secondary)','color:var(--gdi-text-secondary)','font:800 8px system-ui,sans-serif','cursor:pointer'].join(';');button.addEventListener('click',()=>{
          activePreview=id;renderPreviewTabs();
        });tabButtons[id]=button;previewToolbar.appendChild(button);
      });
      previewCol.appendChild(previewToolbar);
      const previewStage=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',flex:'1',minHeight:'0',overflowY:'auto',padding:'14px',border:'1px solid var(--gdi-border)',
      borderRadius:'11px',background:'var(--gdi-surface-secondary)'},attrs:{className:'gdi-scrollbar'}});
      previewCol.appendChild(previewStage);
      const previewDisclaimer=GDI.createElement('div',{styles:{flexShrink:'0',marginTop:'7px',padding:'7px 8px',borderRadius:'7px',background:'var(--gdi-warning-light)',color:'var(--gdi-warning)',
      fontSize:'7px',lineHeight:'1.4'},text:'Preview is approximate. Social platforms can choose different metadata, crop images differently, truncate text dynamically, cache older values, or suppress cards entirely.'});
      previewCol.appendChild(previewDisclaimer);
      const footerActions=GDI.createElement('div',{styles:{display:'flex',justifyContent:'flex-end',gap:'6px',flexWrap:'wrap',padding:'8px 12px 10px',flexShrink:'0',borderTop:'1px solid var(--gdi-border)'}});
      const resetBtn=GDI.createButton('↺ Reset from Page',resetFromPage,{variant:'secondary',size:'sm',fullWidth:false});
      const copyTagsBtn=GDI.createButton('📋 Copy Meta Tags',copyGeneratedTags,{variant:'primary',size:'sm',fullWidth:false});
      const copyReportBtn=GDI.createButton('📋 Copy Audit',copyAudit,{variant:'secondary',size:'sm',fullWidth:false});
      const htmlBtn=GDI.createButton('⬇ HTML',downloadHtmlSnippet,{variant:'secondary',size:'sm',fullWidth:false});
      const jsonBtn=GDI.createButton('⬇ JSON',downloadJsonReport,{variant:'secondary',size:'sm',fullWidth:false});
      footerActions.append(resetBtn,copyTagsBtn,copyReportBtn,htmlBtn,jsonBtn);
      content.appendChild(footerActions);
      function createEditorCard(title,description){
        const card=GDI.createElement('section',{styles:{padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
        card.appendChild(GDI.createElement('div',{styles:{fontSize:'10px',fontWeight:'900',color:'var(--gdi-text-primary)'},text:title}));
        if(description){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',marginBottom:'8px',fontSize:'7px',lineHeight:'1.4',color:'var(--gdi-text-muted)'},text:description}));
        }
        const body=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'7px'}});
        card.appendChild(body);
        return{card,body};
      }
      function createCountLine(){
        return GDI.createElement('div',{styles:{fontSize:'7px',textAlign:'right',color:'var(--gdi-text-muted)'}});
      }
      function getValues(){
        const ogImage=safeUrl(imageField.input.value);
        const xImageOverride=safeUrl(xImageField.input.value);
        const values={title:clean(titleField.input.value),description:clean(descField.textarea.value),url:safeUrl(urlField.input.value),siteName:clean(siteField.input.value),type:clean(typeField.select.value)||'website',
        locale:clean(localeField.input.value),image:ogImage,imageAlt:clean(imageAltField.input.value),imageWidth:Math.max(0,Number(imageWidthField.input.value)||0),imageHeight:Math.max(0,Number(imageHeightField.input.value)||0),
        imageType:clean(imageTypeField.input.value),twitter:{card:xCardTypeField.select.value||'summary_large_image',title:clean(xTitleField.input.value),description:clean(xDescField.textarea.value),
        image:xImageOverride,imageAlt:clean(xImageAltField.input.value),site:clean(xSiteField.input.value),creator:clean(xCreatorField.input.value)}};
        values.twitter.effectiveTitle=values.twitter.title||values.title;
        values.twitter.effectiveDescription=values.twitter.description||values.description;
        values.twitter.effectiveImage=values.twitter.image||values.image;
        values.twitter.effectiveImageAlt=values.twitter.imageAlt||values.imageAlt;
        return values;
      }
      async function probeCurrentImage(){
        const values=getValues();
        if(!values.image){
          lastImageProbe=null;
          applyDimensionsBtn.disabled=true;
          setProbeStatus('Enter a valid HTTP/HTTPS image URL first.','warning');
          return;
        }
        const serial=++imageProbeSerial;
        clearTimeout(imageProbeTimer);
        probeImageBtn.disabled=true;
        setProbeStatus('⏳ Loading image to inspect intrinsic dimensions…','warning');
        const image=new Image();
        const result=await new Promise(resolve=>{
          let settled=false;const finish=value=>{
            if(settled)return;settled=true;clearTimeout(imageProbeTimer);resolve(value);
          }
          ;imageProbeTimer=setTimeout(()=>{
            finish({ok:false,error:'Image probe timed out'});
          },IMAGE_PROBE_TIMEOUT);image.onload=()=>{
            finish({ok:true,width:image.naturalWidth||0,height:image.naturalHeight||0});
          }
          ;image.onerror=()=>{
            finish({ok:false,error:'Browser could not load the image URL'});
          }
          ;image.src=values.image;
        });
        if(serial!==imageProbeSerial){
          return;
        }
        probeImageBtn.disabled=false;
        if(!result.ok){
          lastImageProbe=null;
          applyDimensionsBtn.disabled=true;
          setProbeStatus(`❌ ${result.error}`,'error');
          return;
        }
        lastImageProbe={url:values.image,width:result.width,height:result.height};
        applyDimensionsBtn.disabled=false;
        const ratio=result.height?result.width/result.height:0;
        setProbeStatus(`✅ ${result.width}×${result.height}px · aspect ${ratio?ratio.toFixed(2):'—'}:1`,'success');
        scheduleUpdate();
      }
      function applyProbedDimensions(){
        if(!lastImageProbe){
          return;
        }
        imageWidthField.input.value=String(lastImageProbe.width);
        imageHeightField.input.value=String(lastImageProbe.height);
        scheduleUpdate();
        toast('Probed dimensions copied into og:image metadata.','success');
      }
      function setProbeStatus(message,tone='default'){
        const palette={default:['var(--gdi-surface-secondary)','var(--gdi-text-muted)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],success:['var(--gdi-success-light)','var(--gdi-success)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const colors=palette[tone]||palette.default;
        imageProbeStatus.textContent=message;
        imageProbeStatus.style.background=colors[0];
        imageProbeStatus.style.color=colors[1];
      }
      function buildDiagnostics(values){
        const items=[];
        const push=(level,title,message)=>{
          items.push({level,title,message});
        }
        ;
        if(!values.title){
          push('error','Missing title','og:title is one of the four basic Open Graph properties.');
        }else if(values.title.length>100){
          push('warning','Long title','The title is over 100 characters. Social interfaces may truncate it depending on device and layout.');
        }else{
          push('success','Title present',`${values.title.length} characters.`);
        }
        if(!values.description){
          push('warning','Missing description','og:description is optional in the Open Graph protocol but useful for share context.');
        }else if(values.description.length>220){
          push('warning','Long description','The description is over 220 characters; many social layouts will display only part of it.');
        }else{
          push('success','Description present',`${values.description.length} characters.`);
        }
        if(!values.url){
          push('error','Invalid share URL','og:url should be a valid HTTP/HTTPS canonical URL.');
        }else{
          push('success','Share URL valid',values.url);
        }
        if(!values.image){
          push('error','Missing image','og:image is one of the four basic Open Graph properties.');
        }else{
          push('success','Image URL present',values.image);
        }
        if(values.image&&!values.imageAlt){
          push('warning','Missing image alt','The Open Graph protocol recommends og:image:alt when og:image is specified.');
        }
        if(values.imageWidth&&values.imageHeight){
          const ratio=values.imageWidth/values.imageHeight;
          if(ratio<1.2&&xCardTypeField.select.value==='summary_large_image'){
            push('info','Tall/square share image','A large-image card usually looks best with a wide image. Actual platform cropping is platform-dependent.');
          }else{
            push('success','Image dimensions declared',`${values.imageWidth}×${values.imageHeight}px.`);
          }
        }else{
          push('info','Image dimensions not declared','og:image:width and og:image:height are optional structured properties but can make metadata more explicit.');
        }
        if(lastImageProbe&&lastImageProbe.url===values.image&&values.imageWidth&&values.imageHeight&&(lastImageProbe.width!==values.imageWidth||lastImageProbe.height!==values.imageHeight)){
          push('warning','Declared dimensions differ',`Declared ${values.imageWidth}×${values.imageHeight}, probed ${lastImageProbe.width}×${lastImageProbe.height}.`);
        }
        if(extracted.original.canonical&&values.url&&extracted.original.canonical!==values.url){
          push('info','Canonical/share URL differ',`Page canonical is ${extracted.original.canonical}.`);
        }
        Object.entries(extracted.duplicates).forEach(([key,count])=>{
          if(count>1){
            push('warning','Duplicate metadata',`${key} appears ${count} times in the current document. Open Graph conflicts generally prefer the first value.`);
          }
        });
        if(!extracted.original.ogType){
          push('info','Current page lacks og:type','The generator will emit og:type=website unless changed.');
        }
        if(!extracted.original.twitterCard){
          push('info','Current page lacks twitter:card','The generator will emit the selected X card type.');
        }
        return items;
      }
      function renderDiagnostics(values){
        const diagnostics=buildDiagnostics(values);
        diagnosticsList.innerHTML='';
        diagnostics.forEach(item=>{
          const palette={success:['var(--gdi-success-light)','var(--gdi-success)','✓'],warning:['var(--gdi-warning-light)','var(--gdi-warning)','⚠'],error:['var(--gdi-error-light)','var(--gdi-error)',
          '✕'],info:['var(--gdi-primary-light)','var(--gdi-primary)','ℹ']};const colors=palette[item.level]||palette.info;const row=GDI.createElement('div',{styles:{padding:'7px 8px',borderRadius:'7px',
          background:colors[0],color:colors[1],fontSize:'8px',lineHeight:'1.4'}});row.append(GDI.createElement('strong',{text:`${colors[2]} ${item.title}`}),document.createTextNode(` — ${item.message}`));diagnosticsList.appendChild(row);
        });
      }
      function scheduleUpdate(){
        clearTimeout(previewTimer);
        previewTimer=setTimeout(updateAll,PREVIEW_DEBOUNCE);
      }
      function updateAll(){
        const values=getValues();
        titleCount.textContent=`${values.title.length} characters`;
        titleCount.style.color=values.title.length>100?'var(--gdi-warning)':values.title?'var(--gdi-success)':'var(--gdi-text-muted)';
        descCount.textContent=`${values.description.length} characters`;
        descCount.style.color=values.description.length>220?'var(--gdi-warning)':values.description?'var(--gdi-success)':'var(--gdi-text-muted)';
        renderDiagnostics(values);
        renderPreview(values);
      }
      function renderPreviewTabs(){
        Object.entries(tabButtons).forEach(([id,button])=>{
          const active=id===activePreview;button.style.background=active?'var(--gdi-primary-light)':'var(--gdi-surface-secondary)';button.style.color=active?'var(--gdi-primary)':'var(--gdi-text-secondary)';button.style.borderColor=active?'var(--gdi-primary)':'var(--gdi-border)';
        });
        renderPreview(getValues());
      }
      function renderPreview(values){
        previewStage.innerHTML='';
        if(activePreview==='facebook'){
          previewStage.appendChild(renderFacebookCard(values));
        }else if(activePreview==='linkedin'){
          previewStage.appendChild(renderLinkedInCard(values));
        }else if(activePreview==='x'){
          previewStage.appendChild(renderXCard(values));
        }else if(activePreview==='slack'){
          previewStage.appendChild(renderSlackCard(values));
        }else{
          previewStage.appendChild(renderMetaOutput(values));
        }
      }
      function createPreviewImage(src,alt,aspect='1.91 / 1',radius='0'){
        const stage=GDI.createElement('div',{styles:{position:'relative',width:'100%',aspectRatio:aspect,overflow:'hidden',borderRadius:radius,background:'#E2E8F0',display:'flex',alignItems:'center',
        justifyContent:'center'}});
        if(!src){
          stage.appendChild(GDI.createElement('div',{styles:{color:'#64748B',font:'700 12px system-ui,sans-serif'},text:'No share image'}));
          return stage;
        }
        const image=document.createElement('img');
        image.src=src;
        image.alt=alt||'';
        image.style.cssText=['display:block','width:100%','height:100%','object-fit:cover'].join(';');
        image.addEventListener('error',()=>{
          image.remove();stage.appendChild(GDI.createElement('div',{styles:{padding:'15px',textAlign:'center',color:'#B45309',font:'700 11px system-ui,sans-serif'},text:'Image preview failed to load'}));
        });
        stage.appendChild(image);
        return stage;
      }
      function renderFacebookCard(values){
        const wrap=GDI.createElement('div',{styles:{width:'min(520px,100%)',margin:'auto'}});
        wrap.appendChild(createPreviewLabel('Approximate Open Graph share card'));
        const card=GDI.createElement('div',{styles:{overflow:'hidden',border:'1px solid #D1D5DB',borderRadius:'8px',background:'#FFFFFF',boxShadow:'0 1px 3px rgba(0,0,0,.10)'}});
        card.appendChild(createPreviewImage(values.image,values.imageAlt,'1.91 / 1'));
        const text=GDI.createElement('div',{styles:{padding:'11px 13px',background:'#F2F3F5'}});
        text.append(GDI.createElement('div',{styles:{marginBottom:'3px',color:'#606770',font:'500 11px system-ui,sans-serif',textTransform:'uppercase'},text:displayHost(values.url)}),GDI.createElement('div',
        {styles:{marginBottom:'4px',color:'#1D2129',font:'700 16px/1.25 system-ui,sans-serif',display:'-webkit-box',WebkitBoxOrient:'vertical',WebkitLineClamp:'2',overflow:'hidden'},text:values.title||'Page title'}),
        GDI.createElement('div',{styles:{color:'#606770',font:'400 13px/1.35 system-ui,sans-serif',display:'-webkit-box',WebkitBoxOrient:'vertical',WebkitLineClamp:'2',overflow:'hidden'},text:values.description||'Page description'}));
        card.appendChild(text);
        wrap.appendChild(card);
        return wrap;
      }
      function renderLinkedInCard(values){
        const wrap=GDI.createElement('div',{styles:{width:'min(520px,100%)',margin:'auto'}});
        wrap.appendChild(createPreviewLabel('Approximate LinkedIn-style link preview'));
        const card=GDI.createElement('div',{styles:{overflow:'hidden',border:'1px solid #D6D9DC',borderRadius:'8px',background:'#FFFFFF'}});
        card.appendChild(createPreviewImage(values.image,values.imageAlt,'1.91 / 1'));
        const text=GDI.createElement('div',{styles:{padding:'12px 14px'}});
        text.append(GDI.createElement('div',{styles:{color:'#000000',font:'700 15px/1.3 system-ui,sans-serif',display:'-webkit-box',WebkitBoxOrient:'vertical',WebkitLineClamp:'2',overflow:'hidden'},
        text:values.title||'Page title'}),GDI.createElement('div',{styles:{marginTop:'5px',color:'#666666',font:'400 12px system-ui,sans-serif'},text:displayHost(values.url)}));
        card.appendChild(text);
        wrap.appendChild(card);
        return wrap;
      }
      function renderXCard(values){
        const x=values.twitter;
        const wrap=GDI.createElement('div',{styles:{width:'min(520px,100%)',margin:'auto'}});
        wrap.appendChild(createPreviewLabel(`Approximate X ${x.card} card`));
        const card=GDI.createElement('div',{styles:{overflow:'hidden',border:'1px solid #CFD9DE',borderRadius:'14px',background:'#FFFFFF'}});
        if(x.card==='summary'){
          const row=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'126px minmax(0,1fr)',minHeight:'126px'}});
          row.appendChild(createPreviewImage(x.effectiveImage,x.effectiveImageAlt,'1 / 1'));
          row.appendChild(createXTextBlock(values,x));
          card.appendChild(row);
        }else{
          card.appendChild(createPreviewImage(x.effectiveImage,x.effectiveImageAlt,'1.91 / 1'));
          card.appendChild(createXTextBlock(values,x));
        }
        wrap.appendChild(card);
        return wrap;
      }
      function createXTextBlock(values,x){
        const text=GDI.createElement('div',{styles:{padding:'10px 12px',minWidth:'0'}});
        text.append(GDI.createElement('div',{styles:{color:'#0F1419',font:'600 14px/1.3 system-ui,sans-serif',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'},text:x.effectiveTitle||'Page title'}),
        GDI.createElement('div',{styles:{marginTop:'2px',color:'#536471',font:'400 13px/1.35 system-ui,sans-serif',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'},text:x.effectiveDescription||'Page description'}),
        GDI.createElement('div',{styles:{marginTop:'4px',color:'#536471',font:'400 12px system-ui,sans-serif'},text:displayHost(values.url)}));
        return text;
      }
      function renderSlackCard(values){
        const wrap=GDI.createElement('div',{styles:{width:'min(570px,100%)',margin:'auto'}});
        wrap.appendChild(createPreviewLabel('Approximate messaging-app unfurl'));
        const card=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'4px minmax(0,1fr)',gap:'10px',padding:'10px 0',background:'#FFFFFF'}});
        card.appendChild(GDI.createElement('div',{styles:{borderRadius:'99px',background:'#1264A3'}}));
        const body=GDI.createElement('div',{styles:{minWidth:'0'}});
        body.append(GDI.createElement('div',{styles:{marginBottom:'4px',color:'#1264A3',font:'700 13px system-ui,sans-serif'},text:values.siteName||PAGE_DOMAIN}),GDI.createElement('div',{styles:{color:'#1D1C1D',
        font:'700 14px/1.3 system-ui,sans-serif'},text:values.title||'Page title'}),GDI.createElement('div',{styles:{marginTop:'4px',color:'#1D1C1D',font:'400 13px/1.4 system-ui,sans-serif',
        display:'-webkit-box',WebkitBoxOrient:'vertical',WebkitLineClamp:'3',overflow:'hidden'},text:values.description||'Page description'}));
        if(values.image){
          const imageWrap=createPreviewImage(values.image,values.imageAlt,'1.91 / 1','6px');
          imageWrap.style.marginTop='8px';
          body.appendChild(imageWrap);
        }
        card.appendChild(body);
        wrap.appendChild(card);
        return wrap;
      }
      function createPreviewLabel(text){
        return GDI.createElement('div',{styles:{marginBottom:'8px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'8px',fontWeight:'800'},text});
      }
      function displayHost(value){
        try{
          return new URL(value).hostname.replace(/^www\./i,'').toUpperCase();
        }catch(error){
          return PAGE_DOMAIN.toUpperCase();
        }
      }
      function generateMetaTags(values){
        const lines=[];
        if(includeCanonical.input.checked&&values.url){
          lines.push(`<link rel="canonical" href="${escapeAttr(values.url)}">`,'');
        }
        lines.push(`<meta property="og:type" content="${escapeAttr(values.type||'website')}">`);
        if(values.url){
          lines.push(`<meta property="og:url" content="${escapeAttr(values.url)}">`);
        }
        if(values.title){
          lines.push(`<meta property="og:title" content="${escapeAttr(values.title)}">`);
        }
        if(values.description){
          lines.push(`<meta property="og:description" content="${escapeAttr(values.description)}">`);
        }
        if(values.siteName){
          lines.push(`<meta property="og:site_name" content="${escapeAttr(values.siteName)}">`);
        }
        if(values.locale){
          lines.push(`<meta property="og:locale" content="${escapeAttr(values.locale)}">`);
        }
        if(values.image){
          lines.push(`<meta property="og:image" content="${escapeAttr(values.image)}">`);
          if(includeOgStructured.input.checked){
            if(values.imageType){
              lines.push(`<meta property="og:image:type" content="${escapeAttr(values.imageType)}">`);
            }
            if(values.imageWidth){
              lines.push(`<meta property="og:image:width" content="${values.imageWidth}">`);
            }
            if(values.imageHeight){
              lines.push(`<meta property="og:image:height" content="${values.imageHeight}">`);
            }
            if(values.imageAlt){
              lines.push(`<meta property="og:image:alt" content="${escapeAttr(values.imageAlt)}">`);
            }
          }
        }
        lines.push('',`<meta name="twitter:card" content="${escapeAttr(values.twitter.card||'summary_large_image')}">`);
        if(values.twitter.site){
          lines.push(`<meta name="twitter:site" content="${escapeAttr(values.twitter.site)}">`);
        }
        if(values.twitter.creator){
          lines.push(`<meta name="twitter:creator" content="${escapeAttr(values.twitter.creator)}">`);
        }
        if(values.twitter.title||includeTwitterFallbacks.input.checked){
          if(values.twitter.effectiveTitle){
            lines.push(`<meta name="twitter:title" content="${escapeAttr(values.twitter.effectiveTitle)}">`);
          }
        }
        if(values.twitter.description||includeTwitterFallbacks.input.checked){
          if(values.twitter.effectiveDescription){
            lines.push(`<meta name="twitter:description" content="${escapeAttr(values.twitter.effectiveDescription)}">`);
          }
        }
        if(values.twitter.image||includeTwitterFallbacks.input.checked){
          if(values.twitter.effectiveImage){
            lines.push(`<meta name="twitter:image" content="${escapeAttr(values.twitter.effectiveImage)}">`);
          }
        }
        if(values.twitter.imageAlt||(includeTwitterFallbacks.input.checked&&values.twitter.effectiveImageAlt)){
          lines.push(`<meta name="twitter:image:alt" content="${escapeAttr(values.twitter.effectiveImageAlt)}">`);
        }
        return lines.join('\n').replace(/\n{3,}/g,'\n\n').trim();
      }
      function renderMetaOutput(values){
        const wrap=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',width:'100%',gap:'8px'}});
        wrap.appendChild(createPreviewLabel('Generated HTML metadata'));
        const code=document.createElement('pre');
        code.textContent=generateMetaTags(values);
        code.style.cssText=['margin:0','padding:12px','overflow:auto','border:1px solid var(--gdi-border)','border-radius:8px','background:#0F172A','color:#E2E8F0','font:10px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace',
        'white-space:pre-wrap','word-break:break-word'].join(';');
        wrap.appendChild(code);
        return wrap;
      }
      function buildAudit(values){
        return{page:{inspectedUrl:PAGE_URL,canonical:extracted.original.canonical||'',documentTitle:document.title||''},edited:values,imageProbe:lastImageProbe,currentPageMetadata:{ogTitle:extracted.original.ogTitle,
        ogDescription:extracted.original.ogDescription,ogUrl:extracted.original.ogUrl,ogType:extracted.original.ogType,ogImage:extracted.original.ogImage,twitterCard:extracted.original.twitterCard,
        duplicates:extracted.duplicates},diagnostics:buildDiagnostics(values),generatedMeta:generateMetaTags(values),generatedAt:new Date().toISOString(),note:'Social-card previews are approximate. Platform crawlers may cache, crop, truncate, select alternate metadata, or suppress previews.'};
      }
      async function copyGeneratedTags(){
        const text=generateMetaTags(getValues());
        if(!text){
          toast('There is no metadata to copy.','warning');
          return;
        }
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(text);
          }else{
            await navigator.clipboard.writeText(text);
          }
          toast('Generated social metadata copied.','success');
        }catch(error){
          toast('Could not copy the metadata.','error');
        }
      }
      async function copyAudit(){
        const audit=buildAudit(getValues());
        const text=audit.diagnostics.map(item=>`[${item.level.toUpperCase()}] ${item.title}: ${item.message}`).join('\n');
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(text);
          }else{
            await navigator.clipboard.writeText(text);
          }
          toast('Social metadata audit copied.','success');
        }catch(error){
          toast('Could not copy the audit.','error');
        }
      }
      function downloadHtmlSnippet(){
        const text=generateMetaTags(getValues());
        if(!text){
          toast('There is no metadata to export.','warning');
          return;
        }
        downloadBlob(new Blob([text],{type:'text/html;charset=utf-8'}),`${safeFilename(PAGE_DOMAIN)}-social-meta.html`);
        toast('HTML metadata snippet exported.','success');
      }
      function downloadJsonReport(){
        const audit=buildAudit(getValues());
        downloadBlob(new Blob([JSON.stringify(audit,null,2)],{type:'application/json;charset=utf-8'}),`${safeFilename(PAGE_DOMAIN)}-social-card-audit.json`);
        toast('JSON social-card audit exported.','success');
      }
      function resetFromPage(){
        const fresh=extractCurrentMetadata();
        titleField.input.value=fresh.title;
        descField.textarea.value=fresh.description;
        urlField.input.value=fresh.url;
        siteField.input.value=fresh.siteName;
        typeField.select.value=fresh.type;
        localeField.input.value=fresh.locale;
        imageField.input.value=fresh.image;
        imageAltField.input.value=fresh.imageAlt;
        imageWidthField.input.value=fresh.imageWidth?String(fresh.imageWidth):'';
        imageHeightField.input.value=fresh.imageHeight?String(fresh.imageHeight):'';
        imageTypeField.input.value=fresh.imageType;
        xCardTypeField.select.value=fresh.twitter.card;
        xTitleField.input.value=fresh.twitter.title;
        xDescField.textarea.value=fresh.twitter.description;
        xImageField.input.value=fresh.twitter.image;
        xImageAltField.input.value=fresh.twitter.imageAlt;
        xSiteField.input.value=fresh.twitter.site;
        xCreatorField.input.value=fresh.twitter.creator;
        lastImageProbe=null;
        applyDimensionsBtn.disabled=true;
        setProbeStatus('Image has not been probed yet.');
        updateAll();
        toast('Editor reset from current page metadata.','success');
      }
      [titleField.input,descField.textarea,urlField.input,siteField.input,typeField.select,localeField.input,imageField.input,imageAltField.input,imageWidthField.input,imageHeightField.input,
      imageTypeField.input,xCardTypeField.select,xTitleField.input,xDescField.textarea,xImageField.input,xImageAltField.input,xSiteField.input,xCreatorField.input,includeOgStructured.input,
      includeTwitterFallbacks.input,includeCanonical.input].forEach(control=>{
        control.addEventListener('input',scheduleUpdate);control.addEventListener('change',scheduleUpdate);
      });
      imageField.input.addEventListener('input',()=>{
        lastImageProbe=null;applyDimensionsBtn.disabled=true;setProbeStatus('Image URL changed. Probe again to verify dimensions.');
      });
      GDI.createModal('Social Card Preview & Meta Debugger Pro',content,{width:'1180px',maxWidth:'96vw'});
      renderPreviewTabs();
      updateAll();
      if(extracted.image){
        setTimeout(probeCurrentImage,100);
      }
    }
    function toolImageDownloader(){
      const MAX_DISCOVERY_NODES=12000;
      const PROBE_CONCURRENCY=6;
      const BULK_DELAY_MS=220;
      const root=GDI.ShadowRoot||document.body;
      let items=[];
      let filteredItems=[];
      let discoverySerial=0;
      let downloadSerial=0;
      let isDownloading=false;
      let isProbing=false;
      const dimensionCache=new Map();
      const clean=value=>String(value??'').replace(/\s+/g,' ').trim();
      const toast=(message,type='info')=>{
        GDI.showNotification?.(message,type);
      }
      ;
      const safeUrl=value=>{
        if(!value)return'';
        const raw=String(value).trim();
        if(!raw)return'';
        if(raw.startsWith('data:image/')||raw.startsWith('blob:')){
          return raw;
        }
        try{
          const parsed=new URL(raw,document.baseURI||location.href);
          if(!['http:','https:'].includes(parsed.protocol)){
            return'';
          }
          parsed.hash='';
          return parsed.href;
        }catch(error){
          return'';
        }
      }
      ;
      const urlKey=value=>{
        const url=safeUrl(value);
        if(!url)return'';
        if(url.startsWith('data:')||url.startsWith('blob:')){
          return url;
        }
        try{
          const parsed=new URL(url);
          parsed.hash='';
          return parsed.href;
        }catch(error){
          return url;
        }
      }
      ;
      const escapeHtml=value=>{
        if(GDI.escapeHtml){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      ;
      const formatBytes=value=>{
        const bytes=Number(value)||0;
        if(typeof GDI.formatFileSize==='function'){
          return GDI.formatFileSize(bytes);
        }
        if(bytes<1024)return`${bytes} B`;
        if(bytes<1024**2)return`${(bytes/1024).toFixed(1)} KB`;
        return`${(bytes/1024**2).toFixed(2)} MB`;
      }
      ;
      const safeOpen=value=>{
        const url=safeUrl(value);
        if(!url)return;
        window.open(url,'_blank','noopener,noreferrer');
      }
      ;
      const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      function sanitizeFilename(value){
        const cleaned=String(value||'').replace(/[?#].*$/,'').replace(/[/\\:*?"<>|\u0000-\u001F]/g,'-').replace(/\s+/g,'-').replace(/-+/g,'-').replace(/^-+|-+$/g,'').slice(0,140);
        return cleaned||'image';
      }
      function getFilename(item,index=0){
        let sourceName='';
        if(item.src&&!item.src.startsWith('data:')&&!item.src.startsWith('blob:')){
          try{
            sourceName=decodeURIComponent(new URL(item.src).pathname.split('/').filter(Boolean).pop()||'');
          }catch(error){
          }
        }
        sourceName=sourceName.replace(/[?#].*$/,'').trim();
        let extension=getExtensionFromUrl(item.src)||extensionFromMime(item.mime)||'';
        let base=sourceName?sourceName.replace(/\.[a-z0-9]{2,6}$/i,''):(item.alt?clean(item.alt).slice(0,70):`${item.type||'image'}-${index+1}`);
        base=sanitizeFilename(base);
        if(!extension){
          extension='jpg';
        }
        return`${base}.${extension}`;
      }
      function getExtensionFromUrl(value){
        if(!value||value.startsWith('data:')){
          if(value?.startsWith('data:image/')){
            const match=value.match(/^data:image\/([a-z0-9.+-]+)/i);
            return mimeSubtypeToExtension(match?.[1]||'');
          }
          return'';
        }
        try{
          const path=new URL(value).pathname;
          const match=path.match(/\.([a-z0-9]{2,6})$/i);
          return normalizeExtension(match?.[1]||'');
        }catch(error){
          return'';
        }
      }
      function normalizeExtension(value){
        const ext=String(value||'').toLowerCase();
        const map={jpeg:'jpg',jfif:'jpg',pjpeg:'jpg',svgz:'svg'};
        return map[ext]||ext;
      }
      function mimeSubtypeToExtension(value){
        const subtype=String(value||'').toLowerCase().split('+')[0];
        return normalizeExtension(subtype);
      }
      function extensionFromMime(value){
        const mime=String(value||'').toLowerCase().split(';')[0].trim();
        const map={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','image/avif':'avif','image/svg+xml':'svg','image/bmp':'bmp','image/x-icon':'ico','image/vnd.microsoft.icon':'ico'};
        return map[mime]||'';
      }
      function getArea(item){
        return(Math.max(0,Number(item.width)||0)*Math.max(0,Number(item.height)||0));
      }
      function getLargestDimension(item){
        return Math.max(Number(item.width)||0,Number(item.height)||0);
      }
      function orientationOf(item){
        const width=Number(item.width)||0;
        const height=Number(item.height)||0;
        if(!width||!height)return'unknown';
        const ratio=width/height;
        if(ratio>1.12)return'landscape';
        if(ratio<0.89)return'portrait';
        return'square';
      }
      async function discoverImages(preserveSelection=true){
        const serial=++discoverySerial;
        rescanBtn.disabled=true;
        probeBtn.disabled=true;
        rescanBtn.textContent='⏳ Scanning…';
        const previousSelection=new Set(preserveSelection?items.filter(item=>item.selected).map(item=>item.key):[]);
        const map=new Map();
        function addCandidate(candidate){
          const src=safeUrl(candidate.src);
          if(!src)return;
          if(isTrackingImage(src)||isObviouslyNonImageUrl(src)){
            return;
          }
          const key=urlKey(src);
          if(!key)return;
          const normalized={key,src,type:candidate.type||'img',sources:new Set(candidate.sources||[candidate.type||'img']),width:Number(candidate.width)||0,height:Number(candidate.height)||0,
          renderedWidth:Number(candidate.renderedWidth)||0,renderedHeight:Number(candidate.renderedHeight)||0,alt:clean(candidate.alt),title:clean(candidate.title),descriptor:clean(candidate.descriptor),
          mime:clean(candidate.mime),selected:previousSelection.has(key),probeStatus:candidate.width&&candidate.height?'known':'pending',downloadStatus:'',downloadError:'',byteSize:null};
          const existing=map.get(key);
          if(!existing){
            map.set(key,normalized);
            return;
          }
          mergeCandidate(existing,normalized);
        }
        document.querySelectorAll('img').forEach(img=>{
          const rect=img.getBoundingClientRect();const common={type:'img',width:img.naturalWidth||0,height:img.naturalHeight||0,renderedWidth:Math.round(rect.width)||0,renderedHeight:Math.round(rect.height)||0,
          alt:img.getAttribute('alt')||'',title:img.getAttribute('title')||''};const directSources=[['currentSrc',img.currentSrc],['src',img.getAttribute('src')],['data-src',img.getAttribute('data-src')],
          ['data-lazy-src',img.getAttribute('data-lazy-src')],['data-original',img.getAttribute('data-original')],['data-url',img.getAttribute('data-url')]];directSources.forEach(([sourceName,
          src])=>{
            if(!src)return;addCandidate({...common,src,sources:['img',sourceName]});
          });[['srcset',img.getAttribute('srcset')],['data-srcset',img.getAttribute('data-srcset')],['data-lazy-srcset',img.getAttribute('data-lazy-srcset')]].forEach(([sourceName,srcset])=>{
            parseSrcset(srcset).forEach(candidate=>{
              addCandidate({...common,src:candidate.url,type:'srcset',descriptor:candidate.descriptor,sources:['img',sourceName]});
            });
          });
        });
        document.querySelectorAll('picture source[srcset], picture source[data-srcset], picture source[data-lazy-srcset]').forEach(source=>{
          const picture=source.closest('picture');const fallback=picture?.querySelector('img');const rect=fallback?.getBoundingClientRect();const srcset=source.getAttribute('srcset')||source.getAttribute('data-srcset')||source.getAttribute('data-lazy-srcset')
          ;const mime=source.getAttribute('type')||'';parseSrcset(srcset).forEach(candidate=>{
            addCandidate({src:candidate.url,type:'picture',descriptor:candidate.descriptor,mime,alt:fallback?.getAttribute('alt')||'',title:fallback?.getAttribute('title')||'',width:fallback?.naturalWidth||0,
            height:fallback?.naturalHeight||0,renderedWidth:Math.round(rect?.width||0),renderedHeight:Math.round(rect?.height||0),sources:['picture','source']});
          });
        });
        const walker=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_ELEMENT);
        let scannedNodes=0;
        let node;
        while((node=walker.nextNode())&&scannedNodes<MAX_DISCOVERY_NODES){
          scannedNodes+=1;
          let style;
          try{
            style=getComputedStyle(node);
          }catch(error){
            continue;
          }
          const background=style.backgroundImage;
          if(!background||background==='none'){
            continue;
          }
          const rect=node.getBoundingClientRect();
          extractCssImageUrls(background).forEach(candidate=>{
            addCandidate({src:candidate.url,type:candidate.type,descriptor:candidate.descriptor,renderedWidth:Math.round(rect.width)||0,renderedHeight:Math.round(rect.height)||0,sources:[candidate.type]});
          });
        }
        document.querySelectorAll('video[poster]').forEach(video=>{
          const rect=video.getBoundingClientRect();addCandidate({src:video.getAttribute('poster'),type:'poster',width:video.videoWidth||0,height:video.videoHeight||0,renderedWidth:Math.round(rect.width)||0,
          renderedHeight:Math.round(rect.height)||0,alt:video.getAttribute('aria-label')||'Video poster',sources:['video-poster']});
        });
        [['meta[property="og:image"]','content','og:image'],['meta[property="og:image:url"]','content','og:image'],['meta[property="og:image:secure_url"]','content','og:image'],['meta[name="twitter:image"]',
        'content','twitter:image'],['meta[name="twitter:image:src"]','content','twitter:image'],['link[rel="image_src"]','href','image-src'],['link[rel~="icon"]','href','icon'],['link[rel="apple-touch-icon"]',
        'href','icon']].forEach(([selector,attribute,type])=>{
          document.querySelectorAll(selector).forEach(element=>{
            addCandidate({src:element.getAttribute(attribute),type,sources:[type],title:type});
          });
        });
        if(serial!==discoverySerial){
          return;
        }
        items=Array.from(map.values()).map((item,index)=>({...item,discoveryIndex:index}));
        applyFilters();
        updateStats();
        rescanBtn.disabled=false;
        probeBtn.disabled=false;
        rescanBtn.textContent='↻ Rescan';
        toast(`Found ${items.length} unique image candidate ${items.length===1?'':'s'}.`,'success');
      }
      function mergeCandidate(existing,incoming){
        incoming.sources.forEach(source=>existing.sources.add(source));
        if(getArea(incoming)>getArea(existing)){
          existing.width=incoming.width;
          existing.height=incoming.height;
        }
        existing.renderedWidth=Math.max(existing.renderedWidth,incoming.renderedWidth);
        existing.renderedHeight=Math.max(existing.renderedHeight,incoming.renderedHeight);
        if(!existing.alt&&incoming.alt){
          existing.alt=incoming.alt;
        }
        if(!existing.title&&incoming.title){
          existing.title=incoming.title;
        }
        if(!existing.mime&&incoming.mime){
          existing.mime=incoming.mime;
        }
        if(!existing.descriptor&&incoming.descriptor){
          existing.descriptor=incoming.descriptor;
        }
        if(existing.type==='img'&&incoming.type!=='img'){
        }else if(existing.type!=='img'&&incoming.type==='img'){
          existing.type='img';
        }
      }
      function parseSrcset(value){
        const raw=String(value||'').trim();
        if(!raw)return[];
        if(/^data:image\//i.test(raw)){
          return[{url:raw,descriptor:''}];
        }
        return raw.split(',').map(part=>part.trim()).filter(Boolean).map(part=>{
          const match=part.match(/^(\S+)(?:\s+(.+))?$/);return{url:match?.[1]||'',descriptor:clean(match?.[2]||'')};
        }).filter(candidate=>candidate.url);
      }
      function extractCssImageUrls(value){
        const result=[];
        const seen=new Set();
        const add=(url,type,descriptor='')=>{
          const src=safeUrl(url);
          if(!src)return;
          const key=`${src}|${type}|${descriptor}`;
          if(seen.has(key))return;
          seen.add(key);
          result.push({url:src,type,descriptor});
        }
        ;
        const urlRegex=/url\(\s*(['"]?)(.*?)\1\s*\)/gi;
        let match;
        while((match=urlRegex.exec(value))){
          add(match[2],'background');
        }
        const imageSetRegex=/(?:-webkit-)?image-set\((.*?)\)/gi;
        while((match=imageSetRegex.exec(value))){
          const inside=match[1];
          const stringCandidate=/(['"])(.*?)\1\s*(\d+(?:\.\d+)?[xw])?/gi;
          let stringMatch;
          while((stringMatch=stringCandidate.exec(inside))){
            add(stringMatch[2],'image-set',stringMatch[3]||'');
          }
        }
        return result;
      }
      function isTrackingImage(url){
        const lower=String(url||'').toLowerCase();
        return(lower.includes('google-analytics')||lower.includes('doubleclick')||lower.includes('/pixel')||lower.includes('tracking.gif')||lower.includes('facebook.com/tr')||lower.includes('bat.bing.com')||lower.includes('analytics'));
      }
      function isObviouslyNonImageUrl(url){
        const lower=String(url||'').toLowerCase();
        return(lower.startsWith('mailto:')||lower.startsWith('tel:')||lower.startsWith('javascript:'));
      }
      async function probeUnknownDimensions(){
        if(isProbing||!items.length){
          return;
        }
        isProbing=true;
        probeBtn.disabled=true;
        rescanBtn.disabled=true;
        const serial=discoverySerial;
        const queue=items.filter(item=>!item.width||!item.height);
        if(!queue.length){
          isProbing=false;
          probeBtn.disabled=false;
          rescanBtn.disabled=false;
          toast('All discovered images already have known dimensions.','info');
          return;
        }
        let completed=0;
        const worker=async()=>{
          while(queue.length&&serial===discoverySerial){
            const item=queue.shift();
            probeBtn.textContent=`📐 ${completed}/${completed+queue.length+1}`;
            const dimensions=await probeDimensions(item.src);
            if(serial!==discoverySerial){
              return;
            }
            if(dimensions.width&&dimensions.height){
              item.width=Math.max(item.width,dimensions.width);
              item.height=Math.max(item.height,dimensions.height);
              item.probeStatus='known';
            }else{
              item.probeStatus='failed';
            }
            completed+=1;
          }
        }
        ;
        await Promise.all(Array.from({length:Math.min(PROBE_CONCURRENCY,queue.length)},worker));
        isProbing=false;
        probeBtn.disabled=false;
        rescanBtn.disabled=false;
        probeBtn.textContent='📐 Probe Sizes';
        applyFilters();
        updateStats();
        toast(`Dimension probe completed for ${completed} candidate ${completed===1?'':'s'}.`,'success');
      }
      function probeDimensions(src){
        if(dimensionCache.has(src)){
          return Promise.resolve(dimensionCache.get(src));
        }
        return new Promise(resolve=>{
          const image=new Image();let settled=false;const finish=value=>{
            if(settled)return;settled=true;clearTimeout(timer);dimensionCache.set(src,value);resolve(value);
          }
          ;const timer=setTimeout(()=>{
            finish({width:0,height:0});
          },7000);image.onload=()=>{
            finish({width:image.naturalWidth||0,height:image.naturalHeight||0});
          }
          ;image.onerror=()=>{
            finish({width:0,height:0});
          }
          ;image.src=src;
        });
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'86vh',minHeight:'590px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('🖼️ Image Downloader Pro','Discover responsive images, CSS backgrounds, posters, social images, and icons from the current page.','var(--gdi-primary-gradient)'));
      const body=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',flex:'1',minHeight:'0',overflow:'hidden',padding:'0 14px 14px'}});
      content.appendChild(body);
      const statsRow=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(105px,1fr))',gap:'7px',marginBottom:'8px',flexShrink:'0'}});
      body.appendChild(statsRow);
      const toolbar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',padding:'8px',marginBottom:'8px',flexShrink:'0',border:'1px solid var(--gdi-border)',
      borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const searchInput=document.createElement('input');
      searchInput.type='search';
      searchInput.placeholder='Search filename, alt text, URL…';
      searchInput.style.cssText=['flex:1 1 230px','min-width:180px','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
      'font:600 10px system-ui,sans-serif','outline:none'].join(';');
      const minSizeSelect=makeSelect([['0','Any size'],['100','≥ 100px'],['300','≥ 300px'],['500','≥ 500px'],['1000','≥ 1000px'],['2000','≥ 2000px']]);
      const typeSelect=makeSelect([['all','All sources'],['img','<img>'],['srcset','srcset'],['picture','<picture>'],['background','CSS background'],['image-set','CSS image-set'],['poster',
      'Video poster'],['social','Social/meta'],['icon','Icons']]);
      const orientationSelect=makeSelect([['all','Any orientation'],['landscape','Landscape'],['portrait','Portrait'],['square','Square'],['unknown','Unknown size']]);
      const sortSelect=makeSelect([['discovered','Discovery order'],['largest','Largest area'],['width','Widest first'],['height','Tallest first'],['name','Filename A–Z'],['type','Source type']]);
      const rescanBtn=GDI.createButton('↻ Rescan',()=>discoverImages(true),{variant:'secondary',size:'sm',fullWidth:false});
      const probeBtn=GDI.createButton('📐 Probe Sizes',probeUnknownDimensions,{variant:'secondary',size:'sm',fullWidth:false});
      toolbar.append(searchInput,minSizeSelect,typeSelect,orientationSelect,sortSelect,rescanBtn,probeBtn);
      body.appendChild(toolbar);
      const selectionBar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',marginBottom:'8px',flexShrink:'0'}});
      const selectShownBtn=GDI.createButton('☑ Select Shown',()=>{
        filteredItems.forEach(item=>{
          item.selected=true;
        });renderGrid();updateStats();
      },{variant:'secondary',size:'sm',fullWidth:false});
      const deselectShownBtn=GDI.createButton('☐ Deselect Shown',()=>{
        filteredItems.forEach(item=>{
          item.selected=false;
        });renderGrid();updateStats();
      },{variant:'secondary',size:'sm',fullWidth:false});
      const clearSelectionBtn=GDI.createButton('✕ Clear All Selection',()=>{
        items.forEach(item=>{
          item.selected=false;
        });renderGrid();updateStats();
      },{variant:'secondary',size:'sm',fullWidth:false});
      const exportManifestBtn=GDI.createButton('📄 CSV Manifest',exportManifest,{variant:'secondary',size:'sm',fullWidth:false});
      const downloadSelectedBtn=GDI.createButton('⬇ Download Selected',downloadSelected,{variant:'primary',size:'sm',fullWidth:false});
      const stopDownloadBtn=GDI.createButton('⏹ Stop',stopDownloads,{variant:'danger',size:'sm',fullWidth:false});
      stopDownloadBtn.disabled=true;
      selectionBar.append(selectShownBtn,deselectShownBtn,clearSelectionBtn,exportManifestBtn,downloadSelectedBtn,stopDownloadBtn);
      body.appendChild(selectionBar);
      const progressWrap=GDI.createElement('div',{styles:{display:'none',marginBottom:'8px',padding:'8px 9px',flexShrink:'0',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)'}});
      const progressText=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',marginBottom:'5px',fontSize:'9px',fontWeight:'800',color:'var(--gdi-text-secondary)'}});
      const progressLabel=document.createElement('span');
      const progressCount=document.createElement('span');
      progressText.append(progressLabel,progressCount);
      const progressTrack=GDI.createElement('div',{styles:{height:'7px',overflow:'hidden',borderRadius:'999px',background:'var(--gdi-surface-tertiary)'}});
      const progressBar=GDI.createElement('div',{styles:{width:'0%',height:'100%',background:'var(--gdi-primary-gradient)',transition:'width .15s ease'}});
      progressTrack.appendChild(progressBar);
      progressWrap.append(progressText,progressTrack);
      body.appendChild(progressWrap);
      const grid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gridAutoRows:'minmax(300px,auto)',alignItems:'stretch',alignContent:'start',
      gap:'10px',flex:'1',minHeight:'0',overflowY:'auto',padding:'2px'},attrs:{id:'gdi-image-downloader-grid',className:'gdi-scrollbar'}});
      const layoutStyle=document.createElement('style');
      layoutStyle.id='gdi-image-downloader-layout-fix';
      layoutStyle.textContent=`
    #gdi-image-downloader-grid {
      display: grid !important;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)) !important;
      grid-auto-rows: minmax(300px, auto) !important;
      align-items: stretch !important;
      align-content: start !important;
      gap: 10px !important;
    }

    #gdi-image-downloader-grid .gdi-image-card {
      display: flex !important;
      flex-direction: column !important;
      min-width: 0 !important;
      min-height: 300px !important;
      height: 300px !important;
      max-height: 300px !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
    }

    #gdi-image-downloader-grid .gdi-image-preview {
      display: flex !important;
      position: relative !important;
      flex: 0 0 160px !important;
      width: 100% !important;
      height: 160px !important;
      min-height: 160px !important;
      max-height: 160px !important;
      padding: 0 !important;
      margin: 0 !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
      cursor: zoom-in !important;
    }

    #gdi-image-downloader-grid .gdi-image-preview > img {
      display: block !important;
      width: 100% !important;
      height: 100% !important;
      max-width: 100% !important;
      max-height: 100% !important;
      object-fit: contain !important;
      opacity: 1 !important;
      visibility: visible !important;
    }

    #gdi-image-downloader-grid .gdi-image-info {
      display: flex !important;
      flex: 1 1 auto !important;
      min-height: 0 !important;
      flex-direction: column !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
    }
  `;
      (GDI.ShadowRoot||document.head||document.documentElement).appendChild(layoutStyle);
      body.appendChild(grid);
      function makeSelect(options){
        const select=document.createElement('select');
        select.style.cssText=['padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface)','color:var(--gdi-text-primary)','font:600 10px system-ui,sans-serif',
        'cursor:pointer'].join(';');
        options.forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
        });
        return select;
      }
      function statCard(label,value,note=''){
        const card=GDI.createElement('div',{styles:{padding:'8px',minWidth:'0',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface-secondary)'}});
        card.append(GDI.createElement('div',{styles:{fontSize:'7px',fontWeight:'900',textTransform:'uppercase',color:'var(--gdi-text-muted)'},text:label}),GDI.createElement('div',{styles:{marginTop:'2px',
        fontSize:'17px',fontWeight:'900',color:'var(--gdi-text-primary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},text:value}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',fontSize:'7px',color:'var(--gdi-text-muted)'},text:note}));
        }
        return card;
      }
      function applyFilters(){
        const query=clean(searchInput.value).toLowerCase();
        const minSize=Number(minSizeSelect.value)||0;
        const type=typeSelect.value;
        const orientation=orientationSelect.value;
        const sort=sortSelect.value;
        filteredItems=items.filter(item=>{
          if(query){
            const haystack=[getFilename(item),item.alt,item.title,item.src,item.type,Array.from(item.sources).join(' ')].join(' ').toLowerCase();if(!haystack.includes(query)){
              return false;
            }
          }
          if(minSize&&getLargestDimension(item)<minSize){
            return false;
          }
          if(type!=='all'&&!matchesType(item,type)){
            return false;
          }
          if(orientation!=='all'&&orientationOf(item)!==orientation){
            return false;
          }
          return true;
        });
        if(sort==='largest'){
          filteredItems=filteredItems.slice().sort((a,b)=>getArea(b)-getArea(a));
        }else if(sort==='width'){
          filteredItems=filteredItems.slice().sort((a,b)=>(b.width||0)-(a.width||0));
        }else if(sort==='height'){
          filteredItems=filteredItems.slice().sort((a,b)=>(b.height||0)-(a.height||0));
        }else if(sort==='name'){
          filteredItems=filteredItems.slice().sort((a,b)=>getFilename(a).localeCompare(getFilename(b)));
        }else if(sort==='type'){
          filteredItems=filteredItems.slice().sort((a,b)=>a.type.localeCompare(b.type));
        }else{
          filteredItems=filteredItems.slice().sort((a,b)=>a.discoveryIndex-b.discoveryIndex);
        }
        renderGrid();
        updateStats();
      }
      function matchesType(item,type){
        if(type==='social'){
          return(item.type==='og:image'||item.type==='twitter:image'||item.type==='image-src');
        }
        if(type==='icon'){
          return item.type==='icon';
        }
        return(item.type===type||item.sources.has(type));
      }
      function updateStats(){
        statsRow.innerHTML='';
        const selected=items.filter(item=>item.selected);
        const known=items.filter(item=>item.width&&item.height);
        const blocked=items.filter(item=>item.downloadStatus==='blocked'||item.downloadStatus==='failed');
        statsRow.append(statCard('Found',String(items.length),`${filteredItems.length} shown`),statCard('Selected',String(selected.length)),statCard('Known Size',String(known.length)),statCard('Largest',
        known.length?dimensionsText(known.reduce((largest,item)=>getArea(item)>getArea(largest)?item:largest)):'—'),statCard('Download Issues',String(blocked.length)));
      }
      function dimensionsText(item){
        if(!item.width||!item.height){
          return'Unknown';
        }
        return`${item.width}×${item.height}`;
      }
      function renderGrid(){
        grid.innerHTML='';
        if(!filteredItems.length){
          grid.appendChild(GDI.createElement('div',{styles:{gridColumn:'1 / -1',padding:'42px 20px',textAlign:'center',color:'var(--gdi-text-muted)',fontSize:'11px'},html:`
            <div style="font-size:38px;margin-bottom:7px;">🖼️</div>
            <div style="font-weight:900;color:var(--gdi-text-primary);font-size:13px;">No matching images</div>
            <div style="margin-top:4px;">Try changing the filters or rescanning after scrolling the page.</div>
          `})
          );
          return;
        }
        filteredItems.forEach(item=>{
          grid.appendChild(createImageCard(item));
        });
      }
      function createImageCard(item){
        const card=GDI.createElement('article',{attrs:{className:'gdi-image-card'},styles:{position:'relative',display:'flex',flexDirection:'column',minWidth:'0',minHeight:'300px',height:'300px',
        maxHeight:'300px',overflow:'hidden',boxSizing:'border-box',border:`1px solid ${item.selected?'var(--gdi-primary)':'var(--gdi-border)'}`,borderRadius:'10px',background:'var(--gdi-surface)',
        boxShadow:item.selected?'0 0 0 2px var(--gdi-primary-light)':'0 2px 7px rgba(0,0,0,.03)'}});
        const checkbox=document.createElement('input');
        checkbox.type='checkbox';
        checkbox.checked=Boolean(item.selected);
        checkbox.title='Select image';
        checkbox.style.cssText=['position:absolute','top:7px','left:7px','z-index:3','width:18px','height:18px','accent-color:var(--gdi-primary)','cursor:pointer'].join(';');
        checkbox.addEventListener('change',()=>{
          item.selected=checkbox.checked;updateStats();card.style.borderColor=item.selected?'var(--gdi-primary)':'var(--gdi-border)';card.style.boxShadow=item.selected?'0 0 0 2px var(--gdi-primary-light)':'0 2px 7px rgba(0,0,0,.03)';
        });
        card.appendChild(checkbox);
        const preview=document.createElement('div');
        preview.className='gdi-image-preview';
        preview.title='Open preview';
        preview.tabIndex=0;
        preview.setAttribute('role','button');
        preview.setAttribute('aria-label',`Preview ${getFilename(item,item.discoveryIndex)}`);
        preview.style.cssText=['position:relative!important','display:flex!important','flex:0 0 160px!important','height:160px!important','min-height:160px!important','max-height:160px!important',
        'width:100%!important','padding:0!important','margin:0!important','border:0!important','border-bottom:1px solid var(--gdi-border)!important','background:var(--gdi-surface-tertiary)!important',
        'align-items:center!important','justify-content:center!important','overflow:hidden!important','box-sizing:border-box!important','cursor:zoom-in!important'].join(';');
        const image=document.createElement('img');
        image.src=item.src;
        image.alt=item.alt||'';
        image.loading='lazy';
        image.style.cssText=['display:block!important','width:100%!important','height:100%!important','max-width:100%!important','max-height:100%!important','object-fit:contain!important','opacity:1!important',
        'visibility:visible!important'].join(';');
        image.addEventListener('error',()=>{
          image.remove();const fallback=document.createElement('div');fallback.textContent='🖼️ Preview unavailable';fallback.style.cssText='font:700 10px system-ui,sans-serif;color:var(--gdi-text-muted);';preview.appendChild(fallback);
        });
        preview.appendChild(image);
        const typeBadge=document.createElement('span');
        typeBadge.textContent=typeLabel(item);
        typeBadge.style.cssText=['position:absolute','right:7px','top:7px','padding:3px 6px','border-radius:999px','background:rgba(15,23,42,.78)','color:white','font:800 8px system-ui,sans-serif',
        'text-transform:uppercase'].join(';');
        preview.appendChild(typeBadge);
        preview.addEventListener('click',()=>openLightbox(item));
        preview.addEventListener('keydown',event=>{
          if(event.key==='Enter'||event.key===' '){
            event.preventDefault();openLightbox(item);
          }
        });
        card.appendChild(preview);
        const info=GDI.createElement('div',{attrs:{className:'gdi-image-info'},styles:{display:'flex',flexDirection:'column',gap:'5px',padding:'9px',flex:'1 1 auto',minHeight:'0',overflow:'hidden',
        boxSizing:'border-box'}});
        const filename=getFilename(item,item.discoveryIndex);
        info.appendChild(GDI.createElement('div',{attrs:{title:filename},styles:{fontSize:'10px',fontWeight:'900',color:'var(--gdi-text-primary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},
        text:filename}));
        const meta=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'6px',alignItems:'center',fontSize:'8px',color:'var(--gdi-text-muted)'}});
        meta.append(document.createTextNode(dimensionsText(item)),document.createTextNode(item.byteSize!==null?formatBytes(item.byteSize):(item.renderedWidth&&item.renderedHeight?`shown ${item.renderedWidth}×${item.renderedHeight}`:'')));
        info.appendChild(meta);
        if(item.alt){
          info.appendChild(GDI.createElement('div',{attrs:{title:item.alt},styles:{minHeight:'24px',fontSize:'8px',lineHeight:'1.35',color:'var(--gdi-text-secondary)',display:'-webkit-box',WebkitBoxOrient:'vertical',
          WebkitLineClamp:'2',overflow:'hidden'},text:item.alt}));
        }
        const status=GDI.createElement('div',{styles:{minHeight:'14px',fontSize:'8px',fontWeight:'800',color:item.downloadStatus==='downloaded'?'var(--gdi-success)':item.downloadStatus==='blocked'?'var(--gdi-warning)':item.downloadStatus==='failed'?'var(--gdi-error)':'var(--gdi-text-muted)'},
        text:downloadStatusText(item)});
        info.appendChild(status);
        const actions=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'5px',marginTop:'auto'}});
        const saveBtn=GDI.createButton('⬇ Save',async()=>{
          saveBtn.disabled=true;const result=await downloadImage(item);saveBtn.disabled=false;status.textContent=downloadStatusText(item);status.style.color=result.status==='downloaded'?'var(--gdi-success)':result.status==='blocked'?'var(--gdi-warning)':'var(--gdi-error)';updateStats()
          ;
        },{variant:'primary',size:'sm',fullWidth:true});
        const openBtn=GDI.createButton('↗ Source',()=>safeOpen(item.src),{variant:'secondary',size:'sm',fullWidth:true});
        actions.append(saveBtn,openBtn);
        info.appendChild(actions);
        card.appendChild(info);
        return card;
      }
      function typeLabel(item){
        const map={img:'img',srcset:'srcset',picture:'picture',background:'css bg','image-set':'image-set',poster:'poster','og:image':'og image','twitter:image':'twitter','image-src':'image src',
        icon:'icon'};
        return(map[item.type]||item.type||'image');
      }
      function downloadStatusText(item){
        if(item.downloadStatus==='downloaded'){
          return'✅ Downloaded';
        }
        if(item.downloadStatus==='blocked'){
          return'⚠ Direct download blocked by host/CORS';
        }
        if(item.downloadStatus==='failed'){
          return`❌ ${item.downloadError||'Download failed'}`;
        }
        return'';
      }
      async function downloadImage(item){
        item.downloadStatus='downloading';
        item.downloadError='';
        try{
          if(item.src.startsWith('data:')){
            const response=await fetch(item.src);
            const blob=await response.blob();
            item.mime=item.mime||blob.type;
            item.byteSize=blob.size;
            triggerDownload(blob,getFilename(item,item.discoveryIndex));
            item.downloadStatus='downloaded';
            return{status:'downloaded'};
          }
          if(item.src.startsWith('blob:')){
            const response=await fetch(item.src);
            if(!response.ok){
              throw new Error(`Blob request returned ${response.status}`);
            }
            const blob=await response.blob();
            item.mime=item.mime||blob.type;
            item.byteSize=blob.size;
            triggerDownload(blob,getFilename(item,item.discoveryIndex));
            item.downloadStatus='downloaded';
            return{status:'downloaded'};
          }
          const response=await fetch(item.src,{mode:'cors',credentials:'omit',cache:'default'});
          if(!response.ok){
            throw new Error(`HTTP ${response.status}`);
          }
          const blob=await response.blob();
          if(!blob.size){
            throw new Error('Downloaded file was empty');
          }
          if(blob.type&&!blob.type.startsWith('image/')){
            throw new Error(`Host returned ${blob.type||'non-image content'}`);
          }
          item.mime=blob.type||item.mime;
          item.byteSize=blob.size;
          triggerDownload(blob,getFilename(item,item.discoveryIndex));
          item.downloadStatus='downloaded';
          return{status:'downloaded'};
        }catch(error){
          console.warn('Direct image download blocked/failed:',item.src,error);
          item.downloadStatus='blocked';
          item.downloadError=error?.message||'Cross-origin download blocked';
          return{status:'blocked',error:item.downloadError};
        }
      }
      function triggerDownload(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.style.display='none';
        document.body.appendChild(anchor);
        anchor.click();
        setTimeout(()=>{
          anchor.remove();URL.revokeObjectURL(url);
        },1200);
      }
      async function downloadSelected(){
        if(isDownloading)return;
        const selected=items.filter(item=>item.selected);
        if(!selected.length){
          toast('Select at least one image first.','warning');
          return;
        }
        isDownloading=true;
        const serial=++downloadSerial;
        downloadSelectedBtn.disabled=true;
        stopDownloadBtn.disabled=false;
        rescanBtn.disabled=true;
        progressWrap.style.display='block';
        let downloaded=0;
        let blocked=0;
        for(let index=0;index<selected.length;index+=1){
          if(serial!==downloadSerial){
            break;
          }
          const item=selected[index];
          progressLabel.textContent=getFilename(item,item.discoveryIndex);
          progressCount.textContent=`${index+1}/${selected.length}`;
          progressBar.style.width=`${(index/selected.length)*100}%`;
          const result=await downloadImage(item);
          if(result.status==='downloaded'){
            downloaded+=1;
          }else{
            blocked+=1;
          }
          updateStats();
          if(index<selected.length-1){
            await sleep(BULK_DELAY_MS);
          }
        }
        const stopped=serial!==downloadSerial;
        progressBar.style.width=stopped?progressBar.style.width:'100%';
        progressLabel.textContent=stopped?'Stopped':'Finished';
        progressCount.textContent=`${downloaded} downloaded · ${blocked} blocked/failed`;
        isDownloading=false;
        downloadSelectedBtn.disabled=false;
        stopDownloadBtn.disabled=true;
        rescanBtn.disabled=false;
        renderGrid();
        if(stopped){
          toast('Bulk download stopped.','info');
        }else if(blocked){
          toast(`${downloaded} downloaded. ${blocked} could not be fetched directly; use Source on those cards.`,'warning');
        }else{
          toast(`${downloaded} image ${downloaded===1?'':'s'} downloaded.`,'success');
        }
      }
      function stopDownloads(){
        if(!isDownloading)return;
        downloadSerial+=1;
        isDownloading=false;
        stopDownloadBtn.disabled=true;
        downloadSelectedBtn.disabled=false;
        rescanBtn.disabled=false;
      }
      function exportManifest(){
        const rows=filteredItems.length?filteredItems:items;
        if(!rows.length){
          toast('There are no image candidates to export.','warning');
          return;
        }
        const headers=['Index','Filename','Type','Sources','Width','Height','Rendered Width','Rendered Height','Orientation','Alt','Title','Descriptor','MIME','Bytes','Selected','Download Status',
        'URL'];
        const data=rows.map((item,index)=>[index+1,getFilename(item,item.discoveryIndex),item.type,Array.from(item.sources).join(' | '),item.width||'',item.height||'',item.renderedWidth||'',
        item.renderedHeight||'',orientationOf(item),item.alt,item.title,item.descriptor,item.mime,item.byteSize??'',item.selected?'Yes':'No',item.downloadStatus,item.src]);
        const csv=[headers,...data].map(row=>row.map(value=>`"${String(value??'').replace(/"/g,'""')}"`).join(',')).join('\n');
        const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=`images-${sanitizeFilename(location.hostname)}-${new Date().toISOString().slice(0,10)}.csv`;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
        toast(`Exported ${rows.length} image row ${rows.length===1?'':'s'}.`,'success');
      }
      function openLightbox(item){
        const overlay=GDI.createElement('div',{styles:{position:'fixed',inset:'0',zIndex:'2147483647',display:'flex',alignItems:'center',justifyContent:'center',padding:'18px',background:'rgba(2,6,23,.94)',
        backdropFilter:'blur(9px)'}});
        overlay.classList.add('gdi-pointer-auto');
        const panel=GDI.createElement('div',{styles:{position:'relative',display:'flex',flexDirection:'column',width:'min(1100px,94vw)',maxHeight:'92vh',gap:'8px'}});
        const closeBtn=document.createElement('button');
        closeBtn.type='button';
        closeBtn.textContent='✕';
        closeBtn.title='Close preview';
        closeBtn.style.cssText=['position:absolute','right:0','top:-38px','width:32px','height:32px','border:1px solid rgba(255,255,255,.25)','border-radius:50%','background:rgba(15,23,42,.9)',
        'color:#fff','cursor:pointer','z-index:2'].join(';');
        const stage=GDI.createElement('div',{styles:{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'250px',maxHeight:'77vh',overflow:'hidden',borderRadius:'11px',background:'#020617'}});
        const image=document.createElement('img');
        image.src=item.src;
        image.alt=item.alt||'';
        image.style.cssText='display:block;max-width:100%;max-height:77vh;object-fit:contain;';
        stage.appendChild(image);
        const info=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',color:'#CBD5E1',fontSize:'10px'}});
        const caption=GDI.createElement('div',{styles:{minWidth:'0',flex:'1',overflow:'hidden',textOverflow:'ellipsis'},text:`${getFilename(item,item.discoveryIndex)} · ${dimensionsText(item)} · ${typeLabel(item)}`});
        const buttons=GDI.createElement('div',{styles:{display:'flex',gap:'5px',flexWrap:'wrap'}});
        buttons.append(GDI.createButton('⬇ Save',async()=>{
          const result=await downloadImage(item);updateStats();toast(result.status==='downloaded'?'Image downloaded.':'Direct download was blocked. Use Open Source.',result.status==='downloaded'?'success':'warning');
        },{variant:'primary',size:'sm',fullWidth:false}),GDI.createButton('↗ Open Source',()=>safeOpen(item.src),{variant:'secondary',size:'sm',fullWidth:false}),GDI.createButton('📋 Copy URL',
        async()=>{
          try{
            if(GDI.copyToClipboard){
              await GDI.copyToClipboard(item.src);
            }else{
              await navigator.clipboard.writeText(item.src);
            }
            toast('Image URL copied.','success');
          }catch(error){
            toast('Could not copy the URL.','error');
          }
        },{variant:'secondary',size:'sm',fullWidth:false}));
        info.append(caption,buttons);
        panel.append(closeBtn,stage,info);
        overlay.appendChild(panel);
        root.appendChild(overlay);
        const onKey=event=>{
          if(event.key==='Escape'){
            close();
          }
        }
        ;
        const close=()=>{
          document.removeEventListener('keydown',onKey);
          overlay.remove();
        }
        ;
        closeBtn.addEventListener('click',close);
        overlay.addEventListener('click',event=>{
          if(event.target===overlay){
            close();
          }
        });
        document.addEventListener('keydown',onKey);
      }
      searchInput.addEventListener('input',applyFilters);
      [minSizeSelect,typeSelect,orientationSelect,sortSelect].forEach(select=>{
        select.addEventListener('change',applyFilters);
      });
      GDI.createModal('Image Downloader Pro',content,{width:'1120px',maxWidth:'96vw'});
      discoverImages(false);
    }
    async function toolClearSiteData(){
      const origin=location.origin;
      const hostname=location.hostname||'(unknown host)';
      const isSecure=location.protocol==='https:';
      const DELETE_DB_TIMEOUT=3500;
      const MAX_LOG_LINES=160;
      let running=false;
      let snapshot=null;
      let lastReport=null;
      const clean=value=>String(value??'').replace(/\s+/g,' ').trim();
      const toast=(message,type='info')=>{
        GDI.showNotification?.(message,type);
      }
      ;
      const formatBytes=bytes=>{
        const value=Number(bytes)||0;
        if(typeof GDI.formatFileSize==='function'){
          return GDI.formatFileSize(value);
        }
        if(value<1024)return`${value} B`;
        if(value<1024**2)return`${(value/1024).toFixed(1)} KB`;
        if(value<1024**3)return`${(value/1024**2).toFixed(1)} MB`;
        return`${(value/1024**3).toFixed(2)} GB`;
      }
      ;
      const statusValue=(value,fallback='Unknown')=>value===null||value===undefined?fallback:String(value);
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      }
      function makeCheckbox(label,checked=false){
        const wrap=GDI.createElement('label',{styles:{display:'flex',alignItems:'flex-start',gap:'8px',padding:'9px 10px',border:'1px solid var(--gdi-border)',borderRadius:'9px',background:'var(--gdi-surface-secondary)',
        color:'var(--gdi-text-secondary)',fontSize:'10px',cursor:'pointer',userSelect:'none'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=Boolean(checked);
        input.style.cssText='margin-top:2px;accent-color:var(--gdi-primary);cursor:pointer;';
        const text=document.createElement('span');
        text.textContent=label;
        text.style.lineHeight='1.4';
        wrap.append(input,text);
        return{wrap,input,text};
      }
      function safeLength(storageObject){
        try{
          return storageObject?.length??null;
        }catch(error){
          return null;
        }
      }
      function getVisibleCookieNames(){
        try{
          const raw=document.cookie||'';
          if(!raw.trim())return[];
          return raw.split(';').map(part=>part.trim()).filter(Boolean).map(part=>{
            const index=part.indexOf('=');return index>=0?part.slice(0,index).trim():part.trim();
          }).filter(Boolean);
        }catch(error){
          return[];
        }
      }
      function countVisibleCookies(){
        return getVisibleCookieNames().length;
      }
      async function getIndexedDbNames(){
        if(!('indexedDB'in window)){
          return{supported:false,enumerable:false,names:[],error:'IndexedDB is unavailable'};
        }
        if(typeof indexedDB.databases!=='function'){
          return{supported:true,enumerable:false,names:[],error:'This browser does not expose IndexedDB database enumeration to the page'};
        }
        try{
          const databases=await indexedDB.databases();
          return{supported:true,enumerable:true,names:Array.from(new Set((databases||[]).map(info=>clean(info?.name)).filter(Boolean))),error:''};
        }catch(error){
          return{supported:true,enumerable:false,names:[],error:error.message||'Could not enumerate IndexedDB databases'};
        }
      }
      async function getCacheNames(){
        if(!('caches'in window)){
          return{supported:false,names:[],error:'Cache Storage unavailable'};
        }
        try{
          return{supported:true,names:await caches.keys(),error:''};
        }catch(error){
          return{supported:true,names:[],error:error.message||'Could not enumerate Cache Storage'};
        }
      }
      async function getServiceWorkerRegistrations(){
        if(!('serviceWorker'in navigator)){
          return{supported:false,registrations:[],error:'Service workers unavailable'};
        }
        try{
          return{supported:true,registrations:await navigator.serviceWorker.getRegistrations(),error:''};
        }catch(error){
          return{supported:true,registrations:[],error:error.message||'Could not enumerate service workers'};
        }
      }
      async function inspectOpfs(){
        if(!navigator.storage||typeof navigator.storage.getDirectory!=='function'){
          return{supported:false,topLevelEntries:null,error:'Origin Private File System unavailable'};
        }
        try{
          const root=await navigator.storage.getDirectory();
          let count=0;
          if(root&&typeof root.values==='function'){
            for await(const _entry of root.values()){
              count+=1;
            }
          }else if(root&&typeof root.entries==='function'){
            for await(const _entry of root.entries()){
              count+=1;
            }
          }else{
            return{supported:true,topLevelEntries:null,error:'OPFS directory enumeration is unavailable'};
          }
          return{supported:true,topLevelEntries:count,error:''};
        }catch(error){
          return{supported:true,topLevelEntries:null,error:error.message||'Could not inspect OPFS'};
        }
      }
      async function inspectStorageEstimate(){
        const result={usage:null,quota:null,persisted:null,error:''};
        if(navigator.storage&&typeof navigator.storage.estimate==='function'){
          try{
            const estimate=await navigator.storage.estimate();
            result.usage=Number.isFinite(Number(estimate?.usage))?Number(estimate.usage):null;
            result.quota=Number.isFinite(Number(estimate?.quota))?Number(estimate.quota):null;
          }catch(error){
            result.error=error.message||'Could not estimate storage';
          }
        }
        if(navigator.storage&&typeof navigator.storage.persisted==='function'){
          try{
            result.persisted=await navigator.storage.persisted();
          }catch(error){
          }
        }
        return result;
      }
      async function inspectSiteData(){
        const[indexedDb,cacheStorage,serviceWorkers,opfs,storage]=await Promise.all([getIndexedDbNames(),getCacheNames(),getServiceWorkerRegistrations(),inspectOpfs(),inspectStorageEstimate()]);
        return{inspectedAt:new Date().toISOString(),origin,hostname,visibleCookies:countVisibleCookies(),localStorageItems:safeLength(window.localStorage),sessionStorageItems:safeLength(window.sessionStorage),
        indexedDb,cacheStorage,serviceWorkers,opfs,storage};
      }
      snapshot=await inspectSiteData();
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'84vh',minHeight:'590px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('🧹 Site Data Cleaner Pro',`Inspect and selectively clear page-accessible data for ${hostname}`,'var(--gdi-error)'));
      const body=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',flex:'1',minHeight:'0',overflowY:'auto',padding:'0 14px 14px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(body);
      const scopeNotice=GDI.createElement('div',{styles:{padding:'10px 11px',marginBottom:'10px',border:'1px solid var(--gdi-warning)',borderRadius:'9px',background:'var(--gdi-warning-light)',
      color:'var(--gdi-warning)',fontSize:'9px',lineHeight:'1.5'}});
      scopeNotice.innerHTML=`
    <strong>Scope:</strong> Local Storage, IndexedDB, Cache Storage, OPFS and service workers are cleared for the current origin
    <code style="font-size:8px;">${escapeHtml(origin)}</code>.
    Cookie cleanup can only target cookies visible to JavaScript on this page; <strong>HttpOnly cookies are not visible here</strong>.
    This tool does not clear browser history, saved passwords, permissions, or the browser HTTP cache.
  `;
      body.appendChild(scopeNotice);
      const statsCard=GDI.createElement('section',{styles:{padding:'10px',marginBottom:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const statsHeader=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',marginBottom:'8px'}});
      statsHeader.append(GDI.createElement('strong',{styles:{fontSize:'10px',color:'var(--gdi-text-primary)'},text:'📊 Current Origin Footprint'}));
      const rescanBtn=GDI.createButton('↻ Rescan',rescan,{variant:'secondary',size:'sm',fullWidth:false});
      statsHeader.appendChild(rescanBtn);
      const statsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(120px,1fr))',gap:'7px'}});
      statsCard.append(statsHeader,statsGrid);
      body.appendChild(statsCard);
      const presetRow=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap',marginBottom:'10px'}});
      const safePresetBtn=GDI.createButton('🪶 App Reset',()=>applyPreset('app'),{variant:'secondary',size:'sm',fullWidth:false});
      const offlinePresetBtn=GDI.createButton('⚡ Offline Reset',()=>applyPreset('offline'),{variant:'secondary',size:'sm',fullWidth:false});
      const fullPresetBtn=GDI.createButton('💣 Full Accessible Reset',()=>applyPreset('full'),{variant:'danger',size:'sm',fullWidth:false});
      const nonePresetBtn=GDI.createButton('☐ Select None',()=>applyPreset('none'),{variant:'secondary',size:'sm',fullWidth:false});
      presetRow.append(safePresetBtn,offlinePresetBtn,fullPresetBtn,nonePresetBtn);
      body.appendChild(presetRow);
      const optionsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(245px,1fr))',gap:'8px',marginBottom:'10px'}});
      const choices={};
      choices.cookies=createChoice('🍪 Script-visible Cookies',`${snapshot.visibleCookies} currently visible. HttpOnly cookies cannot be cleared here.`,snapshot.visibleCookies>0);
      choices.localStorage=createChoice('💾 Local Storage',countDescription(snapshot.localStorageItems,'item','items'),(snapshot.localStorageItems||0)>0);
      choices.sessionStorage=createChoice('📋 Session Storage',countDescription(snapshot.sessionStorageItems,'item','items'),(snapshot.sessionStorageItems||0)>0);
      choices.indexedDB=createChoice('🗄️ IndexedDB',snapshot.indexedDb.enumerable?countDescription(snapshot.indexedDb.names.length,'database','databases'):'Available, but database enumeration is not supported here',
      snapshot.indexedDb.enumerable&&snapshot.indexedDb.names.length>0);
      choices.cacheStorage=createChoice('⚡ Cache Storage',snapshot.cacheStorage.supported?countDescription(snapshot.cacheStorage.names.length,'cache','caches'):'Not available in this context',
      snapshot.cacheStorage.names.length>0);
      choices.serviceWorkers=createChoice('🔧 Service Workers',snapshot.serviceWorkers.supported?countDescription(snapshot.serviceWorkers.registrations.length,'registration','registrations'):'Not available in this context',
      snapshot.serviceWorkers.registrations.length>0);
      choices.opfs=createChoice('📁 Origin Private File System',snapshot.opfs.supported?(snapshot.opfs.topLevelEntries===null?'Available; entry count could not be determined':countDescription(snapshot.opfs.topLevelEntries,
      'top-level entry','top-level entries')):'Not available in this context',false);
      Object.values(choices).forEach(choice=>{
        optionsGrid.appendChild(choice.wrap);
      });
      body.appendChild(optionsGrid);
      const reloadChoice=makeCheckbox('🔄 Reload this page after cleanup',true);
      reloadChoice.wrap.style.marginBottom='10px';
      body.appendChild(reloadChoice.wrap);
      const confirmation=GDI.createElement('div',{styles:{padding:'10px',marginBottom:'10px',border:'1px solid var(--gdi-error)',borderRadius:'9px',background:'var(--gdi-error-light)'}});
      const confirmCheck=makeCheckbox('I understand selected data may include login state, unsaved drafts, offline data, and site preferences.',false);
      confirmCheck.wrap.style.background='transparent';
      confirmation.appendChild(confirmCheck.wrap);
      body.appendChild(confirmation);
      const progressCard=GDI.createElement('section',{styles:{display:'none',padding:'10px',marginBottom:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'#0F172A'}});
      const progressStatus=GDI.createElement('div',{styles:{marginBottom:'7px',color:'#E2E8F0',fontSize:'10px',fontWeight:'900'},text:'Preparing cleanup…'});
      const logContainer=GDI.createElement('div',{styles:{maxHeight:'200px',overflowY:'auto',font:'10px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace',color:'#94A3B8'},attrs:{className:'gdi-scrollbar'}});
      progressCard.append(progressStatus,logContainer);
      body.appendChild(progressCard);
      const reportCard=GDI.createElement('section',{styles:{display:'none',padding:'10px',marginBottom:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      body.appendChild(reportCard);
      const actionRow=GDI.createElement('div',{styles:{display:'flex',justifyContent:'flex-end',gap:'7px',flexWrap:'wrap'}});
      const exportReportBtn=GDI.createButton('⬇ Export Report',exportReport,{variant:'secondary',size:'sm',fullWidth:false});
      exportReportBtn.disabled=true;
      const purgeBtn=GDI.createButton('🧹 Clear Selected Data',runCleanup,{variant:'danger',size:'md',fullWidth:false});
      actionRow.append(exportReportBtn,purgeBtn);
      body.appendChild(actionRow);
      GDI.createModal('Site Data Cleaner Pro',content,{width:'820px',maxWidth:'96vw'});
      renderStats();
      function createChoice(title,description,checked){
        const wrap=GDI.createElement('label',{styles:{display:'flex',alignItems:'flex-start',gap:'9px',padding:'10px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)',
        cursor:'pointer',userSelect:'none'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=Boolean(checked);
        input.style.cssText='margin-top:2px;accent-color:var(--gdi-primary);cursor:pointer;';
        const textWrap=GDI.createElement('div',{styles:{minWidth:'0'}});
        const titleEl=GDI.createElement('div',{styles:{fontSize:'10px',fontWeight:'900',color:'var(--gdi-text-primary)'},text:title});
        const descEl=GDI.createElement('div',{styles:{marginTop:'3px',fontSize:'8px',lineHeight:'1.45',color:'var(--gdi-text-muted)'},text:description});
        textWrap.append(titleEl,descEl);
        wrap.append(input,textWrap);
        input.addEventListener('change',()=>{
          updateChoiceStyle({wrap,input});
        });
        const choice={wrap,input,titleEl,descEl};
        updateChoiceStyle(choice);
        return choice;
      }
      function updateChoiceStyle(choice){
        const selected=choice.input.checked;
        choice.wrap.style.borderColor=selected?'var(--gdi-primary)':'var(--gdi-border)';
        choice.wrap.style.background=selected?'var(--gdi-primary-light)':'var(--gdi-surface)';
      }
      function countDescription(count,singular,plural){
        if(count===null||count===undefined){
          return'Count unavailable';
        }
        return`${count} ${count===1?singular:plural}`;
      }
      function statCard(label,value,note=''){
        const card=GDI.createElement('div',{styles:{padding:'9px',border:'1px solid var(--gdi-border)',borderRadius:'8px',background:'var(--gdi-surface)'}});
        card.append(GDI.createElement('div',{styles:{fontSize:'8px',fontWeight:'900',textTransform:'uppercase',color:'var(--gdi-text-muted)'},text:label}),GDI.createElement('div',{styles:{marginTop:'3px',
        fontSize:'16px',fontWeight:'900',color:'var(--gdi-text-primary)'},text:value}));
        if(note){
          card.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',fontSize:'7px',color:'var(--gdi-text-muted)'},text:note}));
        }
        return card;
      }
      function renderStats(){
        statsGrid.innerHTML='';
        const usage=snapshot.storage.usage===null?'Unknown':formatBytes(snapshot.storage.usage);
        const quota=snapshot.storage.quota===null?'':`of ${formatBytes(snapshot.storage.quota)} quota`;
        statsGrid.append(statCard('Origin Storage',usage,quota),statCard('Visible Cookies',String(snapshot.visibleCookies),'HttpOnly excluded'),statCard('Local',statusValue(snapshot.localStorageItems)),
        statCard('Session',statusValue(snapshot.sessionStorageItems)),statCard('IndexedDB',snapshot.indexedDb.enumerable?String(snapshot.indexedDb.names.length):'Unknown'),statCard('Caches',
        snapshot.cacheStorage.supported?String(snapshot.cacheStorage.names.length):'N/A'),statCard('Workers',snapshot.serviceWorkers.supported?String(snapshot.serviceWorkers.registrations.length):'N/A'),
        statCard('OPFS',snapshot.opfs.supported?statusValue(snapshot.opfs.topLevelEntries):'N/A',snapshot.storage.persisted===true?'Persistent storage granted':''));
      }
      async function rescan(){
        if(running)return;
        rescanBtn.disabled=true;
        rescanBtn.textContent='…';
        try{
          snapshot=await inspectSiteData();
          renderStats();
          refreshChoiceDescriptions();
          toast('Site data rescanned.','success');
        }catch(error){
          toast(`Rescan failed: ${error.message}`,'error');
        }finally{
          rescanBtn.disabled=false;
          rescanBtn.textContent='↻ Rescan';
        }
      }
      function refreshChoiceDescriptions(){
        choices.cookies.descEl.textContent=`${snapshot.visibleCookies} currently visible. HttpOnly cookies cannot be cleared here.`;
        choices.localStorage.descEl.textContent=countDescription(snapshot.localStorageItems,'item','items');
        choices.sessionStorage.descEl.textContent=countDescription(snapshot.sessionStorageItems,'item','items');
        choices.indexedDB.descEl.textContent=snapshot.indexedDb.enumerable?countDescription(snapshot.indexedDb.names.length,'database','databases'):'Available, but database enumeration is not supported here';
        choices.cacheStorage.descEl.textContent=snapshot.cacheStorage.supported?countDescription(snapshot.cacheStorage.names.length,'cache','caches'):'Not available in this context';
        choices.serviceWorkers.descEl.textContent=snapshot.serviceWorkers.supported?countDescription(snapshot.serviceWorkers.registrations.length,'registration','registrations'):'Not available in this context';
        choices.opfs.descEl.textContent=snapshot.opfs.supported?(snapshot.opfs.topLevelEntries===null?'Available; entry count could not be determined':countDescription(snapshot.opfs.topLevelEntries,
        'top-level entry','top-level entries')):'Not available in this context';
      }
      function applyPreset(name){
        const presets={app:{cookies:false,localStorage:true,sessionStorage:true,indexedDB:true,cacheStorage:false,serviceWorkers:false,opfs:false},offline:{cookies:false,localStorage:false,
        sessionStorage:false,indexedDB:false,cacheStorage:true,serviceWorkers:true,opfs:false},full:{cookies:true,localStorage:true,sessionStorage:true,indexedDB:true,cacheStorage:true,serviceWorkers:true,
        opfs:true},none:{cookies:false,localStorage:false,sessionStorage:false,indexedDB:false,cacheStorage:false,serviceWorkers:false,opfs:false}};
        const preset=presets[name];
        if(!preset)return;
        Object.entries(preset).forEach(([key,value])=>{
          choices[key].input.checked=value;updateChoiceStyle(choices[key]);
        });
        confirmCheck.input.checked=false;
      }
      function getSelected(){
        return Object.fromEntries(Object.entries(choices).map(([key,choice])=>[key,choice.input.checked]));
      }
      function appendLog(message,type='info'){
        progressCard.style.display='block';
        const colors={info:'#94A3B8',success:'#4ADE80',warning:'#FBBF24',error:'#F87171'};
        const line=document.createElement('div');
        line.textContent=`> ${message}`;
        line.style.color=colors[type]||colors.info;
        line.style.marginBottom='3px';
        logContainer.appendChild(line);
        while(logContainer.children.length>MAX_LOG_LINES){
          logContainer.firstElementChild?.remove();
        }
        logContainer.scrollTop=logContainer.scrollHeight;
      }
      function escapeHtml(value){
        if(typeof GDI.escapeHtml==='function'){
          return GDI.escapeHtml(String(value??''));
        }
        return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
      }
      async function clearLocalStorage(){
        try{
          const before=localStorage.length;
          localStorage.clear();
          const after=localStorage.length;
          return{status:after===0?'success':'partial',removed:Math.max(0,before-after),remaining:after,message:after===0?`Removed ${before} Local Storage item ${before===1?'':'s'}`:`${after} Local Storage item ${after===1?'':'s'} remain`};
        }catch(error){
          return failureResult(error);
        }
      }
      async function clearSessionStorage(){
        try{
          const before=sessionStorage.length;
          sessionStorage.clear();
          const after=sessionStorage.length;
          return{status:after===0?'success':'partial',removed:Math.max(0,before-after),remaining:after,message:after===0?`Removed ${before} Session Storage item ${before===1?'':'s'}`:`${after} Session Storage item ${after===1?'':'s'} remain`};
        }catch(error){
          return failureResult(error);
        }
      }
      async function clearVisibleCookies(){
        try{
          const beforeNames=getVisibleCookieNames();
          if(!beforeNames.length){
            return{status:'success',removed:0,remaining:0,message:'No script-visible cookies were present'};
          }
          const paths=buildCookiePaths();
          const domains=buildCookieDomains();
          for(const name of beforeNames){
            for(const path of paths){
              expireCookie(name,path,'');
              for(const domain of domains){
                expireCookie(name,path,domain);
              }
            }
          }
          const afterNames=getVisibleCookieNames();
          const beforeSet=new Set(beforeNames);
          const afterSet=new Set(afterNames);
          const removed=Array.from(beforeSet).filter(name=>!afterSet.has(name)).length;
          return{status:afterNames.length===0?'success':'partial',removed,remaining:afterNames.length,message:afterNames.length===0?`Expired all ${beforeNames.length} script-visible cookie ${beforeNames.length===1?'':'s'}`:`Expired ${removed}; ${afterNames.length} script-visible cookie ${afterNames.length===1?'':'s'} remain`,
          note:'HttpOnly cookies are not visible to page JavaScript and were not inspected'};
        }catch(error){
          return failureResult(error);
        }
      }
      function buildCookiePaths(){
        const paths=new Set(['/']);
        const parts=location.pathname.split('/').filter(Boolean);
        let current='';
        parts.forEach(part=>{
          current+=`/${part}`;paths.add(current);paths.add(`${current}/`);
        });
        return Array.from(paths).sort((a,b)=>b.length-a.length);
      }
      function buildCookieDomains(){
        if(!hostname||hostname==='localhost'||/^[\d.]+$/.test(hostname)||hostname.includes(':')){
          return[];
        }
        const labels=hostname.split('.').filter(Boolean);
        const domains=new Set();
        for(let index=0;index<labels.length-1;index+=1){
          const domain=labels.slice(index).join('.');
          domains.add(domain);
          domains.add(`.${domain}`);
        }
        return Array.from(domains);
      }
      function expireCookie(name,path,domain){
        let cookie=`${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;
        if(domain){
          cookie+=`; domain=${domain}`;
        }
        if(isSecure){
          cookie+='; Secure';
        }
        document.cookie=cookie;
      }
      async function clearIndexedDB(){
        const inspection=await getIndexedDbNames();
        if(!inspection.supported){
          return{status:'unsupported',removed:0,remaining:null,message:inspection.error};
        }
        if(!inspection.enumerable){
          return{status:'unsupported',removed:0,remaining:null,message:'IndexedDB databases cannot be enumerated from this page context',note:inspection.error};
        }
        if(!inspection.names.length){
          return{status:'success',removed:0,remaining:0,message:'No IndexedDB databases were found'};
        }
        let removed=0;
        const blocked=[];
        const failed=[];
        for(const name of inspection.names){
          const result=await deleteIndexedDbDatabase(name);
          if(result.status==='success'){
            removed+=1;
            appendLog(`IndexedDB deleted: ${name}`,'success');
          }else if(result.status==='blocked'){
            blocked.push(name);
            appendLog(`IndexedDB blocked: ${name}. Another tab or open connection may still be using it.`,'warning');
          }else{
            failed.push({name,message:result.message});
            appendLog(`IndexedDB failed: ${name} — ${result.message}`,'error');
          }
        }
        const remaining=Math.max(0,inspection.names.length-removed);
        return{status:remaining===0?'success':removed>0?'partial':'failed',removed,remaining,message:remaining===0?`Deleted ${removed} IndexedDB database ${removed===1?'':'s'}`:`Deleted ${removed}; ${remaining} database ${remaining===1?'':'s'} could not be confirmed deleted`,
        blocked,failed};
      }
      function deleteIndexedDbDatabase(name){
        return new Promise(resolve=>{
          let settled=false;let wasBlocked=false;const finish=value=>{
            if(settled)return;settled=true;clearTimeout(timer);resolve(value);
          }
          ;const timer=setTimeout(()=>{
            finish({status:wasBlocked?'blocked':'failed',message:wasBlocked?'Deletion remained blocked':'Deletion timed out'});
          },DELETE_DB_TIMEOUT);try{
            const request=indexedDB.deleteDatabase(name);request.onsuccess=()=>{
              finish({status:'success',message:'Deleted'});
            }
            ;request.onerror=()=>{
              finish({status:'failed',message:request.error?.message||'IndexedDB deletion failed'});
            }
            ;request.onblocked=()=>{
              wasBlocked=true;
            }
            ;
          }catch(error){
            finish({status:'failed',message:error.message||'IndexedDB deletion failed'});
          }
        });
      }
      async function clearCacheStorage(){
        if(!('caches'in window)){
          return{status:'unsupported',removed:0,remaining:null,message:'Cache Storage unavailable'};
        }
        try{
          const names=await caches.keys();
          let removed=0;
          for(const name of names){
            const deleted=await caches.delete(name);
            if(deleted){
              removed+=1;
              appendLog(`Cache deleted: ${name}`,'success');
            }else{
              appendLog(`Cache was not deleted: ${name}`,'warning');
            }
          }
          const remaining=(await caches.keys()).length;
          return{status:remaining===0?'success':removed>0?'partial':'failed',removed,remaining,message:remaining===0?`Deleted ${removed} Cache Storage cache ${removed===1?'':'s'}`:`${remaining} Cache Storage cache ${remaining===1?'':'s'} remain`};
        }catch(error){
          return failureResult(error);
        }
      }
      async function clearServiceWorkers(){
        if(!('serviceWorker'in navigator)){
          return{status:'unsupported',removed:0,remaining:null,message:'Service workers unavailable'};
        }
        try{
          const registrations=await navigator.serviceWorker.getRegistrations();
          let removed=0;
          for(const registration of registrations){
            let ok=false;
            try{
              ok=await registration.unregister();
            }catch(error){
              appendLog(`Worker unregister failed: ${registration.scope} — ${error.message}`,'error');
              continue;
            }
            if(ok){
              removed+=1;
              appendLog(`Worker unregistered: ${registration.scope}`,'success');
            }else{
              appendLog(`Worker did not unregister: ${registration.scope}`,'warning');
            }
          }
          const remaining=(await navigator.serviceWorker.getRegistrations()).length;
          return{status:remaining===0?'success':removed>0?'partial':'failed',removed,remaining,message:remaining===0?`Unregistered ${removed} service worker ${removed===1?'':'s'}`:`${remaining} service worker registration ${remaining===1?'':'s'} remain`};
        }catch(error){
          return failureResult(error);
        }
      }
      async function clearOpfs(){
        if(!navigator.storage||typeof navigator.storage.getDirectory!=='function'){
          return{status:'unsupported',removed:0,remaining:null,message:'Origin Private File System unavailable'};
        }
        try{
          const root=await navigator.storage.getDirectory();
          const names=[];
          if(typeof root.keys==='function'){
            for await(const name of root.keys()){
              names.push(name);
            }
          }else if(typeof root.entries==='function'){
            for await(const[name]of root.entries()){
              names.push(name);
            }
          }else{
            return{status:'unsupported',removed:0,remaining:null,message:'OPFS entry enumeration unavailable'};
          }
          let removed=0;
          const failed=[];
          for(const name of names){
            try{
              await root.removeEntry(name,{recursive:true});
              removed+=1;
              appendLog(`OPFS removed: ${name}`,'success');
            }catch(error){
              failed.push({name,message:error.message||'Removal failed'});
              appendLog(`OPFS failed: ${name} — ${error.message}`,'error');
            }
          }
          let remaining=0;
          if(typeof root.keys==='function'){
            for await(const _name of root.keys()){
              remaining+=1;
            }
          }else if(typeof root.entries==='function'){
            for await(const _entry of root.entries()){
              remaining+=1;
            }
          }
          return{status:remaining===0?'success':removed>0?'partial':'failed',removed,remaining,message:remaining===0?`Removed ${removed} OPFS top-level entr ${removed===1?'y':'ies'}`:`${remaining} OPFS top-level entr ${remaining===1?'y remains':'ies remain'}`,
          failed};
        }catch(error){
          return failureResult(error);
        }
      }
      function failureResult(error){
        return{status:'failed',removed:0,remaining:null,message:error?.message||'Operation failed'};
      }
      async function runCleanup(){
        if(running)return;
        const selected=getSelected();
        const keys=Object.entries(selected).filter(([,enabled])=>enabled).map(([key])=>key);
        if(!keys.length){
          toast('Select at least one data type to clear.','warning');
          return;
        }
        if(!confirmCheck.input.checked){
          toast('Confirm that you understand the selected data may be permanently removed.','warning');
          confirmCheck.input.focus();
          return;
        }
        const highImpact=selected.cookies||selected.indexedDB||selected.opfs;
        if(highImpact&&!window.confirm(`Clear the selected page-accessible data for ${hostname}?\n\nThis can sign you out and remove offline or unsaved site data.`)){
          return;
        }
        running=true;
        purgeBtn.disabled=true;
        rescanBtn.disabled=true;
        exportReportBtn.disabled=true;
        safePresetBtn.disabled=true;
        offlinePresetBtn.disabled=true;
        fullPresetBtn.disabled=true;
        nonePresetBtn.disabled=true;
        purgeBtn.textContent='⏳ Clearing…';
        progressCard.style.display='block';
        reportCard.style.display='none';
        logContainer.innerHTML='';
        progressStatus.textContent=`Clearing selected data for ${origin}`;
        const startedAt=new Date();
        appendLog(`Started cleanup for ${origin}.`,'info');
        const report={origin,hostname,startedAt:startedAt.toISOString(),completedAt:'',before:snapshot,selected:{...selected,reload:reloadChoice.input.checked},results:{},after:null,summary:{success:0,
        partial:0,failed:0,unsupported:0},notes:['Cookie cleanup only covers cookies visible to document.cookie; HttpOnly cookies are inaccessible from page JavaScript.','Browser HTTP cache, browsing history, passwords and site permissions are outside this tool’s scope.']
        };
        const operations=[['localStorage','Local Storage',clearLocalStorage],['sessionStorage','Session Storage',clearSessionStorage],['cookies','Script-visible Cookies',clearVisibleCookies],
        ['indexedDB','IndexedDB',clearIndexedDB],['cacheStorage','Cache Storage',clearCacheStorage],['serviceWorkers','Service Workers',clearServiceWorkers],['opfs','Origin Private File System',
        clearOpfs]];
        try{
          for(const[key,label,operation]of operations){
            if(!selected[key])continue;
            progressStatus.textContent=`Clearing ${label}…`;
            appendLog(`Clearing ${label}…`,'info');
            const result=await operation();
            report.results[key]=result;
            if(report.summary[result.status]!==undefined){
              report.summary[result.status]+=1;
            }else{
              report.summary.failed+=1;
            }
            appendLog(result.message,result.status==='success'?'success':result.status==='partial'?'warning':result.status==='unsupported'?'warning':'error');
            if(result.note){
              appendLog(result.note,'warning');
            }
          }
          progressStatus.textContent='Verifying remaining origin data…';
          appendLog('Rescanning origin after cleanup…','info');
          report.after=await inspectSiteData();
          snapshot=report.after;
          report.completedAt=new Date().toISOString();
          lastReport=report;
          renderStats();
          refreshChoiceDescriptions();
          renderReport(report);
          exportReportBtn.disabled=false;
          const hasProblems=report.summary.failed>0||report.summary.partial>0;
          if(hasProblems){
            progressStatus.textContent='⚠️ Cleanup completed with limitations';
            toast('Site data cleanup completed with some remaining or failed items.','warning');
          }else{
            progressStatus.textContent='✅ Selected cleanup completed';
            toast('Selected page-accessible site data was cleared.','success');
          }
          appendLog('Cleanup finished. Review the report for exact results and limitations.',hasProblems?'warning':'success');
          if(reloadChoice.input.checked){
            appendLog('Reloading the page to let the site reinitialize.','info');
            setTimeout(()=>{
              location.reload();
            },900);
          }
        }catch(error){
          console.error('Site Data Cleaner error:',error);
          progressStatus.textContent='❌ Cleanup stopped because of an unexpected error';
          appendLog(error.message||'Unexpected cleanup error','error');
          toast('Site data cleanup encountered an unexpected error.','error');
        }finally{
          running=false;
          purgeBtn.disabled=false;
          rescanBtn.disabled=false;
          safePresetBtn.disabled=false;
          offlinePresetBtn.disabled=false;
          fullPresetBtn.disabled=false;
          nonePresetBtn.disabled=false;
          purgeBtn.textContent='🧹 Clear Selected Data';
        }
      }
      function renderReport(report){
        reportCard.style.display='block';
        reportCard.innerHTML='';
        const title=GDI.createElement('div',{styles:{fontSize:'11px',fontWeight:'900',color:'var(--gdi-text-primary)',marginBottom:'8px'},text:'📋 Cleanup Report'});
        reportCard.appendChild(title);
        const summary=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap',marginBottom:'8px'}});
        [['Success',report.summary.success,'var(--gdi-success-light)','var(--gdi-success)'],['Partial',report.summary.partial,'var(--gdi-warning-light)','var(--gdi-warning)'],['Failed',report.summary.failed,
        'var(--gdi-error-light)','var(--gdi-error)'],['Unsupported',report.summary.unsupported,'var(--gdi-surface)','var(--gdi-text-muted)']].forEach(([label,count,bg,color])=>{
          summary.appendChild(GDI.createElement('span',{styles:{padding:'4px 7px',borderRadius:'999px',background:bg,color,fontSize:'8px',fontWeight:'900'},text:`${label}: ${count}`}));
        });
        reportCard.appendChild(summary);
        Object.entries(report.results).forEach(([key,result])=>{
          const row=GDI.createElement('div',{styles:{padding:'7px 0',borderTop:'1px solid var(--gdi-border)',fontSize:'9px',lineHeight:'1.45'}});const statusColor=result.status==='success'?'var(--gdi-success)':result.status==='partial'?'var(--gdi-warning)':result.status==='unsupported'?'var(--gdi-text-muted)':'var(--gdi-error)';row.append(GDI.createElement('strong',
          {styles:{color:statusColor},text:`${displayName(key)} · ${result.status.toUpperCase()}`}),GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-secondary)'},text:result.message}));if(result.note){
            row.appendChild(GDI.createElement('div',{styles:{marginTop:'2px',color:'var(--gdi-text-muted)',fontSize:'8px'},text:result.note}));
          }
          reportCard.appendChild(row);
        });
      }
      function displayName(key){
        const names={cookies:'Script-visible Cookies',localStorage:'Local Storage',sessionStorage:'Session Storage',indexedDB:'IndexedDB',cacheStorage:'Cache Storage',serviceWorkers:'Service Workers',
        opfs:'Origin Private File System'};
        return names[key]||key;
      }
      function exportReport(){
        if(!lastReport){
          toast('Run a cleanup before exporting a report.','warning');
          return;
        }
        const blob=new Blob([JSON.stringify(lastReport,reportJsonReplacer,2)],{type:'application/json;charset=utf-8'});
        downloadBlob(blob,`site-data-cleanup-${safeFilename(hostname)}-${new Date().toISOString().slice(0,10)}.json`);
        toast('Cleanup report exported.','success');
      }
      function reportJsonReplacer(key,value){
        if(key==='registrations'&&Array.isArray(value)){
          return value.map(registration=>clean(registration?.scope)||'[registration]');
        }
        return value;
      }
      function safeFilename(value){
        return String(value||'site').toLowerCase().replace(/[^a-z0-9.-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80)||'site';
      }
    }
    function toolMultiDeviceTester(){
      const START_URL=location.href;
      const PRESETS=[{id:'phone-sm',name:'Small Phone',width:360,height:800,icon:'📱',group:'phone'},{id:'phone',name:'Phone',width:390,height:844,icon:'📱',group:'phone'},{id:'phone-lg',
      name:'Large Phone',width:430,height:932,icon:'📱',group:'phone'},{id:'tablet-sm',name:'Small Tablet',width:768,height:1024,icon:'📲',group:'tablet'},{id:'tablet',name:'Tablet',width:834,
      height:1112,icon:'📲',group:'tablet'},{id:'laptop',name:'Laptop',width:1366,height:768,icon:'💻',group:'desktop'},{id:'desktop',name:'Desktop',width:1440,height:900,icon:'🖥️',group:'desktop'},
      {id:'desktop-hd',name:'Full HD',width:1920,height:1080,icon:'🖥️',group:'desktop'}];
      const DEFAULT_ACTIVE=['phone','tablet','desktop'];
      const state={targetUrl:START_URL,views:[],fitMode:'auto',manualScale:0.5,syncScroll:false,showFrames:true,showRulers:false,loadingCount:0,destroyed:false};
      let nextCustomId=1;
      let resizeObserver=null;
      let resizeTimer=null;
      let syncGuard=false;
      function clean(value){
        return String(value??'').replace(/\s+/g,' ').trim();
      }
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function clamp(value,min,max,fallback){
        const number=Number(value);
        if(!Number.isFinite(number)){
          return fallback;
        }
        return Math.max(min,Math.min(max,number));
      }
      function safeUrl(value){
        try{
          const parsed=new URL(String(value||''),location.href);
          if(!['http:','https:'].includes(parsed.protocol)){
            return'';
          }
          return parsed.href;
        }catch(error){
          return'';
        }
      }
      function sameOrigin(value){
        try{
          return(new URL(value).origin===location.origin);
        }catch(error){
          return false;
        }
      }
      function makeButton(label,handler,variant='secondary'){
        return GDI.createButton(label,handler,{variant,size:'sm',fullWidth:false});
      }
      function makeSelect(options,value){
        const select=document.createElement('select');
        select.style.cssText=['padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface)','color:var(--gdi-text-primary)','font:700 9px system-ui,sans-serif',
        'outline:none'].join(';');
        options.forEach(([optionValue,label])=>{
          const option=document.createElement('option');option.value=optionValue;option.textContent=label;select.appendChild(option);
        });
        select.value=value;
        return select;
      }
      function makeNumber(value,min,max,ariaLabel){
        const input=document.createElement('input');
        input.type='number';
        input.value=String(value);
        input.min=String(min);
        input.max=String(max);
        input.step='1';
        input.setAttribute('aria-label',ariaLabel);
        input.style.cssText=['width:74px','padding:6px 7px','box-sizing:border-box','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:800 9px ui-monospace,SFMono-Regular,Menlo,monospace','text-align:center','outline:none'].join(';');
        return input;
      }
      function makeToggle(label,checked,handler){
        if(GDI.createToggle){
          const toggle=GDI.createToggle({label,checked,onChange:handler});
          toggle.wrapper.style.margin='0';
          return{wrapper:toggle.wrapper,getValue:()=>typeof toggle.getValue==='function'?toggle.getValue():checked};
        }
        const wrapper=document.createElement('label');
        wrapper.style.cssText='display:flex;align-items:center;gap:5px;font:700 9px system-ui,sans-serif;color:var(--gdi-text-secondary);cursor:pointer;';
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=checked;
        input.style.accentColor='var(--gdi-primary)';
        input.addEventListener('change',()=>handler(input.checked));
        wrapper.append(input,document.createTextNode(label));
        return{wrapper,getValue:()=>input.checked};
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'88vh',minHeight:'620px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('📱 Responsive Multi-Viewport Tester Pro','Compare the same page across multiple CSS viewport sizes. This tests responsive layout, not full hardware/device emulation.',
      'var(--gdi-primary-gradient)'));
      const urlBar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',padding:'0 12px 8px',flexShrink:'0'}});
      const urlInput=document.createElement('input');
      urlInput.type='url';
      urlInput.value=state.targetUrl;
      urlInput.placeholder='https://example.com/';
      urlInput.style.cssText=['flex:1 1 440px','min-width:240px','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
      'font:600 10px ui-monospace,SFMono-Regular,Menlo,monospace','outline:none'].join(';');
      const loadBtn=makeButton('↻ Load URL',loadUrl,'primary');
      const currentBtn=makeButton('⌂ Current Page',()=>{
        urlInput.value=location.href;loadUrl();
      });
      const reloadAllBtn=makeButton('⟳ Reload All',reloadAll);
      const popAllBtn=makeButton('↗ Pop Out All',popOutAll);
      urlBar.append(urlInput,loadBtn,currentBtn,reloadAllBtn,popAllBtn);
      content.appendChild(urlBar);
      const settingsBar=GDI.createElement('div',{styles:{display:'flex',gap:'7px',alignItems:'center',flexWrap:'wrap',margin:'0 12px 8px',padding:'8px',flexShrink:'0',border:'1px solid var(--gdi-border)',
      borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const presetSelect=makeSelect([['','Add viewport…'],...PRESETS.map(preset=>[preset.id,`${preset.icon} ${preset.name} · ${preset.width}×${preset.height}`]),['custom','➕ Custom viewport']],
      '');
      const addPresetBtn=makeButton('+ Add',addFromPreset,'primary');
      const fitSelect=makeSelect([['auto','Auto fit'],['1','100%'],['0.75','75%'],['0.5','50%'],['0.33','33%'],['0.25','25%']],'auto');
      const syncToggle=makeToggle('Sync scroll',false,value=>{
        state.syncScroll=Boolean(value);updateSyncScrollBindings();if(state.syncScroll&&!sameOrigin(state.targetUrl)){
          toast('Scroll sync only works for same-origin pages.','warning');
        }
      });
      const frameToggle=makeToggle('Device frames',true,value=>{
        state.showFrames=Boolean(value);renderAllViews();
      });
      const rulerToggle=makeToggle('Breakpoint rulers',false,value=>{
        state.showRulers=Boolean(value);renderAllViews();
      });
      const removeAllBtn=makeButton('✕ Remove All',()=>{
        state.views=[];renderAllViews();
      });
      settingsBar.append(presetSelect,addPresetBtn,fitSelect,syncToggle.wrapper,frameToggle.wrapper,rulerToggle.wrapper,removeAllBtn);
      content.appendChild(settingsBar);
      const statusBar=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',padding:'0 14px 7px',flexShrink:'0',fontSize:'8px',
      color:'var(--gdi-text-muted)'}});
      const statusLeft=document.createElement('span');
      const statusRight=document.createElement('span');
      statusBar.append(statusLeft,statusRight);
      content.appendChild(statusBar);
      const dashboard=GDI.createElement('div',{styles:{position:'relative',display:'flex',gap:'16px',alignItems:'flex-start',flex:'1',minHeight:'0',overflow:'auto',padding:'14px',borderTop:'1px solid var(--gdi-border)',
      background:'var(--gdi-surface-secondary)'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(dashboard);
      const footer=GDI.createElement('div',{styles:{flexShrink:'0',margin:'8px 12px 10px',padding:'8px 10px',border:'1px solid var(--gdi-warning)',borderRadius:'8px',background:'var(--gdi-warning-light)',
      color:'var(--gdi-warning)',fontSize:'8px',lineHeight:'1.45'},html:`
        <strong>Responsive viewport test only.</strong>
        The iframe changes CSS viewport width/height but does not spoof user agent, DPR, touch, CPU/network, OS, or mobile browser chrome.
        If a page refuses to render inside a frame because of <code>X-Frame-Options</code> or CSP <code>frame-ancestors</code>, use <strong>Pop Out</strong> or browser DevTools.
      `})
      ;
      content.appendChild(footer);
      function createView(preset,customName=''){
        return{id:`${preset.id}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,presetId:preset.id,name:customName||preset.name,icon:preset.icon||'🪟',width:preset.width,height:preset.height,
        portraitWidth:preset.width,portraitHeight:preset.height,rotated:false,scale:1,frameEl:null,shellEl:null,viewportEl:null,iframeEl:null,widthInput:null,heightInput:null,dimsEl:null,statusEl:null,
        scrollHandler:null,loadTimer:null,loadStatus:'idle'};
      }
      function initializeDefaultViews(){
        state.views=DEFAULT_ACTIVE.map(id=>PRESETS.find(preset=>preset.id===id)).filter(Boolean).map(preset=>createView(preset));
      }
      function renderAllViews(){
        dashboard.innerHTML='';
        state.views.forEach(view=>{
          dashboard.appendChild(renderView(view));
        });
        if(!state.views.length){
          dashboard.appendChild(GDI.createElement('div',{styles:{width:'100%',minHeight:'330px',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',color:'var(--gdi-text-muted)'},
          html:`
            <div>
              <div style="font-size:42px;margin-bottom:8px;">📐</div>
              <div style="font-size:14px;font-weight:900;color:var(--gdi-text-primary);">Add a viewport to begin</div>
              <div style="font-size:9px;margin-top:4px;">Choose a preset above or create a custom width and height.</div>
            </div>
          `})
          );
        }
        scheduleScaleUpdate();
        updateStatusBar();
        updateSyncScrollBindings();
      }
      function renderView(view){
        const column=GDI.createElement('section',{styles:{display:'flex',flexDirection:'column',minWidth:'220px',flexShrink:'0'}});
        view.shellEl=column;
        const header=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'7px',alignItems:'center',flexWrap:'wrap',marginBottom:'7px',padding:'0 2px'}});
        const nameWrap=GDI.createElement('div',{styles:{minWidth:'0'}});
        nameWrap.append(GDI.createElement('div',{styles:{fontSize:'10px',fontWeight:'900',color:'var(--gdi-text-primary)',whiteSpace:'nowrap'},text:`${view.icon} ${view.name}`}));
        view.statusEl=GDI.createElement('div',{styles:{marginTop:'2px',fontSize:'7px',color:'var(--gdi-text-muted)'},text:'Waiting'});
        nameWrap.appendChild(view.statusEl);
        const headerActions=GDI.createElement('div',{styles:{display:'flex',gap:'4px',alignItems:'center'}});
        const reloadBtn=makeButton('⟳',()=>reloadView(view));
        reloadBtn.title='Reload viewport';
        reloadBtn.style.padding='4px 7px';
        const rotateBtn=makeButton('↻',()=>rotateView(view));
        rotateBtn.title='Rotate viewport';
        rotateBtn.style.padding='4px 7px';
        const popBtn=makeButton('↗',()=>popOutView(view));
        popBtn.title='Open viewport in a separate resizable window';
        popBtn.style.padding='4px 7px';
        const removeBtn=makeButton('✕',()=>removeView(view.id));
        removeBtn.title='Remove viewport';
        removeBtn.style.padding='4px 7px';
        headerActions.append(reloadBtn,rotateBtn,popBtn,removeBtn);
        header.append(nameWrap,headerActions);
        column.appendChild(header);
        const dimensionRow=GDI.createElement('div',{styles:{display:'flex',justifyContent:'center',gap:'5px',alignItems:'center',marginBottom:'7px'}});
        view.widthInput=makeNumber(view.width,240,3840,`${view.name} viewport width`);
        view.heightInput=makeNumber(view.height,240,3000,`${view.name} viewport height`);
        const times=GDI.createElement('span',{styles:{fontSize:'9px',fontWeight:'900',color:'var(--gdi-text-muted)'},text:'×'});
        const px=GDI.createElement('span',{styles:{fontSize:'8px',color:'var(--gdi-text-muted)'},text:'px'});
        const applyDims=()=>{
          const width=Math.round(clamp(view.widthInput.value,240,3840,view.width));
          const height=Math.round(clamp(view.heightInput.value,240,3000,view.height));
          view.width=width;
          view.height=height;
          view.widthInput.value=String(width);
          view.heightInput.value=String(height);
          view.rotated=false;
          applyViewDimensions(view);
        }
        ;
        view.widthInput.addEventListener('change',applyDims);
        view.heightInput.addEventListener('change',applyDims);
        dimensionRow.append(view.widthInput,times,view.heightInput,px);
        column.appendChild(dimensionRow);
        view.frameEl=GDI.createElement('div',{styles:{position:'relative',flexShrink:'0',boxSizing:'content-box',overflow:'hidden',background:'#FFFFFF',transition:'width .2s ease,height .2s ease',
        transformOrigin:'top left'}});
        applyFrameDecoration(view);
        view.viewportEl=GDI.createElement('div',{styles:{position:'absolute',left:'0',top:'0',overflow:'hidden',background:'#fff'}});
        view.iframeEl=document.createElement('iframe');
        view.iframeEl.src=state.targetUrl;
        view.iframeEl.title=`${view.name} ${view.width} by ${view.height} responsive preview`;
        view.iframeEl.setAttribute('loading','eager');
        view.iframeEl.style.cssText=['position:absolute','left:0','top:0','display:block','border:0','margin:0','padding:0','background:#fff','transform-origin:top left'].join(';');
        view.viewportEl.appendChild(view.iframeEl);
        view.frameEl.appendChild(view.viewportEl);
        column.appendChild(view.frameEl);
        const bottom=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'6px',alignItems:'center',flexWrap:'wrap',marginTop:'7px',padding:'0 2px',color:'var(--gdi-text-muted)',
        fontSize:'8px'}});
        view.dimsEl=document.createElement('span');
        const scaleEl=document.createElement('span');
        scaleEl.dataset.role='scale';
        bottom.append(view.dimsEl,scaleEl);
        column.appendChild(bottom);
        bindFrameLoadEvents(view);
        applyViewDimensions(view,false);
        return column;
      }
      function applyFrameDecoration(view){
        if(!view.frameEl)return;
        const group=groupForView(view);
        if(!state.showFrames){
          view.frameEl.style.border='1px solid var(--gdi-border)';
          view.frameEl.style.borderRadius='6px';
          view.frameEl.style.boxShadow='0 7px 20px rgba(0,0,0,.12)';
          return;
        }
        if(group==='phone'){
          view.frameEl.style.border='10px solid #0F172A';
          view.frameEl.style.borderRadius='25px';
          view.frameEl.style.boxShadow='0 12px 28px rgba(0,0,0,.25)';
        }else if(group==='tablet'){
          view.frameEl.style.border='9px solid #111827';
          view.frameEl.style.borderRadius='18px';
          view.frameEl.style.boxShadow='0 12px 28px rgba(0,0,0,.22)';
        }else{
          view.frameEl.style.border='7px solid #1E293B';
          view.frameEl.style.borderRadius='7px';
          view.frameEl.style.boxShadow='0 12px 28px rgba(0,0,0,.20)';
        }
      }
      function groupForView(view){
        const preset=PRESETS.find(item=>item.id===view.presetId);
        if(preset){
          return preset.group;
        }
        if(view.width<=500){
          return'phone';
        }
        if(view.width<=1000){
          return'tablet';
        }
        return'desktop';
      }
      function applyViewDimensions(view,recalc=true){
        if(!view.frameEl||!view.viewportEl||!view.iframeEl){
          return;
        }
        if(recalc){
          updateViewScale(view);
        }
        const scale=view.scale;
        const scaledWidth=Math.max(1,Math.round(view.width*scale));
        const scaledHeight=Math.max(1,Math.round(view.height*scale));
        view.frameEl.style.width=`${scaledWidth}px`;
        view.frameEl.style.height=`${scaledHeight}px`;
        view.viewportEl.style.width=`${scaledWidth}px`;
        view.viewportEl.style.height=`${scaledHeight}px`;
        view.iframeEl.style.width=`${view.width}px`;
        view.iframeEl.style.height=`${view.height}px`;
        view.iframeEl.style.transform=`scale(${scale})`;
        if(view.widthInput){
          view.widthInput.value=String(view.width);
        }
        if(view.heightInput){
          view.heightInput.value=String(view.height);
        }
        if(view.dimsEl){
          view.dimsEl.textContent=`${view.width} × ${view.height}px`;
          const scaleEl=view.dimsEl.parentElement?.querySelector('[data-role="scale"]');
          if(scaleEl){
            scaleEl.textContent=`${Math.round(scale*100)}% preview`;
          }
        }
        applyRulers(view);
        updateStatusBar();
      }
      function updateViewScale(view){
        if(state.fitMode!=='auto'){
          view.scale=clamp(state.fitMode,0.15,1,0.5);
          return;
        }
        const availableHeight=Math.max(280,dashboard.clientHeight-120);
        const viewportCount=Math.max(1,state.views.length);
        const preferredWidth=Math.max(220,Math.min(500,(dashboard.clientWidth-32-(viewportCount-1)*16)/Math.min(viewportCount,3)));
        const scaleByWidth=preferredWidth/view.width;
        const scaleByHeight=availableHeight/view.height;
        view.scale=clamp(Math.min(1,scaleByWidth,scaleByHeight),0.15,1,0.5);
      }
      function updateAllScales(){
        state.views.forEach(view=>{
          updateViewScale(view);applyViewDimensions(view,false);
        });
      }
      function scheduleScaleUpdate(){
        clearTimeout(resizeTimer);
        resizeTimer=setTimeout(updateAllScales,70);
      }
      function applyRulers(view){
        if(!view.frameEl)return;
        view.frameEl.querySelectorAll('.gdi-vp-ruler').forEach(node=>node.remove());
        if(!state.showRulers){
          return;
        }
        const breakpoints=[320,375,390,430,768,1024,1280,1440];
        const visible=breakpoints.filter(width=>width<view.width);
        visible.forEach(width=>{
          const line=document.createElement('div');line.className='gdi-vp-ruler';line.style.cssText=['position:absolute','top:0','bottom:0',`left:${Math.round(width*view.scale)}px`,'width:1px',
          'background:rgba(239,68,68,.45)','pointer-events:none','z-index:3'].join(';');const label=document.createElement('span');label.textContent=`${width}`;label.style.cssText=['position:absolute',
          'top:2px','left:2px','padding:1px 3px','background:rgba(127,29,29,.85)','color:white','font:700 7px monospace','border-radius:3px'].join(';');line.appendChild(label);view.frameEl.appendChild(line);
        });
      }
      function bindFrameLoadEvents(view){
        if(!view.iframeEl)return;
        view.loadStatus='loading';
        updateViewStatus(view,'⏳ Loading…','var(--gdi-warning)');
        state.loadingCount+=1;
        updateStatusBar();
        clearTimeout(view.loadTimer);
        view.loadTimer=setTimeout(()=>{
          if(view.loadStatus==='loading'){
            view.loadStatus='unknown';updateViewStatus(view,'⚠ Still loading or frame-blocked','var(--gdi-warning)');state.loadingCount=Math.max(0,state.loadingCount-1);updateStatusBar();
          }
        },9000);
        view.iframeEl.addEventListener('load',()=>{
          clearTimeout(view.loadTimer);if(view.loadStatus==='loading'){
            state.loadingCount=Math.max(0,state.loadingCount-1);
          }
          view.loadStatus='loaded';updateViewStatus(view,'✓ Loaded','var(--gdi-success)');attachScrollSync(view);updateStatusBar();
        });
      }
      function updateViewStatus(view,text,color){
        if(!view.statusEl)return;
        view.statusEl.textContent=text;
        view.statusEl.style.color=color;
      }
      function rotateView(view){
        const width=view.width;
        view.width=view.height;
        view.height=width;
        view.rotated=!view.rotated;
        applyFrameDecoration(view);
        applyViewDimensions(view);
      }
      function reloadView(view){
        if(!view.iframeEl)return;
        clearTimeout(view.loadTimer);
        view.loadStatus='loading';
        updateViewStatus(view,'⏳ Reloading…','var(--gdi-warning)');
        try{
          view.iframeEl.src=state.targetUrl;
        }catch(error){
          view.iframeEl.src=state.targetUrl;
        }
      }
      function removeView(id){
        const view=state.views.find(item=>item.id===id);
        cleanupView(view);
        state.views=state.views.filter(item=>item.id!==id);
        renderAllViews();
      }
      function popOutView(view){
        const url=safeUrl(state.targetUrl);
        if(!url){
          toast('Enter a valid HTTP or HTTPS URL.','warning');
          return;
        }
        const outerWidth=Math.min(2200,Math.max(300,view.width+20));
        const outerHeight=Math.min(1400,Math.max(300,view.height+90));
        const popup=window.open(url,`gdi_viewport_ ${view.id}`,[`width=${outerWidth}`,`height=${outerHeight}`,'resizable=yes','scrollbars=yes','noopener=yes'].join(','));
        if(!popup){
          toast('The browser blocked the pop-out window.','warning');
        }
      }
      function popOutAll(){
        if(!state.views.length){
          toast('Add at least one viewport first.','warning');
          return;
        }
        state.views.forEach((view,index)=>{
          setTimeout(()=>popOutView(view),index*180);
        });
      }
      function loadUrl(){
        const url=safeUrl(urlInput.value);
        if(!url){
          toast('Enter a valid HTTP or HTTPS URL.','warning');
          urlInput.focus();
          return;
        }
        state.targetUrl=url;
        urlInput.value=url;
        reloadAll();
        updateStatusBar();
        if(!sameOrigin(url)){
          toast('Loaded a cross-origin URL. Scroll sync and frame inspection will be limited by browser security.','info');
        }
      }
      function reloadAll(){
        state.views.forEach(view=>reloadView(view));
      }
      urlInput.addEventListener('keydown',event=>{
        if(event.key==='Enter'){
          event.preventDefault();loadUrl();
        }
      });
      function addFromPreset(){
        const id=presetSelect.value;
        if(!id){
          toast('Choose a viewport preset first.','warning');
          return;
        }
        if(id==='custom'){
          addCustomViewport();
          return;
        }
        const preset=PRESETS.find(item=>item.id===id);
        if(!preset)return;
        state.views.push(createView(preset));
        presetSelect.value='';
        renderAllViews();
      }
      function addCustomViewport(){
        const custom={id:`custom-${nextCustomId}`,name:`Custom ${nextCustomId}`,width:1024,height:768,icon:'🪟',group:'custom'};
        nextCustomId+=1;
        state.views.push(createView(custom));
        presetSelect.value='';
        renderAllViews();
      }
      function updateSyncScrollBindings(){
        state.views.forEach(view=>attachScrollSync(view));
      }
      function attachScrollSync(view){
        if(!view?.iframeEl)return;
        detachScrollSync(view);
        if(!state.syncScroll||!sameOrigin(state.targetUrl)){
          return;
        }
        try{
          const win=view.iframeEl.contentWindow;
          const doc=view.iframeEl.contentDocument;
          if(!win||!doc){
            return;
          }
          const handler=()=>{
            if(syncGuard||!state.syncScroll){
              return;
            }
            const root=doc.scrollingElement||doc.documentElement;
            if(!root)return;
            const maxY=root.scrollHeight-win.innerHeight;
            const maxX=root.scrollWidth-win.innerWidth;
            const ratioY=maxY>0?win.scrollY/maxY:0;
            const ratioX=maxX>0?win.scrollX/maxX:0;
            syncGuard=true;
            state.views.forEach(other=>{
              if(other===view||!other.iframeEl){
                return;
              }
              try{
                const otherWin=other.iframeEl.contentWindow;const otherDoc=other.iframeEl.contentDocument;const otherRoot=otherDoc?.scrollingElement||otherDoc?.documentElement;if(!otherWin||!otherRoot){
                  return;
                }
                const otherMaxY=Math.max(0,otherRoot.scrollHeight-otherWin.innerHeight);const otherMaxX=Math.max(0,otherRoot.scrollWidth-otherWin.innerWidth);otherWin.scrollTo({left:otherMaxX*ratioX,
                top:otherMaxY*ratioY,behavior:'auto'});
              }catch(error){
              }
            });
            requestAnimationFrame(()=>{
              syncGuard=false;
            });
          }
          ;
          win.addEventListener('scroll',handler,{passive:true});
          view.scrollHandler={win,handler};
        }catch(error){
        }
      }
      function detachScrollSync(view){
        if(!view?.scrollHandler){
          return;
        }
        try{
          view.scrollHandler.win.removeEventListener('scroll',view.scrollHandler.handler);
        }catch(error){
        }
        view.scrollHandler=null;
      }
      function updateStatusBar(){
        const url=safeUrl(state.targetUrl);
        const originText=url?(sameOrigin(url)?'Same-origin':'Cross-origin'):'Invalid URL';
        statusLeft.textContent=`${state.views.length} viewport ${state.views.length===1?'':'s'} · ${originText}`;
        const scales=state.views.map(view=>Math.round(view.scale*100)).filter(Number.isFinite);
        const scaleText=scales.length?`${Math.min(...scales)}–${Math.max(...scales)}% preview scale`:'No active viewport';
        statusRight.textContent=state.loadingCount?`${state.loadingCount} loading · ${scaleText}`:scaleText;
      }
      fitSelect.addEventListener('change',()=>{
        state.fitMode=fitSelect.value;scheduleScaleUpdate();
      });
      function cleanupView(view){
        if(!view)return;
        detachScrollSync(view);
        clearTimeout(view.loadTimer);
        if(view.iframeEl){
          try{
            view.iframeEl.src='about:blank';
          }catch(error){
          }
        }
      }
      function destroy(){
        if(state.destroyed)return;
        state.destroyed=true;
        clearTimeout(resizeTimer);
        resizeObserver?.disconnect();
        state.views.forEach(cleanupView);
      }
      initializeDefaultViews();
      const modalResult=GDI.createModal('Responsive Multi-Viewport Tester Pro',content,{width:'96vw',maxWidth:'1600px'});
      const originalClose=modalResult?.close;
      if(typeof originalClose==='function'){
        const cleanupObserver=new MutationObserver(()=>{
          if(!document.documentElement.contains(content)){
            destroy();cleanupObserver.disconnect();
          }
        });
        cleanupObserver.observe(document.documentElement,{childList:true,subtree:true});
      }
      if(typeof ResizeObserver!=='undefined'){
        resizeObserver=new ResizeObserver(scheduleScaleUpdate);
        resizeObserver.observe(dashboard);
      }else{
        window.addEventListener('resize',scheduleScaleUpdate,{passive:true});
      }
      renderAllViews();
      requestAnimationFrame(scheduleScaleUpdate);
    }
    function toolBulkCurrencyConverter(){
      const COMMON_CURRENCIES=[['usd','USD — US Dollar'],['eur','EUR — Euro'],['gbp','GBP — British Pound'],['php','PHP — Philippine Peso'],['aud','AUD — Australian Dollar'],['cad','CAD — Canadian Dollar'],
      ['sgd','SGD — Singapore Dollar'],['jpy','JPY — Japanese Yen'],['inr','INR — Indian Rupee'],['cny','CNY — Chinese Yuan'],['hkd','HKD — Hong Kong Dollar'],['nzd','NZD — New Zealand Dollar'],
      ['chf','CHF — Swiss Franc'],['krw','KRW — South Korean Won'],['thb','THB — Thai Baht'],['myr','MYR — Malaysian Ringgit'],['idr','IDR — Indonesian Rupiah'],['vnd','VND — Vietnamese Dong'],
      ['aed','AED — UAE Dirham'],['sar','SAR — Saudi Riyal'],['mxn','MXN — Mexican Peso'],['brl','BRL — Brazilian Real'],['zar','ZAR — South African Rand'],['sek','SEK — Swedish Krona'],['nok',
      'NOK — Norwegian Krone'],['dkk','DKK — Danish Krone'],['pln','PLN — Polish Zloty'],['try','TRY — Turkish Lira'],['btc','BTC — Bitcoin'],['eth','ETH — Ethereum'],['xau','XAU — Gold'],
      ['xag','XAG — Silver']];
      const RATE_TIMEOUT_MS=9000;
      const INPUT_DEBOUNCE_MS=160;
      const MAX_LINES=10000;
      const rateCache=new Map();
      let currentRate=null;
      let currentRateMeta=null;
      let fetchSerial=0;
      let fetchController=null;
      let inputTimer=null;
      let latestRows=[];
      function clean(value){
        return String(value??'').replace(/\u00A0/g,' ').trim();
      }
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function clamp(value,min,max,fallback){
        const number=Number(value);
        if(!Number.isFinite(number)){
          return fallback;
        }
        return Math.max(min,Math.min(max,number));
      }
      function makeSelect(options,value=''){
        const select=document.createElement('select');
        select.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
        'font:600 10px system-ui,sans-serif','outline:none'].join(';');
        options.forEach(([optionValue,label])=>{
          const option=document.createElement('option');option.value=optionValue;option.textContent=label;select.appendChild(option);
        });
        select.value=value;
        return select;
      }
      function makeField(label,control,hint=''){
        const wrapper=GDI.createElement('label',{styles:{display:'flex',flexDirection:'column',gap:'4px',minWidth:'0'}});
        wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'9px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:label}));
        wrapper.appendChild(control);
        if(hint){
          wrapper.appendChild(GDI.createElement('span',{styles:{fontSize:'7px',lineHeight:'1.35',color:'var(--gdi-text-muted)'},text:hint}));
        }
        return wrapper;
      }
      function makeInput(type,value='',placeholder=''){
        const input=document.createElement('input');
        input.type=type;
        input.value=value;
        input.placeholder=placeholder;
        input.style.cssText=['width:100%','box-sizing:border-box','padding:8px 9px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface-secondary)','color:var(--gdi-text-primary)',
        'font:600 10px system-ui,sans-serif','outline:none'].join(';');
        return input;
      }
      function downloadBlob(blob,filename){
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=filename;
        anchor.click();
        setTimeout(()=>{
          URL.revokeObjectURL(url);
        },1200);
      }
      function todayIso(){
        const date=new Date();
        const local=new Date(date.getTime()-date.getTimezoneOffset()*60000);
        return local.toISOString().slice(0,10);
      }
      function safeFilename(value){
        return String(value||'currency-conversion').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,90)||'currency-conversion';
      }
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'84vh',minHeight:'600px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('💱 Bulk Currency Converter Pro','Convert lists of amounts with live or manual rates, locale-aware parsing, validation, and export.','var(--gdi-primary-gradient)'));
      const scrollArea=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'10px',flex:'1',minHeight:'0',overflowY:'auto',padding:'0 14px 14px'},attrs:{className:'gdi-scrollbar'}});
      content.appendChild(scrollArea);
      const rateCard=GDI.createElement('section',{styles:{padding:'11px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface-secondary)'}});
      const rateTitle=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',marginBottom:'8px'}});
      rateTitle.appendChild(GDI.createElement('strong',{styles:{fontSize:'10px',color:'var(--gdi-text-primary)'},text:'⚙️ Conversion Settings'}));
      const rateStatus=GDI.createElement('span',{styles:{padding:'4px 7px',borderRadius:'999px',background:'var(--gdi-surface)',color:'var(--gdi-text-muted)',fontSize:'8px',fontWeight:'900'},
      text:'No rate loaded'});
      rateTitle.appendChild(rateStatus);
      rateCard.appendChild(rateTitle);
      const rateGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(150px,1fr) auto minmax(150px,1fr) minmax(145px,.8fr)',gap:'7px',alignItems:'end'}});
      const fromSelect=makeSelect(COMMON_CURRENCIES,'usd');
      const toSelect=makeSelect(COMMON_CURRENCIES,'php');
      const swapBtn=GDI.createButton('⇄',swapCurrencies,{variant:'secondary',size:'sm',fullWidth:false});
      swapBtn.title='Swap currencies';
      swapBtn.style.marginBottom='1px';
      swapBtn.style.minWidth='40px';
      const dateSelect=makeSelect([['latest','Latest available rate'],['historical','Historical date']],'latest');
      rateGrid.append(makeField('From',fromSelect),swapBtn,makeField('To',toSelect),makeField('Rate date',dateSelect));
      rateCard.appendChild(rateGrid);
      const historicalRow=GDI.createElement('div',{styles:{display:'none',marginTop:'7px'}});
      const historicalDateInput=makeInput('date',todayIso());
      historicalDateInput.max=todayIso();
      historicalRow.appendChild(makeField('Historical date',historicalDateInput,'Availability depends on the rate dataset.'));
      rateCard.appendChild(historicalRow);
      const rateActionRow=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'minmax(170px,1fr) auto auto',gap:'7px',alignItems:'end',marginTop:'7px'}});
      const rateInput=makeInput('number','','e.g. 58.2500');
      rateInput.step='any';
      rateInput.min='0';
      const fetchBtn=GDI.createButton('↻ Fetch Rate',fetchRate,{variant:'primary',size:'sm',fullWidth:false});
      const reciprocalBtn=GDI.createButton('1 ÷ rate',invertManualRate,{variant:'secondary',size:'sm',fullWidth:false});
      rateActionRow.append(makeField('Exchange rate',rateInput,'1 unit of From = this many units of To. You can type a manual rate.'),fetchBtn,reciprocalBtn);
      rateCard.appendChild(rateActionRow);
      const apiNote=GDI.createElement('div',{styles:{marginTop:'7px',fontSize:'7px',lineHeight:'1.4',color:'var(--gdi-text-muted)'},text:'Live rates use the free @fawazahmed0/currency-api dataset with jsDelivr first and its documented Cloudflare mirror as fallback. Amounts remain local to this page.'})
      ;
      rateCard.appendChild(apiNote);
      scrollArea.appendChild(rateCard);
      const formatCard=GDI.createElement('section',{styles:{padding:'10px 11px',border:'1px solid var(--gdi-border)',borderRadius:'10px',background:'var(--gdi-surface)'}});
      formatCard.appendChild(GDI.createElement('strong',{styles:{display:'block',marginBottom:'8px',fontSize:'10px',color:'var(--gdi-text-primary)'},text:'🔢 Parsing & Output'}));
      const formatGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'7px'}});
      const parseSelect=makeSelect([['auto','Auto-detect separators'],['us','1,234.56'],['eu','1.234,56'],['plain','No grouping separators']],'auto');
      const outputModeSelect=makeSelect([['currency','Formatted currency'],['number','Formatted number only'],['plain','Plain decimal number'],['replace','Replace amount in original line']],
      'currency');
      const decimalsSelect=makeSelect([['auto','Currency default'],['0','0 decimals'],['2','2 decimals'],['4','4 decimals'],['6','6 decimals'],['8','8 decimals']],'auto');
      const invalidSelect=makeSelect([['keep','Keep invalid line'],['mark','Mark invalid line'],['blank','Blank invalid line'],['skip','Skip invalid line']],'mark');
      const localeInput=makeInput('text',navigator.language||'en-US','e.g. en-US');
      formatGrid.append(makeField('Input number format',parseSelect),makeField('Output mode',outputModeSelect),makeField('Decimals',decimalsSelect),makeField('Invalid lines',invalidSelect),
      makeField('Output locale',localeInput,'Used by Intl.NumberFormat.'));
      formatCard.appendChild(formatGrid);
      scrollArea.appendChild(formatCard);
      const editorCard=GDI.createElement('section',{styles:{display:'flex',flexDirection:'column',minHeight:'330px',padding:'10px 11px',border:'1px solid var(--gdi-border)',borderRadius:'10px',
      background:'var(--gdi-surface)'}});
      const editorHeader=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',marginBottom:'7px'}});
      editorHeader.appendChild(GDI.createElement('strong',{styles:{fontSize:'10px',color:'var(--gdi-text-primary)'},text:'📝 Bulk Amounts'}));
      const examplesBtn=GDI.createButton('Insert Examples',insertExamples,{variant:'secondary',size:'sm',fullWidth:false});
      editorHeader.appendChild(examplesBtn);
      editorCard.appendChild(editorHeader);
      const editorGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(280px,1fr))',gap:'9px',flex:'1',minHeight:'260px'}});
      const inputWrap=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',minHeight:'0'}});
      inputWrap.appendChild(GDI.createElement('div',{styles:{marginBottom:'5px',fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:'INPUT · One amount-containing line per row'}));
      const inputArea=document.createElement('textarea');
      inputArea.placeholder=['100','$1,250.50','-42.75','(1,500.00)','Invoice A: 899.99'].join('\n');
      inputArea.spellcheck=false;
      inputArea.style.cssText=textareaStyle();
      inputWrap.appendChild(inputArea);
      const outputWrap=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',minHeight:'0'}});
      outputWrap.appendChild(GDI.createElement('div',{styles:{marginBottom:'5px',fontSize:'8px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:'OUTPUT'}));
      const outputArea=document.createElement('textarea');
      outputArea.readOnly=true;
      outputArea.spellcheck=false;
      outputArea.placeholder='Converted values appear here after a valid exchange rate is entered.';
      outputArea.style.cssText=textareaStyle()+'background:var(--gdi-surface-secondary);';
      outputWrap.appendChild(outputArea);
      editorGrid.append(inputWrap,outputWrap);
      editorCard.appendChild(editorGrid);
      const statsRow=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap',alignItems:'center',marginTop:'8px'}});
      editorCard.appendChild(statsRow);
      scrollArea.appendChild(editorCard);
      const actionRow=GDI.createElement('div',{styles:{display:'flex',gap:'6px',justifyContent:'flex-end',flexWrap:'wrap'}});
      const copyBtn=GDI.createButton('📋 Copy Results',copyResults,{variant:'primary',size:'sm',fullWidth:false});
      const csvBtn=GDI.createButton('⬇ CSV',exportCsv,{variant:'secondary',size:'sm',fullWidth:false});
      const txtBtn=GDI.createButton('⬇ TXT',exportTxt,{variant:'secondary',size:'sm',fullWidth:false});
      const clearBtn=GDI.createButton('✕ Clear',()=>{
        inputArea.value='';outputArea.value='';latestRows=[];renderStats([]);
      },{variant:'secondary',size:'sm',fullWidth:false});
      actionRow.append(copyBtn,csvBtn,txtBtn,clearBtn);
      scrollArea.appendChild(actionRow);
      function textareaStyle(){
        return['flex:1','width:100%','min-height:250px','box-sizing:border-box','resize:vertical','padding:10px','border:1px solid var(--gdi-border)','border-radius:8px','background:var(--gdi-surface)',
        'color:var(--gdi-text-primary)','font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace','outline:none','white-space:pre','overflow:auto'].join(';');
      }
      function statPill(label,value,tone='default'){
        const palette={default:['var(--gdi-surface-secondary)','var(--gdi-text-secondary)'],success:['var(--gdi-success-light)','var(--gdi-success)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const colors=palette[tone]||palette.default;
        return GDI.createElement('span',{styles:{padding:'4px 7px',borderRadius:'999px',background:colors[0],color:colors[1],fontSize:'8px',fontWeight:'900'},text:`${label}: ${value}`});
      }
      async function loadFullCurrencyList(){
        const urls=['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.min.json','https://latest.currency-api.pages.dev/v1/currencies.min.json'];
        for(const url of urls){
          try{
            const response=await fetchWithTimeout(url,RATE_TIMEOUT_MS);
            if(!response.ok){
              continue;
            }
            const data=await response.json();
            if(!data||typeof data!=='object'){
              continue;
            }
            const rows=Object.entries(data).filter(([code,name])=>code&&typeof name==='string').map(([code,name])=>[code.toLowerCase(),`${code.toUpperCase()} — ${name}`]).sort((a,b)=>a[0].localeCompare(b[0]));
            if(!rows.length){
              continue;
            }
            const fromValue=fromSelect.value;
            const toValue=toSelect.value;
            populateCurrencySelect(fromSelect,rows,fromValue);
            populateCurrencySelect(toSelect,rows,toValue);
            return;
          }catch(error){
            console.debug('Currency-list source failed:',url,error);
          }
        }
      }
      function populateCurrencySelect(select,rows,selected){
        select.innerHTML='';
        rows.forEach(([value,label])=>{
          const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
        });
        if(Array.from(select.options).some(option=>option.value===selected)){
          select.value=selected;
        }else{
          select.value=select===fromSelect?'usd':'php';
        }
      }
      async function fetchRate(){
        const from=fromSelect.value.toLowerCase();
        const to=toSelect.value.toLowerCase();
        if(!from||!to){
          toast('Select both currencies first.','warning');
          return;
        }
        if(from===to){
          setCurrentRate(1,{source:'identity',date:getRequestedDateLabel(),from,to});
          rateInput.value='1';
          processConversion();
          return;
        }
        const date=getRequestedDate();
        if(!date){
          toast('Choose a historical rate date.','warning');
          return;
        }
        const cacheKey=`${date}|${from}`;
        const cached=rateCache.get(cacheKey);
        if(cached&&cached.rates&&Number.isFinite(Number(cached.rates[to]))){
          const rate=Number(cached.rates[to]);
          rateInput.value=formatRateForInput(rate);
          setCurrentRate(rate,{source:`${cached.source} · cache`,date:cached.date||date,from,to});
          processConversion();
          toast('Cached exchange rate applied.','success');
          return;
        }
        fetchSerial+=1;
        const serial=fetchSerial;
        fetchController?.abort();
        fetchController=new AbortController();
        fetchBtn.disabled=true;
        fetchBtn.textContent='⏳ Fetching…';
        setRateStatus('Fetching rate…','warning');
        try{
          const result=await fetchRateTable(from,date,fetchController.signal);
          if(serial!==fetchSerial){
            return;
          }
          const rate=Number(result.rates?.[to]);
          if(!Number.isFinite(rate)||rate<=0){
            throw new Error(`${to.toUpperCase()} was not present in the returned rate table`);
          }
          rateCache.set(cacheKey,result);
          rateInput.value=formatRateForInput(rate);
          setCurrentRate(rate,{source:result.source,date:result.date||date,from,to});
          processConversion();
          toast(`1 ${from.toUpperCase()} = ${formatRateForDisplay(rate)} ${to.toUpperCase()}`,'success');
        }catch(error){
          if(error?.name==='AbortError'){
            return;
          }
          console.error('Exchange-rate fetch failed:',error);
          setRateStatus('Rate fetch failed','error');
          toast(`Could not fetch the exchange rate: ${error.message}`,'error');
        }finally{
          if(serial===fetchSerial){
            fetchBtn.disabled=false;
            fetchBtn.textContent='↻ Fetch Rate';
          }
        }
      }
      async function fetchRateTable(from,date,signal){
        const encodedFrom=encodeURIComponent(from);
        const encodedDate=encodeURIComponent(date);
        const urls=[{source:'jsDelivr minified',url:`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${encodedDate}/v1/currencies/${encodedFrom}.min.json`},{source:'Cloudflare mirror minified',
        url:`https://${encodedDate}.currency-api.pages.dev/v1/currencies/${encodedFrom}.min.json`},{source:'jsDelivr',url:`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${encodedDate}/v1/currencies/${encodedFrom}.json`},
        {source:'Cloudflare mirror',url:`https://${encodedDate}.currency-api.pages.dev/v1/currencies/${encodedFrom}.json`}];
        let lastError=null;
        for(const candidate of urls){
          if(signal?.aborted){
            throw new DOMException('Aborted','AbortError');
          }
          try{
            const response=await fetchWithTimeout(candidate.url,RATE_TIMEOUT_MS,signal);
            if(!response.ok){
              throw new Error(`HTTP ${response.status}`);
            }
            const data=await response.json();
            const rates=data?.[from];
            if(!rates||typeof rates!=='object'){
              throw new Error('Unexpected API response format');
            }
            return{source:candidate.source,date:clean(data.date)||date,rates};
          }catch(error){
            if(error?.name==='AbortError'){
              throw error;
            }
            lastError=error;
            console.debug('Rate source failed:',candidate.source,error);
          }
        }
        throw lastError||new Error('All exchange-rate sources failed');
      }
      function fetchWithTimeout(url,timeoutMs,externalSignal=null){
        const controller=new AbortController();
        const abortFromExternal=()=>controller.abort();
        if(externalSignal){
          if(externalSignal.aborted){
            controller.abort();
          }else{
            externalSignal.addEventListener('abort',abortFromExternal,{once:true});
          }
        }
        const timer=setTimeout(()=>controller.abort(),timeoutMs);
        return fetch(url,{method:'GET',cache:'no-store',signal:controller.signal}).finally(()=>{
          clearTimeout(timer);externalSignal?.removeEventListener('abort',abortFromExternal);
        });
      }
      function getRequestedDate(){
        if(dateSelect.value==='latest'){
          return'latest';
        }
        return(historicalDateInput.value||'');
      }
      function getRequestedDateLabel(){
        return(getRequestedDate()||'manual');
      }
      function setCurrentRate(rate,meta){
        currentRate=rate;
        currentRateMeta=meta;
        const dateText=meta.date==='latest'?'latest':meta.date;
        setRateStatus(`${meta.source} · ${dateText}`,'success');
      }
      function setRateStatus(text,tone='default'){
        const palette={default:['var(--gdi-surface)','var(--gdi-text-muted)'],success:['var(--gdi-success-light)','var(--gdi-success)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const colors=palette[tone]||palette.default;
        rateStatus.textContent=text;
        rateStatus.style.background=colors[0];
        rateStatus.style.color=colors[1];
      }
      function clearLiveRateMetadata(){
        currentRateMeta={source:'manual',date:'manual',from:fromSelect.value,to:toSelect.value};
      }
      function formatRateForInput(rate){
        return Number(rate).toPrecision(12).replace(/\.?0+$/,'');
      }
      function formatRateForDisplay(rate){
        const value=Number(rate);
        if(!Number.isFinite(value)){
          return'';
        }
        if(Math.abs(value)>=1000){
          return value.toLocaleString(undefined,{maximumFractionDigits:4});
        }
        if(Math.abs(value)>=1){
          return value.toLocaleString(undefined,{maximumFractionDigits:6});
        }
        return value.toLocaleString(undefined,{maximumSignificantDigits:8});
      }
      function swapCurrencies(){
        const from=fromSelect.value;
        fromSelect.value=toSelect.value;
        toSelect.value=from;
        const rate=Number(rateInput.value);
        if(Number.isFinite(rate)&&rate>0){
          const inverse=1/rate;
          rateInput.value=formatRateForInput(inverse);
          currentRate=inverse;
          clearLiveRateMetadata();
          setRateStatus('Reciprocal of previous rate','warning');
          processConversion();
        }else{
          invalidateRate();
        }
      }
      function invertManualRate(){
        const rate=Number(rateInput.value);
        if(!Number.isFinite(rate)||rate<=0){
          toast('Enter a positive exchange rate first.','warning');
          return;
        }
        const inverse=1/rate;
        rateInput.value=formatRateForInput(inverse);
        currentRate=inverse;
        clearLiveRateMetadata();
        setRateStatus('Manual reciprocal rate','warning');
        processConversion();
      }
      function invalidateRate(){
        currentRate=null;
        currentRateMeta=null;
        rateInput.value='';
        setRateStatus('Rate needs refresh','default');
        processConversion();
      }
      function processConversion(){
        const rate=Number(rateInput.value);
        if(!Number.isFinite(rate)||rate<=0){
          latestRows=[];
          outputArea.value='';
          renderStats([]);
          return;
        }
        currentRate=rate;
        if(!currentRateMeta){
          clearLiveRateMetadata();
          setRateStatus('Manual rate','warning');
        }
        const rawText=inputArea.value.replace(/\r\n/g,'\n').replace(/\r/g,'\n');
        const allLines=rawText.split('\n');
        const limited=allLines.slice(0,MAX_LINES);
        const rows=limited.map((line,index)=>convertLine(line,index,rate));
        latestRows=rows;
        const rendered=[];
        rows.forEach(row=>{
          if(row.status==='invalid'&&invalidSelect.value==='skip'){
            return;
          }
          rendered.push(row.output);
        });
        outputArea.value=rendered.join('\n');
        renderStats(rows);
        if(allLines.length>MAX_LINES){
          toast(`Only the first ${MAX_LINES.toLocaleString()} lines were processed for responsiveness.`,'warning');
        }
      }
      function convertLine(line,index,rate){
        if(!line.trim()){
          return{index,original:line,parsedText:'',input:null,converted:null,status:'blank',output:''};
        }
        const parsed=extractAmount(line,parseSelect.value);
        if(!parsed){
          return{index,original:line,parsedText:'',input:null,converted:null,status:'invalid',output:invalidOutput(line)};
        }
        const converted=parsed.value*rate;
        return{index,original:line,parsedText:parsed.raw,input:parsed.value,converted,status:'valid',output:formatConvertedLine(line,parsed,converted)};
      }
      function extractAmount(line,mode){
        const text=String(line||'');
        const regex=/(?:\(\s*)?[+\-−]?\s*(?:\d{1,3}(?:[ ,.'’]\d{3})+|\d+)(?:[.,]\d+)?\s*\)?/g;
        const matches=Array.from(text.matchAll(regex));
        for(const match of matches){
          const raw=match[0];
          const parsed=parseNumberToken(raw,mode);
          if(parsed!==null&&Number.isFinite(parsed)){
            return{raw,value:parsed,start:match.index,end:match.index+raw.length};
          }
        }
        return null;
      }
      function parseNumberToken(token,mode){
        let raw=String(token||'').trim().replace(/−/g,'-');
        if(!raw)return null;
        const accountingNegative=/^\(.*\)$/.test(raw);
        raw=raw.replace(/^\(/,'').replace(/\)$/,'').trim();
        let sign=1;
        if(raw.startsWith('-')){
          sign=-1;
          raw=raw.slice(1);
        }else if(raw.startsWith('+')){
          raw=raw.slice(1);
        }
        raw=raw.replace(/\s+/g,'').replace(/[’']/g,'');
        if(!raw)return null;
        let normalized;
        if(mode==='us'){
          normalized=raw.replace(/,/g,'');
        }else if(mode==='eu'){
          normalized=raw.replace(/\./g,'').replace(',','.');
        }else if(mode==='plain'){
          normalized=raw.replace(/,/g,'.');
        }else{
          normalized=autoNormalizeNumber(raw);
        }
        if(!/^\d+(?:\.\d+)?$/.test(normalized)){
          return null;
        }
        const number=Number(normalized);
        if(!Number.isFinite(number)){
          return null;
        }
        return number*(accountingNegative?-1:sign);
      }
      function autoNormalizeNumber(raw){
        const lastDot=raw.lastIndexOf('.');
        const lastComma=raw.lastIndexOf(',');
        if(lastDot>=0&&lastComma>=0){
          if(lastDot>lastComma){
            return raw.replace(/,/g,'');
          }
          return raw.replace(/\./g,'').replace(',','.');
        }
        if(lastComma>=0){
          const commaCount=(raw.match(/,/g)||[]).length;
          const after=raw.length-lastComma-1;
          if(commaCount>1){
            if(after===3){
              return raw.replace(/,/g,'');
            }
            const parts=raw.split(',');
            const decimal=parts.pop();
            return(parts.join('')+'.'+decimal);
          }
          if(after===3&&lastComma>0){
            return raw.replace(',','');
          }
          return raw.replace(',','.');
        }
        if(lastDot>=0){
          const dotCount=(raw.match(/\./g)||[]).length;
          const after=raw.length-lastDot-1;
          if(dotCount>1){
            if(after===3){
              return raw.replace(/\./g,'');
            }
            const parts=raw.split('.');
            const decimal=parts.pop();
            return(parts.join('')+'.'+decimal);
          }
          return raw;
        }
        return raw;
      }
      function formatConvertedLine(line,parsed,converted){
        const mode=outputModeSelect.value;
        const formatted=formatConvertedValue(converted,mode==='currency'?'currency':mode==='plain'?'plain':'number');
        if(mode!=='replace'){
          return formatted;
        }
        return(line.slice(0,parsed.start)+formatted+line.slice(parsed.end));
      }
      function formatConvertedValue(value,mode){
        const decimals=decimalsSelect.value;
        if(mode==='plain'){
          const digits=decimals==='auto'?inferPlainDecimals(toSelect.value):Number(decimals);
          return Number(value).toFixed(clamp(digits,0,12,2));
        }
        const locale=clean(localeInput.value)||undefined;
        const options={};
        if(decimals!=='auto'){
          const digits=clamp(Number(decimals),0,12,2);
          options.minimumFractionDigits=digits;
          options.maximumFractionDigits=digits;
        }
        if(mode==='currency'){
          options.style='currency';
          options.currency=toSelect.value.toUpperCase();
          options.currencyDisplay='symbol';
        }else{
          options.style='decimal';
        }
        try{
          return new Intl.NumberFormat(locale,options).format(value);
        }catch(error){
          const fallbackOptions={style:'decimal'};
          if(decimals!=='auto'){
            fallbackOptions.minimumFractionDigits=Number(decimals);
            fallbackOptions.maximumFractionDigits=Number(decimals);
          }else{
            fallbackOptions.maximumFractionDigits=inferPlainDecimals(toSelect.value);
          }
          let numberText;
          try{
            numberText=new Intl.NumberFormat(locale,fallbackOptions).format(value);
          }catch(secondError){
            numberText=Number(value).toString();
          }
          return mode==='currency'?`${toSelect.value.toUpperCase()} ${numberText}`:numberText;
        }
      }
      function inferPlainDecimals(code){
        const lower=String(code||'').toLowerCase();
        if(['jpy','krw','vnd'].includes(lower)){
          return 0;
        }
        if(['btc','eth'].includes(lower)){
          return 8;
        }
        if(['xau','xag'].includes(lower)){
          return 4;
        }
        return 2;
      }
      function invalidOutput(line){
        if(invalidSelect.value==='keep'){
          return line;
        }
        if(invalidSelect.value==='blank'){
          return'';
        }
        if(invalidSelect.value==='skip'){
          return'';
        }
        return`⚠ INVALID · ${line}`;
      }
      function renderStats(rows){
        statsRow.innerHTML='';
        const valid=rows.filter(row=>row.status==='valid');
        const invalid=rows.filter(row=>row.status==='invalid');
        const blanks=rows.filter(row=>row.status==='blank');
        const inputTotal=valid.reduce((sum,row)=>sum+row.input,0);
        const outputTotal=valid.reduce((sum,row)=>sum+row.converted,0);
        statsRow.append(statPill('Lines',String(rows.length)),statPill('Valid',String(valid.length),valid.length?'success':'default'),statPill('Invalid',String(invalid.length),invalid.length?'warning':'default'),
        statPill('Blank',String(blanks.length)));
        if(valid.length){
          statsRow.append(statPill(`Total ${fromSelect.value.toUpperCase()}`,formatSummaryNumber(inputTotal,fromSelect.value)),statPill(`Total ${toSelect.value.toUpperCase()}`,formatSummaryNumber(outputTotal,
          toSelect.value),'success'));
        }
      }
      function formatSummaryNumber(value,code){
        try{
          return new Intl.NumberFormat(clean(localeInput.value)||undefined,{maximumFractionDigits:inferPlainDecimals(code)}).format(value);
        }catch(error){
          return String(value);
        }
      }
      async function copyResults(){
        if(!outputArea.value){
          toast('There are no converted results to copy.','warning');
          return;
        }
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(outputArea.value);
          }else{
            await navigator.clipboard.writeText(outputArea.value);
          }
          toast('Converted results copied.','success');
        }catch(error){
          toast('Could not copy the results.','error');
        }
      }
      function exportTxt(){
        if(!outputArea.value){
          toast('There are no converted results to export.','warning');
          return;
        }
        const name=`${fromSelect.value}-to-${toSelect.value}-${todayIso()}`;
        downloadBlob(new Blob([outputArea.value],{type:'text/plain;charset=utf-8'}),`${safeFilename(name)}.txt`);
        toast('TXT export created.','success');
      }
      function exportCsv(){
        if(!latestRows.length){
          toast('There are no conversion rows to export.','warning');
          return;
        }
        const rate=Number(rateInput.value);
        const headers=['Line','Status','Original','Parsed Amount','From Currency','Rate','Converted Amount','To Currency','Formatted Output','Rate Source','Rate Date'];
        const rows=latestRows.map(row=>[row.index+1,row.status,row.original,row.input??'',fromSelect.value.toUpperCase(),Number.isFinite(rate)?rate:'',row.converted??'',toSelect.value.toUpperCase(),
        row.output,currentRateMeta?.source||'manual',currentRateMeta?.date||'manual']);
        const csv=[headers,...rows].map(row=>row.map(value=>`"${String(value??'').replace(/"/g,'""')}"`).join(',')).join('\n');
        const name=`${fromSelect.value}-to-${toSelect.value}-${todayIso()}`;
        downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),`${safeFilename(name)}.csv`);
        toast('CSV conversion report exported.','success');
      }
      function insertExamples(){
        inputArea.value=['100','1,250.50','-42.75','(1,500.00)','$899.99','Invoice A: 2450.00','Invalid row'].join('\n');
        scheduleConversion();
      }
      function scheduleConversion(){
        clearTimeout(inputTimer);
        inputTimer=setTimeout(processConversion,INPUT_DEBOUNCE_MS);
      }
      inputArea.addEventListener('input',scheduleConversion);
      rateInput.addEventListener('input',()=>{
        const value=Number(rateInput.value);if(Number.isFinite(value)&&value>0){
          currentRate=value;clearLiveRateMetadata();setRateStatus('Manual rate','warning');
        }else{
          currentRate=null;currentRateMeta=null;setRateStatus('Enter a positive rate','default');
        }
        scheduleConversion();
      });
      fromSelect.addEventListener('change',invalidateRate);
      toSelect.addEventListener('change',invalidateRate);
      dateSelect.addEventListener('change',()=>{
        historicalRow.style.display=dateSelect.value==='historical'?'block':'none';invalidateRate();
      });
      historicalDateInput.addEventListener('change',invalidateRate);
      [parseSelect,outputModeSelect,decimalsSelect,invalidSelect].forEach(control=>{
        control.addEventListener('change',processConversion);
      });
      localeInput.addEventListener('input',scheduleConversion);
      renderStats([]);
      GDI.createModal('Bulk Currency Converter Pro',content,{width:'980px',maxWidth:'96vw'});
      loadFullCurrencyList();
      setTimeout(fetchRate,100);
    }
    function toolCustomTemplate(templateId,settings={},templates={}){
      const template=templates[templateId];
      if(!template){
        GDI.showNotification('Template not found!','error');
        return;
      }
      const content=GDI.createElement('div');
      content.appendChild(GDI.createToolHeader('📋 '+template.name,template.description||'Fill in the details to generate your email',window.DESIGN_TOKENS.colors.primaryGradient));
      const varRegex=/\{\{([^}]+)\}\}/g;
      let match;
      const variables=new Set();
      while((match=varRegex.exec(template.content))!==null){
        variables.add(match[1]);
      }
      const inputs={};
      if(variables.size>0){
        const formSection=GDI.createSection('📝 Variables',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'}})]);
        variables.forEach(v=>{
          let def='';if(v==='yourName')def=settings.userName||'';if(v==='amount')def=settings.defaultAmount||'';if(v==='currency')def=settings.defaultCurrency||'';if(v==='website')def=window.location.hostname.replace(/^www\./,
          '');const{wrapper,input}=GDI.createInputField({label:v.charAt(0).toUpperCase()+v.slice(1).replace(/([A-Z])/g,' $1'),id:'var-'+v,defaultValue:def});formSection.querySelector('div').appendChild(wrapper);inputs[v]=input;
        });
        content.appendChild(formSection);
      }
      const previewSection=GDI.createSection('👁️ Preview',[GDI.createElement('div',{attrs:{id:'custom-preview'},styles:{padding:'16px',background:'var(--gdi-surface-secondary)',borderRadius:window.DESIGN_TOKENS.radii.md,
      whiteSpace:'pre-wrap',fontSize:DT.typography.sizes.base,border:`1px solid ${'var(--gdi-border)'}`,color:'var(--gdi-text-primary)',minHeight:'100px'}})]);
      content.appendChild(previewSection);
      function updatePreview(){
        let text=template.content;
        variables.forEach(v=>{
          const val=inputs[v]?inputs[v].value:'';text=text.replace(new RegExp('\\{\\{'+v+'\\}\\}','g'),val);
        });
        const previewEl=document.getElementById('custom-preview')||content.querySelector('#custom-preview');
        if(previewEl)previewEl.textContent=text;
      }
      Object.values(inputs).forEach(input=>input.addEventListener('input',updatePreview));
      setTimeout(updatePreview,100);
      const btnRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',marginTop:'16px'}});
      btnRow.appendChild(GDI.createButton('📋 Copy Email',()=>{
        const previewEl=document.getElementById('custom-preview')||content.querySelector('#custom-preview');GDI.copyToClipboard(previewEl.textContent).then(()=>GDI.showNotification('✅ Email copied!',
        'success'));
      },{variant:'primary'}));
      content.appendChild(btnRow);
      coreModal(template.name,content,{width:'600px'});
    }
    function toolReportBuilder(){
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'80vh',overflow:'hidden'}});
      content.appendChild(GDI.createToolHeader('📄 Universal Report Builder','Paste ANY custom data or tables to generate a dynamic PDF or Google Slides presentation.',window.DESIGN_TOKENS.colors.primaryGradient));
      const scrollArea=GDI.createElement('div',{styles:{flex:'1',overflowY:'auto',paddingRight:'4px',display:'flex',flexDirection:'column',gap:'16px'},attrs:{className:'gdi-scrollbar'}});
      const templateSection=GDI.createSection('📋 Select Report Template',[GDI.createElement('div',{styles:{display:'flex',gap:'12px'}})]);
      const templateSelect=GDI.createSelect({label:'Auto-Fill Headers For',id:'rep-template',options:[{value:'monthly_seo',label:'📅 Monthly SEO Report'},{value:'preliminary_audit',label:'🔎 Preliminary SEO Audit'},
      {value:'full_audit',label:'🔬 Full Technical SEO Audit'},{value:'ppc',label:'💰 PPC & Ads Campaign'},{value:'social',label:'📱 Social Media & Engagement'},{value:'pr',label:'🤝 PR & Link Building Outreach'},
      {value:'ecommerce',label:'🛒 E-Commerce Sales'},{value:'custom',label:'⚙️ Custom / Blank'}],defaultValue:'monthly_seo'});
      templateSelect.wrapper.style.flex='1';
      templateSelect.wrapper.style.marginBottom='0';
      templateSection.querySelector('div').appendChild(templateSelect.wrapper);
      scrollArea.appendChild(templateSection);
      const generalSection=GDI.createSection('1️⃣ Client, Branding & API',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'12px'}})]);
      const webhookHint='<div style="font-size: 11px; color: var(--gdi-text-muted); margin-bottom: 4px;">To generate Google Slides, ensure your Webhook URL is set here or in Settings.</div>';
      const webhookInput=GDI.createInputField({label:'Google Slides Webhook URL',id:'rep-webhook',placeholder:'https://script.google.com/macros/s/...'});
      webhookInput.wrapper.insertAdjacentHTML('afterbegin',webhookHint);
      chrome.storage.sync.get({slidesWebhookUrl:''},(res)=>{
        if(res.slidesWebhookUrl)webhookInput.input.value=res.slidesWebhookUrl;
      });
      webhookInput.input.addEventListener('change',(e)=>{
        chrome.storage.sync.set({slidesWebhookUrl:e.target.value.trim()});
      });
      const topRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',flexWrap:'wrap'}});
      const domainInput=GDI.createInputField({label:'Project / Domain',id:'rep-domain',placeholder:'example.com',defaultValue:window.location.hostname.replace(/^www\./,'')});
      const clientInput=GDI.createInputField({label:'Client Name',id:'rep-client',placeholder:'e.g., Acme Corp'});
      const themeColorInput=GDI.createInputField({label:'Brand Theme Color',id:'rep-theme',type:'color',defaultValue:'#2563EB'});
      domainInput.wrapper.style.flex='2';
      clientInput.wrapper.style.flex='2';
      themeColorInput.wrapper.style.flex='1';
      domainInput.wrapper.style.marginBottom='0';
      clientInput.wrapper.style.marginBottom='0';
      themeColorInput.wrapper.style.marginBottom='0';
      themeColorInput.input.style.height='42px';
      themeColorInput.input.style.padding='2px';
      topRow.append(domainInput.wrapper,clientInput.wrapper,themeColorInput.wrapper);
      const dateRow=GDI.createElement('div',{styles:{display:'flex',gap:'10px',flexWrap:'wrap'}});
      const reportDateInput=GDI.createInputField({label:'Report Date',id:'rep-date',type:'date',defaultValue:new Date().toISOString().split('T')[0]});
      const dateRangeInput=GDI.createInputField({label:'Data Range (Text)',id:'rep-range',placeholder:'e.g., Q1 2026 or February 1 - 28'});
      reportDateInput.wrapper.style.flex='1';
      dateRangeInput.wrapper.style.flex='1';
      dateRow.append(reportDateInput.wrapper,dateRangeInput.wrapper);
      generalSection.querySelector('div').append(webhookInput.wrapper,topRow,dateRow);
      scrollArea.appendChild(generalSection);
      const textSection=GDI.createSection('2️⃣ Text & Summary Sections',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'}})]);
      const textHint=GDI.createElement('div',{styles:{fontSize:'12px',color:'var(--gdi-text-secondary)',marginBottom:'8px'},text:'Add paragraphs, summaries, or bullet points here. Leave fields blank to skip them.'});
      textSection.querySelector('div').appendChild(textHint);
      const t1Row=GDI.createElement('div',{styles:{display:'flex',gap:'10px',alignItems:'flex-start'}});
      const t1Title=GDI.createInputField({label:'Section 1 Title',id:'t1-title',defaultValue:'Monthly Performance Summary'});
      const t1Content=GDI.createTextarea({label:'Section 1 Content',id:'t1-content',rows:4});
      t1Title.wrapper.style.flex='1';
      t1Content.wrapper.style.flex='3';
      t1Row.append(t1Title.wrapper,t1Content.wrapper);
      const t2Row=GDI.createElement('div',{styles:{display:'flex',gap:'10px',alignItems:'flex-start'}});
      const t2Title=GDI.createInputField({label:'Section 2 Title',id:'t2-title',defaultValue:'Completed SEO Tasks'});
      const t2Content=GDI.createTextarea({label:'Section 2 Content',id:'t2-content',rows:3});
      t2Title.wrapper.style.flex='1';
      t2Content.wrapper.style.flex='3';
      t2Row.append(t2Title.wrapper,t2Content.wrapper);
      textSection.querySelector('div').append(t1Row,t2Row);
      scrollArea.appendChild(textSection);
      const tablesSection=GDI.createSection('3️⃣ Custom Data Tables (Paste from Excel/Sheets)',[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'}})]);
      const tblHint=GDI.createElement('div',{styles:{fontSize:'12px',color:'var(--gdi-text-secondary)',marginBottom:'8px'},text:'Paste ANY table directly from Excel/Sheets. You can also add insights/descriptions that will appear above the table!'})
      ;
      tablesSection.querySelector('div').appendChild(tblHint);
      const tbl1Title=GDI.createInputField({label:'Table 1 Title',id:'tbl1-title',defaultValue:'Keyword Rankings'});
      const tbl1Desc=GDI.createTextarea({label:'Insights & Description (Optional)',id:'tbl1-desc',rows:2,placeholder:'e.g., We saw a 20% growth in core terms...'});
      const tbl1Content=GDI.createTextarea({label:'Table 1 Data',id:'tbl1-content',rows:4,placeholder:'Header 1\tHeader 2\tHeader 3\nData A\tData B\tData C'});
      tbl1Title.wrapper.style.marginBottom='4px';
      tbl1Desc.wrapper.style.marginBottom='4px';
      const tbl2Title=GDI.createInputField({label:'Table 2 Title',id:'tbl2-title',defaultValue:'Organic Traffic & Conversions'});
      const tbl2Desc=GDI.createTextarea({label:'Insights & Description (Optional)',id:'tbl2-desc',rows:2});
      const tbl2Content=GDI.createTextarea({label:'Table 2 Data',id:'tbl2-content',rows:4});
      tbl2Title.wrapper.style.marginBottom='4px';
      tbl2Desc.wrapper.style.marginBottom='4px';
      tablesSection.querySelector('div').append(tbl1Title.wrapper,tbl1Desc.wrapper,tbl1Content.wrapper,GDI.createElement('hr',{styles:{border:'0',borderBottom:'1px solid var(--gdi-border)',
      margin:'10px 0'}}),tbl2Title.wrapper,tbl2Desc.wrapper,tbl2Content.wrapper);
      scrollArea.appendChild(tablesSection);
      content.appendChild(scrollArea);
      templateSelect.select.addEventListener('change',(e)=>{
        const val=e.target.value;const templates={monthly_seo:{t1:'Monthly Performance Summary',t2:'Completed SEO Tasks',tb1:'Keyword Rankings',tb2:'Organic Traffic & Conversions'},preliminary_audit:{t1:'Executive Summary',
        t2:'Quick Wins & Red Flags',tb1:'Initial Technical Checks',tb2:'Basic Keyword Visibility'},full_audit:{t1:'Comprehensive SEO Overview',t2:'Technical & On-Page Analysis',tb1:'Site Architecture & Indexability',
        tb2:'Backlink Profile & Authority'},ppc:{t1:'Campaign Overview',t2:'Ad Copy & Creative Insights',tb1:'Cost & Conversions',tb2:'Top Performing Ads'},social:{t1:'Audience Growth',t2:'Engagement Highlights',
        tb1:'Platform Metrics',tb2:'Top Posts'},pr:{t1:'Outreach Summary',t2:'Key Responses & Wins',tb1:'Acquired Backlinks',tb2:'Prospecting Pipeline'},ecommerce:{t1:'Revenue Overview',t2:'Product Insights',
        tb1:'Sales by Channel',tb2:'Top Selling Products'},custom:{t1:'Section 1 Title',t2:'Section 2 Title',tb1:'Table 1 Title',tb2:'Table 2 Title'}};const t=templates[val];if(t){
          t1Title.input.value=t.t1;t2Title.input.value=t.t2;tbl1Title.input.value=t.tb1;tbl2Title.input.value=t.tb2;[t1Title.input,t2Title.input,tbl1Title.input,tbl2Title.input].forEach(el=>{
            el.style.background='var(--gdi-success-light)';el.style.borderColor='var(--gdi-success)';setTimeout(()=>{
              el.style.background='var(--gdi-surface)';el.style.borderColor='var(--gdi-border)';
            },400);
          });GDI.showNotification(`Loaded ${e.target.options[e.target.selectedIndex].text} headers!`,'success');
        }
      });
      const parseDynamicTSV=(text)=>{
        if(!text||!text.trim())return null;
        const lines=text.replace(/\r\n/g,'\n').split('\n').filter(l=>l.trim());
        if(lines.length===0)return null;
        const headers=lines[0].split('\t').map(h=>h.trim().replace(/^"|"$/g,''));
        const rows=[];
        for(let i=1;i<lines.length;i++){
          const values=lines[i].split('\t').map(v=>{
            let val=v.trim();if(val.startsWith('"')&&val.endsWith('"'))val=val.slice(1,-1).trim();return val!==''?val:'-';
          });
          while(values.length<headers.length)values.push('-');
          rows.push(values.slice(0,headers.length));
        }
        return{headers,rows};
      }
      ;
      const actionRow=GDI.createElement('div',{styles:{display:'flex',gap:'12px',marginTop:'16px',flexShrink:'0'}});
      const getClientData=()=>{
        return{domain:domainInput.input.value.trim(),clientName:clientInput.input.value.trim()||'Valued Client',themeColor:themeColorInput.input.value,reportDate:reportDateInput.input.value,
        dateRange:dateRangeInput.input.value.trim(),textSections:[{title:t1Title.input.value.trim(),content:t1Content.textarea.value.trim()},{title:t2Title.input.value.trim(),content:t2Content.textarea.value.trim()}].filter(s=>s.title||s.content),
        tableSections:[{title:tbl1Title.input.value.trim(),description:tbl1Desc.textarea.value.trim(),data:parseDynamicTSV(tbl1Content.textarea.value)},{title:tbl2Title.input.value.trim(),description:tbl2Desc.textarea.value.trim(),
        data:parseDynamicTSV(tbl2Content.textarea.value)}].filter(s=>s.title||s.data)};
      }
      ;
      const pdfBtn=GDI.createButton('📄 Generate PDF',()=>{
        chrome.storage.sync.get({agencyName:'SearchWorks.ph',agencyWebsite:'https://searchworks.ph',agencyLogoUrl:''},(agencySettings)=>{
          toolExportAgencyReport(getClientData(),agencySettings);closeModal();
        });
      },{variant:'secondary',size:'lg'});
      pdfBtn.style.flex='1';
      const slidesBtn=GDI.createButton('📊 Generate Google Slides',async()=>{
        const webhook=webhookInput.input.value.trim();if(!webhook){
          GDI.showNotification('Please enter the Google Apps Script Webhook URL.','error');webhookInput.input.focus();return;
        }
        slidesBtn.textContent='⏳ Generating Presentation...';slidesBtn.disabled=true;try{
          const res=await fetch(webhook,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(getClientData())});const result=await res.json();if(result.success){
            window.open(result.url,'_blank');GDI.showNotification('✅ Google Slides generated successfully!','success');closeModal();
          }else{
            throw new Error(result.error);
          }
        }catch(e){
          console.error(e);GDI.showNotification('❌ Failed: '+e.message,'error');
        }finally{
          slidesBtn.textContent='📊 Generate Google Slides';slidesBtn.disabled=false;
        }
      },{variant:'primary',size:'lg'});
      slidesBtn.style.flex='1';
      actionRow.append(pdfBtn,slidesBtn);
      content.appendChild(actionRow);
      const{close:closeModal}=coreModal('Universal Report Builder',content,{width:'850px',maxWidth:'95vw'});
    }
    function toolExportAgencyReport(clientData,agencySettings){
      const generateDynamicTable=(tableData)=>{
        if(!tableData||!tableData.headers||tableData.headers.length===0)return'';
        let html='<table><thead><tr>';
        tableData.headers.forEach(h=>{
          html+=`<th>${h}</th>`;
        });
        html+='</tr></thead><tbody>';
        if(tableData.rows.length===0){
          html+=`<tr><td colspan="${tableData.headers.length}" style="text-align:center; padding: 20px; color: #64748B; font-style: italic;">No data provided.</td></tr>`;
        }else{
          tableData.rows.forEach(row=>{
            html+='<tr>';row.forEach(val=>{
              if(val.startsWith('http')||val.startsWith('/')){
                html+=`<td style="word-break: break-all; max-width: 200px;"><a href="${val}" target="_blank" style="color: var(--theme-color); text-decoration: none;">${val.length>50?val.substring(0,
                47)+'...':val}</a></td>`;
              }else{
                html+=`<td>${val}</td>`;
              }
            });html+='</tr>';
          });
        }
        html+='</tbody></table>';
        return html;
      }
      ;
      const hex=clientData.themeColor.replace('#','');
      const r=parseInt(hex.substring(0,2),16);
      const g=parseInt(hex.substring(2,4),16);
      const b=parseInt(hex.substring(4,6),16);
      const themeLight=`rgba(${r}, ${g}, ${b}, 0.1)`;
      let dynamicContentHTML='';
      if(clientData.textSections){
        clientData.textSections.forEach(sec=>{
          dynamicContentHTML+=`
        <div class="page">
          <div class="page-header-band"></div>
          ${sec.title?`<h2 class="section-title">${sec.title}</h2>`:''}
          ${sec.content?`<div class="summary-box" style="white-space: pre-wrap; background: white;">${sec.content}</div>`:''}
          <div class="page-footer"><span>${clientData.clientName} — Report</span><span>${agencySettings.agencyName}</span></div>
        </div>
      `;
        });
      }
      if(clientData.tableSections){
        clientData.tableSections.forEach(tbl=>{
          dynamicContentHTML+=`
        <div class="page">
          <div class="page-header-band"></div>
          ${tbl.title?`<h2 class="section-title">${tbl.title}</h2>`:''}
          ${tbl.description?`<div class="summary-box" style="margin-bottom: 24px; padding: 16px 20px; background: white;"><strong style="color: var(--text-main); font-size: 14px; margin-bottom: 8px; display: block;">💡 Insights & Summary:</strong>${tbl.description}</div>`:''}
          ${generateDynamicTable(tbl.data)
          }
          <div class="page-footer"><span>${clientData.clientName} — Report</span><span>${agencySettings.agencyName}</span></div>
        </div>
      `;
        });
      }
      const htmlContent=`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Report - ${clientData.clientName}</title>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
      <style>
        :root {
          --theme-color: ${clientData.themeColor};
          --theme-light: ${themeLight};
          --text-main: #1E293B;
          --text-muted: #64748B;
          --border: #E2E8F0;
          --bg-light: #F8FAFC;
        }
        body { font-family: 'Inter', sans-serif; color: var(--text-main); margin: 0; padding: 0; background: #ffffff; line-height: 1.6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        @page { size: A4; margin: 0; }
        .page { position: relative; width: 210mm; min-height: 297mm; padding: 30mm 20mm 20mm 20mm; box-sizing: border-box; page-break-after: always; margin: 0 auto; background: white; }
        .page:last-child { page-break-after: auto; }
        .cover-page { padding: 0; display: flex; flex-direction: column; background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: white; position: relative; overflow: hidden; }
        .cover-bg-shape { position: absolute; top: -10%; right: -10%; width: 500px; height: 500px; border-radius: 50%; background: var(--theme-color); opacity: 0.15; filter: blur(40px); }
        .cover-content { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 0 40mm; position: relative; z-index: 2; }
        .cover-logo { max-width: 250px; max-height: 100px; margin-bottom: 60px; filter: brightness(0) invert(1); }
        .cover-subtitle { font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; color: var(--theme-color); margin-bottom: 16px; }
        .cover-title { font-size: 48px; font-weight: 800; margin-bottom: 16px; line-height: 1.1; letter-spacing: -1px; }
        .cover-domain { font-size: 20px; font-weight: 500; color: #94A3B8; margin-bottom: 60px; }
        .cover-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding-top: 40px; border-top: 1px solid rgba(255,255,255,0.1); }
        .meta-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #64748B; margin-bottom: 8px; font-weight: 700; }
        .meta-value { font-size: 16px; font-weight: 500; color: white; }
        .page-header-band { position: absolute; top: 0; left: 0; width: 100%; height: 8mm; background: var(--theme-color); }
        .section-title { font-size: 24px; font-weight: 800; color: var(--text-main); margin-top: 0; margin-bottom: 24px; letter-spacing: -0.5px; display: flex; align-items: center; gap: 12px; }
        .section-title::before { content: ''; display: block; width: 6px; height: 24px; background: var(--theme-color); border-radius: 4px; }
        h3 { font-size: 16px; font-weight: 700; margin-top: 32px; margin-bottom: 16px; color: var(--text-main); border-bottom: 2px solid var(--border); padding-bottom: 8px; }
        .summary-box { background: var(--bg-light); padding: 24px; border-radius: 12px; border: 1px solid var(--border); border-left: 4px solid var(--theme-color); font-size: 13px; white-space: pre-wrap; margin-bottom: 30px; }
        table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 32px; font-size: 11px; border-radius: 8px; overflow: hidden; border: 1px solid var(--border); }
        th { background: var(--bg-light); color: var(--text-muted); text-align: left; padding: 12px 16px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; font-size: 10px; border-bottom: 1px solid var(--border); }
        td { padding: 12px 16px; border-bottom: 1px solid var(--border); color: var(--text-main); }
        tr:last-child td { border-bottom: none; }
        tbody tr:nth-child(even) { background: #F8FAFC; }
        .page-footer { position: absolute; bottom: 15mm; left: 20mm; right: 20mm; display: flex; justify-content: space-between; font-size: 9px; color: #94A3B8; font-weight: 500; border-top: 1px solid var(--border); padding-top: 10px; }
        @media screen { body { background: #E2E8F0; padding: 40px 0; } .page { box-shadow: 0 10px 30px rgba(0,0,0,0.1); border-radius: 4px; margin-bottom: 40px; } }
      </style>
    </head>
    <body>
      <div class="page cover-page">
        <div class="cover-bg-shape"></div>
        <div class="cover-content">
          ${agencySettings.agencyLogoUrl?`<img src="${agencySettings.agencyLogoUrl}" class="cover-logo" alt="${agencySettings.agencyName}">`:`<h2 style="font-size:24px; margin-bottom:60px;">${agencySettings.agencyName}</h2>`}
          <div class="cover-subtitle">Performance Report</div>
          <div class="cover-title">${clientData.clientName}</div>
          <div class="cover-domain">${clientData.domain}</div>
          <div class="cover-meta-grid">
            <div><div class="meta-label">Report Period</div><div class="meta-value">${clientData.dateRange}</div></div>
            <div><div class="meta-label">Generated On</div><div class="meta-value">${clientData.reportDate}</div></div>
          </div>
        </div>
      </div>

      ${dynamicContentHTML}

      <script>window.onload = () => { setTimeout(() => { window.print(); }, 800); };</script>
    </body>
    </html>
  `;
      const blob=new Blob([htmlContent],{type:'text/html'});
      const url=URL.createObjectURL(blob);
      if(chrome.tabs&&chrome.tabs.create){
        chrome.tabs.create({url:url});
      }else{
        window.open(url,'_blank');
      }
    }
    function toolLinkBuildingChecklist(){
      const content=GDI.createElement('div');
      const checklist=[{category:'Phase 1: Research & Prospecting',items:['Client Familiarization: Understand industry, goals, budget, and competitors.','Keyword Research: Find 100+ keywords using Ahrefs, SEMrush, or Keyword Planner.',
      'Link Prospecting: Find sites and check metrics (DA, DR, Organic Traffic).','Filter with PBN Buster: Mark PBNs in the Filtered Tracker.','Remove Duplicates: Ensure no site is contacted twice.',
      'The Eye Test: Manually check for red flags (bad design, grammar, no "About" page).']},{category:'Phase 2: Outreach',items:['Find Emails: Use Hunter.io, Contact pages, or LinkedIn.',
      'Create Drafts: Write highly personalized emails (No copy-pasting!).','Send Outreach: Send emails personally, one at a time.','Follow-Up: Send polite follow-ups after 2-3 days if no reply (Max 2-3 times).']},
      {category:'Phase 3 & 4: Negotiation & Approval',items:['Check Database: Search Linktool Database for price history upon webmaster reply.','Negotiate Price: Haggle below Linktool price, or aim for 50% if not in database.',
      'Update Personal Tracker: Log website, contact, metrics, and negotiation outcome.','Manager Review: Verify metrics are still good and site wasn\'t used before.','Propose to Manager: Present metrics, agreed price, and get final approval.']},
      {category:'Phase 5: Content Creation',items:['Article Request: Submit brief to content team with keywords and guidelines.','Double Check #1: Verify website is still relevant to the client account.',
      'Double Check #2: Final verify that the website hasn\'t been used before.','Publish Article: Send approved article to webmaster and ask for publication date.','Check Responsiveness: Send gentle follow-up if webmaster goes quiet for 1-2 days.']
      },{category:'Phase 6 & 7: Payment & Completion',items:['Payment Processing: Send payment request and forward invoice to Webmaster.','Update Expenses: Log transaction in the Link Building Expenses tracker.',
      'Update Linktool Database: Record new website, final price, and publication date.','Deadline Check: Ensure the account is on track (ask for help early if not!).','Completion: Report to Manager In-Charge and mark Workload Tracker as DONE. 🎉']
      },];
      content.appendChild(GDI.createToolHeader('🔗 SOP Link Building Process','Track your 7-Phase Outreach & Placement Campaign.'));
      const progressSection=GDI.createElement('div',{styles:{marginBottom:'20px'}});
      const progressLabel=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',marginBottom:'8px',fontSize:DT.typography.sizes.base},children:[GDI.createElement('span',
      {styles:{fontWeight:DT.typography.weights.semibold,color:'var(--gdi-text-primary)'},text:'Campaign Progress'}),GDI.createElement('span',{attrs:{id:'lb-progress-text'},styles:{fontWeight:DT.typography.weights.bold,
      color:window.DESIGN_TOKENS.colors.primary},text:'0% Complete'}),],});
      const{container:progressBar,fill:progressFill}=GDI.createProgressBar(0,window.DESIGN_TOKENS.colors.primary,10);
      progressSection.appendChild(progressLabel);
      progressSection.appendChild(progressBar);
      content.appendChild(progressSection);
      chrome.storage.local.get(['linkBuildingChecklist'],(result)=>{
        const savedState=result.linkBuildingChecklist||{};const checklistContainer=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'16px'},});checklist.forEach((cat,
        catIndex)=>{
          const catSection=GDI.createSection(cat.category,[GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',gap:'6px'},children:cat.items.map((item,itemIndex)=>{
            const key=`lb-${catIndex}-${itemIndex}`;const checked=savedState[key]||false;const label=GDI.createElement('label',{styles:{display:'flex',alignItems:'center',gap:'10px',padding:'10px 14px',
            background:checked?'var(--gdi-success-light)':'var(--gdi-surface)',border:`1px solid ${checked?'var(--gdi-success)':'var(--gdi-border)'}`,borderRadius:window.DESIGN_TOKENS.radii.md,
            cursor:'pointer',transition:`all ${DT.transitions.fast}`,},});const checkbox=GDI.createElement('input',{attrs:{type:'checkbox','data-key':key},styles:{cursor:'pointer',width:'16px',
            height:'16px',accentColor:window.DESIGN_TOKENS.colors.success}});checkbox.checked=checked;const textSpan=GDI.createElement('span',{styles:{flex:'1',fontSize:DT.typography.sizes.base,
            color:checked?'var(--gdi-text-muted)':'var(--gdi-text-primary)',textDecoration:checked?'line-through':'none',},text:item,});label.appendChild(checkbox);label.appendChild(textSpan);label.addEventListener('change',
            ()=>{
              const allCheckboxes=content.querySelectorAll('input[type="checkbox"]');const state={};let totalChecked=0;allCheckboxes.forEach(cb=>{
                state[cb.dataset.key]=cb.checked;if(cb.checked)totalChecked++;
              });chrome.storage.local.set({linkBuildingChecklist:state});const total=allCheckboxes.length;const percent=total>0?Math.round((totalChecked/total)*100):0;progressFill.style.width=`${percent}%`;const progressText=content.querySelector('#lb-progress-text')
              ;if(progressText)progressText.textContent=`${totalChecked}/${total} steps (${percent}%)`;if(checkbox.checked){
                label.style.background='var(--gdi-success-light)';label.style.borderColor='var(--gdi-success)';textSpan.style.textDecoration='line-through';textSpan.style.color='var(--gdi-text-muted)';
              }else{
                label.style.background='var(--gdi-surface)';label.style.borderColor='var(--gdi-border)';textSpan.style.textDecoration='none';textSpan.style.color='var(--gdi-text-primary)';
              }
            });return label;
          }),}),]);checklistContainer.appendChild(catSection);
        });content.appendChild(checklistContainer);const allCheckboxes=content.querySelectorAll('input[type="checkbox"]');let totalChecked=0;allCheckboxes.forEach(cb=>{
          if(cb.checked)totalChecked++;
        });const percent=allCheckboxes.length>0?Math.round((totalChecked/allCheckboxes.length)*100):0;progressFill.style.width=`${percent}%`;const initProgressText=content.querySelector('#lb-progress-text');if(initProgressText)initProgressText.textContent=`${totalChecked}/${allCheckboxes.length} steps (${percent}%)`;const btnRow=GDI.createElement('div',
        {styles:{display:'flex',gap:'10px',marginTop:'16px'}});btnRow.appendChild(GDI.createButton('🔄 Reset Workflow',()=>{
          if(confirm('Clear your link building progress?')){
            content.querySelectorAll('input[type="checkbox"]').forEach(cb=>{
              cb.checked=false;cb.dispatchEvent(new Event('change',{bubbles:true}));
            });chrome.storage.local.remove('linkBuildingChecklist');GDI.showNotification('✅ Progress reset!','success');
          }
        },{variant:'danger'}));btnRow.appendChild(GDI.createButton('📤 Export Checklist',()=>{
          const state={};let checkedNum=0,totalNum=0;content.querySelectorAll('input[type="checkbox"]').forEach(cb=>{
            state[cb.dataset.key]=cb.checked;totalNum++;if(cb.checked)checkedNum++;
          });const report=`SOP Link Building Campaign Workflow\n ${'='.repeat(40)}\nDate: ${new Date().toLocaleDateString()}\nProgress: ${checkedNum}/${totalNum} (${Math.round(checkedNum/totalNum*100)}%)\n\n`+checklist.map((cat,
          catIdx)=>`${cat.category}\n ${'-'.repeat(30)}\n ${cat.items.map((item,itemIdx)=>`[${state[`lb-${catIdx}-${itemIdx}`]?'x':' '}] ${item}`).join('\n')}`).join('\n\n');const blob=new Blob([report],
          {type:'text/plain'});const blobUrl=URL.createObjectURL(blob);const a=GDI.createElement('a');a.href=blobUrl;a.download=`sop-link-building-process-${new Date().toISOString().split('T')[0]}.txt`;a.click();URL.revokeObjectURL(blobUrl);GDI.showNotification('✅ Exported successfully!',
          'success');
        },{variant:'secondary'}));content.appendChild(btnRow);
      });
      const{close}=coreModal('Link Building Checklist',content,{width:'700px'});
    }
    function toolCoreAuditsDashboard(){
      const here=coreHttp(location.href)||coreHttp(document.baseURI);if(!here){GDI.showNotification('Open an HTTP or HTTPS webpage first.','warning');return;}
      const q=encodeURIComponent(here.href),items=[['PageSpeed Insights','Performance and Core Web Vitals','https://pagespeed.web.dev/report?url='+q],['Rich Results Test','Google structured data eligibility','https://search.google.com/test/rich-results?url='+q],['Schema Validator','Schema markup validation','https://validator.schema.org/#url='+q],['Robots.txt','View crawling directives',here.origin+'/robots.txt'],['Sitemap.xml','Open conventional sitemap path',here.origin+'/sitemap.xml']];
      const root=coreEl('div',null,'gdi-core-studio'),rows=items.map(([name,desc,url])=>{const c=coreCheck(name,true);const link=coreEl('a','Open in new tab','',{href:url,target:'_blank',rel:'noopener noreferrer'});return {c,url,row:coreCard('',coreRow(c.wrap,link),coreNote(desc))};});
      root.append(coreNote('Select the external checks you need. These tools receive the current page URL; no checks run until you open them.'),coreEl('div',here.href,'cs-output'),...rows.map(r=>r.row),coreRow(coreButton('Open selected checks',()=>{let opened=0;for(const r of rows.filter(r=>r.c.el.checked)){const w=window.open(r.url,'_blank');if(w){try{w.opener=null;}catch{}opened++;}}GDI.showNotification(opened?`Opened ${opened} tabs. Browser may block additional tabs.`:'No tabs opened. Select checks or allow popups.',opened?'info':'warning');},true),coreButton('Deep sitemap search',()=>toolCheckSitemap())));coreModal('Core Audit Center',root,{width:'860px'});
    }
    function toolDatabaseImporter(){
      window.open(chrome.runtime.getURL('database.html'),'_blank');
    }
    function toolHtmlCleaner(){
      const DEFAULT_BASE_URL=document.baseURI||location.href;
      const MAX_LIVE_CHARS=500000;
      const VOID_TAGS=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
      const RAW_TEXT_TAGS=new Set(['pre','textarea','script','style']);
      const BLOCK_TAGS=new Set(['address','article','aside','blockquote','body','canvas','dd','div','dl','dt','fieldset','figcaption','figure','footer','form','h1','h2','h3','h4','h5','h6',
      'header','hr','html','li','main','nav','ol','p','pre','section','table','tbody','td','tfoot','th','thead','tr','ul','video']);
      const TRACKING_PARAMS=new Set(['fbclid','gclid','dclid','msclkid','mc_cid','mc_eid','_ga','_gl','igshid','vero_conv','vero_id']);
      let lastResult=null;
      let liveTimer=null;
      let activeRightTab='preview';
      const content=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',height:'86vh',minHeight:'600px',overflow:'hidden',background:'var(--gdi-surface)'}});
      content.appendChild(GDI.createToolHeader('🧹 HTML Cleaner & Safe Preview Pro','Sanitize, normalize, format, minify, compare, and preview HTML without executing pasted scripts.','var(--gdi-primary-gradient)'));
      const toolbar=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap',alignItems:'center',padding:'0 14px 10px',flexShrink:'0'}});
      const presetSafeBtn=GDI.createButton('🛡 Safe Clean',()=>applyPreset('safe'),{variant:'primary',size:'sm',fullWidth:false});
      const presetContentBtn=GDI.createButton('📝 Content Clean',()=>applyPreset('content'),{variant:'secondary',size:'sm',fullWidth:false});
      const presetLightBtn=GDI.createButton('🪶 Light Clean',()=>applyPreset('light'),{variant:'secondary',size:'sm',fullWidth:false});
      const loadSelectionBtn=GDI.createButton('✂ Load Selection',loadSelection,{variant:'secondary',size:'sm',fullWidth:false});
      const loadPageBtn=GDI.createButton('🌐 Load Page Body',loadPageBody,{variant:'secondary',size:'sm',fullWidth:false});
      const clearBtn=GDI.createButton('✕ Clear',()=>{
        inputArea.value='';outputArea.value='';lastResult=null;renderStats(null);updatePreviewFrame('');updateInputStats();
      },{variant:'secondary',size:'sm',fullWidth:false});
      toolbar.append(presetSafeBtn,presetContentBtn,presetLightBtn,loadSelectionBtn,loadPageBtn,clearBtn);
      content.appendChild(toolbar);
      const optionsCard=GDI.createElement('section',{styles:{margin:'0 14px 10px',padding:'10px',flexShrink:'0',border:'1px solid var(--gdi-border)',borderRadius:window.DESIGN_TOKENS?.radii?.lg||'12px',
      background:'var(--gdi-surface-secondary)'}});
      const optionsHeader=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',marginBottom:'8px'}});
      optionsHeader.append(GDI.createElement('strong',{styles:{fontSize:'10px',color:'var(--gdi-text-primary)'},text:'⚙️ Cleaning Options'}),GDI.createElement('span',{styles:{fontSize:'8px',
      color:'var(--gdi-text-muted)'},text:'Live preview is sandboxed regardless of these options.'}));
      const optionsGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'6px'}});
      const opt={};
      [['unsafe','Remove unsafe HTML',true],['scripts','Strip scripts/embeds',true],['styles','Strip inline styles',true],['styleTags','Strip <style>/<link CSS>',true],['classes','Strip classes/IDs',
      false],['dataAttrs','Strip data-* attrs',false],['comments','Strip comments',true],['empty','Strip empty tags',true],['images','Strip images/SVG',false],['links','Unlink anchors',false],
      ['fixUrls','Resolve relative URLs',true],['tracking','Remove tracking params',false],['blankRel','Harden target=_blank',true],['wrapper','Keep document wrapper',false]].forEach(([key,
      label,checked])=>{
        opt[key]=makeCheck(label,checked);optionsGrid.appendChild(opt[key].wrap);
      });
      const baseRow=GDI.createElement('div',{styles:{display:'flex',gap:'7px',alignItems:'center',marginTop:'8px',flexWrap:'wrap'}});
      const baseLabel=GDI.createElement('span',{styles:{flexShrink:'0',fontSize:'9px',fontWeight:'900',color:'var(--gdi-text-secondary)'},text:'Base URL'});
      const baseInput=document.createElement('input');
      baseInput.type='url';
      baseInput.value=DEFAULT_BASE_URL;
      baseInput.placeholder='https://example.com/path/page.html';
      baseInput.style.cssText=['flex:1 1 360px','min-width:200px','padding:7px 8px','border:1px solid var(--gdi-border)','border-radius:7px','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
      'font:600 9px ui-monospace,SFMono-Regular,Menlo,monospace','outline:none'].join(';');
      baseRow.append(baseLabel,baseInput);
      optionsCard.append(optionsHeader,optionsGrid,baseRow);
      content.appendChild(optionsCard);
      const editorGrid=GDI.createElement('div',{styles:{display:'grid',gridTemplateColumns:'repeat(2,minmax(320px,1fr))',gap:'10px',flex:'1',minHeight:'0',overflow:'hidden',padding:'0 14px'}});
      const sourcePanel=buildPanel('📝 Raw HTML');
      const sourceMeta=GDI.createElement('div',{styles:{display:'flex',gap:'8px',flexWrap:'wrap',marginLeft:'auto',fontSize:'8px',color:'var(--gdi-text-muted)'}});
      sourcePanel.header.appendChild(sourceMeta);
      const inputArea=document.createElement('textarea');
      inputArea.placeholder='Paste HTML here…';
      inputArea.spellcheck=false;
      inputArea.wrap='off';
      inputArea.style.cssText=editorTextareaStyle();
      sourcePanel.body.appendChild(inputArea);
      const rightPanel=buildPanel('');
      const rightTabs=GDI.createElement('div',{styles:{display:'flex',gap:'3px',alignItems:'center'}});
      const cleanedTabBtn=makeTabButton('code','⌨ Cleaned Code');
      const previewTabBtn=makeTabButton('preview','👁 Preview');
      rightTabs.append(cleanedTabBtn,previewTabBtn);
      rightPanel.header.appendChild(rightTabs);
      const outputArea=document.createElement('textarea');
      outputArea.readOnly=true;
      outputArea.spellcheck=false;
      outputArea.wrap='off';
      outputArea.style.cssText=editorTextareaStyle();
      const previewWrap=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',flex:'1',minHeight:'0',overflow:'hidden'}});
      const previewNotice=GDI.createElement('div',{styles:{flexShrink:'0',padding:'6px 8px',borderBottom:'1px solid var(--gdi-border)',background:'var(--gdi-primary-light)',color:'var(--gdi-primary)',
      fontSize:'8px',fontWeight:'800',lineHeight:'1.4'},text:'🔒 Sandboxed preview: scripts, forms, popups, top navigation, objects, and nested frames are blocked.'});
      const previewFrame=document.createElement('iframe');
      previewFrame.setAttribute('sandbox','');
      previewFrame.setAttribute('referrerpolicy','no-referrer');
      previewFrame.title='Cleaned HTML preview';
      previewFrame.style.cssText=['flex:1','width:100%','min-height:0','border:0','background:#fff'].join(';');
      previewWrap.append(previewNotice,previewFrame);
      rightPanel.body.append(outputArea,previewWrap);
      editorGrid.append(sourcePanel.panel,rightPanel.panel);
      content.appendChild(editorGrid);
      const bottomBar=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',flexWrap:'wrap',padding:'10px 14px 12px',flexShrink:'0'}});
      const statsRow=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap',alignItems:'center'}});
      const actions=GDI.createElement('div',{styles:{display:'flex',gap:'6px',flexWrap:'wrap',alignItems:'center'}});
      const formatBtn=GDI.createButton('✨ Clean & Format',()=>runClean('pretty',true),{variant:'primary',size:'sm',fullWidth:false});
      const minifyBtn=GDI.createButton('📦 Clean & Minify',()=>runClean('minified',true),{variant:'secondary',size:'sm',fullWidth:false});
      const replaceSourceBtn=GDI.createButton('↩ Replace Source',()=>{
        if(!outputArea.value){
          toast('Nothing has been cleaned yet.','warning');return;
        }
        inputArea.value=outputArea.value;updateInputStats();scheduleLiveClean();toast('Source replaced with cleaned HTML.','info');
      },{variant:'secondary',size:'sm',fullWidth:false});
      const copyBtn=GDI.createButton('📋 Copy',copyOutput,{variant:'secondary',size:'sm',fullWidth:false});
      const downloadBtn=GDI.createButton('⬇ HTML',downloadOutput,{variant:'secondary',size:'sm',fullWidth:false});
      actions.append(formatBtn,minifyBtn,replaceSourceBtn,copyBtn,downloadBtn);
      bottomBar.append(statsRow,actions);
      content.appendChild(bottomBar);
      function buildPanel(title){
        const panel=GDI.createElement('section',{styles:{display:'flex',flexDirection:'column',minWidth:'0',minHeight:'0',overflow:'hidden',border:'1px solid var(--gdi-border)',borderRadius:window.DESIGN_TOKENS?.radii?.lg||'12px',
        background:'var(--gdi-surface)'}});
        const header=GDI.createElement('div',{styles:{display:'flex',justifyContent:'space-between',gap:'8px',alignItems:'center',minHeight:'34px',padding:'6px 9px',flexShrink:'0',borderBottom:'1px solid var(--gdi-border)',
        background:'var(--gdi-surface-secondary)'}});
        if(title){
          header.appendChild(GDI.createElement('strong',{styles:{fontSize:'9px',color:'var(--gdi-text-secondary)'},text:title}));
        }
        const body=GDI.createElement('div',{styles:{display:'flex',flexDirection:'column',flex:'1',minHeight:'0',overflow:'hidden'}});
        panel.append(header,body);
        return{panel,header,body};
      }
      function editorTextareaStyle(){
        return['flex:1','width:100%','min-height:0','box-sizing:border-box','padding:11px','resize:none','border:0','outline:none','background:var(--gdi-surface)','color:var(--gdi-text-primary)',
        'font:11px/1.55 ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace','tab-size:2','white-space:pre','overflow:auto'].join(';');
      }
      function makeCheck(label,checked){
        const wrap=GDI.createElement('label',{styles:{display:'flex',alignItems:'center',gap:'6px',minWidth:'0',padding:'6px 7px',border:'1px solid var(--gdi-border)',borderRadius:'7px',background:'var(--gdi-surface)',
        color:'var(--gdi-text-secondary)',fontSize:'8px',fontWeight:'800',cursor:'pointer'}});
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=Boolean(checked);
        input.style.accentColor='var(--gdi-primary)';
        const text=document.createElement('span');
        text.textContent=label;
        wrap.append(input,text);
        return{wrap,input};
      }
      function makeTabButton(id,label){
        const button=document.createElement('button');
        button.type='button';
        button.dataset.tab=id;
        button.textContent=label;
        button.style.cssText=['padding:5px 8px','border:1px solid transparent','border-radius:6px','background:transparent','color:var(--gdi-text-secondary)','font:800 8px system-ui,sans-serif',
        'cursor:pointer'].join(';');
        button.addEventListener('click',()=>{
          activeRightTab=id;renderRightTab();
        });
        return button;
      }
      function statPill(label,value,tone='default'){
        const colors={default:['var(--gdi-surface-secondary)','var(--gdi-text-secondary)'],success:['var(--gdi-success-light)','var(--gdi-success)'],warning:['var(--gdi-warning-light)','var(--gdi-warning)'],
        error:['var(--gdi-error-light)','var(--gdi-error)']};
        const pair=colors[tone]||colors.default;
        return GDI.createElement('span',{styles:{padding:'4px 7px',borderRadius:'999px',background:pair[0],color:pair[1],fontSize:'8px',fontWeight:'900'},text:`${label}: ${value}`});
      }
      function toast(message,type='info'){
        GDI.showNotification?.(message,type);
      }
      function applyPreset(name){
        const presets={safe:{unsafe:true,scripts:true,styles:true,styleTags:true,classes:false,dataAttrs:false,comments:true,empty:true,images:false,links:false,fixUrls:true,tracking:false,
        blankRel:true,wrapper:false},content:{unsafe:true,scripts:true,styles:true,styleTags:true,classes:true,dataAttrs:true,comments:true,empty:true,images:false,links:false,fixUrls:true,
        tracking:true,blankRel:true,wrapper:false},light:{unsafe:true,scripts:true,styles:false,styleTags:false,classes:false,dataAttrs:false,comments:false,empty:false,images:false,links:false,
        fixUrls:false,tracking:false,blankRel:true,wrapper:false}};
        const preset=presets[name];
        if(!preset)return;
        Object.entries(preset).forEach(([key,value])=>{
          if(opt[key]){
            opt[key].input.checked=Boolean(value);
          }
        });
        scheduleLiveClean();
        toast(`${name[0].toUpperCase()+name.slice(1)} preset applied.`,'info');
      }
      function loadSelection(){
        const selection=window.getSelection()?.toString()||'';
        if(!selection.trim()){
          toast('No page text is currently selected.','warning');
          return;
        }
        inputArea.value=`<p>${escapeText(selection)}</p>`;
        updateInputStats();
        runClean('pretty',false);
        toast('Loaded selected text as escaped HTML content.','success');
      }
      function loadPageBody(){
        if(!document.body){
          toast('The current page body is unavailable.','error');
          return;
        }
        const clone=document.body.cloneNode(true);
        clone.querySelectorAll('#gdi-root, #gdi-overlay, [data-gdi-extension], script[src^="chrome-extension://"]').forEach(node=>node.remove());
        inputArea.value=clone.innerHTML;
        baseInput.value=document.baseURI||location.href;
        updateInputStats();
        runClean('pretty',false);
        toast('Loaded the current page body HTML.','success');
      }
      function getOptions(){
        return{unsafe:opt.unsafe.input.checked,scripts:opt.scripts.input.checked,styles:opt.styles.input.checked,styleTags:opt.styleTags.input.checked,classes:opt.classes.input.checked,dataAttrs:opt.dataAttrs.input.checked,
        comments:opt.comments.input.checked,empty:opt.empty.input.checked,images:opt.images.input.checked,links:opt.links.input.checked,fixUrls:opt.fixUrls.input.checked,tracking:opt.tracking.input.checked,
        blankRel:opt.blankRel.input.checked,wrapper:opt.wrapper.input.checked,baseUrl:normalizeBaseUrl(baseInput.value)};
      }
      function normalizeBaseUrl(value){
        try{
          return new URL(String(value||DEFAULT_BASE_URL),DEFAULT_BASE_URL).href;
        }catch(error){
          return DEFAULT_BASE_URL;
        }
      }
      function cleanHtml(raw){
        const source=String(raw||'');
        const options=getOptions();
        const parser=new DOMParser();
        const doc=parser.parseFromString(source,'text/html');
        const stats={inputChars:source.length,inputElements:doc.querySelectorAll('*').length,inputAttributes:countAttributes(doc),removedElements:0,removedAttributes:0,removedComments:0,unwrappedLinks:0,
        rewrittenUrls:0,removedUnsafeUrls:0,trackingParamsRemoved:0,emptyRemoved:0};
        if(options.scripts){
          removeMatches(doc,'script,iframe,object,embed,noscript,applet',stats);
        }
        if(options.styleTags){
          removeMatches(doc,'style,link[rel~="stylesheet"]',stats);
        }
        if(options.images){
          removeMatches(doc,'img,picture,svg,canvas',stats);
        }
        if(options.comments){
          const walker=doc.createTreeWalker(doc,NodeFilter.SHOW_COMMENT);
          const comments=[];
          let current;
          while((current=walker.nextNode())){
            comments.push(current);
          }
          comments.forEach(comment=>{
            comment.remove();stats.removedComments+=1;
          });
        }
        Array.from(doc.querySelectorAll('*')).forEach(element=>{
          Array.from(element.attributes).forEach(attribute=>{
            const name=attribute.name.toLowerCase();if(options.unsafe&&(name.startsWith('on')||name==='srcdoc')){
              element.removeAttribute(attribute.name);stats.removedAttributes+=1;return;
            }
            if(options.styles&&name==='style'){
              element.removeAttribute(attribute.name);stats.removedAttributes+=1;return;
            }
            if(options.classes&&(name==='class'||name==='id')){
              element.removeAttribute(attribute.name);stats.removedAttributes+=1;return;
            }
            if(options.dataAttrs&&name.startsWith('data-')){
              element.removeAttribute(attribute.name);stats.removedAttributes+=1;return;
            }
            if(options.unsafe&&(name==='contenteditable'||name==='spellcheck'||name==='nonce')){
              element.removeAttribute(attribute.name);stats.removedAttributes+=1;
            }
          });
        });
        sanitizeAndRewriteUrls(doc,options,stats);
        if(options.blankRel){
          doc.querySelectorAll('a[target="_blank"]').forEach(anchor=>{
            const relTokens=new Set(String(anchor.getAttribute('rel')||'').split(/\s+/).map(value=>value.trim().toLowerCase()).filter(Boolean));relTokens.add('noopener');relTokens.add('noreferrer');anchor.setAttribute('rel',
            Array.from(relTokens).join(' '));
          });
        }
        if(options.links){
          Array.from(doc.querySelectorAll('a')).forEach(anchor=>{
            anchor.replaceWith(...Array.from(anchor.childNodes));stats.unwrappedLinks+=1;
          });
        }
        if(options.empty){
          removeEmptyNodes(doc,stats);
        }
        const bodyHtml=doc.body.innerHTML;
        const compactHtml=options.wrapper?serializeDocument(doc,false):serializeChildren(doc.body,false);
        const prettyHtml=options.wrapper?serializeDocument(doc,true):serializeChildren(doc.body,true);
        stats.outputElements=doc.querySelectorAll('*').length;
        stats.outputAttributes=countAttributes(doc);
        stats.outputChars=compactHtml.length;
        return{doc,bodyHtml,prettyHtml,compactHtml,stats,options};
      }
      function removeMatches(doc,selector,stats){
        Array.from(doc.querySelectorAll(selector)).forEach(node=>{
          node.remove();stats.removedElements+=1;
        });
      }
      function countAttributes(doc){
        return Array.from(doc.querySelectorAll('*')).reduce((sum,element)=>sum+element.attributes.length,0);
      }
      function sanitizeAndRewriteUrls(doc,options,stats){
        const urlAttributes=[['a','href'],['area','href'],['img','src'],['script','src'],['iframe','src'],['source','src'],['video','src'],['video','poster'],['audio','src'],['track','src'],
        ['link','href'],['form','action'],['button','formaction'],['input','formaction'],['blockquote','cite'],['q','cite']];
        urlAttributes.forEach(([selector,attribute])=>{
          doc.querySelectorAll(`${selector}[${attribute}]`).forEach(element=>{
            const raw=element.getAttribute(attribute);if(!raw)return;const result=cleanUrlValue(raw,element.tagName.toLowerCase(),attribute,options);if(!result.value){
              if(options.unsafe&&result.unsafe){
                element.removeAttribute(attribute);stats.removedAttributes+=1;stats.removedUnsafeUrls+=1;
              }
              return;
            }
            if(result.value!==raw){
              element.setAttribute(attribute,result.value);stats.rewrittenUrls+=1;stats.trackingParamsRemoved+=result.trackingRemoved;
            }
          });
        });
        doc.querySelectorAll('[srcset]').forEach(element=>{
          const raw=element.getAttribute('srcset');if(!raw)return;const candidates=parseSrcset(raw);const cleaned=[];candidates.forEach(candidate=>{
            const result=cleanUrlValue(candidate.url,element.tagName.toLowerCase(),'srcset',options);if(!result.value){
              if(result.unsafe){
                stats.removedUnsafeUrls+=1;
              }
              return;
            }
            cleaned.push(`${result.value}${candidate.descriptor?` ${candidate.descriptor}`:''}`);stats.trackingParamsRemoved+=result.trackingRemoved;
          });const next=cleaned.join(', ');if(!next&&options.unsafe){
            element.removeAttribute('srcset');stats.removedAttributes+=1;
          }else if(next&&next!==raw){
            element.setAttribute('srcset',next);stats.rewrittenUrls+=1;
          }
        });
      }
      function cleanUrlValue(raw,tagName,attribute,options){
        const trimmed=String(raw||'').trim();
        if(!trimmed){
          return{value:'',unsafe:false,trackingRemoved:0};
        }
        if(trimmed.startsWith('#')){
          return{value:trimmed,unsafe:false,trackingRemoved:0};
        }
        const lower=trimmed.toLowerCase();
        if(lower.startsWith('javascript:')||lower.startsWith('vbscript:')){
          return{value:options.unsafe?'':trimmed,unsafe:true,trackingRemoved:0};
        }
        if(lower.startsWith('data:')){
          const safeImageData=['img','source'].includes(tagName)&&/^data:image\/(?:png|jpe?g|gif|webp|avif);/i.test(trimmed);
          return{value:options.unsafe&&!safeImageData?'':trimmed,unsafe:!safeImageData,trackingRemoved:0};
        }
        if(lower.startsWith('mailto:')||lower.startsWith('tel:')){
          return{value:trimmed,unsafe:false,trackingRemoved:0};
        }
        let resolved=trimmed;
        if(options.fixUrls){
          try{
            resolved=new URL(trimmed,options.baseUrl).href;
          }catch(error){
            return{value:options.unsafe?'':trimmed,unsafe:true,trackingRemoved:0};
          }
        }
        let trackingRemoved=0;
        if(options.tracking){
          try{
            const url=new URL(resolved,options.baseUrl);
            Array.from(url.searchParams.keys()).forEach(key=>{
              const lowerKey=key.toLowerCase();if(lowerKey.startsWith('utm_')||TRACKING_PARAMS.has(lowerKey)){
                url.searchParams.delete(key);trackingRemoved+=1;
              }
            });
            resolved=url.href;
          }catch(error){
          }
        }
        return{value:resolved,unsafe:false,trackingRemoved};
      }
      function parseSrcset(value){
        const raw=String(value||'').trim();
        if(!raw)return[];
        if(/^data:/i.test(raw)){
          return[{url:raw,descriptor:''}];
        }
        return raw.split(',').map(part=>part.trim()).filter(Boolean).map(part=>{
          const match=part.match(/^(\S+)(?:\s+(.+))?$/);return{url:match?.[1]||'',descriptor:match?.[2]||''};
        });
      }
      function removeEmptyNodes(doc,stats){
        const removable=new Set(['p','span','div','section','article','header','footer','aside','nav','b','i','strong','em','small','mark','a','h1','h2','h3','h4','h5','h6','li']);
        let removedInPass=true;
        let passes=0;
        while(removedInPass&&passes<8){
          removedInPass=false;
          passes+=1;
          Array.from(doc.querySelectorAll('*')).reverse().forEach(element=>{
            const tag=element.tagName.toLowerCase();if(!removable.has(tag))return;const meaningfulText=element.textContent.replace(/\u00a0/g,' ').trim();const meaningfulChildren=Array.from(element.children).some(child=>{
              const childTag=child.tagName.toLowerCase();return(VOID_TAGS.has(childTag)||!removable.has(childTag)||child.textContent.replace(/\u00a0/g,' ').trim());
            });const meaningfulAttrs=Array.from(element.attributes).some(attribute=>!['class','id','style'].includes(attribute.name.toLowerCase()));if(!meaningfulText&&!meaningfulChildren&&!meaningfulAttrs){
              element.remove();stats.emptyRemoved+=1;removedInPass=true;
            }
          });
        }
      }
      function serializeDocument(doc,pretty){
        const doctype=doc.doctype?`<!DOCTYPE ${doc.doctype.name||'html'}>`:'<!DOCTYPE html>';
        const html=serializeNode(doc.documentElement,pretty?0:null,false);
        return pretty?`${doctype}\n ${html}`:`${doctype}${html}`;
      }
      function serializeChildren(parent,pretty){
        const parts=Array.from(parent.childNodes).map(node=>serializeNode(node,pretty?0:null,false)).filter(Boolean);
        return pretty?parts.join('\n').replace(/\n{3,}/g,'\n\n').trim():parts.join('');
      }
      function serializeNode(node,depth,preserveWhitespace){
        if(node.nodeType===Node.TEXT_NODE){
          const raw=node.nodeValue||'';
          if(preserveWhitespace){
            return raw;
          }
          const normalized=raw.replace(/\s+/g,' ');
          return escapeText(normalized);
        }
        if(node.nodeType===Node.COMMENT_NODE){
          const comment=`<!--${node.nodeValue||''}-->`;
          return depth===null?comment:`${'  '.repeat(depth)}${comment}`;
        }
        if(node.nodeType!==Node.ELEMENT_NODE){
          return'';
        }
        const element=node;
        const tag=element.tagName.toLowerCase();
        const attrs=serializeAttributes(element);
        const opening=`<${tag}${attrs}>`;
        if(VOID_TAGS.has(tag)){
          return depth===null?opening:`${'  '.repeat(depth)}${opening}`;
        }
        const closing=`</${tag}>`;
        const preserve=preserveWhitespace||RAW_TEXT_TAGS.has(tag);
        if(depth===null){
          return(opening+Array.from(element.childNodes).map(child=>serializeNode(child,null,preserve)).join('')+closing);
        }
        const indent='  '.repeat(depth);
        const children=Array.from(element.childNodes);
        if(!children.length){
          return`${indent}${opening}${closing}`;
        }
        if(preserve){
          return(`${indent}${opening}`+children.map(child=>serializeNode(child,null,true)).join('')+closing);
        }
        const hasBlockChild=children.some(child=>child.nodeType===Node.ELEMENT_NODE&&BLOCK_TAGS.has(child.tagName.toLowerCase()));
        const inlineText=children.map(child=>serializeNode(child,null,false)).join('').trim();
        if(!hasBlockChild&&inlineText.length<=180){
          return`${indent}${opening}${inlineText}${closing}`;
        }
        const childLines=[];
        children.forEach(child=>{
          if(child.nodeType===Node.TEXT_NODE&&!(child.nodeValue||'').trim()){
            return;
          }
          if(child.nodeType===Node.ELEMENT_NODE&&BLOCK_TAGS.has(child.tagName.toLowerCase())){
            childLines.push(serializeNode(child,depth+1,false));return;
          }
          const serialized=serializeNode(child,null,false).trim();if(serialized){
            childLines.push(`${'  '.repeat(depth+1)}${serialized}`);
          }
        });
        return[`${indent}${opening}`,...childLines,`${indent}${closing}`].join('\n');
      }
      function serializeAttributes(element){
        const attrs=Array.from(element.attributes);
        if(!attrs.length)return'';
        return attrs.map(attribute=>` ${attribute.name}="${escapeAttribute(attribute.value)}"`).join('');
      }
      function escapeText(value){
        return String(value||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      }
      function escapeAttribute(value){
        return String(value||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/\u00a0/g,'&#160;');
      }
      function scheduleLiveClean(){
        clearTimeout(liveTimer);
        if(!inputArea.value){
          outputArea.value='';
          lastResult=null;
          renderStats(null);
          updatePreviewFrame('');
          return;
        }
        if(inputArea.value.length>MAX_LIVE_CHARS){
          sourceMeta.innerHTML='';
          sourceMeta.append(statPill('Chars',inputArea.value.length.toLocaleString(),'warning'),statPill('Live','Paused','warning'));
          return;
        }
        liveTimer=setTimeout(()=>{
          runClean('pretty',false);
        },260);
      }
      function runClean(mode='pretty',notify=false){
        const raw=inputArea.value;
        if(!raw.trim()){
          outputArea.value='';
          lastResult=null;
          renderStats(null);
          updatePreviewFrame('');
          if(notify){
            toast('Paste HTML first.','warning');
          }
          return;
        }
        try{
          const result=cleanHtml(raw);
          lastResult=result;
          outputArea.value=mode==='minified'?result.compactHtml:result.prettyHtml;
          updatePreviewFrame(result.bodyHtml);
          renderStats(result.stats);
          updateInputStats();
          if(notify){
            toast(mode==='minified'?'HTML cleaned and minified.':'HTML cleaned and formatted.','success');
          }
        }catch(error){
          console.error('HTML Cleaner error:',error);
          outputArea.value='';
          updatePreviewFrame(`<p style="color:#b91c1c;font-family:system-ui,sans-serif;">Preview failed: ${escapeText(error.message)}</p>`);
          toast(`Could not clean HTML: ${error.message}`,'error');
        }
      }
      function updateInputStats(){
        const value=inputArea.value||'';
        sourceMeta.innerHTML='';
        sourceMeta.append(statPill('Chars',value.length.toLocaleString()),statPill('Lines',value?value.split(/\r?\n/).length.toLocaleString():'0'));
      }
      function renderStats(stats){
        statsRow.innerHTML='';
        if(!stats){
          statsRow.appendChild(statPill('Status','Waiting'));
          return;
        }
        const saved=Math.max(0,stats.inputChars-stats.outputChars);
        statsRow.append(statPill('Elements',`${stats.inputElements} → ${stats.outputElements}`),statPill('Attrs',`${stats.inputAttributes} → ${stats.outputAttributes}`),statPill('Removed',(stats.removedElements+stats.emptyRemoved).toLocaleString(),
        stats.removedElements+stats.emptyRemoved?'success':'default'),statPill('Unsafe URLs',stats.removedUnsafeUrls.toLocaleString(),stats.removedUnsafeUrls?'warning':'default'),statPill('Saved',
        `${saved.toLocaleString()} chars`,saved?'success':'default'));
      }
      function updatePreviewFrame(bodyHtml){
        const safeBody=String(bodyHtml||'');
        const srcdoc=`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; form-action 'none'; base-uri 'none'; img-src data: blob: http: https:; media-src data: blob: http: https:; style-src 'unsafe-inline' http: https:; font-src data: http: https:;">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  :root { color-scheme: light; }
  html { background:#fff; }
  body {
    margin:0;
    padding:18px;
    color:#0f172a;
    background:#fff;
    font:14px/1.6 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    overflow-wrap:anywhere;
  }
  img,video,svg,canvas { max-width:100%; height:auto; }
  table { width:100%; border-collapse:collapse; }
  th,td { border:1px solid #cbd5e1; padding:7px; vertical-align:top; }
  pre,code { white-space:pre-wrap; word-break:break-word; }
  pre { padding:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; }
  blockquote { margin-left:0; padding-left:12px; border-left:3px solid #cbd5e1; color:#475569; }
  a { color:#2563eb; }
</style>
</head>
<body>${safeBody||'<p style="color:#64748b">Cleaned preview will appear here.</p>'}</body>
</html>`;
        previewFrame.srcdoc=srcdoc;
      }
      function renderRightTab(){
        const isCode=activeRightTab==='code';
        outputArea.style.display=isCode?'block':'none';
        previewWrap.style.display=isCode?'none':'flex';
        cleanedTabBtn.style.background=isCode?'var(--gdi-primary-light)':'transparent';
        cleanedTabBtn.style.color=isCode?'var(--gdi-primary)':'var(--gdi-text-secondary)';
        cleanedTabBtn.style.borderColor=isCode?'var(--gdi-primary)':'transparent';
        previewTabBtn.style.background=!isCode?'var(--gdi-primary-light)':'transparent';
        previewTabBtn.style.color=!isCode?'var(--gdi-primary)':'var(--gdi-text-secondary)';
        previewTabBtn.style.borderColor=!isCode?'var(--gdi-primary)':'transparent';
      }
      async function copyOutput(){
        if(!outputArea.value){
          toast('Nothing has been cleaned yet.','warning');
          return;
        }
        try{
          if(GDI.copyToClipboard){
            await GDI.copyToClipboard(outputArea.value);
          }else{
            await navigator.clipboard.writeText(outputArea.value);
          }
          toast('Cleaned HTML copied.','success');
        }catch(error){
          toast('Could not copy the cleaned HTML.','error');
        }
      }
      function downloadOutput(){
        if(!outputArea.value){
          toast('Nothing has been cleaned yet.','warning');
          return;
        }
        const blob=new Blob([outputArea.value],{type:'text/html;charset=utf-8'});
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download=`cleaned-html-${new Date().toISOString().slice(0,10)}.html`;
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
        toast('Cleaned HTML downloaded.','success');
      }
      inputArea.addEventListener('input',()=>{
        updateInputStats();scheduleLiveClean();
      });
      baseInput.addEventListener('input',scheduleLiveClean);
      Object.values(opt).forEach(item=>{
        item.input.addEventListener('change',scheduleLiveClean);
      });
      renderRightTab();
      renderStats(null);
      updateInputStats();
      updatePreviewFrame('');
      GDI.createModal('HTML Cleaner & Safe Preview Pro',content,{width:'1240px',maxWidth:'96vw'});
      requestAnimationFrame(()=>{
        inputArea.focus();
      });
    }
    Object.assign(window.SEOTools,{toolCustomTemplate,toolCopyUrl,toolCopyDomain,toolScrollToBottom,toolUrlSlugGenerator,toolWhatsappLinkGenerator,toolEmailExtractor,toolHighlightDoFollow,
    toolRemoveHighlights,toolExtractLinks,toolExtractDomains,toolExtractSocial,toolFindBlog,toolFindGuestPost,toolFillContactForm,toolSearchOperators,toolPaymentForm,toolArticleForm,toolFollowupForm,
    toolOutreachTemplates,toolCancelForm,toolNextPage,toolDeclinedResponse,toolInvoiceForm,toolBulkUrlOpener,toolFullPageCapture,toolCheckPageSpeed,toolCheckRobotsTxt,toolCheckSitemap,toolAnalyzeKeywordDensity,
    toolShowSerpPreview,toolCheckBrokenLinks,toolExtractBulkGoogleDomains,toolShowMetrics,toolCurrencyCopier,toolOptimizeUrl,toolGenerateTitles,toolCheckPublicationDate,toolTestMobileUsability,
    toolGenerateAIMeta,toolGenerateAltText,toolGenerateAITopics,toolFindLinkProspects,toolFindResourcePages,toolFindLocalKeywords,toolGenerateHreflang,toolAuditChecklist,toolFindLocalCitations,
    toolExtractColorTheme,toolExtractTypography,toolSocialCardPreview,toolImageDownloader,toolClearSiteData,toolMultiDeviceTester,toolBulkCurrencyConverter,toolReportBuilder,toolExportAgencyReport,
    toolLinkBuildingChecklist,toolCoreAuditsDashboard,toolDatabaseImporter,toolHtmlCleaner});
  })();
}
