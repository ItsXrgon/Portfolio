"use client";

import { Globe2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/DropDownMenu";
import i18n, { languageOptions } from "@/i18n";

import { taskbarButton } from "../taskbarButton";

export default function LanguageSelector() {
	const { t } = useTranslation();

	function handleLanguageChange(selectedOption: string) {
		i18n.changeLanguage(selectedOption);
		document.documentElement.lang = selectedOption;
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					className={taskbarButton}
					aria-label={t("settings.select_language")}
				>
					<Globe2 className="size-6" aria-hidden="true" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent sideOffset={10} className="w-56">
				<DropdownMenuLabel>
					{t("settings.select_language")}
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuRadioGroup
					value={i18n.language}
					onValueChange={handleLanguageChange}
				>
					{languageOptions.map((option) => (
						<DropdownMenuRadioItem
							value={option.value}
							key={option.value}
						>
							{option.label}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
