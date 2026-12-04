# dialog

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`

## Rendered slots

`close-button`, `dialog`, `dialog-close`, `dialog-content`, `dialog-description`, `dialog-footer`, `dialog-header`, `dialog-overlay`, `dialog-portal`, `dialog-title`, `dialog-trigger`

## State and motion hooks

`data-ending`, `data-starting`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Dialog`: `function Dialog({ ...props }: DialogPrimitive.Root.Props)`
- `DialogTrigger`: `function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props)`
- `DialogPortal`: `function DialogPortal({ ...props }: DialogPrimitive.Portal.Props)`
- `DialogClose`: `function DialogClose({ ...props }: DialogPrimitive.Close.Props)`
- `DialogOverlay`: `function DialogOverlay({ className, variant = "opaque", ...props }: DialogPrimitive.Backdrop.Props & { variant?: "opaque" | "blur" | "transparent"; })`
- `DialogContent`: `function DialogContent({ className, children, overlayVariant = "opaque", showCloseButton = true, ...props }: DialogPrimitive.Popup.Props & { showCloseButton?: boolean; overlayVariant?: "opaque" | "blur" | "transparent"; })`
- `DialogHeader`: `function DialogHeader({ className, ...props }: React.ComponentProps<"div">)`
- `DialogFooter`: `function DialogFooter({ className, showCloseButton = false, children, ...props }: React.ComponentProps<"div"> & { showCloseButton?: boolean; })`
- `DialogTitle`: `function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props)`
- `DialogDescription`: `function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
