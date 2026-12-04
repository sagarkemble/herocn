# toggle

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Toggle`, `toggleVariants`

## Rendered slots

`toggle`

## State and motion hooks

`aria-disabled`, `aria-pressed`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Toggle`: `function Toggle({ className, variant = "default", size = "default", ...props }: TogglePrimitive.Props & VariantProps<typeof toggleVariants>)`

## Variant keys

- `toggleVariants` — variant: default, ghost; size: default, xs, sm, lg, icon, "icon-xs", "icon-sm", "icon-lg"; defaults: { variant: "default", size: "default", }

Every class, selector, and prop type remains in source.tsx.
