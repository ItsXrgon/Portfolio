"use client";

import { Maximize, Minimize } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { useWindow } from "@/store";

export default function Restore({
	windowId,
	handleMinMax,
}: {
	windowId: string;
	handleMinMax: () => void;
}) {
	const { t } = useTranslation();
	const window = useWindow(windowId)!;
	const isMaximized = useMemo(() => window.isMaximized, [window]);

	return (
		<button
			type="button"
			aria-label={t(
				isMaximized ? "context_menu.restore" : "context_menu.maximize",
			)}
			className="cursor-pointer h-full px-2 text-window-header-icon-default hover:bg-white/60 hover:backdrop-blur-md active:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
			onClick={handleMinMax}
		>
			{isMaximized ? (
				<Minimize size={24} aria-hidden="true" />
			) : (
				<Maximize size={24} aria-hidden="true" />
			)}
		</button>
	);
}
