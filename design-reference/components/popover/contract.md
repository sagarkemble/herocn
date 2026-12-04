# popover

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Popover`, `PopoverContent`, `PopoverDescription`, `PopoverHeader`, `PopoverTitle`, `PopoverTrigger`

## Rendered slots

`popover`, `popover-content`, `popover-description`, `popover-header`, `popover-title`, `popover-trigger`

## State and motion hooks

`data-ending`, `data-starting`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Popover`: `function Popover({ ...props }: PopoverPrimitive.Root.Props)`
- `PopoverTrigger`: `function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props)`
- `PopoverContent`: `function PopoverContent({ className, align = "center", alignOffset = 0, side = "bottom", sideOffset = 8, withArrow = false, children, ...props }: PopoverPrimitive.Popup.Props & Pick< PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" > & { withArrow?: boolean })`
- `PopoverHeader`: `function PopoverHeader({ className, ...props }: React.ComponentProps<"div">)`
- `PopoverTitle`: `function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props)`
- `PopoverDescription`: `function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
