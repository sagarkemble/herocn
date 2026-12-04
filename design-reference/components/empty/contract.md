# empty

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Empty`, `EmptyContent`, `EmptyDescription`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`

## Rendered slots

`empty`, `empty-content`, `empty-description`, `empty-header`, `empty-icon`, `empty-title`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Empty`: `function Empty({ className, ...props }: React.ComponentProps<"div">)`
- `EmptyHeader`: `function EmptyHeader({ className, ...props }: React.ComponentProps<"div">)`
- `EmptyMedia`: `function EmptyMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>)`
- `EmptyTitle`: `function EmptyTitle({ className, ...props }: React.ComponentProps<"div">)`
- `EmptyDescription`: `function EmptyDescription({ className, ...props }: React.ComponentProps<"p">)`
- `EmptyContent`: `function EmptyContent({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

- `emptyMediaVariants` — variant: default, icon; defaults: { variant: "default", }

Every class, selector, and prop type remains in source.tsx.
