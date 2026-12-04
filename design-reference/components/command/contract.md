# command

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Command`, `CommandDialog`, `CommandEmpty`, `CommandGroup`, `CommandInput`, `CommandItem`, `CommandList`, `CommandSeparator`, `CommandShortcut`

## Rendered slots

`command`, `command-empty`, `command-group`, `command-input`, `command-input-wrapper`, `command-item`, `command-list`, `command-separator`, `command-shortcut`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Command`: `function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>)`
- `CommandDialog`: `function CommandDialog({ title = "Command Palette", description = "Search for a command to run...", children, overlayVariant = "opaque", className, showCloseButton = false, ...props }: Omit<React.ComponentProps<typeof Dialog>, "children"> & Pick<React.ComponentProps<typeof DialogContent>, "overlayVariant"> & { title?: string; description?: string; className?: string; showCloseButton?: boolean; children: React.ReactNode; })`
- `CommandInput`: `function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>)`
- `CommandList`: `function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>)`
- `CommandEmpty`: `function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>)`
- `CommandGroup`: `function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>)`
- `CommandSeparator`: `function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>)`
- `CommandItem`: `function CommandItem({ className, children, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>)`
- `CommandShortcut`: `function CommandShortcut({ className, ...props }: React.ComponentProps<"span">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
