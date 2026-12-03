# separator

**Audit status:** Existing counterpart. **Sagar implementation:** separator.

## Sources

- Sagar source: [separator.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/separator.tsx)
- Maqed source: [separator.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/separator.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/separator) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/separator) (linked by live catalog)
- Official implementation: [separator.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/separator/separator.stories.tsx), [separator.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/separator/separator.tsx)
- Official CSS: [separator.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/separator.css)
- Maqed docs source: [separator.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/separator.mdx)
- Official docs source: [separator.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(layout)/separator.mdx)

## Appearance and states

Sagar slot flags: `data-horizontal`, `data-slot`, `data-vertical`. CSS signals: `bg-border`.

Official CSS signals (see linked declarations for values and selectors): `bg-separator`, `rounded-sm`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
