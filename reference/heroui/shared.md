# Shared theme, state and motion

**Rule:** HeroUI is the visual target. Maqed is a reference for adapting it to shadcn. Keep Base UI and existing exports, variants, and state contracts unless the owner explicitly chooses a breaking adapter.

## Sources

- [HeroUI light and dark variables](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/themes/default/variables.css), [shared theme](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/themes/shared/theme.css), [focus/disabled utilities](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/utilities/index.css).
- [Maqed theme](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/app/theme.css), [Maqed docs styles](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/apps/docs/src/app/global.css).
- [Sagar global CSS](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/app/globals.css), [registry generator](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/scripts/generate-registry.mjs), [theme export](https://github.com/sagarkemble/herocn/blob/fc01f11f50586f0581ae0cd084f5a464ae42ce39/lib/theme-editor/generate-css.ts).

## Order of changes

1. Map HeroUI accent, feedback, fields, overlays, shadows, form radius, status focus and hover values to compatibility aliases in shadcn. Keep shared names used by existing consumers. HeroUI compares against its own default light and dark themes, not the computed default preset in the builder.
2. Use the official per-component transitions and CSS state selectors as the contract. Example: button transform 250 ms and background/box-shadow 100 ms; default press .97, small .98, large .96. Tabs indicator 250 ms with the official fluid easing. Verify keyboard activation, pointer press sequencing, overlay autofocus/return, touch behavior and no unneeded motion under reduced motion.
3. Synchronize site CSS, generated registry style, and theme export; verify CSS on a clean base-nova consumer. Rebuild tracked registry files and, where needed, skill references and ZIPs.
4. Reuse the official numbers for responsive width, padding, typography and hit areas. Test mobile and desktop, light and dark, reduced motion, and relevant keyboard/RTL states. Use computed style/property assertions for the obvious differences and same-content screenshots for visual comparisons.
5. Before merging, check existing docs demos and public exports, and add docs/preview/catalog entries for new items. Do not advertise exactness until the state matrix is demonstrated.

## Known systemic mismatches

- Current foregrounds differ light/dark, and stock HeroUI has dedicated hover/pressed colors, overlay/backdrop, field border/shadow and elevation tokens. Local code often uses brightness filters, opacity, or generic Tailwind shadows instead.
- The current `pressible` uses one transform scale and a local curve; composing it with `transition-all` on Button needs checking in the emitted CSS. Press and overlay durations cannot be inferred from a component having a similarly named utility.
- HeroUI official components use React Aria; Sagar and Maqed use Base UI for many equivalents. Match behavior and accessibility, not implementation internals or JavaScript import shape.

## Attribution for the parity implementation

The component mappings and adapted theme/motion values in this first pass are based on the HeroUI React repository at the commit linked above, under Apache-2.0. The full license is at [LICENSE-HeroUI](./LICENSE-HeroUI). The existing herocn code continues to carry its original MIT attribution.
