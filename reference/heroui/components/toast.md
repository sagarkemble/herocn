# toast

**Audit status:** Existing counterpart. **Sagar implementation:** toast.

## Sources

- Sagar source: [toast.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/toast.tsx)
- Maqed source: [toast.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/toast.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/toast) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/toast) (live page returned HTTP 200)
- Official implementation: [toast.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toast/toast.stories.tsx), [toast.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/toast/toast.tsx)
- Official CSS: [toast.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/toast.css)
- Maqed docs source: [toast.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/toast.mdx)
- Official docs source: [toast.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(overlays)/toast.mdx)

## Appearance and states

Sagar slot flags: `data-behind`, `data-ending-style`, `data-expanded`, `data-limited`, `data-slot`, `data-starting-style`, `data-type`. CSS signals: `bg-surface`, `duration-150`, `duration-250`, `rounded-3xl`, `shadow-xl`, `sm:end-4`, `sm:flex`, `sm:hidden`, `sm:mx-0`, `sm:start-auto`, `sm:w-full`, `transition-opacity`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out-fluid`, `--ease-smooth`, `--radius-3xl`, `150ms`, `200ms`, `250ms`, `350ms`, `bg-default`, `bg-surface`, `shadow-overlay`, `sm:bg-overlay`, `sm:border`, `sm:col-start-2`, `sm:col-start-3`, `sm:gap-y-0`, `sm:grid-cols-`, `sm:min-w-`, `sm:row-start-1`, `sm:size-3`, `sm:w-auto`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-150`, `duration-250`, `transition-opacity`; HeroUI `--ease-out-fluid`, `--ease-smooth`, `150ms`, `200ms`, `250ms`, `350ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Local uses a fixed flex row and shadow-xl; official uses a responsive grid, overlay elevation and its own stack/drag timing/reduced-motion behavior.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
