/* SIZES · /office · strict sizes (4 Dec) · node qa/sizes.js
"A page can go past its content and a sheet can go past a page", never the other way. On the iPad size, for the desktop and the phone layout, every page that sits in a sheet is chosen in Isolate and its top and bottom handles, then its sheet's, are pulled hard inwards, slowly and in one jump:
S1 after the pull no page of the site is shorter than its content needs (one window at most), unless it already was and did not get shorter;
S2 the pull did move something when there was room (the hold is not a freeze).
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
console.log('SIZES · /office · '+SITE);
const W=ms=>p.waitForTimeout(ms);
const clk=(sel,i)=>p.evaluate(([sel,i])=>{const e=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length)[i||0];if(!e)return false;e.click();return true;},[sel,i]);
const pick=id=>p.evaluate(id=>{const n=document.querySelector('.bd-of-list [data-pg="'+id+'"]');if(!n)return false;const r=n.getBoundingClientRect(),o={bubbles:true,clientX:r.left+6,clientY:r.top+6,pointerId:1};n.dispatchEvent(new PointerEvent('pointerdown',o));document.dispatchEvent(new PointerEvent('pointerup',o));return true;},id);
const sizes=()=>p.evaluate(()=>window.bdOfSizes());
/* v234: views and the device are chosen in the views pill's menu; v235: from 601px, where the view bar fits, on the bar */
const menu=async sel=>{if(await p.evaluate(()=>document.getElementById('bd-of-head').classList.contains('is-vbar')))return clk('#bd-of-vbar '+sel);if(!await clk('#bd-of-vbtn'))return false;await W(150);return clk('#bd-of-vmenu '+sel);};
let pulls=0,moved=0;
const pull=async(what,h,jump)=>{const at=await p.evaluate(h=>{const e=[...document.querySelectorAll('#bd-of-map [data-h="'+h+'"]')].filter(e=>e.getClientRects().length)[0];if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];},h);if(!at)return;
const dy=(h.slice(-1)==='t'?1:-1)*520,a=await sizes(),n=jump?1:10;pulls++;
await p.mouse.move(at[0],at[1]);await p.mouse.down();for(let i=1;i<=n;i++){await p.mouse.move(at[0],at[1]+dy*i/n);await W(30);}
const d=await sizes();await p.mouse.up();await W(500);const z=await sizes();
if(process.env.DBG)console.log(what,h,JSON.stringify([a,d,z].map(s=>s.map(x=>x.name+':'+Math.round(x.h)+'/'+Math.round(x.need)).join(' '))));[d,z].forEach((s,t)=>s.forEach((x,i)=>{const lim=Math.min(x.need,a[i].h);if(x.h<lim-1)fail('S1',what+' · '+h+(jump?' in one jump':'')+(t?' · after':' · during')+' · '+x.name+' is '+Math.round(x.h)+' px, its content needs '+Math.round(x.need));}));
if(z.some((x,i)=>Math.abs(x.h-a[i].h)>1))moved++;
await clk('[data-do=undo]');await W(500);};
for(const dev of ['desk','phone']){await menu('[data-do=device][data-v='+dev+']');await W(900);
const ids=(await sizes()).map(x=>x.id);
for(const id of ids.slice(0,8)){for(const jump of [false,true]){
if(!await pick(id))continue;await W(400);await menu('[data-do=vgo][data-v=flat]');await W(1300);
const nm=dev+' · '+await p.evaluate(()=>(document.querySelector('#bd-of-pinbox input.is-name')||{}).value||'page');
await pull(nm,'page:b',jump);await pull(nm,'page:t',jump);
await clk('#bd-of-pinbox [data-do=crumb][data-v^="sheet:"]');await W(600);
await pull(nm+' · its sheet','sheet:b',jump);await pull(nm+' · its sheet','sheet:t',jump);
await menu('[data-do=vgo][data-v=flat]');await W(500);}}}
if(!pulls)fail('S0','no handle could be pulled: the test found nothing to drag');
else if(!moved)fail('S2','nothing moved in '+pulls+' pulls: the hold froze every handle');
console.log('TOTAL · '+bad.length+' fault'+(bad.length===1?'':'s')+' · '+pulls+' pulls, '+moved+' moved something');
await b.close();srv.close();process.exit(bad.length?1:0);})();
