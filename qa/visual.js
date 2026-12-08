/* VISUAL GATE · /office (2 Dec) · node qa/visual.js [phone,ipad] [--json FILE] [--state REGEX] [--shots DIR]
Opens /office on the phone (393 × 852) and the iPad (1194 × 834) with this repo's content (a stub GitHub serves it), visits every screen in
qa/screens.js and runs the shared checks in qa/gate.js (DESIGN.md §1). One line per fault; exit 1 when there is any fault not on the allow-list.
GT_REPO = the repo whose content is loaded (default this one) · OFFICE_SITE = samt | walidalwawi (default from the folder name). */
const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('playwright');
const {MEASURE,FLOATS,PROBE,FONTS}=require('./gate.js');
const {C,ALLOW,STATES,W}=require('./screens.js');
const ROOT=path.join(__dirname,'..'),SITEDIR=path.join(ROOT,'site'),REPO=process.env.GT_REPO||ROOT;
const SITE=process.env.OFFICE_SITE||(/samt/i.test(REPO)?'samt':'walidalwawi');
const ARGS=process.argv.slice(2),opt=k=>{const i=ARGS.indexOf(k);return i>-1?ARGS[i+1]:null;};
const DEVS=(ARGS.find(a=>/^(phone|ipad)(,(phone|ipad))*$/.test(a))||'phone,ipad').split(',');
const ONLY=opt('--state')?new RegExp(opt('--state')):null,JSONOUT=opt('--json'),SHOTS=opt('--shots');
const SIZES={phone:{width:393,height:852},ipad:{width:1194,height:834}};
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json','.woff2':'font/woff2'};
const serve=()=>new Promise(res=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/office')p='/office.html';if(p==='/admin')p='/admin.html';if(p.endsWith('/'))p+='index.html';
const f=path.join(SITEDIR,p);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end('no');return;}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(b);});});s.listen(0,()=>res(s));});
const files=()=>{const out=[];const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(x=>{if(x.name==='.git'||x.name==='node_modules')return;const f=path.join(d,x.name);if(x.isDirectory())walk(f);else out.push(path.relative(REPO,f));});walk(REPO);return out;};
const gh=r=>{const q=r.request(),u=q.url().split('?')[0],m=q.method(),ok=j=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});
if(m==='GET'&&u.includes('/contents/')){const f=path.join(REPO,u.split('/contents/')[1]);if(fs.existsSync(f)&&fs.statSync(f).isFile())return ok({sha:'x',content:fs.readFileSync(f).toString('base64')});return r.fulfill({status:404,contentType:'application/json',body:'{}'});}
if(m==='GET'&&u.includes('/git/ref/heads/main'))return ok({object:{sha:'head1'}});
if(m==='GET'&&u.includes('/git/commits/head1'))return ok({tree:{sha:'tree1'}});
if(m==='GET'&&u.includes('/git/trees/'))return ok({tree:files().map(p=>({path:p,type:'blob'}))});
if(m==='GET')return ok({name:SITE});
return r.fulfill({status:404,contentType:'application/json',body:'{}'});};

(async()=>{const t0=Date.now(),all=[],unreached=[];const srv=await serve(),port=srv.address().port;
console.log('VISUAL GATE · /office · '+SITE+' · allow-list: '+ALLOW.length+' entries');
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const ALLOWSEL=ALLOW.filter(a=>a.rule==='R6').map(a=>a.sel).join(',');
await Promise.all(DEVS.map(async dev=>{
for(const s of STATES.filter(s=>!ONLY||ONLY.test(s.id))){
const ctx=await b.newContext({viewport:SIZES[dev],hasTouch:true,deviceScaleFactor:1});
const theme=s.theme===undefined?'draw':s.theme;
await ctx.addInitScript(([site,theme])=>{localStorage.setItem('bd-gh-key','t');localStorage.setItem('bd-site-current',site);localStorage.setItem('bd-office-ui',JSON.stringify({theme}));},[SITE,theme]);
await ctx.route('https://api.github.com/**',gh);
await ctx.route('https://cdnjs.cloudflare.com/**',r=>r.fulfill({status:200,body:''}));
await FONTS(ctx);
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.goto('http://localhost:'+port+'/office');
try{await p.waitForSelector('.bd-of-map',{timeout:40000});}catch(e){unreached.push(dev+' · '+s.id+' (office did not load)');await ctx.close();continue;}
await W(1800);await p.evaluate(()=>document.fonts.ready);
if(s.go){const ok=await s.go(p);if(!ok){unreached.push(dev+' · '+s.id);await ctx.close();continue;}await W(1000);}
await p.evaluate(async()=>{const t=performance.now();while(performance.now()-t<3000){if(!document.getAnimations().some(a=>a.playState==='running'&&a.effect&&a.effect.getTiming().iterations!==Infinity))return;await new Promise(r=>setTimeout(r,100));}});
if(SHOTS){fs.mkdirSync(SHOTS,{recursive:true});await p.screenshot({path:path.join(SHOTS,(dev+'-'+s.id).replace(/[^a-z0-9-]+/gi,'_')+'.png')});}
/* R7 · a site's name is Walid's own data (DESIGN.md §1): on the site switch it may end in a one-line … (8 Dec: "Walid Al Wawi" on Samt's iPad tools) */
const USER=await p.evaluate(()=>(window.BD_SITES||[]).map(x=>x.name).filter(Boolean));
const m=await p.evaluate(MEASURE,{HIS:[],USER,ALLOW,C});const fl=await p.evaluate(FLOATS,C);const pr=await PROBE(p,ALLOWSEL,C);
m.res.concat(fl,pr).forEach(v=>all.push(Object.assign({dev,state:s.id},v)));
if(errs.length)all.push({dev,state:s.id,rule:'ERR',ctx:'page',el:'console',nums:errs.join(' | ').slice(0,300),his:'',allow:''});
await ctx.close();}}));
await b.close();srv.close();
const key=v=>[v.dev,v.rule,v.ctx,v.el,v.nums].join('|'),fold=new Map();
all.forEach(v=>{const k=key(v);if(!fold.has(k))fold.set(k,Object.assign({states:[]},v));if(!fold.get(k).states.includes(v.state))fold.get(k).states.push(v.state);});
const rows=[...fold.values()],bad=rows.filter(v=>!v.allow),by={};bad.forEach(v=>{by[v.rule]=(by[v.rule]||0)+1;});
['R1','R2','R3','R4','R5','R6','R7','R8','R9','ERR'].forEach(r=>{const l=bad.filter(v=>v.rule===r);if(!l.length)return;console.log('\n'+r+' · '+l.length);
l.forEach(v=>console.log('  '+v.rule+' · '+v.dev+' · '+v.states[0]+(v.states.length>1?' (+'+(v.states.length-1)+' states)':'')+' · '+v.ctx+' · '+v.el+' · '+v.nums));});
if(unreached.length){console.log('\nSTATES NOT REACHED · '+unreached.length);unreached.forEach(u=>console.log('  '+u));}
console.log('\nTOTAL · '+bad.length+' violations ('+Object.entries(by).map(([k,v])=>k+' '+v).join(' · ')+') · '+unreached.length+' states not reached · '+Math.round((Date.now()-t0)/1000)+' s');
if(JSONOUT)fs.writeFileSync(JSONOUT,JSON.stringify({by,rows,unreached},null,1));
process.exit(bad.length||unreached.length?1:0);})().catch(e=>{console.error('VISUAL GATE CRASHED',e);process.exit(2);});
