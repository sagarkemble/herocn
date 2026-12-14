"use client";

import { PlusIcon } from "lucide-react";
import {
	Avatar,
	AvatarBadge,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";

export default function AvatarBadgeIconExample() {
	return (
		<Avatar>
			<AvatarImage src="/images/avatar-demo.svg" alt="@alexmorgan" />
			<AvatarFallback>AM</AvatarFallback>
			<AvatarBadge variant="primary">
				<PlusIcon />
			</AvatarBadge>
		</Avatar>
	);
}
