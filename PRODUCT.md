# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

React developers building application UIs on Tailwind CSS 4, who install `papyrus-ui` from npm and theme it through tokens. They read the Storybook docs to find a component, check its states and copy usage.

## Product Purpose

Papyrus UI is a React UI kit of 40+ accessible components (form controls, menus, overlays, feedback, typography and data display). It exists so an app gets a consistent, accessible component set that renders correctly in any theme without restyling each component. Success means a developer drops in components, sets tokens, and gets a coherent light and dark UI that passes accessibility checks.

## Positioning

- **Token-driven theming.** Every color, radius and shadow comes from design tokens in three tiers (base, shared, component), so one component set renders correctly in any theme. An instance override retunes a single element and its contents.
- **Zero-config Tailwind 4 CSS.** Setup is one `@import 'papyrus-ui/theme.css'` after Tailwind, with no plugin, `@custom-variant` or `@source` line.
- **Lift and sink interaction.** Hover lifts a control and press sinks it, applied consistently across raised, recessed and fill-less controls.
- **Flexible navigation.** Sidebar menu and menu bar variations that work on mobile and desktop.
- **Accessibility-minded throughout.** Accessibility is a design input for every component, not a later audit.

## Operating Context

- Consumed as an npm package (`papyrus-ui`, MIT, currently 0.11.0) inside React apps that already use Tailwind CSS 4.
- Documented and reviewed in Storybook, with the a11y and themes addons. The Storybook welcome page, the logo and the README cover are the kit's **brand surfaces**.
- Developed in a public GitHub repository. Work is tracked as GitHub issues, and decisions are recorded as ADRs in `docs/adr/`.

## Capabilities and Constraints

Fixed constraints that future work must preserve:

- **WCAG 2.2 AA.** Every role pairing meets AA contrast in both themes: 4.5:1 for text, and 3:1 for control borders, the focus ring and checked controls. Every story is checked with axe in both themes in CI.
- **Light and dark themes.** The page follows the system setting by default, and any element can be marked light or dark to set its own theme scope.
- **Brand stays off components.** Brand textures appear only on brand surfaces, never inside components.

Current technical facts (recorded, but not marked as fixed constraints):

- Tailwind CSS 4 only; React 18.2 or later; ships ESM only.
- The theme names DM Sans, Vollkorn and IBM Plex Mono as the sans, serif and mono families, but does not load the fonts. The consuming app loads them.

Terminology follows `CONTEXT.md`: base, shared and component tokens; instance override; theme and theme scope; raised, recessed and fill-less controls; hover, press and selected; brand surface.

## Evidence on Hand

- The published npm package and its public GitHub repository.
- Storybook stories and docs for every component.
- ADRs 0001–0007 in `docs/adr/`.
- Brand assets: the logo and the README covers (`.github/cover-light.svg`, `.github/cover-dark.svg`).
- No adopter testimonials, usage numbers, case studies or benchmarks exist. Do not invent them.

## Product Principles

1. **Tokens are the only source of style.** A component that needs a new value gets a token, not a hard-coded value, so every theme stays correct.
2. **Accessible by construction.** Contrast, focus and keyboard behaviour are met in the component itself, in both themes, before it ships.
3. **Setup stays one line.** Anything that adds configuration for adopters needs a strong reason.
4. **One interaction language.** Every control follows the same lift and sink model, so behaviour is predictable across the kit.
5. **Serve real apps.** Components earn their place by covering needs in real apps, on both mobile and desktop.

## Accessibility & Inclusion

WCAG 2.2 AA is required, with contrast verified in both the light and dark themes. Components must be keyboard-operable and their stories must pass axe in both themes.
