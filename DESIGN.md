# DESIGN.md · Walid's taste for the office (/office)

Rules Walid set. Each one comes from something he said or showed. Read this before building or changing anything in the office.

## Controls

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
- **Hover styles only for a real pointer** (`@media (hover: hover) and (pointer: fine)`). A finger never leaves a hover behind.
  Why: *inferred* — Walid works on an iPad.

## Fields

- **Fields are white with a soft edge shadow, never a solid border. Focus draws a ring outside the field (2px gap, 2px ring), never a thicker border.** Field text is 16px.
  Why: the input reference ("swap borders for shadows", "draw the focus ring as an outer shadow"); 16px stops the iPad zooming into a field.
  <!-- 2026-12-01: reference recording of an input -->

## Text editing

- **Formatting floats right above the text being typed** (Text · Heading · B · I · U · S · Link), below it only when there is no room above. Formatting buttons never sit in the side tools panel.
  Why: the floating text-bar reference picture.
  <!-- 2026-12-01: reference picture of a floating text toolbar -->
