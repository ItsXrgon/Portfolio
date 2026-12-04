import { Maximize, Minimize, Minus, X } from "lucide-react";
import { PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";

import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@/components/ui/ContextMenu";
import { useWindow, useWindowManagement } from "@/store/hooks";

export function TitleBarContextMenu({
	children,
	appId,
}: PropsWithChildren<{ appId: string }>) {
	const { t } = useTranslation();

	const window = useWindow(appId);
	const { minimizeWindow, closeWindow, toggleMinMax } =
		useWindowManagement(appId);

	// Closing windows keep rendering while they animate out
	if (!window) {
		return children;
	}

	return (
		<ContextMenu>
			<ContextMenuTrigger>{children}</ContextMenuTrigger>
			<ContextMenuContent className="w-64">
				<ContextMenuItem onSelect={toggleMinMax}>
					{window.isMaximized ? (
						<Minimize aria-hidden="true" />
					) : (
						<Maximize aria-hidden="true" />
					)}
					{t(
						window.isMaximized
							? "context_menu.restore"
							: "context_menu.maximize",
					)}
				</ContextMenuItem>
				<ContextMenuItem onSelect={minimizeWindow}>
					<Minus aria-hidden="true" />
					{t("context_menu.minimize")}
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem onSelect={closeWindow}>
					<X aria-hidden="true" />
					{t("context_menu.close")}
				</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	);
}
