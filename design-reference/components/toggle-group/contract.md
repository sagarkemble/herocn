# toggle-group

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`ToggleGroup`, `ToggleGroupItem`

## Rendered slots

`toggle-group`, `toggle-group-item`

## State and motion hooks

`aria-pressed`, `focus-visible`

## Direct CSS variables

`--gap`

## Component signatures and defaults

- `ToggleGroup`: `function ToggleGroup({ className, variant, size, spacing = 0, orientation = "horizontal", children, ...props }: ToggleGroupPrimitive.Props & VariantProps<typeof toggleVariants> & { spacing?: number; orientation?: "horizontal" | "vertical"; })`
- `ToggleGroupItem`: `function ToggleGroupItem({ className, children, variant = "default", size = "default", ...props }: TogglePrimitive.Props & VariantProps<typeof toggleVariants>)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
