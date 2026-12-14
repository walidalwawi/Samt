# DESIGN-office.md · rules only for /office (samt.co and walidalwawi.com)

Read DESIGN.md first; this file only adds what belongs to the office. Same copy in Samt and Walidalwawi. Rewritten 11 Dec 2026 to match office v204; where an older rule and a newer one differed, the newer one is kept and the older one is gone. The build log in `CLAUDE.md` says when and why each rule came.

## Tokens (office.css) · the shared set (DESIGN.md §2) under office names

- `--of-ctl` 32 (inside a track 28) · `--of-fs` 14 · `--of-fs-s` 12 · `--of-fs-in` 16 (fields).
- Spacing `--of-s1` 4 · `--of-s2` 8 · `--of-s3` 16 · `--of-gap` 12 (between cards and columns; 16 round the window).
- Corners `--of-r` 6 (inside a track) · 8 controls · `--of-sr` 12 (surfaces).
- `--of-ease` cubic-bezier(0.2, 0, 0, 1) · 200 / 300 ms.
- The office's own phone layout starts at 600. The sites it edits keep their own breakpoint (760), which is the sites', not the office's.

## Always dark (7 Dec)

- **The office is always dark.** It does not follow the device and has no switch.
- The kit colours (13 Dec, shared with the Body — Dept. office): tools panel #111214, ground #1B1C1E, cards #292A2C, mats #1F2022, ink #EDEDEF.
- `--of-red` is the EDITING accent: **#6a67ff** (the name is old). `--of-look` is LOOKING (#b5b4af). `--of-danger` (#FF4D1C) only for delete, dissolve and discard.
- Every wash and line is written from two number tokens, `--of-k` (the ink) and `--of-w` (the paper). No colour is a bare black or white wash.
- **Lime (`--of-mst`, #D7FF2E) marks only the master's value inside a picker** (see Pickers), with #111214 text on a lime tag. It means nothing else in the office. Red is only delete, dissolve and discard (13 Dec; the mark was red before).
- The real page shown in Window keeps its own colours.

## Words

- **Tree** (the list of everything on the site), **cover** (what the site opens on), **sheet**, **page**, **post**, **blog**, **card**, **set**, **stack**, **loose page**, **Paper** (colour and tracing together), **Base** (the backdrop behind the paper).
- Never "home", "layers" or "strip" for a page. Never "page" before card, set, stacked or books ("card", not "page card").

## The app (7 Dec)

- **Two columns: the tools column and the map.** The tools column is, top to bottom: the tree, a pinch (drag it to split, 12–70% of the height), the name bar with the panel under it, a pinch, the foot.
- The foot is Live · Notes · Undo · Redo · Discard · Publish and the site switch, as one part. It never moves when the tools change.
- The name bar is 94px tall from 601px. The panel scrolls inside itself; nothing else does.
- **There are no hairlines in the tools (9 Dec).** Groups are separated by space and by mats, never by lines.
- **Lists have padding.**

## The tree (7 Dec)

- The tree took the timeline's place. One row each: the site, the Base, each sheet with its pages under it on a tree line in the order they lie, a blog's posts as a tag "N posts" in the blog page's own row, a library's count, each card.
- A posts stack gets its own row only once it is placed on the map, named "<blog> posts".
- **+ Sheet · + Page** at the tree's head, **+ Post** under a blog.
- **A tap on a tree row picks it and plays its opening.** It never changes the view.
- Rows can be dragged above or below each other; Explode and the live site follow.
- Each row has a cross (delete) and Dissolve, both held (DESIGN.md §4).

## The views (10 Dec)

- **Four views, in this order: Explode · Flat · Window · eye.** Isolate, Cover and the pen are gone.
- **The view decides the tools:**
  - **Explode and the eye:** no panel.
  - **Flat:** placement only. Rotate, Switch, Starts In | Out, Pinned, Comes in, a card's Margins, and **Make this the cover**.
  - **Window:** everything else.
- **The + works only in Window.** There is no + in the view bar. The components to add sit under the page's name in the panel.
- **The eye opens on the cover.** It keeps the tree, and tree rows take you to their page. A tapped block brings its tools.
- One fill sits behind the chosen view, and one small triangle rides a faint ruler under the bar. Accent = editing, grey = looking.
- **The bar scrubs:** drag the triangle or the fill through the stops; it settles on the nearest one. A tap without a slide is a tap.
- **Only one sheet at a time in Flat.** Every other piece of paper is dimmed to 22% and cannot be tapped.
- In Explode, a blog's posts lie under their blog.

## Paper: sheets, cards, sets, stacks (7–10 Dec)

- **Cards are real paper.** A loose page is a one-page sheet.
- **Paper** is the colour of sheets, cards and stacks. Every card has a **Base** (the backdrop), except blog cards.
- **A set is cards dragged onto each other.** It has one In | Out and its master look sits on its first card. A card can break out of the set's look (Own).
- **The window is a 6 × 6 grid.** Everything snaps to sixths, the smallest paper is a sixth, and the ruler has a short dash every twelfth and a longer one every sixth.
- All the paper lies in one order. Stacks keep that order.
- **Out paper waits outside the window.** A sheet leaves the way its hidden page hangs. A blog card leaves by its own side.
- **A card's Comes in has four arrows.** Cards have no Rotate.
- A card's shadow copy can be dragged; where it opens is drawn dashed.
- Paper moves with a round move button.
- **The pin is on the sheet only.** A pin pushes the content, not the paper. A page of a sheet has no Sheet card of its own.

## The tools panel

- **Breadcrumbs on every panel (9 Dec):** Site › set › sheet › blog page › page or post › Posts or Books › block. Each crumb is a tap back to that level. The first crumb reads "Site". The crumb row is 32px whatever it holds.
- **Title** (Off | On, Top | Bottom) is the first card, right under the page's name.
- **Own look** is one mat (#1F2022, 12px corner), closed by default, that opens down in place. It carries a dot when the page has its own look. Columns live inside it.
- **Nothing that changes the site is kept without a tool (9 Dec).** If the site does something, there is a control for it.
- Label lines are 24px.

## Pickers (10 Dec)

Every tool picks with one of three pickers.

- **COLOUR:** one row of 30px round swatches, 20px apart: the master's colour, the site's Paper / Text / Base, an own colour, the wheel. A triangle on top marks the chosen one; it is lime while the chosen one is the master's.
- **AMOUNT:** one 28px strip. Tracing is a checker that clears into the colour; everything else is a tick ruler. The value's triangle and its typed number sit on top.
  - The master's value is a lime tag under the strip that never moves. Tapping it gives the value back.
  - The number shows only when it differs from the master's.
  - Strips snap: in steps of 5 when the range spans 50 or more, otherwise 1.
- **OPTION:** one 36px pill track. The master's option is outlined in lime.
- **Off / On is a two-option track.** Decoration is a track of small pattern drawings.
- **Paper** is one label for colour and tracing together.
- **Padding** is four strips (0–120px), two to a row, with a lock that moves them together.
- **Font Size, Line height and Spacing keep the old readout:** icon · number · two arrows.
- No link symbols, no refresh circles anywhere.

## The map's lines (4 Dec)

One rule: **a line is solid, and its weight and colour say what it is.**

| Thing | Line | Fill |
|---|---|---|
| Sheet | 1 px dark | none |
| Page | 1 px faint | none |
| Block | 1 px fainter | its kind's pattern |
| The chosen page | 2 px accent | one light accent wash |
| The chosen block | 2 px accent | accent wash; its page steps back to a 1 px accent line with no wash |
| Screen | 1 px accent, **dashed** | none |

- The only other dashed drawing is where a card opens ("Opens here").
- No dotted lines, no double lines: a chosen thing is outlined once.
- One thing is lit at a time. While a block is chosen only its bars show; the page's handles come back when it is let go.

## Editing in Window

- **A change never loads the page again.** Only what differs is written into it. The page loads again only when blocks are added, moved or removed, after an undo, or for another page or device.
- A changed page is patched at once.
- A drag moves an outline only; the page takes the change when the finger lifts.
- The chosen block has a bar left and right (its width and place on the page grid, in whole columns), a bar under it where a height means something (picture, video, code), and a move grip at its bottom-left corner.
- A Code card sits in the site's tools.
- In the Links component every link is a row with an up and a down arrow to set its order.

## Moving between views

- **A view change never rebuilds the map.** It is drawn once and then only moved: one transform, and opacity for what fades. It is drawn again, sharp, once the glide lands. The same holds while the bar is scrubbed.
- **The work first:** a tap on a view draws the tree and the tools at once and sends the fill to its stop; then the map glides (300ms, the one curve).
- A part of the office is rebuilt only when what it shows has changed.
- Nothing is measured while something moves.
- `qa/taps.js` checks the moment after every tap on the phone, not only screens at rest.

## The office on a phone (8 Dec)

- **The tree is one line of 36px tabs**, edge to edge, with no mat behind it. A sheet is an outlined strip with its name in grey mono capitals; the chosen one is a white ground with dark text.
- **The device row (Desktop | Phone, Refresh) sits above the view bar.**
- The tree button is the bar's first stop. A 2px accent line joins it to the tabs.
- The tools are a bar at the bottom with the chosen thing's name and an arrow. A tap on the map never slides the tools up; only the arrow does. Raised, the name bar becomes the editable name field.

## Strict sizes

- A page can be larger than its content, never smaller. A sheet can be larger than its pages, never smaller.
- A drag that would cut into content stops exactly on it, and the status line says what held it.
- A page taller than one window scrolls, so one window is the least it must keep.

## Refresh and the build dot

- Refresh saves, then reloads. The dot in its corner is the build colour: a new primary colour on every release, as in the Body — Dept. back office.
- The sites show no update dot.

## Destructive actions

- Held to activate, as DESIGN.md §4 says: Delete, Dissolve, Discard, Remove, Unlink, the tree's cross and the ✕ on a picture all carry `data-hold`.

## Gate exceptions (allow-list in qa/screens.js)

- Tree rows, posts and books tags, swatches, tiles and pattern drawings are content, not controls (R6).
- Map drawings (sheets, pages, cards, frames, guides) are drawings: R3 / R4 / R5 / R8 do not apply inside the map.
- The page frames in Window are the real site, judged by the site, not the office.

## Clean tabs and tools (14 Dec, v262)
- **Two sizes.** Names are 15px in the ink; everything else is 13px in grey. No bold, no third size. The font readout keeps its own caption and number.
- **No mats in the tools or the tree.** Cards, folds, groups and rows lie on the panel or the ground. The one mat is the chosen tree row (ink at 6%). This replaces "groups are separated by space and by mats": space only.
- **One row height (40px) and one left edge** (16 from the panel's side). A level in the tree is the indent and its line.
- **A group's name** is small grey words with 24 above them.
- **Symbols are 16px and grey.** A state is a mark, not a button: the pin is a red mark, a count is plain grey words, Base is a 12px dot.
- **The end row** (Remove, Delete) is a red word with its bin, no fill.
