# context-menu

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`ContextMenu`, `ContextMenuCheckboxItem`, `ContextMenuContent`, `ContextMenuGroup`, `ContextMenuItem`, `ContextMenuLabel`, `ContextMenuPortal`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuTrigger`

## Rendered slots

`context-menu`, `context-menu-checkbox-item`, `context-menu-content`, `context-menu-group`, `context-menu-item`, `context-menu-label`, `context-menu-portal`, `context-menu-radio-group`, `context-menu-radio-item`, `context-menu-separator`, `context-menu-shortcut`, `context-menu-sub`, `context-menu-sub-content`, `context-menu-sub-trigger`, `context-menu-trigger`

## State and motion hooks

`data-disabled`, `data-ending`, `data-popup-open`, `data-starting`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `ContextMenu`: `function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props)`
- `ContextMenuPortal`: `function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props)`
- `ContextMenuTrigger`: `function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props)`
- `ContextMenuContent`: `function ContextMenuContent({ className, align = "start", alignOffset = 4, side = "inline-end", sideOffset = 0, ...props }: ContextMenuPrimitive.Popup.Props & Pick< ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" >)`
- `ContextMenuGroup`: `function ContextMenuGroup({ ...props }: ContextMenuPrimitive.Group.Props)`
- `ContextMenuLabel`: `function ContextMenuLabel({ className, inset, ...props }: ContextMenuPrimitive.GroupLabel.Props & { inset?: boolean; })`
- `ContextMenuItem`: `function ContextMenuItem({ className, inset, variant = "default", ...props }: ContextMenuPrimitive.Item.Props & { inset?: boolean; variant?: "default" | "destructive"; })`
- `ContextMenuSub`: `function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props)`
- `ContextMenuSubTrigger`: `function ContextMenuSubTrigger({ className, inset, children, ...props }: ContextMenuPrimitive.SubmenuTrigger.Props & { inset?: boolean; })`
- `ContextMenuSubContent`: `function ContextMenuSubContent({ className, ...props }: React.ComponentProps<typeof ContextMenuContent>)`
- `ContextMenuCheckboxItem`: `function ContextMenuCheckboxItem({ className, children, checked, inset, ...props }: ContextMenuPrimitive.CheckboxItem.Props & { inset?: boolean; })`
- `ContextMenuRadioGroup`: `function ContextMenuRadioGroup({ ...props }: ContextMenuPrimitive.RadioGroup.Props)`
- `ContextMenuRadioItem`: `function ContextMenuRadioItem({ className, children, inset, ...props }: ContextMenuPrimitive.RadioItem.Props & { inset?: boolean; })`
- `ContextMenuSeparator`: `function ContextMenuSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props)`
- `ContextMenuShortcut`: `function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"span">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
