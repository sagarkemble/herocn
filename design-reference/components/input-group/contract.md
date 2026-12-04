# input-group

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupInput`, `InputGroupText`, `InputGroupTextarea`

## Rendered slots

`input-group`, `input-group-addon`, `input-group-control`

## State and motion hooks

`aria-invalid`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `InputGroup`: `function InputGroup({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: "default" | "secondary" })`
- `InputGroupAddon`: `function InputGroupAddon({ className, align = "inline-start", ...props }: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>)`
- `InputGroupButton`: `function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }: Omit<React.ComponentProps<typeof Button>, "size" | "type"> & VariantProps<typeof inputGroupButtonVariants> & { type?: "button" | "submit" | "reset"; })`
- `InputGroupText`: `function InputGroupText({ className, ...props }: React.ComponentProps<"span">)`
- `InputGroupInput`: `function InputGroupInput({ className, ...props }: React.ComponentProps<typeof Input>)`
- `InputGroupTextarea`: `function InputGroupTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>)`

## Variant keys

- `inputGroupAddonVariants` — align: "inline-start", "inline-end", "block-start", "block-end"; defaults: { align: "inline-start", }
- `inputGroupButtonVariants` — size: xs, sm, "icon-xs", "icon-sm"; defaults: { size: "xs", }

Every class, selector, and prop type remains in source.tsx.
