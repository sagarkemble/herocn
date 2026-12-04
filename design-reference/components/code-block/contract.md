# code-block

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`CodeBlock`, `CodeBlockActions`, `CodeBlockContent`, `CodeBlockCopyButton`, `CodeBlockFooter`, `CodeBlockHeader`, `CodeBlockLine`, `CodeBlockTitle`

## Rendered slots

`code-block`, `code-block-actions`, `code-block-code`, `code-block-content`, `code-block-copy-button`, `code-block-footer`, `code-block-header`, `code-block-line`, `code-block-line-content`, `code-block-title`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `CodeBlock`: `function CodeBlock({ className, variant = "default", size = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof codeBlockVariants> & { size?: "default" | "sm" })`
- `CodeBlockHeader`: `function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">)`
- `CodeBlockTitle`: `function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">)`
- `CodeBlockActions`: `function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">)`
- `CodeBlockCopyButton`: `function CodeBlockCopyButton({ value, variant = "ghost", size = "icon-xs", className, onClick, ...props }: React.ComponentProps<typeof Button> & { value: string })`
- `CodeBlockContent`: `function CodeBlockContent({ className, children, style, wrap = false, lineNumbers = false, startLine = 1, ...props }: React.ComponentProps<"pre"> & { wrap?: boolean; lineNumbers?: boolean; startLine?: number; })`
- `CodeBlockLine`: `function CodeBlockLine({ className, variant = "default", children, ...props }: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>)`
- `CodeBlockFooter`: `function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">)`

## Variant keys

- `codeBlockVariants` — variant: default, destructive; defaults: { variant: "default", }
- `codeBlockLineVariants` — variant: default, added, removed, highlighted; defaults: { variant: "default", }

Every class, selector, and prop type remains in source.tsx.
