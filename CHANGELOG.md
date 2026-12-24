# Changelog

## [0.12.0](https://github.com/mrwskx/papyrus-ui/compare/v0.11.0...v0.12.0) (2026-12-21)


### ⚠ BREAKING CHANGES

* Popover.Content takes one ref-forwarding element child instead of div attributes, and Listbox is removed
* the primary, neutral, info, success, warning and danger scale utilities are removed, along with Tailwind's own neutral scale. Move to the shared tokens:
* bg-surface is removed; use bg-overlay for floating layers or bg-raised for in-flow cards
* shadow-control, shadow-hover, bg-secondary-hover, bg-secondary-press, bg-on-emphasis-hover and bg-on-emphasis-press are renamed to shadow-raised, shadow-raised-hover, bg-outline-hover, bg-outline-press, bg-layer-on-emphasis-hover and bg-layer-on-emphasis-press; update any override of the old --pp- variables or utility classes
* removed the rounded-alert, rounded-codeblock, rounded-dialog, rounded-listbox and rounded-checkbox utilities; use rounded-block, rounded-floating and rounded-mark instead. The tooltip's per-instance max-width override is now
* --pp-bg-scrollbar-thumb is renamed to --pp-scrollbar-thumb-bg and --pp-bg-skeleton is renamed to --pp-skeleton-bg; update any direct override of these variables
* shadow and inset-shadow role utilities ignore opacity and color modifiers such as shadow-hover/50 and shadow-black; restyle a role by overriding its --pp- token
* bg-{info,success,warning,danger,neutral}-hover and -press, --opacity-hover and inset-shadow-slider-track are removed; bg-primary-hover and -press are now 30% mixes; DialogClose, Snackbar and Autocomplete tag controls are no longer pills
* Divider ignores text and background colors; recolor it with a border class.
* md and sm tables have tighter cell padding; pass size="lg" for the old md spacing
* Tooltip trigger accepts only hover and focus; use a Popover for content opened on click
* split shared radius/shadow roles into per-component tokens
* name shared radius/shadow roles by purpose, not by one owner
* rename shadow/radius roles after the components that use them
* the papyrus-ui/plugin entry is gone.
* Papyrus UI requires Tailwind 4. The peer range is now tailwindcss ^4; apps on Tailwind 3 must upgrade to Tailwind 4 or stay on the last release that supports Tailwind 3.
* drops the CommonJS build; consumers must use import, or require() on Node 20.19+/22.12+ which load a synchronous ESM graph unflagged

### Features

* add lg table size and tighten md and sm ([026185c](https://github.com/mrwskx/papyrus-ui/commit/026185cfba4c8c5eaa499c669ba0edecd26f0f1c)), refs [#230](https://github.com/mrwskx/papyrus-ui/issues/230)
* add radius and shadow tokens ([692ee35](https://github.com/mrwskx/papyrus-ui/commit/692ee358ffda51e71d02ec9b1bc743bf7225077b))
* add radius and shadow tokens ([09f7201](https://github.com/mrwskx/papyrus-ui/commit/09f720119e19bfedb319498815af59bdca703ecf))
* add Surface and make Popover.Content clone its child ([c526a5e](https://github.com/mrwskx/papyrus-ui/commit/c526a5e9f06820537e2e9bed2cd3b2da3de19548)), refs [#283](https://github.com/mrwskx/papyrus-ui/issues/283)
* add the color token layer with the muted cobalt palette ([2dba934](https://github.com/mrwskx/papyrus-ui/commit/2dba93468fd2e55c9af52f46c0b132eab372aab3))
* add the color token layer with the muted cobalt palette ([b451df5](https://github.com/mrwskx/papyrus-ui/commit/b451df5d184bd2c61f58feb48158d4141084d2aa))
* apply lift-and-sink states across the library ([130f409](https://github.com/mrwskx/papyrus-ui/commit/130f409e2368dfb05b058020459333935f8f35c2))
* drop Tailwind 3 support and its workarounds ([17c830d](https://github.com/mrwskx/papyrus-ui/commit/17c830d325717d4ceff89652ec23d204ed0a9854))
* make the focus ring opaque and distinct from borders ([0676689](https://github.com/mrwskx/papyrus-ui/commit/0676689dddc115af6298b0694aff5769fc59c6e0))
* match Tailwind 3 rendering on Tailwind 4 ([bb751b4](https://github.com/mrwskx/papyrus-ui/commit/bb751b4d5d4217168821282d502a8c318db08371)), refs [#221](https://github.com/mrwskx/papyrus-ui/issues/221)
* portaled overlays take the opener's theme scope ([428e624](https://github.com/mrwskx/papyrus-ui/commit/428e6241c2e2ce3a8e8a669e7a358dbdfd676596)), refs [#223](https://github.com/mrwskx/papyrus-ui/issues/223)
* portaled overlays take the theme scope of the element that opens them ([580ee9b](https://github.com/mrwskx/papyrus-ui/commit/580ee9bb9144b948ca32785d243ed200251ad833))
* refine the logo with a tracking-error bar ([8e190d6](https://github.com/mrwskx/papyrus-ui/commit/8e190d6eb8d626fe360a9c6b1761739dc7cd67da))
* refine the logo with a tracking-error bar ([e57c3d6](https://github.com/mrwskx/papyrus-ui/commit/e57c3d607efbb0348fc7da097ef3348aa5259306)), refs [#225](https://github.com/mrwskx/papyrus-ui/issues/225)
* remove palette scale utilities and enforce tokens ([efd7e46](https://github.com/mrwskx/papyrus-ui/commit/efd7e4670c1f7b00b77c12f4d6cc4c1bda7546b8)), refs [#232](https://github.com/mrwskx/papyrus-ui/issues/232)
* rename shared shadow, outline and layer tokens to fit ADR-0002 ([c844128](https://github.com/mrwskx/papyrus-ui/commit/c84412850786ae5b522bcab1af54837da6938056)), refs [#271](https://github.com/mrwskx/papyrus-ui/issues/271)
* ship papyrus-ui as esm only ([3a8c19e](https://github.com/mrwskx/papyrus-ui/commit/3a8c19e3654facb1fdfc9671777be9bf74e8d65b))
* ship papyrus-ui as ESM only ([e18faaf](https://github.com/mrwskx/papyrus-ui/commit/e18faaf29b62fed82d9d85a6ee142074be2d9ab1))
* ship the theme as Tailwind 4 CSS instead of a JavaScript plugin ([debdbcf](https://github.com/mrwskx/papyrus-ui/commit/debdbcf3652c994c595551eb581e4b5711de3a7e))
* size icons and avatars with size-* and add caption bold ([538fcc1](https://github.com/mrwskx/papyrus-ui/commit/538fcc1f3eeea211aec9b21b029ef0b0ac5e69d3))
* size icons and avatars with size-* and add caption bold ([895a316](https://github.com/mrwskx/papyrus-ui/commit/895a316fb10895120e24bfd5ad9e9f317c1e34b8)), refs [#274](https://github.com/mrwskx/papyrus-ui/issues/274)
* **storybook:** add Installation and Theming get-started pages ([2d4de81](https://github.com/mrwskx/papyrus-ui/commit/2d4de81f1975447e34df60c8c59b255fd3837fd4))
* theme-aware table stripes and docs tables ([0c60bc0](https://github.com/mrwskx/papyrus-ui/commit/0c60bc0b0d93edc7d1a9f897e5b1f37891e16da6)), refs [#235](https://github.com/mrwskx/papyrus-ui/issues/235)
* vendor the impeccable design skill ([9f04744](https://github.com/mrwskx/papyrus-ui/commit/9f04744732719b983aad9c547332d50a168ef4ee))


### Bug Fixes

* anchor Snackbar start placements to the start edge ([edc1370](https://github.com/mrwskx/papyrus-ui/commit/edc1370b4968813d34e702bbfc7e497381f09cb4))
* Autocomplete refocuses the input after an outside click ([1c22da1](https://github.com/mrwskx/papyrus-ui/commit/1c22da157cd09aa43960a0ec02c9f12cdb7771dd))
* **autocomplete:** keep input focused while listbox is pressed ([d915c89](https://github.com/mrwskx/papyrus-ui/commit/d915c89a8dfc63c5812f76a4dab2d401d7026ca0))
* **autocomplete:** leave focus alone on outside press ([0a4bfab](https://github.com/mrwskx/papyrus-ui/commit/0a4bfab3616fe224f9db7ab59ab8b2f9274af823)), refs [#263](https://github.com/mrwskx/papyrus-ui/issues/263)
* CheckboxGroup doesn't expose its label as the group's name ([536f941](https://github.com/mrwskx/papyrus-ui/commit/536f941823dd67c7435f0cedbe865a370eeee265))
* correct README Tailwind setup to use plugins/[@plugin](https://github.com/plugin), not presets ([2f93cc7](https://github.com/mrwskx/papyrus-ui/commit/2f93cc7f8e5abecf5dc2cdb6a23b4600a90ac4e0))
* expose CheckboxGroup label as group name ([2783272](https://github.com/mrwskx/papyrus-ui/commit/2783272ee11a04bc5557095925f9df0b3d7588ec)), refs [#286](https://github.com/mrwskx/papyrus-ui/issues/286)
* link Select and Range labels to their controls ([18a4448](https://github.com/mrwskx/papyrus-ui/commit/18a44482c6af92c0d5f1443692e3483c48c806e6)), refs [#285](https://github.com/mrwskx/papyrus-ui/issues/285)
* MenuButton sets aria-selected on a menuitem ([0b61975](https://github.com/mrwskx/papyrus-ui/commit/0b619754c1d29e0cddf9e526e810168d4949fb39))
* merge className and style on dropdown and menu-bar content ([cb5d2ee](https://github.com/mrwskx/papyrus-ui/commit/cb5d2eec5a4b201471a9ee35a875f4a49f2c55f3)), refs [#222](https://github.com/mrwskx/papyrus-ui/issues/222)
* resolve shadow roles per theme ([5913bca](https://github.com/mrwskx/papyrus-ui/commit/5913bca7b9085ba5b0a7a8aefdb65b74952c31d1)), refs [#258](https://github.com/mrwskx/papyrus-ui/issues/258)
* restore caller style/contentStyle merge on portaled content ([3d50a42](https://github.com/mrwskx/papyrus-ui/commit/3d50a42ac9b77699f3a3fc6e53d4b57c70602641))
* Select and Range labels don't name their controls ([4573fbd](https://github.com/mrwskx/papyrus-ui/commit/4573fbde9745177d4438cc4712cfb4ec2710232e))
* **skills:** point commit-changes at .commitlintrc.js ([6441f73](https://github.com/mrwskx/papyrus-ui/commit/6441f73257bb0d29b5821c7e747f1b3fb4199d46))
* stop TextInput, Textarea, NumericInput, TimeInput and Autocomplete from dropping className ([5f5af10](https://github.com/mrwskx/papyrus-ui/commit/5f5af10bced3fc4a5f5a17f2db9232243838f3bb))
* **tag:** balance remove button inset ([7470fd1](https://github.com/mrwskx/papyrus-ui/commit/7470fd1984303edcc30141afcfab0cd80b80e459))
* TextInput, Textarea, NumericInput, TimeInput and Autocomplete drop className ([02fa2eb](https://github.com/mrwskx/papyrus-ui/commit/02fa2ebd82f280599e6aeeffbb32a103e5f0cbd7))
* use aria-current for selected menu rows ([73609ff](https://github.com/mrwskx/papyrus-ui/commit/73609ffad14abe53f747861e91d64ddae1591e2e)), refs [#287](https://github.com/mrwskx/papyrus-ui/issues/287)


### Code Refactoring

* bring radius and tooltip-width tokens into the ADR-0002 tiers ([7ef541c](https://github.com/mrwskx/papyrus-ui/commit/7ef541c85fd228a83fee2ebe2cce1b4b20b2b3fc)), refs [#272](https://github.com/mrwskx/papyrus-ui/issues/272)
* give scrollbar thumb and skeleton fill component tokens ([209ec00](https://github.com/mrwskx/papyrus-ui/commit/209ec00d4e19e2f250649a31bf799d902d7b29b4)), refs [#270](https://github.com/mrwskx/papyrus-ui/issues/270)
* move Feedback components to tokens ([dde9346](https://github.com/mrwskx/papyrus-ui/commit/dde93460c8e07e82ce3287986d4453b0d5d9c970))
* move menus and Divider to lift-and-sink tokens ([98f0907](https://github.com/mrwskx/papyrus-ui/commit/98f090765c58b6e0dc005a6fa66d858b28109a15))
* name shared radius/shadow roles by purpose, not by one owner ([20537dc](https://github.com/mrwskx/papyrus-ui/commit/20537dcc33f96974e7e124eb56026c5bac2d170e))
* rename shadow/radius roles after the components that use them ([817ec2b](https://github.com/mrwskx/papyrus-ui/commit/817ec2bdd492ff79ebc39f2308062c23ee88aa7b)), refs [#227](https://github.com/mrwskx/papyrus-ui/issues/227)
* replace surface with surface roles and emphasis ([99df01a](https://github.com/mrwskx/papyrus-ui/commit/99df01a2360acb58a723f2d65013b3714770a1ce))
* split shared radius/shadow roles into per-component tokens ([fa88a21](https://github.com/mrwskx/papyrus-ui/commit/fa88a214f34ca47d68d60cba87d47cd1c8d81332))

## [0.11.0](https://github.com/mrwskx/papyrus-ui/compare/v0.10.0...v0.11.0) (2026-09-29)

### Features

- add Refs footnote to generated PR overviews ([e48da7f](https://github.com/mrwskx/papyrus-ui/commit/e48da7f3b670612f01e1aea93174aadcc698b56e)), closes [#163](https://github.com/mrwskx/papyrus-ui/issues/163)
- collapse the claude workflows into one tiered claude.yml ([5ef331a](https://github.com/mrwskx/papyrus-ui/commit/5ef331a0a39d2f645528c86c41d0423d84db0935)), closes [#161](https://github.com/mrwskx/papyrus-ui/issues/161)
- enforce issue dependencies in the implement gate ([84b68c0](https://github.com/mrwskx/papyrus-ui/commit/84b68c0840fd8ec49ad278fc18b78e23b506ac7c))
- **implement:** record run outcomes back on the issue ([f07b922](https://github.com/mrwskx/papyrus-ui/commit/f07b92250e23ac2d9caf71325bcc950f26e2710f)), closes [#162](https://github.com/mrwskx/papyrus-ui/issues/162)
- **release:** bump minor for pre-1.0 breaking changes ([56c6d31](https://github.com/mrwskx/papyrus-ui/commit/56c6d31afe933229aad3ac6caba72d2d4d1968e2)), closes [#156](https://github.com/mrwskx/papyrus-ui/issues/156)
- **scripts:** add agent run reporter ([f52cd73](https://github.com/mrwskx/papyrus-ui/commit/f52cd733174dfb8ec2a5376c5cb0eea282ade0a8)), closes [#160](https://github.com/mrwskx/papyrus-ui/issues/160)
- **scripts:** add implement authorization gate ([9d6437b](https://github.com/mrwskx/papyrus-ui/commit/9d6437b5418528ceecdd59d4525f5a92c5cc21f0)), closes [#159](https://github.com/mrwskx/papyrus-ui/issues/159)
- **validate-skills:** enforce skills-lock.json v2 ([8b7394c](https://github.com/mrwskx/papyrus-ui/commit/8b7394cde6badaec372291d1fc49209d47bfdf6f))

### Bug Fixes

- derive controlled state in render instead of syncing in effects ([f57b2dd](https://github.com/mrwskx/papyrus-ui/commit/f57b2dd260df8eb7ffd9f2211bde46a8ebf4f180))
- gate the pr tier on fork pull requests ([f6db433](https://github.com/mrwskx/papyrus-ui/commit/f6db4335d4ed4a280b184f1537a861b566921a99))
- keep the converse execution log after the job ends ([9f33126](https://github.com/mrwskx/papyrus-ui/commit/9f33126698e93d48130235bb8c148035638da137))
- pnpm banner leaks into generated PR overviews ([10f4702](https://github.com/mrwskx/papyrus-ui/commit/10f470250695188ecfa4f42ff72c99941c38bfe6))
- replace issue templates with yaml forms ([47be5f0](https://github.com/mrwskx/papyrus-ui/commit/47be5f0a9ac4399142cdfc7099ef390d79cfaf6a)), closes [#158](https://github.com/mrwskx/papyrus-ui/issues/158)
- report the pr tier without demanding it push ([d2a5345](https://github.com/mrwskx/papyrus-ui/commit/d2a534565771ee2ffa86c9974089e5dd4cdcb4c3))
- silence pnpm chatter in open-pr's generate-pr-description call ([8a602f1](https://github.com/mrwskx/papyrus-ui/commit/8a602f121dc69720dbacbf42795110075f6aa671))
- silence pnpm chatter in the remaining overview callers ([aa93414](https://github.com/mrwskx/papyrus-ui/commit/aa93414b74e480d2394412506c67e3cfcb9e5d3b))
- **skills:** resolve issue refs on agent branches ([71b605a](https://github.com/mrwskx/papyrus-ui/commit/71b605a47fd179f3598ed1c50bbf32085f59be22)), closes [#167](https://github.com/mrwskx/papyrus-ui/issues/167)

## [0.10.0](https://github.com/mrwskx/papyrus-ui/compare/v0.9.21...v0.10.0) (2026-08-21)

### Features

- **scripts:** add validate-skills and generate-pr-description ([b713178](https://github.com/mrwskx/papyrus-ui/commit/b71317876ff27863039da8abafe48091735f3dac))
- **skills:** run implement and open-pr unattended in CI ([b5b123e](https://github.com/mrwskx/papyrus-ui/commit/b5b123ef7c63602ae436cf4af082b98173f0b3aa))
- **skills:** vendor ponytail and ponytail-review ([69e15ab](https://github.com/mrwskx/papyrus-ui/commit/69e15abb0fa135f1f33bb6413d8760f5cddd8de8))

### Bug Fixes

- **release:** fetch enough depth to amend without orphaning commits ([3b7b70f](https://github.com/mrwskx/papyrus-ui/commit/3b7b70f777915ad6022fff42414ce8277b9b527e))
- **release:** grant id-token permission for npm trusted publishing ([99e1114](https://github.com/mrwskx/papyrus-ui/commit/99e1114ada422652c3c7326955a0a7f674c60326))
- **release:** repair the release PR path under pnpm ([c00b84f](https://github.com/mrwskx/papyrus-ui/commit/c00b84fd587b4b7c7b363d756ce90745522cc50d))
- **release:** stop forwarding --yes onto git commit ([9328af6](https://github.com/mrwskx/papyrus-ui/commit/9328af693f5373c4b5008a5d5d8ca831e97500d8))
- **release:** stop forwarding --yes onto git commit ([69c1115](https://github.com/mrwskx/papyrus-ui/commit/69c1115fa2682904d0b872e17f6e9fc272d6c1b1))

### Reverts

- undo the 0.10.0/0.10.1 release version bump ([0fc3e72](https://github.com/mrwskx/papyrus-ui/commit/0fc3e724f293debe7c9eb7b88fb5387aab578963))
