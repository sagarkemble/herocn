# surface

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Surface`

## Rendered slots

`surface`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Surface`: `function Surface({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof surfaceVariants>)`

## Variant keys

- `surfaceVariants` — variant: default, secondary, tertiary, transparent; defaults: { variant: "default", }

Every class, selector, and prop type remains in source.tsx.
