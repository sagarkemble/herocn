# spinner

**Audit status:** Existing counterpart. **Sagar implementation:** spinner.

## Sources

- Sagar source: [spinner.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/spinner.tsx)
- Maqed source: [spinner.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/spinner.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/spinner) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/spinner) (linked by live catalog)
- Official implementation: [spinner.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/spinner/spinner.stories.tsx), [spinner.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/spinner/spinner.tsx)
- Official CSS: [spinner.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/spinner.css)
- Maqed docs source: [spinner.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/spinner.mdx)
- Official docs source: [spinner.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(feedback)/spinner.mdx)

## Appearance and states

Sagar slot flags: `data-slot`. CSS signals: none detected.

Official CSS signals (see linked declarations for values and selectors): none detected.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
