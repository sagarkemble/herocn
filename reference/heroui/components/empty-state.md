# empty-state

**Audit status:** Partial/related. **Sagar implementation:** empty.

## Sources

- Sagar source: [empty.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/empty.tsx)
- Maqed source: [empty.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/empty.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/empty) (live page returned HTTP 200)
- Official implementation: [empty-state.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/empty-state/empty-state.tsx)
- Official CSS: [empty-state.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/empty-state.css)
- Maqed docs source: [empty.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/empty.mdx)

## Appearance and states

Sagar slot flags: `data-slot`, `data-variant`. CSS signals: `bg-muted`, `bg-transparent`, `rounded-3xl`, `rounded-lg`.

Official CSS signals (see linked declarations for values and selectors): none detected.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Preserve existing Empty; compare official slots and states. Source exists although it is not in the official open live sidebar snapshot.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
