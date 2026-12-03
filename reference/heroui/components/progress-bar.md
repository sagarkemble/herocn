# progress-bar

**Audit status:** Renamed counterpart. **Sagar implementation:** progress.

## Sources

- Sagar source: [progress.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/progress.tsx)
- Maqed source: [progress.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/progress.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/progress) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/progress-bar) (live page returned HTTP 200)
- Official implementation: [progress-bar.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/progress-bar/progress-bar.stories.tsx), [progress-bar.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/progress-bar/progress-bar.tsx)
- Official CSS: [progress-bar.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/progress-bar.css)
- Maqed docs source: [progress.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/progress.mdx)
- Official docs source: [progress-bar.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(feedback)/progress-bar.mdx)

## Appearance and states

Sagar slot flags: `data-size`, `data-slot`, `data-variant`. CSS signals: `bg-default`, `bg-destructive`, `bg-primary`, `bg-success`, `bg-warning`, `duration-300`, `ease-out`, `rounded-md`, `rounded-sm`, `rounded-xs`, `transition-none`.

Official CSS signals (see linked declarations for values and selectors): `--default-foreground`, `--ease-out`, `300ms`, `bg-default`, `rounded-md`, `rounded-sm`, `rounded-xs`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-300`, `ease-out`, `transition-none`; HeroUI `--ease-out`, `300ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
