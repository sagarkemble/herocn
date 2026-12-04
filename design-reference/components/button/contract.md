# button

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Button`, `buttonVariants`

## Rendered slots

`button`

## State and motion hooks

`aria-disabled`, `aria-expanded`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Button`: `function Button({ className, variant = "default", size = "default", ...props }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>)`

## Variant keys

- `buttonVariants` — variant: default, outline, secondary, tertiary, ghost, link, destructive, "destructive-soft"; size: default, xs, sm, lg, icon, "icon-xs", "icon-sm", "icon-lg"; defaults: { variant: "default", size: "default", }

Every class, selector, and prop type remains in source.tsx.
