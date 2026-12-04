# message

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Message`, `MessageAvatar`, `MessageContent`, `MessageFooter`, `MessageGroup`, `MessageHeader`

## Rendered slots

`message`, `message-avatar`, `message-content`, `message-footer`, `message-group`, `message-header`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `MessageGroup`: `function MessageGroup({ className, ...props }: React.ComponentProps<"div">)`
- `Message`: `function Message({ className, align = "start", ...props }: React.ComponentProps<"div"> & { align?: "start" | "end" })`
- `MessageAvatar`: `function MessageAvatar({ className, ...props }: React.ComponentProps<"div">)`
- `MessageContent`: `function MessageContent({ className, ...props }: React.ComponentProps<"div">)`
- `MessageHeader`: `function MessageHeader({ className, ...props }: React.ComponentProps<"div">)`
- `MessageFooter`: `function MessageFooter({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
