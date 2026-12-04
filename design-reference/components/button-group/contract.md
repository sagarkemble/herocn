# button-group

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `buttonGroupVariants`

## Rendered slots

`button-group`, `button-group-separator`

## State and motion hooks

`aria-expanded`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `ButtonGroup`: `function ButtonGroup({ className, orientation, ...props }: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>)`
- `ButtonGroupText`: `function ButtonGroupText({ className, render, ...props }: useRender.ComponentProps<"div">)`
- `ButtonGroupSeparator`: `function ButtonGroupSeparator({ className, orientation = "vertical", ...props }: React.ComponentProps<typeof Separator>)`

## Variant keys

- `buttonGroupVariants` — orientation: horizontal, vertical; defaults: { orientation: "horizontal", }

Every class, selector, and prop type remains in source.tsx.
