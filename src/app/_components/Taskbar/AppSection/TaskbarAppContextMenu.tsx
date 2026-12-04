"use client";

import { Pin, PinOff, X } from "lucide-react";
import { PropsWithChildren, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { AppIcon } from "@/components/AppIcon";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/DropDownMenu";
import {
	useTaskbarApp,
	useTaskbarAppManagement,
	useWindow,
	useWindowManagement,
} from "@/store";

const LONG_PRESS_MS = 500;

export function TaskbarAppContextMenu({
	children,
	appId,
}: PropsWithChildren<{ appId: string }>) {
	const { t } = useTranslation();

	const isWindowOpen = !!useWindow(appId);
	const app = useTaskbarApp(appId);
	const [open, setOpen] = useState(false);
	const press = useRef<{
		timer?: ReturnType<typeof setTimeout>;
		x: number;
		y: number;
		fired: boolean;
	}>({ x: 0, y: 0, fired: false });
	const { pinToTaskbar, unpinFromTaskbar } = useTaskbarAppManagement(appId);
	const { openWindow, closeWindow } = useWindowManagement(appId);

	const cancelPress = () => clearTimeout(press.current.timer);

	if (!app) {
		return null;
	}

	return (
		<DropdownMenu open={open} onOpenChange={setOpen}>
			<DropdownMenuTrigger
				asChild
				onPointerDown={(e) => {
					press.current.fired = false;
					if (e.pointerType === "touch") {
						press.current.x = e.clientX;
						press.current.y = e.clientY;
						press.current.timer = setTimeout(() => {
							press.current.fired = true;
							setOpen(true);
						}, LONG_PRESS_MS);
					}
					// Stops Radix opening the menu on a plain click
					e.preventDefault();
				}}
				onPointerMove={(e) => {
					const { x, y } = press.current;
					if (Math.hypot(e.clientX - x, e.clientY - y) > 8)
						cancelPress();
				}}
				onPointerUp={cancelPress}
				onPointerCancel={cancelPress}
				// A long-press shouldn't also trigger the icon's click
				onClickCapture={(e) => {
					if (press.current.fired) e.stopPropagation();
				}}
				onContextMenu={(e) => {
					e.preventDefault();
					setOpen(true);
				}}
			>
				{children}
			</DropdownMenuTrigger>
			<DropdownMenuContent sideOffset={10} className="w-64">
				{isWindowOpen ? (
					<DropdownMenuItem onSelect={closeWindow}>
						<X aria-hidden="true" />
						{t("context_menu.close_app", { name: app.name })}
					</DropdownMenuItem>
				) : (
					<DropdownMenuItem onSelect={openWindow}>
						<AppIcon
							icon={app.icon}
							width={20}
							height={20}
							alt=""
						/>
						{t("context_menu.open_app", { name: app.name })}
					</DropdownMenuItem>
				)}
				{app.pinned ? (
					<DropdownMenuItem onSelect={unpinFromTaskbar}>
						<PinOff aria-hidden="true" />
						{t("context_menu.unpin_from_taskbar")}
					</DropdownMenuItem>
				) : (
					<DropdownMenuItem onSelect={pinToTaskbar}>
						<Pin aria-hidden="true" />
						{t("context_menu.pin_to_taskbar")}
					</DropdownMenuItem>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
