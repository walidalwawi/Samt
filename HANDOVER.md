# HANDOVER — 30 Nov 2026

Read this first, then CLAUDE.md (long, the history of every decision). This file is the short version of where things stand and what to build next.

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

## THE NEXT JOB: build the model into /office

Walid's two sketches (30 Nov) are the spec. The model is those sketches made to work. Open `design/office-model.html` in a browser and use it before writing anything.

### His marks (keep exactly these, nothing else)

- thin black outline = a sheet
- grey box = a page on a sheet (name written inside)
- pink box = a page underneath
- red = everything he controls or measures by: the screen frame (with diagonal corner ticks), the join between a sheet's two pages, the drag bars, the line in the sheets panel
- condensed type, lower case, square corners, no shadows, no rounding, white ground

### Left: the sheets panel

- top: `+ [page] [sheet]`
- sheets listed top to bottom in stack order, each an outlined box holding its grey page boxes, laid side by side or one above the other as the sheet really is
- ONE red vertical line = the screen's edge. A side-by-side sheet is placed so the page the screen rests on starts at the line (so About sits left of the line, off the screen). The page the screen rests on has a red outline.
- below a red rule: the pink pages underneath (a blog's posts as one stack)
- drag a sheet by its name up and down to restack. It can never go below the red rule.
- drag a page onto another sheet (room = it joins; full = the two pages change places), or below the rule = it lies underneath
- `settings` at the bottom: for the tapped sheet (name, side by side / one above the other, screen rests on, swap, Paper slider, full screen, dissolve) and the tapped page (name, clear margins, edit, delete)

### Right: the map, `flat | explode`, `desktop | phone`

- flat = everything where it really lies, at true scale, screen = red frame
- explode = each sheet moved down by 20% of the screen, one more step per sheet from the top (top +20%, next +40% …), underneath stays on the screen
- tap a sheet = it comes to the front, STAYS in the map. Above it: `[sheet name]`, then `[page name] [edit]` for each page.
- only `[edit]` opens a page for editing
- front sheet has four solid red bars (its edges). A tapped page has four hollow red bars (its own margins). Drag = resize, snaps to 5% of the screen.
- a line of plain text top right says what just happened ("Cover · right edge 85% in")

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
| Paper slider | `paperNums(t)` / `paperOf(see, blur)` → `k.alpha`, `k.blur` |
| every change | `E.snap()` before, `E.changed()` after; Undo = `E.doUndo()`; Publish = `E.publish()` |

Rules the engine enforces that the UI must respect: a sheet holds at most two pages; the join always lies on a screen edge; posts never lie on a sheet; `sheetFix` cleans on every change. Let the engine say no, then tell Walid in one plain line.

### NO PINNING (decided by Walid, 30 Nov 16:05)

Walid never chooses a pinned page any more. Three rules replace it, none of them a setting:

1. **A sheet slides until its far edge meets the screen edge, then stops.** If the sheet is shorter than two screens, part of the page the screen rested on stays in view (Samt: Menu stays beside About). The hidden page must be drawn the size it really shows (Samt About = 1088 wide, not 1280 squeezed by the pin).
2. **A post opening pushes its own blog's sheet away.** (Already in the engine: `site.postGo`, `k.out`.) Every other sheet that is not the top sheet also slides away for a page underneath.
3. **The very top sheet, if it holds no blog, stays, and everything under it starts beside it** — lower sheets and pages underneath alike (Walid, 30 Nov 16:23). This is what the engine's pinned sheet already does (`sheetPinOrder` keeps it on top, `sheetPinAbove`, `sheetInsets`, `--bd-pin-*`), so the office sets `k.pin` on exactly that sheet: top of the stack, no blog page on it. If Walid restacks, the pin follows the new top sheet. Edge to handle in plain words: a top sheet that covers the whole screen leaves no room under it.

First step is UI only: the office has no pin control and sets `k.pin` itself (the top sheet, when it holds no blog, pins the page the screen rests on), so the live sites and the Safari-sensitive runtime do not change. Only later, with a way to test Safari, move rule 1 into the runtime and delete pin from the engine.

### Order of work

1. Replace `mapView()` in office.js with the model's two panes (sheets panel + map), reading from `E.sheetGeo`. Keep the path line, `[edit]` → the existing `pageView()`.
2. Wire resize (red bars) through `layApply` / `layWrite`.
3. Wire restack and page moves.
4. Settings drawer.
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
