# tooltip

**Audit status:** Existing counterpart. **Sagar implementation:** tooltip.

## Sources

- Sagar source: [tooltip.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/tooltip.tsx)
- Maqed source: [tooltip.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/tooltip.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/tooltip) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/tooltip) (live page returned HTTP 200)
- Official implementation: [tooltip.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/tooltip/tooltip.stories.tsx), [tooltip.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/tooltip/tooltip.tsx)
- Official CSS: [tooltip.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/tooltip.css)
- Maqed docs source: [tooltip.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/tooltip.mdx)
- Official docs source: [tooltip.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(overlays)/tooltip.mdx)

## Appearance and states

Sagar slot flags: `data-ending-style`, `data-slot`, `data-starting-style`. CSS signals: `bg-popover`, `duration-100`, `duration-150`, `rounded-lg`, `rounded-sm`, `rounded-xl`, `transition-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `--overlay-shadow`, `--radius-xl`, `100ms`, `150ms`, `bg-overlay`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`, `transition-none`; HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `150ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
