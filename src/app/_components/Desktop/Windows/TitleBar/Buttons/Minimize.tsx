"use client";

import { Minus } from "lucide-react";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import { useWindowManagement } from "@/store";

export default function Minimize({ windowId }: { windowId: string }) {
	const { t } = useTranslation();
	const { minimizeWindow } = useWindowManagement(windowId);

	const handleMinimize = useCallback(() => {
		minimizeWindow();
	}, [minimizeWindow]);

	return (
		<button
			type="button"
			aria-label={t("context_menu.minimize")}
			onClick={handleMinimize}
			className="cursor-pointer h-full px-2 text-window-header-icon-default hover:bg-white/60 hover:backdrop-blur-md active:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
		>
			<Minus size={24} aria-hidden="true" />
		</button>
	);
}
