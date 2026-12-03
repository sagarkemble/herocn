# date-picker

**Audit status:** Partial/related. **Sagar implementation:** calendar + popover + input.

## Sources

- Maqed docs: [Date Picker recipe](https://herocn.dev/docs/components/date-picker), backed by examples rather than a UI primitive.
- Official docs: [component page](https://heroui.com/en/docs/react/components/date-picker) (live page returned HTTP 200)
- Official implementation: [date-picker.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/date-picker/date-picker.stories.tsx), [date-picker.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/date-picker/date-picker.tsx)
- Official CSS: [date-picker.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/date-picker.css)
- Maqed docs source: [date-picker.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/date-picker.mdx)
- Official docs source: [date-picker.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(date-and-time)/date-picker.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `--overlay-shadow`, `--radius`, `100ms`, `150ms`, `bg-overlay`, `rounded-field`, `transition-none`.



## Motion

Official and local CSS hints only: HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Existing primitives and Maqed recipes are not an installable HeroUI-style segmented DatePicker.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
