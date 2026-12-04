# resizable

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`ResizableHandle`, `ResizablePanel`, `ResizablePanelGroup`

## Rendered slots

`resizable-handle`, `resizable-panel`, `resizable-panel-group`

## State and motion hooks

`focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `ResizablePanelGroup`: `function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps)`
- `ResizablePanel`: `function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps)`
- `ResizableHandle`: `function ResizableHandle({ withHandle, className, ...props }: ResizablePrimitive.SeparatorProps & { withHandle?: boolean; })`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
