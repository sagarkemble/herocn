# sheet

**Audit status:** Existing counterpart. **Sagar implementation:** sheet.

## Sources

- Sagar source: [sheet.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/sheet.tsx)
- Maqed source: [sheet.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/sheet.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/sheet) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/sheet) (linked by live catalog)
- Official implementation: [sheet-lifecycle.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/sheet/sheet-lifecycle.tsx), [sheet.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/sheet/sheet.stories.tsx), [sheet.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/sheet/sheet.tsx)
- Official CSS: [sheet.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/sheet.css)
- Maqed docs source: [sheet.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/sheet.mdx)
- Official docs source: [sheet.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(overlays)/sheet.mdx)

## Appearance and states

Sagar slot flags: `data-ending-style`, `data-side`, `data-slot`, `data-starting-style`, `data-variant`. CSS signals: `bg-black/50`, `bg-black/60`, `bg-popover`, `duration-150`, `duration-200`, `shadow-lg`, `sm:max-w-sm`, `transition-opacity`.

Official CSS signals (see linked declarations for values and selectors): `1ms`, `bg-backdrop`, `bg-background/`, `bg-default`, `bg-overlay`, `bg-transparent`, `rounded-2xl`, `rounded-full`, `shadow-overlay`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-150`, `duration-200`, `transition-opacity`; HeroUI `1ms`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
