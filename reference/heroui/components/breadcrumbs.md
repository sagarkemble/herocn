# breadcrumbs

**Audit status:** Renamed counterpart. **Sagar implementation:** breadcrumb.

## Sources

- Sagar source: [breadcrumb.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/breadcrumb.tsx)
- Maqed source: [breadcrumb.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/breadcrumb.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/breadcrumb) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/breadcrumbs) (live page returned HTTP 200)
- Official implementation: [breadcrumbs.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/breadcrumbs/breadcrumbs.stories.tsx), [breadcrumbs.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/breadcrumbs/breadcrumbs.tsx)
- Official CSS: [breadcrumbs.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/breadcrumbs.css)
- Maqed docs source: [breadcrumb.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/breadcrumb.mdx)
- Official docs source: [breadcrumbs.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(navigation)/breadcrumbs.mdx)

## Appearance and states

Sagar slot flags: `data-slot`. CSS signals: `rounded-3xl`.

Official CSS signals (see linked declarations for values and selectors): none detected.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve the current export; verify the official slots, variants and interaction patterns.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
