import dynamic from "next/dynamic";
import { ComponentType } from "react";
import { useTranslation } from "react-i18next";

const loading = () => (
	<div className="flex h-full w-full items-center justify-center text-white/70">
		Loading…
	</div>
);

const AppsMap: Record<string, ComponentType<{ appId: string }>> = {
	Curaflow: dynamic(() => import("@/app/_components/Apps/Curaflow"), {
		loading,
	}),
	Github: dynamic(() => import("@/app/_components/Apps/Github"), {
		loading,
	}),
	Settings: dynamic(() => import("@/app/_components/Apps/Settings"), {
		loading,
	}),
	"Multi Unit Converter": dynamic(
		() => import("@/app/_components/Apps/MUC"),
		{ loading },
	),
	"Xrbot - Discord Bot": dynamic(
		() => import("@/app/_components/Apps/Xrbot"),
		{ loading },
	),
	"Haskell Chess Game": dynamic(
		() => import("@/app/_components/Apps/HaskellChessGame"),
		{ loading },
	),
	Terminal: dynamic(() => import("@/app/_components/Apps/Terminal"), {
		loading,
	}),
	"Virtual Automata": dynamic(
		() => import("@/app/_components/Apps/VirtualAutomata"),
		{ loading },
	),
	"CGM Insights": dynamic(
		() => import("@/app/_components/Apps/CgmInsights"),
		{ loading },
	),
	"Mini Projects": dynamic(() => import("@/app/_components/Apps/Folder"), {
		loading,
	}),
	"GUC Room Finder": dynamic(
		() => import("@/app/_components/Apps/GucRoomFinder"),
		{ loading },
	),
};

export default function Content({
	name,
	windowId,
}: {
	name: string;
	windowId: string;
}) {
	// RTL applies to app content only; follows the resolved language
	const { i18n } = useTranslation();
	const Component = AppsMap[name];

	return (
		// @container: apps size to the window, not the viewport
		<div
			dir={i18n.dir()}
			className="@container h-full w-full wrap-break-word"
		>
			{Component ? (
				<Component appId={windowId} />
			) : (
				<div className="text-white">This is a default page!</div>
			)}
		</div>
	);
}
