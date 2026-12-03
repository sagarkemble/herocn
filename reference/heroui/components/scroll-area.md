# scroll-area

**Audit status:** Retain herocn extension. **Sagar implementation:** scroll-area.

## Sources

- Sagar source: [scroll-area.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/scroll-area.tsx)
- Maqed source: [scroll-area.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/scroll-area.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/scroll-area) (linked by live catalog)
- Maqed docs source: [scroll-area.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/scroll-area.mdx)

## Appearance and states

Sagar slot flags: `data-hovering`, `data-scrolling`, `data-slot`. CSS signals: `bg-foreground/20`, `bg-foreground/60`, `duration-100`, `rounded-lg`, `transition-opacity`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `transition-opacity`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
