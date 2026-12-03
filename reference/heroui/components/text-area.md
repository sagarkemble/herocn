# text-area

**Audit status:** Renamed counterpart. **Sagar implementation:** textarea.

## Sources

- Sagar source: [textarea.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/textarea.tsx)
- Maqed source: [textarea.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/textarea.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/textarea) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/text-area) (live page returned HTTP 200)
- Official implementation: [textarea.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/textarea/textarea.stories.tsx), [textarea.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/textarea/textarea.tsx)
- Official CSS: [textarea.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/textarea.css)
- Maqed docs source: [textarea.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/textarea.mdx)
- Official docs source: [text-area.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/text-area.mdx)

## Appearance and states

Sagar slot flags: `data-slot`, `data-variant`. CSS signals: `bg-default`, `bg-input`, `md:px-3`, `md:py-2`, `rounded-xl`, `shadow-none`, `shadow-xs`.

Official CSS signals (see linked declarations for values and selectors): `--color-field-hover`, `--default-hover`, `--ease-out`, `--ease-smooth`, `--field-border-hover`, `--field-foreground`, `--textarea-autofill-shadow`, `--textarea-bg-hover`, `--tw-inset-ring-shadow`, `--tw-inset-shadow`, `--tw-ring-offset-shadow`, `--tw-ring-shadow`, `--tw-shadow`, `150ms`, `bg-field`, `rounded-field`, `shadow-field`, `shadow-none`, `sm:text-sm`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
