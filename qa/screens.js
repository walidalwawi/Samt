/* SCREENS · /office (samt.co and walidalwawi.com) · what the shared gate (qa/gate.js, DESIGN.md §1) visits, the office's config, and the allow-list (DESIGN-office.md) */

/* THE CONFIG · token names and where the office's parts are. The map and the timeline drawings are drawings, not controls: they are skipped. */
const NONE='#bd-of-none';
const C={
/* the tools are a sticker (4 Dec): 3 px corners on its controls, 20 px on its black panels, beside the two corner tokens *//* the readout look (4 Dec): tags 7, boxes 6, tiles 10, pills 999 */corners:[2,3,4,6,7,10,20,999],/* readout type: small capitals 10 / 11, names 15 – 26, numbers 24 / 28, the tiny arrows 7 */sizes:[7,10,11,15,16,18,20,24,26,28],/* readout controls: arrows 13, tags 28, discs 30 / 34 / 36, pills 40, rows 44 */heights:[13,22,28,30,34,36,40,44],tok:{ctl:'--of-ctl',s1:'--of-s1',s2:'--of-s2',s3:'--of-s3',rad:'--of-cr',r:'--of-sr',gap:'--of-gap',f:['--of-fs-s','--of-fs','--of-fs-in'],bw:'--of-bw'},
weights:[300,400,500,600],
phone:600,
root:'.bd-of-app',
float:'',
sheets:NONE,
skip:'#bd-of-map,.bd-of-list,#bd-of-engine,#bd-of-tags,#bd-of-ftb',
fabs:NONE,
card:'.bd-of-tools,.bd-of-side,.bd-of-main',
cardType:'bd-of-(tools|side|main)',
popup:'',
popupTitle:NONE,
cardish:'.bd-of-tools,.bd-of-side,.bd-of-main',
surfBase:'.bd-of-tools,.bd-of-side,.bd-of-main',
parts:'.bd-of-tools,.bd-of-side,.bd-of-main',
fixed:'.bd-of-tools,.bd-of-side,.bd-of-main',
unfixed:NONE,
popCard:NONE,
ticket:NONE,
head:'.bd-of-head,.bd-of-vseg,.bd-of-seg',
floatSheet:NONE,
surf:'.bd-of-tools,.bd-of-side,.bd-of-main,.bd-of-stree,.bd-of-panel,.bd-of-acts',
ctl:'button,input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=hidden]):not([type=color]),select,[role=button],.bd-of-in',
stuck:'button, .bd-of-pin, .bd-of-bar > .bd-of-name',
stage:'.bd-of-panel',
floatBody:'',
floatEls:NONE
};

/* ALLOW-LIST · each entry is a rule, a selector the element (or its holder) matches, and the one sentence that justifies it */
const ALLOW=[
{rule:'R6',sel:'.bd-of-tn,.bd-of-tile,.bd-of-pal,.bd-of-sw,.bd-of-tag,.bd-of-src,.bd-of-cell,.bd-of-mini,.bd-of-p,.bd-of-u,.bd-of-post,.bd-of-boxd,.bd-of-steps,.bd-of-pick',why:'DESIGN-office.md: swatches, tiles, source tags, picture cells, timeline boxes and the drawn padding box are content, not controls.'},
{rule:'R6',sel:'input[type=range]',why:'A slider is a track, not a control-high box.'},
{rule:'R1',sel:'.bd-of-seg>button,.bd-of-vseg>button',why:'DESIGN.md §2: a choice inside a track is 26 in the 30 track, 2 px all round.'},
{rule:'R6',sel:'.bd-of-seg>button,.bd-of-vseg>button',why:'DESIGN.md §2: a choice inside a track is the control height minus 4 (it follows the token).'},
{rule:'R8',sel:'.bd-of-vpill,.bd-of-vtri',why:'DESIGN-office.md, the view bar: one fill lies behind the stops and the triangle rides under them on purpose.'},
{rule:'R8',sel:'.bd-of-acts,#bd-of-swap,.bd-of-siteopt',why:'The tools panel scrolls under its own foot (Live, Undo, Publish, Switch site): what lies under it is reached by scrolling.'},
{rule:'R4',sel:'.bd-of-panel,.bd-of-acts,.bd-of-add,.bd-of-pinbox,.bd-of-grab',why:'DESIGN-office.md: the site button, the tools and their foot are one card, joined by a hairline (Walid, note 33).'},
{rule:'R5',sel:'.bd-of-main',why:'The map fills the rest of the main column; it is a drawing and the gate does not measure inside it.'},
{rule:'R6',sel:'.bd-of-siteopt',why:'A site to switch to is drawn like the site button: its name over its domain.'},
{rule:'R3',sel:'.bd-of-tools,.bd-of-side',why:'A column carries the window margin (16) on its outer side only; the cards inside it are measured.'},
{rule:'R5',sel:'.bd-of-tools,.bd-of-side,.bd-of-panel',why:'The columns run the full window height so their foot (Live, Undo, Publish) stays at the bottom.'},
{rule:'R4',sel:'#bd-of-swap,.bd-of-siteopt',why:'Cards in a column sit one card gap apart (--of-gap 10), the same as between the columns.'},
{rule:'R2',sel:'.bd-of-main,.bd-of-side,.bd-of-tools',why:'The three columns are columns, not items on one line.'},
{rule:'R1',sel:'.bd-of-tile',why:'An Add tile is a picture over its name, not a control with one thing inside.'},
{rule:'R6',sel:'.bd-of-grab',why:'The tools bar on a phone is a 44 high strip (Apple tap area) holding a name and one arrow, not a control.'},
{rule:'R7',sel:'input.bd-of-in',why:'A field holds the owner own words (a description, an address) on one line and scrolls them; the whole text is reached in the field.'},
{rule:'R7',sel:'.bd-of-font,.bd-of-lv',why:'A font name and the names of the site, sheet and page are the owner data: one line with … when the column is narrow (DESIGN.md §1 R7).'}
];

/* THE STATES · each one starts from the office loaded fresh; a state that cannot be reached is itself a failure */
const W=ms=>new Promise(r=>setTimeout(r,ms));
const click=(p,sel,i)=>p.evaluate(([sel,i])=>{const l=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length&&!e.disabled);const e=l[i==null?0:(i<0?l.length+i:i)];if(!e)return false;e.click();return true;},[sel,i]);
const view=v=>p=>click(p,'[data-do=st][data-v="'+v+'"]');
/* THE SITE IS CHOSEN ON LOAD; TAP THE TREE'S ROOT ONLY IF IT IS NOT */
const siteOn=async p=>{await click(p,'[data-do=st][data-v=win-edit]');await W(900);return p.evaluate(()=>{if(document.querySelector('[data-do=switch].is-on'))return true;const e=document.querySelector('[data-do=switch]');if(!e)return false;e.click();return true;});};
const STATES=[
{id:'explode',go:view('explode')},
{id:'flat',go:view('flat')},

{id:'window editing',go:view('win-edit')},
{id:'window looking',go:view('win-view')},
{id:'sheet chosen',go:p=>p.evaluate(()=>{const e=document.querySelector('.bd-of-list [data-drag=sheet]');if(!e)return false;const r=e.getBoundingClientRect(),o={bubbles:true,clientX:r.left+4,clientY:r.top+4,pointerId:1};e.dispatchEvent(new PointerEvent('pointerdown',o));document.dispatchEvent(new PointerEvent('pointerup',o));return true;})},
{id:'page chosen',go:async p=>{if(!await click(p,'[data-do=st][data-v=flat]'))return false;await W(900);if(!await click(p,'.bd-of-mp',0))return false;await W(900);return click(p,'.bd-of-mp',0);}},
{id:'sheet level',go:async p=>{if(!await click(p,'[data-do=st][data-v=flat]'))return false;await W(900);if(!await click(p,'.bd-of-mp',0))return false;await W(900);return p.evaluate(()=>{const e=document.querySelector('#bd-of-map [data-do=sheet]');if(!e)return false;e.click();return true;});}},
{id:'page · add',go:async p=>{if(!await click(p,'[data-do=st][data-v=win-edit]'))return false;for(let i=0;i<12;i++){await W(800);if(await p.evaluate(()=>!!document.querySelector('.bd-of-addp .bd-of-pal')))return true;if(!await p.evaluate(()=>document.getElementById('bd-of-vadd').classList.contains('is-tlon'))){await click(p,'#bd-of-vadd');await W(400);if(await p.evaluate(()=>!!document.querySelector('.bd-of-addp .bd-of-pal')))return true;}if(i===10){await click(p,'#bd-of-vtl');await W(500);await click(p,'[data-do=under],[data-do=add-page]');}else await click(p,'.bd-of-mp',i>>1);}return false;}},
{id:'site tools',go:siteOn},
{id:'site tools · scrolled',go:async p=>await siteOn(p)&&(await W(600),p.evaluate(()=>{const b=document.getElementById('bd-of-bar');if(!b)return false;if(!document.getElementById('bd-of-app').classList.contains('is-sh')){const g=document.getElementById('bd-of-garrow');if(g&&g.getClientRects().length)g.click();}b.scrollTop=b.scrollHeight;return true;}))},
{id:'block chosen',go:async p=>await click(p,'[data-do=st][data-v=win-edit]')&&(await W(1800),click(p,'.bd-of-otag',0))}
];
module.exports={C,ALLOW,STATES,W,click};
