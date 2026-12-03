# disclosure

**Audit status:** Partial/related. **Sagar implementation:** collapsible.

## Sources

- Sagar source: [collapsible.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/collapsible.tsx)
- Maqed source: [collapsible.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/collapsible.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/collapsible) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/disclosure) (live page returned HTTP 200)
- Official implementation: [disclosure.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/disclosure/disclosure.stories.tsx), [disclosure.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/disclosure/disclosure.tsx)
- Official CSS: [disclosure.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/disclosure.css)
- Maqed docs source: [collapsible.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/collapsible.mdx)
- Official docs source: [disclosure.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(navigation)/disclosure.mdx)

## Appearance and states

Sagar slot flags: `data-slot`. CSS signals: none detected.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quad`, `200ms`, `duration-250`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-out-quad`, `200ms`, `duration-250`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Add or adapt disclosure semantics and the official trigger/indicator/animation contract.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
