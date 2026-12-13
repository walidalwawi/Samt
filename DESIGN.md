# DESIGN.md · Walid's design rules for everything we build

One file, the same copy in every repo (Bodydept, Samt, Walidalwawi). It holds every rule about how things look, feel and move. A rule for one project only lives in that project's own file:

| File | Repo | Covers |
|---|---|---|
| `DESIGN-bodydept.md` | Bodydept | the Body — Dept. back office (body-dept.com/admin) and its Studio |
| `DESIGN-site.md` | Bodydept | the public body-dept.com site, the booking widget, client emails, the logo |
| `DESIGN-office.md` | Samt, Walidalwawi | the office (/office) that edits samt.co and walidalwawi.com |

How a project is built, tested and shipped lives in its `CLAUDE.md` / `Claude.md`. Last checked against every decision: 11 Dec 2026.

**Keeping it true.** When Walid sets a new rule, it goes here (or in the project file) the same day. If it clashes with an older rule, the older one is rewritten or removed, never left beside it. After editing, copy this file to every repo.

## 1 · The gate

- **Nothing ships until it passes the gate.** `qa/gate.js` (the same file in every repo) opens the real app on a phone and an iPad, visits every screen in that project's `qa/screens.js`, and measures every visible element against the nine checks:
  - R1 fit: something inside a button or row has the same space above and below.
  - R2 line: things side by side share one line.
  - R3 padding: content sits the same distance from opposite edges.
  - R4 gap: neighbours never touch, and the gap is one of the spacing steps.
  - R5 room: no box is taller than what it holds.
  - R6 control: every control follows the control height, the text sizes, the weight and the corner tokens (the probe raises the control height by 4px and every control must grow with it).
  - R7 cut: no text is cut, except a one-line … on the owner's own data (names, emails, addresses).
  - R8 overlap: nothing overlaps its neighbour or pokes out of its card or the window.
  - R9 project checks: each project may add its own (Studio layers, map frames).
- **Every number the gate checks comes from the tokens** (§2), read at run time.
- **An exception is a line in the project's allow-list with one sentence saying why.** Nothing else passes. A fault caused by Walid's own saved CSS still fails and says so: he decides.

## 2 · Sizes (the tokens) · the industry set

Every number comes from the published standards, so nothing is a matter of taste: **Material 3** (type scale, shape, motion), **Apple's Human Interface Guidelines** (tap areas), **WCAG 2.2 AA** (target size, contrast, focus, zoom) and the **4 px grid** everything sits on. One set for every project; a project may change colours and fonts, never these. (The public body-dept.com site still runs on its own older sizes: see `DESIGN-site.md`, Open.)

| Token | Value | Standard | What it is |
|---|---|---|---|
| control height | **32** | Material 3 compact density | every button, tag, chip, field, dropdown and choice track; a choice inside a track is 28; an icon-only button is a 32 × 32 square |
| tap area | **44 × 44** on touch | Apple HIG, WCAG 2.5.5 | an invisible area round every control on iPad and phone (WCAG 2.5.8's 24 × 24 is the floor) |
| small text | **12** / line 16 | Material Body small · Label medium | counts, captions, section headings; nothing smaller in a control |
| text | **14** / line 20 | Material Body medium · Label large | everything you read or tap in a control or a row |
| field text | **16** / line 24 | Material Body large | what you type, so the iPhone and iPad never zoom (no `maximum-scale`, people may pinch) |
| title | **24** / line 32 | Material Headline small | a figure or heading that matters |
| display | **45** / line 52 | Material Display medium | the one big number or date on a screen |
| weight | 400 text, **500** buttons, tabs and labels | Material Label | one weight per role |
| corners | **8** controls (6 inside a track), **12** surfaces | Material shape: small / medium | never a loose number; nested corners below |
| spacing | **4 · 8 · 12 · 16 · 24 · 32** | the 4 px grid | every gap and padding is one of these |
| line | 1 | | hairlines and outlines; focus ring 2 |
| phone | **600** and below | Material compact window | the one phone block |

- **Never a bare number** for a height, corner, gap or text size in a component: use the token, so changing it changes everything.
- **One set of controls.** A new control uses the shared control rules; it never gets its own height, corners or weight.
- **Line heights are multiples of 4.**
- **Nested corners are concentric (30 Nov).** A rounded thing inside a rounded box takes the box's corner minus the gap between them (border + padding), never less than half the box's corner. Once the gap is twice the box's corner or more, it goes back to its own corner token.
- **Contrast (WCAG 2.2 AA):** text 4.5 : 1 (placeholder text too), large text (24+) and the edges of controls and the focus ring 3 : 1.

## 3 · Colour

- **Each colour means one thing.**
  - The project's **accent** means selected, on or editing (the office, always dark: #6a67ff).
  - **Grey** (the office #474747) means looking, not editing.
  - **Red** means money owed, or an action that takes something away: Cancel, No show, Archive, Delete, Discard, Remove. A switch (on / off) is never red.
  - Status colours (green done, yellow waiting, lime VIP) mean only their status.
  - A project may give a colour one more meaning only in its own file, and nowhere else (both offices: lime #D7FF2E marks the master's value inside a picker, with #111214 text on a lime tag; red never does).
- **Every colour comes from a token.** Pressed = the token mixed darker (`color-mix(in srgb, var(--token) 80%, #000)`), never a fixed hex.
- **Selected text and the typing caret take the project's accent** (`::selection`, `caret-color`), never the browser's default blue.

## 4 · Controls

- **On = a fill. Nothing else changes when a control turns on or is pressed**: never its size, padding, weight or border. Pressed is only darker.
- **Choices and tabs sit in a track; the chosen one is a raised chip inside it.** A track in a side panel is one row, full width, never wrapped.
- **One main action per card**: at most one filled button. Close and Back are always quiet outlined buttons.
- **Icons are one mix in every project: a BD icon when the BD library has one, otherwise a Google Material Symbol** (Outlined, no fill). Both are drawn at the same size (1em of the control's icon size, 16px in a control) and the same hairline weight (BD stroke 1.25px, Material weight 200), centred, so the two sets read as one. The BD library (`bd-icons.js`, `<bd-icon name>`) is the same file in every repo; each project maps a Material name to its BD twin in one table (office: `BDI` in office.js). Never an emoji, never a word or a home-made drawing in an icon's place. Text marks › ✕ ★ ☆ are fine.
- **Tabs are icons; the chosen tab shows its icon and its name** (unless the project's own `DESIGN-<project>.md` overrides it): every tab in a tool bar or tools panel, and every tab on a phone. The others are the icon alone and keep their name in `aria-label` + `title`. The chosen tab grows to fit its name; the others share what is left.
- **Every button has a name** (its text, or `aria-label` + `title` for an icon).
- **A control is drawn in every state it can be in before it ships**: resting, focused, pressed, on, switched off, busy, failed. A list is also drawn empty.
- **A button keeps its width when its label changes** (Save → Saving, Copy → Copied): it is as wide as its longest label.
- **Familiar tools are icons with no words**: undo, redo, notes, add.
- **Every cancel and delete button is held to activate, in every project** (unless the project's own `DESIGN-<project>.md` overrides it): Cancel, Delete, Remove, Discard, Dissolve, Archive, Unlink, anything that takes something away. The button carries `data-hold="<what it does>"`. Held, a fill in the button's own text colour sweeps across it in 900 ms at one steady speed (`linear`: it shows time passing) (the label repeated over it in the other colour); let go early and it rewinds in 200 ms and nothing happens; slide more than 24 px off and it cancels; done = one light buzz and the action runs once. A tap only says "Hold to …". Never one tap, never a browser dialog, never an in-place "Delete · Keep" pair. As in the Body — Dept. office (`sure` / `held` in bd-office.js).
- **Hover styles only for a real pointer** (`@media (hover: hover) and (pointer: fine)`).
- **Everything you can focus shows a ring outside it.** `outline: none` only where a ring replaces it.

## 5 · Layout

- **Nothing ever sits partly outside the window**, at any phone or iPad size, portrait or landscape. A row that does not fit wraps.
- **A tap never scrolls a list or panel back to the top (7 Dec).** Whatever was in view stays in view after the tap and after the redraw it causes.
- **No scroll bars anywhere.** Things still scroll; the bar is hidden.
- **While something is open on top (a popup page, a to-do, a sheet from the bottom), only that thing scrolls.** The page under it stays still.
- **Every control lives beside what it controls.**
- **Never repeat a word or a control that is already on screen.** Secondary controls appear only once their parent is tapped.
- **What you tap grows where it is.** No window, no overlay, no second copy of the same thing on screen. One open item per card; opening another closes the first. Edit lives only on an open item.
- **Gaps come from the spacing steps, never placed by eye.**
- **Grid columns are `minmax(0, 1fr)`**, never a bare `1fr`.
- **Placement follows the geometry**: think it through once so it does not need correcting.
- **Nothing jumps when something arrives late.** Every picture and inline SVG carries its width and height (or its box has an `aspect-ratio`), so the space is held before it loads. A loading state is the size of what replaces it. While new data loads, the old stays on screen. Something that only exists after loading goes where it pushes nothing.
- **A number that changes keeps its place**: every figure, price, clock, timer and count is `font-variant-numeric: tabular-nums`.

## 6 · Motion

- **Two speeds: 200ms small (a control changing), 300ms big (a card, a page, a panel). One curve, Material's standard: `cubic-bezier(0.2, 0, 0, 1)`.** Exceptions are listed in the project file with a reason.
- **Move with transform, opacity and clip-path only**, never left / top / width / height / margin / padding (width only where a shape must keep its corners). No `transition: all`.
- **The work first, then the motion**: a tap draws the final state at once and the motion plays after.
- **Something that only changes place travels to its new place; things with the same purpose morph into each other; nothing disappears and reappears needlessly.** Clean, steady, fast, never fluffy.
- **A redraw never restarts a motion**: update in place, never replace.
- **The more often, the less motion.** What is done many times a minute (typing, a key, switching a tool, scrubbing a slider) does not animate at all. Motion is for what happens now and then: something opening, a page change, a result.
- **Nothing appears from nothing.** Never from `scale(0)`: it comes in from 0.95 or more with opacity, or unfolds from the edge it belongs to. A menu or popup grows from the control that opened it (`transform-origin` there), never from its own middle.
- **It leaves the way it came**: what slid up from the bottom goes back down; a swipe to dismiss runs along that same line.
- **While a finger is down, the thing is the finger**: it follows 1 : 1, with no transition, no easing and no delay. The motion starts only when the finger lifts. On release a quick flick counts as much as the distance travelled.
- **Anything a finger can catch moves by a transition, never by `@keyframes`**: a transition can be caught and turned round half-way, a keyframe starts again from zero.
- **A group comes in as one**: its parts 30–80 ms apart, and it never blocks a tap while it plays.
- **Reduce Motion keeps what explains and stops what travels.** Fades and colour changes stay, at their own speed and with no delay, so a change of state is still seen. Everything that moves stops: slides, glides, unfolds, group entrances, reels, anything that scales. A thing under the finger still follows the finger. One block at the end of the CSS does it; a motion started from JS checks it too.
- **A new motion stays only after Walid has seen it on his device.**

## 7 · Speed

- **A tap must never freeze the page.** No `:has()` on `html`, `body` or the app's root (it restyles everything): set a class instead.
- **Read everything, then write everything** in any pass over many elements.
- **Nothing is measured while something moves.**
- **In a drag, write `transform` on the thing itself**, never a CSS variable on its parent (that restyles every child on every frame).
- **`will-change` only while the thing moves**, taken off at rest.
- **A blur that moves stays under 20px.**
- **A drag surface names its direction (`touch-action`), captures the pointer, and clears its state on cancel**, so the page never scrolls in its place and nothing stays stuck after an interrupted drag.

## 8 · Fields and text

- **Fields have a soft edge (shadow or hairline), never a heavy border; focus is a ring outside.**
- **Formatting floats right above the text being typed**, never in a side panel.
- **Only fonts that are loaded are named.** A font that is not loaded silently falls back.
- **A web font's fallback is matched to its size** (`size-adjust` and the ascent / descent overrides, measured from the font file), so the swap changes the letters and moves nothing.
- **Text set for long reading is 65–75 characters wide and its headings break evenly** (`text-wrap: balance`), unless Walid sets the width on that page himself.

## 9 · Surfaces

- **No fake realism**: no stacked pages behind, no crease, no paper curl, no cards inside cards, no drawn browser windows, no purple-to-blue gradients. At most one soft shadow.
- **Panels, slide-overs and popup pages have no shadow and never darken the page behind them.**
- **No stock decoration**: no gradient text, no coloured glow round a box, no row of look-alike icon + heading + text cards standing in for a page, no 01 / 02 / 03 unless the order matters, no chart, ring or sparkline that shows no real figure. Blur and glass only where they are the material (tracing paper, a frosted panel, a Glass tag), never as trim.
- **When Walid draws something, build that drawing, in his marks and colours, before anything cleverer.**

## 10 · Words

- **Use Walid's words only** (each project lists its own: the office's tree, cover, sheet, page, card, set, stack, Paper; Body — Dept.'s page, never "tab").
- **Plain trade names for settings** (Padding, Margin, Gap, Corners), never a description ("space around the content").
- **No instruction or help text.** A control explains itself or it is wrong.
- **An error is not help text**: it says what went wrong and what to do next, in one line, beside the thing that failed.
- **Sentence case** for buttons, labels and toasts. Small capitals only for labels where the project says so.
- **Nothing invented**: no made-up numbers, quotes, logos or sample content shown as real. A fact not in the data is not shown.

## 11 · Code shape (every project)

- Zero indentation, flush left. One property per line. `/* SECTION */` comments.
- `bd-` for every class (a project may add its own prefix after it: `bd-of-`, `bds-`); `is-` / `has-` for state.
- Desktop first. **Media blocks only at the end of the stylesheet, in this order: hover (a real pointer), touch (`pointer: coarse`, if needed), wider than a phone (if needed), reduce motion, then ONE phone block.** Nothing after the phone block.
- When a rule overrides another, merge them; never append a second rule for the same selector.
