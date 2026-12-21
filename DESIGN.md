---
name: Papyrus UI
description: A token-driven React UI kit for Tailwind CSS 4, with tactile lift-and-sink controls in light and dark themes.
colors:
  primary: '#326eb7'
  primary-strong: '#21599c'
  primary-deep: '#144680'
  primary-muted: '#eff6ff'
  primary-muted-border: '#96c1f8'
  primary-muted-text: '#144680'
  info: '#007b8f'
  info-muted: '#e6f9fe'
  success: '#3d7d4d'
  success-muted: '#ebfaed'
  warning: '#975f03'
  warning-muted: '#fff3e6'
  danger: '#b0463e'
  danger-muted: '#fff2f0'
  canvas: '#ffffff'
  sunken: '#f6f9fd'
  emphasis: '#144680'
  control: '#eef2f6'
  control-press: '#e0e4e9'
  inverse: '#1e252b'
  text-default: '#131920'
  text-muted: '#585e65'
  text-subtle: '#6a7178'
  text-on-emphasis: '#ffffff'
  border-default: '#e0e4e9'
  border-control: '#6a7178'
  disabled: '#cdd2d8'
  canvas-dark: '#0a1017'
  sunken-dark: '#070b10'
  raised-dark: '#131920'
  overlay-dark: '#161d23'
  emphasis-dark: '#0d3461'
  control-dark: '#1e252b'
  control-hover-dark: '#2f353c'
  border-default-dark: '#2f353c'
  text-default-dark: '#f6f9fd'
  text-muted-dark: '#cdd2d8'
typography:
  h1-sans:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 800
    lineHeight: 1.112
    letterSpacing: '0.008em'
  h1-sans-desktop:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '3rem'
    fontWeight: 800
    lineHeight: 1.112
    letterSpacing: '0.004em'
  h1-serif:
    fontFamily: 'Vollkorn, ui-serif, Georgia, Cambria, serif'
    fontSize: '2.25rem'
    fontWeight: 500
    lineHeight: 1.112
    letterSpacing: '0.008em'
  h2-sans:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.5rem'
    fontWeight: 600
    lineHeight: 1.112
    letterSpacing: '0.012em'
  h2-serif:
    fontFamily: 'Vollkorn, ui-serif, Georgia, Cambria, serif'
    fontSize: '1.5rem'
    fontWeight: 700
    lineHeight: 1.112
    letterSpacing: '0.008em'
  h4-sans:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 600
    lineHeight: 1.112
    letterSpacing: '0.012em'
  body-md:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: '0.012em'
  body-md-serif:
    fontFamily: 'Vollkorn, ui-serif, Georgia, Cambria, serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: '0.008em'
  body-sm:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: '0.012em'
  button:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '0.024em'
  label:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '0.024em'
  caption:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: '0.024em'
  caption-bold:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.75rem'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '0.024em'
  initials:
    fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: 'max(0.75rem, 44cqi)'
    fontWeight: 600
    lineHeight: 1
    letterSpacing: '0.012em'
  code-md:
    fontFamily: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: '0em'
rounded:
  mark: '0.25rem'
  skeleton: '0.25rem'
  control: '0.375rem'
  tag: '0.375rem'
  tooltip: '0.375rem'
  code: '0.375rem'
  block: '0.5rem'
  snackbar: '0.5rem'
  floating: '0.75rem'
  pill: '9999px'
spacing:
  '1': '0.25rem'
  '1.5': '0.375rem'
  '2': '0.5rem'
  '3': '0.75rem'
  '4': '1rem'
components:
  button-primary:
    backgroundColor: '{colors.primary-strong}'
    textColor: '{colors.text-on-emphasis}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: '0 0.75rem'
    height: '2.25rem'
  button-primary-hover:
    backgroundColor: '{colors.primary}'
  button-primary-press:
    backgroundColor: '{colors.primary-deep}'
  button-secondary:
    textColor: '{colors.primary}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: '0 0.75rem'
    height: '2.25rem'
  button-tertiary:
    backgroundColor: '{colors.control}'
    textColor: '{colors.text-default}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: '0 0.75rem'
    height: '2.25rem'
  button-tertiary-press:
    backgroundColor: '{colors.control-press}'
  input:
    backgroundColor: '{colors.sunken}'
    textColor: '{colors.text-default}'
    typography: '{typography.body-md}'
    rounded: '{rounded.control}'
    padding: '0.375rem 0.5rem'
    height: '2.25rem'
  input-hover:
    backgroundColor: '{colors.canvas}'
  tag-secondary:
    backgroundColor: '{colors.primary-muted}'
    textColor: '{colors.primary-muted-text}'
    typography: '{typography.caption}'
    rounded: '{rounded.tag}'
    padding: '0 0.5rem'
    height: '1.5rem'
  menu-item:
    textColor: '{colors.text-default}'
    typography: '{typography.body-md}'
    rounded: '{rounded.control}'
    padding: '0.375rem 0.75rem'
  menu-item-secondary-selected:
    backgroundColor: '{colors.primary-muted}'
    textColor: '{colors.primary-muted-text}'
  listbox:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.text-default}'
    rounded: '{rounded.floating}'
    padding: '0.375rem'
  checkbox-checked:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.text-on-emphasis}'
    rounded: '{rounded.mark}'
    size: '1rem'
---

# Design System: Papyrus UI

## Overview

**Creative North Star: "The Paper Desk"**

Every surface is a sheet on a desk. Raised controls (buttons, tags, menu rows) sit on the page and lift toward the hand on hover. Recessed controls (inputs, checkboxes, radios, slider tracks) are pressed into the page and filled in. Cobalt is the ink: the one accent, used for primary actions, selection and focus. Everything else is cool slate paper in calm, low-chroma steps.

The system is tactile, calm and precise. Feedback is physical but restrained: a step of fill and a change of shadow, never a bounce or a slide. Values are exact. Each state is one step of a palette scale, and each role pairing is tested to meet WCAG 2.2 AA contrast in both themes. Components are crisp and dependable: they behave the same way in every theme, every size and every variant, so an app built on them feels predictable.

Nothing in a component is styled directly. Colors, radii and shadows come from shared and component tokens, which theme blocks resolve per scope. One component set therefore renders correctly in light, in dark, and in any theme an app defines.

**Key Characteristics:**

- One accent (cobalt) on cool slate neutrals; status hues appear only to carry status.
- Lift and sink: hover is one step lighter, press one step darker, in both themes.
- Shadows are structural: they say whether a control is raised or recessed and what state it is in.
- A sans voice (DM Sans) for the interface, with Vollkorn as an optional secondary voice for headings and text.
- Corners are small and functional: 6px on controls, 12px on floating containers.

## Colors

A muted, cool palette: cobalt ink on slate paper, with four earthy status hues held in reserve. Every value below is a light-theme default unless its key ends in `-dark`. Components never read these hex values directly; they read the shared tokens (`bg-primary`, `text-muted`, `border-control`…) that each theme block points at a palette step.

### Primary

- **Cobalt** (`primary`): the shared primary fill, primary text and the hue of the focus ring. It is also where a strong control lifts to on hover.
- **Cobalt, strong** (`primary-strong`): the resting fill of solid buttons and tags carrying white text. It rests one step deeper than `primary`, so hover can lighten without dropping the label below AA.
- **Cobalt, deep** (`primary-deep`): press on a strong fill, and muted text on cobalt tints.
- **Cobalt, muted** (`primary-muted`, `primary-muted-border`, `primary-muted-text`): the tint, border and text of secondary tags, selected menu rows and other quiet primary surfaces.
- **Cobalt, emphasis** (`emphasis`, `bg-emphasis`): the fill of an Emphasis region, such as an accent sidebar or top bar. Controls inside it use their ghost variant, and every on-emphasis token meets AA on it.

### Secondary

- **Steel** (`info`, `info-muted`): information.
- **Moss** (`success`, `success-muted`): success.
- **Ochre** (`warning`, `warning-muted`): warning.
- **Brick** (`danger`, `danger-muted`): danger, errors and destructive actions, and the focus ring of an invalid field.

Each status hue follows the same structure as cobalt: a solid fill (600), a strong fill (700, hovering to 600, pressing to 800), a muted tint (50, pressing to 100), muted text (800) and a muted border (300).

### Neutral

- **Slate, surface roles** (`canvas`, `sunken`): white for the page, for in-flow cards and panels (`bg-raised`) and for floating layers (`bg-overlay`), which light mode tells apart by shadow; slate 50 for wells that recessed controls are set into.
- **Slate, control** (`control`, `control-press`): the fill of tertiary buttons and tags (slate 100), pressing to slate 200. Hover goes to white.
- **Slate, text** (`text-default`, `text-muted`, `text-subtle`): slate 950 for body text, 600 for secondary text, 500 for placeholders and hints.
- **Slate, borders** (`border-default`, `border-control`): slate 200 for dividers and container edges; slate 500 for control edges, which must meet 3:1.
- **Slate, inverse** (`inverse`): tooltips and other inverted surfaces.
- **Dark theme** (`canvas-dark`, `sunken-dark`, `raised-dark`, `overlay-dark`, `emphasis-dark`, `control-dark`, `control-hover-dark`, `border-default-dark`, `text-default-dark`, `text-muted-dark`): the page sits on slate 975, wells sink below it, cards rise to slate 950 and floating layers a little past that, the Emphasis region deepens to cobalt 900, controls lighten from slate 900 to 800 on hover, and text inverts to slate 50 and 300.

### Named Rules

**The One Accent Rule.** Cobalt is the only accent inside Papyrus UI. A consuming app may introduce a secondary accent of its own (for promotional or marketing surfaces, say), but no component in the kit ships one.

**The Status Hue Rule.** Steel, moss, ochre and brick appear only to carry info, success, warning and danger meaning. They are never decoration.

**The Token-Only Rule.** Components read shared and component tokens, never a hex value, a base palette step, an opacity modifier or a one-off value. The numeric scale utilities (`bg-primary-500` and the like) are gone, and the `papyrus-ui/eslint` preset rejects Tailwind's palette, radius, shadow and typography scales in class strings.

## Typography

**Display Font:** DM Sans (with ui-sans-serif, system-ui)
**Body Font:** DM Sans (with ui-sans-serif, system-ui)
**Secondary Font:** Vollkorn (with ui-serif, Georgia)
**Mono Font:** IBM Plex Mono (with ui-monospace, SFMono-Regular, Menlo)

**Character:** DM Sans carries the interface: geometric, even and legible at small sizes, with a slight positive tracking throughout. Vollkorn is the secondary voice that Heading and Text offer through `fontVariant="secondary"`, for editorial passages and brand surfaces. The theme names these fonts but does not load them; the consuming app does.

### Hierarchy

- **H1** (800 sans / 500 serif, 2.25rem, rising to 3rem at the `xl` breakpoint, line height 1.112): page titles.
- **H2** (600 sans / 700 serif, 1.5rem, rising to 1.75rem at `xl`, 1.112): section titles.
- **H3–H6** (600 sans / 700 serif; 1.25, 1.125, 1 and 0.875rem; 1.112): nested headings. H6 opens its tracking to 0.024em.
- **Body** (400, 1rem or 0.875rem, line height 1.5, tracking 0.012em sans / 0.008em serif; 600 for the bold variants): running text and control values.
- **Button** (600, 0.875rem, 1.2, 0.024em): button and menu labels.
- **Label** (600, 1rem, 1.2, 0.024em): form field labels.
- **Caption** (400, 0.75rem, 1.2, 0.024em): captions, hints and tag text.
- **Caption bold** (600, 0.75rem, 1.2, 0.024em): badge text and short labels at caption size.
- **Initials** (600, 44% of the avatar's width with a 0.75rem floor, 1, 0.012em): avatar initials. The size comes from the avatar box, so every avatar size gets matching text.
- **Code** (400, 0.75rem or 0.875rem, 1.6, no tracking): inline code and code blocks.

### Named Rules

**The Two Voices Rule.** Sans is the default voice for every component. The serif is opt-in per Heading or Text, never mixed inside a control.

## Layout

Spacing follows Tailwind's 0.25rem step. Controls use the half and whole steps (0.375rem, 0.5rem, 0.75rem, 1rem) for padding and gaps, and come in fixed heights: buttons 1.5, 1.75, 2.25 and 3rem (xs to lg); inputs 1.75, 2.25 and 2.75rem (sm to lg); tags 1, 1.5 and 2.25rem (sm to lg). Medium is the default size everywhere.

Layout is mobile-first on Tailwind's default breakpoints. Dialogs fill the screen on small viewports and become centered, rounded panels from `sm` (wide and fullscreen sizes from `lg`). Snackbars stack centered on mobile and anchor to a corner from `sm`. Headings step up to their desktop sizes at `xl`. Menus come in vertical (sidebar) and horizontal (menu bar) orientations, with a compact stacked item for narrow bars.

## Elevation & Depth

Depth is structural. A shadow says what a control is and what state it is in; it is never atmosphere. Raised controls rest on a small drop shadow, gain `shadow-raised-hover` on hover and lose every shadow on press. Recessed controls rest on an inset shadow that deepens on press, and never cast a drop shadow. Nothing translates or scales: only fill and shadow change. Floating containers use the popover and dialog roles only.

In dark mode, depth comes from fill plus a border rather than a cast shadow: `sunken` < `canvas` < `raised` < `overlay` in lightness, and the same shadow roles resolve darker and tighter.

### Shadow Vocabulary

- **Raised** (`shadow-raised`): the resting shadow of a raised control with a solid fill.
- **Raised hover** (`shadow-raised-hover`): added to any raised control under the pointer.
- **Popover** (`shadow-popover`): listboxes, menus, popovers and snackbars.
- **Dialog** (`shadow-dialog`): dialogs.
- **Recessed** (`inset-shadow-recessed`): the resting well of inputs, checkboxes, radios and slider tracks.
- **Recessed press** (`inset-shadow-recessed-press`): a recessed control while it is pushed.

Exact values for both themes are in `.impeccable/design.json`.

### Named Rules

**The Lift and Sink Rule.** Hover is one palette step lighter than rest and press one step darker, in both themes. Press applies at once and release eases out over 150ms. Text, icon and border colors stay put, except on fill-less controls such as links, which step their text color instead.

**The Structural Shadow Rule.** A shadow appears only to show raised, recessed or floating. A selected, checked or open item is a resting state with its own style; it never borrows a hover or press token.

## Shapes

Corners are small and functional. Controls, tags, tooltips and inline code use a 6px radius (`rounded.control`). Alerts, snackbars and code blocks use 8px (`rounded.block`). Floating containers (dialogs, listboxes and popovers) use 12px (`rounded.floating`), so a container's corner always reads softer than the controls inside it. Checkboxes and skeletons use 4px (`rounded.mark`). Buttons and inputs offer a pill option (`rounded` prop), which radios and slider thumbs always use.

Borders are 1px. A control's edge uses `border-control` to meet 3:1; containers and dividers use the quieter `border-default`. Focus is a 3px opaque ring, the same on every control: cobalt 500 in light, the scale's most saturated step, and cobalt 400 in dark. It meets 3:1 on every surface. The ring is always one step lighter than the cobalt border it can sit next to.

## Components

### Buttons

Crisp, solid and predictable. A raised control in every variant.

- **Shape:** gently rounded (6px), or a pill with `rounded`.
- **Primary:** cobalt strong fill with white label text, resting on `shadow-raised`. Hover lifts to cobalt and adds `shadow-raised-hover`; press sinks to cobalt deep and drops the shadow.
- **Status variants (info, success, warning, danger):** the same structure on each status hue's strong fill.
- **Secondary:** transparent with a cobalt border and cobalt text, gaining a pale wash on hover. The border (`border-primary`: cobalt 600 in light, 500 in dark) sits one step darker than the focus ring, so on focus the ring reads as a lighter halo around a firm edge.
- **Tertiary:** slate control fill with a neutral border and default text.
- **Plain:** no fill or border; a translucent layer appears on hover and press.
- **Ghost:** for use on emphasis fills; white border and text with translucent white and black layers.
- **Disabled:** solid variants switch to the disabled fill; outlined variants drop to 40% opacity.
- **Focus:** 3px cobalt ring on `focus-visible` only.

### Tags

The button's quieter sibling: the same variants, as muted tints with matching borders and text (cobalt, slate, steel, moss, ochre, brick), with a solid cobalt primary. Clickable tags lift and sink like buttons.

### Inputs / Fields

- **Style:** recessed. A slate 50 well with an inset shadow and a 1px slate 500 edge, 6px radius.
- **Hover:** the well lightens to white.
- **Focus:** the edge stays slate and the 3px focus ring appears around the whole field. The slate hairline keeps the ring distinct from the well; a cobalt edge would merge with the ring into one band.
- **Error:** brick edge, and a brick ring on focus, so the error stays visible while the field is being fixed.
- **Disabled:** quiet default border, with text and placeholder at 40% opacity.

### Checkboxes and Radios

Recessed 1rem wells (4px corners or a full circle) that fill solid cobalt when checked. The check is a mask in the text color, so it follows any theme. Press deepens the inset.

### Navigation (Menu and Menu Bar)

- **Items:** fill-less rows with a 6px radius and bold body text; a translucent layer lifts them on hover, with `shadow-raised-hover`.
- **Selected:** a 4px cobalt pill indicator (brick on a danger item) sits on the leading edge in a vertical sidebar menu and under the item in a horizontal menu bar.
- **Variants:** primary keeps a selected row fill-less, with only the indicator; secondary gives it a muted cobalt tint with deep cobalt text; ghost, for emphasis fills, gives it the strong cobalt fill.
- **Keyboard:** the row the keyboard has reached looks like hover.
- **Compact bar items:** icon above label, centered, 3rem tall, for narrow and mobile menu bars.

### Listboxes and Popovers

`bg-overlay` fill, 12px radius, default border, `shadow-popover`: the `overlay` variant of `Surface`. A list of options or menu items adds 0.375rem padding and spaces its rows 0.25rem apart. An arrow on the panel takes `fill-overlay`, the same fill.

### Dialogs

`bg-overlay` fill, 12px radius from `sm` up, `shadow-dialog`, over a 60% slate backdrop. Fullscreen on mobile.

### Tables

Rows divided by default borders. Striped rows follow Bootstrap's pattern: the text color at `--pp-table-stripe-factor` (7%), mixed on the row itself, so a stripe follows every theme scope and sits near the middle between its surface and the row border in both themes. The border always stays the stronger divider. Stripe a table people scan across from about six rows; shorter tables stay plain, and tables stacked into one list share one treatment.

### Links

Fill-less. Cobalt text that steps darker on press and underlines on hover in light mode.

## Do's and Don'ts

### Do:

- **Do** classify every new control as raised, recessed or fill-less, and take the existing state family whose resting style it shares.
- **Do** read shared tokens (`bg-primary-strong`, `border-control`, `shadow-raised-hover`) for every color, radius and shadow.
- **Do** check every new state in both themes against 4.5:1 for text and 3:1 for edges, marks and the focus ring.
- **Do** keep cobalt as the only in-kit accent, and leave room for an app to add its own secondary accent.
- **Do** let press apply instantly (`active:duration-0`) and ease the release.
- **Do** size icons and avatars with `size-*`. An inline icon stays at `1em` and follows its text role.
- **Do** rest ghost controls on `bg-emphasis`, the fill every on-emphasis token is tested on, and floating layers on `bg-overlay`. A `Surface` of the role pairs its fill with its shadow, border and radius, and inside `Surface variant="emphasis"` controls default to ghost.

### Don't:

- **Don't** hard-code hex values, opacity-modifier states, legacy scale utilities or one-off radii in a component.
- **Don't** use steel, moss, ochre or brick for anything other than info, success, warning and danger.
- **Don't** add a second accent color to any component in the kit.
- **Don't** reuse a hover or press token to show a selected, checked or open state.
- **Don't** size an icon or avatar with a font size (`text-lg`, `text-2xl`).
- **Don't** change a control's border on focus. The ring alone marks focus, so it never merges with the edge.
