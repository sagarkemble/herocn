# attachment

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Attachment`, `AttachmentAction`, `AttachmentActions`, `AttachmentContent`, `AttachmentDescription`, `AttachmentGroup`, `AttachmentMedia`, `AttachmentTitle`, `AttachmentTrigger`

## Rendered slots

`attachment`, `attachment-action`, `attachment-actions`, `attachment-content`, `attachment-description`, `attachment-group`, `attachment-media`, `attachment-title`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Attachment`: `function Attachment({ className, state = "done", size = "default", orientation = "horizontal", ...props }: React.ComponentProps<"div"> & VariantProps<typeof attachmentVariants> & { state?: "idle" | "uploading" | "processing" | "error" | "done"; })`
- `AttachmentMedia`: `function AttachmentMedia({ className, variant = "icon", ...props }: React.ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>)`
- `AttachmentContent`: `function AttachmentContent({ className, ...props }: React.ComponentProps<"div">)`
- `AttachmentTitle`: `function AttachmentTitle({ className, ...props }: React.ComponentProps<"span">)`
- `AttachmentDescription`: `function AttachmentDescription({ className, ...props }: React.ComponentProps<"span">)`
- `AttachmentActions`: `function AttachmentActions({ className, ...props }: React.ComponentProps<"div">)`
- `AttachmentAction`: `function AttachmentAction({ className, variant, size = "icon-xs", ...props }: React.ComponentProps<typeof Button>)`
- `AttachmentTrigger`: `function AttachmentTrigger({ className, render, type, ...props }: useRender.ComponentProps<"button">)`
- `AttachmentGroup`: `function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

- `attachmentVariants` — size: default, sm, xs; orientation: horizontal, vertical
- `attachmentMediaVariants` — variant: icon, image; defaults: { variant: "icon", }

Every class, selector, and prop type remains in source.tsx.
