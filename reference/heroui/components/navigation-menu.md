# navigation-menu

**Audit status:** Retain herocn extension. **Sagar implementation:** navigation-menu.

## Sources

- Sagar source: [navigation-menu.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/navigation-menu.tsx)
- Maqed source: [navigation-menu.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/navigation-menu.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/navigation-menu) (live page returned HTTP 200)
- Maqed docs source: [navigation-menu.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/navigation-menu.mdx)

## Appearance and states

Sagar slot flags: `data-activation-direction`, `data-closed`, `data-ending-style`, `data-instant`, `data-open`, `data-popup-open`, `data-slot`, `data-starting-style`. CSS signals: `bg-border`, `bg-muted`, `bg-muted/50`, `bg-popover`, `duration-200`, `duration-250`, `rounded-2xl`, `rounded-lg`, `scale-90`, `shadow-2xl`, `shadow-md`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `duration-250`, `scale-90`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
