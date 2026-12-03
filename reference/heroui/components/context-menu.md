# context-menu

**Audit status:** Retain herocn extension. **Sagar implementation:** context-menu.

## Sources

- Sagar source: [context-menu.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/context-menu.tsx)
- Maqed source: [context-menu.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/context-menu.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/context-menu) (live page returned HTTP 200)
- Maqed docs source: [context-menu.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/context-menu.mdx)

## Appearance and states

Sagar slot flags: `data-disabled`, `data-ending-style`, `data-inset`, `data-popup-open`, `data-slot`, `data-starting-style`, `data-variant`. CSS signals: `bg-accent`, `bg-border`, `bg-destructive/10`, `bg-destructive/20`, `bg-popover`, `duration-100`, `duration-150`, `md:min-w-55`, `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `shadow-xl`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-100`, `duration-150`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
