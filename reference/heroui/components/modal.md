# modal

**Audit status:** Renamed counterpart. **Sagar implementation:** dialog.

## Sources

- Sagar source: [dialog.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/dialog.tsx)
- Maqed source: [dialog.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/dialog.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/dialog) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/modal) (live page returned HTTP 200)
- Official implementation: [modal.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/modal/modal.stories.tsx), [modal.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/modal/modal.tsx)
- Official CSS: [modal.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/modal.css)
- Maqed docs source: [dialog.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/dialog.mdx)
- Official docs source: [modal.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(overlays)/modal.mdx)

## Appearance and states

Sagar slot flags: `data-ending-style`, `data-nested-dialog-open`, `data-slot`, `data-starting-style`, `data-variant`. CSS signals: `bg-black/5`, `bg-black/50`, `bg-black/60`, `bg-popover`, `bg-white/10`, `duration-100`, `duration-150`, `duration-250`, `rounded-3xl`, `sm:max-w-md`, `transition-opacity`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quad`, `--ease-out-quart`, `--ease-smooth`, `--radius-3xl`, `100ms`, `150ms`, `250ms`, `bg-backdrop`, `bg-overlay`, `bg-transparent`, `rounded-3xl`, `rounded-none`, `shadow-none`, `shadow-overlay`, `sm:my-auto`, `sm:p-0`, `sm:p-10`, `sm:w-fit`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`, `duration-250`, `transition-opacity`; HeroUI `--ease-out`, `--ease-out-quad`, `--ease-out-quart`, `--ease-smooth`, `100ms`, `150ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Local fixed Dialog uses popover fill/ring and custom positioning. Official uses overlay tokens, viewport-aware scroll/placement options and configurable backdrop. Test focus restoration and nested overlays.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
