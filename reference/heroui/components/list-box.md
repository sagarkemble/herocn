# list-box

**Audit status:** Partial/related. **Sagar implementation:** select + dropdown-menu.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/list-box) (live page returned HTTP 200)
- Official implementation: [list-box.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/list-box/list-box.stories.tsx), [list-box.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/list-box/list-box.tsx)
- Official CSS: [list-box.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/list-box.css)
- Official docs source: [list-box.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(collections)/list-box.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): none detected.



## Motion

Official and local CSS hints only: HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

A standalone listbox needs its own focus, selection, groups and keyboard behavior; these controls are only related.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
