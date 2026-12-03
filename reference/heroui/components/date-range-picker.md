# date-range-picker

**Audit status:** No counterpart. **Sagar implementation:** none identified.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/date-range-picker) (live page returned HTTP 200)
- Official implementation: [date-range-picker.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/date-range-picker/date-range-picker.stories.tsx), [date-range-picker.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/date-range-picker/date-range-picker.tsx)
- Official CSS: [date-range-picker.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/date-range-picker.css)
- Official docs source: [date-range-picker.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(date-and-time)/date-range-picker.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `--overlay-shadow`, `--radius`, `100ms`, `150ms`, `bg-overlay`, `rounded-field`, `transition-none`.



## Motion

Official and local CSS hints only: HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Build a dedicated counterpart with official behavior and styling; add examples and registry entry.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
