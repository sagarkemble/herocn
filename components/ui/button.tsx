import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "cn";

const buttonVariants = cva(
	"group/button relative isolate inline-flex w-fit shrink-0 origin-center cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-3xl font-medium text-sm outline-none focus-visible:focus-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[pending=true]:opacity-100 [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [transition:scale_250ms_var(--ease-smooth),background-color_100ms_var(--ease-out),box-shadow_100ms_var(--ease-out)] motion-reduce:[transition:none] active:scale-[var(--hero-press-scale,0.97)] aria-expanded:scale-[var(--hero-press-scale,0.97)]",
	{
		variants: {
			variant: {
				default:
					"bg-primary text-primary-foreground hover:bg-hero-primary-hover active:bg-hero-primary-hover aria-expanded:bg-hero-primary-hover",
				outline:
					"border border-border text-default-foreground hover:bg-hero-outline-hover active:bg-hero-default-hover aria-expanded:bg-hero-default-hover",
				secondary:
					"bg-default text-primary-soft-foreground hover:bg-hero-default-hover active:bg-hero-default-hover aria-expanded:bg-hero-default-hover",
				tertiary:
					"bg-default text-default-foreground hover:bg-hero-default-hover active:bg-hero-default-hover aria-expanded:bg-hero-default-hover",
				ghost:
					"text-default-foreground hover:bg-hero-default-hover active:bg-hero-default-hover aria-expanded:bg-hero-default-hover",
				link: "text-primary underline-offset-4 hover:underline",
				destructive:
					"bg-destructive text-destructive-foreground hover:bg-hero-danger-hover focus-visible:ring-destructive active:bg-hero-danger-hover aria-expanded:bg-hero-danger-hover",
				"destructive-soft":
					"bg-destructive-soft text-destructive-soft-foreground hover:bg-hero-danger-soft-hover focus-visible:ring-destructive active:bg-hero-danger-soft-hover",
			},
			size: {
				default: "h-10 px-4 md:h-9",
				xs: "h-7 gap-0.5 px-2.5 has-data-[icon=inline-start]:ps-2 has-data-[icon=inline-end]:pe-2 [&_svg:not([class*='size-'])]:size-3",
				sm: "h-9 px-3 [--hero-press-scale:0.98] md:h-8 [&_svg:not([class*='size-'])]:size-4",
				lg: "h-11 px-4 text-base [--hero-press-scale:0.96] md:h-10",
				icon: "size-10 p-0 md:size-9",
				"icon-xs":
					"size-7 has-data-[icon=inline-start]:ps-2.5 has-data-[icon=inline-end]:pe-2.5 [&_svg:not([class*='size-'])]:size-3.5",
				"icon-sm": "size-9 p-0 [--hero-press-scale:0.98] md:size-8 [&_svg:not([class*='size-'])]:size-4",
				"icon-lg": "size-11 p-0 [--hero-press-scale:0.96] md:size-10",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

function Button({
	className,
	variant = "default",
	size = "default",
	fullWidth,
	isPending,
	disabled,
	focusableWhenDisabled,
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { fullWidth?: boolean; isPending?: boolean }) {
	return (
		<ButtonPrimitive
			data-slot="button"
			data-pending={isPending || undefined}
			aria-busy={isPending || undefined}
			disabled={disabled || isPending}
			focusableWhenDisabled={focusableWhenDisabled ?? (isPending && !disabled)}
			className={cn(buttonVariants({ variant, size }), fullWidth && "w-full", className)}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
