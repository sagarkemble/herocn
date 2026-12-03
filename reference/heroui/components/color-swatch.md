# color-swatch

**Audit status:** No counterpart. **Sagar implementation:** none identified.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/color-swatch) (live page returned HTTP 200)
- Official implementation: [color-swatch.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/color-swatch/color-swatch.stories.tsx), [color-swatch.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/color-swatch/color-swatch.tsx)
- Official CSS: [color-swatch.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/color-swatch.css)
- Official docs source: [color-swatch.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(colors)/color-swatch.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `rounded-2xl`, `rounded-3xl`, `rounded-lg`, `rounded-md`, `rounded-xl`.



## Motion

Official and local CSS hints only: HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Build a dedicated counterpart with official behavior and styling; add examples and registry entry.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
