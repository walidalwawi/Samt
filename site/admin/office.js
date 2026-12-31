/* THE OFFICE · v5 (30 Nov) — WALID'S MAP, BUILT ON THE REAL SITE.
IT OWNS NO DATA AND NO ENGINE: THE FULL BACK OFFICE (admin.html) RUNS UNSEEN IN A FRAME AND DOES THE SAVING, THE DRAWING AND THE PUBLISH.
LAYOUT (Walid's sketches IMG_9854-9856 and the model artifact WogQgv3y5495TwW9WJuqJi):
LEFT  · site switch · [site] + [page] [sheet] · every sheet drawn small at its true shape on ONE red line (the screen's edge), posts hanging under their blog, pages underneath below
MAP   · Explode → Flat → Isolate → Window on one ruler; the eye (real pages); Desktop | Phone. NOTHING UNDER THE MAP
RIGHT · ONE tools panel, one order for everything: Live · Undo · Discard · Publish / + page · + sheet / the path (Sheet › Page › Post, Blog · posts, Library · books; Site › its tabs) / the name / STYLE · LAYOUT · BEHAVIOUR · CONTENT · DETAILS / delete at the bottom
EVERY POSITION COMES FROM THE ENGINE (sheetGeo); NOTHING IS ARRANGED BY HAND. WINDOW IS THE REAL PAGE, EDITED ON THE PAGE ITSELF.
THE VAULT: A CONTROL WALID ASKED TO REMOVE IS NEVER DELETED; site → Vault BRINGS IT BACK. */
(function () {
var E = null;
var U = { r: 0, device: "", k: "", p: "", tab: "", stab: "type", blog: "", el: "", item: -1, confirm: "", busy: "", ready: false, pop: false, say: "", back: {} };
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
/* A PART IS REBUILT ONLY WHEN WHAT IT SHOWS HAS CHANGED (a redraw never restarts a motion or drops what the finger is on) */
function put(n, h) { if (!n || n.bdH === h) return false; n.bdH = h; n.innerHTML = h; return true; }
/* THE BUILD COLOUR (as in the Body — Dept. office): the dot on Refresh. A new primary colour on every release, so one look after a refresh says whether the newest office loaded */
var OF_BUILD = "#18FFFF";
var KEY = "bd-gh-key";
var SITE = "bd-site-current";
var UIKEY = "bd-office-ui";
var LX = 116;
var DRAG = null;
var T = null;
var EAT = false;
var WT = null, WR = null;
var typeT = null;
var ANIM = 0;
/* WHILE A VIEW GLIDES (ANIMATING) THE MAP IS ONLY MOVED (glide), NEVER REBUILT; THE PANELS ARE DRAWN FOR WHERE THE GLIDE ENDS BEFORE IT STARTS (the work first, then the motion) */
var ANIMATING = false, VTO = null;
/* REV COUNTS EVERY STEP THAT CAN BE UNDONE (the engine keeps only its last 80, so the length of its undo list stops counting); CHG COUNTS EVERY CHANGE, TYPING INCLUDED */
var REV = 0, CHG = 0, PREF = null;
function rev() { if (E.S.project !== PREF) { PREF = E.S.project; REV++; CHG++; } return REV; }
/* WHETHER ANYTHING IS NOT LIVE YET: THE ENGINE'S ANSWER COMPARES THE WHOLE SITE AS TEXT, SO IT IS ASKED ONCE PER CHANGE (and every few seconds, in case the engine changed something by itself) */
var DRAFT = { c: -1, t: 0, v: false };
function draft() { rev(); var now = Date.now(); if (DRAFT.c !== CHG || DRAFT.pub !== E.S.published || now - DRAFT.t > 4000) DRAFT = { c: CHG, pub: E.S.published, t: now, v: !!E.hasDraft() }; return DRAFT.v; }

/* WORDS */
var NAMES = { text: "Text", image: "Image", gallery: "Images", embed: "Video", quote: "Quote", list: "List", library: "Library", posts: "Post cards", postinfo: "Post details", pager: "Arrows", sheetmenu: "Menu", indexlink: "Back to menu", menubtn: "Menu button", html: "Code", rule: "Line", link: "Link", toggle: "List", prod: "Product", cartbtn: "Cart button", cart: "Cart", closebtn: "Close button", spacer: "Space" };
var DECOS = [["", "None"], ["lined", "Lines"], ["grid", "Math"], ["dots", "Dots"], ["ruled", "Ruled"]];
var COLORS = ["#ffffff", "#f6f3ec", "#ecebe8", "#f6d9dc", "#f6e9a8", "#dbe6f3", "#16140f"];
var FONT_GROUPS = [["Yours", ["Wawi Clinic", "Wawi Press", "Wawi Press Mix", "Wawi Lines", "Wawi Label", "Wawi Label Serif", "Wawi Bubble"]], ["Sans", ["Inter", "Instrument Sans", "Hanken Grotesk", "IBM Plex Sans", "DM Sans", "Space Grotesk", "Work Sans", "Helvetica Neue", "Arial"]], ["Serif", ["EB Garamond", "Cormorant Garamond", "Libre Caslon Text", "Newsreader", "Instrument Serif", "Fraunces", "Playfair Display"]], ["Mono", ["IBM Plex Mono", "Courier Prime", "Space Mono", "DM Mono", "JetBrains Mono"]], ["Arabic", ["Noto Naskh Arabic", "IBM Plex Sans Arabic"]]];
var FONTS = [].concat.apply([], FONT_GROUPS.map(function (g) { return g[1]; }));
var MOVES = [["slide", "Slide"], ["push", "Push"], ["drop", "Drop"], ["rise", "Rise"], ["cut", "Cut"]];
var SIDES = [["left", "Left"], ["right", "Right"], ["top", "Up"], ["bottom", "Down"]];
var HEADS = [["both", "Number + name"], ["name", "Name"], ["num", "Number"]];
var VAULT = [["ax", "Pages lie ⇆ ⇅"], ["star", "Screen rests on"], ["fold", "+ Fold-out"]];

/* THE ENGINE */
function P() { return E.S.project; }
function site() { return P().site; }
function page(id) { return id ? P().pages[id] : null; }
function K() { return E.sheetList(); }
function sheet(id) { return K().filter(function (k) { return k.id === id; })[0] || null; }
function kIndex(k) { return K().indexOf(k); }
function sheetOf(pid) { return K().filter(function (k) { return (k.pages || []).indexOf(pid) > -1; })[0] || null; }
function posts(id) { return E.postsOf(id) || []; }
/* A LIBRARY PAGE IS A PAGE HOLDING THE LIBRARY BLOCK (ITS BOOKS ARE MANAGED LIKE A BLOG'S POSTS) */
/* A PAGE THAT HOLDS A PRODUCT BLOCK SHOWS THE SITE'S PRODUCTS (v220) */
function prodPg(p) { return !!p && !p.parent && (p.els || []).some(function (e) { return e.type === "prod"; }); }
function prodN() { return ((site().shop || {}).products || []).length; }
/* THE FILTER'S TOPICS (v270, Walid: "enable all or disable and hide tags or show tags"): one toggle per topic, Show all · Hide all; a hidden topic leaves the filter, its books stay under All (props.fhide, lower case) */
function libTops(p) { var seen = {}, out = []; (p.items || []).forEach(function (b) { (b.topics || []).forEach(function (t) { t = String(t).trim(); if (t && !seen[t.toLowerCase()]) { seen[t.toLowerCase()] = 1; out.push(t); } }); }); return out; }
function libTopicsField(e) {
var p = e.props, on = p.filters == null || p.filters === "" ? true : !!p.filters && p.filters !== "0", tops = libTops(p);
if (!on || !tops.length) return "";
var hid = (p.fhide || []).map(function (x) { return String(x).toLowerCase(); });
return F("All in the filter", onoff("fall", p.fall, true)) + F("Topics shown", chips(chip("ftopic", e.id + "|*|1", "Show all") + chip("ftopic", e.id + "|*|0", "Hide all")) + chips(tops.map(function (t) { var shown = hid.indexOf(t.toLowerCase()) < 0; return '<button class="bd-of-chip ' + (shown ? "is-on" : "is-quiet") + '" aria-pressed="' + shown + '" data-do="ftopic" data-v="' + esc(e.id + "|" + t.toLowerCase() + "|" + (shown ? 0 : 1)) + '">' + esc(t) + "</button>"; }).join("")));
}
function libEl(p) { return p && !p.parent ? (p.els || []).filter(function (e) { return e.type === "library"; })[0] || null : null; }
function isBlog(p) { return !!p && !p.parent && (!!p.blog || (p.els || []).some(function (e) { return e.type === "posts"; })); }
function isFrame(p) { return !!p && p.els.length > 0 && p.els.every(function (e) { return e.type === "sheetmenu" || e.type === "indexlink" || e.type === "menubtn"; }); }
/* A LINKS PAGE KEEPS ITS NAME WHEN IT TAKES OTHER BLOCKS (v167: it may hold more than its links): Menu / Index for as long as its title was never changed from the first one */
function navKind(p) { var e = p && p.els.filter(function (x) { return x.type === "sheetmenu" || x.type === "indexlink" || x.type === "menubtn"; })[0]; return e ? (e.type === "sheetmenu" ? "Menu" : "Index") : ""; }
function nameOf(p) { if (!p) return ""; var t = (p.title || "").trim(); if (navKind(p) && /^(index|menu|untitled)?$/i.test(t)) return navKind(p); if (!t && isFrame(p)) return navKind(p) || "Untitled"; return t || "Untitled"; }
function phone() { return U.device === "phone"; }
function V() { return E.gridView(phone()); }
function geo(k) { return E.sheetGeo(kIndex(k), phone()); }
/* THE CARDS (pages on no sheet), IN THE ONE ORDER */
function under() { return E.stackList().filter(function (x) { return x.p; }).map(function (x) { return x.p; }); }
/* ONE ORDER FOR ALL THE PAPER (Walid, 5 Dec): sheets and cards as "k:<id>" / "p:<id>", top first (grid.js stackList, site.stack) */
/* 9 Dec: a blog's posts are a stack with its own place in the order ("b:<blog page id>"); a stack that was never moved lies at the bottom, under every sheet */
function stackKeys() {
var list = E.stackList().map(function (x) { return x.k ? "k:" + x.k.id : "p:" + x.p.id; }), raw = site().stack || [], blogs = P().order.map(page).filter(function (q) { return q && isBlog(q) && !E.unlisted(q) && posts(q.id).length; }).map(function (q) { return "b:" + q.id; });
blogs.forEach(function (b) { var at = raw.indexOf(b), i, j = -1; if (at < 0) { list.push(b); return; } for (i = at - 1; i >= 0 && j < 0; i--) j = list.indexOf(raw[i]); list.splice(j + 1, 0, b); });
return list;
}
/* v184: a stack has a row of its own only once it was given a place above some paper; one that lies at the bottom (where every stack starts) is the "n posts" tag in its blog page's row */
function stackPlaced(bid) { var l = stackKeys(), i = l.indexOf("b:" + bid); return i > -1 && l.slice(i + 1).some(function (x) { return x.charAt(0) !== "b"; }); }
function stackName(key) { if (key.charAt(0) === "b") return nameOf(page(key.slice(2))) + " posts"; var o = key.charAt(0) === "k" ? sheet(key.slice(2)) : page(key.slice(2)); return !o ? "" : isCardK(o) ? nameOf(page(o.pages[0])) : key.charAt(0) === "k" ? o.name || "Sheet" : nameOf(o); }
function skey(id) { return String(id).slice(0, 2) === "b:" ? id : "k:" + id; }
function stackKeyOf(pid) { var k = sheetOf(pid); return isCardK(k) ? "k:" + k.id : "p:" + pid; }
/* WHERE A DROP LANDS IN IT: above or below the sheet or card under the finger, or at the bottom */
function stackAt(ev) {
var el = document.elementFromPoint(ev.clientX, ev.clientY);
if (!el) return null;
var it = el.closest(".bd-of-list [data-stack]");
if (it) { /* on a phone the tree runs sideways: before / after is left / right there */
var r = it.getBoundingClientRect(), f = PHONEQ.matches ? (ev.clientX - r.left) / (r.width || 1) : (ev.clientY - r.top) / (r.height || 1); return { key: it.getAttribute("data-stack"), after: f > 0.5, mid: it.classList.contains("is-card") && !it.classList.contains("is-stk") && f > 0.3 && f < 0.7, n: it }; }
var end = el.closest("[data-under]");
return end ? { end: true, n: end } : null;
}
/* MOVE ONE SHEET OR CARD TO THAT PLACE. The one rule left: the sheet that holds the pinned page lies on top (the pin is always on screen) */
function stackMove(key, at) {
var was = stackKeys(), list = was.filter(function (x) { return x !== key; });
var i = at.end ? list.length : list.indexOf(at.key) + (at.after ? 1 : 0);
if (!at.end && list.indexOf(at.key) < 0) return false;
/* v191 (Walid's recording, Biography dropped at the bottom and two rows "Art posts" / "Commentary posts" appeared above it): paper dropped at the bottom lands above the stacks that have no place of their own, so they stay tags; only a drag of a stack itself gives it a place */
if (key.charAt(0) !== "b") { var tb = list.length; while (tb > 0 && list[tb - 1].charAt(0) === "b") tb--; if (i > tb) i = tb; }
list.splice(i, 0, key);
var isPin = function (x) { var k = x.charAt(0) === "k" && sheet(x.slice(2)); return !!(k && k.pin); }, last = -1;
list.forEach(function (x, n) { if (isPin(x)) last = n; });
if (list.slice(0, Math.max(0, last)).some(function (x) { return !isPin(x); })) { say(stackName(list[last]) + " holds the pinned page and stays on top"); return false; }
if (list.join() === was.join()) return false;
change(function () {
if (key.charAt(0) === "p" && sheetOf(key.slice(2))) offSheets(key.slice(2));
var all = site().sheets, ks = list.filter(function (x) { return x.charAt(0) === "k"; }).map(function (x) { return sheet(x.slice(2)); }).filter(function (k) { return k && all.indexOf(k) > -1; });
all.forEach(function (k) { if (ks.indexOf(k) < 0) ks.push(k); });
all.splice.apply(all, [0, all.length].concat(ks));
site().stack = list;
}, true);
var j = list.indexOf(key);
say(stackName(key) + (j === 0 ? " is now on top" : " now lies below " + stackName(list[j - 1])));
return true;
}
/* NEW PAPER LANDS ON TOP OF THE ORDER, UNDER THE PINNED SHEET, WHICH HOLDS THE TOP (paper artifact); a sheet that takes the pin goes to the very top. Called inside a change */
function orderTop(k) {
if (!k) return;
var key = "k:" + k.id, list = stackKeys().filter(function (x) { return x !== key; }), at = 0;
if (!k.pin) list.forEach(function (x, n) { var q = x.charAt(0) === "k" && sheet(x.slice(2)); if (q && q.pin) at = n + 1; });
list.splice(at, 0, key);
var all = site().sheets, ks = list.filter(function (x) { return x.charAt(0) === "k"; }).map(function (x) { return sheet(x.slice(2)); }).filter(function (q) { return q && all.indexOf(q) > -1; });
all.forEach(function (q) { if (ks.indexOf(q) < 0) ks.push(q); });
all.splice.apply(all, [0, all.length].concat(ks));
site().stack = list;
}
/* A CARD IS PAPER (Walid chose it, 7 Dec): a page on no sheet becomes a one-page sheet marked card, so it has a size, a place, an edge, In | Out and a spot in the one order like any sheet. Its look, margins and pattern move from the page to that sheet; the backdrop it lay on stays behind it (k.under). The site is drawn the same */
function isCardK(k) { return !!k && !!k.card && (k.pages || []).length === 1; }
function paperCard(pg) {
var s = site(), b = pg.box = pg.box || {}, below = 0;
E.stackList().forEach(function (x) { if (x.p && x.p.id === pg.id) below = x.below; });
var k = Object.assign(JSON.parse(JSON.stringify(E.SHEET_DEFAULTS)), { id: "c" + pg.id, name: pg.title || "Card", pages: [pg.id], main: pg.id, rest: "hidden", edge: "bottom", edgeM: "bottom", out: "hide", card: true,
color: b.card && b.card !== "none" ? b.card : ((s.colors || {}).page || "#ffffff"), alpha: b.cardA != null && b.cardA !== "" ? b.cardA : 0, blur: parseFloat(b.blur) || 0, shadow: b.shadow || "none", grain: 0, pattern: pg.pattern && pg.pattern !== "none" ? pg.pattern : "", box: {} });
["shadowSize", "shadowA", "radius", "rim"].forEach(function (f) { if (b[f] != null) { k[f] = b[f]; delete b[f]; } });
MARK.forEach(function (m) { if (b[m] != null) { k.box[m] = b[m]; delete b[m]; } });
["card", "cardA", "blur", "shadow"].forEach(function (f) { delete b[f]; });
delete pg.pattern;
pg.mode = "sheet";
s.sheets = s.sheets.filter(function (x) { return x.id !== k.id; });
s.sheets.splice(Math.max(0, s.sheets.length - below), 0, k);
if (s.stack) s.stack = s.stack.map(function (x) { return x === "p:" + pg.id ? "k:" + k.id : x; });
}
/* A SET (Walid, 5 / 6 Dec): cards dragged onto each other. They come in and go out together (one In | Out), lie next to each other in the order, and follow the look of the set's first card unless a card breaks out (k.own). k.set = the set's id, site.sets[id] = { name } */
var SETLOOK = ["color", "alpha", "blur", "rim", "radius", "shadow", "shadowSize", "shadowA", "pattern", "grain", "under"];
function setCards(id) { return id ? K().filter(function (k) { return isCardK(k) && k.set === id; }) : []; }
function setName(id) { var o = (site().sets || {})[id]; return (o && o.name) || "Set"; }
function setJoin(a, b) {
if (!isCardK(a) || !isCardK(b) || a === b) return false;
var s = site(); s.sets = s.sets || {};
if (!b.set) { b.set = "s" + b.id; s.sets[b.set] = { name: "Set" }; }
a.set = b.set; delete a.own; a.rest = b.rest;
return true;
}
function setTidy() {
var s = site(), n = {}; s.sets = s.sets || {};
s.sheets.forEach(function (k) { if (k.set && !isCardK(k)) delete k.set; if (k.set) n[k.set] = (n[k.set] || 0) + 1; });
s.sheets.forEach(function (k) { if (k.set && n[k.set] < 2) { delete k.set; delete k.own; } });
Object.keys(s.sets).forEach(function (id) { if (!(n[id] > 1)) delete s.sets[id]; });
Object.keys(s.sets).forEach(function (id) {
var c = setCards(id), lead = c[0], rest = c.slice(1), K = s.sheets.filter(function (k) { return rest.indexOf(k) < 0; });
K.splice.apply(K, [K.indexOf(lead) + 1, 0].concat(rest));
s.sheets = K;
if (s.stack) { var keys = rest.map(function (k) { return "k:" + k.id; }), st = s.stack.filter(function (x) { return keys.indexOf(x) < 0; }), at = st.indexOf("k:" + lead.id); if (at > -1) { st.splice.apply(st, [at + 1, 0].concat(keys)); s.stack = st; } }
rest.forEach(function (k) { k.rest = lead.rest; if (!k.own) SETLOOK.forEach(function (f) { if (lead[f] == null) delete k[f]; else k[f] = lead[f]; }); });
});
if (U.set && setCards(U.set).length < 2) U.set = "";
}
function paperAll() {
var s = site(), on = {};
s.sheets = s.sheets.filter(function (k) { return (k.pages || []).some(function (id) { return !!page(id); }); });
s.sheets.forEach(function (k) { if (k.card && k.pages.length !== 1) { delete k.card; delete k.under; } k.pages.forEach(function (id) { on[id] = 1; }); });
P().order.map(page).filter(function (q) { return q && q.kind !== "pin" && !q.parent && !E.unlisted(q) && !on[q.id]; }).forEach(paperCard);
setTidy();
pinTidy();
hangTidy();
if (U.p && !U.el && !U.pop && !U.tab && isCardK(sheetOf(U.p))) { U.k = sheetOf(U.p).id; U.sk = true; }
}
/* THE PIN LIMITS ITS NEIGHBOUR (Walid's rule of 5 Dec, his note 89 of 9 Dec): on a two-page sheet with a pinned page the other page is never longer than the window less the pin (a pin 20% wide: the other page 80% at most). Side by side the two lengths are two separate margins of the sheet, so the other page could be pulled to the full window; pinTidy() brings it back, on each device, after every change (never while an edge is being pulled). One above the other the sites already give the other page the window less the pin (the pin keeps its strip and covers that much of the page's far end; a margin there would push the page's content down), so only the map was wrong: pinGeo() is the sheet's geometry for DRAWING, with that covered end taken off */
function pinGeo(n, ph) {
var G = E.sheetGeo(n, ph), k = G && G.k, id = k && E.sheetPin(k, ph);
if (!id || G.N !== 2 || G.cutSide || G.ax !== "y" || isCardK(k)) return G;
var pi = G.pages.map(function (q) { return q.id; }).indexOf(id); if (pi < 0 || G.star !== pi) return G;
var a = G.slots[pi], o = G.slots[1 - pi], P = a.slot.b - a.slot.t, O = o.slot.b - o.slot.t, cut = O - (G.L - P);
if (P <= 0 || cut <= 0.5) return G;
var side = pi === 1 ? "t" : "b", d = pi === 1 ? cut : -cut;
o.slot[side] += d; o.box[side] += d; G.rect[side] += d;
return G;
}
/* A SHEET LEAVES THE WAY ITS HIDDEN PAGE HANGS (Walid's rule of 5 Dec; 9 Dec: "do this"): it was written only when Rotate or Switch was tapped, so an older sheet kept its old side (samt Reading: pages side by side, leaving upwards). hangTidy() writes it on every draw, for each device */
function hangTidy() {
if (DRAG) return;
K().forEach(function (k, n) {
if (isCardK(k) || (k.pages || []).length !== 2) return;
[false, true].forEach(function (ph) {
var G = E.sheetGeo(n, ph); if (!G || G.N !== 2) return;
var side = G.ax === "x" ? (G.star === 0 ? "right" : "left") : (G.star === 0 ? "bottom" : "top"), f = ph ? "edgeM" : "edge";
if (k[f] !== side) k[f] = side;
});
});
}
function pinTidy() {
if (DRAG) return;
K().forEach(function (k, n) {
if (isCardK(k) || (k.pages || []).length !== 2 || k.rest === "peek") return;
[false, true].forEach(function (ph) {
var id = E.sheetPin(k, ph); if (!id) return;
var G = E.sheetGeo(n, ph); if (!G || G.N !== 2 || G.cutSide || G.ax !== "x") return;
var len = function (sl) { return G.ax === "x" ? sl.slot.r - sl.slot.l : sl.slot.b - sl.slot.t; };
var pi = G.pages.map(function (q) { return q.id; }).indexOf(id); if (pi < 0 || G.star !== pi) return;
var P = len(G.slots[pi]), O = len(G.slots[1 - pi]);
if (P <= 0 || P >= G.L || O <= G.L - P + 0.5) return;
E.layWrite(n, ph, pi === 1 ? { mStart: P } : { mEnd: P });
});
});
}
function selK() { return sheet(U.k); }
/* THE SHEET IS WHAT THE TOOLS EDIT: NOTHING PICKED, OR THE SHEET WAS TAPPED (its first page shows in the window) */
function skOn() { return !U.p || (!!U.sk && !U.el); }
function selP() { return page(U.p) ? U.p : ""; }
function change(fn, quiet) {
E.snap();
fn();
E.changed();
if (!quiet) draw();
}
function sayText() { return U.note || U.say || (E ? sizeNow() : ""); }
function sayDraw() { var n = $("bd-of-say"); if (n) { n.textContent = sayText(); n.classList.toggle("is-warn", !!U.note && !!U.noteWarn); } }
/* A READING OR A RESULT ("About left of Menu") STAYS A FEW SECONDS, THEN THE SIZE READING COMES BACK; A DRAG'S READING GOES WHEN THE FINGER LIFTS */
function say(m) { U.say = m || ""; clearTimeout(U.sayT); if (U.say && !DRAG) U.sayT = setTimeout(function () { U.say = ""; sayDraw(); }, 4000); sayDraw(); }
/* WHAT THE ENGINE HAS TO SAY (its toasts: a failed publish, an upload that did not go, "Published") SHOWS IN THE READING LINE */
function note(m, warn) { U.note = String(m || ""); U.noteWarn = warn !== false; clearTimeout(U.noteT); sayDraw(); U.noteT = setTimeout(function () { U.note = ""; sayDraw(); }, 7000); }
/* OFFICE LOOK: Drawing is the only look (Walid, 3 Dec: Clean and Instrument retired). html.is-th-draw is always on. */
function themeOn() { document.documentElement.classList.add("is-th-draw"); document.documentElement.style.setProperty("--of-build", OF_BUILD); }
function keepUI() { try { localStorage.setItem(UIKEY, JSON.stringify({ r: U.r, device: U.device, back: U.back, eye: U.eye, pen: U.pen, wire: wireOn(), theme: "draw", hid: U.hid || {}, solid: U.solid || 0, tabsOff: !!U.tabsOff, addShut: U.addShut == null ? null : !!U.addShut })); } catch (err) {} }

/* THE RULER: 0 EXPLODE · 100 FLAT · 200 ISOLATE · 300 WINDOW */
/* THE APP'S CLASS: THE VIEW, AND (PHONE) THE TIMELINE SHOWN AS ITS OWN VIEW */
function appCls() { return "bd-of-app is-" + mode() + (U.tl ? " is-tl" : "") + (U.sh ? " is-sh" : "") + (U.addp ? " is-addp" : "") + (toolView() === "none" ? " is-nt" : "") + (U.eye && mode() === "window" ? " is-look" : "") + (U.tabsOff ? " is-tabsoff" : "") + (toolsOn() ? " has-tools" : "") + (U.vm ? " is-vm" : ""); }
/* THE EDITOR LAYOUT (v234, Walid's approved mock-up "Office as an editor"): the tools are one grey panel under the tabs, shown only while there are tools to show (U.hasT, set by drawBar). On a phone it is a sheet from the bottom: it comes up when something is chosen (choose()) and its close control puts it away (U.sh) */
/* the tools lie in the column: hidden with it on a desktop; on a phone they are the sheet, up while something is chosen */
function toolsOn() { return !!U.hasT && (PHONEQ.matches ? !!U.sh : !U.tabsOff); }
/* SOMETHING WAS CHOSEN (a tree row, a block, a crumb, the site): on a phone the tools sheet comes up and the tabs list closes */
var CHOOSE = { page: 1, sheet: 1, set: 1, setcard: 1, "switch": 1, book: 1, prod: 1, crumb: 1, wel: 1, "add-post": 1, "item-add": 1, "prod-add": 1, "add-page": 1, "add-sheet": 1, "site-go": 1 };
function choose() { if (!PHONEQ.matches) return; U.sh = true; U.tl = false; var ap = $("bd-of-app"); if (ap) { ap.classList.remove("is-tl"); ap.classList.add("is-sh"); ap.classList.toggle("has-tools", toolsOn()); } tabsSync(); }
var PHONEQ = window.matchMedia("(max-width: 600px)");
if (PHONEQ.addEventListener) PHONEQ.addEventListener("change", function () { U.tl = false; try { draw(); } catch (err) {} });
/* PHONE: THE TOOLS ARE A SHEET FROM THE BOTTOM (v234); its close control puts it away until something is chosen again */
function sheetUp(on) { U.sh = !!on; var a = $("bd-of-app"); if (a) a.className = appCls(); }
/* VIEWING ONLY (Walid, notes 51 / 52): a sheet or a page underneath can be hidden from the map and the window (U.hid), and the paper made solid for looking (U.solid 0 – 100). Nothing of it is saved into the site */
function hidden(id) { return !!(U.hid && U.hid[id]); }
/* SOLID PAPER (Walid, 3 Dec): one switch, for looking only, and only in Flat and Isolate; Window and the cover always show the paper as made */
function hexOr(c) { return /^#[0-9a-f]{6}$/i.test(String(c || "")) ? c : "#ffffff"; }
function flatIso() { return !U.homev && U.r >= 50 && U.r < 250; }
function solidNow() { return U.solid && flatIso() ? 100 : 0; }
function seeV(see) { var f = 1 - solidNow() / 100; var v = see == null || see === "" ? E.SHEET_DEFAULTS.alpha : +see; return v * f; }
function viewCSS() {
var css = "";
K().forEach(function (k) { if (hidden(k.id)) css += '.bd-ly-k[data-k="' + k.id + '"]{visibility:hidden !important}'; });
under().forEach(function (q) { if (hidden(q.id)) css += '.bd-ly-art[data-id="' + q.id + '"]{visibility:hidden !important}'; });
return css;
}
function viewApply() {
var fr = $("bd-of-prev"), fd = null;
try { fd = fr && fr.contentDocument; } catch (err) {}
if (!fd || !fd.head) return;
var st = fd.getElementById("bd-of-vcss");
if (!st) { st = fd.createElement("style"); st.id = "bd-of-vcss"; fd.head.appendChild(st); }
var c = viewCSS();
if (st.textContent !== c) st.textContent = c;
}
function exAmt() { return U.r < 100 ? (100 - U.r) / 100 : 0; }
function isoAmt() { return U.r > 100 ? Math.min(1, (U.r - 100) / 100) : 0; }
function winAmt() { return U.r > 200 ? Math.min(1, (U.r - 200) / 100) : 0; }
function mode() { return U.r >= 300 ? "window" : U.r >= 200 ? "isolate" : U.r < 100 ? "explode" : "flat"; }
function focusK() { return selK() || sheetOf(selP()) || K()[0] || null; }
function setR(v, hold) {
var was = mode();
U.r = Math.max(0, Math.min(300, Math.round(v)));
var now = mode();
if (now === "window") winPick();
/* CROSSING FROM ONE VIEW INTO THE NEXT: THE PANELS FOLLOW (a glide has drawn them already, for where it ends) */
if (was !== now) { keepUI(); $("bd-of-app").className = appCls(); if (!ANIMATING) { drawList(); drawBar(); } }
if (hold) return;
if (!glide()) drawMap(spanNow());
vbarSync();
}
/* THE PAGE WINDOW OPENS ON: THE SELECTED PAGE, ELSE THE PAGE THE SCREEN RESTS ON IN THE FOCUSED SHEET */
function winTarget() {
if (selP()) return U.p;
var k = focusK(), g = k ? geo(k) : null;
return g && g.slots[g.star] ? g.slots[g.star].q.id : P().order[0];
}
function winPick() { if (selP()) return; var id = winTarget(); U.p = id; U.k = sheetOf(id) ? sheetOf(id).id : ""; }
/* THE GLIDE HAS ENDED: THE MAP IS DRAWN ONCE MORE, SHARP, WITH ITS NAMES IN PLACE AND ITS PAGES MEASURED */
function settle() { if (!ANIMATING) { drawMap(); vbarSync(); } }
/* THE ONE CURVE (DESIGN.md §6): cubic-bezier(0.2, 0, 0, 1) */
function ease(p) {
var lo = 0, hi = 1, t = p, i, x;
for (i = 0; i < 14; i++) { t = (lo + hi) / 2; x = 3 * (1 - t) * (1 - t) * t * 0.2 + t * t * t; if (x < p) lo = t; else hi = t; }
return 3 * (1 - t) * t * t + t * t * t;
}
function still() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
function animTo(to) {
var from = U.r, id = ++ANIM, t0 = 0;
/* THE WORK FIRST: the timeline and the tools are drawn for the view the glide ends in, before anything moves */
if (mode() !== ["explode", "flat", "isolate", "window"][Math.min(3, Math.floor(to / 100))]) { U.r = to; if (to >= 300) winPick(); drawList(); drawBar(); U.r = from; }
/* NO WAY TO GO, OR REDUCED MOTION (iOS setting): THE VIEW CHANGES AT ONCE */
if (from === to || still()) { ANIMATING = false; VTO = null; setR(to, true); return settle(); }
ANIMATING = true;
/* THE VIEW BAR'S FILL IS SENT TO ITS STOP ONCE AND TRAVELS BY ITSELF */
VTO = to; vbarSync(true);
requestAnimationFrame(function step(now) {
if (id !== ANIM) return;
if (!t0) t0 = now;
var p = Math.min(1, (now - t0) / 300);
if (p < 1) { setR(from + (to - from) * ease(p)); requestAnimationFrame(step); }
else { ANIMATING = false; VTO = null; setR(to, true); settle(); }
});
}

/* WHERE THE OFFICE IS, IN WORDS, FOR A NOTE (office-notes.js): sheet › page › block, what the tools edit in brackets */
window.bdOfWhere = function () {
if (!E || !U.ready) return "";
if (U.pop) return "[Site]";
var p = page(U.p), k = selK() || (p ? sheetOf(p.id) : null), a = [], e = U.el ? elOf(U.el) : null;
if (k) a.push(k.name || "Sheet");
if (p && !skOn()) { if (p.parent && page(p.parent)) a.push(nameOf(page(p.parent))); a.push(nameOf(p)); if (e) a.push(NAMES[e.type] || e.type); }
if (a.length) a[a.length - 1] = "[" + a[a.length - 1] + "]";
return a.join(" › ");
};
/* START: THE KEY, THEN THE ENGINE */
function boot() {
var key = "";
try { key = localStorage.getItem(KEY) || ""; } catch (err) {}
try { var u = JSON.parse(localStorage.getItem(UIKEY) || "{}"); if (u.device) U.device = u.device; if (u.back) U.back = u.back; U.wire = u.wire !== false; U.theme = "draw"; U.hid = u.hid || {}; U.solid = 0; /* note 100: no Solid paper button */ U.tabsOff = !!u.tabsOff; if (u.addShut != null) U.addShut = !!u.addShut; } catch (err) {}
themeOn();
if (!key) return gate("");
$("bd-of-app").innerHTML = '<p class="bd-of-wait">Opening your site…</p>';
var fr = document.createElement("iframe");
fr.id = "bd-of-engine";
fr.setAttribute("aria-hidden", "true");
fr.tabIndex = -1;
fr.src = "/admin.html";
document.body.appendChild(fr);
var n = 0;
var t = setInterval(function () {
n++;
var w = fr.contentWindow;
var ok = false;
try { ok = !!(w && w.S && w.S.project && w.S.pageId && w.sheetList && w.sheetGeo); } catch (err) {}
if (ok) {
clearInterval(t);
E = w;
U.ready = true;
/* ON LOAD THE SITE IS CHOSEN, SO THE TOOLS SHOW THE SITE'S OWN (Walid, 2 Dec) */
U.pop = true;
["snap", "doUndo", "doRedo", "changed"].forEach(function (f) { var f0 = w[f]; if (typeof f0 === "function") w[f] = function () { CHG++; if (f !== "changed") REV++; return f0.apply(this, arguments); }; });
var t0 = w.toast;
if (typeof t0 === "function") w.toast = function (m) { note(m, !/^Published/.test(String(m))); return t0.apply(this, arguments); };
if (!U.device) U.device = window.innerWidth < 760 ? "phone" : "desk";
/* THE OFFICE OPENS ON THE EYE (Walid, 13 Dec: "whatever website it displays should always open on the window eye view first"): every load and every site switch starts in Window, looking, on the page the site opens on; the view it was left on is not brought back */
U.eye = false;
U.pen = true;
draw();
try { stGo("win-view", true); } catch (err) {}
setInterval(status, 600);
return;
}
var locked = false;
try { locked = !!(w && w.document && w.document.getElementById("bd-gate") && !w.document.getElementById("bd-gate").hidden); } catch (err) {}
if (locked) { clearInterval(t); gate("That key did not open the site. Paste it again."); }
else if (n > 150) { clearInterval(t); $("bd-of-app").innerHTML = '<p class="bd-of-wait">The site did not open. Check the connection and reload.</p>'; }
}, 200);
}
function gate(msg) {
$("bd-of-app").innerHTML = '<div class="bd-of-gate"><h1>Connect</h1><p>Paste your GitHub key once. It stays in this browser.</p><input class="bd-of-in" id="bd-of-key" type="password" autocomplete="off" placeholder="github_pat_…" aria-label="GitHub key"><button class="bd-of-chip is-main" data-do="key">Connect</button><p class="bd-of-note">' + esc(msg) + "</p></div>";
}

/* STATUS: A DOT AND A FEW WORDS BESIDE PUBLISH */
function statusText() {
if (U.busy) return U.busy;
var s = String(E.S.status || "");
if (/…/.test(s) && /publish|going live|upload|copying/i.test(s)) return s;
if (E.S.statusWarn && s) return s;
return draft() ? "Unpublished" : "Live";
}
/* THE FOOT IS ONE ROW (v234): where the column is too narrow for the word beside the buttons, only the dot shows (the word stays in its title and for a screen reader). Measured when the words change and when the foot changes width, never while something moves */
var FOOTW = 0, FOOTRO = window.ResizeObserver ? new ResizeObserver(function (en) { var w = Math.round(en[0].contentRect.width); if (w !== FOOTW) { FOOTW = w; footFit(); } }) : null;
function footFit() {
var a = $("bd-of-acts"), el = $("bd-of-status"), bt = a && a.querySelector(".bd-of-btns");
if (!a || !el || !bt) return;
if (FOOTRO && !a._ofro) { a._ofro = 1; FOOTRO.observe(a); }
var cs = getComputedStyle(a), room = a.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - bt.offsetWidth - 8;
a.classList.remove("is-tight");
var need = el.scrollWidth;
a.classList.toggle("is-tight", !el.classList.contains("is-msg") && need > room);
}
function status() {
if (!E) return;
var el = $("bd-of-status");
if (el) { var t = statusText(); if (el.getAttribute("aria-label") !== t) el.innerHTML = statusIn(t); el.setAttribute("aria-label", t); el.classList.toggle("is-draft", draft()); el.classList.toggle("is-warn", !!E.S.statusWarn); el.classList.toggle("is-msg", t !== "Live" && t !== "Unpublished"); el.title = t; footFit(); }
var pb = $("bd-of-pub");
if (pb) pb.disabled = !draft() || !!U.busy;
var db = $("bd-of-disc");
if (db) db.disabled = !draft() || !!U.busy;
}

/* DRAW EVERYTHING: THE FRAME IS BUILT ONCE; AFTER THAT EVERY PART IS REDRAWN IN PLACE AND THE MAP (WITH ITS FRAMES) IS NEVER REBUILT, SO NOTHING RELOADS OR FLICKERS */
function draw() {
if (!U.ready) return;
try { paperAll(); } catch (err) {}
if (TOOLSONLY && $("bd-of-map")) { $("bd-of-app").className = appCls(); drawBar(); try { mark(); } catch (err) {} return; }
var app = $("bd-of-app");
/* LIVE · UNDO · PUBLISH SIT AT THE FOOT OF THE TOOLS, ABOVE THE SITE SWITCH; THE TIMELINE STANDS ON ITS OWN */
if (!$("bd-of-map")) { app.setAttribute("data-th", "draw"); app.innerHTML = '<header class="bd-of-top" id="bd-of-top"><button class="bd-of-tabsb" id="bd-of-tabsb" data-do="tabs" aria-controls="bd-of-side" aria-expanded="true"><span>Tabs</span>' + CHEV_DOWN + '</button><div class="bd-of-acts" id="bd-of-acts"></div></header><section class="bd-of-main"><div class="bd-of-addp" id="bd-of-addp" hidden></div><div class="bd-of-map" id="bd-of-map"></div><span class="bd-of-say" id="bd-of-say"></span></section><div class="bd-of-tools" id="bd-of-tools"><aside class="bd-of-side" id="bd-of-side" aria-label="Tabs"></aside><div class="bd-of-panel" id="bd-of-panel" role="region" aria-label="Tools"><div class="bd-of-pinbox" id="bd-of-pinbox"></div><button class="bd-of-px" id="bd-of-px" data-do="tools-x" aria-label="Close the tools" title="Close">' + MS("close") + '</button><div class="bd-of-bar" id="bd-of-bar"></div></div></div><div class="bd-of-head" id="bd-of-head">' + vbarHTML() + '<div class="bd-of-vmenu" id="bd-of-vmenu" role="menu" aria-label="Views"></div><button class="bd-of-vbtn" id="bd-of-vbtn" data-do="vmenu" aria-haspopup="menu" aria-expanded="false" aria-controls="bd-of-vmenu"><span class="bd-of-vname" id="bd-of-vname"></span>' + CHEV_DOWN + '</button></div>'; }
app.className = appCls();
/* THE LAYERS TREE (Walid's paper artifact, 7 Dec): + Sheet · + Page at its head, then the site, every sheet with its pages under it, every card; it took the place of the drawn timeline */
if (!$("bd-of-list")) $("bd-of-side").innerHTML = '<div class="bd-of-list bd-of-tr" id="bd-of-list"></div><div class="bd-of-trh" id="bd-of-thead"></div>';
put($("bd-of-thead"), theadHTML());
drawList();
heads();
drawBar();
drawMap();
vbarSync(true);
status();
sayDraw();
}
/* THE HEAD OF THE TIMELINE (Walid, 2 Dec, option H): the site, then + page and + sheet, on one row across the three columns; the red line hangs from the site */
/* v234: the two quiet rows at the end of the tabs */
function theadHTML() { return '<button class="bd-of-trnew" data-do="add-sheet">' + PLUS + '<span>New sheet</span></button><button class="bd-of-trnew" data-do="add-page">' + PLUS + "<span>New page</span></button>"; }
function sitePanelHTML(cur) { MST++; try { return sitePanelHTML0(cur); } finally { MST--; } }
function sitePanelHTML0(cur) {
/* ONE PANEL, NO TABS (Walid's note 55, 3 Dec): the name, then every site tool one under the other; each group is one card under its heading (4 Dec) */
var h = "", nm = B(siteBar("")).name;
if (nm) h += '<div class="bd-of-pin"><div class="bd-of-name">' + nm + "</div></div><!--/pin-->";
/* ONE CHAIN (v228, Walid, 13 Dec: "rethink what goes in master and which master carries what"): the site holds what recurs everywhere, one card each: Type · Colours · Grid · Buttons · Components · Pages · Motion · Code */
/* ONE ORDER (note 122, Walid chose "What, where, then look", 15 Dec): the look runs outside in, Colours · Type · Buttons · Grid, then the kinds, pages, motion, code */
/* THE MASTER IS THE ELEMENTS (v277, Walid, 15 Dec: "colors, fonts and sizing of the fonts … paper styling … lastly links and buttons"): Colours · Type · Paper (with Grid and spacing) · Links · Buttons, then Pages · Motion · Code. No Components card and no Grid card: a kind's master is set from a component (Make master, then hold Apply to all) */
/* LINKS AND BUTTONS ARE ONE CARD (v280, Walid: "Do you think links and buttons are the same things"): both are what a visitor taps, each keeps its own settings in a group of its own */
/* v295 ONE LOOK BOX: the master is the same box as every level, with Code at its end; a lime number on an icon counts the sheets and pages that override that group */
var TB = { colours: "col", type: "type", paper: "frame", links: "link", pages: "pages", motion: "mo", code: "code" }, OV = lbOver();
h += '<section class="bd-of-sec is-tab" data-sec="site-look">' + lookBox(["colours", "type", "paper", "links", "pages", "motion", "code"].map(function (t) { var r = B(siteBar(t)), on = SECS.filter(function (x) { return r[x[0]]; }), x = on.map(function (s) { var hd = r.heads && s[0] in r.heads ? r.heads[s[0]] : s[1]; return on.length > 1 ? grp(hd, r[s[0]]) : r[s[0]]; }).join(""), g = TB[t]; return [g, x, OV[g] ? OV[g].length : null, OV[g] ? lbFoot(OV[g]) : ""]; })) + "</section>";
return h;
}
/* THE SITE BUTTON: FULL WIDTH AT THE TOP OF THE TOOLS; TAPPED, THE SITE'S TOOLS TAKE OVER THE TOOLS PANEL (tap it again to go back) */
function curSite() { return (window.BD_SITES || []).filter(function (x) { return E.REPO && E.REPO.repo === x.repo; })[0] || { name: site().name }; }
function drawSite() {
var cur = curSite();
put($("bd-of-thead"), theadHTML());
$("bd-of-tools") && $("bd-of-tools").classList.toggle("is-site", !!U.pop);
var sw = $("bd-of-swap");
if (sw) put(sw, true ? "" : (window.BD_SITES || []).filter(function (x) { return x.repo !== cur.repo; }).map(function (x) { return '<button class="bd-of-siteopt" data-do="site-go" data-v="' + esc(x.repo) + '">Switch to ' + esc(x.name) + "<span>" + esc(x.domain) + "</span></button>"; }).join(""));
}
/* THE VIEW BAR (Walid's artifact, 1 Dec): ONE MAT OF SEVEN STOPS — Explode · Flat · Isolate · Window · eye · Cover · pen — ONE FILL BEHIND THEM AND A SMALL TRIANGLE ON A FAINT RULER BELOW. RED = EDITING, BLUE = LOOKING. THE FILL STRETCHES OVER THE EYE (looking at the window) AND OVER THE PEN (editing the cover); DRAGGING THE TRIANGLE OR THE FILL SCRUBS THROUGH ALL SEVEN, ITS SIZE AND COLOUR BLENDING AS IT GOES */
/* NO ISOLATE (Walid, 5 Dec: "remove the isolate view, flat is enough"): six stops. The ruler inside still runs 0 Explode · 100 Flat · 300 Window, so the stretch from Flat to Window is one stop long on the bar (fOfR / rOfF) and the map only passes through the old isolated drawing on its way */
/* ISOLATE IS BACK (Walid, 7 Dec, with the paper artifact): seven stops again, one per hundred of the ruler up to Window. It sits between Flat and Window because the map zooms through it on the way, and because the eye must touch both Window and Cover */
/* THE VIEWS IN THE ARTIFACT'S ORDER (Walid, 8 Dec: "fix the view modes to match the artifact"): Explode · Flat · Window (+ its eye) · Isolate · Cover (+ its pen). The map's own ruler is unchanged (0 explode · 100 flat · 200 isolate · 300 window): fOfR / rOfF carry it to and from the bar's order, so Flat glides into Window through the zoom and Isolate lies after it */
/* ISOLATE IS BEFORE WINDOW (Walid's note 77, 9 Dec): Explode · Flat · Isolate · Window (+ its eye) · Cover (+ its pen), one stop per hundred of the map's ruler. This undoes the 8 Dec order */
/* FOUR STOPS (Walid, 10 Dec: "the view decides the tools", and yes to removing Isolate and Cover): Explode · Flat · Window · its eye. The map's ruler still runs 0 explode · 100 flat · 300 window; the stretch Flat → Window is one stop on the bar and the map zooms through the old isolated drawing on its way */
/* WINDOW IS WIREFRAMES, THE PEN RENDERS (Walid, 11 Dec: "window should show only wire frames and before eye we can have another symbol if tapped will view render the items while maintaining editability"): five stops, Explode · Flat · Window (every block a labelled frame at its true size, moved and sized, nothing typed) · its pen (the blocks as they are, edited in place) · its eye. U.wire false = the pen */
var VST = ["explode", "flat", "win-edit", "win-rend", "win-view"];
function wireOn() { return U.wire !== false; }
function winSt() { return wireOn() ? "win-edit" : "win-rend"; }
function fOfR(R) { return R <= 100 ? R / 100 : 1 + Math.min(1, (R - 100) / 200); }
function rOfF(f) { return f <= 1 ? f * 100 : Math.min(300, 100 + (f - 1) * 200); }
var VDRAG = null;
var BDI = { add: "plus", edit: "edit", arrow_upward: "arrow-up", arrow_downward: "arrow-down", visibility: "view", undo: "undo", redo: "redo", smartphone: "mobile", text_fields: "type", crop_free: "frame", link: "link", close: "close", search: "search", image: "image", delete: "trash", content_copy: "copy", check: "check" };
var BOOK_SVG = MS("menu_book");
/* THE VIEWS ARE A PILL AND ITS MENU (v234, Walid's approved mock-up "Office as an editor"): the pill at the bottom right names the view; a tap opens the menu above it: Explode · Flat · Window (wireframes) · Pen (edit in place) · Eye (as the visitor), then Desktop · Phone, then Refresh. The old view bar (its fill, its triangle and the ruler that scrubbed) is gone; the map still glides between views */
var VIEWS = [["explode", "Explode", ""], ["flat", "Flat", ""], ["win-edit", "Window", "wireframes"], ["win-rend", "Pen", "edit in place"], ["win-view", "Eye", "as the visitor"]];
var SVG_CHEV = '<svg class="bd-of-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
var CHEV_DOWN = SVG_CHEV;
var SVG_TICK = '<svg class="bd-of-tick" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
var SVG_SHARE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 14v5h14v-5"/></svg>';
/* WORDS THAT ARE ICONS (v255): Discard, Delete / Remove, Dissolve, Cancel and the two resting states of the status */
function SVGI(d) { return '<svg class="bd-of-svi" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
var IC_DISCARD = SVGI('<path d="M3 12A9 9 0 1 0 6.6 4.8"/><path d="M9.4 1.6L6.4 4.9L9.7 7.9"/>'), IC_TRASH = SVGI('<path d="M4 6H20M9 6V3.5H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17"/>'), IC_SPLIT = SVGI('<path d="M9 5H3V19H9M15 5H21V19H15"/>'), IC_X = SVGI('<path d="M5 5L19 19M19 5L5 19"/>'), IC_LIVE = SVGI('<circle cx="12" cy="12" r="10"/><path d="M7 12.5L10.5 16L17 8.5"/>'), IC_DRAFT = SVGI('<circle cx="12" cy="12" r="10"/><path d="M12 6.5V13"/><path d="M12 17V17.2"/>');
function wordIcon(label) { var t = String(label).replace(/<[^>]*>/g, ""); return /^(Delete|Remove)\b/.test(t) ? IC_TRASH : /^Dissolve\b/.test(t) ? IC_SPLIT : /^Cancel$/.test(t) ? IC_X : ""; }
function statusIn(t) { return t === "Live" ? IC_LIVE : t === "Unpublished" ? IC_DRAFT : '<span class="bd-of-sdot" aria-hidden="true"></span><span class="bd-of-stw">' + esc(t) + "</span>"; }
/* THE VIEW THE OFFICE IS ON, OR IS GLIDING TO */
function vNow() { if (U.homev) return stNow(); var R = ANIMATING && VTO != null ? VTO : U.r; return R >= 300 ? (U.eye ? "win-view" : winSt()) : R < 50 ? "explode" : R < 200 ? "flat" : "win-edit"; }
function vName(v) { var n = "Window"; VIEWS.forEach(function (x) { if (x[0] === v) n = x[1]; }); return n; }
function vmenuHTML() {
var v = vNow(), row = function (act, val, on, name, sub, extra) { return '<button class="bd-of-mi' + (on ? " is-on" : "") + '" role="menuitemradio" aria-checked="' + !!on + '" data-do="' + act + '" data-v="' + val + '"><span>' + name + (sub ? " <em>" + sub + "</em>" : "") + "</span>" + (extra || "") + SVG_TICK + "</button>"; };
return VIEWS.map(function (x) { return row("vgo", x[0], v === x[0], x[1], x[2]); }).join("") + '<i class="bd-of-mr" role="separator"></i>' + row("device", "desk", !phone(), "Desktop") + row("device", "phone", phone(), "Phone") + '';
}
/* THE VIEW BAR IS BACK ON A DESKTOP OR IPAD (Walid's note 106, 13 Dec: "Expand pen on desktop to be a horizontal bar with all the view and the arrow roller line we had before"): from 601px, where it fits beside the tabs, the pill opens out into a bar: the five views side by side (the chosen one filled), then Desktop · Phone · Refresh; under the five, the ruler of v233 with its arrow at the view the office is on. A tap on a view goes there; the arrow, or any point of the ruler, is dragged along it and the map glides live between Explode, Flat and Window (past Window the view is taken on release). A phone, or a window too narrow for the bar, keeps the pill and its menu */
function vbarHTML() {
var VIC = { "win-rend": "edit", "win-view": "visibility" }; /* note 128 (Walid, 15 Dec: "Eye and pen should be symbols") */
var vb = function (x) { var ic = VIC[x[0]]; return '<button class="bd-of-vb' + (ic ? " is-ic" : "") + '" data-do="vgo" data-v="' + x[0] + '" aria-pressed="false"' + (ic ? ' aria-label="' + x[1] + '"' : "") + (x[2] ? ' title="' + x[1] + " · " + x[2] + '"' : "") + ">" + (ic ? MS(ic) : x[1]) + "</button>"; };
return '<div class="bd-of-vbar" id="bd-of-vbar" role="toolbar" aria-label="Views"><div class="bd-of-vgrp" id="bd-of-vgrp">' + VIEWS.map(vb).join("") + '<div class="bd-of-vrul" id="bd-of-vrul" aria-hidden="true"><span class="bd-of-vtks" id="bd-of-vtks"></span><span class="bd-of-varr" id="bd-of-varr"></span></div></div><span class="bd-of-vsep" aria-hidden="true"></span><button class="bd-of-vi" data-do="device" data-v="desk" aria-pressed="false" aria-label="Desktop" title="Desktop">' + MS("desktop_windows") + '</button><button class="bd-of-vi" data-do="device" data-v="phone" aria-pressed="false" aria-label="Phone" title="Phone">' + MS("smartphone") + '</button></div>';
}
function vbtn(s) { return document.querySelector('#bd-of-vgrp > .bd-of-vb[data-v="' + s + '"]'); }
/* THE MIDDLE OF EACH VIEW'S BUTTON ALONG THE RULER (measured when asked: five boxes) */
function vxs() { var rl = $("bd-of-vrul"); if (!rl) return []; var l = rl.getBoundingClientRect().left; return VST.map(function (s) { var b = vbtn(s); if (!b) return 0; var r = b.getBoundingClientRect(); return r.width ? r.left + r.width / 2 - l : 0; }); }
/* THE ARROW AT f ALONG THE FIVE STOPS (0 Explode … 4 Eye); the button of the nearest stop is the chosen one */
function vdraw(f) {
var a = $("bd-of-varr"); if (!a) return;
f = Math.max(0, Math.min(VST.length - 1, f || 0));
var k = Math.round(f);
if (a.bdK !== k) { a.bdK = k; VST.forEach(function (s, i) { var b = vbtn(s); if (b) { b.classList.toggle("is-on", i === k); b.setAttribute("aria-pressed", i === k); } }); }
var p = vxs(); if (p.length < 2 || !(p[p.length - 1] > 0)) return;
var i = Math.min(p.length - 2, Math.floor(f)), x = p[i] + (p[i + 1] - p[i]) * (f - i);
a.style.transform = "translateX(" + x.toFixed(1) + "px)"; a.dataset.x = x.toFixed(1);
var tk = $("bd-of-vtks"), key = p.map(function (v) { return v.toFixed(0); }).join(",");
if (tk && tk.bdP !== key) { tk.bdP = key; tk.innerHTML = p.map(function (v) { return '<i style="left:' + v.toFixed(1) + 'px"></i>'; }).join(""); }
}
/* WHERE A POINT x ON THE RULER LIES ALONG THE STOPS */
function vfrac(x) { var p = vxs(), i = 0; if (p.length < 2) return 0; while (i < p.length - 2 && x > p[i + 1]) i++; return i + Math.max(0, Math.min(1, (x - p[i]) / (p[i + 1] - p[i] || 1))); }
/* THE BAR OR THE PILL: the bar where it fits in the room right of the tabs, never over them */
function vfit() {
var hd = $("bd-of-head"), bar = $("bd-of-vbar"), ap = $("bd-of-app"); if (!hd || !bar || !ap) return;
var cw = U.tabsOff ? 0 : parseFloat(getComputedStyle(ap).getPropertyValue("--ed-colw")) || 0, w = bar.offsetWidth;
var ok = !PHONEQ.matches && w > 0 && w <= innerWidth - cw - 32;
if (hd.classList.contains("is-vbar") !== ok) { hd.classList.toggle("is-vbar", ok); if (ok) vmenuOff(); }
}
/* THE BAR FOLLOWS THE OFFICE: the view (or the one it glides to), the device */
function vbarDraw() {
var bar = $("bd-of-vbar"); if (!bar) return;
vfit();
if (VDRAG && VDRAG.moved) return;
var R = ANIMATING && VTO != null ? VTO : U.r;
vdraw(U.homev ? VST.length - 1 : R >= 300 ? VST.indexOf(U.eye ? "win-view" : winSt()) : fOfR(R));
bar.querySelectorAll("[data-do=device]").forEach(function (b) { var on = (b.getAttribute("data-v") === "phone") === !!phone(); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
}
/* DRAG THE ARROW OR THE RULER: between Explode and Window the map slides live with the finger; past Window the view is taken on release. The ruler keeps the pointer (a mouse that crosses the preview stays with the bar) */
document.addEventListener("pointerdown", function (ev) {
var rl = ev.target.closest && ev.target.closest("#bd-of-vrul"); if (!rl || !$("bd-of-head").classList.contains("is-vbar")) return;
var onArr = !!ev.target.closest("#bd-of-varr"), a = $("bd-of-varr");
ev.preventDefault();
try { rl.setPointerCapture(ev.pointerId); } catch (err) {}
VDRAG = { x0: ev.clientX, m0: parseFloat(a.dataset.x) || 0, rail: !onArr, moved: !onArr, id: ev.pointerId };
if (!onArr) vdrag(ev);
});
function vdrag(ev) {
var p = vxs(), rl = $("bd-of-vrul").getBoundingClientRect().left;
var x = VDRAG.rail ? ev.clientX - rl : VDRAG.m0 + (ev.clientX - VDRAG.x0);
x = Math.max(p[0], Math.min(p[p.length - 1], x));
var f = vfrac(x);
VDRAG.f = f;
$("bd-of-vbar").classList.add("is-drag");
if (f <= 2) {
if (U.homev) { U.homev = false; U.homeEdit = false; var fr = $("bd-of-prev"); if (fr) fr.bdFor = ""; }
ANIM++; ANIMATING = false; VTO = null; setR(Math.round(rOfF(f)));
}
vdraw(f);
}
document.addEventListener("pointermove", function (ev) {
if (!VDRAG || ev.pointerId !== VDRAG.id) return;
if (!VDRAG.moved) { if (Math.abs(ev.clientX - VDRAG.x0) < 5) return; VDRAG.moved = true; }
vdrag(ev);
});
function vend(ev) {
if (!VDRAG || (ev && ev.pointerId !== VDRAG.id)) return;
var d = VDRAG; VDRAG = null;
var bar = $("bd-of-vbar"); if (bar) bar.classList.remove("is-drag");
if (!d.moved) return;
EAT = true; setTimeout(function () { EAT = false; }, 0);
stGo(VST[Math.round(d.f || 0)]);
heads();
}
document.addEventListener("pointerup", vend);
document.addEventListener("pointercancel", vend);
var VRO = window.ResizeObserver ? new ResizeObserver(function () { if (VDRAG && VDRAG.moved) return; vbarDraw(); }) : null, VROON = false;
/* THE MENU OPENS AND CLOSES IN PLACE (opacity and a short rise, 200 ms); a tap anywhere else or Escape closes it */
function vmenuSync() { var b = $("bd-of-vbtn"), ap = $("bd-of-app"); if (b) b.setAttribute("aria-expanded", !!U.vm); if (ap) ap.classList.toggle("is-vm", !!U.vm); }
function vmenuOff() { if (!U.vm) return; U.vm = false; vmenuSync(); }
document.addEventListener("pointerdown", function (ev) { if (!U.vm || (ev.target.closest && ev.target.closest("#bd-of-head"))) return; vmenuOff(); }, true);
/* PRESS, SLIDE, RELEASE (Walid, 15 Dec: "the views switcher at the bottom should be something i can tap with my finger or mouse and hold then slide up and down on the list revealed and release to choose"): a press on the pill opens the menu at once; while the finger or mouse stays down the row under it is lit; letting go on a row chooses it; letting go on the pill leaves the menu open, as a tap did; letting go anywhere else closes it. Refresh is never in this menu: it stands beside undo and redo */
var VSL = null;
function vslRow(x, y) { var t = document.elementFromPoint(x, y), r = t && t.closest && t.closest("#bd-of-vmenu .bd-of-mi"); return r || null; }
function vslLit(r) { var m = $("bd-of-vmenu"); if (!m) return; [].forEach.call(m.querySelectorAll(".bd-of-mi.is-slide"), function (x) { if (x !== r) x.classList.remove("is-slide"); }); if (r) r.classList.add("is-slide"); }
document.addEventListener("pointerdown", function (ev) {
var b = ev.target.closest && ev.target.closest("#bd-of-vbtn");
if (!b || ev.button > 0) return;
ev.preventDefault();
var was = !!U.vm;
if (!was) { U.vm = true; vbarSync(true); vmenuSync(); }
VSL = { id: ev.pointerId, was: was, x: ev.clientX, y: ev.clientY, moved: false };
try { b.setPointerCapture(ev.pointerId); } catch (e) {}
}, true);
document.addEventListener("pointermove", function (ev) {
if (!VSL || ev.pointerId !== VSL.id) return;
if (Math.abs(ev.clientY - VSL.y) + Math.abs(ev.clientX - VSL.x) > 6) VSL.moved = true;
vslLit(vslRow(ev.clientX, ev.clientY));
}, true);
function vslEnd(ev) {
if (!VSL || ev.pointerId !== VSL.id) return;
var sl = VSL; VSL = null; vslLit(null);
EAT = true; setTimeout(function () { EAT = false; }, 0);
if (ev.type === "pointercancel") return;
var r = vslRow(ev.clientX, ev.clientY);
if (r) { var act = r.getAttribute("data-do"), v = r.getAttribute("data-v"); if (DO[act]) DO[act](v); vmenuOff(); return; }
var onB = document.elementFromPoint(ev.clientX, ev.clientY), inB = onB && onB.closest && onB.closest("#bd-of-vbtn");
if (inB) { if (sl.was && !sl.moved) vmenuOff(); return; }
vmenuOff();
}
document.addEventListener("pointerup", vslEnd, true);
document.addEventListener("pointercancel", vslEnd, true);
document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && U.vm) { vmenuOff(); var b = $("bd-of-vbtn"); if (b) b.focus(); } });
/* THE TABS BUTTON: from 601px it shows and hides the left column (kept with the office's own settings); on a phone it opens the tabs as a list over the page, which closes when a row is picked */
function tabsSync() { var b = $("bd-of-tabsb"); if (b) b.setAttribute("aria-expanded", PHONEQ.matches ? !!U.tl : !U.tabsOff); }
/* WHICH OF THE SEVEN THE OFFICE IS ON NOW */
function stNow() {
if (U.homev) return U.homeEdit ? "cover-edit" : "cover-view";
if (U.r >= 300) return U.eye ? "win-view" : winSt();
return U.r < 50 ? "explode" : U.r < 200 ? "flat" : "win-edit";
}
/* LOOKING (the eye, the cover as the visitor sees it): nothing is added there, so the + is off and its panel is put away (Walid, 8 Dec: "why am I able to tap plus when I'm in looking mode") */
function looking() { var s = stNow(); return s === "win-view" || s === "cover-view"; }
/* THE VIEW DECIDES THE TOOLS (Walid, 10 Dec): the selection decides whose tools show, the view which of them. Explode and the eye have no tools panel; Flat holds placement; Window everything that is seen */
/* THE SITE ROW ALWAYS OPENS THE SITE'S TOOLS (Walid, 15 Dec: "I can't go to site tab tool settings"): from Flat or Explode the tap glides to Window, and the panel was drawn for the view it left (Flat's hint, Explode's nothing) and never again when the glide ended; while the site's tools are asked for they are the window's */
function toolView() { var m = mode(); if (U.pop && !U.homev) return "window"; if (m === "explode" || U.homev) return "none"; return m === "flat" ? "flat" : "window"; }
/* THE BAR FOLLOWS THE OFFICE */
function vbarSync(force) {
var s = stNow(), lk = looking() || toolView() !== "window";
/* THE PILL NAMES THE VIEW AND THE MENU TICKS IT (the view it glides to, from the moment it is chosen) */
var vn = $("bd-of-vname"), nm = vName(vNow()); if (vn && vn.textContent !== nm) vn.textContent = nm;
put($("bd-of-vmenu"), vmenuHTML());
if (VRO && !VROON && $("bd-of-vgrp")) { VROON = true; VRO.observe($("bd-of-vgrp")); }
vbarDraw();
if (lk && U.addp) { U.addp = false; U.placing = ""; $("bd-of-app").className = appCls(); drawAdd(); }
var mp = $("bd-of-map"); if (mp) mp.classList.toggle("is-solid", !!solidNow());
var ap = $("bd-of-app"), ac = appCls(); if (ap && ap.className !== ac && !ANIMATING) { var ntw = / is-nt/.test(ap.className); ap.className = ac; if (ntw !== / is-nt/.test(ac)) drawBar(); }
var hd = $("bd-of-head"); if (hd) { hd.classList.toggle("is-fi", flatIso()); hd.classList.toggle("is-eye", s === "win-view"); hd.classList.toggle("is-home", !!U.homev); }
}
/* GO TO ONE OF THE SEVEN */
function stGo(s, live) {
var cur = stNow();
/* HALF WAY BETWEEN TWO VIEWS (after a drag) IS NOT "THERE": glide to the stop even when it rounds to the current view */
var R0 = { explode: 0, flat: 100, "win-edit": 300, "win-rend": 300 }[s];
if (s === cur && (R0 === undefined || U.r === R0)) return;
if (s === "cover-view" || s === "cover-edit") {
if (!U.homev) DO.homev();
if (s === "cover-edit" && !U.homeEdit) { U.homeEdit = true; heads(); var fr = $("bd-of-prev"); if (fr) fr.bdFor = ""; drawMap(); }
if (s === "cover-view" && U.homeEdit) DO["home-no"]();
return;
}
if (U.homev) { U.homev = false; U.homeEdit = false; heads(); var fr0 = $("bd-of-prev"); if (fr0) fr0.bdFor = ""; }
/* WINDOW IS THE PAGE: the tools leave the site for the page it opens on */
if (s === "win-view" || s === "win-edit" || s === "win-rend" || s === "explode" || s === "flat") U.pop = false;
/* THE EYE OPENS ON THE COVER (the page the site opens on), then follows what is tapped */
if (s === "win-view") { var hp = homeId(); if (hp && page(hp) && hp !== U.p) pick(hp); if (U.r < 300) { if (live) setR(300); else animTo(300); } DO.eye(); return; }
if (s === "win-edit" || s === "win-rend") {
var wz = s === "win-edit", was = wireOn();
U.wire = wz; keepUI();
if (U.eye) DO.pen();
else if (was !== wz && U.r >= 300) { if (wz) { try { var ae = $("bd-of-prev").contentDocument.activeElement; if (ae && ae.blur) ae.blur(); } catch (err) {} } hook(); drawBar(); mark(); vbarSync(true); }
}
var r = { explode: 0, flat: 100, "win-edit": 300, "win-rend": 300 }[s];
U.tab = U.tab === "site" ? "site" : "";
if (live) setR(r); else animTo(r);
}
/* LIVE / UNDO / DISCARD / PUBLISH: THE ROW ON TOP OF THE TOOLS PANEL */
/* CLEAN TOOLBARS (v300, Walid on the uiarc.dev toolbar: "should be this clean"): the top bar's actions are one outlined pill of symbols; a symbol names itself in place under a real pointer (span.bd-of-tl), Publish keeps its word at rest; what was done says so in the same place for a moment (TBDONE: Published, Discarded) */
var TBDONE = "", TBDT = 0;
window.bdOfDone = tbDone;
function tbDone(k) { TBDONE = k; clearTimeout(TBDT); heads(); TBDT = setTimeout(function () { TBDONE = ""; heads(); }, 1600); }
function actsHTML() {
/* ASKING TO DISCARD: ONLY THE QUESTION'S TWO ANSWERS SHOW, SO PUBLISH (ALSO RED) NEVER SITS BESIDE IT */
/* ONE SHELL (v234): one row: the dot and one word · notes, undo, redo · Discard · Publish */
var t = statusText(), st = '<span class="bd-of-status' + (draft() ? " is-draft" : "") + (t !== "Live" && t !== "Unpublished" ? " is-msg" : "") + '" id="bd-of-status" role="status" aria-label="' + esc(t) + '" title="' + esc(t) + '">' + statusIn(t) + "</span>";
var tb = function (cls, act, name, ic, extra, lab) { return '<button class="bd-of-chip ' + cls + ' bd-of-tb" data-do="' + act + '" aria-label="' + name + '"' + (extra || "") + ">" + ic + '<span class="bd-of-tl">' + (lab || name) + "</span></button>"; };
var dn = TBDONE, tick = '<svg class="bd-of-svi" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
return st + '<span class="bd-of-btns bd-of-tbar" role="toolbar" aria-label="Actions">' + tb("is-quiet bd-of-rfb", "reload", "Refresh", MS("refresh") + '<i class="bd-of-bdot" aria-hidden="true"></i>') + tb("is-quiet", "undo", "Undo", MS("undo")) + tb("is-quiet", "redo", "Redo", MS("redo"), E.S.redo && E.S.redo.length ? "" : " disabled") + (dn === "disc" ? '<button class="bd-of-chip bd-of-tb is-done" id="bd-of-disc" disabled aria-label="Discarded">' + tick + '<span class="bd-of-tl">Discarded</span></button>' : '<button class="bd-of-chip is-red is-wi bd-of-tb" id="bd-of-disc" data-do="discard-yes" data-hold="discard changes" aria-label="Hold to discard changes"' + (draft() ? "" : " disabled") + '>' + IC_TRASH + '<span class="bd-of-wl bd-of-tl">Discard</span></button>') + (dn === "pub" ? '<button class="bd-of-chip bd-of-tb is-rest is-done" id="bd-of-pub" disabled aria-label="Published">' + tick + '<span class="bd-of-tl">Published</span></button>' : '<button class="bd-of-chip is-main bd-of-tb is-rest" id="bd-of-pub" data-do="publish"' + (draft() && !U.busy ? "" : " disabled") + ">" + SVG_SHARE + '<span class="bd-of-tl">Publish</span></button>') + "</span>";
}
function heads() {
var he = !!U.homev && !!U.homeEdit, mp = $("bd-of-map"), hd = $("bd-of-head");
if (hd) { hd.classList.toggle("is-home", !!U.homev); hd.classList.toggle("is-homeedit", he); }
if (mp) mp.classList.toggle("is-homeedit", he);
vbarSync(true);
vmenuSync();
tabsSync();
if (put($("bd-of-acts"), actsHTML())) { if (window.bdNtBtn) window.bdNtBtn(); footFit(); }
}
function drawList() { var n = $("bd-of-list"); if (n) { var y = n.scrollTop, x = n.scrollLeft; if (put(n, listHTML())) { n.scrollTop = y; n.scrollLeft = x; } } listSee(); fades(); }
/* A SCROLLER FADES OUT AT AN EDGE WHERE THERE IS MORE (Walid's note 105, 13 Dec: "some kind of fade out at the bottom when there is scroll down"): the tabs and the tools carry is-more while more lies below and is-up once they are scrolled from the top; the CSS masks that edge, so the ground shows through. Read on scroll, after each draw, when a box changes size and when a fold has finished opening */
function fade(n) { if (!n) return; var y = n.scrollTop, more = n.scrollHeight - y - n.clientHeight > 2; if (n.classList.contains("is-more") !== more) n.classList.toggle("is-more", more); if (n.classList.contains("is-up") !== y > 2) n.classList.toggle("is-up", y > 2); }
function fades() { fade($("bd-of-side")); fade($("bd-of-bar")); }
document.addEventListener("scroll", function (ev) { var t = ev.target; if (t && (t.id === "bd-of-side" || t.id === "bd-of-bar")) fade(t); }, { capture: true, passive: true });
document.addEventListener("transitionend", function (ev) { var t = ev.target; if (t && t.closest && t.closest("#bd-of-bar, #bd-of-side, #bd-of-panel")) fades(); }, true);
var FRO = window.ResizeObserver ? new ResizeObserver(function () { fades(); }) : null, FROON = false;
function fadeWatch() { if (FROON || !FRO || !$("bd-of-side") || !$("bd-of-bar")) return; FROON = true; FRO.observe($("bd-of-side")); FRO.observe($("bd-of-bar")); if ($("bd-of-list")) FRO.observe($("bd-of-list")); }
/* THE CHOSEN ROW STAYS IN SIGHT (v234): when the choice changes and the tools take the bottom of the column, the tabs scroll so the chosen row is visible; measured once the column has eased to its new size */
var LISTON = "", LISTT = 0;
function listSee() { var k = [U.k, U.p, U.set].join("|"); if (k === LISTON) return; LISTON = k; clearTimeout(LISTT); LISTT = setTimeout(function () { var sd = $("bd-of-side"), ons = sd ? sd.querySelectorAll(".bd-of-trr.is-on") : [], r = ons[ons.length - 1]; if (!r || PHONEQ.matches) return; var a = sd.getBoundingClientRect(), b = r.getBoundingClientRect(); if (b.top < a.top + 8) sd.scrollTop -= a.top + 8 - b.top; else if (b.bottom > a.bottom - 8) sd.scrollTop += b.bottom - a.bottom + 8 + Math.min(80, a.height / 3); }, 330); }
/* A BLOCK TAPPED ON THE PAGE TAKES THE TOOLS FROM THE SITE (the site is chosen on load) */
/* NEW TOOLS START AT THEIR TOP: when what the tools edit changes (another sheet, page, block, or the site) their scroll goes back to the start */
var BARFOR = "";
function barTop() { var k = [U.pop ? "site" : "", U.k, U.p, U.el, U.sk ? 1 : 0, U.tab].join("|"); if (k === BARFOR) return false; BARFOR = k; var b = $("bd-of-bar"), pn = b && b.parentNode; if (b) b.scrollTop = 0; if (pn) pn.scrollTop = 0; return true; }
/* A BLOCK JUST CHOSEN ON THE PAGE: ITS TOOLS LIE UNDER THE THINGS TO ADD, SO THE LIST MOVES TO THEM */
function barToBlock(n) { var blk = n.querySelector(".bd-of-blk"); if (!blk) return; [n, n.parentNode].forEach(function (sc) { if (sc && sc.scrollHeight > sc.clientHeight + 1) sc.scrollTop += blk.getBoundingClientRect().top - sc.getBoundingClientRect().top - 8; }); }
function drawBar() { if (U.pop && U.el) U.pop = false; var fresh = barTop(); var n = $("bd-of-bar"); if (n) { var k = U.pop ? n.scrollTop : 0; /* THE PANEL'S HEADER (v234): what barHTML() puts before the pin marker (the name) goes with the breadcrumbs into #bd-of-pinbox, the panel's first row; the rest scrolls under it */
var bh = toolView() === "none" ? "" : U.pop && toolView() === "window" ? sitePanelHTML(curSite()) : U.pop ? vhint("Choose a sheet or card") : barHTML(), cut = bh.indexOf("<!--/pin-->"), pb = $("bd-of-pinbox");
/* THE PANEL SHOWS ONLY WHEN THERE ARE TOOLS (a hint alone is not tools); on a phone only a tap that chooses brings the sheet up (choose()) */
U.hasT = !!bh && bh.indexOf("<!--hint-->") < 0;
if (pb) { pb.innerHTML = levelsHTML() + (cut > -1 ? bh.slice(0, cut) : ""); pb.classList.toggle("has-tabs", /bd-of-stabs/.test(pb.innerHTML)); pb.classList.toggle("is-blk", /data-sec="block"/.test(bh)); }
n.innerHTML = cut > -1 ? bh.slice(cut + 11) : bh;
if (U.pop) n.scrollTop = k; else if (fresh && U.el) barToBlock(n); }
var ap = $("bd-of-app"); if (ap) ap.classList.toggle("has-tools", toolsOn());
drawSite(); drawAdd(); fadeWatch(); fades(); }

/* A PAGE CARRIES ONLY ITS NAME; A BLOG A TAG WITH ITS POSTS, A LIBRARY A TAG WITH ITS BOOKS (Walid, 2 Dec) */
function pageTag(q) {
var n;
if (isBlog(q)) { n = posts(q.id).length; return '<button class="bd-of-ptag' + (U.tab === "posts" && U.blog === q.id ? " is-on" : "") + '" data-do="posts" data-v="' + q.id + '">' + n + (n === 1 ? " post" : " posts") + "</button>"; }
var lb = libEl(q);
if (lb) { n = (lb.props.items || []).length; return '<button class="bd-of-ptag is-books' + (U.tab === "books" && U.p === q.id ? " is-on" : "") + '" data-do="books" data-v="' + q.id + '">' + n + (n === 1 ? " book" : " books") + "</button>"; }
if (prodPg(q)) { n = prodN(); return '<button class="bd-of-ptag is-books' + (U.tab === "prods" && U.p === q.id ? " is-on" : "") + '" data-do="prods" data-v="' + q.id + '">' + n + (n === 1 ? " product" : " products") + "</button>"; }
return "";
}
/* THE TIMELINE IS A DIAGRAM, NOT A SCALE DRAWING (Walid, note 31): EVERY WINDOW IS ONE TILE (the same on desktop and phone), A FULL PAGE FILLS ITS TILE,
A STRIP (a page under half a window) IS A THIRD OF A TILE. WHICH PAGE LIES WHERE, THEIR ORDER AND THE SCREEN'S PLACE STAY TRUE (from sheetGeo); THE MAP KEEPS THE TRUE SIZES */
/* A PHONE'S WINDOW IS A LITTLE NARROWER THAN A DESKTOP'S (Walid, 2 Dec), SO ITS TILE IS TOO */
var TILES = { desk: { w: 112, h: 100 }, phone: { w: 112, h: 100 } };
function tile() { return phone() ? TILES.phone : TILES.desk; }
function schem(g) {
var v = V(), T = tile(), x = g.ax === "x";
/* EVERY WINDOW IS FOUR STRIPS EACH WAY (Walid, 2 Dec): a page under half a window = 1 strip, exactly half = 2, over half but not full = 3, full = 4; the same along and across the sheet */
var quarter = function (f) { return f >= 0.97 ? 4 : f > 0.53 ? 3 : f >= 0.47 ? 2 : 1; };
var one = function (a, b, V1, T1) {
var c = Math.floor((a + b) / 2 / V1), f = (b - a) / V1, len = quarter(f) / 4 * T1;
var s0 = Math.abs(a - c * V1) < 2 ? c * T1 : Math.abs(b - (c + 1) * V1) < 2 ? (c + 1) * T1 - len : c * T1 + (a - c * V1) / V1 * T1;
var q4 = T1 / 4, c0 = c * T1;
s0 = c0 + Math.round((s0 - c0) / q4) * q4;
s0 = Math.min(Math.max(s0, c0), c0 + T1 - len);
return [s0, s0 + len];
};
var slots = g.slots.map(function (sl) {
var b = sl.box, h = one(b.l, b.r, v.w, T.w), w = one(b.t, b.b, v.h, T.h);
return { q: sl.q, box: { l: h[0], r: h[1], t: w[0], b: w[1] } };
});
var r = { l: 1e9, r: -1e9, t: 1e9, b: -1e9 };
slots.forEach(function (sl) { r.l = Math.min(r.l, sl.box.l); r.r = Math.max(r.r, sl.box.r); r.t = Math.min(r.t, sl.box.t); r.b = Math.max(r.b, sl.box.b); });
if (!slots.length) r = { l: 0, r: T.w, t: 0, b: T.h };
var mt = x ? { l: r.l < -1 ? -T.w : 0, t: 0 } : { l: 0, t: r.t < -1 ? -T.h : 0 };
mt.r = mt.l + (x ? 2 : 1) * T.w; mt.b = mt.t + (x ? 1 : 2) * T.h;
return { ax: g.ax, rect: r, slots: slots, mat: mt };
}
function eyeBtn(id) { var off = hidden(id); return '<button class="bd-of-eyeb' + (off ? " is-off" : "") + '" data-do="hide" data-v="' + id + '" aria-label="' + (off ? "Show" : "Hide") + ' on the map" title="' + (off ? "Show" : "Hide") + '">' + MS(off ? "visibility_off" : "visibility") + "</button>"; }
/* THE CROSS AND DISSOLVE ON A ROW (paper artifact): the cross deletes at once (undo brings it back), Dissolve turns a sheet or a set back into loose cards */
/* THE DOOR (v234, one shell): the Body Dept office is another app, not a site of this office: its row in the site list leaves for its address (saved first) */
var BD_DOOR = { name: "Body Dept", domain: "body-dept.com/admin", url: "https://body-dept.com/admin" };
function TRX(v, nm) { return '<button class="bd-of-trx" data-do="row-del" data-v="' + v + '" data-hold="delete ' + esc(nm) + '" aria-label="Hold to delete ' + esc(nm) + '" title="Hold to delete">' + MS("close") + "</button>"; }
function TRW(v) { return '<button class="bd-of-trw" data-do="row-dis" data-v="' + v + '" data-hold="dissolve" aria-label="Hold to dissolve" title="Hold to dissolve">' + IC_SPLIT + '<span class="bd-of-wl">Dissolve</span></button>'; }
function listHTML() {
/* ONE ROW EACH: the site; a sheet (its grip moves it in the order) with its pages under it on a tree line, in the order they lie; a blog's Posts hang from the blog page; a library says how many books it holds; a card is a row of its own. The eye hides one on the map */
var cur = curSite(), others = (window.BD_SITES || []).filter(function (x) { return x.repo !== cur.repo; }).concat(BD_DOOR ? [BD_DOOR] : []), h = '<div class="bd-of-trr is-site' + (U.pop ? " is-on" : "") + '" data-do="switch" role="button" tabindex="0" aria-pressed="' + !!U.pop + '" title="' + esc(cur.domain || "") + '"><i class="bd-of-trd"></i><span>' + esc(cur.name) + "</span>" + (others.length ? '<button class="bd-of-eyeb bd-of-sitearr' + (U.sites ? " is-open" : "") + '" data-do="sites" aria-expanded="' + !!U.sites + '" aria-label="Other sites" title="Other sites"><bd-icon class="bd-of-ic is-bd" name="list" aria-hidden="true"></bd-icon></button>' : "") + "</div>";
/* THE SITE SWITCH LIVES IN THE SITE TAB (Walid, 11 Dec): the arrow at its end lists the other sites under it; a tap on one opens it. Nothing at the foot */
if (U.sites) h += others.map(function (x) { return x.url ? '<button class="bd-of-trr is-site is-other is-door" data-do="door" data-v="' + esc(x.url) + '" title="' + esc(x.domain || "") + '"><i class="bd-of-trd"></i><span>' + esc(x.name) + '</span><bd-icon class="bd-of-ic is-bd" name="arrow-up-right" aria-hidden="true"></bd-icon></button>' : '<button class="bd-of-trr is-site is-other" data-do="site-go" data-v="' + esc(x.repo) + '" title="' + esc(x.domain || "") + '"><i class="bd-of-trd"></i><span>' + esc(x.name) + "</span></button>"; }).join("");
/* THE POSTS OPEN IN THE TREE (Walid's note 98, 10 Dec: "if I tap posts show all posts in the tree under Commentary, same all blogs"): while a blog's posts are open, or one of its posts is chosen, every post is a row under the blog's row; a tap chooses it */
/* THE ITEMS ARE LISTED IN THE TOOLS (Walid, 14 Dec, v240: "books and posts should be in the tool bar not the tab bar anymore"): the tree keeps only the count tag, which opens them */
var postRows = function (bid, oc) { return ""; var cq = page(U.p); if (!(U.tab === "posts" && U.blog === bid) && !(cq && cq.parent === bid)) return ""; var L = posts(bid); return L.map(function (q, i) { return '<button class="bd-of-trr is-posts is-post' + (oc ? " is-ofcard" : "") + (U.p === q.id && U.tab !== "posts" && !U.pop ? " is-on" : "") + '" data-do="page" data-v="' + q.id + '"><i class="bd-of-trd"></i><span>' + esc(q.h1 || q.title || "Untitled") + "</span></button>"; }).join("") + '<button class="bd-of-trr is-posts is-post is-addpost is-last' + (oc ? " is-ofcard" : "") + '" data-do="add-post" data-v="' + bid + '"><i class="bd-of-trd"></i><span>+ Post</span></button>'; };
/* POSTS, BOOKS AND PRODUCTS ARE ADDED THE SAME WAY (Walid, 12 Dec, v220): the tag in the row opens the items as rows under it, the last row adds one, a tap on a row opens that item's tools */
var itemRow = function (oc, on, act, v, name, add) { return '<button class="bd-of-trr is-posts is-post' + (add ? " is-addpost is-last" : "") + (oc ? " is-ofcard" : "") + (on ? " is-on" : "") + '" data-do="' + act + '"' + (v != null ? ' data-v="' + esc(v) + '"' : "") + '><i class="bd-of-trd"></i><span>' + (add ? name : esc(name)) + "</span></button>"; };
var bookRows = function (q, lb, oc) { return ""; if (!(U.tab === "books" && U.p === q.id && !U.pop)) return ""; return (lb.props.items || []).map(function (x, i) { return itemRow(oc, U.item === i, "book", i, x.title || "Untitled"); }).join("") + itemRow(oc, false, "item-add", null, "+ Book", true); };
var prodRows = function (q, oc) { return ""; if (!(U.tab === "prods" && U.p === q.id && !U.pop)) return ""; return ((site().shop || {}).products || []).map(function (x) { return itemRow(oc, U.prod === x.id, "prod", x.id, x.title || "Product"); }).join("") + itemRow(oc, false, "prod-add", q.id, "+ Product", true); };
var pageRow = function (q, k, last) {
var on = U.p === q.id && !U.pop && (!k || !skOn()) && !/^(posts|books|prods)$/.test(U.tab || ""), lb = libEl(q), nb = lb ? (lb.props.items || []).length : 0, npo = isBlog(q) ? posts(q.id).length : 0, r = "";
r += '<div class="bd-of-trr ' + (k ? "is-page" : "is-card") + (on ? " is-on" : "") + (last ? " is-last" : "") + (hidden(q.id) ? " is-hid" : "") + '" data-drag="page" data-pg="' + q.id + '"><i class="bd-of-trd"></i><span>' + esc(nameOf(q)) + "</span>" + (k && E.sheetPin(k) === q.id ? '<i class="bd-of-trpin" title="Pinned: always on screen">' + MS("push_pin") + "</i>" : "") + (lb ? '<button class="bd-of-trc' + (U.tab === "books" && U.p === q.id ? " is-on" : "") + '" data-do="books" data-v="' + q.id + '">' + nb + (nb === 1 ? " book" : " books") + "</button>" : "") + (prodPg(q) ? '<button class="bd-of-trc' + (U.tab === "prods" && U.p === q.id ? " is-on" : "") + '" data-do="prods" data-v="' + q.id + '">' + prodN() + (prodN() === 1 ? " product" : " products") + "</button>" : "") + (npo && !stackPlaced(q.id) ? '<button class="bd-of-trc is-posts' + (U.tab === "posts" && U.blog === q.id ? " is-on" : "") + '" data-do="posts" data-v="' + q.id + '" data-drag="sheet" data-id="b:' + q.id + '" title="Drag to place the posts in the order">' + npo + (npo === 1 ? " post" : " posts") + "</button>" : "") + eyeBtn(q.id) + (E.sheetPin(sheetOf(q.id) || {}) === q.id ? "" : TRX("p:" + q.id, nameOf(q))) + (k ? "" : '<i class="bd-of-trg" aria-hidden="true">' + MS("drag_handle") + "</i>") + "</div>";
if (npo && !stackPlaced(q.id)) r += postRows(q.id, !k);
if (lb) r += bookRows(q, lb, !k);
if (prodPg(q)) r += prodRows(q, !k);
/* v182 (note 86), again in v184: the posts are a tag in the blog page's row, like a library's books; the tag is dragged to give the stack a place in the order */
return r; };
var items = {}; E.stackList().forEach(function (x) { items[x.k ? "k:" + x.k.id : "p:" + x.p.id] = x; });
stackKeys().forEach(function (key) {
/* A STACK (9 Dec): a blog's posts, a row of their own in the order, dragged like a sheet; the count opens the posts (note 86: a tag, not a list) */
if (key.charAt(0) === "b") { var bq = page(key.slice(2)), nq = posts(bq.id).length; if (!stackPlaced(bq.id)) return; h += '<div class="bd-of-trk is-card is-stk" data-stack="' + key + '"><div class="bd-of-trr is-card' + (U.tab === "posts" && U.blog === bq.id ? " is-on" : "") + '" data-drag="sheet" data-id="' + key + '"><i class="bd-of-trd"></i><span>' + esc(stackName(key)) + '</span><button class="bd-of-trc is-posts' + (U.tab === "posts" && U.blog === bq.id ? " is-on" : "") + '" data-do="posts" data-v="' + bq.id + '">' + nq + (nq === 1 ? " post" : " posts") + '</button><i class="bd-of-trg" aria-hidden="true">' + MS("drag_handle") + "</i></div>" + postRows(bq.id, true) + "</div>"; return; }
var it = items[key]; if (!it) return;
if (it.p) { h += '<div class="bd-of-trk is-card" data-stack="p:' + it.p.id + '">' + pageRow(it.p, null, true) + "</div>"; return; }
if (isCardK(it.k) && it.k.set) { var sc = setCards(it.k.set); if (sc[0] !== it.k) return; h += '<div class="bd-of-trk is-card is-set" data-stack="k:' + it.k.id + '"><div class="bd-of-trr is-card' + (U.set === it.k.set ? " is-on" : "") + '" data-drag="sheet" data-id="' + it.k.id + '"><i class="bd-of-trd"></i><span>' + esc(setName(it.k.set)) + '</span><b class="bd-of-trc">' + sc.length + "</b>" + TRW("set:" + it.k.set) + '<i class="bd-of-trg">' + MS("drag_handle") + "</i></div></div>"; return; }
if (isCardK(it.k)) { h += '<div class="bd-of-trk is-card' + (hidden(it.k.id) ? " is-hid" : "") + '" data-stack="k:' + it.k.id + '">' + pageRow(page(it.k.pages[0]), null, true) + "</div>"; return; }
var k = it.k, g = geo(k), x = g.ax === "x", sl = g.slots.slice().sort(function (a, b) { return x ? a.box.l - b.box.l : a.box.t - b.box.t; });
var ph = ""; sl.forEach(function (s2, i) { ph += pageRow(s2.q, k, i === sl.length - 1); });
h += '<div class="bd-of-trk' + (hidden(k.id) ? " is-hid" : "") + '" style="--of-n:' + Math.max(1, (ph.match(/class="bd-of-trr /g) || []).length) + '" data-sheet="' + k.id + '" data-stack="k:' + k.id + '"><div class="bd-of-trr is-sheet' + (!U.pop && U.k === k.id && skOn() ? " is-on" : "") + '" data-drag="sheet" data-id="' + k.id + '"><i class="bd-of-trd"></i><span>' + esc(k.name || "Sheet") + "</span>" + (E.sheetPin(k) ? "" : TRW(k.id)) + eyeBtn(k.id) + (E.sheetPin(k) ? "" : TRX("k:" + k.id, k.name || "Sheet")) + '<i class="bd-of-trg" aria-hidden="true">' + MS("drag_handle") + "</i></div>";
h += ph + "</div>";
});
/* LINK ONLY PAGES (30 Dec) lie on no paper: a row each under the order, opened by a tap; they do not drag */
P().order.map(page).filter(function (q) { return q && q.kind !== "pin" && !q.parent && E.unlisted(q) && !sheetOf(q.id); }).forEach(function (q) { h += '<div class="bd-of-trk is-card">' + pageRow(q, null, true).replace(' data-drag="page"', ' data-do="page" data-v="' + q.id + '"').replace(' data-drag="sheet" data-id="b:' + q.id + '" title="Drag to place the posts in the order"', "").replace(/<i class="bd-of-trg"[\s\S]*?<\/i>/, "") + "</div>"; });
/* BASE: the one colour behind everything, the last row; it never moves */
h += '<div class="bd-of-trr is-base"><i class="bd-of-trd"></i><span>Base</span>' + colOne("site.backdrop", hexOr(site().backdrop || "#ffffff"), "Base colour") + "</div>";
return h + '<div class="bd-of-under is-end" data-under="1"></div>';
}

/* A PAGE BOX TOO SMALL FOR ITS NAME (samt Cover's Menu, a thin band): THE NAME TURNS ON ITS SIDE WHEN IT FITS THAT WAY, ELSE IT SITS BESIDE THE BOX, OUTSIDE THE SHEET, AND TAPS THERE OPEN THE PAGE. THE BOX KEEPS ITS TRUE SIZE */
function fitLabels() {}


/* PAPER, DECORATION AND EDGE, AS THE MAP DRAWS THEM */
function rgba(hex, a) {
var m = /^#([0-9a-f]{6})$/i.exec(String(hex || ""));
if (!m) return "rgba(255,255,255," + a.toFixed(2) + ")";
var n = parseInt(m[1], 16);
return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a.toFixed(2) + ")";
}
function dark(hex) { var m = /^#([0-9a-f]{6})$/i.exec(String(hex || "")); if (!m) return false; var n = parseInt(m[1], 16); return (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11 < 110; }
function decoCSS(d, onDark) {
var c = onDark ? "rgba(255,255,255,.22)" : "rgba(0,0,0,.14)";
if (d === "lined" || d === "ruled") return "background-image:repeating-linear-gradient(0deg,transparent 0 10px," + c + " 10px 11px);";
if (d === "grid") return "background-image:repeating-linear-gradient(0deg,transparent 0 10px," + c + " 10px 11px),repeating-linear-gradient(90deg,transparent 0 10px," + c + " 10px 11px);";
if (d === "dots") return "background-image:radial-gradient(" + c + " 1px,transparent 1.6px);background-size:11px 11px;";
return "";
}
function edgeCSS(e) {
if (e !== "stamp") return "";
var m = "radial-gradient(3px at 3px 3px,#0000 97%,#000) -3px -3px/9px 9px round,linear-gradient(#000 0 0) center/calc(100% - 6px) calc(100% - 6px) no-repeat";
return "-webkit-mask:" + m + ";mask:" + m + ";";
}
function solidOf(see) { var a = parseFloat(see); if (isNaN(a)) a = E.SHEET_DEFAULTS.alpha; return 1 - Math.max(0, Math.min(100, a)) / 100; }
function fillCSS(c, see, deco) { var col = /^#[0-9a-f]{6}$/i.test(String(c || "")) ? c : "#ffffff"; return "background-color:" + rgba(col, 0.14 + 0.86 * solidOf(seeV(see))) + ";" + decoCSS(deco, dark(col)) + (dark(col) ? "color:#fff;" : ""); }
/* LOOK OF A SHEET AND OF A PAGE: A PAGE BORROWS ITS SHEET'S LOOK UNTIL IT HAS ITS OWN (a Card page) */
/* EDGE OF A SHEET OR A CARD: ITS CUT (stamp) OR THIN LINE (rim), CORNERS AND SHADOW, AS THE ENGINE STORES THEM */
function edgeOf(o) { var r = o.rim || {}; return { sides: r.sides == null ? "trbl" : String(r.sides), edge: r.shape === "stamp" ? "stamp" : "", line: r.shape === "line", lineColor: r.color || "", lineSize: r.size, gap: r.gap, radius: o.radius, shadow: o.shadow || "none", shadowSize: o.shadowSize, shadowA: o.shadowA }; }
function sheetLook(k) { return Object.assign(edgeOf(k), { thick: E.paperOf(k.alpha, k.blur, E.SHEET_DEFAULTS.alpha).thick, color: k.color || "#ffffff", deco: k.pattern || "", see: k.alpha, card: false }); }
function ownLook(p) { return E.pageMode(p) === "card"; }
/* A PAGE HAS ITS OWN LOOK WHEN IT IS A CARD, OR WHEN IT ONLY CHANGED ITS DECORATION (THAT LIES ON THE SHEET'S PAPER, NO CARD NEEDED) */
function hasLook(p) { return ownLook(p) || !!p.pattern; }
function pageLook(p, k) {
var b = p.box || {}, inh = k ? sheetLook(k) : Object.assign(edgeOf({}), { thick: 100, color: "#ffffff", deco: "", see: 0 }), card = ownLook(p) || !k;
/* A PAGE THAT IS NOT A CARD SHOWS ITS SHEET'S EDGE (BORROWED); A CARD SHOWS ITS OWN */
return Object.assign(card ? edgeOf(b) : edgeOf(k || {}), {
thick: card ? E.paperOf(b.cardA, b.blur, 0).thick : inh.thick,
color: card && b.card && b.card !== "none" ? b.card : inh.color,
deco: p.pattern ? (p.pattern === "none" ? "" : p.pattern) : inh.deco,
see: card ? (b.cardA === "" || b.cardA == null ? 0 : b.cardA) : inh.see,
card: card
});
}

/* THE MAP */
function gridBox() {
var v = V(), up = false, left = false;
K().forEach(function (k) { var r = geo(k).rect; if (r.l < -1) left = true; if (r.t < -1) up = true; });
return { l: left ? -v.w : 0, r: left ? v.w : 2 * v.w, t: up ? -v.h : 0, b: up ? v.h : 2 * v.h };
}
function matOf(g) {
var v = V(), r = g.rect;
if (g.ax === "x") { var l = r.l < -1 ? -v.w : 0; return { l: l, r: l + 2 * v.w, t: 0, b: v.h }; }
var t = r.t < -1 ? -v.h : 0;
return { l: 0, r: v.w, t: t, b: t + 2 * v.h };
}
/* ON A PHONE THE MAP KEEPS HALF THE ROOM ROUND WHAT IT DRAWS (Walid, 3 Dec: the screen is narrow, use all of it) */
function narrow() { return innerWidth <= 600; }
function pd(n) { return narrow() ? Math.round(n / 2) + 2 : n; }
function fitTo(box, b, pad) {
pad = pd(pad);
var cw = SZ.w || box.clientWidth, ch = SZ.h || box.clientHeight;
var s = Math.min((cw - pad * 2) / Math.max(1, b.r - b.l), (ch - pad * 2) / Math.max(1, b.b - b.t));
return { s: s, ox: pad + (cw - pad * 2 - (b.r - b.l) * s) / 2 - b.l * s, oy: pad + (ch - pad * 2 - (b.b - b.t) * s) / 2 - b.t * s };
}
function lerp(a, b, f) { return { s: a.s + (b.s - a.s) * f, ox: a.ox + (b.ox - a.ox) * f, oy: a.oy + (b.oy - a.oy) * f }; }
function view(box) {
var v = V(), gb = gridBox(), t = fitTo(box, gb, 40), fk = focusK();
var I = isoAmt(), W = winAmt();
if (I > 0 && fk) {
/* ISOLATE (Walid, 1 Dec): THE FULL SHEET ON ITS OWN TWO WINDOWS — THE COLUMN OF THE CANVAS A STACKED SHEET OCCUPIES, THE ROW OF A SIDE-BY-SIDE ONE — FILLING THE MAP; ONLY THAT STRIP'S BORDER SHOWS */
t = lerp(t, fitTo(box, matOf(geo(fk)), 40), I);
}
if (W > 0) t = lerp(t, fitTo(box, { l: 0, r: v.w, t: 0, b: v.h }, 34), W);
return t;
}
function pos(r, t, dy, rel) {
var l = t.ox + r.l * t.s, tp = t.oy + (r.t + (dy || 0)) * t.s;
if (rel) { l -= rel.l; tp -= rel.t; }
return "left:" + l.toFixed(1) + "px;top:" + tp.toFixed(1) + "px;width:" + Math.max(0, (r.r - r.l) * t.s).toFixed(1) + "px;height:" + Math.max(0, (r.b - r.t) * t.s).toFixed(1) + "px;";
}
function loosePage() { var p = page(U.p); return p && !p.parent && !sheetOf(p.id) && !isFrame(p) ? p : null; }
/* A LOOSE PAGE'S MARGINS IN WINDOW PX (a number = px, n% = of the window; a blank phone value follows the desktop) */
function looseM(p) {
var b = p.box || {}, v = V(), M = phone() ? "M" : "", o = {};
["l", "r", "t", "b"].forEach(function (sd) {
var raw = b["m" + sd + M];
if (raw == null || raw === "") raw = b["m" + sd];
var n = parseFloat(raw) || 0, dim = sd === "l" || sd === "r" ? v.w : v.h;
o[sd] = /%\s*$/.test(String(raw || "")) ? n / 100 * dim : n;
});
return o;
}
function looseBox(p) { var v = V(), m = looseM(p); return { l: m.l, r: v.w - m.r, t: m.t, b: v.h - m.b }; }
function handles(r, t, kind, corners) {
var cx = t.ox + (r.l + r.r) / 2 * t.s, cy = t.oy + (r.t + r.b) / 2 * t.s, h = "";
[["l", t.ox + r.l * t.s, cy, "is-v"], ["r", t.ox + r.r * t.s, cy, "is-v"], ["t", cx, t.oy + r.t * t.s, "is-h"], ["b", cx, t.oy + r.b * t.s, "is-h"]].forEach(function (a) {
h += '<div class="bd-of-h ' + a[3] + (kind === "page" ? " is-page" : "") + '" data-h="' + kind + ":" + a[0] + '" style="left:' + a[1].toFixed(1) + "px;top:" + a[2].toFixed(1) + 'px"></div>';
});
/* CORNERS RESIZE (paper artifact): a square on each corner pulls both of its edges at once; on the map only */
if (corners) [["tl", r.l, r.t], ["tr", r.r, r.t], ["bl", r.l, r.b], ["br", r.r, r.b]].forEach(function (c) { h += '<div class="bd-of-h is-c' + (kind === "page" ? " is-page" : "") + '" data-h="' + kind + ":" + c[0] + '" style="left:' + (t.ox + c[1] * t.s).toFixed(1) + "px;top:" + (t.oy + c[2] * t.s).toFixed(1) + 'px"></div>'; });
return h;
}
/* A PAGE SMALLER THAN THE WINDOW (FISH BIRD) IS MOVED BY ITS GRIP, TOP LEFT, ON QUARTERS OF THE WINDOW, KEEPING ITS SIZE */
function grip(r, t) { return '<div class="bd-of-grip" data-h="lmove:m" role="button" aria-label="Move the page" style="left:' + (t.ox + r.l * t.s).toFixed(1) + "px;top:" + (t.oy + r.t * t.s).toFixed(1) + 'px">' + MS("open_with") + "</div>"; }
/* THE ROUND MOVE BUTTON (paper artifact): in the middle of the chosen paper. kmove = the whole sheet or card keeps its size and moves on the window grid; pmove = a page smaller than its sheet moves inside it; kedge = on a card's faint copy, dragged towards another edge it picks the side the card hides at */
function mvBtn(r, t, what, lab) { return '<div class="bd-of-grip is-mv' + (what === "kedge" ? " is-gh" : "") + '" data-h="' + what + ':m" role="button" aria-label="' + lab + '" style="left:' + (t.ox + (r.l + r.r) / 2 * t.s).toFixed(1) + "px;top:" + (t.oy + (r.t + r.b) / 2 * t.s).toFixed(1) + 'px">' + MS("open_with") + "</div>"; }
/* WHERE PAPER HIDES: straight out through the side it leaves by, on its own line, stopping just outside the window */
function hideOff(k, R) { var v = V(), eg = isCardK(k) ? (phone() ? k.edgeM : k.edge) || "bottom" : hangOf(k); return { x: eg === "left" ? -R.r : eg === "right" ? v.w - R.l : 0, y: eg === "top" ? -R.b : eg === "bottom" ? v.h - R.t : 0, side: eg }; }
function shiftR(R, o) { return { l: R.l + o.x, r: R.r + o.x, t: R.t + o.y, b: R.b + o.y }; }
/* THE RULER (Walid, 1 Dec): FAINT DASHES ROUND THE MAP, ONE EVERY 5% OF THE WINDOW, LONGER EVERY 25%, RED ON EVERY WINDOW EDGE; MEASURED FROM WHAT THE VIEW SHOWS, SO IT ZOOMS WITH IT; NOT IN THE COVER */
function ruler(box, t) {
var el = $("bd-of-ruler");
if (!el) return;
if (U.homev || !t || !(t.s > 0)) { el.innerHTML = ""; return; }
var v = V(), cw = SZ.w || box.clientWidth, ch = SZ.h || box.clientHeight, h = "", i, x, c, sx = v.w / 12, sy = v.h / 12;
/* 9 Dec: the ruler shows the grids: a dash every twelfth of the window, longer every sixth (where edges land), red on every window edge */
var mark = function (i) { return i % 12 === 0 ? " is-edge" : i % 2 === 0 ? " is-big" : ""; };
var px = sx * t.s >= 5 ? 1 : 2, py = sy * t.s >= 5 ? 1 : 2;
for (i = Math.ceil(-t.ox / t.s / sx); (x = t.ox + i * sx * t.s) <= cw - pd(28); i++) { c = mark(i); if (x >= 12 && (i % px === 0 || c)) h += '<i class="bd-of-tk is-x' + c + '" style="left:' + x.toFixed(1) + 'px"></i>'; }
for (i = Math.ceil(-t.oy / t.s / sy); (x = t.oy + i * sy * t.s) <= ch - 12; i++) { c = mark(i); if (x >= pd(28) && (i % py === 0 || c)) h += '<i class="bd-of-tk is-y' + c + '" style="top:' + x.toFixed(1) + 'px"></i>'; }
el.innerHTML = h;
}
function stageT(box) {
var v = V(), cw = SZ.w || box.clientWidth, ch = SZ.h || box.clientHeight, s = Math.min((cw - pd(34) * 2) / v.w, (ch - pd(34) * 2) / v.h);
return { s: s, ox: (cw - v.w * s) / 2, oy: (ch - v.h * s) / 2 };
}
function gridHTML(t) {
var g = gridBox(), v = V(), x = g.l < 0 ? 0 : v.w, y = g.t < 0 ? 0 : v.h;
return '<div class="bd-of-grid" style="' + pos(g, t) + '"></div><div class="bd-of-gl is-v" style="left:' + (t.ox + x * t.s).toFixed(1) + "px;top:" + (t.oy + g.t * t.s).toFixed(1) + "px;height:" + ((g.b - g.t) * t.s).toFixed(1) + 'px"></div><div class="bd-of-gl is-h" style="top:' + (t.oy + y * t.s).toFixed(1) + "px;left:" + (t.ox + g.l * t.s).toFixed(1) + "px;width:" + ((g.r - g.l) * t.s).toFixed(1) + 'px"></div>';
}
/* SIZE: WIDTH × HEIGHT OF THE SELECTED SHEET OR PAGE, IN % OF THE WINDOW */
function sizeOf(r) { var v = V(); return Math.round((r.r - r.l) / v.w * 100) + " × " + Math.round((r.b - r.t) / v.h * 100) + "%"; }
function sizeTag(r, t, dy) { return '<div class="bd-of-size" style="left:' + (t.ox + r.r * t.s).toFixed(1) + "px;top:" + (t.oy + (r.b + (dy || 0)) * t.s).toFixed(1) + 'px">' + sizeOf(r) + "</div>"; }
function sizeNow() {
var k = selK() || (U.p ? sheetOf(U.p) : null); if (!k) return "";
var g = pinGeo(kIndex(k), phone()), out = "";
if (U.p) g.slots.forEach(function (sl) { if (sl.q.id === U.p) out = nameOf(sl.q) + " · " + sizeOf(sl.box) + stripNeed(k, sl); });
else out = (k.name || "Sheet") + " · " + sizeOf(g.rect);
return out;
}
/* WALID'S RULE: A STRIP IS NEVER SMALLER THAN ITS CONTENT. WHEN THE REAL PAGE (WINDOW) SHOWS THE STRIP'S CONTENT NEEDS MORE THAN DRAWN, THE READING SAYS SO */
function stripNeed(k, sl) {
try {
if (E.sheetPin(k, phone()) !== sl.q.id) return "";
var fr = $("bd-of-prev");
if (!fr || String(fr.bdFor || "").split("|")[1] !== U.device) return "";
var el = fr.contentDocument.querySelector('.bd-ly-k[data-k="' + k.id + '"]');
var px = el ? parseFloat(el.style.getPropertyValue("--k-pl")) || 0 : 0;
if (!px) return "";
var v = V(), x = geo(k).ax === "x";
var want = Math.round(px / (x ? v.w : v.h) * 100), drawn = Math.round((x ? sl.box.r - sl.box.l : sl.box.b - sl.box.t) / (x ? v.w : v.h) * 100);
return want > drawn ? " · its content needs " + want + "%" : "";
} catch (err) { return ""; }
}
/* WHERE THE SHEET WOULD END FOR BOTH ITS PAGES TOGETHER TO BE ONE WINDOW LONG: A SMALL RED TRIANGLE */
function guide(k, g, t) {
if (g.N < 2) return "";
var len = g.ax === "x" ? g.rect.r - g.rect.l : g.rect.b - g.rect.t;
if (Math.abs(len - 2 * g.L) < 1) return "";
var atEnd = g.star === g.N - 1;
var p = atEnd ? (g.ax === "x" ? g.rect.r : g.rect.b) - g.L : (g.ax === "x" ? g.rect.l : g.rect.t) + g.L;
var hit = Math.abs(len - g.L) < 1;
/* THE TRIANGLE RIDES IN THE GRID RULER (TOP ROW FOR SIDE BY SIDE, RIGHT COLUMN FOR STACKED), NEVER ON THE PAPER */
var bw = SZ.w;
var st = g.ax === "x" ? "left:" + (t.ox + p * t.s).toFixed(1) + "px;top:30px" : "top:" + (t.oy + p * t.s).toFixed(1) + "px;left:" + (bw - 22) + "px";
return '<div class="bd-of-guide ' + (g.ax === "x" ? "is-v" : "is-h") + (hit ? " is-hit" : "") + '" style="' + st + '"></div>';
}
function layers(box) {
if (!$("bd-of-draw")) box.innerHTML = '<div class="bd-of-iso" id="bd-of-isow"></div><div class="bd-of-win" id="bd-of-win"><iframe id="bd-of-prev" title="The page. Tap it to edit."></iframe><div class="bd-of-tags" id="bd-of-tags" aria-hidden="true"></div><div class="bd-of-whand" id="bd-of-whand"></div><div class="bd-of-ftb" id="bd-of-ftb" hidden></div></div><div class="bd-of-scr is-plain" id="bd-of-winf"></div><div class="bd-of-draw" id="bd-of-draw"></div><div class="bd-of-ruler" id="bd-of-ruler" aria-hidden="true"></div>';
}
/* THE REAL PAGES: EVERY SHEET'S OWN FLAT DRAWING FROM THE ENGINE (spreadDoc: the real pages at real px), ONE FRAME PER SHEET,
STACKED IN SHEET ORDER UNDER THE MAP'S LINES AND BARS. SHOWN IN FLAT AND ISOLATE; THEY FADE OUT AS THE MAP EXPLODES, AND THE OTHER SHEETS FADE AS ONE IS ISOLATED. */
/* THE REAL PAGES IN FLAT / ISOLATE ARE DRAWN BY THE SAME PIPELINE AS WINDOW (1 Dec, Walid: Isolate must look like Window):
ONE FRAME PER PAGE OF A SHEET, AT WINDOW SIZE, HOLDING THE REAL PUBLISHED PAGE OPENED ON THAT PAGE (exportLayered + layerDoc + exportCSS / exportJS, the site head and fonts, the runtime),
SO FONTS, THE SHEET MENU, PADDING, COLUMNS, PAPER AND THE STRIP'S REAL LENGTH ARE THE WINDOW'S. INSIDE THE FRAME EVERYTHING BUT THAT PAGE'S PAPER IS HIDDEN,
THE FRAME IS CLIPPED TO THE PAPER, AND THE PAPER'S CORNER IS LAID ON THE PAGE'S BOX ON THE MAP. */
/* WIREFRAMES (Walid, 3 Dec): IN FLAT AND ISOLATE EVERY PAGE SHOWS ITS CONTENT AS A WIREFRAME — EACH BLOCK A BOX WITH ITS KIND, EACH COLUMN OF THE PAGE GRID A FAINT BAND.
THE BOXES ARE MEASURED FROM THE REAL PAGE: one unseen frame per page, at window size, opened on that page; nothing is guessed. A page is measured again only when it, its sheet or the site changes. */
var WIRE = {}, WIRE_T = null;
/* ONE MEASURING PER PAGE AND DEVICE, SO SWITCHING DESKTOP ↔ PHONE AND BACK MEASURES NOTHING AGAIN */
function wireOf(id) { return WIRE[id + "|" + U.device]; }
function strHash(x) { var h = 0, i; for (i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return h; }
/* THE SITE'S CSS AND JS ARE MADE ONCE PER STATE OF THE SITE, NOT ONCE PER PAGE */
var PDOC = { v: "", sk: "", css: null, js: null };
function pdoc() { var v = rev() + "|" + U.device; if (PDOC.v !== v) PDOC = { v: v, sk: "", css: null, js: null }; return PDOC; }
function siteKey() { var d = pdoc(); if (!d.sk) d.sk = strHash(JSON.stringify(site())) + "|" + U.device; return d.sk; }
function siteCSS() { var d = pdoc(); if (d.css == null) d.css = E.exportCSS(); return d.css; }
function siteJS() { var d = pdoc(); if (d.js == null) d.js = E.exportJS(); return d.js; }
function pageDoc(p) {
var css = siteCSS();
var alone = E.unlisted(p), doc = alone ? E.exportPage(p) : E.exportLayered(p, p.title + " — " + site().name), body = alone ? E.aloneHTML(p, "view") : E.layerDoc(p, "view");
var only = "\nhtml::after{display:none}\n*,*::before,*::after{transition:none !important;animation:none !important}\n";
/* NO RUNTIME: THE BLOCKS LIE BY CSS ALONE, AND THE RUNTIME WOULD ONLY BAKE DRAWINGS AND MEASURE STRIPS NOBODY SEES */
return doc.replace(/<link rel="stylesheet" href="\/assets\/bd.css">/, "<style>\n" + css.replace(/<\/style/gi, "<\\/style") + only + "</style>").replace(/<script[\s\S]*?<\/script>/g, "").replace(/<body([^>]*)>[\s\S]*<\/body>/, function (m, a) { return "<body" + a + ">\n" + body.replace(/<script[\s\S]*?<\/script>/g, "") + "\n</body>"; });
}
function wireBase(fd, q) {
if (E.unlisted(q)) return fd.querySelector(".bd-pg-" + q.id);
var k = sheetOf(q.id);
if (k) return fd.querySelector('.bd-ly-k[data-k="' + k.id + '"] .bd-ly-pane[data-page="' + q.id + '"] > .bd-ly-paper');
var art = fd.querySelector('.bd-ly-art[data-id="' + q.id + '"]');
return art && (art.querySelector(".bd-pg-" + q.id) || art);
}
function wireMeasure(fd, q) {
var base = wireBase(fd, q);
if (!base) return null;
var b = base.getBoundingClientRect(), rel = function (n) { var r = n.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; };
var out = { cols: [], els: [], mt: 0 };
base.querySelectorAll(".bd-col[data-col]").forEach(function (n) { var r = rel(n); r.c = +n.getAttribute("data-col"); out.cols.push(r); });
q.els.forEach(function (e) { var n = base.querySelector(".bd-e-" + e.id); if (!n) return; var r = rel(n); if (r.w < 1 || r.h < 1) return; r.id = e.id; r.type = e.type; var fl = n.parentNode && n.parentNode.classList && n.parentNode.classList.contains("bd-flow") ? n.parentNode : null; if (fl) { r.flow = rel(fl); r.gap = parseFloat(fd.defaultView.getComputedStyle(fl).getPropertyValue("--bd-gap")) || 0; } out.els.push(r); });
return out;
}
function realPages(box, t, fk) {
var w = $("bd-of-isow");
if (!w) return;
if (exAmt() > 0 || winAmt() > 0) return;
var sk = siteKey(), want = {}, busy = w.querySelectorAll("iframe.is-load").length;
var list = [];
K().forEach(function (k) { (k.pages || []).forEach(function (id) { var q = page(id); if (q) list.push([q, k]); }); });
under().forEach(function (q) { list.push([q, null]); });
list.forEach(function (x) {
var q = x[0], k = x[1], key = sk + "|" + strHash(JSON.stringify(q) + JSON.stringify(k || {}));
want[q.id] = 1;
var fr = w.querySelector('iframe[data-p="' + q.id + '"]');
var dev = U.device;
if ((wireOf(q.id) && wireOf(q.id).key === key) || (fr && fr.bdFor === key)) return;
if (busy >= 1) return;
busy++;
if (!fr) { fr = document.createElement("iframe"); fr.setAttribute("data-p", q.id); fr.tabIndex = -1; fr.setAttribute("aria-hidden", "true"); w.appendChild(fr); }
var v = V();
fr.style.width = v.w + "px";
fr.style.height = v.h + "px";
fr.bdFor = key;
fr.classList.add("is-load");
var tries = 0, seen = 0;
clearInterval(fr.bdT);
/* THE PAGE'S OWN TOP MARGIN AS THIS DRAWING HAS IT: the blocks are measured from the top of the paper, margin included, and pageNeed() takes it off again */
fr.bdMt = 0;
try { if (k) geo(k).slots.forEach(function (sl) { if (sl.q.id === q.id) fr.bdMt = sl.pm.t || 0; }); } catch (err) {}
/* A PIN PUSHES THE CONTENT, NOT THE PAPER (v164): what a pinned page above takes off the top is not the page's own need either */
try { fr.srcdoc = pageDoc(q); } catch (err) { fr.classList.remove("is-load"); return; }
fr.bdT = setInterval(function () {
var fd = null;
try { fd = fr.contentDocument; } catch (err) {}
if (++tries > 300 || !fr.isConnected) { fr.classList.remove("is-load"); return clearInterval(fr.bdT); }
if (!fd || fd.URL !== "about:srcdoc" || fd.readyState === "loading" || !pageRoot(fd)) return;
if (++seen < 6) return;
var m = wireMeasure(fd, q);
if (!m) return;
clearInterval(fr.bdT);
fr.classList.remove("is-load");
m.key = key;
m.mt = fr.bdMt || 0;
WIRE[q.id + "|" + dev] = m;
clearTimeout(WIRE_T);
WIRE_T = setTimeout(function () { if (!DRAG && !ANIMATING && !VDRAG && mode() !== "window") drawMap(); }, 60);
}, 50);
});
Array.prototype.slice.call(w.querySelectorAll("iframe")).forEach(function (f) { if (!want[f.getAttribute("data-p")]) f.remove(); });
}
/* THE WIREFRAME OF ONE PAGE, IN ITS BOX ON THE MAP (px of the page × the map's scale) */
var WIRE_NAME = { text: "Text", quote: "Quote", image: "Image", gallery: "Images", video: "Video", list: "List", toggle: "Fold", rule: "Line", posts: "Post cards", postinfo: "Post details", pager: "Arrows", library: "Library", link: "Link", indexlink: "Page link", sheetmenu: "Page links", html: "Code", menubtn: "Menu", prod: "Product", cartbtn: "Cart button", cart: "Cart", closebtn: "Close button", spacer: "Space" };
function wireHTML(q, t) {
var m = wireOf(q.id);
if (!m) return "";
var h = "", f = function (n) { return (n * t.s).toFixed(1); };
if (m.cols.length > 1) m.cols.forEach(function (c) { h += '<div class="bd-of-wc" data-wp="' + q.id + '" data-wcol="' + c.c + '" style="left:' + f(c.x) + "px;top:" + f(c.y) + "px;width:" + f(c.w) + "px;height:" + f(Math.max(c.h, V().h - c.y)) + 'px"></div>'; });
m.els.forEach(function (r) {
var on = U.p === q.id && U.el === r.id;
h += '<div class="bd-of-wb is-' + r.type + (on ? " is-on" : "") + '" data-do="wel" data-v="' + q.id + "|" + r.id + '" data-wel="' + r.id + '" data-wp="' + q.id + '" role="button" aria-label="' + esc(WIRE_NAME[r.type] || r.type) + '" style="left:' + f(r.x) + "px;top:" + f(r.y) + "px;width:" + f(r.w) + "px;height:" + f(r.h) + 'px"><i>' + esc(WIRE_NAME[r.type] || r.type) + "</i></div>";
});
return '<div class="bd-of-wire">' + h + "</div>";
}
/* A BLOCK DRAGGED ON THE MAP: dropped on a block = before or after it (top or bottom half), in its column; on a column band = at the end of that column; on a page = at its end */
function wireTarget(ev, id) {
var el = document.elementFromPoint(ev.clientX, ev.clientY);
if (!el) return null;
var wb = el.closest(".bd-of-wb");
if (wb && wb.getAttribute("data-wel") !== id) { var r = wb.getBoundingClientRect(); return { n: wb, p: wb.getAttribute("data-wp"), ref: wb.getAttribute("data-wel"), after: ev.clientY > r.top + r.height / 2 }; }
var wc = el.closest(".bd-of-wc");
if (wc) return { n: wc, p: wc.getAttribute("data-wp"), col: +wc.getAttribute("data-wcol") };
var pg = el.closest('.bd-of-mp[data-v], .bd-of-post.is-page[data-v], .bd-of-mub[data-v]');
if (pg) return { n: pg, p: pg.getAttribute("data-v") };
return null;
}
function moveBlock(id, from, tg) {
var src = page(from), dst = page(tg.p);
if (!src || !dst) return false;
var e = src.els.filter(function (x) { return x.id === id; })[0];
if (!e) return false;
var ref = tg.ref ? dst.els.filter(function (x) { return x.id === tg.ref; })[0] : null;
if (ref === e) return false;
E.snap();
var li = src.els.indexOf(e), fol = src.els[li + 1];
if (tg.x != null && fol && fol.own && fol.own.beside && !(e.own && e.own.beside)) delete fol.own.beside;
src.els.splice(li, 1);
var n = E.nCols(dst), col = ref ? E.colOf(ref, dst) : tg.col || 1;
var at;
if (ref) at = dst.els.indexOf(ref) + (tg.after ? 1 : 0);
else { at = dst.els.length; while (at > 0 && dst.els[at - 1].type === "pager") at--; if (n > 1) { var last = -1; dst.els.forEach(function (x, i) { if (x.type !== "pager" && E.colOf(x, dst) === col) last = i; }); if (last > -1) at = last + 1; } }
if (n > 1) e.col = Math.min(col, n); else delete e.col;
/* THE BLOCK THAT SHARED ITS ROW WITH THE ONE LEAVING LEADS THAT ROW NOW */
if (tg.x != null) {
var ph = phone();
e.own = e.own || {};
if (tg.row === "l") { at = dst.els.indexOf(ref); var was = !!(ref.own && ref.own.beside); ref.own = ref.own || {}; ref.own.beside = true; if (was) e.own.beside = true; else delete e.own.beside; }
else if (tg.row === "r") { at = dst.els.indexOf(ref) + 1; e.own.beside = true; }
else delete e.own.beside;
var tsp = toSite(tg.x, tg.w, tg.n || gridCols(ref || e));
e.own[ph ? "xm" : "x"] = tsp.x;
e.own[ph ? "wm" : "w"] = tsp.w;
}
dst.els.splice(at, 0, e);
E.changed();
return true;
}


/* THE MAP IS DRAWN ONCE FOR A STRETCH OF THE RULER (BASE: Explode ↔ Flat · Flat ↔ Isolate · Isolate ↔ Window) AND ONLY MOVED WHILE A VIEW GLIDES OR IS SCRUBBED: transform and opacity, never a rebuild (DESIGN.md §6, §7). A full drawing happens when a stretch is entered, when the glide ends, and whenever something changes */
var BASE = null, SZ = { w: 0, h: 0 };
function span(r) { return r >= 300 ? "win" : r > 200 ? "iw" : r >= 100 ? "fi" : "ex"; }
/* THE END OF A STRETCH BELONGS TO THE STRETCH THE GLIDE IS IN (Flat reached from Explode is still drawn as Explode until the glide settles) */
function spanNow() { var s = span(U.r); return BASE && (ANIMATING || VDRAG) && U.r === 100 && BASE.span === "ex" ? "ex" : s; }
function mapCls(box) {
var win = mode() === "window";
box.classList.toggle("is-win", win);
box.classList.toggle("is-eye", !!U.eye && win);
box.classList.toggle("is-home", !!U.homev && win);
box.classList.toggle("is-iso", exAmt() < 0.25 && !win);
}
/* EXPLODE (Walid's mockup, 1 Dec): THE LAYERS LIE STRAIGHT ABOVE EACH OTHER, ORTHOGRAPHIC (rotateX 58 · rotateZ −45). THE REAL STACK (every sheet and the screen, as drawn) IS FITTED INSIDE THE MAP: STEPS OF 22% OF ITS HEIGHT WHILE THE DRAWING STAYS BIG, TIGHTER (never under 12%) WITH MORE PAPER; CENTRED */
var S58 = Math.sin(58 * Math.PI / 180), C58 = Math.cos(58 * Math.PI / 180);
function ext3(pts, a, st) { var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; pts.forEach(function (q) { var x = a * q[0], y = a * q[1] - q[2] * st; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return { x0: x0, x1: x1, y0: y0, y1: y1 }; }
function fit3(t, v, PI, pN) {
var cw = SZ.w, ch = SZ.h, pts = [];
var add = function (r, hL) { [[r.l, r.t], [r.r, r.t], [r.r, r.b], [r.l, r.b]].forEach(function (c) { var X = t.ox + c[0] * t.s - cw / 2, Y = t.oy + c[1] * t.s - ch / 2; pts.push([0.7071 * (X + Y), 0.7071 * C58 * (Y - X), hL]); }); };
add({ l: 0, r: v.w, t: 0, b: v.h }, 0);
add({ l: 0, r: v.w, t: 0, b: v.h }, pN);
PI.forEach(function (it, j) { var hL = pN - 1 - j; if (it.k != null) add(E.sheetGeo(it.k, phone()).rect, hL); else add({ l: 0, r: v.w + 28, t: -28, b: v.h }, hL); });
/* MORE PAPER, TIGHTER STEPS: never under 12% of the map while that still fits, otherwise what fits (the stack takes at most 60% of the height) */
var mnS = Math.min(ch * 0.12, ch * 0.6 / Math.max(1, pN));
var e1 = ext3(pts, 1, 0), scW = (cw - 140) / Math.max(1, e1.x1 - e1.x0), stp = ch * 0.22, scH;
for (;;) {
var lo = 0.02, hi = scW;
for (var it = 0; it < 30; it++) { var mid = (lo + hi) / 2, em = ext3(pts, mid, stp); if (em.y1 - em.y0 <= ch * 0.84) lo = mid; else hi = mid; }
scH = lo;
if (scH >= scW * 0.75 || stp <= mnS) break;
stp = Math.max(mnS, stp - ch * 0.01);
}
var sc = Math.min(scW, scH);
return { pts: pts, sc: sc, stp: stp, zStep: stp / (S58 * sc) };
}
/* EXPLODE → FLAT GOES IN TWO STEPS: FIRST THE LAYERS LAND ON EACH OTHER (sp), THEN THE STACK TURNS FLAT (ro) */
function turn3(x, ro, sp) { var ef = ext3(x.pts, x.sc, x.stp * sp); return "translate(" + (-(ef.x0 + ef.x1) / 2 * ro).toFixed(1) + "px," + (-(ef.y0 + ef.y1) / 2 * ro).toFixed(1) + "px) scale(" + (1 + (x.sc - 1) * ro).toFixed(4) + ") rotateX(" + (58 * ro).toFixed(2) + "deg) rotateZ(" + (-45 * ro).toFixed(2) + "deg)"; }
function wireFade(Ex) { return Math.max(0, 1 - Ex * 5); }
/* MOVE WHAT IS DRAWN TO WHERE THE RULER IS NOW; false = THIS NEEDS A NEW DRAWING */
function glide() {
var b = BASE, box = $("bd-of-map"), d = $("bd-of-draw");
if (!b || !box || !d || DRAG || U.homev || b.span === "win" || b.span !== spanNow() || (b.span === "fi" && !b.all)) return false;
mapCls(box);
if (b.span === "ex") {
var Ex = exAmt(), ro = Math.min(1, Ex * 2), sp = Math.max(0, Ex * 2 - 1), nm = Math.max(0, 1 - Ex / 0.4).toFixed(2), wf = wireFade(Ex);
if (b.st) b.st.style.transform = turn3(b.x3, ro, sp);
b.lay.forEach(function (n) { n.style.transform = "translateZ(" + (n.bdZ * sp).toFixed(1) + "px)"; });
b.nm.forEach(function (n) { n.style.opacity = nm; });
b.wr.forEach(function (n) { n.style.opacity = wf.toFixed(2); n.style.visibility = wf > 0 ? "" : "hidden"; });
d.querySelectorAll(".bd-of-guides, .bd-of-leadv").forEach(function (n) { n.remove(); });
guides(box, sp);
if (Ex > 0.5 && focusK()) leaderD(box, focusK());
return true;
}
var t = view(box), t0 = b.t, k = t.s / t0.s, I = isoAmt(), W = winAmt();
d.style.transform = "translate(" + (t.ox - t0.ox * k).toFixed(2) + "px," + (t.oy - t0.oy * k).toFixed(2) + "px) scale(" + k.toFixed(5) + ")";
d.style.setProperty("--of-i", I.toFixed(3));
d.style.setProperty("--of-z", k.toFixed(4));
T = t;
if (b.fr) { b.fr.classList.toggle("is-plain", I > 0); b.fr.style.boxShadow = W > 0 ? "0 0 0 9999px rgba(255,255,255," + (W * 0.92).toFixed(2) + ")" : ""; }
ruler(box, t);
winFade(box, t);
return true;
}
function drawMap(sp0) {
var box = $("bd-of-map");
if (!box) return;
/* THE MAP REDRAWS WHEN ITS OWN SIZE CHANGES (fonts arriving, the view bar wrapping), SO LINES MEASURED ON IT NEVER GO STALE; ITS SIZE IS READ HERE AND NOWHERE ELSE (nothing is measured while something moves) */
if (!box.bdRO && window.ResizeObserver) { box.bdRO = new ResizeObserver(function () { var w = box.clientWidth, h = box.clientHeight; if (!w || !h || (w === SZ.w && h === SZ.h)) return; SZ = { w: w, h: h }; if (!DRAG && !ANIMATING) drawMap(); }); box.bdRO.observe(box); }
if (!SZ.w || !SZ.h) SZ = { w: box.clientWidth, h: box.clientHeight };
layers(box);
mapCls(box);
box.classList.remove("is-live");
var d = $("bd-of-draw");
d.style.transform = "";
if (mode() === "window") { BASE = { span: "win" }; ruler(box, stageT(box)); return stage(); }
var S3 = (sp0 || span(U.r)) === "ex";
var t = DRAG && DRAG.t ? DRAG.t : view(box);
T = t;
ruler(box, t);
winFade(box, t);
var v = V(), Ex = exAmt(), I = isoAmt(), W = winAmt(), fk = focusK(), sel = U.k, h = "", top = "", low = "";
var names = Math.max(0, 1 - Ex / 0.4).toFixed(2), ro = Math.min(1, Ex * 2), sp = Math.max(0, Ex * 2 - 1), wf = wireFade(Ex);
/* ONE SHEET AT A TIME IN FLAT (v180, Walid's phone recording, 9 Dec: "hell to understand what I'm clicking on, and I don't need to leave a sheet I'm on from within the flat view"): while a sheet, a card or one of their pages is chosen, every other paper is drawn faint, with no wireframe and no names, and takes no taps. The tree, or a tap on the empty ground, lets go of it */
var foc = !S3 && W === 0 && I < 1 && sel && sheet(sel) && !hidden(sel) && !U.tab ? sel : "";
/* THE STACK OF PAPER (paperItems): the screen is its own layer, the glass on top, one step above the top sheet; underneath is the ground */
var PI = paperItems(), pN = PI.length + (PI.length && PI[PI.length - 1].k != null ? 1 : 0);
var x3 = S3 ? fit3(t, v, PI, pN) : null, zStep = x3 ? x3.zStep : 0, ZS = {}, ZQ = {};
PI.forEach(function (it, j) { var z = zStep * (pN - 1 - j); if (it.k != null) ZS[it.k] = z; else ZQ[(it.st ? "s" : "p") + (it.st ? it.st.q.id : it.pg.id)] = z; });
var ZL = function (z) { return S3 ? '<div class="bd-of-layer" data-z="' + z.toFixed(2) + '" style="transform:translateZ(' + (z * sp).toFixed(1) + 'px)">' : ""; }, ZE = S3 ? "</div>" : "";
var GC = function (r, tag) { return [[r.l, r.t], [r.r, r.t], [r.r, r.b], [r.l, r.b]].map(function (c, n) { return '<i class="bd-of-gc" data-g="' + tag + n + '" style="left:' + (t.ox + c[0] * t.s).toFixed(1) + "px;top:" + (t.oy + c[1] * t.s).toFixed(1) + 'px"></i>'; }).join(""); };
var scr = { l: 0, r: v.w, t: 0, b: v.h };
/* WHAT IS NOT THE ISOLATED SHEET FADES AS THE MAP ISOLATES (is-away follows --of-i) */
var away = S3 ? "" : " is-away";
var wire = function (q) { var w = wireHTML(q, t); return S3 && w ? w.replace('class="bd-of-wire"', 'class="bd-of-wire" style="opacity:' + wf.toFixed(2) + (wf > 0 ? "" : ";visibility:hidden") + '"') : w; };
h += ZL(0) + '<div class="bd-of-mu' + away + '" data-do="desel" style="' + pos(scr, t) + '"><span data-nm style="opacity:' + names + '">underneath</span></div>';
/* ON THE WAY TO WINDOW EVERY PAGE UNDERNEATH LIES ON THE GROUND AT ITS TRUE SIZE AND PLACE */
if (W > 0) under().forEach(function (q) { if (q.parent || hidden(q.id)) return; h += '<div class="bd-of-mub' + (U.p === q.id && !skOn() ? " is-sel" : "") + away + '" data-do="page" data-v="' + q.id + '" role="button" aria-label="' + esc(nameOf(q)) + '" style="' + pos(looseBox(q), t) + '">' + wire(q) + '<span data-nm style="opacity:' + names + '">' + esc(nameOf(q)) + "</span></div>"; });
else {
/* PAGES UNDERNEATH AND POSTS STACKS ARE PAPER TOO, EACH AT ITS OWN PLACE IN THE STACK: a blog's posts right under its sheet (one stack of three per blog, pale, tight), the pages underneath below at their true size and place; the lowest lies on the ground */
var items = PI.filter(function (it) { return it.k == null && !(it.pg && hidden(it.pg.id)); });
items.forEach(function (it, j) {
var sh = "", z = ZQ[(it.st ? "s" : "p") + (it.st ? it.st.q.id : it.pg.id)];
if (it.pg) {
var q = it.pg, on = U.p === q.id && !skOn() && U.tab !== "posts";
sh += '<div class="bd-of-post is-top is-page' + (on ? " is-sel" : "") + away + '" data-do="page" data-v="' + q.id + '" role="button" aria-label="' + esc(nameOf(q)) + '" style="' + pos(looseBox(q), t) + '">' + wire(q) + "<span>" + esc(nameOf(q)) + "</span></div>";
if (isBlog(q) && posts(q.id).length) sh += '<i class="bd-of-gc" data-g="lc" data-b="' + q.id + '" style="left:' + t.ox.toFixed(1) + "px;top:" + t.oy.toFixed(1) + 'px"></i>';
} else {
var st = it.st, n0 = posts(st.q.id).length;
[2, 1, 0].forEach(function (n) { var dd = n * 14; sh += '<div class="bd-of-post' + (n ? "" : " is-top") + (U.tab === "posts" && U.blog === st.q.id ? " is-sel" : "") + away + '" data-do="posts" data-v="' + st.q.id + '" role="button" aria-label="' + esc(nameOf(st.q)) + ' posts" style="' + pos({ l: dd, r: v.w + dd, t: -dd, b: v.h - dd }, t) + '">' + (n ? "" : "<span>" + esc(nameOf(st.q)) + " · " + n0 + (n0 === 1 ? " post" : " posts") + "</span>") + "</div>"; });
sh += '<i class="bd-of-gc" data-g="pq" data-b="' + st.q.id + '" style="left:' + t.ox.toFixed(1) + "px;top:" + t.oy.toFixed(1) + 'px"></i>';
}
if (foc) sh = sh.replace(/class="bd-of-post/g, 'class="bd-of-post is-dim').replace(/ data-do="(posts|page)" data-v="[^"]*"/g, "");
if (S3 && j === items.length - 1) sh += GC(scr, "b");
/* LOWER PAPER IS DRAWN FIRST, SO WHAT LIES HIGHER COVERS IT (the posts of a blog lie over the pages underneath) */
if (!z && S3) h += sh; else low = (S3 ? ZL(z) + sh + ZE : sh) + low;
});
if (S3 && !items.length) h += GC(scr, "b");
}
h += ZE + low;
var list = K().map(function (k, i) { return i; }).reverse();
if (sel && !S3) list.sort(function (a, b) { return (K()[a].id === sel) - (K()[b].id === sel); });
list.forEach(function (i) {
var k = K()[i], g = pinGeo(i, phone()), on = fk && k.id === fk.id;
if (I >= 1 && !on) return;
if (hidden(k.id)) return;
var org = { l: t.ox + g.rect.l * t.s, t: t.oy + g.rect.t * t.s };
var lk = sheetLook(k);
h += ZL(ZS[i] || 0);
var dim = foc && k.id !== foc;
/* IN | OUT ON THE MAP (paper artifact): what starts Out waits outside the window, on the side it leaves by. The chosen card that starts Out is drawn dashed where it opens ("opens here"), its solid copy outside; a chosen sheet is drawn in the window so it can be sized */
var flatNow = !S3 && W === 0 && I < 1 && !U.tab, ost = flatNow ? openPlan(k, i) : "rest", isOut = flatNow && (ost === "out" || (ost === "rest" && k.rest === "hidden")), mine = k.id === sel || (isCardK(k) && k.set && sel && sheet(sel) && sheet(sel).set === k.set), ho = isOut ? hideOff(k, g.rect) : null, away0 = isOut && (!mine || ost === "out"), gho = isOut && mine && isCardK(k) && ost === "rest";
/* THE OPEN SHEET SHOWS THE OPENED PAGE: it slides along its pages until that page lies where its screen page lay */
if (ost === "open" && g.slots.length > 1) { var osl = g.slots.filter(function (x) { return x.q.id === U.open; })[0], ssl = g.slots.filter(function (x) { return x.q.id === g.pages[g.star].id; })[0]; if (osl && ssl && osl !== ssl) { ho = { x: ssl.slot.l - osl.slot.l, y: ssl.slot.t - osl.slot.t }; away0 = true; } }
var pinId = ost === "aside" ? E.sheetPin(k) : "";
h += '<div data-kid="' + k.id + '" class="bd-of-ms' + (dim ? " is-dim" : "") + (ost === "aside" ? " is-aside" : "") + (away0 ? " is-outp" : "") + (gho ? " is-opens" : "") + (k.id === sel && skOn() ? " is-sel" : !skOn() && (k.pages || []).indexOf(U.p) > -1 && !U.tab ? " is-in" : "") + (on ? "" : away) + '"' + (dim ? "" : ' data-do="sheet" data-v="' + k.id + '"') + ' style="' + pos(away0 ? shiftR(g.rect, ho) : g.rect, t) + edgeCSS(lk.edge) + '">';
if (gho) h += '<b class="bd-of-ghl">opens here</b>';
g.slots.forEach(function (sl) {
var sb = sl.slot, pb = sl.box, sf = fillCSS(lk.color, lk.see, lk.deco) + "--of-pc:" + hexOr(lk.color) + ";";
[{ l: sb.l, r: sb.r, t: sb.t, b: pb.t }, { l: sb.l, r: sb.r, t: pb.b, b: sb.b }, { l: sb.l, r: pb.l, t: pb.t, b: pb.b }, { l: pb.r, r: sb.r, t: pb.t, b: pb.b }].forEach(function (r) {
if (r.r - r.l > 0.5 && r.b - r.t > 0.5) h += '<div class="bd-of-mg" style="' + pos(r, t, 0, org) + sf + '"></div>';
});
var q = sl.q, pl = pageLook(q, k);
var look = edgeCSS(pl.edge) + fillCSS(pl.color, pl.see, pl.deco) + "--of-pc:" + hexOr(pl.color) + ";" + (ownLook(q) ? "" : "box-shadow:inset 0 0 0 999px " + (dark(pl.color) ? "rgba(255,255,255,.08)" : "rgba(60,60,67,.07)") + ";");
h += '<div class="bd-of-mp' + (pinId === q.id ? " is-pinp" : "") + (U.p === q.id ? " is-sel" : "") + '"' + (dim ? "" : ' data-do="page" data-v="' + q.id + '"') + ' data-k="' + k.id + '" style="' + pos(pb, t, 0, org) + look + '">' + (dim ? "" : wire(q)) + "<em>" + esc(nameOf(q)) + "</em></div>";
});
if (g.N > 1) {
var j = (1 - g.star) * g.L;
if (g.ax === "x" ? j > g.rect.l && j < g.rect.r : j > g.rect.t && j < g.rect.b) h += '<div class="bd-of-join" style="' + (g.ax === "x" ? "left:" + (t.ox + j * t.s - org.l - 0.5).toFixed(1) + "px;top:0;width:1px;height:100%" : "top:" + (t.oy + j * t.s - org.t - 0.5).toFixed(1) + "px;left:0;height:1px;width:100%") + '"></div>';
}
h += '<div class="bd-of-mn" data-nm style="opacity:' + names + '">' + esc(k.name || "") + "</div></div>";
if (S3) {
/* EVERY LAYER CARRIES A FAINT SCREEN; THE TOP ONE MARKS ITS CORNERS FOR THE GUIDES; A BLOG PAGE MARKS ITS TOP-LEFT CORNER FOR THE LINE TO ITS POSTS */
h += '<div class="bd-of-sg" style="' + pos(scr, t) + '"></div>';
g.slots.forEach(function (sl) { if (isBlog(sl.q) && posts(sl.q.id).length) h += '<i class="bd-of-gc" data-g="lc" data-b="' + sl.q.id + '" style="left:' + (t.ox + sl.box.l * t.s).toFixed(1) + "px;top:" + (t.oy + sl.box.t * t.s).toFixed(1) + 'px"></i>'; });
}
h += ZE;
if (!S3 && W === 0 && k.id === sel && !(away0 && ho)) {
/* ONE THING AT A TIME (Walid, 4 Dec): while a block is chosen only its own bars show; the page keeps its size tag */
if (!skOn() && (k.pages || []).indexOf(U.p) > -1) g.slots.forEach(function (sl) { if (sl.q.id === U.p) { var small = (sl.slot.r - sl.slot.l) - (sl.box.r - sl.box.l) > 0.5 || (sl.slot.b - sl.slot.t) - (sl.box.b - sl.box.t) > 0.5; top += (U.el ? "" : handles(sl.box, t, "page", true) + (I < 1 ? mvBtn(sl.box, t, small ? "pmove" : "kmove", small ? "Move the page inside its sheet" : "Move the sheet") : "")) + sizeTag(sl.box, t, 0); } });
else if (skOn()) { top += handles(g.rect, t, "sheet", true) + (I < 1 ? mvBtn(g.slots.length === 1 ? g.rect : (g.slots.filter(function (sl) { return sl.q.id === g.pages[g.star].id; })[0] || g.slots[0]).box, t, "kmove", isCardK(k) ? "Move the card" : "Move the sheet") : "") + sizeTag(g.rect, t, 0); top += guide(k, g, t); }
}
/* THE OTHER STATE OF A CARD (Walid, 5 Dec; applied 9 Dec): once a card is chosen, a faint copy shows where it hides: just outside the window, on the same line it comes in by. A card of a set: every card of that set */
if (flatNow && isCardK(k) && mine) {
var hf = hideOff(k, g.rect), GR = shiftR(g.rect, hf), me = k.id === sel;
top = '<div class="bd-of-phm' + (isOut ? " is-solid" : "") + '" aria-hidden="true" style="' + pos(GR, t) + (isOut ? fillCSS(lk.color, lk.see, lk.deco) : "") + '"><span>' + (isOut ? esc(nameOf(page(k.pages[0]))) : "hides here") + "</span></div>" + top;
/* DRAG THE SHADOW TO ANOTHER EDGE: the round button on the faint copy */
if (me && !U.el) top += mvBtn(GR, t, "kedge", "Drag to the edge it hides at");
}
});
/* THE CHOSEN BLOCK'S BARS ON ITS WIREFRAME (only where its page lies on the map) */
var mpn = $("bd-of-map"); if (mpn) mpn.classList.toggle("has-blk", !!U.el && !skOn());
if (!S3 && W === 0 && U.el && !skOn()) {
var ba = elAny(U.el), bm = ba && wireOf(ba.p.id), br = bm && bm.els.filter(function (x) { return x.id === U.el; })[0], bo = null;
if (br) {
var bk = sheetOf(ba.p.id);
if (bk) { var bg = E.sheetGeo(kIndex(bk), phone()); bg.slots.forEach(function (sl) { if (sl.q.id === ba.p.id) bo = { x: sl.box.l, y: sl.box.t }; }); }
else if (!ba.p.parent) { var lb0 = looseBox(ba.p); bo = { x: lb0.l, y: lb0.t }; }
if (bo && (!(I >= 1) || !bk || (fk && bk.id === fk.id))) top += blockBars(ba.e, { l: bo.x + br.x, r: bo.x + br.x + br.w, t: bo.y + br.y, b: bo.y + br.y + br.h }, br.flow, t);
}
}
/* A LOOSE PAGE (Walid, 2 Dec): its box on the screen, the four bars drag its margins, like a page on a sheet */
var lp = !S3 && W === 0 && !U.tab ? loosePage() : null;
if (lp) { var lb = looseBox(lp); top += '<div class="bd-of-lbox" style="' + pos(lb, t) + '"></div>' + handles(lb, t, "loose") + grip(lb, t) + sizeTag(lb, t, 0); }
var frame = '<div class="bd-of-scr' + (I > 0 ? " is-plain" : "") + '" id="bd-of-scr" style="' + pos(scr, t) + (W > 0 ? "box-shadow:0 0 0 9999px rgba(255,255,255," + (W * 0.92).toFixed(2) + ");" : "") + '"><i></i><i></i><i></i><i></i>' + (W === 0 ? '<b class="bd-of-scrl' + (S3 ? "" : " is-to") + '">Screen</b>' : "") + "</div>";
h += ZL(zStep * pN) + frame + (S3 ? GC(scr, "t") : "") + ZE;
if (S3) h = '<div class="bd-of-stage3" id="bd-of-st3" style="transform:' + turn3(x3, ro, sp) + '">' + h + "</div>";
else h = (fk ? '<div class="bd-of-grid is-to" style="' + pos(matOf(geo(fk)), t) + '"></div><div class="is-away">' + gridHTML(t) + "</div>" : gridHTML(t)) + h;
d.style.setProperty("--of-i", I.toFixed(3));
d.style.setProperty("--of-z", "1");
var oldAt = {}, flip = U.openAnim && !S3 && !still(); U.openAnim = false;
if (flip) d.querySelectorAll(".bd-of-ms[data-kid]").forEach(function (n) { oldAt[n.getAttribute("data-kid")] = [parseFloat(n.style.left), parseFloat(n.style.top)]; });
/* THE ARTIFACT'S COVER: while a page is open on the map, one tap makes what shows the way the site opens */
if (!S3 && W === 0 && I < 1 && openK()) top += '<button class="bd-of-covb" data-do="cover-map">' + MS("web_asset") + "Make this the cover</button>";
d.innerHTML = (foc ? '<div class="bd-of-out" data-do="desel"></div>' : "") + h + top;
if (flip) d.querySelectorAll(".bd-of-ms[data-kid]").forEach(function (n) { var o = oldAt[n.getAttribute("data-kid")]; if (!o) return; var fx = o[0] - parseFloat(n.style.left), fy = o[1] - parseFloat(n.style.top); if (!(Math.abs(fx) + Math.abs(fy) >= 1)) return; n.style.transition = "none"; n.style.transform = "translate(" + fx.toFixed(1) + "px," + fy.toFixed(1) + "px)"; requestAnimationFrame(function () { requestAnimationFrame(function () { n.style.transition = "transform 0.45s ease"; n.style.transform = ""; }); }); });
BASE = { span: S3 ? "ex" : W > 0 ? "iw" : "fi", t: t, all: I < 1, x3: x3, st: $("bd-of-st3"), fr: $("bd-of-scr"), lay: [], nm: [], wr: [] };
if (S3) {
d.querySelectorAll(".bd-of-layer").forEach(function (n) { n.bdZ = +n.getAttribute("data-z") || 0; BASE.lay.push(n); });
BASE.nm = Array.prototype.slice.call(d.querySelectorAll("[data-nm]"));
BASE.wr = Array.prototype.slice.call(d.querySelectorAll(".bd-of-wire"));
guides(box, sp);
if (Ex > 0.5 && fk) leaderD(box, fk);
} else if (I < 0.5) unclash(d);
/* THE PAGES ARE MEASURED A MOMENT AFTER THE MAP IS DRAWN, NEVER IN THE SAME FRAME */
if (!ANIMATING) { clearTimeout(RP_T); RP_T = setTimeout(function () { if (!ANIMATING && !DRAG) realPages(box, T || t, fk); }, 150); }
}
var RP_T = null;
/* DRAWING: THE SCREEN'S FOUR CORNERS JOINED STRAIGHT DOWN THROUGH EVERY LAYER (red, dotted), AND A LOOSE LINE FROM EACH BLOG PAGE'S TOP-LEFT CORNER TO THE TOP-LEFT CORNER OF ITS POSTS, BOWING GENTLY TO THE LEFT */
/* THE STACK OF PAPER FROM THE TOP (Walid, 1 Dec): every sheet, and right under it the posts stack of each blog that lies on it (nothing ever comes between a blog and its posts), then the pages underneath in order (a blog underneath followed by its posts) */
function paperItems() {
var out = [], hasP = function (q) { return q && isBlog(q) && posts(q.id).length; };
var ks = K();
/* 9 Dec: a posts stack lies where the order has it (stackKeys), no longer always right under its blog's sheet */
var items = {}; E.stackList().forEach(function (x) { items[x.k ? "k:" + x.k.id : "p:" + x.p.id] = x; });
/* 9 Dec (Walid: "the posts should be under the blog sheet page"): a stack that was given no place of its own is drawn right under the paper that holds its blog page; one he placed stays where he put it */
var loose = [];
stackKeys().forEach(function (key) {
if (key.charAt(0) === "b") { var bq = page(key.slice(2)); if (!hasP(bq)) return; if (stackPlaced(bq.id)) out.push({ st: { q: bq } }); else loose.push(bq); return; }
var it = items[key]; if (!it) return;
if (it.k) out.push({ k: ks.indexOf(it.k) }); else out.push({ pg: it.p });
});
loose.forEach(function (bq) {
var k = sheetOf(bq.id), at = -1, i;
for (i = 0; i < out.length && at < 0; i++) if ((k && out[i].k === ks.indexOf(k)) || (out[i].pg && out[i].pg.id === bq.id)) at = i;
if (at < 0) out.push({ st: { q: bq } }); else out.splice(at + 1, 0, { st: { q: bq } });
});
return out;
}
function guides(box, a) {
var d = $("bd-of-draw"), b = box.getBoundingClientRect();
var at = function (n) { var r = n.getBoundingClientRect(); return [r.left - b.left, r.top - b.top]; };
var one = function (g) { var n = d.querySelector('[data-g="' + g + '"]'); return n ? at(n) : null; };
var out = "", i, p, q;
for (i = 0; i < 4; i++) { p = one("t" + i); q = one("b" + i); if (p && q) out += '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '"/>'; }
d.querySelectorAll('[data-g="lc"]').forEach(function (n) {
var m = d.querySelector('[data-g="pq"][data-b="' + n.getAttribute("data-b") + '"]');
if (!m) return;
p = at(n); q = at(m);
var dx = -(q[1] - p[1]) * 0.16, on = U.tab === "posts" && U.blog === n.getAttribute("data-b");
out += '<path' + (on ? ' class="is-sel"' : "") + ' d="M' + p[0].toFixed(1) + " " + p[1].toFixed(1) + " Q" + ((p[0] + q[0]) / 2 + dx).toFixed(1) + " " + ((p[1] + q[1]) / 2).toFixed(1) + " " + q[0].toFixed(1) + " " + q[1].toFixed(1) + '"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.5"/><circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.5"/>';
});
if (!out) return;
var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
s.setAttribute("class", "bd-of-guides");
s.setAttribute("width", SZ.w);
s.setAttribute("height", SZ.h);
s.style.opacity = Math.max(0, Math.min(1, a * 1.4)).toFixed(2);
s.innerHTML = out;
d.appendChild(s);
}
/* DRAWING: THE CHOSEN SHEET'S NAME ABOVE IT, A RED LINE STRAIGHT DOWN TO ITS CENTRE */
function leaderD(box, k) {
var ms = $("bd-of-draw").querySelector('.bd-of-ms[data-v="' + k.id + '"]');
if (!ms) return;
var r = ms.getBoundingClientRect(), b = box.getBoundingClientRect();
var cx = r.left + r.width / 2 - b.left, cy = r.top + r.height / 2 - b.top, top = Math.max(34, r.top - b.top - 56);
var d = document.createElement("div");
d.className = "bd-of-leadv";
d.innerHTML = '<span style="left:' + cx.toFixed(1) + "px;top:" + top.toFixed(1) + 'px">' + esc(k.name || "Sheet") + '</span><i style="left:' + cx.toFixed(1) + "px;top:" + (top + 17).toFixed(1) + "px;height:" + Math.max(16, cy - top - 17).toFixed(1) + 'px"></i>';
$("bd-of-draw").appendChild(d);
}
/* NAMES NEVER SIT ON TOP OF EACH OTHER: THE TOP SHEET'S NAMES KEEP THEIR PLACE, A NAME THAT WOULD COVER ONE STEPS A LINE DOWN (page names) OR UP (sheet names) INSIDE ITS OWN BOX, AND HIDES IF THERE IS NO ROOM */
function unclash(root) {
var sheets = Array.prototype.slice.call(root.querySelectorAll(".bd-of-ms"));
sheets.sort(function (a, b) { return kIndex(sheet(a.getAttribute("data-v"))) - kIndex(sheet(b.getAttribute("data-v"))); });
var list = [];
sheets.forEach(function (ms) { ms.querySelectorAll(".bd-of-mp em").forEach(function (n) { list.push([n, 1, n.parentNode]); }); });
sheets.forEach(function (ms) { var n = ms.querySelector(".bd-of-mn"); if (n) list.push([n, -1, ms]); });
root.querySelectorAll(".bd-of-post span").forEach(function (n) { list.push([n, 1, n.parentNode]); });
var mu = root.querySelector(".bd-of-mu span");
if (mu) list.push([mu, -1, mu.parentNode]);
/* THE SIZE TAG AND THE RED BARS KEEP THEIR PLACE: NAMES STEP AROUND THEM */
var placed = Array.prototype.slice.call(root.querySelectorAll(".bd-of-size, .bd-of-h")).map(function (n) {
var r = n.getBoundingClientRect(), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
if (n.classList.contains("is-v")) return { l: cx - 6, r: cx + 6, t: cy - 17, b: cy + 17 };
if (n.classList.contains("is-h")) return { l: cx - 17, r: cx + 17, t: cy - 6, b: cy + 6 };
return { l: r.left - 2, r: r.right + 2, t: r.top - 2, b: r.bottom + 2 };
});
var hit = function (r) { return placed.some(function (q) { return r.l < q.r && r.r > q.l && r.t < q.b && r.b > q.t; }); };
list.forEach(function (x) {
var n = x[0], br = n.getBoundingClientRect(), pr = x[2].getBoundingClientRect();
if (!br.width) return;
var rg = document.createRange();
rg.selectNodeContents(n);
var tr = rg.getBoundingClientRect(), w = Math.min(br.width, tr.width || br.width) + 4, step = br.height + 2, i, r = null;
for (i = 0; i < 4; i++) {
var dy = i * step * x[1], c = { l: br.left, r: br.left + w, t: br.top + dy, b: br.bottom + dy };
if (c.t < pr.top - 0.5 || c.b > pr.bottom + 0.5) break;
if (!hit(c)) { r = c; break; }
}
if (!r) { n.style.visibility = "hidden"; return; }
if (i) n.style.transform = "translateY(" + (i * step * x[1]).toFixed(1) + "px)";
placed.push(r);
});
}

var PLUS = '<span class="bd-of-plus" aria-hidden="true">+</span>';

/* THE TOOLS PANEL: THE SAME ORDER FOR A SHEET, A PAGE, A POST, A BLOCK AND THE SITE.
NAME · STYLE (the paper: thickness, colour, decoration, edge) · LAYOUT (padding, columns, margins) · BEHAVIOUR (what it does: type, switches, motion) · CONTENT (what is on it: add, the tapped block) · DETAILS (words about it: description, address, date…) · AT THE BOTTOM WHAT DELETES.
A SECTION WITH NOTHING IN IT FOR THE SELECTION IS LEFT OUT. */
/* v298: one order everywhere (note 122): what, where, how it behaves, then the look */
var SECS = [["content", "Content"], ["layout", "Layout"], ["behave", "Behaviour"], ["style", "Style"], ["details", "Details"]];
function B(o) { return Object.assign({ lk: null, name: "", style: "", layout: "", behave: "", content: "", details: "", end: "", add: "", pad: "", paper: "", lookPaper: "", blog: "", place: "", marg: "", ttl: "", cols: "", addable: false, fold: false, own: false, tabs: false, blk: null }, o || {}); }
/* AN OFF / ON PAIR IS ONE TOGGLE (Walid, 4 Dec: "labels like this eat space … the toggle text is what it does, with an on / off indicator"): its name is the button, a tap sends the other value */
var TOGRE = /^<div class="bd-of-seg"><button data-do="([^"]+)" data-v="([^"]*)"( class="is-on")?>Off<\/button><button data-do="\1" data-v="([^"]*)"( class="is-on")?>On<\/button><\/div>$/;
function tog(label, inner) { return ""; var m = TOGRE.exec(inner || ""); if (!m) return ""; var on = !!m[5]; return '<button class="bd-of-tog' + (on ? " is-on" : "") + '" data-do="' + m[1] + '" data-v="' + (on ? m[2] : m[4]) + '" aria-pressed="' + on + '"><span>' + label + '</span><i class="bd-of-tgi" aria-hidden="true"></i></button>'; }
function F(label, inner, cls) { if (inner && inner.indexOf('<button class="bd-of-chip is-sw') === 0 && inner.indexOf("</button>") === inner.length - 9 && label && label !== "&nbsp;") { var nm = String(label).replace(/<[^>]*>/g, "").trim(); if (nm && String(label).indexOf("bd-of-src") < 0 && String(label).indexOf("bd-of-from") < 0) return '<div class="bd-of-f is-swf' + (cls ? " " + cls : "") + '"><div class="bd-of-chips">' + inner.replace(/<span class="bd-of-swt">[^<]*<\/span>/, esc(nm)) + "</div></div>"; } var tg = tog(label, inner); if (tg) return '<div class="bd-of-f is-tog' + (cls ? " " + cls : "") + '">' + tg + "</div>"; return '<div class="bd-of-f' + (cls ? " " + cls : "") + '">' + (label === "&nbsp;" ? "" : "<label>" + label + "</label>") + inner + "</div>"; }
/* ICONS ARE ALWAYS GOOGLE MATERIAL SYMBOLS (DESIGN.md); an icon button keeps its word as aria-label and title */
/* ICONS (DESIGN.md §4): a BD icon when the library has one, a Google Material Symbol for everything else; both drawn at the same size and line weight */
function MS(n) { if (BDI[n] && window.BD_ICONS && window.BD_ICONS[BDI[n]]) return '<bd-icon class="bd-of-ic is-bd" name="' + BDI[n] + '" aria-hidden="true"></bd-icon>'; return '<span class="bd-of-ic" aria-hidden="true">' + n + "</span>"; }
/* AN OFF | ON IS ONE NAMED TOGGLE BUTTON (Walid, 14 Dec, v243, with the "Each card shows" buttons: "I mean toggles like this"): a choice of just Off and On is one chip; inside F() it carries the field's name and the label line goes; elsewhere it reads On / Off. Light = on, grey = off; a tap gives the other value; the master's value outlines it lime */
function sw(act, cur, offV, onV, mv, nm) { var on = String(cur) === String(onV), m = mv != null && String(mv) === String(cur); return '<button class="bd-of-chip ' + (nm ? "is-nm " : "") + "is-sw " + (on ? "is-on" : "is-quiet") + (m ? " is-m" : "") + '" aria-pressed="' + on + '" data-do="' + act + '" data-v="' + esc(on ? offV : onV) + '"><span class="bd-of-swt">' + (nm ? esc(nm) : on ? "On" : "Off") + "</span></button>"; }
function seg(act, cur, opts, mv) { if (opts.length === 2 && opts[0][1] === "Off" && opts[1][1] === "On" && !opts[0][2]) return sw(act, cur, opts[0][0], opts[1][0], mv);
/* v261 (Walid, 14 Dec: "if the setting is an option between off or none and one other option then its just one button that is solid when on and gray off"): Off / None beside ONE other option is one button named by that option */
if (opts.length === 2 && !opts[0][2] && !opts[1][2]) { var zi = /^(off|none|no)$/i.test(opts[0][1]) ? 0 : /^(off|none|no)$/i.test(opts[1][1]) ? 1 : -1; if (zi >= 0 && !/^(off|none|no)$/i.test(opts[1 - zi][1])) return sw(act, cur, opts[zi][0], opts[1 - zi][0], mv, opts[1 - zi][1]); } var ic = opts.some(function (o) { return o[2]; }), two = !ic && opts.length >= 4 && opts.map(function (o) { return o[1]; }).join("").length > 26; return '<div class="bd-of-seg' + (ic ? " is-icons" : "") + (two ? " is-2col" : "") + '">' + opts.map(function (o) { return '<button data-do="' + act + '" data-v="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) || mv != null && String(mv) === String(o[0]) ? ' class="' + (String(cur) === String(o[0]) ? "is-on" : "") + (mv != null && String(mv) === String(o[0]) ? " is-m" : "") + '"' : "") + (o[2] ? ' aria-label="' + esc(o[1]) + '" title="' + esc(o[1]) + '">' + MS(o[2]) + '<span class="bd-of-tn">' + esc(o[1]) + "</span>" : ">" + esc(o[1])) + "</button>"; }).join("") + "</div>"; }
/* A CHOICE THAT IS A LOOK IS DRAWN, NOT NAMED (Walid on the replica, 4 Dec: "a button with a line in it, not the word line"): o = [value, name for aria-label, what i.bd-of-ls draws] */
function drawSeg(act, cur, opts) { return '<div class="bd-of-seg is-drawn">' + opts.map(function (o) { return '<button data-do="' + act + '" data-v="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' class="is-on"' : "") + ' aria-label="' + esc(o[1]) + '" title="' + esc(o[1]) + '"><i class="bd-of-ls is-' + o[2] + '" aria-hidden="true"></i></button>'; }).join("") + "</div>"; }
var FOCUS_CSS = { top: "50% 0", center: "50% 50%", bottom: "50% 100%", left: "0 50%", right: "100% 50%" };
function focusSeg(cur) { return seg("pic-focus", cur, [["top", "Top"], ["center", "Centre"], ["bottom", "Bottom"], ["left", "Left"], ["right", "Right"]]); }
function txt(set, v, ph, wide) { return '<input type="text" class="bd-of-in' + (wide ? " is-wide" : "") + '" data-set="' + set + '" value="' + esc(v) + '" placeholder="' + esc(ph || "") + '">'; }
function num(set, v, ph, hi, lo, name) { return amt(set, v, lo || 0, hi || 120, { ph: parseFloat(ph) || lo || 0, label: name || set }); }
/* THE THREE PICKERS (Walid approved the artifact "Office pickers, unified", 10 Dec: "apply to office exactly identical the same"). COLOUR = one row of round swatches (colRow) · AMOUNT = one strip (amt) · OPTION = one pill track (seg). Red marks only the master's value inside each picker: the ring round its swatch, the tag under the strip, the outline round its option */
var MST = 0;
function fmtN(x) { return String(Math.round(x * 100) / 100); }
/* AN AMOUNT: a 28 px strip; its value is a triangle and a number on top (red while it is the master's), the master's value a red tag under it that never moves; the number can be typed */
function amt(set, v, lo, hi, o) {
o = o || {};
var blank = v == null || v === "", n = parseFloat(blank ? o.ph : v); if (isNaN(n)) n = lo; n = Math.max(lo, Math.min(hi, n));
var pc = function (x) { return Math.round((x - lo) / (hi - lo) * 1000) / 10 + "%"; };
var m = o.m == null || o.m === "" || isNaN(parseFloat(o.m)) ? null : Math.max(lo, Math.min(hi, parseFloat(o.m)));
var fol = o.fol != null ? !!o.fol : m != null && blank, mst = m == null && (o.mst != null ? !!o.mst : MST > 0), step = o.step || (hi - lo >= 50 ? 5 : 1);
/* THE TICKS ARE THE STEPS (note 112): one line per step; past 30 steps one line every 2, 5 or 10 steps */
var tkn = (hi - lo) / step, tke = 1; [2, 5, 10, 20, 50].forEach(function (k) { if (tkn / tke > 30) tke = k; }); var tk = Math.round(step * tke / (hi - lo) * 100000) / 1000;
return '<div class="bd-of-amt' + (o.clear ? " is-clear" : "") + (fol ? " is-fol" : "") + (!fol && m != null && n === m ? " is-same" : "") + (mst ? " is-mst" : "") + '" style="--of-at:' + pc(n) + ";--of-tk:" + tk + "%" + (o.clear ? ";--of-c:" + o.clear : "") + '"><i class="bd-of-atr"></i>' + (m != null ? '<i class="bd-of-amm' + (o.mName ? (m - lo) / (hi - lo) < 0.2 ? " is-l" : (m - lo) / (hi - lo) > 0.8 ? " is-r" : "" : "") + '" style="--of-mt:' + pc(m) + '"><i></i><b role="button" tabindex="0" data-do="amback" data-v="' + set + '" aria-label="Back to the master\'s ' + fmtN(m) + '" title="Back to the master">' + (o.mName ? esc(o.mName) + " " : "") + fmtN(m) + "</b></i>" : "") + '<i class="bd-of-amv"><i class="bd-of-aln"></i><i class="bd-of-aar"></i></i><input type="text" inputmode="decimal" class="bd-of-anum" data-set="' + set + '" value="' + esc(blank ? "" : v) + '" placeholder="' + esc(fmtN(n)) + '" aria-label="' + esc(o.label || "") + '"><input type="range" class="bd-of-rng" data-set="' + set + '" min="' + lo + '" max="' + hi + '" step="' + step + '" value="' + n + '" aria-label="' + esc(o.label || "") + '"></div>';
}
/* AN AMOUNT WITH ITS OWN SMALL NAME (two to a row in .bd-of-amts) */
function amtF(name, set, v, ph, lo, hi, o) { o = Object.assign({ ph: ph, label: name }, o || {}); return '<div class="bd-of-amf"><span class="bd-of-al">' + esc(name) + "</span>" + amt(set, v, lo, hi, o) + "</div>"; }
/* A COLOUR: one row of round swatches, the master's first (red ring), then the site's Paper, Text and Base, an own colour, then the wheel; a triangle on top marks the chosen one */
function colRow(path, cur, o) {
o = o || {};
var hx = function (c) { return /^#[0-9a-f]{6}$/i.test(String(c || "")); }, sc = site().colors || {}, lo = String(cur || "").toLowerCase();
var m = o.m && hx(o.m) ? String(o.m).toLowerCase() : "", fol = !!o.fol, L = [];
if (o.none) L.push({ none: 1, on: !!o.none[2] });
if (m) L.push({ c: m, m: 1 });
[sc.page || "#ffffff", sc.ink || "#111111", site().backdrop || ""].forEach(function (x) { x = String(x).toLowerCase(); if (hx(x) && !L.some(function (y) { return y.c === x; })) L.push({ c: x }); });
if (hx(lo) && !(fol && m) && !L.some(function (y) { return y.c === lo; })) L.push({ c: lo });
var nOn = L.some(function (y) { return y.on; }), onAt = -1;
if (!nOn) L.forEach(function (y, i) { if (onAt < 0 && (fol && m ? y.m : y.c && y.c === lo)) onAt = i; });
return '<div class="bd-of-cr">' + L.map(function (y, i) {
var on = y.none ? y.on : i === onAt, cls = (y.none ? "is-none" : "") + (y.m ? " is-m" : "") + (on ? " is-on" : "");
var act = y.none ? o.none[0] : y.m && o.mDo ? o.mDo[0] : "cset", val = y.none ? o.none[1] : y.m && o.mDo ? o.mDo[1] : path + "|" + y.c;
return '<button class="' + cls.trim() + '" data-do="' + act + '" data-v="' + esc(val) + '"' + (y.c ? ' style="background:' + y.c + '"' : "") + ' aria-label="' + esc(y.none ? o.none[3] || "None" : y.m ? (o.mName || "Master") + " " + y.c : y.c) + '" title="' + esc(y.none ? o.none[3] || "None" : y.m ? (o.mName || "Master") : y.c) + '"></button>';
}).join("") + '<span class="bd-of-cw"><input type="color" class="bd-of-pick" data-set="' + path + '" value="' + (hx(cur) ? cur : hx(m) ? m : "#ffffff") + '" aria-label="' + esc(o.label || "Any colour") + '"></span></div>';
}
/* ONE COLOUR ON ITS OWN (the site's Colours, the tree's Base): the same round swatch, a tap opens the wheel */
function colOne(path, c, label) { var v = /^#[0-9a-f]{6}$/i.test(String(c || "")) ? c : "#ffffff"; return '<span class="bd-of-cs1" style="background:' + v + '"><input type="color" class="bd-of-pick" data-set="' + path + '" value="' + v + '" aria-label="' + esc(label || "Colour") + '"></span>'; }
/* OFF | ON IS A TWO-OPTION TRACK */
function onOff(act, offV, onV, on, mv) { return seg(act, on ? onV : offV, [[offV, "Off"], [onV, "On"]], mv); }
function nameField(kind, set, v, ph) { return '<div class="bd-of-f"><input type="text" class="bd-of-in is-name' + (ph ? " is-asname" : "") + '" data-set="' + set + '" value="' + esc(v) + '" placeholder="' + esc(ph || "Name") + '" aria-label="' + esc(kind) + ' name"></div>'; }
/* A COLOUR ROW (Walid, 4 Dec): default (a swatch with the link icon: it follows the master) · none (a slashed swatch) · the site's own three colours (Page, Lines, Text) · any colour. first = [[act, value, on, "def" | "none", name], …] */
function swatches(act, cur, first) {
var o = {}, d = (first || []).filter(function (x) { return x[3] === "def"; })[0], nn = (first || []).filter(function (x) { return x[3] === "none"; })[0];
if (d) { o.m = d[5]; o.mDo = [d[0], d[1]]; o.fol = !!d[2]; o.mName = d[4]; }
if (nn) o.none = [nn[0], nn[1], !!nn[2], nn[4]];
return colRow(act, cur, o);
}
/* WHERE A VALUE COMES FROM (Walid's note 62, 3 Dec): A FIELD THAT FOLLOWS (the sheet, the site, all blocks of its kind) IS GREY AND CANNOT BE TOUCHED; ITS TAG IS A TOGGLE — TAPPED, THE FIELD IS THIS ONE'S OWN AND CAN BE SET; TAPPED AGAIN, IT FOLLOWS AGAIN. OWNED = opened here and not set yet */
var OWNED = {};
function ownKey(act, key) { return U.p + "|" + (U.el || "") + "|" + act + "|" + key; }
/* WHERE A VALUE COMES FROM IS WRITTEN BESIDE ITS LABEL (Walid, 12 Dec, v224: "label where a setting is inherited from all over the office … color linksymbol sheet"): a setting that follows shows a link and the master's name; one that is its own shows the refresh circle instead */
function fromTag(name) { return name ? '<span class="bd-of-from" title="Follows ' + esc(String(name).toLowerCase()) + '">' + MS("link") + "<b>" + esc(name) + "</b></span>" : ""; }
/* A STRIP SAYS IT IN ITS RED TAG ("Site 50"), SO ITS LABEL CARRIES NO LINK (Walid, 12 Dec: "the red label with number text in it should say sheet 50") */
function noFrom(tag) { return String(tag || "").replace(/<span class="bd-of-from"[\s\S]*?<\/span>/, ""); }
function tagName(tag) { var s = String(tag || ""), a = s.match(/<span class="bd-of-from"[^>]*>[\s\S]*?<b>([^<]*)<\/b>/) || s.match(/title="Back to ([^"]*)"/); return a ? (a[1] === "the site" ? "Site" : a[1]) : ""; }
/* note 129 (Walid, 15 Dec: "Link symbol and sheet or site should be lime … next to paper label or links label; when unlinked the link symbol becomes reset arrow in white and the word sheet or site change to white too"): a value of its own carries its master's name in white with a reset arrow; a tap gives it back */
function ownTag(act, v, name) { var n = name === "the site" ? "Site" : String(name || ""); return '<button class="bd-of-from is-own" data-do="' + act + '" data-v="' + esc(v) + '" aria-label="Back to ' + esc(n) + '" title="Back to ' + esc(n) + '">' + MS("refresh") + "<b>" + esc(n.charAt(0).toUpperCase() + n.slice(1)) + "</b></button>"; }
function srcTag(own, from, act, key) {
/* v198 (Walid's note 90, 10 Dec): no link symbols. A setting that follows its master is framed red (FT reads the hidden mark); one that is its own carries a refresh circle at the end of its label line that gives it back to the master */
if (!act || !own) return '<i class="bd-of-src is-mst" hidden></i>' + fromTag(from === "the site" ? "Site" : from);
return ownTag("src", "2|" + act + "|" + key, from);
}
function FT(label, tag, inner, cls) { var off = /is-mst/.test(tag || "") ? " is-master" : "", tg = tog(label, inner); if (tg) return '<div class="bd-of-f is-tog has-tag' + (cls ? " " + cls : "") + off + '">' + tg + (tag || "") + "</div>"; return '<div class="bd-of-f' + (cls ? " " + cls : "") + off + '"><label class="has-src"><span>' + label + "</span>" + (tag || "") + "</label>" + inner + "</div>"; }
/* A SETTING BETWEEN TWO ENDS IS A WIDE BAR (4 Dec; was a line and a knob): it fills up to its value, the number sits inside it, the two ends are named under it */
function slider(set, lo, hi, v, label, a, b, step) { return amt(set, v, lo, hi, { step: step, label: label, ph: lo }); }

/* master (Walid, 6 Dec; applied 9 Dec): a set's card that broke out shows the set's value inside each control, so he can pick it again: a square swatch = the set's colour, a red line on the tracing ruler = the set's tracing */
/* COLOUR AND TRACING, AS WALID DREW THEM (10 Dec: "no transparent solid labels and no big number and no link symbols"): the colour is one round swatch (a tap opens the wheel); following its master it is the master's colour and says whose; with its own colour a small round of the master's colour sits on its corner, a tap gives it back. Tracing is a bar that runs from clear to the colour, a red marker at the value (labelled with the master's name and value while it follows); with its own value the master's stays as a grey marker, a tap gives it back. Moving either is what makes it its own */
function ctRow(look, mst) {
var paper = (site().colors || {}).page || "#ffffff", hx = function (c) { return /^#[0-9a-f]{6}$/i.test(String(c)); };
var col = hx(look.color) ? look.color : paper, th = Math.max(0, Math.min(100, Math.round(+look.thick || 0)));
var oc = !!(mst && mst.ownC), ot = !!(mst && mst.ownT), mn = mst ? mst.name : "", mth = mst ? Math.max(0, Math.min(100, Math.round(+mst.thick || 0))) : null;
var set = mst && mst.back[0] === "ptake", mcol = mst && hx(mst.color) ? mst.color : paper;
var bk = function (act, v) { return '<button class="bd-of-src is-back" data-do="' + act + '" data-v="' + esc(v) + '" aria-label="Back to ' + esc(mn) + '" title="Back to ' + esc(mn) + '">' + MS("refresh") + "</button>"; };
var cb = mst && oc ? (set ? bk("cset", "look.color|" + mcol) : bk("follow", "color")) : "", tb = mst && ot ? (set ? bk("ctake", "thick|" + mth) : bk("follow", "thick")) : "";
var row = colRow("look.color", col, mst ? { m: mcol, mDo: set ? ["cset", "look.color|" + mcol] : ["follow", "color"], fol: !oc, mName: mn, label: "Colour" } : { label: "Colour" });
var bar = amt("look.thick", th, 0, 100, { m: mth, mName: mn, fol: mst ? !ot : false, clear: col, label: "Tracing" });
return '<div class="bd-of-f bd-of-pk"><label class="has-src"><span>Colour</span>' + (mst && !oc ? fromTag(mn) : "") + cb + "</label>" + row + '</div><div class="bd-of-f bd-of-pk"><label class="has-src"><span>Tracing</span>' + tb + "</label>" + bar + "</div>";
}
/* THE MASTER'S MARKER ON A STRIP: a red tag on top (link mark + its value) and a line through the strip; it never moves */
function tmkM(v, name, pct) { if (v == null) return ""; return '<i class="bd-of-tmk is-m" style="--of-mt:' + (pct == null ? v : pct) + '%" title="' + esc(name || "") + " " + v + '"><span>' + MS("link") + "<em>" + v + '</em></span><i class="bd-of-tln"></i></i>'; }
/* DECORATION (note 91): square swatches of each pattern, no pill, no names under them */
function decoPick(cur, paper, mv) {
var c = "rgba(0,0,0,.34)", ln = "repeating-linear-gradient(0deg,transparent 0 3px," + c + " 3px 4px)";
var bg = { "": "", lined: ln, grid: ln + ",repeating-linear-gradient(90deg,transparent 0 3px," + c + " 3px 4px)", dots: "radial-gradient(" + c + " 1px,transparent 1.4px) 0 0/5px 5px", ruled: "linear-gradient(90deg,transparent 4px,#d9573b 4px 5px,transparent 5px)," + ln };
var cu = String(cur || ""), m = mv == null ? null : String(mv || "");
return '<div class="bd-of-seg is-deco">' + DECOS.map(function (o) { var on = cu === o[0], mm = m != null && m === o[0]; return '<button data-do="look.deco" data-v="' + esc(o[0]) + '"' + (on || mm ? ' class="' + (on ? "is-on" : "") + (mm ? " is-m" : "") + '"' : "") + ' aria-label="' + esc(o[1]) + '" title="' + esc(o[1]) + '"><i class="bd-of-dpv" style="background:' + (bg[o[0]] ? bg[o[0]] + "," : "") + (paper || "#fff") + '"></i></button>'; }).join("") + "</div>";
}
function styleFields(look, src, master) {
var t = function (k) { return src ? src(k) : ""; };
var mst = src && src.master ? src.master() : master ? { name: "Set", color: master.color, thick: master.thick, ownC: String(master.color).toLowerCase() !== String(look.color).toLowerCase(), ownT: Math.round(+master.thick || 0) !== Math.round(+look.thick || 0), back: ["ptake", master.color + "|" + master.thick] } : null;
var paper = /^#[0-9a-f]{6}$/i.test(String(look.color)) ? look.color : ((site().colors || {}).page || "#ffffff");
return ctRow(look, mst) + FT("Decoration", t("deco"), decoPick(look.deco, paper, mst && mst.deco != null ? mst.deco : null)) + edgeFields(look, t("edge"));
}
/* A PAGE'S OWN LOOK, KEY BY KEY */
function pageOwn(p, key) {
var b = p.box || {}, set = function (x) { return b[x] != null && b[x] !== ""; }, card = ownLook(p) || !sheetOf(p.id);
if (key === "deco") return !!p.pattern;
if (!card) return false;
if (key === "thick") return set("cardA") || set("blur");
if (key === "color") return set("card") && b.card !== "none";
if (key === "edge") return !!(b.rim && b.rim.shape) || set("radius") || (set("shadow") && b.shadow !== "none") || set("shadowSize") || set("shadowA");
return false;
}
function pageSrc(p) { var k = sheetOf(p.id), from = k ? "Sheet" : "Site"; var f = function (x) { return srcTag(pageOwn(p, x), from, "follow", x); }; f.master = function () { var m = k ? sheetLook(k) : { color: (site().colors || {}).page || "#ffffff", thick: 100 }; var lk = pageLook(p, k), oc = pageOwn(p, "color"); return { name: from, color: m.color, thick: m.thick, deco: m.deco || "", ownC: oc, ownT: !!lk.card && Math.round(+lk.thick || 0) !== Math.round(+m.thick || 0), back: ["follow", "paper"] }; }; return f; }
/* EDGE: FOUR CHOICES (Shape · Line · Corners · Shadow); THE CHOSEN ONE SHOWS ITS FEW FIELDS UNDER IT. A CHOICE THAT HOLDS A VALUE CARRIES A SMALL DOT */
var ETABS = [["shape", "Shape"], ["line", "Line"], ["corners", "Corners"], ["shadow", "Shadow"]];
function edgeFields(l, tag) {
var t = U.etab || "shape", sh = l.shadow === "soft" ? "soft" : l.shadow === "none" ? "none" : "";
var has = { shape: l.edge === "stamp", line: l.line, corners: parseFloat(l.radius) > 0, shadow: l.shadow !== "none" };
var h = '<div class="bd-of-seg">' + ETABS.map(function (x) { return '<button data-do="etab" data-v="' + x[0] + '" class="' + (t === x[0] ? "is-on" : "") + (has[x[0]] ? " has-v" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>";
var sub = "";
/* THE SIDES THAT ARE CUT OR LINED (v179: the office had no tool for them, and Samt's Cover kept "bottom only" from the old editor, where a full-height sheet shows nothing) */
var sides = '<div class="bd-of-seg is-sides">' + [["t", "Top"], ["r", "Right"], ["b", "Bottom"], ["l", "Left"]].map(function (x) { return '<button data-do="look.side" data-v="' + x[0] + '"' + ((l.sides || "").indexOf(x[0]) > -1 ? ' class="is-on"' : "") + ' aria-pressed="' + ((l.sides || "").indexOf(x[0]) > -1) + '">' + x[1] + "</button>"; }).join("") + "</div>";
if (t === "shape") sub = seg("look.edge", l.edge, [["", "Straight"], ["stamp", "Stamp"]]) + (l.edge === "stamp" ? '<div class="bd-of-gs">' + gnum("Hole", "look.lineSize", l.lineSize, "5", 40) + gnum("Gap", "look.gap", l.gap, "6", 60) + "</div>" + sides : "");
if (t === "line") sub = seg("look.line", l.line ? "1" : "0", [["0", "Off"], ["1", "On"]]) + (l.line ? colRow("look.lineColor", /^#[0-9a-f]{6}$/i.test(l.lineColor) ? l.lineColor : "#111111", { label: "Line colour" }) + '<div class="bd-of-gs">' + gnum("Thickness", "look.lineSize", l.lineSize, "1", 12) + "</div>" + sides : "");
if (t === "corners") sub = '<div class="bd-of-gs">' + gnum("Corners", "look.radius", l.radius, "0", 60) + "</div>";
if (t === "shadow") sub = seg("look.shadow", sh, [["none", "None"], ["soft", "Soft"]]) + (l.shadow !== "none" ? '<div class="bd-of-gs">' + gnum("Size", "look.shadowSize", l.shadowSize, l.card ? 50 : 28, 100) + gnum("Strength", "look.shadowA", l.shadowA, l.card ? 12 : 16, 60) + "</div>" : "");
return FT("Edge", tag || "", '<div class="bd-of-edge">' + h + sub + "</div>");
}
function confirmBtn(key, label, yes) { var ic = wordIcon(label); return '<div class="bd-of-chips"><button class="bd-of-chip is-quiet is-red' + (ic ? " is-wi" : "") + '" data-do="' + yes + '" data-hold="' + esc(label.toLowerCase()) + '"' + (ic ? ' aria-label="Hold: ' + esc(label) + '" title="Hold: ' + esc(label) + '"' : "") + ">" + (ic ? ic + '<span class="bd-of-wl">' + label + "</span>" : label) + "</button></div>"; }
/* BREADCRUMBS ON EVERY PANEL (Walid's note 94, 10 Dec: "small breadcrumbs on top for every single tool panel, site, sheet, page, component … no back button next to page name"): one small line on top of the tools, each level a tap back to its tools, the last one is where the tools are */
function levelsHTML() {
if (toolView() === "none") return "";
/* THE CRUMBS ABOVE THE NAME (Walid, 15 Dec: "Breadcrumbs should always start with site then current sheet, page, component … if the sheet then its site sheet then the two pages in the sheet"): Site › sheet › page › component; a chosen sheet ends in its pages, each a tap to its tools. A tap on a crumb changes the tools only, never the preview (crumb, TOOLSONLY) */
var onK = !U.pop && U.sk && !U.el && selK() && !isCardK(selK()), p = !U.pop && !onK ? page(U.p) : null, par = p && p.parent ? page(p.parent) : null, k = !U.pop ? (U.set && !U.p ? null : onK ? selK() : (par ? sheetOf(par.id) : p ? sheetOf(p.id) : selK())) : null, L = [];
var fk0 = toolView() === "flat" && !U.pop && !onK && p ? sheetOf((par || p).id) : null; if (fk0 && !isCardK(fk0)) { onK = true; k = fk0; p = null; par = null; }
var e = !U.pop && U.el && p ? elOf(U.el) : null, posts = !U.pop && U.tab === "posts" && p, books = !U.pop && U.tab === "books" && p, prods = !U.pop && U.tab === "prods" && p;
L.push(["site", "Site"]);
if (!U.pop && U.set) L.push(["set:" + U.set, setName(U.set)]);
if (k && !isCardK(k)) L.push(["sheet:" + k.id, k.name || "Sheet"]);
var cur = L.length - 1, sub = [];
if (onK && k) (k.pages || []).forEach(function (id) { var q = page(id); if (q) sub.push(["page:" + id, nameOf(q)]); });
if (par) L.push(["page:" + par.id, nameOf(par)]);
if (p) L.push(["page:" + p.id, nameOf(p)]);
if (posts) L.push(["posts:" + p.id, "Posts"]);
if (books) L.push(["books:" + p.id, "Books"]);
if (prods) L.push(["prods:" + p.id, "Products"]);
if (e && !books && !prods) L.push(["", NAMES[e.type] || "Block"]);
if (!onK) cur = L.length - 1;
var one = function (x, on) { return on ? '<b aria-current="true">' + esc(x[1]) + "</b>" : '<button data-do="crumb" data-v="' + esc(x[0]) + '">' + esc(x[1]) + "</button>"; };
return '<nav class="bd-of-crumbs" aria-label="Where the tools are">' + L.map(function (x, i) { return (i ? '<i aria-hidden="true">›</i>' : "") + one(x, i === cur); }).join("") + (sub.length ? '<i aria-hidden="true">›</i>' + sub.map(function (x, i) { return (i ? '<i class="is-and" aria-hidden="true">·</i>' : "") + one(x, false); }).join("") : "") + "</nav>" + (e && !books && !prods ? '<div class="bd-of-bname"><span>' + esc(NAMES[e.type] || "Block") + "</span>" + kmBtns(e) + "</div>" : "");
}
/* THE TOOLS OF EACH LEVEL (Walid's notes 55–61, 3 Dec): THE SITE AND A SHEET ARE ONE LIST. A PAGE OR POST HAS TWO TABS BESIDE ITS NAME — STYLE (its look, its space, its title, description, address, and delete) AND CONTENT (everything that can be added; a block chosen on the page shows its tools under them). No headings inside a list: it is one set of tools */
var PTABS = [["look", "Style", "palette"], ["content", "Content", "widgets"]];
function card(x) { return x ? '<div class="bd-of-card">' + x + "</div>" : ""; }
/* COMPONENTS UNDER THE NAME (Walid, 10 Dec: "no more plus and tools bar separated"): in Window, a page, post or card shows the components it can take first, right under its name; a sheet or the site has none */
function addBox(q) { if (!q.addable || toolView() !== "window") return ""; var p = page(U.p); /* v298: Add folds (kept in the office's own settings; it starts shut on a phone, where its tiles filled the whole sheet); open while a tile is being placed */ var on = addOpen(); return p ? '<div class="bd-of-card bd-of-addin bd-of-fold bd-of-kind is-addf' + (on ? " is-open" : "") + '"><button class="bd-of-foldb" data-do="addfold" aria-expanded="' + on + '"><span>Add</span>' + MS("expand_more") + '</button><div class="bd-of-foldin"' + (on ? "" : " inert") + "><div>" + addHTML(p) + "</div></div></div>" : ""; }
function addOpen() { return !!U.placing || (U.addShut == null ? !PHONEQ.matches : !U.addShut); }
/* THE LOOK IS FOLDED (Walid, 10 Dec): a page or card follows the master look; its own look opens only when he unfolds it. A dot marks one that already has its own values */
/* v294 (Walid, 17 Dec: "make own look initially always unfolded"): Own look is open unless it was folded for this very page / sheet / set (U.lookShut) */
function lookOpen() { return U.lookShut !== [U.p, U.k, U.set].join("|"); }
/* COMPARTMENTS (v228, Walid, 13 Dec: "tidy the way these look so they are not all bleeding into each other … clear compartmentalising and hierarchy"): a card carries its name on top (cardH); inside a fold the settings stand in named groups (grp) */
function cardH(t, x, cls) { return x ? '<div class="bd-of-card' + (t ? " has-h" : "") + (cls ? " " + cls : "") + '">' + (t ? "<h3>" + t + "</h3>" : "") + x + "</div>" : ""; }
function grp(t, x) { return x ? '<div class="bd-of-grp"><h4>' + t + "</h4>" + x + "</div>" : ""; }
/* OWN LOOK REPEATS THE MASTER (v277, Walid's comment on "Master and component layers": "Own look must replicate the master's styling tools exactly, same order"): Colours · Type · Paper · Links · Buttons, each group what this level can hold. q.lk = { col, type, paper, links, btn }; Tracing is split from the Colour line by ctSplit */
function ctSplit(h) { h = h || ""; var i = h.indexOf('<div class="bd-of-f bd-of-pk"><label class="has-src"><span>Tracing</span>'); return i < 0 ? ["", h] : [h.slice(0, i), h.slice(i)]; }
/* OWN LOOK REPEATS THE SITE MASTER (v280, Walid, 15 Dec: "in own look we should replicate the exact tools from SITE MASTERS colours type paper grid and spacing … until motion … exact exact same … all these can be override in own look", then "I asked you to do it. Just do it"): a sheet or card holds k.ov, a page or post p.ov, with the master's own keys (styles.<role>.size …, link.*, gap, space). Blank follows: a page follows its sheet, then the site. The engine writes them under the paper or page (grid.js ovRules) */
var OV_M = { size: 1, lh: 1, pg: 1, gap: 1, space: 1, width: 1 };
/* v303: the master a link only page follows (grid.js leadOf): a post its blog, a blog the page its cards stand on */
function leadPg(p) { return p && E.leadOf ? E.leadOf(p) : null; }
function leadVal(p, get) { var l = leadPg(p), n = 0; while (l && n++ < 5) { var v = get(l); if (!ovBlank(v)) return { v: v, name: nameOf(l) }; l = leadPg(l); } return null; }
function ovObj(t) { return t === "k" ? selK() : page(U.p); }
function ovRaw(o, path) { var a = path.split("."), x = o && o.ov; for (var i = 0; i < a.length && x != null; i++) x = x[a[i]]; return x; }
function ovSiteRaw(path) { var s = site(), a = path.split("."); if (a[0] === "styles") return ((s.styles || {})[a[1]] || {})[a[2]]; if (a[0] === "link") return (s.link || {})[a[1]]; if (/^gapM?$/.test(a[0])) return s[a[0]]; if (/^spaceM?$/.test(a[0])) return (s.master || {})[a[0]]; return null; }
function ovBlank(v) { return v == null || v === ""; }
function ovDev(path) { return phone() && OV_M[path.split(".").pop()] ? path + "M" : path; }
function ovAt(get, path) { var ph = phone() && OV_M[path.split(".").pop()]; if (ph && !ovBlank(get(path + "M"))) return get(path + "M"); return get(path); }
function ovMaster(t, path) { if (path === "headX") { var hl = leadVal(page(U.p), function (l) { return ovRaw(l, "headX"); }); return hl || { v: (site().master || {}).headX || 0, name: "Site" }; } if (path === "width") { var wl = leadVal(page(U.p), function (l) { return ovRaw(l, ovDev("width")); }); return wl || { v: 100, name: "Site" }; } var ld = t === "p" ? leadVal(page(U.p), function (l) { return ovAt(function (x) { return ovRaw(l, x); }, path); }) : null; if (ld) return ld; if (t === "p") { var p = page(U.p), k = p && !p.parent ? sheetOf(p.id) : null, v = k ? ovAt(function (x) { return ovRaw(k, x); }, path) : null; if (!ovBlank(v)) return { v: v, name: isCardK(k) ? "Card" : "Sheet" }; } var w = ovAt(ovSiteRaw, path); if (path === "picH" && ovBlank(w)) w = 0; if ((path === "picLine" || path === "rail") && ovBlank(w)) w = "0"; if (path === "link.gap" && ovBlank(w)) w = 3; if (path === "link.thick" && ovBlank(w)) w = 1; if (path === "link.line" && ovBlank(w)) w = "line"; if (path === "link.hover" && ovBlank(w)) w = "none"; if (/textCase$/.test(path) && ovBlank(w)) w = "none"; return { v: w, name: "Site" }; }
function ovHas(o) { var x = o && o.ov; return !!x && JSON.stringify(x) !== "{}"; }
function ovSetPath(o, path, v) { if (!o) return; var a = path.split("."), last = a.pop(), x = o.ov = o.ov || {}, ch = [x]; a.forEach(function (k) { x = x[k] = x[k] || {}; ch.push(x); }); var num = /^(size|sizeM|lh|lhM|pg|pgM|tracking|thick|gap|gapM|space|spaceM|width|widthM|headX)$/.test(last); if (v === "" || v == null) delete x[last]; else x[last] = num ? (parseFloat(v) || 0) : v;
for (var i = ch.length - 1; i > 0; i--) if (!Object.keys(ch[i]).length) delete ch[i - 1][a[i - 1]]; if (!Object.keys(o.ov).length) delete o.ov; }
function ovAmt(t, path, name, lo, hi, step) { var key = ovDev(path), own = ovRaw(ovObj(t), key), m = ovMaster(t, path); return amtF(name, t + "ov." + key, own == null ? "" : own, parseFloat(m.v) || 0, lo, hi, { m: m.v, mName: m.name, step: step }); }
function ovSeg(t, path, name, opts) { var o = ovObj(t), own = ovRaw(o, path), m = ovMaster(t, path); return FT(name, ovBlank(own) ? fromTag(m.name) : "", seg("setv", t + "ov." + path + "=" + (ovBlank(own) ? m.v : own), opts.map(function (x) { return [t + "ov." + path + "=" + x[0], x[1]]; }), t + "ov." + path + "=" + m.v)); }
function ovStat(t, role, icon, name, key, stp) { var path = "styles." + role + "." + key, dk = key === "tracking" ? path : ovDev(path), o = ovObj(t), v = ovRaw(o, dk), m = ovMaster(t, path), n = parseFloat(ovBlank(v) ? m.v : v) || 0, up = Math.round((n + stp) * 100) / 100, dn = Math.max(key === "tracking" || key === "pg" ? 0 : 1, Math.round((n - stp) * 100) / 100), set = t + "ov." + dk;
return '<div class="bd-of-rstat"><span class="bd-of-rcap">' + name + '</span><div class="bd-of-rnum">' + MS(icon) + '<input type="text" inputmode="decimal" class="bd-of-in bd-of-rin" data-set="' + set + '" value="' + esc(ovBlank(v) ? "" : v) + '" placeholder="' + esc(parseFloat(m.v) || 0) + '" aria-label="' + name + '"><span class="bd-of-rarr"><button data-do="setv" data-v="' + set + "=" + up + '" aria-label="' + name + ' up">▲</button><button data-do="setv" data-v="' + set + "=" + dn + '" aria-label="' + name + ' down">▼</button></span></div></div>'; }
function ovType(t) { var o = ovObj(t), S = site(); return ["body", "heading", "small"].filter(function (r) { return (S.styles || {})[r]; }).map(function (r) { var own = !!ovRaw(o, "styles." + r), nm = ovMaster(t, "styles." + r + ".size").name, f = fontOfRole(r), path = "styles." + r + ".textCase", oc = ovRaw(o, path), mc = ovMaster(t, path).v || "none";
return '<div class="bd-of-rhead is-plain"><div class="bd-of-rl"><span class="bd-of-rsub">' + ROLE_NM[r] + (own ? ownTag("ovclr", t + "|styles." + r, nm) : fromTag(nm)) + '</span><button type="button" class="bd-of-font is-ovf" tabindex="-1" aria-hidden="true" style="font-family:\'' + esc(f) + '\', Inter, sans-serif">' + esc(f || "") + "</button></div></div>"
+ '<div class="bd-of-rstats">' + ovStat(t, r, "format_size", "Size", "size", 1) + ovStat(t, r, "format_line_spacing", "Line height", "lh", 1) + ovStat(t, r, "format_paragraph", "Paragraphs", "pg", 1) + ovStat(t, r, "format_letter_spacing", "Spacing", "tracking", 0.5) + "</div>"
+ '<div class="bd-of-f bd-of-rcase"><label><span>Letters</span></label>' + seg("setv", t + "ov." + path + "=" + (ovBlank(oc) ? mc : oc), [["none", "Aa"], ["uppercase", "AA"], ["capitalize", "Ab"]].map(function (x) { return [t + "ov." + path + "=" + x[0], x[1]]; }), t + "ov." + path + "=" + mc) + "</div>"; }).join('<hr class="bd-of-rhr">'); }
function ovLinks(t) { var o = ovObj(t), line = ovRaw(o, "link.line") || ovMaster(t, "link.line").v;
return ovSeg(t, "link.textCase", "Letters", [["none", "Aa"], ["uppercase", "AA"], ["capitalize", "Ab"]]) + ovSeg(t, "link.line", "Underline", [["none", "None"], ["line", "Solid"], ["dotted", "Dotted"], ["dashed", "Dashed"]]) + (line === "none" ? "" : '<div class="bd-of-amts">' + ovAmt(t, "link.thick", "Thickness", 1, 4, 1) + ovAmt(t, "link.gap", "Gap", 0, 12, 1) + "</div>") + ovSeg(t, "link.hover", "Hover", [["none", "None"], ["dim", "Fade"], ["line", "Line"]]); }
function ovLinkCol(t) { var o = ovObj(t), own = ovRaw(o, "link.color"), m = ovMaster(t, "link.color"), mc = m.v || (site().colors || {}).ink || "#111111"; return FT("Links colour", own ? "" : fromTag(m.name), colRow(t + "ov.link.color", own || "", { m: mc, mDo: ["setv", t + "ov.link.color="], fol: !own, mName: m.name, label: "Links colour" })); }
function ovGrid(t) { var dev = phone() ? "phone" : "desktop"; return (t === "p" && E.unlisted(page(U.p)) ? F("Content width · " + dev + " · %", ovAmtBare(t, "width", "Content width", 40, 100)) + ovSeg(t, "headX", "Title indent \u00b7 columns", [["0", "None"], ["0.5", "Half"], ["1", "One"]]) + ovSeg(t, "full", "Full width pictures", [["0", "Off"], ["1", "On"]]) + ovSeg(t, "picLine", "Picture line", [["0", "None"], ["1", "Faint"]]) + ovSeg(t, "rail", "Section line", [["0", "Off"], ["1", "On"]]) : "") + F("Column gap · " + dev, ovAmtBare(t, "gap", "Column gap", 0, 60)) + F("Space between components · " + dev, ovAmtBare(t, "space", "Space between components", 0, 120)); }
function ovAmtBare(t, path, name, lo, hi) { var key = ovDev(path), own = ovRaw(ovObj(t), key), m = ovMaster(t, path); return amt(t + "ov." + key, own == null ? "" : own, lo, hi, { ph: parseFloat(m.v) || 0, m: m.v, mName: m.name, label: name }); }
/* A SHEET'S OR CARD'S MOTION (the site's Motion is the master): In and Out, each Off | Slide; Out follows the site until set */
function ovMotion(k) { if (!k) return ""; var L = site().layers || {}, so = L.trans === "cut" ? "none" : "slide", out = k.lv ? (k.lv === "cut" ? "none" : "slide") : so;
var cur = k.arrive === "cut" && out === "none" ? "none" : "slide"; return '<div class="bd-of-mpair is-row"><div class="bd-of-mcell"><span class="bd-of-al">' + (isCardK(k) ? "Card" : "Sheet") + "</span>" + seg("kmo", "both=" + cur, [["both=none", "Off"], ["both=slide", "Slide"]], "both=" + so) + "</div></div>"; }
function ovPostsIn(p) { return isBlog(p) ? F("Posts come in", seg("pset", "postIn=" + (p.postIn === "cut" ? "cut" : ""), [["postIn=cut", "Off"], ["postIn=", "Slide"]])) : ""; }
/* OWN LOOK LOOKS LIKE THE MASTER (v281, Walid, 15 Dec, the site master and Journal's Own look side by side: "How the hell do these look alike to you"): the same controls, in the same places, as the site's own cards. Colours are the 2 x 2 swatch-and-name grid with Tracing under it; Type is the master's readout per role, a hairline between; Paper holds Decoration, Edge and its Grid and spacing; Links and buttons is one group; Pages holds the title; then Motion. A colour that follows names its master under its name (lime); one of its own has the refresh circle */
function ovCell(name, path, val, mName, back) { return '<div class="bd-of-c1"><span class="bd-of-al">' + name + (back ? ownTag(back[0], back[1], mName) : fromTag(mName)) + "</span>" + colOne(path, val, name + " colour") + "</div>"; }
function ctMst(look, src, master) { return src && src.master ? src.master() : master ? { name: "Set", color: master.color, thick: master.thick, ownC: String(master.color).toLowerCase() !== String(look.color).toLowerCase(), ownT: Math.round(+master.thick || 0) !== Math.round(+look.thick || 0), back: ["ptake", master.color + "|" + master.thick] } : null; }
function ovPaperCell(look, mst) { var paper = (site().colors || {}).page || "#ffffff", hx = function (c) { return /^#[0-9a-f]{6}$/i.test(String(c)); }, col = hx(look.color) ? look.color : paper, mcol = mst && hx(mst.color) ? mst.color : paper; if (!mst) return ovCell("Paper", "look.color", col, "", null); return ovCell("Paper", "look.color", mst.ownC ? col : mcol, mst.name, mst.ownC ? (mst.back[0] === "ptake" ? ["cset", "look.color|" + mcol] : ["follow", "color"]) : null); }
function ovInkCell(path, own, mc, mn) { return ovCell("Text", path, own || mc, mn, own ? [path, ""] : null); }
function ovLinkCell(t) { var o = ovObj(t), own = ovRaw(o, "link.color"), m = ovMaster(t, "link.color"), mc = m.v || (site().colors || {}).ink || "#111111"; return ovCell("Links", t + "ov.link.color", own || mc, m.name, own ? ["ovclr", t + "|link.color"] : null); }
function ovTrace(h) { h = h || ""; var i = h.indexOf("</div></div>"); return i < 0 ? ["", h] : [h.slice(0, i + 12), h.slice(i + 12)]; }
function ovCols(cells, paperRest) { var tr = ovTrace(paperRest); return { col: '<div class="bd-of-c4b is-2x2">' + cells + "</div>" + tr[0], paper: tr[1] }; }
/* ONE LOOK BOX (v295, Walid, 17 Dec, on his mock-up "One look box, every level", https://claude.ai/artifact/1eFoT4KgKdyw72LkDceLX4: "Ok lets apply this to the office now"): the site master, a sheet, a card, a page, a post and each component show their look in one box. Icons at its head, one group shown at a time; the chosen icon widens and carries its name; the box eases to that group's height. The icon he is on carries across levels (U.lookG); where a level has no such group the box opens on its first. A lime dot = this level holds a value of its own in that group; on the master a lime number = how many sheets and pages override that group, listed at the foot of the group. No Own look pill and no fold: the dots say what is own */
var LB_I = { col: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h8"/>', type: '<path d="M5 6h14M12 6v13M9 19h6"/>', frame: '<rect x="4" y="5" width="16" height="14" rx="2"/><rect x="8" y="9" width="8" height="6"/>', link: '<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>', mo: '<path d="M4 12h10M10 7l5 5-5 5"/><path d="M19 6v12"/>', pages: '<path d="M7 4h8l4 4v12H7z"/><path d="M15 4v4h4M10 13h6M10 16h4"/>', code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>', blend: '<circle cx="9.5" cy="12" r="5.5"/><circle cx="14.5" cy="12" r="5.5"/>' };
var LB_N = { col: "Colours", type: "Type", frame: "Frame", link: "Links", mo: "Motion", pages: "Pages", code: "Code", blend: "Blend" };
var LB_ORD = ["col", "type", "blend", "frame", "link", "pages", "mo", "code"];
/* A COMPONENT'S KEYS IN THE BOX'S GROUPS; any other key is Frame */
var LB_KEY = { ink: "col", bg: "col", cardBg: "col", size: "type", lh: "type", tracking: "type", titleSize: "type", metaSize: "type", upper: "type", align: "type", marker: "type", tone: "blend", opacity: "blend", blend: "blend" };
var BLP = null;
function lbp(key, x) { if (BLP && x) BLP.push([key, x]); return x; }
function lbOwn(h) { return /bd-of-from is-own/.test(h || ""); }
/* gs = [[group, html, own (true / false / a count; null = read from the html), foot]] */
function lookBox(gs) {
gs = gs.filter(function (g) { return g && g[1]; });
if (!gs.length) return "";
var cur = gs.some(function (g) { return g[0] === U.lookG; }) ? U.lookG : gs[0][0];
var bar = gs.map(function (g) { var on = g[0] === cur, n = g[2], num = typeof n === "number", own = num ? n > 0 : n == null ? lbOwn(g[1]) : !!n; return '<button type="button" class="bd-of-lbb' + (on ? " is-on" : "") + (own ? " is-own" : "") + '" data-do="lookg" data-v="' + g[0] + '" aria-pressed="' + on + '" aria-label="' + LB_N[g[0]] + (own ? num ? " · " + n + " own" : " · own" : "") + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + LB_I[g[0]] + "</svg><b>" + LB_N[g[0]] + "</b><i" + (num ? ' class="is-n"' : "") + ' aria-hidden="true">' + (num && n ? n : "") + "</i></button>"; }).join("");
var st = gs.map(function (g) { var on = g[0] === cur; return '<div class="bd-of-lbg' + (on ? " is-on" : "") + '" data-g="' + g[0] + '"' + (on ? "" : " inert") + ">" + g[1] + (g[3] || "") + "</div>"; }).join("");
return '<div class="bd-of-card bd-of-lkbox"><div class="bd-of-lbar" role="toolbar" aria-label="Look">' + bar + '</div><div class="bd-of-lbst">' + st + "</div></div>";
}
/* A COMPONENT'S LOOK IN THE BOX: its keys sorted into the groups (a picture: Blend and Frame; a text: Colours and Type); a product's or cart's button under Links */
function elBox(e, btn) { BLP = []; var parts; try { blockLook(e); parts = BLP; } finally { BLP = null; } var G = {}; parts.forEach(function (x) { var g = LB_KEY[x[0]] || "frame"; G[g] = (G[g] || "") + x[1]; }); if (btn) G.link = (G.link || "") + btn; return lookBox(LB_ORD.map(function (g) { return [g, G[g] || ""]; })); }
/* FOLLOWS · MASTER ON THE COMPONENT'S NAME LINE (Walid's comment on the mock-up: "two buttons, lime which says follows, if clicked it toggles to whatever it says when it's unlinked, and next to it is master button … at the end of the component title line"). Follows (lime) unlinks; Unlinked (grey) links again; Master makes this one the master of its kind. On the master itself: a lime Master mark, and the held Apply to all while others differ. Each value of its own still has its reset tag */
function kmBtns(e) {
var kd = e && kmKind(e.type); if (!kd) return "";
var mid = masterId(e.type), one = (NAMES[e.type] || kd[1]).toLowerCase(), many = kd[1].toLowerCase(), b = function (cls, act, t, tip, hold) { return '<button type="button" class="bd-of-kmb' + (cls ? " " + cls : "") + '" data-do="' + act + '"' + (hold ? ' data-hold="' + esc(hold) + '"' : "") + ' title="' + esc(tip) + '" aria-label="' + esc(tip) + '">' + t + "</button>"; };
if (mid === e.id) { var n = kmOthers(e).length; return (n ? b("", "km-all", "Apply to all (" + n + ")", "Hold to give this look to " + n + " more " + (n === 1 ? one : many), "apply this look to " + n + " more " + (n === 1 ? one : many)) : "") + '<span class="bd-of-kmb is-lime is-mark" title="The master of ' + esc(many) + '">Master</span>'; }
if (!mid) return b("", "km-make", "Master", "Make this the master of " + many + ". Nothing else changes.");
return (isUnlinked(e) ? b("", "km-link", "Unlinked", "Stands alone. Tap to link it to the master") : b("is-lime", "km-unlink", "Follows", "Follows the master. Tap to unlink: it keeps this look")) + b("", "km-make", "Master", "Make this the master of " + many + " instead");
}
/* WHO OVERRIDES THE MASTER: the sheets, cards and pages that hold a value of their own, per group of the box */
function lbOver() {
var s = site(), out = { col: [], type: [], frame: [], link: [], pages: [], mo: [] }, add = function (g, n) { if (n && out[g].indexOf(n) < 0) out[g].push(n); }, has = function (o) { return !!o && JSON.stringify(o) !== "{}"; };
(s.sheets || []).forEach(function (k) { var ov = k.ov || {}, lk = ov.link || {}, n = isCardK(k) ? nameOf(page(k.pages[0])) : k.name || "Sheet";
if (k.ink || lk.color || !kFollows(k, "thick")) add("col", n);
if (has(ov.styles)) add("type", n);
if (!kFollows(k, "deco") || !kFollows(k, "edge") || ov.gap != null || ov.space != null || ov.gapM != null || ov.spaceM != null) add("frame", n);
if (Object.keys(lk).some(function (x) { return x !== "color"; }) || k.btn && k.btn.look) add("link", n); });
P().order.forEach(function (id) { var p = page(id); if (!p) return; var ov = p.ov || {}, lk = ov.link || {}, bx = p.box || {}, n = nameOf(p);
if (bx.ink || lk.color) add("col", n);
if (has(ov.styles)) add("type", n);
if (padOwn(bx) || ov.gap != null || ov.space != null || ov.gapM != null || ov.spaceM != null) add("frame", n);
if (Object.keys(lk).some(function (x) { return x !== "color"; }) || bx.btn && bx.btn.look) add("link", n);
if (p.header === true || p.header === false) add("pages", n); });
return out;
}
function lbFoot(L) { return L && L.length ? '<p class="bd-of-lbov">Overridden on ' + L.map(function (x) { return "<b>" + esc(x) + "</b>"; }).join(", ") + "</p>" : ""; }
function lookFold(q) { var L = q.lk; if (L) return lookBox([["col", L.col], ["type", L.type], ["frame", (L.paper || "") + grp("Grid and spacing", (q.cols || "") + (q.pad || "") + (L.grid || "")), q.own && padOwn((page(U.p) || {}).box || {}) ? true : null], ["link", L.links && L.btn ? grp("Links", L.links) + grp("Buttons", L.btn) : L.links || L.btn], ["pages", L.pages], ["mo", L.mo]]); var b = L ? grp("Colours", L.col) + grp("Type", L.type) + grp("Paper", (L.paper || "") + grp("Grid and spacing", (q.cols || "") + (q.pad || "") + (L.grid || ""))) + grp("Links", L.links) + grp("Buttons", L.btn) + grp("Pages", L.pages) + grp("Motion", L.mo) : q.fold ? grp("Paper", q.lookPaper) + grp("Text and buttons", q.style) + grp("Space", q.pad + q.cols) : q.lookPaper + q.style + q.pad; if (!b) return ""; if (!q.fold) return cardH("Look", b + q.cols); var on = lookOpen(); return '<div class="bd-of-card bd-of-fold' + (on ? " is-open" : "") + '"><button class="bd-of-foldb" data-do="lookfold" aria-expanded="' + on + '"><span>Own look</span>' + (q.own ? '<i class="bd-of-fdot" title="It has a look of its own" aria-label="It has a look of its own"></i>' : "") + MS("expand_more") + '</button><div class="bd-of-foldin"' + (on ? "" : " inert") + "><div>" + b + "</div></div></div>"; }
function vhint(t, go, gl) { return '<div class="bd-of-pin"><div class="bd-of-name"><span class="bd-of-hint">' + esc(t) + "</span></div></div><!--/pin-->" + (go ? "" : "<!--hint-->") + (go ? '<section class="bd-of-sec is-tab">' + card(F("&nbsp;", chips(chip("st", go, gl)))) + "</section>" : ""); }
function barHTML() {
var tv = toolView();
if (tv === "none") return "";
/* FLAT IS WHERE PAPER SITS AND HOW IT MOVES: the look, the site, posts and blocks are Window's */
if (tv === "flat" && (U.tab === "posts" || U.tab === "blog" || U.tab === "books" || U.tab === "prods")) return vhint("Posts, books and products are set in Window", "win-edit", "Window");
var r = B(barRows()), h = "";
if (tv === "flat") { var fk = !r.place && !r.marg && U.p && sheetOf(U.p); if (fk) r = B(sheetBar(fk)); if (!r.place && !r.marg) return vhint("Choose a sheet or card"); r = B({ name: r.name, place: r.place, marg: r.marg, tabs: true }); }
/* v288 (Walid: "you had removed the pinning a sheet at a page tool"): since the office opens on the eye, Window keeps a sheet's and a card's Place card (Rotate, Switch, Starts In | Out, Pinned); margins stay Flat's */
else { r.marg = ""; if (U.set && !U.p || U.sk && selK() && !isCardK(selK())) r.end = ""; }
/* RELATED TOOLS SHARE ONE CARD (Walid, 4 Dec: "grouped smartly, relevant to each other"): the look with its padding · where it sits and how it behaves · a blog's own settings · what it holds · its details */
/* THE NAME IS PINNED (Walid, 4 Dec: one window-high panel; the tools between the name and Live scroll): it sits in .bd-of-pin, sticky at the top of the scroller, flush with the first card so the two still read as one */
var withName = function (nm, body) { return '<div class="bd-of-pin">' + nm + "</div><!--/pin-->" + body; };
var list = function (x) { return x ? '<section class="bd-of-sec is-tab">' + x + "</section>" : ""; }, groups = function (q) { return list(addBox(q) + (q.ttl ? '<div class="bd-of-card bd-of-ttlc">' + q.ttl + "</div>" : "") + (q.place + q.marg ? '<div class="bd-of-card is-place has-h"><h3>Place</h3>' + q.place + q.marg + "</div>" : "") + cardH("Content", q.content) + cardH("Layout", q.layout + q.behave) + cardH("Blog", q.blog) + cardH("Paper", q.paper) + lookFold(q) + cardH("", q.details)); }, end = function (x) { return x ? '<div class="bd-of-end">' + x + "</div>" : ""; };
if (r.tabs) {
var paged = !(skOn() && selK()), b = r.blk;
/* A CHOSEN BLOCK COMES FIRST (Walid, 4 Dec: "I can't get into the settings of the links item"): the menu page has no Content tab, so its block's tools were never reached */
/* THE PAGE KEEPS ITS NAME OVER A CHOSEN BLOCK (Walid, 10 Dec: "the name of the page remain with a back button before it to go back to the page settings"): the name bar is a back arrow + the page's name; the block's own name and move arrows open the panel */
if (b) return withName('<div class="bd-of-name">' + (r.name || "") + "</div>", '<section class="bd-of-sec bd-of-blk" data-sec="block">' + b.name + (b.custom || cardH("Content", b.content + b.details) + cardH("Layout", b.layout + b.behave) + b.style) + "</section>") + end(b.end);
/* NO STYLE | CONTENT TABS (Walid's paper artifact, 7 Dec): the tools are the style; what can be added sits in the Add panel (the + of the view bar, drawAdd) */
return (r.name ? withName('<div class="bd-of-name">' + r.name + "</div>", groups(r)) : groups(r)) + end(r.end);
}
/* ONE SECTION ALONE NEEDS NO HEADING OVER ITS LABELS (note 48) */
var nSec = SECS.filter(function (x) { return r[x[0]]; }).length;
SECS.forEach(function (x) { if (r[x[0]]) h += '<section class="bd-of-sec' + (nSec === 1 ? " is-tab" : "") + '" data-sec="' + x[0] + '">' + (nSec > 1 ? "<h3>" + ((r.heads || {})[x[0]] || x[1]) + "</h3>" : "") + r[x[0]] + "</section>"; });
if (r.end) h += '<div class="bd-of-end">' + r.end + "</div>";
/* EVERY PANEL HAS A NAME LINE (Walid, 14 Dec: "we need to have something for visual consistency .. number of posts like 15 posts"): posts, books and products name their count */
if (r.head) h = '<div class="bd-of-pin"><div class="bd-of-name"><span>' + esc(r.head) + "</span></div></div><!--/pin-->" + h;
return h;
}
function barRows() {
var m = mode();
if (U.tab === "posts") return postsBar();
if (U.tab === "blog") return blogBar();
if (U.tab === "books") return booksBar();
if (U.tab === "prods") return prodsBar();
if (U.set && !U.p && !U.pop && setCards(U.set).length) return setBar(U.set);
if (U.sk && !U.el && selK()) return isCardK(selK()) && page(selK().pages[0]) ? cardBar(selK()) : sheetBar(selK());
/* A BLOCK CHOSEN ON THE MAP (Isolate) HAS ITS TOOLS TOO, as in Window */
if (m === "window" || (U.el && page(U.p) && m !== "flat")) return windowBar();
var p = page(U.p), k = selK();
if (p) return p.parent ? postBar(p) : pageBar(p);
if (k) return sheetBar(k);
return B();
}
function sheetBar(k) { MST++; try { return sheetBar0(k); } finally { MST--; } }
function sheetBar0(k) {
/* ONE CHAIN (v228): a sheet's Paper (Colour, Tracing, Decoration, Edge) is its own; what it only passes on from the site (Text colour, Buttons, Padding) is its folded Own look */
var r = B({ name: nameField("Sheet", "sheet.name", k.name || ""), paper: styleFields(sheetLook(k), kSrc(k)), style: kinkField(k) + btnField("kbtn", k.btn && k.btn.look, btnSite(), "Site"), tabs: true });
var dev = phone() ? "phone" : "desktop";
r.pad = padFields("kbox", k.box || {}, srcTag(padOwn(k.box || {}), "Site", "kpadfollow", "kbox"), "Sheet");
r.fold = true; r.own = !!k.ink || !!(k.btn && k.btn.look) || padOwn(k.box || {});
var sct = ctSplit(r.paper), sg = ovCols(ovPaperCell(sheetLook(k), ctMst(sheetLook(k), kSrc(k))) + ovInkCell("kink", k.ink, (site().colors || {}).ink || "#111111", "Site") + ovLinkCell("k"), sct[1]); r.lk = { col: sg.col, type: ovType("k"), paper: sg.paper, grid: ovGrid("k"), links: ovLinks("k"), btn: btnField("kbtn", k.btn && k.btn.look, btnSite(), "Site", "Look"), mo: ovMotion(k) }; r.own = r.own || ovHas(k); r.paper = ""; r.style = "";
r.place = placeFields(k);
/* v177 (Walid, 9 Dec: "rest on desktop and pinned, I think they both mean pinned"): the Screen rests on row is not drawn. Switch puts the other page on the screen, Pinned keeps one there; DO.star is kept */
/* PINNED (Walid's note 57, 3 Dec; was "Always on screen" on each page): the sheet names its two pages; the tapped one always stays on screen, a second tap lets it go. One page on the whole site */
if ((k.pages || []).length === 2) r.place += F("Pinned", seg("pin", E.sheetPin(k) || "", (k.pages || []).map(function (id) { return [id, nameOf(page(id))]; })));
r.end = confirmBtn("dissolve", "Dissolve", "dissolve-yes");
return r;
}
/* THE PAPER RULES (Walid's paper artifact, 7 Dec), on what the engine already does:
ROTATE turns the sheet a quarter round the page on the screen: its hidden page hangs to the right → below → to the left → above (a one-page sheet: the side it leaves by). SWITCH makes the two pages change places on the sheet; the screen stays where it is, so the other page comes onto it (a pinned page stays on the screen and the sheet shifts instead). A SHEET LEAVES THE WAY ITS HIDDEN PAGE HANGS: both write k.edge (phone: k.edgeM) = hangOf(). IN | OUT is what lies on the screen when the site opens: k.rest "open" / "still" = in, "hidden" = out */
/* A CARD'S TOOLS: the page's own (name, padding, columns, title, delete) with the paper's look, margins, place and In | Out from its sheet */
/* A CARD'S BACKDROP: not on a blog card, whose posts lie under it (grid.js paints no Base there) */
/* A SHEET OR CARD HAS A TEXT COLOUR OF ITS OWN (v222); the first swatch gives the site's back */
function kinkField(k) { return FT("Text colour", k.ink ? "" : fromTag("Site"), swatches("kink", k.ink || "", [["kink", "", !k.ink, "def", "Site text", (site().colors || {}).ink || "#111111"]])); }
/* BUTTONS (v225): Fill | Outline | Plain. The site's Buttons card is the master; a sheet or card, a page, a product and a cart can take a look of their own; the master's option (outlined red) gives it back */
var BTNS = [["fill", "Fill"], ["line", "Outline"], ["plain", "Plain"]];
function btnSite() { return (site().btn || {}).look || "fill"; }
function btnOfK(k) { return (k && k.btn && k.btn.look) || btnSite(); }
function btnOfP(p) { var b = p && p.box && p.box.btn; return (b && b.look) || btnOfK(p ? sheetOf(p.parent || p.id) : null); }
/* A PAGE HAS A TEXT COLOUR TOO (v228; the engine read page.box.ink, the office had no tool): it follows its paper, then the site */
function pinkField(p) { var b = p.box || {}, k = sheetOf(p.parent || p.id), mn = k && k.ink ? (isCardK(k) ? "Card" : "Sheet") : "Site", mc = k && k.ink || (site().colors || {}).ink || "#111111"; return FT("Text colour", b.ink ? "" : fromTag(mn), swatches("pink", b.ink || "", [["pink", "", !b.ink, "def", mn, mc]])); }
function btnFrom(p) { var k = p ? sheetOf(p.parent || p.id) : null; return p && p.box && p.box.btn && p.box.btn.look ? "Page" : k && k.btn && k.btn.look ? (isCardK(k) ? "Card" : "Sheet") : "Site"; }
function btnField(act, own, mv, from, label) { return FT(label || "Buttons", own ? "" : fromTag(from), seg(act, own || mv, BTNS, mv)); }
function cardBar(k) {
var p = page(k.pages[0]), r = pageBar(p);
r.lookPaper = "";
r.paper = styleFields(sheetLook(k), kSrc(k));
r.style = kinkField(k) + btnField("kbtn", k.btn && k.btn.look, btnSite(), "Site");
r.own = !!k.ink || !!(k.btn && k.btn.look) || padOwn(p.box || {});
r.place = placeFields(k);
r.cols = pageCols(p);
r.marg = padFields("kmar", k.box || {}, "", "Card", "m");
/* IN A SET: the set owns In | Out; the look follows the set until the card breaks out */
if (k.set) {
var lead = setCards(k.set)[0] === k;
r.place = F(esc(setName(k.set)), prow(chip("set", k.set, MS("layers") + "Open") + (lead ? "" : chip("own", null, MS(k.own ? "link_off" : "link") + (k.own ? "Own" : "Linked"), k.own ? "is-on" : "is-quiet")) + chip("set-leave", null, "Leave")) + '<span class="bd-of-hint">' + (lead ? "The set follows this card's look" : k.own ? "Its look is its own" : "Its look follows the set") + "</span>") + comesIn(k);
if (!lead && !k.own) { r.paper = ""; r.style = ""; }
else if (!lead) r.paper = F("Look", prow(chip("own", null, MS("link") + "Take the set's look"))) + styleFields(sheetLook(k), null, sheetLook(setCards(k.set)[0]));
}
var cct = ctSplit(r.paper); var pl0 = r.lk || {}, cm = k.set && !(setCards(k.set)[0] === k) ? ctMst(sheetLook(k), null, sheetLook(setCards(k.set)[0])) : ctMst(sheetLook(k), kSrc(k)), cg = ovCols((cct[1] ? ovPaperCell(sheetLook(k), cm) : "") + (r.style ? ovInkCell("kink", k.ink, (site().colors || {}).ink || "#111111", "Site") : "") + ovLinkCell("p"), cct[1]); r.lk = { col: cg.col, type: pl0.type, pages: pl0.pages, paper: cg.paper, grid: pl0.grid, links: pl0.links, btn: r.style ? btnField("kbtn", k.btn && k.btn.look, btnSite(), "Site", "Look") : "", mo: ovMotion(k) + (pl0.mo || "") }; if (ovHas(p)) r.own = true; r.paper = ""; r.style = "";
return r;
}
function setBar(id) { MST++; try { return setBar0(id); } finally { MST--; } }
function setBar0(id) {
var c = setCards(id), lead = c[0], r = B({ name: nameField("Set", "setname", setName(id)), style: styleFields(sheetLook(lead)), tabs: true });
r.place = F("Starts", seg("setrest", lead.rest === "hidden" ? "out" : "in", [["in", "In"], ["out", "Out"]])) + F("Cards · " + c.length, prow(c.map(function (k) { var q = page(k.pages[0]); return chip("setcard", q.id, esc(nameOf(q)) + (k.own ? " ·" : ""), "is-quiet"); }).join("")));
r.end = chips(chip("set-off", null, "Dissolve set"));
return r;
}
function prow(x) { return '<div class="bd-of-prow">' + x + "</div>"; }
function hangOf(k) { var ph = phone(); if ((k.pages || []).length < 2) return (ph ? k.edgeM : k.edge) || (ph ? "top" : "left"); var x = E.sheetAx(k, ph) === "x", first = E.layStar(k, ph) === 0; return x ? (first ? "right" : "left") : (first ? "bottom" : "top"); }
function hangSet(k, side, mainId) { var ph = phone(), ax = side === "left" || side === "right" ? "x" : "y", want = side === "right" || side === "bottom" ? 0 : 1;
if ((k.pages || []).length < 2) { if (ph) k.edgeM = side; else k.edge = side; return; }
if (ph) k.axisM = ax; else k.axis = ax;
var ids = E.sheetGeo(kIndex(k), ph).pages.map(function (q) { return q.id; });
if (ids.indexOf(mainId) !== want) { if (!ph) k.pages.reverse(); k.revM = !k.revM; if (!k.revM) delete k.revM; }
if (ph) k.mainM = mainId; else k.main = mainId;
if (ph) k.edgeM = side; else k.edge = side; }
/* A CARD'S PLACE (paper artifact): Starts In | Out, then the four arrows: the way it moves as it comes in (so it hides at the opposite edge) */
function comesIn(k) { return F("Comes in", seg("comes", (phone() ? k.edgeM : k.edge) || "bottom", [["right", "Comes in moving left", "arrow_back"], ["left", "Comes in moving right", "arrow_forward"], ["bottom", "Comes in moving up", "arrow_upward"], ["top", "Comes in moving down", "arrow_downward"]])); }
function placeFields(k, p) { if (isCardK(k)) return F("Starts", seg("rest", k.rest === "hidden" ? "out" : "in", [["in", "In"], ["out", "Out"]])) + comesIn(k);
var two = (k.pages || []).length > 1, dev = phone() ? "phone" : "desktop", side = hangOf(k), W = { right: "to the right", left: "to the left", bottom: "below", top: "above" }[side];
var h = F((p ? "Sheet · " : two ? "Pages · " : "Leaves · ") + dev, prow(chip("turn", null, MS("rotate_right") + "Rotate") + (two ? chip("flip", null, MS("swap_horiz") + "Switch") : "") ) + '<span class="bd-of-hint">' + (two ? "Its other page hangs " + W : "It leaves " + ({ right: "to the right", left: "to the left", bottom: "downwards", top: "upwards" }[side])) + "</span>");
if (!p) h += F("Starts", seg("rest", k.rest === "hidden" ? "out" : "in", [["in", "In"], ["out", "Out"]]));
return h; }
var PADK = ["pt", "pr", "pb", "pl", "ptM", "prM", "pbM", "plM"], MARK = ["mt", "mr", "mb", "ml", "mtM", "mrM", "mbM", "mlM"];
function pageBar(p) {
var k = sheetOf(p.id), r = B({ name: nameField("Page", "page.title", p.title || "", nameOf(p)), tabs: true });
/* LOOK (Walid, 1 Dec): EVERY FIELD SHOWS; EACH ONE SAYS WHETHER IT FOLLOWS THE SHEET (or the site) OR IS THE PAGE'S OWN */
r.lookPaper = styleFields(pageLook(p, k), pageSrc(p));
r.style = pinkField(p) + btnField("pbtn", p.box && p.box.btn && p.box.btn.look, btnOfK(k), k ? (isCardK(k) ? "Card" : "Sheet") : "Site");
/* SPACE: THE PADDING DRAWING, COLUMNS, AND THE MARGINS DRAGGED ON THE MAP */
var cpm = k ? curPM(geo(k), p.id) : null, hasM = !!(cpm && (cpm.l || cpm.r || cpm.t || cpm.b));
r.pad = padFields("pbox", p.box || {}, srcTag(padOwn(p.box || {}), "Site", "padfollow", "pbox"), "Page");
/* v182 (note 87): Rotate and Switch are the sheet's; a page of a sheet no longer repeats them */
r.place = "";
r.cols = pageCols(p);
if (hasM) r.marg += F("Margins", chips(chip("pm0", null, "Clear margins")));
if (!k) r.marg += looseSpace(p);
r.add = addHTML(p);
r.addable = true; r.fold = true; r.own = ["thick", "color", "edge", "deco"].some(function (x) { return pageOwn(p, x); }) || padOwn(p.box || {}) || !!(p.box && (p.box.ink || p.box.btn)) || !!(isBlog(p) && p.titleMode);
/* NO TYPE SWITCH (Walid on the replica, 4 Dec): a page becomes a blog or a library by adding the Blog or Library block from Content */
/* note 117 (15 Dec, Walid: "Goes inside own look"): the title follows the site, so it is one of the page's own looks, first in Text and buttons; a title of its own marks the fold */
r.style = headField(p) + r.style; if (p.header === true || p.header === false) r.own = true;
/* "Its posts come in" is gone (4 Dec): Motion · Stacks on the site sets it */
/* THE BLOG CARD IS GONE (Walid, 14 Dec: "First one should in the posts tools not blog page ..second one say as site which means there's a master setting which means this should be on own look"): its posts' arrows and details are in the posts tools, the title mode follows the site so it lies in Own look */
var ptl = headField(p);
if (isBlog(p)) ptl += F("Its title shows", seg("pset", "titleMode=" + (p.titleMode || ""), [["titleMode=", "As the site"]].concat(HEADS.concat(leadPg(p) ? [["path", "Breadcrumbs"]] : []).map(function (x) { return ["titleMode=" + x[0], x[1]]; }))));
var pct = ctSplit(r.lookPaper), pk0 = sheetOf(p.parent || p.id), pmn = pk0 && pk0.ink ? (isCardK(pk0) ? "Card" : "Sheet") : "Site", pmc = pk0 && pk0.ink || (site().colors || {}).ink || "#111111", pli = leadVal(p, function (l) { return (l.box || {}).ink; }); if (pli) { pmc = pli.v; pmn = pli.name; } var pg0 = ovCols((pct[1] ? ovPaperCell(pageLook(p, sheetOf(p.id)), pageSrc(p).master()) : "") + ovInkCell("pink", (p.box || {}).ink, pmc, pmn) + ovLinkCell("p"), pct[1]); r.lk = { col: pg0.col, type: ovType("p"), pages: ptl, paper: pg0.paper, grid: ovGrid("p"), links: ovLinks("p"), btn: btnField("pbtn", p.box && p.box.btn && p.box.btn.look, btnOfK(k), k ? (isCardK(k) ? "Card" : "Sheet") : "Site", "Look"), mo: ovPostsIn(p) }; if (ovHas(p)) r.own = true; r.lookPaper = ""; r.style = "";
r.details = F("Description", txt("page.desc", p.desc || "", "For Google and link previews", true)) + addrField(p);
/* LINK ONLY (30 Dec): off the paper, out of every other page, hidden from search; reached by its address. Not for a page that shares a sheet or the page the site opens on */
if (p.unlisted || ((!k || isCardK(k)) && p.id !== site().home)) r.details += F("Link only", seg("linkonly", p.unlisted ? "1" : "0", [["0", "Off"], ["1", "On"]]));
var np = isBlog(p) ? posts(p.id).length : 0;
r.end = confirmBtn("del", isBlog(p) ? (np ? "Delete blog and " + np + (np === 1 ? " post" : " posts") : "Delete blog") : "Delete page", "del-yes");
return r;
}
/* COLUMNS: THE SITE'S (site.layout) OR A PAGE'S OWN (page.ownLayout + page.colset), AS THE ENGINE'S "Columns & grid" WRITES THEM */
function colsOf(who) { if (who === "site") return site().layout; var p = page(U.p); return p && p.ownLayout ? p.colset : null; }
function colsCtl(who, L) {
var h = "", ph = phone();
if (!ph) {
h += F("Text columns", seg("cols-n", who + "|" + L.cols, [1, 2, 3].map(function (n) { return [who + "|" + n, String(n)]; })));
/* "Sits" is gone (4 Dec): the four padding gauges decide it */
if (L.cols !== 1) h += F("Widths", seg("colspans", who + "|" + L.spans.join("-"), E.SPAN_PRESETS[L.cols].map(function (sp) { return [who + "|" + sp.join("-"), sp.join(" · ")]; }))) + F("Gap", num("col." + who + ".gutter", L.gutter, 0, 120));
} else if (L.cols < 2) h += "";
else h += F("Text columns · phone", seg("cols-m", who + "|" + (L.colsM || 1), [[who + "|1", "1"], [who + "|2", "2"]])) + (L.colsM === 2 ? F("Gap · phone", num("col." + who + ".gutterM", L.gutterM, 0, 120)) : "");
return h;
}
function pageCols(p) {
if (isFrame(p) || !E.isMaster(p)) return "";
var own = !!p.ownLayout, L = E.lay(p), n = phone() ? (L.cols > 1 ? L.colsM || 1 : 1) : L.cols;
var by = p.parent && site().postLayout ? "Posts" : "Site";
var h = F("Text columns", seg("cols-own", own ? "own" : "site", [["site", by + " · " + n], ["own", "Own"]]));
return h + (own && p.colset ? colsCtl("page", p.colset) : "");
}
/* PADDING: SPACE INSIDE THE PAGE (page.box pt/pr/pb/pl: a number = px, 10% = of the window) OR INSIDE THE SHEET'S PAPER (sheet box p*, px); ON A PHONE A BLANK FOLLOWS THE DESKTOP */
/* SPACE (Walid, 1 Dec): THE PAPER DRAWN WITH ITS FOUR SIDES; EACH NUMBER IS TYPED, OR DRAGGED UP / DOWN WITH A FINGER */
/* A NUMBER IS A GAUGE (Walid's picture, 4 Dec): a small name, the number large, and beside it a thin upright bar with a tick at its value. The whole gauge is dragged up and down to change it (SCRUB); the number can still be typed */
var GMAX = 120;
function gat(v, max) { return Math.max(0, Math.min(100, Math.round((parseFloat(v) || 0) / (max || GMAX) * 100))); }
function gcell(name, input, v, max) { return '<div class="bd-of-g" data-gmax="' + (max || GMAX) + '" style="--of-at:' + gat(v, max) + '%"><span class="bd-of-gl">' + esc(name) + "</span>" + input + '<i class="bd-of-gv" aria-hidden="true"></i></div>'; }
function gnum(name, set, v, ph, max) { return amtF(name, set, v, parseFloat(ph) || 0, 0, max || GMAX); return gcell(name, '<input type="text" inputmode="decimal" class="bd-of-in bd-of-boxn' + (v != null && v !== "" ? " is-own" : "") + '" data-set="' + set + '" value="' + esc(v == null ? "" : v) + '" placeholder="' + esc(parseFloat(ph) || 0) + '" aria-label="' + esc(name) + '">', v == null || v === "" ? ph : v, max); }
/* FOUR GAUGES AND A LOCK (Walid, 4 Dec): two to a row, the lock between the rows; while it is on, a change to one gauge is written to all of them (lockSet) */
function gsLock(cells) { return '<div class="bd-of-amts">' + cells.join("") + "</div>"; var on = !!U.plock; return '<div class="bd-of-gs' + (on ? " is-lock" : "") + '">' + cells.slice(0, 2).join("") + '<button class="bd-of-glock' + (on ? " is-on" : "") + '" data-do="plock" aria-pressed="' + on + '" aria-label="Move them all together" title="Move them all together">' + MS(on ? "lock" : "lock_open") + "</button>" + cells.slice(2).join("") + "</div>"; }
function lockSet(n, v) { var gs = n.closest(".bd-of-gs.is-lock"); if (!gs) return; gs.querySelectorAll(".bd-of-boxn").forEach(function (o) { if (o === n) return; o.value = v; o.classList.add("is-own"); var g = o.closest(".bd-of-g"); if (g) g.style.setProperty("--of-at", gat(v === "" ? o.placeholder : v, +g.getAttribute("data-gmax")) + "%"); setPath(o.getAttribute("data-set"), v); }); }
function padFields(root, b, tag, inner, pre) {
/* v198 (Walid's note 92, 10 Dec): PADDING WORKS LIKE TRACING — each side a strip 0 … 120 px: the master's value a red tag on top (fixed), this one's value the arrow under the strip with its number; following = framed red; the lock moves all four; the refresh circle on the label line gives them back */
var ph = phone(), M = ph ? "M" : "", P = pre || "p", mst = !!tag, on = !!U.plock;
var n = function (x) {
var key = P + x[0] + M, dv = b[P + x[0]], own = b[key] != null && b[key] !== "";
/* v223 (Walid, 12 Dec: "padding … shows the red master mark as 0 if the padding is actually inherited from the site padding which is 50"): a page with no padding of its own takes the site's (site.mt / mr / mb / ml, phone mtM …), so that is its master */
/* v228: PADDING RUNS SITE → PAPER → PAGE. A page's master is its sheet's padding where the sheet holds one, else the site's; a sheet's master is the site's. The red tag names the nearest holder */
var chain = (inner === "Page" || inner === "Sheet") && P === "p", sm = chain ? site()["m" + x[0] + M] != null && site()["m" + x[0] + M] !== "" ? site()["m" + x[0] + M] : site()["m" + x[0]] : null, mN = tagName(tag);
if (inner === "Page" && P === "p" && U.p) { var pk = sheetOf(U.p), kb = pk && !isCardK(pk) && pk.box || {}, kv = ph && kb["p" + x[0] + "M"] != null && kb["p" + x[0] + "M"] !== "" ? kb["p" + x[0] + "M"] : kb["p" + x[0]]; if (kv != null && kv !== "") { sm = kv; mN = "Sheet"; } }
if ((inner === "Page" || inner === "Post") && P === "p" && leadPg(page(U.p))) { var lp = leadVal(page(U.p), function (l) { var lb = l.box || {}; return ph && !ovBlank(lb["p" + x[0] + "M"]) ? lb["p" + x[0] + "M"] : lb["p" + x[0]]; }); if (lp) { sm = lp.v; mN = lp.name; } }
var pv = ph && dv != null && dv !== "" ? dv : sm != null && sm !== "" ? String(sm) : "0", v = own ? b[key] : pv, num = Math.max(0, Math.min(GMAX, Math.round(parseFloat(v) || 0))), mv = Math.max(0, Math.min(GMAX, Math.round(parseFloat(pv) || 0)));
return amtF(x[1], root + "." + key, own ? b[key] : "", mv, 0, GMAX, { m: mst ? mv : null, mName: mN, fol: mst && !own, label: x[1] + (P === "m" ? " margin" : " padding") });
};
var lock = '<button class="bd-of-glock' + (on ? " is-on" : "") + '" data-do="plock" aria-pressed="' + on + '" aria-label="Move them all together" title="Move them all together">' + MS(on ? "lock" : "lock_open") + "</button>";
var h = '<div class="bd-of-pads' + (on ? " is-lock" : "") + '">' + [["t", "Top"], ["r", "Right"], ["b", "Bottom"], ["l", "Left"]].map(n).join("") + "</div>";
var back = /is-back/.test(tag || "") ? tag : "", off = "";
return '<div class="bd-of-f bd-of-padf' + off + '"><label class="has-src"><span>' + (P === "m" ? "Margins" : "Padding") + "</span>" + lock + back + "</label>" + h + "</div>";
}
/* A LOOSE PAGE (on no sheet) LIES ON THE SITE'S BACKDROP: ITS MARGINS MAKE IT ANY SIZE, THE BACKDROP COLOUR SHOWS AROUND IT */
var MARK4 = ["mt", "mr", "mb", "ml", "mtM", "mrM", "mbM", "mlM"];
function looseSpace(p) {
var b = p.box || {}, own = MARK4.some(function (x) { return b[x] != null && b[x] !== ""; });
/* v294 (Walid, 17 Dec: "remove the back drop picker i dont get why its there"): it was the site's Base colour again (site.backdrop), which the tree's Base row and the site Colours already set */
return padFields("pbox", b, own ? srcTag(true, "Window", "mfollow", "") : "", "Backdrop", "m");
}
function padOwn(b) { return PADK.some(function (x) { return b[x] != null && b[x] !== ""; }); }
/* ADDRESS (details) AND TITLE AT THE TOP (behaviour): THE SAME FOR EVERY PAGE AND POST */
function addrField(p) { return p.slug !== "" ? F("Address", '<div class="bd-of-addr"><span>/</span>' + txt("page.slug", p.slug || "", "address") + "</div>") : ""; }
/* A PAGE'S TITLE FOLLOWS THE SITE'S (Walid, 4 Dec: "inherited from the master, but a page can break out and take its own"): the same Off / On and Top / Bottom buttons, with the master tag; grey while it follows */
function headField(p) { var st = site(), own = p.header === true || p.header === false, on = own ? p.header : !!st.header, at = (own ? p.titleAt : st.titleAt) === "bottom" ? "bottom" : "top", mo = !!st.header, ma = st.titleAt === "bottom" ? "bottom" : "top";
return '<div class="bd-of-f bd-of-ttl"><label class="has-src"><span>Title</span>' + (own ? srcTag(true, "the site", "hfollow", "header") : fromTag("Site")) + '</label><div class="bd-of-tpair">' + seg("ptitle", on ? "1" : "0", [["0", "Off"], ["1", "On"]], own ? (mo ? "1" : "0") : (on ? "1" : "0")) + (on ? seg("pset", "titleAt=" + at, [["titleAt=top", "Top"], ["titleAt=bottom", "Bottom"]], own ? "titleAt=" + ma : "titleAt=" + at) : "") + "</div></div>"; }
function postBar(p) {
var sib = posts(p.parent), i = sib.indexOf(p);
var r = B({ name: nameField("Post", "page.title", p.title || "", nameOf(p)), tabs: true });
r.style = styleFields(pageLook(p, null), pageSrc(p));
r.pad = padFields("pbox", p.box || {}, srcTag(padOwn(p.box || {}), "All posts", "padfollow", "pbox"), "Post");
r.addable = true; r.fold = true; r.own = ["thick", "color", "edge", "deco"].some(function (x) { return pageOwn(p, x); }) || padOwn(p.box || {});
r.cols = pageCols(p);
r.add = addHTML(p);
/* v299 (Walid, 18 Dec: "Do what's not done"): a post has the page's groups: Text and Links colour beside Paper, Type, Links and Buttons. A post lies in its blog's stack, outside every sheet, so what it follows is the site */
var qli = leadVal(p, function (l) { return (l.box || {}).ink; }) || { v: (site().colors || {}).ink || "#111111", name: "Site" }, qlb = leadVal(p, function (l) { return l.box && l.box.btn && l.box.btn.look; }) || { v: btnOfK(null), name: "Site" }; var qct = ctSplit(r.style); var qg = ovCols((qct[1] ? ovPaperCell(pageLook(p, sheetOf(p.id)), pageSrc(p).master()) : "") + ovInkCell("pink", (p.box || {}).ink, qli.v, qli.name) + ovLinkCell("p"), qct[1]); r.lk = { col: qg.col, type: ovType("p"), pages: headField(p), paper: qg.paper, grid: ovGrid("p") + looseSpace(p), links: ovLinks("p"), btn: btnField("pbtn", p.box && p.box.btn && p.box.btn.look, qlb.v, qlb.name, "Look") }; if (ovHas(p) || (p.box && (p.box.ink || p.box.btn))) r.own = true; /* v294 (Walid, 17 Dec: "place the margin inside own look"): a post's margins are in Own look › Paper › Grid and spacing, after its padding */ if (MARK4.some(function (x) { var b = p.box || {}; return b[x] != null && b[x] !== ""; })) r.own = true; r.style = ""; if (p.header === true || p.header === false) r.own = true;
r.details = F("Heading", txt("page.h1", p.h1 || "", p.title || "", true));
r.details += F("Date", '<input type="date" class="bd-of-in" data-set="page.date" value="' + esc(p.date || "") + '">');
r.details += F("Short text", txt("page.excerpt", p.excerpt || "", "On the card", true));
r.details += F("★ Featured", seg("feat", p.featured ? "1" : "0", [["0", "Off"], ["1", "On"]]));
r.details += F("Card image", chips(p.cover && (p.cover.assetId || p.cover.file) ? '<span class="bd-of-cell"><img src="' + esc(E.imgSrc(p.cover, "edit")) + '" alt=""><button data-do="cover-del" data-hold="remove the card image" aria-label="Remove the card image">✕</button></span>' : chip("cover-pick", null, "Own image")));
r.details += addrField(p);
r.details += F("Order", '<div class="bd-of-seg"><button data-do="post-move" data-v="-1"' + (i > 0 ? "" : " disabled") + ' aria-label="Move up" title="Move up">' + MS("arrow_upward") + '</button><button data-do="post-move" data-v="1"' + (i < sib.length - 1 ? "" : " disabled") + ' aria-label="Move down" title="Move down">' + MS("arrow_downward") + "</button></div>");
r.end = confirmBtn("del", "Delete post", "del-yes");
return r;
}
function postsBar() {
var b = page(U.blog);
if (!b) return B();
var pn = posts(b.id).length;
/* POSTS ARE PAPER (Walid, 7 Dec: a post slid up over the one before with nothing behind it): every post has a ground, the site's Paper unless a colour is chosen here (site.postBox.sheetBg, all blogs) */
var pbg = (site().postBox || {}).sheetBg || ""; if (pbg === "none") pbg = "";
/* WHAT EVERY POST SHOWS (Walid's note 74, 9 Dec): word count, read time and the back link each on or off (every post's Post info block of this blog), and the next post link at the end of a post: on or off (site.postArrows.on + this blog's postArrows), where it sits, arrows or a word, and the word itself (a symbol will do) */
var ps = posts(b.id), infos = [], pa = Object.assign({}, E.POST_ARROWS_DEF || {}, site().postArrows || {}), paOn = !!pa.on && b.postArrows !== false;
ps.forEach(function (q) { (q.els || []).forEach(function (e) { if (e.type === "postinfo") infos.push(e); }); });
var itog = function (k, label) { var on = infos.length > 0 && infos.every(function (e) { return k === "date" ? !!e.props[k] : e.props[k] !== false; }); return F(label, onOff("pinfo", k + "=0", k + "=1", on)); }, itogOld = function (k, label) { var on = infos.length > 0 && infos.every(function (e) { return k === "date" ? !!e.props[k] : e.props[k] !== false; }); return '<button class="bd-of-tog' + (on ? " is-on" : "") + '" data-do="pinfo" data-v="' + k + "=" + (on ? 0 : 1) + '" aria-pressed="' + on + '"' + (infos.length ? "" : " disabled") + "><span>" + label + '</span><i class="bd-of-tgi" aria-hidden="true"></i></button>'; };
/* ONE BUTTON EACH (Walid, 14 Dec: "a toggle button per each item not on and off"): the same chips as a post grid's "Each card shows" */
var ion = function (k) { return infos.length > 0 && infos.every(function (e) { return e.props[k] !== false; }); }, ichip = function (act, k, on, label) { return '<button class="bd-of-chip ' + (on ? "is-on" : "is-quiet") + '" data-do="' + act + '" data-v="' + k + "=" + (on ? 0 : 1) + '" aria-pressed="' + on + '">' + label + "</button>"; };
var shows = F("Each post shows", chips(ichip("pinfo", "words", ion("words"), "Word count") + ichip("pinfo", "time", ion("time"), "Read time") + ichip("pinfo", "back", ion("back"), "Back link") + ichip("bflag", "postInfo", b.postInfo !== false, "Post details") + ichip("parr", "on", paOn, "Next post link")));
if (paOn) shows += F("Next post", seg("parr", "look=" + (pa.look === "text" ? "text" : "arrows"), [["look=arrows", "Arrows"], ["look=text", "Word"]])) + F("Align", seg("parr", "align=" + (pa.align || "left"), [["align=left", "Left"], ["align=center", "Centre"], ["align=right", "Right"]])) + (pa.look === "text" ? F("Word", txt("parrows.nextLabel", pa.nextLabel == null ? "" : pa.nextLabel, "Next, or a symbol: →")) : "");
/* v303 (Walid: "a back link before each blog title that is breadcrumbs"): how this blog's posts are titled; blank follows the site's Post title shows */
shows += F("Post title shows", seg("bset", "postTitleMode=" + (b.postTitleMode || ""), [["postTitleMode=", "As the site"]].concat(HEADS.concat([["path", "Breadcrumbs"]]).map(function (x) { return ["postTitleMode=" + x[0], x[1]]; }))));
return B({ head: pn + (pn === 1 ? " post" : " posts"), heads: { style: "Paper" }, style: F("Colour", swatches("site.postBg", pbg, [["site.postBg", "", !pbg, "def", "Site paper", (site().colors || {}).page || "#ffffff"]])), content: F("Posts", itemList("posts:" + b.id, ps.map(function (q) { return ["page", q.id, q.h1 || q.title || "Untitled", false, ""]; }), '<button class="bd-of-chip" data-do="add-post" data-v="' + b.id + '"><span class="bd-of-plus" aria-hidden="true">+</span>post</button>')) + shows });
}
/* ONE PRODUCT'S FIELDS: the same in the product block's tools and in the Products list (v220) */
function prodFields(sp) {
var h = "", shp = E.shopOf();
var pdv = phone() ? "phone" : "desktop", pM = phone() ? "M" : "", pk = "shop." + sp.id + ".", pszs = E.shopSizes(sp), live = shopLive(sp.id);
h += F("Name", txt(pk + "title", sp.title || "", "Product name", true));
h += F("Price · " + esc(shp.currency), txt(pk + "price", sp.price == null ? "" : sp.price, "0"));
h += F("Words", '<textarea class="bd-of-in is-wide" data-set="' + pk + 'text" rows="5" placeholder="What it is, what it is made of">' + esc(sp.text || "") + "</textarea>");
h += F("Sizes", txt(pk + "sizes", sp.sizes || "", "S, M, L, XL · blank = one size", true));
h += '<div class="bd-of-stock">'; (pszs.length ? pszs : ["-"]).forEach(function (z) {
var lv = live && live.left && live.left[z] != null && String((live.stockAt || {})[z] || "") === String((sp.stockAt || {})[z] || "0") ? live.left[z] : null;
h += F("In stock" + (z === "-" ? "" : " · " + esc(z)), txt("shopstock." + sp.id + "." + z, (sp.stock || {})[z] == null ? "" : (sp.stock || {})[z], "not counted") + (lv != null ? '<span class="bd-of-left">' + lv + " left now</span>" : ""));
}); h += "</div>";
h += F("Pictures", chip("pick", "shop:" + sp.id, "Add images")) + F("&nbsp;", '<span class="bd-of-strip">' + (sp.items || []).map(function (it) { return '<span class="bd-of-cell"><img src="' + esc(E.imgSrc(it, "edit")) + '" alt=""><button data-do="prod-img-del" data-v="' + sp.id + "|" + it.id + '" data-hold="remove this image" aria-label="Remove this image">✕</button></span>'; }).join("") + "</span>");
return h;
}
function prodsBar() {
var shp = E.shopOf(), L = shp.products, sp = U.prod ? E.shopProd(U.prod) : null, i = sp ? L.indexOf(sp) : -1, r = B();
r.head = L.length + (L.length === 1 ? " product" : " products");
r.content = F("Products", itemList("prods", L.map(function (x) { return ["prod", x.id, x.title || "Product", sp === x, ""]; }), chip("prod-add", null, PLUS + "product")));
if (sp) { r.content += prodFields(sp); r.details = F("Order", updown("prod-move", i, L.length)); r.end = chips(chip("prod-del", sp.id, "Remove product", "is-quiet is-red")); }
return r;
}
function booksBar() {
var q = page(U.p), e = libEl(q);
if (!e) return B();
var bks = e.props.items || [], b = bks[U.item], r = B();
r.head = bks.length + (bks.length === 1 ? " book" : " books");
r.content = F("Books", itemList("books:" + e.id, bks.map(function (x, n) { return ["book", n, x.title || "Untitled", n === U.item, x.author || ""]; }), chip("item-add", null, PLUS + "book") + chip("pick", e.id, PLUS + "books from pictures")));
if (b) {
r.content += F("Cover", chip("cover", null, b.assetId || b.src ? "Replace" : "Choose"));
r.details = F("Title", txt("item.title", b.title || "", "Title")) + F("Author", txt("item.author", b.author || "", "Author")) + F("Few words", txt("item.note", b.note || "", "A line shown on the tracing sheet")) + F("Link", txt("item.href", b.href || "", "https://", true)) + F("Topics", txt("item.topics", (b.topics || []).join(", "), "Art, Poetry")) + F("Order", updown("item-move", U.item, bks.length));
r.end = chips(chip("item-del", null, "Remove book", "is-quiet is-red"));
}
r.behave = F("Titles under covers", onoff("titles", e.props.titles, false)) + F("Topic filter", onoff("filters", e.props.filters, true)) + libTopicsField(e);
/* THE TRACING SHEET IS SWITCHED HERE TOO (Walid, 14 Dec): the same switch as in the library block's tools */
r.behave += F("Tracing sheet", seg("prop", "sheet=" + (e.props.sheet === "always" ? "always" : e.props.sheet && e.props.sheet !== "0" ? "1" : "0"), [["sheet=0", "Off"], ["sheet=1", "On tap"], ["sheet=always", "Always"]]));
return r;
}
function blogBar() {
var s = site(), a = s.postArrows || {}, go = s.postGo || {}, dev = phone() ? "phone" : "desktop";
var h = F("Arrows on posts", seg("arrows", a.on ? (a.look === "arrows" ? "arrows" : "text") : "", [["", "Off"], ["arrows", "Arrows"], ["text", "Words"]]));
h += F("Blog title shows", seg("bloghead", s.blogHead || "both", HEADS));
h += F("Post title shows", seg("posthead", s.postHead || "both", HEADS));
/* v189: a blog that is a card always leaves by its own side, so the row is drawn only when a blog lies on a sheet */
if (P().order.map(page).some(function (q) { var k = q && isBlog(q) && sheetOf(q.id); return !!k && !isCardK(k); })) h += F("A post opens · the sheet goes · " + dev, seg("postgo", (phone() ? go.sideM || go.side : go.side) || "", [["", "Its own way"]].concat(SIDES)));
return B({ behave: h, content: F("&nbsp;", '<button class="bd-of-chip is-quiet" data-do="add-post"><span class="bd-of-plus" aria-hidden="true">+</span>post</button>') });
}
function siteBar(tab) {
var s = site(), st = s.styles || {}, b = st.body || {}, hd = st.heading || {}, L = s.layers || {}, c = s.colors || {};
var dev = phone() ? "phone" : "desktop", r = B({ name: nameField("Site", "site.name", s.name || "") });
if (tab === "type" || tab === "links") {
/* ONE TYPE CARD (Walid's picture, 4 Dec): Text, a hairline, Headings, a hairline, Links. Links is two halves: the underline (tap its name to change it: none, line, dotted, dashed; it is drawn under the link icon) with its thickness, and what happens on hover (tap to change) with the gap */
var lk = s.link || {}, line = lk.line || (s.link ? "line" : "") || "line", LN = ["none", "line", "dotted", "dashed"], LNN = { none: "No line", line: "Underline", dotted: "Dotted", dashed: "Dashed" }, HV = ["none", "dim", "line"], HVN = { none: "No hover", dim: "Fades", line: "Line" };
var th = parseFloat(lk.thick) || 1, gp = parseFloat(lk.gap == null || lk.gap === "" ? 3 : lk.gap) || 0, hv = lk.hover || "none";
var arr = function (act, up, dn, name) { return '<span class="bd-of-rarr"><button data-do="' + act + '" data-v="' + up + '" aria-label="' + name + ' up">▲</button><button data-do="' + act + '" data-v="' + dn + '" aria-label="' + name + ' down">▼</button></span>'; };
/* THREE SETTINGS SIDE BY SIDE (Walid's note 82, 9 Dec): Underline with its thickness under it, Gap with its px under it, Hover with what it does under it. A tap on Underline's value name changes the line (underline, dotted, dashed, none); a tap on the hover's changes it (none, fades, line) */
var lcell = function (name, sub) { return '<div class="bd-of-rlk is-3"><div><span class="bd-of-rlcap">' + name + "</span>" + sub + "</div></div>"; };
var links = F("Underline", seg("lnk", "line=" + line, [["line=none", "None"], ["line=line", "Solid"], ["line=dotted", "Dotted"], ["line=dashed", "Dashed"]])) + (line === "none" ? "" : '<div class="bd-of-amts">' + amtF("Thickness", "link.thick", lk.thick == null ? "" : lk.thick, 1, 1, 4) + amtF("Gap", "link.gap", lk.gap == null ? "" : lk.gap, 3, 0, 12) + "</div>") + F("Hover", seg("lnk", "hover=" + hv, [["hover=none", "None"], ["hover=dim", "Fade"], ["hover=line", "Line"]])), linksOld = '<div class="bd-of-rlinks is-3">' + lcell("Underline", '<div class="bd-of-rlsub">' + (line === "none" ? "" : "<b>" + th + "</b><span>px</span>" + arr("lnk", "thick=" + Math.min(3, th + 1), "thick=" + Math.max(1, th - 1), "Thickness")) + '</div><button class="bd-of-rlname" data-do="lnk" data-v="line=' + LN[(LN.indexOf(line) + 1) % 4] + '" aria-label="Line: ' + LNN[line] + '. Tap to change">' + { none: "None", line: "Solid", dotted: "Dotted", dashed: "Dashed" }[line] + "</button>") + lcell("Gap", '<div class="bd-of-rlsub"><b>' + gp + "</b><span>px</span>" + arr("setv", "link.gap=" + (gp + 1), "link.gap=" + Math.max(0, gp - 1), "Gap") + "</div>") + lcell("Hover", '<button class="bd-of-rlname" data-do="lnk" data-v="hover=' + HV[(HV.indexOf(hv) + 1) % 3] + '" aria-label="Hover: ' + HVN[hv] + '. Tap to change">' + { none: "None", dim: "Fade", line: "Line" }[hv] + "</button>") + "</div>";
r.heads = { style: "Type" };
/* LINKS HAVE THEIR NAME, CASE AND COLOUR (Walid's note 70, 9 Dec): the head reads Links with the letter case tags (as typed, capitals, lower case, each word capitalised: site.link.textCase), then the colour (the link swatch = as the text), then the line and the hover as before */
var lcs = lk.textCase === "uppercase" || lk.textCase === "capitalize" ? lk.textCase : "none", LCASES = [["none", "Aa", "As typed"], ["uppercase", "AA", "Upper"], ["capitalize", "Ab", "Title"]];
var lhead = '<div class="bd-of-rhead is-plain"><div class="bd-of-rl"><span class="bd-of-rsub">Links</span></div></div>' + F("Letters", seg("lnk", "textCase=" + lcs, LCASES.map(function (c2) { return ["textCase=" + c2[0], c2[1], ""]; }))), lheadOld = '<div class="bd-of-rhead"><div class="bd-of-rl"><span class="bd-of-font is-label">Links</span></div><div class="bd-of-rr"><div class="bd-of-rtags">' + LCASES.map(function (c2) { return '<button class="bd-of-rtag' + (lcs === c2[0] ? " is-on" : "") + '" data-do="lnk" data-v="textCase=' + c2[0] + '" aria-label="' + c2[2] + '" title="' + c2[2] + '">' + c2[1] + "</button>"; }).join("") + '</div><span class="bd-of-rsub">' + LCASES.filter(function (c2) { return c2[0] === lcs; })[0][2] + "</span></div></div>";
r.style = typeGlobal(dev); /* v287: one global size, colour and scale; the three roles fold under it */ /* v279 (Walid, 15 Dec: "we just need text heading and small … dont fold small"): three roles, Small as plain as the other two */
if (tab === "links") { r.heads = { style: "" }; /* note 127 (Walid, 15 Dec: "No need for links and buttons label"): Links and Buttons are the card's two names */ r.style = grp("Links", F("Letters", seg("lnk", "textCase=" + lcs, LCASES.map(function (c2) { return ["textCase=" + c2[0], c2[1], ""]; }))) + links) + grp("Buttons", B(siteBar("buttons")).behave); } /* v279: the links' colour is a swatch of Colours */
}
if (tab === "colours") r.heads = { style: "Colours" };
/* COLOURS (Walid on the replica, 4 Dec): four swatches two to a row, Base · Paper · Lines · Text (Paper = the colour of sheets, loose pages and stacks); a tap opens the colour wheel */
if (tab === "colours") r.style = '<div class="bd-of-c4b is-2x2">' + [["Paper", "color.page", c.page || "#ffffff"], ["Text", "color.ink", c.ink || "#111111"], ["Base", "site.backdrop", s.backdrop || "#ffffff"], ["Links", "link.color", (s.link || {}).color || c.ink || "#111111"]].map(function (x) { return '<div class="bd-of-c1"><span class="bd-of-al">' + x[0] + "</span>" + colOne(x[1], x[2], x[0] + " colour") + "</div>"; }).join("") + "</div>" + '<div class="bd-of-f bd-of-pk"><label class="has-src"><span>Tracing</span></label>' + amt("look.thick", sheetLook(paperM()).thick, 0, 100, { clear: c.page || "#ffffff", label: "Tracing" }) + "</div>"; /* v279 (Walid, 15 Dec: "right under add master tracing ruler for sheets"): the paper master's tracing; every sheet and card that has the same follows it */
if (tab === "paper") {
r.heads = { layout: "Paper" };
/* FOUR SIDES, EACH ITS OWN (wired 7 Dec): site.mt / mr / mb / ml, and on a phone the phone's own (mtM …), which is what the sites read */
var fm = phone() ? "M" : "";
var pml = sheetLook(paperM()); r.layout = FT("Decoration", "", decoPick(pml.deco, c.page || "#ffffff")) + edgeFields(pml) /* v279 (Walid, 15 Dec: "decoration edge and padding should be placed in the site master as well") */ + '<div class="bd-of-grp"><h4>Grid and spacing</h4>' + colsCtl("site", s.layout) + '<div class="bd-of-f bd-of-padf"><label class="has-src"><span>Padding</span><button class="bd-of-glock' + (U.plock ? " is-on" : "") + '" data-do="plock" aria-pressed="' + !!U.plock + '" aria-label="Move them all together" title="Move them all together">' + MS(U.plock ? "lock" : "lock_open") + '</button></label><div class="bd-of-pads' + (U.plock ? " is-lock" : "") + '">' + [["Top", "mt"], ["Right", "mr"], ["Bottom", "mb"], ["Left", "ml"]].map(function (x) { return amtF(x[0], "site." + x[1] + fm, s[x[1] + fm], fm && s[x[1]] != null && s[x[1]] !== "" ? s[x[1]] : 0, 0, 120); }).join("") + "</div></div>"
/* THE GRID'S OWN NUMBERS (v215, Walid: "how do we know the size of margins between items"): the gap between two columns and the space between two components were stored on the site with no tool; they are two strips here, per device */
+ F("Column gap · " + dev, amt("site.gap" + fm, s["gap" + fm], 0, 60, { ph: fm && s.gap != null && s.gap !== "" ? s.gap : 0, label: "Column gap", mst: true }))
+ F("Space between components · " + dev, amt("mspace." + (fm ? "spaceM" : "space"), s.master["space" + fm], 0, 120, { ph: fm && s.master.space != null && s.master.space !== "" ? s.master.space : 0, label: "Space between components", mst: true })) + "</div>";
/* PAGE TITLE (Walid on the replica, 4 Dec): one toggle, and beside it where the title sits, Top | Bottom, greyed while the title is off. Bottom is drawn only: the site has no title-at-the-bottom yet */
/* TITLE (Walid on the replica, 4 Dec): its name, an Off / On button and a Top / Bottom button (dim while off) */
}
if (tab === "pages") {
r.heads = { behave: "Pages" };
r.behave = '<div class="bd-of-f bd-of-ttl"><div class="bd-of-tpair">' + sw("flag.header", s.header ? "on" : "", "", "on", null, "Title") + (s.header ? seg("flag.titleAt", s.titleAt === "bottom" ? "bottom" : "top", [["top", "Top"], ["bottom", "Bottom"]]) : "") /* note 124: Top | Bottom only while the title is on */ + "</div></div>"
/* THE TITLE'S INDENT HAS A TOOL (v270, Walid: "page title styling … in the master site settings so how many columns indentation and up or down"): site.master.headX / headXM, columns from the left of each page, counted in the site's columns (a narrow paper scales it) */
+ (function () { var pm = phone() ? "M" : "", cols = Number(pm ? s.colsM || 4 : s.cols || 12) || 12, v = s.master["headX" + pm]; return F("Title indent · " + (pm ? "phone" : "desktop") + " · columns", amt("mspace.headX" + pm, v, 0, cols - 1, { step: 1, ph: pm && s.master.headX != null && s.master.headX !== "" ? s.master.headX : 0, label: "Title indent", mst: true })); })()
+ F("Image zoom", seg("flag.zoom", s.zoom ? "on" : "", [["", "Off"], ["on", "On"]]));
}
/* v185: THE SITE'S OWN CSS IS A CARD OF THE SITE'S TOOLS (site.css, written into assets/bd.css after the engine's rules): what was hand-written lives in the office */
if (tab === "code") {
r.heads = { details: "Code" };
r.details += F("CSS", '<textarea class="bd-of-in is-wide is-code" data-set="site.css" rows="10" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="/* CSS for the whole site */">' + esc(s.css || "") + "</textarea>");
}
/* BUTTONS ARE THE SITE'S (v228; they sat inside the Products card): every site has the card */
if (tab === "buttons") {
r.heads = { behave: "Buttons" };
r.behave = F("Look", seg("sbtn", btnSite(), BTNS)) + F("Hover", seg("sbtnh", (s.btn || {}).hover || "fade", [["none", "None"], ["fade", "Fade"], ["line", "Line"]])) /* note 125 (Walid, 15 Dec: "Add similar hover state setting for buttons as well"): site.btn.hover, as the links have */ + F("Corners", amt("sbtn.radius", (s.btn || {}).radius == null ? "" : (s.btn || {}).radius, 0, 24, { ph: 0, label: "Button corners", mst: true, step: 1 }));
}
/* COMPONENTS (v228): one folded row per kind that is on the site; it opens the look every block of that kind follows until it has one of its own */
if (tab === "components") {
r.heads = { style: "Components" };
r.style = compRows();
}
if (tab === "motion") {
r.heads = { behave: "Motion" };
var edges = K().map(function (k) { return phone() ? k.edgeM || k.edge : k.edge; });
var same = edges.every(function (x) { return x === edges[0]; }) ? edges[0] : "";
/* MOTION BY WHAT MOVES (Walid on the replica, 4 Dec): sheets, loose pages and stacks (blog pages) each have an in and an out; the direction comes from where a sheet sits, so Towards is gone. Only Sheets · out is wired to the site (L.trans) today: the rest are drawn and kept in U.mo */
/* MOTION (Walid on the replica, 4 Dec): every row is None | Slide; pages and stacks add one arrow that turns the slide's direction a quarter at a time, sheets have no arrow (their direction comes from where they sit). Only Sheets · out is wired to the site (L.trans: none = cut) today: the rest are drawn and kept in U.mo */
var MO = U.mo || (U.mo = {}), ARW = { up: "north", right: "east", down: "south", left: "west" };
/* ONE LINE PER PAPER TYPE (Walid on the replica, 4 Dec): its name, then In and Out side by side; each is one toggle that says Slide (on / off), and for cards and stacks the direction arrow sits on the same mat */
var moCell = function (cap, key, cur) { return '<div class="bd-of-mcell"><span class="bd-of-al">' + cap + "</span>" + seg("motion", key + "=" + (cur !== "none" ? "slide" : "none"), [[key + "=none", "Off"], [key + "=slide", "Slide"]]) + "</div>"; }, moCellOld = function (cap, key, cur, dir, dirs) { var on = cur !== "none", d = dirs ? dirs.split(",") : [], nx = d.length ? d[(d.indexOf(dir) + 1) % d.length] : ""; return '<div class="bd-of-mcell"><span class="bd-of-mcap">' + cap + '</span><div class="bd-of-mbtns2"><button class="bd-of-rtag bd-of-cyc' + (on ? " is-on" : "") + '" data-do="motion" data-v="' + key + "=" + (on ? "none" : "slide") + '" aria-pressed="' + on + '">' + (on ? "Slide" : "Off") + "</button>" + (d.length ? '<button class="bd-of-rtag bd-of-cyc is-next' + (on ? " is-on" : "") + '" data-do="motion" data-v="' + key + "Dir=" + nx + '"' + (on ? "" : " disabled") + ' aria-label="Direction: ' + dir + '. Tap to change">' + MS(ARW[dir]) + "</button>" : "") + "</div></div>"; };
/* ONE BUTTON PER DIRECTION (Walid on the replica, 4 Dec): it steps Off → the first way → the other way; a sheet's steps Off → Slide */
var moRow = function (name, a, b, dirs) { return F(name, '<div class="bd-of-mpair">' + moCell("In", a[0], a[1], a[2], dirs) + moCell("Out", b[0], b[1], b[2], dirs) + "</div>"); };
/* MOTION IS WIRED (Walid, 7 Dec: every tool shown works on the sites). Sheets · out = site.layers.trans; Sheets · in = every sheet's k.arrive; Cards · in / out = every card's k.arrive / k.lv, and their arrow = the edge every card leaves and comes back by; Stacks = how a blog's posts come in (page.postIn). What is read here is what the sites hold */
var KS = K(), plain = KS.filter(function (k) { return !isCardK(k); }), cards = KS.filter(isCardK), blogsM = P().order.map(page).filter(function (q) { return q && q.blog; });
var allM = function (list, f) { return list.length && list.every(f) ? "none" : "slide"; };
var cdir = cards.length ? { top: "up", bottom: "down", left: "left", right: "right" }[(phone() ? cards[0].edgeM : cards[0].edge) || "bottom"] : "down";
var one = function (name, cells) { return F(name, '<div class="bd-of-mpair">' + cells + "</div>"); };
/* note 123 (Walid, 15 Dec: "No need for in and out they both follow the same .. so have sheets and stacks in one row with one toggle slide / off button under each"): one row, a name over one Slide toggle; it writes the way in and the way out together */
var both = function (inOff, outOff) { return inOff && outOff ? "none" : "slide"; };
r.behave = '<div class="bd-of-mpair is-row">' + moCell("Sheets", "sheet", both(allM(plain, function (k) { return k.arrive === "cut"; }) === "none", L.trans === "cut")) + (cards.length ? moCell("Cards", "loose", both(allM(cards, function (k) { return k.arrive === "cut"; }) === "none", allM(cards, function (k) { return k.lv === "cut"; }) === "none")) : "") + (blogsM.length ? moCell("Stacks", "stackIn", allM(blogsM, function (q) { return q.postIn === "cut"; })) : "") + "</div>"
+ F("Speed", slider("site.dur", 200, 1400, parseInt(L.dur, 10) || 700, "Speed", "quick", "slow", 100));
}
/* LIBRARIES (Walid on the replica, 4 Dec): the master every library follows until it is given its own */
if (tab === "libraries") { var lm = (s.blockStyles || {}).library || {}, ltog = function (k2, label, dflt) { var v2 = lm[k2], on2 = v2 == null || v2 === "" ? dflt : v2 === "1" || v2 === 1 || v2 === true; return '<button class="bd-of-tog' + (on2 ? " is-on" : "") + '" data-do="mset" data-v="library.' + k2 + "=" + (on2 ? 0 : 1) + '" aria-pressed="' + on2 + '"><span>' + label + '</span><i class="bd-of-tgi" aria-hidden="true"></i></button>'; }; r.heads = { style: "Libraries" }; r.style = '<div class="bd-of-gs bd-of-c4 is-libm">' + gnum("Corners", "master.library.radius", lm.radius, "0", 60) + ltog("shadow", "Shadow", false) + ltog("filters", "Filter", true) + ltog("titles", "Titles", false) + "</div>"; }
if (tab === "vault") r.heads = { behave: "Vault" };
if (tab === "vault") r.behave = F("&nbsp;", '<div class="bd-of-chips">' + VAULT.map(function (x) { return '<button class="bd-of-chip' + (U.back[x[0]] ? " is-on" : " is-quiet") + '" data-do="vault" data-v="' + x[0] + '">' + esc(x[1]) + "</button>"; }).join("") + "</div>");
return r;
}
/* ONE TEXT ROLE (Text or Headings): its font from a list of faces, each shown in itself; size, line height, spacing; capitals. The engine has two faces (site.sans, site.mono) and each role points at one; picking a face fills the slot this role can have to itself */
/* COMPONENT ROWS (paper artifact: components on the 12 by 12): Fine = the site's own small row; Twelfths = every row at least a twelfth of the window. A switch, never automatic: it moves blocks on the live pages at the next publish. The line under it counts, on the pages drawn so far, the blocks that are shorter than a twelfth now (they grow) */
function rowsField(s) { var tw = V().h / 12, n = 0, m = 0; P().order.forEach(function (id) { var w = wireOf(id); if (!w || !w.els) return; w.els.forEach(function (r) { m++; if (r.h < tw - 0.5) n++; }); });
return F("Component rows", seg("rows12", s.rows12 ? "12" : "fine", [["fine", "Fine · " + (parseInt(s.row, 10) || 0) + " px"], ["12", "Twelfths"]])); }
function fontOfRole(role) { var s = site(), st = s.styles[role] || {}; return st.face || (st.font === "mono" ? s.mono : s.sans) || ""; }
/* ONE GLOBAL TYPE SIZE (Walid, 16 Dec: "a global text size and color that then automatically decides header and small sized plus all paragraph and line hight sizes .. this global then can unfold for more precise control"; he chose "Yes, keep today's numbers"): site.typeScale { base, baseM, ratio, lhr }. Each role's size and line height follow the scale while they hold the value it gives; a role that differs is its own (a reset tag gives it back). Paragraphs = the line height. Office only: the values are written into site.styles, the engine reads them as before */
var TS_R = [[1.2, "1.2"], [1.25, "1.25"], [1.333, "1.33"], [1.5, "1.5"], [1.667, "1.67"]], TS_L = [[1.3, "Tight"], [1.5, "Normal"], [1.667, "Airy"]];
function tsNear(list, x) { var b = list[0][0]; list.forEach(function (r) { if (Math.abs(r[0] - x) < Math.abs(b - x)) b = r[0]; }); return b; }
function tsBlank(v) { return v === "" || v == null || isNaN(parseFloat(v)); }
function tScale() { var s = site(); if (s.typeScale) return s.typeScale; var st = s.styles || {}, b = st.body || {}, h = st.heading || {}, bs = parseFloat(b.size) || 12; return { base: bs, baseM: tsBlank(b.sizeM) ? "" : parseFloat(b.sizeM), ratio: tsNear(TS_R, (parseFloat(h.size) || bs * 1.25) / bs), lhr: tsNear(TS_L, (parseFloat(b.lh) || bs * 1.5) / bs) }; }
function tDerive(t, ph) { if (ph && tsBlank(t.baseM)) return { body: { size: "", lh: "", pg: "" }, heading: { size: "", lh: "", pg: "" }, small: { size: "", lh: "", pg: "" } }; var b = ph ? +t.baseM : +t.base, R = +t.ratio, L = +t.lhr, hs = Math.round(b * R), ss = Math.max(11, Math.round(b * 0.85)); var bl = Math.round(b * L), hl = Math.round(hs * 1.25), sl = Math.round(ss * Math.max(1.4, L - 0.15)); return { body: { size: b, lh: bl, pg: bl }, heading: { size: hs, lh: hl, pg: hl }, small: { size: ss, lh: sl, pg: sl } }; }
function tsSame(a, b) { return String(a == null ? "" : a) === String(b == null ? "" : b); }
function tFollows(r) { var t = tScale(), x = (site().styles || {})[r]; if (!x) return true; return [false, true].every(function (ph) { var d = tDerive(t, ph)[r]; return tsSame(x[ph ? "sizeM" : "size"], d.size) && tsSame(x[ph ? "lhM" : "lh"], d.lh) && tsSame(x[ph ? "pgM" : "pg"], d.pg); }); }
function tApply(o, n) { var st = site().styles || {}; ["body", "heading", "small"].forEach(function (r) { var x = st[r]; if (!x) return; [false, true].forEach(function (ph) { var a = tDerive(o, ph)[r], b = tDerive(n, ph)[r]; [["size", "sizeM"], ["lh", "lhM"], ["pg", "pgM"]].forEach(function (k) { var key = ph ? k[1] : k[0]; if (tsSame(x[key], a[k[0]])) x[key] = b[k[0]]; }); }); }); }
function tSet(k, v) { var o = JSON.parse(JSON.stringify(tScale())), n = JSON.parse(JSON.stringify(o)), f = parseFloat(v); if (k === "baseM") n.baseM = tsBlank(v) ? "" : Math.max(6, Math.round(f)); else if (k === "base") { if (isNaN(f)) return; n.base = Math.max(6, Math.round(f)); } else if (k === "ratio" || k === "lhr") { if (isNaN(f)) return; n[k] = f; } else return; tApply(o, n); site().typeScale = n; }
function tReset(r) { var t = tScale(), x = (site().styles || {})[r]; if (!x) return; site().typeScale = JSON.parse(JSON.stringify(t)); [false, true].forEach(function (ph) { var d = tDerive(t, ph)[r]; x[ph ? "sizeM" : "size"] = d.size; x[ph ? "lhM" : "lh"] = d.lh; x[ph ? "pgM" : "pg"] = d.pg; }); }
function typeGlobal(dev) {
var s = site(), t = tScale(), ph = phone(), c = s.colors || {}, set = ph ? "tscale.baseM" : "tscale.base", v = ph ? t.baseM : t.base, n = parseFloat(tsBlank(v) ? t.base : v) || 12;
var base = '<div class="bd-of-rstats is-one"><div class="bd-of-rstat"><span class="bd-of-rcap">Text size · ' + (ph ? "phone" : "desktop") + '</span><div class="bd-of-rnum">' + MS("format_size") + '<input type="text" inputmode="decimal" class="bd-of-in bd-of-rin" data-set="' + set + '" value="' + esc(v == null ? "" : v) + '" placeholder="' + esc(t.base) + '" aria-label="Text size"><span class="bd-of-rarr"><button data-do="tscale" data-v="' + (ph ? "baseM" : "base") + "=" + (n + 1) + '" aria-label="Text size up">▲</button><button data-do="tscale" data-v="' + (ph ? "baseM" : "base") + "=" + Math.max(6, n - 1) + '" aria-label="Text size down">▼</button></span></div></div></div>';
var d = tDerive(t, ph && !tsBlank(t.baseM)), st = s.styles || {}, show = function (r) { var x = st[r] || {}, sz = ph ? (tsBlank(x.sizeM) ? x.size : x.sizeM) : x.size, lh = ph ? (tsBlank(x.lhM) ? x.lh : x.lhM) : x.lh; return ROLE_NM[r] + " " + sz + " / " + lh; };
var kids = ["body", "heading", "small"].filter(function (r) { return st[r]; }), own = kids.some(function (r) { return !tFollows(r); }), on = U.kind === "troles";
var roles = kids.map(function (r) { var tag = tFollows(r) ? fromTag("Scale") : ownTag("tsreset", r, "Scale"); return typeRole(r, st[r], dev).replace("</span>", tag + "</span>"); }).join('<hr class="bd-of-rhr">');
return base + F("Scale", seg("tscale", "ratio=" + t.ratio, TS_R.map(function (r) { return ["ratio=" + r[0], r[1]]; }))) + F("Line height", seg("tscale", "lhr=" + t.lhr, TS_L.map(function (r) { return ["lhr=" + r[0], r[1]]; }))) + '<p class="bd-of-hint">' + kids.map(show).join(" · ") + "</p>" + '<div class="bd-of-kinds is-roles"><div class="bd-of-kind bd-of-fold' + (on ? " is-open" : "") + '"><button class="bd-of-foldb" data-do="kindfold" data-v="troles" aria-expanded="' + on + '"><span>Each role</span>' + (own ? '<i class="bd-of-fdot" aria-label="Some roles have their own values"></i>' : "") + MS("expand_more") + '</button><div class="bd-of-foldin"' + (on ? "" : " inert") + "><div>" + roles + "</div></div></div></div>";
}
function typeRole(role, st, dev) {
var f = fontOfRole(role), ph = phone(), open = U.fontOpen === role, h = "";
var fbtn = '<button class="bd-of-font' + (open ? " is-on" : "") + '" data-do="fontopen" data-v="' + role + '" style="font-family:\'' + esc(f) + '\', Inter, sans-serif">' + esc(f || "Choose") + '<i aria-hidden="true">' + (open ? "⌃" : "⌄") + "</i></button>";
if (open) h += '<div class="bd-of-fonts">' + FONT_GROUPS.map(function (g) { return '<p>' + g[0] + "</p>" + g[1].map(function (n) { return '<button class="' + (n === f ? "is-on" : "") + '" data-do="fontset" data-v="' + role + "|" + esc(n) + '" style="font-family:\'' + esc(n) + '\'">' + esc(n) + "</button>"; }).join(""); }).join("") + "</div>";
/* A ROLE AS A READOUT (Walid's picture, 4 Dec): the font's name large at the top left with what it is under it, three rounded tags for the letter case at the top right with the chosen case named under them; a hairline; then Size · Line height · Spacing, each an icon, its number and two small arrows, its name under it */
/* THREE LETTER STATES EVERYWHERE (Walid's note 81, 9 Dec): as typed, upper, title; no lower case */
var cs = st.textCase === "uppercase" || st.textCase === "capitalize" ? st.textCase : "none", CASES = [["none", "Aa", "As typed"], ["uppercase", "AA", "Upper"], ["capitalize", "Ab", "Title"]];
var stat = function (icon, name, set, v, ph0, stp) { var n = parseFloat(v === "" || v == null ? ph0 : v) || 0, up = Math.round((n + stp) * 100) / 100, dn = Math.max(name === "Spacing" || name === "Paragraphs" ? 0 : 1, Math.round((n - stp) * 100) / 100); return '<div class="bd-of-rstat"><span class="bd-of-rcap">' + name + '</span><div class="bd-of-rnum">' + MS(icon) + '<input type="text" inputmode="decimal" class="bd-of-in bd-of-rin" data-set="' + set + '" value="' + esc(v == null ? "" : v) + '" placeholder="' + esc(parseFloat(ph0) || 0) + '" aria-label="' + name + '"><span class="bd-of-rarr"><button data-do="setv" data-v="' + set + "=" + up + '" aria-label="' + name + ' up">▲</button><button data-do="setv" data-v="' + set + "=" + dn + '" aria-label="' + name + ' down">▼</button></span></div></div>'; };
var head = '<div class="bd-of-rhead"><div class="bd-of-rl">' + fbtn.replace(/<i aria-hidden="true">[^<]*<\/i>/, "") + '<span class="bd-of-rsub">' + (ROLE_NM[role] || role) + '</span></div><div class="bd-of-rr"><div class="bd-of-rtags">' + CASES.map(function (c2) { return '<button class="bd-of-rtag' + (cs === c2[0] ? " is-on" : "") + '" data-do="tcase" data-v="' + role + "|" + c2[0] + '" aria-label="' + c2[2] + '" title="' + c2[2] + '">' + c2[1] + "</button>"; }).join("") + '</div><span class="bd-of-rsub">' + CASES.filter(function (c2) { return c2[0] === cs; })[0][2] + "</span></div></div>";
var dS = ph ? String(st.size || "") : "", dL = ph ? String(st.lh || "") : "";
/* NOTES 108 TO 110 (Walid, 13 Dec): the role's name above its face, each number's name above it, the letter case under the sizes with no label */
h = '<div class="bd-of-rhead is-plain"><div class="bd-of-rl"><span class="bd-of-rsub">' + (ROLE_NM[role] || role) + "</span>" + fbtn.replace(/<i aria-hidden="true">[^<]*<\/i>/, "") + "</div></div>" + h /* FONT SIZES KEEP THEIR OLD READOUT (Walid, 10 Dec: "font sizes should maintain the old selector"): icon · number · two arrows, not a strip */
+ '<div class="bd-of-rstats">' + stat("format_size", "Size", ph ? "style." + role + ".sizeM" : "style." + role + ".size", ph ? st.sizeM : st.size, ph ? String(st.size || "") : "0", 1) + stat("format_line_spacing", "Line height", ph ? "style." + role + ".lhM" : "style." + role + ".lh", ph ? st.lhM : st.lh, ph ? String(st.lh || "") : "0", 1) + stat("format_paragraph", "Paragraphs", ph ? "style." + role + ".pgM" : "style." + role + ".pg", ph ? st.pgM : st.pg, ph ? String(st.pg != null && st.pg !== "" ? st.pg : (site().styles.body.lhM || site().styles.body.lh || "")) : String(site().styles.body.lh || ""), 1) + stat("format_letter_spacing", "Spacing", "style." + role + ".tracking", st.tracking || "", "0", 0.5) + "</div>" + '<div class="bd-of-f bd-of-rcase"><label><span>Letters</span></label>' + seg("tcase", role + "|" + cs, CASES.map(function (c2) { return [role + "|" + c2[0], c2[1]]; })) + "</div>";
var hOld = head + h + '<div class="bd-of-rstats">' + stat("format_size", "Size", ph ? "style." + role + ".sizeM" : "style." + role + ".size", ph ? st.sizeM : st.size, ph ? String(st.size || "") : "0", 1) + stat("format_line_spacing", "Line height", ph ? "style." + role + ".lhM" : "style." + role + ".lh", ph ? st.lhM : st.lh, ph ? String(st.lh || "") : "0", 1) + stat("format_letter_spacing", "Spacing", "style." + role + ".tracking", st.tracking || "", "0", 0.5) + "</div>";
return h;
}
/* THE SMALL ROLES FOLD UNDER TYPE (v277; the mock-up "Master and component layers"): Small · Caption · Mono, the same readout as Text and Headings, folded shut */
function smallRoles(dev) { var st = site().styles || {}, rs = ["small", "caption", "mono"].filter(function (r) { return st[r]; }); if (!rs.length) return ""; var on = U.kind === "tsmall"; return '<div class="bd-of-kinds is-roles"><div class="bd-of-kind bd-of-fold' + (on ? " is-open" : "") + '"><button class="bd-of-foldb" data-do="kindfold" data-v="tsmall" aria-expanded="' + on + '"><span>' + rs.map(function (r) { return ROLE_NM[r]; }).join(" · ") + "</span>" + MS("expand_more") + '</button><div class="bd-of-foldin"' + (on ? "" : " inert") + "><div>" + rs.map(function (r) { return typeRole(r, st[r], dev); }).join('<hr class="bd-of-rhr">') + "</div></div></div></div>"; }
var ROLE_NM = { body: "Text", heading: "Headings", small: "Small" };
var fontsLoaded = false;
function loadFonts() {
if (fontsLoaded) return;
fontsLoaded = true;
var n = FONTS.filter(function (x) { return ["Arial", "Helvetica Neue", "Wawi Clinic", "Wawi Press", "Wawi Press Mix", "Wawi Lines", "Wawi Label", "Wawi Label Serif", "Wawi Bubble"].indexOf(x) < 0; });
var own = document.createElement("style"); /* v285: his own faces live on the site, not on Google */
own.textContent = ["wawi-clinic|Wawi Clinic", "wawi-press|Wawi Press", "wawi-press-mix|Wawi Press Mix", "wawi-lines|Wawi Lines", "wawi-label|Wawi Label", "wawi-label-serif|Wawi Label Serif", "wawi-bubble|Wawi Bubble"].map(function (x) { var a = x.split("|"); return '@font-face { font-family: "' + a[1] + '"; src: url("/assets/fonts/' + a[0] + '.woff2") format("woff2"); font-display: swap; }'; }).join("\n");
document.head.appendChild(own);
var l = document.createElement("link");
l.rel = "stylesheet";
l.href = "https://fonts.googleapis.com/css2?" + n.map(function (x) { return "family=" + x.replace(/ /g, "+"); }).join("&") + "&display=swap";
document.head.appendChild(l);
}
function elOf(id) { var p = page(U.p); return p ? p.els.filter(function (x) { return x.id === id; })[0] : null; }
function chip(act, v, label, cls) { var red = /\bis-red\b/.test(cls || ""), plain = String(label).replace(/<[^>]*>/g, ""), ic = red || plain === "Dissolve set" ? wordIcon(label) : ""; return '<button class="bd-of-chip ' + (cls || "is-quiet") + (ic ? " is-wi" : "") + '" data-do="' + act + '"' + (v != null ? ' data-v="' + esc(v) + '"' : "") + (red ? ' data-hold="' + esc(plain.toLowerCase()) + '"' : "") + (ic ? ' aria-label="' + esc(plain) + '" title="' + esc(plain) + '"' : "") + ">" + (ic ? ic + '<span class="bd-of-wl">' + label + "</span>" : label) + "</button>"; }
/* A LONG ROW OF CHOICES (108 books) SCROLLS ON ITS OWN, SO THE TOOLS UNDER IT STAY IN VIEW */
function rail(inner) { return '<div class="bd-of-chips is-rail">' + inner + "</div>"; }
function chips(inner) { return '<div class="bd-of-chips">' + inner + "</div>"; }
/* ON | OFF FOR ONE BLOCK PROP; dflt = WHAT A BLANK MEANS */
function onoff(key, val, dflt) { var on = val == null || val === "" ? !!dflt : !!val && val !== "0"; return seg("prop", key + "=" + (on ? 1 : 0), [[key + "=0", "Off"], [key + "=1", "On"]]); }
function updown(act, i, n) { return '<div class="bd-of-seg"><button data-do="' + act + '" data-v="-1"' + (i > 0 ? "" : " disabled") + ' aria-label="Move up" title="Move up">' + MS("north") + '</button><button data-do="' + act + '" data-v="1"' + (i > -1 && i < n - 1 ? "" : " disabled") + ' aria-label="Move down" title="Move down">' + MS("south") + '</button></div>'; }
/* A LIST OF ITEMS IN THE TOOLS (v240): a search field, the items in a box that scrolls on its own, the add button under it. The typed words and the box's scroll are kept over a redraw */
var IQ = {}, ISC = {};
function itemList(key, rows, add) {
var q = (IQ[key] || "").toLowerCase();
return '<div class="bd-of-items"><input type="search" class="bd-of-isearch" data-iq="' + key + '" value="' + esc(IQ[key] || "") + '" placeholder="Search" aria-label="Search" autocomplete="off"><div class="bd-of-ilist" data-k="' + key + '">' + rows.map(function (r) { var nm = r[2] || "Untitled", hay = (nm + " " + (r[4] || "")).toLowerCase(); return '<button class="bd-of-irow' + (r[3] ? " is-on" : "") + '" data-do="' + r[0] + '" data-v="' + esc(r[1]) + '" data-hay="' + esc(hay) + '"' + (q && hay.indexOf(q) < 0 ? " hidden" : "") + "><span>" + esc(nm) + "</span>" + (r[4] ? "<small>" + esc(r[4]) + "</small>" : "") + "</button>"; }).join("") + '<p class="bd-of-inone"' + (rows.length ? " hidden" : "") + ">None yet</p></div>" + chips(add) + "</div>";
}
document.addEventListener("input", function (ev) { var t = ev.target; if (!t.classList || !t.classList.contains("bd-of-isearch")) return; var q = t.value.toLowerCase(), l = t.parentNode.querySelector(".bd-of-ilist"), n = 0; IQ[t.getAttribute("data-iq")] = t.value; [].forEach.call(l.querySelectorAll(".bd-of-irow"), function (b) { var hit = !q || b.getAttribute("data-hay").indexOf(q) > -1; b.hidden = !hit; if (hit) n++; }); var e = l.querySelector(".bd-of-inone"); e.hidden = n > 0; e.textContent = q ? "Nothing found" : "None yet"; l.scrollTop = 0; });
document.addEventListener("scroll", function (ev) { var t = ev.target; if (t && t.classList && t.classList.contains("bd-of-ilist")) ISC[t.getAttribute("data-k")] = t.scrollTop; }, true);
var drawBar0 = drawBar; drawBar = function () { drawBar0(); [].forEach.call(document.querySelectorAll(".bd-of-ilist"), function (l) { l.scrollTop = ISC[l.getAttribute("data-k")] || 0; }); };
function count(i, n, word) { return '<span class="bd-of-tag is-ink">' + (i > -1 ? (i + 1) + " of " + n : n + " " + word) + "</span>"; }
/* THE MENU OF THE SITE (the one the Sheet menu shows) */
function menuIdx() {
var ms = site().menus || [], sm = null;
P().order.forEach(function (id) { var q = page(id); (q && q.els || []).forEach(function (e) { if (e.type === "sheetmenu" && !sm) sm = e; }); });
var want = (sm && sm.props.menu) || (site().nav || {}).menu, i = ms.map(function (m) { return m.id; }).indexOf(want);
return i > -1 ? i : 0;
}
/* PAGE LINKS: EVERY PAGE OF THE SITE AS A LINK, EACH ONE SHOWN OR SWITCHED OFF, IN AN ORDER OF ITS OWN (site.menus: a shown page is an item, a switched-off page is not) */
function menuFields() {
var m = (site().menus || [])[menuIdx()];
if (!m) return "";
var items = m.items || [], sel = U.mi || "";
var lab = function (x) { var q = x.type === "page" ? page(x.page) : null; return esc(x.label || (q ? q.title || nameOf(q) : x.type === "heading" ? "Heading" : x.url || "Link")); };
/* EVERY PAGE CAN BE A LINK (Walid, 5 Dec: "I can't get Fish in the menu"): only the page that holds the links itself is left out; a page with nothing but a back link (Fish Bird) used to be left out too, so once switched off it could not come back */
var off = P().order.map(page).filter(function (q) { return q && q.kind !== "pin" && !q.parent && !(q.els || []).some(function (e) { return e.type === "sheetmenu"; }) && !items.some(function (x) { return x.type === "page" && x.page === q.id; }); });
/* ONE TAP (Walid, 2 Dec): a page's chip switches it in or out of the links at once (filled = shown); the small pen beside a shown link opens its words and order */
var h = F("Page links", chips(items.map(function (x, n) {
var pg = x.type === "page";
/* THE ORDER IS ON EVERY LINK (Walid, 8 Dec: "I need to be able to arrange the order of the links"): each shown link is a row, its name, an up and a down arrow, the pen */
return '<span class="bd-of-mchip is-row' + (sel === "i:" + n ? " is-edit" : "") + '"><button class="bd-of-chip is-on" data-do="' + (pg ? "mtog" : "mitem") + '" data-v="i:' + n + '">' + lab(x) + '</button><button class="bd-of-mpen is-mv" data-do="mrow-move" data-v="' + n + ':-1"' + (n > 0 ? "" : " disabled") + ' aria-label="Move up" title="Move up">' + MS("north") + '</button><button class="bd-of-mpen is-mv" data-do="mrow-move" data-v="' + n + ':1"' + (n < items.length - 1 ? "" : " disabled") + ' aria-label="Move down" title="Move down">' + MS("south") + '</button><button class="bd-of-mpen" data-do="mitem" data-v="i:' + n + '" aria-label="Words and order" title="Words and order">' + MS("edit") + "</button></span>";
}).join("") + off.map(function (q) { return '<button class="bd-of-chip is-quiet is-off" data-do="mtog" data-v="p:' + q.id + '">' + esc(q.title || nameOf(q)) + "</button>"; }).join("")));
var n = /^i:/.test(sel) ? +sel.slice(2) : -1, it = items[n];
if (it) {
if (it.type === "link") h += F("Address", txt("mitem.url", it.url || "", "https://"));
h += F("Words", txt("mitem.label", it.label || "", it.type === "page" && page(it.page) ? nameOf(page(it.page)) : "Label"));
if (it.type !== "page") h += F("&nbsp;", chip("mitem-del", null, "Remove", "is-quiet is-red"));
}
h += F("&nbsp;", chip("mitem-add", "link", PLUS + "link"));
return h;
}
/* THE TAPPED BLOCK, SORTED LIKE EVERYTHING ELSE: { layout, behave, content, details } */
var CROPS = [["auto", "As is"], ["1", "1 : 1"], ["4/3", "4 : 3"], ["3/2", "3 : 2"], ["16/9", "16 : 9"], ["3/4", "3 : 4"]];
/* v317 (Walid: "tap any image in a post and set it as cover"): key = the image block's id, or "gallery:picture". The card image he had (post.cover) is kept in post.coverWas and comes back when this is turned off */
function coverField(p, key) {
var on = p.thumb === key && !(p.cover && (p.cover.assetId || p.cover.file));
return F("Cover", chips('<button class="bd-of-chip ' + (on ? "is-on" : "is-quiet") + '" data-do="pic-cover" data-v="' + key + '" aria-pressed="' + on + '">Post cover</button>'));
}
/* WHAT THE LIVE SHOP SAYS IS LEFT (asked once per visit; the site's own /api/catalog) */
var SHOP_LIVE = null;
function shopLive(pid) {
if (!SHOP_LIVE) {
SHOP_LIVE = {};
var cs = curSite(), base = window.BD_HOST && E.REPO && E.REPO.repo === window.BD_HOST ? "" : cs.domain ? "https://" + cs.domain : "";
fetch(base + "/api/catalog").then(function (r) { return r.json(); }).then(function (c) { (c.products || []).forEach(function (x) { SHOP_LIVE[x.sku] = x; }); if (U.el) drawBar(); }).catch(function () {});
}
return SHOP_LIVE[pid] || null;
}
function blockTools(e, p) {
var t = e.type, pp = e.props, r = { layout: "", behave: "", content: "", details: "" };
/* note 120 (15 Dec, Walid: "Text and heading one component"): one Text tile; its role, Text or Heading, is chosen here (and in the text bar) */
if (t === "text") { var tr = E.textStyle ? E.textStyle(pp) : pp.style || "body"; r.content += F("Role", seg("prop", "style=" + (tr === "heading" || tr === "small" ? tr : "body"), [["style=body", "Text"], ["style=heading", "Heading"], ["style=small", "Small"]])); }
if (t === "text") r.behave += F("Indent", onoff("indent", pp.indent, false));
if (t === "text" || t === "quote") {
if (U.linking) {
var pages = P().order.map(page).filter(function (q) { return q && q.kind !== "pin" && !isFrame(q); });
r.content += F("Link to", '<select class="bd-of-in" id="bd-of-lpg" aria-label="A page of the site"><option value="">A page…</option>' + pages.map(function (q) { return '<option value="/' + esc(q.slug || "") + '">' + esc((q.parent ? "↳ " : "") + nameOf(q)) + "</option>"; }).join("") + "</select>");
r.content += F("Or an address", '<input type="text" class="bd-of-in is-wide" id="bd-of-lurl" value="' + esc(U.linkHref || "") + '" placeholder="https://">');
r.content += F("&nbsp;", chips(chip("link-apply", null, "Link", "is-main") + (U.linkHref ? chip("link-del", null, "Unlink", "is-quiet is-red") : "") + chip("link-no", null, "Keep")));
return r;
}
} else if (t === "html") {
/* A CODE SNIPPET (like Squarespace's): whatever is typed here is put on the page as it is, HTML, CSS in a <style> or a script */
r.content += F("Code", '<textarea class="bd-of-in is-wide is-code" data-set="el.' + e.id + '.code" rows="12" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="<p>Paste HTML, an embed or a <style> here</p>">' + esc(pp.code || "") + "</textarea>");
} else if (t === "image") {
r.content += F("Picture", chips(chip("pick", e.id, "Replace") + chip("img-more", e.id, "Add pictures")));
if (pp.fit === "cover") r.content += F("Focus", focusSeg(pp.focus || "center"));
r.details += F("Caption", txt("el." + e.id + ".caption", pp.caption || "", "")) + F("Description", txt("el." + e.id + ".alt", pp.alt || "", "For people who cannot see it", true));
} else if (t === "gallery") {
var gl = pp.layout || "grid", dv = phone() ? "phone" : "desktop", gM = phone() ? "M" : "";
var gn = function (lab, key) { return F(lab + " · " + dv, num("el." + e.id + "." + key + gM, pp[key + gM], gM ? String(pp[key] == null ? "" : pp[key]) : "", key === "cols" ? 6 : key === "rowH" ? 600 : 0, key === "cols" ? 1 : 0, lab)); };
r.layout += F("Layout", seg("prop", "layout=" + gl, [["layout=grid", "Grid"], ["layout=strip", "Scroll"], ["layout=fill", "Fill"], ["layout=columns", "Columns"], ["layout=justify", "Rows"], ["layout=free", "Free"], ["layout=slides", "Slides"]]));
if (gl === "grid" || gl === "columns" || gl === "strip") r.layout += gn("Across", "cols");
if (gl === "justify") r.layout += gn("Row height", "rowH");
/* v185: the old editor's Crop, Captions and Counter */
if (gl === "grid" || gl === "strip") r.layout += F("Crop", seg("prop", "ratio=" + (pp.ratio || "auto"), CROPS.map(function (x) { return ["ratio=" + x[0], x[1]]; })));
r.behave += F("Captions", onoff("captions", pp.captions, true));
if (gl === "slides") r.behave += F("Counter", onoff("counter", pp.counter, false));
var its = pp.items || [], pk = its.filter(function (it) { return it.id === U.pic; })[0] || its[0];
var fDef = E.rowFull(e) ? "top" : "center";
r.content += F("Pictures", chip("pick", e.id, "Add images")) + F("&nbsp;", '<span class="bd-of-strip is-pics">' + its.map(function (it) { return '<span class="bd-of-cell' + (it === pk ? " is-on" : "") + '"><img data-do="pic-sel" data-v="' + e.id + "|" + it.id + '" src="' + esc(E.imgSrc(it, "edit")) + '" style="object-position: ' + FOCUS_CSS[it.focus || fDef] + '" alt=""><button data-do="item-del-id" data-v="' + e.id + "|" + it.id + '" data-hold="remove this image" aria-label="Remove this image">✕</button></span>'; }).join("") + "</span>");
if (pk && p.parent && (pk.assetId || pk.file)) r.content += coverField(p, e.id + ":" + pk.id);
if (pk && E.rowFull(e) && its.length > 1) r.content += F("Frame", chips('<button class="bd-of-chip ' + (pp.lead === pk.id ? "is-on" : "is-quiet") + '" data-do="pic-lead" data-v="' + pk.id + '" aria-pressed="' + (pp.lead === pk.id) + '">Row follows picture ' + (its.indexOf(pk) + 1) + "</button>"));
if (pk) r.content += F("Focus · picture " + (its.indexOf(pk) + 1), focusSeg(pk.focus || fDef));
} else if (t === "prod") {
/* A PRODUCT (v207): the block shows one product of site.shop.products; with products already made, a new block asks which one or a new one */
var shp = E.shopOf(), sp = pp.pid ? E.shopProd(pp.pid) : null;
if (!sp) {
r.content += F("Product", chips(shp.products.map(function (x) { return chip("prod-use", e.id + "|" + x.id, esc(x.title || "Product")); }).join("") + chip("prod-new", e.id, PLUS + "new product", "is-main")));
} else {
r.content += prodFields(sp);
r.look = btnField("ebtn", pp.btn, btnOfP(p), btnFrom(p), "Button");
r.details += F("This block", chips(chip("prod-swap", e.id, "Show another product")));
}
} else if (t === "spacer") {
/* A SPACE (v257): ITS HEIGHT FOLLOWS THE SPACE BETWEEN COMPONENTS (Grid card) UNTIL IT HOLDS ITS OWN; THE BAR UNDER IT IN WINDOW SETS IT TOO */
var so = e.own || {}, sph = phone(), sm = site().master || {}, sgap = sph ? (sm.spaceM !== "" && sm.spaceM != null ? sm.spaceM : sm.space) : sm.space;
var sown = sph ? so.hm : so.h, smv = sph && so.h != null && so.h !== "" ? +so.h : +sgap || 0;
r.content += F("Height · " + (sph ? "phone" : "desktop"), amt("ownh." + e.id + "." + (sph ? "hm" : "h"), sown == null ? "" : Math.round(+sown), 0, 480, { ph: smv, m: smv, mName: sph && so.h != null && so.h !== "" ? "Desktop" : "Site", fol: sown == null || sown === "", label: "Height" }));
/* note 118 (15 Dec, Walid: "Line and space are the same component i can select its dimensions as well as its border line style and direction"): the Space holds a line; width and height are its own bars and strip */
var sln = /^(solid|dotted|dashed)$/.test(pp.line || "") ? pp.line : "";
r.content += F("Line", seg("prop", "line=" + sln, [["line=", "None"], ["line=solid", "Solid"], ["line=dotted", "Dotted"], ["line=dashed", "Dashed"]]));
if (sln) {
r.content += F("Direction", seg("prop", "dir=" + (pp.dir === "v" ? "v" : "h"), [["dir=h", "Across"], ["dir=v", "Down"]]));
r.content += F("Thickness", seg("prop", "lw=" + (+pp.lw > 0 ? +pp.lw : 1), [1, 2, 3, 4].map(function (n) { return ["lw=" + n, n + " px"]; })));
var lc = (site().colors || {}).rule || "#dddddd";
r.content += F("Colour", colRow("el." + e.id + ".ink", pp.ink || lc, { m: lc, mDo: ["prop", "ink="], fol: !pp.ink, mName: "Site", label: "Colour" }));
}
} else if (t === "closebtn") {
r.content += F("Word", txt("el." + e.id + ".label", pp.label || "", "Close")); r.look = F("Button", seg("ebtn", pp.btn || "plain", BTNS));
} else if (t === "cartbtn") {
r.content += F("Word", txt("el." + e.id + ".label", pp.label || "", "Cart")); r.look = F("Button", seg("ebtn", pp.btn || "plain", BTNS));
if (E.shopCartSlug() == null) r.content += '<div class="bd-of-hint">It opens the page that holds the Cart. Add a Cart to a page or a card first.</div>';
} else if (t === "cart") {
var shc = E.shopOf();
r.look = btnField("ebtn", pp.btn, btnOfP(p), btnFrom(p), "Button");
r.content += F("Currency", txt("shopset.currency", shc.currency, "AED")) + F("Ships free to", txt("shopset.home", shc.home, "AE")) + F("Anywhere else adds", txt("shopset.abroad", shc.abroad, "0"));
} else if (t === "embed") {
r.content += F("Video link", txt("el." + e.id + ".url", pp.url || "", "Vimeo or YouTube", true));
} else if (t === "list") {
var rows = pp.rows || [];
/* A LIST HAS PADDING (Walid, 10 Dec: "add padding settings for lists"): four strips like a page's, 0 … 120 px, no master; the phone follows the desktop until it is given its own */
r.layout += padFields("el." + e.id, pp, "", "", "p");
r.behave += F("Fold", seg("fold", "0", [["0", "Off"], ["1", "On"]]));
var lp0 = page(U.p), plain = function (h) { var d = document.createElement("div"); d.innerHTML = String(h == null ? "" : h).replace(/<br\s*\/?>/gi, "\n"); return d.textContent; };
r.content += F("Heading", txt("lhead." + e.id, plain(pp.heading), "Heading", true));
r.content += F("Rows · date and text", '<div class="bd-of-lrows">' + rows.map(function (rw, n) { return '<div class="bd-of-lrow"><input type="text" class="bd-of-in bd-of-ldate" data-set="lrow.' + e.id + "." + n + '.0" value="' + esc(plain(rw[0])) + '" placeholder="Date" aria-label="Date"><textarea class="bd-of-in bd-of-ltext" data-set="lrow.' + e.id + "." + n + '.1" rows="2" placeholder="Text" aria-label="Text">' + esc(plain(rw[1])) + '</textarea><input type="url" class="bd-of-in bd-of-llink" data-set="lrow.' + e.id + "." + n + '.2" value="' + esc(plain(rw[2] || "")) + '" placeholder="Link (optional)" aria-label="Link"><div class="bd-of-lbtns"><button data-do="lrow-move" data-v="' + e.id + "|" + n + '|-1"' + (n ? "" : " disabled") + ' aria-label="Move up">' + MS("north") + '</button><button data-do="lrow-move" data-v="' + e.id + "|" + n + '|1"' + (n < rows.length - 1 ? "" : " disabled") + ' aria-label="Move down">' + MS("south") + "</button>" + chip("lrow-del", e.id + "|" + n, "Remove", "is-quiet is-red") + "</div></div>"; }).join("") + "</div>");
r.content += F("&nbsp;", chips(chip("lrow-add", e.id, PLUS + "row")));
r.layout += amtF("Gap between items · every list on this page", "lpage.listGap", lp0.listGap == null ? "" : lp0.listGap, 0, 0, 48, { step: 2 }) + amtF("Date width · every list on this page", "lpage.listDate", lp0.listDate == null ? "" : lp0.listDate, parseFloat(site().labelW) || 100, 40, 200, { step: 4 });
} else if (t === "toggle") {
var its = pp.items || [];
r.behave += F("Fold", seg("fold", "1", [["0", "Off"], ["1", "On"]])) + F("Starts", seg("prop", "open=" + (pp.open ? 1 : 0), [["open=0", "Closed"], ["open=1", "Open"]]));
r.content += F("Item", count(U.item, its.length, "items")) + F("&nbsp;", updown("item-move", U.item, its.length)) + F("&nbsp;", chips(chip("item-add", null, PLUS + "item") + (U.item > -1 ? chip("item-del", null, "Remove item", "is-quiet is-red") : "")));
} else if (t === "library") {
var bks = pp.items || [], b = bks[U.item];
r.content += F("Book", count(b ? U.item : -1, bks.length, "books"));
if (b) {
r.content += F("Cover", chips(chip("cover", null, b.assetId || b.src ? "Replace" : "Choose")));
r.details += F("Title", txt("item.title", b.title || "", "Title")) + F("Author", txt("item.author", b.author || "", "Author")) + F("Few words", txt("item.note", b.note || "", "A line shown on the tracing sheet")) + F("Link", txt("item.href", b.href || "", "https://", true)) + F("Topics", txt("item.topics", (b.topics || []).join(", "), "Art, Poetry"));
r.content += F("&nbsp;", updown("item-move", U.item, bks.length)) + F("&nbsp;", chip("item-del", null, "Remove book", "is-quiet is-red"));
}
r.content += F("&nbsp;", chips(chip("item-add", null, PLUS + "book") + chip("pick", e.id, PLUS + "books from pictures")));
r.behave += F("Titles under covers", onoff("titles", pp.titles, false)) + F("Topic filter", onoff("filters", pp.filters, true)) + libTopicsField(e);
} else if (t === "sheetmenu") {
/* THE OPEN PAGE'S MARK (note 69): what stands before the link of the page that is open */
/* THE MARK UNDER THE LINKS IS A FIELD (Walid, 9 Dec: "the site name in Arabic is hard coded under the link in the menu"): blank = nothing is drawn; it no longer falls back to the site's name */
r.details += F("Words under the links", txt("el." + e.id + ".mark", pp.mark || "", "None"));
/* v297 (Walid: "add underline as one of the links menu active markers … maybe one empty field where i can pick my own text symbol or text"): Line underlines the open page's words (marker "underline"); a mark typed in the field under the track is the mark itself, the track then shows none chosen */
var MK_PRE = ["", "\u2013\u2013\u2013", ">", "\u2192", "\u25cf", "underline"], mkOwn = MK_PRE.indexOf(pp.marker || "") < 0;
r.details += F("Open page mark", seg("prop", "marker=" + (mkOwn ? "own" : pp.marker || ""), [["marker=", "None"], ["marker=underline", "Line"], ["marker=\u2013\u2013\u2013", "\u2013\u2013\u2013"], ["marker=>", ">"], ["marker=\u2192", "\u2192"], ["marker=\u25cf", "\u25cf"]]));
r.details += F("Own mark", txt("el." + e.id + ".marker", mkOwn ? pp.marker : "", "Type a symbol or word"));
r.content += menuFields();
} else if (t === "indexlink") {
var mp = P().order.map(page).filter(function (q) { return q && (q.els || []).some(function (x) { return x.type === "sheetmenu"; }); })[0];
r.behave += F("Goes to", '<span class="bd-of-tag is-ink">' + esc(mp ? nameOf(mp) : "the page links") + "</span>") + F("Blog name beside it", onoff("crumbs", pp.crumbs, true));
r.content += F("Words", txt("el." + e.id + ".label", pp.label || "", "Index;"));
} else if (t === "posts") {
r.layout += F("Cards", seg("prop", "layout=" + (pp.layout || "grid"), [["layout=grid", "Grid"], ["layout=masonry", "Columns"], ["layout=list", "List"]]));
if (pp.layout !== "list") r.layout += F("Across · " + (phone() ? "phone" : "desktop"), num("el." + e.id + "." + (phone() ? "colsM" : "cols"), phone() ? pp.colsM : pp.cols, phone() ? String(pp.cols || "") : "", 6, 1, "Across"));
/* IMAGE GAP (note 68): the step between a card's picture and its title */
r.layout += F("Image gap", num("el." + e.id + ".imgGap", pp.imgGap, "12", 0, 0, "Image gap"));
/* v185: the old editor's Gap down, Crop and Blend */
r.layout += F("Row gap · " + (phone() ? "phone" : "desktop"), num("el." + e.id + "." + (phone() ? "rowGapM" : "rowGap"), phone() ? pp.rowGapM : pp.rowGap, phone() ? String(pp.rowGap == null ? "" : pp.rowGap) : "40", 0, 0, "Row gap"));
r.layout += F("Crop", seg("prop", "ratio=" + (pp.ratio || "auto"), CROPS.map(function (x) { return ["ratio=" + x[0], x[1]]; })));
r.layout += F("Picture", seg("prop", "imgBlend=" + (pp.imgBlend || "normal"), [["imgBlend=normal", "As is"], ["imgBlend=ink", "Lines only"], ["imgBlend=multiply", "Multiply"], ["imgBlend=darken", "Darken"]]));
r.details += F("Featured on top", seg("prop", "featured=" + (pp.featured || "none"), [["featured=none", "None"], ["featured=first", "First"], ["featured=marked", "★ post"]]));
r.details += F("Order", seg("prop", "sort=" + (pp.sort || "order"), [["sort=order", "As listed"], ["sort=newest", "Newest first"]]));
r.content += F("Each card shows", chips([["showImage", "Image"], ["showTitle", "Title"], ["showDate", "Date"], ["showMeta", "Words"], ["showExcerpt", "Short text"]].map(function (x) { return '<button class="bd-of-chip ' + (pp[x[0]] ? "is-on" : "is-quiet") + '" data-do="propflip" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("")));
} else if (t === "postinfo") {
if (pp.back !== false) r.content += F("Back link words", txt("el." + e.id + ".backLabel", pp.backLabel || "", "<"));
r.content += F("Shows", chips([["back", "Back link", true], ["date", "Date", false], ["words", "Words", true], ["time", "Minutes", true]].map(function (x) { var on = pp[x[0]] == null ? x[2] : !!pp[x[0]]; return '<button class="bd-of-chip ' + (on ? "is-on" : "is-quiet") + '" data-do="propflip" data-v="' + x[0] + (x[2] ? "!" : "") + '">' + x[1] + "</button>"; }).join("")));
}
if (t === "image" && p.parent && (pp.assetId || pp.file)) r.content += coverField(p, e.id);
/* EVERY BLOCK HAS A POSITION (v210, Walid: "allow a component to be fixed or pinned or relative in a page"): own.pos / own.corner, read by the engine's flowRules */
var eo = e.own || {};
r.layout += F("Position", seg("own", "pos=" + (eo.pos || ""), [["pos=", "Relative"], ["pos=pin", "Pinned"], ["pos=fix", "Fixed"]]));
if (eo.pos === "fix") r.layout += F("Corner", seg("own", "corner=" + (eo.corner || "tl"), [["corner=tl", "Top left"], ["corner=tr", "Top right"], ["corner=bl", "Bottom left"], ["corner=br", "Bottom right"]]));
return r;
}
/* WINDOW: THE PAGE'S OWN PANEL WITH ITS ADD TOOLS UNDER CONTENT; A TAPPED BLOCK GETS A PANEL OF ITS OWN (its name, layout, behaviour, content, details, Remove at the bottom) */
/* A BLOCK'S LOOK: A FEW FIELDS PER KIND FROM THE ENGINE'S BLOCK MASTERS (site.blockStyles); A BLANK FOLLOWS "ALL <KIND>S", A VALUE IS THE BLOCK'S OWN */
var BLOOK = { prod: ["cols", "ratio", "sizes"], text: ["size", "lh", "ink", "tracking"], quote: ["size", "ink", "align", "line", "bg"], list: ["size", "lh", "ink"], toggle: ["size", "lh", "marker"], image: ["radius", "tone", "opacity"], gallery: ["radius", "tone", "opacity"], embed: ["radius"], rule: ["ink", "weight"], posts: ["cardBg", "titleSize", "metaSize"], postinfo: ["size", "ink", "align", "upper"], library: ["filter", "radius", "shadow"] };
var BLABEL = { filter: "Filter", cols: "Across", gutter: "Gap", ratio: "Crop", sizes: "Sizes", size: "Size", lh: "Line height", ink: "Text colour", tracking: "Spacing", align: "Align", line: "Line on the left", bg: "Background", marker: "Marker", radius: "Corners", tone: "Tone", opacity: "Opacity %", weight: "Thickness", cardBg: "Card colour", titleSize: "Title size", metaSize: "Details size", upper: "Capitals", shadow: "Shadow" };
/* THE KINDS THAT HAVE A LOOK OF THEIR KIND (v228). Pictures = image + gallery, kept on the image master. A text, list or link has none: its size is its Type role's, its colour its paper's */
var KINDS = [["image", "Pictures", ["image", "gallery"]], ["embed", "Videos"], ["quote", "Quotes"], ["toggle", "Lists"], ["rule", "Lines"], ["posts", "Post cards"], ["postinfo", "Post details"], ["library", "Library"], ["prod", "Products"]];
function kindOf(t) { return KINDS.filter(function (x) { return (x[2] || [x[0]]).indexOf(t) > -1; })[0] || null; }
function chainInk(t) { return (E.CHAIN_INK || []).indexOf(t) > -1; }
/* A KIND'S OWN KEYS: what its Own look shows, less what another master already carries (size and line: the Type role · text colour: the paper) */
function kindKeys(t) { return (BLOOK[t] || []).filter(function (k) { return !(k === "ink" && chainInk(t)) && !(E.ROLE_SIZED && E.ROLE_SIZED[t] && (k === "size" || k === "lh")) && !(t === "text" && k === "tracking"); }); }
function kindsOn() { var have = {}; P().order.forEach(function (id) { var q = page(id); (q && q.els || []).forEach(function (e) { have[e.type] = 1; }); }); return KINDS.filter(function (x) { return (x[2] || [x[0]]).some(function (t) { return have[t]; }) && kindKeys(x[0]).length; }); }
function compRows() {
var ks = kindsOn();
if (!ks.length) return '<span class="bd-of-hint">No component on this site has a look of its kind yet</span>';
return '<div class="bd-of-kinds">' + ks.map(function (x) { var on = U.kind === x[0]; return '<div class="bd-of-kind bd-of-fold' + (on ? " is-open" : "") + '"><button class="bd-of-foldb" data-do="kindfold" data-v="' + x[0] + '" aria-expanded="' + on + '"><span>' + esc(x[1]) + "</span>" + MS("expand_more") + '</button><div class="bd-of-foldin"' + (on ? "" : " inert") + "><div>" + masterLook(x[0]) + "</div></div></div>"; }).join("") + "</div>";
}
/* THE MASTER OF ONE KIND: the same pickers as a block's Own look, written to site.blockStyles.<kind> */
/* FONT SIZES ARE NOT RULERS (Walid, 14 Dec, again): every font size, line height and spacing is the Type card's readout, icon · number · two arrows */
var FKEYS = { size: ["format_size", 1], lh: ["format_line_spacing", 1], tracking: ["format_letter_spacing", 0.5], titleSize: ["format_size", 1], metaSize: ["format_size", 1] };
function fstat(key, set, v, ph0, name) { var fk = FKEYS[key], stp = fk[1], n = parseFloat(v === "" || v == null ? ph0 : v) || 0, up = Math.round((n + stp) * 100) / 100, dn = Math.max(key === "tracking" ? 0 : 1, Math.round((n - stp) * 100) / 100); return '<div class="bd-of-rstats is-one"><div class="bd-of-rstat"><div class="bd-of-rnum">' + MS(fk[0]) + '<input type="text" inputmode="decimal" class="bd-of-in bd-of-rin" data-set="' + set + '" value="' + esc(v == null ? "" : v) + '" placeholder="' + esc(parseFloat(ph0) || 0) + '" aria-label="' + esc(name) + '"><span class="bd-of-rarr"><button data-do="setv" data-v="' + set + "=" + up + '" aria-label="' + esc(name) + ' up">▲</button><button data-do="setv" data-v="' + set + "=" + dn + '" aria-label="' + esc(name) + ' down">▼</button></span></div></div></div>'; }
function fRole(key, ms, ph) { ms = ms || {}; var rst = (site().styles || {})[key === "titleSize" ? ms.titleStyle || "heading" : key === "metaSize" ? ms.metaStyle || "small" : ms.style || "body"] || {}, rk = key === "lh" ? "lh" : key === "tracking" ? "ls" : "size", rv = ph && rst[rk + "M"] != null && rst[rk + "M"] !== "" ? rst[rk + "M"] : rst[rk]; return rv == null || rv === "" ? 0 : rv; }
function masterLook(t) {
var defs = E.BLOCK_STYLE[t] || [], ms = (site().blockStyles || {})[t] || {}, ph = phone(), dev = ph ? "phone" : "desktop", h = "";
kindKeys(t).forEach(function (key) {
var f = defs.filter(function (x) { return x[0] === key; })[0];
if (!f) return;
var dp = f[2] === "dp", k = dp && ph ? key + "M" : key, v = ms[k], lab = (BLABEL[key] || f[1]) + (dp ? " · " + dev : ""), path = "master." + t + "." + k, cur = v == null || v === "" ? (k !== key && ms[key] != null && ms[key] !== "" ? ms[key] : f[3]) : v;
if ((f[2] === "dp" || f[2] === "px") && FKEYS[key]) { /* v298: a blank size reads its type role's (it read 0, so the first arrow press wrote 1) */ var rv = fRole(key, ms, ph); h += lbp(key, F(lab, fstat(key, path, v == null ? "" : v, cur == null || cur === "" ? (rv == null || rv === "" ? 0 : rv) : cur, lab))); }
else if (f[2] === "dp" || f[2] === "px") h += lbp(key, F(lab, amt(path, v == null ? "" : v, key === "cols" ? 1 : 0, key === "cols" ? 6 : key === "opacity" ? 100 : 60, { ph: cur == null || cur === "" ? 0 : cur, label: lab, mst: true, step: key === "cols" || key === "weight" ? 1 : 0 })));
else if (f[2] === "color") h += lbp(key, F(lab, swatches(path, v || "", [["mset", t + "." + k + "=", !v, "none", "None"]])));
else if (f[2] === "bool") h += lbp(key, F(lab, seg("mset", t + "." + k + "=" + (cur === "1" || cur === 1 || cur === true ? 1 : 0), [[t + "." + k + "=0", "Off"], [t + "." + k + "=1", "On"]])));
else if (f[2] === "sel") h += lbp(key, F(lab, seg("mset", t + "." + k + "=" + cur, (f[4] || []).slice(0, key === "ratio" ? 5 : 4).map(function (o) { return [t + "." + k + "=" + o[0], o[1]]; }))));
});
return h;
}
/* WHERE A COMPONENT'S TEXT COLOUR COMES FROM: its page, else its paper, else the site */
function inkFrom(p) { var b = p && p.box || {}, k = p ? sheetOf(p.parent || p.id) : null; if (b.ink) return { name: "Page", color: b.ink }; if (k && k.ink) return { name: isCardK(k) ? "Card" : "Sheet", color: k.ink }; return { name: "Site", color: (site().colors || {}).ink || "#111111" }; }
function allOf(t) { var kd = kindOf(t); if (kd && kd[2]) return "All " + kd[1].toLowerCase(); var n = (NAMES[t] || t).toLowerCase(); return "All " + (/s$/.test(n) ? n : /[^aeiou]y$/.test(n) ? n.slice(0, -1) + "ies" : n + "s"); }
function roleKey(e) { var r = e.type === "text" ? (E.textStyle ? E.textStyle(e.props) : e.props.style || "body") : e.type === "notes" ? "small" : e.type === "list" ? e.props.style || "body" : "body"; return (site().styles || {})[r] ? r : "body"; }
function roleStyle(e) { return (site().styles || {})[roleKey(e)] || {}; }
function roleName(e) { var r = roleKey(e); return r === "body" ? "Text" : r === "heading" ? "Headings" : r.charAt(0).toUpperCase() + r.slice(1); }
function elFold(e, b) { if (!b) return ""; var on = U.elShut !== e.id, own = ((e.type === "prod" || e.type === "cart") && !!e.props.btn) || (BLOOK[e.type] || []).some(function (k) { return ["", "M"].some(function (m) { var v = e.props[k + m]; return v !== "" && v != null; }); }); return '<div class="bd-of-fold' + (on ? " is-open" : "") + '"><button class="bd-of-foldb" data-do="elfold" aria-expanded="' + on + '"><span>Own look</span>' + (own ? '<i class="bd-of-fdot" title="It has a look of its own" aria-label="It has a look of its own"></i>' : "") + MS("expand_more") + '</button><div class="bd-of-foldin"' + (on ? "" : " inert") + "><div>" + b + "</div></div></div>"; }
function blockLook(e) {
var defs = E.BLOCK_STYLE && E.BLOCK_STYLE[e.type], keys = BLOOK[e.type];
if (!defs || !keys) return "";
if (isMasterEl(e)) return masterLook(e.type === "gallery" ? "image" : e.type);
var mHas = !!masterId(e.type), unl = isUnlinked(e);
var ms = (E.bsSite ? E.bsSite(e.type) : (site().blockStyles || {})[e.type]) || {}, ph = phone(), h = "", anyOwn = false, from = mHas ? "Master" : allOf(e.type), ink0 = chainInk(e.type) ? inkFrom(page(U.p)) : null;
keys.forEach(function (key) {
var f = defs.filter(function (x) { return x[0] === key; })[0];
if (!f) return;
var k = f[2] === "dp" && ph ? key + "M" : key;
var mine = e.props[k], has = mine !== "" && mine != null, mv = ms[k] != null && ms[k] !== "" ? ms[k] : (k !== key ? (e.props[key] !== "" && e.props[key] != null ? e.props[key] : ms[key]) : f[3]);
/* A TEXT'S SIZE AND LINE FOLLOW THE TYPE MASTER (8 Dec): the greyed number is the Text / Headings value of the site's Type card, never the old "all texts" size */
var roled = E.ROLE_SIZED && E.ROLE_SIZED[e.type] && (key === "size" || key === "lh"), rs = roled ? roleStyle(e) : null;
if (roled) { mv = k !== key && rs[k] !== "" && rs[k] != null ? rs[k] : k !== key && e.props[key] !== "" && e.props[key] != null ? e.props[key] : rs[key]; }
/* ONE CHAIN (v228): a text colour follows the page, the paper, the site; a text's spacing follows its Type role; a kind's own keys follow "All <kind>" */
var inkK = !!ink0 && key === "ink", trk = e.type === "text" && key === "tracking";
if (inkK) mv = ink0.color;
if (trk) mv = roleStyle(e).tracking;
var fromK = inkK ? ink0.name : roled || trk ? roleName(e) : from;
if (has && !inkK && !roled && !trk) anyOwn = true;
/* v228: a library follows the rule of every kind (this reverses note 79) */
var nomaster = unl && !inkK && !roled && !trk;
var lab = (BLABEL[key] || f[1]), tag = nomaster ? "" : srcTag(has, fromK, "bsfollow", k), inner = "";
if (nomaster && !has && mv != null && mv !== "") { mine = mv; has = true; }
/* A NUMBER IS ALWAYS A GAUGE (the last plain number field is gone, 4 Dec) */
if ((f[2] === "dp" || f[2] === "px") && FKEYS[key]) inner = fstat(key, "bs." + e.id + "." + k, has ? mine : "", mv == null || mv === "" ? fRole(key, (site().blockStyles || {})[e.type], phone()) : mv, lab);
else if (f[2] === "dp" || f[2] === "px") { tag = noFrom(tag); inner = amt("bs." + e.id + "." + k, has ? mine : "", key === "cols" ? 1 : 0, key === "cols" ? 6 : 60, { ph: mv == null || mv === "" ? 0 : mv, m: nomaster || mv == null || mv === "" ? null : mv, mName: fromK, fol: !nomaster && !has && mv != null && mv !== "", label: lab }); }
else if (f[2] === "color") inner = swatches("bs." + e.id + "." + k, has ? mine : (mv || ""), nomaster || !mv ? null : [["bsfollow", k, !has, "def", fromK, mv]]);
else if (f[2] === "bool") inner = seg("bsset", k + "=" + ((has ? mine : mv) === "1" || (has ? mine : mv) === 1 || (has ? mine : mv) === true ? 1 : 0), [[k + "=0", "Off"], [k + "=1", "On"]], nomaster ? null : k + "=" + (mv === "1" || mv === 1 || mv === true ? 1 : 0));
else if (f[2] === "sel") inner = seg("bsset", k + "=" + (has ? mine : mv), (f[4] || []).slice(0, key === "ratio" ? 5 : 4).map(function (o) { return [k + "=" + o[0], o[1]]; }), nomaster ? null : k + "=" + mv);
else return;
h += lbp(key, FT(lab, tag, inner));
});
return h;
}
/* ONE MASTER PER KIND, SET FROM A COMPONENT (v277, Walid, 15 Dec: "I can tap a button to make it the master component … then shows me another option to apply it … I need to have a second step"; "Hand changed component stay as they are unless I tap set to master in them .. or I tap apply to all from master component. No more than one master"). The stored master stays site.blockStyles.<kind> (the engine reads it as before); site.blockMasters.<kind> names the block that edits it; props.nomaster = a block that stands alone. MAKE MASTER CHANGES NO LOOK: every other block of the kind is first frozen at what it shows (own values written), the chosen block's own values move into the master, then every own value that now equals what the block would get anyway is dropped (KM_PRUNE). APPLY TO ALL (held) and RESET TO MASTER blank the own look of linked blocks; UNLINK freezes; LINK drops only what equals the master. One undo step each */
function kmKind(t) { var kd = kindOf(t); return kd && kindKeys(kd[0]).length ? kd : null; }
function masterId(t) { var kd = kmKind(t), id = kd && (site().blockMasters || {})[kd[0]]; return id && elAny(id) ? id : ""; }
function isMasterEl(e) { return !!e && masterId(e.type) === e.id; }
function isUnlinked(e) { return !!(e && e.props && e.props.nomaster); }
function kmEls(kk) { var out = []; P().order.forEach(function (id) { var q = page(id); (q && q.els || []).forEach(function (e) { var kd = kindOf(e.type); if (kd && kd[0] === kk) out.push(e); }); }); return out; }
function kmDefs(t) { return (E.BLOCK_STYLE[t] || []).filter(function (f) { return !(f[0] === "ink" && chainInk(t)); }); }
function kmX(v) { return v !== "" && v != null; }
function kmRaw(e, f, ph) { var S = (E.bsSite ? E.bsSite(e.type) : (site().blockStyles || {})[e.type]) || {}, k = f[0], L = ph && f[2] === "dp" ? [e.props[k + "M"], S[k + "M"], e.props[k], S[k]] : [e.props[k], S[k]]; for (var i = 0; i < L.length; i++) if (kmX(L[i])) return L[i]; return ""; }
function kmN(f, v) { if (f[2] === "bool") return v === true || v === 1 || v === "1" ? "1" : "0"; return String(v == null ? "" : v).toLowerCase(); }
function kmSeen(e, f) { return kmN(f, kmRaw(e, f, false)) + "|" + kmN(f, kmRaw(e, f, true)); }
function kmFreeze(e) { kmDefs(e.type).forEach(function (f) { var d = kmRaw(e, f, false), m = kmRaw(e, f, true); if (kmX(d)) e.props[f[0]] = d; if (f[2] === "dp" && kmX(m)) e.props[f[0] + "M"] = m; }); }
function kmPrune(e) { kmDefs(e.type).forEach(function (f) { var was = kmSeen(e, f); [f[0], f[0] + "M"].forEach(function (k) { if (!kmX(e.props[k])) return; var v = e.props[k]; delete e.props[k]; if (kmSeen(e, f) !== was) e.props[k] = v; }); }); }
function kmClear(e) { kmDefs(e.type).forEach(function (f) { delete e.props[f[0]]; delete e.props[f[0] + "M"]; }); }
function kmDiff(e) { var c = { type: e.type, props: JSON.parse(JSON.stringify(e.props || {})) }; kmPrune(c); return kmDefs(e.type).filter(function (f) { return kmX(c.props[f[0]]) || kmX(c.props[f[0] + "M"]); }).length; }
function kmOthers(e) { var kd = kmKind(e.type); return kd ? kmEls(kd[0]).filter(function (x) { return x !== e && !isUnlinked(x) && kmDiff(x) > 0; }) : []; }
function kmMake(e) {
var kd = kmKind(e.type), s = site();
if (!kd) return;
kmEls(kd[0]).forEach(function (x) { if (x !== e) kmFreeze(x); });
s.blockStyles = s.blockStyles || {};
kmDefs(e.type).forEach(function (f) { [f[0], f[0] + "M"].forEach(function (k) { if (!kmX(e.props[k])) return; var to = e.type === "gallery" && (E.PIC_KEYS || []).indexOf(f[0]) > -1 ? "image" : e.type; (s.blockStyles[to] = s.blockStyles[to] || {})[k] = e.props[k]; delete e.props[k]; }); });
delete e.props.nomaster;
kmEls(kd[0]).forEach(function (x) { if (x !== e) kmPrune(x); });
(s.blockMasters = s.blockMasters || {})[kd[0]] = e.id;
}
function masterCard(e) {
var kd = kmKind(e.type);
if (!kd) return "";
var mid = masterId(e.type), one = (NAMES[e.type] || kd[1]).toLowerCase(), many = kd[1].toLowerCase(), h = "";
if (!mid) h = '<button class="bd-of-chip is-wide" data-do="km-make">Make master</button><p class="bd-of-hint">Keeps this look as the one master for ' + esc(many) + ". Nothing else changes.</p>";
else if (mid === e.id) { var n = kmOthers(e).length; h = '<div class="bd-of-kmst"><span class="bd-of-kpill">Master ' + esc(one) + "</span></div>" + (n ? '<button class="bd-of-chip is-wide is-lime" data-do="km-all" data-hold="apply this look to ' + n + " more " + esc(n === 1 ? one : many) + '">Hold to apply to all (' + n + ")</button><p class=\"bd-of-hint\">" + n + " " + esc(n === 1 ? one + " differs" : many + " differ") + ". They keep their own look until you hold this to the end.</p>" : '<p class="bd-of-hint">Every linked ' + esc(one) + " follows. A change here reaches them at once.</p>"); }
else if (isUnlinked(e)) h = '<p class="bd-of-hint is-state">Stands alone. Apply to all skips it.</p><button class="bd-of-chip is-wide" data-do="km-link">Link to master</button>';
else { var d = kmDiff(e); h = d ? '<p class="bd-of-hint is-state">Differs from the master in ' + d + (d === 1 ? " setting" : " settings") + '</p><div class="bd-of-chips is-2"><button class="bd-of-chip is-lime" data-do="km-reset">Reset to master</button><button class="bd-of-chip" data-do="km-unlink">Unlink</button></div>' : '<div class="bd-of-kmst"><span class="bd-of-from">' + MS("link") + '<b>Follows the master</b></span></div><button class="bd-of-chip is-wide" data-do="km-unlink">Unlink</button>'; h += '<button class="bd-of-kmalt" data-do="km-make">Make this the master instead</button>'; }
return cardH("Master", h, "bd-of-kmc");
}
/* ADD (Walid, 1 Dec): A PALETTE OF PICTURES. PICK ONE, THEN TAP A BLUE LINE ON THE PAGE WHERE IT GOES */
var ADD_GROUPS = [["Write", [["text", "Text", "Paragraphs, typed on the page"], ["quote", "Quote", "Set apart"], ["list", "List", "Rows; can fold out"]]], ["Pictures", [["image", "Image", "One picture or many: choose several to lay them out"]]], ["Media", [["embed", "Video", "A Vimeo or YouTube link"]]], ["Shape", [["closebtn", "Close button", "Sends this page back where it slid in from"], ["spacer", "Space", "Empty room, or a line; set its width and height"]]], ["Collections", [["posts", "Blog", "Turns the page into a blog: its posts as cards"], ["library", "Library", "Turns the page into a library: its books"]]], ["Shop", [["prod", "Product", "Pictures, words, price, sizes, stock"], ["cartbtn", "Cart button", "The word Cart and how many are in it"], ["cart", "Cart", "The receipt; lay it on a card that slides in"]]], ["Advanced", [["html", "Code", "HTML, an embed, <style>, <script>"]]]];
function tilePic(k) {
var L = function (t, r) { return '<i class="is-l" style="top:' + t + "px;right:" + (r || 8) + 'px"></i>'; };
if (k === "text") return L(9) + L(16) + L(23, 18) + L(30, 30);
if (k === "heading") return '<i class="is-l is-h" style="top:13px;right:24px"></i>' + L(29, 36);
if (k === "quote") return '<i class="is-b" style="left:8px;top:8px;width:2px;height:26px"></i>' + L(11, 14) + L(19, 20) + L(27, 32);
if (k === "list") return [9, 18, 27].map(function (t) { return '<i class="is-b" style="left:8px;top:' + t + 'px;width:4px;height:4px;border-radius:50%"></i><i class="is-l" style="left:16px;top:' + (t + 1) + 'px"></i>'; }).join("");
if (k === "image") return '<i class="is-b" style="inset:6px 8px"></i>';
if (k === "gallery") return [0, 1, 2].map(function (i) { return '<i class="is-b" style="top:8px;bottom:8px;left:' + (8 + i * 29) + '%;width:25%"></i>'; }).join("");
if (k === "embed") return '<i class="is-b is-dk" style="inset:6px 8px"></i><span class="bd-of-ic is-play">play_arrow</span>';
if (k === "rule") return '<i class="is-l is-h" style="top:20px;height:1.5px"></i>';
if (k === "html") return '<span class="is-code">&lt;/&gt;</span>';
if (k === "posts") return [0, 1].map(function (i) { return '<i class="is-b" style="left:8px;right:8px;top:' + (6 + i * 15) + 'px;height:11px"></i>'; }).join("");
if (k === "closebtn") return '<span class="is-code">✕</span>';
if (k === "spacer") return '<i class="is-b is-sp" style="inset:9px 8px"></i>';
if (k === "prod") return [0, 1, 2].map(function (i) { return '<i class="is-b" style="top:6px;height:16px;left:' + (8 + i * 29) + '%;width:25%"></i>'; }).join("") + L(27, 40) + L(33, 60);
if (k === "cartbtn") return '<i class="is-l is-h" style="top:19px;left:8px;right:40px"></i><i class="is-b" style="right:22px;top:16px;width:8px;height:8px;border-radius:50%"></i>';
if (k === "cart") return '<i class="is-b" style="left:8px;top:5px;bottom:5px;width:38%"></i>' + [10, 16, 22, 28].map(function (y) { return '<i class="is-l" style="top:' + y + 'px;left:14px;right:62%"></i>'; }).join("");
if (k === "library") return [0, 1, 2, 3].map(function (i) { return '<i class="is-b" style="top:8px;bottom:8px;left:' + (8 + i * 22) + '%;width:16%"></i>'; }).join("");
return "";
}
function addHTML(p) {
var h = '<div class="bd-of-pal">';
ADD_GROUPS.forEach(function (g) { h += g[1].map(function (x) { return '<button class="bd-of-tile' + (U.placing === x[0] ? " is-on" : "") + '" data-do="add-pick" data-v="' + x[0] + '"><span class="bd-of-tpic" aria-hidden="true">' + tilePic(x[0]) + "</span><b>" + x[1] + "</b></button>"; }).join(""); });
return (U.placing ? '<div class="bd-of-addk">' + chip("add-at", "end", "At the end") + chip("add-pick", "", "Cancel", "is-quiet is-red") + "</div>" : "") + h + "</div>";
}
/* THE ADD PANEL (Walid's paper artifact, 7 Dec): the + of the view bar opens it beside the map (a row under the view bar on a phone). It lists what the chosen page can take; a tile is picked, then a blue line on the page is tapped */
function drawAdd() { var n = $("bd-of-addp"); if (!n) return; var p = page(U.p), on = !!U.addp; n.hidden = !on; if (!on) { put(n, ""); return; } var h = '<div class="bd-of-addh"><span>Add</span><button data-do="addp" aria-label="Close">' + MS("close") + "</button></div>"; if (!p || U.pop) h += '<p class="bd-of-addn">Choose a page first.</p>'; else h += addHTML(p); var y = n.scrollTop, x = n.scrollLeft; if (put(n, h)) { n.scrollTop = y; n.scrollLeft = x; } }
function addName(v) { var n = ""; ADD_GROUPS.forEach(function (g) { g[1].forEach(function (x) { if (x[0] === v) n = x[1]; }); }); return n || v; }
function windowBar() {
var p = page(U.p);
if (!p) return B();
var e = elOf(U.el), base = p.parent ? postBar(p) : pageBar(p);
if (!e) return base;
var i = p.els.indexOf(e), bt = blockTools(e, p);
/* THE LIBRARY'S TOOLS IN FIVE CARDS (Walid, 4 Dec): its look (corners + shadow, which follow all libraries) · Filter | Titles, one toggle each · its place on the page · the chosen book (cover, title, author, link, filter, remove) · adding books */
var custom = "";
if (e.type === "library") {
var card = function (x, cls) { return x ? '<div class="bd-of-card' + (cls ? " " + cls : "") + '">' + x + "</div>" : ""; }, tog = function (key, val, dflt, label) { var on = val == null || val === "" ? !!dflt : !!val && val !== "0"; return '<button class="bd-of-tog' + (on ? " is-on" : "") + '" data-do="prop" data-v="' + key + "=" + (on ? 0 : 1) + '" aria-pressed="' + on + '"><span>' + label + '</span><i class="bd-of-tgi" aria-hidden="true"></i></button>'; };
var bks = e.props.items || [], bk = bks[U.item];
/* THE COVER AS THE OFFICE HAS IT; ONE NOT LOADED YET IS SHOWN FROM THE LIVE SITE */
var csrc = bk && (bk.assetId || bk.file || bk.src) ? E.imgSrc(bk, "edit") : "";
if (bk && bk.file && (!csrc || /^data:image\/(gif|svg)/.test(csrc))) csrc = "/images/" + bk.file;
/* FILTER | TITLES FOLLOW THE LIBRARIES MASTER TOO (Walid on the replica, 4 Dec): they sit in the look card, with the master icon */
var lbx = elBox(e); custom = card(F("Filter", onOff("prop", "filters=0", "filters=1", e.props.filters == null || e.props.filters === "" ? true : !!e.props.filters && e.props.filters !== "0")) + F("Titles", onOff("prop", "titles=0", "titles=1", e.props.titles == null || e.props.titles === "" ? false : !!e.props.titles && e.props.titles !== "0")) + F("Tracing sheet", seg("prop", "sheet=" + (e.props.sheet === "always" ? "always" : e.props.sheet && e.props.sheet !== "0" ? "1" : "0"), [["sheet=0", "Off"], ["sheet=1", "On tap"], ["sheet=always", "Always"]])));
custom += card(bk ? '<div class="bd-of-bhead"><div class="bd-of-bstack">' + count(U.item, bks.length, "books") + updown("item-move", U.item, bks.length) + '</div><button class="bd-of-bcover" data-do="cover" aria-label="Replace the cover" title="Replace the cover">' + (csrc ? '<img src="' + esc(csrc) + '" alt="">' : MS("add_photo_alternate")) + "</button></div>" + F("Title", txt("item.title", bk.title || "", "Title")) + F("Author", txt("item.author", bk.author || "", "Author")) + F("Few words", txt("item.note", bk.note || "", "A line shown on the tracing sheet")) + F("Link", txt("item.href", bk.href || "", "https://", true)) + F("Filter", txt("item.topics", (bk.topics || []).join(", "), "Art, Poetry")) + chip("item-del", null, "Remove book", "is-quiet is-red") : '<div class="bd-of-brow">' + count(-1, bks.length, "books") + "</div>", "bd-of-book");
custom += card(chips(chip("item-add", null, PLUS + "book") + chip("pick", e.id, PLUS + "books from pictures")));
/* v298: one order (note 122): the books, how the library behaves, then its look */
var lcs = custom.split('<div class="bd-of-card'); custom = lcs.slice(2).map(function (x) { return '<div class="bd-of-card' + x; }).join("") + '<div class="bd-of-card' + lcs[1] + lbx;
}
base.blk = {
custom: custom,
/* A BLOCK'S NAME ROW (Walid on the replica, 4 Dec): its name, and beside it the two arrows that move it up or down the page; no Done */
name: '<div class="bd-of-namerow"><span class="bd-of-tag is-ink">' + esc(NAMES[e.type] || e.type) + "</span>" + updown("el-move", i, p.els.length) + "</div>",
/* A PRODUCT'S LOOK IS THE SITE'S (Products card in the site tab); its own is one folded card, like a page's Own look */
/* v228: every block's look is one folded Own look, after its content and its layout */
/* v277: a component's look is its card "Look" (the mock-up), then "Master" */
style: elBox(e, bt.look || ""), /* v295: the look box; Follows · Master stand on the name line (kmBtns) */
layout: bt.layout,
behave: bt.behave,
content: bt.content,
details: bt.details,
end: confirmBtn("el", "Remove", "el-del-yes")
};
return base;
}
/* ON THE WAY TO WINDOW (AND BACK) THE REAL PAGE IS ALREADY DRAWN IN THE SCREEN FRAME AND FADES IN AS THE MAP ZOOMS TO IT, SO THERE IS NO JUMP AT THE END */
function winFade(box, t) {
var wn = $("bd-of-win"), fr = $("bd-of-prev"), W = winAmt();
if (!wn || !fr) return;
var p = W > 0 ? page(winTarget()) : null;
if (!p) { if (wn.getAttribute("style")) wn.setAttribute("style", ""); return; }
var v = V();
wn.setAttribute("style", pos({ l: 0, r: v.w, t: 0, b: v.h }, t) + "display:block;opacity:" + Math.min(1, W * 1.6).toFixed(2) + ";");
wn.querySelectorAll("iframe").forEach(function (f) { f.style.width = v.w + "px"; f.style.height = v.h + "px"; f.style.transform = "scale(" + t.s + ")"; });
var key = p.id + "|" + U.device + "|" + rev(), nx = wn.querySelector("iframe.is-next");
/* THE PAGE IS NOT LOADED ON THE WAY (Walid, 3 Dec): sliding through the views loads nothing; a page already there fades in, any other waits for Window to be held */
if (fr.bdFor !== key && !(nx && nx.bdFor === key)) wn.style.opacity = "0";
}
/* WHAT A DRAWN PAGE HANGS FROM: the paper, or the page itself when it is link only */
function pageRoot(fd) { return fd.getElementById("bd-ly") || fd.querySelector("body > .bd-panel"); }
/* WINDOW: THE REAL PAGE AT THE REAL WINDOW SIZE, EDITED ON THE PAGE ITSELF */
function homeId() { var h = ""; try { h = E.sheetHome(); } catch (err) {} return page(h) ? h : U.p; }
/* HOME STATE: WHICH PAGE THE SITE OPENS ON AND WHICH PAGE EVERY SHEET RESTS ON, READ FROM THE REAL PAGE IN WINDOW (the page you are on, if Window is not open) */
function frameState() {
var fd = null, out = { focus: U.p, k: {} };
if (mode() !== "window") return out;
try { fd = $("bd-of-prev").contentDocument; } catch (err) {}
var ly = fd && pageRoot(fd);
if (!ly) return out;
var w = fd.defaultView, vw = w.innerWidth, vh = w.innerHeight;
if (ly.getAttribute("data-focus")) out.focus = ly.getAttribute("data-focus");
fd.querySelectorAll(".bd-ly-k[data-k]").forEach(function (el) {
if (/\bis-st-(hidden|tuck)\b/.test(el.className)) return;
var best = "", most = 0;
el.querySelectorAll(".bd-ly-pane[data-page]").forEach(function (pn) {
var r = pn.getBoundingClientRect(), a = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
if (a > most) { most = a; best = pn.getAttribute("data-page"); }
});
if (best) out.k[el.getAttribute("data-k")] = best;
});
return out;
}
function stage() {
var box = $("bd-of-map");
var p = page(U.homev ? homeId() : U.p);
box.classList.toggle("is-home", !!U.homev);
if (!box || !p) return;
var v = V();
var cw = SZ.w || box.clientWidth, ch = SZ.h || box.clientHeight;
var s = Math.min((cw - pd(34) * 2) / v.w, (ch - pd(34) * 2) / v.h);
var W = v.w * s, H = v.h * s;
layers(box);
var wn = $("bd-of-win"), wf = $("bd-of-winf"), fr = $("bd-of-prev");
var st = "left:" + ((cw - W) / 2).toFixed(1) + "px;top:" + ((ch - H) / 2).toFixed(1) + "px;width:" + W.toFixed(1) + "px;height:" + H.toFixed(1) + "px;";
wn.setAttribute("style", st);
wf.setAttribute("style", st);
fr.style.width = v.w + "px";
fr.style.height = v.h + "px";
fr.style.transform = "scale(" + s + ")";
var key = p.id + "|" + U.device + "|" + rev(), nx = wn.querySelector("iframe.is-next");
if (fr.bdFor === key && fr.bdHooked !== p.id && !nx) hook();
if (fr.bdFor === key || (nx && nx.bdFor === key)) { wn.classList.remove("is-wait"); return; }
/* THE SAME PAGE, CHANGED: PATCHED AT ONCE, NO WAIT AND NO LOAD */
if (!nx && !ANIMATING && patch(fr, p)) { wn.classList.remove("is-wait"); return; }
winSoon(key, p);
}
/* WINDOW LOADS ITS PAGE ONLY ONCE IT HAS BEEN ON FOR HALF A SECOND (Walid, 3 Dec), so passing through Window on the way to another view loads nothing and nothing lags. An older drawing of the same page stays up meanwhile; another page's does not */
var WIN_T = null, WIN_K = "";
function winSoon(key, p) {
var wn = $("bd-of-win"), fr = $("bd-of-prev"), same = String(fr.bdFor || "").split("|").slice(0, 2).join("|") === key.split("|").slice(0, 2).join("|");
wn.classList.toggle("is-wait", !same);
if (WIN_K === key) return;
WIN_K = key;
clearTimeout(WIN_T);
WIN_T = setTimeout(function () {
WIN_K = "";
var f = $("bd-of-prev"), q = page(U.homev ? homeId() : U.p);
if (mode() !== "window" || ANIMATING || !f || !q || q.id !== p.id || f.bdFor === key) return;
if (!patch(f, q)) render(f, q, String(f.bdFor || "").split("|")[0] === q.id ? scrolls() : null);
}, 500);
}
var WINCSS = null;
function winDoc(p) {
var doc;
var css = siteCSS();
WINCSS = css.replace(/<\/style/gi, "<\\/style");
var js = siteJS();
var alone = E.unlisted(p);
doc = alone ? E.exportPage(p) : E.exportLayered(p, p.title + " — " + site().name);
var body = alone ? E.aloneHTML(p, "view") : E.layerDoc(p, "view");
var back = "<script>try{var k=parent.__bdOfKeep;if(k){document.querySelectorAll(\".bd-ly-content, .bd-ly-pane\").forEach(function(x,i){if(k[i])x.scrollTop=k[i];});}}catch(e){}<\/script>";
doc = doc.replace(/<link rel="stylesheet" href="\/assets\/bd.css">/, "<style>\n" + css.replace(/<\/style/gi, "<\\/style") + "\nhtml::after{display:none}\nhtml.bd-of-still *,html.bd-of-still *::before,html.bd-of-still *::after{transition:none !important;animation:none !important}\n.bd-of-can{cursor:pointer}\nhtml.bd-of-still .bd-flow{background-image:repeating-linear-gradient(to right,rgba(43,75,255,.45) 0,rgba(43,75,255,.45) 1px,rgba(43,75,255,.07) 1px,rgba(43,75,255,.07) calc(var(--bd-colw) - 1px),rgba(43,75,255,.45) calc(var(--bd-colw) - 1px),rgba(43,75,255,.45) var(--bd-colw),transparent var(--bd-colw),transparent calc(var(--bd-colw) + var(--bd-gap)))}\nhtml.bd-of-wire .bd-flow > .bd-el,html.bd-of-wire .bd-head{outline:1px solid rgba(43,75,255,.9);outline-offset:-1px;background:rgba(43,75,255,.1) !important;border-color:transparent !important;box-shadow:none !important;color:transparent !important;text-shadow:none !important;min-height:18px}\nhtml.bd-of-wire .bd-flow > .bd-el > *,html.bd-of-wire .bd-head > *{visibility:hidden !important}\nhtml.bd-of-wire .bd-head::before{content:\"Title\" !important}\nhtml.bd-of-wire .bd-flow > .bd-el::before,html.bd-of-wire .bd-head::before{content:attr(data-ofn);position:absolute;visibility:visible;margin:calc(5px * var(--of-ws,1)) 0 0 calc(22px * var(--of-ws,1));padding:0;font:500 calc(10px * var(--of-ws,1))/1 -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",Arial,sans-serif;letter-spacing:0;text-transform:none;white-space:nowrap;color:rgb(43,75,255);background:none;border:0;width:auto;height:auto;pointer-events:none}\nhtml.bd-of-still .bd-spacer{outline:1px dashed rgba(43,75,255,.45);outline-offset:-1px;background:rgba(43,75,255,.05)}\n[contenteditable]{cursor:text;-webkit-user-select:text;user-select:text;outline:none}\n</style>").replace(/<script src="\/assets\/bd.js" defer><\/script>/, "<script>window.BD_PREVIEW = true;<\/script>").replace(/<body([^>]*)>[\s\S]*<\/body>/, function (m, a) { return "<body" + a + ">\n" + body + "\n" + back + "\n<script>\n" + js.replace(/<\/script/gi, "<\\/script") + "\n<\/script>\n</body>"; });
return doc;
}
/* A CHANGE MADE IN WINDOW PATCHES THE PAGE THAT IS UP (Walid, 3 Dec: "this is unusable"): the page used to be loaded again from nothing after every change (every picture, the fonts, the site's script). Now the new drawing is compared with the last one; when only its styles, attributes or words differ, just those are written into the page that is already there. Anything else (a block added, moved or removed, an undo, another page or device) still loads the page again */
var PATCHED = null, PATCHWHY = "";
function why(t) { PATCHWHY = t; return false; }
window.bdOfWhy = function () { return PATCHWHY; };
function styleMap(v) { var d = document.createElement("i"), o = {}; d.style.cssText = v || ""; for (var i = 0; i < d.style.length; i++) o[d.style[i]] = d.style.getPropertyValue(d.style[i]) + (d.style.getPropertyPriority(d.style[i]) ? " !important" : ""); return o; }
function patchOps(a, b, path, ops) {
if (a.nodeType !== b.nodeType) return false;
if (a.nodeType === 3 || a.nodeType === 8) { if (a.data !== b.data) ops.push({ path: path, text: b.data }); return true; }
if (a.nodeType !== 1) return true;
if (a.tagName !== b.tagName) return false;
if (a.tagName === "SCRIPT" || a.tagName === "STYLE") return a.textContent === b.textContent;
var at = {}, ch = null, i;
for (i = 0; i < a.attributes.length; i++) at[a.attributes[i].name] = 1;
for (i = 0; i < b.attributes.length; i++) at[b.attributes[i].name] = 1;
Object.keys(at).forEach(function (n) { var x = a.getAttribute(n), y = b.getAttribute(n); if (x !== y) { ch = ch || {}; ch[n] = [x, y]; } });
if (ch) ops.push({ path: path, attrs: ch });
var A = a.childNodes, B = b.childNodes;
if (A.length !== B.length) {
/* SOMETHING WAS PUT IN OR TAKEN OUT IN ONE PLACE (a page's title, say): the children before and after it are the same ones; what was put in may hold no block (a block needs its hooks, so the page loads again) */
var sig = function (n) { return n.nodeType + (n.nodeType === 1 ? n.tagName + "." + n.className : ""); }, pre = 0, suf = 0, m = Math.min(A.length, B.length);
while (pre < m && sig(A[pre]) === sig(B[pre])) pre++;
while (suf < m - pre && sig(A[A.length - 1 - suf]) === sig(B[B.length - 1 - suf])) suf++;
if (pre + suf !== m) return false;
for (i = 0; i < pre; i++) if (!patchOps(A[i], B[i], path.concat(i), ops)) return false;
for (i = 0; i < suf; i++) if (!patchOps(A[A.length - 1 - i], B[B.length - 1 - i], path.concat(A.length - 1 - i), ops)) return false;
if (A.length > B.length) for (i = pre; i < A.length - suf; i++) ops.push({ path: path.concat(i), out: true });
else {
var add = [];
for (i = pre; i < B.length - suf; i++) { if (B[i].nodeType === 1 && (B[i].classList.contains("bd-el") || B[i].querySelector(".bd-el, script"))) return false; add.push(B[i]); }
ops.push({ path: path, at: pre, add: add });
}
return true;
}
for (i = 0; i < A.length; i++) if (!patchOps(A[i], B[i], path.concat(i), ops)) return false;
return true;
}
/* THE SAME BLOCKS IN ANOTHER ORDER (v227): a block moved on its page is the same node put elsewhere, so the page is not loaded again. Every flow whose run of blocks changed is laid again from the nodes that are already there, in the last drawing and in the live page alike; after that the usual comparison finds only styles and attributes */
function patchOrder(old, nd, fd) {
var A = old.body.querySelectorAll(".bd-flow"), B = nd.body.querySelectorAll(".bd-flow"), Lv = fd.body.querySelectorAll(".bd-flow"), i, bad = false;
var ids = function (fl) { return Array.prototype.map.call(fl.childNodes, function (c) { return c.nodeType === 1 ? elIdOf(c) || "?" : ""; }).filter(function (x) { return x; }); };
/* NOTHING MOVED: the usual comparison takes it from here */
if (A.length !== B.length) return true;
var sameRun = true;
for (i = 0; i < B.length; i++) if (ids(A[i]).join() !== ids(B[i]).join()) sameRun = false;
if (sameRun) return true;
if (Lv.length !== B.length) return false;
var maps = [old, fd].map(function (doc, w) { var m = {}; Array.prototype.forEach.call(w ? Lv : A, function (fl) { Array.prototype.forEach.call(fl.children, function (c) { var id = elIdOf(c); if (!id || m[id]) bad = true; else m[id] = c; }); }); return m; });
var plan = [];
for (i = 0; i < B.length; i++) {
var want = ids(B[i]);
if (want.indexOf("?") > -1 || want.some(function (id) { return !maps[0][id] || !maps[1][id]; })) return false;
if (want.join() !== ids(A[i]).join() || want.join() !== ids(Lv[i]).join()) plan.push(i);
}
if (bad) return false;
[[A, maps[0], old], [Lv, maps[1], fd]].forEach(function (x) {
plan.forEach(function (j) { var fl = x[0][j]; while (fl.firstChild) fl.removeChild(fl.firstChild); });
plan.forEach(function (j) { Array.prototype.forEach.call(B[j].childNodes, function (c) { var id = c.nodeType === 1 ? elIdOf(c) : ""; x[0][j].appendChild(id ? x[1][id] : x[2].createTextNode(c.nodeType === 3 ? c.data : "")); }); });
});
return true;
}
/* THE SAME NODE IN THE LIVE PAGE: the path is walked through the drawing's own children; the page's script may have added nodes of its own at the end, never in between (checked by tag) */
function patchNode(root, ref, path) {
var n = root, r = ref;
for (var i = 0; i < path.length; i++) {
r = r.childNodes[path[i]];
n = n.childNodes[path[i]];
if (!n || !r || n.nodeType !== r.nodeType || (n.nodeType === 1 && n.tagName !== r.tagName)) return null;
}
return n;
}
function patch(fr, p) {
var L = PATCHED, fd = null;
if (!L || L.fr !== fr || L.pid !== p.id || L.dev !== U.device || L.p !== p || L.els.length !== p.els.length || L.els.some(function (e) { return p.els.indexOf(e) < 0; })) return why("another page, device, or new blocks");

try { fd = fr.contentDocument; } catch (err) {}
if (!fd || !pageRoot(fd) || fr.parentNode.querySelector("iframe.is-next")) return why("a page is loading");
var nd;
try { nd = new DOMParser().parseFromString(winDoc(p), "text/html"); } catch (err) { return why("the page could not be drawn"); }
var os = L.dom.head.querySelectorAll("style"), ns = nd.head.querySelectorAll("style"), ls = fd.head.querySelectorAll("style"), ops = [], i;
if (os.length !== ns.length || ls.length < ns.length) return why("its styles are not as they were");
if (!patchOrder(L.dom, nd, fd)) return why("its blocks could not be put in their new order");
L.els = p.els.slice();
if (!patchOps(L.dom.body, nd.body, [], ops)) return why("its structure changed");
var todo = [];
for (i = 0; i < ops.length; i++) { var n = patchNode(fd.body, L.dom.body, ops[i].path); if (!n) return why("the page is not as it was drawn"); todo.push([n, ops[i], ops[i].add ? n.childNodes[ops[i].at] || null : null]); }
for (i = 0; i < ns.length; i++) if (os[i].textContent !== ns[i].textContent) ls[i].textContent = ns[i].textContent;
todo.forEach(function (x) {
var n = x[0], o = x[1];
if (o.text != null) { n.data = o.text; return; }
if (o.out) { n.remove(); return; }
if (o.add) { o.add.forEach(function (c) { n.insertBefore(fd.importNode(c, true), x[2] && x[2].parentNode === n ? x[2] : null); }); return; }
Object.keys(o.attrs).forEach(function (k) {
var was = o.attrs[k][0], now = o.attrs[k][1];
if (k === "class") { var A = (was || "").split(/\s+/), B = (now || "").split(/\s+/); A.forEach(function (c) { if (c && B.indexOf(c) < 0) n.classList.remove(c); }); B.forEach(function (c) { if (c && A.indexOf(c) < 0) n.classList.add(c); }); }
else if (k === "style") { var S = styleMap(was), T = styleMap(now); Object.keys(S).forEach(function (q) { if (!(q in T)) n.style.removeProperty(q); }); Object.keys(T).forEach(function (q) { if (S[q] !== T[q]) n.style.setProperty(q, T[q].replace(/ !important$/, ""), / !important$/.test(T[q]) ? "important" : ""); }); }
else if (now == null) n.removeAttribute(k);
else n.setAttribute(k, now);
});
});
PATCHWHY = "";
L.dom = nd;
fr.bdFor = p.id + "|" + U.device + "|" + rev();
try { fd.defaultView.dispatchEvent(new Event("resize")); } catch (err) {}
winHandles();
tagsDraw();
mark();
return true;
}
/* FOR qa/patch.js: load the page again from nothing, to compare it with the patched one */
/* FOR qa/sizes.js: every page that sits in a sheet, how tall it is and how tall its content needs it */
window.bdOfSizes = function () { var o = []; K().forEach(function (k) { try { geo(k).slots.forEach(function (sl) { o.push({ id: sl.q.id, name: nameOf(sl.q), h: sl.box.b - sl.box.t, need: pageNeed(sl.q) }); }); } catch (e) {} }); return o; };
window.bdOfFull = function () { PATCHED = null; restage(); };
function render(fr, p, keep) {
var key = p.id + "|" + U.device + "|" + rev(), doc, dom = null;
try {
doc = winDoc(p);
window.__bdOfKeep = keep || null;
try { dom = new DOMParser().parseFromString(doc, "text/html"); } catch (err2) {}
} catch (err) {
doc = "<p style=\"font:14px sans-serif;padding:20px\">The page could not be drawn: " + esc(err && err.message || err) + "</p>";
note("The page could not be drawn: " + (err && err.message || err));
}
/* THE FIRST DRAWING GOES STRAIGHT IN; A NEW ONE LOADS UNSEEN BESIDE THE OLD AND TAKES ITS PLACE WHEN IT IS READY, SO THE PAGE NEVER GOES BLANK */
var box = fr.parentNode;
Array.prototype.slice.call(box.querySelectorAll("iframe.is-next")).forEach(function (x) { clearInterval(x.bdT); x.remove(); });
var nf = fr;
if (fr.bdFor) {
nf = document.createElement("iframe");
nf.className = "is-next";
nf.title = fr.title;
nf.style.cssText = fr.style.cssText;
nf.style.visibility = "hidden";
box.appendChild(nf);
}
nf.bdFor = key;
PATCHED = dom ? { fr: nf, pid: p.id, dev: U.device, p: p, els: p.els.slice(), dom: dom } : null;
var tries = 0;
clearInterval(nf.bdT);
nf.bdT = setInterval(function () {
var fd = null;
try { fd = nf.contentDocument; } catch (err) {}
if (++tries > 400 || !nf.isConnected) return clearInterval(nf.bdT);
if (!fd || fd.URL !== "about:srcdoc" || fd.readyState === "loading" || !pageRoot(fd)) { if (fd && fd.readyState === "complete" && fd.URL === "about:srcdoc" && !pageRoot(fd) && fd.body && fd.body.textContent) { clearInterval(nf.bdT); swap(); box.classList.remove("is-wait"); } return; }
clearInterval(nf.bdT);
swap();
box.classList.remove("is-wait");
hook();
}, 50);
function swap() {
if (nf === fr) return;
if (fr.isConnected) fr.remove();
nf.id = "bd-of-prev";
nf.classList.remove("is-next");
nf.style.visibility = "";
}
nf.srcdoc = doc;
}
function scrolls() {
var keep = null;
try { var fd = $("bd-of-prev").contentDocument; keep = []; fd.querySelectorAll(".bd-ly-content, .bd-ly-pane").forEach(function (x, i) { keep[i] = x.scrollTop; }); } catch (err) {}
return keep;
}
function restage() { var fr = $("bd-of-prev"), p = page(U.p); if (mode() === "window") { if (fr && p && !patch(fr, p)) render(fr, p, scrolls()); } else { drawList(); drawMap(); } drawBar(); }
function mark() {
try {
var fd = $("bd-of-prev").contentDocument;
fd.querySelectorAll(".bd-of-on").forEach(function (n) { n.classList.remove("bd-of-on"); });
var n = U.el && fd.querySelector(".bd-e-" + U.el);
var e = elOf(U.el);
if (n && e && e.type === "library" && U.item > -1 && e.props.items[U.item]) n = n.querySelector('.bd-lib-item[data-k="' + e.props.items[U.item].id + '"]') || n;
if (n && !n.isContentEditable) n.classList.add("bd-of-on");
} catch (err) {}
}
/* PEN IN WINDOW (Walid, note 22): EVERY BLOCK OF THE PAGE HAS A FAINT ORANGE FRAME WITH ITS KIND'S ICON; THE TAPPED ONE IS SOLID. DRAWN OVER THE FRAME, NEVER INSIDE THE PAGE (so nothing of it can be saved into the text) */
var TAG_ICON = { text: "T", quote: "\u201C", image: "\u25A3", gallery: "\u25A6", video: "\u25B6", list: "\u2261", toggle: "\u25BE", rule: "\u2014", posts: "\u25A4", postinfo: "i", pager: "\u21C6", library: "\u25A5", link: "\u2197", indexlink: "\u2197", sheetmenu: "\u2630", html: "</>", menubtn: "\u2630" };
function tagsDraw() {
var t = $("bd-of-tags");
if (!t) return;
var fr = $("bd-of-prev"), fd = null;
if (mode() !== "window" || !U.pen || U.homev || !fr) { if (t.bdH) { t.innerHTML = ""; t.bdH = ""; } return; }
try { fd = fr.contentDocument; } catch (err) {}
if (!fd || !fd.body) return;
var s = fr.getBoundingClientRect().width / (fr.offsetWidth || 1), w = fd.defaultView, vw = w.innerWidth, vh = w.innerHeight, h = "";
fd.querySelectorAll("[data-of]").forEach(function (n) {
var e = elOf(n.getAttribute("data-of"));
if (!e) return;
var r = n.getBoundingClientRect();
if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) return;
var l = Math.max(0, r.left), tp = Math.max(0, r.top), rt = Math.min(vw, r.right), b = Math.min(vh, r.bottom);
h += '<div class="bd-of-otag' + (U.el === e.id ? " is-on" : "") + '" style="left:' + (l * s).toFixed(1) + "px;top:" + (tp * s).toFixed(1) + "px;width:" + ((rt - l) * s).toFixed(1) + "px;height:" + ((b - tp) * s).toFixed(1) + 'px"><i>' + esc(TAG_ICON[e.type] || "\u25A1") + "</i></div>";
});
/* ADD: A BLUE LINE ABOVE EVERY BLOCK OF THIS PAGE AND UNDER THE LAST ONE OF EACH COLUMN; A TAP PUTS THE NEW BLOCK THERE */
if (U.placing) {
var pg = page(U.p), last = {}, lab = esc("+ " + addName(U.placing));
if (pg) pg.els.forEach(function (e) { if (e.type !== "pager") last[E.nCols(pg) > 1 ? E.colOf(e, pg) : 1] = e.id; });
var line = function (y, l, wd, v) { if (y < -4 || y > vh + 4) return ""; return '<button class="bd-of-ins" data-do="add-at" data-v="' + v + '" style="left:' + (l * s).toFixed(1) + "px;top:" + (y * s - 14).toFixed(1) + "px;width:" + (wd * s).toFixed(1) + 'px"><span>' + lab + "</span></button>"; };
fd.querySelectorAll("[data-of]").forEach(function (n) {
var e = elOf(n.getAttribute("data-of"));
if (!e) return;
var r = n.getBoundingClientRect();
if (r.width < 2) return;
h += line(r.top - 6, r.left, r.width, e.id + "|b");
if (Object.keys(last).some(function (c) { return last[c] === e.id; })) h += line(r.bottom + 6, r.left, r.width, e.id + "|a");
});
}
fd.querySelectorAll("[data-ofp]").forEach(function (n) {
var r = n.getBoundingClientRect();
if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) return;
var l = Math.max(0, r.left), tp = Math.max(0, r.top), rt = Math.min(vw, r.right), b = Math.min(vh, r.bottom);
h += '<div class="bd-of-otag is-other" style="left:' + (l * s).toFixed(1) + "px;top:" + (tp * s).toFixed(1) + "px;width:" + ((rt - l) * s).toFixed(1) + "px;height:" + ((b - tp) * s).toFixed(1) + 'px"></div>';
});
if (h !== t.bdH) { t.innerHTML = h; t.bdH = h; }
}
setInterval(function () { if (!ANIMATING) tagsDraw(); }, 250);
/* WINDOW, EDITING (Walid, 3 Dec): THE CHOSEN SHEET OR PAGE KEEPS ITS RED BARS ON THE REAL PAGE, MEASURED FROM IT; A PAGE SMALLER THAN THE WINDOW KEEPS ITS MOVE GRIP */
/* THE REAL PAGE FOLLOWS A DRAG: only the site's CSS changes while an edge is pulled, so it alone is made again (E.exportCSS) and written into the page's own <style>, once a frame. PATCHED.dom gets the same text, so the patch at the end finds the page as it was drawn */
var LIVEQ = 0, LIVEWHY = "", LIVECOLS = null;
window.bdOfLive = function () { return LIVEWHY; };
function liveWin() {
if (LIVEQ) return;
LIVEQ = requestAnimationFrame(function () {
LIVEQ = 0;
var fr = $("bd-of-prev"), L = PATCHED, fd = null;
if (!L || L.fr !== fr || mode() !== "window") { LIVEWHY = "no page drawn"; return; }
try { fd = fr.contentDocument; } catch (err) {}
if (!fd) { LIVEWHY = "no frame"; return; }
var os = L.dom.head.querySelectorAll("style"), ls = fd.head.querySelectorAll("style"), i;
var esc2 = function (c) { return c.replace(/<\/style/gi, "<\\/style"); };
if (WINCSS == null) { LIVEWHY = "no page drawn"; return; }
var cssAt = -1;
for (i = 0; i < os.length; i++) if (os[i].textContent.indexOf(WINCSS) > -1) { cssAt = i; break; }
if (cssAt < 0 || !ls[cssAt]) { LIVEWHY = "its style was not found"; return; }
var css = esc2(E.exportCSS());
if (css === WINCSS) { LIVEWHY = "same"; return; }
/* A PAPER THAT GAINS OR LOSES A COLUMN LAYS ITS BLOCKS AGAIN (v226): they travel to their new columns (v227), they do not jump */
var csig = (css.match(/--bd-cols:\s*\d+/g) || []).join(), flp = null;
if (LIVECOLS != null && csig !== LIVECOLS && !still()) { flp = []; flowEls(fd, function (fl) { Array.prototype.forEach.call(fl.children, function (k) { if (elIdOf(k)) flp.push({ n: k, a: k.getBoundingClientRect(), size: true }); }); }); }
LIVECOLS = csig;
var txt = os[cssAt].textContent, at = txt.indexOf(WINCSS);
txt = txt.slice(0, at) + css + txt.slice(at + WINCSS.length);
WINCSS = css;
L.cssAt = cssAt;
LIVEWHY = "drawn";
os[L.cssAt].textContent = txt;
ls[L.cssAt].textContent = txt;
if (flp && flp.length) flipPlay(flp, 200);
try { fr.contentWindow.dispatchEvent(new fr.contentWindow.Event("resize")); } catch (err) {}
});
}
function winHandles() {
var hd = $("bd-of-whand");
if (!hd) return;
if ((DRAG && DRAG.lift) || (FLIPT && FLIPT.lift)) return;
var fr = $("bd-of-prev"), fd = null, out = "";
if (mode() !== "window" || !U.pen || U.homev || !fr || U.placing) { if (hd.bdH) { hd.innerHTML = ""; hd.bdH = ""; } WR = null; return; }
var s = fr.getBoundingClientRect().width / (fr.offsetWidth || 1);
WT = { s: s, ox: 0, oy: 0 };
var r = null, kind = "";
if (DRAG && DRAG.wr && DRAG.m) {
var a = DRAG.wr, st = DRAG.start, m = DRAG.m;
r = DRAG.kind === "lmove" ? { l: a.l + (m.l - st.l), r: a.r + (m.l - st.l), t: a.t + (m.t - st.t), b: a.b + (m.t - st.t) } : { l: a.l + (m.l - st.l), r: a.r - (m.r - st.r), t: a.t + (m.t - st.t), b: a.b - (m.b - st.b) };
kind = DRAG.kind === "lmove" ? "loose" : DRAG.kind;
} else {
try { fd = fr.contentDocument; } catch (err) {}
if (!fd || !pageRoot(fd)) return;
var un = function (list) { var u = null; list.forEach(function (n) { var b = n.getBoundingClientRect(); if (b.width < 2 || b.height < 2) return; u = u ? { l: Math.min(u.l, b.left), r: Math.max(u.r, b.right), t: Math.min(u.t, b.top), b: Math.max(u.b, b.bottom) } : { l: b.left, r: b.right, t: b.top, b: b.bottom }; }); return u; };
var k = selK(), lp = loosePage();
if (skOn() && k) { r = un(fd.querySelectorAll('.bd-ly-k[data-k="' + k.id + '"] .bd-ly-paper')); kind = "sheet"; }
else if (lp) { var art = fd.querySelector('.bd-ly-art[data-id="' + lp.id + '"]'); art = art || fd.querySelector(".bd-pg-" + lp.id); r = art ? un([art.querySelector(".bd-pg-" + lp.id) || art]) : null; kind = "loose"; }
else if (k && U.p && (k.pages || []).indexOf(U.p) > -1) { r = un(fd.querySelectorAll('.bd-ly-k[data-k="' + k.id + '"] .bd-ly-pane[data-page="' + U.p + '"] > .bd-ly-paper')); kind = "page"; }
if (r) { var v = V(); r = { l: Math.max(0, r.l), r: Math.min(v.w, r.r), t: Math.max(0, r.t), b: Math.min(v.h, r.b) }; }
WR = r;
}
var bel = U.el && elOf(U.el);
if (bel && !skOn()) {
var bfd = null;
try { bfd = fr.contentDocument; } catch (err) {}
var bn = bfd && bfd.querySelector(".bd-e-" + bel.id);
if (bn) { var bb = bn.getBoundingClientRect(); if (bb.width > 1 && bb.bottom > 0) { var isF = bn.parentNode && bn.parentNode.classList && bn.parentNode.classList.contains("bd-flow"); out += blockBars(bel, { l: bb.left, r: bb.right, t: bb.top, b: bb.bottom }, isF, WT); } 
/* ONE THING AT A TIME (Walid, 3 Dec): while a block is chosen only its own bars can be dragged; the page's edges come back when the block is let go */
if (bn && !(DRAG && DRAG.wr)) r = null;
}
}
if (r) {
out = out + '<div class="bd-of-lbox" style="left:' + (r.l * s).toFixed(1) + "px;top:" + (r.t * s).toFixed(1) + "px;width:" + ((r.r - r.l) * s).toFixed(1) + "px;height:" + ((r.b - r.t) * s).toFixed(1) + 'px"></div>' + handles(r, WT, kind) + (kind === "loose" ? grip(r, WT) : "");
}
if (out !== hd.bdH) { hd.innerHTML = out; hd.bdH = out; }
}
setInterval(function () { if (!DRAG && !ANIMATING) winHandles(); }, 300);
/* THE TEXT BAR: TEXT · HEADING · B · I · U · S · LINK, FLOATING ABOVE THE TEXT BLOCK BEING EDITED (below it when there is no room above) */
/* ALIGN (v263): Left · Centre · Right for the whole text block (props.align), three small drawings */
function FTB_AL(d) { return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
var FTB = [["formatBlock", "p", "Text", "Text"], ["formatBlock", "h2", "Heading", "Heading"], ["formatBlock", "blockquote", "\u201C", "Quote"], ["insertUnorderedList", "", "\u2022", "Bullets"], null, ["align", "left", FTB_AL("M2 4h12M2 8h7M2 12h10"), "Align left"], ["align", "center", FTB_AL("M2 4h12M4.5 8h7M3 12h10"), "Align centre"], ["align", "right", FTB_AL("M2 4h12M7 8h7M4 12h10"), "Align right"], null, ["bold", "", "<b>B</b>", "Bold"], ["italic", "", "<em>I</em>", "Italic"], ["underline", "", '<span class="is-u">U</span>', "Underline"], ["strikeThrough", "", '<span class="is-s">S</span>', "Strike through"], ["superscript", "", "x\u00B2", "Footnote mark"], null, ["link", "", "Link", "Link"]];
function ftbDraw() {
var b = $("bd-of-ftb");
if (!b) return;
var e = elOf(U.el), fr = $("bd-of-prev"), fd = null;
var off = function () { if (!b.hidden) b.hidden = true; };
if (mode() !== "window" || !U.pen || wireOn() || U.homev || !e || (e.type !== "text" && e.type !== "quote") || U.linking || (DRAG && DRAG.type === "blk")) return off();
try { fd = fr.contentDocument; } catch (err) {}
var n = fd && fd.querySelector(".bd-e-" + e.id);
if (!n) return off();
if (!b.bdBuilt) {
b.innerHTML = FTB.map(function (x) { return x ? '<button type="button" ' + (x[0] === "link" ? 'data-do="link"' : 'data-cmd="' + x[0] + '"' + (x[1] ? ' data-arg="' + x[1] + '"' : "")) + (x[0] === "formatBlock" || x[0] === "align" ? " data-blk" : "") + ' aria-label="' + x[3] + '">' + x[2] + "</button>" : "<i></i>"; }).join("");
b.addEventListener("pointerdown", function (ev) { ev.preventDefault(); });
b.bdBuilt = true;
}
/* WHAT IS LIT: the block's role (Text or Heading, always one of the two for those roles), Quote and Bullets when the caret's line is one, the rest as the browser says */
var role = e.type === "text" ? (E.textStyle ? E.textStyle(e.props) : e.props.style || "body") : "", an = null, inQ = false, inL = false;
try { var fs = fd.defaultView.getSelection(); an = fs.rangeCount ? fs.getRangeAt(0).startContainer : null; if (an && an.nodeType !== 1) an = an.parentNode; if (an && !n.contains(an)) an = null; } catch (err) {}
if (an) { var qn = an.closest("blockquote"), ln = an.closest("li"); inQ = !!qn && qn !== n && n.contains(qn); inL = !!ln && n.contains(ln); }
else { inQ = e.type === "text" && !!n.querySelector("blockquote") && !n.querySelector(":scope > p, :scope > ul, :scope > ol"); inL = !!n.querySelector("li") && !n.querySelector("p"); }
b.classList.toggle("is-q", e.type === "quote");
b.querySelectorAll("button").forEach(function (x, i) {
var c = x.getAttribute("data-cmd"), a = x.getAttribute("data-arg"), on = false;
try { on = c === "align" ? e.type === "text" && (e.props.align || "left") === a : c === "formatBlock" ? (a === "p" ? role === "body" : a === "blockquote" ? inQ : role === "heading") : c === "insertUnorderedList" ? inL : c === "superscript" ? !!(an && an.closest("sup") && n.contains(an.closest("sup"))) : c ? fd.queryCommandState(c) : false; } catch (err) {}
x.classList.toggle("is-on", !!on);
x.setAttribute("aria-pressed", on ? "true" : "false");
});
var w = $("bd-of-win"), s = fr.getBoundingClientRect().width / (fr.offsetWidth || 1), r = n.getBoundingClientRect(), W = w.clientWidth, H = w.clientHeight;
b.hidden = false;
var bw = b.offsetWidth, bh = b.offsetHeight, top = r.top * s - bh - 8;
if (top < 6) top = Math.min(H - bh - 6, r.bottom * s + 8);
var left = Math.max(6, Math.min(W - bw - 6, r.left * s));
b.style.left = left.toFixed(1) + "px";
b.style.top = Math.max(6, top).toFixed(1) + "px";
}
setInterval(function () { if (!ANIMATING) ftbDraw(); }, 200);
/* A TEXT'S MARKUP IS ALWAYS THE SAME FEW THINGS: paragraphs, quoted paragraphs, list rows; inside them strong, em, u, s, sup, a, br. Whatever the browser leaves behind while a format is switched (a quote inside a quote, a heading round a list, a styled span where a footnote mark was) is read into rows (textRows) and written again plain (textOut). \uE000 / \uE001 mark the selection on the way through */
var T_INL = { STRONG: "strong", B: "strong", EM: "em", I: "em", U: "u", S: "s", STRIKE: "s", DEL: "s", SUP: "sup", A: "a" };
var T_BLK = /^(P|DIV|H[1-6]|BLOCKQUOTE|UL|OL|LI)$/;
var T_MK = /[\uE000\uE001]/g;
function hasMk(t) { return t.indexOf("\uE000") >= 0 || t.indexOf("\uE001") >= 0; }
function textRows(h, type) {
var d = document.createElement("div"), rows = [], cur = null, ids = 0;
/* A MARK BEFORE THE FIRST LINE OR AFTER THE LAST IS KEPT ASIDE (the cleaner would take it for loose words and put the whole text in one paragraph) */
var lead = "", trail = "";
h = String(h || "").replace(/^\s*([\uE000\uE001]+)\s*(?=<(p|div|h[1-6]|blockquote|ul|ol)\b)/i, function (m, a) { lead = a; return ""; }).replace(/(<\/(?:p|div|h[1-6]|blockquote|ul|ol)>)\s*([\uE000\uE001]+)\s*$/i, function (m, a, z) { trail = z; return a; });
d.innerHTML = E.cleanHTML ? E.cleanHTML(h) : h;
var inl = function (n, open) {
if (n.nodeType === 3) return esc(n.nodeValue);
if (n.nodeType !== 1) return "";
if (n.tagName === "BR") return "<br>";
var t = T_INL[n.tagName], kids = "";
var o2 = t && open.indexOf(t) < 0 ? open.concat(t) : open;
Array.prototype.forEach.call(n.childNodes, function (c) { kids += inl(c, o2); });
if (!t || o2 === open) return kids;
if (!kids.replace(/<br>/g, "").trim()) return kids;
if (t === "a") return n.getAttribute("href") ? '<a href="' + esc(n.getAttribute("href")) + '"' + (n.getAttribute("target") ? ' target="' + esc(n.getAttribute("target")) + '"' : "") + (n.getAttribute("rel") ? ' rel="' + esc(n.getAttribute("rel")) + '"' : "") + ">" + kids + "</a>" : kids;
return "<" + t + ">" + kids + "</" + t + ">";
};
var row = function (c) { cur = { li: c.li ? c.li : 0, ol: !!c.ol, q: c.q || 0, html: "" }; rows.push(cur); return cur; };
var walk = function (n, c, inLi) {
Array.prototype.forEach.call(n.childNodes, function (k) {
if (k.nodeType === 3) { if (!cur && !k.nodeValue.trim()) return; if (!cur) row(c).loose = !inLi; cur.html += esc(k.nodeValue); return; }
if (k.nodeType !== 1) return;
var tag = k.tagName;
if (!T_BLK.test(tag)) { if (k.querySelector && k.querySelector("p,div,h1,h2,h3,h4,h5,h6,blockquote,ul,ol,li")) return walk(k, c, inLi); (cur || row(c)).html += inl(k, []); return; }
if (tag === "BLOCKQUOTE") { if (!inLi) cur = null; walk(k, { li: c.li, ol: c.ol, q: type === "quote" ? 0 : c.q || ++ids }, inLi); if (!inLi) cur = null; return; }
if (tag === "UL" || tag === "OL") { cur = null; walk(k, { li: c.li || ++ids, ol: c.li ? c.ol : tag === "OL", q: c.q }, false); cur = null; return; }
if (tag === "LI") { cur = null; row(c.li ? c : { li: ++ids, q: c.q }); walk(k, c, true); cur = null; return; }
if (inLi) { if (cur && cur.html) cur.html += "<br>"; walk(k, c, true); return; }
cur = null; walk(k, { li: 0, q: c.q }, false); cur = null;
});
};
walk(d, { li: 0, q: 0 }, false);
if (lead) rows.unshift({ li: 0, ol: false, q: 0, html: lead, loose: true });
if (trail) rows.push({ li: 0, ol: false, q: 0, html: trail, loose: true });
rows.forEach(function (r) { var x; do { x = r.html; r.html = r.html.replace(/<\/(strong|em|u|s|sup)><\1>/g, "").replace(/(<br>)+([\uE000\uE001]*)$/, "$2").replace(/^([\uE000\uE001]*)(<br>)+/, "$1"); } while (x !== r.html); });
return rows;
}
function textOut(rows, live) {
var out = "", q = 0, li = 0, ol = false;
var shut = function (r) { if (li && (!r || r.li !== li || r.q !== q)) { out += ol ? "</ol>" : "</ul>"; li = 0; } if (q && (!r || r.q !== q)) { out += "</blockquote>"; q = 0; } };
rows.forEach(function (r) {
var h = live ? r.html : r.html.replace(T_MK, "");
if (!h.replace(T_MK, "").replace(/<br>/g, "").trim() && !(live && hasMk(r.html))) return;
shut(r);
if (r.q && !q) { out += "<blockquote>"; q = r.q; }
if (r.li && !li) { out += r.ol ? "<ol>" : "<ul>"; li = r.li; ol = r.ol; }
out += r.li ? "<li>" + h + "</li>" : "<p>" + h + "</p>";
});
shut(null);
return out || "<p></p>";
}
function textHTML(h, type) { return textOut(textRows(h, type), false); }
/* A BUTTON OF THE TEXT BAR. Text · Heading = the block's type role (the whole block: a block has one role) and the chosen lines lose their quote and their bullets; Quote and Bullets turn the chosen lines on or off; B I U S x² are the browser's, and what it leaves is written plain. The selection is kept */
function ftbCmd(cmd, arg) {
var e = elOf(U.el), fr = $("bd-of-prev"), fd = null;
try { fd = fr.contentDocument; } catch (err) {}
var n = e && fd && fd.querySelector(".bd-e-" + e.id);
if (!n || (e.type !== "text" && e.type !== "quote")) return;
if (cmd === "align") {
if (e.type !== "text" || (e.props.align || "left") === arg) return;
E.snap(); snapped = "";
e.props.align = arg;
n.classList.toggle("is-center", arg === "center");
n.classList.toggle("is-right", arg === "right");
E.changed(); status(); drawBar(); ftbDraw();
return;
}
var sl = fd.defaultView.getSelection(), r = sl.rangeCount ? sl.getRangeAt(0) : null;
if (r && !(n.contains(r.startContainer) && n.contains(r.endContainer))) r = null;
var blk = cmd === "formatBlock" || cmd === "insertUnorderedList";
if (!blk) {
if (!r) return;
/* THE BROWSER KNOWS A FOOTNOTE MARK ONLY BY vertical-align: super; the site sets its marks 0.75em up, so the browser never saw one and could not take it off again (it wrapped a second one, or left a small styled span). For the length of the command the marks are "super" */
if (cmd === "superscript" && !fd.getElementById("bd-of-supx")) { var sx = fd.createElement("style"); sx.id = "bd-of-supx"; sx.textContent = ".bd-of-supx sup{vertical-align:super!important}"; fd.head.appendChild(sx); }
n.classList.add("bd-of-supx");
try { fd.execCommand("styleWithCSS", false, false); fd.execCommand(cmd, false, arg || null); } catch (err) {}
n.classList.remove("bd-of-supx");
/* A CARET ALONE: the browser holds the format for the next letter typed; nothing is rewritten under it */
if (sl.isCollapsed) { n.dispatchEvent(new Event("input", { bubbles: true })); return; }
r = sl.rangeCount ? sl.getRangeAt(0) : null;
if (r && !(n.contains(r.startContainer) && n.contains(r.endContainer))) r = null;
}
if (r) { var a = r.cloneRange(), z = r.cloneRange(); z.collapse(false); z.insertNode(fd.createTextNode("\uE001")); a.collapse(true); a.insertNode(fd.createTextNode("\uE000")); }
else { n.insertBefore(fd.createTextNode("\uE000"), n.firstChild); n.appendChild(fd.createTextNode("\uE001")); }
var rows = textRows(n.innerHTML, e.type);
/* A MARK THAT FELL BETWEEN TWO LINES (the whole block was chosen) GOES INTO THE LINE BESIDE IT */
rows = rows.filter(function (x, i) { if (!x.loose || x.html.replace(T_MK, "")) return true; var a = x.html.indexOf("\uE000") >= 0, z = x.html.indexOf("\uE001") >= 0, nx = rows[i + 1], pv = rows[i - 1]; if (a && z) { if (nx) nx.html = "\uE000\uE001" + nx.html; else if (pv) pv.html += "\uE000\uE001"; else return true; } else if (a) { if (nx) nx.html = "\uE000" + nx.html; else if (pv) pv.html += "\uE000"; else return true; } else if (z) { if (pv) pv.html += "\uE001"; else if (nx) nx.html = "\uE001" + nx.html; else return true; } return false; });
var i0 = -1, i1 = -1;
rows.forEach(function (x, i) { if (x.html.indexOf("\uE000") >= 0) i0 = i; if (x.html.indexOf("\uE001") >= 0) i1 = i; });
if (i0 < 0) i0 = 0;
if (i1 < i0) i1 = rows.length - 1;
/* A SELECTION THAT ENDS AT THE VERY START OF A LINE DOES NOT TAKE THAT LINE */
if (i1 > i0 && /^\uE001/.test(rows[i1].html)) { rows[i1].html = rows[i1].html.replace("\uE001", ""); i1--; rows[i1].html += "\uE001"; }
var sel = rows.slice(i0, i1 + 1), id = 0;
rows.forEach(function (x) { id = Math.max(id, x.q, x.li); });
var near = function (k) { var p = rows[i0 - 1], nx = rows[i1 + 1]; return p && p[k] ? p[k] : nx && nx[k] ? nx[k] : ++id; };
/* ONE STEP BACK PER PRESS (B I U S x\u00B2 were already kept by the typing they caused) */
if (blk || snapped !== "text:" + e.id) E.snap();
snapped = "";
if (cmd === "formatBlock" && arg === "blockquote") {
if (e.type !== "quote") { var allQ = sel.every(function (x) { return x.q; }), nq = allQ ? 0 : near("q"); if (allQ) { rows.slice(i1 + 1).forEach(function (x) { if (x.q === sel[0].q) x.q = -1; }); rows.forEach(function (x) { if (x.q === -1) x.q = id + 1; }); id++; } sel.forEach(function (x) { x.q = nq; }); }
}
else if (cmd === "insertUnorderedList") {
var allL = sel.every(function (x) { return x.li; }), pv = rows[i0 - 1], nxt = rows[i1 + 1], nl = allL ? 0 : pv && pv.li && pv.q === sel[0].q ? pv.li : nxt && nxt.li && nxt.q === sel[0].q ? nxt.li : ++id;
if (allL) { rows.slice(i1 + 1).forEach(function (x) { if (x.li === sel[0].li) x.li = -1; }); rows.forEach(function (x) { if (x.li === -1) x.li = id + 1; }); id++; }
var nol = !allL && pv && pv.li === nl ? pv.ol : !allL && nxt && nxt.li === nl ? nxt.ol : false;
sel.forEach(function (x) { x.li = nl; x.ol = nol; });
}
else if (cmd === "formatBlock") {
if (e.type === "text") { var role = arg === "h2" ? "heading" : "body"; e.props.style = role; ["is-heading", "is-large", "is-small", "is-caption", "is-mono"].forEach(function (c) { n.classList.remove(c); }); if (role !== "body") n.classList.add("is-" + role); }
sel.forEach(function (x) { x.q = 0; x.li = 0; x.ol = false; });
}
e.props.html = textOut(rows, false);
n.innerHTML = textOut(rows, true);
/* THE SELECTION GOES BACK WHERE ITS TWO MARKS LIE, AND THE MARKS GO */
try {
/* A MARK THAT STOOD ALONE BESIDE A FORMAT (before a bold word, after a footnote mark) STEPS INTO THE WORDS: the start goes forward, the end goes back, so the selection lies inside the format and the bar reads it */
var pt = function (ch, fwd) { var w = fd.createTreeWalker(n, 4, null), t; while ((t = w.nextNode())) { var i = t.nodeValue.indexOf(ch); if (i < 0) continue; t.deleteData(i, 1); if (t.nodeValue.length) { if (fwd && i === t.nodeValue.length) { var a = w.nextNode(); if (a && a.parentNode.closest("p,li") === t.parentNode.closest("p,li") && !hasMk(a.nodeValue.charAt(0))) return [a, 0]; } if (!fwd && i === 0) { var z = w.previousNode(); if (z && z.parentNode.closest("p,li") === t.parentNode.closest("p,li")) return [z, z.nodeValue.length]; } return [t, i]; } var p = t.parentNode; if (p.childNodes.length === 1) { p.innerHTML = "<br>"; return [p, 0]; } var o = fwd ? w.nextNode() : w.previousNode(); if (o && o !== t && o.parentNode.closest("p,li") === p.closest("p,li")) { p.removeChild(t); return [o, fwd ? 0 : o.nodeValue.replace(T_MK, "").length]; } return [t, 0]; } return null; };
var s0 = pt("\uE000", true), s1 = pt("\uE001", false), nr = fd.createRange();
if (s1 && s1[0].nodeType === 3) s1[1] = Math.min(s1[1], s1[0].nodeValue.length);
if (s0 && !s0[0].parentNode) s0 = s1;
if (s0) { nr.setStart(s0[0], Math.min(s0[1], s0[0].nodeType === 3 ? s0[0].nodeValue.length : 0)); if (s1 && s1[0].parentNode && n.contains(s1[0])) nr.setEnd(s1[0], Math.min(s1[1], s1[0].nodeType === 3 ? s1[0].nodeValue.length : 0)); else nr.collapse(true); n.focus(); sl.removeAllRanges(); sl.addRange(nr); }
} catch (err) {}
E.changed();
status();
drawBar();
ftbDraw();
}
/* A CELL'S TEXT (a list cell, a fold-out item): CLEANED LIKE A TEXT BLOCK, WITHOUT THE PARAGRAPH AROUND IT */
function cellHTML(h) { var c = E.cleanHTML ? E.cleanHTML(h) : h; var m = /^<p>([\s\S]*)<\/p>$/.exec(c); return m && m[1].indexOf("<p>") < 0 ? m[1] : c; }
/* THE FRAME FOLLOWS THE STOP: a page that was drawn for another stop (wireframes, the pen, the eye) is hooked again, so its frames and its typing match the bar */
function wireKey() { return U.homev ? "h" : !U.pen ? "e" : wireOn() ? "w" : "r"; }
function wireSync() {
if (ANIMATING || mode() !== "window") return;
var fr = $("bd-of-prev"), fd = null;
try { fd = fr && fr.contentDocument; } catch (err) {}
if (!fd || !pageRoot(fd) || !page(U.p) || fr.bdHooked !== U.p || fd.bdWire === wireKey()) return;
hook(); mark();
}
setInterval(wireSync, 300);
function editable(n, e, item, write) {
if (!U.pen || U.homev) return;
/* A WIREFRAME IS NOT TYPED IN: a tap picks the block */
if (wireOn()) { n.removeAttribute("contenteditable"); n.classList.add("bd-of-can"); return; }
if (n.bdEd) { n.setAttribute("contenteditable", "true"); return; }
n.bdEd = true;
n.setAttribute("contenteditable", "true");
n.addEventListener("focus", function () { if (U.el !== e.id || U.item !== item()) { U.el = e.id; U.item = item(); U.confirm = ""; U.linking = false; drawBar(); mark(); } });
n.addEventListener("input", function () { typed("text:" + e.id, function () { write(n.innerHTML); }); });
/* PASTED WORDS COME IN PLAIN: no font, size or colour from where they were copied */
n.addEventListener("paste", function (ev) { var t = ""; try { t = (ev.clipboardData || n.ownerDocument.defaultView.clipboardData).getData("text/plain"); } catch (err) { return; } ev.preventDefault(); if ((e.type !== "text" && e.type !== "quote") || item() != null) t = t.replace(/\s*\n\s*/g, " "); try { n.ownerDocument.execCommand("insertText", false, t); } catch (err) {} });
}
function hook() {
viewApply();
var fr = $("bd-of-prev"), p = page(U.p), fd = null;
try { fd = fr.contentDocument; } catch (err) {}
if (!fd || !p || !pageRoot(fd)) return;
fr.bdHooked = p.id;
/* THE PAGE MEASURES ITS PINNED STRIP AS IT LOADS; MEASURED BEFORE ITS FONT HAS COME, THE STRIP STAYED A FEW PX SHORT. ONCE THE FONTS ARE IN, IT MEASURES AGAIN */
try { fd.fonts.ready.then(function () { try { fd.defaultView.dispatchEvent(new Event("resize")); } catch (err) {} }); } catch (err) {}
fd.documentElement.classList.toggle("bd-of-still", !!U.pen && !U.homev);
fd.documentElement.classList.toggle("bd-of-wire", !!U.pen && !U.homev && wireOn());
fd.bdWire = wireKey();
/* THE FRAME IS DRAWN SMALLER THAN IT IS: a label is written larger by as much, so it reads the same on every device */
try { fd.documentElement.style.setProperty("--of-ws", String(Math.max(1, Math.min(4, (fr.offsetWidth || 1) / (fr.getBoundingClientRect().width || 1))).toFixed(3))); } catch (err) {}
var mine = {};
p.els.forEach(function (e) {
var n = fd.querySelector(".bd-e-" + e.id);
if (!n) return;
mine[e.id] = n;
n.setAttribute("data-of", e.id);
n.setAttribute("data-ofn", WIRE_NAME[e.type] || e.type);
var none = function () { return -1; };
if (e.type === "text" || e.type === "quote") editable(n, e, none, function (h) { e.props.html = textHTML(h, e.type); });
else if (e.type === "list") {
/* A LIST IS EDITED ON THE PAGE: ITS HEADING AND EVERY CELL ARE TYPED IN PLACE */
n.classList.add("bd-of-can");
var h2 = n.querySelector("h2");
if (h2) editable(h2, e, none, function (h) { e.props.heading = cellHTML(h); });
n.querySelectorAll("li").forEach(function (li, r) {
li.querySelectorAll(":scope > span").forEach(function (sp, c) {
editable(sp, e, function () { return r; }, function (h) { var row = e.props.rows[r]; if (row) row[c] = row[2] && c === 1 ? cellHTML(h).replace(/<\/?a\b[^>]*>/g, "").replace(/\s*\u2197\s*$/, "") : cellHTML(h); });
});
});
} else if (e.type === "toggle") {
/* A FOLD-OUT LIST OPENS IN THE OFFICE; ITS HEADING AND ITEMS ARE TYPED IN PLACE */
n.classList.add("bd-of-can");
var sm = n.querySelector("summary");
if (sm) { editable(sm, e, none, function (h) { e.props.title = sm.textContent; }); sm.addEventListener("keydown", function (ev) { if (ev.key === " " || ev.key === "Enter") ev.stopPropagation(); }); }
n.querySelectorAll("li").forEach(function (li, r) { editable(li, e, function () { return r; }, function (h) { e.props.items[r] = cellHTML(h); }); });
if (U.el === e.id) n.open = true;
} else n.classList.add("bd-of-can");
});
/* EVERY OTHER PAGE SHOWING IN THE WINDOW: ITS BLOCKS ARE MARKED TOO, SO THEY GET A FRAME AND A TAP ON ONE OPENS THAT PAGE ON THAT BLOCK */
P().order.forEach(function (oid) { var q = page(oid); if (!q || q.id === p.id) return; (q.els || []).forEach(function (e) { var n = fd.querySelector(".bd-e-" + e.id); if (n) { n.setAttribute("data-ofp", q.id + ":" + e.id); n.setAttribute("data-ofn", WIRE_NAME[e.type] || e.type); n.classList.add("bd-of-can"); } }); });
/* ONE CLICK LISTENER PER FRAME: WITH REAL PAGES ON THE SAME FRAME CARRIES ON TO OTHER PAGES AND IS HOOKED AGAIN FOR EACH */
if (!fd.bdClick) fd.defaultView.addEventListener("click", function (ev) {
var t = ev.target, blk = t.closest ? t.closest("[data-of]") : null, a = t.closest ? t.closest("a[href]") : null;
/* COVER VIEW: A STILL PICTURE (no taps, no scrolling) UNTIL THE PEN BESIDE COVER IS ON; THEN THE SITE MOVES (NOTHING IS PICKED) */
if (U.homev) { if (!U.homeEdit) { ev.preventDefault(); ev.stopPropagation(); return; } blk = null; }
/* EYE AND PEN BOTH OFF: THE PAGE IS A STILL PICTURE. EYE: THE SITE MOVES, NOTHING IS PICKED. PEN: TAPS EDIT, NOTHING MOVES */
else if (!U.eye && !U.pen) { ev.preventDefault(); ev.stopPropagation(); return; }
else if (!U.pen) blk = null;
var ob = U.pen && !U.homev && t.closest ? t.closest("[data-ofp]") : null;
if (ob && !blk) { ev.preventDefault(); ev.stopPropagation(); var op = ob.getAttribute("data-ofp").split(":"); pick(op[0]); U.el = op[1]; U.item = -1; draw(); return; }
if (blk) {
var e = elOf(blk.getAttribute("data-of"));
var auto = e && /^(posts|sheetmenu|indexlink|postinfo|pager|menubtn)$/.test(e.type);
if (U.pen || !(auto && a)) {
if (a) ev.preventDefault();
if (!t.isContentEditable) { ev.preventDefault(); ev.stopPropagation(); }
if (t.closest("summary")) { ev.preventDefault(); blk.open = true; }
var id = blk.getAttribute("data-of"), it = U.el === id ? U.item : -1;
/* A TAPPED BOOK IS THE BOOK THE BAR EDITS */
var bk = e && e.type === "library" && t.closest(".bd-lib-item");
if (bk) it = (e.props.items || []).map(function (x) { return x.id; }).indexOf(bk.getAttribute("data-k"));
/* A TAPPED PICTURE IS THE PICTURE THE FOCUS IS FOR (v311) */
var gf = e && e.type === "gallery" && t.closest(".bd-gi > figure");
if (gf) { var gm = /(?:^| )bd-i-([\w-]+)/.exec(gf.className); if (gm && gm[1] !== U.pic) { U.pic = gm[1]; if (U.el === id) drawBar(); } }
/* A TAPPED BLOCK BRINGS ITS TOOLS WHEREVER THE PANEL WAS (Walid, 10 Dec): the site's tools or the posts' give way to it */
if (U.el !== id || it !== U.item || U.pop || U.tab) { U.el = id; U.item = it; U.confirm = ""; U.linking = false; U.pop = false; U.tab = ""; drawBar(); mark(); }
if (PHONEQ.matches && !U.sh) { choose(); sheetUp(true); }
return;
}
}
/* THE TRACING SHEET WORKS IN THE EYE (Walid, 14 Dec: "tracing paper text thing is not actually working"): a tap on a book of a library with the sheet goes to the page's own script, as on the site (the office kept every outside link to itself, so the book never heard the tap) */
if (!U.pen && !U.homev && t.closest && t.closest(".bd-library.is-sheet .bd-lib-item")) return;
if (a) {
ev.preventDefault();
ev.stopPropagation();
if (U.pen && !U.homev) return;
var href = a.getAttribute("href") || "";
if (/^https?:|^mailto:|^#/.test(href)) return;
var slug = href.replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
var q = P().order.map(page).filter(function (x) { return x && x.kind !== "pin" && (x.slug || "") === slug; })[0];
/* REAL PAGES ON: THE SITE MOVES ITSELF (SHEETS SLIDE AS ON THE WEBSITE); THE OFFICE FOLLOWS WITHOUT REDRAWING THE FRAME */
var w = fd.defaultView, u = "";
try { u = new URL(href, "https://office.invalid/").href; } catch (err) {}
if (U.homev && u && w.bdLayerOpen && w.bdLayerOpen(u)) return;
if (q && !E.unlisted(q) && q.id !== U.p && U.eye && u && w.bdLayerOpen && w.bdLayerOpen(u)) {
fr.bdFor = q.id + "|" + U.device + "|" + rev();
pick(q.id); draw();
return;
}
if (q && q.id !== U.p) { pick(q.id); draw(); }
return;
}
if (U.el) { U.el = ""; U.item = -1; U.linking = false; drawBar(); mark(); }
}, true);
/* REAL PAGES ON: WHATEVER MOVES THE SITE (A LINK, A TAPPED STRIP, ESCAPE) THE OFFICE FOLLOWS TO THAT PAGE */
if (!fd.bdClick && window.MutationObserver) {
var ly = pageRoot(fd);
if (ly) new MutationObserver(function () {
var id = ly.getAttribute("data-focus");
if (!U.eye || U.homev || mode() !== "window" || !id || id === U.p || !page(id) || $("bd-of-prev") !== fr) return;
fr.bdFor = id + "|" + U.device + "|" + rev();
pick(id); draw();
}).observe(ly, { attributes: true, attributeFilter: ["data-focus"] });
}
fd.bdClick = true;
mark();
var fx = U.focusNew && mine[U.focusNew] ? mine[U.focusNew] : null;
if (fx && U.focusCell) fx = fx.querySelectorAll(U.focusCell)[U.focusAt || 0] || fx;
if (fx) {
U.focusNew = "";
U.focusCell = "";
try { fx.scrollIntoView({ block: "center" }); fr.contentWindow.focus(); fx.focus(); var rg = fd.createRange(); rg.selectNodeContents(fx); var sl = fd.defaultView.getSelection(); sl.removeAllRanges(); sl.addRange(rg); } catch (err) {}
}
}

/* IMAGES */
async function addImages(elId, files) {
var p = page(U.p);
var e = p && p.els.filter(function (x) { return x.id === elId; })[0];
/* A PRODUCT'S PICTURES ARE KEPT ON THE PRODUCT (site.shop), NOT ON THE BLOCK: THE SAME LIST AS A GALLERY'S */
if (/^shop:/.test(String(elId))) { var shpI = E.shopProd(String(elId).slice(5)); if (shpI) { shpI.items = shpI.items || []; e = { id: "", type: "prod", props: shpI }; } }
if (!e || !files.length) return;
U.busy = "Uploading…";
status();
try {
if (e.type === "image") {
var size = await E.imageSize(files[0]);
var id = await E.storeImage(files[0]);
if (id) {
var taken = E.takenFiles(e.id);
change(function () { e.props.assetId = id; e.props.file = E.uniqueFile(files[0].name, taken); e.props.w = size.w; e.props.h = size.h; if (!e.props.alt) e.props.alt = files[0].name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " "); }, true);
}
} else if (e.type === "library" && U.replaceItem) {
/* A NEW COVER FOR ONE BOOK */
var bk = e.props.items.filter(function (x) { return x.id === U.replaceItem; })[0];
U.replaceItem = "";
var rs = await E.imageSize(files[0]);
var rid = await E.storeImage(files[0]);
if (bk && rid) { var tb = E.takenFiles(null); change(function () { bk.assetId = rid; bk.file = E.uniqueFile(files[0].name, tb); bk.w = rs.w; bk.h = rs.h; }, true); }
} else {
var add = [], tk = E.takenFiles(null);
for (var i = 0; i < files.length; i++) {
U.busy = "Uploading " + (i + 1) + " of " + files.length + "…";
status();
var sz = await E.imageSize(files[i]);
var gid = await E.storeImage(files[i]);
if (!gid) continue;
var n = (e.props.items || []).length + add.length;
var nm = files[i].name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
/* THE SAME SHAPES THE ENGINE WRITES: A BOOK FOR A LIBRARY, A PICTURE FOR A GALLERY */
if (e.type === "library") add.push({ id: E.uid(), assetId: gid, file: E.uniqueFile(files[i].name, tk), title: nm, author: "", topics: [], href: "", w: sz.w, h: sz.h });
else add.push({ id: E.uid(), assetId: gid, file: E.uniqueFile(files[i].name, tk), alt: nm, caption: "", w: sz.w, h: sz.h, fx: (n * 8) % 60, fy: n * 6, fw: 32 });
tk[add[add.length - 1].file] = 1;
}
if (add.length) change(function () { e.props.items = (e.props.items || []).concat(add); }, true);
}
} catch (err) { note("The image did not upload: " + (err && err.message || err)); }
U.busy = "";
status();
restage();
}

/* A POST'S OWN CARD IMAGE (post.cover), WRITTEN AS THE ENGINE WRITES IT */
async function coverImage(pid, file) {
var q = page(pid);
if (!q) return;
U.busy = "Uploading…";
status();
try {
var sz = await E.imageSize(file), id = await E.storeImage(file);
if (id) { var tk = E.takenFiles(null); if (q.cover && q.cover.file) delete tk[q.cover.file]; change(function () { q.cover = { assetId: id, file: E.uniqueFile("card-" + (q.slug || "post") + "-" + file.name, tk), w: sz.w, h: sz.h, alt: q.h1 || q.title || "" }; }, true); }
} catch (err) { note("The image did not upload: " + (err && err.message || err)); }
U.busy = "";
status();
draw();
}

/* SELECTION */
/* THE OPENING ON THE MAP (paper artifact): a row tapped in the tree opens that page: what lies above it in the order steps away, what lies below stays as it starts. U.open = the open page; a second tap on the row, a tap on the map, or any other choice closes it. openPlan(i) says what sheet i does */
var OPENNEXT = "";
function openK() { var q = U.open && page(U.open); return q ? sheetOf(q.id) : null; }
function openPlan(k, i) { var ok = openK(); if (!ok) return "rest"; var oi = kIndex(ok); if (k === ok || (ok.set && k.set === ok.set)) return "open"; return i > oi ? "rest" : E.sheetPin(k) ? "aside" : "out"; }
function openSet(pid) { var q = page(pid), k = q && sheetOf(pid); U.open = !q || !k || E.sheetPin(k) === pid || U.open === pid ? "" : pid; U.openAnim = true; if (U.open) { var n = K().filter(function (x, i) { return openPlan(x, i) === "out"; }).length; say(nameOf(q) + " opens" + (n ? " · " + n + (n === 1 ? " sheet above steps away" : " above step away") : "")); } }
/* A CRUMB CHANGES THE TOOLS ONLY (Walid, 15 Dec: "tabs tree change preview and tool bar .. breadcrumb … only changes tool bar"): the selection moves, the panel is drawn again, the preview, the map and the tree stay as they are (draw() under TOOLSONLY) */
var TOOLSONLY = 0;
function crumbGo(v) { var a = v.split(":"), id = a.slice(1).join(":"); U.confirm = ""; U.linking = false; U.item = -1;
if (a[0] === "site") { U.el = ""; U.tab = ""; U.set = ""; U.pop = true; return draw(); }
if (a[0] === "set") return DO.set ? DO.set(id) : draw();
if (a[0] === "sheet") { if (!sheet(id)) return; U.el = ""; U.tab = ""; U.set = ""; U.pop = false; U.k = id; U.sk = true; say(""); return draw(); }
if (a[0] === "posts") return DO.posts(id);
if (a[0] === "books") return DO.books(id);
if (a[0] === "prods") return DO.prods(id);
U.el = ""; U.tab = ""; U.pop = false; U.set = ""; pick(id); say(""); draw();
}
function pick(pid) {
var q = page(pid);
if (!q) return;
U.open = "";
U.pop = false;
var k = sheetOf(pid);
U.p = pid;
U.sk = isCardK(k);
U.set = "";
U.k = k ? k.id : "";
U.el = "";
U.item = -1;
U.linking = false;
U.confirm = "";
U.tab = "";
E.S.pageId = pid;
E.S.sel = null;
}

/* WRITING THE LOOK: ONLY THE ONE KEY THAT WAS CHANGED IS WRITTEN; NOTHING IS COPIED FROM THE SHEET.
DECORATION LIES ON THE SHEET'S PAPER AS IT IS. COLOUR, THICKNESS AND EDGE NEED A CARD (the engine paints a page's own paper only as a card). */
/* THE EDGE: A SHAPE (stamp) AND A THIN LINE ARE ONE FIELD IN THE ENGINE (rim.shape), SO ONE REPLACES THE OTHER; A NEW SHAPE DROPS THE OLD SHAPE'S SIZE (a stamp's hole size is not a line's width). CORNERS, SHADOW AND ITS NUMBERS ARE PLAIN KEYS */
function edgeSet(o, key, val) {
var r = o.rim || {}, cur = r.shape || "";
var shape = function (x) { if (x === cur) return; var n = Object.assign({}, r); delete n.size; delete n.gap; if (x && !cur) delete n.sides; if (x) n.shape = x; else delete n.shape; o.rim = n; };
var numv = function (v) { var n = parseFloat(v); return v === "" || v == null || isNaN(n) ? null : n; };
if (key === "edge") { if (val === "stamp") { if (cur === "line") say("The stamp replaces the line"); shape("stamp"); } else if (cur === "stamp") shape(""); }
if (key === "line") { if (val === "1") { if (cur === "stamp") say("The line replaces the stamp"); shape("line"); } else if (cur === "line") shape(""); }
if (key === "side") { var sd = r.sides == null ? "trbl" : String(r.sides), ns = "trbl".split("").filter(function (c) { return (sd.indexOf(c) > -1) !== (c === val); }).join(""); if (ns) o.rim = Object.assign({}, r, { sides: ns }); else say("One side stays"); }
if (key === "lineColor") o.rim = Object.assign({}, r, { color: val });
if (key === "lineSize") { var ls = numv(val), nr = Object.assign({}, r); if (ls == null) delete nr.size; else nr.size = ls; o.rim = nr; }
if (key === "gap") { var gv = numv(val), gr = Object.assign({}, r); if (gv == null) delete gr.gap; else gr.gap = gv; o.rim = gr; }
if (key === "radius" || key === "shadowSize" || key === "shadowA") { var nv = numv(val); if (nv == null) delete o[key]; else o[key] = nv; }
if (key === "shadow") o.shadow = val;
}
var EDGE_KEYS = ["side", "edge", "line", "lineColor", "lineSize", "gap", "radius", "shadow", "shadowSize", "shadowA"];
/* THE PAPER MASTER (v279): site.paperM holds the tracing (alpha, blur), decoration (pattern) and edge (rim, radius, shadow …) that sheets and cards follow. Until it is first changed it is read from what most sheets hold. A sheet follows a setting while its value is the master's; a change to the master goes to every sheet that followed it, so no sheet that was given a look of its own moves */
var PM_F = { thick: ["alpha", "blur"], deco: ["pattern"], side: ["rim"], edge: ["rim"], line: ["rim"], lineColor: ["rim"], lineSize: ["rim"], gap: ["rim"], radius: ["radius"], shadow: ["shadow"], shadowSize: ["shadowSize"], shadowA: ["shadowA"] };
function pmJ(v) { return v == null || v === "" || (typeof v === "object" && !Object.keys(v).length) ? "" : JSON.stringify(v); }
function pmEq(a, b, f) { return f.every(function (x) { return pmJ(a[x]) === pmJ(b[x]); }); }
function paperM() {
var s = site(); if (s.paperM) return s.paperM;
var ks = (s.sheets || []), m = {};
[["alpha", "blur"], ["pattern"], ["rim"], ["radius"], ["shadow"], ["shadowSize"], ["shadowA"]].forEach(function (f) { var n = {}, best = null; ks.forEach(function (k) { var j = f.map(function (x) { return pmJ(k[x]); }).join("|"); n[j] = (n[j] || 0) + 1; if (best == null || n[j] > n[best[0]]) best = [j, k]; }); if (best) f.forEach(function (x) { var v = best[1][x]; if (pmJ(v) !== "") m[x] = JSON.parse(JSON.stringify(v)); }); });
return m;
}
function kFollows(k, key) { var f = key === "edge" ? ["rim", "radius", "shadow", "shadowSize", "shadowA"] : PM_F[key]; return !!f && pmEq(k, paperM(), f); }
function kLook(k, key, val) {
if (key === "thick") { var m = E.paperNums(val); k.alpha = m.see; k.blur = m.blur; }
if (key === "color") k.color = val;
if (key === "deco") k.pattern = val;
if (EDGE_KEYS.indexOf(key) > -1) edgeSet(k, key, val);
}
function setMaster(key, val) {
var s = site(), m = paperM(), f = PM_F[key]; if (!f) return;
var fol = (s.sheets || []).filter(function (k) { return pmEq(k, m, f); });
s.paperM = m; kLook(m, key, val); fol.forEach(function (k) { f.forEach(function (x) { if (pmJ(m[x]) === "") delete k[x]; else k[x] = JSON.parse(JSON.stringify(m[x])); }); });
}
/* A SHEET'S TAGS: "Site" while it follows the paper master; the refresh circle gives the master's value back (DO.kpm) */
function kSrc(k) { var f = function (x) { return srcTag(!kFollows(k, x), "Site", "kpm", x); }; f.master = function () { var pc = (site().colors || {}).page || "#ffffff", mt = sheetLook(paperM()).thick; return { name: "Site", color: pc, thick: mt, deco: paperM().pattern || "", ownC: String(k.color || pc).toLowerCase() !== String(pc).toLowerCase(), ownT: !kFollows(k, "thick"), back: ["ptake", pc + "|" + mt] }; }; return f; }
function setLook(key, val) {
if (U.pop && !U.el) return setMaster(key, val);
/* WHEN THE SHEET ITSELF IS CHOSEN (its first page is up too), THE LOOK GOES ON THE SHEET, NOT THAT PAGE */
var p = skOn() && selK() ? null : page(U.p), k = p ? sheetOf(p.id) : selK();
if (p) {
var b = p.box = p.box || {};
if (key === "deco") { p.pattern = val || "none"; return; }
/* COLOUR, THICKNESS AND EVERY EDGE SETTING NEED A CARD: THE ENGINE PAINTS A PAGE'S OWN PAPER, CORNERS AND SHADOW ONLY ON A CARD (which scrolls on its own) */
if (k && !ownLook(p)) p.mode = "card";
if (key === "thick") { var n = E.paperNums(val); b.cardA = n.see; b.blur = n.blur; }
if (key === "color") b.card = val;
if (EDGE_KEYS.indexOf(key) > -1) edgeSet(b, key, val);
} else if (k) {
kLook(k, key, val);
}
}

/* GEOMETRY WRITES: THE SHEET'S EDGES THROUGH layWrite; A PAGE'S OWN MARGINS AS % OF THE WINDOW */
function pct(px, side) { var v = V(), len = side === "l" || side === "r" ? v.w : v.h; return px < 0.5 ? (phone() ? "0" : "") : Math.round(px / len * 10000) / 100 + "%"; }
function sheetEdges(k, m) {
var g = geo(k), x = g.ax === "x";
E.layWrite(kIndex(k), phone(), x ? { mStart: m.l, mEnd: m.r, mCS: m.t, mCE: m.b } : { mStart: m.t, mEnd: m.b, mCS: m.l, mCE: m.r });
}
/* HOW TALL EACH PAGE OF A SHEET IS NOW, AND HOW TALL ITS CONTENT NEEDS IT (the lowest block of its wireframe, or one window if it is longer than that) */
function pageHeights(k) { var o = {}; geo(k).slots.forEach(function (sl) { o[sl.q.id] = sl.box.b - sl.box.t; }); return o; }
function pageNeed(q) { var w = wireOf(q.id), cb = 0; if (!w || !w.els) return 0; w.els.forEach(function (r) { cb = Math.max(cb, r.y + r.h); }); return Math.min(Math.max(0, cb - (w.mt || 0)), V().h); }
function pagesFit(k, h0) { return geo(k).slots.every(function (sl) { var h = sl.box.b - sl.box.t, need = pageNeed(sl.q); return h >= need - 0.01 || h >= (h0 && h0[sl.q.id] != null ? h0[sl.q.id] : 0) - 0.5; }); }
/* THE FURTHEST A DRAG MAY GO: halves the way between the last place that fitted (ok) and the place asked for (bad) until it rests on the content, and leaves that place set */
function holdAt(ok, bad, set) { var k = DRAG.k, h0 = DRAG.h0, i, mid; for (i = 0; i < 9; i++) { mid = (ok + bad) / 2; set(mid); if (pagesFit(k, h0)) ok = mid; else bad = mid; } set(ok); return ok; }
function curEdges(g) { var x = g.ax === "x"; return x ? { l: g.mStart, r: g.mEnd, t: g.m.t, b: g.m.b } : { t: g.mStart, b: g.mEnd, l: g.m.l, r: g.m.r }; }
function curPM(g, pid) { var s = g.slots.filter(function (x) { return x.q.id === pid; })[0]; return s ? { l: s.pm.l, r: s.pm.r, t: s.pm.t, b: s.pm.b, slot: s.slot } : null; }

/* MOVING PAGES AND SHEETS */
function sideOf(e, el) {
var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, d = { l: x, r: 1 - x, t: y, b: 1 - y };
return Object.keys(d).sort(function (a, b) { return d[a] - d[b]; })[0];
}
/* A PAGE LEAVES ITS SHEET: EVERYTHING ON THE SHEET THAT NAMED IT GOES TOO (pin, ★ page, strip page, the phone's swap) */
function forget(k, pid) {
if (k.pin === pid) k.pin = "";
if (k.pinM === pid) delete k.pinM;
if (k.main === pid) k.main = "";
if (k.mainM === pid) k.mainM = "";
if (k.restPage === pid) k.restPage = "";
if ((k.pages || []).length < 2) { delete k.revM; if (k.pin) k.pin = ""; }
}
function offSheets(pid) { site().sheets.forEach(function (k) { if ((k.pages || []).indexOf(pid) < 0) return; k.pages = k.pages.filter(function (id) { return id !== pid; }); forget(k, pid); }); site().sheets = site().sheets.filter(function (k) { return (k.pages || []).length; }); }
function placeSide(pid, k, side) {
var from = sheetOf(pid);
if (from !== k && (k.pages || []).length >= 2) { say("A sheet holds two pages"); return false; }
if (page(pid).parent) { say("Posts lie underneath their blog"); return false; }
if (from !== k) { offSheets(pid); k.pages = (k.pages || []).concat([pid]); }
var other = k.pages.filter(function (id) { return id !== pid; })[0];
var ax = side === "l" || side === "r" ? "x" : "y", first = side === "l" || side === "t";
var want = other ? (first ? [pid, other] : [other, pid]) : [pid];
if (phone()) { k.axisM = ax; if (other) k.revM = want[0] !== k.pages[0]; }
else { k.axis = ax; k.pages = want; k.revM = false; }
say(nameOf(page(pid)) + (other ? " " + { l: "left of", r: "right of", t: "above", b: "below" }[side] + " " + nameOf(page(other)) : " on " + (k.name || "the sheet")));
return true;
}
function swapInto(pid, k, at) {
var from = sheetOf(pid);
var i = k.pages.indexOf(at);
/* THE TWO PAGES CHANGE PLACES AND TAKE OVER EACH OTHER'S ★ PAGE; A PIN NEVER PASSES TO ANOTHER PAGE (it is dropped) */
var trade = function (sh, a, b) { ["main", "mainM", "restPage"].forEach(function (f) { if (sh[f] === a) sh[f] = b; }); if (sh.pin === a) sh.pin = ""; if (sh.pinM === a) delete sh.pinM; };
if (from) { from.pages[from.pages.indexOf(pid)] = at; trade(from, pid, at); }
k.pages[i] = pid;
trade(k, at, pid);
say(nameOf(page(pid)) + " and " + nameOf(page(at)) + " changed places");
}

function itemsOf(e) { if (!e) return null; if (e.type === "list") return e.props.rows = e.props.rows || []; if (e.type === "toggle" || e.type === "library") return e.props.items = e.props.items || []; return null; }
function linkDo(fn) {
var fr = $("bd-of-prev"), fd = null;
try { fd = fr.contentDocument; } catch (err) {}
if (!fd || !U.linkRange) { U.linking = false; return drawBar(); }
var n = U.el && fd.querySelector(".bd-e-" + U.el), sl = fd.defaultView.getSelection();
try { fr.contentWindow.focus(); if (n) n.focus(); sl.removeAllRanges(); sl.addRange(U.linkRange); fn(fd, sl); } catch (err) {}
U.linking = false;
U.linkRange = null;
if (n) n.dispatchEvent(new Event("input", { bubbles: true }));
drawBar();
}
/* A NEW BLOCK AT THE END OF THE PAGE (BEFORE ITS ARROWS), IN THE COLUMN OF THE BLOCK ABOVE IT */
/* A NEW BLOCK: AT THE END OF THE PAGE (BEFORE ITS ARROWS), OR WHERE A BLUE LINE WAS TAPPED ("<block id>|b" = before it, "<block id>|a" = after it), IN THAT BLOCK'S COLUMN */
function addEl(p, v, place) {
var head = v === "heading";
if (head) v = "text";
var d = E.elDefaults(v);
var el = { id: E.uid(), type: v, d: { x: 0, y: E.bottomOf(p, "d") + (p.els.length ? 3 : 0), w: Math.min(d.w, site().cols), h: d.h }, m: null, props: d.props };
if (v === "text") { el.props.html = head ? "<p>A heading</p>" : "<p>Write here.</p>"; if (head) el.props.style = "heading"; }
if (v === "quote") el.props.html = "<p>A quote.</p>";
if (v === "html") el.props.code = el.props.code || "<p>Paste HTML here</p>";
var at = p.els.length, nb = null;
while (at > 0 && p.els[at - 1].type === "pager") at--;
var pl = String(place || "").split("|"), ref = pl[0] && pl[0] !== "end" ? p.els.filter(function (x) { return x.id === pl[0]; })[0] : null;
if (ref) { at = p.els.indexOf(ref) + (pl[1] === "a" ? 1 : 0); nb = ref; }
if (E.nCols(p) > 1) el.col = nb ? E.colOf(nb, p) : at > 0 ? E.colOf(p.els[at - 1], p) : 1;
p.els.splice(at, 0, el);
return el;
}

/* TAPS */
var DO = {
/* REFRESH: what is not saved yet is saved first, then the page loads again (the newest office, the dot in its new colour) */
reload: function () { try { if (E && E.saveNow) E.saveNow(); } catch (err) {} location.reload(); },
key: function () { var v = ($("bd-of-key").value || "").trim(); if (!v) return; try { localStorage.setItem(KEY, v); } catch (err) {} location.reload(); },
"switch": function () { U.set = ""; /* v298: in the eye the site row brings the site's tools and the eye stays (it sent the view to Window) */ if (mode() === "window" && U.eye) { U.pop = !U.pop; U.el = ""; U.tab = ""; return draw(); } if (mode() !== "window") { U.pop = true; U.el = ""; stGo(winSt()); U.pop = true; heads(); return draw(); } U.pop = !U.pop; draw(); },
/* A SET'S ROW: its tools are the set's own (name, In | Out, its cards, the look all its cards follow) */
set: function (v) { var c = setCards(v); if (!c.length) return; U.set = v; U.pop = false; U.p = ""; U.el = ""; U.tab = ""; U.confirm = ""; U.k = c[0].id; U.sk = true; say(""); draw(); },
setcard: function (v) { pick(v); draw(); },
setrest: function (v) { var c = setCards(U.set); if (!c.length) return; change(function () { c[0].rest = v === "out" ? "hidden" : "open"; }); },
"set-off": function () { var c = setCards(U.set); if (!c.length) return; change(function () { c.forEach(function (k) { delete k.set; delete k.own; }); U.set = ""; }); say("The set is cards again"); },
"set-leave": function () { var k = selK(); if (!k || !k.set) return; change(function () { delete k.set; delete k.own; }); },
own: function () { var k = selK(); if (!k || !k.set) return; change(function () { if (k.own) delete k.own; else k.own = true; }); },
"tools-x": function () { sheetUp(false); },
/* v234: the views pill and its menu; the Tabs button */
vmenu: function () { U.vm = !U.vm; if (U.vm) vbarSync(true); vmenuSync(); },
vgo: function (v) { U.vm = false; vmenuSync(); if (v !== stNow()) stGo(v); heads(); },
tabs: function () { if (PHONEQ.matches) U.tl = !U.tl; else { U.tabsOff = !U.tabsOff; keepUI(); } $("bd-of-app").className = appCls(); tabsSync(); vbarDraw(); },
/* THE TREE BUTTON (phone): the tree is the first part of the tools sheet. Off: it shows the tree and raises the sheet. On with the sheet down: it raises the sheet. On with the sheet up: it puts the tree away */
tl: function () { DO.tabs(); },
hide: function (v) { U.hid = U.hid || {}; if (U.hid[v]) delete U.hid[v]; else U.hid[v] = 1; keepUI(); drawList(); drawMap(); viewApply(); },
solid: function () { U.solid = U.solid ? 0 : 100; keepUI(); heads(); drawMap(); },
crumb: function (v) { TOOLSONLY++; try { crumbGo(v); } finally { TOOLSONLY--; } },
"blk-back": function () { U.el = ""; U.item = -1; U.confirm = ""; U.linking = false; drawBar(); mark(); },
wel: function (v) { var a = v.split("|"); if (a[0] !== U.p || skOn()) pick(a[0]); U.pop = false; U.tab = ""; U.el = a[1]; U.item = -1; U.confirm = ""; U.linking = false; draw(); },
"sites": function () { U.sites = !U.sites; drawList(); },
door: function (v) { try { E.saveNow && E.saveNow(); } catch (err) {} location.href = v; },
"site-go": function (v) { if (E.REPO && E.REPO.repo === v) { U.pop = false; return draw(); } try { E.saveNow && E.saveNow(); localStorage.setItem(SITE, v); } catch (err) {} location.reload(); },
homev: function () { U.homev = !U.homev; U.homeEdit = false; U.confirm = ""; keepUI(); heads(); if (mode() === "window") { var fr = $("bd-of-prev"); if (fr) fr.bdFor = ""; drawMap(); } else animTo(300); },
st: function (v) { var cur = stNow(); if (v === cur && v === "cover-edit") v = "cover-view"; else if (v === cur && v === "win-view") v = winSt(); stGo(v); heads(); /* v193: Explode no longer opens the site's tools (it has no tools); Window with the site chosen does */ },
"home-edit": function () { U.homeEdit = true; heads(); },
"home-no": function () { U.homeEdit = false; heads(); var fr = $("bd-of-prev"); if (fr) fr.bdFor = ""; drawMap(); },
pin: function (v) {
var p = page(v), k = p ? sheetOf(p.id) : null;
if (!k) return;
var on = E.sheetPin(k) !== p.id, was = K().filter(function (x) { return x !== k && E.sheetPin(x); })[0];
change(function () {
K().forEach(function (x) { x.pin = ""; delete x.pinM; });
if (on) { k.pin = p.id; k.rest = "still"; k.main = p.id; k.mainM = p.id; orderTop(k); }
});
if (on && was) note(nameOf(p) + " is now the one page always on screen · " + (was.name || "the other sheet") + " lets go of its page", false);
if (mode() === "window") restage(); else draw();
},
"home-yes": function () {
var st = frameState(), hid = st.focus, ph = phone(), was = homeId();
U.confirm = "";
U.homeEdit = false;
var pinK = K().filter(function (k) { return k.pin === hid || k.pinM === hid; })[0];
if (!page(hid) || pinK) { heads(); if (pinK) note("Open a page first · " + nameOf(page(hid)) + " always shows, it cannot be the cover"); return; }
change(function () {
site().home = hid;
K().forEach(function (k) {
var ids = k.pages || [], pid = st.k[k.id] || (ids.indexOf(hid) > -1 ? hid : "");
if (!pid || ids.indexOf(pid) < 0 || E.sheetPin(k, ph)) return;
if (ph) k.mainM = pid; else k.main = pid;
});
});
var fr = $("bd-of-prev"); if (fr) fr.bdFor = "";
note("Cover saved · the site opens on " + nameOf(page(hid)) + (ph ? " (phone)" : ""), false);
draw();
},
view: function (v) { var was = U.homev; U.homev = false; U.homeEdit = false; if (was) { heads(); var fr0 = $("bd-of-prev"); if (fr0) fr0.bdFor = ""; } U.tab = U.tab === "site" ? "site" : ""; animTo({ explode: 0, flat: 100, isolate: 200, window: 300 }[v]); },
device: function (v) { U.device = v; U.say = ""; keepUI(); draw(); },
tab: function (v) { U.tab = U.tab === v ? "" : v; U.confirm = ""; U.say = ""; draw(); },
fontopen: function (v) { U.fontOpen = U.fontOpen === v ? "" : v; loadFonts(); drawBar(); },
fontset: function (v) {
/* v286 (Walid: "some fonts are not changing"): each role holds its own face. Three roles shared two slots, so Small went with Headings and a face picked for Text never reached it */
var a = v.split("|"), role = a[0], name = a[1];
U.fontOpen = "";
change(function () {
var s = site(), me = s.styles[role];
if (!me) return;
["body", "heading", "small"].forEach(function (r) { var x = s.styles[r]; if (x && !x.face) x.face = (x.font === "mono" ? s.mono : s.sans) || ""; }); /* the others keep the face they show */
me.face = name;
if (role === "body") s.sans = name;
if (E.ensureFont) try { E.ensureFont(name); } catch (err) {}
});
},
tscale: function (v) { var a = v.split("="); change(function () { tSet(a[0], a[1]); }); },
tsreset: function (v) { change(function () { tReset(v); }); },
tcase: function (v) { var a = v.split("|"); change(function () { var st = site().styles[a[0]]; if (st) st.textCase = a[1]; }); },
lnk: function (v) { var a = v.split("="); change(function () { var s = site(); s.link = s.link || {}; s.link[a[0]] = a[1]; }); },
"link.color": function (v) { change(function () { var s = site(); s.link = s.link || {}; s.link.color = v; }); },
/* A SHEET TAPPED: THE VIEW STAYS; ITS FIRST PAGE COMES UP (unless one of its pages already is) AND THE TOOLS EDIT THE SHEET */
sheet: function (v) { var k = sheet(v), was = U.open, on = OPENNEXT; OPENNEXT = ""; U.el = ""; U.tab = ""; U.confirm = ""; say(""); if (k && !(U.p && (k.pages || []).indexOf(U.p) > -1)) { if ((k.pages || [])[0] && page(k.pages[0])) pick(k.pages[0]); else U.p = ""; } U.k = v; U.sk = !!k; U.pop = false; U.open = on ? was : ""; if (on && k) { var og = E.sheetGeo(kIndex(k), phone()), om = og.pages[og.star]; if (om) openSet(om.id); } draw(); },
page: function (v) { pick(v); say(""); draw(); },
desel: function () { U.open = ""; U.k = ""; U.p = ""; U.el = ""; U.tab = ""; U.confirm = ""; say(""); draw(); },
/* A BLOG'S POSTS: the blog page and its sheet are chosen with them (Walid: the stack and its blog sheet / page light up, never another sheet) */
posts: function (v) { eyeTo(v); if (page(v)) pick(v); U.tab = "posts"; U.say = ""; U.blog = v; draw(); },
/* A LIBRARY'S BOOKS: LIKE A BLOG'S POSTS, A LIST IN THE BAR; THE BAR EDITS THE BOOK CHOSEN THERE (OR TAPPED ON THE PAGE IN WINDOW) */
/* "UNDERNEATH" IN THE TREE OPENS LIKE A SHEET: ITS FIRST PAGE (or the one already chosen there) comes up and its pages show under it */
under: function () { var un = under(), cur = page(U.p); var q = cur && !sheetOf(cur.id) && !cur.parent ? cur : un[0]; if (!q) return; pick(q.id); U.tab = ""; U.say = ""; draw(); },
books: function (v) { var q = page(v), lb = libEl(q); if (!lb) return; eyeTo(v); pick(v); U.tab = "books"; U.el = lb.id; U.item = -1; U.say = ""; draw(); },
book: function (v) { U.item = U.item === +v ? -1 : +v; drawBar(); mark(); },
prods: function (v) { var q = page(v); if (!prodPg(q)) return; eyeTo(v); pick(v); U.tab = "prods"; if (!E.shopProd(U.prod || "")) U.prod = ""; U.say = ""; draw(); },
prod: function (v) { U.prod = U.prod === v ? "" : v; drawBar(); },
/* + PRODUCT MAKES THE PRODUCT AND ITS BLOCK ON THE PAGE, UNDER THE LAST PRODUCT THERE */
"prod-add": function () { var q = page(U.p); if (!q) return; E.snap(); var sp = E.shopNew(), last = -1; q.els.forEach(function (e, i) { if (e.type === "prod") last = i; }); var el = addEl(q, "prod"); el.props.pid = sp.id; var at = q.els.indexOf(el); if (at > -1 && last > -1 && at !== last + 1) { q.els.splice(at, 1); q.els.splice(last + 1, 0, el); } U.tab = "prods"; U.prod = sp.id; E.changed(); restage(); },
/* REMOVING A PRODUCT TAKES ITS BLOCKS OFF EVERY PAGE */
"prod-del": function (v) { var shp = E.shopOf(), sp = E.shopProd(v); if (!sp) return; E.snap(); shp.products.splice(shp.products.indexOf(sp), 1); Object.keys(P().pages).forEach(function (id) { var q = P().pages[id]; if (q && q.els) q.els = q.els.filter(function (e) { return !(e.type === "prod" && e.props && e.props.pid === v); }); }); U.prod = ""; U.el = ""; E.changed(); say("Product removed · undo brings it back"); restage(); },
sbtnh: function (v) { change(function () { var b = Object.assign({}, site().btn || {}); if (v === "fade") delete b.hover; else b.hover = v; site().btn = b; }); if (mode() === "window") restage(); },
sbtn: function (v) { change(function () { site().btn = Object.assign({}, site().btn || {}, { look: v }); }); if (mode() === "window") restage(); },
kbtn: function (v) { var k = selK(); if (!k) return; change(function () { if (v === btnSite()) delete k.btn; else k.btn = { look: v }; }); if (mode() === "window") restage(); },
pbtn: function (v) { var p = page(U.p); if (!p) return; change(function () { p.box = p.box || {}; if (v === btnOfK(sheetOf(p.parent || p.id))) delete p.box.btn; else p.box.btn = { look: v }; }); if (mode() === "window") restage(); },
ebtn: function (v) { var e = elOf(U.el), p = page(U.p); if (!e) return; change(function () { if ((e.type === "prod" || e.type === "cart") && v === btnOfP(p)) delete e.props.btn; else e.props.btn = v; }); if (mode() === "window") restage(); },
kink: function (v) { var k = selK(); if (!k) return; change(function () { if (v) k.ink = v; else delete k.ink; }); if (mode() === "window") restage(); },
"prod-move": function (v) { var L = E.shopOf().products, sp = E.shopProd(U.prod || ""), i = sp ? L.indexOf(sp) : -1, j = i + (+v); if (i < 0 || j < 0 || j >= L.length) return; E.snap(); L[i] = L[j]; L[j] = sp; E.changed(); restage(); },
blogtab: function (v) { U.tab = U.tab === "blog" ? "" : "blog"; U.say = ""; U.blog = v; draw(); },
undo: function () { E.doUndo(); U.confirm = ""; U.el = ""; say("Undone"); draw(); },
redo: function () { if (E.doRedo) E.doRedo(); U.confirm = ""; U.el = ""; say("Done again"); draw(); },
ask: function (v) { U.confirm = v; drawBar(); },
/* DISCARD: THROW AWAY EVERY CHANGE THAT IS NOT LIVE (the engine reloads the published site) */
"discard-yes": function () {
var was = E.S.project;
U.confirm = "";
U.busy = "Discarding…";
E.discardDraft();
var n = 0, t = setInterval(function () {
if ((E.S.project && E.S.project !== was && !E.S.loading) || ++n > 100) {
clearInterval(t);
U.busy = "";
U.el = ""; U.item = -1;
if (U.p && !page(U.p)) U.p = "";
if (U.k && !sheet(U.k)) U.k = "";
var fr = $("bd-of-prev"); if (fr) fr.bdFor = "x";
say("Back to what is live");
draw();
if (n <= 100) tbDone("disc");
}
}, 100);
},
no: function () { U.confirm = ""; drawBar(); },
publish: async function () {
if (U.busy) return;
U.busy = "Publishing…";
status();
var pubOk = true;
try { await E.publish(); } catch (err) { pubOk = false; note("Not published: " + (err && err.message || err)); }
U.busy = "";
status();
if (pubOk && !draft()) tbDone("pub");
},
"add-page": function () {
var last = P().order[P().order.length - 1];
E.S.pageId = last;
/* THE ARTIFACT'S RULE: a new page lands in the chosen sheet, at its hidden end, so what shows stays; with no sheet chosen (or a full one, or a card) it is a new card on top of the order */
var hk = selK(), host = hk && !isCardK(hk) && (hk.pages || []).length === 1 && !U.pop ? hk : null, stay = host ? host.pages[0] : "", sd = host ? { right: "r", left: "l", bottom: "b", top: "t" }[hangOf(host)] : "";
E.addPage("page");
var np = E.curPage();
if (host && placeSide(np.id, host, sd)) { if (phone()) host.mainM = stay; else { host.main = stay; if (!host.mainM) host.mainM = stay; } E.changed(); pick(np.id); say("New page on " + (host.name || "the sheet") + ", at its hidden end"); }
else { paperAll(); orderTop(sheetOf(np.id)); E.changed(); pick(np.id); say("New card, on top"); }
draw();
/* A NEW PAGE OPENS IN WINDOW, PEN ON: it is empty, so the first thing to do is write on it */
if (stNow() !== winSt()) { stGo(winSt()); heads(); }
},
"add-sheet": function () {
var last = P().order[P().order.length - 1];
E.S.pageId = last;
E.addPage("page");
var p = E.curPage();
/* ONE UNDO TAKES BOTH AWAY: addPage HAS ALREADY TAKEN THE SNAPSHOT */
var nkId = "";
(function () {
p.title = "New page";
var k = Object.assign(JSON.parse(JSON.stringify(E.SHEET_DEFAULTS)), { id: E.uid(), name: "Sheet " + (K().length + 1), pages: [p.id], rest: "still", alpha: 0, blur: 0, color: "#ffffff" });
/* v280: A NEW SHEET STARTS FROM THE PAPER MASTER (Tracing, Decoration, Edge) and the site's Paper colour */
{ var pm0 = paperM(); Object.keys(pm0).forEach(function (x) { k[x] = JSON.parse(JSON.stringify(pm0[x])); }); } k.color = (site().colors || {}).page || k.color;
site().sheets.unshift(k);
orderTop(k);
nkId = k.id;
})();
E.changed();
/* THE NEW SHEET IS CHOSEN LIKE A TAP ON IT: ITS PAGE COMES UP AND THE TOOLS EDIT THE SHEET (it left the tools empty in Window) */
pick(p.id);
U.k = nkId;
U.sk = true;
var at = K().map(function (x) { return x.id; }).indexOf(U.k);
say(at > 0 ? "New sheet, " + (at + 1) + " from the top" : "New sheet on top");
draw();
},
"add-post": function (v) {
var b = (v && page(v) ? v : "") || U.blog || (page(U.p) && (page(U.p).parent || U.p));
if (!b || !page(b)) return;
E.addPost(b);
U.tab = "posts";
U.blog = b;
pick(E.curPage().id);
say("New post");
draw();
},
"post-move": function (v) { E.movePost(U.p, +v); draw(); },
"del-yes": function () {
var p = page(U.p);
if (!p) return;
var parent = p.parent;
/* A BLOG GOES WITH ITS POSTS (NO POST IS LEFT WITHOUT ITS BLOG); UNDO BRINGS ALL OF THEM BACK */
var ids = [p.id].concat(!parent && isBlog(p) ? posts(p.id).map(function (q) { return q.id; }) : []);
var left = P().order.filter(function (id) { return ids.indexOf(id) < 0 && page(id) && page(id).kind !== "pin"; });
if (!left.length) { U.confirm = ""; say("A site needs at least one page"); return drawBar(); }
var wasHome = ids.some(function (id) { return page(id).slug === "" && page(id).kind !== "pin"; });
change(function () {
ids.forEach(function (id) {
offSheets(id);
var i = P().order.indexOf(id);
if (i > -1) P().order.splice(i, 1);
delete P().pages[id];
});
P().order.forEach(function (id) { var q = page(id); if (q) q.stack = (q.stack || []).filter(function (x) { return ids.indexOf(x) < 0; }); });
if (wasHome && page(left[0])) page(left[0]).slug = "";
E.S.pageId = left[0];
E.S.sel = null;
}, true);
U.p = "";
U.el = "";
U.confirm = "";
if (parent && page(parent)) { U.tab = "posts"; U.blog = parent; } else U.tab = "";
if (mode() === "window") { draw(); animTo(100); } else draw();
},
"dissolve-yes": function () { var k = selK(); if (!k) return; change(function () { site().sheets = site().sheets.filter(function (x) { return x !== k; }); }, true); U.k = ""; U.confirm = ""; say("The sheet’s pages now lie underneath"); draw(); },
star: function (v) { var k = selK(); change(function () { E.layWrite(kIndex(k), phone(), { star: +v }); var hs = hangOf(k); if (phone()) k.edgeM = hs; else k.edge = hs; }); },
"cover-map": function () {
var ok = openK(), pid = U.open; if (!ok) return;
change(function () {
K().forEach(function (k, i) { if (E.sheetPin(k)) return; var st = openPlan(k, i); if (st === "out") k.rest = "hidden"; else if (st === "open" && k.rest === "hidden") k.rest = "open"; });
if ((ok.pages || []).length > 1) { if (phone()) ok.mainM = pid; else { ok.main = pid; } }
if (page(pid) && page(pid).kind !== "pin") site().home = pid;
U.open = "";
}, true);
say("This is now how the site opens · " + nameOf(page(pid)) + " is the cover");
draw();
},
"row-del": function (v) {
var a = v.split(":"), ids = a[0] === "k" ? ((sheet(a[1]) || {}).pages || []).slice() : [a[1]], n = 0;
ids.forEach(function (id) { if (!page(id)) return; pick(id); var was = Object.keys(P().pages).length; DO["del-yes"](); if (Object.keys(P().pages).length < was) n++; });
U.p = ""; U.k = ""; U.el = ""; U.confirm = "";
if (n) say((a[0] === "k" ? "Sheet" : "Page") + " deleted · undo brings it back" + (n > 1 ? " (" + n + " steps)" : ""));
draw();
},
"row-dis": function (v) { if (v.slice(0, 4) === "set:") { U.set = v.slice(4); return DO["set-off"](); } U.k = v; U.sk = true; DO["dissolve-yes"](); },
rows12: function (v) { change(function () { if (v === "12") site().rows12 = true; else delete site().rows12; }); say(v === "12" ? "Component rows are twelfths of the window · the live pages follow at the next publish" : "Component rows are fine again"); },
comes: function (v) { var k = selK(); if (!k || !isCardK(k)) return; change(function () { if (phone()) k.edgeM = v; else k.edge = v; }); say(nameOf(page(k.pages[0])) + " comes in moving " + { right: "left", left: "right", bottom: "up", top: "down" }[v]); },
turn: function () { var k = selK() || sheetOf(U.p); if (!k) return; var ph = phone(), nx = { right: "bottom", bottom: "left", left: "top", top: "right" }[hangOf(k)], g = E.sheetGeo(kIndex(k), ph), m = g.pages[g.star]; change(function () { hangSet(k, nx, m ? m.id : ""); }); say((k.pages || []).length > 1 ? "Its other page hangs " + { right: "to the right", left: "to the left", bottom: "below", top: "above" }[nx] : (k.name || "Sheet") + " leaves " + { right: "to the right", left: "to the left", bottom: "downwards", top: "upwards" }[nx]); if (mode() === "window") restage(); },
flip: function () { var k = selK() || sheetOf(U.p); if (!k || (k.pages || []).length < 2) return; var ph = phone(), g = E.sheetGeo(kIndex(k), ph), ids = g.pages.map(function (q) { return q.id; }), pin = E.sheetPin(k, ph), side = hangOf(k), opp = { right: "left", left: "right", top: "bottom", bottom: "top" }[side];
change(function () { if (pin) hangSet(k, opp, pin); else hangSet(k, side, ids[1 - g.star]); if (!pin && !ph) { /* the screen stays on its slot: the other page is the one on it now */ } }); say(pin ? nameOf(page(pin)) + " stays on the screen, the sheet shifts" : nameOf(page(ids[1 - g.star])) + " is on the screen now"); if (mode() === "window") restage(); },
rest: function (v) { var k = selK(); if (!k) return; if (v === "out" && E.sheetPin(k)) return say((k.name || "Sheet") + " holds the pinned page: it is always on the screen"); U.restWas = U.restWas || {}; change(function () { if (v === "out") { if (k.rest !== "hidden") U.restWas[k.id] = k.rest; k.rest = "hidden"; } else k.rest = E.sheetPin(k) ? "still" : U.restWas[k.id] && U.restWas[k.id] !== "hidden" ? U.restWas[k.id] : "open"; }); say((k.name || "Sheet") + (v === "out" ? " starts off the screen" : " starts on the screen")); },
ax: function (v) { var k = selK(); change(function () { if (phone()) k.axisM = v; else k.axis = v; }); },
out: function (v) { var k = selK(); change(function () { k.out = v; if (v === "posts" && !k.sliver) k.sliver = 36; }); },
type: function (v) {
var p = page(U.p);
if (!p) return;
var cur = isBlog(p) ? "blog" : libEl(p) ? "library" : "page";
if (v === cur) return;
if (cur === "blog" && posts(p.id).length) { var n = posts(p.id).length; return say("Delete its " + n + (n === 1 ? " post" : " posts") + " first"); }
var lb = libEl(p);
if (cur === "library" && lb && (lb.props.items || []).length) { var nb = lb.props.items.length; return say("Remove its " + nb + (nb === 1 ? " book" : " books") + " first"); }
/* BLOG = THE PAGE SHOWS ITS POSTS AS CARDS (a Post cards block is added when there is none); LIBRARY = THE PAGE HOLDS THE BOOKS (a Library block); BACK TO PAGE TAKES THE EMPTY BLOCK AWAY AGAIN */
change(function () {
if (cur === "blog") { p.blog = false; p.els = p.els.filter(function (e) { return e.type !== "posts"; }); }
if (cur === "library") p.els = p.els.filter(function (e) { return e.type !== "library"; });
if (v === "blog") { p.blog = true; if (!p.els.some(function (e) { return e.type === "posts"; })) addEl(p, "posts"); }
if (v === "library" && !libEl(p)) addEl(p, "library");
if (v !== "blog" && p.blog === false && cur !== "blog") delete p.blog;
});
if (mode() === "window") restage();
},
"look.color": function (v) { change(function () { setLook("color", v); }); },
/* THE MASTER'S RED TAG TAKES ITS VALUE BACK (Walid, 10 Dec: the refresh circles are "not needed"): it does what the field's own refresh did, else it blanks the value so it follows again */
amback: function (v, el) { var f = el && el.closest(".bd-of-f"), r = f && f.querySelector(".bd-of-src.is-back"); if (r && r !== el) { r.click(); return; } change(function () { setPath(v, ""); }); if (mode() === "window") restage(); drawBar(); },
cset: function (v) { var i = String(v).lastIndexOf("|"), path = String(v).slice(0, i), c = String(v).slice(i + 1); if (DO[path] && path !== "cset") return DO[path](c); change(function () { setPath(path, c); }); if (mode() === "window") restage(); },
colspans: function (v) { var a = String(v).split("|"); E.snap(); setPath("col." + a[0] + ".spans", a[1]); E.changed(); if (mode() === "window") restage(); else draw(); },
ctake: function (v) { var a = v.split("|"); change(function () { setLook(a[0], parseFloat(a[1]) || 0); }); },
"look.deco": function (v) { change(function () { setLook("deco", v); }); },
"look.edge": function (v) { change(function () { setLook("edge", v); }); },
"look.side": function (v) { change(function () { setLook("side", v); }); },
"look.line": function (v) { change(function () { setLook("line", v); }); },
"look.shadow": function (v) { change(function () { setLook("shadow", v); }); },
etab: function (v) { U.etab = v; drawBar(); },
/* COLUMNS (data-v "who|value"): THE ENGINE'S OWN RULES — A NEW COUNT TAKES ITS FIRST WIDTHS, ONE COLUMN IS ONE ON A PHONE TOO */
"cols-own": function (v) { var p = page(U.p); if (!p || (v === "own") === !!p.ownLayout) return; change(function () { p.ownLayout = v === "own"; if (p.ownLayout && !p.colset) p.colset = E.fixLayout(JSON.parse(JSON.stringify(E.lay(p)))); }, true); restage(); },
"cols-n": function (v) { var a = v.split("|"), L = colsOf(a[0]), n = +a[1]; if (!L || L.cols === n) return; change(function () { L.cols = n; L.spans = E.SPAN_PRESETS[n][0].slice(); if (n === 1) L.colsM = 1; }, true); restage(); },
"cols-m": function (v) { var a = v.split("|"), L = colsOf(a[0]); if (!L) return; change(function () { L.colsM = +a[1]; }, true); restage(); },
"cols-al": function (v) { var a = v.split("|"), L = colsOf(a[0]); if (!L) return; change(function () { L.align = a[1]; }, true); restage(); },
/* SHEET | CARD AND SITE | CARD ONLY SWITCH (Walid, 1 Dec): NOTHING IS DELETED. WHAT THE PAGE SET IS PUT ASIDE (page.keepLook / page.keepLay) AND COMES BACK WITH CARD */
lookmode: function (v) {
var p = page(U.p); if (!p) return;
var kl = p.keepLook || {}, b = p.box || {};
var cardVals = ["card", "cardA", "blur", "radius", "shadow", "rim"].some(function (x) { return b[x] != null && b[x] !== "" && b[x] !== "none"; });
if (v === "card") {
U.cardOpen = p.id;
if (cardVals || kl.pattern) change(function () { if (cardVals) p.mode = "card"; else delete p.mode; if (kl.pattern) p.pattern = kl.pattern; delete p.keepLook; });
else drawBar();
return;
}
U.cardOpen = "";
if (!hasLook(p)) { drawBar(); return; }
change(function () { p.mode = "sheet"; if (p.pattern) { p.keepLook = { pattern: p.pattern }; delete p.pattern; } });
},
laymode: function (v) {
var p = page(U.p); if (!p) return;
var keys = PADK.concat(MARK);
if (v === "card") {
U.layOpen = p.id;
if (p.keepLay) change(function () { var b = p.box = p.box || {}, kl = p.keepLay; keys.forEach(function (x) { if (kl[x] != null) b[x] = kl[x]; }); if (kl.ownLayout) p.ownLayout = true; delete p.keepLay; });
else drawBar();
} else {
U.layOpen = "";
change(function () { var b = p.box || {}, kl = {}; keys.forEach(function (x) { if (b[x] != null && b[x] !== "") kl[x] = b[x]; delete b[x]; }); if (p.ownLayout) kl.ownLayout = true; p.ownLayout = false; if (Object.keys(kl).length) p.keepLay = kl; });
}
if (mode() === "window") restage(); else draw();
},

"look-reset": function () { var p = page(U.p); change(function () { var b = p.box || {}; delete p.mode; ["card", "cardA", "blur", "radius", "shadow", "shadowSize", "shadowA", "rim"].forEach(function (x) { delete b[x]; }); delete p.pattern; if (E.pageMode(p) !== "sheet") p.mode = "sheet"; }); say("Back to the sheet’s look"); },
pm0: function () { var p = page(U.p), M = phone() ? "M" : "", k = sheetOf(p.id); change(function () { p.box = p.box || {}; ["l", "r", "t", "b"].forEach(function (s) { if (M) p.box["m" + s + M] = "0"; else delete p.box["m" + s]; }); }); },
arrows: function (v) { var s = site(); change(function () { s.postArrows = Object.assign({}, s.postArrows || {}, { on: !!v }, v ? { look: v } : {}); }); },
bloghead: function (v) { change(function () { site().blogHead = v; }); },
posthead: function (v) { change(function () { site().postHead = v; }); },
postgo: function (v) { var s = site(); change(function () { s.postGo = Object.assign({ side: "", sideM: "" }, s.postGo || {}); if (phone()) s.postGo.sideM = v; else s.postGo.side = v; }); },
"font.body": function (v) { change(function () { site().styles.body.font = v; }); },
"font.heading": function (v) { change(function () { site().styles.heading.font = v; }); },
"flag.header": function (v) { change(function () { site().header = v === "on"; }); },
"flag.titleAt": function (v) { change(function () { site().titleAt = v === "bottom" ? "bottom" : "top"; }); },
ptitle: function (v) { var q = page(U.p); if (!q) return; change(function () { q.header = v === "1"; }); if (mode() === "window") restage(); },
"flag.zoom": function (v) { change(function () { site().zoom = v === "on"; }); },
move: function (v) { change(function () { site().layers.trans = v; K().forEach(function (k) { k.lv = ""; }); }); },
toward: function (v) { change(function () { K().forEach(function (k) { if (phone()) k.edgeM = v; else k.edge = v; }); }); },
eye: function () { if (U.eye) return; U.eye = true; if (U.pen) { U.pen = false; U.el = ""; U.item = -1; var w0 = $("bd-of-isow"); if (w0) w0.innerHTML = ""; drawBar(); } keepUI(); heads(); vbarSync(true); var fr = $("bd-of-prev"); if (fr) fr.bdFor = ""; drawMap(); },
pen: function () { if (U.pen) return; U.pen = true; U.eye = false; keepUI(); heads(); vbarSync(true); var fr = $("bd-of-prev"); if (fr) fr.bdFor = ""; var w = $("bd-of-isow"); if (w) w.innerHTML = ""; drawMap(); drawBar(); },
vault: function (v) { U.back[v] = !U.back[v]; keepUI(); drawBar(); },
pinfo: function (v) { var a = v.split("="), b = page(U.blog); if (!b) return; change(function () { posts(b.id).forEach(function (q) { (q.els || []).forEach(function (e) { if (e.type === "postinfo") e.props[a[0]] = a[1] === "1"; }); }); }); if (mode() === "window") restage(); },
parr: function (v) { var a = v.split("="), b = page(U.blog); change(function () { var s = site(); s.postArrows = s.postArrows || {}; if (a[0] === "on") { if (a[1] === "1") { s.postArrows.on = true; if (b) delete b.postArrows; if (s.postArrows.look == null) s.postArrows.look = "text"; } else if (b) b.postArrows = false; else s.postArrows.on = false; } else s.postArrows[a[0]] = a[1]; }); if (mode() === "window") restage(); },
"site.postBg": function (v) { change(function () { var s = site(); s.postBox = s.postBox || {}; if (v) s.postBox.sheetBg = v; else delete s.postBox.sheetBg; }); if (mode() === "window") restage(); },
"site.backdrop": function (v) { change(function () { if (v) site().backdrop = v; else delete site().backdrop; }); if (mode() === "window") restage(); },
mfollow: function () { var p = page(U.p); if (!p) return; change(function () { var b = p.box || {}; MARK4.forEach(function (x) { delete b[x]; }); }); },
/* THE TABS OF THE TOOLS PANEL */
addp: function () { if (looking() || toolView() !== "window") return; U.addp = !U.addp; if (!U.addp && U.placing) U.placing = ""; $("bd-of-app").className = appCls(); heads(); drawBar(); },
ptab: function (v) { U.ptab = v; if (v !== "content") U.placing = ""; U.confirm = ""; drawBar(); },
/* LOOK: GIVE ONE VALUE BACK TO THE SHEET / SITE; A PAGE WITH NO CARD VALUES LEFT IS PLAIN SHEET PAPER AGAIN */
motion: function (v) { var a = v.split("="), key = a[0], off = a[1] === "none"; if (key === "sheetOut") return DO.move(off ? "cut" : "slide");
var cards = K().filter(isCardK), plain = K().filter(function (k) { return !isCardK(k); }), setF = function (list, f) { list.forEach(function (k) { if (off) k[f] = "cut"; else if (f === "arrive") k[f] = "slide"; else delete k[f]; }); };
if (key === "sheet") { change(function () { setF(plain, "arrive"); }); return DO.move(off ? "cut" : "slide"); }
change(function () {
if (key === "sheetIn") setF(plain, "arrive");
else if (key === "loose") { setF(cards, "arrive"); setF(cards, "lv"); }
else if (key === "looseIn") setF(cards, "arrive");
else if (key === "looseOut") setF(cards, "lv");
else if (key === "looseOutDir") { var e = { up: "top", down: "bottom", left: "left", right: "right" }[a[1]] || "bottom"; cards.forEach(function (k) { if (phone()) k.edgeM = e; else k.edge = e; }); }
else if (key === "stackIn") P().order.map(page).forEach(function (q) { if (q && q.blog) { if (off) q.postIn = "cut"; else delete q.postIn; } });
}); },
mset: function (v) { var a = v.split("="), k = a[0].split("."); change(function () { setPath("master." + k[0] + "." + k[1], a[1]); }); },
ovclr: function (v) { var a = v.split("|"), o = ovObj(a[0]); if (!o) return; change(function () { ovSetPath(o, a[1], ""); }); if (mode() === "window") restage(); },
kmo: function (v) { var k = selK(); if (!k) return; var a = v.split("="), off = a[1] === "none", so = (site().layers || {}).trans === "cut"; change(function () { if (a[0] === "both") { k.arrive = off ? "cut" : "slide"; if (off === so) k.lv = ""; else k.lv = off ? "cut" : "slide"; } else if (a[0] === "in") { if (off) k.arrive = "cut"; else k.arrive = "slide"; } else { if (off === so) k.lv = ""; else k.lv = off ? "cut" : "slide"; } }); },
setv: function (v) { var a = v.split("="); change(function () { setPath(a[0], a[1]); }); },
titlecyc: function () { change(function () { var q = site(); if (!q.header) { q.header = true; q.titleAt = "top"; } else if (q.titleAt !== "bottom") q.titleAt = "bottom"; else q.header = false; }); },
mocyc: function (v) { var a = v.split("|"), key = a[0], dirs = a[1] ? a[1].split(",") : [], mo = U.mo || (U.mo = {}), L = site().layers || {}; if (key === "sheetOut") return DO.move(L.trans === "cut" ? "slide" : "cut"); var on = (mo[key] || "slide") !== "none"; if (!dirs.length) mo[key] = on ? "none" : "slide"; else if (!on) { mo[key] = "slide"; mo[key + "Dir"] = dirs[0]; } else { var at = dirs.indexOf(mo[key + "Dir"]); if (at < 0 || at === dirs.length - 1) { if (at < 0) mo[key + "Dir"] = dirs[0]; else mo[key] = "none"; } else mo[key + "Dir"] = dirs[at + 1]; } drawBar(); },
hfollow: function () { var q = page(U.p); if (!q) return; change(function () { delete q.header; delete q.titleAt; }); },
plock: function () { U.plock = !U.plock; drawBar(); },
src: function (v) { var a = v.split("|"), id = ownKey(a[1], a.slice(2).join("|")); if (a[0] === "0") OWNED[id] = 1; else { delete OWNED[id]; if (a[0] === "2" && DO[a[1]]) DO[a[1]](a.slice(2).join("|")); } drawBar(); },
follow: function (key) {
var p = page(U.p);
if (!p) return;
change(function () {
var b = p.box = p.box || {};
if (key === "deco") delete p.pattern;
if (key === "thick" || key === "paper") { delete b.cardA; delete b.blur; }
if (key === "color" || key === "paper") delete b.card;
if (key === "edge") ["rim", "radius", "shadow", "shadowSize", "shadowA"].forEach(function (x) { delete b[x]; });
if (sheetOf(p.id) && !pageOwn(p, "thick") && !pageOwn(p, "color") && !pageOwn(p, "edge")) { delete b.card; delete p.mode; if (E.pageMode(p) !== "sheet") p.mode = "sheet"; }
});
say(nameOf(p) + " follows " + (sheetOf(p.id) ? "its sheet" : "the site") + " again");
},
kpm: function (key) { var k = selK(), m = paperM(), f = key === "edge" ? ["rim", "radius", "shadow", "shadowSize", "shadowA"] : PM_F[key]; if (!k || !f) return; change(function () { f.forEach(function (x) { if (pmJ(m[x]) === "") delete k[x]; else k[x] = JSON.parse(JSON.stringify(m[x])); }); }); say((k.name || "The sheet") + " follows the site again"); },
ptake: function (v) { var a = String(v).split("|"); change(function () { setLook("color", a[0]); setLook("thick", parseFloat(a[1]) || 0); }); },
padfollow: function () { var p = page(U.p); if (!p) return; change(function () { var b = p.box || {}; PADK.forEach(function (x) { delete b[x]; }); }); say("Space inside follows the site again"); },
bsfollow: function (k) { var e = elOf(U.el); if (!e) return; change(function () { delete e.props[k]; }); say("Follows its master again"); },
/* A FOLD OPENS IN PLACE (the motion rule): the classes change on the nodes that are there, nothing is drawn again */
addfold: function () { U.addShut = addOpen(); keepUI(); drawBar(); },
kindfold: function (v, el) { U.kind = U.kind === v ? "" : v; var box = el && el.closest && el.closest(".bd-of-kinds"); if (!box) return drawBar(); [].forEach.call(box.children, function (n) { var b = n.querySelector(".bd-of-foldb"), on = b && b.getAttribute("data-v") === U.kind, inn = n.querySelector(".bd-of-foldin"); n.classList.toggle("is-open", !!on); if (b) b.setAttribute("aria-expanded", !!on); if (inn) { if (on) inn.removeAttribute("inert"); else inn.setAttribute("inert", ""); } }); },
pink: function (v) { var p = page(U.p); if (!p) return; change(function () { p.box = p.box || {}; if (v) p.box.ink = v; else delete p.box.ink; }); if (mode() === "window") restage(); },
kpadfollow: function () { var k = selK(); if (!k || !k.box) return; change(function () { PADK.forEach(function (x) { delete k.box[x]; }); }); say("Padding follows the site again"); },
bsset: function (v) { var e = elOf(U.el); if (!e) return; var k = v.split("=")[0]; change(function () { e.props[k] = v.slice(k.length + 1); }); },
"km-make": function () { var e = elOf(U.el); if (!e) return; var kd = kmKind(e.type), was = masterId(e.type); change(function () { kmMake(e); }); say("This " + (NAMES[e.type] || "component").toLowerCase() + " is the master of " + kd[1].toLowerCase() + (was ? " now, in place of the other" : "") + ". Nothing else changed"); },
"km-all": function () { var e = elOf(U.el); if (!e || !isMasterEl(e)) return; var L = kmOthers(e); change(function () { L.forEach(kmClear); }); say(L.length + " " + (L.length === 1 ? "follows" : "follow") + " the master now"); if (mode() === "window") restage(); },
"km-reset": function () { var e = elOf(U.el); if (!e) return; change(function () { kmClear(e); }); say("Follows the master again"); if (mode() === "window") restage(); },
"km-unlink": function () { var e = elOf(U.el); if (!e) return; change(function () { kmFreeze(e); e.props.nomaster = "1"; }); say("Stands alone: it keeps this look"); },
"km-link": function () { var e = elOf(U.el); if (!e) return; change(function () { delete e.props.nomaster; kmPrune(e); }); say("Linked to the master; nothing changed on the page"); },
"bs-all": function () {
var e = elOf(U.el);
if (!e) return;
var keys = [];
(E.BLOCK_STYLE[e.type] || []).forEach(function (f) { keys.push(f[0]); keys.push(f[0] + "M"); });
change(function () { var s = site(); s.blockStyles = s.blockStyles || {}; var ms = s.blockStyles[e.type] = s.blockStyles[e.type] || {}; var rs = roleStyle(e), roled = E.ROLE_SIZED && E.ROLE_SIZED[e.type]; keys.forEach(function (k) { var v = e.props[k]; if (v !== "" && v != null && kindKeys(e.type).indexOf(k.replace(/M$/, "")) > -1) { (e.type === "gallery" && (E.PIC_KEYS || []).indexOf(k) > -1 ? (s.blockStyles.image = s.blockStyles.image || {}) : ms)[k] = v; delete e.props[k]; } }); });
say(allOf(e.type) + " on the site now start from this look");
},
/* ADD: PICK A TILE; THE WINDOW OPENS WITH THE PEN ON AND BLUE LINES SHOW WHERE IT CAN GO */
elfold: function (v, el) { U.elShut = U.elShut === U.el ? "" : U.el; var f = el && el.closest && el.closest(".bd-of-fold"), on = U.elShut !== U.el; if (!f) return drawBar(); f.classList.toggle("is-open", on); el.setAttribute("aria-expanded", on); var inn = f.querySelector(".bd-of-foldin"); if (inn) { if (on) inn.removeAttribute("inert"); else inn.setAttribute("inert", ""); } },
lookg: function (v, el) { U.lookG = v; var box = el && el.closest && el.closest(".bd-of-lkbox"); if (!box) return drawBar(); /* v299: the box changes in place (it was drawn again, since the button never reached here). The chosen mark SLIDES from the old icon to the new one and the icons travel to their new places; nothing fades out and in */ var bar = box.querySelector(".bd-of-lbar"), st = box.querySelector(".bd-of-lbst"), h0 = st.offsetHeight, go = !still() && bar.animate, br = bar.getBoundingClientRect(), was = [], old = bar.querySelector(".bd-of-lbb.is-on"), a = null; if (go) { bar.querySelectorAll(".bd-of-lbb").forEach(function (b) { was.push(b.getBoundingClientRect().left); }); if (old) { var or = old.getBoundingClientRect(); a = { x: or.left - br.left, y: or.top - br.top, w: or.width, h: or.height }; } } var nb = null; bar.querySelectorAll(".bd-of-lbb").forEach(function (b) { var on = b.getAttribute("data-v") === v; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); if (on) nb = b; }); var now = null; st.querySelectorAll(".bd-of-lbg").forEach(function (g) { var on = g.getAttribute("data-g") === v; g.classList.toggle("is-on", on); if (on) { g.removeAttribute("inert"); now = g; } else g.setAttribute("inert", ""); }); if (!now || !go) return; if (nb && a && nb !== old) { bar.querySelectorAll(".bd-of-lbb").forEach(function (b, n) { var dx = was[n] - b.getBoundingClientRect().left; if (Math.abs(dx) > 0.5) b.animate([{ transform: "translateX(" + dx + "px)" }, { transform: "none" }], { duration: 300, easing: FEEL.ease }); }); var nr = nb.getBoundingClientRect(), cs = getComputedStyle(nb), gh = feelGhost(bar, a, { x: nr.left - br.left, y: nr.top - br.top, w: nr.width, h: nr.height }, cs.backgroundColor, cs.borderRadius); feelHide(nb); var oc = getComputedStyle(old).color; nb.animate([{ color: oc }, { color: cs.color }], { duration: 300, easing: FEEL.ease }); old.animate([{ color: cs.color }, { color: oc }], { duration: 200, easing: FEEL.ease }); var lb = nb.querySelector("b"); if (lb) lb.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: FEEL.ease }); gh.an.onfinish = gh.an.oncancel = function () { feelShow(nb); gh.g.remove(); }; } var h1 = now.offsetHeight; if (Math.abs(h1 - h0) < 1) return; clearTimeout(st.bdT); st.style.height = h0 + "px"; st.offsetHeight; st.style.height = h1 + "px"; st.bdT = setTimeout(function () { st.style.height = ""; }, 320); },
lookfold: function (v, el) { var k = [U.p, U.k, U.set].join("|"); U.lookShut = U.lookShut === k ? "" : k; var f = el && el.closest && el.closest(".bd-of-fold"), on = U.lookShut !== k; if (!f) return drawBar();
/* THE MAT EXPANDS DOWN (Walid's note 102): no redraw, the fold opens in place */
f.classList.toggle("is-open", on); el.setAttribute("aria-expanded", on); var fi = f.querySelector(".bd-of-foldin"); if (fi) fi.inert = !on; },
"add-pick": function (v) {
U.placing = U.placing === v || !v ? "" : v;
U.el = "";
if (U.placing && (mode() !== "window" || !U.pen || U.homev)) { U.homev = false; U.pen = true; U.eye = false; keepUI(); stGo(winSt()); heads(); }
drawBar();
if (U.placing) say("Tap a blue line on the page");
},
"add-at": function (v) {
var p = page(U.p), t = U.placing;
if (!p || !t) return;
if (t === "image" || t === "gallery") { var f = $("bd-of-file"); f.multiple = true; f.bdEl = ""; f.bdNew = t; f.bdAt = v; f.bdCover = ""; f.click(); return; }
DO["add-el"](t, null, v);
},
"add-el": function (v, files, at) {
var p = page(U.p);
if (!p) return;
/* note 119 (15 Dec, Walid: "image and gallery as one component"): one Image tile; one picture makes an Image, several make a gallery */
if ((v === "image" || v === "gallery") && !files) { var f = $("bd-of-file"); f.multiple = true; f.bdEl = ""; f.bdNew = v; f.bdAt = at || ""; f.bdCover = ""; f.click(); return; }
if (v === "posts" && isBlog(p)) return say("This page is a blog already");
if (v === "library" && libEl(p)) return say("This page is a library already");
U.placing = "";
U.ptab = "content";
E.snap();
if (v === "posts") p.blog = true;
var el = addEl(p, v, at);
/* THE FIRST PRODUCT BLOCK MAKES THE FIRST PRODUCT; AFTER THAT THE TOOLS ASK: ONE ALREADY MADE, OR A NEW ONE */
if (v === "prod" && !E.shopOf().products.length) el.props.pid = E.shopNew().id;
E.changed();
U.el = el.id;
U.focusNew = el.id;
if (files) return addImages(el.id, files);
restage();
},
/* ONE PICTURE BECOMES MANY (note 119): the Image block turns into a gallery that holds its picture first, then the picker adds the rest; its place on the page is kept */
"img-more": function (v) {
var e = elOf(v); if (!e || e.type !== "image") return;
var pp = e.props || {}, g = typeof galleryDefaults === "function" ? galleryDefaults() : { layout: "grid", items: [], cols: 3, colsM: 2 };
E.snap();
if (pp.assetId || pp.file) g.items = [{ id: E.uid(), assetId: pp.assetId || "", file: pp.file || "", alt: pp.alt || "", caption: pp.caption || "", w: pp.w, h: pp.h, fx: 0, fy: 0, fw: 32 }];
e.type = "gallery"; e.props = g;
if (e.own) { delete e.own.h; delete e.own.hm; }
E.changed();
restage();
var f = $("bd-of-file"); f.multiple = true; f.bdEl = e.id; f.bdNew = ""; f.bdCover = ""; U.replaceItem = ""; f.click();
},
"el-move": function (v) { E.S.pageId = U.p; E.S.sel = U.el; E.moveEl(+v); E.S.sel = null; restage(); },
"el-del-yes": function () { var p = page(U.p); var id = U.el; U.confirm = ""; U.el = ""; E.snap(); p.els = p.els.filter(function (x) { return x.id !== id; }); E.changed(); restage(); },
"el-done": function () { U.el = ""; U.confirm = ""; drawBar(); mark(); try { $("bd-of-prev").contentDocument.activeElement.blur(); } catch (err) {} },
"item-del-id": function (v) { var a = v.split("|"), e = elOf(a[0]); if (!e) return; E.snap(); e.props.items = e.props.items.filter(function (it) { return it.id !== a[1]; }); E.changed(); restage(); },
/* THE SHOP (v207) */
"prod-new": function (v) { var e = elOf(v); if (!e) return; E.snap(); e.props.pid = E.shopNew().id; E.changed(); restage(); },
"prod-use": function (v) { var a = v.split("|"), e = elOf(a[0]); if (!e || !E.shopProd(a[1])) return; E.snap(); e.props.pid = a[1]; E.changed(); restage(); },
"prod-swap": function (v) { var e = elOf(v); if (!e) return; E.snap(); e.props.pid = ""; E.changed(); restage(); },
"prod-img-del": function (v) { var a = v.split("|"), sp = E.shopProd(a[0]); if (!sp) return; E.snap(); sp.items = (sp.items || []).filter(function (it) { return it.id !== a[1]; }); E.changed(); restage(); },
"pic-sel": function (v) { U.pic = v.split("|")[1]; drawBar(); },
"pic-lead": function (v) { var e = elOf(U.el); if (!e) return; E.snap(); if (e.props.lead === v) delete e.props.lead; else e.props.lead = v; E.changed(); restage(); drawBar(); },
"pic-cover": function (v) { var p = page(U.p); if (!p) return; var on = p.thumb === v && !(p.cover && (p.cover.assetId || p.cover.file)); E.snap(); if (on) { delete p.thumb; if (p.coverWas) { p.cover = p.coverWas; delete p.coverWas; } } else { if (p.cover) { p.coverWas = p.cover; delete p.cover; } p.thumb = v; } E.changed(); restage(); drawBar(); },
"pic-focus": function (v) { var e = elOf(U.el); if (!e) return; var its = e.props.items || [], x = e.type === "gallery" ? its.filter(function (it) { return it.id === U.pic; })[0] || its[0] : e.props; if (!x) return; E.snap(); x.focus = v; E.changed(); restage(); drawBar(); },
pick: function (v) { var f = $("bd-of-file"), e = elOf(v); f.multiple = /^shop:/.test(v) || !!e && (e.type === "gallery" || e.type === "library"); f.bdEl = v; f.bdNew = ""; f.bdCover = ""; U.replaceItem = ""; f.click(); },
/* A PAGE SWITCH THAT IS ON WHEN BLANK: OFF WRITES false, ON DELETES THE KEY */
bflag: function (v) { var p = page(U.blog); if (!p) return; var k = v.split("=")[0], on = v.split("=")[1] === "1"; change(function () { if (on) delete p[k]; else p[k] = false; }); if (mode() === "window") restage(); },
bset: function (v) { var p = page(U.blog); if (!p) return; var k = v.split("=")[0], x = v.slice(k.length + 1); change(function () { if (x) p[k] = x; else delete p[k]; }); if (mode() === "window") restage(); },
pflag: function (v) { var p = page(U.p); if (!p) return; var k = v.split("=")[0], on = v.split("=")[1] === "1"; change(function () { if (on) delete p[k]; else p[k] = false; }); if (mode() === "window") restage(); },
pset: function (v) { var p = page(U.p); if (!p) return; var k = v.split("=")[0], x = v.slice(k.length + 1); change(function () { if (x) p[k] = x; else delete p[k]; }); if (mode() === "window") restage(); },
inmenu: function (v) { var p = page(U.p), m = site().menus[menuIdx()]; if (!p || !m) return; change(function () { if (v === "1") { if (!m.items.some(function (x) { return x.type === "page" && x.page === p.id; })) m.items.push({ id: E.uid(), type: "page", page: p.id, label: "" }); } else m.items = m.items.filter(function (x) { return !(x.type === "page" && x.page === p.id); }); }); if (mode() === "window") restage(); },
/* ONE FEATURED POST PER BLOG, AS THE ENGINE KEEPS IT */
linkonly: function (v) {
var p = page(U.p); if (!p || p.parent) return;
change(function () {
if (v !== "1") { delete p.unlisted; return; }
p.unlisted = true;
var k = sheetOf(p.id); if (k && isCardK(k)) { site().sheets = site().sheets.filter(function (x) { return x !== k; }); if (site().stack) site().stack = site().stack.filter(function (x) { return x !== "k:" + k.id; }); }
});
U.k = ""; U.sk = false; draw(); if (mode() === "window") restage();
},
feat: function (v) { var p = page(U.p); if (!p || !p.parent) return; change(function () { posts(p.parent).forEach(function (x) { x.featured = false; }); p.featured = v === "1"; }); if (mode() === "window") restage(); },
"cover-pick": function () { var f = $("bd-of-file"); f.multiple = false; f.bdEl = ""; f.bdNew = ""; f.bdCover = U.p; f.click(); },
"cover-del": function () { var p = page(U.p); if (!p) return; change(function () { delete p.cover; }); if (mode() === "window") restage(); },
/* A LIST WITH FOLD ON IS THE ENGINE'S FOLD-OUT LIST (toggle): THE BLOCK CHANGES TYPE AND KEEPS ITS WORDS; WHAT A FOLD-OUT CANNOT HOLD (the two columns) IS KEPT IN props.was AND COMES BACK WHEN FOLD GOES OFF AGAIN */
fold: function (v) {
var e = elOf(U.el);
if (!e || (v === "1") === (e.type === "toggle")) return;
var plain = function (h) { var d = document.createElement("div"); d.innerHTML = h || ""; return d.textContent.trim(); };
var words = function (x) { return JSON.stringify(x.type === "toggle" ? [x.props.title || "", x.props.items || []] : [x.props.heading || "", x.props.rows || []]); };
E.snap();
var old = e.props, back = old.was && old.was.words === words(e) ? old.was : null, from = { type: e.type, props: Object.assign({}, old) };
delete from.props.was;
if (back) { e.type = back.type; e.props = back.props; }
else if (v === "1") { e.type = "toggle"; e.props = Object.assign(E.elDefaults("toggle").props, { title: plain(old.heading), items: (old.rows || []).map(function (r) { return [r[0], r[1]].filter(function (x) { return x; }).join(" "); }), open: false }); }
else { e.type = "list"; e.props = Object.assign(E.elDefaults("list").props, { heading: esc(old.title || ""), rows: (old.items || []).map(function (x) { return ["", x]; }) }); }
if (!back) e.props.was = { type: from.type, props: from.props, words: words(e) };
U.item = -1;
E.changed();
restage();
},
/* ONE PROP OF THE TAPPED BLOCK: "key=value" (1 / 0 = on / off); propflip turns a switch over ("key!" = on when blank) */
own: function (v) { var e = elOf(U.el); if (!e) return; var k = v.slice(0, v.indexOf("=")), x = v.slice(v.indexOf("=") + 1); E.snap(); e.own = e.own || {}; if (x === "") delete e.own[k]; else e.own[k] = x; if (k === "pos" && x !== "fix") delete e.own.corner; if (k === "pos" && x === "fix") delete e.own.beside; E.changed(); restage(); },
prop: function (v) { var e = elOf(U.el); if (!e) return; var k = v.slice(0, v.indexOf("=")), x = v.slice(v.indexOf("=") + 1); E.snap(); e.props[k] = x === "1" ? true : x === "0" ? false : x; E.changed(); restage(); },
ftopic: function (v) { var a = v.split("|"), e = elOf(a[0]) || libEl(page(U.p)); if (!e) return; var tops = libTops(e.props).map(function (t) { return t.toLowerCase(); }), hid = (e.props.fhide || []).map(function (x) { return String(x).toLowerCase(); }).filter(function (x) { return tops.indexOf(x) > -1; }); E.snap(); if (a[1] === "*") hid = a[2] === "1" ? [] : tops; else if (a[2] === "1") hid = hid.filter(function (x) { return x !== a[1]; }); else if (hid.indexOf(a[1]) < 0) hid.push(a[1]); if (hid.length) e.props.fhide = hid; else delete e.props.fhide; E.changed(); restage(); },
propflip: function (v) { var e = elOf(U.el); if (!e) return; var dflt = /!$/.test(v), k = v.replace(/!$/, ""), on = e.props[k] == null ? dflt : !!e.props[k]; E.snap(); e.props[k] = !on; E.changed(); restage(); },
/* A LIST'S ROWS ARE EDITED IN THE TOOLS (v310, Walid: "I don't know how to edit the lists") */
"lrow-add": function (v) { var e = elOf(v); if (!e) return; E.snap(); (e.props.rows = e.props.rows || []).push(["", ""]); E.changed(); restage(); },
"lrow-move": function (v) { var a = v.split("|"), e = elOf(a[0]); if (!e) return; var L = e.props.rows || [], i = +a[1], j = i + (+a[2]); if (j < 0 || j >= L.length) return; E.snap(); var x = L[i]; L[i] = L[j]; L[j] = x; E.changed(); restage(); },
"lrow-del": function (v) { var a = v.split("|"), e = elOf(a[0]); if (!e) return; E.snap(); (e.props.rows || []).splice(+a[1], 1); E.changed(); restage(); },
/* THE ROWS OF A LIST, THE ITEMS OF A FOLD-OUT LIST, THE BOOKS OF A LIBRARY */
"item-move": function (v) { var e = elOf(U.el), a = itemsOf(e), i = U.item, j = i + (+v); if (!a || i < 0 || j < 0 || j >= a.length) return; E.snap(); var x = a[i]; a[i] = a[j]; a[j] = x; U.item = j; E.changed(); restage(); },
"item-add": function () {
var e = elOf(U.el), a = itemsOf(e);
if (!a) return;
var at = U.item > -1 ? U.item + 1 : a.length;
E.snap();
if (e.type === "list") { a.splice(at, 0, ["", ""]); U.focusCell = "li > span"; U.focusAt = at * 2; }
if (e.type === "toggle") { a.splice(at, 0, "New item"); U.focusCell = "li"; U.focusAt = at; }
if (e.type === "library") a.splice(at, 0, { id: E.uid(), assetId: "", file: "", title: "Untitled", author: "", topics: [], href: "" });
U.item = at;
U.focusNew = e.type === "library" ? "" : e.id;
E.changed();
restage();
},
"item-del": function () { var e = elOf(U.el), a = itemsOf(e); if (!a || U.item < 0 || U.item >= a.length) return; E.snap(); a.splice(U.item, 1); U.item = Math.min(U.item, a.length - 1); E.changed(); restage(); },
cover: function () { var e = elOf(U.el), b = e && itemsOf(e)[U.item]; if (!b) return; var f = $("bd-of-file"); f.multiple = false; f.bdEl = e.id; f.bdNew = ""; f.bdCover = ""; U.replaceItem = b.id; f.click(); },
thumb: function (v) { var p = page(U.p); if (!p) return; E.snap(); p.thumb = v; delete p.cover; E.changed(); restage(); },
/* MENU LINKS (site.menus, the menu the Sheet menu shows) */
mitem: function (v) { U.mi = U.mi === v ? "" : v; drawBar(); },
mtog: function (v) {
var m = site().menus[menuIdx()];
if (!m) return;
if (/^p:/.test(v)) change(function () { m.items.push({ id: E.uid(), type: "page", page: v.slice(2), label: "" }); }, true);
else { var i = +v.slice(2), it = m.items[i]; if (!it || it.type !== "page") return; change(function () { m.items.splice(i, 1); }, true); U.mi = ""; }
restage();
},
mshow: function (v) {
var m = site().menus[menuIdx()], sel = U.mi || "";
if (!m) return;
if (v === "1" && /^p:/.test(sel)) { change(function () { m.items.push({ id: E.uid(), type: "page", page: sel.slice(2), label: "" }); }, true); U.mi = "i:" + (m.items.length - 1); }
else if (v === "0" && /^i:/.test(sel)) { var it = m.items[+sel.slice(2)]; if (!it || it.type !== "page") return; change(function () { m.items.splice(+sel.slice(2), 1); }, true); U.mi = "p:" + it.page; }
restage();
},
"mrow-move": function (v) { var a = v.split(":"), m = site().menus[menuIdx()], i = +a[0], j = i + (+a[1]); if (!m || j < 0 || j >= m.items.length) return; E.snap(); var x = m.items[i]; m.items[i] = m.items[j]; m.items[j] = x; if (U.mi === "i:" + i) U.mi = "i:" + j; else if (U.mi === "i:" + j) U.mi = "i:" + i; E.changed(); restage(); },
"mitem-move": function (v) { var m = site().menus[menuIdx()], i = /^i:/.test(U.mi || "") ? +U.mi.slice(2) : -1, j = i + (+v); if (!m || i < 0 || j < 0 || j >= m.items.length) return; E.snap(); var x = m.items[i]; m.items[i] = m.items[j]; m.items[j] = x; U.mi = "i:" + j; E.changed(); restage(); },
"mitem-del": function () { var m = site().menus[menuIdx()], i = /^i:/.test(U.mi || "") ? +U.mi.slice(2) : -1; if (!m || i < 0) return; E.snap(); m.items.splice(i, 1); U.mi = ""; E.changed(); restage(); },
"mitem-add": function () { var m = site().menus[menuIdx()]; if (!m) return; E.snap(); m.items.push({ id: E.uid(), type: "link", label: "Link", url: "https://", newTab: true }); U.mi = "i:" + (m.items.length - 1); E.changed(); restage(); },
/* A LINK INSIDE TEXT: THE WORDS SELECTED ON THE PAGE ARE KEPT WHILE THE ADDRESS IS CHOSEN IN THE BAR */
link: function () {
var fd = null;
try { fd = $("bd-of-prev").contentDocument; } catch (err) {}
var sl = fd && fd.defaultView.getSelection();
if (!sl || !sl.rangeCount) return say("Select some words first");
var rg = sl.getRangeAt(0), host = rg.startContainer.nodeType === 1 ? rg.startContainer : rg.startContainer.parentNode, a = host.closest ? host.closest("a[href]") : null;
if (rg.collapsed && !a) return say("Select some words first");
U.linkRange = rg.cloneRange();
U.linkA = a;
U.linkHref = a ? a.getAttribute("href") : "";
U.linking = true;
drawBar();
},
"link-apply": function () { var url = ($("bd-of-lurl").value || "").trim(); if (!url) return say("Choose a page or type an address"); linkDo(function (fd) { fd.execCommand("createLink", false, url); }); },
"link-del": function () { linkDo(function (fd, sl) { if (U.linkA) { var r = fd.createRange(); r.selectNodeContents(U.linkA); sl.removeAllRanges(); sl.addRange(r); } fd.execCommand("unlink"); }); },
"link-no": function () { U.linking = false; drawBar(); },
};
/* THE TREE LISTS THE BOOKS AND PRODUCTS, SO IT IS DRAWN AGAIN WHEN ONE IS CHOSEN, ADDED, MOVED OR REMOVED */
["book", "prod", "item-add", "item-del", "item-move", "prod-add", "prod-del", "prod-move"].forEach(function (k) { var f = DO[k]; DO[k] = function () { var r = f.apply(this, arguments); if (U.tab === "books" || U.tab === "prods") drawList(); return r; }; });
/* HOLD TO CONFIRM (DESIGN.md §4, as in the Body — Dept. office) · a button that takes something away or cancels carries data-hold="<what it does>" · it is held, not tapped: a fill in the button's own text colour sweeps across for 900 ms (an overlay repeating the label in the other colour, clipped) · let go early and it rewinds in 200 ms and nothing happens · a tap only says "Hold to …" · slide more than 24 px off and it cancels · a full hold clicks the button once */
var HOLD = { ms: 900, slop: 24, cur: null, eat: 0 };
function holdInk(el) { for (var n = el; n && n.nodeType === 1; n = n.parentNode) { var c = getComputedStyle(n).backgroundColor || "", m = c.match(/[\d.]+/g) || []; if (c && (m.length > 3 ? +m[3] : 1) > 0.6) return c; } return "#fff"; }
function holdStart(el, e) {
var cs = getComputedStyle(el), f = document.createElement("span");
f.className = "bd-of-holdfill"; f.setAttribute("aria-hidden", "true");
[].forEach.call(el.childNodes, function (n) { f.appendChild(n.cloneNode(true)); });
f.style.background = cs.color; f.style.color = holdInk(el);
el.appendChild(f); el.classList.add("is-holding");
try { el.setPointerCapture(e.pointerId); } catch (x) {}
var h = HOLD.cur = { el: el, id: e.pointerId, t: performance.now(), fill: f, anim: null };
if (f.animate) h.anim = f.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: HOLD.ms, easing: "linear", fill: "both" });
h.to = setTimeout(function () { holdDone(h); }, HOLD.ms);
}
function holdClear(h) { if (h.fill && h.fill.parentNode) h.fill.remove(); h.el.classList.remove("is-holding"); }
function holdDone(h) {
if (HOLD.cur !== h) return;
HOLD.cur = null; HOLD.eat = performance.now(); holdClear(h);
try { if (navigator.vibrate) navigator.vibrate(12); } catch (x) {}
if (!h.el.isConnected || h.el.disabled) return;
h.el._held = 1; h.el.click(); h.el._held = 0;
}
function holdCancel(slid) {
var h = HOLD.cur; if (!h) return;
HOLD.cur = null; clearTimeout(h.to);
var dt = performance.now() - h.t, p = Math.min(1, dt / HOLD.ms);
if (slid || dt >= 250) HOLD.eat = performance.now();
h.el.classList.remove("is-holding");
if (!h.fill.animate || dt < 250) return holdClear(h);
var back = h.fill.animate([{ clipPath: "inset(0 " + (100 - p * 100) + "% 0 0)" }, { clipPath: "inset(0 100% 0 0)" }], { duration: 200, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "forwards" });
if (h.anim) h.anim.cancel();
back.onfinish = back.oncancel = function () { holdClear(h); };
}
document.addEventListener("pointerdown", function (e) { var b = e.target.closest && e.target.closest("[data-hold]"); if (!b || b.disabled || (e.button || 0) > 0 || HOLD.cur) return; holdStart(b, e); }, true);
document.addEventListener("pointermove", function (e) { var h = HOLD.cur; if (!h || e.pointerId !== h.id) return; var r = h.el.getBoundingClientRect(), dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom); if (Math.hypot(dx, dy) > HOLD.slop) holdCancel(true); }, true);
document.addEventListener("pointerup", function (e) { var h = HOLD.cur; if (h && e.pointerId === h.id) holdCancel(false); }, true);
document.addEventListener("pointercancel", function (e) { var h = HOLD.cur; if (h && e.pointerId === h.id) holdCancel(true); }, true);
document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest("[data-hold]")) e.preventDefault(); });
document.addEventListener("click", function (e) {
var b = e.target.closest && e.target.closest("[data-hold]");
if (!b || b._held) return;
e.preventDefault(); e.stopImmediatePropagation();
if (HOLD.eat && performance.now() - HOLD.eat < 700) { HOLD.eat = 0; return; }
say("Hold to " + b.getAttribute("data-hold"));
}, true);
window.bdHoldSay = function (m) { say(m); };

document.addEventListener("click", function (ev) {
if (EAT) { EAT = false; return; }
var c = ev.target.closest("[data-cmd]");
if (c) {
ev.preventDefault();
ftbCmd(c.getAttribute("data-cmd"), c.getAttribute("data-arg") || "");
return;
}
var b = ev.target.closest("[data-do]");
if (!b) return;
if (b.disabled) return;
if (b.classList.contains("bd-of-mp") && b.getAttribute("data-k") !== U.k) return DO.sheet(b.getAttribute("data-k"));
var f = DO[b.getAttribute("data-do")];
/* v234: choosing something (a row, a page or block on the map, a crumb, the site) brings the phone's tools sheet up and closes the tabs list */
if (CHOOSE[b.getAttribute("data-do")]) choose();
/* a row of the views menu (a view, the device, Refresh) closes the menu as it is chosen */
if (b.closest("#bd-of-vmenu")) vmenuOff();
if (!f && /^bs\./.test(b.getAttribute("data-do"))) { var bp = b.getAttribute("data-do"); f = function (v) { change(function () { setPath(bp, v); }); }; }
if (f) f(b.getAttribute("data-v"), /^(lookfold|amback|lookg)$/.test(b.getAttribute("data-do")) ? b : undefined);
/* Walid: a sheet goes to Flat, a page (or its posts / books) to Isolate; Explode stays */
if (f && b.closest(".bd-of-ptag") && /^(sheet|page|posts|books|under)$/.test(b.getAttribute("data-do")) && stNow() !== "explode") { var want = "flat"; if (stNow() !== want) { stGo(want); heads(); } }
});
document.addEventListener("mousedown", function (ev) { if (ev.target.closest("[data-cmd], [data-do=link]")) ev.preventDefault(); });

/* TYPING AND SLIDERS: SAVED QUIETLY, NOTHING IS REDRAWN UNDER THE FINGERS */
function setPath(path, v) {
var a = path.split("."), s = site(), p = page(U.p), k = selK();
if (a[0] === "kov" || a[0] === "pov") { var t0 = a[0][0], rest = a.slice(1).join("."), base = rest.replace(/M$/, ""), mv = ovMaster(t0, OV_M[base.split(".").pop()] ? base : rest).v; if (String(v) === String(mv) && !/M$/.test(rest)) v = ""; ovSetPath(ovObj(t0), rest, v); return; }
if (a[0] === "lrow") { var le = elOf(a[1]), lr = le && (le.props.rows || [])[+a[2]]; if (lr) lr[+a[3]] = esc(v).replace(/\n/g, "<br>"); }
else if (a[0] === "lhead") { var lh = elOf(a[1]); if (lh) lh.props.heading = esc(v); }
else if (a[0] === "lpage" && p) { var ln = parseInt(v, 10); if (v === "" || isNaN(ln)) delete p[a[1]]; else p[a[1]] = Math.max(0, ln); }
else if (a[0] === "page" && p) {
p[a[1]] = v;
/* A LIVE ADDRESS NEVER CHANGES BY ITSELF: IT FOLLOWS THE NAME ONLY WHILE IT IS STILL THE ONE A NEW PAGE OR POST WAS GIVEN */
if (a[1] === "title" && p.slug !== "" && /^(new-page|post|blog|page)(-\d+)?$/.test(p.slug || "")) p.slug = E.uniqueSlug(E.slugify(v) || "page", p.id);
if (a[1] === "slug") p.slug = E.uniqueSlug(E.slugify(v) || E.slugify(p.title) || "page", p.id);
} else if (a[0] === "parrows") {
s.postArrows = s.postArrows || {}; s.postArrows[a[1]] = v;
} else if (a[0] === "master") {
/* A BLOCK MASTER SET FROM THE SITE (Walid on the replica, 4 Dec: the Libraries card): master.<kind>.<key> */
s.blockStyles = s.blockStyles || {};
(s.blockStyles[a[1]] = s.blockStyles[a[1]] || {})[a[2]] = v;
} else if (a[0] === "el") {
var e = elOf(a[1]);
/* NUMBERS: A BLANK PHONE VALUE FOLLOWS THE DESKTOP; A BLANK DESKTOP VALUE IS NOT WRITTEN */
if (e && /^p[trbl]M?$/.test(a[2])) { var pn = parseInt(v, 10); e.props[a[2]] = v === "" || isNaN(pn) ? "" : Math.max(0, pn); }
else if (e && /^(cols|colsM|gutter|gutterM|rowH|rowHM|rowGap|rowGapM)$/.test(a[2])) { var ni = parseInt(v, 10); if (v === "") { if (/M$/.test(a[2])) e.props[a[2]] = ""; } else if (!isNaN(ni)) e.props[a[2]] = /^cols/.test(a[2]) ? Math.max(1, ni) : Math.max(0, ni); }
else if (e) e.props[a[2]] = v;
}
else if (a[0] === "ownh") { var oe = elOf(a[1]); if (oe) { var hv = parseFloat(v); oe.own = oe.own || {}; if (v === "" || isNaN(hv)) delete oe.own[a[2]]; else oe.own[a[2]] = Math.max(1, Math.round(hv)); var ofr = $("bd-of-prev"), ofd = null; try { ofd = ofr && ofr.contentDocument; } catch (err) {} var on = ofd && ofd.querySelector(".bd-e-" + a[1]); if (on && (a[2] === "hm") === phone()) on.style.height = v === "" || isNaN(hv) ? "" : Math.max(1, Math.round(hv)) + "px"; } }
else if (a[0] === "bs") { var be = elOf(a[1]); if (be) { var bv = String(v).trim(); if (bv === "") delete be.props[a[2]]; else be.props[a[2]] = /^#|[a-z]/i.test(bv) ? bv : parseFloat(bv); } }
else if (a[0] === "shop") { var shp1 = E.shopProd(a[1]); if (shp1) shp1[a[2]] = a[2] === "price" ? String(v).replace(/[^0-9.]/g, "") : v; }
else if (a[0] === "sbtn") { s.btn = s.btn || {}; var bn = parseFloat(v); if (isNaN(bn)) delete s.btn[a[1]]; else s.btn[a[1]] = Math.max(0, Math.min(24, bn)); }
else if (a[0] === "kink" && k) { if (v) k.ink = v; else delete k.ink; }
else if (a[0] === "pink" && p) { p.box = p.box || {}; if (v) p.box.ink = v; else delete p.box.ink; }
else if (a[0] === "shopstock") { var shp2 = E.shopProd(a[1]), sz2 = a.slice(2).join("."); if (shp2) { shp2.stock = shp2.stock || {}; shp2.stockAt = shp2.stockAt || {}; var sn = String(v).replace(/[^0-9]/g, ""); if (sn === "") delete shp2.stock[sz2]; else shp2.stock[sz2] = parseInt(sn, 10); shp2.stockAt[sz2] = Date.now().toString(36); } }
else if (a[0] === "shopset") { var shs = E.shopOf(); shs[a[1]] = a[1] === "abroad" ? (parseFloat(v) || 0) : String(v).trim().toUpperCase(); }
else if (a[0] === "item") { var ie = elOf(U.el), it = ie && itemsOf(ie)[U.item]; if (it) it[a[1]] = a[1] === "topics" ? v.split(",").map(function (x) { return x.trim(); }).filter(Boolean) : v; }
else if (a[0] === "mitem") {
var mm = site().menus[menuIdx()];
var mn = /^i:/.test(U.mi || "") ? +U.mi.slice(2) : -1;
if (mm && mm.items[mn]) mm.items[mn][a[1]] = v;
}
else if (a[0] === "sheet" && k) k[a[1]] = /^sliver/.test(a[1]) ? (v === "" ? "" : parseFloat(v) || 0) : v;
else if (a[0] === "site" && a[1] === "postBg") { s.postBox = s.postBox || {}; if (v) s.postBox.sheetBg = v; else delete s.postBox.sheetBg; }
else if (a[0] === "mspace") { s.master[a[1]] = v === "" ? "" : parseFloat(v) || 0; }
else if (a[0] === "site") {
if (a[1] === "dur") s.layers.dur = parseInt(v, 10) || 700;
else s[a[1]] = /^(pad|m[trbl]M?)$/.test(a[1]) ? parseFloat(v) || 0 : /^gapM?$/.test(a[1]) ? (v === "" ? (a[1] === "gap" ? 0 : "") : parseFloat(v) || 0) : v;
}
else if (a[0] === "tscale") tSet(a[1], v);
else if (a[0] === "style") { var st = s.styles[a[1]]; if (st) st[a[2]] = v === "" ? "" : parseFloat(v) || 0; if (st && a[2] === "lh" && st.lh) st.lh = st.lh; }
else if (a[0] === "color") { s.colors = s.colors || {};
/* PAPER IS THE COLOUR OF SHEETS, CARDS AND STACKS (wired 7 Dec): every sheet and card that had the old Paper takes the new one; one given its own colour keeps it. Posts read the page colour themselves */
if (a[1] === "page") { var oldP = String(s.colors.page || "#ffffff").toLowerCase(); K().forEach(function (x) { if (String(x.color || "#ffffff").toLowerCase() === oldP) x.color = v; }); }
s.colors[a[1]] = v; }
else if (a[0] === "link") { s.link = s.link || {}; s.link[a[1]] = v; }
else if (a[0] === "look") setLook(a[1], a[1] === "thick" ? parseFloat(v) || 0 : v);
else if (a[0] === "setname" && U.set) { s.sets = s.sets || {}; s.sets[U.set] = s.sets[U.set] || {}; s.sets[U.set].name = v; }
else if (a[0] === "kmar" && k) { k.box = k.box || {}; var mv = String(v).trim(); if (mv === "") delete k.box[a[1]]; else k.box[a[1]] = mv; }
else if (a[0] === "pbox" && p) { p.box = p.box || {}; var pv = String(v).trim(); if (pv === "") delete p.box[a[1]]; else p.box[a[1]] = pv; }
else if (a[0] === "kbox" && k) { k.box = k.box || {}; var kv = String(v).trim(), kn = parseFloat(kv); if (kv === "" || isNaN(kn)) delete k.box[a[1]]; else k.box[a[1]] = String(kn); }
else if (a[0] === "col") { var L = colsOf(a[1]); if (L && a[2] === "gutter" || L && a[2] === "gutterM") { var gn = parseInt(v, 10); if (!isNaN(gn)) L[a[2]] = Math.max(0, gn); } if (L && a[2] === "spans") L.spans = String(v).split("-").map(Number); }
}
var snapped = "";
function typed(key, fn) {
if (snapped !== key) { E.snap(); snapped = key; }
fn();
clearTimeout(typeT);
typeT = setTimeout(function () {
E.changed();
snapped = "";
status();
if (mode() === "window" && !/^text:/.test(key)) restage();
}, /^text:/.test(key) ? 450 : 500);
}
document.addEventListener("input", function (ev) {
var t = ev.target;
if (!E) return;
if (!t.hasAttribute("data-set") || t.tagName === "SELECT") return;
var key = t.getAttribute("data-set");
/* AN AMOUNT: the strip and its number are one value; a locked padding moves all four */
var am = t.closest(".bd-of-amt"), amLk = am && t.closest(".bd-of-pads.is-lock"), amAll = [];
if (am) { var amSync = function (a, v) { var r2 = a.querySelector("input.bd-of-rng"), n2 = a.querySelector(".bd-of-anum"); if (!r2 || !n2) return; var x = parseFloat(v === "" ? n2.placeholder : v); if (isNaN(x)) return; x = Math.max(+r2.min, Math.min(+r2.max, x)); if (r2 !== t) r2.value = x; if (n2 !== t) n2.value = v; a.style.setProperty("--of-at", Math.round((x - r2.min) / (r2.max - r2.min) * 1000) / 10 + "%"); var mm = a.querySelector(".bd-of-amm > b"), fo = v === "" && !!mm; a.classList.toggle("is-fol", fo); a.classList.toggle("is-same", !fo && !!mm && x === parseFloat(mm.textContent)); }; amSync(am, t.value); if (amLk) amLk.querySelectorAll(".bd-of-amt").forEach(function (a) { if (a !== am) { amSync(a, t.value); amAll.push(a.querySelector("input.bd-of-rng").getAttribute("data-set")); } }); }
if (t.type === "color" && /^look\.color$/.test(key)) document.querySelectorAll("#bd-of-tools .bd-of-amt.is-clear").forEach(function (a) { a.style.setProperty("--of-c", t.value); });
if (t.type === "color" && t.parentNode && /bd-of-cs1|bd-of-cw/.test(t.parentNode.className)) { if (/bd-of-cs1/.test(t.parentNode.className)) t.parentNode.style.background = t.value; }
typed(key, function () { setPath(key, t.value); amAll.forEach(function (k2) { setPath(k2, t.value); }); });
if (/^(look\.|sheet\.name|page\.title|page\.h1|site\.name)/.test(key)) { drawList(); if (mode() !== "window") drawMap(); if (/name|title|h1/.test(key)) drawSite(); }
});
/* THE PREVIEW NEVER LEAVES (v208, Walid: "make sure we can never go back to samt.co when in Awra"): a link or a script on the page that takes the preview frame to a real address would show the office's own site (the office of every site runs on one host); the page is drawn again instead */
document.addEventListener("load", function (ev) {
var t = ev.target, u = "";
if (!t || t.id !== "bd-of-prev" || !E) return;
try { u = t.contentWindow.location.href; } catch (err) { u = "gone"; }
if (u === "about:srcdoc" || u === "about:blank") return;
t.bdFor = "";
PATCHED = null;
var q = page(U.homev ? homeId() : U.p);
if (q && mode() === "window") render(t, q);
}, true);
document.addEventListener("change", function (ev) {
var t = ev.target;
/* A LOOK FIELD THAT WAS TYPED IN (corners, shadow, line) IS DRAWN AGAIN WHEN THE FINGER LEAVES IT: A PAGE MAY HAVE BECOME A CARD */
if (t.hasAttribute("data-set") && /^look\.|^color\.|^bs\.|^pbox\.|^kbox\.|^kmar\.|^site\.backdrop|^site\.postBg|^kink|^site\.dur|^[kp]ov\./.test(t.getAttribute("data-set"))) { afterTap(function () { drawBar(); if (/^site\.backdrop/.test(t.getAttribute("data-set"))) drawList(); }); return; }
/* A CHOICE FROM A LIST IS WRITTEN AT ONCE */
if (t.tagName === "SELECT" && t.hasAttribute("data-set")) { E.snap(); setPath(t.getAttribute("data-set"), t.value); E.changed(); if (mode() === "window") restage(); else draw(); return; }
if (t.id === "bd-of-lpg") { if (t.value) $("bd-of-lurl").value = t.value; return; }
if (t.id !== "bd-of-file") return;
var files = Array.prototype.slice.call(t.files || []), el = t.bdEl, make = t.bdNew;
t.value = "";
t.bdNew = "";
if (!files.length) return;
if (t.bdCover) { var cv = t.bdCover; t.bdCover = ""; return coverImage(cv, files[0]); }
if (make) { var at0 = t.bdAt; t.bdAt = ""; DO["add-el"](make === "image" && files.length > 1 ? "gallery" : make, files, at0); }
else addImages(el, files);
});
document.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && ev.target.id === "bd-of-key") DO.key(); });
document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && U.placing) { U.placing = ""; drawBar(); } });
/* SPACE: A NUMBER IN THE PADDING DRAWING IS DRAGGED UP (more) OR DOWN (less), 1 px A STEP; A TAP STILL TYPES */
var SCRUB = null;
document.addEventListener("pointerdown", function (ev) { var g = ev.target.closest(".bd-of-g"), n = g ? g.querySelector(".bd-of-boxn") : ev.target.closest(".bd-of-boxn"); if (!n || !E) return; SCRUB = { n: n, y: ev.clientY, x: ev.clientX, v0: parseFloat(n.value) || parseFloat(n.placeholder) || 0, on: false }; }, true);
document.addEventListener("pointermove", function (ev) {
if (!SCRUB) return;
/* A GAUGE IS A RULER NOW (4 Dec): it is dragged sideways, right = more; up and down scrolls the panel */
var dy = ev.clientX - SCRUB.x;
if (!SCRUB.on && Math.abs(dy) < 6) return;
if (!SCRUB.on) { SCRUB.on = true; SCRUB.n.blur(); SCRUB.n.classList.add("is-drag"); }
ev.preventDefault();
var n = SCRUB.n, v = Math.max(0, Math.round(SCRUB.v0 + dy / 3)), k = n.getAttribute("data-set");
n.value = String(v);
n.classList.add("is-own");
var gg = n.closest(".bd-of-g"); if (gg) gg.style.setProperty("--of-at", gat(v, +gg.getAttribute("data-gmax")) + "%");
typed(k, function () { setPath(k, String(v)); lockSet(n, String(v)); });
say(n.getAttribute("aria-label") + " · " + v + " px");
}, { passive: false });
var scrubEnd = function (ev) { if (!SCRUB) return; var was = SCRUB.on, n = SCRUB.n; SCRUB = null; n.classList.remove("is-drag"); if (was) { ev.preventDefault(); afterTap(drawBar); } };
document.addEventListener("pointerup", scrubEnd, true);
document.addEventListener("pointercancel", scrubEnd, true);
/* A FIELD LEFT BY TAPPING A BUTTON: THE BAR IS DRAWN AGAIN ONLY AFTER THAT TAP HAS DONE ITS WORK (redrawing under the finger would swallow the tap) */
var PTR = false, PEND = null;
function afterTap(fn) { if (PTR) PEND = fn; else setTimeout(fn, 0); }
document.addEventListener("pointerdown", function () { PTR = true; }, true);
var ptrUp = function () { PTR = false; if (PEND) { var f = PEND; PEND = null; setTimeout(f, 120); } };
document.addEventListener("pointerup", ptrUp, true);
document.addEventListener("pointercancel", ptrUp, true);

/* DRAGGING: THE RED BARS ON THE MAP, PAGES AND SHEETS IN THE LEFT PANEL */
/* A BLOCK ON THE PAGE (Walid, 3 Dec: Flat, Isolate and Window work the same; only the wireframe differs):
THE CHOSEN BLOCK HAS A BAR LEFT AND RIGHT (its width and place on the page grid: own.x / own.w in columns of the site grid, own.xm / own.wm on a phone),
A BAR UNDER IT WHERE A HEIGHT MEANS SOMETHING (picture, video, code: own.h / own.hm px) AND A MOVE GRIP (to another place, column or page) */
var BLK_H = { image: 1, embed: 1, video: 1, html: 1, spacer: 1 };
function elAny(id) { var out = null; P().order.forEach(function (pid) { var q = page(pid); if (q && !out) q.els.forEach(function (e) { if (e.id === id) out = { p: q, e: e }; }); }); return out; }
/* THE COLUMNS OF THE PAPER THE BLOCK LIES ON (v226: a narrow paper has fewer); a place taken there is kept in the site's columns (toSite) */
function gridCols(e) { var q = e && E.pageOfEl ? E.pageOfEl(e) : null; return q && E.paperCols ? E.paperCols(q, phone()) : phone() ? site().colsM || 4 : site().cols || 12; }
function flowCols(fl, fd, e) { var n = fl && fd && fd.defaultView ? parseInt(fd.defaultView.getComputedStyle(fl).getPropertyValue("--bd-cols"), 10) : 0; return n > 0 ? n : gridCols(e); }
function toSite(x, w, n) { return E.placeSite ? E.placeSite(x, w, n, phone()) : { x: x, w: w }; }
/* r = the block's box, f = its flow column, both in page px; t = { s, ox, oy } of the drawing it lies on */
function blockBars(e, r, f, t) {
var X = function (v) { return (t.ox + v * t.s).toFixed(1); }, Y = function (v) { return (t.oy + v * t.s).toFixed(1); };
var cy = (r.t + r.b) / 2, cx = (r.l + r.r) / 2, h = '<div class="bd-of-bbox" style="left:' + X(r.l) + "px;top:" + Y(r.t) + "px;width:" + ((r.r - r.l) * t.s).toFixed(1) + "px;height:" + ((r.b - r.t) * t.s).toFixed(1) + 'px"></div>';
if (f) { h += '<div class="bd-of-h is-v is-blk" data-h="bw:l" style="left:' + X(r.l) + "px;top:" + Y(cy) + 'px"></div><div class="bd-of-h is-v is-blk" data-h="bw:r" style="left:' + X(r.r) + "px;top:" + Y(cy) + 'px"></div>'; }
if (BLK_H[e.type]) h += '<div class="bd-of-h is-h is-blk" data-h="bh:b" style="left:' + X(cx) + "px;top:" + Y(r.b) + 'px"></div>';
/* A SMALL BLOCK (a button, v210): THE MOVE GRIP STANDS CLEAR UNDER IT, SO THE WIDTH BARS AND THE BLOCK ITSELF CAN STILL BE SEEN AND TAKEN */
var tiny = (r.r - r.l) * t.s < 72;
h += '<div class="bd-of-grip is-blk" data-h="bmove:m" role="button" aria-label="Move the block" style="left:' + (tiny ? (t.ox + cx * t.s).toFixed(1) : X(r.l)) + "px;top:" + (tiny ? (t.oy + r.b * t.s + 22).toFixed(1) : Y(r.b)) + 'px">' + MS("drag_indicator") + "</div>";
return h;
}
function blkStart(ev, kind, side, win) {
var a = elAny(U.el);
if (!a) return null;
var d = { type: "blk", kind: kind, side: side, id: U.el, pid: a.p.id, x: ev.clientX, y: ev.clientY, first: true, moved: false, win: win };
var o = a.e.own || {}, ph = phone(), n = gridCols(a.e);
var cur = E.effPlace ? E.effPlace(a.e, ph) : { x: o.x || 0, w: o.w || n };
d.x0 = cur.x; d.w0 = cur.w; d.n = n;
if (win) {
var fr = $("bd-of-prev"), fd = null;
try { fd = fr.contentDocument; } catch (err) {}
var nd = fd && fd.querySelector(".bd-e-" + U.el);
if (!nd) return null;
d.node = nd;
d.s = WT ? WT.s : 1;
var fl = nd.parentNode, fw = fl.getBoundingClientRect().width, gap = parseFloat(fd.defaultView.getComputedStyle(fl).getPropertyValue("--bd-gap")) || 0;
d.step = (fw + gap) / n;
d.h0 = nd.getBoundingClientRect().height;
} else {
var m = wireOf(a.p.id), r = m && m.els.filter(function (x) { return x.id === U.el; })[0];
if (!r) return null;
d.r = r; d.r0 = { x: r.x, w: r.w, h: r.h };
d.s = T ? T.s : 1;
d.step = r.flow ? (r.flow.w + (r.gap || 0)) / n : r.w / Math.max(1, cur.w);
d.h0 = r.h;
}
return d;
}
function blkMove(ev, d) {
var a = elAny(d.id);
if (!a) return;
var e = a.e, ph = phone(), dx = (ev.clientX - d.x) / d.s, dy = (ev.clientY - d.y) / d.s;
if (d.kind === "bmove") return;
if (d.first) { E.snap(); d.first = false; }
e.own = e.own || {};
if (d.kind === "bw") {
var dc = Math.round(dx / d.step), x = d.x0, w = d.w0;
if (d.side === "r") w = Math.max(1, Math.min(d.n - d.x0, d.w0 + dc));
else { x = Math.max(0, Math.min(d.x0 + d.w0 - 1, d.x0 + dc)); w = d.w0 - (x - d.x0); }
if (d.lk === x + ":" + w) return; d.lk = x + ":" + w;
var bsp = toSite(x, w, d.n);
e.own[ph ? "xm" : "x"] = bsp.x;
e.own[ph ? "wm" : "w"] = bsp.w;
say((WIRE_NAME[e.type] || "Block") + " · " + w + " of " + d.n + " columns" + (x ? ", " + x + " in" : ""));
if (d.node) { d.node.style.setProperty("--x", x); d.node.style.setProperty("--w", w); }
else { d.r.x = d.r0.x + (x - d.x0) * d.step; d.r.w = d.r0.w + (w - d.w0) * d.step; }
} else if (d.kind === "bh") {
/* THE COMPONENT GRID IS 12 BY 12 (paper artifact): a block's height lands on twelfths of the window */
var tw = V().h / 12, hh = Math.max(1, Math.round((d.h0 + dy) / tw)) * tw; hh = Math.round(hh * 10) / 10;
if (d.lk === "h" + hh) return; d.lk = "h" + hh;
e.own[ph ? "hm" : "h"] = hh;
say((WIRE_NAME[e.type] || "Block") + " · " + Math.round(hh / tw) + " of 12 rows high");
if (d.node) { d.node.style.height = hh + "px"; if (e.type === "embed") d.node.style.aspectRatio = "auto"; var im = d.node.querySelector("img"); if (im) { d.node.style.display = "flex"; d.node.style.flexDirection = "column"; im.style.flex = "1"; im.style.minHeight = "0"; im.style.height = "100%"; im.style.objectFit = e.props && e.props.fit === "cover" ? "cover" : "contain"; } }
else d.r.h = hh;
}
if (d.win) winHandles(); else drawMap();
}
/* WHERE A BLOCK DRAGGED IN WINDOW WOULD GO: the block under the finger (before / after it), else its column, else its page */
/* WHERE A DRAGGED BLOCK LANDS ON THE GRID (v210, Walid: "drag content between grid columns and rows"): the finger's column is the block's column (tg.x); let go over the middle of another block, in columns that block leaves free, it shares that block's row (tg.row "l" / "r"), made narrower when it would not fit; over its top or bottom quarter it takes a row of its own above or below */
function gridDrop(tg, node, x, y, id, fd, dxf, cf) {
var a = elAny(id), ra = elAny(tg.ref), fl = node.parentNode;
if (!a || !ra || !fl || !/(^|\s)bd-flow(\s|$)/.test(fl.className || "")) return tg;
var ph = phone(), n = cf ? cf.cols || gridCols(ra.e) : flowCols(fl, fd, ra.e), fb = cf ? cf.fb : fl.getBoundingClientRect(), gap = cf ? cf.gap : parseFloat(fd.defaultView.getComputedStyle(fl).getPropertyValue("--bd-gap")) || 0, step = (fb.width + gap) / n;
var me = E.effPlace(a.e, ph), it = E.effPlace(ra.e, ph), col = Math.max(0, Math.min(n - 1, Math.floor((x - fb.left) / step)));
tg.flow = fb; tg.step = step; tg.gap = gap; tg.n = n;
tg.w = me.w;
tg.x = Math.max(0, Math.min(n - me.w, cf && cf.vx != null ? Math.round(cf.vx / step) : dxf != null ? me.x + Math.round(dxf / step) : col - Math.floor((me.w - 1) / 2)));
var r = tg.rect, mid = !tg.noRow && y > r.top + r.height * 0.25 && y < r.bottom - r.height * 0.25;
if (!mid || (ra.e.own && ra.e.own.pos === "fix")) return tg;
var freeL = it.x, freeR = n - (it.x + it.w);
if (col >= it.x + it.w && freeR > 0) { tg.row = "r"; tg.w = Math.min(me.w, freeR); tg.x = Math.max(it.x + it.w, Math.min(n - tg.w, col)); }
else if (col < it.x && freeL > 0) { tg.row = "l"; tg.w = Math.min(me.w, freeL); tg.x = Math.max(0, Math.min(it.x - tg.w, col)); }
return tg;
}
/* LET GO OVER ITSELF: THE BLOCK KEEPS ITS ROW AND MOVES TO THE FINGER'S COLUMN */
function gridSelf(node, x, id, fd, dxf, cf) {
var a = elAny(id), fl = node.parentNode;
if (!a || !fl || !/(^|\s)bd-flow(\s|$)/.test(fl.className || "")) return null;
var n = cf ? cf.cols || gridCols(a.e) : flowCols(fl, fd, a.e), fb = cf ? cf.fb : fl.getBoundingClientRect(), gap = cf ? cf.gap : parseFloat(fd.defaultView.getComputedStyle(fl).getPropertyValue("--bd-gap")) || 0, step = (fb.width + gap) / n, me = E.effPlace(a.e, phone());
var col = Math.max(0, Math.min(n - 1, Math.floor((x - fb.left) / step)));
/* SIDEWAYS IS BY AS MANY COLUMNS AS THE FINGER WENT (v211, Walid: "why can't I move the component horizontally between columns"): the block steps a column for every column of travel, from where it stood; it was set under the finger's column, so a short pull did nothing */
/* A CART OR CLOSE BUTTON IS A WORD, YET IT WAS MADE AS WIDE AS THE PAGE, SO IT HAD NO COLUMN TO GO TO (Walid, 11 Dec: "close button and cart button are the only two that don't move horizontally"): pulled sideways it takes the columns its word needs, under the finger */
var sw = 0;
if (me.w >= n && (a.e.type === "cartbtn" || a.e.type === "closebtn") && dxf != null && Math.abs(dxf) > step / 2) { sw = Math.min(n - 1, 2); me = { x: Math.max(0, Math.min(n - sw, col - Math.floor((sw - 1) / 2))), w: sw }; dxf = 0; }
var sx = dxf != null ? me.x + Math.round(dxf / step) : col - Math.floor((me.w - 1) / 2);
return { p: a.p.id, self: true, row: "s", rect: cf ? cf.me : node.getBoundingClientRect(), flow: fb, step: step, gap: gap, n: n, w: me.w, setW: sw || 0, x: Math.max(0, Math.min(n - me.w, sx)) };
}
function frameTarget(ev, id, d) {
var fr = $("bd-of-prev"), fd = null;
try { fd = fr.contentDocument; } catch (err) {}
if (!fd) return null;
var b = fr.getBoundingClientRect(), s = b.width / (fr.offsetWidth || 1);
var x = (ev.clientX - b.left) / s, y = (ev.clientY - b.top) / s, n = fd.elementFromPoint(x, y), dxf = d && d.x != null ? (ev.clientX - d.x) / s : null;
for (var c = n; c && c !== fd.body; c = c.parentNode) {
var m = /(?:^|\s)bd-e-(\w+)/.exec(c.className && c.className.baseVal == null ? c.className : "");
if (m && m[1] !== id) { var a = elAny(m[1]); if (a) { var r = c.getBoundingClientRect(); return gridDrop({ p: a.p.id, ref: m[1], after: y > r.top + r.height / 2, rect: r }, c, x, y, id, fd, dxf); } }
if (m && m[1] === id) return gridSelf(c, x, id, fd, dxf);
}
/* OVER THE EMPTY COLUMNS OF A ROW (v210): THE BLOCK WHOSE ROW THE FINGER IS IN COUNTS AS THE ONE UNDER IT; BETWEEN ROWS, THE NEAREST BLOCK */
var gfl = n && n.closest ? (/(^|\s)bd-flow(\s|$)/.test(n.className && n.className.baseVal == null ? n.className : "") ? n : n.closest(".bd-flow") || (n.querySelector ? n.querySelector(".bd-flow") : null)) : null;
if (gfl) {
var best = null, bd = 1e9;
Array.prototype.forEach.call(gfl.children, function (k) {
var km = /(?:^|\s)bd-e-(\w+)/.exec(k.className && k.className.baseVal == null ? k.className : "");
if (!km || fd.defaultView.getComputedStyle(k).position === "fixed") return;
var kr = k.getBoundingClientRect(), dd = y < kr.top ? kr.top - y : y > kr.bottom ? y - kr.bottom : 0;
if (dd < bd) { bd = dd; best = { n: k, id: km[1], r: kr }; }
});
if (best && best.id === id && bd === 0) return gridSelf(best.n, x, id, fd, dxf);
if (best && best.id !== id) { var ba = elAny(best.id); if (ba) return gridDrop({ p: ba.p.id, ref: best.id, after: y > best.r.top + best.r.height / 2, rect: best.r }, best.n, x, y, id, fd, dxf); }
if (best && best.id === id) return gridSelf(best.n, x, id, fd, dxf);
}
var col = n && n.closest(".bd-col[data-col]"), host = n && (n.closest(".bd-ly-pane[data-page]") || n.closest(".bd-ly-art[data-id]") || n.closest("body > .bd-panel"));
var pid = host ? host.getAttribute("data-page") || host.getAttribute("data-id") || (host.className.match(/\bbd-pg-([\w-]+)/) || [])[1] || "" : "";
if (!page(pid)) return null;
return col ? { p: pid, col: +col.getAttribute("data-col"), rect: col.getBoundingClientRect() } : { p: pid, rect: host.getBoundingClientRect() };
}
/* THE WINDOW GRID IS 6 BY 6 (Walid, 5 Dec, the paper artifact; applied 9 Dec): every edge of a sheet, a page and a card lands on a sixth of the window, never a free size. In Window the edge still follows the finger and lands on the grid when it is let go */
var G6 = 1 / 6;
/* SIDE EDGES LAND ON COLUMN LINES (v226): a sixth of the window is 2 of the 12 columns; a phone has 4 columns, so its side edges land on quarters, and a paper is never under one step wide */
function GW() { return phone() ? 1 / 4 : G6; }
function snapTo(val, dim, q) { var st = dim * (q || G6); return Math.round(val / st) * st; }
document.addEventListener("pointerdown", function (ev) {
if (!E) return;
var hEl = ev.target.closest("[data-h]"), dEl = ev.target.closest("[data-drag]");
var bk = hEl && /^(bw|bh|bmove):/.exec(hEl.getAttribute("data-h"));
if (bk) { var bd = blkStart(ev, bk[1], hEl.getAttribute("data-h").split(":")[1], !!hEl.closest("#bd-of-whand")); if (bd) { DRAG = bd; try { hEl.setPointerCapture(ev.pointerId); } catch (err) {} ev.preventDefault(); } return; }
var wEl = ev.target.closest(".bd-of-wb");
if (wEl && !hEl) { DRAG = { type: "el", id: wEl.getAttribute("data-wel"), from: wEl.getAttribute("data-wp"), x: ev.clientX, y: ev.clientY, moved: false }; return; }
if (hEl && hEl.getAttribute("data-h") === "lmove:m" && loosePage()) {
var gv = V(), gm = looseM(loosePage());
DRAG = { type: "h", kind: "lmove", side: "m", x: ev.clientX, y: ev.clientY, t: hEl.closest("#bd-of-whand") ? WT : T, k: null, g: { ax: "y", N: 1 }, start: { l: gm.l, r: gm.r, t: gm.t, b: gm.b, slot: { l: 0, r: gv.w, t: 0, b: gv.h } }, first: true, wr: hEl.closest("#bd-of-whand") ? WR : null };
ev.preventDefault();
return;
}
if (hEl && hEl.getAttribute("data-h").indexOf("loose:") === 0 && loosePage()) {
var lv = V(), lm = looseM(loosePage());
DRAG = { type: "h", kind: "loose", side: hEl.getAttribute("data-h").split(":")[1], x: ev.clientX, y: ev.clientY, t: hEl.closest("#bd-of-whand") ? WT : T, k: null, g: { ax: "y", N: 1 }, start: { l: lm.l, r: lm.r, t: lm.t, b: lm.b, slot: { l: 0, r: lv.w, t: 0, b: lv.h } }, first: true, wr: hEl.closest("#bd-of-whand") ? WR : null };
ev.preventDefault();
return;
}
if (hEl && selK() && /^(kmove|pmove|kedge):/.test(hEl.getAttribute("data-h"))) {
var mk = selK(), mg = geo(mk), mwhat = hEl.getAttribute("data-h").split(":")[0], ho0 = hideOff(mk, mg.rect);
DRAG = { type: "h", kind: mwhat, side: "m", x: ev.clientX, y: ev.clientY, t: T, k: mk, g: mg, start: mwhat === "pmove" ? curPM(mg, U.p) : curEdges(mg), hx: ho0.x, hy: ho0.y, first: true, wr: null };
ev.preventDefault();
return;
}
if (hEl && selK()) {
var a = hEl.getAttribute("data-h").split(":"), k = selK(), g = geo(k);
DRAG = { type: "h", kind: a[0], side: a[1], x: ev.clientX, y: ev.clientY, t: hEl.closest("#bd-of-whand") ? WT : T, k: k, g: g, start: a[0] === "sheet" ? curEdges(g) : curPM(g, U.p), first: true, wr: hEl.closest("#bd-of-whand") ? WR : null };
ev.preventDefault();
return;
}
if (dEl && (!ev.target.closest("[data-do]") || (dEl.hasAttribute("data-do") && ev.target.closest("[data-do]") === dEl))) DRAG = { type: dEl.getAttribute("data-drag"), id: dEl.getAttribute("data-pg") || dEl.getAttribute("data-id"), x: ev.clientX, y: ev.clientY, moved: false };
});
function target(ev) {
var el = document.elementFromPoint(ev.clientX, ev.clientY);
if (!el) return {};
return { pg: el.closest(".bd-of-list [data-pg]"), row: el.closest(".bd-of-list [data-sheet]"), under: el.closest("[data-under]") };
}
/* A PAGE DROPPED ON A PAGE ROW OF A SHEET joins that sheet: above the row = before that page, below = after it, along the way the sheet's pages lie (Rotate turns that way) */
/* A MOUSE OR TRACKPAD KEEPS ITS DRAG OVER THE PAGE (v227, Walid, 13 Dec: "very clean when using my finger but not a trackpad or mouse"): a finger stays with what it touched, a mouse pointer is handed to whatever lies under it, and over the preview that is the page's own document, so the office stopped hearing the drag there. While anything is dragged the preview takes no pointer (html.is-ofdrag) */
var LANDING = null;
document.addEventListener("pointerdown", function () { if (LANDING) LANDING.end(); }, true);
function dragShield(on) { document.documentElement.classList.toggle("is-ofdrag", !!on); }
document.addEventListener("pointerdown", function () { if (DRAG) dragShield(true); });
document.addEventListener("pointerup", function () { dragShield(false); }, true);
document.addEventListener("pointercancel", function () { dragShield(false); }, true);
function rowSide(ev, k, n) { var r = n.getBoundingClientRect(), first = ev.clientY < r.top + r.height / 2, x = (k.pages || []).length < 2 || E.sheetAx(k, phone()) === "x"; return x ? (first ? "l" : "r") : (first ? "t" : "b"); }
/* THE BLOCK ITSELF FOLLOWS THE FINGER (v227, Walid, 13 Dec, with a recording of a board whose cards lift, part and settle: "why can't our drag and drop be this smooth" · "always smooth all ways like an app"). In Window a block pulled by its move grip is lifted: it moves with the finger by transform alone, the rows part where it would land, and at the release everything travels to its new place (flipPlay); the page is not loaded again (patch puts the blocks in their new order). The page is measured ONCE, when the block is lifted: every flow, every block in it. After that only transforms are written (DESIGN.md §6, §7) */
var EASE = "cubic-bezier(0.2, 0, 0, 1)", FLIPT = null;
/* AN INLINE STYLE PUT ON A NODE OF THE PAGE FOR A MOTION, AND TAKEN OFF AGAIN AS IT WAS (important: the pen's page stops every transition with !important) */
function sty(n, k, v) { n.bdSt = n.bdSt || {}; if (!(k in n.bdSt)) n.bdSt[k] = [n.style.getPropertyValue(k), n.style.getPropertyPriority(k)]; n.style.setProperty(k, v, "important"); }
function unsty(n) { var o = n.bdSt; if (!o) return; n.bdSt = null; Object.keys(o).forEach(function (k) { if (o[k][0]) n.style.setProperty(k, o[k][0], o[k][1]); else n.style.removeProperty(k); }); if (!n.getAttribute("style")) n.removeAttribute("style"); }
/* EVERYTHING IN THE LIST TRAVELS FROM WHERE IT WAS SEEN (x.a) TO WHERE IT NOW LIES: read all, write all, one transition */
function flipPlay(list, ms, done) {
if (FLIPT) FLIPT.end();
list = list.filter(function (x) { return x.n && x.n.isConnected; });
if (!list.length) { if (done) done(); return; }
list.forEach(function (x) { sty(x.n, "transition", "none"); sty(x.n, "transform", "none"); });
list.forEach(function (x) { x.z = x.n.getBoundingClientRect(); });
var any = false;
list.forEach(function (x) {
var dx = x.a.left - x.z.left, dy = x.a.top - x.z.top, sx = x.size && x.z.width > 1 ? x.a.width / x.z.width : 1, sy = x.size && x.z.height > 1 ? x.a.height / x.z.height : 1;
x.mv = Math.abs(dx) + Math.abs(dy) > 0.5 || Math.abs(sx - 1) + Math.abs(sy - 1) > 0.004;
if (x.mv) { any = true; sty(x.n, "transform-origin", "0 0"); sty(x.n, "transform", "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)" + (sx !== 1 || sy !== 1 ? " scale(" + sx.toFixed(4) + "," + sy.toFixed(4) + ")" : "")); }
});
if ((!any && !list.some(function (x) { return x.then; })) || still()) { list.forEach(function (x) { unsty(x.n); }); if (done) done(); return; }
void list[0].n.ownerDocument.body.offsetWidth;
list.forEach(function (x) { if (x.mv || x.then) { sty(x.n, "will-change", "transform"); sty(x.n, "transition", "transform " + ms + "ms " + EASE + ", box-shadow " + ms + "ms " + EASE + ", opacity " + ms + "ms " + EASE); sty(x.n, "transform", "none"); if (x.then) x.then(); } });
var T0 = { t: 0, end: function () { clearTimeout(T0.t); if (FLIPT === T0) FLIPT = null; list.forEach(function (x) { unsty(x.n); }); if (done) done(); } };
T0.t = setTimeout(T0.end, ms + 40);
FLIPT = T0;
}
function flowEls(fd, each) {
var win = fd.defaultView, vw = win.innerWidth, vh = win.innerHeight;
Array.prototype.forEach.call(fd.querySelectorAll(".bd-flow"), function (fl) {
var fb = fl.getBoundingClientRect();
if (fb.width < 2 || fb.right < 0 || fb.left > vw || fb.bottom < 0 || fb.top > vh) return;
each(fl, fb);
});
}
function elIdOf(k) { var m = /(?:^|\s)bd-e-(\w+)/.exec(typeof k.className === "string" ? k.className : ""); return m ? m[1] : ""; }
function liftStart(d) {
if (FLIPT) FLIPT.end();
var fr = $("bd-of-prev"), fd = d.node.ownerDocument, win = fd.defaultView, b = fr.getBoundingClientRect();
var L = { fd: fd, b: b, s: b.width / (fr.offsetWidth || 1), flows: [], me: d.node.getBoundingClientRect(), src: null, shared: false, row: 0, slot: 0, space: 0, clip: null };
var pos0 = win.getComputedStyle(d.node).position, cl = d.node.closest(".bd-ly-pane, .bd-ly-art, .bd-ly-content");
L.clip = cl ? cl.getBoundingClientRect() : null;
/* THE PAGE SCROLLS UNDER A BLOCK HELD NEAR ITS TOP OR BOTTOM EDGE; what was measured is read through the scroll since */
for (var sn = d.node.parentNode; sn && sn.nodeType === 1; sn = sn.parentNode) { if (sn.scrollHeight > sn.clientHeight + 1 && /auto|scroll/.test(win.getComputedStyle(sn).overflowY)) { L.sc = sn; L.sc0 = sn.scrollTop; break; } }
flowEls(fd, function (fl, fb) {
var cs = win.getComputedStyle(fl), F = { n: fl, fb: fb, sc: !!(L.sc && L.sc.contains(fl)), gap: parseFloat(cs.getPropertyValue("--bd-gap")) || 0, cols: parseInt(cs.getPropertyValue("--bd-cols"), 10) || 0, kids: [], rows: [], space: -1 };
Array.prototype.forEach.call(fl.children, function (k) {
var id = elIdOf(k);
if (!id) return;
if (k === d.node) { L.src = F; return; }
if (win.getComputedStyle(k).position === "fixed") return;
var r = k.getBoundingClientRect();
F.kids.push({ n: k, id: id, r: r, t: r.top, b: r.bottom, ty: 0, after: L.src === F, row: 0 });
});
L.flows.push(F);
});
var me = L.me, S = L.src, flowing = pos0 !== "fixed" && !!S;
if (flowing) {
/* DOES IT SHARE ITS ROW? then the row stays when it leaves */
L.shared = S.kids.some(function (k) { return Math.min(k.b, me.bottom) - Math.max(k.t, me.top) > Math.min(k.b - k.t, me.height) / 2; });
var nx = S.kids.filter(function (k) { return k.after && k.t >= me.bottom - 1; })[0], pv = S.kids.filter(function (k) { return !k.after && k.b <= me.top + 1; }).pop();
L.space = Math.max(0, nx ? nx.t - me.bottom : pv ? me.top - pv.b : 0);
}
L.slot = me.height + L.space;
L.srcShift = flowing && !L.shared ? L.slot : 0;
/* THE FLOWS AS THEY LIE ONCE THE BLOCK HAS LEFT: its row closed; rows are what the finger is read against, so a slot that opens never moves the answer */
L.flows.forEach(function (F) {
F.kids.forEach(function (k) { if (F === S && k.after) { k.t -= L.srcShift; k.b -= L.srcShift; } });
F.kids.forEach(function (k) {
var R = F.rows[F.rows.length - 1];
if (R && Math.min(k.b, R.b) - Math.max(k.t, R.t) > Math.min(k.b - k.t, R.b - R.t) / 2) { R.kids.push(k); R.t = Math.min(R.t, k.t); R.b = Math.max(R.b, k.b); }
else { R = { t: k.t, b: k.b, kids: [k], i: F.rows.length }; F.rows.push(R); }
k.row = R.i;
});
if (F.rows.length > 1) F.space = Math.max(0, F.rows[1].t - F.rows[0].b);
});
if (S) L.row = S.rows.filter(function (R) { return !R.kids[0].after; }).length;
d.lift = L;
d.ltg = null;
var hd = $("bd-of-whand");
if (hd) hd.classList.add("is-lift");
if (pos0 === "static") sty(d.node, "position", "relative");
sty(d.node, "z-index", "60");
sty(d.node, "transition", "none");
sty(d.node, "pointer-events", "none");
sty(d.node, "will-change", "transform");
sty(d.node, "box-shadow", "0 14px 36px rgba(0, 0, 0, 0.22)");
sty(d.node, "opacity", "0.94");
if (!still()) L.flows.forEach(function (F) { F.kids.forEach(function (k) { sty(k.n, "transition", "transform 200ms " + EASE); }); });
}
function liftMove(ev, d) {
var L = d.lift, x = (ev.clientX - L.b.left) / L.s, yv = (ev.clientY - L.b.top) / L.s, dxf = (ev.clientX - d.x) / L.s, dyf = (ev.clientY - d.y) / L.s, me = L.me, ds = L.sc ? L.sc.scrollTop - L.sc0 : 0;
sty(d.node, "transform", "translate(" + dxf.toFixed(1) + "px," + (dyf + ds).toFixed(1) + "px)");
L.dx = dxf; L.dy = dyf; L.ds = ds; L.ev = { clientX: ev.clientX, clientY: ev.clientY };
/* A FINGER JUST PAST THE TOP OR BOTTOM OF THE WINDOW STILL MEANS THE ROW AT THAT EDGE */
var vh = L.fd.defaultView.innerHeight, yh = Math.max(1, Math.min(vh - 2, yv));
var hit = L.fd.elementFromPoint(x, yh), y = yh, fl = hit && hit.closest ? hit.closest(".bd-flow") : null, F = null, tg = null, slot = -1, box = null, i;
for (i = 0; i < L.flows.length; i++) if (L.flows[i].n === fl) F = L.flows[i];
/* OVER THE EMPTY PAPER UNDER OR BESIDE A FLOW: the flow of that paper the finger stands in line with, else the nearest one */
if (!F && hit && hit.contains) { var fbest = 1e9; L.flows.forEach(function (F3) { if (!hit.contains(F3.n)) return; var q = F3.fb, o3 = F3.sc ? ds : 0, ddx = x < q.left ? q.left - x : x > q.right ? x - q.right : 0, ddy = yh < q.top - o3 ? q.top - o3 - yh : yh > q.bottom - o3 ? yh - (q.bottom - o3) : 0, dd = ddx * 4 + ddy; if (dd < fbest) { fbest = dd; F = F3; } }); }
var fs = F && F.sc ? ds : 0;
y = yh + fs;
if (F) {
var cf = { fb: F.fb, gap: F.gap, cols: F.cols, vx: me.left + dxf - F.fb.left, me: me }, self = false;
if (F === L.src && L.shared && y >= me.top && y <= me.bottom) self = true;
else if (!F.rows.length) self = F === L.src;
else {
var R = null, bd = 1e9;
F.rows.forEach(function (r2) { var dd = y < r2.t ? r2.t - y : y > r2.b ? y - r2.b : 0; if (dd < bd) { bd = dd; R = r2; } });
var hh = R.b - R.t, near = R.kids[0], nd = 1e9;
R.kids.forEach(function (k) { var dd = x < k.r.left ? k.r.left - x : x > k.r.right ? x - k.r.right : 0; if (dd < nd) { nd = dd; near = k; } });
var rect = function (k) { return { left: k.r.left, right: k.r.right, top: k.t, bottom: k.b, width: k.r.width, height: k.b - k.t }; }, ra;
if (bd === 0 && y > R.t + hh * 0.25 && y < R.b - hh * 0.25) {
ra = elAny(near.id);
if (ra) { var t1 = gridDrop({ p: ra.p.id, ref: near.id, after: false, rect: rect(near) }, near.n, x, y, d.id, L.fd, dxf, cf); if (t1.row) { tg = t1; box = { t: near.t, h: near.b - near.t }; } }
}
if (!tg) {
var after = y > (R.t + R.b) / 2, j = R.i + (after ? 1 : 0);
if (F === L.src && !L.shared && j === L.row) self = true;
else {
var ref = after ? R.kids[R.kids.length - 1] : R.kids[0];
ra = elAny(ref.id);
if (ra) { tg = gridDrop({ p: ra.p.id, ref: ref.id, after: after, rect: rect(ref), noRow: true }, ref.n, x, y, d.id, L.fd, dxf, cf); slot = j; box = { t: j < F.rows.length ? F.rows[j].t : F.rows[F.rows.length - 1].b + (F === L.src ? L.space : F.space < 0 ? L.space : F.space), h: me.height }; }
}
}
}
if (self) { tg = gridSelf(d.node, x, d.id, L.fd, dxf, cf); slot = L.shared || !L.srcShift ? -1 : L.row; box = { t: me.top, h: me.height }; }
} else { tg = frameTarget(ev, d.id, d); if (tg && tg.self) tg = null; }
d.ltg = tg;
/* THE ROWS PART: what lay after the block closes up, what lies at or after the landing row steps down by the block's height */
L.flows.forEach(function (F2) {
var sh = F2 === L.src ? L.slot : me.height + (F2.space < 0 ? L.space : F2.space);
F2.kids.forEach(function (k) {
var ty = (F2 === L.src && k.after ? -L.srcShift : 0) + (F2 === F && slot >= 0 && k.row >= slot ? sh : 0);
if (ty !== k.ty) { k.ty = ty; sty(k.n, "transform", ty ? "translateY(" + ty.toFixed(1) + "px)" : "none"); }
});
});
/* WHERE IT LANDS: the columns it will take, as a faint box in the open row */
var dl = $("bd-of-dropl"), sc = L.s;
if (!dl) { dl = document.createElement("div"); dl.id = "bd-of-dropl"; dl.className = "bd-of-dropl is-slot"; $("bd-of-win").appendChild(dl); }
if (tg && tg.flow && tg.x != null && box) { var gl = tg.flow.left + tg.x * tg.step, gw = tg.w * tg.step - tg.gap; dl.style.cssText = "left:" + (gl * sc).toFixed(1) + "px;top:" + ((box.t - fs) * sc).toFixed(1) + "px;width:" + (gw * sc).toFixed(1) + "px;height:" + (box.h * sc).toFixed(1) + "px"; }
else if (tg && tg.rect) { var rr = tg.rect; dl.style.cssText = "left:" + (rr.left * sc).toFixed(1) + "px;top:" + (rr.top * sc).toFixed(1) + "px;width:" + (rr.width * sc).toFixed(1) + "px;height:" + (rr.height * sc).toFixed(1) + "px"; }
else dl.style.cssText = "display:none";
/* ITS OWN PAPER CUTS THE BLOCK OFF AT ITS EDGE: outside it the name goes with the finger */
var edge = 70, av = 0;
if (L.sc && L.clip && x >= L.clip.left && x <= L.clip.right) { var ct = Math.max(0, L.clip.top), cb = Math.min(L.fd.defaultView.innerHeight, L.clip.bottom); if (yv < ct + edge) av = -Math.ceil((ct + edge - yv) / edge * 16); else if (yv > cb - edge) av = Math.ceil((yv - (cb - edge)) / edge * 16); av = Math.max(-24, Math.min(24, av)); }
L.av = av;
if (av && !L.raf) { var roll = function () { L.raf = 0; if (DRAG !== d || !L.av) return; var was = L.sc.scrollTop; L.sc.scrollTop = was + L.av; if (L.sc.scrollTop !== was) { liftMove(L.ev, d); if (L.av && !L.raf) L.raf = requestAnimationFrame(roll); } }; L.raf = requestAnimationFrame(roll); }
if (d.ghost) { var out = L.clip && (x < L.clip.left || x > L.clip.right || yv < L.clip.top || yv > L.clip.bottom); d.ghost.style.display = out ? "" : "none"; if (out) { d.ghost.style.left = ev.clientX + "px"; d.ghost.style.top = ev.clientY + "px"; } }
}
/* WHERE EVERYTHING IS SEEN AT THE RELEASE (no measuring: the first places and what was written since) */
function liftFirst(d) {
var L = d.lift, me = L.me, ds = L.ds || 0, out = [{ n: d.node, a: { left: me.left + (L.dx || 0), top: me.top + (L.dy || 0), width: me.width, height: me.height }, then: function () { sty(d.node, "box-shadow", "0 0 0 rgba(0, 0, 0, 0)"); sty(d.node, "opacity", "1"); } }];
L.flows.forEach(function (F) { F.kids.forEach(function (k) { out.push({ n: k.n, a: { left: k.r.left, top: k.r.top + k.ty - (F.sc ? ds : 0), width: k.r.width, height: k.r.height } }); }); });
return out;
}
function liftSettle(d, first) {
var fr = $("bd-of-prev"), fd = null, hd = $("bd-of-whand");
try { fd = fr.contentDocument; } catch (err) {}
var done = function () { if (hd) hd.classList.remove("is-lift"); if (!DRAG) winHandles(); try { fr.contentWindow.dispatchEvent(new fr.contentWindow.Event("resize")); } catch (err) {} };
if (fd !== d.lift.fd || !d.node.isConnected) { first.forEach(function (x) { unsty(x.n); }); done(); return; }
flipPlay(first, 300, done);
if (FLIPT) FLIPT.lift = true;
}
function liftCancel(d) { if (!d || !d.lift) return; liftFirst(d).forEach(function (x) { unsty(x.n); }); var hd = $("bd-of-whand"); if (hd) hd.classList.remove("is-lift"); var dl = $("bd-of-dropl"); if (dl) dl.remove(); }
/* A BLOCK'S DRAG IS WORKED OUT ONCE A FRAME (v211, Walid: "how damn laggy and unusable the dragging and resizing is"): an iPad sends many moves a frame and each one measured the page again; now only the last one before the screen is drawn counts, and a size is written only when it lands on another column or row */
var DRAGEV = null, DRAGRAF = 0;
function dragFlush() { DRAGRAF = 0; var e2 = DRAGEV; DRAGEV = null; if (e2 && DRAG && DRAG.type === "blk") dragMove(e2); }
document.addEventListener("pointermove", function (ev) {
if (!DRAG) return;
if (DRAG.type !== "blk") return dragMove(ev);
ev.preventDefault();
DRAGEV = ev;
if (!DRAGRAF) DRAGRAF = requestAnimationFrame(dragFlush);
});
function dragMove(ev) {
if (!DRAG) return;
if (DRAG.type === "blk") { var fb = $("bd-of-ftb"); if (fb) fb.hidden = true; }
if (DRAG.type === "blk" && DRAG.kind !== "bmove") { blkMove(ev, DRAG); ev.preventDefault(); return; }
if (DRAG.type === "blk") {
if (!DRAG.moved && Math.abs(ev.clientX - DRAG.x) + Math.abs(ev.clientY - DRAG.y) < 8) return;
if (!DRAG.moved) { DRAG.moved = true; DRAG.ghost = document.createElement("div"); DRAG.ghost.className = "bd-of-ghost"; var ga = elAny(DRAG.id); DRAG.ghost.textContent = ga ? WIRE_NAME[ga.e.type] || ga.e.type : "Block"; document.body.appendChild(DRAG.ghost); if (DRAG.win && DRAG.node && DRAG.node.isConnected) { DRAG.ghost.style.display = "none"; liftStart(DRAG); } }
if (DRAG.lift) { liftMove(ev, DRAG); ev.preventDefault(); return; }
DRAG.ghost.style.left = ev.clientX + "px";
DRAG.ghost.style.top = ev.clientY + "px";
document.querySelectorAll(".is-drop, .is-drop-a, .is-drop-b2").forEach(function (n) { n.classList.remove("is-drop", "is-drop-a", "is-drop-b2"); });
var dl = $("bd-of-dropl");
if (DRAG.win) {
var ft = frameTarget(ev, DRAG.id, DRAG), fr = $("bd-of-prev"), sc = fr.getBoundingClientRect().width / (fr.offsetWidth || 1);
if (!dl) { dl = document.createElement("div"); dl.id = "bd-of-dropl"; dl.className = "bd-of-dropl"; $("bd-of-win").appendChild(dl); }
if (ft && ft.flow && ft.x != null) { var gr = ft.rect, gl = ft.flow.left + ft.x * ft.step, gw = ft.w * ft.step - ft.gap; dl.style.cssText = ft.row ? "left:" + (gl * sc).toFixed(1) + "px;top:" + (gr.top * sc).toFixed(1) + "px;width:" + (gw * sc).toFixed(1) + "px;height:" + (gr.height * sc).toFixed(1) + "px;opacity:.35" : "left:" + (gl * sc).toFixed(1) + "px;top:" + ((ft.after ? gr.bottom : gr.top) * sc - 1.5).toFixed(1) + "px;width:" + (gw * sc).toFixed(1) + "px;height:3px"; }
else if (ft) { var rr = ft.rect, yy = ft.ref ? (ft.after ? rr.bottom : rr.top) : rr.top; dl.style.cssText = ft.ref ? "left:" + (rr.left * sc).toFixed(1) + "px;top:" + (yy * sc - 1.5).toFixed(1) + "px;width:" + (rr.width * sc).toFixed(1) + "px;height:3px" : "left:" + (rr.left * sc).toFixed(1) + "px;top:" + (rr.top * sc).toFixed(1) + "px;width:" + (rr.width * sc).toFixed(1) + "px;height:" + (rr.height * sc).toFixed(1) + "px;opacity:.35"; }
else dl.style.cssText = "display:none";
/* OVER ITS OWN ROW THE BLOCK ITSELF STEPS WITH THE FINGER */
if (DRAG.node) { if (ft && ft.self) { if (DRAG.lx !== ft.x + ":" + ft.w) { DRAG.lx = ft.x + ":" + ft.w; DRAG.live = true; DRAG.node.style.setProperty("--x", ft.x); DRAG.node.style.setProperty("--w", ft.w); winHandles(); } } else if (DRAG.live) { DRAG.live = false; DRAG.lx = null; DRAG.node.style.removeProperty("--x"); DRAG.node.style.removeProperty("--w"); winHandles(); } }
} else { var wt0 = wireTarget(ev, DRAG.id); if (wt0) wt0.n.classList.add(wt0.ref ? (wt0.after ? "is-drop-a" : "is-drop-b2") : "is-drop"); }
ev.preventDefault();
return;
}
if (DRAG.type === "h" && DRAG.kind === "lmove") {
var mv = V(), st0 = DRAG.start, bw0 = mv.w - st0.l - st0.r, bh0 = mv.h - st0.t - st0.b;
var nl = Math.max(0, Math.min(mv.w - bw0, snapTo(st0.l + (ev.clientX - DRAG.x) / DRAG.t.s, mv.w, GW()))), nt = Math.max(0, Math.min(mv.h - bh0, snapTo(st0.t + (ev.clientY - DRAG.y) / DRAG.t.s, mv.h, G6)));
if (DRAG.first) { E.snap(); DRAG.first = false; }
var lq = page(U.p), LM = phone() ? "M" : "", mm = { l: nl, t: nt, r: mv.w - bw0 - nl, b: mv.h - bh0 - nt };
lq.box = lq.box || {};
["l", "r", "t", "b"].forEach(function (s2) { lq.box["m" + s2 + LM] = pct(mm[s2], s2); });
DRAG.m = mm;
say(nameOf(lq) + " · " + Math.round(nl / mv.w * 100) + "% from the left, " + Math.round(nt / mv.h * 100) + "% from the top");
if (mode() === "window") { winHandles(); liveWin(); } else drawMap();
ev.preventDefault();
return;
}
if (DRAG.type === "h" && (DRAG.kind === "kmove" || DRAG.kind === "pmove" || DRAG.kind === "kedge")) {
var kv = V(), kx = (ev.clientX - DRAG.x) / DRAG.t.s, ky = (ev.clientY - DRAG.y) / DRAG.t.s, ks = DRAG.start, kk = DRAG.k;
if (Math.abs(ev.clientX - DRAG.x) + Math.abs(ev.clientY - DRAG.y) < 4 && DRAG.first) return;
if (DRAG.first) { E.snap(); DRAG.first = false; }
if (DRAG.kind === "kedge") {
/* THE SHADOW IS PULLED TOWARDS AN EDGE: the longer way of (where it hides + the pull) says which */
var vx = DRAG.hx + kx, vy = DRAG.hy + ky, ne = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? "right" : "left") : (vy > 0 ? "bottom" : "top");
if (phone()) kk.edgeM = ne; else kk.edge = ne;
say(nameOf(page(kk.pages[0])) + " hides " + { left: "to the left", right: "to the right", top: "above", bottom: "below" }[ne]);
} else {
var mvx = function (a, b, d, dim, q) { var sum = a + b, n = Math.max(0, Math.min(sum, snapTo(a + d, dim, q || G6))); return sum < 0.5 ? [a, b] : [n, sum - n]; };
if (DRAG.kind === "pmove") {
var pq = page(U.p), PM = phone() ? "M" : "", px2 = mvx(ks.l, ks.r, kx, kv.w, GW()), py2 = mvx(ks.t, ks.b, ky, kv.h);
pq.box = pq.box || {};
pq.box["ml" + PM] = pct(px2[0], "l"); pq.box["mr" + PM] = pct(px2[1], "r"); pq.box["mt" + PM] = pct(py2[0], "t"); pq.box["mb" + PM] = pct(py2[1], "b");
say(nameOf(pq) + " · " + Math.round(px2[0] / kv.w * 100) + "% from the left, " + Math.round(py2[0] / kv.h * 100) + "% from the top of its sheet");
} else {
/* A SHEET OF TWO PAGES MOVES ACROSS ITS PAGES' LINE ONLY (along it, it slides between its pages); one page, or a card, moves both ways */
var g2 = DRAG.g, mm2 = { l: ks.l, r: ks.r, t: ks.t, b: ks.b };
if (g2.N < 2 || g2.ax === "y") { var a2 = mvx(ks.l, ks.r, kx, kv.w, GW()); mm2.l = a2[0]; mm2.r = a2[1]; }
if (g2.N < 2 || g2.ax === "x") { var b2 = mvx(ks.t, ks.b, ky, kv.h); mm2.t = b2[0]; mm2.b = b2[1]; }
sheetEdges(kk, mm2);
/* ALONG ITS PAGES A TWO-PAGE SHEET SLIDES BETWEEN ITS PAGES: pulled a quarter of the window towards the page that hangs off, that page comes onto the screen at the release */
DRAG.slide = null;
if (g2.N > 1 && !E.sheetPin(kk)) { var hs2 = hangOf(kk), da = g2.ax === "x" ? kx / kv.w : ky / kv.h, tow = hs2 === "right" || hs2 === "bottom" ? -da : da; if (tow > 0.25) { DRAG.slide = g2.star === 0 ? 1 : 0; say(nameOf(g2.pages[DRAG.slide]) + " comes onto the screen at the release"); drawMap(); slidePv(kk, g2, kx, ky); return; } slidePv2 = [kk, g2, kx, ky]; }
say((isCardK(kk) ? nameOf(page(kk.pages[0])) : kk.name || "Sheet") + " · " + Math.round(mm2.l / kv.w * 100) + "% from the left, " + Math.round(mm2.t / kv.h * 100) + "% from the top");
}
}
drawMap();
if (slidePv2) { slidePv.apply(null, slidePv2); slidePv2 = null; }
ev.preventDefault();
return;
}
if (DRAG.type === "h" && DRAG.side.length === 2 && !DRAG.inC) { var cs = DRAG.side; DRAG.cm = DRAG.cm || {}; DRAG.inC = true; try { DRAG.side = cs.charAt(1); dragMove(ev); if (DRAG) { DRAG.side = cs.charAt(0); dragMove(ev); } } finally { if (DRAG) { DRAG.side = cs; DRAG.inC = false; } } return; }
if (DRAG.type === "h") {
var v = V(), side = DRAG.side, horiz = side === "l" || side === "r", dim = horiz ? v.w : v.h, names = { l: "left", r: "right", t: "top", b: "bottom" };
var dpx = (horiz ? ev.clientX - DRAG.x : ev.clientY - DRAG.y) / DRAG.t.s, sign = side === "l" || side === "t" ? 1 : -1;
/* A LOOSE PAGE SNAPS TO QUARTERS OF THE WINDOW (Walid, 2 Dec, Page grid RULE_01): never free sizes */
/* IN WINDOW THE EDGE FOLLOWS THE FINGER (Walid, 8 Dec: "the windows can resize smoothly and proper"): quarter-percent steps while it is dragged, the real page redrawn every frame (liveWin); it lands on the 5% grid when it is let go (DRAG.land) */
var fine = mode() === "window" && !DRAG.land;
DRAG.last = { clientX: ev.clientX, clientY: ev.clientY, preventDefault: function () {} };
var GS = horiz ? GW() : G6;
var val = Math.max(0, snapTo(DRAG.start[side] + sign * dpx, dim, fine ? 0.0025 : GS)), opp = { l: "r", r: "l", t: "b", b: "t" }[side];
var g = DRAG.g, along = (horiz && g.ax === "x") || (!horiz && g.ax === "y"), two = g.N > 1, m = {};
["l", "r", "t", "b"].forEach(function (s) { m[s] = DRAG.kind === "loose" ? snapTo(DRAG.start[s], s === "l" || s === "r" ? v.w : v.h, s === "l" || s === "r" ? GW() : G6) : DRAG.cm && DRAG.cm[s] != null ? DRAG.cm[s] : DRAG.start[s]; });
/* STRICT SIZES (Walid, 4 Dec: "a page can go past its content and a sheet can go past a page", never the other way): no drag may leave a page shorter than what it holds. A page longer than one window scrolls, so one window is all it must keep. A page that is already too short may only grow */
if (DRAG.k && !DRAG.h0) DRAG.h0 = pageHeights(DRAG.k);
if (DRAG.first) { E.snap(); DRAG.first = false; }
var one = false, held = false;
if (DRAG.kind === "sheet") {
m[side] = Math.min(val, Math.max(0, along && two ? dim * (1 - GS) : dim * (1 - GS) - m[opp]));
if (along && two) { var want = g.N * dim - dim - m[opp]; if (want >= 0 && Math.abs(m[side] - want) < dim * 0.04) { m[side] = want; one = true; } }
sheetEdges(DRAG.k, m);
if (!pagesFit(DRAG.k, DRAG.h0)) { held = true; one = false; m[side] = holdAt((DRAG.m || DRAG.start)[side], m[side], function (x) { m[side] = x; sheetEdges(DRAG.k, m); }); }
say((DRAG.k.name || "Sheet") + " · " + names[side] + " edge " + Math.round(m[side] / dim * 100) + "%" + (held ? " · held by its pages" : one ? " · 1 window" : ""));
} else {
var sl = DRAG.start.slot, room = (horiz ? sl.r - sl.l : sl.b - sl.t) - dim * GS - m[opp];
m[side] = Math.min(val, Math.max(0, room));
var p = page(U.p), M = phone() ? "M" : "";
p.box = p.box || {};
p.box["m" + side + M] = pct(m[side], side);
if (DRAG.k && !pagesFit(DRAG.k, DRAG.h0)) { held = true; m[side] = holdAt((DRAG.m || DRAG.start)[side], m[side], function (x) { p.box["m" + side + M] = pct(x, side); }); }
/* A LOOSE PAGE: ALL FOUR EDGES SIT ON QUARTERS, SO AN OLD FREE SIZE (20 × 40%) LANDS ON THE GRID AT THE FIRST DRAG */
if (DRAG.kind === "loose") ["l", "r", "t", "b"].forEach(function (s2) { if (s2 !== side) p.box["m" + s2 + M] = pct(m[s2], s2); });
/* A DESKTOP DRAG STAYS ON THE DESKTOP WHEN THE PHONE LAYS THE SHEET THE OTHER WAY (samt Cover: side by side on desktop, stacked on a phone) */
if (!M && DRAG.k && E.sheetAx(DRAG.k, true) !== E.sheetAx(DRAG.k, false) && (p.box["m" + side + "M"] === "" || p.box["m" + side + "M"] == null)) p.box["m" + side + "M"] = "0";
say(nameOf(p) + " · " + names[side] + " margin " + Math.round(m[side] / dim * 100) + "%" + (held ? " · held by its content" : ""));
}
DRAG.m = m;
if (DRAG.cm) DRAG.cm[side] = m[side];
if (mode() === "window") { winHandles(); liveWin(); } else drawMap();
ev.preventDefault();
return;
}
if (!DRAG.moved && Math.abs(ev.clientX - DRAG.x) + Math.abs(ev.clientY - DRAG.y) < 8) return;
if (!DRAG.moved) {
DRAG.moved = true;
DRAG.ghost = document.createElement("div");
DRAG.ghost.className = "bd-of-ghost";
DRAG.ghost.textContent = DRAG.type === "el" ? (function () { var q = page(DRAG.from), e = q && q.els.filter(function (x) { return x.id === DRAG.id; })[0]; return e ? WIRE_NAME[e.type] || e.type : "Block"; })() : DRAG.type === "page" ? nameOf(page(DRAG.id)) : String(DRAG.id).slice(0, 2) === "b:" ? stackName(DRAG.id) : (sheet(DRAG.id) || {}).name || "Sheet";
document.body.appendChild(DRAG.ghost);
}
DRAG.ghost.style.left = ev.clientX + "px";
DRAG.ghost.style.top = ev.clientY + "px";
document.querySelectorAll(".is-drop").forEach(function (n) { n.classList.remove("is-drop"); });
document.querySelectorAll(".is-drop-a, .is-drop-b2, .is-stk-t, .is-stk-b").forEach(function (n) { n.classList.remove("is-drop-a", "is-drop-b2", "is-stk-t", "is-stk-b"); });
if (DRAG.type === "el") { var wt = wireTarget(ev, DRAG.id); if (wt) wt.n.classList.add(wt.ref ? (wt.after ? "is-drop-a" : "is-drop-b2") : "is-drop"); return; }
var t = target(ev);
if (DRAG.type === "page") {
var tk = t.row && sheet(t.row.getAttribute("data-sheet"));
var sa = stackAt(ev);
if (tk && t.pg && t.pg.getAttribute("data-pg") !== DRAG.id && tk !== sheetOf(DRAG.id) && tk.pages.length >= 2) t.pg.classList.add("is-drop");
else if (tk && t.pg && t.pg.getAttribute("data-pg") !== DRAG.id) t.pg.classList.add(/[lt]/.test(rowSide(ev, tk, t.pg)) ? "is-stk-t" : "is-stk-b");
else if (tk && t.pg) {}
else if (sa && sa.end) sa.n.classList.add("is-drop");
else if (sa && sa.key !== stackKeyOf(DRAG.id)) sa.n.classList.add(sa.mid && isCardK(sheetOf(DRAG.id)) ? "is-drop" : sa.after ? "is-stk-b" : "is-stk-t");
} else { var sb = stackAt(ev); if (sb && sb.end) sb.n.classList.add("is-drop"); else if (sb && sb.key !== skey(DRAG.id)) sb.n.classList.add(sb.after ? "is-stk-b" : "is-stk-t"); }
}
/* A SHEET DRAGGED SIDEWAYS BY MORE THAN HALF A TILE GOES TO THAT SIDE COLUMN */
function bleedTo(ev, d) {
var dx = ev.clientX - d.x, dy = ev.clientY - d.y;
var k = d.type === "sheet" && sheet(d.id);
return k && (k.pages || []).length === 2 && E.sheetAx(k, phone()) === "x" && Math.abs(dx) > tile().w / 2 && Math.abs(dx) > Math.abs(dy) * 1.5 ? (dx < 0 ? "left" : "right") : "";
}
/* BLEED (Walid, 2 Dec): a sideways sheet with two pages is dragged as a WHOLE. Dragged right, the sheet moves one window to the right: the page on the left comes onto the screen and the other one now lies off to the right. Dragged left, the opposite. The page order never changes; only which page rests on the screen (main on desktop, mainM on phone). A sheet held by a pinned page does not move. */
function bleed(k, side) {
if (!k) return;
var ph = phone();
if ((k.pages || []).length !== 2 || E.sheetAx(k, ph) !== "x") return;
if (E.sheetPin(k, ph)) { say((k.name || "Sheet") + " is held by its pinned page"); return; }
var order = ph && E.sheetRev(k) ? k.pages.slice().reverse() : k.pages.slice(), cur = E.sheetMain(k, ph) || order[0], i = Math.max(0, order.indexOf(cur));
var to = side === "right" ? 0 : 1;
if (i === to) { say((k.name || "Sheet") + " can’t move further " + side); return; }
change(function () { if (ph) k.mainM = order[to]; else k.main = order[to]; }, true);
say(nameOf(page(order[to])) + " is on the screen, " + nameOf(page(order[1 - to])) + " lies to the " + (side === "right" ? "right" : "left"));
}
/* THE SHEET FOLLOWS THE FINGER ALONG ITS PAGES WHILE THE MOVE BUTTON IS HELD (a drawing only: nothing is written until the release) */
var slidePv2 = null;
function slidePv(k, g, kx, ky) { var n = document.querySelector('#bd-of-map .bd-of-ms[data-kid="' + k.id + '"]'); if (!n || !DRAG || !DRAG.t) return; n.style.transform = g.ax === "x" ? "translateX(" + (kx * DRAG.t.s) + "px)" : "translateY(" + (ky * DRAG.t.s) + "px)"; }
/* v299: in the eye a count moves the site to its page as its row does (the paper slides); it used to load the page again, so the preview stood empty for a second */ function eyeTo(v) { if (U.eye && mode() === "window" && page(v) && v !== U.p) eyeGo(v); }
function eyeGo(id) {
var q = page(id), fr = $("bd-of-prev"), w = null;
if (!q) return false;
if (q.id === U.p) return true;
try { w = fr && fr.contentWindow; } catch (err) {}
if (!E.unlisted(q) && w && w.bdLayerOpen && w.bdLayerOpen("https://office.invalid/" + (q.slug || ""))) fr.bdFor = q.id + "|" + U.device + "|" + rev();
pick(q.id); draw();
return true;
}
function endDrag(ev) {
if (!DRAG) return;
if (DRAGEV) { if (DRAGRAF) cancelAnimationFrame(DRAGRAF); dragFlush(); }
var d = DRAG;
DRAG = null;
if (d.type === "h" && d.slide != null) { var sk9 = d.k, sv9 = d.slide; setTimeout(function () { change(function () { E.layWrite(kIndex(sk9), phone(), { star: sv9 }); var hs = hangOf(sk9); if (phone()) sk9.edgeM = hs; else sk9.edge = hs; }); say(nameOf(page(sk9.pages[E.layStar(sk9, phone())])) + " is on the screen"); }, 0); }
if (d.type === "blk") {
if (d.ghost) d.ghost.remove();
var dl = $("bd-of-dropl"); if (dl) dl.remove();
document.querySelectorAll(".is-drop, .is-drop-a, .is-drop-b2").forEach(function (n) { n.classList.remove("is-drop", "is-drop-a", "is-drop-b2"); });
EAT = true;
setTimeout(function () { EAT = false; }, 0);
if (d.kind === "bmove") {
if (!d.moved) return;
if (d.node && d.live) { d.node.style.removeProperty("--x"); d.node.style.removeProperty("--w"); d.live = false; }
var tg = d.lift ? d.ltg : d.win ? frameTarget(ev, d.id, d) : wireTarget(ev, d.id), first = d.lift ? liftFirst(d) : null;
if (tg && tg.self) { var sa = elAny(d.id); if (sa) { E.snap(); sa.e.own = sa.e.own || {}; var ssp = toSite(tg.x, tg.setW || tg.w, tg.n || gridCols(sa.e)); sa.e.own[phone() ? "xm" : "x"] = ssp.x; if (tg.setW || (tg.n && tg.n !== (phone() ? site().colsM : site().cols))) sa.e.own[phone() ? "wm" : "w"] = ssp.w; E.changed(); say((WIRE_NAME[sa.e.type] || "Block") + " · " + tg.w + " of " + tg.n + " columns" + (tg.x ? ", " + tg.x + " in" : "")); } }
else if (tg && moveBlock(d.id, d.pid, tg)) { if (tg.p !== U.p) pick(tg.p); U.el = d.id; var ma = elAny(d.id); say((ma ? WIRE_NAME[ma.e.type] || "Block" : "Block") + " moved" + (tg.p !== d.pid ? " to " + nameOf(page(tg.p)) : "")); }
} else if (!d.first) E.changed();
U.say = U.say || "";
if (mode() === "window") restage(); else draw();
if (first) liftSettle(d, first);
return;
}
if (d.type === "h") {
var fin = function () { if (!d.first) E.changed(); U.say = ""; if (mode() === "window") restage(); draw(); };
if (!d.first && d.last && mode() === "window") {
/* THE EDGE TRAVELS TO ITS GRID LINE (v227): it was let go between two lines and jumped to the nearer one. Now the same drag is played on from where the finger left it to the place that line asks for, over 200 ms, so the paper and everything on it are drawn on the way */
var l0 = { clientX: d.last.clientX, clientY: d.last.clientY }, l1 = { clientX: l0.clientX, clientY: l0.clientY };
DRAG = d; d.land = true; try { dragMove(d.last); } catch (err) {} DRAG = null;
if (d.m && d.start && d.t && typeof d.side === "string" && !still()) d.side.split("").forEach(function (sd) { if (d.m[sd] == null || d.start[sd] == null) return; var sg = sd === "l" || sd === "t" ? 1 : -1, at = (sd === "l" || sd === "r" ? d.x : d.y) + sg * (d.m[sd] - d.start[sd]) * d.t.s; if (sd === "l" || sd === "r") l1.clientX = at; else l1.clientY = at; });
if (Math.abs(l1.clientX - l0.clientX) + Math.abs(l1.clientY - l0.clientY) > 2) {
var t0 = 0, noop = function () {}, play = function (f, land) { DRAG = d; d.land = !!land; try { dragMove({ clientX: l0.clientX + (l1.clientX - l0.clientX) * f, clientY: l0.clientY + (l1.clientY - l0.clientY) * f, preventDefault: noop }); } catch (err) {} DRAG = null; };
var L9 = { raf: 0, end: function () { if (LANDING !== L9) return; LANDING = null; cancelAnimationFrame(L9.raf); play(1, true); fin(); } };
var tick = function (now) { if (LANDING !== L9) return; if (!t0) t0 = now; var f = Math.min(1, (now - t0) / 200); if (f >= 1) return L9.end(); play(ease(f)); L9.raf = requestAnimationFrame(tick); };
LANDING = L9;
play(0);
L9.raf = requestAnimationFrame(tick);
return;
}
}
fin();
return;
}
if (d.ghost) d.ghost.remove();
EAT = true;
setTimeout(function () { EAT = false; }, 0);
if (d.type === "el") {
document.querySelectorAll(".is-drop, .is-drop-a, .is-drop-b2").forEach(function (n) { n.classList.remove("is-drop", "is-drop-a", "is-drop-b2"); });
if (!d.moved) { DO.wel(d.from + "|" + d.id); return; }
var wt2 = wireTarget(ev, d.id);
if (wt2 && moveBlock(d.id, d.from, wt2)) { pick(wt2.p); U.el = d.id; say((WIRE_NAME[(page(wt2.p).els.filter(function (x) { return x.id === d.id; })[0] || {}).type] || "Block") + " moved to " + nameOf(page(wt2.p))); }
draw();
return;
}
if (!d.moved) {
if (d.id.slice(0, 2) !== "b:") choose();
/* IN THE EYE THE TREE NAVIGATES THE SITE (Walid, 10 Dec): a page, card or sheet row moves the site there as a link would */
if (U.eye && mode() === "window" && d.id.slice(0, 2) !== "b:") { var gk = d.type === "page" ? null : sheet(d.id), gid = d.type === "page" ? d.id : gk && (gk.pages.indexOf(gk.main) > -1 && gk.main !== E.sheetPin(gk, phone()) ? gk.main : gk.pages.filter(function (x) { return x !== E.sheetPin(gk, phone()); })[0] || gk.pages[0]); if (gid && eyeGo(gid)) { if (gk) { U.k = gk.id; U.sk = true; U.el = ""; U.set = ""; draw(); } return; } }
if (d.type === "page") { var wo = U.open; pick(d.id); U.open = wo; openSet(d.id); }
else { U.confirm = ""; if (d.id.slice(0, 2) === "b:") return DO.posts(d.id.slice(2)); var k0 = sheet(d.id); if (isCardK(k0) && k0.set) { var ws = U.open; DO.set(k0.set); U.open = ws; openSet(k0.pages[0]); return draw(); } OPENNEXT = "1"; return DO.sheet(d.id); }
U.confirm = "";
say("");
draw();
return;
}
var t = target(ev);
if (d.type === "page") {
var tk = t.row && sheet(t.row.getAttribute("data-sheet"));
if (tk && t.pg && t.pg.getAttribute("data-pg") !== d.id && tk !== sheetOf(d.id) && tk.pages.length >= 2) change(function () { swapInto(d.id, tk, t.pg.getAttribute("data-pg")); }, true);
else if (tk && t.pg && t.pg.getAttribute("data-pg") !== d.id) { E.snap(); if (placeSide(d.id, tk, rowSide(ev, tk, t.pg))) E.changed(); else E.doUndo(); }
else if (tk && t.pg) {}
/* ANYWHERE ELSE IN THE ORDER: above or below a sheet or a card, or at the bottom (a page from a sheet comes off it first) */
else { var sa = stackAt(ev), ck = sheetOf(d.id), tk2 = sa && sa.key ? sheet(sa.key.slice(2)) : null;
if (sa && sa.mid && isCardK(ck) && isCardK(tk2) && ck !== tk2 && !(ck.set && ck.set === tk2.set)) { change(function () { setJoin(ck, tk2); }); say(nameOf(page(d.id)) + " joined the set"); DO.set(ck.set); return; }
if (sa && (sa.end || sa.key !== stackKeyOf(d.id))) stackMove(stackKeyOf(d.id), sa); }
pick(d.id);
} else {
var sb = stackAt(ev); if (sb && (sb.end || sb.key !== skey(d.id))) stackMove(skey(d.id), sb);
}
draw();
}
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", function () { liftCancel(DRAG); if (DRAG && DRAG.ghost) DRAG.ghost.remove(); if (DRAG && DRAG.type === "h" && !DRAG.first) E.changed(); DRAG = null; U.say = ""; if (E) draw(); });
window.addEventListener("resize", function () { if (E) drawMap(); vbarDraw(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (E && U.ready) footFit(); });
/* THE FEEL (v283, Walid on the DialKit board: "Ok why not let's add these and some more if you find any more"): the panel and the tree are drawn again on every change, so a change used to jump. Each redraw is now compared with what was on screen just before it, and what changed MOVES there, on the one curve: the chosen mark of an option track and the chosen tree row slide to their new place, a toggle fades between off and on, a readout number rolls to its new value, the panel fades in when the selection changes, and buttons answer hover and press with a quiet wash (CSS, section THE FEEL). Reduce Motion keeps the fades and the colour changes and lands what travels at once */
var FEEL = { ease: "cubic-bezier(0.4, 0, 0.2, 1)", rm: function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; } };
function feelKey(b) { return (b.getAttribute("data-do") || "") + "|" + (b.textContent || "").trim(); }
function feelSnap(root) { var o = { seg: {}, chip: {}, num: {}, row: null, head: "" }; if (!root) return o; var cnt = {};
[].forEach.call(root.querySelectorAll(".bd-of-seg"), function (t) { var f = t.querySelector("button"); if (!f) return; var k = f.getAttribute("data-do") || "", i = cnt[k] = (cnt[k] || 0) + 1, on = t.querySelector("button.is-on"); if (!on) return; var tr = t.getBoundingClientRect(), r = on.getBoundingClientRect(); o.seg[k + "#" + i] = { x: r.left - tr.left, y: r.top - tr.top, w: r.width, h: r.height, v: on.getAttribute("data-v") }; });
[].forEach.call(root.querySelectorAll("button.bd-of-chip"), function (b) { var cs = getComputedStyle(b); o.chip[feelKey(b)] = { on: b.classList.contains("is-on"), bg: cs.backgroundColor, fg: cs.color }; });
[].forEach.call(root.querySelectorAll("input.bd-of-rin"), function (n) { o.num[n.getAttribute("data-set")] = n.value || n.placeholder; });
var pb = $("bd-of-pinbox"); o.head = pb ? pb.textContent : ""; return o; }
function feelGhost(host, a, b, bg, rad) { host.style.isolation = "isolate"; if (getComputedStyle(host).position === "static") host.style.position = "relative"; var g = document.createElement("i"); g.setAttribute("aria-hidden", "true"); g.style.cssText = "position:absolute;left:0;top:0;width:" + b.w + "px;height:" + b.h + "px;border-radius:" + rad + ";background:" + bg + ";z-index:-1;pointer-events:none"; host.appendChild(g); var an = g.animate([{ transform: "translate(" + a.x + "px," + a.y + "px)", width: a.w + "px", height: a.h + "px" }, { transform: "translate(" + b.x + "px," + b.y + "px)", width: b.w + "px", height: b.h + "px" }], { duration: 300, easing: FEEL.ease }); return { g: g, an: an }; }
/* v299 (Walid, 18 Dec: "Hightlight of selcted tab flashes with animating there is a lot of flashing when animation ui elements"): while the sliding mark stands in for a chosen row or option, that element's own colour transition is off; it was fading its ground out under the mark and, once the mark had landed, fading it in again from nothing: the highlight blinked. It gets its ground back in one step, with no transition */
function feelHide(el) { el.style.setProperty("transition", "none", "important"); el.style.setProperty("background", "transparent", "important"); }
function feelShow(el) { el.style.removeProperty("background"); void el.offsetWidth; el.style.removeProperty("transition"); }
function feelPlay(root, o) { if (!root || !root.animate) return; var rm = FEEL.rm(), cnt = {};
[].forEach.call(root.querySelectorAll(".bd-of-seg"), function (t) { var f = t.querySelector("button"); if (!f) return; var k = f.getAttribute("data-do") || "", i = cnt[k] = (cnt[k] || 0) + 1, was = o.seg[k + "#" + i], on = t.querySelector("button.is-on"); if (!was || !on || rm || was.v === on.getAttribute("data-v")) return; var tr = t.getBoundingClientRect(), r = on.getBoundingClientRect(), cs = getComputedStyle(on), bg = cs.backgroundColor; if (!bg || bg === "rgba(0, 0, 0, 0)") return; var now = { x: r.left - tr.left, y: r.top - tr.top, w: r.width, h: r.height }, gh = feelGhost(t, was, now, bg, cs.borderRadius); feelHide(on); on.animate([{ color: getComputedStyle(f).color }, { color: cs.color }], { duration: 300, easing: FEEL.ease }); gh.an.onfinish = gh.an.oncancel = function () { feelShow(on); gh.g.remove(); }; });
[].forEach.call(root.querySelectorAll("button.bd-of-chip"), function (b) { var was = o.chip[feelKey(b)]; if (!was || was.on === b.classList.contains("is-on")) return; var cs = getComputedStyle(b); b.animate([{ backgroundColor: was.bg, color: was.fg }, { backgroundColor: cs.backgroundColor, color: cs.color }], { duration: 200, easing: FEEL.ease }); });
if (!rm) [].forEach.call(root.querySelectorAll("input.bd-of-rin"), function (n) { var k = n.getAttribute("data-set"), a = parseFloat(o.num[k]), tv = n.value, tp = n.placeholder, b = parseFloat(tv || tp); if (isNaN(a) || isNaN(b) || a === b || document.activeElement === n) return; var dec = ((tv || tp).split(".")[1] || "").length, t0 = performance.now(), prop = tv ? "value" : "placeholder"; (function step(now) { if (document.activeElement === n || !n.isConnected) { n[prop] = prop === "value" ? tv : tp; return; } var x = Math.min(1, (now - t0) / 300), e = 1 - Math.pow(1 - x, 3); n[prop] = x < 1 ? (a + (b - a) * e).toFixed(dec) : (prop === "value" ? tv : tp); if (x < 1) requestAnimationFrame(step); })(t0); });
/* v299: the panel no longer fades in from nothing when the selection changes: for a moment the whole tools panel was empty, which read as a flash */ }
var drawBarF = drawBar; drawBar = function () { var t = $("bd-of-tools"), o = feelSnap(t); drawBarF(); feelPlay(t, o); };
var drawListF = drawList; drawList = function () { var l = $("bd-of-list"), a = null, aid = ""; if (l) { var on = l.querySelector(".bd-of-trr.is-on"); if (on) { var lr = l.getBoundingClientRect(), r = on.getBoundingClientRect(); a = { x: r.left - lr.left + l.scrollLeft, y: r.top - lr.top + l.scrollTop, w: r.width, h: r.height }; aid = on.getAttribute("data-v") || on.textContent; } } drawListF(); if (!a || !l || !l.animate || FEEL.rm()) return; var nw = l.querySelector(".bd-of-trr.is-on"); if (!nw || (nw.getAttribute("data-v") || nw.textContent) === aid) return; var lr2 = l.getBoundingClientRect(), r2 = nw.getBoundingClientRect(), cs = getComputedStyle(nw), bg = cs.backgroundColor; if (!bg || bg === "rgba(0, 0, 0, 0)") return; var gh = feelGhost(l, a, { x: r2.left - lr2.left + l.scrollLeft, y: r2.top - lr2.top + l.scrollTop, w: r2.width, h: r2.height }, bg, cs.borderRadius); feelHide(nw); gh.an.onfinish = gh.an.oncancel = function () { feelShow(nw); gh.g.remove(); }; };
/* MORE FEEL (v284, Walid on the Muse UI Lab grid: "Ok do what you think you can"): (1) TOOLTIPS: an icon button names itself on hover (a real pointer only) after 500 ms, and the next one at once while the first is still fresh; its title is lent to the tip so the browser's own does not show twice. (2) TOASTS: whatever is taken away by a hold (delete, remove, dissolve …) leaves a toast at the foot with Undo, for 6 s, three at most. (3) THE TREE SETTLES: after a drop, or anything that reorders the tree, every row travels from where it was to where it now lies (300 ms). The focus ring is CSS (section MORE FEEL) */
var TIP = { el: null, t: 0, b: null, warm: 0 };
function tipHide() { clearTimeout(TIP.t); var b = TIP.b; if (b && b.getAttribute("data-tipt") != null) { b.setAttribute("title", b.getAttribute("data-tipt")); b.removeAttribute("data-tipt"); } TIP.b = null; if (TIP.el) TIP.el.classList.remove("is-on"); }
function tipShow(b) { if (!b.isConnected) return; var txt = b.getAttribute("title") || b.getAttribute("aria-label") || ""; if (!txt) return; if (!TIP.el) { TIP.el = document.createElement("div"); TIP.el.id = "bd-of-tip"; TIP.el.setAttribute("role", "tooltip"); document.body.appendChild(TIP.el); } if (b.hasAttribute("title")) { b.setAttribute("data-tipt", b.getAttribute("title")); b.removeAttribute("title"); } TIP.b = b; TIP.el.textContent = txt; var r = b.getBoundingClientRect(), w = TIP.el.offsetWidth, h = TIP.el.offsetHeight, x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)), y = r.top - h - 8; if (y < 8) y = r.bottom + 8; TIP.el.style.left = x + "px"; TIP.el.style.top = y + "px"; TIP.el.classList.add("is-on"); TIP.warm = Date.now(); }
function tipFine() { return window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches; }
document.addEventListener("pointerover", function (e) { if (e.pointerType !== "mouse" || !tipFine()) return; var b = e.target.closest && e.target.closest("#bd-of-app button"); if (b === TIP.b) return; tipHide(); if (!b || DRAG || HOLD.cur) return; /* v299: a press redraws the button under a pointer that has not moved; that is no new hover, so no tip pops up after a click. A look tab that shows its name needs none */ if (TIP.dn) { if (Math.abs(e.clientX - TIP.dn[0]) < 6 && Math.abs(e.clientY - TIP.dn[1]) < 6) return; TIP.dn = null; } if (b.classList.contains("bd-of-lbb") && b.classList.contains("is-on")) return; if (b.classList.contains("bd-of-tb")) return; var plain = (b.textContent || "").replace(/\s+/g, "").length; if (plain > 2 && !b.classList.contains("is-wi") && !b.querySelector("svg")) return; if (!(b.getAttribute("title") || b.getAttribute("aria-label"))) return; var warm = Date.now() - TIP.warm < 800; TIP.t = setTimeout(function () { tipShow(b); }, warm ? 0 : 500); }, true);
document.addEventListener("pointerout", function (e) { if (TIP.b && e.target.closest && e.target.closest("button") === TIP.b && !(e.relatedTarget && TIP.b.contains(e.relatedTarget))) { tipHide(); TIP.warm = Date.now(); } else if (!TIP.b) clearTimeout(TIP.t); }, true);
["pointerdown", "scroll", "keydown"].forEach(function (ev) { document.addEventListener(ev, function (e) { tipHide(); if (ev === "pointerdown") TIP.dn = [e.clientX, e.clientY]; }, true); });
function toastWord(h) { h = String(h || "").trim(); var m = h.match(/^(delete|remove|dissolve|discard|clear)\b\s*(.*)$/i), done = { delete: "Deleted", remove: "Removed", dissolve: "Dissolved", discard: "Discarded", clear: "Cleared" }; if (m) return done[m[1].toLowerCase()] + (m[2] ? " " + m[2] : ""); return h.charAt(0).toUpperCase() + h.slice(1) + " · done"; }
function toast(txt, undo) { var box = $("bd-of-toasts"); if (!box) { box = document.createElement("div"); box.id = "bd-of-toasts"; box.setAttribute("aria-live", "polite"); document.body.appendChild(box); } var t = document.createElement("div"); t.className = "bd-of-toast"; t.innerHTML = '<span class="bd-of-tst">' + esc(txt) + "</span>" + (undo ? '<button type="button" class="bd-of-tsu">Undo</button>' : ""); box.appendChild(t); while (box.children.length > 3) box.firstElementChild.remove(); var rm = FEEL.rm(); if (t.animate) t.animate(rm ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: FEEL.ease }); var gone = function () { if (!t.isConnected || t._gone) return; t._gone = 1; var a = t.animate ? t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: FEEL.ease, fill: "forwards" }) : null; if (a) a.onfinish = function () { t.remove(); }; else t.remove(); }; var to = setTimeout(gone, 6000); t.addEventListener("pointerenter", function () { clearTimeout(to); }); t.addEventListener("pointerleave", function () { to = setTimeout(gone, 2500); }); var u = t.querySelector(".bd-of-tsu"); if (u) u.addEventListener("click", function () { clearTimeout(to); gone(); DO.undo(); }); }
var holdDoneF = holdDone; holdDone = function (h) { var c0 = CHG, what = h && h.el && h.el.getAttribute("data-hold"), act = h && h.el && h.el.getAttribute("data-do"); holdDoneF(h); if (what && CHG !== c0 && act !== "discard") toast(toastWord(what), true); };
function rowKey(r) { var k = r.closest(".bd-of-trk"), ks = k ? (k.getAttribute("data-stack") || k.getAttribute("data-sheet") || "") : ""; return ks + "/" + (r.getAttribute("data-pg") || r.getAttribute("data-id") || r.getAttribute("data-v") || (r.textContent || "").trim().slice(0, 40)); }
var drawListS = drawList; drawList = function () { var l = $("bd-of-list"), was = {}; if (l && !FEEL.rm()) { var lr = l.getBoundingClientRect(); [].forEach.call(l.querySelectorAll(".bd-of-trr"), function (r) { var b = r.getBoundingClientRect(); if (b.height) was[rowKey(r)] = b.top - lr.top + l.scrollTop; }); } drawListS(); l = $("bd-of-list"); if (!l || !l.animate || FEEL.rm() || DRAG) return; var lr2 = l.getBoundingClientRect(), seen = {}; [].forEach.call(l.querySelectorAll(".bd-of-trr"), function (r) { var k = rowKey(r); if (seen[k]) return; seen[k] = 1; var a = was[k]; if (a == null) return; var b = r.getBoundingClientRect(), dy = a - (b.top - lr2.top + l.scrollTop); if (Math.abs(dy) < 2 || Math.abs(dy) > 600) return; r.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 300, easing: FEEL.ease }); }); };

boot();
})();