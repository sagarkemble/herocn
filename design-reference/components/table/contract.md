# table

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Table`, `TableBody`, `TableCaption`, `TableCell`, `TableFooter`, `TableHead`, `TableHeader`, `TableRow`

## Rendered slots

`table`, `table-body`, `table-caption`, `table-cell`, `table-container`, `table-footer`, `table-head`, `table-header`, `table-row`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Table`: `function Table({ className, containerClassName, variant = "primary", ...props }: React.ComponentProps<"table"> & { variant?: "primary" | "secondary"; containerClassName?: string; })`
- `TableHeader`: `function TableHeader({ className, ...props }: React.ComponentProps<"thead">)`
- `TableBody`: `function TableBody({ className, ...props }: React.ComponentProps<"tbody">)`
- `TableFooter`: `function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">)`
- `TableRow`: `function TableRow({ className, ...props }: React.ComponentProps<"tr">)`
- `TableHead`: `function TableHead({ className, ...props }: React.ComponentProps<"th">)`
- `TableCell`: `function TableCell({ className, ...props }: React.ComponentProps<"td">)`
- `TableCaption`: `function TableCaption({ className, ...props }: React.ComponentProps<"caption">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
