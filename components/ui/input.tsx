import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type * as React from "react";

function Input({
	className,
	variant = "default",
	type,
	...props
}: React.ComponentProps<"input"> & { variant?: "default" | "secondary" }) {
	return (
		<InputPrimitive
			type={type}
			data-slot="input"
			data-variant={variant}
			className={cn(
				"w-full min-w-0 rounded-xl border border-transparent bg-input px-3 py-2 text-base text-foreground shadow-hero-field outline-none placeholder:text-muted-foreground sm:text-sm",
				"[transition:background-color_150ms_var(--ease-smooth),border-color_150ms_var(--ease-smooth),box-shadow_150ms_var(--ease-out)] motion-reduce:[transition:none]",
				"hover:not-focus:bg-hero-field-hover hover:not-focus:border-hero-field-border-hover focus:border-hero-field-border-focus",
				"focus:focus-field-ring aria-invalid:not-focus:invalid-field-ring aria-invalid:focus:invalid-field-ring-focus",
				"data-[variant=secondary]:bg-default data-[variant=secondary]:shadow-none data-[variant=secondary]:hover:not-focus:bg-hero-default-hover",
				"disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:opacity-50",
				className,
			)}
			{...props}
		/>
	);
}

export { Input };
