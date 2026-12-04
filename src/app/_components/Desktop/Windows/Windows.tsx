import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import { useWindowsIds } from "@/store";

import Window from "./Window";

// Minimized windows stay mounted (hidden) to keep app state
export default function Windows() {
	const windowsIds = useWindowsIds();
	// Windows restored on load shouldn't steal focus; newly opened ones should
	const [restoredIds] = useState(() => new Set(windowsIds));

	return (
		<AnimatePresence>
			{windowsIds.map((windowId) => (
				<Window
					windowId={windowId}
					key={windowId}
					autoFocus={!restoredIds.has(windowId)}
				/>
			))}
		</AnimatePresence>
	);
}
