# scroll-area

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`ScrollArea`, `ScrollBar`

## Rendered slots

`scroll-area-scrollbar`, `scroll-area-thumb`, `scroll-area-viewport`

## State and motion hooks

`focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `ScrollArea`: `function ScrollArea({ className, children, ...props }: ScrollAreaPrimitive.Root.Props): React.ReactElement`
- `ScrollBar`: `function ScrollBar({ className, orientation = "vertical", ...props }: ScrollAreaPrimitive.Scrollbar.Props): React.ReactElement`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
