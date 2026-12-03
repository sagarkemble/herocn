# form

**Audit status:** Partial/related. **Sagar implementation:** field + native form.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/form) (live page returned HTTP 200)
- Official implementation: [form.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/form/form.tsx)
- Official docs source: [form.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/form.mdx)

## Appearance and states

No standalone Sagar file mapped.



## Motion

Official and local CSS hints only:. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Compare submission and validation behavior before classifying as equivalent.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
