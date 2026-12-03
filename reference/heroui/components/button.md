# button

**Audit status:** Existing counterpart. **Sagar implementation:** button.

## Sources

- Sagar source: [button.tsx](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/components/ui/button.tsx)
- Maqed source: [button.tsx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/registry/new-york-v4/ui/button.tsx)
- Maqed docs: [component page](https://herocn.dev/docs/components/button) (linked by live catalog)
- Official docs: [component page](https://heroui.com/en/docs/react/components/button) (live page returned HTTP 200)
- Official implementation: [button.stories.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/button/button.stories.tsx), [button.tsx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/react/src/components/button/button.tsx)
- Official CSS: [button.css](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/button.css)
- Maqed docs source: [button.mdx](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/content/docs/components/button.mdx)
- Official docs source: [button.mdx](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/apps/docs/content/docs/en/react/components/(buttons)/button.mdx)

## Appearance and states

Sagar slot flags: `data-slot`. CSS signals: `bg-default`, `bg-destructive`, `bg-destructive/80`, `bg-destructive/90`, `bg-muted`, `bg-muted/50`, `bg-primary`, `bg-primary/80`, `pressible`, `rounded-3xl`, `transition-all`.

Official CSS signals (see linked declarations for values and selectors): `--accent-foreground`, `--accent-hover`, `--accent-soft-foreground`, `--button-bg-hover`, `--danger-foreground`, `--danger-hover`, `--danger-soft-foreground`, `--danger-soft-hover`, `--default-foreground`, `--default-hover`, `--ease-out`, `--ease-smooth`, `100ms`, `250ms`, `md:h-10`, `md:h-8`, `md:h-9`, `md:w-10`, `md:w-8`, `md:w-9`, `rounded-3xl`, `sm:my-1`, `sm:size-4`, `transition-none`.

Same source bytes as Maqed at the pinned commit.

## Motion

Official and local CSS hints only: Sagar `pressible`, `transition-all`; HeroUI `--ease-out`, `--ease-smooth`, `100ms`, `250ms`, `transition-none`. Verify computed duration, easing, origin, enter/exit and reduced motion; no inferred parity.

## Implementation / verification

**First implementation pass:** Styling changes for this component are in the pilot. The source audit below describes the pre-change baseline; it is not a claim that all remaining behavior and states match.

Stock medium is 36 px everywhere; official is 40 px below md and 36 px at md. Official sm/lg press at .98/.96; local shared press class uses .97. Replace opacity/brightness with official state tokens; add accessible pending and full-width options without dropping existing keys.

- Compare official and local default, variants and composition; test applicable hover, focus, pressed, disabled, invalid, loading, selected/open states.
- Use the same content at mobile and desktop widths, light and dark, and run keyboard and reduced-motion checks where applicable.
- Browser acceptance: Unknown until browser tests. See [shared theme and motion](../shared.md).
