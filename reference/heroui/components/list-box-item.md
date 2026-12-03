# list-box-item

**Audit status:** Internal/related part. **Sagar implementation:** select.

## Sources

- Sagar source: [select.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/select.tsx)
- Maqed source: [select.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/select.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/select) (linked by live catalog)
- Official implementation: [list-box-item.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/list-box-item/list-box-item.tsx)
- Official CSS: [list-box-item.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/list-box-item.css)
- Maqed docs source: [select.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/select.mdx)

## Appearance and states

Sagar slot flags: `data-align-trigger`, `data-disabled`, `data-ending-style`, `data-inset`, `data-popup-open`, `data-size`, `data-slot`, `data-starting-style`. CSS signals: `bg-accent`, `bg-border/50`, `bg-popover`, `bg-surface`, `duration-100`, `duration-150`, `duration-200`, `rounded-3xl`, `rounded-xl`, `shadow-xs`, `transition-all`, `transition-none`, `transition-transform`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quart`, `150ms`, `250ms`, `bg-default`, `duration-250`, `duration-300`, `rounded-2xl`, `transition-all`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed `active:bg-default/90`, `bg-default`, `hover:bg-default/90`, `shadow-none`. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`, `duration-200`, `transition-all`, `transition-none`, `transition-transform`; HeroUI `--ease-out`, `--ease-out-quart`, `150ms`, `250ms`, `duration-250`, `duration-300`, `transition-all`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Check whether this needs a public installable item or only compound-component coverage.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
