# breadcrumb

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Breadcrumb`, `BreadcrumbEllipsis`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbList`, `BreadcrumbPage`, `BreadcrumbSeparator`

## Rendered slots

`breadcrumb`, `breadcrumb-ellipsis`, `breadcrumb-item`, `breadcrumb-list`, `breadcrumb-page`, `breadcrumb-separator`

## State and motion hooks

`aria-disabled`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Breadcrumb`: `function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">)`
- `BreadcrumbList`: `function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">)`
- `BreadcrumbItem`: `function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">)`
- `BreadcrumbLink`: `function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">)`
- `BreadcrumbPage`: `function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">)`
- `BreadcrumbSeparator`: `function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">)`
- `BreadcrumbEllipsis`: `function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
