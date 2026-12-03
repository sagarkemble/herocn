# switch-group

**Audit status:** Internal/related part. **Sagar implementation:** switch.

## Sources

- Sagar source: [switch.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/switch.tsx)
- Maqed source: [switch.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/switch.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/switch) (live page returned HTTP 200)
- Official implementation: [switch-group.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/switch-group/switch-group.stories.tsx), [switch-group.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/switch-group/switch-group.tsx)
- Official CSS: [switch-group.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/switch-group.css)
- Maqed docs source: [switch.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/switch.mdx)

## Appearance and states

Sagar slot flags: `data-checked`, `data-disabled`, `data-size`, `data-slot`, `data-unchecked`. CSS signals: `bg-foreground`, `bg-primary`, `bg-white`, `rounded-3xl`, `shadow-sm`.

Official CSS signals (see linked declarations for values and selectors): none detected.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Check whether this needs a public installable item or only compound-component coverage.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
