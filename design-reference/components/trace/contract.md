# trace

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Trace`, `TraceCollapsible`, `TraceCollapsibleContent`, `TraceCollapsibleTrigger`, `TraceDescription`, `TraceIcon`, `TraceLine`, `TraceTitle`

## Rendered slots

`trace`, `trace-collapsible`, `trace-collapsible-content`, `trace-collapsible-content-inner`, `trace-collapsible-trigger`, `trace-description`, `trace-icon`, `trace-line`, `trace-title`

## State and motion hooks

`data-ending`, `data-starting`, `focus-visible`, `motion-reduce`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Trace`: `function Trace({ className, ...props }: React.ComponentProps<"div">)`
- `TraceLine`: `function TraceLine({ className, status, ...props }: React.ComponentProps<"span"> & { status?: "running" | "error" | "pending"; })`
- `TraceIcon`: `function TraceIcon({ className, ...props }: React.ComponentProps<"span">)`
- `TraceTitle`: `function TraceTitle({ className, ...props }: React.ComponentProps<"span">)`
- `TraceDescription`: `function TraceDescription({ className, ...props }: React.ComponentProps<"span">)`
- `TraceCollapsible`: `function TraceCollapsible({ className, ...props }: Omit<React.ComponentProps<typeof Collapsible>, "open"> & ( | { open?: undefined } | { open: boolean; onOpenChange: NonNullable< React.ComponentProps<typeof Collapsible>["onOpenChange"] >; } ))`
- `TraceCollapsibleTrigger`: `function TraceCollapsibleTrigger({ className, children, ...props }: React.ComponentProps<typeof CollapsibleTrigger>)`
- `TraceCollapsibleContent`: `function TraceCollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsibleContent>)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
