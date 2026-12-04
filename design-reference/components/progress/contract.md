# progress

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Progress`, `ProgressIndicator`, `ProgressLabel`, `ProgressTrack`, `ProgressValue`

## Rendered slots

`progress`, `progress-indicator`, `progress-label`, `progress-track`, `progress-value`

## State and motion hooks

`motion-reduce`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Progress`: `function Progress({ className, children, variant = "primary", size = "default", value, ...props }: ProgressPrimitive.Root.Props & { variant?: "default" | "primary" | "success" | "warning" | "destructive"; size?: "sm" | "default" | "lg"; })`
- `ProgressTrack`: `function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props)`
- `ProgressIndicator`: `function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props)`
- `ProgressLabel`: `function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props)`
- `ProgressValue`: `function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
