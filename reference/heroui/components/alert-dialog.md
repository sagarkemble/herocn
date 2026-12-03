# alert-dialog

**Audit status:** Partial/related. **Sagar implementation:** alert-dialog.

## Sources

- Sagar source: [alert-dialog.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/alert-dialog.tsx)
- Maqed source: [alert-dialog.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/alert-dialog.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/alert-dialog) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/alert-dialog) (live page returned HTTP 200)
- Official implementation: [alert-dialog.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/alert-dialog/alert-dialog.stories.tsx), [alert-dialog.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/alert-dialog/alert-dialog.tsx)
- Official CSS: [alert-dialog.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/alert-dialog.css)
- Maqed docs source: [alert-dialog.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/alert-dialog.mdx)
- Official docs source: [alert-dialog.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(overlays)/alert-dialog.mdx)

## Appearance and states

Sagar slot flags: `data-ending-style`, `data-size`, `data-slot`, `data-starting-style`, `data-variant`. CSS signals: `bg-black/50`, `bg-black/60`, `bg-muted`, `bg-popover`, `duration-100`, `duration-150`, `duration-250`, `md:text-pretty`, `rounded-3xl`, `sm:max-w-md`, `transition-opacity`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quad`, `--ease-out-quart`, `--ease-smooth`, `--radius-3xl`, `100ms`, `150ms`, `250ms`, `bg-backdrop`, `bg-default`, `bg-overlay`, `bg-transparent`, `rounded-3xl`, `shadow-overlay`, `sm:my-auto`, `sm:p-10`, `sm:w-fit`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`, `duration-250`, `transition-opacity`; HeroUI `--ease-out`, `--ease-out-quad`, `--ease-out-quart`, `--ease-smooth`, `100ms`, `150ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Official confirmation layouts, size/backdrop choices and modal interaction contract need checking.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
