# alert-dialog

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogMedia`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger`

## Rendered slots

`alert-dialog`, `alert-dialog-action`, `alert-dialog-cancel`, `alert-dialog-content`, `alert-dialog-description`, `alert-dialog-footer`, `alert-dialog-header`, `alert-dialog-media`, `alert-dialog-overlay`, `alert-dialog-portal`, `alert-dialog-title`, `alert-dialog-trigger`

## State and motion hooks

`data-ending`, `data-starting`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `AlertDialog`: `function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props)`
- `AlertDialogTrigger`: `function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props)`
- `AlertDialogPortal`: `function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props)`
- `AlertDialogOverlay`: `function AlertDialogOverlay({ className, variant = "opaque", ...props }: AlertDialogPrimitive.Backdrop.Props & { variant?: "opaque" | "blur" | "transparent"; })`
- `AlertDialogContent`: `function AlertDialogContent({ className, overlayVariant = "opaque", size = "default", ...props }: AlertDialogPrimitive.Popup.Props & { size?: "default" | "sm"; overlayVariant?: "opaque" | "blur" | "transparent"; })`
- `AlertDialogHeader`: `function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">)`
- `AlertDialogFooter`: `function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">)`
- `AlertDialogMedia`: `function AlertDialogMedia({ className, ...props }: React.ComponentProps<"div">)`
- `AlertDialogTitle`: `function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Title>)`
- `AlertDialogDescription`: `function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Description>)`
- `AlertDialogAction`: `function AlertDialogAction({ className, ...props }: React.ComponentProps<typeof Button>)`
- `AlertDialogCancel`: `function AlertDialogCancel({ className, variant = "tertiary", size = "default", ...props }: AlertDialogPrimitive.Close.Props & Pick<React.ComponentProps<typeof Button>, "variant" | "size">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
