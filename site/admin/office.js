/* THE SIMPLE OFFICE (28 Nov) — A SMALL, PLAIN FRONT FOR THE SAME SITES.
IT OWNS NO DATA AND NO ENGINE: THE FULL BACK OFFICE (admin.html) RUNS UNSEEN IN A FRAME AND DOES THE SAVING, THE PREVIEW AND THE PUBLISH.
THREE SCREENS ONLY: PAGES · ONE PAGE · ONE SHEET. BLACK ON WHITE, NO COLOUR CODES. */
(function () {
var E = null;
var U = { view: "pages", pageId: null, blogId: null, sheet: -1, see: false, device: "phone", confirm: "", busy: "", ready: false };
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
preview();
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

/* DRAW */
function draw() {
if (!U.ready) return;
var site = (window.BD_SITES || []).map(function (s) {
var on = E.REPO && E.REPO.repo === s.repo;
return '<button class="bd-of-tab' + (on ? " is-on" : "") + '" data-do="site" data-v="' + esc(s.repo) + '">' + esc(s.name) + "</button>";
}).join("");
var top = '<header class="bd-of-top"><div class="bd-of-sites">' + site + '</div><span class="bd-of-status" id="bd-of-status">' + esc(statusText()) + '</span><button class="bd-of-btn" data-do="undo">Undo</button><button class="bd-of-btn is-main" id="bd-of-pub" data-do="publish"' + (E.hasDraft() && !U.busy ? "" : " disabled") + ">Publish</button></header>";
var body = U.view === "page" ? pageView() : U.view === "sheet" ? sheetView() : U.view === "posts" ? postsView() : pagesView();
var see = '<section class="bd-of-see" id="bd-of-see"><div class="bd-of-seebar"><button class="bd-of-tab' + (U.device === "phone" ? " is-on" : "") + '" data-do="device" data-v="phone">Phone</button><button class="bd-of-tab' + (U.device === "desk" ? " is-on" : "") + '" data-do="device" data-v="desk">Desktop</button><button class="bd-of-btn bd-of-back" data-do="see">Back to editing</button></div><div class="bd-of-stage" id="bd-of-stage"><iframe id="bd-of-prev" title="How the page looks"></iframe></div></section>';
var keep = $("bd-of-edit") ? $("bd-of-edit").scrollTop : 0;
$("bd-of-app").className = "bd-of-app" + (U.see ? " is-see" : "");
$("bd-of-app").innerHTML = top + '<main class="bd-of-edit" id="bd-of-edit">' + body + '<button class="bd-of-btn bd-of-seebtn" data-do="see">See the page</button><p class="bd-of-foot"><a href="/admin">Open the full office</a></p></main>' + see;
$("bd-of-edit").scrollTop = keep;
preview(true);
}
function row(label, sub, act, v, more) {
return '<button class="bd-of-row" data-do="' + act + '" data-v="' + esc(v) + '"><span class="bd-of-rowname">' + esc(label) + '</span><span class="bd-of-rowsub">' + esc(sub || "") + '</span><span class="bd-of-chev" aria-hidden="true">›</span></button>' + (more || "");
}
function pageRow(p) {
if (isBlog(p)) return row(nameOf(p), posts(p.id).length + " posts", "posts", p.id);
return row(nameOf(p), isFrame(p) ? "automatic" : "", "page", p.id);
}

/* SCREEN 1: PAGES */
function pagesView() {
var h = '<h1 class="bd-of-h1">Pages</h1>';
var used = {};
sheets().forEach(function (k, i) {
h += '<div class="bd-of-group"><div class="bd-of-ghead"><span>Sheet · ' + esc(k.name || "Sheet") + '</span><button class="bd-of-link" data-do="sheet" data-v="' + i + '">Paper</button></div>';
(k.pages || []).forEach(function (id) { if (page(id)) { used[id] = 1; h += pageRow(page(id)); } });
h += "</div>";
});
var under = P().order.map(page).filter(function (p) { return p && !used[p.id] && !p.parent && p.kind !== "pin"; });
h += '<div class="bd-of-group"><div class="bd-of-ghead"><span>Underneath · no sheet</span></div>' + under.map(pageRow).join("") + '<button class="bd-of-add" data-do="add-page">+ Page</button></div>';
return h;
}

/* SCREEN 1b: A BLOG'S POSTS */
function postsView() {
var b = page(U.blogId);
if (!b) { U.view = "pages"; return pagesView(); }
var list = posts(b.id);
var h = '<button class="bd-of-crumb" data-do="home">‹ Pages</button><h1 class="bd-of-h1">' + esc(nameOf(b)) + "</h1>";
h += '<div class="bd-of-group"><div class="bd-of-ghead"><span>The blog page itself</span></div>' + row("Edit the blog page", "", "page", b.id) + "</div>";
h += '<div class="bd-of-group"><div class="bd-of-ghead"><span>Posts · ' + list.length + "</span></div>";
list.forEach(function (q, i) {
h += '<div class="bd-of-rowwrap">' + row(q.h1 || q.title || "Untitled", "", "page", q.id) + '<span class="bd-of-ud"><button class="bd-of-mini" data-do="post-up" data-v="' + q.id + '"' + (i ? "" : " disabled") + ' aria-label="Move up">↑</button><button class="bd-of-mini" data-do="post-down" data-v="' + q.id + '"' + (i < list.length - 1 ? "" : " disabled") + ' aria-label="Move down">↓</button></span></div>';
});
h += '<button class="bd-of-add" data-do="add-post">+ Post</button></div>';
return h;
}

/* SCREEN 2: ONE PAGE */
function field(label, html) { return '<label class="bd-of-field"><span class="bd-of-label">' + esc(label) + "</span>" + html + "</label>"; }
function input(path, v, ph) { return '<input class="bd-of-in" data-set="' + path + '" value="' + esc(v) + '" placeholder="' + esc(ph || "") + '">'; }
function blockView(p, e, i, n) {
var t = e.type;
var head = '<div class="bd-of-bhead"><span class="bd-of-bname">' + esc(NAMES[t] || t) + '</span><span class="bd-of-ud"><button class="bd-of-mini" data-do="el-up" data-v="' + e.id + '"' + (i ? "" : " disabled") + ' aria-label="Move up">↑</button><button class="bd-of-mini" data-do="el-down" data-v="' + e.id + '"' + (i < n - 1 ? "" : " disabled") + ' aria-label="Move down">↓</button>' + (U.confirm === "el:" + e.id ? '<button class="bd-of-mini is-warn" data-do="el-del-yes" data-v="' + e.id + '">Remove</button><button class="bd-of-mini" data-do="no">Keep</button>' : '<button class="bd-of-mini" data-do="ask" data-v="el:' + e.id + '" aria-label="Remove this block">✕</button>') + "</span></div>";
var b = "";
if (t === "text" || t === "quote") {
b = '<div class="bd-of-tools"><button class="bd-of-mini" data-cmd="bold" aria-label="Bold"><b>B</b></button><button class="bd-of-mini" data-cmd="italic" aria-label="Italic"><i>I</i></button></div><div class="bd-of-text" contenteditable="true" data-text="' + e.id + '">' + (e.props.html || "") + "</div>";
} else if (t === "image") {
var src = e.props.file || e.props.assetId ? E.imgSrc(e.props, "edit") : "";
b = (src ? '<img class="bd-of-thumb is-one" src="' + esc(src) + '" alt="">' : '<div class="bd-of-empty">No image yet</div>') + '<button class="bd-of-btn" data-do="pick" data-v="' + e.id + '">' + (src ? "Replace the image" : "Choose an image") + "</button>" + field("Caption", input("el." + e.id + ".caption", e.props.caption || "")) + field("Description for people who cannot see it", input("el." + e.id + ".alt", e.props.alt || ""));
} else if (t === "gallery") {
b = '<div class="bd-of-strip">' + (e.props.items || []).map(function (it) {
return '<span class="bd-of-cell"><img class="bd-of-thumb" src="' + esc(E.imgSrc(it, "edit")) + '" alt=""><button class="bd-of-mini bd-of-x" data-do="item-del" data-v="' + e.id + "|" + it.id + '" aria-label="Remove this image">✕</button></span>';
}).join("") + '</div><button class="bd-of-btn" data-do="pick" data-v="' + e.id + '">Add images</button>';
} else if (t === "embed") {
b = field("Video address (Vimeo or YouTube link)", input("el." + e.id + ".url", e.props.url || "", "https://vimeo.com/…")) + field("Name of the video", input("el." + e.id + ".title", e.props.title || ""));
} else {
b = '<p class="bd-of-note">' + esc(AUTO[t] || "Edit this in the full office.") + "</p>";
}
return '<div class="bd-of-block">' + head + b + "</div>";
}
function pageView() {
var p = page(U.pageId);
if (!p) { U.view = "pages"; return pagesView(); }
var blog = p.parent ? page(p.parent) : null;
var back = blog ? '<button class="bd-of-crumb" data-do="posts" data-v="' + blog.id + '">‹ ' + esc(nameOf(blog)) + "</button>" : isBlog(p) ? '<button class="bd-of-crumb" data-do="posts" data-v="' + p.id + '">‹ ' + esc(nameOf(p)) + "</button>" : '<button class="bd-of-crumb" data-do="home">‹ Pages</button>';
var k = sheetOfPage(p.id);
var where = blog ? "A post in " + nameOf(blog) + ". It opens underneath the sheets." : k > -1 ? "Lies on the sheet " + (sheets()[k].name || "") + "." : "Lies underneath, on no sheet.";
var h = back + '<h1 class="bd-of-h1">' + esc(nameOf(p)) + '</h1><p class="bd-of-note">' + esc(where) + "</p>";
if (!isFrame(p)) {
h += '<div class="bd-of-group">' + field("Name", input("page.title", p.title || "")) + (p.parent ? field("Heading on the card and the page", input("page.h1", p.h1 || "", p.title || "")) : "") + field("Short description (for Google and link previews)", input("page.desc", p.desc || "")) + "</div>";
}
h += '<div class="bd-of-ghead"><span>What is on this page</span></div>';
p.els.forEach(function (e, i) { h += blockView(p, e, i, p.els.length); });
if (!isFrame(p)) h += '<div class="bd-of-adds"><button class="bd-of-add" data-do="add-el" data-v="text">+ Text</button><button class="bd-of-add" data-do="add-el" data-v="image">+ Image</button><button class="bd-of-add" data-do="add-el" data-v="gallery">+ Images</button><button class="bd-of-add" data-do="add-el" data-v="embed">+ Video</button></div>';
var canDel = !isFrame(p) && !isBlog(p) && k < 0;
if (canDel) h += '<div class="bd-of-danger">' + (U.confirm === "page" ? '<span>Delete this page for good?</span><button class="bd-of-btn is-warn" data-do="page-del-yes">Delete</button><button class="bd-of-btn" data-do="no">Keep</button>' : '<button class="bd-of-link" data-do="ask" data-v="page">Delete this page</button>') + "</div>";
return h;
}

/* SCREEN 3: ONE SHEET */
function sheetView() {
var k = sheets()[U.sheet];
if (!k) { U.view = "pages"; return pagesView(); }
var pp = E.paperOf(k.alpha, k.blur, E.SHEET_DEFAULTS.alpha);
var plain = /^#[0-9a-f]{6}$/i.test(String(k.color || ""));
var h = '<button class="bd-of-crumb" data-do="home">‹ Pages</button><h1 class="bd-of-h1">Sheet · ' + esc(k.name || "") + '</h1><p class="bd-of-note">A sheet is one piece of paper that holds one or two pages.</p>';
h += '<div class="bd-of-group">' + field("Name", input("sheet.name", k.name || ""));
h += '<label class="bd-of-field"><span class="bd-of-label">Paper</span><input class="bd-of-range" type="range" min="0" max="100" step="1" value="' + pp.thick + '" data-paper="1" aria-label="Paper, from thin tracing paper to solid"><span class="bd-of-ends"><span>Thin tracing paper</span><span>Solid paper</span></span></label>';
h += plain ? field("Paper colour", '<input class="bd-of-color" type="color" data-set="sheet.color" value="' + esc(k.color) + '">') : '<p class="bd-of-note">This paper has a two-colour fade. Change it in the full office.</p>';
h += '</div><div class="bd-of-ghead"><span>Pages on this sheet</span></div><div class="bd-of-group">' + (k.pages || []).map(function (id) { return page(id) ? pageRow(page(id)) : ""; }).join("") + "</div>";
return h;
}

/* THE PREVIEW: THE REAL PAGE, BUILT BY THE ENGINE */
function previewPage() {
if (U.view === "page" && page(U.pageId)) return page(U.pageId);
if (U.view === "posts" && page(U.blogId)) return page(U.blogId);
if (U.view === "sheet" && sheets()[U.sheet]) { var k = sheets()[U.sheet]; return page(k.main) || page((k.pages || [])[0]); }
var home = P().order.map(page).filter(function (p) { return p && p.slug === "" && p.kind !== "pin"; })[0];
return home || page(P().order[0]);
}
function preview(now) {
clearTimeout(prevT);
prevT = setTimeout(function () {
var fr = $("bd-of-prev");
var p = previewPage();
if (!fr || !p) return;
var stage = $("bd-of-stage");
if (!stage.offsetWidth) return;
try {
var css = E.exportCSS();
var js = E.exportJS();
var doc = E.exportLayered(p, p.title + " — " + P().site.name);
var body = E.layerDoc(p, "view");
var keep = null;
try {
var fd = fr.contentDocument;
if (fd && fr.bdPage === p.id) { keep = []; fd.querySelectorAll(".bd-ly-content, .bd-ly-pane").forEach(function (x, i) { keep[i] = x.scrollTop; }); }
} catch (err) {}
window.__bdOfKeep = keep;
var back = "<script>try{var k=parent.__bdOfKeep;if(k){document.querySelectorAll(\".bd-ly-content, .bd-ly-pane\").forEach(function(x,i){if(k[i])x.scrollTop=k[i];});}}catch(e){}<\/script>";
fr.bdPage = p.id;
fr.srcdoc = doc.replace(/<link rel="stylesheet" href="\/assets\/bd.css">/, "<style>\n" + css.replace(/<\/style/gi, "<\\/style") + "\n</style>").replace(/<script src="\/assets\/bd.js" defer><\/script>/, "<script>window.BD_PREVIEW = true;<\/script>").replace(/<body([^>]*)>[\s\S]*<\/body>/, function (m, a) { return "<body" + a + ">\n" + body + "\n" + back + "\n<script>\n" + js.replace(/<\/script/gi, "<\\/script") + "\n<\/script>\n</body>"; });
} catch (err) {
fr.srcdoc = "<p style=\"font:14px sans-serif;padding:20px\">The preview could not be drawn.</p>";
}
fit();
}, now ? 30 : 500);
}
function fit() {
var fr = $("bd-of-prev");
var st = $("bd-of-stage");
if (!fr || !st || !st.offsetWidth) return;
var w = U.device === "phone" ? 390 : 1280;
var h = U.device === "phone" ? 780 : 800;
var sc = Math.min(1, st.clientWidth / w, st.clientHeight / h);
fr.style.width = w + "px";
fr.style.height = h + "px";
fr.style.transform = "scale(" + sc + ")";
fr.style.left = Math.max(0, (st.clientWidth - w * sc) / 2) + "px";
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
draw();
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
home: function () { U.view = "pages"; U.confirm = ""; draw(); },
page: function (v) { U.view = "page"; U.pageId = v; U.confirm = ""; E.S.pageId = v; E.S.sel = null; draw(); $("bd-of-edit").scrollTop = 0; },
posts: function (v) { U.view = "posts"; U.blogId = v; U.confirm = ""; draw(); $("bd-of-edit").scrollTop = 0; },
sheet: function (v) { U.view = "sheet"; U.sheet = +v; U.confirm = ""; draw(); $("bd-of-edit").scrollTop = 0; },
see: function () { U.see = !U.see; draw(); },
device: function (v) { U.device = v; draw(); },
undo: function () { E.doUndo(); draw(); },
ask: function (v) { U.confirm = v; draw(); },
no: function () { U.confirm = ""; draw(); },
publish: async function () {
if (U.busy) return;
U.busy = "Publishing…";
status();
try { await E.publish(); } catch (err) {}
U.busy = "";
draw();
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
if (parent) { U.view = "posts"; U.blogId = parent; }
else U.view = "pages";
draw();
},
"add-el": function (v) {
var p = page(U.pageId);
var d = E.elDefaults(v);
var el = { id: E.uid(), type: v, d: { x: 0, y: E.bottomOf(p, "d") + (p.els.length ? 3 : 0), w: Math.min(d.w, P().site.cols), h: d.h }, m: null, props: d.props };
if (v === "text") el.props.html = "<p>Write here.</p>";
/* A POST ENDS WITH ITS ARROWS: NEW BLOCKS GO BEFORE THEM, IN THE SAME COLUMN AS THE BLOCK ABOVE */
var at = p.els.length;
while (at > 0 && p.els[at - 1].type === "pager") at--;
if (E.nCols(p) > 1) el.col = at > 0 ? E.colOf(p.els[at - 1], p) : 1;
change(function () { p.els.splice(at, 0, el); });
},
"el-up": function (v) { E.S.pageId = U.pageId; E.S.sel = v; E.moveEl(-1); E.S.sel = null; draw(); preview(); },
"el-down": function (v) { E.S.pageId = U.pageId; E.S.sel = v; E.moveEl(1); E.S.sel = null; draw(); preview(); },
"el-del-yes": function (v) {
var p = page(U.pageId);
U.confirm = "";
change(function () { p.els = p.els.filter(function (x) { return x.id !== v; }); });
},
"item-del": function (v) {
var a = v.split("|");
var e = page(U.pageId).els.filter(function (x) { return x.id === a[0]; })[0];
if (e) change(function () { e.props.items = e.props.items.filter(function (it) { return it.id !== a[1]; }); });
},
pick: function (v) {
var f = $("bd-of-file");
var e = page(U.pageId).els.filter(function (x) { return x.id === v; })[0];
f.multiple = !!e && e.type === "gallery";
f.bdEl = v;
f.click();
}
};
document.addEventListener("click", function (ev) {
var c = ev.target.closest("[data-cmd]");
if (c) { ev.preventDefault(); document.execCommand(c.getAttribute("data-cmd")); return; }
var b = ev.target.closest("[data-do]");
if (!b || b.disabled) return;
var f = DO[b.getAttribute("data-do")];
if (f) f(b.getAttribute("data-v"));
});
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
typeT = setTimeout(function () { E.changed(); snapped = ""; status(); preview(); }, 450);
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
else if (t.hasAttribute("data-text")) typed("text:" + t.getAttribute("data-text"), function () {
var e = page(U.pageId).els.filter(function (x) { return x.id === t.getAttribute("data-text"); })[0];
if (e) e.props.html = E.cleanHTML ? E.cleanHTML(t.innerHTML) : t.innerHTML;
});
});
document.addEventListener("change", function (ev) {
var t = ev.target;
if (t.id !== "bd-of-file") return;
var files = Array.prototype.slice.call(t.files || []);
var el = t.bdEl;
t.value = "";
addImages(el, files);
});
document.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && ev.target.id === "bd-of-key") DO.key(); });
window.addEventListener("resize", fit);
boot();
})();
