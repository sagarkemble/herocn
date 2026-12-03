# autocomplete

**Audit status:** Partial/related. **Sagar implementation:** combobox + command.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/autocomplete) (live page returned HTTP 200)
- Official implementation: [autocomplete.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/autocomplete/autocomplete.stories.tsx), [autocomplete.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/autocomplete/autocomplete.tsx)
- Official CSS: [autocomplete.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/autocomplete.css)
- Official docs source: [autocomplete.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(pickers)/autocomplete.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `--autocomplete-trigger-bg-hover`, `--default-hover`, `--ease-out`, `--ease-out-fluid`, `--ease-out-quad`, `--ease-smooth`, `--field-border-hover`, `--overlay-shadow`, `--radius-2xl`, `100ms`, `150ms`, `250ms`, `bg-field`, `bg-overlay`, `bg-transparent`, `duration-150`, `rounded-field`, `rounded-xl`, `shadow-field`, `shadow-none`, `sm:text-sm`, `transition-none`.



## Motion

Official and local CSS hints only: HeroUI `--ease-out`, `--ease-out-fluid`, `--ease-out-quad`, `--ease-smooth`, `100ms`, `150ms`, `250ms`, `duration-150`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Do not alias to ComboBox; implement the distinct filtering, selection, clear and accessible naming behavior.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
