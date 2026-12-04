import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, HomeIcon, Info, Palette } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Flex, Label } from "@/components";

import About from "./components/About/About";
import Home from "./components/Home/Home";
import Personalization from "./components/Theme/Personalization";
import TimeAndLanguage from "./components/TimeAndLanguage/TimeAndLanguage";
import "./index.css";

type SettingsTabs = "Home" | "Personalization" | "TimeAndLanguage" | "About";

const settingsTabsMap = {
	Home: <Home />,
	Personalization: <Personalization />,
	TimeAndLanguage: <TimeAndLanguage />,
	About: <About />,
};

const settingsTabsTitles = {
	Home: "settings.home.title",
	Personalization: "settings.personalization.title",
	TimeAndLanguage: "settings.languageAndTime.title",
	About: "settings.about.title",
};

const settingsTabsSubtitles = {
	Home: "settings.home.description",
	Personalization: "settings.personalization.description",
	TimeAndLanguage: "settings.languageAndTime.description",
	About: "settings.about.description",
};

const settingsTabsIcons = {
	Home: <HomeIcon width={32} height={32} />,
	Personalization: <Palette width={32} height={32} />,
	TimeAndLanguage: <CalendarClock width={32} height={32} />,
	About: <Info width={32} height={32} />,
};

export default function Settings() {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState("Home");

	return (
		<Flex
			className="h-full w-full blueprint-scrollbar font-sketchy overflow-hidden"
			style={{
				backgroundColor: "#183153",
				backgroundImage:
					"linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
				backgroundSize: "32px 32px",
			}}
		>
			{/* Tabs sit in a row on top in narrow windows, as a sidebar when wide */}
			<Flex className="h-full w-full flex-col overflow-hidden @xl:flex-row">
				<Flex className="shrink-0 grow-0 gap-2 overflow-x-auto p-2 @xl:w-48 @xl:flex-col @xl:overflow-x-hidden @xl:overflow-y-auto @xl:p-4">
					{Object.keys(settingsTabsMap).map((tab) => (
						<button
							type="button"
							key={tab}
							aria-pressed={activeTab === tab}
							className={`relative shrink-0 cursor-pointer @xl:mb-2 focus-visible:outline-2 focus-visible:outline-blue-300 rounded-lg bg-yellow-100 shadow-lg border-2 border-dashed border-yellow-300 transition-all duration-200 hover:scale-105 hover:shadow-xl ${activeTab === tab ? "after:absolute after:left-2 after:right-2 after:bottom-1 after:h-1 after:bg-blue-400 after:rounded-full after:animate-pulse" : ""}`}
							onClick={() => setActiveTab(tab)}
						>
							<div className="flex flex-col items-center gap-1 px-3 py-2 @xl:py-3">
								<span
									className="text-blue-900"
									aria-hidden="true"
								>
									{settingsTabsIcons[tab as SettingsTabs]}
								</span>
								<Label
									size="md"
									weight="Bold"
									className="whitespace-nowrap text-xs text-blue-900 @xl:text-base"
								>
									{t(settingsTabsTitles[tab as SettingsTabs])}
								</Label>
							</div>
						</button>
					))}
				</Flex>
				<Flex
					isColumn
					gap="4"
					className="min-h-0 w-full flex-1 overflow-y-auto p-3 @xl:p-4"
				>
					<Flex isColumn gap="1">
						<Label
							size="2xl"
							weight="Bold"
							className=" text-blue-100"
						>
							<div className="tinylytics_hits"></div>
							{t(settingsTabsTitles[activeTab as SettingsTabs])}
						</Label>
						<Label
							size="lg"
							weight="Medium"
							className=" text-blue-200"
						>
							{t(
								settingsTabsSubtitles[
									activeTab as SettingsTabs
								],
							)}
						</Label>
					</Flex>
					<hr className="border-blue-300 border-dashed" />
					<AnimatePresence mode="wait">
						<motion.div
							key={activeTab}
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -16 }}
							transition={{ duration: 0.2, ease: "easeOut" }}
							className="rounded-xl bg-white/90 p-3 @lg:p-6 shadow-xl border-2 border-dashed border-blue-300"
						>
							{settingsTabsMap[activeTab as SettingsTabs]}
						</motion.div>
					</AnimatePresence>
				</Flex>
			</Flex>
		</Flex>
	);
}
