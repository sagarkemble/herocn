# input-group

**Audit status:** Existing counterpart. **Sagar implementation:** input-group.

## Sources

- Sagar source: [input-group.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/input-group.tsx)
- Maqed source: [input-group.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/input-group.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/input-group) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/input-group) (live page returned HTTP 200)
- Official implementation: [input-group.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/input-group/input-group.stories.tsx), [input-group.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/input-group/input-group.tsx)
- Official CSS: [input-group.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/input-group.css)
- Maqed docs source: [input-group.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/input-group.mdx)
- Official docs source: [input-group.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/input-group.mdx)

## Appearance and states

Sagar slot flags: `data-align`, `data-size`, `data-slot`, `data-variant`. CSS signals: `bg-default`, `bg-input`, `bg-transparent`, `rounded-4xl`, `rounded-none`, `rounded-xl`, `shadow-none`.

Official CSS signals (see linked declarations for values and selectors): `--color-field-hover`, `--default-hover`, `--ease-out`, `--ease-smooth`, `--field-border-hover`, `--field-foreground`, `--input-group-bg-hover`, `--radius-field`, `150ms`, `bg-field`, `bg-transparent`, `rounded-field`, `shadow-field`, `shadow-none`, `sm:text-sm`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
