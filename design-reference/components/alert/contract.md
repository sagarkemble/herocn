# alert

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Alert`, `AlertAction`, `AlertDescription`, `AlertTitle`

## Rendered slots

`alert`, `alert-action`, `alert-description`, `alert-title`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Alert`: `function Alert({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>)`
- `AlertTitle`: `function AlertTitle({ className, ...props }: React.ComponentProps<"div">)`
- `AlertDescription`: `function AlertDescription({ className, ...props }: React.ComponentProps<"div">)`
- `AlertAction`: `function AlertAction({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

- `alertVariants` — variant: default, primary, success, warning, destructive; defaults: { variant: "default", }

Every class, selector, and prop type remains in source.tsx.
