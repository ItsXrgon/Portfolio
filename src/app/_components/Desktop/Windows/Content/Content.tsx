import dynamic from "next/dynamic";
import { ComponentType } from "react";
import { useTranslation } from "react-i18next";

import { useWindow } from "@/store";

const loading = () => (
	<div className="flex h-full w-full items-center justify-center text-white/70">
		Loading…
	</div>
);

const AppsMap: Record<string, ComponentType<{ appId: string }>> = {
	Curaflow: dynamic(
		() => import("@/app/_components/Apps/Curaflow/Curaflow"),
		{
			loading,
		},
	),
	Github: dynamic(() => import("@/app/_components/Apps/Github/Github"), {
		loading,
	}),
	Settings: dynamic(
		() => import("@/app/_components/Apps/Settings/Settings"),
		{
			loading,
		},
	),
	"Multi Unit Converter": dynamic(
		() => import("@/app/_components/Apps/MUC/MUC"),
		{ loading },
	),
	"Xrbot - Discord Bot": dynamic(
		() => import("@/app/_components/Apps/Xrbot/Xrbot"),
		{ loading },
	),
	"Haskell Chess Game": dynamic(
		() =>
			import("@/app/_components/Apps/HaskellChessGame/HaskellChessGame"),
		{ loading },
	),
	Terminal: dynamic(
		() => import("@/app/_components/Apps/Terminal/Terminal"),
		{
			loading,
		},
	),
	"Virtual Automata": dynamic(
		() => import("@/app/_components/Apps/VirtualAutomata/VirtualAutomata"),
		{ loading },
	),
	"CGM Insights": dynamic(
		() => import("@/app/_components/Apps/CgmInsights/CgmInsights"),
		{ loading },
	),
	"Mini Projects": dynamic(
		() => import("@/app/_components/Apps/Folder/Folder"),
		{ loading },
	),
	"GUC Room Finder": dynamic(
		() => import("@/app/_components/Apps/GucRoomFinder/GucRoomFinder"),
		{ loading },
	),
};

export default function Content({ windowId }: { windowId: string }) {
	const window = useWindow(windowId);
	// RTL applies to app content only; follows the resolved language
	const { i18n } = useTranslation();
	const Component = window ? AppsMap[window.name] : undefined;

	return (
		<div dir={i18n.dir()} className="h-full w-full">
			{Component ? (
				<Component appId={windowId} />
			) : (
				<div className="text-white">This is a default page!</div>
			)}
		</div>
	);
}
