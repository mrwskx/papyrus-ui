# Code Style

This repo local style rule: mechanical convention tooling cannot enforce.

## Tooling owns style

`eslint.config.js`, `.prettierrc.json`, `tsconfig.json` = style definition here. No hand-police what they enforce. No restate rule in prose — read config.

Before call work done:

```bash
pnpm lint:fix
pnpm format
pnpm typecheck
pnpm test
```

`.husky/pre-commit` run `pnpm lint && pnpm format:check`, reject commit if either fail. Skip these only move failure later.

Fix code, not linter: silence rule to make `pnpm lint` green not fix. See **Escape hatches** for narrow legit disable.

## Prototypes

Tooling still apply to spike. Judgment rule — no.

## Comments

Explain why, not what. Keep the density low; a comment earns its place by
carrying context the code cannot.

```ts
// Authorization for `Skill(implement)` under GitHub Actions.
//
// The skill is model-invocable, so Claude decides *whether* a comment meant
// "implement". These rules decide whether it is *allowed to*, from facts the
// agent cannot write: the issue's labels and its author's association.
```

`// gates the implement skill` would have earned nothing. A comment that
records a decision should name the ADR that made it — that is how a reader
gets from a line of code to the reasoning behind it.

## Escape hatches

No `eslint-disable` or `@ts-expect-error` without reason attach. Use `--` form so reason travel with directive:

```ts
// eslint-disable-next-line no-param-reassign -- writing through the ref is the point
ref.current = node;
```

Reason say why rule wrong _here_. Restate what rule check earn nothing. Narrow to one line — file-wide disable hide next violation.

## Modules

Code outside a folder imports its modules through the folder's `index.ts`, which re-exports them; files inside the folder import each other directly. A folder that holds only other folders, such as `src/components`, has no `index.ts`.

Code in `src` reaches another folder through `@/`, the alias for `src`: `@/utils`, `@/hooks`, `@/components/button`. A `../` stays inside a component's own folder, and bare `@`, the library's public entry, is never imported from `src`.

React hooks live in `src/hooks` and other helpers in `src/utils`, except a hook that reads one component's context, which lives beside that context.

A component's React context never leaves its folder. Its `index.ts` exports a hook that returns what other code needs from it, such as `useSurfaceVariant`, and never the context object: everything a barrel exports reaches the library's public API, and a hook lets the context change behind it. Test helpers live in `src/utils/test-utils.tsx`, as in [Testing Library's setup](https://testing-library.com/docs/react-testing-library/setup#custom-render): tests import the file directly, and the `src/utils` barrel leaves it out, so library code never imports a test dependency. Setup every test needs, such as matchers, goes in `vitest.setup.ts`.

## Component tests

Assert what a caller or a user observe — rendered text, element type, role, ARIA
state, event outcome, and that a supplied `className` survive. Never the utility
classes a component pick for itself.

```tsx
// no — break on a Tailwind rename
expect(container.firstChild).toHaveClass('w-full', 'h-px', 'bg-current');

// yes — a caller's class reach the DOM
expect(screen.getByText('Link')).toHaveClass('custom-link-class');
```

Logic whose only observable is a style fall outside a unit test — stories cover
it, no class string stand in.

A component test doesn't run axe on a render a story shows: every story runs
axe in light and dark in CI (the `storybook` project in `vitest.config.ts`), so
a state that needs the check gets a story instead.

Older assertion fix on next touch of its file — no sweep.

## Storybook docs

Every component docs page has the same sections in the same order, modeled on Ant Design's and MUI's component pages; `.storybook/docs-pages.test.ts` holds the list:

```mdx
# Button

One sentence on what it is for.

`import { Button } from 'papyrus-ui';`

[Source](…) · [WAI-ARIA](…) <!-- the APG pattern, when one applies -->

## When to Use <!-- one paragraph: the general kinds of use, then the component to use instead; a bullet list in its place for cases a paragraph can't hold -->

## Examples <!-- one ### per example, each with a <Canvas> -->

## Guidelines

## Customization <!-- <ComponentTokens of="button" />, read from source -->

## Limitations <!-- only when there are any: constraints by design -->

## Accessibility

## API <!-- a <PropsTable>; a page with several public components gives each its own ### and <PropsTable> -->
```

Components that are always used together explicitly share one page: its examples show them together, and its API has a table for each: `Snackbar` and `Snackbar.Item`, `Menu` and `Menu.Item`. An atomic component that stands alone, or one that several composite components build on, such as `InputBox`, gets its own page with a minimal example.

A docs page describes the component as it is meant to work, and a bug found while writing it goes to a GitHub issue: the page outlives the fix, so it keeps only behavior the component is meant to have.

A story returns only what an app would write, because the docs page shows it as the example's code. Layout the canvas needs, such as a width, room for a popup or the gap between instances, goes in a `frame('…')` decorator (`.storybook/utils`): decorators stay out of the snippet. Several instances are a fragment of the components themselves, and a story renders the component directly. A `children` arg with several elements is a keyed array: a fragment prints as `<React.Fragment>`. A story with state sets `parameters.docs.source.type` to `'code'`, so the snippet is its source, state and handlers included.

A component's API goes through `<PropsTable>` (`.storybook/components/props-table`), never Storybook's `<ArgTypes>` or `<Controls>`, and any other table in a docs page is a Papyrus `<Table className="sb-unstyled">` — Storybook's unlayered docs CSS overrides `@layer utilities`, so without `sb-unstyled` it restyles the table. Size and striping follow the Table docs' **Guidelines**.

`.storybook/` follows `src/`'s layout: Storybook's own config files stay at its root, docs blocks go in `components/<name>/`, and helpers in `utils/`.

## Scripts

One directory per script, named for script. `index.ts` = I/O composition root. Pure logic in `<name>.utils.ts`. Test colocated `<name>.utils.test.ts` — cover `.utils`, not `index.ts`.

```
scripts/
├── derive-issue-ref/
│   └── index.ts                              # argv, stdout
├── generate-pr-description/
│   ├── index.ts                              # argv, git, stdout
│   ├── generate-pr-description.utils.ts      # pure functions
│   └── generate-pr-description.utils.test.ts
└── validate-skills/
    ├── index.ts                              # reads files, prints, throws
    ├── validate-skills.utils.ts              # pure functions
    └── validate-skills.utils.test.ts
```

`index.ts` hold every side effect — read, spawn, print, throw. Keep it straight-line: no branch worth test belong there. Push decision into `.utils` where test reach it without filesystem.

Pass resolved value into pure function, not the means to fetch it. `findMissingSkills` take `(path) => boolean` and `findSymlinkIssue` take link target string — caller do I/O first. Run script by `tsx`. Wire as `package.json` script only when a human run it local — `pnpm validate-skills` earn its entry, a CI-only or hook-only entry point no. Those invoke by path: `pnpm tsx scripts/<name>/index.ts`, same as `generate-pr-description` do from `pr-description.yml` and the `open-pr` skill. Manifest script = local development surface, not inventory of every script.
