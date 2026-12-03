# toolbar

**Audit status:** No counterpart. **Sagar implementation:** none identified.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/toolbar) (live page returned HTTP 200)
- Official implementation: [toolbar.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toolbar/toolbar.stories.tsx), [toolbar.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toolbar/toolbar.tsx)
- Official CSS: [toolbar.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/toolbar.css)
- Official docs source: [toolbar.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(layout)/toolbar.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `bg-surface`, `rounded-3xl`, `shadow-overlay`.



## Motion

Official and local CSS hints only: HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Build a dedicated counterpart with official behavior and styling; add examples and registry entry.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
