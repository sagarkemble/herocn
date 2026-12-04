# badge

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Badge`, `badgeVariants`

## Rendered slots

No `data-slot` declaration.

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Badge`: `function Badge({ className, variant = "default", size = "default", render, ...props }: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>)`

## Variant keys

- `badgeVariants` — variant: default, primary, success, warning, destructive; size: default, sm, lg; defaults: { variant: "default", size: "default", }

Every class, selector, and prop type remains in source.tsx.
