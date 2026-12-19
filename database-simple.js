/* Linktool CRM — Simple workspace.
 * Navigation and presentation only. The existing storage engine, imports,
 * legacy collections, blacklist rules and history remain authoritative.
 */
(() => {
  'use strict';
  const MODE_KEY = 'crm-simple-mode-v1';
  const SIMPLE_PROFILE_KEY = 'crm-simple-profile-view-v1';
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = String(text);
    if (className) element.className = className;
    return element;
  };
  const route = (name, label, legacy = false, more = false) => ({name, label, legacy, more});
  const groups = [
    {id:'home', label:'Overview', icon:'activity', routes:[route('overview','Overview')]},
    {id:'websites', label:'Websites', icon:'database', routes:[
      route('profiles','All websites'), route('pbn','Blacklist',true),
      route('prospects','Find sites for a client',false,true), route('db','Price history table',true,true)
    ]},
    {id:'outreach', label:'Outreach', icon:'mail', routes:[
      route('approved','Ready to contact',true), route('outreached','Contacted',true),
      route('closedDeals','Closed deals',true), route('tasks','Follow-ups'),
      route('negotiations','Negotiations',false,true), route('pipeline','Campaign board',false,true)
    ]},
    {id:'clients', label:'Clients & budgets', icon:'users', routes:[
      route('clients','Clients'), route('budgets','Monthly budgets')
    ]},
    {id:'backlinks', label:'Backlinks', icon:'globe', routes:[route('placements','Published links')]},
    {id:'data', label:'Import & backup', icon:'file', routes:[
      route('import','Import spreadsheet'), route('sync','Connected sheets'), route('backups','Backups'),
      route('trash','Trash & recovery',false,true), route('duplicates','Duplicate review',false,true),
      route('activity','Activity log',false,true)
    ]}
  ];
  let simple = true;
  try { simple = localStorage.getItem(MODE_KEY) !== 'advanced'; } catch { /* Session-only preference. */ }
  let api, nav, subnav, toggle, current = {name:'overview', legacy:false};
  const enabled = () => simple;
  const profileKey = () => simple ? SIMPLE_PROFILE_KEY : 'crm-v4-view';
  const groupFor = (name, legacy) => groups.find(group => group.routes.some(r => r.name===name && r.legacy===legacy));
  const isCurrent = r => r.name===current.name && r.legacy===current.legacy;

  function navigate(target) {
    if (target.legacy) {
      const button = document.querySelector(`.nav-tab[data-tab="${target.name}"]`);
      if (button) button.click();
      else api.msg('This workspace is unavailable.', true);
    } else api.view(target.name);
  }
  function button(label, action, className = 'simple-section-button') {
    const b = node('button', label, className);
    b.type = 'button';
    b.addEventListener('click', () => api.run(action, b));
    return b;
  }
  function repaintNavigation() {
    if (!nav || !subnav) return;
    const group = groupFor(current.name, current.legacy) || groups[0];
    for (const b of nav.querySelectorAll('[data-simple-group]')) {
      const active = b.dataset.simpleGroup === group.id;
      b.classList.toggle('active', active);
      if (active) b.setAttribute('aria-current','page');
      else b.removeAttribute('aria-current');
    }
    subnav.replaceChildren();
    subnav.hidden = !simple || group.routes.length < 2;
    if (subnav.hidden) return;
    subnav.setAttribute('aria-label', group.label + ' sections');
    let more;
    for (const r of group.routes) {
      const b = button(r.label, () => navigate(r));
      b.dataset.simpleRoute = r.name;
      b.classList.toggle('active', isCurrent(r));
      if (isCurrent(r)) b.setAttribute('aria-current','page');
      if (!r.more) subnav.append(b);
      else {
        if (!more) {
          more = node('details', undefined, 'simple-more');
          more.append(node('summary','More tools'), node('div',undefined,'simple-more-options'));
          subnav.append(more);
        }
        more.lastElementChild.append(b);
        if (isCurrent(r)) {
          more.firstElementChild.textContent = r.label;
          more.classList.add('has-current');
        }
      }
    }
  }
  function select(name, legacy = false) {
    current = {name, legacy};
    repaintNavigation();
    if (simple) {
      const group = groupFor(name, legacy), item = group?.routes.find(isCurrent);
      const crumb = document.getElementById('crmCurrentPage');
      if (crumb && group && item) crumb.textContent = group.routes.length===1 ? group.label : group.label+' / '+item.label;
    }
  }
  function applyMode() {
    document.body.classList.toggle('crm-simple-mode', simple);
    if (nav) nav.hidden = !simple;
    if (toggle) {
      toggle.textContent = simple ? 'Advanced view' : 'Simple view';
      toggle.setAttribute('aria-pressed', String(!simple));
      toggle.title = simple ? 'Show the original navigation, dashboards and full forms' : 'Return to the simplified workspace';
    }
    repaintNavigation();
  }
  function mount(workspaceApi) {
    if (api) return;
    api = workspaceApi;
    const original = document.getElementById('tabNav');
    nav = node('nav', undefined, 'simple-main-nav');
    nav.id = 'crmSimpleNav';
    nav.setAttribute('aria-label','CRM main sections');
    for (const group of groups) {
      const b = button('', () => navigate(group.routes[0]), 'simple-main-button');
      b.dataset.simpleGroup = group.id;
      b.append(CRMDashboard.icon(group.icon),node('span',group.label));
      nav.append(b);
    }
    original.before(nav);
    subnav = node('nav',undefined,'simple-section-nav');
    subnav.id = 'crmSimpleSections';
    document.querySelector('.content-scroll').prepend(subnav);
    toggle = button('Advanced view', () => {
      if (['import','sync'].includes(current.name) &&
          !confirm('Switch views? Any uncommitted import preview on this page will be discarded. Saved records will not change.')) return;
      simple = !simple;
      try { localStorage.setItem(MODE_KEY, simple?'simple':'advanced'); }
      catch { api.msg('View preference could not be saved; it applies to this tab only.', true); }
      applyMode();
      // Re-render through the original router. Do not reload the extension or its data.
      navigate(current);
    }, 'btn btn-secondary btn-sm simple-mode-toggle');
    document.querySelector('.sidebar-footer').prepend(toggle);
    // Dismiss only the optional section menu; never alter another module's dialogs.
    document.addEventListener('click', e => {
      if (!subnav.contains(e.target)) subnav.querySelectorAll('details[open]').forEach(d=>d.open=false);
    });
    subnav.addEventListener('keydown', e => {
      if (e.key==='Escape') {
        const menu=subnav.querySelector('details[open]');
        if (menu) { menu.open=false; menu.firstElementChild.focus(); }
      }
    });
    applyMode();
  }

  /** Move optional controls, not their values, into an accessible disclosure. */
  function organizeForm(form, store, fields) {
    if (!simple) return;
    const main = {
      profiles: ['domain','email','contact','niche','country','notes'],
      clients: ['name','website','email','notes'],
      tasks: ['title','domain','due','notes']
    }[store];
    if (!main) return;
    const details=node('details',undefined,'simple-form-details');
    const summary=node('summary','More details');
    const grid=node('div',undefined,'simple-optional-grid');
    let populated=0;
    for (const [name, control] of Object.entries(fields)) {
      if (main.includes(name)) continue;
      const label=control.closest('label');
      if (!label) continue;
      grid.append(label);
      if (control.value && !(store==='tasks' && ['Normal','Open'].includes(control.value))) populated++;
    }
    if (!grid.children.length) return;
    if (populated) summary.textContent += ' · '+populated+' filled';
    details.append(summary,grid);
    form.append(details);
    form.addEventListener('invalid', e => {
      const hiddenSection=e.target.closest('.simple-form-details');
      if (hiddenSection) hiddenSection.open=true;
    }, true);
  }

  function prepareImport(root) {
    if (!simple) return;
    const box=root.querySelector('.crm-card');
    if (!box) return;
    const title=box.querySelector(':scope > h3');
    const explanation=box.querySelector(':scope > p.crm-muted');
    if (title) title.textContent='Import websites in three steps';
    const steps=node('div',undefined,'simple-import-steps');
    for (const text of ['1. Choose a file or paste cells','2. Preview and review warnings','3. Import confirmed changes']) steps.append(node('span',text));
    if (title) title.after(steps);
    if (explanation) {
      const rules=node('details',undefined,'simple-import-rules');
      rules.append(node('summary','Import rules and supported fields'));
      explanation.replaceWith(rules);
      rules.append(explanation);
    }
  }

  function groupSecondaryControls(container, label, controls) {
    if (!simple) { container.append(...controls); return; }
    const more=node('details',undefined,'simple-inline-details');
    more.append(node('summary',label));
    const actions=node('div',undefined,'crm-toolbar');
    actions.append(...controls);
    more.append(actions);
    container.append(more);
  }
  function prepareBackup(root) {
    if (!simple) return;
    const maintenance=root.querySelector('.crm-maintenance');
    if (!maintenance) return;
    const details=node('details',undefined,'simple-maintenance');
    details.append(node('summary','Advanced maintenance'));
    maintenance.replaceWith(details);
    details.append(maintenance);
  }

  /** Small, read-only daily dashboard. Source record counts are not a funnel. */
  async function overview(root, workspaceApi) {
    const E=globalThis.CRMEngine;
    const [raw,domains,profiles,tasks,placements]=await Promise.all([
      E.legacy(), ...['domains','profiles','tasks','placements'].map(E.getAll)
    ]);
    const asList=value=>Array.isArray(value)?value:[];
    const now=new Date(), today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    const names=new Set([...domains,...profiles].map(r=>E.domain(r.domain)).filter(Boolean));
    const validDate=value=>/^\d{4}-\d{2}-\d{2}$/.test(String(value||'')) && CRMSmartImport.parseDate(value)===value;
    const open=tasks.filter(t=>String(t.status||'').trim().toLowerCase()!=='done');
    const due=open.filter(t=>validDate(t.due)&&t.due<=today).sort((a,b)=>a.due.localeCompare(b.due));
    const blocked=new Set(asList(raw.pbnBlacklist).map(r=>E.domain(typeof r==='string'?r:r.domain)).filter(Boolean));
    const ready=asList(raw.approvedSites).filter(r=>E.domain(r.domain)&&!blocked.has(E.domain(r.domain)));
    const hero=node('section',undefined,'simple-welcome');
    const copy=node('div');
    copy.append(node('span','LINKTOOL CRM','simple-eyebrow'),node('h2','Your daily workspace'),
      node('p','Find a website, manage outreach, and keep track of what needs attention.','crm-muted'));
    hero.append(copy,node('span',now.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}),'simple-today'));
    root.append(hero);
    const cards=node('div',undefined,'simple-stats');
    for (const [label,count,note,target,icon] of [
      ['Websites',names.size,'Unique domains across CRM collections and profiles',route('profiles'),'database'],
      ['Ready to contact',ready.length,'Approved records, excluding blacklisted domains',route('approved','',true),'mail'],
      ['Follow-ups due',due.length,'Open tasks due today or earlier',route('tasks'),'clock'],
      ['Published links',placements.length,'Manually recorded backlink placements',route('placements'),'globe']
    ]) {
      const card=button('',()=>navigate(target),'simple-stat');
      card.append(CRMDashboard.icon(icon),node('span',label,'simple-stat-label'),node('strong',count.toLocaleString()),node('small',note));
      cards.append(card);
    }
    root.append(cards);
    const quick=workspaceApi.toolbar(
      workspaceApi.btn('Add website',()=>workspaceApi.edit('profiles'),'btn btn-primary'),
      workspaceApi.btn('Import spreadsheet',()=>workspaceApi.view('import')),
      workspaceApi.btn('Add follow-up',()=>workspaceApi.edit('tasks')),
      workspaceApi.btn('Back up records',()=>workspaceApi.view('backups'))
    );
    quick.classList.add('simple-quick-actions');
    root.append(quick);
    const grid=node('div',undefined,'simple-home-grid');
    const follow=node('section',undefined,'crm-card');
    follow.append(node('h3','Follow-ups to handle'),node('p','Your first five due tasks. Open Follow-ups to view or edit the complete list.','crm-muted'));
    if (due.length) follow.append(workspaceApi.table(['Task','Website','Due','Action'],due.slice(0,5).map(task=>[
      task.title,task.domain,task.due,
      workspaceApi.btn('Open task',()=>workspaceApi.edit('tasks',task))
    ])));
    else follow.append(node('p',open.length?'Nothing is due today. You have '+open.length+' open follow-ups.':'No open follow-ups. Add one to record your next action.','simple-empty'));
    follow.append(workspaceApi.btn('View all follow-ups',()=>workspaceApi.view('tasks')));
    const next=node('section',undefined,'crm-card simple-workflow');
    next.append(node('h3','Where to go next'));
    for (const [label,detail,target] of [
      ['Websites','Search contacts, metrics and recorded prices.',route('profiles')],
      ['Outreach','Review approved targets, contacted sites and closed deals.',route('approved','',true)],
      ['Clients & budgets','Manage accounts and monthly budget allocations.',route('clients')],
      ['Import & backup','Import a spreadsheet or protect your existing records.',route('import')]
    ]) {
      const b=button('',()=>navigate(target),'simple-workflow-link');
      b.append(node('strong',label),node('small',detail));
      next.append(b);
    }
    next.append(node('p','Need the full reports or campaign tools? Use Advanced view in the sidebar.','crm-muted'));
    grid.append(follow,next);root.append(grid);
  }
  globalThis.CRMSimple=Object.freeze({enabled,profileKey,mount,select,organizeForm,prepareImport,prepareBackup,groupSecondaryControls,overview});
  applyMode();
})();
