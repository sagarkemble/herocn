# tabs

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Tabs`, `TabsContent`, `TabsIndicator`, `TabsList`, `TabsTrigger`, `tabsListVariants`

## Rendered slots

`tabs`, `tabs-content`, `tabs-indicator`, `tabs-list`, `tabs-trigger`

## State and motion hooks

`aria-disabled`, `data-active`, `focus-visible`, `motion-reduce`

## Direct CSS variables

`--radius-2xl`

## Component signatures and defaults

- `Tabs`: `function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props)`
- `TabsList`: `function TabsList({ className, variant = "default", activateOnFocus = true, children, ...props }: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>)`
- `TabsTrigger`: `function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props)`
- `TabsIndicator`: `function TabsIndicator({ className, ...props }: TabsPrimitive.Indicator.Props)`
- `TabsContent`: `function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props)`

## Variant keys

- `tabsListVariants` — variant: default, line; defaults: { variant: "default", }

Every class, selector, and prop type remains in source.tsx.
