# button-group

**Audit status:** Existing counterpart. **Sagar implementation:** button-group.

## Sources

- Sagar source: [button-group.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/button-group.tsx)
- Maqed source: [button-group.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/button-group.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/button-group) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/button-group) (live page returned HTTP 200)
- Official implementation: [button-group.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/button-group/button-group.stories.tsx), [button-group.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/button-group/button-group.tsx)
- Official CSS: [button-group.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/button-group.css)
- Maqed docs source: [button-group.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/button-group.mdx)
- Official docs source: [button-group.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(buttons)/button-group.mdx)

## Appearance and states

Sagar slot flags: `data-orientation`, `data-slot`. CSS signals: `bg-input`, `bg-muted`, `rounded-3xl`, `scale-100`.

Official CSS signals (see linked declarations for values and selectors): `--ease-smooth`, `150ms`, `bg-current`, `rounded-3xl`, `rounded-none`, `rounded-sm`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `scale-100`; HeroUI `--ease-smooth`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
