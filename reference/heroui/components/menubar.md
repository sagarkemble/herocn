# menubar

**Audit status:** Retain herocn extension. **Sagar implementation:** menubar.

## Sources

- Sagar source: [menubar.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/menubar.tsx)
- Maqed source: [menubar.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/menubar.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/menubar) (live page returned HTTP 200)
- Maqed docs source: [menubar.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/menubar.mdx)

## Appearance and states

Sagar slot flags: `data-disabled`, `data-popup-open`, `data-slot`, `data-variant`. CSS signals: `bg-accent`, `bg-muted`, `bg-surface`, `bg-transparent`, `pressible`, `rounded-2xl`, `rounded-3xl`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar `pressible`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
