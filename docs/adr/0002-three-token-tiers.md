# Three token tiers; components use only shared and component tokens

Superseded in part by [ADR-0008](./0008-apps-style-their-layouts-with-shared-tokens.md): apps no longer reach base tokens through arbitrary values.

Base tokens are CSS variables named by hue (`--pp-cobalt-600`) and have no Tailwind
utilities. A component therefore cannot reach them. An app can, through an arbitrary value
(`bg-(--pp-cobalt-800)`), for a custom surface no shared token covers, and keeps
Tailwind's own palette for everything else. Shared tokens follow the pattern
`--pp-{bg|fg|border|ring|radius|shadow|inset-shadow}-{role}[-{muted|strong}][-on-emphasis][-{hover|press}]`.
`muted` and `strong` are depths of one role's color: `muted` is its tint, and `strong` is
the deeper fill that a pressable component with on-emphasis text rests on
([ADR-0007](./0007-interaction-states-lift-and-sink.md)). `on-emphasis` marks a token made
to sit on an emphasis fill (`fg-danger-on-emphasis`). Interaction states are named by
state (`bg-primary-strong-hover`, `bg-layer-press`), never by strength: the Secondary
button's border fill is the `outline` role, not the button variant it happens to sit on
(`bg-outline-hover`, `bg-outline-press`). Component tokens
follow `--pp-{component}[-{variant|part}]-{property}[-{state}]`. Both point at base
tokens, with different values per theme — except radius and other size tokens
(`max-width`, `width`, spacing, containers), which don't vary per theme and are declared
once, in `:root`. Each shared or component token is registered for one kind of utility
only (`backgroundColor`, `textColor`, `borderColor`, `ringColor`, `fill`, `borderRadius`,
`boxShadow`, `insetShadow`, `maxWidth`), so `text-muted` exists and `bg-muted` does not.

A component token for a property with no shared role tier in Papyrus — sizes such as
`max-width`, `width` and containers, and spacing — defaults to the matching Tailwind
theme variable with a literal fallback (`--pp-tooltip-max-width: var(--container-2xs,
18rem)`). A property that does have shared roles (color, radius, shadow, inset shadow,
ring) always points at a shared role, never at Tailwind's own defaults (`--radius-md`,
`--shadow-lg`).

The four radius roles, declared once in `:root` since radius doesn't vary per theme
(`--pp-radius-pill` predates this ADR and is unchanged):

| Role                   | Value    | Read directly by                                        |
| ---------------------- | -------- | ------------------------------------------------------- |
| `--pp-radius-control`  | 0.375rem | Button, IconButton, InputBox, MenuButton, UploadPreview |
| `--pp-radius-block`    | 0.5rem   | Alert, CodeBlock                                        |
| `--pp-radius-floating` | 0.75rem  | Dialog, Listbox, Popover                                |
| `--pp-radius-mark`     | 0.25rem  | checkbox                                                |

The sharing rule: if changing a value for one component alone would break the system's
consistency, the value is a shared token and nothing else. Button and InputBox radius, and
the primary fill, are examples. Otherwise a component token exists only where apps are
likely to change that component everywhere, and it points at a shared token by default.
One-off branding, such as a "Buy me a coffee" button, is an instance override of the
tokens the component reads, not a new token.

## Considered options

- **Keep the base scales as utilities under their old names (`bg-primary-600`).** Nothing
  breaks for apps, but their scale classes would not follow the theme, and components
  would need a lint rule to stay off them.
- **Component tokens for every component, as Material and Spectrum do.** This roughly
  triples the token count and makes breaking consistency the easy path.
- **Component tokens that point straight at base tokens.** Overrides stay independent, but
  each theme would have to remap every component token instead of only the shared ones.
- **Fills named by strength (`bg-primary-strong` for hover, `-stronger` for press), so a
  component could use one as a surface too.** Under ADR-0007 hover is lighter than rest
  and press darker, so the two are not steps on one scale. An app that needs a deeper
  surface uses a base token instead.

## Consequences

- Removing the `primary-*`, `neutral-*` and other scale utilities is a breaking change
  (0.12.0).
- Removing the strength tokens (`-stronger`, `-muted-strong`, and `-strong` as a hover
  step) is a breaking change.
- A token that points at another token resolves where it is declared. Every shared and
  component token is therefore declared again in each theme block, and an instance
  override must target the token the component itself reads.
- Tints and interaction states are their own tokens, tuned per theme, so components use no
  opacity modifiers.
- Shadow roles point at per-theme `--pp-shadow-*` and `--pp-inset-shadow-*` tokens, because
  Tailwind copies a literal shadow into its utility: `raised` and `raised-hover` for a cast
  shadow, `recessed` and `recessed-press` for an inset one. Their utilities therefore take
  no opacity or color modifier (`shadow-raised-hover/50`, `shadow-black`), and an app
  restyles one by overriding the `--pp-` token. Tailwind made shadows literal on purpose,
  so that `shadow-<color>` works (tailwindlabs/tailwindcss#13449).
- Removing `rounded-alert`, `rounded-codeblock`, `rounded-dialog`, `rounded-listbox` and
  `rounded-checkbox` in favor of the radius roles, and renaming the tooltip's per-instance
  max-width override from `[--container-tooltip:…]` to `[--pp-tooltip-max-width:…]`, are
  breaking changes.
