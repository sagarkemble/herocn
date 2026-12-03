# tag

**Audit status:** Internal/related part. **Sagar implementation:** badge.

## Sources

- Sagar source: [badge.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/badge.tsx)
- Maqed source: [badge.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/badge.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/badge) (linked by live catalog)
- Official implementation: [tag.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/tag/tag.tsx)
- Official CSS: [tag.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/tag.css)
- Maqed docs source: [badge.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/badge.mdx)

## Appearance and states

Sagar slot flags: none detected. CSS signals: `bg-default`, `bg-muted`, `bg-muted/50`, `bg-secondary`, `bg-secondary/80`, `rounded-2xl`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `100ms`, `bg-default`, `bg-surface`, `rounded-2xl`, `rounded-xl`, `transition-none`.

Source differs from Maqed. Style-token examples only: local `bg-secondary`, `hover:bg-muted`, `hover:bg-muted/50`, `hover:bg-secondary/80`; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Check whether this needs a public installable item or only compound-component coverage.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
