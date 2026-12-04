import { Settings } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";
import { useWindowManagement } from "@/store";

import { taskbarButton } from "../taskbarButton";

export default function SettingsButton() {
	const { t } = useTranslation();
	const { openWindow } = useWindowManagement("settings");

	return (
		<Button
			className={taskbarButton}
			onClick={openWindow}
			aria-label={t("context_menu.settings")}
		>
			<Settings className="size-6" aria-hidden="true" />
		</Button>
	);
}
