# checkbox

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Checkbox`

## Rendered slots

`checkbox`, `checkbox-indicator`

## State and motion hooks

`aria-invalid`, `data-checked`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Checkbox`: `function Checkbox({ className, variant = "default", ...props }: CheckboxPrimitive.Root.Props & { variant?: "default" | "secondary" })`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
