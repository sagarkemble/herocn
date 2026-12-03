"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import type * as React from "react";
import { Button } from "@/components/ui/button";
import { CloseButton } from "@/components/ui/close-button";

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
	return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
	return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
	return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
	return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
	className,
	variant = "opaque",
	...props
}: DialogPrimitive.Backdrop.Props & {
	variant?: "opaque" | "blur" | "transparent";
}) {
	return (
		<DialogPrimitive.Backdrop
			data-slot="dialog-overlay"
			data-variant={variant}
			className={cn(
				"fixed inset-0 isolate z-50 opacity-100 transition-opacity duration-150 ease-out motion-reduce:transition-none data-[variant=blur]:bg-hero-backdrop data-[variant=opaque]:bg-hero-backdrop data-ending-style:opacity-0 data-starting-style:opacity-0 data-[variant=blur]:backdrop-blur-md data-ending-style:duration-100",
				className,
			)}
			{...props}
		/>
	);
}

function DialogContent({
	className,
	children,
	overlayVariant = "opaque",
	showCloseButton = true,
	placement = "auto",
	...props
}: DialogPrimitive.Popup.Props & {
	showCloseButton?: boolean;
	overlayVariant?: "opaque" | "blur" | "transparent";
	placement?: "auto" | "center" | "top" | "bottom";
}) {
	return (
		<DialogPortal>
			<DialogOverlay variant={overlayVariant} />
			<DialogPrimitive.Popup
				data-slot="dialog-content"
				data-placement={placement}
				className={cn(
					"fixed start-1/2 top-[calc(50%-0.75rem*var(--nested-dialogs,0))] z-50 flex w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 scale-[calc(1-0.04*var(--nested-dialogs,0))] flex-col gap-3 rounded-[min(32px,var(--radius-3xl))] bg-hero-overlay p-6 text-popover-foreground text-sm outline-none shadow-hero-overlay transition-[opacity,scale,translate] duration-250 ease-(--hero-ease-out-quad) motion-reduce:transition-none after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-black/5 after:opacity-0 data-starting-style:translate-y-[calc(-50%+0.25rem)] data-ending-style:scale-[calc(0.95-0.04*var(--nested-dialogs,0))] data-starting-style:scale-[calc(1.05-0.04*var(--nested-dialogs,0))] data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-100 data-nested-dialog-open:after:opacity-100 max-h-[calc(100dvh-2rem)] overflow-y-auto data-[placement=auto]:max-sm:top-auto data-[placement=auto]:max-sm:bottom-4 data-[placement=auto]:max-sm:translate-y-0 data-[placement=bottom]:top-auto data-[placement=bottom]:bottom-4 data-[placement=bottom]:translate-y-0 data-[placement=top]:top-4 data-[placement=top]:translate-y-0 sm:max-w-md rtl:translate-x-1/2 dark:after:bg-white/10",
					className,
				)}
				{...props}
			>
				{children}
				{showCloseButton && (
					<DialogPrimitive.Close
						data-slot="dialog-close"
						render={<CloseButton className="absolute end-4 top-4" />}
					/>
				)}
			</DialogPrimitive.Popup>
		</DialogPortal>
	);
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-header"
			className={cn("flex flex-col gap-3", className)}
			{...props}
		/>
	);
}

function DialogFooter({
	className,
	showCloseButton = false,
	children,
	...props
}: React.ComponentProps<"div"> & {
	showCloseButton?: boolean;
}) {
	return (
		<div
			data-slot="dialog-footer"
			className={cn("flex flex-row items-center justify-end gap-2", className)}
			{...props}
		>
			{children}
			{showCloseButton && (
				<DialogPrimitive.Close
					data-slot="close-button"
					render={<Button variant="outline" />}
				>
					Close
				</DialogPrimitive.Close>
			)}
		</div>
	);
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
	return (
		<DialogPrimitive.Title
			data-slot="dialog-title"
			className={cn("font-medium text-base leading-none", className)}
			{...props}
		/>
	);
}

function DialogDescription({
	className,
	...props
}: DialogPrimitive.Description.Props) {
	return (
		<DialogPrimitive.Description
			data-slot="dialog-description"
			className={cn(
				"text-muted-foreground text-sm leading-[1.43] *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
				className,
			)}
			{...props}
		/>
	);
}

export {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
};
