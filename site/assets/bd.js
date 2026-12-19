/* LAYERS */
function bdSheetPlan(K, f, prev) {
return K.map(function (k, n) {
var p = prev && prev[n];
var pane = p ? p.i : k.main || 0;
var cov = !k.covers || k.covers.indexOf(f.id) > -1 || k.panes.indexOf(f.id) > -1;
if (f.k === n) return { st: "open", i: f.i };
/* A SET: ITS CARDS COME IN AND GO OUT TOGETHER. ONE OF THEM OPENS, THE REST OF THE SET OPENS WITH IT */
if (k.set && f.k > -1 && K[f.k] && K[f.k].set === k.set) return { st: "open", i: pane };
if (k.pin > -1) return { st: "open", i: k.main };
/* A POST OPENS AND ITS STACK LIES ABOVE THIS SHEET IN THE ORDER: the post covers the sheet, the sheet stays as it was (only what lies above the stack steps away) */
if (f.k < 0 && f.par && (k.over || []).indexOf(f.par) > -1) return p ? { st: p.st, i: p.i } : { st: k.rest === "hidden" ? "hidden" : k.rest === "peek" ? "peek" : "open", i: pane };
/* "STRIP ONLY FOR ITS POSTS" (Walid, 1 Nov): A POST OF THIS SHEET'S BLOG OPENS → THE SHEET LEAVES A STRIP YOU CAN TAP TO COME BACK; ANY OTHER PAGE UNDERNEATH, OR A PAGE ON A SHEET BELOW IT (e.g. Commentary under Art) → IT SLIDES FULLY AWAY */
if (k.out === "posts" && (f.k < 0 || n < f.k) && k.rest !== "still") return { st: f.par && (k.bl || []).indexOf(f.par) > -1 ? "tuck" : "hidden", i: pane };
/* THE BLOG ANIMATION TOOL: A POST OF THIS SHEET'S BLOG OPENS UNDERNEATH, SO THE SHEET LEAVES TO THE CHOSEN SIDE */
if (k.pe && f.k < 0 && f.par && (k.blogs || []).indexOf(f.par) > -1) return { st: "hidden", i: pane };
/* A STILL SHEET BELOW THE PAGE THAT OPENS STAYS WHERE IT IS: THAT PAGE ALREADY LIES OVER IT */
/* A PAGE UNDERNEATH OPENS → EVERY SHEET THAT IS NOT PINNED STEPS AWAY, STILL ONES TOO (Walid, 1 Dec: a page he added underneath lay unseen under the Reading sheet) */
if (k.rest === "still") return { st: f.k < 0 ? "hidden" : cov || n > f.k ? "open" : "hidden", i: pane };
if (f.k > -1 && n > f.k && p) return { st: p.st, i: p.i };
if (!cov) return { st: "hidden", i: pane };
if (k.rest === "open") return { st: f.k < 0 || n < f.k ? "tuck" : "open", i: pane };
return { st: k.rest === "hidden" ? "hidden" : "peek", i: pane };
});
}
function bdLayers(doc, preview) {
var root = doc.getElementById("bd-ly");
if (!root) return;
/* ONE HEIGHT FOR EVERYTHING: --bd-vh = 1% OF THE SHEET FRAME AS IT REALLY IS ON THIS SCREEN */
var vhSync = function () {
var fh = root.getBoundingClientRect().height;
if (fh) doc.documentElement.style.setProperty("--bd-vh", Math.round(fh * 100) / 10000 + "px");
};
vhSync();
window.addEventListener("resize", vhSync);
if (window.visualViewport) window.visualViewport.addEventListener("resize", vhSync);
/* ?bd-debug IN THE ADDRESS: A BOX OF REAL MEASUREMENTS FROM THIS SCREEN (FOR A SCREENSHOT) */
if (/bd-debug/.test(String(window.location.href))) setTimeout(function () {
var R = function (e) { var r = e.getBoundingClientRect(); return Math.round(r.top) + "→" + Math.round(r.bottom) + " (" + Math.round(r.height) + ")"; };
var probe = doc.createElement("div");
probe.style.cssText = "position:fixed;top:0;left:0;width:1px;height:100vh;visibility:hidden;";
doc.body.appendChild(probe);
var L = ["inner " + window.innerWidth + "×" + window.innerHeight + " · 100vh " + Math.round(probe.getBoundingClientRect().height) + " · vv " + (window.visualViewport ? Math.round(window.visualViewport.height) + "@" + Math.round(window.visualViewport.offsetTop) : "-") + " · dpr " + window.devicePixelRatio, "frame " + R(root) + " · --bd-vh " + doc.documentElement.style.getPropertyValue("--bd-vh") + " · pins " + (root.getAttribute("style") || "").replace(/--bd-pin-/g, "").replace(/\s+/g, "")];
Array.prototype.forEach.call(root.querySelectorAll(".bd-ly-k"), function (k) {
L.push("SHEET " + k.getAttribute("data-k") + " " + R(k) + " " + (k.className.match(/is-st-\w+/) || [""])[0] + " " + (k.getAttribute("style") || "").replace(/\s+/g, "").slice(0, 40));
var t = k.querySelector(".bd-ly-track");
if (t) L.push(" track " + R(t) + " i=" + t.style.getPropertyValue("--i") + " " + getComputedStyle(t).transform.replace(/\s+/g, ""));
Array.prototype.forEach.call(k.querySelectorAll(".bd-ly-pane"), function (pn) {
var pp = pn.querySelector(".bd-ly-paper");
var pl = pn.querySelector(".bd-panel");
L.push(" pane " + pn.getAttribute("data-page") + " " + R(pn) + " pt" + getComputedStyle(pn).paddingTop + " | paper " + (pp ? R(pp) + " min" + getComputedStyle(pp).minHeight + " fx" + getComputedStyle(pp).flexGrow : "-") + " | panel " + (pl ? R(pl) : "-"));
});
var bl = k.querySelector(":scope > .bd-ly-blur");
if (bl) L.push(" blur " + R(bl) + " " + String(getComputedStyle(bl).clipPath).slice(0, 70));
});
var box = doc.createElement("pre");
box.style.cssText = "position:fixed;left:4px;right:4px;bottom:90px;z-index:2147483600;margin:0;padding:8px;background:#fff;color:#000;border:2px solid #f00;font:9px/1.35 ui-monospace,Menlo,monospace;white-space:pre-wrap;word-break:break-all;max-height:60vh;overflow:auto;";
box.textContent = L.join("\n");
doc.body.appendChild(box);
}, 2500);
var content = doc.getElementById("bd-ly-content");
var els = Array.prototype.slice.call(root.querySelectorAll(".bd-ly-k"));
var base = parseInt(root.getAttribute("data-dur"), 10) || 460;
var dur = base;
var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var siteTitle = doc.title.split(" — ").pop();
var master = root.getAttribute("data-trans") || "slide";
var home = root.getAttribute("data-home") || "";
var F = root.getAttribute("data-focus") || home;
var before = home;
var model = els.map(function (k) {
var c = k.getAttribute("data-covers");
var st = k.querySelector(".bd-ly-strip > .bd-panel");
return { el: k, e0: k.getAttribute("data-edge") || "left", em0: k.getAttribute("data-edge-m") || "top", pe: k.getAttribute("data-pe") || "", peM: k.getAttribute("data-pe-m") || "", blogs: (k.getAttribute("data-blogs") || "").split(" ").filter(Boolean), over: (k.getAttribute("data-over") || "").split(" ").filter(Boolean), out: k.getAttribute("data-out") || "", bl: (k.getAttribute("data-bl") || "").split(" ").filter(Boolean), rest: k.getAttribute("data-rest") || "open", main: parseInt(k.getAttribute(window.matchMedia("(max-width: 760px)").matches && k.hasAttribute("data-main-m") ? "data-main-m" : "data-main"), 10) || 0, pin: isNaN(parseInt(k.getAttribute(window.matchMedia("(max-width: 760px)").matches && k.hasAttribute("data-pin-m") ? "data-pin-m" : "data-pin"), 10)) ? -1 : parseInt(k.getAttribute(window.matchMedia("(max-width: 760px)").matches && k.hasAttribute("data-pin-m") ? "data-pin-m" : "data-pin"), 10), rev: k.hasAttribute("data-rev-m"), covers: c && c !== "all" ? c.split(",") : null, panes: Array.prototype.map.call(k.querySelectorAll(".bd-ly-pane"), function (p) { return p.getAttribute("data-page"); }), track: k.querySelector(".bd-ly-track"), strip: st ? (st.className.match(/\bbd-pg-(\S+)/) || [])[1] || "" : "" };
});
/* THE PHONE'S OWN PAGE ORDER: --i COUNTS PAGES AS THEY LIE (CSS order), THE PLAN COUNTS THEM IN THE MARKUP */
var vis = function (m, i) { return m.rev && window.matchMedia("(max-width: 760px)").matches ? m.panes.length - 1 - i : i; };
model.forEach(function (m) {
if (m.rev) m.track.style.setProperty("--i", vis(m, parseInt(m.track.style.getPropertyValue("--i"), 10) || 0));
});
model.forEach(function (m) {
if (m.pin < 0) return;
var kids = Array.prototype.slice.call(m.track.children);
var pinPane = kids[m.pin];
kids.forEach(function (pn, ix) {
if (ix === m.pin || pn.hasAttribute("data-own")) return;
pn.addEventListener("scroll", function () {
pinPane.style.setProperty("--k-sy", pn.scrollTop + "px");
pinPane.style.setProperty("--k-sx", pn.scrollLeft + "px");
}, { passive: true });
});
pinPane.addEventListener("wheel", function (e) {
var i = vis(m, parseInt(m.track.style.getPropertyValue("--i"), 10) || 0);
var pn = kids[i];
if (i !== m.pin && pn && !pn.hasAttribute("data-own")) pn.scrollBy(e.deltaX, e.deltaY);
}, { passive: true });
/* SAFARI ONLY SCROLLS A PANE THAT TAKES POINTER EVENTS: THE OTHER PANES TAKE THEM, CLIPPED TO THEIR PAPER, SO CLICKS AROUND THE PAPER STILL REACH WHAT LIES BENEATH */
m.hit = kids.filter(function (pn, ix) { return ix !== m.pin && getComputedStyle(pn).clipPath === "none"; });
m.hit.forEach(function (pn) {
pn.addEventListener("scroll", function () { hitClip(pn); }, { passive: true });
});
});
function hitClip(pn) {
var pp = pn.querySelector(".bd-ly-paper");
if (!pp) return;
pn.style.pointerEvents = "auto";
}
function hitAll() {
model.forEach(function (m) { (m.hit || []).forEach(hitClip); });
pinLen();
}
/* THE WIDTH A PAPER'S CONTENT NEEDS WHEN IT DOES NOT FIT: FROM ITS LEFTMOST TO ITS RIGHTMOST ELEMENT, PLUS THE PAPER'S OWN SPACE AROUND THE PANEL'S CONTENT BOX; 0 WHEN IT FITS */
function paperNeed(pp) {
var pn = pp.querySelector(".bd-panel") || pp;
var L = Infinity, R = -Infinity;
pn.querySelectorAll("*").forEach(function (e) {
var b = e.getBoundingClientRect();
if (!b.width && !b.height) return;
if (b.left < L) L = b.left;
if (b.right > R) R = b.right;
});
var pr = pp.getBoundingClientRect();
/* ONLY CONTENT THAT REALLY RUNS PAST THE PAPER'S EDGE ASKS FOR MORE; THEN IT GETS ITS OWN SPACE ON BOTH SIDES TOO */
if (!(R > L) || (R <= pr.right + 0.5 && L >= pr.left - 0.5)) return 0;
var cs = getComputedStyle(pn), nr = pn.getBoundingClientRect();
var cl = nr.left + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.paddingLeft) || 0);
var cr = nr.right - (parseFloat(cs.borderRightWidth) || 0) - (parseFloat(cs.paddingRight) || 0);
return Math.ceil(R - L + (cl - pr.left) + (pr.right - cr));
}
/* PAGES SIDE BY SIDE ON ONE SHEET END ON THE SAME LINE: EVERY PAPER IS AS LONG AS THE LONGEST PAGE AND GROWS WITH IT */
function pinLen() {
/* A PINNED STRIP IS AS BIG AS ITS PAGE REALLY IS (HEIGHT ON A VERTICAL SHEET, WIDTH ON A HORIZONTAL ONE): THE SHEET, THE OPEN PAGE AND EVERYTHING UNDER IT USE THAT, NOT THE DRAWN MARGIN ALONE */
var pg = { top: 0, bottom: 0, left: 0, right: 0 };
/* A TRACK THAT IS NOT A ROW ON THIS SCREEN KEEPS NO LINED-UP HEIGHTS FROM THE OTHER LAYOUT (a desktop row resized to a phone column kept its papers as tall as the longest page, so the menu strip covered the whole window) */
model.forEach(function (m) {
if (getComputedStyle(m.track).flexDirection === "row") return;
m.track.querySelectorAll(".bd-ly-pane > .bd-ly-paper").forEach(function (x) { if (x.style.minHeight) x.style.minHeight = ""; });
});
model.forEach(function (m) {
if (m.pin < 0) return;
var kid = m.track.children[m.pin];
var pp = kid && kid.querySelector(".bd-ly-paper");
if (!pp) return;
var col = getComputedStyle(m.track).flexDirection === "column";
var r = pp.getBoundingClientRect();
if (col) {
var h = Math.ceil(r.height);
m.el.style.setProperty("--k-pl", h + "px");
pg[m.pin === 0 ? "bottom" : "top"] += h;
} else {
/* SIDE BY SIDE: MEASURED AT ITS DRAWN WIDTH; WHEN ITS CONTENT NEEDS MORE (a nowrap menu on a narrow window), --k-pl = WHAT IT NEEDS, AT MOST THE WINDOW */
m.el.style.removeProperty("--k-pl");
var need = Math.min(paperNeed(pp), root.clientWidth || window.innerWidth);
if (need > pp.getBoundingClientRect().width + 1) m.el.style.setProperty("--k-pl", need + "px");
pg[m.pin === 0 ? "right" : "left"] += Math.ceil(pp.getBoundingClientRect().width);
}
});
["top", "bottom", "left", "right"].forEach(function (e) { root.style.setProperty("--bd-pin-" + e, pg[e] + "px"); });
model.forEach(function (m) {
if (getComputedStyle(m.track).flexDirection !== "row") return;
var kids = Array.prototype.slice.call(m.track.children);
var stay = false;
var pp = kids.filter(function (pn, ix) { return !(stay && ix === m.pin); }).map(function (pn) { return pn.querySelector(".bd-ly-paper"); }).filter(Boolean);
/* v286 (Walid: "the journal posts page doesn't scroll"): a card-like page scrolls inside its own paper; a lined-up height made that paper as long as the longest page beside it, so it had nothing left to scroll */
pp.forEach(function (x) { if (getComputedStyle(x).overflowY !== "visible") x.style.minHeight = ""; });
pp = pp.filter(function (x) { return getComputedStyle(x).overflowY === "visible"; });
if (stay && kids[m.pin] && kids[m.pin].querySelector(".bd-ly-paper")) kids[m.pin].querySelector(".bd-ly-paper").style.minHeight = "";
/* v299: a paper left alone in its row (the other became card-like) keeps no lined-up height from before; it was only cleared when two or more were left */
pp.forEach(function (x) { x.style.minHeight = ""; });
if (pp.length < 2) return;
/* THE BOTTOM EDGES LINE UP EVEN WHEN THE PAPERS START AT DIFFERENT HEIGHTS */
var top = pp.map(function (x) { var pn = x.parentNode; return x.getBoundingClientRect().top - pn.getBoundingClientRect().top + pn.scrollTop; });
var end = Math.max.apply(null, pp.map(function (x, n) { return top[n] + x.getBoundingClientRect().height; }));
pp.forEach(function (x, n) { x.style.minHeight = Math.ceil(end - top[n]) + "px"; });
});
}
/* ONE BLUR LAYER PER SHEET: CLIPPED TO THE UNION OF ITS PAPERS, SO THE SHEET IS ONE CONTINUOUS BLUR WITH NO JOIN BETWEEN ITS PAGES */
var blurs = model.map(function (m) {
var el = m.el.querySelector(":scope > .bd-ly-blur");
return el ? { k: m.el, el: el, papers: Array.prototype.slice.call(m.el.querySelectorAll(".bd-ly-pane > .bd-ly-paper")), d: "" } : null;
}).filter(Boolean);
function blurSync() {
blurs.forEach(function (b) {
var sr = b.k.getBoundingClientRect();
var d = "";
b.papers.forEach(function (pp) {
var r = pp.getBoundingClientRect();
/* A PAPER LONGER THAN ITS PANE IS CUT BY THE PANE (overflow), SO THE BLUR IS CUT THERE TOO. BEFORE, THE BLUR FOLLOWED THE WHOLE PAPER AND SMEARED WHAT LAY BELOW A PINNED STRIP (28 Nov) */
var rc = getComputedStyle(pp);
var rcN = function (s) { return parseFloat(rc.getPropertyValue("--bd-rc-" + s)) || 0; };
var x0 = r.left + rcN("l");
var y0 = r.top + rcN("t");
var x1 = r.right - rcN("r");
var y1 = r.bottom - rcN("b");
var cut = [0, 0, 0, 0];
var pn = pp.closest(".bd-ly-pane");
if (pn) {
var ps = getComputedStyle(pn);
var q = pn.getBoundingClientRect();
if (ps.overflowY !== "visible") {
if (q.top > y0) { y0 = q.top; cut[0] = 1; }
if (q.bottom < y1) { y1 = q.bottom; cut[2] = 1; }
}
if (ps.overflowX !== "visible") {
if (q.left > x0) { x0 = q.left; cut[3] = 1; }
if (q.right < x1) { x1 = q.right; cut[1] = 1; }
}
}
if (x1 - x0 < 0.5 || y1 - y0 < 0.5) return;
var x = Math.round((x0 - sr.left) * 10) / 10;
var y = Math.round((y0 - sr.top) * 10) / 10;
var w = Math.round((x1 - x0) * 10) / 10;
var h = Math.round((y1 - y0) * 10) / 10;
var cs = getComputedStyle(pp);
var v = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(function (z) { return parseFloat(z) || 0; });
if (cut[0] || cut[3]) v[0] = 0;
if (cut[0] || cut[1]) v[1] = 0;
if (cut[2] || cut[1]) v[2] = 0;
if (cut[2] || cut[3]) v[3] = 0;
var f = Math.min(1, w / ((v[0] + v[1]) || 1e9), w / ((v[3] + v[2]) || 1e9), h / ((v[0] + v[3]) || 1e9), h / ((v[1] + v[2]) || 1e9));
v = v.map(function (z) { return z * f; });
d += "M" + (x + v[0]) + " " + y + "H" + (x + w - v[1]) + "A" + v[1] + " " + v[1] + " 0 0 1 " + (x + w) + " " + (y + v[1]) + "V" + (y + h - v[2]) + "A" + v[2] + " " + v[2] + " 0 0 1 " + (x + w - v[2]) + " " + (y + h) + "H" + (x + v[3]) + "A" + v[3] + " " + v[3] + " 0 0 1 " + x + " " + (y + h - v[3]) + "V" + (y + v[0]) + "A" + v[0] + " " + v[0] + " 0 0 1 " + (x + v[0]) + " " + y + "Z";
});
if (d !== b.d) {
b.d = d;
b.el.style.clipPath = 'path("' + d + '")';
b.el.style.webkitClipPath = 'path("' + d + '")';
}
});
}
var blurUntil = 0;
var blurRaf = 0;
function blurTick() {
blurRaf = 0;
blurSync();
if (Date.now() < blurUntil) blurRaf = requestAnimationFrame(blurTick);
}
function blurKick(ms) {
if (!blurs.length) return;
blurUntil = Math.max(blurUntil, Date.now() + ms);
if (!blurRaf) blurRaf = requestAnimationFrame(blurTick);
}
if (blurs.length) {
root.addEventListener("scroll", function () { blurKick(160); }, true);
["transitionrun", "transitionstart", "transitionend"].forEach(function (t) { root.addEventListener(t, function () { blurKick(dur + 300); }, true); });
window.addEventListener("resize", function () { blurKick(300); });
window.addEventListener("load", function () { blurKick(1500); });
if (window.ResizeObserver) {
var rb = new ResizeObserver(function () { blurKick(300); });
blurs.forEach(function (b) { b.papers.forEach(function (x) { rb.observe(x); }); });
}
blurKick(1500);
}
hitAll();
if (window.ResizeObserver) {
var ro = new ResizeObserver(function () { pinLen(); });
model.forEach(function (m) { Array.prototype.forEach.call(m.track.querySelectorAll(".bd-ly-paper"), function (x) { ro.observe(x); }); });
}
window.addEventListener("resize", hitAll);
window.addEventListener("load", hitAll);
function onPage(m, st, i) {
m.el.style.removeProperty("--k-up");
var id = st === "peek" && m.strip ? m.strip : m.panes[i] || m.strip;
m.el.className = m.el.className.replace(/\bis-on-\S+/g, "").replace(/\s+/g, " ").trim() + (id ? " is-on-" + id : "");
}
var cur = model.map(function (m) {
return { st: (m.el.className.match(/\bis-st-([a-z]+)/) || [])[1] || "open", i: vis(m, parseInt(m.track.style.getPropertyValue("--i"), 10) || 0) };
});
function art(id) {
return content.querySelector('.bd-ly-art[data-id="' + id + '"]');
}
function pane(id) {
return root.querySelector('.bd-ly-pane[data-page="' + id + '"]');
}
function where(id) {
for (var n = 0; n < model.length; n++) {
var j = model[n].panes.indexOf(id);
if (j > -1) return { id: id, k: n, i: j };
}
return id && art(id) ? { id: id, k: -1, i: 0, par: art(id).getAttribute("data-parent") || "" } : null;
}
function kd(m) {
return parseInt(getComputedStyle(m.el).getPropertyValue("--k-dur"), 10) || dur;
}
function sizes() {
els.forEach(function (k) {
var sl = parseFloat(getComputedStyle(k).getPropertyValue("--k-sliver")) || 40;
if (k.offsetWidth) k.style.setProperty("--k-sqx", Math.max(0.01, sl / k.offsetWidth).toFixed(4));
if (k.offsetHeight) k.style.setProperty("--k-sqy", Math.max(0.01, sl / k.offsetHeight).toFixed(4));
});
}
sizes();
window.addEventListener("resize", sizes);
/* THE ONE SCROLL LINE, ON THE WINDOW'S RIGHT EDGE, FOR THE PAGE THAT IS SCROLLING */
var barEl = doc.getElementById("bd-ly-bar");
var thumb = barEl ? barEl.querySelector("i") : null;
function scroller() {
var f = where(F);
if (f && f.k > -1 && cur[f.k] && cur[f.k].st === "open") return model[f.k].el.querySelector(".bd-ly-pane.is-on");
return content;
}
function bar() {
if (!thumb) return;
var sc = scroller();
var h = root.clientHeight;
if (!sc || sc.scrollHeight <= sc.clientHeight + 1) {
barEl.classList.add("is-off");
return;
}
var th = Math.max(28, Math.round(h * sc.clientHeight / sc.scrollHeight));
var top = Math.round((h - th) * sc.scrollTop / (sc.scrollHeight - sc.clientHeight));
barEl.classList.remove("is-off");
thumb.style.setProperty("--bh", th + "px");
thumb.style.setProperty("--bt", top + "px");
}
if (thumb) {
var drag = null;
thumb.addEventListener("pointerdown", function (e) {
var sc = scroller();
drag = { y: e.clientY, t: sc.scrollTop, sc: sc };
thumb.setPointerCapture(e.pointerId);
e.preventDefault();
});
thumb.addEventListener("pointermove", function (e) {
if (!drag) return;
var h = root.clientHeight;
var th = Math.max(28, Math.round(h * drag.sc.clientHeight / drag.sc.scrollHeight));
drag.sc.scrollTop = drag.t + (e.clientY - drag.y) * (drag.sc.scrollHeight - drag.sc.clientHeight) / Math.max(1, h - th);
});
thumb.addEventListener("pointerup", function () { drag = null; });
thumb.addEventListener("pointercancel", function () { drag = null; });
root.addEventListener("scroll", bar, true);
window.addEventListener("resize", bar);
window.addEventListener("load", bar);
setTimeout(bar, 60);
}
/* A SHEET WITH A TOP MARGIN RISES FIRST: SCROLLING USES UP THE MARGIN (THE SHEET'S TOP EDGE CLIMBS), THEN THE PAGE SCROLLS INSIDE IT; BACK AT THE TOP THE MARGIN COMES BACK */
els.forEach(function (k) {
var tY = null;
function room() {
var v = getComputedStyle(k).getPropertyValue("--k-mt").trim();
if (!v) return 0;
var p = doc.createElement("div");
p.style.cssText = "position:absolute;visibility:hidden;width:0;height:" + v;
root.appendChild(p);
var h = p.offsetHeight;
root.removeChild(p);
return h > 0 ? h : 0;
}
function get() {
return parseFloat(k.style.getPropertyValue("--k-up")) || 0;
}
function put(v) {
k.classList.add("is-lift");
clearTimeout(k.bdLift);
k.bdLift = setTimeout(function () { k.classList.remove("is-lift"); }, 160);
k.style.setProperty("--k-up", v + "px");
}
function eat(e, d) {
if (!d || !k.classList.contains("is-st-open")) return false;
var pn = k.querySelector(".bd-ly-pane.is-on");
if (!pn || !pn.contains(e.target)) return false;
var m = room();
if (!m) return false;
var up = pn.scrollTop > 0 ? m : Math.min(get(), m);
if (d > 0 && up < m) {
var n = Math.min(m, up + d);
put(n);
pn.scrollTop += d - (n - up);
return true;
}
if (d < 0 && up > 0 && pn.scrollTop <= 0) {
put(Math.max(0, up + d));
return true;
}
return false;
}
k.addEventListener("wheel", function (e) {
if (eat(e, e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY) && e.cancelable) e.preventDefault();
}, { passive: false });
k.addEventListener("touchstart", function (e) {
tY = e.touches.length === 1 ? e.touches[0].clientY : null;
}, { passive: true });
k.addEventListener("touchmove", function (e) {
if (tY === null) return;
var y = e.touches[0].clientY;
var d = tY - y;
tY = y;
if (eat(e, d) && e.cancelable) e.preventDefault();
}, { passive: false });
k.addEventListener("scroll", function (e) {
var pn = e.target;
if (!pn || !pn.classList || !pn.classList.contains("bd-ly-pane") || pn.scrollTop <= 0) return;
var m = room();
if (m && get() < m) put(m);
}, true);
});
function moving(m) {
if (reduce) return;
m.el.classList.add("is-moving");
clearTimeout(m.el.bdMv);
m.el.bdMv = setTimeout(function () { m.el.classList.remove("is-moving"); }, Math.round(kd(m) * 0.55));
}
function slugOf(id) {
var x = pane(id) || art(id);
return x ? x.getAttribute("data-slug") : "";
}
function mark() {
var a0 = art(F);
var par = a0 ? a0.getAttribute("data-parent") : "";
var has = function (id) { return !!id && !!root.querySelector('.bd-ly-a[data-id="' + id + '"]'); };
var on = F;
if (a0 && !has(F)) {
on = has(par) ? par : "";
if (!on) {
for (var n = 0; n < model.length; n++) {
if (cur[n].st === "tuck") {
on = model[n].panes[cur[n].i];
break;
}
}
}
}
root.querySelectorAll(".bd-ly-a[data-id]").forEach(function (a) {
a.classList.toggle("is-current", a.getAttribute("data-id") === on);
});
document.querySelectorAll(".bd-ix-crumb").forEach(function (c) {
if (!c.bdMap) { try { c.bdMap = JSON.parse(c.getAttribute("data-crumbs")); } catch (x) { c.bdMap = {}; } }
var cr = c.bdMap[F];
c.textContent = "";
(cr || []).forEach(function (x, i) {
if (i) c.appendChild(document.createTextNode(c.getAttribute("data-sep")));
var l = document.createElement("a");
l.className = "bd-ix-c";
l.href = "/" + x.s;
l.textContent = x.t;
c.appendChild(l);
});
});
}
function go(id, pop) {
var f = where(id);
if (!f) return;
var pf = where(F) || { id: F, k: -1, i: 0 };
var edgy = function (x) { return model[x].rest === "peek" || model[x].rest === "hidden"; };
if (f.k > -1 && edgy(f.k) && !(pf.k > -1 && edgy(pf.k))) before = F;
/* THE WAY OUT OF THE WAY BELONGS TO THE PAGE UNDERNEATH BEING OPENED OR CLOSED */
var tid = f.k < 0 ? f.id : pf.k < 0 && f.k > -1 && model[f.k].rest === "open" ? pf.id : "";
if (tid && art(tid)) {
var ta = art(tid);
var tr = ta.getAttribute("data-trans") || master;
var td = parseInt(ta.getAttribute("data-dur"), 10) || 0;
root.className = root.className.replace(/\bis-t-[a-z]+\b/g, "").replace(/\s+/g, " ").trim() + " is-t-" + tr;
dur = td || base;
if (td) root.style.setProperty("--ly-pdur", td + "ms");
else root.style.removeProperty("--ly-pdur");
}
/* A PAGE UNDERNEATH NEVER FLICKERS IN: IT SLIDES UP (or fades, or cuts, as its blog says) OVER THE ONE IT REPLACES, WHICH STAYS WHERE IT WAS UNTIL IT IS COVERED */
var swapArt = function (a) {
var on = content.querySelector(".bd-ly-art.is-shown");
if (!a || on === a) return;
var how = reduce ? "cut" : a.getAttribute("data-in") || "rise";
content.querySelectorAll(".bd-ly-art.is-leave").forEach(function (x) { x.classList.remove("is-leave"); x.style.top = ""; });
/* THE POST BEING LEFT STAYS WHERE IT WAS READ (Walid's note 93, 10 Dec: "starts from top every time I tap for next post even though I'm at the bottom"): its scroll is read BEFORE it stops being shown; taking is-shown off first collapsed the scroller to 0, so the old post jumped to its top under the new one */
if (on) {
var was = content.scrollTop;
if (how !== "cut") { on.style.top = -was + "px"; on.classList.add("is-leave"); }
on.classList.remove("is-shown", "is-enter");
}
a.classList.remove("is-in-rise", "is-in-fade", "is-in-cut");
a.classList.add("is-shown", "is-in-" + how);
content.scrollTop = 0;
if (how === "cut") return;
void a.offsetWidth;
a.classList.add("is-enter");
clearTimeout(a.bdIn);
a.bdIn = setTimeout(function () { a.classList.remove("is-enter"); if (on) { on.classList.remove("is-leave"); on.style.top = ""; } }, dur + 40);
};
if (f.k < 0) {
swapArt(art(f.id));
} else {
/* A BLOG SHEET NEVER COMES IN ALONE: ITS STACK OF POSTS LIES BEHIND IT. COMING BACK FROM ONE OF ITS OWN POSTS, THAT POST STAYS UNDER IT; FROM ANYWHERE ELSE, ITS FEATURED POST (or its first) IS PUT UNDER IT */
var kin = content.querySelectorAll('.bd-ly-art[data-parent="' + f.id + '"]');
var on = content.querySelector(".bd-ly-art.is-shown");
if (kin.length && !(on && on.getAttribute("data-parent") === f.id)) swapArt(content.querySelector('.bd-ly-art[data-parent="' + f.id + '"][data-feat]') || kin[0]);
}
var next = bdSheetPlan(model, f, cur);
/* SCROLL A PANE TO y OVER ONE SLIDE, ON THE SAME EASE-OUT AS THE PAPER */
var glide = function (pn, y) {
var y0 = pn.scrollTop;
var t0 = null;
var len = reduce ? 0 : dur;
cancelAnimationFrame(pn.bdGlide);
var step = function (t) {
if (t0 == null) t0 = t;
var k = len ? Math.min(1, (t - t0) / len) : 1;
var e = 1 - Math.pow(1 - k, 3);
pn.scrollTop = y0 + (y - y0) * e;
if (k < 1) pn.bdGlide = requestAnimationFrame(step);
};
pn.bdGlide = requestAnimationFrame(step);
};
/* ONE SHEET NEVER SPLITS: A PAGE LEAVING A PINNED SHEET SCROLLS BACK TO ITS TOP WHILE IT SLIDES, AND THE PINNED PAGE KEEPS FOLLOWING IT, SO THE PAPER STAYS ONE PIECE */
next.forEach(function (n, x) {
var m = model[x];
var c = cur[x];
if (m.pin < 0 || c.i === m.pin || n.i === c.i) return;
var kids = m.track.children;
var pn = kids[c.i];
var pp = kids[m.pin];
if (!pn || !pp || pn.hasAttribute("data-own") || !(pn.scrollTop > 0 || pn.scrollLeft > 0)) return;
var y0 = pn.scrollTop;
var x0 = pn.scrollLeft;
var t0 = null;
var len = reduce ? 0 : dur;
pp.style.setProperty("--k-hold", "1");
cancelAnimationFrame(pn.bdHome);
var step = function (t) {
if (t0 == null) t0 = t;
var k = len ? Math.min(1, (t - t0) / len) : 1;
var e = 1 - Math.pow(1 - k, 3);
pn.scrollTop = y0 * (1 - e);
pn.scrollLeft = x0 * (1 - e);
pp.style.setProperty("--k-sy", pn.scrollTop + "px");
pp.style.setProperty("--k-sx", pn.scrollLeft + "px");
if (k < 1) pn.bdHome = requestAnimationFrame(step);
else pp.style.removeProperty("--k-hold");
};
pn.bdHome = requestAnimationFrame(step);
});
next.forEach(function (n, x) {
var m = model[x];
var c = cur[x];
if (n.i !== c.i) {
/* A SHEET THAT ISN'T LYING OPEN CHANGES PAGE INSTANTLY, OUT OF SIGHT, THEN ONLY SLIDES BACK */
if (c.st !== "open") m.track.classList.add("is-snap");
m.track.style.setProperty("--i", vis(m, n.i));
if (c.st !== "open") {
void m.track.offsetWidth;
m.track.classList.remove("is-snap");
}
m.track.querySelectorAll(".bd-ly-pane").forEach(function (p, j) { p.classList.toggle("is-on", j === n.i); });
}
if (n.st !== c.st) {
/* WHEN A POST OPENS, THE BLOG'S SHEET LEAVES TO THE SIDE CHOSEN IN THE BLOG ANIMATION TOOL; OTHERWISE TO ITS OWN EDGE */
var po = f.k < 0 && art(f.id) ? art(f.id).getAttribute("data-parent") || "" : "";
var useP = !!(m.pe && n.st !== "open" && po && m.blogs.indexOf(po) > -1);
m.el.className = m.el.className.replace(/\bis-e-[a-z]+\b/g, "").replace(/\bis-em-[a-z]+\b/g, "").replace(/\s+/g, " ").trim() + " is-e-" + (useP ? m.pe : m.e0) + " is-em-" + (useP ? m.peM : m.em0);
/* A SHEET'S EDGES NEVER MOVE WHILE IT SLIDES: ITS BOX CHANGES INSTANTLY, THE SLIDE IS A STRAIGHT LINE */
m.el.classList.add("is-snapbox");
clearTimeout(m.el.bdSb);
m.el.bdSb = setTimeout(function () { m.el.classList.remove("is-snapbox"); }, dur + 80);
m.el.classList.remove("is-st-" + c.st);
m.el.classList.add("is-st-" + n.st);
/* THE WHOLE PAGE MOVES: A SHEET THAT STEPS BACK UPWARDS SCROLLS TO ITS END WHILE IT SLIDES, SO THE STRIP THAT STAYS IS THE BOTTOM OF THE PAGE (DOWNWARDS: ITS TOP). COMING BACK, IT SCROLLS TO WHERE IT WAS */
var side = window.matchMedia("(max-width: 760px)").matches ? (useP ? m.peM : m.em0) : (useP ? m.pe : m.e0);
var pnS = m.track.children[n.i];
if (pnS && m.pin < 0) {
if (n.st === "tuck" && (side === "top" || side === "bottom")) {
if (pnS.bdKeep == null) pnS.bdKeep = pnS.scrollTop;
glide(pnS, side === "top" ? pnS.scrollHeight - pnS.clientHeight : 0);
} else if (n.st === "open" && pnS.bdKeep != null) {
glide(pnS, pnS.bdKeep);
pnS.bdKeep = null;
}
}
moving(m);
} else if (n.i !== c.i) moving(m);
if (n.st !== c.st || n.i !== c.i) onPage(m, n.st, n.i);
});
cur = next;
F = f.id;
setTimeout(bar, 30);
setTimeout(bar, dur + 80);
setTimeout(hitAll, dur + 80);
root.classList.toggle("is-v-post", f.k < 0);
root.setAttribute("data-focus", F);
mark();
var ft = art(F);
var tt = ft ? (ft.getAttribute("data-title") || "") : "";
doc.title = tt.replace(/[\s\-\u2013\u2014_.\u00b7|\/\\]+/g, "") && tt.toLowerCase() !== String(siteTitle).toLowerCase() ? tt + " — " + siteTitle : siteTitle;
if (f.k < 0) content.focus({ preventScroll: true });
if (preview || pop) return;
try {
history.pushState({ bdly: 1 }, "", "/" + slugOf(F));
} catch (e) {}
}
function back() {
var f = where(F);
if (!f) return;
if (f.k > -1 && (model[f.k].rest === "peek" || model[f.k].rest === "hidden")) {
go(before && before !== F && where(before) ? before : home);
return;
}
if (f.k < 0) {
for (var n = 0; n < model.length; n++) {
if (cur[n].st === "tuck") {
go(model[n].panes[cur[n].i]);
return;
}
}
if (home !== F) go(home);
}
}
function bySlug(slug) {
slug = String(slug || "").replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
if (slug === "index") slug = "";
var x = root.querySelector('.bd-ly-pane[data-slug="' + slug + '"]');
if (x) return x.getAttribute("data-page");
var a = content.querySelector('.bd-ly-art[data-slug="' + slug + '"]');
return a ? a.getAttribute("data-id") : "";
}
window.bdLayerOpen = function (href) {
var u;
try {
u = new URL(href, location.href);
} catch (e) {
return false;
}
if (!preview && u.origin !== location.origin) return false;
var id = bySlug(u.pathname);
if (!id) return false;
var w = where(id);
if (id === F && w && w.k > -1 && (model[w.k].rest === "peek" || model[w.k].rest === "hidden")) back();
else go(id);
setTimeout(function () {
doc.querySelectorAll(".bd-unfold").forEach(function (x) { x.remove(); });
doc.querySelectorAll(".is-open, .is-unfold").forEach(function (x) { x.classList.remove("is-open", "is-unfold"); });
}, dur);
return true;
};
doc.addEventListener("click", function (ev) {
if (ev.defaultPrevented || ev.button > 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
var a = ev.target.closest && ev.target.closest("a[href]");
if (!a || a.target === "_blank") return;
/* A CLOSE BUTTON SENDS THE OPEN PAGE BACK WHERE IT CAME FROM */
if (a.hasAttribute("data-bd-close")) { ev.preventDefault(); back(); return; }
if (window.bdLayerOpen(a.href)) ev.preventDefault();
});
doc.addEventListener("keydown", function (ev) {
if (ev.key === "Escape") back();
});
/* TAP A SHEET'S STRIP (IT STEPPED BACK FOR A PAGE UNDERNEATH OR ONE OF ITS POSTS) → IT COMES BACK ON ITS PAGE */
root.addEventListener("click", function (ev) {
var k = ev.target.closest && ev.target.closest(".bd-ly-k.is-st-tuck");
if (!k) return;
var n = els.indexOf(k);
if (n < 0 || !cur[n]) return;
ev.preventDefault();
ev.stopPropagation();
go(model[n].panes[cur[n].i] || model[n].panes[0]);
}, true);
if (!preview) {
window.addEventListener("popstate", function () {
go(bySlug(location.pathname) || home, true);
});
}
mark();
/* OPENED STRAIGHT ON A POST: A SHEET ALREADY STEPPED BACK UPWARDS SHOWS THE END OF ITS PAGE */
var endUp = function () {
model.forEach(function (m, x) {
if (!cur[x] || cur[x].st !== "tuck" || m.pin > -1) return;
var ph = window.matchMedia("(max-width: 760px)").matches;
var cls = m.el.className.match(ph ? /\bis-em-([a-z]+)/ : /\bis-e-([a-z]+)/);
var pn = m.track.children[cur[x].i];
if (!pn || !cls) return;
if (cls[1] === "top") { pn.scrollTop = pn.scrollHeight - pn.clientHeight; pn.bdKeep = 0; }
});
};
endUp();
window.addEventListener("load", endUp);
/* CROSSING THE PHONE LINE WITHOUT A RELOAD (iPad split view, turning the iPad, a resized window): THE PHONE HAS ITS OWN ★ PAGE, PIN AND PAGE ORDER, SO EVERY SHEET IS PLACED AGAIN FOR THE PAGE THAT IS OPEN */
var mqP = window.matchMedia ? window.matchMedia("(max-width: 760px)") : null;
var reMq = function () {
var ph = mqP.matches;
model.forEach(function (m, x) {
var at = function (a) { return ph && m.el.hasAttribute(a + "-m") ? a + "-m" : a; };
m.main = parseInt(m.el.getAttribute(at("data-main")), 10) || 0;
var pi = parseInt(m.el.getAttribute(at("data-pin")), 10);
m.pin = isNaN(pi) ? -1 : pi;
if (m.rev && cur[x]) {
m.track.classList.add("is-snap");
m.track.style.setProperty("--i", vis(m, cur[x].i));
void m.track.offsetWidth;
m.track.classList.remove("is-snap");
}
});
go(F, true);
hitAll();
setTimeout(hitAll, 60);
};
if (mqP && mqP.addEventListener) mqP.addEventListener("change", reMq);
else if (mqP && mqP.addListener) mqP.addListener(reMq);
}
document.addEventListener("DOMContentLoaded", function () {
bdLayers(document, !!window.BD_PREVIEW);
});

/* DATA */
var BD_DATA = {"site":"Samt","menu":false,"groups":[{"label":"","items":[{"title":"Journal","slug":""},
{"title":"Library","slug":"library"},
{"title":"About","slug":"about"}]}],"pager":false,"nav":{"icon":"text","label":"ص مت","openLabel":"×","corner":"right","headings":false,"accordion":true,"current":"arrow","title":"hide"},"sections":[],"pages":[{"section":"","slug":"menu","num":"","title":"ص مت"},
{"section":"","slug":"how-to-deseed-a-watermelon","num":"","title":"How To Deseed A Watermelon For Safe Consumption"},
{"section":"","slug":"","num":"","title":"Journal"},
{"section":"","slug":"handala-and-the-freeze-point","num":"","title":"Handala And The Freeze Point"},
{"section":"","slug":"militant-improvisation","num":"","title":"Militant Improvisation"},
{"section":"","slug":"the-bourgeoi-rtist","num":"","title":"The Bourgeoi’rtist"},
{"section":"","slug":"art-in-times-of-crisis","num":"","title":"Art In Times Of Crisis"},
{"section":"","slug":"library","num":"","title":"Library"},
{"section":"","slug":"about","num":"","title":"About"}],"externals":[],"gDur":450};

/* CHROME */
function bdChrome(root, data, nav) {
var host = root.querySelector(".bd-site") || document.body;
var panel = root.querySelector(".bd-panel");
if (!panel) return;
var icons = {
burger: '<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6h20M4 12h20M4 18h20"/></svg>',
prev: '<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 11H4M10 4.5 3.5 11l6.5 6.5"/></svg>',
next: '<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11h15M12 4.5l6.5 6.5-6.5 6.5"/></svg>'
};
var pages = data.pages;
var index = -1;
for (var i = 0; i < pages.length; i++) {
if (pages[i].slug === data.current) index = i;
}
var section = index > -1 ? pages[index].section : "";
function make(tag, cls, html) {
var el = document.createElement(tag);
if (cls) el.className = cls;
if (html) el.innerHTML = html;
return el;
}
function href(p) {
return p.slug ? "/" + p.slug : "/";
}
function link(a, p) {
a.href = href(p);
if (nav) {
a.addEventListener("click", function (e) {
e.preventDefault();
nav(p.slug);
});
}
}
if (data.menu) {
var o = data.nav || {};
var menu = make("nav", "bd-menu is-cur-" + (o.current || "dim") + (o.headings === false ? " is-flat" : "") + (o.accordion === false ? " is-open-all" : "") + (o.title === "left" ? " is-title-left" : ""));
menu.setAttribute("aria-label", "Menu");
var list = make("div", "bd-menu-list");
(data.groups || []).forEach(function (gr) {
if (!gr.items.length && !gr.label) return;
var mine = gr.items.some(function (it) { return !it.url && it.slug === data.current; });
var group = make("div", "bd-menu-group" + (mine || !gr.label ? " is-open" : ""));
var ul = make("ul", "bd-menu-items");
if (gr.label) {
var head = make("button", "bd-menu-head");
head.type = "button";
head.textContent = gr.label;
head.setAttribute("aria-expanded", mine || o.accordion === false ? "true" : "false");
head.addEventListener("click", function () {
if (o.accordion === false) return;
var open = group.classList.toggle("is-open");
head.setAttribute("aria-expanded", open ? "true" : "false");
});
group.appendChild(head);
} else group.classList.add("is-plain");
gr.items.forEach(function (it) {
var li = make("li");
var a = make("a", !it.url && it.slug === data.current ? "is-current" : "");
a.textContent = it.title;
if (it.url) {
a.href = it.url;
if (it.ext) {
a.target = "_blank";
a.rel = "noopener";
}
} else link(a, { slug: it.slug });
li.appendChild(a);
ul.appendChild(li);
});
group.appendChild(ul);
list.appendChild(group);
});
var title = make("a", "bd-menu-title");
title.textContent = data.site;
var home = null;
for (var h = 0; h < pages.length; h++) {
if (pages[h].slug === "") home = pages[h];
}
link(title, home || { slug: "" });
menu.appendChild(list);
if (o.title !== "hide") menu.appendChild(title);
panel.appendChild(menu);
var burger = make("button", "bd-burger" + (o.corner === "left" ? " is-left" : ""));
burger.type = "button";
burger.setAttribute("aria-expanded", "false");
var face = function (open) {
if (o.icon === "text") burger.textContent = open && o.openLabel ? o.openLabel : (o.label || "Menu");
else burger.innerHTML = icons.burger;
};
face(false);
burger.setAttribute("aria-label", "Open menu");
var slot = root.querySelector("[data-bd-menu]");
if (slot) {
burger.className += " is-inline";
slot.appendChild(burger);
} else {
host.appendChild(burger);
}
var setMenu = function (open) {
host.classList.toggle("has-menu", open);
burger.setAttribute("aria-expanded", open ? "true" : "false");
burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
face(open);
if (data.onToggle) data.onToggle(open);
};
if (data.open) setMenu(true);
burger.addEventListener("click", function (e) {
e.stopPropagation();
setMenu(!host.classList.contains("has-menu"));
});
host.addEventListener("click", function (e) {
if (!host.classList.contains("has-menu")) return;
if (menu.contains(e.target) || burger.contains(e.target)) return;
setMenu(false);
});
if (!nav) {
document.addEventListener("keydown", function (e) {
if (e.key === "Escape") setMenu(false);
});
}
}
if (data.pager && index > -1) {
var pager = make("nav", "bd-pager");
pager.setAttribute("aria-label", "Pages");
var prev = pages[index - 1];
var next = pages[index + 1];
var slot = make("span", "bd-pager-prev");
if (prev) {
var pa = make("a", "", icons.prev);
link(pa, prev);
pa.setAttribute("aria-label", "Previous: " + prev.title);
slot.appendChild(pa);
}
pager.appendChild(slot);
pager.appendChild(make("span", "bd-pager-num", pages[index].num || ""));
if (next) {
var na = make("a", "bd-pager-next", icons.next);
link(na, next);
na.setAttribute("aria-label", "Next: " + next.title);
pager.appendChild(na);
}
panel.appendChild(pager);
}
}

/* GALLERIES */
function bdGalleries(root) {
var host = root.querySelector(".bd-site") || (root.classList && root.classList.contains("bd-site") ? root : document.body);
/* GESTURES — HOVER TEASES, A TAP OR CLICK PLAYS THE FULL MOVE, THEN THE LINK OPENS */
if (!root.__bdGesture) {
root.__bdGesture = true;
var gd = (typeof BD_DATA !== "undefined" && BD_DATA.gDur) || 450;
var bdOpen = function (u) {
if (window.bdLayerOpen && window.bdLayerOpen(u)) return;
window.location.href = u;
};
root.addEventListener("click", function (ev) {
/* A BOOK: THE FIRST TAP LAYS THE TRACING SHEET OVER IT, A TAP ON "Open" FOLLOWS THE LINK, ANY OTHER TAP TAKES THE SHEET OFF; ONE BOOK AT A TIME. Enter on a book whose sheet is on opens it */
var bk = ev.target.closest && ev.target.closest(".bd-lib-item");
var bkOn = root.querySelector(".bd-lib-item.is-on");
if (bkOn && bkOn !== bk) bkOn.classList.remove("is-on");
if (bk && bk.querySelector(".bd-lib-trace") && !bk.closest(".is-always")) {
if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.defaultPrevented || host.classList.contains("is-editing")) return;
if (!bk.classList.contains("is-on")) { ev.preventDefault(); bk.classList.add("is-on"); return; }
if (ev.target.closest(".bd-lib-open") || ev.detail === 0) { setTimeout(function () { bk.classList.remove("is-on"); }, 600); return; }
ev.preventDefault();
bk.classList.remove("is-on");
return;
}
var a = ev.target.closest && ev.target.closest(".bd-library.is-hov-tilt a.bd-lib-item, .bd-library.is-hov-lift a.bd-lib-item, .bd-posts.is-zine a.bd-post, .bd-posts.is-trace a.bd-post");
if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.defaultPrevented) return;
if (host.classList.contains("is-editing")) return;
var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
a.classList.add("is-open");
if (a.target === "_blank" || still || (root.getRootNode && root.getRootNode() !== document)) {
setTimeout(function () { a.classList.remove("is-open"); }, 1100);
return;
}
ev.preventDefault();
if (!a.matches(".bd-post")) {
setTimeout(function () { bdOpen(a.href); }, gd + 70);
return;
}
/* TRACING PAPER: THE SHEET SLIDES OFF THE POSTER, THEN THE POST OPENS */
if (a.closest(".is-trace")) {
setTimeout(function () { bdOpen(a.href); }, Math.round(gd * 1.2) + 80);
return;
}
/* ZINE: COVER SWINGS FULLY AWAY, THE INSIDE PAGE GROWS INTO THE NEXT PAGE */
setTimeout(function () { a.classList.add("is-unfold"); }, Math.round(gd * 0.62));
setTimeout(function () {
var leaf = a.querySelector(".bd-post-page") || a;
var r = leaf.getBoundingClientRect();
var panel = document.querySelector(".bd-panel");
var sheet = document.createElement("div");
sheet.className = "bd-unfold";
sheet.style.left = r.left + "px";
sheet.style.top = r.top + "px";
sheet.style.width = r.width + "px";
sheet.style.height = r.height + "px";
sheet.style.background = getComputedStyle(leaf).backgroundColor;
document.body.appendChild(sheet);
void sheet.offsetWidth;
sheet.style.left = "0px";
sheet.style.top = "0px";
sheet.style.width = "100vw";
sheet.style.height = "100vh";
if (panel) sheet.style.background = getComputedStyle(panel).backgroundColor;
}, 600);
setTimeout(function () { bdOpen(a.href); }, Math.round(gd * 2.2));
});
window.addEventListener("pageshow", function () {
root.querySelectorAll(".is-open, .is-unfold").forEach(function (x) { if (x.matches("a.bd-lib-item, a.bd-post")) x.classList.remove("is-open", "is-unfold"); });
document.querySelectorAll(".bd-unfold").forEach(function (x) { x.remove(); });
});
}
root.querySelectorAll(".bd-library").forEach(function (lib) {
var bar = lib.querySelector(".bd-lib-filter");
if (!bar) return;
var show = function (t) {
lib.querySelectorAll(".bd-lib-item").forEach(function (it) {
var tags = (it.getAttribute("data-t") || "").split(" ");
it.classList.toggle("is-hidden", !!t && tags.indexOf(t) < 0);
});
};
var sel = bar.querySelector("select");
if (sel) sel.addEventListener("change", function () { show(sel.value); });
var on0 = sel ? sel.value : (bar.querySelector("button.is-on") || { getAttribute: function () { return ""; } }).getAttribute("data-t");
if (on0) show(on0);
bar.addEventListener("click", function (ev) {
var b = ev.target.closest("button");
if (!b) return;
bar.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
show(b.getAttribute("data-t"));
});
});
root.querySelectorAll(".bd-gallery.is-slides").forEach(function (g) {
var figs = Array.prototype.slice.call(g.querySelectorAll(".bd-gi figure"));
if (!figs.length) return;
var at = 0;
var navType = g.getAttribute("data-nav") || "arrows";
var count = null;
function show(n) {
at = (n + figs.length) % figs.length;
figs.forEach(function (f, i) {
f.classList.toggle("is-on", i === at);
f.classList.toggle("is-past", i < at);
});
if (count) count.textContent = (at + 1) + " / " + figs.length;
}
if (navType === "arrows" || g.getAttribute("data-counter") === "1") {
var bar = document.createElement("div");
bar.className = "bd-slide-nav";
if (navType === "arrows") {
var prev = document.createElement("button");
prev.type = "button";
prev.textContent = "←";
prev.setAttribute("aria-label", "Previous image");
prev.addEventListener("click", function () { show(at - 1); });
var next = document.createElement("button");
next.type = "button";
next.textContent = "→";
next.setAttribute("aria-label", "Next image");
next.addEventListener("click", function () { show(at + 1); });
bar.appendChild(prev);
bar.appendChild(next);
}
if (g.getAttribute("data-counter") === "1") {
count = document.createElement("span");
bar.appendChild(count);
}
g.appendChild(bar);
}
if (navType === "zones" || navType === "single") {
g.querySelector(".bd-gi").addEventListener("click", function (e) {
var r = this.getBoundingClientRect();
if (navType === "single" || e.clientX > r.left + r.width / 2) show(at + 1);
else show(at - 1);
});
}
var auto = parseFloat(g.getAttribute("data-auto")) || 0;
if (auto > 0) setInterval(function () { show(at + 1); }, auto * 1000);
show(0);
});
root.addEventListener("click", function (e) {
var img = e.target.closest ? e.target.closest(".has-zoom img") : null;
if (!img) return;
var wrap = img.closest(".bd-gi");
var list = wrap ? Array.prototype.slice.call(wrap.querySelectorAll("img")) : [img];
var at = list.indexOf(img);
var box = document.createElement("div");
box.className = "bd-zoom";
box.setAttribute("role", "dialog");
box.setAttribute("aria-label", "Image");
var big = document.createElement("img");
var cap = document.createElement("div");
cap.className = "bd-zoom-cap";
box.appendChild(big);
box.appendChild(cap);
function show(n) {
at = (n + list.length) % list.length;
big.src = list[at].src;
big.alt = list[at].alt;
var fc = list[at].parentNode.querySelector("figcaption");
cap.textContent = fc ? fc.textContent : "";
}
function close() {
box.remove();
document.removeEventListener("keydown", key);
}
function key(ev) {
if (ev.key === "Escape") close();
if (ev.key === "ArrowRight") show(at + 1);
if (ev.key === "ArrowLeft") show(at - 1);
}
box.addEventListener("click", close);
document.addEventListener("keydown", key);
show(at);
host.appendChild(box);
});
}

/* LINES ONLY */
function bdInk(root) {
var cache = (function () {
try {
if (window.parent && window.parent !== window && window.parent.__bdInkCache) return window.parent.__bdInkCache;
} catch (err) {}
return (window.__bdInkCache = window.__bdInkCache || {});
})();
var work = (function () {
if (!window.Worker || !window.OffscreenCanvas || !window.createImageBitmap || !window.URL || !window.Blob) return null;
var jobs = {};
var n = 0;
var wk = null;
var dead = false;
var fail = function () {
dead = true;
Object.keys(jobs).forEach(function (id) { var f = jobs[id]; delete jobs[id]; f(null); });
};
var code = "var chain=Promise.resolve();function job(m){return fetch(m.src).then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(b){return createImageBitmap(b);}).then(function(bm){var k=Math.min(1,m.cap/Math.max(bm.width,bm.height));var w=Math.max(1,Math.round(bm.width*k));var h=Math.max(1,Math.round(bm.height*k));var cv=new OffscreenCanvas(w,h);var cx=cv.getContext('2d');cx.drawImage(bm,0,0,w,h);if(bm.close)bm.close();var px=cx.getImageData(0,0,w,h);var d=px.data;for(var i=0;i<d.length;i+=4){var lum=0.299*d[i]+0.587*d[i+1]+0.114*d[i+2];var a=Math.max(0,Math.min(1,(232-lum)/172))*(d[i+3]/255);d[i]=m.ink[0];d[i+1]=m.ink[1];d[i+2]=m.ink[2];d[i+3]=Math.round(a*255);}cx.putImageData(px,0,0);return cv.convertToBlob({type:'image/png'});}).then(function(bl){self.postMessage({id:m.id,blob:bl});}).catch(function(){self.postMessage({id:m.id});});}self.onmessage=function(e){var m=e.data;chain=chain.then(function(){return job(m);});};";
return function (src, ink, cap, cb) {
if (dead) return cb(null);
try {
if (!wk) {
wk = new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
wk.onmessage = function (e) {
var f = jobs[e.data.id];
delete jobs[e.data.id];
if (f) f(e.data.blob || null);
};
wk.onerror = fail;
}
var id = ++n;
jobs[id] = cb;
wk.postMessage({ id: id, src: new URL(src, document.baseURI).href, ink: ink, cap: cap });
} catch (err) {
fail();
cb(null);
}
};
})();
var bake = function (img) {
var src = img.getAttribute("data-bd-src") || img.currentSrc || img.src;
if (!src || src.indexOf("data:") === 0 || src.indexOf("blob:") === 0) return;
var ink = (getComputedStyle(img).color.match(/\d+(\.\d+)?/g) || [17, 17, 17]).map(Number);
var key = src + "|" + ink.join(",");
var done = function (url) {
img.setAttribute("data-bd-src", src);
img.removeAttribute("srcset");
img.src = url;
img.style.mixBlendMode = "normal";
};
/* THE SAME DRAWING TWICE ON A PAGE: THE SECOND ONE WAITS FOR THE FIRST BAKE INSTEAD OF BEING DROPPED (IT KEPT ITS WHITE BOX) */
if (cache[key] === "…") {
(cache[key + "|w"] = cache[key + "|w"] || []).push(done);
return;
}
if (cache[key]) return done(cache[key]);
/* A PHONE HAS LITTLE CANVAS MEMORY (SAFARI STOPS DRAWING PAST ITS LIMIT AND THE DRAWING KEEPS ITS WHITE BOX): BAKE NO BIGGER THAN THE SCREEN CAN SHOW, AND GIVE THE MEMORY BACK AFTER EACH ONE */
var cap = Math.max(900, Math.min(1800, Math.round(Math.max(window.innerWidth, 320) * Math.min(3, window.devicePixelRatio || 1))));
var finish = function (url) {
cache[key] = url;
done(url);
(cache[key + "|w"] || []).forEach(function (f) { f(url); });
delete cache[key + "|w"];
};
/* OFF THE MAIN THREAD FIRST (28 Nov): THIRTY BAKES IN A ROW FROZE PAINTING, SO A PHONE SHOWED BLANK PAPER WHILE SCROLLING RIGHT AFTER LOAD. A WORKER DOES THE PIXELS; ONLY IF IT CANNOT (OLD BROWSER, OTHER DOMAIN) THE PAGE DOES IT ITSELF, SPACED OUT */
if (work && !img.__bdInkMain) {
cache[key] = "…";
work(src, ink, cap, function (bl) {
if (bl) return finish(URL.createObjectURL(bl));
delete cache[key];
img.__bdInkMain = true;
later(img);
});
return;
}
var w = img.naturalWidth;
var h = img.naturalHeight;
if (!w || !h) return;
var k = Math.min(1, cap / Math.max(w, h));
w = Math.round(w * k);
h = Math.round(h * k);
var cv = document.createElement("canvas");
cv.width = w;
cv.height = h;
var cx = cv.getContext("2d");
var free = function () { cv.width = 0; cv.height = 0; };
var px;
try {
cx.drawImage(img, 0, 0, w, h);
px = cx.getImageData(0, 0, w, h);
} catch (err) {
free();
return;
}
var d = px.data;
for (var i = 0; i < d.length; i += 4) {
var lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
var a = Math.max(0, Math.min(1, (232 - lum) / 172)) * (d[i + 3] / 255);
d[i] = ink[0];
d[i + 1] = ink[1];
d[i + 2] = ink[2];
d[i + 3] = Math.round(a * 255);
}
cx.putImageData(px, 0, 0);
/* KEPT AS A BLOB URL: CHEAP TO ASSIGN AGAIN AND AGAIN, DECODED ONCE BY THE BROWSER */
cache[key] = "…";
try {
if (cv.toBlob) cv.toBlob(function (bl) { if (bl) finish(URL.createObjectURL(bl)); else delete cache[key]; free(); }, "image/png");
else { finish(cv.toDataURL("image/png")); free(); }
} catch (err) {
delete cache[key];
free();
}
};
/* ONE AT A TIME: THIRTY CANVASES AT ONCE IS WHAT RAN A PHONE OUT OF MEMORY */
var queue = [];
var busy = false;
var next = function () {
if (busy) return;
var img = queue.shift();
if (!img) return;
busy = true;
try { bake(img); } catch (err) {}
setTimeout(function () { busy = false; next(); }, img.__bdInkMain ? 180 : 0);
};
var later = function (img) { queue.push(img); next(); };
Array.prototype.forEach.call(root.querySelectorAll("img"), function (img) {
if (img.__bdInk) return;
if (getComputedStyle(img).getPropertyValue("--bd-ink-img").trim() !== "1") return;
img.__bdInk = true;
if (img.src.indexOf("blob:") === 0) return;
img.loading = "eager";
if (img.complete && img.naturalWidth) later(img);
else img.addEventListener("load", function () { later(img); }, { once: true });
});
}

/* START */
document.addEventListener("DOMContentLoaded", function () {
var data = Object.assign({}, BD_DATA, { current: document.body.getAttribute("data-bd-page") || "" });
bdChrome(document, data);
bdGalleries(document);
bdInk(document);
});
