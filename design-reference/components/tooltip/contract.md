# tooltip

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Tooltip`, `TooltipContent`, `TooltipProvider`, `TooltipTrigger`

## Rendered slots

`tooltip`, `tooltip-content`, `tooltip-provider`, `tooltip-trigger`

## State and motion hooks

`data-ending`, `data-starting`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `TooltipProvider`: `function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props)`
- `Tooltip`: `function Tooltip({ ...props }: TooltipPrimitive.Root.Props)`
- `TooltipTrigger`: `function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props)`
- `TooltipContent`: `function TooltipContent({ className, side = "top", sideOffset = 4, withArrow = false, align = "center", alignOffset = 0, children, ...props }: TooltipPrimitive.Popup.Props & Pick< TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" > & { withArrow?: boolean; })`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
