import { useDroppable } from "@dnd-kit/core";

import { useGridManagement } from "@/store";

import DesktopApp from "./DesktopApp/DesktopApp";
import { DesktopAppContextMenu } from "./DesktopApp/DesktopAppContextMenu";

/**
 * Represents a slot in the desktop grid where an app can be placed.
 * If an app is present, it renders the app with its context menu.
 * Empty slots fall through to the desktop context menu around the grid.
 */
export default function DesktopGridSlot({ position }: { position: number }) {
	const { getAppByPosition } = useGridManagement();
	const appId = getAppByPosition(position);

	const { setNodeRef } = useDroppable({
		id: position,
		data: {
			type: "desktop-grid-slot",
		},
	});

	if (!appId) {
		return <div ref={setNodeRef} className="h-full w-full" />;
	}

	return (
		<DesktopAppContextMenu appId={appId}>
			<DesktopApp appId={appId} />
		</DesktopAppContextMenu>
	);
}
