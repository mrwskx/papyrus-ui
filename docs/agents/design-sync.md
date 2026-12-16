# Design Sync

`DESIGN.md` and its sidecar `.impeccable/design.json` describe the design system for people and for the `impeccable` skill. **Design sync** keeps them describing the code: a change that alters what they describe updates both files in the same branch. Code that has moved on without them is **truth drift**, Impeccable's name for the failure.

## What counts

- A token added, renamed or removed in `src/theme.css`, including a new text role or component token.
- A change to a token's value that an entry in either file states, such as a role's size or weight.
- A new convention for how components are built, such as how icons are sized.

A change to one component that leaves every token and rule as it was is not truth drift.

## Where it lands

| Change                            | `DESIGN.md`                                               | `.impeccable/design.json`                 |
| --------------------------------- | --------------------------------------------------------- | ----------------------------------------- |
| Text role                         | `typography` frontmatter key and the **Hierarchy** bullet | `typographyMeta` entry under the same key |
| Color token                       | `colors` frontmatter key and its prose section            | `colorMeta` entry under the same key      |
| Radius, shadow or component token | The frontmatter group or prose section that covers it     | The matching extension, when one exists   |
| Convention                        | **Do's and Don'ts**                                       | `dos` or `donts`, with the same wording   |

`DESIGN.md` curates: its frontmatter carries representative entries ("H4, representative of H3–H6"), not every token. Describe a new token where a reader looking for it would look. Don't list it beside its siblings for completeness.

## Edit or regenerate

Edit both files by hand when the change adds, renames or removes a few entries. Set the sidecar's `generatedAt` to the time of the edit.

Run `/impeccable document` when the structure changes: a new token group, a palette shift, or more entries than an edit can keep consistent.

## The check

```bash
pnpm tsx scripts/check-design-sync/index.ts origin/main
```

CI runs this on every pull request. It compares the tokens in `src/theme.css` at the merge base with the branch and the working tree:

- **Fails** when an added token isn't named in the lines the branch changed in either file, or when a removed token is still named anywhere in them. A name is the custom property (`--pp-bg-primary`), the utility (`bg-primary-strong`) or the role (`caption-bold`).
- **Warns** when a token's value changes, or when a removed token's role is still a key that may now name something else. Read each warning and decide whether an entry has gone stale.

A token that no design entry should describe, such as an internal alias, takes a waiver: a trailer on any commit in the branch that gives the reason.

```text
Design-Sync: none -- internal alias, not a design role
```

The check reads tokens, not how components look. A change in a component's rendered look with no token change is for review to catch.
