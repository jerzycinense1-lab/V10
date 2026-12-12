(() => {
'use strict';
const $=id=>document.getElementById(id);
const chapters=[...document.querySelectorAll('.chapter')];
const nav=[...document.querySelectorAll('.nav-link')];
const search=$('search'), results=$('results');
let current=null;
const title=c=>c.querySelector('h2').textContent;
const make=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
const index=[];
chapters.forEach(c=>{
  index.push({id:c.id,heading:title(c),section:title(c),text:c.querySelector('.lead').textContent});
  [...c.querySelectorAll('.topic')].forEach((t,i)=>{
    t.id=`${c.id}-topic-${i+1}`;
    index.push({id:t.id,heading:t.querySelector('h3').textContent,section:title(c),text:t.textContent});
  });
});
// Tool names are searchable individually, even when the directory is long.
[...document.querySelectorAll('#directoryTable tbody tr')].forEach((tr,i)=>{
  tr.id=`guide-tool-${i+1}`;index.push({id:tr.id,heading:tr.cells[0].textContent,section:'Tool directory',text:tr.textContent});
});
function closeSearch(){results.hidden=true;search.setAttribute('aria-expanded','false');}
function closeNav(){ $('sidebar').classList.remove('open');$('backdrop').hidden=true;$('menu').setAttribute('aria-expanded','false'); }
function render(hash,focus=false){
  let id;try{id=decodeURIComponent((hash||'').replace(/^#/,''));}catch{id='';}
  const dest=document.getElementById(id);const chapter=dest?.closest('.chapter')||chapters[0];
  const changed=current!==chapter;
  chapters.forEach(c=>c.hidden=c!==chapter);
  nav.forEach(a=>{if(a.hash===`#${chapter.id}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  $('current').textContent=title(chapter);document.title=`${title(chapter)} · SEO Tools Pro Guide`;
  current=chapter;const toc=$('tocLinks');toc.replaceChildren();
  chapter.querySelectorAll('.topic').forEach(t=>{const a=make('a',t.querySelector('h3').textContent);a.href=`#${t.id}`;toc.append(a);});
  const pager=chapter.querySelector('.pager');pager.replaceChildren();const i=chapters.indexOf(chapter);
  for(const [label,next] of [['Previous',chapters[i-1]],['Next',chapters[i+1]]]){if(next){const a=make('a');a.href=`#${next.id}`;a.append(make('small',label),make('span',title(next)));pager.append(a);}}
  closeSearch();closeNav();
  if(dest?.matches('#directoryTable tr')){ $('directoryFilter').value='';filterDirectory(); }
  if(focus) $('main').focus({preventScroll:true});
  requestAnimationFrame(()=>{if(dest&&dest!==chapter&&chapter.contains(dest)){dest.scrollIntoView({block:'start'});}else if(changed||focus){window.scrollTo(0,0);}});
}
function find(){
  const q=search.value.trim().toLowerCase();const terms=q.split(/\s+/).filter(Boolean);
  results.replaceChildren();if(!q){closeSearch();return;}
  const matches=index.map(x=>{const heading=x.heading.toLowerCase(),hay=(x.heading+' '+x.section+' '+x.text).toLowerCase();return {x,score:terms.every(t=>hay.includes(t))?(heading===q?100:heading.includes(q)?60:terms.every(t=>heading.includes(t))?40:10):0};}).filter(v=>v.score).sort((a,b)=>b.score-a.score).slice(0,12);
  if(!matches.length)results.append(make('p','No matching guide topics. Try a tool name or shorter search.'));
  for(const {x} of matches){const a=make('a');a.href='#'+x.id;a.append(make('strong',x.heading),make('small',x.section));results.append(a);}
  results.hidden=false;search.setAttribute('aria-expanded','true');
}
function filterDirectory(){const q=$('directoryFilter').value.trim().toLowerCase();let n=0;const rows=[...document.querySelectorAll('#directoryTable tbody tr')];rows.forEach(r=>{r.hidden=!r.textContent.toLowerCase().includes(q);if(!r.hidden)n++;});$('directoryCount').textContent=`${n} of ${rows.length} tools shown`;}
$('directoryFilter').addEventListener('input',filterDirectory);filterDirectory();
search.addEventListener('input',find);search.addEventListener('focus',find);
search.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('a')?.focus();}if(e.key==='Enter'&&!results.hidden){e.preventDefault();results.querySelector('a')?.click();}});
results.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const links=[...results.querySelectorAll('a')],i=links.indexOf(document.activeElement),next=i+(e.key==='ArrowDown'?1:-1);if(next<0)search.focus();else links[Math.min(links.length-1,next)]?.focus();});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))closeSearch();const a=e.target.closest('a[href^="#guide-"]');if(a){e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);render(a.hash,true);}});
window.addEventListener('hashchange',()=>render(location.hash,true));window.addEventListener('popstate',()=>render(location.hash,true));
$('menu').addEventListener('click',()=>{if($('sidebar').classList.contains('open'))closeNav();else{$('sidebar').classList.add('open');$('backdrop').hidden=false;$('menu').setAttribute('aria-expanded','true');$('sidebar').querySelector('[aria-current="page"]')?.focus();}});$('backdrop').addEventListener('click',closeNav);
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'||e.key==='/'&&!e.target.matches('input,textarea,[contenteditable]')){e.preventDefault();search.focus();}if(e.key==='Escape'){const wasOpen=$('sidebar').classList.contains('open');closeSearch();closeNav();if(wasOpen)$('menu').focus();}});
function setTheme(dark){document.body.classList.toggle('dark',!!dark);$('theme').textContent=dark?'☀':'☾';$('theme').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
function setColor(color){if(/^#[0-9a-f]{6}$/i.test(color||'')){document.documentElement.style.setProperty('--primary',color);document.documentElement.style.setProperty('--tint',`color-mix(in srgb, ${color} 9%, var(--surface))`);}else{document.documentElement.style.removeProperty('--primary');document.documentElement.style.removeProperty('--tint');}}
// Guide theme toggle is local to the guide; global theme changes still sync when received.
let pref;try{pref=localStorage.getItem('seo-guide-theme');}catch{}setTheme(pref===null||pref===undefined?matchMedia('(prefers-color-scheme: dark)').matches:pref==='dark');
try{if(globalThis.chrome?.storage?.sync){chrome.storage.sync.get(['darkMode','themePrimary'],r=>{if(pref==null&&typeof r.darkMode==='boolean')setTheme(r.darkMode);setColor(r.themePrimary);});chrome.storage.onChanged.addListener((changes,area)=>{if(area!=='sync')return;if(changes.darkMode)setTheme(changes.darkMode.newValue);if(changes.themePrimary)setColor(changes.themePrimary.newValue);});}}catch{}
$('theme').addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');setTheme(dark);try{localStorage.setItem('seo-guide-theme',dark?'dark':'light');}catch{}});
render(location.hash);
})();
