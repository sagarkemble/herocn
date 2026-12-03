import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "cn";
import { XIcon } from "lucide-react";

function CloseButton({
	className,
	children,
	"aria-label": label,
	"aria-labelledby": labelledBy,
	...props
}: ButtonPrimitive.Props) {
	return (
		<ButtonPrimitive
			data-slot="close-button"
			aria-label={label ?? (labelledBy ? undefined : "Close")}
			aria-labelledby={labelledBy}
			className={cn(
				"relative isolate inline-flex size-6 shrink-0 origin-center cursor-pointer select-none items-center justify-center rounded-xl bg-default p-1 text-muted-foreground focus-visible:focus-ring hover:bg-hero-default-hover active:scale-[0.93] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
				"[transition:scale_250ms_var(--hero-ease-out-quart),color_150ms_var(--ease-out),background-color_100ms_var(--ease-out),box-shadow_150ms_var(--ease-out)] motion-reduce:[transition:none]",
				className,
			)}
			{...props}
		>
			{children ?? <XIcon aria-hidden="true" />}
		</ButtonPrimitive>
	);
}

export { CloseButton };
