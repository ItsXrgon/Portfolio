import { useEffect, useState } from "react";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
	Label,
} from "@/components";
import { Button } from "@/components/ui/Button";
import { formatLocaleDate, formatLocaleTime } from "@/lib/formatting/date";

import { taskbarButton } from "../../taskbarButton";
import ClockPopup from "./ClockPopup";

export default function Clock() {
	const [time, setTime] = useState(new Date());

	useEffect(() => {
		const interval = setInterval(() => {
			setTime(new Date());
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button className={`${taskbarButton} flex flex-col gap-0.5`}>
					<Label size="md" weight="Medium">
						{formatLocaleTime(time)}
					</Label>
					<Label size="md" weight="Medium">
						{formatLocaleDate(time)}
					</Label>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				sideOffset={10}
				className="h-80 w-80 origin-bottom"
			>
				<ClockPopup time={time} />
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
