# navigation-menu

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`NavigationMenu`, `NavigationMenuContent`, `NavigationMenuIndicator`, `NavigationMenuItem`, `NavigationMenuLink`, `NavigationMenuList`, `NavigationMenuPositioner`, `NavigationMenuTrigger`, `navigationMenuTriggerStyle`

## Rendered slots

`navigation-menu`, `navigation-menu-content`, `navigation-menu-indicator`, `navigation-menu-item`, `navigation-menu-link`, `navigation-menu-list`, `navigation-menu-trigger`

## State and motion hooks

`data-closed`, `data-ending`, `data-open`, `data-popup-open`, `data-starting`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `NavigationMenu`: `function NavigationMenu({ align = "start", className, children, ...props }: NavigationMenuPrimitive.Root.Props & Pick<NavigationMenuPrimitive.Positioner.Props, "align">)`
- `NavigationMenuList`: `function NavigationMenuList({ className, ...props }: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>)`
- `NavigationMenuItem`: `function NavigationMenuItem({ className, ...props }: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>)`
- `NavigationMenuTrigger`: `function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuPrimitive.Trigger.Props)`
- `NavigationMenuContent`: `function NavigationMenuContent({ className, ...props }: NavigationMenuPrimitive.Content.Props)`
- `NavigationMenuPositioner`: `function NavigationMenuPositioner({ className, side = "bottom", sideOffset = 8, align = "start", alignOffset = 0, ...props }: NavigationMenuPrimitive.Positioner.Props)`
- `NavigationMenuLink`: `function NavigationMenuLink({ className, ...props }: NavigationMenuPrimitive.Link.Props)`
- `NavigationMenuIndicator`: `function NavigationMenuIndicator({ className, ...props }: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
