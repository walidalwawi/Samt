/* TAPS · /office on a phone (3 Dec; v234: the editor layout) · node qa/taps.js
The visual gate looks at screens that have come to rest. This one looks at the moment after a tap, where the glitches Walid recorded were:
T1 a view chosen in the views pill's menu is where the office lands: the pill names it at once and at rest, the menu ticks it and closes, the app is on it;
T2 a tap that is not a view (a tree row, the device, the Tabs button) never rebuilds the views pill and never changes its name;
T3 the top bar (Live · Undo · Discard · Publish) keeps its place whatever the tools show, lies inside the window, takes its own taps, and the tools sheet never runs under it or under the pill;
T6 the tools never slide up by themselves: opening the tabs, switching views or the device does not raise them; choosing something does, and names it in the sheet's header; the sheet's close control lowers it;
T4 the tabs list shows its rows the first time it is opened, the names do not move after, and it closes when a row is picked;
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
const NAMES={explode:'Explode',flat:'Flat','win-edit':'Window','win-rend':'Pen','win-view':'Eye'},CLS={explode:'is-explode',flat:'is-flat','win-edit':'is-window','win-rend':'is-window','win-view':'is-window'};
/* a view is chosen as Walid chooses it: the pill, then its row in the menu */
const st=async v=>{if(!await clk('#bd-of-vbtn'))return false;await p.waitForTimeout(120);return clk('#bd-of-vmenu [data-do=vgo][data-v="'+v+'"]');};
const pill=()=>p.evaluate(()=>{const n=document.getElementById('bd-of-vname');return n?n.textContent.trim():'';});
const land=v=>p.evaluate(([v,name,cls])=>{const o=[],ap=document.getElementById('bd-of-app'),n=document.getElementById('bd-of-vname'),on=[...document.querySelectorAll('#bd-of-vmenu [data-do=vgo][aria-checked=true]')];
if(!n||n.textContent.trim()!==name)o.push('pill reads '+(n?n.textContent.trim():'nothing')+', not '+name);
if(on.length!==1||on[0].getAttribute('data-v')!==v)o.push('menu ticks '+(on.map(e=>e.getAttribute('data-v')).join(',')||'nothing'));
if(!ap.classList.contains(cls))o.push('app is not '+cls);if(ap.classList.contains('is-vm'))o.push('menu still open');return o.join(' · ');},[v,NAMES[v],CLS[v]]);
const view=async(v,wait)=>{if(await st(v)===false)return fail('T0','view '+v+' could not be chosen');await p.waitForTimeout(30);const n=await pill();if(n!==NAMES[v])fail('T1','view '+v+' · right after the tap the pill reads '+n);await p.waitForTimeout(wait||700);const f=await land(v);if(f)fail('T1','view '+v+' · at rest: '+f);};
const tap=async(label,fn,wait)=>{await p.evaluate(()=>{window.__pill=document.getElementById('bd-of-vbtn');window.__pn=document.getElementById('bd-of-vname').textContent;});if(await fn()===false)return fail('T0',label+' could not be tapped');await p.waitForTimeout(wait||600);
if(!await p.evaluate(()=>window.__pill===document.getElementById('bd-of-vbtn')))fail('T2',label+' rebuilt the views pill');if(!await p.evaluate(()=>window.__pn===document.getElementById('bd-of-vname').textContent))fail('T2',label+' changed the views pill\'s name');};
const up=()=>p.evaluate(()=>document.getElementById('bd-of-app').classList.contains('has-tools'));
const hname=()=>p.evaluate(()=>{const h=document.getElementById('bd-of-pinbox'),i=h&&h.querySelector('input.is-name');return i?i.value+' · '+i.getAttribute('data-set'):(h?h.textContent.trim():'');});
const top=()=>p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)];};
const hit=s=>{const e=document.querySelector(s);if(!e)return 'missing';const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h&&(h===e||e.contains(h))?'':'covered';};
return {bar:q('#bd-of-top'),pub:q('#bd-of-pub'),undo:q('#bd-of-acts [data-do=undo]'),disc:q('#bd-of-disc'),panel:q('#bd-of-panel'),pill:q('#bd-of-vbtn'),hits:['#bd-of-pub','#bd-of-acts [data-do=undo]','#bd-of-vbtn','#bd-of-tabsb'].map(s=>s+' '+hit(s)).filter(x=>!/ $/.test(x)),vw:innerWidth,vh:innerHeight};});
const topOK=(t,label)=>{if(!t.bar||!t.pub||!t.undo)return fail('T3',label+' · the top bar or Publish is not drawn');if(t.pub[2]>t.vw+1||t.pub[0]<0||t.bar[3]>t.vh)fail('T3',label+' · Publish lies outside the window');t.hits.forEach(h=>fail('T3',label+' · '+h));if(t.panel&&t.panel[1]<t.bar[3]-1)fail('T3',label+' · the tools run under the top bar');if(t.panel&&t.pill&&t.panel[1]<t.pill[3]-1)fail('T3',label+' · the tools cover the views pill');/* v290: on a phone the pill stands above whichever sheet is up */};
/* T5 first. The office opens on the eye (v233), so a page is already drawn: leave for Flat, then count the pages the preview loads while Window is only passed through */
if(await pill()!=='Eye')fail('T1','the office did not open on the eye (pill reads '+await pill()+')');
await st('flat');await p.waitForTimeout(1200);await p.evaluate(()=>{window.__loads=0;document.getElementById('bd-of-prev').addEventListener('load',()=>{window.__loads++;});});
await st('win-edit');await p.waitForTimeout(260);await st('flat');/* 260 + the 120 the menu takes to open = 380 ms in Window, as before */await p.waitForTimeout(1200);
if(await p.evaluate(()=>window.__loads>0))fail('T5','Window loaded a page while only passing through');
for(const v of ['flat','win-edit','win-rend','win-view','explode','win-edit'])await view(v,v.startsWith('win')?1600:700);
/* T6 + T4: the Tabs button shows the list and raises nothing; a row picked closes the list and brings the tools up with its name */
if(await up())fail('T6','the tools were up before anything was chosen');
await tap('tabs',()=>clk('#bd-of-tabsb'));
const out=await p.evaluate(()=>[...document.querySelectorAll('#bd-of-side [data-pg]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>0&&r.left<innerWidth;}).length);
const t1=await p.evaluate(()=>[...document.querySelectorAll('#bd-of-side [data-pg]')].map(e=>e.className+Math.round(e.getBoundingClientRect().top)).join('|'));await p.waitForTimeout(900);
const t2=await p.evaluate(()=>[...document.querySelectorAll('#bd-of-side [data-pg]')].map(e=>e.className+Math.round(e.getBoundingClientRect().top)).join('|'));
if(!out)fail('T4','the tabs list did not show');if(t1!==t2)fail('T4','the tabs names moved after they were shown');if(await up())fail('T6','the Tabs button raised the tools');
await tap('page row',async()=>{const r=await p.evaluate(()=>{const e=[...document.querySelectorAll('#bd-of-side [data-pg]')].filter(e=>e.getClientRects().length)[0];const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2];});await p.mouse.click(r[0],r[1]);},900);
if(await p.evaluate(()=>document.getElementById('bd-of-app').classList.contains('is-tl')))fail('T4','the tabs list stayed open after a row was picked');
if(!await up())fail('T6','choosing a page did not bring the tools up');const n1=await hname();if(!/page\.title/.test(n1))fail('T6','the tools header does not name the page ('+n1+')');
const f1=await top();topOK(f1,'a page');
await tap('device phone',()=>clk('[data-do=device][data-v=phone]'));await tap('device desk',()=>clk('[data-do=device][data-v=desk]'));
await tap('close',()=>clk('#bd-of-px'),500);if(await up())fail('T6','the close control did not lower the tools');
await view('flat');if(await up())fail('T6','a view change raised the tools');await view('win-edit',1600);if(await up())fail('T6','a view change raised the tools');
await clk('#bd-of-tabsb');await p.waitForTimeout(400);if(await up())fail('T6','the Tabs button raised the tools');
await tap('site row',()=>clk('#bd-of-side [data-do=switch]'),900);if(!await up())fail('T6','choosing the site did not bring its tools up');if(await hname()===n1)fail('T6','the tools header kept the page name after the site was chosen');
const f2=await top();topOK(f2,'the site');
if(f1.pub&&f2.pub&&f1.pub.join()!==f2.pub.join())fail('T3','Publish moved between a page and the site ('+f1.pub+' → '+f2.pub+')');
/* v193: the map's pages are tapped in Flat; a tap there chooses, the tools follow */
await clk('#bd-of-px');await p.waitForTimeout(400);await view('flat');await tap('page on the map',()=>clk('.bd-of-mp'));const f3=await top();topOK(f3,'a page in Flat');
if(f1.pub&&f3.pub&&f1.pub.join()!==f3.pub.join())fail('T3','Publish moved between Window and Flat ('+f1.pub+' → '+f3.pub+')');
await b.close();srv.close();console.log('TOTAL · '+bad.length+' faults');process.exit(bad.length?1:0);})().catch(e=>{console.error('TAPS CRASHED',e);process.exit(2);});
