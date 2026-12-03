# dropdown

**Audit status:** Renamed counterpart. **Sagar implementation:** dropdown-menu.

## Sources

- Sagar source: [dropdown-menu.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/dropdown-menu.tsx)
- Maqed source: [dropdown-menu.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/dropdown-menu.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/dropdown-menu) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/dropdown) (live page returned HTTP 200)
- Official implementation: [dropdown.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/dropdown/dropdown.stories.tsx), [dropdown.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/dropdown/dropdown.tsx)
- Official CSS: [dropdown.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/dropdown.css)
- Maqed docs source: [dropdown-menu.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/dropdown-menu.mdx)
- Official docs source: [dropdown.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(collections)/dropdown.mdx)

## Appearance and states

Sagar slot flags: `data-disabled`, `data-ending-style`, `data-highlighted`, `data-inset`, `data-popup-open`, `data-slot`, `data-starting-style`, `data-variant`. CSS signals: `bg-accent`, `bg-border`, `bg-default`, `bg-destructive/10`, `bg-destructive/20`, `bg-input`, `bg-popover`, `duration-100`, `duration-150`, `md:min-w-55`, `md:px-3`, `md:py-2`, `rounded-2xl`, `rounded-3xl`, `rounded-xl`, `shadow-2xl`, `shadow-none`, `shadow-xl`, `shadow-xs`, `transition-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quart`, `--ease-smooth`, `--overlay-shadow`, `--radius-2xl`, `100ms`, `150ms`, `250ms`, `800ms`, `bg-overlay`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`, `transition-none`; HeroUI `--ease-out`, `--ease-out-quart`, `--ease-smooth`, `100ms`, `150ms`, `250ms`, `800ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
