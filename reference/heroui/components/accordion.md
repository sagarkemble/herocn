# accordion

**Audit status:** Existing counterpart. **Sagar implementation:** accordion.

## Sources

- Sagar source: [accordion.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/accordion.tsx)
- Maqed source: [accordion.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/accordion.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/accordion) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/accordion) (live page returned HTTP 200)
- Official implementation: [accordion.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/accordion/accordion.stories.tsx), [accordion.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/accordion/accordion.tsx)
- Official CSS: [accordion.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/accordion.css)
- Maqed docs source: [accordion.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/accordion.mdx)
- Official docs source: [accordion.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(navigation)/accordion.mdx)

## Appearance and states

Sagar slot flags: `data-ending-style`, `data-open`, `data-slot`, `data-starting-style`, `data-variant`. CSS signals: `bg-border`, `bg-default`, `bg-foreground/3`, `bg-surface`, `bg-transparent`, `duration-200`, `duration-250`, `ease-out`, `rounded-3xl`, `rounded-xs`, `transition-none`, `transition-shadow`, `transition-transform`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quad`, `--foreground`, `--radius-3xl`, `150ms`, `200ms`, `bg-default`, `bg-separator`, `bg-surface`, `duration-250`, `rounded-xs`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `duration-250`, `ease-out`, `transition-none`, `transition-shadow`, `transition-transform`; HeroUI `--ease-out`, `--ease-out-quad`, `150ms`, `200ms`, `duration-250`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
