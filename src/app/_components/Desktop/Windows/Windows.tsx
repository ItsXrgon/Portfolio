import { useWindowsIds } from "@/store";

import Window from "./Window";

// Minimized windows stay mounted (hidden) to keep app state
export default function Windows() {
	const windowsIds = useWindowsIds();

	return windowsIds.map((windowId) => (
		<Window windowId={windowId} key={windowId} />
	));
}
