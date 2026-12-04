# pagination

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`

## Rendered slots

`pagination`, `pagination-content`, `pagination-ellipsis`, `pagination-item`, `pagination-link`

## State and motion hooks

`data-active`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Pagination`: `function Pagination({ className, ...props }: React.ComponentProps<"nav">)`
- `PaginationContent`: `function PaginationContent({ className, ...props }: React.ComponentProps<"ul">)`
- `PaginationItem`: `function PaginationItem({ ...props }: React.ComponentProps<"li">)`
- `PaginationLink`: `function PaginationLink({ className, isActive, size = "icon", ...props }: PaginationLinkProps)`
- `PaginationPrevious`: `function PaginationPrevious({ className, text = "Previous", ...props }: React.ComponentProps<typeof PaginationLink> & { text?: string })`
- `PaginationNext`: `function PaginationNext({ className, text = "Next", ...props }: React.ComponentProps<typeof PaginationLink> & { text?: string })`
- `PaginationEllipsis`: `function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
