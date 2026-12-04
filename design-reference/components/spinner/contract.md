# spinner

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Spinner`

## Rendered slots

`spinner`, `spinner-icon`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `SpinnerIcon`: `function SpinnerIcon({ ...props }: React.ComponentProps<"svg">)`
- `Spinner`: `function Spinner({ className, variant, size, ...props }: React.ComponentProps<"svg"> & VariantProps<typeof spinnerVariants>)`

## Variant keys

- `spinnerVariants` — variant: default, primary, destructive, success, warning; size: default, sm, lg, xl; defaults: { size: "default", variant: "default", }

Every class, selector, and prop type remains in source.tsx.
