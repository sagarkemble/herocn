# checkbox-group

**Audit status:** Partial/related. **Sagar implementation:** checkbox + field.

## Sources

- Official docs: [component page](https://heroui.com/en/docs/react/components/checkbox-group) (live page returned HTTP 200)
- Official implementation: [checkbox-group.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/checkbox-group/checkbox-group.stories.tsx), [checkbox-group.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/checkbox-group/checkbox-group.tsx)
- Official CSS: [checkbox-group.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/checkbox-group.css)
- Official docs source: [checkbox-group.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/checkbox-group.mdx)

## Appearance and states

No standalone Sagar file mapped.

Official CSS signals (see linked declarations for values and selectors): none detected.



## Motion

Official and local CSS hints only: HeroUI none detected. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Provide grouped value, disabled/invalid propagation and accessible group semantics.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
