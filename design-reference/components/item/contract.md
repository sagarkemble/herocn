# item

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Item`, `ItemActions`, `ItemContent`, `ItemDescription`, `ItemFooter`, `ItemGroup`, `ItemHeader`, `ItemMedia`, `ItemSeparator`, `ItemTitle`

## Rendered slots

`item-actions`, `item-content`, `item-description`, `item-footer`, `item-group`, `item-header`, `item-media`, `item-separator`, `item-title`

## State and motion hooks

`focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `ItemGroup`: `function ItemGroup({ className, ...props }: React.ComponentProps<"div">)`
- `ItemSeparator`: `function ItemSeparator({ className, ...props }: React.ComponentProps<typeof Separator>)`
- `Item`: `function Item({ className, variant = "default", size = "default", render, ...props }: useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants>)`
- `ItemMedia`: `function ItemMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>)`
- `ItemContent`: `function ItemContent({ className, ...props }: React.ComponentProps<"div">)`
- `ItemTitle`: `function ItemTitle({ className, ...props }: React.ComponentProps<"div">)`
- `ItemDescription`: `function ItemDescription({ className, ...props }: React.ComponentProps<"p">)`
- `ItemActions`: `function ItemActions({ className, ...props }: React.ComponentProps<"div">)`
- `ItemHeader`: `function ItemHeader({ className, ...props }: React.ComponentProps<"div">)`
- `ItemFooter`: `function ItemFooter({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

- `itemVariants` — variant: default, secondary, tertiary, outline, transparent; size: default, sm, xs; defaults: { variant: "default", size: "default", }
- `itemMediaVariants` — variant: default, icon, image; defaults: { variant: "default", }

Every class, selector, and prop type remains in source.tsx.
