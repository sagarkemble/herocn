# marker

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Marker`, `MarkerContent`, `MarkerIcon`, `markerVariants`

## Rendered slots

`marker-content`, `marker-icon`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Marker`: `function Marker({ className, variant = "default", render, ...props }: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>)`
- `MarkerIcon`: `function MarkerIcon({ className, ...props }: React.ComponentProps<"span">)`
- `MarkerContent`: `function MarkerContent({ className, ...props }: React.ComponentProps<"span">)`

## Variant keys

- `markerVariants` — variant: default, separator, border

Every class, selector, and prop type remains in source.tsx.
