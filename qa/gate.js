/* GATE · the shared design gate (DESIGN.md §1) · the same file in every repo (Bodydept, Samt, Walidalwawi)
Runs in the page and measures every visible element against the nine checks: R1 fit · R2 line · R3 padding · R4 gap · R5 room ·
R6 control (with PROBE: the control-height token raised 4 px, every control must grow) · R7 cut · R8 overlap (with FLOATS: nothing under the
floating buttons at the end of the scroll). R9 is the project's own (in its screens.js). Every number comes from the project's tokens.
A project passes its own config C (selectors and token names) from its qa/screens.js:
C = { tok:{ctl,s1,s2,s3,rad,r,gap,f:[...],bw}, phone, root, float, sheets, skip, fabs, card, cardType, popup, popupTitle, cardish, surfBase,
parts, fixed, unfixed, popCard, ticket, head, floatSheet, surf, ctl, ctlProbe, stuck, stage, floatBody, floatEls }
Used as: page.evaluate(MEASURE,{HIS,USER,ALLOW,C}) · page.evaluate(FLOATS,C) · PROBE(page,ALLOWSEL,C) */
/* THE MEASURE · runs in the page · returns raw violations */
const MEASURE=function(arg){
const {HIS,USER}=arg;const C=arg.C;
const H=document.documentElement,cs0=getComputedStyle(H);
const tk=n=>parseFloat(cs0.getPropertyValue(n));
const T={ctl:tk(C.tok.ctl),s1:tk(C.tok.s1),s2:tk(C.tok.s2),s3:tk(C.tok.s3),rad:tk(C.tok.rad),r:tk(C.tok.r),gap:tk(C.tok.gap),f:C.tok.f.map(tk),bw:tk(C.tok.bw)||1};
const PH=innerWidth<=C.phone;const STEPS=[T.s1,T.s2,T.s3];const E=0.5;
const out=[];
/* STUCK · a position:sticky control that is stuck now (its place differs from where it would sit in the flow) floats over what scrolls under it: it is no one's neighbour for R4 (27 Nov, Save on the new promo code form) · measured before anything else is read */
const STUCK=new Set();[...document.querySelectorAll(C.stuck)].forEach(e=>{if(getComputedStyle(e).position!=='sticky'||!e.getClientRects().length)return;const a=e.getBoundingClientRect();const v=e.style.getPropertyValue('position'),pr=e.style.getPropertyPriority('position');e.style.setProperty('position','static','important');const b=e.getBoundingClientRect();if(v)e.style.setProperty('position',v,pr);else e.style.removeProperty('position');if(Math.abs(a.top-b.top)>0.5||Math.abs(a.left-b.left)>0.5)STUCK.add(e);});
const al=c=>{if(!c||c==='transparent')return 0;let m=c.match(/\/\s*([\d.]+)(%?)\s*\)$/);if(m)return m[2]?+m[1]/100:+m[1];m=c.match(/rgba\(([^)]+)\)/);if(m)return +m[1].split(',')[3];return /^(rgb|color|oklab|oklch|lab|lch|hsl)/.test(c)?1:0;};
const CS=new Map();const st=e=>{let s=CS.get(e);if(!s){s=getComputedStyle(e);CS.set(e,s);}return s;};
const R=new Map();const rc=e=>{let r=R.get(e);if(!r){r=e.getBoundingClientRect();R.set(e,r);}return r;};
/* a fill the same as the box under it cannot be seen: it is not a box */
const bgUnder=e=>{let p=e.parentElement;while(p&&p.nodeType===1){const c=st(p).backgroundColor;if(al(c)>0.02)return c;p=p.parentElement;}return '';};
const fill=e=>{const s=st(e);if(s.backgroundImage!=='none'&&!/url\(/.test(s.backgroundImage))return true;return al(s.backgroundColor)>0.02&&s.backgroundColor!==bgUnder(e);};
const line=e=>{const s=st(e);return ['Top','Right','Bottom','Left'].every(k=>parseFloat(s['border'+k+'Width'])>0&&al(s['border'+k+'Color'])>0.02);};
const masked=e=>{const s=st(e),m=s.maskImage||s.webkitMaskImage;return !!m&&m!=='none';};
/* painted: a box the eye sees (a fill or a full outline) · a masked shape is an icon, not a box */
const PAINT=new Map();const painted=e=>{let v=PAINT.get(e);if(v===undefined){v=e.nodeType===1&&!(e instanceof SVGElement)&&!masked(e)&&(fill(e)||line(e));PAINT.set(e,v);}return v;};
const name=e=>{if(!e||e.nodeType!==1)return '?';const w=e.getAttribute('data-what');const cl=[...e.classList].filter(c=>!/^is-|^has-/.test(c)).slice(0,2).join('.');return (w?'['+w+'] ':'')+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(cl?'.'+cl:'');};
const ROOTS=[];
const fl=(C.float&&document.querySelector(C.float));
const sheets=[...document.querySelectorAll(C.sheets)].filter(e=>e.getClientRects().length&&rc(e).height>10&&!e.closest(C.skip));
if(fl)ROOTS.push(fl);sheets.forEach(s=>{if(!ROOTS.some(r=>r.contains(s)))ROOTS.push(s);});
const modal=ROOTS.length>0;
if(!modal){const g=document.querySelector(C.root);if(g)ROOTS.push(g);}
const FABS=[...document.querySelectorAll(C.fabs)].filter(e=>e.getClientRects().length&&st(e).visibility!=='hidden');
const ctx=e=>{const c=e.closest(C.card);if(c&&!(C.popup&&c.closest(C.popup)))return (c.className.match(new RegExp(C.cardType))||[,'card'])[1];if(C.popup&&e.closest(C.popup))return 'popup:'+((document.querySelector(C.popupTitle)||{}).textContent||'').trim().slice(0,20);return 'page';};
/* clip: the box an element can be seen in (overflow of its ancestors), cached */
const CLIP=new Map();
const clipOf=e=>{if(CLIP.has(e))return CLIP.get(e);const p=e.parentElement;let c=p?clipOf(p):{l:-1e5,t:-1e5,r:1e5,b:1e5,scroll:false};
if(p){const s=st(p);if(s.overflowX!=='visible'||s.overflowY!=='visible'){const r=rc(p),sx=/auto|scroll/.test(s.overflowX),sy=/auto|scroll/.test(s.overflowY);
/* a scroller does not hide what is scrolled out of view: it can be reached, so its axis starts again from nothing */
c={l:sx?-1e5:Math.max(c.l,s.overflowX!=='visible'?r.left:-1e5),t:sy?-1e5:Math.max(c.t,s.overflowY!=='visible'?r.top:-1e5),r:sx?1e5:Math.min(c.r,s.overflowX!=='visible'?r.right:1e5),b:sy?1e5:Math.min(c.b,s.overflowY!=='visible'?r.bottom:1e5),scroll:c.scroll||sx||sy};}}
CLIP.set(e,c);return c;};
const seen=e=>{if(!e.getClientRects().length)return false;const r=rc(e);if(r.width<1||r.height<1)return false;if(!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))return false;const c=clipOf(e);return r.right>c.l+1&&r.left<c.r-1&&r.bottom>c.t+1&&r.top<c.b-1;};
const inflow=e=>{const p=st(e).position;return p!=='absolute'&&p!=='fixed';};
const placed=e=>{let x=e;while(x&&x.nodeType===1&&!x.matches(C.cardish)){if(!inflow(x))return true;x=x.parentElement;}return false;};
/* everything visible under the roots (panel excluded) */
const ALLV=[];ROOTS.forEach(r=>{ALLV.push(r);r.querySelectorAll('*').forEach(e=>{if(e.closest(C.skip+',svg>*,template'))return;if(e.tagName==='TEMPLATE'||e.tagName==='SCRIPT'||e.tagName==='STYLE')return;if(seen(e))ALLV.push(e);});});
FABS.forEach(f=>ALLV.push(f));
const VIS=new Set(ALLV);
const iconFont=e=>/Material Symbols|Material Icons/.test(st(e).fontFamily); /* an icon font's ligature is an icon, not text (2 Dec) */
const hasText=e=>!iconFont(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
/* a text's box: its words across, its line box down (a block's own box; an inline's content area) */
const cut=(r,e)=>{const c=clipOf(e),s=st(e);let l=c.l,t=c.t,rr=c.r,b=c.b;if(s.overflowX!=='visible'){const q=rc(e);l=Math.max(l,q.left);rr=Math.min(rr,q.right);}
const o={left:Math.max(r.left,l),right:Math.min(r.right,rr),top:Math.max(r.top,t),bottom:Math.min(r.bottom,b)};return o.right>o.left&&o.bottom>o.top?o:null;};
const textRect=e=>{let r0=textRun(e);if(!r0)return null;r0=cut(r0,e);if(!r0)return null; /* only what can be seen: an ellipsis or a clip hides the rest */if(st(e).display!=='inline'){const b=rc(e),s=st(e),t=b.top+parseFloat(s.paddingTop)+parseFloat(s.borderTopWidth),bt=b.bottom-parseFloat(s.paddingBottom)-parseFloat(s.borderBottomWidth);return {left:r0.left,right:r0.right,top:t,bottom:bt};}return r0;};
const textRun=e=>{let u=null;e.childNodes.forEach(n=>{if(n.nodeType!==3||!n.textContent.trim())return;const g=document.createRange();g.selectNodeContents(n);[...g.getClientRects()].forEach(q=>{if(q.width<0.5)return;u=u?{left:Math.min(u.left,q.left),top:Math.min(u.top,q.top),right:Math.max(u.right,q.right),bottom:Math.max(u.bottom,q.bottom)}:{left:q.left,top:q.top,right:q.right,bottom:q.bottom};});});return u;};
const isIcon=e=>iconFont(e)||e instanceof SVGSVGElement||masked(e)||e.tagName==='IMG'||e.tagName==='CANVAS'||e.tagName==='VIDEO';
const CTL=C.ctl;
/* an item: what the eye sees as one thing (a painted box, an icon, a text leaf) */
const ITEM=new Map();const item=e=>{let v=ITEM.get(e);if(v!==undefined)return v;v=null;
if(painted(e)||isIcon(e)||e.matches('input,select,textarea'))v=rc(e);else if(hasText(e)){const t=textRect(e);if(t)v=t;}
else if(!e.children.length&&/^"/.test(getComputedStyle(e,'::before').content)&&getComputedStyle(e,'::before').content!=='""')v=rc(e); /* a line kept by its ::before (an empty summary holding its place) is content */
else if(!e.children.length&&(e.tagName==='I'||e.tagName==='B'||e.tagName==='SPAN')&&(st(e).backgroundImage!=='none'||st(e).maskImage&&st(e).maskImage!=='none'||st(e).webkitMaskImage&&st(e).webkitMaskImage!=='none'))v=rc(e);
ITEM.set(e,v);return v;};
const holderOf=e=>{let p=e.parentElement;while(p&&VIS.has(p)){if(painted(p))return p;if(ROOTS.includes(p))return p;p=p.parentElement;}return null;};
const SURF=C.surf;
const isSurf=e=>e.matches(SURF)||(painted(e)&&rc(e).height>T.ctl*1.6&&!e.matches(CTL));
const add=(rule,e,nums,other)=>{out.push({rule,ctx:ctx(e),el:name(e),nums,key:e,other:other||null});};
/* the content box of a surface: union of its visible items (in flow, inside it) */
const content=(s)=>{let u=null,first=null,last=null;const sr=rc(s);
s.querySelectorAll('*').forEach(e=>{if(!VIS.has(e))return;const up=anc(e,s);if(!inflow(e)||up.some(a=>!inflow(a)))return;
/* what scrolls inside the box counts as the scroller; a card head is one row of the control height */
const scr=a=>/auto|scroll/.test(st(a).overflowX+st(a).overflowY)&&(a.scrollHeight>a.clientHeight+1||a.scrollWidth>a.clientWidth+1);
if(up.some(a=>a.matches(C.head)||scr(a)))return;
const it=e.matches(C.head)||scr(e)?rc(e):item(e);if(!it)return;
/* a box painted inside a painted child counts as that child */
let p=e.parentElement,inner=false;while(p&&p!==s){if(painted(p)){inner=true;break;}p=p.parentElement;}if(inner)return;
u=u?{left:Math.min(u.left,it.left),top:Math.min(u.top,it.top),right:Math.max(u.right,it.right),bottom:Math.max(u.bottom,it.bottom)}:{left:it.left,top:it.top,right:it.right,bottom:it.bottom};
if(!first||it.top<first.r.top)first={e,r:it};if(!last||it.bottom>last.r.bottom)last={e,r:it};});
return u?{u,first,last}:null;};
const ANC=new Map();function anc(e,stop){const a=[];let p=e.parentElement;while(p&&p!==stop){a.push(p);p=p.parentElement;}return a;}
const inner=e=>{const r=rc(e),s=st(e);return {left:r.left+parseFloat(s.borderLeftWidth),top:r.top+parseFloat(s.borderTopWidth),right:r.right-parseFloat(s.borderRightWidth),bottom:r.bottom-parseFloat(s.borderBottomWidth)};};
const f1=x=>Math.round(x*10)/10;
const scrolls=e=>{const s=st(e);return /auto|scroll/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1;};

/* R1 · a painted thing inside a painted row or control */
ALLV.forEach(h=>{if(!painted(h)||isSurf(h)||ROOTS.includes(h)||rc(h).height<T.ctl*0.75-E)return; /* a meter's track is not a row */
const kids=[];h.querySelectorAll('*').forEach(d=>{if(!VIS.has(d)||!painted(d)||!inflow(d))return;if(holderOf(d)!==h)return;kids.push(d);});
if(!kids.length)return;const hi=inner(h);
const tops=kids.map(d=>rc(d).top),bots=kids.map(d=>rc(d).bottom);
if(Math.min(...bots)<Math.max(...tops))return; /* more than one line: that is padding (R3) */
const ho=rc(h);kids.forEach(d=>{const r=rc(d),a=r.top-ho.top,b=ho.bottom-r.bottom; /* from the box's visible outer edge: the tokens compose that way (a control's height includes its line) */
if(Math.min(a,b)<T.s1-E||Math.abs(a-b)>E)add('R1',d,'in '+name(h)+' '+f1(ho.height)+' high: above '+f1(a)+' below '+f1(b)+' (equal, at least '+T.s1+')');});});

/* R2 · items side by side share one line */
ALLV.forEach(p=>{const s=st(p);if(/^(table|contents)$/.test(s.display))return;
const kids=[...p.children].filter(k=>VIS.has(k)&&inflow(k));if(kids.length<2)return;
const box=k=>{const it=item(k);if(it)return {r:it,k:painted(k)||isIcon(k)||k.matches('input,select')?'box':'text'};
/* a wrapper: its items together */let u=null,kind='text';k.querySelectorAll('*').forEach(d=>{if(!VIS.has(d)||!inflow(d))return;const q=item(d);if(!q)return;if(painted(d)||isIcon(d))kind='box';u=u?{left:Math.min(u.left,q.left),top:Math.min(u.top,q.top),right:Math.max(u.right,q.right),bottom:Math.max(u.bottom,q.bottom)}:{left:q.left,top:q.top,right:q.right,bottom:q.bottom};});return u?{r:u,k:kind}:null;};
const bs=kids.map(k=>({k,b:box(k)})).filter(x=>x.b&&x.b.r.bottom-x.b.r.top<=T.ctl+E&&x.b.r.right-x.b.r.left>0);
for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const A=bs[i].b.r,B=bs[j].b.r;
const ov=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);if(ov<Math.min(A.bottom-A.top,B.bottom-B.top)*0.5)continue;
if(Math.min(A.right,B.right)-Math.max(A.left,B.left)>0)continue; /* not side by side */
/* one of them stands beside two stacked items (a name over its time): it is centred on both, not on one */
const spans=(x,y)=>bs.some(z=>z!==bs[i]&&z!==bs[j]&&Math.min(z.b.r.right,x.right)-Math.max(z.b.r.left,x.left)>0&&Math.min(z.b.r.bottom,y.bottom)-Math.max(z.b.r.top,y.top)>0);
if(spans(A,B)||spans(B,A))continue;
const both=bs[i].b.k==='box'&&bs[j].b.k==='box';
const ha=A.bottom-A.top,hb=B.bottom-B.top;
if(!both){/* text beside a box or text: centres within 1 px (a text box is its line, not its ink) */
if(bs[i].b.k==='text'&&bs[j].b.k==='text'){const fa=parseFloat(st(bs[i].k).fontSize),fb=parseFloat(st(bs[j].k).fontSize);if(fa!==fb)continue;
if(Math.abs(A.top-B.top)>1+E&&Math.abs(A.bottom-B.bottom)>1+E&&Math.abs((A.top+A.bottom)/2-(B.top+B.bottom)/2)>1+E)add('R2',bs[j].k,'beside '+name(bs[i].k)+' in '+name(p)+': text off by '+f1(Math.min(Math.abs(A.bottom-B.bottom),Math.abs((A.top+A.bottom)/2-(B.top+B.bottom)/2))));continue;}
const d=Math.abs((A.top+A.bottom)/2-(B.top+B.bottom)/2);if(d>1+E)add('R2',bs[j].k,'beside '+name(bs[i].k)+' in '+name(p)+': centres '+f1(d)+' apart');continue;}
if(Math.abs(ha-hb)<=E){const d=Math.abs(A.top-B.top);if(d>E)add('R2',bs[j].k,'beside '+name(bs[i].k)+' in '+name(p)+': tops '+f1(d)+' apart ('+f1(A.top)+' / '+f1(B.top)+')');}
else{const d=Math.abs((A.top+A.bottom)/2-(B.top+B.bottom)/2);if(d>E)add('R2',bs[j].k,'beside '+name(bs[i].k)+' in '+name(p)+': '+f1(ha)+' and '+f1(hb)+' high, centres '+f1(d)+' apart');}}});

/* R2 · a control placed on its own (absolute) beside a row of controls lines up with them */
ALLV.forEach(c=>{if(inflow(c)||!painted(c)||!c.matches(CTL)||FABS.includes(c))return;const C=rc(c),sf=c.closest(C.cardish);if(!sf)return;
let best=null;sf.querySelectorAll(CTL).forEach(d=>{if(d===c||!VIS.has(d)||!inflow(d)||!painted(d)||d.contains(c)||c.contains(d))return;const D=rc(d);
const ov=Math.min(C.bottom,D.bottom)-Math.max(C.top,D.top);if(ov<Math.min(C.height,D.height)*0.5)return;const gx=Math.max(D.left-C.right,C.left-D.right);if(gx<0||gx>T.s3*2)return;if(!best||gx<best.gx)best={d,gx,D};});
if(!best)return;const D=best.D;const dd=Math.abs(C.height-D.height)<=E?Math.abs(C.top-D.top):Math.abs((C.top+C.bottom)/2-(D.top+D.bottom)/2);
if(dd>E)add('R2',c,'placed beside '+name(best.d)+' but '+f1(dd)+' px off its line ('+f1(C.top)+' / '+f1(D.top)+')');});

/* R3 · padding equal · R5 · no empty room */
const FIXED=e=>!PH&&!!e.closest(C.fixed)&&!e.closest(C.unfixed);
ALLV.forEach(s=>{if(!isSurf(s)||ROOTS.includes(s)&&!s.matches(SURF))return;if(s.matches(C.popCard))return; /* a popup's card: its top is the popup head's, the sheet is judged */if(s.matches(C.ticket)&&!painted(s))return;
const c=content(s);if(!c)return;const i=inner(s),ps=st(s);
const top=c.u.top-i.top,bot=i.bottom-c.u.bottom,lef=c.u.left-i.left,rig=i.right-c.u.right;
if(scrolls(s))return;
const fixed=FIXED(s)&&s.matches(C.parts)||s.matches(C.floatSheet); /* a popup sheet keeps its height when its content changes (nothing jumps) */
if(Math.abs(lef-rig)>E){const lastIsBox=c.last&&(painted(c.last.e)||isIcon(c.last.e));let rightmost=null;s.querySelectorAll('*').forEach(e=>{const it=VIS.has(e)&&item(e);if(it&&(!rightmost||it.right>rightmost.r.right))rightmost={e,r:it};});
const boxRight=rightmost&&(painted(rightmost.e)||isIcon(rightmost.e)||st(rightmost.e).textAlign==='right'||st(rightmost.e.parentElement).justifyContent==='flex-end');
if(rig<lef-E||boxRight&&rig>lef+E&&rig<=lef+T.s3)add('R3',s,'left '+f1(lef)+' right '+f1(rig));}
const d=bot-top;
if(Math.abs(d)<=E)return;
if(!fixed&&d>T.s1+E){add('R5',s,f1(d)+' px of empty room under the last line (top '+f1(top)+', bottom '+f1(bot)+', last: '+name(c.last.e)+')');return;}
if(fixed){if(!painted(s))return; /* an unpainted fixed part has no edge to show a void against */if(bot>T.s3+E+Math.max(0,top))add('R5',s,'a fixed '+f1(i.bottom-i.top)+' high part with '+f1(bot)+' px empty under its content (top '+f1(top)+', last: '+name(c.last.e)+')');return;}
add('R3',s,'top '+f1(top)+' bottom '+f1(bot)+' (first: '+name(c.first.e)+', last: '+name(c.last.e)+')');});

/* R4 · painted neighbours keep a step */
const P=ALLV.filter(e=>painted(e)&&inflow(e)&&!ROOTS.includes(e)&&!e.matches(C.card)&&Math.min(rc(e).width,rc(e).height)>=T.ctl*0.75-E);
const leaves=ALLV.filter(e=>item(e)&&inflow(e));
const surfOf=e=>{let p=e.parentElement;while(p){if(p.matches&&(p.matches(C.surfBase)||ROOTS.includes(p)))return p;p=p.parentElement;}return null;};
P.forEach(a=>{if(STUCK.has(a))return;const A=rc(a),sa=surfOf(a);let below=null,right=null;
const ha=holderOf(a);P.forEach(b=>{if(STUCK.has(b))return;if(b===a||a.contains(b)||b.contains(a)||surfOf(b)!==sa||holderOf(b)!==ha)return;const B=rc(b);
const hov=Math.min(A.right,B.right)-Math.max(A.left,B.left),vov=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);
if(hov>1&&B.top>=A.bottom-E&&(!below||B.top<rc(below).top))below=b;
if(vov>Math.min(A.height,B.height)*0.5&&B.left>=A.right-E&&(!right||B.left<rc(right).left))right=b;});
const between=(b,vert)=>{const B=rc(b);return leaves.some(l=>{if(l===a||l===b||a.contains(l)||b.contains(l)||l.contains(a)||l.contains(b))return false;const L=item(l);if(!L)return false;
return vert?(L.top>=A.bottom-E&&L.bottom<=B.top+E):(L.left>=A.right-E&&L.right<=B.left+E&&Math.min(L.bottom,A.bottom)-Math.max(L.top,A.top)>0);});};
/* a box centred beside a taller neighbour (a tag beside a name and its line) is measured from where that line starts */
const lineTop=b=>{const B=rc(b);let t=B.top;leaves.forEach(l=>{if(l===b||b.contains(l)||l.contains(b)||surfOf(l)!==sa)return;const L=item(l);if(!L||L.top<A.bottom-E)return;if(Math.min(L.bottom,B.bottom)-Math.max(L.top,B.top)>1&&(L.right<=B.left+E||L.left>=B.right-E))t=Math.min(t,L.top);});return t;};
[[below,1],[right,0]].forEach(([b,vert])=>{if(!b||between(b,vert))return;const B=rc(b);const g=vert?lineTop(b)-A.bottom:B.left-A.right;
if(!vert&&g>T.s3+E)return; /* pushed apart on purpose (margin auto, space-between) */
if(vert&&g>T.s3*2+E)return;
if(g<E)add('R4',b,(vert?'touches ':'touches ')+name(a)+(vert?' above':' on its left')+' (gap '+f1(g)+')');
else if(!STEPS.some(x=>Math.abs(g-x)<=E)&&!(vert&&b.matches('input,select,textarea')&&Math.abs(g-(T.s1+T.s2))<=E))add('R4',b,(vert?'below ':'right of ')+name(a)+': gap '+f1(g)+' (steps '+STEPS.join('/')+')');});});

/* R6 · controls on the token */
const ctls=ALLV.filter(e=>e.matches(CTL)&&!e.closest('svg')&&inflow(e)||e.matches(CTL)&&FABS.includes(e));
ctls.forEach(e=>{const r=rc(e),h=e.offsetHeight||r.height;if(e.matches('textarea'))return;
if(Math.abs(h-T.ctl)>E&&!(C.heights||[]).some(x=>Math.abs(h-x)<=E))add('R6',e,'height '+f1(h)+' (control height '+T.ctl+')');
const iconly=!e.textContent.trim()&&e.querySelector('svg,i,img')&&!e.matches('input,select');
if(iconly&&Math.abs(r.width-r.height)>E&&Math.abs(h-T.ctl)<=E)add('R6',e,'icon button '+f1(r.width)+' × '+f1(r.height)+' is not square');});
/* type and weight on every text leaf */
const W=new Map();ALLV.forEach(e=>{if(!hasText(e))return;const s=st(e),f=parseFloat(s.fontSize),w=s.fontWeight;W.set(w,(W.get(w)||0)+1);
const okf=T.f.some(x=>Math.abs(x-f)<=0.05)||f===16&&e.matches('input,select,textarea'); /* fields are 16 on every screen (DESIGN.md §2) */
if(!okf&&(C.sizes||[]).some(z=>Math.abs(f-z)<=E))return;if(!okf)add('R6',e,'type '+f1(f)+' (sizes '+T.f.join('/')+')');});
const wt=st(document.body).fontWeight;ALLV.forEach(e=>{if(!hasText(e))return;const w=st(e).fontWeight;if(w!==wt&&!(C.weights||[]).map(String).includes(w))add('R6',e,'weight '+w+' (the one weight is '+wt+') "'+e.textContent.trim().slice(0,20)+'"');});
/* corners */
ALLV.forEach(e=>{if(!painted(e))return;const s=st(e),r=rc(e),rad=parseFloat(s.borderTopLeftRadius)||0;if(rad<=E)return;
if(rad>=Math.min(r.width,r.height)/2-E)return; /* full round */
if(Math.abs(rad-T.rad)<=E||Math.abs(rad-T.r)<=E)return;if((C.corners||[]).some(x=>Math.abs(rad-x)<=E))return;
const h=holderOf(e);if(h&&h!==e){const hr=rc(h),hi=parseFloat(st(h).borderTopLeftRadius)||0,ins=Math.min(r.left-hr.left,r.top-hr.top);if(Math.abs(rad-(hi-ins))<=E+0.5)return;}
add('R6',e,'corner '+f1(rad)+' (corner '+T.rad+')');});

/* R7 · text cut */
ALLV.forEach(e=>{if(!hasText(e)&&!e.matches('input'))return;const s=st(e);
const cutX=e.scrollWidth>e.clientWidth+1&&/hidden|clip/.test(s.overflowX),cutY=e.scrollHeight>e.clientHeight+1&&/hidden|clip/.test(s.overflowY)&&parseFloat(s.lineHeight||0)>0&&(()=>{const t=textRun(e);if(!t)return true;const r=inner(e);return t.bottom>r.bottom+1||t.top<r.top-1;})(); /* the words themselves must spill: a hit-area pseudo that grows scrollHeight is not cut text (2 Dec) */
let cutP=false;if(!cutX){const t=textRect(e),c=clipOf(e);if(t&&(t.right>c.r+1||t.left<c.l-1||t.bottom>c.b+1)&&!c.scroll)cutP=true;}
if(!cutX&&!cutY&&!cutP)return;const txt=(e.value||e.textContent).trim();
const user=USER.some(u=>u&&(txt.includes(u)||u.includes(txt))&&txt.length>2);
if(user&&(s.textOverflow==='ellipsis'&&s.whiteSpace==='nowrap'||e.matches('input')))return; /* a field holding his data scrolls */
add('R7',e,'"'+txt.slice(0,40)+'" '+(cutX||cutP?'needs '+e.scrollWidth+' has '+e.clientWidth:'needs '+e.scrollHeight+' high has '+e.clientHeight)+(user?' (his data, but not a one-line ellipsis)':''));});

/* R8 · overlap and poke-out */
const S8=ALLV.filter(e=>(painted(e)||isIcon(e)||hasText(e))&&!ROOTS.includes(e));
S8.forEach(e=>{const sf=e.closest(C.cardish);if(!sf||sf===e)return;const c=clipOf(e);if(c.scroll)return;const R0=painted(e)||isIcon(e)?rc(e):textRect(e)||rc(e),F=rc(sf);
const o=Math.max(F.left-R0.left,F.top-R0.top,R0.right-F.right,R0.bottom-F.bottom);if(o>E)add('R8',e,'pokes '+f1(o)+' px out of its '+name(sf));});
const vrect=e=>{const r=painted(e)||isIcon(e)?cut(rc(e),e):textRect(e);return r;};
const groups=new Map();S8.forEach(e=>{if(!(painted(e)||isIcon(e)||hasText(e)))return;const g=surfOf(e);if(!groups.has(g))groups.set(g,[]);groups.get(g).push(e);});
groups.forEach(list=>{for(let i=0;i<list.length;i++){const a=list[i],A=vrect(a);if(!A)continue;
for(let j=i+1;j<list.length;j++){const b=list[j];if(a.contains(b)||b.contains(a))continue;const B=vrect(b);if(!B)continue;
const w=Math.min(A.right,B.right)-Math.max(A.left,B.left),h=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);
if(w>1&&h>1){if(!inflow(a)&&!inflow(b))continue;/* what is scrolled out of its scroller is not on screen: an overlap that lies outside the scroller's box is not seen (4 Dec, the tools scroll between the name bar and the actions) */{const oT=Math.max(A.top,B.top),oB=Math.min(A.bottom,B.bottom);if([a,b].some(x=>{let q=x.parentElement;while(q){if(/auto|scroll/.test(st(q).overflowY)){const R=rc(q);return oB<=R.top+1||oT>=R.bottom-1;}q=q.parentElement;}return false;}))continue;}/* a pinned head that is stuck now floats over what scrolls under it (4 Dec, the tools' pinned name) */if([...STUCK].some(s=>s===a||s===b||s.contains(a)||s.contains(b)))continue;const inA=B.left>=A.left-E&&B.right<=A.right+E&&B.top>=A.top-E&&B.bottom<=A.bottom+E,inB=A.left>=B.left-E&&A.right<=B.right+E&&A.top>=B.top-E&&A.bottom<=B.bottom+E;if(inA&&painted(a)&&placed(b)||inB&&painted(b)&&placed(a))continue; /* placed on a box, wholly inside it */if(!painted(a)&&!painted(b)&&!hasText(a)&&!hasText(b))continue;
/* text over a painted box it does not belong to, or two boxes or texts on each other */
add('R8',b,'overlaps '+name(a)+' "'+(a.textContent||'').trim().slice(0,12)+'" by '+f1(w)+' × '+f1(h)+' (at '+f1(B.left)+','+f1(B.top)+')',a);}}}});
/* his rules: which of them reach the element or its holder */
const res=out.map(v=>{const e=v.key,h=holderOf(e)||e.parentElement,hits=[];
/* only a rule that can cause this kind of fault is named: geometry for every rule, paint where a box is judged as a box, alignment for a line */
const G=/(^|;)\s*(margin|padding|height|width|min-|max-|display|gap|row-gap|column-gap|top|bottom|left|right|inset|font-size|line-height|letter-spacing|flex|position|transform|border-width|grid)/i,PN=/(^|;)\s*(background|border|box-shadow|border-radius|font-weight)/i,AL=/(^|;)\s*(justify|align|vertical-align)/i;
const relevant=(x,r)=>G.test(x.props)||(r==='R1'||r==='R6')&&PN.test(x.props)||r==='R2'&&AL.test(x.props);
/* for a box's padding or room: his rules on what sits at its top or foot (up to the box), and his rules that hide something inside it (the gap kept for it stays) */
if(v.rule==='R3'||v.rule==='R5'){const c=content(e);const ends=[];if(c){[c.first.e,c.last.e].forEach(x=>{let y=x;while(y&&y!==e){ends.push(y);y=y.parentElement;}});}
HIS.forEach(x=>{try{if(!relevant(x,v.rule))return;if(ends.some(y=>y.matches(x.sel))||/display:\s*none/.test(x.props)&&e.querySelector(x.sel))hits.push(x.sel+' {'+x.props+'} ('+x.src+')');}catch(_){}});}
HIS.forEach(x=>{try{if(!relevant(x,v.rule))return;if(e.matches(x.sel)||h&&h.matches(x.sel)||e.parentElement&&e.parentElement.matches(x.sel))hits.push(x.sel+' {'+x.props+'} ('+x.src+')');}catch(_){}});
return {rule:v.rule,ctx:v.ctx,el:v.el,nums:v.nums,his:[...new Set(hits)].slice(0,2).join(' + '),allow:''};});
/* tag the allow-listed ones */
out.forEach((v,i)=>{for(const a of arg.ALLOW){if(a.rule!==v.rule)continue;let m=false;try{m=!!v.key.closest(a.sel)||!!(v.other&&v.other.closest(a.sel));}catch(_){}if(m){res[i].allow=a.why;break;}}});
return {T,res};};

/* R8 · under the floating buttons at the end of the scroll */
const FLOATS=function(C){const f=!C.fabs?[]:[...document.querySelectorAll(C.fabs)].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
const sc=[C.stage&&document.querySelector(C.stage),C.floatBody&&document.querySelector(C.floatBody)].filter(e=>e&&e.scrollHeight>e.clientHeight+1);
const keep=sc.map(e=>e.scrollTop);sc.forEach(e=>e.scrollTop=e.scrollHeight);const out=[];
const els=[...document.querySelectorAll(C.floatEls)].filter(e=>e.getClientRects().length&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.closest(C.skip));
f.forEach(b=>{const F=b.getBoundingClientRect();els.forEach(e=>{if(f.includes(e)||e.contains(b))return;const r=e.getBoundingClientRect();const w=Math.min(r.right,F.right)-Math.max(r.left,F.left),h=Math.min(r.bottom,F.bottom)-Math.max(r.top,F.top);
if(w>1&&h>1){const c=e.closest(C.card);out.push({rule:'R8',ctx:c?(c.className.match(new RegExp(C.cardType))||[,'card'])[1]:'page',el:(e.dataset.what?'['+e.dataset.what+'] ':'')+e.tagName.toLowerCase()+'.'+[...e.classList].filter(c=>!/^is-/.test(c)).slice(0,2).join('.'),nums:'under the floating '+(b.id||b.className)+' at the end of the scroll ('+Math.round(w)+' × '+Math.round(h)+')',his:'',allow:''});}});});
sc.forEach((e,i)=>e.scrollTop=keep[i]);return out;};

/* R6 probe · raise --bd-ctl by 4 px: every control that does not grow ignores the token */
const PROBE=async function(p,ALLOWSEL,C){
const before=await p.evaluate(C=>{const CTL=C.ctlProbe||C.ctl;
const fl=C.float&&document.querySelector(C.float);const root=fl||document.querySelector(C.root);const ctl=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(C.tok.ctl));
window.__probe=[...root.querySelectorAll(CTL)].filter(e=>e.getClientRects().length&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&Math.abs(e.offsetHeight-ctl)<0.6&&getComputedStyle(e).position!=='absolute');
window.__ctl0=document.documentElement.style.getPropertyValue(C.tok.ctl);document.documentElement.style.setProperty(C.tok.ctl,(ctl+4)+'px');return ctl;},C);
await p.waitForTimeout(60);
const r=await p.evaluate(([ctl,ALLOWSEL,C])=>{const out=[];if(parseFloat(document.documentElement.style.getPropertyValue(C.tok.ctl))!==ctl+4)window.__probe=[]; /* the app wrote its tokens again during the probe: no verdict */(window.__probe||[]).forEach(e=>{if(!e.isConnected||!e.getClientRects().length)return;const h=e.offsetHeight;if(Math.abs(h-(ctl+4))>0.6){let ok=false;try{ok=!!e.closest(ALLOWSEL);}catch(_){}
const c=e.closest(C.card);out.push({rule:'R6',ctx:c?(c.className.match(new RegExp(C.cardType))||[,'card'])[1]:(C.popup&&e.closest(C.popup)?'popup':'page'),el:(e.dataset.what?'['+e.dataset.what+'] ':'')+e.tagName.toLowerCase()+'.'+[...e.classList].filter(c=>!/^is-|^has-/.test(c)).slice(0,2).join('.'),nums:'stays '+h+' when the control height is '+(ctl+4)+': a fixed height ignores '+C.tok.ctl,his:'',allow:ok?'DESIGN-bodydept.md (gate exceptions) exception (see the R6 allow-list)':''});}});
if(window.__ctl0)document.documentElement.style.setProperty(C.tok.ctl,window.__ctl0);else document.documentElement.style.removeProperty(C.tok.ctl);delete window.__probe;return out;},[before,ALLOWSEL,C]);
await p.waitForTimeout(60);return r;};
module.exports={MEASURE,FLOATS,PROBE};

/* FONTS · the gate must see the real fonts (Material Symbols drawn as words made false R7 / R8 faults, 2 Dec).
The test browser cannot reach Google Fonts on its own, so these requests are fetched once with curl (it goes through the proxy) and cached. */
const FONTCACHE=require('path').join(require('os').tmpdir(),'bd-gate-fonts');
const fontGet=u=>{const fs=require('fs'),path=require('path'),cp=require('child_process');fs.mkdirSync(FONTCACHE,{recursive:true});
const f=path.join(FONTCACHE,require('crypto').createHash('md5').update(u).digest('hex'));
if(!fs.existsSync(f)){try{cp.execFileSync('curl',['-s','--max-time','20','-A','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36','-o',f,u]);}catch(e){return null;}}
return fs.existsSync(f)?fs.readFileSync(f):null;};
const FONTS=async target=>{await target.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//,r=>{const u=r.request().url();const b=fontGet(u);
if(!b)return r.fulfill({status:404,body:''});
return r.fulfill({status:200,contentType:u.includes('googleapis')?'text/css':'font/woff2',body:b,headers:{'access-control-allow-origin':'*'}});});};
module.exports.FONTS=FONTS;
