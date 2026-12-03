# toggle-button

**Audit status:** Renamed counterpart. **Sagar implementation:** toggle.

## Sources

- Sagar source: [toggle.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/toggle.tsx)
- Maqed source: [toggle.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/toggle.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/toggle) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/toggle-button) (live page returned HTTP 200)
- Official implementation: [toggle-button.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toggle-button/toggle-button.stories.tsx), [toggle-button.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toggle-button/toggle-button.tsx)
- Official CSS: [toggle-button.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/toggle-button.css)
- Maqed docs source: [toggle.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/toggle.mdx)
- Official docs source: [toggle-button.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(buttons)/toggle-button.mdx)

## Appearance and states

Sagar slot flags: `data-slot`. CSS signals: `bg-default`, `bg-default/80`, `bg-muted`, `bg-muted/50`, `bg-transparent`, `pressible`, `rounded-3xl`, `transition-all`.

Official CSS signals (see linked declarations for values and selectors): `--accent-soft-foreground`, `--accent-soft-hover`, `--default-foreground`, `--default-hover`, `--ease-out`, `--ease-smooth`, `--toggle-button-bg-hover`, `--toggle-button-bg-selected-hover`, `100ms`, `250ms`, `md:h-10`, `md:h-8`, `md:h-9`, `md:w-10`, `md:w-8`, `md:w-9`, `rounded-3xl`, `sm:my-1`, `sm:size-4`, `transition-none`.

Source differs from Maqed. Style-token examples only: local `bg-transparent`; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `pressible`, `transition-all`; HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
