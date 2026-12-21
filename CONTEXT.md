# Papyrus UI

A React UI kit whose components take every color, radius and shadow from design
tokens, so one set of components renders correctly in any theme.

## Tokens

**Base token**:
A named raw value from the Papyrus palette, such as one step of the cobalt scale. Components never use it directly.
_Avoid_: primitive, palette color, raw color

**Shared token**:
A token named by purpose that several components read, which must stay consistent across them (such as the primary fill or the input radius).
_Avoid_: semantic token, global token

**Component token**:
A token named after one component, for a value that apps are likely to change for that component everywhere.
_Avoid_: local token, component variable

**App token**:
A token an app declares in its own CSS, with a value for each theme, for a color no shared token covers. Base tokens and raw colors appear only in its declaration.
_Avoid_: custom color, brand color, local token

**Instance override**:
New values for the tokens a component reads, set on one element so that only that element and its contents change.
_Avoid_: custom variant, inline theme

## Themes

**Theme**:
One complete set of values for every shared and component token. Papyrus UI has a light theme and a dark theme.
_Avoid_: color mode, skin

**Theme scope**:
The part of a page that renders in one theme: the whole page, which follows the system setting, or any element marked light or dark, together with its contents.
_Avoid_: theme wrapper, theme provider

## Surfaces

**Canvas**:
The surface of the page itself, under everything else.
_Avoid_: background, page color

**Sunken**:
A surface set below the canvas, such as a well, a code block or a recessed side region. Recessed controls are filled with it.
_Avoid_: inset, recessed surface, well color

**Raised**:
A surface that sits in the flow above the canvas, such as a card or a panel.
_Avoid_: surface, card color, elevated

**Overlay**:
A surface that floats above the page, such as a dialog, a listbox or a popover.
_Avoid_: surface, popup, floating surface

**Surface** (component):
The component that renders one region in a surface role or as an emphasis region, with the fill, shadow, border and radius that role pairs. The word names the component only: a region is canvas, sunken, raised or overlay, never "a surface".
_Avoid_: card, box, container

**Emphasis region**:
A part of the layout filled with the emphasis color, such as an accent sidebar or top bar, where controls use their ghost variant.
_Avoid_: accent surface, accent area, dark section

## Interaction

**Raised control**:
A control that sits above the surface and is pushed, such as a button, a tag or a menu row.
_Avoid_: elevated control, floating control

**Recessed control**:
A control set into the surface and filled in, such as an input, a checkbox, a radio or a slider track.
_Avoid_: well, inset control, sunken control

**Fill-less control**:
A control with no fill of its own, such as a link, whose text color shows its state.
_Avoid_: text button, bare control

**Hover**:
The state of a control under the pointer. It lifts the control.
_Avoid_: highlight, over

**Press**:
The state of a control while it is pushed. It sinks the control.
_Avoid_: active, pressed, down

**Selected**:
A resting state that marks the chosen item in a set. It is not an interaction state.
_Avoid_: active, current

## Brand

**Brand surface**:
A place that carries Papyrus UI's own identity, such as the logo, the docs welcome page or the README cover. Brand textures appear only here, never in components.
_Avoid_: marketing page, showcase
