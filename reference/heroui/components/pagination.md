# pagination

**Audit status:** Existing counterpart. **Sagar implementation:** pagination.

## Sources

- Sagar source: [pagination.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/pagination.tsx)
- Maqed source: [pagination.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/pagination.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/pagination) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/pagination) (live page returned HTTP 200)
- Official implementation: [pagination.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/pagination/pagination.stories.tsx), [pagination.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/pagination/pagination.tsx)
- Official CSS: [pagination.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/pagination.css)
- Maqed docs source: [pagination.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/pagination.mdx)
- Official docs source: [pagination.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(navigation)/pagination.mdx)

## Appearance and states

Sagar slot flags: `data-active`, `data-icon`, `data-slot`. CSS signals: `sm:block`.

Official CSS signals (see linked declarations for values and selectors): `--default-foreground`, `--default-hover`, `--ease-out`, `--ease-smooth`, `--pagination-link-bg-hover`, `100ms`, `250ms`, `md:size-7`, `md:size-8`, `md:size-9`, `rounded-3xl`, `sm:flex-row`, `sm:self-center`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
