(() => {
  'use strict';
  const $=id=>document.getElementById(id), root=document.documentElement;
  const theme=$('theme'), menu=$('menu'), nav=$('nav-links');
  function setTheme(dark, save=false){root.dataset.theme=dark?'dark':'light';theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');if(save)try{localStorage.setItem('landing-theme',root.dataset.theme)}catch{}}
  let saved;try{saved=localStorage.getItem('landing-theme')}catch{}
  setTheme(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
  theme.addEventListener('click',()=>setTheme(root.dataset.theme!=='dark',true));
  function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeNav()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
  const tabs=[...document.querySelectorAll('[role=tab]')];
  function showTour(key,focus=false){const target=tabs.find(t=>t.dataset.tour===key);if(!target)return;for(const tab of tabs){const active=tab===target;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;$(tab.getAttribute('aria-controls')).hidden=!active}if(focus)target.focus()}
  tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>showTour(tab.dataset.tour));tab.addEventListener('keydown',e=>{let next;if(['ArrowDown','ArrowRight'].includes(e.key))next=(index+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();showTour(tabs[next].dataset.tour,true)})});
  document.querySelectorAll('[data-tour-link]').forEach(a=>a.addEventListener('click',()=>showTour(a.dataset.tourLink)));
  const rows=[...$('tools').rows], search=$('search'), category=$('category'), size=12;let page=1;
  function render(reset=false){if(reset)page=1;const q=search.value.trim().toLowerCase(), c=category.value;const matching=rows.filter(row=>(!c||row.cells[1].textContent===c)&&(!q||row.textContent.toLowerCase().includes(q)));const pages=Math.max(1,Math.ceil(matching.length/size));page=Math.min(Math.max(1,page),pages);const show=new Set(matching.slice((page-1)*size,page*size));rows.forEach(r=>r.hidden=!show.has(r));$('count').textContent=`${matching.length} of ${rows.length} tool actions`; $('page').textContent=matching.length?`Page ${page} of ${pages}`:'No results';$('prev').disabled=page===1;$('next').disabled=page>=pages;$('empty').hidden=!!matching.length;}
  search.addEventListener('input',()=>render(true));category.addEventListener('change',()=>render(true));$('clear').addEventListener('click',()=>{search.value='';category.value='';render(true);search.focus()});$('prev').addEventListener('click',()=>{page--;render()});$('next').addEventListener('click',()=>{page++;render()});render();
  let timer;function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2500)}
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);toast('Copied to clipboard')}catch{toast('Clipboard unavailable. Select and copy the address manually.')}}));
  if(location.protocol==='chrome-extension:'||location.protocol==='moz-extension:')$('local-links').hidden=false;
})();
