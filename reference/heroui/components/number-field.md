# number-field

**Audit status:** No counterpart. **Sagar implementation:** none identified.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/number-field) (live page returned HTTP 200)
- Official implementation: [number-field.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/number-field/number-field.stories.tsx), [number-field.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/number-field/number-field.tsx)
- Official CSS: [number-field.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/number-field.css)
- Official docs source: [number-field.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/number-field.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `--color-field-hover`, `--default-hover`, `--ease-out`, `--ease-smooth`, `--field-border-hover`, `--field-foreground`, `--number-field-group-bg-hover`, `150ms`, `bg-field`, `bg-transparent`, `rounded-field`, `rounded-none`, `shadow-field`, `shadow-none`, `sm:text-sm`, `transition-none`.



## Motion

Official and local CSS hints only: HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Build a dedicated counterpart with official behavior and styling; add examples and registry entry.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
