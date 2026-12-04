# bubble

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Bubble`, `BubbleContent`, `BubbleGroup`, `BubbleReactions`

## Rendered slots

`bubble`, `bubble-group`, `bubble-reactions`

## State and motion hooks

`focus-visible`

## Direct CSS variables

`--foreground`, `--muted`, `--secondary`

## Component signatures and defaults

- `BubbleGroup`: `function BubbleGroup({ className, ...props }: React.ComponentProps<"div">)`
- `Bubble`: `function Bubble({ variant = "default", align = "start", className, ...props }: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & { align?: "start" | "end"; })`
- `BubbleContent`: `function BubbleContent({ className, render, ...props }: useRender.ComponentProps<"div">)`
- `BubbleReactions`: `function BubbleReactions({ side = "bottom", align = "end", className, ...props }: React.ComponentProps<"div"> & { align?: "start" | "end"; side?: "top" | "bottom"; })`

## Variant keys

- `bubbleVariants` — variant: default, secondary, muted, soft, outline, ghost, destructive; defaults: { variant: "default", }
- `bubbleReactionsVariants` — side: top, bottom; align: start, end; defaults: { side: "bottom", align: "end", }

Every class, selector, and prop type remains in source.tsx.
