"use client";

import { Flex } from "@/components";

import AppSection from "./AppSection/AppSection";
import SettingsSection from "./SettingsSection/SettingsSection";
import StartSection from "./StartSection";
import { TaskbarContextMenu } from "./TaskbarContextMenu";

export default function Taskbar() {
	return (
		<TaskbarContextMenu>
			<footer className="fixed bottom-0 left-0 z-999 h-16 w-full border-t border-white/10 bg-taskbar-background/85 text-taskbar-text shadow-[0_-4px_24px_rgb(0_0_0/0.25)] backdrop-blur-xl">
				<Flex justify="between" className="h-full w-full px-3 py-1">
					<StartSection />
					<AppSection />
					<SettingsSection />
				</Flex>
			</footer>
		</TaskbarContextMenu>
	);
}
