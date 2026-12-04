# sidebar

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Sidebar`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarGroupLabel`, `SidebarHeader`, `SidebarInput`, `SidebarInset`, `SidebarMenu`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuButton`, `SidebarMenuItem`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubButton`, `SidebarMenuSubItem`, `SidebarProvider`, `SidebarRail`, `SidebarSeparator`, `SidebarTrigger`, `useSidebar`

## Rendered slots

`sidebar`, `sidebar-container`, `sidebar-content`, `sidebar-footer`, `sidebar-gap`, `sidebar-group`, `sidebar-group-content`, `sidebar-header`, `sidebar-inner`, `sidebar-input`, `sidebar-inset`, `sidebar-menu`, `sidebar-menu-badge`, `sidebar-menu-item`, `sidebar-menu-skeleton`, `sidebar-menu-sub`, `sidebar-menu-sub-item`, `sidebar-rail`, `sidebar-separator`, `sidebar-trigger`, `sidebar-variant-marker`, `sidebar-wrapper`

## State and motion hooks

`aria-disabled`, `aria-expanded`, `data-active`, `data-open`, `focus-visible`

## Direct CSS variables

`--radius-xl`, `--sidebar-accent`, `--sidebar-border`, `--sidebar-width`, `--sidebar-width-icon`

## Component signatures and defaults

- `useSidebar`: `function useSidebar()`
- `SidebarProvider`: `function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }: React.ComponentProps<"div"> & { defaultOpen?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; })`
- `Sidebar`: `function Sidebar({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, dir, ...props }: React.ComponentProps<"div"> & { side?: "left" | "right"; variant?: "sidebar" | "floating" | "inset"; collapsible?: "offcanvas" | "icon" | "none"; })`
- `SidebarTrigger`: `function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>)`
- `SidebarRail`: `function SidebarRail({ className, ...props }: React.ComponentProps<"button">)`
- `SidebarInset`: `function SidebarInset({ className, ...props }: React.ComponentProps<"main">)`
- `SidebarInput`: `function SidebarInput({ className, variant = "secondary", ...props }: React.ComponentProps<typeof Input>)`
- `SidebarHeader`: `function SidebarHeader({ className, ...props }: React.ComponentProps<"div">)`
- `SidebarFooter`: `function SidebarFooter({ className, ...props }: React.ComponentProps<"div">)`
- `SidebarSeparator`: `function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>)`
- `SidebarContent`: `function SidebarContent({ className, ...props }: React.ComponentProps<"div">)`
- `SidebarGroup`: `function SidebarGroup({ className, ...props }: React.ComponentProps<"div">)`
- `SidebarGroupLabel`: `function SidebarGroupLabel({ className, render, ...props }: useRender.ComponentProps<"div"> & React.ComponentProps<"div">)`
- `SidebarGroupAction`: `function SidebarGroupAction({ className, render, ...props }: useRender.ComponentProps<"button"> & React.ComponentProps<"button">)`
- `SidebarGroupContent`: `function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">)`
- `SidebarMenu`: `function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">)`
- `SidebarMenuItem`: `function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">)`
- `SidebarMenuButton`: `function SidebarMenuButton({ render, isActive = false, variant = "default", size = "default", tooltip, className, ...props }: useRender.ComponentProps<"button"> & React.ComponentProps<"button"> & { isActive?: boolean; tooltip?: string | React.ComponentProps<typeof TooltipContent>; } & VariantProps<typeof sidebarMenuButtonVariants>)`
- `SidebarMenuAction`: `function SidebarMenuAction({ className, render, showOnHover = false, ...props }: useRender.ComponentProps<"button"> & React.ComponentProps<"button"> & { showOnHover?: boolean; })`
- `SidebarMenuBadge`: `function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">)`
- `SidebarMenuSkeleton`: `function SidebarMenuSkeleton({ className, showIcon = false, ...props }: React.ComponentProps<"div"> & { showIcon?: boolean; })`
- `SidebarMenuSub`: `function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">)`
- `SidebarMenuSubItem`: `function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">)`
- `SidebarMenuSubButton`: `function SidebarMenuSubButton({ render, size = "md", isActive = false, className, ...props }: useRender.ComponentProps<"a"> & React.ComponentProps<"a"> & { size?: "sm" | "md"; isActive?: boolean; })`

## Variant keys

- `sidebarMenuButtonVariants` — variant: default, outline; size: default, sm, lg; defaults: { variant: "default", size: "default", }

Every class, selector, and prop type remains in source.tsx.
