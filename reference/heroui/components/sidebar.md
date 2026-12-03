# sidebar

**Audit status:** Retain herocn extension. **Sagar implementation:** sidebar.

## Sources

- Sagar source: [sidebar.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/sidebar.tsx)
- Maqed source: [sidebar.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/sidebar.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/sidebar) (live page returned HTTP 200)
- Maqed docs source: [sidebar.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/sidebar.mdx)

## Appearance and states

Sagar slot flags: `data-active`, `data-collapsible`, `data-mobile`, `data-open`, `data-side`, `data-sidebar`, `data-slot`, `data-state`, `data-variant`. CSS signals: `--radius`, `--radius-xl`, `bg-background`, `bg-sidebar`, `bg-surface`, `bg-transparent`, `duration-200`, `ease-linear`, `md:after`, `md:block`, `md:flex`, `md:opacity-0`, `md:peer-data-`, `rounded-2xl`, `rounded-lg`, `rounded-md`, `rounded-xl`, `shadow-lg`, `shadow-sm`, `sm:flex`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `ease-linear`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
