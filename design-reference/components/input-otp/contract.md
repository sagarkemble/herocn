# input-otp

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`InputOTP`, `InputOTPGroup`, `InputOTPSeparator`, `InputOTPSlot`

## Rendered slots

`input-otp`, `input-otp-group`, `input-otp-separator`, `input-otp-slot`

## State and motion hooks

`aria-invalid`, `data-active`, `motion-reduce`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `InputOTP`: `function InputOTP({ className, containerClassName, variant = "default", ...props }: React.ComponentProps<typeof OTPInput> & { containerClassName?: string; variant?: "default" | "secondary"; })`
- `InputOTPGroup`: `function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">)`
- `InputOTPSlot`: `function InputOTPSlot({ index, className, ...props }: React.ComponentProps<"div"> & { index: number; })`
- `InputOTPSeparator`: `function InputOTPSeparator({ ...props }: React.ComponentProps<"div">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
