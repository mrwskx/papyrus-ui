# Apps style their layouts with shared tokens

Supersedes in part [ADR-0002](./0002-three-token-tiers.md): apps no longer reach base tokens
through arbitrary values in markup.

Every app had to style `body` itself, so one that forgot rendered a white page in dark mode.
Apps colored their layouts from Tailwind's palette (`bg-gray-50`) or from base tokens
(`bg-(--pp-cobalt-800)`), which do not follow the theme, and nothing stopped a component
from doing the same.

An app now styles its layout with the shared tokens the components read. The theme puts
`body` on `canvas` with default text. Layout regions use the surface roles from
[ADR-0009](./0009-surface-roles-and-the-emphasis-region.md), separated by `border-default` or
a shadow role, never by fill alone. A color no shared token covers is an **app token**:
declared in the app's CSS under `@theme inline`, with a value in each theme block from
[ADR-0001](./0001-dark-mode-follows-system-with-class-override.md). Base tokens and raw
colors appear only in those declarations, never in a class string.

The package exports `papyrus-ui/eslint`, a preset for `eslint-plugin-better-tailwindcss`'s
`no-restricted-classes`. In class strings it rejects Tailwind's palette and bare `white` and
`black`, arbitrary colors, base tokens, Tailwind's radius, shadow and typography scales, and
arbitrary properties that set a color or shadow token. Utilities for properties with no
Papyrus role (spacing, sizing, layout) stay allowed, as do arbitrary properties for tokens
that don't vary by theme (`[--pp-tooltip-max-width:24rem]`). This repo lints its own source
with it, and apps opt in.

## Considered options

- **Keep Tailwind's palette for app layouts.** No migration, but an app's layout would not
  follow the theme, and a dark page would keep light chrome.
- **Ship layout components (AppShell, Sidebar).** Fixes the colors for those regions only,
  and fixes a layout on every app.
- **A custom ESLint rule.** Full control over the matching, but a rule to maintain against
  Tailwind's class grammar; `no-restricted-classes` already parses class strings in JSX,
  `cn()` and the other class helpers.
- **Lint CSS and the `style` prop too.** Base tokens belong in an app's CSS, and `style` is how
  a color known only at runtime reaches a token, so neither is a violation.

## Consequences

- The `primary`, `neutral`, `info`, `success`, `warning` and `danger` scale utilities are
  removed, and Tailwind's own `neutral` scale with them: a breaking change (0.12.0).
- Shared and component token roles are registered with `@theme inline`, so a utility reads
  the `--pp-*` token on the element itself. Under a plain `@theme` Tailwind declared each role
  on `:root`, where its `var()` resolved once for the page: a nested `.dark` scope and an
  instance override of a `--pp-*` token had no effect. Tailwind documents `inline` for theme
  variables that reference other variables
  ([Referencing other variables](https://tailwindcss.com/docs/theme#referencing-other-variables)).
  App tokens follow the same rule.
- An instance override of a color or shadow token is a CSS class that sets every state in
  both themes. Inline arbitrary properties are for tokens that don't vary by theme, and
  `style` for colors known at runtime.
- `eslint` and `eslint-plugin-better-tailwindcss` are optional peer dependencies.
