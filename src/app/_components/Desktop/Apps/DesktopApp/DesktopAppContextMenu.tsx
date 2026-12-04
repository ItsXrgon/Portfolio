"use client";

import { Pin, PinOff, X } from "lucide-react";
import { PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";

import { AppIcon } from "@/components/AppIcon";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuTrigger,
} from "@/components/ui/ContextMenu";
import {
	useApp,
	useTaskbarApp,
	useTaskbarAppManagement,
	useWindow,
	useWindowManagement,
} from "@/store/hooks";

export function DesktopAppContextMenu({
	children,
	appId,
}: PropsWithChildren<{ appId: string }>) {
	const { t } = useTranslation();

	const { openWindow, closeWindow } = useWindowManagement(appId);
	const { pinToTaskbar, unpinFromTaskbar } = useTaskbarAppManagement(appId);

	const app = useApp(appId);
	const isPinned = useTaskbarApp(appId)?.pinned;
	const isWindowOpen = !!useWindow(appId);

	if (!app) {
		return null;
	}

	return (
		<ContextMenu>
			<ContextMenuTrigger>{children}</ContextMenuTrigger>
			<ContextMenuContent className="w-64">
				{isWindowOpen ? (
					<ContextMenuItem onSelect={closeWindow}>
						<X aria-hidden="true" />
						{t("context_menu.close_app", { name: app.name })}
					</ContextMenuItem>
				) : (
					<ContextMenuItem onSelect={openWindow}>
						<AppIcon
							icon={app.icon}
							width={20}
							height={20}
							alt=""
						/>
						{t("context_menu.open_app", { name: app.name })}
					</ContextMenuItem>
				)}
				{isPinned ? (
					<ContextMenuItem onSelect={unpinFromTaskbar}>
						<PinOff aria-hidden="true" />
						{t("context_menu.unpin_from_taskbar")}
					</ContextMenuItem>
				) : (
					<ContextMenuItem onSelect={pinToTaskbar}>
						<Pin aria-hidden="true" />
						{t("context_menu.pin_to_taskbar")}
					</ContextMenuItem>
				)}
			</ContextMenuContent>
		</ContextMenu>
	);
}
