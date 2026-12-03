# radio

**Audit status:** Internal/related part. **Sagar implementation:** radio-group.

## Sources

- Sagar source: [radio-group.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/radio-group.tsx)
- Maqed source: [radio-group.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/radio-group.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/radio-group) (linked by live catalog)
- Official implementation: [radio.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/radio/radio.tsx)
- Official CSS: [radio.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/radio.css)
- Maqed docs source: [radio-group.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/radio-group.mdx)

## Appearance and states

Sagar slot flags: `data-checked`, `data-slot`, `data-unchecked`, `data-variant`. CSS signals: `bg-default`, `bg-input`, `bg-primary`, `duration-200`, `rounded-3xl`, `scale-120`, `scale-90`, `shadow-none`, `shadow-sm`, `transition-transform`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `100ms`, `200ms`, `bg-accent`, `bg-field`, `rounded-lg`, `scale-95`, `shadow-field`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `scale-120`, `scale-90`, `transition-transform`; HeroUI `--ease-out`, `100ms`, `200ms`, `scale-95`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Check whether this needs a public installable item or only compound-component coverage.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
