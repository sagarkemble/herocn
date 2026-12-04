# field

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Field`, `FieldContent`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLabel`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldTitle`

## Rendered slots

`field`, `field-content`, `field-description`, `field-error`, `field-group`, `field-label`, `field-legend`, `field-separator`, `field-separator-content`, `field-set`

## State and motion hooks

`data-checked`, `motion-reduce`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `FieldSet`: `function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">)`
- `FieldLegend`: `function FieldLegend({ className, variant = "legend", ...props }: React.ComponentProps<"legend"> & { variant?: "legend" | "label" })`
- `FieldGroup`: `function FieldGroup({ className, ...props }: React.ComponentProps<"div">)`
- `Field`: `function Field({ className, orientation = "vertical", ...props }: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>)`
- `FieldContent`: `function FieldContent({ className, ...props }: React.ComponentProps<"div">)`
- `FieldLabel`: `function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>)`
- `FieldTitle`: `function FieldTitle({ className, ...props }: React.ComponentProps<"div">)`
- `FieldDescription`: `function FieldDescription({ className, ...props }: React.ComponentProps<"p">)`
- `FieldSeparator`: `function FieldSeparator({ children, className, ...props }: React.ComponentProps<"div"> & { children?: React.ReactNode; })`
- `FieldError`: `function FieldError({ className, children, errors, ...props }: React.ComponentProps<"div"> & { errors?: Array<{ message?: string } | undefined>; })`

## Variant keys

- `fieldVariants` — orientation: vertical, horizontal, responsive; defaults: { orientation: "vertical", }

Every class, selector, and prop type remains in source.tsx.
