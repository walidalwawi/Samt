/* OFFICE NOTES (1 Dec) · Walid writes notes on the office itself, for Claude
Notes button beside Undo · Notes on → a black bar over the map: + Add a note / the count (opens the list) / Done
+ then ONE tap anywhere (pages, map, tools, inside a real page) pins a note there instead of acting; a drag still scrolls
each note keeps where it was (site, view, device, the path, the tapped element, the page / block inside a frame) so Claude finds it without a screenshot
saved in GitHub: walidalwawi/samt, branch "notes", office-notes.json (one list for both sites) · a save reads the file fresh and changes only its own note
Claude marks a note done and writes a reply in the same file · pins show only while Notes is on, on the screen where they were made */
(function () {
/* STYLES (zero indent, one property per line; here so the notes stay one file) */
var CSS = "/* NOTES */\n#bd-nt[hidden] {\ndisplay: none;\n}\n.bd-nt-bar {\nposition: fixed;\nz-index: 9000;\nleft: 50%;\nbottom: 16px;\ntransform: translateX(-50%);\ndisplay: flex;\nalign-items: center;\ngap: 6px;\npadding: 6px;\nbackground: var(--of-ink);\ncolor: #fff;\nborder-radius: 99px;\nfont: 500 13px/1 Inter, system-ui, sans-serif;\nbox-shadow: 0 6px 24px rgba(0, 0, 0, 0.18);\n}\n.bd-nt-bar button {\nmin-height: 36px;\npadding: 0 14px;\nborder: 0;\nborder-radius: 99px;\nbackground: transparent;\ncolor: #fff;\nfont: inherit;\ncursor: pointer;\n}\n.bd-nt-bar .bd-nt-plus,\n.bd-nt-bar .is-on {\nbackground: var(--of-red);\n}\n.bd-nt-bar .bd-nt-done {\nbackground: rgba(255, 255, 255, 0.14);\n}\n.bd-nt-msg {\npadding: 0 6px;\ncolor: rgba(255, 255, 255, 0.7);\nwhite-space: nowrap;\n}\n.bd-nt-msg:empty {\ndisplay: none;\n}\n.bd-nt-list {\nposition: fixed;\nz-index: 9000;\nleft: 50%;\nbottom: 68px;\ntransform: translateX(-50%);\nwidth: min(420px, calc(100vw - 16px));\nmax-height: 60vh;\noverflow: auto;\npadding: 8px;\nbackground: var(--of-card);\nborder: 1px solid var(--of-line);\nborder-radius: 12px;\nbox-shadow: 0 10px 30px rgba(0, 0, 0, 0.14);\nfont: 13px/1.4 Inter, system-ui, sans-serif;\n}\n.bd-nt-row {\ndisplay: flex;\ngap: 10px;\nwidth: 100%;\npadding: 10px;\nborder: 0;\nborder-radius: 8px;\nbackground: transparent;\ncolor: var(--of-ink);\nfont: inherit;\ntext-align: left;\ncursor: pointer;\n}\nbutton.bd-nt-row:hover {\nbackground: var(--of-hover);\n}\n.bd-nt-row b {\nflex: 0 0 24px;\nheight: 24px;\nborder-radius: 99px;\nbackground: var(--of-red);\ncolor: #fff;\nfont-size: 12px;\nline-height: 24px;\ntext-align: center;\n}\n.bd-nt-row span {\ndisplay: flex;\nflex-direction: column;\ngap: 2px;\n}\n.bd-nt-row i,\n.bd-nt-row em {\ncolor: var(--of-mute);\nfont-size: 11px;\nfont-style: normal;\n}\n.bd-nt-row em {\ncolor: var(--of-ink);\n}\n.bd-nt-row.is-done b {\nbackground: var(--of-faint);\ncolor: var(--of-ink);\n}\n.bd-nt-row.is-done span {\ncolor: var(--of-mute);\n}\n.bd-nt-h,\n.bd-nt-empty {\nmargin: 8px 10px 4px;\ncolor: var(--of-mute);\nfont-size: 11px;\n}\n.bd-nt-pin {\nposition: fixed;\nz-index: 8990;\nwidth: 26px;\nheight: 26px;\nmargin: -13px 0 0 -13px;\npadding: 0;\nborder: 2px solid #fff;\nborder-radius: 99px;\nbackground: var(--of-red);\ncolor: #fff;\nfont: 600 11px/22px Inter, system-ui, sans-serif;\nbox-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);\ncursor: pointer;\n}\n.bd-nt-pin.is-draft {\nbackground: var(--of-ink);\n}\n.bd-nt-box {\nposition: fixed;\nz-index: 9010;\nwidth: 320px;\npadding: 12px;\nbackground: var(--of-card);\nborder: 1px solid var(--of-line);\nborder-radius: 12px;\nbox-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);\nfont: 13px/1.4 Inter, system-ui, sans-serif;\n}\n.bd-nt-t {\nmargin: 0;\nfont-weight: 600;\n}\n.bd-nt-w {\nmargin: 2px 0 8px;\ncolor: var(--of-mute);\nfont-size: 11px;\n}\n.bd-nt-box textarea {\nwidth: 100%;\npadding: 8px;\nborder: 1px solid var(--of-line);\nborder-radius: 8px;\nfont: 16px/1.4 Inter, system-ui, sans-serif;\nresize: vertical;\n}\n.bd-nt-acts {\ndisplay: flex;\ngap: 6px;\nmargin-top: 8px;\n}\n.bd-nt-acts span {\nflex: 1;\n}\n.bd-nt-acts button {\nmin-height: 36px;\npadding: 0 14px;\nborder: 1px solid var(--of-line);\nborder-radius: 99px;\nbackground: var(--of-card);\ncolor: var(--of-ink);\nfont: inherit;\ncursor: pointer;\n}\n.bd-nt-acts .is-main {\nborder-color: var(--of-ink);\nbackground: var(--of-ink);\ncolor: #fff;\n}\n.bd-nt-acts .bd-nt-del {\ncolor: var(--of-red);\n}\n.bd-nt-btn {\nposition: relative;\noverflow: visible;\n}\n.bd-nt-c {\nposition: absolute;\ntop: -7px;\nright: -7px;\nmin-width: 18px;\nheight: 18px;\nmargin: 0;\npadding: 0 5px;\nbox-sizing: border-box;\nborder-radius: 99px;\nbackground: var(--of-red);\ncolor: #fff;\nfont-size: 11px;\nfont-weight: 500;\nline-height: 18px;\ntext-align: center;\npointer-events: none;\n}\n.bd-nt-btn.is-on {\nbackground: var(--of-ink);\ncolor: #fff;\n}\nhtml.is-noting body,\nhtml.is-noting iframe {\ncursor: crosshair;\n}\n";
var st = document.createElement("style"); st.id = "bd-nt-css"; st.textContent = CSS; document.head.appendChild(st);
var REPO = "https://api.github.com/repos/walidalwawi/Samt";
var BRANCH = "notes";
var FILE = "office-notes.json";
var NT = { on: false, armed: false, doc: null, sha: "", box: null, list: false, busy: false, msg: "", swallow: 0, p: null };
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function key() { try { return localStorage.getItem("bd-gh-key") || ""; } catch (e) { return ""; } }
function siteNow() { var s = ""; try { s = localStorage.getItem("bd-site-current") || ""; } catch (e) {} return s || window.BD_HOST || ""; }
function ui(t) { return !!(t && t.closest && t.closest(".bd-nt-ui")); }

/* STORAGE */
function gh(method, url, body) {
return fetch(REPO + url, { method: method, cache: "no-store", headers: { "Authorization": "Bearer " + key(), "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.message || "HTTP " + r.status); e.status = r.status; throw e; } return j; });
});
}
function b64(s) { return btoa(unescape(encodeURIComponent(s))); }
function unb64(s) { return decodeURIComponent(escape(atob(String(s).replace(/\n/g, "")))); }
function blank() { return { v: 1, next: 1, items: [] }; }
function branch() {
return gh("GET", "/git/ref/heads/" + BRANCH).catch(function (e) {
if (e.status !== 404) throw e;
return gh("GET", "/git/ref/heads/main").then(function (m) { return gh("POST", "/git/refs", { ref: "refs/heads/" + BRANCH, sha: m.object.sha }); });
});
}
function fetchDoc() {
return gh("GET", "/contents/" + FILE + "?ref=" + BRANCH).then(function (j) {
var d; try { d = JSON.parse(unb64(j.content || "")); } catch (e) { d = blank(); }
if (!d || !Array.isArray(d.items)) d = blank();
d.next = Math.max(d.next || 1, d.items.reduce(function (m, i) { return Math.max(m, i.n || 0); }, 0) + 1);
return { doc: d, sha: j.sha };
}, function (e) { if (e.status === 404) return branch().then(function () { return { doc: blank(), sha: "" }; }); throw e; });
}
function load() {
if (!key()) return Promise.resolve();
return fetchDoc().then(function (r) { NT.doc = r.doc; NT.sha = r.sha; draw(); }, function () { say("Notes could not be read"); });
}
function mutate(fn, msg, tries) {
if (!key()) { say("Add your GitHub key first"); return Promise.resolve(false); }
if (NT.busy) return Promise.resolve(false);
NT.busy = true; say("Saving…");
return fetchDoc().then(function (r) {
if (fn(r.doc) === false) { NT.busy = false; say(""); return false; }
var body = { message: msg + " (office note)", content: b64(JSON.stringify(r.doc, null, 1) + "\n"), branch: BRANCH };
if (r.sha) body.sha = r.sha;
return gh("PUT", "/contents/" + FILE, body).then(function (j) { NT.busy = false; NT.doc = r.doc; NT.sha = j.content && j.content.sha || ""; say(msg); return true; });
}).catch(function (e) {
NT.busy = false;
if (e.status === 409 && !tries) return mutate(fn, msg, 1);
say("Not saved · " + (e.message || "no connection"));
return false;
});
}
function doc() { return NT.doc || (NT.doc = blank()); }
function openList() { return doc().items.filter(function (i) { return i.status !== "done"; }).sort(function (a, b) { return a.n - b.n; }); }
function doneList() { return doc().items.filter(function (i) { return i.status === "done"; }).sort(function (a, b) { return String(b.doneAt || b.at).localeCompare(String(a.doneAt || a.at)); }).slice(0, 8); }
function byN(n) { return doc().items.filter(function (i) { return i.n === n; })[0] || null; }

/* WHERE · everything Claude needs to find the thing */
var AREAS = [["#bd-of-side", "pages"], ["#bd-of-head", "map bar"], ["#bd-of-map", "map"], ["#bd-of-acts", "top of tools"], ["#bd-of-tools", "tools"]];
function txt(t) {
var s = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) ? (t.getAttribute("aria-label") || t.getAttribute("placeholder") || t.value || t.type || "") : ((t.innerText || t.textContent || "").trim() || t.getAttribute("aria-label") || t.getAttribute("title") || "");
return String(s).replace(/\s+/g, " ").trim().slice(0, 70);
}
function elInfo(t, d) {
var b = t.closest("[data-do],[data-set],[data-cmd],button,a,input,select,textarea,label") || t;
var field = b.closest(".bd-of-f");
var lab = field && field.querySelector(".bd-of-fl, label, .bd-of-lab");
return { tag: b.tagName, text: txt(b), do: b.getAttribute("data-do") || b.getAttribute("data-set") || b.getAttribute("data-cmd") || "", v: b.getAttribute("data-v") || "", cls: String(b.className || "").split(/\s+/).slice(0, 5).join(" "), field: lab ? txt(lab) : "" };
}
function ctx(t, x, y, fr) {
var app = $("bd-of-app"), m = /is-(explode|flat|isolate|window)/.exec(app ? app.className : ""), dev = document.querySelector('[data-do=device].is-on');
var crumbs = [].slice.call(document.querySelectorAll("#bd-of-tabs .bd-of-cr")).map(function (c) { return (c.classList.contains("is-on") ? "[" : "") + txt(c) + (c.classList.contains("is-on") ? "]" : ""); }).filter(Boolean);
var host = fr || t, area = "office", root = null;
for (var i = 0; i < AREAS.length; i++) { var r0 = host.closest(AREAS[i][0]); if (r0) { area = AREAS[i][1]; root = r0; break; } }
var n = { site: siteNow(), view: m ? m[1] : "", device: dev ? txt(dev).toLowerCase() : "", path: crumbs.join(" › "), area: area, el: elInfo(t) };
if (fr) {
var blk = t.closest("[data-of], [data-el], [data-id], [class*='bd-e-']");
n.frame = { sheet: fr.getAttribute("data-k") || "", page: fr.getAttribute("data-p") || "", title: fr.title || "", block: blk ? (blk.getAttribute("data-of") || blk.getAttribute("data-el") || "") : "", blockCls: blk ? String(blk.className || "").split(/\s+/).slice(0, 4).join(" ") : "" };
}
var rr = root ? root.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
n.anchor = root ? AREAS.filter(function (a) { return a[1] === area; })[0][0] : "";
n.px = rr.width ? Math.round((x - rr.left) / rr.width * 1000) / 10 : 50;
n.py = rr.height ? Math.round((y - rr.top) / rr.height * 1000) / 10 : 50;
n.where = [n.site, n.view, n.device, n.path, (n.frame ? "on the page " + (n.frame.title || n.frame.page) : n.area) + (n.el.text ? " · " + n.el.text.slice(0, 40) : "")].filter(Boolean).join(" · ");
var coarse = matchMedia("(pointer:coarse)").matches;
n.dev = innerWidth < 760 ? "phone" : coarse ? "ipad" : "desktop";
n.vw = innerWidth; n.vh = innerHeight;
var sc = document.querySelector('script[src*="office.js"]'), mv = sc && /v=(\d+)/.exec(sc.getAttribute("src"));
n.office = mv ? mv[1] : "";
n.at = new Date().toISOString(); n.status = "open"; n.reply = "";
return n;
}

/* DRAW */
function layer() {
var L = $("bd-nt");
if (!L) { L = document.createElement("div"); L.id = "bd-nt"; L.className = "bd-nt-ui"; L.innerHTML = '<div class="bd-nt-bar" id="bd-nt-bar"></div><div class="bd-nt-list" id="bd-nt-list" hidden></div><div class="bd-nt-pins" id="bd-nt-pins"></div><div class="bd-nt-box" id="bd-nt-box" hidden></div>'; document.body.appendChild(L); }
return L;
}
function say(m) { NT.msg = m; var s = $("bd-nt-msg"); if (s) s.textContent = m || (NT.armed ? "Tap where the note goes" : ""); }
function btn() {
var acts = $("bd-of-acts"), b = $("bd-nt-btn");
if (!acts) return;
var host = acts.querySelector(".bd-of-btns") || acts;
if (b && b.parentNode === host) { sync(b); return; }
b = document.createElement("button");
b.id = "bd-nt-btn"; b.className = "bd-of-chip is-quiet bd-of-icon bd-nt-ui bd-nt-btn"; b.setAttribute("data-nt", "toggle");
host.insertBefore(b, host.firstChild);
sync(b);
}
function sync(b) { var c = openList().length; b.classList.toggle("is-on", NT.on); b.setAttribute("aria-label", "Notes"); b.title = "Notes"; b.innerHTML = '<span class="bd-of-ic" aria-hidden="true">sticky_note_2</span>' + (c ? '<span class="bd-nt-c">' + c + "</span>" : ""); }
function draw() {
var L = layer();
document.documentElement.classList.toggle("is-notes", NT.on);
document.documentElement.classList.toggle("is-noting", NT.on && NT.armed);
btn();
L.hidden = !NT.on;
if (!NT.on) { pins(); return; }
var c = openList().length;
$("bd-nt-bar").innerHTML = '<button class="bd-nt-plus' + (NT.armed ? " is-on" : "") + '" data-nt="plus" aria-pressed="' + NT.armed + '">' + (NT.armed ? "Stop adding" : "+ Add a note") + '</button><span class="bd-nt-msg" id="bd-nt-msg"></span><button class="bd-nt-count' + (NT.list ? " is-on" : "") + '" data-nt="list">' + c + " open</button><button class=\"bd-nt-done\" data-nt=\"off\">Done</button>";
say(NT.msg);
var ls = $("bd-nt-list");
ls.hidden = !NT.list;
if (NT.list) {
var o = openList(), d = doneList();
ls.innerHTML = (o.length ? o.map(function (n) { return '<button class="bd-nt-row" data-nt="edit" data-n="' + n.n + '"><b>' + n.n + "</b><span>" + esc(n.text) + "<i>" + esc(n.where || "") + "</i></span></button>"; }).join("") : '<p class="bd-nt-empty">No open notes</p>') + (d.length ? '<p class="bd-nt-h">Done</p>' + d.map(function (n) { return '<div class="bd-nt-row is-done"><b>' + n.n + "</b><span>" + esc(n.text) + (n.reply ? '<em>' + esc(n.reply) + "</em>" : "") + "</span></div>"; }).join("") : "");
}
var bx = $("bd-nt-box");
bx.hidden = !NT.box;
if (NT.box) {
var b = NT.box, up = b.y > innerHeight * 0.55;
bx.style.left = Math.round(Math.max(8, Math.min(innerWidth - 328, b.x - 160))) + "px";
bx.style.top = up ? "" : Math.round(Math.min(innerHeight - 220, b.y + 18)) + "px";
bx.style.bottom = up ? Math.round(innerHeight - b.y + 18) + "px" : "";
bx.innerHTML = '<p class="bd-nt-t">' + (b.mode === "new" ? "New note" : "Note " + b.n) + '</p><p class="bd-nt-w">' + esc(b.ctx.where || "") + '</p><textarea id="bd-nt-text" rows="4" aria-label="Note">' + esc(b.text || "") + '</textarea><div class="bd-nt-acts">' + (b.mode === "edit" ? '<button class="bd-nt-del" data-nt="del">' + (b.sure ? "Delete it" : "Delete") + "</button>" : "") + '<span></span><button data-nt="cancel">Cancel</button><button class="is-main" data-nt="save">Save</button></div>';
}
pins();
}
function spot(n) {
if (!n.anchor || n.site !== siteNow()) return null;
var app = $("bd-of-app");
if (n.view && app && !app.classList.contains("is-" + n.view)) return null;
var on = document.querySelector("#bd-of-tabs .bd-of-cr.is-on"), want = /\[([^\]]*)\]/.exec(n.path || "");
if (want && on && txt(on) !== want[1]) return null;
var el = document.querySelector(n.anchor);
if (!el || !el.getClientRects().length) return null;
var r = el.getBoundingClientRect();
return { x: r.left + r.width * n.px / 100, y: r.top + r.height * n.py / 100 };
}
function pins() {
var h = $("bd-nt-pins");
if (!h) return;
if (!NT.on) { h.innerHTML = ""; return; }
var list = openList().map(function (n) { return { n: n.n, s: spot(n) }; });
if (NT.box && NT.box.mode === "new") list.push({ n: "+", s: { x: NT.box.x, y: NT.box.y } });
h.innerHTML = list.filter(function (p) { return p.s; }).map(function (p) { return '<button class="bd-nt-pin' + (p.n === "+" ? " is-draft" : "") + '" data-nt="' + (p.n === "+" ? "" : "edit") + '" data-n="' + p.n + '" style="left:' + Math.round(p.s.x) + "px;top:" + Math.round(p.s.y) + 'px">' + p.n + "</button>"; }).join("");
}
function focusBox() { var t = $("bd-nt-text"); if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } } }
function openBox(b) { NT.box = b; NT.armed = false; NT.list = false; NT.openAt = Date.now(); draw(); focusBox(); }

/* ACTIONS */
var A = {
toggle: function () { NT.on = !NT.on; NT.armed = false; NT.box = null; NT.list = false; NT.msg = ""; draw(); if (NT.on) load(); },
off: function () { NT.on = false; NT.armed = false; NT.box = null; NT.list = false; draw(); },
plus: function () { if (NT.box) return; NT.armed = !NT.armed; NT.list = false; NT.msg = ""; frames(); draw(); },
list: function () { NT.list = !NT.list; NT.box = null; NT.armed = false; draw(); },
cancel: function () { NT.box = null; draw(); },
edit: function (el) { var n = byN(+el.getAttribute("data-n")); if (!n) return; var s = spot(n); openBox({ mode: "edit", n: n.n, ctx: n, x: s ? s.x : innerWidth / 2, y: s ? s.y : 120, text: n.text }); },
del: function () {
var b = NT.box; if (!b) return;
if (!b.sure) { b.sure = true; b.text = ($("bd-nt-text") || {}).value || b.text; draw(); return; }
mutate(function (d) { d.items = d.items.filter(function (i) { return i.n !== b.n; }); }, "Note " + b.n + " deleted").then(function (ok) { if (ok) { NT.box = null; draw(); } });
},
save: function () {
var b = NT.box, text = (($("bd-nt-text") || {}).value || "").trim();
if (!b) return;
if (!text) { say("Write the note first"); return; }
if (b.mode === "new") mutate(function (d) { var it = Object.assign({ n: d.next++, text: text }, b.ctx); b.n = it.n; d.items.push(it); }, "Note saved").then(function (ok) { if (ok) { say("Note " + b.n + " saved"); NT.box = null; draw(); } });
else mutate(function (d) { var it = d.items.filter(function (i) { return i.n === b.n; })[0]; if (!it) return false; it.text = text; it.edited = new Date().toISOString(); }, "Note " + b.n + " saved").then(function (ok) { if (ok) { NT.box = null; draw(); } });
}
};
document.addEventListener("click", function (e) {
var el = e.target.closest && e.target.closest("[data-nt]");
if (!el || !A[el.getAttribute("data-nt")]) return;
e.preventDefault(); e.stopImmediatePropagation();
A[el.getAttribute("data-nt")](el);
}, true);
document.addEventListener("input", function (e) { if (e.target.id === "bd-nt-text" && NT.box) NT.box.text = e.target.value; }, true);
document.addEventListener("keydown", function (e) {
if (e.target.id !== "bd-nt-text") return;
if (e.key === "Escape") { e.stopPropagation(); A.cancel(); }
else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); A.save(); }
}, true);

/* THE TAP THAT PLACES A NOTE · a still, quick press; it is held back so nothing under it acts · a drag still scrolls */
function hold() { return NT.on && (NT.armed || Date.now() - NT.swallow < 600); }
function guard(e, fr) {
if (!hold() || ui(e.target)) return;
var x = e.clientX, y = e.clientY;
if (fr) { var r = fr.getBoundingClientRect(), s = fr.offsetWidth ? r.width / fr.offsetWidth : 1; x = r.left + x * s; y = r.top + y * s; }
if (e.type === "pointerdown") NT.p = NT.armed && e.isPrimary !== false && (e.pointerType !== "mouse" || e.button === 0) ? { id: e.pointerId, x: x, y: y, t: Date.now(), el: e.target, fr: fr || null, moved: false } : null;
else if (e.type === "pointermove") { if (NT.p && NT.p.id === e.pointerId && Math.hypot(x - NT.p.x, y - NT.p.y) > 10) NT.p.moved = true; return; }
else if (e.type === "pointercancel") { NT.p = null; return; }
else if (e.type === "pointerup") {
var p = NT.p; NT.p = null;
if (p && NT.armed && p.id === e.pointerId && !p.moved && Date.now() - p.t < 800) { NT.swallow = Date.now(); openBox({ mode: "new", ctx: ctx(p.el, p.x, p.y, p.fr), x: p.x, y: p.y, text: "" }); }
}
if (e.type === "pointermove") return;
if (e.type === "mousedown" || e.type === "touchend") e.preventDefault();
e.stopImmediatePropagation();
}
var EVS = ["pointerdown", "pointerup", "pointercancel", "mousedown", "mouseup", "touchend", "dblclick"];
EVS.forEach(function (t) { window.addEventListener(t, function (e) { guard(e, null); }, true); });
window.addEventListener("pointermove", function (e) { guard(e, null); }, true);
window.addEventListener("click", function (e) {
if (!NT.on || ui(e.target)) return;
if (!hold()) return;
e.preventDefault(); e.stopImmediatePropagation();
if (NT.box && Date.now() - NT.openAt < 900) focusBox();
}, true);
/* frames: the real pages on the map and in Window (not the hidden engine) */
function frames() {
[].slice.call(document.querySelectorAll("iframe")).forEach(function (fr) {
if (fr.id === "bd-of-engine") return;
var d; try { d = fr.contentWindow; } catch (e) { return; }
if (!d || !d.document || d.__bdNt) return;
d.__bdNt = true;
EVS.concat(["pointermove", "click", "touchstart"]).forEach(function (t) {
d.addEventListener(t, function (e) {
if (t === "click" || t === "touchstart") { if (hold()) { if (t === "click") e.preventDefault(); e.stopImmediatePropagation(); } return; }
guard(e, fr);
}, true);
});
});
}
window.bdNtBtn = btn;
setInterval(function () { if (NT.on) { frames(); btn(); } else btn(); }, 500);
var raf = 0;
function soon() { if (!NT.on || raf) return; raf = requestAnimationFrame(function () { raf = 0; pins(); }); }
window.addEventListener("scroll", soon, true);
window.addEventListener("resize", soon);
document.addEventListener("click", function () { if (NT.on) setTimeout(pins, 420); });
setInterval(function () { if (NT.on && !NT.box) pins(); }, 1200);
/* the count on the button, once the key is there */
setTimeout(function () { load(); }, 1500);
})();
