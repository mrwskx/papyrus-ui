# Interaction states lift on hover and sink on press

Hover and press used four different models, and in dark mode solid fills darkened on hover
while every other fill lightened. Every interactive control now follows one physical model
in both themes: hover lifts it, press sinks it. The rules below are fixed; the starting
values after them can be tuned without a new ADR as long as every rule still holds.

## Rules

1. **Lift and sink.** Hover is one step lighter than rest and press one step darker, in
   both themes. Press therefore always differs from rest, which touch screens, with no
   hover, rely on.
2. **Every control is raised, recessed or fill-less**, by what it is, not how it looks
   today:
   - A **raised control** sits above the surface and is pushed. Hover adds `shadow-raised-hover`;
     press drops all shadows. Nothing moves: one that rests on a shadow reads as
     pressed when that shadow goes.
   - A **recessed control** is set into the surface and filled in. It rests on
     `inset-shadow-recessed`, which deepens on press. It never casts a drop shadow and
     never moves.
   - A **fill-less control**, such as a link, steps its text color instead.
3. **Only the fill and shadow change.** Text, icon and border colors stay the
   same, except on a fill-less control.
4. **Selected, checked and open are resting states** with their own style. Hover and press
   step from that style and never reuse a hover or press token to show it.
5. **When a step is not available, fall back in this order:**
   1. **No room at the end of a scale** (white, near-black): take what room is left, and
      the shadow, or for a fill-less control an underline, carries the rest.
   2. **Fill under on-emphasis text that cannot lighten** without dropping that text below
      AA: the control rests one step deeper, on `bg-{role}-strong`, and the shared role
      fill stays as it is.
   3. **A contrast limit blocks the step** (4.5:1 for text, 3:1 for a control's edge or
      mark): the state is a `color-mix(in srgb, …)` of the two neighboring steps, with
      black or white past either end of a scale. Every state of that family uses the same
      ratio.
6. **States are shared tokens grouped in families** and named per ADR-0002. A new component
   takes an existing family; a new family exists only where ADR-0002's sharing rule asks
   for one. Components never build a state from opacity modifiers or one-off values.
7. **Press applies at once; release eases out.**

## Starting values

- A step is the adjacent base step, about 0.07 OKLab L.
- `bg-{role}-strong` rests on 700, hovers to 600 and presses to 800; the shared `bg-{role}`
  stays on 600.
- Two-step mixes use 30%.
- Release eases over 150ms.
- The first families are strong, the primary mix, muted, control, sunken, layer,
  layer-on-emphasis, outline and primary text.

## Applying this to a new component

1. Classify it as raised, recessed or fill-less.
2. Pick the existing family whose resting style it shares.
3. Check every state against the text, mark and edge on it in both themes, in the contrast
   test.
4. Where a check fails, apply rule 5 in order.

## Considered options

- **Each state one step further from the page (Radix, Material 3).** Press is then lighter
  than hover in dark mode and does not read as deeper.
- **Solid fills darken on hover in both themes.** No new tokens, but solid fills would be
  the one surface that sinks on hover.
- **Move every role fill one step deeper.** One fill per role, but the brand color darkens
  across the library and filled controls with a 3:1 edge limit, such as a checked
  checkbox, fail against the dark canvas.
- **Named intermediate base steps (`cobalt-625`) where a contrast limit blocks a step.**
  The color scales would stop matching across hues, and `border-neutral-muted` already sets
  the precedent of a two-step mix.
- **States derived from the resting color with relative color syntax.** Equal steps
  everywhere, and an instance override would recompute its own states, but it raises the
  browser floor to Chrome 119, Safari 18 and Firefox 128 and shifts hand-tuned colors.
  Worth revisiting when the floor moves.
- **Move down 1px on press.** Dropping the resting shadow already reads as a press, and
  a control that moves shifts against its neighbours.
- **Scale on press.** The shrink grows with the control's width and blurs text while it
  animates.

## Consequences

- In dark mode shadows are barely visible and a press below a near-black surface moves
  only 0.02–0.04 L, so the fill carries most of the change.
- A family on a two-step mix moves only 0.02–0.03 L per state.
- Classifying by role changes some looks: checkboxes and radios are recessed, so they fill
  like inputs, and inputs gain an inset shadow.
- Tailwind 4 applies `hover:` only on devices that can hover, so a press style is never
  written as `active:hover:`, or touch screens lose it.
- The contrast test reads two-step mixes as well as translucent ones and covers every state
  of every family, including new ones.
