# calendar-year-picker

**Audit status:** Internal/related part. **Sagar implementation:** calendar.

## Sources

- Sagar source: [calendar.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/calendar.tsx)
- Maqed source: [calendar.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/calendar.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/calendar) (live page returned HTTP 200)
- Official implementation: [calendar-year-picker.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/calendar-year-picker/calendar-year-picker.tsx)
- Official CSS: [calendar-year-picker.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/calendar-year-picker.css)
- Maqed docs source: [calendar.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/calendar.mdx)

## Appearance and states

Sagar slot flags: `data-day`, `data-range-end`, `data-range-middle`, `data-range-start`, `data-selected`, `data-selected-single`, `data-slot`, `data-today`. CSS signals: `--cell-radius`, `--radius-4xl`, `bg-background`, `bg-popover`, `bg-primary`, `bg-transparent`, `md:flex-row`, `rounded-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-smooth`, `0ms`, `100ms`, `150ms`, `200ms`, `50ms`, `bg-accent`, `bg-default`, `rounded-3xl`, `rounded-lg`, `transition-delay`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `--ease-smooth`, `0ms`, `100ms`, `150ms`, `200ms`, `50ms`, `transition-delay`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Check whether this needs a public installable item or only compound-component coverage.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
