/* Shared task ledger: each job gets its own key, so independent workspaces do not overwrite each other. */
(function(g){const prefix='gdi_task_v1:',cancelPrefix='gdi_task_cancel_v1:';const terminal=new Set(['completed','partial','failed','cancelled','interrupted']);const staleMs=120000;const store=()=>chrome.storage.local;
const id=()=>crypto.randomUUID();async function save(task){await store().set({[prefix+task.id]:{...task,updatedAt:Date.now()}});}
async function list(){const all=await store().get(null);return Object.entries(all).filter(([k,v])=>k.startsWith(prefix)&&v&&typeof v.id==='string').map(([k,v])=>!terminal.has(v.status)&&Date.now()-v.updatedAt>staleMs?{...v,status:'interrupted'}:v).sort((a,b)=>b.createdAt-a.createdAt);}
async function cancel(taskId){await store().set({[cancelPrefix+taskId]:true});}async function clearCompleted(){const jobs=await list();const keys=jobs.filter(j=>terminal.has(j.status)&&j.status!=='interrupted').flatMap(j=>[prefix+j.id,cancelPrefix+j.id]);if(keys.length)await store().remove(keys);}
function watch(fn){const h=(changes,area)=>{if(area==='local'&&Object.keys(changes).some(k=>k.startsWith(prefix)||k.startsWith(cancelPrefix)))fn(changes);};chrome.storage.onChanged.addListener(h);return()=>chrome.storage.onChanged.removeListener(h);}
function requested(changes,taskId){return changes[cancelPrefix+taskId]?.newValue===true;}
g.TaskManager=Object.freeze({id,save,list,cancel,clearCompleted,watch,requested,terminal});})(globalThis);
