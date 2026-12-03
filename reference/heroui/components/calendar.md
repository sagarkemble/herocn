# calendar

**Audit status:** Existing counterpart. **Sagar implementation:** calendar.

## Sources

- Sagar source: [calendar.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/calendar.tsx)
- Maqed source: [calendar.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/calendar.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/calendar) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/calendar) (live page returned HTTP 200)
- Official implementation: [calendar-day-view-grid-body.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/calendar/calendar-day-view-grid-body.tsx), [calendar-day-view-grid-header.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/calendar/calendar-day-view-grid-header.tsx), [calendar.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/calendar/calendar.stories.tsx), [calendar.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/calendar/calendar.tsx)
- Official CSS: [calendar.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/calendar.css)
- Maqed docs source: [calendar.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/calendar.mdx)
- Official docs source: [calendar.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(date-and-time)/calendar.mdx)

## Appearance and states

Sagar slot flags: `data-day`, `data-range-end`, `data-range-middle`, `data-range-start`, `data-selected`, `data-selected-single`, `data-slot`, `data-today`. CSS signals: `--cell-radius`, `--radius-4xl`, `bg-background`, `bg-popover`, `bg-primary`, `bg-transparent`, `md:flex-row`, `rounded-none`.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `100ms`, `150ms`, `250ms`, `bg-accent`, `bg-default`, `bg-muted`, `rounded-2xl`, `rounded-3xl`, `rounded-xs`, `transition-none`.

Source differs from Maqed. Style-token examples only: local none detected; Maqed none detected. A source difference is not automatically a bug.

## Motion

Official and local CSS hints only: Sagar none detected; HeroUI `--ease-out`, `100ms`, `150ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
