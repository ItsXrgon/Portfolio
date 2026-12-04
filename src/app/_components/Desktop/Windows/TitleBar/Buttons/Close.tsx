"use client";

import { X } from "lucide-react";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import { useWindowManagement } from "@/store";

export default function Close({ windowId }: { windowId: string }) {
	const { t } = useTranslation();
	const { closeWindow } = useWindowManagement(windowId);

	const handleClose = useCallback(() => {
		closeWindow();
	}, [closeWindow]);

	return (
		<button
			type="button"
			aria-label={t("context_menu.close")}
			className="cursor-pointer h-full px-2 text-window-header-icon-default hover:bg-red-700/90 hover:backdrop-blur-md active:bg-red-500/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
			onClick={handleClose}
		>
			<X size={24} aria-hidden="true" />
		</button>
	);
}
