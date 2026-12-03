# card

**Audit status:** Existing counterpart. **Sagar implementation:** card.

## Sources

- Sagar source: [card.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/card.tsx)
- Maqed source: [card.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/card.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/card) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/card) (live page returned HTTP 200)
- Official implementation: [card.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/card/card.stories.tsx), [card.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/card/card.tsx)
- Official CSS: [card.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/card.css)
- Maqed docs source: [card.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/card.mdx)
- Official docs source: [card.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(layout)/card.mdx)

## Appearance and states

Sagar slot flags: `data-size`, `data-slot`. CSS signals: `bg-surface`, `bg-transparent`, `rounded-3xl`, `shadow-none`, `shadow-sm`.

Official CSS signals (see linked declarations for values and selectors): `--radius-3xl`, `bg-surface`, `bg-transparent`, `shadow-none`, `shadow-surface`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Local hides overflow and adds footer border/padding; official uses visible overflow, a surface shadow and a plain flex footer. Preserve CardAction and size as intentional extras.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
