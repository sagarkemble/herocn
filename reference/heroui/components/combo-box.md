# combo-box

**Audit status:** Renamed counterpart. **Sagar implementation:** combobox.

## Sources

- Sagar source: [combobox.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/combobox.tsx)
- Maqed source: [combobox.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/combobox.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/combobox) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/combo-box) (live page returned HTTP 200)
- Official implementation: [combo-box.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/combo-box/combo-box.stories.tsx), [combo-box.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/combo-box/combo-box.tsx)
- Official CSS: [combo-box.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/combo-box.css)
- Maqed docs source: [combobox.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/combobox.mdx)
- Official docs source: [combo-box.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(pickers)/combo-box.mdx)

## Appearance and states

Sagar slot flags: `data-chips`, `data-closed`, `data-disabled`, `data-empty`, `data-highlighted`, `data-open`, `data-pressed`, `data-slot`, `data-variant`. CSS signals: `bg-accent`, `bg-border/50`, `bg-default`, `bg-input`, `bg-input/30`, `bg-popover`, `bg-transparent`, `duration-100`, `duration-150`, `md:px-3`, `md:py-2`, `rounded-2xl`, `rounded-4xl`, `rounded-xl`, `shadow-2xl`, `shadow-none`, `shadow-xs`.

Official CSS signals (see linked declarations for values and selectors): `--ease-smooth`, `--field-foreground`, `--input-autofill-shadow`, `--overlay-shadow`, `--radius-2xl`, `100ms`, `150ms`, `bg-overlay`, `bg-transparent`, `duration-150`, `transition-none`, `transition-transform`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`; HeroUI `--ease-smooth`, `100ms`, `150ms`, `duration-150`, `transition-none`, `transition-transform`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
