# avatar

**Audit status:** Existing counterpart. **Sagar implementation:** avatar.

## Sources

- Sagar source: [avatar.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/avatar.tsx)
- Maqed source: [avatar.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/avatar.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/avatar) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/avatar) (live page returned HTTP 200)
- Official implementation: [avatar.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/avatar/avatar.stories.tsx), [avatar.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/avatar/avatar.tsx)
- Official CSS: [avatar.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/avatar.css)
- Maqed docs source: [avatar.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/avatar.mdx)
- Official docs source: [avatar.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(media)/avatar.mdx)

## Appearance and states

Sagar slot flags: `data-size`, `data-slot`. CSS signals: `bg-default`, `bg-destructive`, `bg-muted`, `bg-primary`, `bg-success`, `bg-warning`, `rounded-3xl`.

Official CSS signals (see linked declarations for values and selectors): `--avatar-radius`, `--radius`, `--radius-2xl`, `--radius-3xl`, `bg-default`, `bg-transparent`, `duration-250`, `rounded-2xl`, `rounded-3xl`, `transition-none`, `transition-opacity`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `duration-250`, `transition-none`, `transition-opacity`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
