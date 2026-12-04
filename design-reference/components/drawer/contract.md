# drawer

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Drawer`, `DrawerClose`, `DrawerContent`, `DrawerDescription`, `DrawerFooter`, `DrawerHeader`, `DrawerOverlay`, `DrawerPortal`, `DrawerSwipeHandle`, `DrawerTitle`, `DrawerTrigger`

## Rendered slots

`drawer`, `drawer-close`, `drawer-content`, `drawer-description`, `drawer-footer`, `drawer-header`, `drawer-overlay`, `drawer-popup`, `drawer-portal`, `drawer-swipe-handle`, `drawer-title`, `drawer-trigger`, `drawer-viewport`

## State and motion hooks

`data-ending`, `data-starting`

## Direct CSS variables

`--color-popover`, `--drawer-swipe-movement-x`, `--drawer-swipe-movement-y`, `--drawer-swipe-progress`, `--drawer-swipe-strength`, `--nested-drawers`, `--peek`, `--stack-height`, `--stack-peek-offset`, `--stack-progress`, `--stack-scale`, `--stack-scale-base`, `--stack-shrink`, `--stack-step`

## Component signatures and defaults

- `useDrawer`: `function useDrawer()`
- `Drawer`: `function Drawer({ modal = true, showSwipeHandle = false, snapPoints, swipeDirection = "down", ...props }: DrawerPrimitive.Root.Props & { showSwipeHandle?: boolean; })`
- `DrawerTrigger`: `function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props)`
- `DrawerPortal`: `function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props)`
- `DrawerClose`: `function DrawerClose({ ...props }: DrawerPrimitive.Close.Props)`
- `DrawerOverlay`: `function DrawerOverlay({ className, variant = "opaque", ...props }: DrawerPrimitive.Backdrop.Props & { variant?: "opaque" | "blur" | "transparent"; })`
- `DrawerSwipeHandle`: `function DrawerSwipeHandle({ className, ...props }: React.ComponentProps<"div">)`
- `DrawerContent`: `function DrawerContent({ className, children, overlayVariant = "opaque", ...props }: DrawerPrimitive.Popup.Props & { overlayVariant?: "opaque" | "blur" | "transparent"; })`
- `DrawerHeader`: `function DrawerHeader({ className, ...props }: React.ComponentProps<"div">)`
- `DrawerFooter`: `function DrawerFooter({ className, ...props }: React.ComponentProps<"div">)`
- `DrawerTitle`: `function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props)`
- `DrawerDescription`: `function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
