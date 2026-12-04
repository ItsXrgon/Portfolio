import { Monitor, Settings, XSquare } from "lucide-react";
import { PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";

import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@/components/ui/ContextMenu";
import {
	useTaskbarManagement,
	useWindowManagement,
	useWindowsIds,
} from "@/store/hooks";

// App icons open their own menu and stop this one
export function TaskbarContextMenu({ children }: PropsWithChildren) {
	const { t } = useTranslation();
	const { minimizeAllWindows, closeAllWindows } = useTaskbarManagement();
	const { openWindow: openSettings } = useWindowManagement("settings");
	const hasWindows = useWindowsIds().length > 0;

	return (
		<ContextMenu>
			<ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
			<ContextMenuContent className="w-64">
				<ContextMenuItem
					onSelect={minimizeAllWindows}
					disabled={!hasWindows}
				>
					<Monitor aria-hidden="true" />
					{t("context_menu.show_desktop")}
				</ContextMenuItem>
				<ContextMenuItem
					onSelect={closeAllWindows}
					disabled={!hasWindows}
				>
					<XSquare aria-hidden="true" />
					{t("context_menu.close_all")}
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem onSelect={openSettings}>
					<Settings aria-hidden="true" />
					{t("context_menu.settings")}
				</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	);
}
