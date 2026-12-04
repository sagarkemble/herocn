# skeleton

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Skeleton`, `skeletonAnimationTypes`

## Rendered slots

`skeleton`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Skeleton`: `function Skeleton({ className, animationType, ...props }: React.ComponentProps<"div"> & VariantProps<typeof skeletonAnimationTypes>)`

## Variant keys

- `skeletonAnimationTypes` — animationType: shimmer, pulse, none; defaults: { animationType: "shimmer", }

Every class, selector, and prop type remains in source.tsx.
