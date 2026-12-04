# avatar

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Avatar`, `AvatarBadge`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`, `AvatarImage`

## Rendered slots

`avatar`, `avatar-badge`, `avatar-fallback`, `avatar-group`, `avatar-group-count`, `avatar-image`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Avatar`: `function Avatar({ className, size = "default", ...props }: AvatarPrimitive.Root.Props & { size?: "default" | "sm" | "lg"; })`
- `AvatarImage`: `function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props)`
- `AvatarFallback`: `function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props)`
- `AvatarBadge`: `function AvatarBadge({ className, variant, position, ...props }: React.ComponentProps<"span"> & VariantProps<typeof avatarVariants>)`
- `AvatarGroup`: `function AvatarGroup({ className, ...props }: React.ComponentProps<"div">)`
- `AvatarGroupCount`: `function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

- `avatarVariants` — variant: default, primary, success, warning, destructive; position: "bottom-end", "bottom-start", "top-end", "top-start"; defaults: { variant: "default", position: "bottom-end", }

Every class, selector, and prop type remains in source.tsx.
