# menubar

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Menubar`, `MenubarCheckboxItem`, `MenubarContent`, `MenubarGroup`, `MenubarItem`, `MenubarLabel`, `MenubarMenu`, `MenubarPortal`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubContent`, `MenubarSubTrigger`, `MenubarTrigger`

## Rendered slots

`menubar`, `menubar-checkbox-item`, `menubar-checkbox-item-indicator`, `menubar-content`, `menubar-group`, `menubar-item`, `menubar-label`, `menubar-menu`, `menubar-portal`, `menubar-radio-group`, `menubar-radio-item`, `menubar-radio-item-indicator`, `menubar-separator`, `menubar-shortcut`, `menubar-sub`, `menubar-sub-content`, `menubar-sub-trigger`, `menubar-trigger`

## State and motion hooks

`data-disabled`, `data-popup-open`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Menubar`: `function Menubar({ className, variant = "default", ...props }: MenubarPrimitive.Props & { variant?: "default" | "secondary" | "tertiary" | "outline"; })`
- `MenubarMenu`: `function MenubarMenu({ ...props }: React.ComponentProps<typeof DropdownMenu>)`
- `MenubarGroup`: `function MenubarGroup({ ...props }: React.ComponentProps<typeof DropdownMenuGroup>)`
- `MenubarPortal`: `function MenubarPortal({ ...props }: React.ComponentProps<typeof DropdownMenuPortal>)`
- `MenubarTrigger`: `function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof DropdownMenuTrigger>)`
- `MenubarContent`: `function MenubarContent({ ...props }: React.ComponentProps<typeof DropdownMenuContent>)`
- `MenubarItem`: `function MenubarItem({ ...props }: React.ComponentProps<typeof DropdownMenuItem>)`
- `MenubarCheckboxItem`: `function MenubarCheckboxItem({ className, children, checked, ...props }: MenuPrimitive.CheckboxItem.Props)`
- `MenubarRadioGroup`: `function MenubarRadioGroup({ ...props }: React.ComponentProps<typeof DropdownMenuRadioGroup>)`
- `MenubarRadioItem`: `function MenubarRadioItem({ className, children, ...props }: MenuPrimitive.RadioItem.Props)`
- `MenubarLabel`: `function MenubarLabel({ ...props }: React.ComponentProps<typeof DropdownMenuLabel>)`
- `MenubarSeparator`: `function MenubarSeparator({ ...props }: React.ComponentProps<typeof DropdownMenuSeparator>)`
- `MenubarShortcut`: `function MenubarShortcut({ ...props }: React.ComponentProps<typeof DropdownMenuShortcut>)`
- `MenubarSub`: `function MenubarSub({ ...props }: React.ComponentProps<typeof DropdownMenuSub>)`
- `MenubarSubTrigger`: `function MenubarSubTrigger({ ...props }: React.ComponentProps<typeof DropdownMenuSubTrigger>)`
- `MenubarSubContent`: `function MenubarSubContent({ ...props }: React.ComponentProps<typeof DropdownMenuSubContent>)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
