# bubble

**Audit status:** Retain herocn extension. **Sagar implementation:** bubble.

## Sources

- Sagar source: [bubble.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/bubble.tsx)
- Maqed source: [bubble.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/bubble.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/bubble) (linked by live catalog)
- Maqed docs source: [bubble.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/bubble.mdx)

## Appearance and states

Sagar slot flags: `data-align`, `data-side`, `data-slot`, `data-variant`. CSS signals: `--foreground`, `bg-background`, `bg-destructive/10`, `bg-destructive/20`, `bg-destructive/30`, `bg-input/30`, `bg-muted`, `bg-muted/50`, `bg-primary`, `bg-primary/80`, `bg-secondary`, `bg-transparent`, `rounded-3xl`, `rounded-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

No direct standalone counterpart was mapped. Keep this shadcn/herocn item; match shared tokens and do not claim an official visual baseline for it.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
