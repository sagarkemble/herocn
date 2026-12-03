# close-button

**Audit status:** Partial/related. **Sagar implementation:** dialog, sheet, toast and button.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/close-button) (live page returned HTTP 200)
- Official implementation: [close-button.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/close-button/close-button.stories.tsx), [close-button.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/close-button/close-button.tsx)
- Official CSS: [close-button.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/close-button.css)
- Official docs source: [close-button.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(buttons)/close-button.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): `--ease-out`, `--ease-out-quart`, `100ms`, `150ms`, `250ms`, `bg-default`, `rounded-xl`, `transition-none`.



## Motion

Official and local CSS hints only: HeroUI `--ease-out`, `--ease-out-quart`, `100ms`, `150ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Promote shared sizing, hit area, focus and dismissal visuals into a standalone primitive.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
