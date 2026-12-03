# table

**Audit status:** Existing counterpart. **Sagar implementation:** table.

## Sources

- Sagar source: [table.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/table.tsx)
- Maqed source: [table.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/table.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/table) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/table) (live page returned HTTP 200)
- Official implementation: [table.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/table/table.stories.tsx), [table.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/table/table.tsx)
- Official CSS: [table.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/table.css)
- Maqed docs source: [table.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/table.mdx)
- Official docs source: [table.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(data-display)/table.mdx)

## Appearance and states

Sagar slot flags: `data-slot`, `data-variant`. CSS signals: `bg-border/50`, `bg-default/50`, `bg-surface`, `bg-surface/10`, `bg-surface/40`, `bg-transparent`, `rounded-3xl`, `rounded-sm`, `transition-colors`.

Official CSS signals (see linked declarations for values and selectors): `--radius`, `--radius-2xl`, `bg-accent`, `bg-default/50`, `bg-focus`, `bg-separator`, `bg-surface`, `bg-surface/10`, `bg-surface/40`, `bg-transparent`, `duration-100`, `ease-out`, `rounded-lg`, `rounded-none`, `rounded-sm`, `shadow-none`, `transition-transform`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `transition-colors`; HeroUI `duration-100`, `ease-out`, `transition-transform`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
