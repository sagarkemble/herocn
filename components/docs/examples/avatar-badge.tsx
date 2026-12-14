"use client";

import {
	Avatar,
	AvatarBadge,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";

export default function AvatarWithBadge() {
	const positions = [
		"bottom-end",
		"bottom-start",
		"top-end",
		"top-start",
	] as const;
	const variants = [
		"default",
		"primary",
		"success",
		"warning",
		"destructive",
	] as const;
	return (
		<div className="flex flex-wrap items-center justify-center gap-2">
			{variants.map((variant, index) => (
				<Avatar key={`avatar-badge-variant-${variant}`}>
					<AvatarImage src="/images/avatar-demo.svg" alt="@alexmorgan" />
					<AvatarFallback>AM</AvatarFallback>
					<AvatarBadge position={positions[index % 4]} variant={variant}>
						{index + 1}
					</AvatarBadge>
				</Avatar>
			))}
		</div>
	);
}
