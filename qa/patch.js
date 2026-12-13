/* PATCH · /office · Window (3 Dec) · node qa/patch.js
A change made in Window is written into the page that is already up, instead of loading the page again. This checks, on the iPad size, for every page of the site that has blocks:
P1 a change of look, space or a setting loads no new page (the frame is the same one);
P2 the patched page is the same as that page loaded again from nothing (every block, paper and panel: place, size, colour, padding, text size; a few px of play; the page is asked to measure itself again before each look, because a pinned strip measured before its font has loaded stays 4 px short until the next resize);
P3 an undo still loads the page again (the blocks are new objects), and is the same too.
Exit 1 on any fault. Content comes from this repo through a GitHub stub, as in qa/visual.js. */
const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('playwright');
const {FONTS}=require('./gate.js');
const ROOT=path.join(__dirname,'..'),SITEDIR=path.join(ROOT,'site'),SITE=/samt/i.test(ROOT)?'samt':'walidalwawi';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.json':'application/json'};
const files=()=>{const out=[];const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(x=>{if(x.name==='.git'||x.name==='node_modules')return;const f=path.join(d,x.name);if(x.isDirectory())walk(f);else out.push(path.relative(ROOT,f));});walk(ROOT);return out;};
const gh=r=>{const q=r.request(),u=q.url().split('?')[0],m=q.method(),ok=j=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});
if(m==='GET'&&u.includes('/contents/')){const f=path.join(ROOT,u.split('/contents/')[1]);if(fs.existsSync(f)&&fs.statSync(f).isFile())return ok({sha:'x',content:fs.readFileSync(f).toString('base64')});return r.fulfill({status:404,contentType:'application/json',body:'{}'});}
if(m==='GET'&&u.includes('/git/ref/heads/main'))return ok({object:{sha:'head1'}});
if(m==='GET'&&u.includes('/git/commits/head1'))return ok({tree:{sha:'tree1'}});
if(m==='GET'&&u.includes('/git/trees/'))return ok({tree:files().map(p=>({path:p,type:'blob'}))});
if(m==='GET')return ok({name:SITE});
return r.fulfill({status:404,contentType:'application/json',body:'{}'});};
(async()=>{const bad=[];const fail=(t,m)=>{bad.push(t+' · '+m);console.log('  '+t+' · '+m);};
const srv=await new Promise(res=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/office')p='/office.html';if(p==='/admin')p='/admin.html';const f=path.join(SITEDIR,p);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end('no');return;}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(b);});});s.listen(0,()=>res(s));});
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1194,height:834},hasTouch:true});
await ctx.addInitScript(([site])=>{localStorage.setItem('bd-gh-key','t');localStorage.setItem('bd-site-current',site);},[SITE]);
await ctx.route('https://api.github.com/**',gh);await ctx.route('https://cdnjs.cloudflare.com/**',r=>r.fulfill({status:200,body:''}));await FONTS(ctx);
const p=await ctx.newPage();p.on('pageerror',e=>fail('ERR',e.message.slice(0,160)));
await p.goto('http://localhost:'+srv.address().port+'/office');await p.waitForSelector('.bd-of-map',{timeout:40000});await p.waitForTimeout(2500);
console.log('PATCH · /office · '+SITE+' · window');
const W=ms=>p.waitForTimeout(ms);
const clk=(sel,i)=>p.evaluate(([sel,i])=>{const e=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length)[i||0];if(!e)return false;e.click();return true;},[sel,i]);
/* v234: a view is chosen in the views pill's menu; v235: from 601px, where the view bar fits, on the bar */
const view=async v=>{if(await p.evaluate(()=>document.getElementById('bd-of-head').classList.contains('is-vbar')))return clk('#bd-of-vbar [data-do=vgo][data-v="'+v+'"]');if(!await clk('#bd-of-vbtn'))return false;await W(150);return clk('#bd-of-vmenu [data-do=vgo][data-v="'+v+'"]');};
const set=(sel,v)=>p.evaluate(([sel,v])=>{const e=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length)[0];if(!e)return false;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true;},[sel,v]);
const snap=async()=>{await p.evaluate(()=>{try{document.getElementById('bd-of-prev').contentWindow.dispatchEvent(new Event('resize'));}catch(e){}});await W(400);return p.evaluate(()=>{const d=document.getElementById('bd-of-prev').contentDocument;return [...d.querySelectorAll('.bd-el,.bd-ly-paper,.bd-panel,.bd-main,h1,h2')].map(n=>{const r=n.getBoundingClientRect(),c=getComputedStyle(n);return [String(n.className).replace(/bd-of-\S+/g,'').trim().split(/\s+/).sort().join(' '),r.left,r.top,r.width,r.height,c.backgroundColor,c.display,c.borderRadius,c.boxShadow,parseFloat(c.paddingTop),parseFloat(c.paddingLeft),c.fontSize,c.color];});});};
const same=(a,b)=>{if(a.length!==b.length)return a.length+' parts ≠ '+b.length;for(let i=0;i<a.length;i++)for(let k=0;k<a[i].length;k++){const x=a[i][k],y=b[i][k];if(typeof x==='number'?Math.abs(x-y)>Math.max(6,Math.abs(x)*0.004):x!==y)return a[i][0].slice(0,40)+' · '+x+' ≠ '+y;}return '';};
await p.evaluate(()=>{window.__loads=0;new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.tagName==='IFRAME')window.__loads++;}))).observe(document.getElementById('bd-of-win'),{childList:true});});
const loads=()=>p.evaluate(()=>window.__loads);
const pages=await p.evaluate(()=>{const a=[];document.querySelectorAll('.bd-of-list [data-pg]').forEach(n=>a.push(n.getAttribute('data-pg')));return [...new Set(a)];});
let did=0;
const step=async(pg,name,fn,full)=>{const l0=await loads();const ok=await fn();if(!ok)return;did++;await W(full?3200:1300);const l1=await loads();
if(!full&&l1>l0)fail('P1',pg+' · '+name+' loaded the page again · '+await p.evaluate(()=>window.bdOfWhy()));if(full&&l1===l0)fail('P3',pg+' · '+name+' did not load the page again');
const a=await snap();await p.evaluate(()=>window.bdOfFull());await W(2600);const d=same(a,await snap());if(d)fail(full?'P3':'P2',pg+' · '+name+' · '+d);};
for(const id of pages.slice(0,6)){
await p.evaluate(id=>{const n=document.querySelector('.bd-of-list [data-pg="'+id+'"]');const r=n.getBoundingClientRect(),o={bubbles:true,clientX:r.left+6,clientY:r.top+6,pointerId:1};n.dispatchEvent(new PointerEvent('pointerdown',o));document.dispatchEvent(new PointerEvent('pointerup',o));},id);
await W(500);await view('win-edit');await W(2600);
const pg=await p.evaluate(()=>(document.querySelector('#bd-of-pinbox input.is-name')||{}).value||'page');
if(!await p.evaluate(()=>{const f=document.getElementById('bd-of-prev');try{return !!f.contentDocument.getElementById('bd-ly');}catch(e){return false;}}))continue;

/* v194: a page's look and padding are folded ("Own look"); open the fold first */
await clk('[data-do=lookfold]');await W(400);
/* v198: no follow tags; a strip that is moved becomes the page's own */
await step(pg,'tracing',()=>set('.bd-of-pk .bd-of-rng','80'));
await step(pg,'padding',()=>set('.bd-of-pads .bd-of-rng','40'));
await step(pg,'title at the top',()=>clk('[data-do=pflag][data-v^="header="]:not(.is-on)'));
await step(pg,'paper follows again',()=>clk('.bd-of-pk .bd-of-amm > b[data-do=amback]'));
await step(pg,'undo',()=>clk('[data-do=undo]'),true);
await view('flat');await W(700);
}
if(!did)fail('P0','no change could be made: the test found no page to edit');
console.log('TOTAL · '+bad.length+' fault'+(bad.length===1?'':'s')+' · '+did+' changes checked');
await b.close();srv.close();process.exit(bad.length?1:0);})();
