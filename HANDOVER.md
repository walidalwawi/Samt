# HANDOVER — 30 Nov 2026

Read this first, then CLAUDE.md (long, the history of every decision). This file is the short version of where things stand and what to build next.

## THE VAULT (Walid, 30 Nov 18:41)

Any button or control Walid asks to remove is NEVER deleted. It goes into the Vault (in the model: `site` → Vault; the `VAULT` list in the artifact) and he can bring it back into the bar with one tap. In there now: "Pages lie" (side by side / one above the other — replaced by dropping a page on a side of a sheet) and "Screen rests on". Do the same in the real office.

## Who you work for

Walid. Artist and designer. Works ONLY on an iPad and an iPhone (Safari). Strictly visual.

- Do not ask him questions. Decide, build, report in a few plain lines. ("stop asking me question I can't baby sit you through this")
- Plain words. No jargon, no long explanations. Show a picture when you can.
- When he draws something, build THAT drawing, in his marks and colours, before anything cleverer. Do not prettify it. ("dont make it pleasing")
- Never invent a layout for his pages. Every position comes from the engine (`sheetGeo`), never arranged by hand.
- No browser dialogs (alert / confirm). Ask in place.
- He hates colour-coding and clutter in the old back office. He also lost his way when everything looked the same. So: few marks, each with one meaning, and always say where he is.

## The two sites

| | repo | local clone | live |
|---|---|---|---|
| Samt | walidalwawi/Samt | /home/claude/samt | samt.co |
| Walid Al Wawi | walidalwawi/Walidalwawi | /home/claude/art-site | walidalwawi.com |

Static sites on Cloudflare Workers. Pushing `main` deploys. Source of truth: `content/site.json`.
Always `git pull --rebase` before pushing art-site (Walid publishes from the back office, other sessions push too).

## Three back offices exist now

1. `/admin` — the full office (`site/admin.html`, `site/admin/grid.js` ~600 KB, `grid.css`). Owns ALL data and the whole engine (export, publish, sheet geometry). Identical files in both repos (admin.html differs only in BD_HOST). Walid finds it far too complicated. Keep it working; it is the engine and the fallback.
2. `/office` — the simple office (`site/office.html`, `site/admin/office.js`, `office.css`, v4). Owns no data: loads `/admin.html` in an unseen frame and drives the engine (`E = frame.contentWindow`). Has: path line, a flat map, posts list, editing on the real page, a sheet screen with the Paper slider, Undo, Publish.
3. THE MODEL — `design/office-model.html` in both repos, also published as an artifact for Walid. Self-contained, not connected to any site. This is the agreed design for the map and the sheets panel. **The next job is to build this model into `/office`.**

## DONE 30 Nov evening: the model is built into /office (v5) — see CLAUDE.md "THE OFFICE v5". Next: Walid's feedback on it, Safari / finger testing, and the remaining items in the table below that still say "suggested place".

## START HERE (30 Nov 18:20) — Walid has said: start building this into the back office of both sites

**The model's source of truth is the artifact, not the repo copy.** Read it with the artifact tools: https://claude.ai/artifact/WogQgv3y5495TwW9WJuqJi (slug f15d8557-0d0d-4042-aa88-6818b0d63893). `design/office-model.html` in the repos is OLDER: it lacks what Walid asked for in artifact comments on 30 Nov 18:00-18:17:
- sheets in the map have no white mat and no see-through effect between layers; the sheet's paper shows only in page margins
- posts hang under their blog page in the left panel ("5 posts" under Journal), not in a separate list
- the left panel sits further left, with a faint short line between it and the map
- Explode is a tilted, lifted-apart drawing (this is the ONE place tilt is wanted; Flat stays flat) with a red slider: left = flat with names, sliding tilts and lifts the layers and fades every name out
- in Isolate the pages are OPEN: text is typed in place, a tapped block can be moved up / down / removed
Read Walid's comment threads on the artifact too (`read_comments`); they are his latest word.

### What the model does not cover yet (both live sites use all of this; the engine has all of it; each needs a place in Walid's layout)

Do not invent places for these. Build the map, panel, tabs and bar first; put each item below where it is suggested, show Walid, and move it if he says so.

| The sites use | Engine | Suggested place |
|---|---|---|
| Menu block (Samt Cover), Index link with the blog crumb (walidalwawi) | `sheetmenu`, `indexlink` | Isolate tools |
| Post cards on a blog page, post info, post arrows | `posts`, post info, `site.postArrows` | Isolate tools on a Blog page + a Blog tab in the bar |
| Library list (Samt), gallery, link, list, fold-out | `library`, `gallery`, `link`, `list`, `toggle` | Isolate tools |
| Lines-only drawings (Samt Journal), captions, image description, zoom | image Look `ink`, `site.zoom` | bar when an image is tapped in Isolate |
| Post details: heading with the year ("2019, Thobe"), date, excerpt, order | `page.h1`, `date`, `excerpt`, `movePost` | page tab, when the page is a post |
| Blog titles and numbers, all posts sharing one styling | `site.blogHead/postHead`, `site.postBox`, `site.postLayout` | Blog tab in the bar |
| Which way a sheet leaves, how (slide / push), speed | `site.layers.trans/dur`, `k.edge/edgeM` | `site` |
| "Strip for its posts" and its size (walidalwawi Portfolio, Comment) | `k.out` "posts", `k.sliver/M` | sheet tab, only on a sheet holding a blog |
| Fonts, text styles and sizes (desktop / phone), site colours | `site.master` | `site` |
| Page frame: site padding, gaps, space under the header, page title at the top | `site.master`, `site.header` | `site` |
| Page padding, max width, columns, heading, description, address | `page.box`, `colset`, `h1`, description, slug | page tab |
| Sheet shadow, corners, cut edges, grain, gradient | `k.shadow`, radius, `k.rim`, `k.grain`, fills | sheet tab (behind a "more") |
| Card page (a page as its own card on a sheet) | `page.mode` | page tab |
| Publish, "changes not live yet", site switch, image upload | `publish()`, `storeImage` | top of the left panel / `site` (office.js already has all four) |

## THE NEXT JOB: build the model into /office

Walid's two sketches (30 Nov) are the spec. The model is those sketches made to work. Open `design/office-model.html` in a browser and use it before writing anything.

### The layout is Walid's own (mockups IMG_9854, 9855, 9856, 30 Nov 17:53) — keep it exactly

Look: minimal and modern, like his reference (warm off-white ground, white rounded cards with a soft shadow, Inter, grey secondary text). Red is the only accent and only means "control / screen": the + sign, the line in the left panel, the screen frame with corner ticks, the little ▼ under the active view, the drag bars. Sheets = thin black outline. Pages = grey boxes. Underneath = pink screen. Posts = darker grey stack.

**Left panel**
- top: red `+` on the line, then `page` `sheet`
- one red vertical line from the `+` to the `site` button = the screen's left edge
- every sheet drawn small AT ITS TRUE SHAPE from `sheetGeo` (true widths, heights, margins, the off-screen page left of the line), in stack order; a blog page carries the word "blog" and a line down to its posts stack ("7 p"); plain pages underneath are grey screen-sized boxes on the line
- drag a sheet (its name or its frame) to restack, never below the pages underneath; drag a page onto another sheet (room = joins, full = the two change places) or down = underneath
- `site` at the bottom (in the model: undo, copy layout, reset)

**Map** — header `MAP [Flat | Explode | Isolate]` left, `[Desktop | Phone]` right
- dots along the top and right = the snapping grid (a dot every 10% of the screen; drags snap to 5%)
- Flat = everything where it lies; Explode = top sheet +20% of the screen down, next +40% …, pink underneath stays on the screen; Isolate = ONE sheet alone with the screen frame, its pages showing what is on them
- tap a sheet = selected (comes to the front, stays in the map). Tap a page inside it = that page. Sheet selected: solid red bars on the sheet's edges. Page selected: hollow red bars on that page's margins.

**Under the map** — tabs `sheet name · page 1 · page 2` (underlined = what the bar edits), a quiet status line at the right, then ONE bar:
- sheet tab: name, pages lie (side by side | stacked), screen rests on, thickness (tracing → solid), colour, font, decoration (none | lines | math | dots), the automatic stays / slides-away line, dissolve
- page tab: name, type (Page | Blog), the same styling. **A page always borrows its sheet's styling until something is changed on the page; then "Reset to sheet styling" appears.** Clear margins, delete.
- in Isolate the bar becomes the tools: + Text / Image / Images / Video / Quote / Line, added to EACH page of the sheet (sheet tab) or to the selected page (page tab). In the real office these are the engine's blocks and the page is then edited on the page itself (`pageView()` in office.js already does that).

There are no [edit] labels above sheets any more; Isolate replaced them.

### How the model maps onto the engine

| model | engine (grid.js, call through `E.`) |
|---|---|
| `geo(k)` | `sheetGeo(n, phone)` → rect, slots[{q, slot, box, pm}], ax, star. Use it; delete the model's own `geo`. |
| screen size | `gridView(phone)` (1280×800 / 390×780) |
| sheet margins `d.m` | `k.box.ml/mr/mt/mb` (+ `M` twins for phone; blank phone = desktop) — write through `layApply` → `layWrite` (kind "sheet"), the same path the full office's layout drawing uses |
| page margins `d.pm` | `page.box.m*` (+ `M`), `layApply` kind "page" |
| axis / star | `k.axis` / `k.axisM`, `k.main` / `k.mainM` (`sheetAx(k, phone)`, `sheetMain`, `layStar`) |
| (no pin in the UI) | see NO PINNING below; the engine keeps `k.pin` / `k.pinM` inside and the office sets it by itself |
| swap pages | page order in `k.pages`; phone only: `k.revM` |
| restack | order of `site.sheets` (list order = z order) |
| page ↔ sheet | `pageToSheet` / action `page-sheet`, and the Layers drag code (`layDrop`) for replace / add rules; two pages max (`sheetFull`) |
| + page / + sheet | `addPage`, the Pages tab "+ Sheet" action |
| Thickness | `paperNums(t)` / `paperOf(see, blur)` → `k.alpha`, `k.blur` (page: `box.cardA`, `box.blur`) |
| Colour / decoration / font | sheet `k.color`, `k.pattern`; page `box.card`, `page.pattern`; a page with none of its own = borrows (Inherit) |
| Type Page / Blog | `page.blog` |
| Isolate tools | the engine's blocks (`elDefaults`, add into `page.els`), as office.js `add-el` does |
| every change | `E.snap()` before, `E.changed()` after; Undo = `E.doUndo()`; Publish = `E.publish()` |

Rules the engine enforces that the UI must respect: a sheet holds at most two pages; the join always lies on a screen edge; posts never lie on a sheet; `sheetFix` cleans on every change. Let the engine say no, then tell Walid in one plain line.

### NO PINNING (decided by Walid, 30 Nov 16:05)

Walid never chooses a pinned page any more. Three rules replace it, none of them a setting:

1. **A sheet slides until its far edge meets the screen edge, then stops.** If the sheet is shorter than two screens, part of the page the screen rested on stays in view (Samt: Menu stays beside About). The hidden page must be drawn the size it really shows (Samt About = 1088 wide, not 1280 squeezed by the pin).
2. **A post opening pushes its own blog's sheet away.** (Already in the engine: `site.postGo`, `k.out`.) Every other sheet that is not the top sheet also slides away for a page underneath.
3. **The very top sheet, if it holds no blog, stays, and everything under it starts beside it** — lower sheets and pages underneath alike (Walid, 30 Nov 16:23). This is what the engine's pinned sheet already does (`sheetPinOrder` keeps it on top, `sheetPinAbove`, `sheetInsets`, `--bd-pin-*`), so the office sets `k.pin` on exactly that sheet: top of the stack, no blog page on it. If Walid restacks, the pin follows the new top sheet. Edge to handle in plain words: a top sheet that covers the whole screen leaves no room under it.

First step is UI only: the office has no pin control and sets `k.pin` itself (the top sheet, when it holds no blog, pins the page the screen rests on), so the live sites and the Safari-sensitive runtime do not change. Only later, with a way to test Safari, move rule 1 into the runtime and delete pin from the engine.

### Order of work

1. Replace `mapView()` in office.js with the model's layout (left panel, map with three views, tabs, one bar), reading from `E.sheetGeo`. Isolate leads into the existing `pageView()` for typing on the page.
2. Wire resize (red bars) through `layApply` / `layWrite`.
3. Wire restack and page moves.
4. The bar: sheet and page styling with borrow / reset, then the Isolate tools.
5. Test in headless Chrome on both sites, desktop + phone size, including Publish against the stub. Then tell Walid what cannot be tested here (Safari).

## Tools (in /home/claude/audit — rebuild them if the workspace is new; tests/ in the repos has copies)

- `bash up.sh` starts local servers (8801 = art-site/site, 8802 = samt/site). They die between commands: run it every time.
- `pub.py <repo> <out> <port> <site id> [mutation.js]` — runs the editor's own `publish()` headless with GitHub stubbed. A no-change run must reproduce the repo byte for byte (stamp aside). This is how to change content safely without the browser.
- `tests/office_test.py`, `tests/office_map_test.py`, `tests/pixelcheck.py`, `tests/publish_headless.py`.
- Chrome only (`/usr/bin/google-chrome --no-sandbox` through playwright). There is NO Safari here. Say so whenever a change could behave differently on his iPhone.

## Release rules

- CSS: zero indentation, one property per line, `/* SECTION */` comments, `bd-` names, `is-` / `has-` states, desktop first, ONE mobile block at the end.
- grid.js / grid.css / office.js / office.css identical in both repos.
- Every change to grid.js: new `BD_BUILD` colour, tell Walid the colour. (Now `#e879f9`.)
- Every Publish turns the dot in the top right of the live site black → white → grey.
- Append an "Update <date>" note to CLAUDE.md in both repos for every release.
- Commit trailer: `Co-Authored-By` + `Claude-Session` lines as the session gives them.
- If he asks for code in chat: complete files, inline code blocks, never diffs, never downloads.

## Open, in order of how much it bothers him

1. **walidalwawi.com phone: the header band is ~210px tall on his iPhone**, 72px in Chrome. Two fixes did not solve it. Cause unknown. Needs a screenshot from his iPhone of `walidalwawi.com/biography?bd-debug` (shows a red box of real measurements). Ask for that ONE thing, nothing else.
2. Build the model into /office (above).
3. Own video player and PDF viewer blocks in his style (he does not want Vimeo's interface). Not started.
4. /office still lacks: new blog, fonts and text styles, the Library list, links inside text.
5. Samt Library covers from Google Drive: blocked from here (no Drive access from the shell).
6. Not done on purpose: one shared measuring pass in the runtime (blurSync / hitClip / pinLen) — risky without Safari.
7. The repo test suite that needs the 1eee309 content snapshot has not been run since October.

## What NOT to do

- Do not bring back anything listed as killed in CLAUDE.md ("Walid's review").
- Do not write geometry or look into a page that he did not set.
- Do not size anything as "frame % minus vh" (iPhone frame is taller than 100vh). Use `--bd-vh`.
- Do not tilt, add perspective, thumbnails or decoration to the map. Flat, his marks.
- Do not retire `/admin`.

## FIX LIST FOR /office — audit 30 Nov 20:15 (written by Fable after Walid's "everything is messed up"; do these IN ORDER, one per commit, show Walid each)
Checked by reading site/admin/office.js (v12) and driving it in headless Chrome on Samt. The live sites are untouched; grid.js is untouched. Stop adding features until 1–4 are done.

1. THE MENU IS STILL PINNED (the big one). Walid decided: NO PIN. Rule he gave: a sheet slides until its far edge meets the screen edge; the top non-blog sheet stays and everything under it starts beside it; a post pushes its blog's sheet away. The office never built this: it never reads or writes k.pin, so Samt's Cover still has `pin: "56ud3gky"` (Menu) and the engine (sheetPinCSS / bdSheetPlan `pin > -1` / sheetPinOrder / sheetInsets) keeps the Menu strip in the window whatever size About is. To do, in grid.js (the engine, both repos, new BD_BUILD): (a) a site-level switch, e.g. site.layers.autoPin, that makes the runtime slide a two-page sheet by (sheet length − window) instead of a full window, so About 85% + Menu 15% = one window shows both and About 100% pushes Menu off; (b) with it on, ignore k.pin / k.pinM everywhere and stop sheetPinOrder forcing the sheet to the top; (c) pages below still get the strip inset only for what is really left in the window; (d) pixelcheck samt + walidalwawi before and after (walidalwawi's Cover [Menu, Index] depends on pin today — do not break it; keep pin working where the switch is off). Until then, do NOT tell Walid the map shows the truth: Window is the engine, the engine pins.
2. ISOLATE / EYE REAL PAGES ARE WRONG. sheetDoc() takes E.spreadDoc and patches it with CSS. Result in Chrome: About's text is crushed into a narrow column at the right (the pane keeps the pin padding while the paper is forced inside the page margins); in Walid's Safari (IMG_9862) the paper is drawn ~250px right of its black outline and runs under the Menu. Fix: stop patching spreadDoc. Either render each page with exportLayered/layerDoc into its own frame sized to slot.box (the same call Window uses), or add a real `margins: true` option to spreadDoc in the engine. Check in Safari on the iPad, not only Chrome.
3. A PAGE MARGIN DRAGGED ON DESKTOP SHOWS ON THE PHONE. p.box.ml = "25%" with mlM blank → the phone follows the desktop, so About is 75% wide on a phone nobody touched. Decide with Walid's rule (phone follows desktop unless overridden) whether page margins are the exception; if yes write "0" into the M key on the first desktop drag, or make sheetGeo not fall back for page margins. Also pm0 (Clear margins) only clears the device you are on.
4. THE OFFICE WRITES LOOK WALID DID NOT SET (breaks the 27 Oct rule). setLook(): the first touch of any page look copies the sheet's colour, see-through, blur, pattern and rim into the page and sets page.mode = "card" — a Card page scrolls on its own inside the sheet (law 2). Write only the one key that was changed, and do not switch to card mode for thickness/colour unless the engine can paint an own look without own scroll (may need an engine change: own look ≠ own scroll).
5. ERRORS ARE SWALLOWED. `publish` has `try { await E.publish() } catch (err) {}` and sheetDoc/render the same: a failed Publish says nothing. Show the engine's message in the status dot / say line.
6. THE READING LINE STICKS. say("About · left margin 25%") stays after the drag ends and hides the size reading (and stays when switching Desktop → Phone, where it is no longer true). Clear U.say on pointerup, device switch and selection.
7. SHEET ORDER DRAGS CAN BE UNDONE BY THE ENGINE. sheetPinOrder sorts a pinned sheet back to the top on changed(); dragging Cover below Blogs silently snaps back. Goes away with 1; until then say so or block the drag.
8. NO WAY TO DELETE A BLOG PAGE OR A STRIP PAGE (pageBar hides Delete for isBlog / isFrame), and Type → Blog only flips page.blog (no posts block is added, so the new blog page is empty). Add delete with the in-bar confirm; on Type → Blog add a posts block if the page has none.
9. "Dissolve", "add-sheet", placeSide, swapInto never clean k.pin / k.main / k.mainM / k.revM when the page they point at leaves the sheet (sheetFix catches some, not revM). Clean them in offSheets().
10. `toward` (Motion → Towards) skips pinned sheets without saying so; after 1 it should cover every sheet.
11. NOT TESTED AT ALL: Safari, touch drags (every drag was checked with a mouse in Chrome). Walid works only on iPad/iPhone Safari. Before saying anything works: ask him for a screenshot, or use ?bd-debug.

HOW TO WORK WITH WALID FROM HERE: one change at a time; before building, say in one line what will change on the LIVE site; never call something done that was only seen in headless Chrome; when the engine and his rule disagree (pin), say so first instead of explaining the engine.

### FIX LIST progress (30 Nov 20:45, Opus)
- 1 DONE for side-by-side sheets (engine, grid.js, BD_BUILD #b91c1c): sheetPinGeo → g.auto when the pinned page is the LAST of two pages on an x sheet. The sheet slides only until the opened page's far edge meets the window: what stays of the pinned page = sheet ml + that page's own ml (len), no padding on the other pane. Samt desktop: About ml 0 → Menu is pushed off when About opens; About ml 15% → About fills 0–1088 and Menu stays at 1088–1280 (measured in the office Window). Stacked sheets (y: samt phone, walidalwawi Cover) are unchanged — there a page is as long as its text, so the strip stays. Pinned-FIRST on x is not done (no site uses it). k.pin still exists in the data and still marks the rest strip for the insets of the pages below.
- 2 DONE: Isolate no longer shrinks the paper to the page margins (export never does: on a sheet a page's margins are space inside the paper). Text lies where it lies on the site.
- 3 DONE in the office: a desktop page-margin drag writes "0" into the phone key when the phone lays the sheet the other way; Clear margins on Phone writes "0" (a blank would fall back to the desktop); the button shows whenever the page really has a margin on that device.
- 4–11 still open.
- 4 DONE (30 Nov 21:40, Opus, office v17): setLook writes only the one key changed and copies nothing from the sheet. Decoration lies on the sheet's paper with no card (page.pattern only). Colour, thickness and edge still turn the page into a Card (page.mode card): the engine paints a page's own paper only as a card, and a card scrolls on its own. Making own look ≠ own scroll needs an engine change that would alter walidalwawi (stale box.card values on sheet-mode pages would start to paint), so it was not done. Back to the sheet's look also shows for a decoration-only page and deletes the keys instead of writing blanks.
- 5 DONE (30 Nov 21:50, office v18): the engine's toasts (failed publish, failed upload, Published) show in the reading line beside the mat, red when it is a failure; Publish, image upload, Window and sheet drawing errors are no longer swallowed (message shown); the status beside Publish shows the engine's warning status (e.g. Not published) when there is one.
- 6 DONE (30 Nov 21:55, office v19): a drag reading goes when the finger lifts (or the drag is cancelled), a result line ("About left of Menu") goes after 4 s, and Desktop/Phone, tabs, posts and every selection clear it; the size reading comes back.
- 7 DONE in the office (30 Nov 22:00, office v20): a restack the engine would undo (a sheet with a pinned page pushed below another, sheetPinOrder) is not written; the reading line says "Cover always lies on top". The engine rule itself is unchanged (pin is still there, item 1 only covered side-by-side sheets).
- 8 DONE (30 Nov 22:10, office v21): every page has Delete with the in-bar confirm — "Delete strip" for Menu/Index pages, "Delete blog and N posts" for a blog (its posts go with it; one Undo brings all back); the last page cannot be deleted. Type → Blog adds a Post cards block when the page has none; Type → Page takes it away, and is refused while the blog still has posts.
- 9 DONE (30 Nov 22:15, office v22): a page that leaves a sheet (underneath, onto another sheet, deleted) takes with it every field of that sheet that named it (k.pin, k.pinM, k.main, k.mainM, k.restPage; k.revM and k.pin when one page is left). A swap hands over the ★ page (main / mainM / restPage) and drops a pin rather than passing it to the other page.
- 10 DONE (30 Nov 22:20, office v23): Site → Motion → Towards writes edge / edgeM on every sheet, pinned ones too, and its highlight reads every sheet (nothing is lit when they differ, e.g. walidalwawi desktop: Cover left, the others up). 11 (Safari / touch) is still open: everything since v17 was checked only in headless Chrome with a mouse.
- WALK + ANIMATION (30 Nov 22:50, office v24): every bar button and field on both sites, desktop and phone, was pressed in headless Chrome (walk.py: each one changes the model or is already the current value; no script errors). The office frame is built once and redrawn in parts, so the map and its frames are never rebuilt mid-slide or on a tap; sheet drawings and the Window page load unseen and replace the old one when ready (no blank flash); on the way to Window the real page is already drawn and fades in as the map zooms to it (and out on the way back). Names on the map step around each other, the size tag and the red bars (Menu / Journal, Art / Commentary no longer overlap). "sheet’s look" / "Back to the sheet’s look" moved to the tools line so line 1 fits. A post no longer shows an extra Underneath mat.
- TIDY (30 Nov 23:00, office v25): confirm buttons (Remove | Keep, Delete … | Keep) sit side by side; the tapped block's name reads as a field (Block · Image); Done is its own chip; every small control has a 44 px tall hit area (look unchanged); the phone pages panel scrolls inside 46 % of the screen so the map stays near; new sheet says where it really landed. Still exactly one @media block in office.css.

## RETIRING /admin (30 Nov 23:50, office v26) — what /office now does, what it does not
/office still loads /admin.html hidden as its engine: admin.html, grid.js and grid.css must stay served. Nothing redirects /admin.
NOW IN /office (Window → tap a block → line 2 of the bar, unless said otherwise):
- List (+ List): heading and every cell typed on the page; Row n of N, ↑ ↓, + Row, Remove row. Fold Off | On: Fold On turns the block into the engine's fold-out list (toggle) and back; what the other type cannot hold is kept in props.was and comes back unchanged if nothing was edited in between. samt's Contributors fold-out shows as a List with Fold On. "+ Fold-out" as a separate tool is in the Vault.
- Library = a page Type (Page | Blog | Library). Type → Library adds a Library block; a library page gets an "N books" stack in the pages panel and a Library · N books mat; the books tab lists every book (own scrolling row) and edits cover (upload), title, author, link, topics, order, remove, + Books (covers), + Book (no cover), Titles under covers, Topic filter. In Window a tapped book is the book the bar edits. A library with books cannot be switched back to Page (say line: remove its books first).
- Page links (+ Page links = the engine's sheet menu block): every page as a chip; a shown page is an item of site.menus, a switched-off page (line-through) is not; Shown Off | On, Words, Order ↑ ↓; + Link (address links, Remove).
- Page link (+ Page link = the engine's index link): Goes to (the page holding the Page links, as the engine does), Words, Blog name beside it.
- Post cards: Cards Grid | Columns | List, Across (desktop / phone), Featured on top, Order, Each card shows Image / Title / Date / Words / Short text. Post details: Back link, Back link words, Shows Date / Words / Minutes.
- Text and Quote: B / I / Link (select words → Link → a page of the site or an address → Link / Unlink / Keep).
- Image on a post: ☆ Use on the card (post.thumb). Post bar: Featured No | ★ Yes (one per blog), Card image (own image upload = post.cover, ✕ removes).
- Page and post bar line 2: Address (slug; the home page has none), Title at the top Off | On (page.header). A live address no longer changes when a page is renamed (it follows the name only while it is still "new-page" / "post" / "blog"). Blog pages: Arrows on its posts, Post details on its posts, Its title shows (page.titleMode).
- Discard beside Undo (in-place Discard | Keep, E.discardDraft).
- Images: upload and replace go through E.storeImage and ride in Publish (checked with the stub: the new card image and site.json both in the commit).
RETIRING /admin: not carried over (neither site needs them today, or Walid said not yet):
- Site CSS and Head (Walid: not now). Code tool, Files tab, Editor CSS, Push office, Office look / Customize, zip download.
- Text style / align / indent of a text block; image Fit and zoom switch; gallery layout, captions, slides; video title; list style and left column width; library columns, gap, cover shape, All label, spine colours; post cards gaps, limit, featured look, card look, zine and paper settings; post details separator; page link separator, gap, strength, text style, underline; page links align, marker, text style, padding, gap, mark; arrows (pager) block.
- Block looks (Master → Blocks), text styles other than body / heading size and font, colours beyond page / text / lines, Post arrows details beyond on / look.
- Page columns (colset), page padding / max width / corners / shadow, Groups (page.section; walidalwawi has 4 groups, they do nothing with paper sheets), post moved to another blog (page.parent), its posts' title mode (page.postTitleMode), header / footer pages, more than one menu, glass, post master (site.postBox / postLayout).
- Sheet corners, shadow, grain, gradient fill (a sheet that has one keeps it until a swatch is chosen), edge shapes other than Stamp.
- STACKS (30 Nov 23:58, office v27): a post or book stack hangs below its page whenever no other page of the sheet lies under it (samt phone: 5 posts and 108 books no longer sat on top of each other beside the sheet). Full walk (walk.py) again on both sites, desktop and phone: no script errors.

## 1 Dec 2026 (Opus) — engine #4d7c0f, office v28+
- BUG A FIXED (live sites, at the next Publish): resizing a window across the 760px line without a reload (iPad split view, turning the iPad) left Samt's Library blank under the menu. Cause: on desktop the Cover sheet lies side by side, so the runtime lined its papers up to the longest page with an inline min-height; on a phone the Cover is stacked, that min-height stayed, the Menu strip measured 812px and pushed every page underneath it off the screen. Now pinLen clears those heights on any track that is not a row, and a matchMedia listener re-reads the phone ★ page / pin / page order and re-applies the plan for the open page (bdLayers reMq). Fresh loads of every checked page on both sites, desktop and phone, are pixel-identical before and after; only bd.js changes in a no-change publish. Resized pages now match fresh loads (≤1% antialias). Not done: the pinned-pane scroll listeners are still bound once to the pin of the layout the page loaded in (both sites use the same pin on desktop and phone, so nothing shows).
- BUG B FOUND AND FIXED (engine #c2410c; changes samt.co phone at the next Publish): it was not Safari. Since Walid published Cover with a 15% left inset on desktop (ml 15%) and a 35% strip on the phone (mbM 65%), the desktop rule `flex-basis: calc(100% / var(--n) - 15vw)` on the About pane (written because the desktop lays Cover side by side) leaked into the phone, where Cover is stacked: About became 58px shorter, so the Menu pane rode 58px up and only "ABOUT" showed, cut at the top, with the rest of the strip empty (also white gap under the strip, and on /about the menu covered the text). Reproduced in Chrome on the live files. The phone block now undoes the desktop pane margins / flex-basis when the phone does not use them (sheetBoxCSS-era code in layerPageCSS: `undo`). Only change in a no-change publish: one line in samt bd.css (`flex-basis: calc(100% / var(--n));` in the phone block); walidalwawi output unchanged; every checked page identical except samt phone pages, which now show the three links from the top.
- OFFICE v28 (1 Dec): (1) Images block tapped in Window: Layout Grid | Columns | Rows | Free | Slides (props.layout) and, for grid / columns, Across and Gap per device (cols/colsM, gutter/gutterM; rows: rowH/rowHM); a blank phone value follows the desktop. (2) Columns on every page and post (not Menu/Index strips): "Site · N | Own" (page.ownLayout + page.colset, cloned with fixLayout the first time, as the engine's page-own does); own: 1 | 2 | 3 on desktop, Centred | Full width for one column, Widths (SPAN_PRESETS) and Gap; phone 1 | 2 and its gap. Site → Frame holds the same for site.layout. (3) Padding ↑ → ↓ ← on the tools line for a page (page.box p*/p*M, px or %) and a sheet (k.box p*/p*M, px). (4) Edge on the styling line for sheets and pages: Shape · Line · Corners · Shadow, the chosen one shows its fields (Straight | Stamp; Line Off | On + colour + px; corners px; Shadow None | Soft + size + strength); a small red dot marks the ones that hold a value. Stamp and Line are one engine field (rim.shape), so one replaces the other (the reading line says so); a new shape drops the old shape's size (the old office wrote size 100 / gap 50, which the engine reads as 100px holes). On a PAGE every edge setting, like colour and thickness, makes it a Card (engine: own paper, corners and shadow are painted only on a card, and a card scrolls on its own). Only the changed key is written. A field left by tapping a button redraws the bar after the tap (afterTap) so the tap is not swallowed. Checked in headless Chrome only.
- OFFICE v29 (1 Dec, Walid: "move this whole bottom tool bar to become a proper clean left side tool bar", then corrected: pages | MAP | tools). THE TWO-LINE BAR RULE IS REPLACED: the bar is now ONE vertical tools panel at the right edge of the screen, full height, fixed 276px (the map never resizes when the selection changes; it got the bar's old height). Order inside, top to bottom: Live · Undo · Discard · Publish (moved out of the map head, which no longer fits beside a third column), the name field, the styling (what was line 1), a quiet divider, the tools and subtools (what was line 2), and at the very bottom whatever deletes (Delete page / post / strip / blog, Dissolve, Remove block — moved there by endMove after each draw). Labels above fields, fields and segs full width and wrapping, chip rows wrap (the 108-book row scrolls down inside 240px); the panel scrolls down, never sideways. Fields with an empty label no longer draw one. The mat stays under the map. Phone: map, then Live/Undo/Publish, then the tools as a block (in the one @media block). Full walk (walk.py, now clicking by data-do + data-v and undoing through the office's own Undo) on both sites, desktop and phone: no script errors, every undo returns the exact model.

## 1 Dec 2026 — Walid's strip rule in the engine (BD_BUILD #4338ca, office v31)
- RULE (Walid): a sheet's side is at most the window and at least its content; the drawn size is used only between the two.
- CAUSE of the cut Menu on samt Phone: Walid had made Menu a Card page (own look). A Card's paper has a FIXED height (the drawn size) and scrolls inside itself, so with Cover's bottom dragged to e.g. 92% the strip was a 62px scroll box holding 140px of menu: in Chrome ABOUT and the mark were cut at the bottom; in Safari, scrolled to its end, JOURNAL went off the top. Second fault: on every pinned stacked strip the content + the sheet's full end margin ran past the window (pane overhung by content − drawn; also drew a false scroll line on the right edge).
- NOW (sheetPinCSS / layerPageCSS / runtime pinLen + paperNeed): stacked strip = height auto, min drawn, max window, and the end-margin spacer shrinks so strip + margin = one window. Side by side (samt desktop Cover): when the Menu's nowrap links do not fit the drawn 15% (narrow windows, < ~960px), the runtime writes --k-pl = what they need; the strip widens to that and About starts that much later and is that much narrower (never cut at its start). Pages below/underneath still start after the real strip (--bd-pin-*).
- Office: the reading beside the mat adds "its content needs N%" when the selected strip's content is bigger than drawn (read from the Window frame). The map's red size tag still shows the drawn size.
- Checked (headless Chrome only): no-change publishes of both sites, every page desktop 1440 + phone 390, pixel-identical except the right-edge scroll line on walidalwawi sheet-3 / eoup (it was drawn because the strip pane overflowed; now gone) — geometry measured identical. samt at mbM 92/88/85% (Menu card): strip = 140px content, all links + mark shown, Journal paper starts at 140. Desktop 761/900px: links no longer cut, About starts at 0. NOT checked in Safari; pinned-FIRST strips (no site uses one) only got the max-window cap.

## 1 Dec 2026 — Isolate / Flat (eye) real pages = the Window's pipeline (office v32)
- Before: sheetDoc() drew E.spreadDoc + patch CSS, so Isolate had no site head (serif fallback), the sheet menu as a bulleted blue list (its rules only cover .bd-ly-strip / .is-strip / .bd-ly-edit), About squeezed.
- Now (office.js isoDoc / isoFrame / isoPlace / realPages): one frame per page of a sheet, window-sized, holding the real published page opened on that page (exportLayered + layerDoc + exportCSS + exportJS with the runtime, exactly as Window). Inside it the content layer's blocks, the other sheets and the sheet's other page are hidden; the frame is clipped to that page's paper (measured after the runtime has sized the strip) and the paper's top-left corner is laid on the page's box on the map. Frames are reused, a new drawing loads unseen and swaps in when measured, nothing rebuilds while a bar is dragged; during a glide only the transform changes.
- Proof (headless Chrome, tests in /home/claude/audit/iso/iso.py): for every page of every sheet on both sites, desktop and phone, the paper size and the position, size, font, list style and underline of its first 12 elements are identical in the Isolate frame and in Window (16 of 16 MATCH). Screenshots side by side in /home/claude/audit/iso/cmp_*.png.
- Known: the paper is laid by its corner on the drawn box, so where the real paper is bigger than drawn (a strip whose content needs more, a page starting under a pinned strip) it runs past the drawn box instead of being squeezed into it. Not checked in Safari.

## 1 Dec 2026 — tools panel reorganised (office v33)
- Walid's marks on a desktop screenshot: remove the MAP label; the mat under the map goes to the top of the tools panel; + page / + sheet go there too; the eye must read clearly; the Cover's Menu box in the pages panel was an unreadable "M".
- NOW: map column = views · eye "Real pages" · Desktop|Phone, then the map to the bottom (the reading line sits small at its foot, #bd-of-say). Tools column = Live/Undo/Discard/Publish, then one card: + page + sheet, the path chips (#bd-of-tabs, nav.bd-of-crumbs), then the scrolling part (#bd-of-bar): name, STYLE, LAYOUT, BEHAVIOUR, CONTENT, DETAILS, delete. Same structure for sheet, page, post, posts list, books, Blog, block, Site tabs. The site button stays at the foot of the red line.
- Where things went: sheet = style (thickness, colour, decoration, edge) · layout (padding; vault: pages lie, screen rests on) · behaviour (when a post opens, strip) · Dissolve. Page = style + sheet's look state · layout (padding, columns, clear margins) · behaviour (type, title at the top, blog switches) · content (Window: + Text …) · details (description, address) · Delete. Post = layout · behaviour (title at the top) · details (heading, date, short text, featured, card image, address, order) · Delete post. Block = name + Done · layout (Images layout / across / gap; post cards / across) · behaviour (fold, starts, post card, topic filter …) · content (B I Link, replace, add images, rows, words …) · details (caption, description, book title / author …) · Remove.
- Checked in headless Chrome only (walk.py → w5: no script errors, no undo mismatch; the four look.edge CLICKFAILs are the old walk artefact; t15.py: add row, path chips, eye, site tabs, labels; screenshots in /home/claude/audit/cl/s3). Not checked in Safari or with a finger.

## 1 Dec — design audit (office v35)
Checked against the UI/UX Pro Max checklist and Design with Intent, from headless-Chrome screenshots of both sites at iPad landscape 1366×1024, iPad portrait 1024×1366 and iPhone 390×844 (Explode, Flat, Real pages, Isolate, Window, sheet, page on a sheet, page underneath, blog page, posts, post, library, books, every tapped block kind, every Site tab, sheet and page edge drags, Delete / Discard confirms, Publish states, error line, site switch). Shots: /home/claude/audit/da/before and /after (da.py). No Safari, no finger.

| Item | Finding | Severity | Fixed |
|---|---|---|---|
| iPad portrait layout | Map column ~410px: Desktop/Phone ran under Undo/Discard; "Live" cut to "ive"; map tiny | high | yes — columns are fluid (clamp 230–290 · map · 264–300), the view row wraps (room left for the ruler), status sits above Undo/Discard/Publish when the column is narrow |
| Discard confirm | "Discard" (red) sat beside Publish (also red); status squeezed to ":" | high | yes — while asking, only "Discard changes" and "Keep" show |
| Grey text contrast | --of-mute #8a8a8f = 2.9:1 on fields, 3.1:1 on ground (labels, Live, off segments) | high | yes — #66666b (4.8:1 / 5.2:1) |
| Selected text contrast | light red #ffd9d6 on red #e0312b = 3.5:1 | med | partly — #fff0ee (4.1:1), same red; 4.5:1 needs white text or a deeper red (Walid's call) |
| Post / book stacks | white on #9b9b9e = 2.8:1 | med | yes — #737377 (4.7:1) |
| Sheet names in the pages panel | name starting on the red line was cut by it ("READING", "OMMENT") | med | yes — names start 6px right of the line, 11px |
| "underneath" label on the map | cut at the box edge ("erneath") | med | yes — ends with … when the box is narrow, darker |
| Long titles in post / book lists | ran past the panel on phone and iPad | med | yes — one line, ends with … |
| Pressed feedback (touch) | only :hover, which iPad does not show on tap | med | yes — :active darkens chips, segments, path, list boxes, stacks |
| Focus visible (iPad keyboard) | no focus ring anywhere | med | yes — red ring on :focus-visible only |
| Disabled look | Discard faded, Publish greyed differently | med | yes — one look (40%) for every disabled button |
| Slider touch area | thickness / speed slider 18px tall | med | yes — 32px tall, same thin track |
| Type below 11px | sheet names, size tag, slider ends, map sheet names at 10px | med | yes — 11px (page names inside the tiny boxes stay 10px) |
| White colour well | Site → Colours "Page" white swatch invisible on white | med | yes — hairline round it; swatch border a little darker |
| Shadow on the site switch | popover had a drop shadow (rule: no shadows) | med | yes — hairline only |
| Error line | 11px thin red text at the foot of the map | med | yes — weight 500 when it is an error (place unchanged) |
| Naming | "+ Books" next to "+ Book" read as the same thing; "+ Link/Row/Item" without the red + | med | yes — "+ book", "+ books from pictures", "+ link", "+ row", "+ item" with the red + |
| Reduced motion | the 340ms view glide ignored the iOS setting | med | yes — jumps at once when Reduce Motion is on |
| Empty tools panel | in Explode with nothing chosen the panel is blank under + page / + sheet | low | no |
| Scroll areas without a sign | tools panel and 240px book/post rails scroll with hidden bars; last item cut mid-line | low | no |
| Map names in Explode | lower sheets' names show through tracing paper (faint duplicates) | low | no |
| Sticky hover on iPad | the last tapped chip keeps its light hover tint | low | no (a hover-only block would need a second @media) |
| Placeholder-only padding fields | ↑ → ↓ ← placeholders, aria-labels present | low | no (no hint text wanted) |
| Phone pages list | 46vh list cuts a stack in half above "site" | low | no |
| Menu page name field | Walid's Menu page shows its real title "–" in the name field, "Menu" elsewhere | low | no |
| Remove book | no confirm (Undo works) | low | no |
| Tops not aligned (iPad portrait) | tools card starts lower than the map when the status wraps | low | no |

## IDEAS FOR LATER (Walid, 1 Dec 22:48) — not built; mock up first, when he says
1. MAKE A BLOG BY GROUPING. Two ways to a blog: (a) make a page, then turn it into a blog (exists: Type → Blog); (b) select several stray pages (multi-select in the timeline / tree), "Group" → they become that blog's posts, and a new blog page is put above them holding a contact sheet (the post cards block: every page's thumbnail). New pages can then be added to the group, and they follow the group's rules (the All posts master: columns, space, arrows, titles). Engine fit: page.parent = the new blog id, blog page with a posts block, posts keep their slugs (addresses never change by themselves). Ungroup = the reverse.
2. CARDS THAT MOVE ON THEIR OWN. A Card page on a sheet gets its own motion: it slides / fades IN when its sheet reveals it, and animates OUT when a sheet moves away or slides over it, so it reads as a separate piece lying on the paper, not printed on it. Needs: per-card appear / leave (direction, delay after the sheet, speed), run by the runtime from the sheet's state change (bdLayers is-st-*). Check against the six laws: the sheet still moves in straight lines and is never split; the card is a loose object on it.
