# radio-group

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`RadioGroup`, `RadioGroupItem`

## Rendered slots

`radio-group`, `radio-group-indicator`, `radio-group-item`

## State and motion hooks

`aria-invalid`, `data-checked`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `RadioGroup`: `function RadioGroup({ className, variant = "default", ...props }: RadioGroupPrimitive.Props & { variant?: "default" | "secondary" })`
- `RadioGroupItem`: `function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
