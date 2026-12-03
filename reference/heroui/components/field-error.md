# field-error

**Audit status:** Partial/related. **Sagar implementation:** field.

## Sources

- Sagar source: [field.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/field.tsx)
- Maqed source: [field.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/field.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/field) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/field-error) (live page returned HTTP 200)
- Official implementation: [field-error.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/field-error/field-error.tsx)
- Official CSS: [field-error.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/field-error.css)
- Maqed docs source: [field.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/field.mdx)
- Official docs source: [field-error.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/field-error.mdx)

## Appearance and states

Sagar slot flags: `data-checked`, `data-content`, `data-orientation`, `data-slot`, `data-variant`. CSS signals: `bg-background`, `bg-primary/10`, `bg-primary/15`, `bg-surface`, `duration-200`, `rounded-2xl`, `shadow-none`, `shadow-xs`, `transition-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `150ms`, `350ms`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `transition-none`; HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `350ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Existing FieldError is a starting point; compare native validation/results and live-region behavior.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
