# dropdown-menu

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`DropdownMenu`, `DropdownMenuCheckboxItem`, `DropdownMenuContent`, `DropdownMenuEmpty`, `DropdownMenuFilterProvider`, `DropdownMenuGroup`, `DropdownMenuInput`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuList`, `DropdownMenuPortal`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubContent`, `DropdownMenuSubTrigger`, `DropdownMenuTrigger`

## Rendered slots

`dropdown-menu`, `dropdown-menu-checkbox-item`, `dropdown-menu-checkbox-item-indicator`, `dropdown-menu-clear`, `dropdown-menu-content`, `dropdown-menu-empty`, `dropdown-menu-filter-provider`, `dropdown-menu-group`, `dropdown-menu-input`, `dropdown-menu-input-wrapper`, `dropdown-menu-item`, `dropdown-menu-label`, `dropdown-menu-list`, `dropdown-menu-portal`, `dropdown-menu-radio-group`, `dropdown-menu-radio-item`, `dropdown-menu-radio-item-indicator`, `dropdown-menu-separator`, `dropdown-menu-shortcut`, `dropdown-menu-sub`, `dropdown-menu-sub-content`, `dropdown-menu-sub-trigger`, `dropdown-menu-trigger`

## State and motion hooks

`aria-invalid`, `data-disabled`, `data-ending`, `data-highlighted`, `data-popup-open`, `data-starting`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `DropdownMenu`: `function DropdownMenu({ ...props }: MenuPrimitive.Root.Props)`
- `DropdownMenuPortal`: `function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props)`
- `DropdownMenuTrigger`: `function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props)`
- `DropdownMenuContent`: `function DropdownMenuContent({ align = "start", alignOffset = 0, side = "bottom", sideOffset = 8, className, ...props }: MenuPrimitive.Popup.Props & Pick< MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" >)`
- `DropdownMenuGroup`: `function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props)`
- `DropdownMenuLabel`: `function DropdownMenuLabel({ className, inset, ...props }: MenuPrimitive.GroupLabel.Props & { inset?: boolean; })`
- `DropdownMenuItem`: `function DropdownMenuItem({ className, inset, variant = "default", ...props }: MenuPrimitive.Item.Props & { inset?: boolean; variant?: "default" | "destructive"; })`
- `DropdownMenuSub`: `function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props)`
- `DropdownMenuSubTrigger`: `function DropdownMenuSubTrigger({ className, inset, children, ...props }: MenuPrimitive.SubmenuTrigger.Props & { inset?: boolean; })`
- `DropdownMenuSubContent`: `function DropdownMenuSubContent({ align = "start", alignOffset = 0, side = "inline-end", sideOffset = 8, className, ...props }: React.ComponentProps<typeof DropdownMenuContent>)`
- `DropdownMenuCheckboxItem`: `function DropdownMenuCheckboxItem({ className, children, checked, inset, ...props }: MenuPrimitive.CheckboxItem.Props & { inset?: boolean; })`
- `DropdownMenuRadioGroup`: `function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props)`
- `DropdownMenuRadioItem`: `function DropdownMenuRadioItem({ className, children, inset, ...props }: MenuPrimitive.RadioItem.Props & { inset?: boolean; })`
- `DropdownMenuSeparator`: `function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props)`
- `DropdownMenuShortcut`: `function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">)`
- `DropdownMenuEmpty`: `function DropdownMenuEmpty({ className, ...props }: MenuPrimitive.Empty.Props)`
- `DropdownMenuFilterProvider`: `function DropdownMenuFilterProvider({ ...props }: MenuPrimitive.FilterProvider.Props)`
- `DropdownMenuInput`: `function DropdownMenuInput({ className, showClear = true, ...props }: MenuPrimitive.Input.Props & { showClear?: boolean; })`
- `DropdownMenuList`: `function DropdownMenuList({ className, ...props }: MenuPrimitive.List.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
