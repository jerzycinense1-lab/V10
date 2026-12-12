/* Central per-tab lazy loader. Existing core and advanced bundles are unchanged. */
(function(g){const pending=new Map();async function run(tabId,payload){const action=payload.action; if(!ToolRegistry.engine(action)&&!ToolRegistry.isAdvanced(action))return {success:false,message:'Unknown tool: '+action};
 const send=()=>chrome.tabs.sendMessage(tabId,payload,{frameId:0});const inject=files=>chrome.scripting.executeScript({target:{tabId,frameIds:[0]},files});
 let r;try{r=await send();}catch(e){if(!/receiving end|could not establish connection/i.test(e.message||''))throw e;await inject(['tool-registry.js','utils.js','content.js']);r=await send();}
 for(let i=0;i<3;i++){if(r?.requireRegistry)await inject(['tool-registry.js']);else if(r?.requireInjection)await inject(['utils.js','seo-tools.js']);else if(r?.requireAdvanced)await inject(['tools-advanced.js']);else return r||{success:false,message:'No response from tool'};r=await send();}
 return r?.success?r:{success:false,message:r?.message||'Tool dependency could not load. Refresh the website tab.'};}
 function launch(tabId,payload){const previous=pending.get(tabId)||Promise.resolve();const job=previous.catch(()=>{}).then(()=>run(tabId,payload));pending.set(tabId,job);job.finally(()=>{if(pending.get(tabId)===job)pending.delete(tabId);}).catch(()=>{});return job;}
 g.ToolLoader=Object.freeze({launch});})(globalThis);
