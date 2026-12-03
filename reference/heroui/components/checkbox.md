# checkbox

**Audit status:** Existing counterpart. **Sagar implementation:** checkbox.

## Sources

- Sagar source: [checkbox.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/checkbox.tsx)
- Maqed source: [checkbox.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/checkbox.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/checkbox) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/checkbox) (live page returned HTTP 200)
- Official implementation: [checkbox.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/checkbox/checkbox.stories.tsx), [checkbox.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/checkbox/checkbox.tsx)
- Official CSS: [checkbox.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/checkbox.css)
- Maqed docs source: [checkbox.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/checkbox.mdx)
- Official docs source: [checkbox.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/checkbox.mdx)

## Appearance and states

Sagar slot flags: `data-checked`, `data-slot`. CSS signals: `150ms`, `15ms`, `bg-default`, `bg-destructive`, `bg-input`, `bg-primary`, `duration-200`, `rounded-md`, `shadow-none`, `shadow-xs`.

Official CSS signals (see linked declarations for values and selectors): `--accent-foreground`, `--ease-linear`, `--ease-out`, `100ms`, `150ms`, `15ms`, `200ms`, `bg-accent`, `bg-danger`, `bg-field`, `duration-200`, `rounded-md`, `scale-100`, `scale-70`, `shadow-field`, `shadow-none`, `transition-all`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `150ms`, `15ms`, `duration-200`; HeroUI `--ease-linear`, `--ease-out`, `100ms`, `150ms`, `15ms`, `200ms`, `duration-200`, `scale-100`, `scale-70`, `transition-all`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Local uses a centered SVG indicator and shadow-xs; official has separate check and minus marks, track border/elevation and animated stroke/scale, with reduced-motion rules.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
