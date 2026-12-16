# Theme-aware shadows in Tailwind 4

Researched 2026-12-10 against Tailwind CSS 4.3.5, the version installed in `node_modules`.
Source links point at the `v4.3.5` tag. The built `dist/` files are minified, so line
numbers refer to the upstream TypeScript.

## Question

`src/theme.css` registers `--shadow-{raised,popover,dialog,raised-hover}` and
`--inset-shadow-recessed[-press]` in `@theme`, then redeclares darker values for them in the
three ADR-0001 theme blocks (`src/theme.css:585-594`, `:712-719`, `:837-844`). Dark mode
still renders the light shadows. Why? Which fix works with the three-block dark mode,
ADR-0002's token tiers and ADR-0006?

## Short answer

Tailwind 4 never emits `var(--shadow-x)`. It reads the raw `@theme` value at build time,
wraps each color in `var(--tw-shadow-color, <color>)`, and writes the result into the
utility. Maintainers chose this on purpose so that `shadow-<color>` keeps working. As a
result, a per-theme redeclaration of `--shadow-*` has nothing to override. It is dead CSS.

The fix that matches this repo is the one the color tokens already use: register
`--shadow-raised-hover: var(--pp-shadow-raised-hover)` in `@theme` and declare `--pp-shadow-*` in each
theme block. The utility then compiles to `--tw-shadow: var(--pp-shadow-raised-hover)`. This
resolves per theme at any depth, keeps the shared `box-shadow` stack, and carries through
`@apply`. The cost: `shadow-raised-hover/50` and `shadow-<color>` stop affecting these role
utilities. ADR-0002 already rules out opacity modifiers in components.

## Findings

### 1. Why the value is inlined

- **No `var()` reference.** The `shadow` and `inset-shadow` utilities look up a named size
  with `theme.get([\`--shadow-${value}\`])`([utilities.ts:5665](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.5/packages/tailwindcss/src/utilities.ts#L5665)
and [:5797](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.5/packages/tailwindcss/src/utilities.ts#L5797)).`Theme#get`returns the stored value string as is
([theme.ts:110-119](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.5/packages/tailwindcss/src/theme.ts#L110-L119)).
Color utilities instead call`Theme#resolve`, which returns `var(--key)`unless the key
is`inline`([theme.ts:219-235](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.5/packages/tailwindcss/src/theme.ts#L219-L235)).
Because`get`never marks the key as used, the`--shadow-*`variables are not even
emitted into`@layer theme`(see the compiled`:root, :host` block under evidence (d)).
- **Color replacement.** `alphaReplacedShadowProperties` passes the value through
  `replaceShadowColors`, which rewrites each comma-separated shadow's color as
  `var(--tw-shadow-color, <color>)`. With an alpha modifier, the color becomes
  `oklab(from <color> l a b / <alpha>)`
  ([utilities.ts:6620-6664](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.5/packages/tailwindcss/src/utilities.ts#L6620-L6664)).
  The parser treats a word as a color if it is a hex, a named color or a call to one of
  `rgb()`, `hsl()`, `oklch()`, `color-mix()`, `light-dark()` and similar functions. Any
  other function, including `var()`, counts as "unknown". A shadow with fewer than two
  literal lengths is returned unchanged
  ([replace-shadow-colors.ts:8-24, 70-110](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.5/packages/tailwindcss/src/utils/replace-shadow-colors.ts#L8-L110)).
  So a bare `var(--pp-shadow-raised-hover)` passes through untouched.
- **This is intentional.** The 4.0.0-alpha.13 changelog says: "Always inline values for
  `shadow-*` utilities to ensure shadow colors work correctly" (`CHANGELOG.md:1563`,
  [#13449](https://github.com/tailwindlabs/tailwindcss/pull/13449)). The PR explains that
  `var(--shadow-sm)` "will see that `--shadow-sm` is defined on `:root`, and use the
  computed value of that variable from `:root`, where `--tw-shadow-color` is yet to be
  defined". Adam Wathan calls the divergence "pretty unfortunate" and hopes for a
  lazy-evaluation trick. No such trick has shipped as of 4.3.5.
- **Spec basis.** A custom property's computed value is "specified value with variables
  substituted", and that computed value is what inherits
  ([CSS Variables 1 §2](https://www.w3.org/TR/css-variables-1/#defining-variables)). The
  same mechanism appears in ADR-0002's note that "a token that points at another resolves
  where it is declared".
- **Docs mismatch.** The box-shadow docs table shows `shadow-sm` as
  `box-shadow: var(--shadow-sm)`
  ([tailwindcss.com/docs/box-shadow](https://tailwindcss.com/docs/box-shadow)). The
  compiler output does not match this (baseline evidence below).
- **Maintainer confirmation.** A repo collaborator answered the same report ("dark
  `--shadow` override does not work"): "Notice how the `var(--shadow-sm)` CSS variable does
  not exist. Hence why the `dark` version never overrides the shadow"
  ([discussion #19055](https://github.com/tailwindlabs/tailwindcss/discussions/19055),
  answer by wongjn, COLLABORATOR).

### 2. Candidate fixes and how each compiles

Every candidate was compiled with `@tailwindcss/node` `compile()` 4.3.5 and built with
`shadow-raised-hover`, `shadow-raised-hover/50`, `shadow-black`, `inset-shadow-recessed`, `ring-2` and an
`@apply shadow-raised-hover` utility. Repeated `box-shadow: var(--tw-inset-shadow), …` lines are
elided as `box-shadow: …stack;`.

**Baseline (current `theme.css`):** the light value is baked in. Under `dark:`, the
utility emits the same light value.

```css
.shadow-raised-hover {
  --tw-shadow:
    0 2px 6px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.12)),
    0 1px 3px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.08));
  box-shadow: …stack;
}
.shadow-raised-hover\/50 {
  --tw-shadow-alpha: 50%;
  --tw-shadow:
    0 2px 6px -1px
      var(--tw-shadow-color, oklab(from rgb(0 0 0 / 0.12) l a b / 50%)),
    …;
}
.shadow-black {
  --tw-shadow-color: #000;
  @supports (color: color-mix(in lab, red, red)) {
    --tw-shadow-color: color-mix(
      in oklab,
      var(--color-black) var(--tw-shadow-alpha),
      transparent
    );
  }
}
```

**(a) `@theme { --shadow-raised-hover: var(--pp-shadow-raised-hover); }` with `--pp-shadow-raised-hover` per
theme block:** this is the alias workaround from #19055.

```css
.shadow-raised-hover          { --tw-shadow: var(--pp-shadow-raised-hover); box-shadow: …stack; }
.shadow-raised-hover\/50      { --tw-shadow-alpha: 50%; --tw-shadow: var(--pp-shadow-raised-hover); box-shadow: …stack; }  /* alpha ignored */
.inset-shadow-recessed { --tw-inset-shadow: var(--pp-inset-shadow-recessed); box-shadow: …stack; }
/* the real theme.css, with the override appended: */
.checkbox-input { … --tw-inset-shadow: var(--pp-inset-shadow-recessed); box-shadow: …stack; … }
.range-input { &::-webkit-slider-thumb { --tw-shadow: var(--pp-shadow-raised); … } &:hover::-webkit-slider-thumb { --tw-shadow: var(--pp-shadow-raised-hover); … } }
```

Here `var(--pp-shadow-raised-hover)` sits on the element itself and inherits from the nearest
`:root`/`.light`/`.dark` ancestor, so the override is per theme at any depth.
`shadow-black` still emits `--tw-shadow-color`, but nothing reads it anymore. Putting
`var(--tw-shadow-color, …)` inside the `--pp-*` value does not help: it would be
substituted on the theme-block element, as described in #13449.

**(b) `@theme inline`:** the output is byte-for-byte the same as (a). The `inline` flag
only changes `Theme#resolve`, and shadows use `Theme#get`. The docs' reason for `inline`
("`var(--font-sans)` is resolved where `--font-sans` is defined",
[tailwindcss.com/docs/theme](https://tailwindcss.com/docs/theme)) already holds for
shadows without it.

**(c) Geometry in `@theme`, only the color per theme:**
`--shadow-raised-hover: 0 2px 6px -1px var(--pp-shadow-color), 0 1px 3px -1px var(--pp-shadow-color)`.
In this value, `var()` is the single unknown next to literal lengths, so it is taken as
the color and wrapped (replace-shadow-colors.ts:118-129).

```css
.shadow-raised-hover {
  --tw-shadow:
    0 2px 6px -1px var(--tw-shadow-color, var(--pp-shadow-color)),
    0 1px 3px -1px var(--tw-shadow-color, var(--pp-shadow-color));
  box-shadow: …stack;
}
.shadow-raised-hover\/50 {
  --tw-shadow-alpha: 50%;
  --tw-shadow:
    0 2px 6px -1px var(--tw-shadow-color, var(--pp-shadow-color)), …; /* no-alpha fallback */
  @supports (color: lab(from red l a b)) {
    --tw-shadow:
      0 2px 6px -1px
        var(--tw-shadow-color, oklab(from var(--pp-shadow-color) l a b / 50%)),
      …;
  }
}
```

A variant, (c′), uses `light-dark()` as the color, with no extra token
([suggested in #19055](https://github.com/tailwindlabs/tailwindcss/discussions/19055)):

```css
.shadow-raised-hover {
  --tw-shadow: 0 2px 6px -1px
    var(--tw-shadow-color, light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.6)));
  box-shadow: …stack;
}
```

`light-dark()` follows the used `color-scheme`
([CSS Color 5 §light-dark](https://www.w3.org/TR/css-color-5/#light-dark)), and
`color-scheme` inherits
([CSS Color Adjust 1](https://www.w3.org/TR/css-color-adjust-1/#color-scheme-prop)). Every
ADR-0001 block sets `color-scheme`. Support starts at Chrome 123, Firefox 120 and
Safari 17.5 ([MDN BCD `css.types.color.light-dark`](https://github.com/mdn/browser-compat-data/blob/main/css/types/color.json)).
Tailwind 4's own floor is Chrome 111 and Safari 16.4
([tailwindcss.com/docs/compatibility](https://tailwindcss.com/docs/compatibility)).

Both (c) and (c′) fix the geometry across themes. The repo's dark values change the
geometry too: `--shadow-raised` has one layer in dark mode and two in light, and
`--shadow-raised-hover` goes from `0 2px 6px -1px` to `0 2px 4px 0`. Neither variant can express
that.

**(d) Custom `@utility shadow-raised-hover { --tw-shadow: var(--pp-shadow-raised-hover); box-shadow: …stack; }`:**

- If the `@theme` key still exists, Tailwind emits both utilities into one rule, and the
  built-in declaration comes last and wins:
  ```css
  .shadow-raised-hover {
    --tw-shadow: var(--pp-shadow-raised-hover);
    --tw-shadow: 0 2px 6px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.12)), …;
    box-shadow: …stack;
  }
  ```
- With the key removed and only `shadow-raised-hover` in use, no `@property --tw-*` registrations
  are emitted at all. Compare (a) alone, which emits all 14. Without them,
  `var(--tw-inset-shadow)` has no value, and the whole `box-shadow` is invalid at
  computed-value time
  ([CSS Variables 1 §3.1](https://www.w3.org/TR/css-variables-1/#invalid-at-computed-value-time)).
- `shadow-raised-hover/50` generates nothing.

**(e) `dark:` at call sites:** this needs a second theme key per role
(`--shadow-raised-hover-dark`).

```css
@media (prefers-color-scheme: dark) { .dark\:shadow-raised-hover-dark:not(.light, .light *) { --tw-shadow: 0 2px 4px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.6)); … } }
.dark\:shadow-raised-hover-dark:is(.dark, .dark *) { --tw-shadow: 0 2px 4px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.6)); … }
```

The class branch matches a `.light` element nested inside `.dark`, because `.dark *` sees
any ancestor (`src/theme.css:853-864`). ADR-0001 also says "Components carry no `dark:`
variants".

**(f) What Tailwind recommends:** the docs give no guidance on theme-dependent shadows.
The theme page covers only `inline` and top-level `@theme`, and the box-shadow page only
`--shadow-*` customization and `shadow-<color>`. The only first-party guidance is the
collaborator answer in #19055, which lists three workarounds with their costs: alias a CSS
variable (= (a): "`shadow-<color>` utilities no longer work"), color variables (= (c):
"color tokens will get polluted with shadow colors"), and `light-dark()` (= (c′):
"browser support is still fairly new"). The changelog through 4.3.5 has no feature for
this.

### 3. Trade-offs

| Option                | Theme-aware at any depth (ADR-0001) | Dark geometry differs | `shadow-raised-hover/50`            | `shadow-<color>` | Shared box-shadow stack (`ring`, `inset-*`)          | `@apply` in theme.css          | Fits ADR-0002/0006                                               |
| --------------------- | ----------------------------------- | --------------------- | ----------------------------------- | ---------------- | ---------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------- |
| Baseline              | No                                  | —                     | Yes                                 | Yes              | Yes                                                  | Yes, but light only            | Dead overrides                                                   |
| (a) `var(--pp-*)`     | Yes                                 | Yes                   | Compiles, alpha ignored             | Ignored          | Yes                                                  | Yes, follows theme             | Yes, same as colors                                              |
| (b) `@theme inline`   | Same as (a)                         | Same as (a)           | Same as (a)                         | Same as (a)      | Same as (a)                                          | Same as (a)                    | `inline` adds nothing                                            |
| (c) color var         | Yes, color only                     | No                    | Yes, via `@supports` relative color | Yes              | Yes                                                  | Yes                            | Extra color tokens per layer                                     |
| (c′) `light-dark()`   | Yes, via `color-scheme`             | No                    | Yes                                 | Yes              | Yes                                                  | Yes                            | Values leave the `--pp-*` blocks; below Tailwind's browser floor |
| (d) custom `@utility` | Only without the theme key          | Yes                   | Not generated                       | Ignored          | Only if another shadow utility registers `@property` | Yes                            | Breaks "every theme value is a theme variable"                   |
| (e) `dark:`           | No: `.dark > .light` mis-scoped     | Yes                   | Yes                                 | Yes              | Yes                                                  | Needs dark `@apply` duplicates | Contradicts ADR-0001                                             |

## Recommendation

Adopt (a). It mirrors the color registration (`src/theme.css:84-101`) and follows
ADR-0002's naming pattern, which already lists `shadow` and `inset-shadow` among the
`--pp-{…}-{role}` shared tokens.

- In `@theme`, keep each role registered for its one utility kind:
  `--shadow-raised: var(--pp-shadow-raised);` through
  `--inset-shadow-recessed-press: var(--pp-inset-shadow-recessed-press);`.
- In all three theme blocks, replace the dead `--shadow-*` and `--inset-shadow-*`
  declarations with `--pp-shadow-*` and `--pp-inset-shadow-*`, keeping today's values.
- Use plain `@theme`, not `inline`: the output is the same, and it matches the colors.
- Record the trade-off in ADR-0002's consequences: shadow role utilities accept no
  opacity or color modifiers, and an app restyles one by overriding `--pp-shadow-{role}`,
  which is the token the component reads. Overriding `--shadow-{role}` in `@theme` still
  works at build time.

Tests to add to `src/theme.compile.test.ts`. These replace the current "declares shadow
roles with darker, tighter values" test, which passes against the bug because it only
checks that the blocks exist.

1. Each role utility reads its shared token. `build(['shadow-raised', 'shadow-popover', 'shadow-dialog', 'shadow-raised-hover', 'inset-shadow-recessed', 'inset-shadow-recessed-press'])`
   contains `--tw-shadow: var(--pp-shadow-raised-hover);` and
   `--tw-inset-shadow: var(--pp-inset-shadow-recessed);`, and so on for each role.
2. No role utility bakes in a color: the output does not match
   `/--tw-(inset-)?shadow: [^;]*rgb\(/`. This pins the exact regression.
3. The `box-shadow` stack is kept:
   `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);`.
4. `@apply` paths follow the theme. `build(['checkbox-input', 'range-input'])` contains
   `--tw-inset-shadow: var(--pp-inset-shadow-recessed-press);` and
   `--tw-shadow: var(--pp-shadow-raised-hover);`.
5. Dark values are declared and differ: extract the `.dark {…}` and `:root, .light {…}`
   blocks and assert their `--pp-shadow-raised-hover:` values differ.
6. No dead overrides: the `.dark {…}` block contains no `--shadow-` or `--inset-shadow-`
   declarations.

## Open questions

- Do apps rely on `shadow-popover shadow-<color>` or `shadow-dialog/50` with Papyrus roles?
  Under (a) both stop working silently, although they still compile. If apps need them,
  (c) with per-layer `--pp-shadow-{role}-color` tokens is the alternative, but only if
  design accepts one geometry for both themes.
- Should the dark geometry be kept as it is? If not, (c′) `light-dark()` is the smallest
  change, but it would raise the browser floor above Tailwind's own (Safari 17.5 vs 16.4).
- #13449 hoped for a lazy-evaluation fix upstream. Re-check on each Tailwind minor: if
  shadows start resolving through `var()`, (c) or the baseline could become viable.
