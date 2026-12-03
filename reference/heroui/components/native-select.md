# native-select

**Audit status:** Retain herocn extension. **Sagar implementation:** native-select.

## Sources

- Sagar source: [native-select.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/native-select.tsx)
- Maqed source: [native-select.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/native-select.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/native-select) (live page returned HTTP 200)
- Maqed docs source: [native-select.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/native-select.mdx)

## Appearance and states

Sagar slot flags: `data-slot`, `data-variant`. CSS signals: `bg-default`, `bg-input`, `md:px-3`, `md:py-2`, `rounded-xl`, `shadow-none`, `shadow-xs`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
