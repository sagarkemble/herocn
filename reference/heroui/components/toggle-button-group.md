# toggle-button-group

**Audit status:** Renamed counterpart. **Sagar implementation:** toggle-group.

## Sources

- Sagar source: [toggle-group.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/toggle-group.tsx)
- Maqed source: [toggle-group.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/toggle-group.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/toggle-group) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/toggle-button-group) (live page returned HTTP 200)
- Official implementation: [toggle-button-group.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toggle-button-group/toggle-button-group.stories.tsx), [toggle-button-group.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toggle-button-group/toggle-button-group.tsx)
- Official CSS: [toggle-button-group.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/toggle-button-group.css)
- Maqed docs source: [toggle-group.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/toggle-group.mdx)
- Official docs source: [toggle-button-group.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(buttons)/toggle-button-group.mdx)

## Appearance and states

Sagar slot flags: `data-size`, `data-slot`, `data-spacing`, `data-variant`. CSS signals: `bg-muted`, `rounded-3xl`, `rounded-none`, `scale-100`, `shadow-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-smooth`, `150ms`, `bg-current`, `rounded-3xl`, `rounded-none`, `rounded-sm`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `scale-100`; HeroUI `--ease-smooth`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
