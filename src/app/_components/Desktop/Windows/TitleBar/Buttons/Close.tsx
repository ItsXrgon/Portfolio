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
			className="cursor-pointer h-full px-2 transition-colors hover:bg-red-600 hover:text-white active:bg-red-700 active:text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current"
			onClick={handleClose}
		>
			<X size={24} aria-hidden="true" />
		</button>
	);
}
