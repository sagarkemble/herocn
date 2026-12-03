# drawer

**Audit status:** Existing counterpart. **Sagar implementation:** drawer.

## Sources

- Sagar source: [drawer.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/drawer.tsx)
- Maqed source: [drawer.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/drawer.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/drawer) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/drawer) (live page returned HTTP 200)
- Official implementation: [drawer.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/drawer/drawer.stories.tsx), [drawer.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/drawer/drawer.tsx)
- Official CSS: [drawer.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/drawer.css)
- Maqed docs source: [drawer.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/drawer.mdx)
- Official docs source: [drawer.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(overlays)/drawer.mdx)

## Appearance and states

Sagar slot flags: `data-ending-style`, `data-modal`, `data-nested-drawer-open`, `data-nested-drawer-swiping`, `data-slot`, `data-snap-points`, `data-starting-style`, `data-swipe-axis`, `data-swiping`, `data-variant`. CSS signals: `400ms`, `bg-black/50`, `bg-black/80`, `bg-muted`, `bg-popover`, `bg-transparent`, `duration-0`, `duration-200`, `duration-300`, `duration-450`, `md:gap-1.5`, `md:text-start`, `rounded-full`, `transition-opacity`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quart`, `--ease-smooth`, `--radius-2xl`, `150ms`, `200ms`, `250ms`, `bg-backdrop`, `bg-overlay`, `bg-separator`, `bg-transparent`, `rounded-none`, `rounded-xs`, `shadow-overlay`, `sm:w-96`, `transition-duration`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `400ms`, `duration-0`, `duration-200`, `duration-300`, `duration-450`, `transition-opacity`; HeroUI `--ease-out`, `--ease-out-quart`, `--ease-smooth`, `150ms`, `200ms`, `250ms`, `transition-duration`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
