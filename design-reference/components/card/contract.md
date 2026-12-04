# card

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Card`, `CardAction`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`

## Rendered slots

`card`, `card-action`, `card-content`, `card-description`, `card-footer`, `card-header`, `card-title`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Card`: `function Card({ className, size = "default", variant = "default", ...props }: React.ComponentProps<"div"> & { size?: "default" | "sm" } & { variant?: "default" | "transparent" | "secondary" | "tertiary"; })`
- `CardHeader`: `function CardHeader({ className, ...props }: React.ComponentProps<"div">)`
- `CardTitle`: `function CardTitle({ className, ...props }: React.ComponentProps<"div">)`
- `CardDescription`: `function CardDescription({ className, ...props }: React.ComponentProps<"div">)`
- `CardAction`: `function CardAction({ className, ...props }: React.ComponentProps<"div">)`
- `CardContent`: `function CardContent({ className, ...props }: React.ComponentProps<"div">)`
- `CardFooter`: `function CardFooter({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
