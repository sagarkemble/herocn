# toast

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`createToastManager`, `Toast`, `ToastAction`, `ToastClose`, `ToastContent`, `ToastDescription`, `Toaster`, `ToastPortal`, `ToastProvider`, `ToastTitle`, `ToastViewport`, `toast`, `useToastManager`

## Rendered slots

`toast`, `toast-action`, `toast-close`, `toast-content`, `toast-description`, `toast-icon`, `toast-portal`, `toast-title`, `toast-viewport`

## State and motion hooks

`data-ending`, `data-starting`, `focus-visible`

## Direct CSS variables

`--gap`, `--height`, `--offset-y`, `--peek`, `--scale`, `--shrink`, `--toast-dir`, `--toast-height`, `--toast-index`, `--toast-offset-y`, `--toast-swipe-movement-x`, `--toast-swipe-movement-y`

## Component signatures and defaults

- `ToastProvider`: `function ToastProvider({ ...props }: ToastPrimitive.Provider.Props)`
- `ToastPortal`: `function ToastPortal({ ...props }: ToastPrimitive.Portal.Props)`
- `ToastViewport`: `function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props)`
- `getToastRootClasses`: `function getToastRootClasses()`
- `Toast`: `function Toast({ className, ...props }: ToastPrimitive.Root.Props)`
- `ToastContent`: `function ToastContent({ className, ...props }: ToastPrimitive.Content.Props)`
- `ToastTitle`: `function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props)`
- `ToastDescription`: `function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props)`
- `ToastAction`: `function ToastAction({ className, render = <Button variant="tertiary" size="sm" />, ...props }: ToastPrimitive.Action.Props)`
- `ToastClose`: `function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props)`
- `ToastIcon`: `function ToastIcon({ type }: { type: string | undefined })`
- `ToastList`: `function ToastList()`
- `Toaster`: `function Toaster({ children, toastManager = toast, ...props }: ToastPrimitive.Provider.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
