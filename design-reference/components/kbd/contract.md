# kbd

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Kbd`, `KbdGroup`

## Rendered slots

`kbd`, `kbd-group`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Kbd`: `function Kbd({ className, variant = "default", ...props }: React.ComponentProps<"kbd"> & { variant?: "default" | "light" })`
- `KbdGroup`: `function KbdGroup({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
