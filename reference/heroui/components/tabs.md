# tabs

**Audit status:** Existing counterpart. **Sagar implementation:** tabs.

## Sources

- Sagar source: [tabs.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/tabs.tsx)
- Maqed source: [tabs.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/tabs.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/tabs) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/tabs) (live page returned HTTP 200)
- Official implementation: [tabs.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/tabs/tabs.stories.tsx), [tabs.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/tabs/tabs.tsx)
- Official CSS: [tabs.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/tabs.css)
- Maqed docs source: [tabs.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/tabs.mdx)
- Official docs source: [tabs.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(navigation)/tabs.mdx)

## Appearance and states

Sagar slot flags: `data-active`, `data-orientation`, `data-slot`, `data-variant`. CSS signals: `--radius-2xl`, `bg-default`, `bg-ring`, `bg-segment`, `bg-transparent`, `duration-150`, `duration-200`, `ease-out`, `rounded-3xl`, `rounded-none`, `shadow-sm`, `transition-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-fluid`, `--ease-smooth`, `--radius`, `150ms`, `250ms`, `bg-accent`, `bg-default`, `bg-muted/25`, `bg-segment`, `bg-transparent`, `rounded-3xl`, `rounded-full`, `rounded-none`, `rounded-sm`, `shadow-none`, `shadow-surface`, `transition-duration`, `transition-none`, `transition-property`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-150`, `duration-200`, `ease-out`, `transition-none`; HeroUI `--ease-out`, `--ease-out-fluid`, `--ease-smooth`, `150ms`, `250ms`, `transition-duration`, `transition-none`, `transition-property`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Local indicator uses 200 ms ease-out with shadow-sm; compare official indicator timing/easing and shadow and add overflow arrow behavior without removing the line variant.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
