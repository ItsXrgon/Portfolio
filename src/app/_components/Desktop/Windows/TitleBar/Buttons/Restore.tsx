"use client";

import { Maximize, Minimize } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Restore({
	isMaximized,
	handleMinMax,
}: {
	isMaximized: boolean;
	handleMinMax: () => void;
}) {
	const { t } = useTranslation();

	return (
		<button
			type="button"
			aria-label={t(
				isMaximized ? "context_menu.restore" : "context_menu.maximize",
			)}
			className="cursor-pointer h-full px-2 transition-colors hover:bg-current/15 active:bg-current/25 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current"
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
