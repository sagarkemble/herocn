# slider

**Audit status:** Existing counterpart. **Sagar implementation:** slider.

## Sources

- Sagar source: [slider.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/slider.tsx)
- Maqed source: [slider.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/slider.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/slider) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/slider) (linked by live catalog)
- Official implementation: [slider.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/slider/slider.stories.tsx), [slider.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/slider/slider.tsx)
- Official CSS: [slider.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/slider.css)
- Maqed docs source: [slider.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/slider.mdx)
- Official docs source: [slider.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(controls)/slider.mdx)

## Appearance and states

Sagar slot flags: `data-disabled`, `data-dragging`, `data-slot`. CSS signals: `bg-muted`, `bg-primary`, `bg-white`, `duration-200`, `ease-out`, `rounded-lg`, `rounded-xl`, `scale-100`, `scale-90`, `shadow-sm`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `150ms`, `200ms`, `250ms`, `bg-accent`, `bg-default`, `bg-muted/25`, `rounded-full`, `rounded-lg`, `rounded-xl`, `scale-100`, `shadow-field`, `transition-all`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `ease-out`, `scale-100`, `scale-90`; HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `200ms`, `250ms`, `scale-100`, `transition-all`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
