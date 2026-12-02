# DESIGN.md · Walid's taste for the office (/office)

Rules Walid set. Each one comes from something he said or showed. Read this before building or changing anything in the office.

## Controls

- **Icons are always Google Material Symbols** (Outlined, weight 300, no fill), never a word or a home-made drawing in their place. An icon-only button keeps its name as aria-label and title. Tabs that are a short set of places (Type · Colours · Frame · Motion · Vault) are icons.
  Why: "better than using text please use google material icons and make it in the rules that we always use them"
  <!-- 2026-12-01: mockup comment on the site tabs -->
- **The first thing under the tree is naming.** Site tools start with Site name, then the tabs, the same order as a page or a sheet (name first, then its settings).
  Why: "These go under the site name to maintain consistency with the pages and sheets settings"
  <!-- 2026-12-01: mockup comment -->
- **One button set for the whole office.** Every button, chip, path crumb and tab is 32px high with 8px corners (6px for a choice inside a track), 13px text at weight 500. A new control uses the ONE SET block at the end of site/admin/office.css; it never gets its own height, corners or weight.
  Why: "Buttons styling and states is a mess" — one set reads as one tool.
  <!-- 2026-12-01: reference recording "One set. Any shape." + note 27 -->
- **On = red fill. Nothing else changes when a control turns on or is pressed**: never its size, padding, weight or border. Pressed is only a darker fill.
  Why: "why the padding is gone so when clicked things jump, it's horrible"
  <!-- 2026-12-01: note 27 -->
- **Choices and tabs sit in a grey track; the chosen one is a raised red chip inside it.** In the tools panel a track is always one row, full width, never wrapped.
  Why: the tabs reference (on-state is a raised chip); a wrapped row ("Ruled" alone on a second line) looks broken.
  <!-- 2026-12-01: reference recording of tabs -->
- **Icons are 16px, sized to the text line, centred with equal space each side.**
  Why: the input reference ("match icon size to line-height", "centre icons in the caps").
  <!-- 2026-12-01: reference recording of an input -->
- **Colour means one thing each: red = selected / on / editing; blue (#2d6be4) = eye mode (looking, not editing). No other colour ever means "selected".**
  Why: Walid's own choice (note 22).
  <!-- 2026-12-01: "default is always pen which is red fill… if I click eye… blue" -->
- **Familiar tools are icons with no words**: undo, redo, notes, + page, + sheet.
  Why: *inferred* — fewer words, less clutter.
  <!-- 2026-12-01: notes 13, 20 -->
- **Hover styles only for a real pointer** (`@media (hover: hover) and (pointer: fine)`). A finger never leaves a hover behind.
  Why: *inferred* — Walid works on an iPad.

## The view bar

- **The view bar is one mat of seven stops, in this order: Explode · Flat · Isolate · Window · eye · Cover · pen.** One fill sits behind them and one small triangle (10 × 7) rides a faint ruler just under the mat, never touching it. Short faint dividers sit between buttons, except Window–eye and Cover–pen, which are pairs, and never beside the filled part.
  Why: Walid's own artifact "Office view bar" (1 Dec), approved: "amazing, apply this exactly".
- **Red = editing, blue = looking, for the fill and the triangle alike; the triangle stays a triangle in every state.** Looking at the window stretches the Window fill over the eye (blue); editing the cover stretches the Cover fill over the pen (red).
  Why: "the orange fill of Window just extends to also fill eye and becomes blue"; "keep the triangle a triangle in all states, just change its colour".
- **The bar scrubs: dragging the triangle or the fill itself moves through all seven stops; between two stops the fill's size and colour blend, and it settles on the nearest stop on release.** A tap without a slide is still a tap.
  Why: "can it slide/scrub with the triangle and change shape and colour dynamically as it moves"; "allow me to also scrub by moving the fill itself".
- **The window carries an outline that says what you are doing: red with "Editing", blue with "Looking".** The cover being chosen gets the red one.
  Why: "please do the outline with editing and viewing around the window, I love it".

- The map ruler is faint dashes, never dots: one every 5% of the window, longer every 25%, faint red on each window edge. It is there in every view except the cover, and it measures what that view shows (it zooms with the view).
- Explode is looking (blue). Flat and Isolate are editing: what is selected gets a low red wash (not in Window, which has its frame).
- Back pages (underneath) are very light grey with fine hatching, on the map and in the timeline.

## Fields

- **Fields are white with a soft edge shadow, never a solid border. Focus draws a ring outside the field (2px gap, 2px ring), never a thicker border.** Field text is 16px.
  Why: the input reference ("swap borders for shadows", "draw the focus ring as an outer shadow"); 16px stops the iPad zooming into a field.
  <!-- 2026-12-01: reference recording of an input -->

## Text editing

- **Formatting floats right above the text being typed** (Text · Heading · B · I · U · S · Link), below it only when there is no room above. Formatting buttons never sit in the side tools panel.
  Why: the floating text-bar reference picture.
  <!-- 2026-12-01: reference picture of a floating text toolbar -->

## Layout and placement

- **Nothing ever sits partly outside the window, at any iPad size, portrait or landscape. A row that does not fit wraps.**
  Why: "how the hell do you ship a button that can be half out of window… what kind of recklessness is this"
  <!-- 2026-12-01: note 18 -->
- **Every control lives beside what it controls**: view buttons inside the viewer's mat above its ruler; + page / + sheet by the timeline; site settings and Switch site only under the site button; Live · Notes · Undo · Redo · Discard · Publish under the timeline.
  Why: *inferred* — Walid always knows where to look.
  <!-- 2026-12-01: notes 12, 16, 17, 18, 20 -->
- **Never repeat a word or a control that is already on screen. Secondary controls appear only once their parent is tapped.**
  Why: *inferred* — every repeat is clutter ("I don't need the word site here").
  <!-- 2026-12-01: notes 19, 24 -->
- **Gaps come from one formula, equal and tight, never placed by eye.**
  Why: "it seems random… there has to be a rule for the gaps"
  <!-- 2026-12-01: notes 10, 14 -->
- **Placement follows the geometry: a blog's posts hang across its sheet's direction** (beside a tall sheet, under a wide one). Think it through once so it does not need correcting.
  Why: "it just makes sense… think logically so there is not so much back and forth"
  <!-- 2026-12-01: note 23 -->

## Views and modes

- **Only one view is on at a time** (Explode · Flat · Isolate · Window · Cover). Turning one on turns the others off. A control that belongs to one view shows only in that view (eye and pen only in Window).
  Why: "it makes no sense to have them both on"
  <!-- 2026-12-01: notes 11, 15, 28 -->
- **Editing (pen) is the default; looking (eye) is second.** Pen = tap to edit, no navigation, no motion. Eye = navigate only, nothing editable.
  Why: Walid's own choice (notes 6, 7, 22, 26).
- **Tapping something in the timeline picks it; it never changes the view.**
  Why: *inferred* — a view change loses his place.
  <!-- 2026-12-01: note 25 -->

## Surfaces

- **No fake realism**: no stacked pages behind, no crease, no paper curl. At most one soft drop shadow.
  Why: *inferred* — decoration hides the real thing ("just drop shadow behind the cover is good").
  <!-- 2026-12-01: note 29 -->
- **When Walid draws something, build that drawing, in his marks and colours, before anything cleverer.**
  Why: the tilted map that was not his sketch (30 Nov).

## Words

- **Use Walid's words only: the timeline (the pages panel), the cover (the state the site opens in), sheet, page, post, blog.** Never "home", "layers", "strip" for a page.
  Why: Walid's own words (notes 2, 3).
- **No instruction or help text anywhere in the office.** A control explains itself or it is wrong.
  Why: *inferred* — Walid asked for it in chat.

## Sheets (Walid, 1 Dec)
- No peeks and no edges: a sheet that steps aside always slides fully away.
- Only one page on the whole site may be pinned ("Always on screen"). A pinned sheet always rests on its pinned page; the cover only chooses where the site opens.
- A page’s Style and Layout each start with a two-way choice: Style Sheet | Card, Layout Site | Card. Following shows no fields; Card shows them.
- One top band: the site button, the view bar and the + page / + sheet mat are the same height and start on one line; what sits in them is centred. Controls on one row line up with each other.
- Second theme, Drawing (Site tools → Vault → Office look): dotted paper, the chosen sheet solid, mono capitals for labels only, dot-grid timeline. It changes only the look; layout, sizes and the red / blue rules stay.
- Drawing follows Walid's mockup "Office · drawing style" (1 Dec): the map sits on the ground with only its ruler (no border, square corners); paper is square unless the site sets a radius; no squares before labels; Explode = layers straight above each other (orthographic, rotateX 58 · rotateZ −45), steps of 22% of the map height while they fit (never under 12%), a faint red screen on every layer, red dotted lines from the screen corners through every layer, a loose dark line from each blog page to its posts (one pale, tight, page-sized stack of three on the screen), the chosen sheet named above it with a red line down to its centre; Explode → Flat first lands the layers on each other, then turns them flat. The tools start with a tree (site · sheets, only the open one unfolded · pages · posts / books · Underneath); Live · Undo · Publish sit at the foot of the tools above the site switch; the timeline stands on the ground, its red line starting at a dot between + page and + sheet.

## Checks (from Hallmark's slop test, 2 Dec)
Walid had the office checked against Hallmark (usehallmark.com). These are the rules from it that fit his taste; every change to /office must pass them.
- **No `transition: all`.** Name what moves.
- **Move with transform, never with left / top / margin / padding.** Opacity and colours may fade; width only where a shape must keep its corners (the view bar fill).
  Why: layout changes redraw the page on every frame and stutter on the iPad.
- **Every colour of state comes from a token** (--of-red = editing, --of-look = looking). Pressed = the token mixed darker (`color-mix(in srgb, var(--of-red) 80%, #000)`), never a fixed hex.
  Why: a fixed red flashed under the finger after editing turned blue.
- **Reduce Motion stops everything.** One block near the end of office.css sets every transition and animation to ~0; a glide started from JS checks `prefers-reduced-motion` too.
- **Grid columns are `minmax(0, 1fr)`, never a bare `1fr`,** so a long name can never push a column wider than its place.
- **Everything you can focus shows a ring.** `outline: none` only where a box-shadow ring replaces it (fields).
- **Text is never under 11px; what you read or type is 13px.** Only the tiny timeline boxes, stacks and marks (› ✕ ★) may be smaller.
- **Only fonts that are loaded are named:** Inter, JetBrains Mono (--of-mono), Material Symbols. A font that is not loaded silently falls back to something else.
- **Media blocks sit at the end of office.css, in this order:** hover (real pointer only), reduce motion, phone. Nowhere else.
- **Nothing invented:** no made-up numbers, quotes, logos or sample content presented as real.
- **No emoji icons** (icons are Material Symbols; the text marks › ✕ ★ ☆ are fine), **no purple-to-blue gradients, no cards inside cards, no drawn browser windows.**
- **Not taken from Hallmark:** its ban on small tracked capitals (the Drawing theme uses mono capitals for labels), its hero / 80-words-per-screen rules (the office is a tool, not a landing page), and its stamp and waiver system.
