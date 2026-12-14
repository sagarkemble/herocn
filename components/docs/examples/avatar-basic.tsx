"use client";

import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";

export default function AvatarBasic() {
	return (
		<Avatar>
			<AvatarImage src="/images/avatar-demo.svg" alt="@alexmorgan" />
			<AvatarFallback>AM</AvatarFallback>
		</Avatar>
	);
}
