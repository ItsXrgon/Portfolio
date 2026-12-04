import { Code, Monitor, RefreshCcw, Settings } from "lucide-react";
import { PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";

import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@/components/ui/ContextMenu";
import { useTaskbarManagement, useWindowManagement } from "@/store/hooks";

const SOURCE_URL = "https://github.com/ItsXrgon/Portfolio";

export function DesktopContextMenu({ children }: PropsWithChildren) {
	const { t } = useTranslation();
	const { minimizeAllWindows } = useTaskbarManagement();
	const { openWindow: openSettings } = useWindowManagement("settings");

	return (
		<ContextMenu>
			<ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
			<ContextMenuContent className="w-64">
				<ContextMenuItem onSelect={minimizeAllWindows}>
					<Monitor aria-hidden="true" />
					{t("context_menu.show_desktop")}
				</ContextMenuItem>
				<ContextMenuItem onSelect={openSettings}>
					<Settings aria-hidden="true" />
					{t("context_menu.settings")}
				</ContextMenuItem>
				<ContextMenuItem onSelect={() => window.location.reload()}>
					<RefreshCcw aria-hidden="true" />
					{t("context_menu.refresh")}
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem asChild>
					<a
						href={SOURCE_URL}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Code aria-hidden="true" />
						{t("context_menu.view_source")}
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
				</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	);
}
