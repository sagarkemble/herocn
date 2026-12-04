# sheet

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Sheet`, `SheetClose`, `SheetContent`, `SheetDescription`, `SheetFooter`, `SheetHeader`, `SheetTitle`, `SheetTrigger`

## Rendered slots

`sheet`, `sheet-close`, `sheet-content`, `sheet-description`, `sheet-footer`, `sheet-header`, `sheet-overlay`, `sheet-portal`, `sheet-title`, `sheet-trigger`

## State and motion hooks

`data-ending`, `data-starting`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Sheet`: `function Sheet({ ...props }: SheetPrimitive.Root.Props)`
- `SheetTrigger`: `function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props)`
- `SheetClose`: `function SheetClose({ ...props }: SheetPrimitive.Close.Props)`
- `SheetPortal`: `function SheetPortal({ ...props }: SheetPrimitive.Portal.Props)`
- `SheetOverlay`: `function SheetOverlay({ className, variant = "opaque", ...props }: SheetPrimitive.Backdrop.Props & { variant?: "opaque" | "blur" | "transparent"; })`
- `SheetContent`: `function SheetContent({ className, children, side = "right", overlayVariant = "opaque", showCloseButton = true, ...props }: SheetPrimitive.Popup.Props & { side?: "top" | "right" | "bottom" | "left"; overlayVariant?: "opaque" | "blur" | "transparent"; showCloseButton?: boolean; })`
- `SheetHeader`: `function SheetHeader({ className, ...props }: React.ComponentProps<"div">)`
- `SheetFooter`: `function SheetFooter({ className, ...props }: React.ComponentProps<"div">)`
- `SheetTitle`: `function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props)`
- `SheetDescription`: `function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
