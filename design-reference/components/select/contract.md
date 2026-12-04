# select

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`

## Rendered slots

`select`, `select-content`, `select-group`, `select-item`, `select-label`, `select-scroll-down-button`, `select-scroll-up-button`, `select-separator`, `select-trigger`, `select-value`

## State and motion hooks

`aria-disabled`, `aria-invalid`, `data-disabled`, `data-ending`, `data-popup-open`, `data-starting`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Select`: `function Select<Value = string, Multiple extends boolean | undefined = false>({ variant = "default", ...props }: SelectPrimitive.Root.Props<Value, Multiple> & { variant?: "default" | "secondary"; })`
- `SelectGroup`: `function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props)`
- `SelectValue`: `function SelectValue({ className, ...props }: SelectPrimitive.Value.Props)`
- `SelectTrigger`: `function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props)`
- `SelectContent`: `function SelectContent({ className, children, side = "bottom", sideOffset = 8, align = "center", alignOffset = 0, alignItemWithTrigger = false, ...props }: SelectPrimitive.Popup.Props & Pick< SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger" >)`
- `SelectLabel`: `function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props)`
- `SelectItem`: `function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props)`
- `SelectSeparator`: `function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props)`
- `SelectScrollUpButton`: `function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>)`
- `SelectScrollDownButton`: `function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
