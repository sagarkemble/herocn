# input

**Audit status:** Existing counterpart. **Sagar implementation:** input.

## Sources

- Sagar source: [input.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/input.tsx)
- Maqed source: [input.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/input.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/input) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/input) (live page returned HTTP 200)
- Official implementation: [input.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/input/input.stories.tsx), [input.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/input/input.tsx)
- Official CSS: [input.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/input.css)
- Maqed docs source: [input.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/input.mdx)
- Official docs source: [input.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/input.mdx)

## Appearance and states

Sagar slot flags: `data-slot`, `data-variant`. CSS signals: `bg-default`, `bg-input`, `md:px-3`, `md:py-2`, `rounded-xl`, `shadow-none`, `shadow-xs`.

Official CSS signals (see linked declarations for values and selectors): `--color-field-hover`, `--default-hover`, `--ease-out`, `--ease-smooth`, `--field-border-hover`, `--field-foreground`, `--input-autofill-shadow`, `--input-bg-hover`, `--tw-inset-ring-shadow`, `--tw-inset-shadow`, `--tw-ring-offset-shadow`, `--tw-ring-shadow`, `--tw-shadow`, `150ms`, `bg-field`, `rounded-field`, `shadow-field`, `shadow-none`, `sm:text-sm`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Local uses smaller padding at narrow widths, fixed text-sm, brightness and shadow-xs. Official uses px-3/py-2, text-base below sm, field background/hover/border/shadow tokens and autofill rules.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
