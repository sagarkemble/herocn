# input-otp

**Audit status:** Existing counterpart. **Sagar implementation:** input-otp.

## Sources

- Sagar source: [input-otp.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/input-otp.tsx)
- Maqed source: [input-otp.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/input-otp.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/input-otp) (live page returned HTTP 200)
- Official docs: [component page](https://heroui.com/en/docs/react/components/input-otp) (live page returned HTTP 200)
- Official implementation: [input-otp.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/input-otp/input-otp.stories.tsx), [input-otp.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/input-otp/input-otp.tsx)
- Official CSS: [input-otp.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/input-otp.css)
- Maqed docs source: [input-otp.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/input-otp.mdx)
- Official docs source: [input-otp.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(forms)/input-otp.mdx)

## Appearance and states

Sagar slot flags: `data-active`, `data-filled`, `data-slot`, `data-variant`. CSS signals: `bg-border`, `bg-default`, `bg-foreground`, `bg-input`, `duration-200`, `rounded-sm`, `rounded-xl`, `shadow-none`, `shadow-xs`, `transition-none`.

Official CSS signals (see linked declarations for values and selectors): `--default-hover`, `--ease-out`, `--ease-smooth`, `--field-border-hover`, `--input-otp-slot-bg-hover`, `150ms`, `250ms`, `bg-field`, `bg-separator`, `rounded-field`, `rounded-sm`, `shadow-field`, `shadow-none`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `duration-200`, `transition-none`; HeroUI `--ease-out`, `--ease-smooth`, `150ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

Review matching states and computed CSS; a matching name is not a pass.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
