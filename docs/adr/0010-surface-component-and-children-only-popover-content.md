# Surface component and children-only Popover.Content

[ADR-0009](./0009-surface-roles-and-the-emphasis-region.md) pairs each surface role with a
shadow, border and radius, and puts ghost controls in an Emphasis region. Apps assembled those
pairings by hand: the Popover docs shipped a class string to copy, and ghost-variant demos
wrapped controls in `bg-emphasis` and set `variant="ghost"` on each one. `Popover.Content`
rendered a `div` that took every attribute, so the panel's styling, its positioning wrapper and
its theme scope shared one element, and Listbox repeated the overlay pairing for menus.

## Decision

1. **`Surface` renders one role.** `variant` is `canvas`, `sunken`, `raised`, `overlay` or
   `emphasis`, and sets the fill with the shadow, border and radius ADR-0009 pairs with it.
   `as` sets the element and `className` adds spacing and layout, which have no Papyrus role
   ([ADR-0008](./0008-apps-style-their-layouts-with-shared-tokens.md)). It reads shared tokens
   only ([ADR-0002](./0002-three-token-tiers.md)).
2. **An emphasis Surface makes ghost the default.** Every `Surface` provides its variant
   through a context, and Button, IconButton, Tag, Menu and MenuBar default to `ghost` when the
   nearest one is `emphasis` (ADR-0009, rule 3). An explicit `variant` wins, and a nested
   `Surface` of another role resets the default. Other code reads the context through
   `useSurfaceVariant`, never the context object.
3. **`Popover.Content` takes one element child and renders nothing of its own**, as
   `Popover.Trigger` does. It merges into the child the floating ref, with the child's own ref;
   the floating props, with the child's handlers; the theme scope, stacking and transition
   classes; and the floating styles. The child is the panel, so it carries the accessible name
   and must forward its ref.
4. **Listbox is removed.** Its fill, border, shadow and radius are exactly the `overlay`
   variant's, so DropdownMenu, MenuBar submenus and Autocomplete render their rows in a
   `Surface variant="overlay" as="ul"` with the list layout.
5. **`fill-overlay`** is the overlay fill as an SVG fill, for an arrow on an `overlay` panel.

## Considered options

- **Keep `Popover.Content` as a styled `div` with a `variant`.** No break, but the panel's
  look would live on the Popover API, and every floating component would repeat the variants.
- **A ghost prop on each control's parent, or a CSS-only ghost.** A prop repeats on every
  region; CSS cannot change which variant a component renders.
- **Layout components (Stack, Grid, AppShell).** Spacing and sizing have no token role, and
  ADR-0008 rejected app layout components.

## Consequences

- Breaking: `Popover.Content` no longer accepts `className`, `style` or other attributes, and
  its child must forward its ref. Listbox is no longer exported.
- "Surface" names the component only. The roles keep their own names, and `CONTEXT.md` still
  avoids "surface" for Raised and Overlay.
