/* TAPS · /office on a phone (3 Dec) · node qa/taps.js
The visual gate looks at screens that have come to rest. This one looks at the moment after a tap, where the glitches Walid recorded were:
T1 the view bar's fill lands exactly on the chosen button after every view change;
T2 a tap that is not a view (site, timeline, device, the sheet handle) never rebuilds the view bar;
T3 the tools sheet's foot (Live · Undo · Publish) keeps its place whatever the tools show, and nothing lies over it;
T6 the tools never slide up by themselves: a tap on a page, a sheet or the site only changes the name in the tools bar; its arrow opens and closes them;
T4 the timeline's names are fitted the first time it is shown;
T5 Window loads no page when it is only passed through.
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
const ctx=await b.newContext({viewport:{width:393,height:852},hasTouch:true});
await ctx.addInitScript(([site])=>{localStorage.setItem('bd-gh-key','t');localStorage.setItem('bd-site-current',site);},[SITE]);
await ctx.route('https://api.github.com/**',gh);await ctx.route('https://cdnjs.cloudflare.com/**',r=>r.fulfill({status:200,body:''}));await FONTS(ctx);
const p=await ctx.newPage();p.on('pageerror',e=>fail('ERR',e.message.slice(0,160)));
await p.goto('http://localhost:'+srv.address().port+'/office');await p.waitForSelector('.bd-of-map',{timeout:40000});await p.waitForTimeout(2500);
console.log('TAPS · /office · '+SITE+' · phone');
const clk=sel=>p.evaluate(sel=>{const e=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length)[0];if(!e)return false;e.click();return true;},sel);
const st=v=>clk('[data-do=st][data-v="'+v+'"]');
const fill=()=>p.evaluate(()=>{const pl=document.getElementById('bd-of-vpill').getBoundingClientRect(),on=[...document.querySelectorAll('#bd-of-vseg button.is-on')];if(!on.length)return 'no button chosen';const a=on[0].getBoundingClientRect(),z=on[on.length-1].getBoundingClientRect();return Math.abs(pl.left-a.left)<1.5&&Math.abs(pl.right-z.right)<1.5?'':'fill '+Math.round(pl.left)+'–'+Math.round(pl.right)+', button '+Math.round(a.left)+'–'+Math.round(z.right);});
const tap=async(label,fn,view,wait)=>{await p.evaluate(()=>{window.__pill=document.getElementById('bd-of-vpill');});if(await fn()===false)return fail('T0',label+' could not be tapped');
if(!view){await p.waitForTimeout(30);const f0=await fill();if(f0)fail('T1',label+' · right after the tap: '+f0);}
await p.waitForTimeout(wait||700);const f=await fill();if(f)fail('T1',label+' · at rest: '+f);
if(!view&&!await p.evaluate(()=>window.__pill===document.getElementById('bd-of-vpill')))fail('T2',label+' rebuilt the view bar');};
const foot=()=>p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom)];};return {acts:q('#bd-of-acts'),swap:q('#bd-of-swap'),panel:q('.bd-of-tools > .bd-of-panel'),vh:innerHeight};});
/* T5 first. The office opens on the eye (v233), so a page is already drawn: leave for Flat, then count the pages the preview loads while Window is only passed through */
await st('flat');await p.waitForTimeout(1200);await p.evaluate(()=>{window.__loads=0;document.getElementById('bd-of-prev').addEventListener('load',()=>{window.__loads++;});});
await st('win-edit');await p.waitForTimeout(380);await st('flat');await p.waitForTimeout(1200);
if(await p.evaluate(()=>window.__loads>0))fail('T5','Window loaded a page while only passing through');
for(const v of ['flat','win-edit','explode','flat'])await tap('view '+v,()=>st(v),true,v==='win-edit'?1600:700);
await tap('timeline',()=>clk('#bd-of-vtl'));
const out=await p.evaluate(()=>[...document.querySelectorAll('.bd-of-list [data-pg]')].filter(e=>e.getClientRects().length).length);
const t1=await p.evaluate(()=>[...document.querySelectorAll('.bd-of-list [data-pg]')].map(e=>e.className).join('|'));await p.waitForTimeout(900);
const t2=await p.evaluate(()=>[...document.querySelectorAll('.bd-of-list [data-pg]')].map(e=>e.className).join('|'));
if(!out)fail('T4','the timeline did not show');if(t1!==t2)fail('T4','the timeline names moved after it was shown');
const up=()=>p.evaluate(()=>document.getElementById('bd-of-app').classList.contains('is-sh'));
const gname=()=>p.evaluate(()=>{const g=document.getElementById('bd-of-gname'),i=g.querySelector('input');return i?i.value+' · '+i.getAttribute('data-set'):g.textContent;});
/* v168: on a phone the tree lies under the view bar; neither its button nor a tap in it raises the tools */
if(await up())fail('T6','the tree button raised the tools');await clk('.bd-of-list [data-pg]');await p.waitForTimeout(400);if(await up())fail('T6','a tap on a page in the tree raised the tools');const n1=await gname();if(!n1)fail('T6','the tools bar shows no name');
await clk('[data-do=switch]');await p.waitForTimeout(400);if(await gname()===n1)fail('T6','the tools bar kept the page name after the site was tapped');
await tap('timeline off',()=>clk('#bd-of-vtl'));if(await p.evaluate(()=>!!document.querySelector('.bd-of-list [data-pg]').getClientRects().length))fail('T4','the tree button did not put the tree away');if(await up())fail('T6','the tools were up before the arrow');
await tap('tools up',()=>clk('#bd-of-garrow'));if(!await up())fail('T6','the arrow did not open the tools');
const f1=await foot();if(!f1.acts||f1.acts[1]>f1.vh+1)fail('T3','the foot is cut by the window (site tools)');if(f1.swap&&f1.swap[1]>f1.acts[0]+1)fail('T3','Switch site lies over the foot');if(f1.panel[1]>(f1.swap||f1.acts)[0]+1)fail('T3','the tools run under the foot');
await tap('device phone',()=>clk('[data-do=device][data-v=phone]'));await tap('device desk',()=>clk('[data-do=device][data-v=desk]'));

await tap('tools down',()=>clk('#bd-of-garrow'));if(await up())fail('T6','the arrow did not close the tools');
/* v193: the site row opens Window (the site's tools live there); the map's pages are tapped in Flat */
await st('flat');await p.waitForTimeout(800);await tap('page',()=>clk('.bd-of-mp'));if(await up())fail('T6','a tap on a page on the map slid the tools up');await clk('#bd-of-garrow');await p.waitForTimeout(450);const f2=await foot();await tap('page again',()=>clk('.bd-of-mp'));const f3=await foot();
if(f2.acts&&f3.acts&&f2.acts[0]!==f3.acts[0])fail('T3','the foot moved between a sheet and its page ('+f2.acts[0]+' → '+f3.acts[0]+')');
if(f3.acts&&f1.acts&&f3.acts[1]!==f1.acts[1])fail('T3','the foot moved between the site and a page ('+f1.acts[1]+' → '+f3.acts[1]+')');
await b.close();srv.close();console.log('TOTAL · '+bad.length+' faults');process.exit(bad.length?1:0);})().catch(e=>{console.error('TAPS CRASHED',e);process.exit(2);});
