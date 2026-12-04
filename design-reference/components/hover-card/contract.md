# hover-card

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`HoverCard`, `HoverCardContent`, `HoverCardTrigger`

## Rendered slots

`hover-card`, `hover-card-content`, `hover-card-portal`, `hover-card-trigger`

## State and motion hooks

`data-closed`, `data-open`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `HoverCard`: `function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props)`
- `HoverCardTrigger`: `function HoverCardTrigger({ ...props }: PreviewCardPrimitive.Trigger.Props)`
- `HoverCardContent`: `function HoverCardContent({ className, side = "bottom", sideOffset = 8, align = "center", alignOffset = 8, withArrow = false, children, ...props }: PreviewCardPrimitive.Popup.Props & Pick< PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" > & { withArrow?: boolean })`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
