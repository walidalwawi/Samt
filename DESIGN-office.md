# DESIGN-office.md · rules only for /office (samt.co and walidalwawi.com)

Read DESIGN.md first; this file only adds what belongs to the office. Same copy in Samt and Walidalwawi.

## Tokens (office.css :root) · the shared industry set (DESIGN.md §2) under office names

- `--of-ctl` 32 (inside a track 28) · `--of-fs` 14 · `--of-fs-s` 12 · `--of-fs-in` 16 (fields).
- Spacing `--of-s1` 4 · `--of-s2` 8 · `--of-s3` 16 · `--of-gap` 12 (between cards and columns; 16 round the window).
- Corners `--of-cr` 8 · `--of-cir` 6 (inside a track) · `--of-sr` 12 (surfaces), in both themes.
- `--of-ease` cubic-bezier(0.2, 0, 0, 1) · 200 / 300 ms.
- `--of-red` is the EDITING accent (#0400f6, the name is old); `--of-look` is LOOKING (#474747); `--of-danger` (#d92d20) only for delete / dissolve / discard.
- The office's own phone layout starts at 600. The sites it edits keep their own breakpoint (760), which is the sites', not the office's.

## Words

- The timeline (the pages panel), the cover (the state the site opens in), sheet, page, post, blog. Never "home", "layers", "strip" for a page.

## The view bar

- **One mat of seven stops, in this order: Explode · Flat · Isolate · Window · eye · Cover · pen.** One fill sits behind them and one small triangle (10 × 7) rides a faint ruler under the mat, never touching it. Faint dividers between buttons, except Window–eye and Cover–pen (pairs), never beside the fill.
- **Accent = editing, grey = looking**, for the fill and the triangle alike; the triangle stays a triangle. Looking at the window stretches the Window fill over the eye; editing the cover stretches the Cover fill over the pen. Explode is looking.
- **The bar scrubs**: dragging the triangle or the fill moves through all seven stops, size and colour blend between stops, it settles on the nearest stop on release. A tap without a slide is a tap.
- **The window carries an outline that says what you are doing**: accent with "Editing", grey with "Looking". The cover being chosen gets the editing one.

## Views and modes

- **Only one view is on at a time** (Explode · Flat · Isolate · Window · Cover). A control that belongs to one view shows only there (eye and pen only in Window).
- **Editing (pen) is the default; looking (eye) is second.** Pen = tap to edit, no navigation, no motion. Eye = navigate only.
- **A tap in the timeline picks; it never changes the view.** Only a page's posts / books tag goes on to Isolate (Explode stays).
- The map ruler is faint dashes (one every 5% of the window, longer every 25%, accent on each window edge), in every view except the cover, and it zooms with the view.
- In Flat and Isolate what is selected gets a low accent wash (not in Window, which has its outline). Pages underneath are very light grey with fine hatching.
- A blog's posts hang across its sheet's direction (beside a tall sheet, under a wide one). A posts stack always lies straight under its blog sheet.

## Placement

- One top band: the timeline's head (site, + page, + sheet) and the view bar start on one line.
- Timeline on the left (its head: the site button, + page, + sheet), map in the middle, tools on the right; Live · Notes · Undo · Redo · Discard · Publish at the tools' foot. There is no tree and no path of chips: the timeline is where you are.
- The timeline column is exactly as wide as the timeline it shows.
- A five-step setting (Thickness, Speed) is a track of five dots, empty → full, with its two end words under it; no slider.
- **The tools stand on the ground, never on a card.** Each setting is its own card (12 corners, a hairline, no card inside a card); its label is a ■ mono capital with the source tag (Sheet / Site / Own ↺) on the right. Decoration choices show their paper; Space is the box drawing (four shaded sides, the content in the middle).

## The tools panel (3 Dec)

- **The first row says what the tools edit:** site › sheet › page › block (a post shows its blog before it; Posts / Books when a list is open) in one track. The one being edited is the filled chip; a tap on another steps to that level. Names are cut with … when the column is narrow.
- **One list per level, no headings inside it (3 Dec, notes 55–61):** the site is one panel with no tabs: Text, Headings, Links, Colours, Frame, Pages, Motion, Vault, one under the other, each under its heading. A sheet is one list with no headings: tracing, colour, decoration, edge, padding, **Pinned**, dissolve.
- **A page or a post has two tabs, beside its name on one row:** **Style** (its look and spacing, type, title at the top, description, address, and delete as the last thing) and **Content** (every thing that can be added, always open; a block chosen on the page shows its tools under them, and the list moves to them).
- **Pinned** lives on the sheet: it names the sheet's two pages; the tapped one always stays on screen, a second tap lets it go.
- **A setting between two ends is a slider** (Tracing, Speed): a line that fills up to its knob, the two ends named under it. No rows of dots.
- **Tools that belong together share one card (4 Dec).** The library is the model: (1) Corners + Shadow, the look that follows all libraries; (2) Filter | Titles, each one toggle button (filled = on), side by side; (3) Place on the page; (4) the chosen book: its cover (a tap replaces it), its number and order, Title, Author, Link, Filter, Remove book; (5) + book · + books from pictures.
- **Following is a grey wash, not a fade:** the field lies on grey and its controls lose their colour; nothing is made faint.
- **A field that follows its sheet (or the site, or all blocks of its kind) is grey and cannot be touched.** Its tag (Sheet / Site / All …) is a toggle: tapped, it reads Own and the field can be set; tapped again, the value goes back to the sheet.
- New tools start at their top: the list scrolls back when what it edits changes.

## Light and dark (4 Dec)

- The office follows the device: light when the device is light, dark when it is dark. There is no switch in the office.
- Only tokens change. Every wash and hairline is written from two number tokens: `--of-k` (the ink) and `--of-w` (the paper). No colour is written as a bare black or white wash.
- In dark the accent is a lighter blue (#6a67ff), so lines and chosen things still read on a dark ground.
- **The tools sticker is blue (#0400f6) on the light office and black on the dark one.** Its ground is one token, `--of-st`; white type on both.
- The real page shown in Window keeps its own colours in both.

## The tools are a sticker (4 Dec)

The tools panel is one black label made of joined panels, after a shipping sticker Walid chose. It applies to the tools only (iPad column and phone sheet); nothing else in the office wears it.

- **Panels:** every card is a panel in the sticker's ground (`--of-st`: blue by day, black in the dark) with a 20 px corner. Panels touch; their round corners make the notch between them. No gaps, no lines between panels.
- **Type:** white on black. Labels and chips are mono capitals at 12 px; names and option buttons keep the office face.
- **Controls:** a white 1 px outline with a **3 px corner** (buttons, swatches, tiles, the cover). The chosen one is filled white with black text. Fields are a single underline.
- **Following** reads as an underlined grey word (Sheet / Site / All …) and a dimmed control; own reads white.
- **Red** only for remove, delete and dissolve, as an outline.
- **Gauges (4 Dec).** A number is a gauge: a small mono name, the number large (28 px), and beside it a thin upright bar with a tick at its value. Gauges sit two to a row. Drag anywhere on a gauge, up or down, to change it; the number can still be typed. Padding (Top, Right, Bottom, Left) and the Edge numbers (Corners, Line thickness, Shadow size and strength) are gauges.
- **A setting between two ends is one wide bar** (Tracing, Speed): it fills up to its value, the number sits inside it, the two ends are named under it.
- **Related tools share one panel (4 Dec).** Inside a panel the fields lie flat with a hairline between them.
  - Sheet, page, post: (1) the look: Tracing, Colour, Decoration, Edge and Padding, the same panel on every sheet and page; on a page each field carries its Sheet / Own toggle. (2) where it sits and how it behaves: Columns, Type, Title at the top (sheet: Pinned). (3) a blog's own settings. (4) its details: Description, Address. Delete or Dissolve stays alone, last.
  - Site: one panel per heading: Text, Headings, Links, Colours, Frame, Pages, Motion, Vault.
  - A chosen block: its look · its layout and behaviour · its content and details.
- Control height and type sizes stay on the shared tokens. The gate accepts the sticker's corners (3 and 20) beside the two corner tokens.

## The map's lines (4 Dec)

One rule: **a line is solid, and its weight and colour say what it is.**

| Thing | Line | Fill |
|---|---|---|
| Sheet | 1 px dark | none |
| Page | 1 px faint | none |
| Block | 1 px fainter | white, with its kind's pattern |
| The chosen page | 2 px blue | one light blue wash |
| The chosen block | 2 px blue | blue wash; its page steps back to a 1 px blue line with no wash |
| Screen | 1 px blue, **dashed** (the only dashed line) | none |

- No dotted lines, no double lines: a chosen block is outlined once.
- One thing is lit at a time. While a block is chosen, only its bars show; the page's handles come back when it is let go.
- A page's name is a small tab in its top-left corner (blue when chosen), clear of its blocks' names.

## Editing in Window (3 Dec)

- **A change never loads the page again.** The new drawing is compared with the one that is up, and only what differs is written into it: its styles, an attribute, a word, a part put in or taken out. Every picture stays where it is. The page loads again only when blocks are added, moved or removed, after an undo, or for another page or device.
- **A changed page is patched at once**: no half-second wait (the wait is only for arriving in Window).
- **One thing at a time:** while a block is chosen only its own bars can be dragged; the page's edges come back when the block is let go.
- A drag moves an outline only; the page takes the change when the finger lifts.

## Sheets

- No peeks and no edges: a sheet that steps aside slides fully away.
- Only one page on the whole site may be pinned ("Always on screen"). A pinned sheet always rests on its pinned page.
- A page becomes a Card when it gets its own colour, thickness or edge; giving the last one back returns it to the sheet's paper. Every look field shows where it comes from (Sheet / Site / Own); see the tools panel for the toggle.

## The Drawing theme (Walid's own, 1 Dec) · the only look since 3 Dec

- Ground white → #d6d6d6 (colours and labels only: sizes, corners and weights are the shared set), square paper, dotted sheets with the chosen one solid + wash, mono capitals for labels only (JetBrains Mono), dot-grid timeline.
- Explode: layers straight above each other (rotateX 58 · rotateZ −45), steps of 22% of the map height while they fit (never under 12%), the screen its own layer on top, dotted corner guides, a loose line from each blog page to its posts.
- It changes only the look; layout, sizes and the colour rules stay.

## Destructive actions

- Held to activate, as DESIGN.md §4 says: Delete, Dissolve, Discard, Remove, Unlink, Cancel (placing a block, a note) and the ✕ on a picture all carry `data-hold`; no "Delete · Keep" pair any more.

## Moving between views (3 Dec)

- **A view change never rebuilds the map.** The map is drawn once for a stretch of the ruler (Explode ↔ Flat, Flat ↔ Isolate, Isolate ↔ Window) and then only moved: one transform on the drawing (the 3D turn and the layers' lift in Explode), opacity for what fades (`--of-i`), nothing else. It is drawn again, sharp, once when the glide lands. The same holds while the view bar is scrubbed.
- **The work first:** a tap on a view draws the timeline and the tools for that view at once and sends the view bar's fill to its stop; then the map glides (300 ms, the one curve).
- **A part of the office is rebuilt only when what it shows has changed** (the view bar, the timeline, the foot); a tap that changes nothing there leaves it alone.
- **The view bar is never rebuilt by a tap beside it** (site, timeline, device, solid, Refresh, the tools bar's arrow), and its fill is placed only after the chosen button has taken its size.
- **Checked on the phone, tap by tap:** `qa/taps.js` looks at the moment after every tap, not only at screens at rest.
- **Nothing is measured while something moves:** the map's size is read by its resize observer only; pages are measured for their wireframes after the glide, once per page and device.
- **Window loads its page only after it has been on for half a second.** Passing through Window on the way to another view loads nothing.
- Paper order on the flat map is the real order: lower paper is drawn first (a blog's posts lie over the pages underneath).

## Motion exceptions

- The view bar fill and the map glide in 300ms on the shared curve; the site's own sheet motion (site.layers) is the site's, not the office's.

## Gate exceptions (allow-list in qa/screens.js)

- The timeline boxes, posts / books stacks, tree rows, swatches, tiles and source tags are content, not controls (R6).
- Map drawings (sheets, pages, frames, guides) are drawings: R3 / R4 / R5 / R8 do not apply inside the map.
- The page frames in Window are the real site, judged by the site, not the office.
- **Wireframes on the map (3 Dec):** in Flat and Isolate every page shows its content as a wireframe — each block a dashed box named in small mono capitals (text as faint lines, pictures with a cross), each column of the page grid a faint band — measured from the real page, never guessed. A block box is dragged to any page: onto a block = before or after it, onto a column band = the end of that column, onto a page = its end.
- **Bars stay in Window:** in Window with the pen, the chosen sheet or page keeps its red bars on the real page; a page smaller than the window has a move grip (top left, editing colour) and moves on quarters of the window, keeping its size.
- **One way of working in every view (3 Dec):** Flat, Isolate and Window edit the same things the same way; only the drawing differs (wireframe or the real page). The chosen block has a bar left and right (its width and place on the page grid, in whole columns), a bar under it where a height means something (picture, video, code), and a move grip at its bottom-left corner (to another place, column or page).
- **The office on a phone (3 Dec):** the view bar starts with the timeline button, before Explode; it shows the timeline in the map's place and is filled while it is on. The second row holds only solid, the device and Refresh. The tools are a bar at the bottom: the name of what is chosen (page, sheet or the site) on one side, an arrow on the other. A tap on a page, a sheet or the site never slides the tools up: only the name changes. The arrow slides them up and down; there is no handle and no drag. iPad and desktop keep the three columns. Up, the tools are three fixed parts: the name bar, the tools (the only part that scrolls), and Switch site with Live · Undo · Publish at its foot; the foot never moves when the tools change, and new tools start at their top.

## Refresh and the build dot

- Refresh sits at the end of the view bar's second row (phone: its right end). It saves, then reloads. The dot in its corner is the build colour: a new primary colour on every release, as in the Body — Dept. office.

## Tabs

- Icon only unless chosen (DESIGN.md §4): the site tabs (Type · Colours · Frame · Motion · Vault), and on a phone the view bar (Explode layers · Flat grid_view · Isolate center_focus_strong · Window web_asset · Cover book). On iPad and desktop the view bar keeps its words. Add stays a big named button.
- Solid paper (for looking only) is one switch (opacity icon) in the view bar, shown and working only in Flat and Isolate; Window and the cover always show the paper as made.

## Strict sizes

- A page can be larger than its content, never smaller. A sheet can be larger than its pages, never smaller.
- A drag that would cut into content stops exactly on it, and the status line says what held it.
- A page whose content is taller than one window scrolls, so one window is the least it must keep.
- A page that is already too short can only be made larger.

## Colour rows

- One row, in this order: default (a swatch with the link icon, follows the master), none (a slashed swatch), the site's own colours (Page, Lines, Text), any colour.
- Default and none are swatches, never word buttons.

## Padding

- Padding is always gauges two to a row with a lock between the rows; the lock moves them all together.
- Call things by their trade names (padding, margin, gap), never by a description ("space around the content").

## No breadcrumbs

- Never use breadcrumb buttons (Site / Sheet / Page in a row) anywhere. The map is how you choose what the tools edit.

## The tools are a readout (v134)

- Panel near-black; values large and light; names in small grey capitals; hairlines between rows; a dark band names a card.
- Pick one of a few: a pill track, the chosen one a dark disc. A look is drawn in a disc, not named.
- A switch is always a full row: its name, then an Off / On tag at the far end.
- A number is always a ruler gauge: value, ticks with a bold marker, its name last. It is dragged sideways.
- Inherited settings carry the master tag (link icon). Filled = follows its master; a tap breaks out, a tap goes back.
- Buttons are outlined pills that fill the width; removal in a warm line; Publish is the only filled one.
- Loose pages are called cards; blog pages are stacks.

- The office ground is always lighter than the tools panel, by day and by night.
- Nothing solid sits behind the tools cards: the office shows through the cut-outs between them, on every device.
- The tools are one window-high column: the name pinned on top, the actions at the bottom, the tools scrolling between them.

## The tools: three parts, two pinches (v143)

- The tools column is the name bar, the panel, the foot. Only two pinches exist: under the name bar and above the foot.
- The panel is one rounded box that scrolls inside itself. Nothing in it is a separate card: no corners, no curves, a hairline between groups.
- The foot is Live, undo, Discard, Publish and the site switch as one part.
- On a phone the bar with the arrow is the name field itself (same text and size). It is read-only while the tools are down and editable once the arrow has raised them. The name is never drawn twice.
- This replaces "one window-high column" (v142): no sticky name, no filler.

## One order for all the paper (v150)

- Sheets, cards and stacks lie in one stack. Anything can be dragged above or below anything else in the timeline; Explode and the live site follow.
- A sheet is always on screen. A card shows when it is opened: it then covers the sheets below it, and the sheets above it stay on top.
- A blog's stack always goes with its blog.
- The one rule left: the sheet that holds the pinned page stays on top.
- There is no Isolate view. The views are Explode, Flat, Window (+ look), Cover (+ pen).
- This replaces every "pages underneath" rule.
