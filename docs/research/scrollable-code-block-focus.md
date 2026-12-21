# Keyboard access to a scrolling CodeBlock

Researched 2026-12-22 against axe-core 4.13.0 (the copy `@storybook/addon-a11y` 10.6.7
resolves in `node_modules`), Chromium 161.0.8219.4 (Playwright 1.66.1, the browser the
story tests run in), WCAG 2.2 and WAI-ARIA 1.2. axe-core links point at the `v4.13.0` tag.
Library links point at the tag named in each row of the comparison table.

## Question

`CodeBlock` (`src/components/code-block/code-block.tsx:81-89`) renders a `<pre>` with
`overflow-x-auto` when `wrap` is false, which is the default. The copy `IconButton` is a
sibling of the `<pre>`, not a descendant. The `LongCode` story fails axe's
`scrollable-region-focusable`. It is recorded as an exception that turns the rule off
(`code-block.stories.tsx:81-89`), with the comment "the scrolling <pre> takes no focus, so a
keyboard cannot scroll it." Should CodeBlock become focusable, or is the exception right?

## Short answer

Make the scroller focusable, and remove the exception. The exception is not right for a
published kit:

- **Safari users cannot scroll it at all.** WebKit still does not put scroll containers in
  the tab order. Both WebKit bugs are open, and the only patch is an unmerged PR behind a
  feature flag. The ACT rule axe implements says a failure means SC 2.1.1 is not satisfied.
- **The story comment is wrong for Chromium.** Chromium 132+ and Firefox already focus the
  `<pre>` themselves. axe does not model that behavior, and since 4.12 its rule text says the
  problem is "in Safari". In Chromium, the browser-focused `<pre>` is exposed as `generic`,
  and its accessible name is the whole code listing.

Add these attributes to the `<pre>`, only while `wrap` is false **and** the content actually
overflows. This matches Atlassian's `@atlaskit/code` and Expressive Code:

```tsx
<pre
  ref={mergedRef}                       // forwarded ref + local ref for measuring
  tabIndex={isScrollable ? 0 : undefined}
  role={isScrollable ? 'region' : undefined}
  aria-label={isScrollable ? scrollLabel : undefined}
  className={cn(
    /* existing classes */,
    'focus:outline-none focus-visible:ring focus-visible:ring-focus',
  )}
  {...props}                            // stays last: a consumer's aria-label / aria-labelledby wins
>
```

- **`isScrollable`.** Set it from `el.scrollWidth > el.clientWidth`. Measure it in a layout
  effect, then keep it current with a `ResizeObserver`. Guard the observer with
  `typeof ResizeObserver !== 'undefined'` for jsdom, and re-measure when `children` or
  `wrap` change. Atlassian measures on window resize; Expressive Code uses a debounced
  `ResizeObserver`.
- **`scrollLabel`.** Default it to something like ``language ? `${language} code` : 'Code'``.
  Atlassian's default is "Scrollable content". Expose it as a prop next to `copyLabel`, or
  let consumers pass `aria-label` or `aria-labelledby`, which already spread onto the
  `<pre>`. Two blocks on one page with the same label trip axe's best-practice
  `landmark-unique` rule (observed, finding 4). Consumers with several same-language blocks
  should pass distinct labels.
- **Focus ring.** Use the same tokens as `Button` and `IconButton` (`button.tsx:109,122`,
  `icon-button.tsx:82,95`): `focus:outline-none focus-visible:ring focus-visible:ring-focus`.
  These resolve to `--pp-ring-focus` through `--ring-color-focus` (`src/theme.css:325,512`)
  at the 3px `--default-ring-width` (`src/theme.css:183`).
- **The ternary form is load-bearing for lint.** `jsx-a11y/no-noninteractive-tabindex` is
  active through airbnb, with options `{ roles: ['tabpanel'], allowExpressionValues: true }`.
  It reports a literal `role="region"` with `tabIndex={0}`. It skips a `role` written as a
  ternary with literal branches (`no-noninteractive-tabindex.js:83-94`).

A simpler alternative is a static `tabIndex={0}` + `role="region"` + `aria-label` whenever
`!wrap`. Shiki, Docusaurus, Chakra and Carbon all use a static tab stop. The cost is a
useless tab stop, and a landmark, on every short block that does not scroll. Expressive Code
moved from static to conditional for exactly that reason.

## Findings

### 1. WCAG 2.2

- **SC 2.1.1 Keyboard (A).** "All functionality of the content is operable through a
  keyboard interface without requiring specific timings for individual keystrokes…"
  ([Understanding 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)). The
  Understanding doc and its techniques (G202, H91, G90, SCR20/35/2, failures F54, F55, F42)
  never mention scrolling. The link to scrolling comes from the ACT rule listed under the
  doc's Test Rules: "Scrollable content can be reached with sequential focus navigation".
- **ACT rule 0ssw9k.** The rule applies to any element whose scroll distance exceeds its
  padding. It passes when the element is in sequential focus navigation, has a descendant
  that is, or is inert. Its mapping says `wcag20:2.1.1` and `2.1.3`:
  `failed: not satisfied`, `passed: further testing needed`. Background: "focus must be on or
  in a scrollable region" so arrow keys can scroll it. Passed Example 1 is a scrollable
  `<section tabindex="0">`. Its Accessibility Support section says "Some browsers will
  automatically make any scrollable element focusable"
  ([act-rules `_rules/scrollable-element-keyboard-accessible-0ssw9k.md`](https://github.com/act-rules/act-rules.github.io/blob/develop/_rules/scrollable-element-keyboard-accessible-0ssw9k.md),
  [rendered](https://act-rules.github.io/rules/0ssw9k)).
- **The rule's assumption.** "Scrollable elements that do not need to be keyboard
  accessible, perhaps because their content is purely decorative, the scroll area is
  whitespace, or because scroll can be controlled in some other keyboard accessible way… may
  fail this rule but still satisfy" 2.1.1. None of these applies to CodeBlock. The copy
  button copies the code but does not reveal the clipped text.
- **SC 2.4.7 Focus Visible (AA).** "Any keyboard operable user interface has a mode of
  operation where the keyboard focus indicator is visible." The sufficient techniques
  include G165 (platform default indicator) and G195/C15 (author indicator). F78 fails
  styling that hides the outline
  ([Understanding 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)). A
  Papyrus `focus:outline-none` must therefore always pair with the ring.
- **SC 2.4.11 is Focus Not Obscured (Minimum) (AA), not focus appearance.** "When a user
  interface component receives keyboard focus, the component is not entirely hidden due to
  author-created content." Partial obscuring is allowed
  ([Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)).
  The absolutely positioned copy button covers only the `<pre>`'s top-end corner, so this
  passes.
- **SC 2.4.13 Focus Appearance (AAA).** An indicator at least as large as a 2px perimeter,
  with 3:1 change contrast. It is exempt when the indicator and its background "are not
  modified by the author"
  ([WCAG 2.2](https://www.w3.org/TR/WCAG22/#focus-appearance)). SC 1.4.11 (AA) asks 3:1 for
  "visual information required to identify user interface components and states". I did
  not re-measure `--pp-ring-focus` against `bg-sunken`. The token is the one Button and
  IconButton already ship.

### 2. What axe-core 4.13.0's `scrollable-region-focusable` checks

- **Metadata.** Impact `serious`, selector `*:not(select,textarea)`, tags `wcag2a`,
  `wcag211`, `wcag213`, `actIds: ["0ssw9k"]`, `any: ["focusable-content", "focusable-element"]`.
  The description is "Ensure elements that have scrollable content are accessible by keyboard
  in Safari"
  ([scrollable-region-focusable.json:2-26](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/rules/scrollable-region-focusable.json#L2-L26)).
- **Matches.** The element scrolls (`getScroll(node, 13)`), it is not a combobox popup, and
  some non-empty descendant's rect lies outside the element's rect
  ([scrollable-region-focusable-matches.js:7-43](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/rules/scrollable-region-focusable-matches.js#L7-L43)).
- **Either check passes the rule.**
  - `focusable-content` passes if any tabbable element other than the region itself is
    inside it
    ([focusable-content-evaluate.js:1-18](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/checks/keyboard/focusable-content-evaluate.js#L1-L18),
    [get-tabbable-elements.js:12-23](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/commons/dom/get-tabbable-elements.js#L12-L23)).
  - `focusable-element` passes if the region itself is `contenteditable` or `isInTabOrder`
    ([focusable-element-evaluate.js:11-18](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/checks/keyboard/focusable-element-evaluate.js#L11-L18)).
  - So both focusable content inside and `tabindex>=0` on the region pass. CodeBlock's copy
    button is a sibling, so it does not count.
- **axe cannot see browser-made focusability.** `isInTabOrder` returns false for
  `tabindex<=-1`, then defers to `isFocusable`
  ([is-in-tab-order.js:13-26](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/commons/dom/is-in-tab-order.js#L13-L26)).
  `isFocusable` is true only for natively focusable elements (`a[href]`, `area[href]`,
  inputs, `textarea`, `select`, `summary`, `button`, summary-less `details`) or for a
  parseable `tabindex`
  ([is-focusable.js:14-29](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/commons/dom/is-focusable.js#L14-L29),
  [is-natively-focusable.js:20-37](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/commons/dom/is-natively-focusable.js#L20-L37)).
  No scroll-container case exists.
- **History.** "in Safari" was added by
  [PR #4995](https://github.com/dequelabs/axe-core/pull/4995), merged 2026-01-29: "people
  keep reporting this as a false positive because we don't make it clear this is a
  Safari-only issue… If Safari ever addresses this the rule can be deprecated completely."
  - In [issue #4830](https://github.com/dequelabs/axe-core/issues/4830), Wilco Fiers
    (Deque) writes that Chromium now behaves like Firefox, "but Safari doesn't yet do this,
    and so the issue still persist[s]". He also says "for the next minor version this rule
    needs to be switched to needs review only."
  - That switch has **not** happened as of 4.13.0 (2026-08-05). The rule still reports a
    violation.
  - 4.12.0 also stopped failing scroll areas whose content is fully visible
    ([CHANGELOG.md:79-80](https://github.com/dequelabs/axe-core/blob/v4.13.0/CHANGELOG.md)).

**Observed (axe 4.13.0 injected into Chromium 161, one long line in a 300px `<pre>`):**

| Markup                                                    | `scrollable-region-focusable` | Other relevant results                          |
| --------------------------------------------------------- | ----------------------------- | ----------------------------------------------- |
| plain `<pre>` (today's CodeBlock)                         | **violation**                 | none                                            |
| `tabindex="0"` only                                       | pass                          | none                                            |
| `tabindex="0"` + `aria-label`, no role                    | pass                          | `aria-prohibited-attr` **incomplete**           |
| `tabindex="0" role="region" aria-label="javascript code"` | pass                          | `aria-prohibited-attr` pass                     |
| two of the above with the same label                      | pass                          | `landmark-unique` **violation** (best-practice) |
| `tabindex="0" role="region"`, no name                     | pass                          | none reported                                   |

The `aria-label`-without-role result follows from `pre`'s spec: axe's `html-elms.js` marks
`pre` as `namingProhibited: true`
([html-elms.js:763-767](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/standards/html-elms.js#L763-L767)).
When the element has text content, `aria-prohibited-attr` returns `undefined`, which means
needs review, not fail
([aria-prohibited-attr-evaluate.js:79-85](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/checks/aria/aria-prohibited-attr-evaluate.js#L79-L85)).
I did not check whether `@storybook/addon-a11y` runs best-practice rules such as
`landmark-unique` by default.

### 3. Browser behavior

- **Chromium: shipped in 132, not 130.** The Chrome Platform Status entry
  "Keyboard-focusable scroll containers" says: "By making scrollers focusable by default,
  users who can't (or don't want to) use a mouse will be able to focus clipped content using
  a keyboard's tab and arrow keys. This behavior is enabled only if the scroller does not
  contain any keyboard focusable children."
  - Its ship stage lists desktop and Android 132. The rollouts that started in 127 and in
    130 were stopped, the second "due to an accessibility regression"
    ([chromestatus 5231964663578624](https://chromestatus.com/feature/5231964663578624),
    via `/api/v0/features/5231964663578624`).
  - The blog post says the feature "has been pushed back to Chrome 132" for performance
    reasons. It adds that a scroller with focusable children is skipped, and authors who
    want the scroller itself focusable should set `tabindex="0"`
    ([developer.chrome.com/blog/keyboard-focusable-scrollers](https://developer.chrome.com/blog/keyboard-focusable-scrollers)).
  - I could not find what the accessibility regression was.
- **Chromium, observed** (Chromium 161, same markup as CodeBlock: `<pre>` followed by a
  sibling button):
  - Tab from a preceding button lands on the `<pre>`, then the copy button.
  - `:focus-visible` matches, and five ArrowRight presses scroll it to `scrollLeft` 200.
  - The DOM `tabIndex` still reads `-1`.
  - The accessibility tree exposes the focused `<pre>` as role `generic`, with a name equal
    to its **entire text content**.
  - With `role="region" aria-label="Code: javascript"`, it is exposed as `region`
    "Code: javascript".
  - So in Chromium the current story comment ("takes no focus") is false, but the focus
    stop has no useful role or name.
- **Firefox: focuses scrollers, including those with focusable children.** Chromestatus
  records Firefox's view as "Shipped/Shipping", with the note "Chrome behavior is slightly
  different since we are checking if any scroller child is focusable". The WebKit PR below
  describes Firefox as "more permissive (all containers with overflow are
  keyboard-focusable whether or not they have focusable descendants)". I found no
  Mozilla-authored page that documents the behavior, and I did not run Firefox (not
  installed locally).
- **Safari: not shipped.**
  - [WebKit bug 190870](https://bugs.webkit.org/show_bug.cgi?id=190870) ("Make scrollable
    element focusable", 2018) is NEW. Ryosuke Niwa's comment there: "We're actively tying
    to avoid updating the style to decide focusability of an element."
  - [WebKit bug 277290](https://bugs.webkit.org/show_bug.cgi?id=277290) ("AX: Scrolling
    containers inoperable with keyboard", 2024, P2 Critical) is NEW.
  - [WebKit PR #66624](https://github.com/WebKit/WebKit/pull/66624) (opened 2026-06-06,
    open, "Reviewed by NOBODY (OOPS!)") adds a feature flag. It would focus overflow
    containers with no focusable descendants only when Safari's "Press Tab to highlight
    each item on a webpage" preference is on.
  - Chromestatus lists Safari as "No signal". The Interop 2025 proposal
    ([interop#762](https://github.com/web-platform-tests/interop/issues/762)) was not
    selected.
- **Spec.** HTML lists "The scrollable regions of elements that are being rendered and are
  not inert" among focusable areas. Whether an element without `tabindex` is focusable
  follows platform conventions
  ([HTML §6.6.2](https://html.spec.whatwg.org/multipage/interaction.html#focusable-area)).
  Both browser behaviors are therefore conforming.
- **axe does not account for it** (finding 2). It flags the `<pre>` in Chromium even though
  Chromium focuses it. That is deliberate: Deque keeps the rule for Safari.

### 4. ARIA for a focusable scroll container

- **The `pre` element allows any role, and its implicit role prohibits naming.** ARIA in
  HTML gives `pre` the implicit role `generic`, with "Any role, though generic SHOULD NOT be
  used" and "Naming Prohibited"
  ([html-aria `pre`](https://www.w3.org/TR/html-aria/#el-pre)). ARIA 1.2 `generic`
  prohibits `aria-label` and `aria-labelledby`, and authors "MUST NOT specify a prohibited
  state or property"
  ([ARIA 1.2 generic](https://www.w3.org/TR/wai-aria-1.2/#generic),
  [§5.2.5](https://www.w3.org/TR/wai-aria-1.2/#prohibitedattributes)). An `aria-label`
  therefore needs a role that allows one.
- **`code` role.** It describes the content, but it also prohibits `aria-label` and
  `aria-labelledby` ([ARIA 1.2 code](https://www.w3.org/TR/wai-aria-1.2/#code); axe
  [aria-roles.js:116-120](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/standards/aria-roles.js#L116-L120)).
  It cannot carry the name.
- **`region` role.**
  - It is a landmark for content "relevant to a specific, author-specified purpose". "Authors
    MUST give each element with role region a brief label", and authors "SHOULD limit use of
    the region role" to content no other landmark describes
    ([ARIA 1.2 region](https://www.w3.org/TR/wai-aria-1.2/#region)).
  - The APG says "A `region` landmark must have a label", and multiple regions "should have
    a unique label"
    ([APG Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)).
  - The APG has no pattern specifically for scrollable regions. I found no WAI document that
    prescribes `role="region"` for them.
  - The precedent is the ACT passed example, which uses `<section>`, the HTML counterpart of
    `region`, plus Atlassian and Expressive Code below.
- **No axe rule requires a role on a focusable scroller.** The only related rule,
  `focus-order-semantics`, is tagged `experimental`, so it does not run by default. Its
  selector is `div, h1-h6, [role=heading], p, span`, which does not include `pre`
  ([focus-order-semantics.json:4-11](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/rules/focus-order-semantics.json#L4-L11)).
  Its role allow-list includes `region`
  ([valid-scrollable-semantics-evaluate.js:18-35](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/checks/aria/valid-scrollable-semantics-evaluate.js#L18-L35)).
- **Rules that apply once `role="region"` is added.**
  - `aria-prohibited-attr` passes, since `region` allows `aria-label`.
  - `landmark-unique` (best-practice,
    [landmark-unique.json:4](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/rules/landmark-unique.json#L4))
    fails on duplicate labels.
  - In axe, an unnamed `region` is not reported. axe sets `accessibleNameRequired: false`
    for `region` as a noted spec difference
    ([aria-roles.js:550-557](https://github.com/dequelabs/axe-core/blob/v4.13.0/lib/standards/aria-roles.js#L550-L557)).
    ARIA still requires the name.
- **The role adds a landmark per overflowing block.** That is the main cost, and it is one
  reason to add the role only while the block overflows.

### 5. Library comparison

| Library (version read)                                                  | Scroll container                                                                                                                                                                                                      | `tabindex="0"`                                                                                                                                                                                                                                                                                                                                                                                                            | Role / name                                                                                                                                                                     | Focus style                                                                                                                                                                                                                                                                  | Rationale / discussion                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Atlassian `@atlaskit/code` CodeBlock** (20.1.0, npm tarball)          | highlighter root                                                                                                                                                                                                      | **only when `scrollWidth > clientWidth`**, re-measured on window resize (`dist/es2019/code-block.js:47,63-74,110`)                                                                                                                                                                                                                                                                                                        | `role="region"`, `aria-label={label}`, default `'Scrollable content'` (`:111-112`; prop doc "Set only if the code block is scrollable", `dist/types/internal/types.d.ts:93-97`) | none in package CSS (`code-block.compiled.css` has no outline or focus rule)                                                                                                                                                                                                 | CHANGELOG 17.2.0: "Adds a label prop for when code block is scrollable. Fixes the code block scrollablity bug."                                                                                                                                                                                                                                                                                                               |
| **Expressive Code** (`remark-expressive-code@0.44.4`)                   | `<pre>`                                                                                                                                                                                                               | **only when scrollable**, via a client `ResizeObserver` script ([tabindex-js-module.ts:5-16](https://github.com/expressive-code/expressive-code/blob/remark-expressive-code%400.44.4/packages/%40expressive-code/core/src/internal/tabindex-js-module.ts#L5-L16))                                                                                                                                                         | `role="region"`, **no name**                                                                                                                                                    | `pre:focus-visible { outline: 3px solid focusBorder; outline-offset: -3px }` ([core-styles.ts:260-263](https://github.com/expressive-code/expressive-code/blob/remark-expressive-code%400.44.4/packages/%40expressive-code/core/src/internal/core-styles.ts#L260-L263))      | [#138](https://github.com/expressive-code/expressive-code/issues/138) moved from static to conditional (0.34.1: avoid "audit warnings about `tabindex` being used on non-scrollable elements"). [#123](https://github.com/expressive-code/expressive-code/issues/123): maintainer says the attribute is intentional. [#476](https://github.com/expressive-code/expressive-code/issues/476) (open) reports the unnamed region. |
| **Shiki** (v4.7.0)                                                      | `<pre class="shiki">`                                                                                                                                                                                                 | **always**, option `tabindex` default `'0'`, `false` disables ([code-to-hast.ts:134-151](https://github.com/shikijs/shiki/blob/v4.7.0/packages/core/src/highlight/code-to-hast.ts#L134-L151), [options.ts:193-200](https://github.com/shikijs/shiki/blob/v4.7.0/packages/types/src/options.ts#L193-L200))                                                                                                                 | none                                                                                                                                                                            | none (ships no CSS)                                                                                                                                                                                                                                                          | [#428](https://github.com/shikijs/shiki/issues/428): "Scrollable `<pre>` elements should be focusable for WCAG 2.1 compliance" (cites ACT 0ssw9k). Fixed by [PR #429](https://github.com/shikijs/shiki/pull/429). [#778](https://github.com/shikijs/shiki/issues/778) added the opt-out.                                                                                                                                      |
| **Docusaurus** theme-classic (v3.10.2)                                  | `<pre>`                                                                                                                                                                                                               | **always**, with `eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex` ([Content/index.tsx:19-31](https://github.com/facebook/docusaurus/blob/v3.10.2/packages/docusaurus-theme-classic/src/theme/CodeBlock/Content/index.tsx#L19-L31); also [Content/Element.tsx:22-24](https://github.com/facebook/docusaurus/blob/v3.10.2/packages/docusaurus-theme-classic/src/theme/CodeBlock/Content/Element.tsx#L22-L24)) | none                                                                                                                                                                            | none in CodeBlock CSS; I did not verify Infima's global focus style                                                                                                                                                                                                          | [PR #3649](https://github.com/facebook/docusaurus/pull/3649) "make code blocks scrollable from keyboard", fixing the axe message "Ensure that scrollable region has keyboard access". It also moved the copy button after the scroller.                                                                                                                                                                                       |
| **Chakra UI** CodeBlock (monorepo tag `@chakra-ui/panda-preset@3.38.0`) | `CodeBlock.Code` `<pre>` (`overflowX: auto`)                                                                                                                                                                          | **always**, `defaultProps: { tabIndex: 0 }` ([code-block.tsx:219-229](https://github.com/chakra-ui/chakra-ui/blob/%40chakra-ui/panda-preset%403.38.0/packages/react/src/components/code-block/code-block.tsx#L219-L229))                                                                                                                                                                                                  | none                                                                                                                                                                            | none in the recipe; preflight does not remove outlines, so the UA ring shows                                                                                                                                                                                                 | none found                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **IBM Carbon** CodeSnippet (v11.123.0)                                  | single: container `div`; multi: `<pre>`                                                                                                                                                                               | **always** (unless `disabled`) ([CodeSnippet.tsx:306-323](https://github.com/carbon-design-system/carbon/blob/v11.123.0/packages/react/src/components/CodeSnippet/CodeSnippet.tsx#L306-L323))                                                                                                                                                                                                                             | `role="textbox"`, `aria-readonly`, multi adds `aria-multiline`. `aria-label` falls back to the copy button's label, default `'Copy to clipboard'` (`:166,306`)                  | `focus-outline('outline')` on `:focus` / `:focus-within` ([_code-snippet.scss:194-196, 228-232](https://github.com/carbon-design-system/carbon/blob/v11.123.0/packages/styles/scss/components/code-snippet/_code-snippet.scss#L194-L232))                                    | [#10527](https://github.com/carbon-design-system/carbon/issues/10527) "add required tab stop to multiline Codesnippet textbox". Fixed by [PR #13310](https://github.com/carbon-design-system/carbon/pull/13310).                                                                                                                                                                                                              |
| **MUI** docs `HighlightedCode` (v9.6.0)                                 | `<pre>` (`overflow: auto`, `maxHeight: 400px`)                                                                                                                                                                        | **no** ([HighlightedCode.tsx:54-69](https://github.com/mui/material-ui/blob/v9.6.0/packages-internal/core-docs/src/HighlightedCode/HighlightedCode.tsx#L54-L69); markdown output `<pre><code>` in `packages-internal/markdown/parseMarkdown.mjs:424-427`)                                                                                                                                                                 | none                                                                                                                                                                            | `& :focus-visible { outline: 3px solid … }` inside `MarkdownElement` ([MarkdownElement.tsx:12-15, 20-36](https://github.com/mui/material-ui/blob/v9.6.0/packages-internal/core-docs/src/MarkdownDocs/MarkdownElement.tsx#L12-L36)), so a browser-focused `<pre>` gets a ring | none for code blocks. The related [PR #49311](https://github.com/mui/material-ui/pull/49311) styles `DialogContent`'s `:focus-visible` because "Chromium and Firefox make such a region keyboard-focusable", without adding `tabindex`.                                                                                                                                                                                       |
| **Mantine** `@mantine/code-highlight` (9.9.1)                           | `ScrollArea` viewport `div` wrapping `<pre>` ([CodeHighlight.tsx:299-327](https://github.com/mantinedev/mantine/blob/9.9.1/packages/%40mantine/code-highlight/src/CodeHighlight/CodeHighlight.tsx#L299-L327))         | **no** (none in `ScrollArea*`, [ScrollAreaViewport.tsx](https://github.com/mantinedev/mantine/blob/9.9.1/packages/%40mantine/core/src/components/ScrollArea/ScrollAreaViewport/ScrollAreaViewport.tsx)). `Code block` renders `<pre>` with `overflow: auto`, also without tabindex                                                                                                                                        | none                                                                                                                                                                            | none                                                                                                                                                                                                                                                                         | none found                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **GitHub Primer** (primer/css v22.3.0) and github.com markdown          | `.markdown-body pre { overflow: auto }` ([code.scss:54-66](https://github.com/primer/css/blob/v22.3.0/src/markdown/code.scss#L54-L66)). Served github.com README HTML: `<div class="highlight … overflow-auto"><pre>` | **no**, in CSS or in served markup (observed on github.com/expressjs/express, 2026-12-22)                                                                                                                                                                                                                                                                                                                                 | none                                                                                                                                                                            | none specific                                                                                                                                                                                                                                                                | Primer React has no code block component (no match under `packages/react/src`). No discussion found.                                                                                                                                                                                                                                                                                                                          |
| **Radix Themes** Code (3.3.0)                                           | none: renders inline `<code>` only ([code.tsx](https://github.com/radix-ui/themes/blob/3.3.0/packages/radix-ui-themes/src/components/code.tsx))                                                                       | n/a                                                                                                                                                                                                                                                                                                                                                                                                                       | n/a                                                                                                                                                                             | n/a                                                                                                                                                                                                                                                                          | not a block component                                                                                                                                                                                                                                                                                                                                                                                                         |

Patterns:

- **Explicit tab stop.** Six of ten add one: Atlassian, Expressive Code, Shiki, Docusaurus,
  Chakra and Carbon.
- **Conditional tab stop.** The two that make it conditional on overflow, Atlassian and
  Expressive Code, are also the two that add `role="region"`. Only Atlassian adds the name
  that ARIA requires.
- **Static tab stop.** Shiki, Docusaurus and Chakra add a bare `tabindex="0"` with no role.
  In Chromium that is exposed as a `generic` focus stop named by its full text (finding 3).
- **Carbon's textbox.** `role="textbox"` + `aria-readonly` is a different model. It also
  shows the risk of a label default borrowed from another control.
- **Relying on the browser.** MUI, Mantine and GitHub add nothing, so Safari users get no
  keyboard access to the clipped text.

## Sources

- W3C: [Understanding 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html),
  [Understanding 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html),
  [Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html),
  [WCAG 2.2](https://www.w3.org/TR/WCAG22/),
  [ACT rule 0ssw9k](https://act-rules.github.io/rules/0ssw9k)
  ([source](https://github.com/act-rules/act-rules.github.io/blob/develop/_rules/scrollable-element-keyboard-accessible-0ssw9k.md)),
  [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) (region, generic, code, §5.2.5),
  [ARIA in HTML](https://www.w3.org/TR/html-aria/#el-pre),
  [APG Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/).
- WHATWG: [HTML §6.6 Focus](https://html.spec.whatwg.org/multipage/interaction.html#focusable-area).
- axe-core v4.13.0: `lib/rules/scrollable-region-focusable.json`,
  `lib/rules/scrollable-region-focusable-matches.js`,
  `lib/checks/keyboard/focusable-content-evaluate.js`,
  `lib/checks/keyboard/focusable-element-evaluate.js`, `lib/commons/dom/is-in-tab-order.js`,
  `is-focusable.js`, `is-natively-focusable.js`, `get-tabbable-elements.js`,
  `lib/checks/aria/aria-prohibited-attr-evaluate.js`,
  `lib/checks/aria/valid-scrollable-semantics-evaluate.js`,
  `lib/rules/focus-order-semantics.json`, `lib/rules/landmark-unique.json`,
  `lib/standards/html-elms.js`, `lib/standards/aria-roles.js`, `CHANGELOG.md`;
  [PR #4995](https://github.com/dequelabs/axe-core/pull/4995),
  [issue #4830](https://github.com/dequelabs/axe-core/issues/4830),
  [v4.13.0 release](https://github.com/dequelabs/axe-core/releases/tag/v4.13.0).
- Browsers: [chromestatus 5231964663578624](https://chromestatus.com/feature/5231964663578624),
  [Chrome blog: Keyboard focusable scrollers](https://developer.chrome.com/blog/keyboard-focusable-scrollers),
  [blink-dev intent to extend experiment](https://groups.google.com/a/chromium.org/g/blink-dev/c/4VV_74HxP3k),
  [WebKit 190870](https://bugs.webkit.org/show_bug.cgi?id=190870),
  [WebKit 277290](https://bugs.webkit.org/show_bug.cgi?id=277290),
  [WebKit PR #66624](https://github.com/WebKit/WebKit/pull/66624),
  [interop#762](https://github.com/web-platform-tests/interop/issues/762).
- Libraries: links in the comparison table; `@atlaskit/code@20.1.0` read from the npm
  tarball (`npm pack @atlaskit/code`), since its source mirror is on Bitbucket.
- Local evidence:
  - Playwright 1.66.1 / Chromium 161 probes covered Tab order, arrow-key scroll, the CDP
    accessibility tree, and axe 4.13.0 on the markup variants above.
  - `eslint-plugin-jsx-a11y@6.10.2` `lib/rules/no-noninteractive-tabindex.js:83-103`.
  - `eslint-config-airbnb-extended@3.2.0` `dist/rules/react/reactJsxA11y.mjs:128-132`.
  - `vitest.config.ts:35-43` (story tests run in Chromium, light and dark).
- Unverified:
  - Firefox behavior first-hand: no Mozilla doc found, and the browser was not run.
  - What Chrome's 130 "accessibility regression" was.
  - Docusaurus/Infima global focus styling.
  - Whether `@storybook/addon-a11y` runs best-practice rules by default.
  - Screen reader output: only the Chromium accessibility tree was inspected.
