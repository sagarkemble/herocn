"use client";

import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";

export default function AvatarSizeExample() {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Avatar size="sm">
				<AvatarImage src="/images/avatar-demo.svg" alt="@alexmorgan" />
				<AvatarFallback>AM</AvatarFallback>
			</Avatar>
			<Avatar>
				<AvatarImage src="/images/avatar-demo.svg" alt="@alexmorgan" />
				<AvatarFallback>AM</AvatarFallback>
			</Avatar>
			<Avatar size="lg">
				<AvatarImage src="/images/avatar-demo.svg" alt="@alexmorgan" />
				<AvatarFallback>AM</AvatarFallback>
			</Avatar>
		</div>
	);
}
