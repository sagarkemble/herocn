# native-select

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`NativeSelect`, `NativeSelectOptGroup`, `NativeSelectOption`

## Rendered slots

`native-select`, `native-select-icon`, `native-select-optgroup`, `native-select-option`, `native-select-wrapper`

## State and motion hooks

`aria-invalid`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `NativeSelect`: `function NativeSelect({ className, variant = "default", ...props }: NativeSelectProps)`
- `NativeSelectOption`: `function NativeSelectOption({ className, ...props }: React.ComponentProps<"option">)`
- `NativeSelectOptGroup`: `function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
