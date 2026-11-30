/* THE SIMPLE OFFICE (28 Nov, v2 30 Nov) — A SMALL, PLAIN FRONT FOR THE SAME SITES.
IT OWNS NO DATA AND NO ENGINE: THE FULL BACK OFFICE (admin.html) RUNS UNSEEN IN A FRAME AND DOES THE SAVING, THE DRAWING AND THE PUBLISH.
v2 (Walid): HOME IS THE MAP — EVERY SHEET PULLED APART, TOP TO BOTTOM, WITH ITS REAL PAGES ON IT. TAP A PAGE AND IT COMES TO THE MIDDLE; YOU EDIT ON THE PAGE ITSELF.
A PATH LINE ALWAYS SAYS WHERE YOU ARE: MAP › SHEET › PAGE. */
(function () {
var E = null;
var U = { view: "map", pageId: null, blogId: null, sheet: -1, device: "", sel: "", details: false, confirm: "", busy: "", ready: false };
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
var KEY = "bd-gh-key";
var SITE = "bd-site-current";
var typeT = null;
var prevT = null;

/* NAMES A PERSON WOULD USE FOR EACH BLOCK */
var NAMES = { text: "Text", image: "Image", gallery: "Images", embed: "Video", quote: "Quote", list: "List", library: "Library", posts: "Post cards", postinfo: "Post details", pager: "Arrows", sheetmenu: "Menu", indexlink: "Index link", menubtn: "Menu button", html: "Code", rule: "Line", link: "Link", toggle: "Fold-out list" };
var AUTO = { posts: "Shows this blog’s posts by itself.", postinfo: "Shows the word count and the back link by itself.", pager: "Shows the next and previous arrows by itself.", sheetmenu: "Shows the menu links by itself.", indexlink: "Opens the menu by itself.", menubtn: "Opens the menu by itself.", library: "The book list. Edit it in the full office.", list: "A table. Edit it in the full office.", html: "Custom code. Edit it in the full office.", toggle: "A fold-out list. Edit it in the full office.", link: "A link. Edit it in the full office.", rule: "A dividing line." };

/* THE ENGINE */
function P() { return E.S.project; }
function page(id) { return P().pages[id]; }
function sheets() { return E.sheetList(); }
function sheetOfPage(id) { var k = sheets(); for (var i = 0; i < k.length; i++) if ((k[i].pages || []).indexOf(id) > -1) return i; return -1; }
function posts(id) { return E.postsOf(id) || []; }
function isBlog(p) { return !!p && (p.blog || (p.els || []).some(function (e) { return e.type === "posts"; })) && !p.parent; }
function isFrame(p) { return !!p && p.els.length > 0 && p.els.every(function (e) { return e.type === "sheetmenu" || e.type === "indexlink" || e.type === "menubtn"; }); }
function nameOf(p) {
if (isFrame(p)) return p.els[0].type === "sheetmenu" ? "Menu" : "Index strip";
return p.title || "Untitled";
}
function change(fn, quiet) {
E.snap();
fn();
E.changed();
if (!quiet) draw();
}

/* START: THE KEY, THEN THE ENGINE */
function boot() {
var key = "";
try { key = localStorage.getItem(KEY) || ""; } catch (err) {}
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
try { ok = !!(w && w.S && w.S.project && w.S.pageId && w.sheetList); } catch (err) {}
if (ok) {
clearInterval(t);
E = w;
U.ready = true;
draw();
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
$("bd-of-app").innerHTML = '<div class="bd-of-gate"><h1>Connect</h1><p>Paste your GitHub key once. It stays in this browser.</p><input class="bd-of-in" id="bd-of-key" type="password" autocomplete="off" placeholder="github_pat_…" aria-label="GitHub key"><button class="bd-of-btn is-main" data-do="key">Connect</button><p class="bd-of-note">' + esc(msg) + "</p></div>";
}

/* STATUS LINE: ONE PLAIN SENTENCE */
function statusText() {
if (U.busy) return U.busy;
var s = String(E.S.status || "");
if (/publish/i.test(s) && /…/.test(s)) return s;
if (/upload|copying/i.test(s)) return s;
if (E.hasDraft()) return "Changes not live yet";
return "Everything is live";
}
function status() {
var el = $("bd-of-status");
if (!el || !E) return;
var t = statusText();
if (el.textContent !== t) el.textContent = t;
var pb = $("bd-of-pub");
if (pb) pb.disabled = !E.hasDraft() || !!U.busy;
}

/* THE PATH LINE: WHERE YOU ARE, EVERY STEP TAPPABLE */
function path() {
var a = [["Map", "home", ""]];
var p = U.view === "page" ? page(U.pageId) : U.view === "posts" ? page(U.blogId) : null;
var k = U.view === "sheet" ? U.sheet : -1;
var chain = [];
if (p) {
if (p.parent && page(p.parent)) chain.push(page(p.parent));
chain.push(p);
k = sheetOfPage(chain[0].id);
}
if (k > -1 && sheets()[k]) a.push(["Sheet " + (k + 1) + " · " + (sheets()[k].name || ""), "sheet", k]);
else if (p) a.push(["Underneath", "home", ""]);
chain.forEach(function (q, i) {
var last = i === chain.length - 1;
if (isBlog(q) && !(last && U.view === "page")) a.push([nameOf(q) + " · posts", "posts", q.id]);
else a.push([(q.parent ? "Post · " : "Page · ") + (q.h1 || nameOf(q)), "page", q.id]);
});
return '<nav class="bd-of-path" aria-label="Where you are">' + a.map(function (x, i) {
var last = i === a.length - 1;
return (i ? '<span class="bd-of-sep" aria-hidden="true">›</span>' : "") + (last && i ? '<span class="bd-of-here">' + esc(x[0]) + "</span>" : '<button class="bd-of-step" data-do="' + x[1] + '" data-v="' + esc(x[2]) + '">' + esc(x[0]) + "</button>");
}).join("") + "</nav>";
}

/* DRAW */
function draw() {
if (!U.ready) return;
if (!U.device) U.device = window.innerWidth < 860 ? "phone" : "desk";
var site = (window.BD_SITES || []).map(function (s) {
var on = E.REPO && E.REPO.repo === s.repo;
return '<button class="bd-of-tab' + (on ? " is-on" : "") + '" data-do="site" data-v="' + esc(s.repo) + '">' + esc(s.name) + "</button>";
}).join("");
var top = '<header class="bd-of-top"><div class="bd-of-sites">' + site + '</div><span class="bd-of-status" id="bd-of-status">' + esc(statusText()) + '</span><button class="bd-of-btn" data-do="undo">Undo</button><button class="bd-of-btn is-main" id="bd-of-pub" data-do="publish"' + (E.hasDraft() && !U.busy ? "" : " disabled") + ">Publish</button></header>";
var body = U.view === "page" ? pageView() : U.view === "sheet" ? sheetView() : U.view === "posts" ? postsView() : mapView();
var keep = $("bd-of-main") ? $("bd-of-main").scrollTop : 0;
var same = $("bd-of-app").getAttribute("data-view") === U.view;
$("bd-of-app").className = "bd-of-app is-v-" + U.view;
$("bd-of-app").setAttribute("data-view", U.view);
$("bd-of-app").innerHTML = top + path() + '<main class="bd-of-main" id="bd-of-main">' + body + "</main>";
if (same) $("bd-of-main").scrollTop = keep;
if (U.view === "map") thumbs();
if (U.view === "page") stage();
}
function row(label, sub, act, v) {
return '<button class="bd-of-row" data-do="' + act + '" data-v="' + esc(v) + '"><span class="bd-of-rowname">' + esc(label) + '</span><span class="bd-of-rowsub">' + esc(sub || "") + '</span><span class="bd-of-chev" aria-hidden="true">›</span></button>';
}
function pageRow(p) {
if (isBlog(p)) return row(nameOf(p), posts(p.id).length + " posts", "posts", p.id);
return row(nameOf(p), isFrame(p) ? "automatic" : "", "page", p.id);
}

/* SCREEN 1: THE MAP — THE SHEETS PULLED APART, TOP TO BOTTOM */
var AX = { rx: 56, rz: -36 };
function plate(items, paper) {
var small = window.innerWidth < 860;
var tw = small ? 96 : window.innerWidth >= 1100 ? 190 : 150;
var th = tw * 2;
var gap = 10;
var lab = 26;
var cols = Math.min(2, Math.max(1, items.length));
var rows = Math.max(1, Math.ceil(items.length / cols));
var W = cols * tw + (cols - 1) * gap + 20;
var H = rows * (th + lab) + (rows - 1) * gap + 20;
var c = Math.cos(-AX.rz * Math.PI / 180);
var sn = Math.sin(-AX.rz * Math.PI / 180);
var bw = Math.ceil(W * c + H * sn);
var bh = Math.ceil((W * sn + H * c) * Math.cos(AX.rx * Math.PI / 180));
var cells = items.map(function (it) {
if (it.stack) return '<button class="bd-of-cellp is-stack" data-do="posts" data-v="' + esc(it.id) + '" style="width:' + tw + "px;height:" + (th + lab) + 'px"><span class="bd-of-stackart" style="height:' + th + 'px"><i></i><i></i><i></i></span><span class="bd-of-cap">' + esc(it.name) + "</span></button>";
return '<button class="bd-of-cellp' + (it.id === U.pageId ? " is-last" : "") + '" data-do="' + (it.blog ? "page" : "page") + '" data-v="' + esc(it.id) + '" style="width:' + tw + "px;height:" + (th + lab) + 'px" aria-label="Open ' + esc(it.name) + '"><span class="bd-of-shot" style="height:' + th + 'px"><iframe class="bd-of-thumbfr" data-page="' + esc(it.id) + '" tabindex="-1" aria-hidden="true" style="transform:scale(' + tw / 390 + ')"></iframe></span><span class="bd-of-cap">' + esc(it.name) + "</span></button>";
}).join("");
return '<div class="bd-of-platebox" style="width:' + bw + "px;height:" + bh + 'px"><div class="bd-of-plate" style="width:' + W + "px;height:" + H + "px;margin:" + (-H / 2) + "px 0 0 " + (-W / 2) + "px;grid-template-columns:repeat(" + cols + "," + tw + "px);background:" + paper + '">' + cells + "</div></div>";
}
function mapView() {
var h = '<div class="bd-of-map">';
var used = {};
var ks = sheets();
ks.forEach(function (k, i) {
var items = (k.pages || []).filter(page).map(function (id) { used[id] = 1; return { id: id, name: nameOf(page(id)), blog: isBlog(page(id)) }; });
var see = isNaN(parseFloat(k.alpha)) ? 45 : parseFloat(k.alpha);
var paper = "rgba(255, 255, 255, " + (1 - see / 100 * 0.75).toFixed(2) + ")";
var links = items.map(function (it) {
var q = page(it.id);
return '<button class="bd-of-step" data-do="page" data-v="' + esc(it.id) + '">' + esc(it.name) + "</button>" + (it.blog ? '<button class="bd-of-step is-sub" data-do="posts" data-v="' + esc(it.id) + '">' + posts(q.id).length + " posts</button>" : "");
}).join("");
h += '<section class="bd-of-layer"><div class="bd-of-tag"><span class="bd-of-kind">Sheet ' + (i + 1) + (i === 0 ? " · on top" : "") + '</span><strong class="bd-of-tname">' + esc(k.name || "Sheet") + "</strong>" + links + '<button class="bd-of-step is-sub" data-do="sheet" data-v="' + i + '">Paper</button></div>' + plate(items, paper) + "</section>";
});
var under = P().order.map(page).filter(function (p) { return p && !used[p.id] && !p.parent && p.kind !== "pin"; });
var items = under.map(function (p) { return { id: p.id, name: nameOf(p), blog: isBlog(p) }; });
P().order.map(page).filter(function (p) { return p && isBlog(p) && posts(p.id).length; }).forEach(function (b) { items.push({ stack: true, id: b.id, name: nameOf(b) + " · " + posts(b.id).length + " posts" }); });
h += '<section class="bd-of-layer is-under"><div class="bd-of-tag"><span class="bd-of-kind">Underneath · no sheet</span><strong class="bd-of-tname">Pages and posts</strong>' + under.map(function (p) { return '<button class="bd-of-step" data-do="page" data-v="' + esc(p.id) + '">' + esc(nameOf(p)) + "</button>"; }).join("") + '<button class="bd-of-add" data-do="add-page">+ Page</button></div>' + (items.length ? plate(items, "rgba(255, 255, 255, 1)") : "") + "</section>";
return h + '</div><p class="bd-of-foot"><a href="/admin">Open the full office</a></p>';
}
/* THE SMALL PAGES ON THE MAP: THE REAL PAGE, DRAWN ONCE, NO SCRIPT */
var shotCSS = { at: "", css: "" };
function thumbs() {
var list = document.querySelectorAll(".bd-of-thumbfr");
if (!list.length) return;
var stamp = "";
try { stamp = E.stateJSON ? String(E.stateJSON().length) + "|" + E.S.undo.length : String(Date.now()); } catch (err) { stamp = String(Date.now()); }
if (shotCSS.at !== stamp) { shotCSS.css = E.exportCSS(); shotCSS.at = stamp; }
var i = 0;
var next = function () {
var fr = list[i++];
if (!fr || !fr.isConnected) return;
var p = page(fr.getAttribute("data-page"));
if (p) {
try {
var doc = E.exportLayered(p, p.title);
var body = E.layerDoc(p, "view");
fr.srcdoc = doc.replace(/<link rel="stylesheet" href="\/assets\/bd.css">/, "<style>\n" + shotCSS.css.replace(/<\/style/gi, "<\\/style") + "\nhtml::after{display:none}\n</style>").replace(/<script src="\/assets\/bd.js" defer><\/script>/, "").replace(/<body([^>]*)>[\s\S]*<\/body>/, function (m, a) { return "<body" + a + ">\n" + body + "\n</body>"; });
} catch (err) {}
}
setTimeout(next, 60);
};
next();
}

/* SCREEN 1b: A BLOG'S POSTS */
function postsView() {
var b = page(U.blogId);
if (!b) { U.view = "map"; return mapView(); }
var list = posts(b.id);
var h = '<div class="bd-of-col"><span class="bd-of-kind">Blog</span><h1 class="bd-of-h1">' + esc(nameOf(b)) + "</h1>";
h += '<div class="bd-of-group">' + row("Open the blog page itself", "", "page", b.id) + "</div>";
h += '<div class="bd-of-group"><div class="bd-of-ghead"><span>Posts · ' + list.length + "</span></div>";
list.forEach(function (q, i) {
var im = E.postCover ? E.postCover(q) : null;
var src = "";
try { src = im && (im.file || im.assetId) ? E.imgSrc(im, "edit") : ""; } catch (err) {}
h += '<div class="bd-of-rowwrap">' + (src ? '<img class="bd-of-thumb" src="' + esc(src) + '" alt="">' : '<span class="bd-of-thumb"></span>') + row(q.h1 || q.title || "Untitled", "", "page", q.id) + '<span class="bd-of-ud"><button class="bd-of-mini" data-do="post-up" data-v="' + q.id + '"' + (i ? "" : " disabled") + ' aria-label="Move up">↑</button><button class="bd-of-mini" data-do="post-down" data-v="' + q.id + '"' + (i < list.length - 1 ? "" : " disabled") + ' aria-label="Move down">↓</button></span></div>';
});
h += '<button class="bd-of-add" data-do="add-post">+ Post</button></div></div>';
return h;
}

/* SCREEN 2: ONE PAGE, IN THE MIDDLE. YOU EDIT ON THE PAGE ITSELF; THE BAR BELOW IT ACTS ON WHAT YOU TAPPED */
function field(label, html) { return '<label class="bd-of-field"><span class="bd-of-label">' + esc(label) + "</span>" + html + "</label>"; }
function input(path, v, ph) { return '<input class="bd-of-in" data-set="' + path + '" value="' + esc(v) + '" placeholder="' + esc(ph || "") + '">'; }
function elOf(id) { var p = page(U.pageId); return p ? p.els.filter(function (x) { return x.id === id; })[0] : null; }
function barHTML() {
var p = page(U.pageId);
if (!p) return "";
var e = elOf(U.sel);
if (!e) {
if (isFrame(p)) return '<span class="bd-of-barnote">This strip works by itself. Its links follow your pages.</span>';
return '<span class="bd-of-barnote">Tap anything on the page to change it, or add:</span><button class="bd-of-add" data-do="add-el" data-v="text">+ Text</button><button class="bd-of-add" data-do="add-el" data-v="image">+ Image</button><button class="bd-of-add" data-do="add-el" data-v="gallery">+ Images</button><button class="bd-of-add" data-do="add-el" data-v="embed">+ Video</button><button class="bd-of-btn bd-of-right" data-do="details">Page details</button>';
}
var t = e.type;
var i = p.els.indexOf(e);
var h = '<strong class="bd-of-barname">' + esc(NAMES[t] || t) + "</strong>";
if (t === "text" || t === "quote") h += '<button class="bd-of-mini" data-cmd="bold" aria-label="Bold"><b>B</b></button><button class="bd-of-mini" data-cmd="italic" aria-label="Italic"><i>I</i></button><span class="bd-of-barnote">Type on the page.</span>';
else if (t === "image") h += '<button class="bd-of-btn" data-do="pick" data-v="' + e.id + '">Replace</button><input class="bd-of-in is-bar" data-set="el.' + e.id + '.caption" value="' + esc(e.props.caption || "") + '" placeholder="Caption" aria-label="Caption"><input class="bd-of-in is-bar" data-set="el.' + e.id + '.alt" value="' + esc(e.props.alt || "") + '" placeholder="Describe the image" aria-label="Description for people who cannot see it">';
else if (t === "gallery") h += '<button class="bd-of-btn" data-do="pick" data-v="' + e.id + '">Add images</button><span class="bd-of-strip">' + (e.props.items || []).map(function (it) { return '<span class="bd-of-cell"><img class="bd-of-thumb" src="' + esc(E.imgSrc(it, "edit")) + '" alt=""><button class="bd-of-mini bd-of-x" data-do="item-del" data-v="' + e.id + "|" + it.id + '" aria-label="Remove this image">✕</button></span>'; }).join("") + "</span>";
else if (t === "embed") h += '<input class="bd-of-in is-bar is-wide" data-set="el.' + e.id + '.url" value="' + esc(e.props.url || "") + '" placeholder="Vimeo or YouTube link" aria-label="Video link">';
else h += '<span class="bd-of-barnote">' + esc(AUTO[t] || "Edit this in the full office.") + "</span>";
h += '<span class="bd-of-ud bd-of-right"><button class="bd-of-mini" data-do="el-up" data-v="' + e.id + '"' + (i ? "" : " disabled") + ' aria-label="Move up">↑</button><button class="bd-of-mini" data-do="el-down" data-v="' + e.id + '"' + (i < p.els.length - 1 ? "" : " disabled") + ' aria-label="Move down">↓</button>' + (U.confirm === "el:" + e.id ? '<button class="bd-of-mini is-warn" data-do="el-del-yes" data-v="' + e.id + '">Remove</button><button class="bd-of-mini" data-do="no">Keep</button>' : '<button class="bd-of-mini" data-do="ask" data-v="el:' + e.id + '">Remove</button>') + '<button class="bd-of-btn is-main" data-do="unsel">Done</button></span>';
return h;
}
function bar() { var b = $("bd-of-bar"); if (b) b.innerHTML = barHTML(); }
function detailsHTML(p) {
var k = sheetOfPage(p.id);
var canDel = !isFrame(p) && !isBlog(p) && k < 0;
return '<div class="bd-of-sheetup"><div class="bd-of-bhead"><strong>Page details</strong><button class="bd-of-btn" data-do="details">Close</button></div>' + field("Name", input("page.title", p.title || "")) + (p.parent ? field("Heading on the card and the page", input("page.h1", p.h1 || "", p.title || "")) : "") + field("Short description (for Google and link previews)", input("page.desc", p.desc || "")) + (canDel ? '<div class="bd-of-danger">' + (U.confirm === "page" ? '<span>Delete this page for good?</span><button class="bd-of-btn is-warn" data-do="page-del-yes">Delete</button><button class="bd-of-btn" data-do="no">Keep</button>' : '<button class="bd-of-link" data-do="ask" data-v="page">Delete this page</button>') + "</div>" : "") + "</div>";
}
function pageView() {
var p = page(U.pageId);
if (!p) { U.view = "map"; return mapView(); }
return '<div class="bd-of-desk"><div class="bd-of-deskbar"><span class="bd-of-kind">' + (p.parent ? "Post" : isFrame(p) ? "Strip" : "Page") + '</span><strong class="bd-of-tname">' + esc(p.h1 || nameOf(p)) + '</strong><span class="bd-of-right"><button class="bd-of-tab' + (U.device === "phone" ? " is-on" : "") + '" data-do="device" data-v="phone">Phone</button><button class="bd-of-tab' + (U.device === "desk" ? " is-on" : "") + '" data-do="device" data-v="desk">Desktop</button></span></div><div class="bd-of-stage" id="bd-of-stage"><iframe id="bd-of-prev" title="The page. Tap it to edit."></iframe></div><div class="bd-of-bar" id="bd-of-bar">' + barHTML() + "</div>" + (U.details ? detailsHTML(p) : "") + "</div>";
}

/* SCREEN 3: ONE SHEET */
function sheetView() {
var k = sheets()[U.sheet];
if (!k) { U.view = "map"; return mapView(); }
var pp = E.paperOf(k.alpha, k.blur, E.SHEET_DEFAULTS.alpha);
var plain = /^#[0-9a-f]{6}$/i.test(String(k.color || ""));
var h = '<div class="bd-of-col"><span class="bd-of-kind">Sheet ' + (U.sheet + 1) + '</span><h1 class="bd-of-h1">' + esc(k.name || "") + '</h1><p class="bd-of-note">A sheet is one piece of paper that holds one or two pages.</p>';
h += '<div class="bd-of-group">' + field("Name", input("sheet.name", k.name || ""));
h += '<label class="bd-of-field"><span class="bd-of-label">Paper</span><input class="bd-of-range" type="range" min="0" max="100" step="1" value="' + pp.thick + '" data-paper="1" aria-label="Paper, from thin tracing paper to solid"><span class="bd-of-ends"><span>Thin tracing paper</span><span>Solid paper</span></span></label>';
h += plain ? field("Paper colour", '<input class="bd-of-color" type="color" data-set="sheet.color" value="' + esc(k.color) + '">') : '<p class="bd-of-note">This paper has a two-colour fade. Change it in the full office.</p>';
h += '</div><div class="bd-of-ghead"><span>Pages on this sheet</span></div><div class="bd-of-group">' + (k.pages || []).map(function (id) { return page(id) ? pageRow(page(id)) : ""; }).join("") + "</div></div>";
return h;
}

/* THE PAGE IN THE MIDDLE: THE REAL PAGE, BUILT BY THE ENGINE, THEN MADE EDITABLE IN PLACE */
function stage(keepScroll) {
var fr = $("bd-of-prev");
var p = page(U.pageId);
if (!fr || !p) return;
try {
var css = E.exportCSS();
var js = E.exportJS();
var doc = E.exportLayered(p, p.title + " — " + P().site.name);
var body = E.layerDoc(p, "view");
window.__bdOfKeep = keepScroll || null;
var back = "<script>try{var k=parent.__bdOfKeep;if(k){document.querySelectorAll(\".bd-ly-content, .bd-ly-pane\").forEach(function(x,i){if(k[i])x.scrollTop=k[i];});}}catch(e){}<\/script>";
/* MAKE THE PAGE EDITABLE AS SOON AS IT IS THERE, NOT ONCE EVERY IMAGE HAS LOADED */
var old = null;
try { old = fr.contentDocument; } catch (err) {}
clearInterval(fr.bdT);
var tries = 0;
fr.bdT = setInterval(function () {
var fd = null;
try { fd = fr.contentDocument; } catch (err) {}
if (++tries > 400 || !fr.isConnected) return clearInterval(fr.bdT);
if (!fd || fd === old || fd.readyState === "loading" || !fd.getElementById("bd-ly")) return;
clearInterval(fr.bdT);
hook();
}, 50);
fr.srcdoc = doc.replace(/<link rel="stylesheet" href="\/assets\/bd.css">/, "<style>\n" + css.replace(/<\/style/gi, "<\\/style") + "\nhtml::after{display:none}\n.bd-of-can{cursor:pointer}\n.bd-of-can:hover{outline:1px dashed rgba(0,0,0,0.35);outline-offset:6px}\n.bd-of-on{outline:2px solid #111111 !important;outline-offset:6px}\n[contenteditable]{cursor:text;-webkit-user-select:text;user-select:text}\n[contenteditable]:focus{outline:2px solid #111111;outline-offset:6px}\n</style>").replace(/<script src="\/assets\/bd.js" defer><\/script>/, "<script>window.BD_PREVIEW = true;<\/script>").replace(/<body([^>]*)>[\s\S]*<\/body>/, function (m, a) { return "<body" + a + ">\n" + body + "\n" + back + "\n<script>\n" + js.replace(/<\/script/gi, "<\\/script") + "\n<\/script>\n</body>"; });
} catch (err) {
fr.srcdoc = "<p style=\"font:14px sans-serif;padding:20px\">The page could not be drawn.</p>";
}
fit();
}
function scrolls() {
var keep = null;
try {
var fd = $("bd-of-prev").contentDocument;
keep = [];
fd.querySelectorAll(".bd-ly-content, .bd-ly-pane").forEach(function (x, i) { keep[i] = x.scrollTop; });
} catch (err) {}
return keep;
}
function restage() { stage(scrolls()); bar(); }
function mark() {
try {
var fd = $("bd-of-prev").contentDocument;
fd.querySelectorAll(".bd-of-on").forEach(function (n) { n.classList.remove("bd-of-on"); });
var n = U.sel && fd.querySelector(".bd-e-" + U.sel);
if (n && !n.isContentEditable) n.classList.add("bd-of-on");
} catch (err) {}
}
function hook() {
var fr = $("bd-of-prev");
var p = page(U.pageId);
var fd = null;
try { fd = fr.contentDocument; } catch (err) {}
if (!fd || !p) return;
var mine = {};
p.els.forEach(function (e) {
var n = fd.querySelector(".bd-e-" + e.id);
if (!n) return;
mine[e.id] = n;
n.setAttribute("data-of", e.id);
if (e.type === "text" || e.type === "quote") {
n.setAttribute("contenteditable", "true");
n.setAttribute("spellcheck", "true");
n.addEventListener("focus", function () { if (U.sel !== e.id) { U.sel = e.id; U.confirm = ""; bar(); mark(); } });
n.addEventListener("input", function () {
typed("text:" + e.id, function () { e.props.html = E.cleanHTML ? E.cleanHTML(n.innerHTML) : n.innerHTML; });
});
} else n.classList.add("bd-of-can");
});
/* TAPS ON THE PAGE: A BLOCK OF THIS PAGE IS CHOSEN; A LINK TO ANOTHER PAGE OPENS THAT PAGE HERE */
fd.defaultView.addEventListener("click", function (ev) {
var t = ev.target;
var blk = t.closest ? t.closest("[data-of]") : null;
var a = t.closest ? t.closest("a[href]") : null;
if (blk) {
var e = elOf(blk.getAttribute("data-of"));
var auto = e && (e.type === "posts" || e.type === "sheetmenu" || e.type === "indexlink" || e.type === "postinfo" || e.type === "pager" || e.type === "menubtn");
if (!(auto && a)) {
if (a) ev.preventDefault();
if (!blk.isContentEditable) { ev.preventDefault(); ev.stopPropagation(); }
if (U.sel !== blk.getAttribute("data-of")) { U.sel = blk.getAttribute("data-of"); U.confirm = ""; bar(); mark(); }
return;
}
}
if (a) {
ev.preventDefault();
ev.stopPropagation();
var href = a.getAttribute("href") || "";
if (/^https?:|^mailto:|^#/.test(href)) return;
var slug = href.replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
var q = P().order.map(page).filter(function (x) { return x && x.kind !== "pin" && (x.slug || "") === slug; })[0];
if (q && q.id !== U.pageId) DO.page(q.id);
return;
}
if (U.sel) { U.sel = ""; bar(); mark(); }
}, true);
mark();
if (U.focusNew && mine[U.focusNew]) {
var n = mine[U.focusNew];
U.focusNew = "";
try {
n.scrollIntoView({ block: "center" });
fr.contentWindow.focus();
n.focus();
var rg = fd.createRange();
rg.selectNodeContents(n);
var sl = fd.defaultView.getSelection();
sl.removeAllRanges();
sl.addRange(rg);
} catch (err) {}
}
}
function fit() {
var fr = $("bd-of-prev");
var st = $("bd-of-stage");
if (!fr || !st || !st.offsetWidth) return;
var cw = st.clientWidth;
var ch = st.clientHeight;
var w = U.device === "phone" ? Math.min(cw, 430) : Math.max(cw, 1100);
var sc = Math.min(1, cw / w);
fr.style.width = w + "px";
fr.style.height = Math.round(ch / sc) + "px";
fr.style.transform = "scale(" + sc + ")";
fr.style.left = Math.max(0, Math.round((cw - w * sc) / 2)) + "px";
}

/* IMAGES */
async function addImages(elId, files) {
var p = page(U.pageId);
var e = p && p.els.filter(function (x) { return x.id === elId; })[0];
if (!e || !files.length) return;
U.busy = "Uploading…";
status();
try {
if (e.type === "image") {
var size = await E.imageSize(files[0]);
var id = await E.storeImage(files[0]);
if (id) {
var taken = E.takenFiles(e.id);
change(function () {
e.props.assetId = id;
e.props.file = E.uniqueFile(files[0].name, taken);
e.props.w = size.w;
e.props.h = size.h;
if (!e.props.alt) e.props.alt = files[0].name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
}, true);
}
} else {
var add = [];
var tk = E.takenFiles(null);
for (var i = 0; i < files.length; i++) {
U.busy = "Uploading " + (i + 1) + " of " + files.length + "…";
status();
var sz = await E.imageSize(files[i]);
var gid = await E.storeImage(files[i]);
if (!gid) continue;
var n = (e.props.items || []).length + add.length;
add.push({ id: E.uid(), assetId: gid, file: E.uniqueFile(files[i].name, tk), alt: files[i].name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " "), caption: "", w: sz.w, h: sz.h, fx: (n * 8) % 60, fy: (n * 6) % 40, fw: 32 });
tk[add[add.length - 1].file] = 1;
}
if (add.length) change(function () { e.props.items = (e.props.items || []).concat(add); }, true);
}
} catch (err) {}
U.busy = "";
status();
restage();
}

/* TAPS */
var DO = {
key: function () {
var v = ($("bd-of-key").value || "").trim();
if (!v) return;
try { localStorage.setItem(KEY, v); } catch (err) {}
location.reload();
},
site: function (v) {
if (E.REPO && E.REPO.repo === v) return;
try { E.saveNow && E.saveNow(); localStorage.setItem(SITE, v); } catch (err) {}
location.reload();
},
home: function () { U.view = "map"; U.confirm = ""; U.sel = ""; U.details = false; draw(); },
page: function (v) { U.view = "page"; U.pageId = v; U.confirm = ""; U.sel = ""; U.details = false; E.S.pageId = v; E.S.sel = null; draw(); },
posts: function (v) { U.view = "posts"; U.blogId = v; U.confirm = ""; draw(); $("bd-of-main").scrollTop = 0; },
sheet: function (v) { U.view = "sheet"; U.sheet = +v; U.confirm = ""; draw(); $("bd-of-main").scrollTop = 0; },
device: function (v) { U.device = v; var k = scrolls(); draw(); stage(k); },
details: function () { U.details = !U.details; U.confirm = ""; var k = scrolls(); draw(); stage(k); },
unsel: function () { U.sel = ""; U.confirm = ""; bar(); mark(); try { $("bd-of-prev").contentDocument.activeElement.blur(); } catch (err) {} },
undo: function () { var k = U.view === "page" ? scrolls() : null; E.doUndo(); draw(); if (k) stage(k); },
ask: function (v) { U.confirm = v; if (U.view === "page" && v !== "page") bar(); else { var k = scrolls(); draw(); if (U.view === "page") stage(k); } },
no: function () { U.confirm = ""; if (U.view === "page" && !U.details) bar(); else { var k = scrolls(); draw(); if (U.view === "page") stage(k); } },
publish: async function () {
if (U.busy) return;
U.busy = "Publishing…";
status();
try { await E.publish(); } catch (err) {}
U.busy = "";
status();
},
"add-page": function () {
var last = P().order[P().order.length - 1];
E.S.pageId = last;
E.addPage("page");
var p = E.curPage();
U.view = "page";
U.pageId = p.id;
draw();
},
"add-post": function () {
E.addPost(U.blogId);
var p = E.curPage();
U.view = "page";
U.pageId = p.id;
draw();
},
"post-up": function (v) { E.movePost(v, -1); draw(); },
"post-down": function (v) { E.movePost(v, 1); draw(); },
"page-del-yes": function () {
var p = page(U.pageId);
var parent = p && p.parent;
E.S.pageId = U.pageId;
E.delPage();
U.confirm = "";
U.details = false;
U.pageId = null;
if (parent) { U.view = "posts"; U.blogId = parent; }
else U.view = "map";
draw();
},
"add-el": function (v, files) {
var p = page(U.pageId);
/* AN IMAGE BLOCK IS ONLY MADE ONCE AN IMAGE IS CHOSEN, SO NO EMPTY BOX IS LEFT ON THE PAGE */
if ((v === "image" || v === "gallery") && !files) {
var f = $("bd-of-file");
f.multiple = v === "gallery";
f.bdEl = "";
f.bdNew = v;
f.click();
return;
}
var d = E.elDefaults(v);
var el = { id: E.uid(), type: v, d: { x: 0, y: E.bottomOf(p, "d") + (p.els.length ? 3 : 0), w: Math.min(d.w, P().site.cols), h: d.h }, m: null, props: d.props };
if (v === "text") el.props.html = "<p>Write here.</p>";
/* A POST ENDS WITH ITS ARROWS: NEW BLOCKS GO BEFORE THEM, IN THE SAME COLUMN AS THE BLOCK ABOVE */
var at = p.els.length;
while (at > 0 && p.els[at - 1].type === "pager") at--;
if (E.nCols(p) > 1) el.col = at > 0 ? E.colOf(p.els[at - 1], p) : 1;
E.snap();
p.els.splice(at, 0, el);
E.changed();
U.sel = el.id;
U.focusNew = el.id;
if (files) return addImages(el.id, files);
restage();
},
"el-up": function (v) { E.S.pageId = U.pageId; E.S.sel = v; E.moveEl(-1); E.S.sel = null; restage(); },
"el-down": function (v) { E.S.pageId = U.pageId; E.S.sel = v; E.moveEl(1); E.S.sel = null; restage(); },
"el-del-yes": function (v) {
var p = page(U.pageId);
U.confirm = "";
U.sel = "";
E.snap();
p.els = p.els.filter(function (x) { return x.id !== v; });
E.changed();
restage();
},
"item-del": function (v) {
var a = v.split("|");
var e = elOf(a[0]);
if (!e) return;
E.snap();
e.props.items = e.props.items.filter(function (it) { return it.id !== a[1]; });
E.changed();
restage();
},
pick: function (v) {
var f = $("bd-of-file");
var e = elOf(v);
f.multiple = !!e && e.type === "gallery";
f.bdEl = v;
f.bdNew = "";
f.click();
}
};
document.addEventListener("click", function (ev) {
var c = ev.target.closest("[data-cmd]");
if (c) {
ev.preventDefault();
try {
var fd = $("bd-of-prev").contentDocument;
fd.execCommand(c.getAttribute("data-cmd"));
var n = U.sel && fd.querySelector(".bd-e-" + U.sel);
if (n) n.dispatchEvent(new Event("input", { bubbles: true }));
} catch (err) {}
return;
}
var b = ev.target.closest("[data-do]");
if (!b || b.disabled) return;
var f = DO[b.getAttribute("data-do")];
if (f) f(b.getAttribute("data-v"));
});
document.addEventListener("pointerdown", function (ev) { if (ev.target.closest("[data-cmd]")) ev.preventDefault(); });
document.addEventListener("mousedown", function (ev) { if (ev.target.closest("[data-cmd]")) ev.preventDefault(); });

/* TYPING: SAVED QUIETLY, THE SCREEN IS NOT REDRAWN UNDER THE FINGERS */
function setPath(path, v) {
var a = path.split(".");
if (a[0] === "page") {
var p = page(U.pageId);
if (!p) return;
p[a[1]] = v;
if (a[1] === "title" && !p.parent && p.slug !== "") p.slug = E.uniqueSlug(E.slugify(v) || "page", p.id);
} else if (a[0] === "el") {
var e = page(U.pageId).els.filter(function (x) { return x.id === a[1]; })[0];
if (e) e.props[a[2]] = v;
} else if (a[0] === "sheet") {
var k = sheets()[U.sheet];
if (k) k[a[1]] = v;
}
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
/* A FIELD CHANGED SOMETHING THE PAGE SHOWS (CAPTION, VIDEO LINK): REDRAW THE PAGE, NOT WHILE TYPING ON IT */
if (U.view === "page" && /^el\./.test(key)) stage(scrolls());
}, key.indexOf("text:") === 0 ? 450 : 700);
}
document.addEventListener("input", function (ev) {
var t = ev.target;
if (!E) return;
if (t.hasAttribute("data-set")) typed(t.getAttribute("data-set"), function () { setPath(t.getAttribute("data-set"), t.value); });
else if (t.hasAttribute("data-paper")) typed("paper", function () {
var k = sheets()[U.sheet];
var n = E.paperNums(parseFloat(t.value) || 0);
k.alpha = n.see;
k.blur = n.blur;
});
});
document.addEventListener("change", function (ev) {
var t = ev.target;
if (t.id !== "bd-of-file") return;
var files = Array.prototype.slice.call(t.files || []);
var el = t.bdEl;
var make = t.bdNew;
t.value = "";
t.bdNew = "";
if (!files.length) return;
if (make) DO["add-el"](make, files);
else addImages(el, files);
});
document.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && ev.target.id === "bd-of-key") DO.key(); });
window.addEventListener("resize", function () { if (U.view === "page") fit(); });
boot();
})();
