# Surface roles and the emphasis region

`bg-surface` had no single job. Dialog and Listbox used it for floating layers and IconButton
for its avatar fill. In light mode it equalled `canvas` and in dark mode `sunken`. Dark `sunken`
was also lighter than dark `canvas`, so recessed wells read as raised, against
[ADR-0007](./0007-interaction-states-lift-and-sink.md). Ghost controls had no named fill to
rest on, so their demos drew one from base tokens or palette scales.

Layout fills are now four surface roles and one emphasis fill. The rules below are fixed. The
starting values after them can be tuned without a new ADR as long as every rule still holds.

## Rules

1. **Four surface roles, one job each:**
   - `canvas`: the page.
   - `sunken`: wells, inputs, code and recessed side regions.
   - `raised`: in-flow cards and panels.
   - `overlay`: floating layers such as dialogs, listboxes and popovers.
2. **Light mode separates layers by shadow, dark mode by fill.** In light mode `raised` takes
   `shadow-raised` and `overlay` takes `shadow-popover` or `shadow-dialog`, and their fills may
   equal `canvas`. In dark mode the fills step up: `sunken` < `canvas` < `raised` < `overlay`
   in lightness.
3. **`bg-emphasis` marks an Emphasis region**, such as an accent sidebar or top bar. Controls
   inside it use their ghost variant. Every on-emphasis token reaches AA on it:
   `fg-on-emphasis` and `fg-danger-on-emphasis` at rest and through the on-emphasis hover and
   press layers, and `border-on-emphasis` at rest. A ghost control is guaranteed only on
   `bg-emphasis`.
4. **Every role is a shared token** ([ADR-0002](./0002-three-token-tiers.md)), declared in all
   three theme blocks ([ADR-0001](./0001-dark-mode-follows-system-with-class-override.md)). Text, control borders and focus rings are checked on every role in both themes
   by the contrast test.
5. **`bg-surface` is removed, with no alias.** Floating layers move to `bg-overlay` and in-flow
   cards to `bg-raised`.

## Starting values

| Role       | Light                                           | Dark                           |
| ---------- | ----------------------------------------------- | ------------------------------ |
| `sunken`   | slate 50                                        | slate 975 mixed 70% with black |
| `canvas`   | white                                           | slate 975                      |
| `raised`   | white, with `shadow-raised`                     | slate 950                      |
| `overlay`  | white, with `shadow-popover` or `shadow-dialog` | slate 950 mixed 30% toward 900 |
| `emphasis` | cobalt 800                                      | cobalt 900                     |

Dark `overlay` stops short of slate 900: on 900 a checked checkbox's fill (2.99:1) and its press
fill (2.74:1) fall below 3:1, so the role takes a 30% two-step mix, as ADR-0007 rule 5.3 does for
states. Dark `sunken-press` moves to slate 975 mixed 40% with black, so a recessed control still
presses darker than the deeper `sunken`. That sets aside ADR-0007's 30% starting value for
two-step mixes: at 30% the press would barely differ from rest.

## Considered options

- **Keep `bg-surface` as an alias of `overlay`.** No break, but the name does not say which
  layer it is, and in-flow cards would keep reaching for it.
- **Fix dark `sunken` and keep the single surface.** Fixes the inverted well, but cards and
  floating layers stay on one fill, so dark mode cannot tell them apart.
- **Emphasis as a component token per ghost component.** ADR-0002's sharing rule asks for a
  shared token: Button, IconButton, Tag, Menu and MenuBar ghost variants all rest on the same
  fill.
- **Name the region's fill after its color (`bg-cobalt`).** An app that themes the region
  another hue would have a token that lies.

## Consequences

- `bg-surface` users must choose between `bg-overlay` and `bg-raised`: a breaking change.
- Dark `sunken` is near-black, so its hover jumps further than one step and its press has
  little room left; the inset shadow carries the rest (ADR-0007, rule 5.1).
- The app styling contract (#232) builds on these roles.
