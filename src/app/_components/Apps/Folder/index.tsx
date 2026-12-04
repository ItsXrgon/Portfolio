import { useTranslation } from "react-i18next";

import { Label } from "@/components";
import { AppIcon } from "@/components/AppIcon";
import { useApp, useApps, useWindow, useWindowManagement } from "@/store";

function FolderItem({ appId }: { appId: string }) {
	const app = useApp(appId);
	const isOpen = !!useWindow(appId);
	const { openWindow, unMinimizeWindow } = useWindowManagement(appId);

	if (!app) return null;

	return (
		<li>
			<button
				type="button"
				onClick={isOpen ? unMinimizeWindow : openWindow}
				className="flex w-full flex-col items-center gap-2 rounded-md border border-transparent p-3 text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-sky-600"
			>
				<AppIcon icon={app.icon} width={48} height={48} alt="" />
				<span className="text-center text-sm">{app.name}</span>
			</button>
		</li>
	);
}

/**
 * Window content for a folder app: lists the apps whose `folder` is this app.
 */
export default function Folder({ appId }: { appId: string }) {
	const { t } = useTranslation();
	const folder = useApp(appId);
	const apps = useApps().filter((app) => app.folder === appId);

	return (
		<div className="h-full w-full overflow-y-auto rounded-lg bg-slate-50 p-4 sm:p-6">
			<Label
				as="h1"
				size="lg"
				weight="SemiBold"
				className="mb-4 block text-slate-900"
			>
				{folder?.name}
			</Label>
			{apps.length ? (
				<ul
					aria-label={t("folder.apps_in", { name: folder?.name })}
					className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-2"
				>
					{apps.map((app) => (
						<FolderItem key={app.id} appId={app.id} />
					))}
				</ul>
			) : (
				<Label as="p" className="text-slate-600">
					{t("folder.empty")}
				</Label>
			)}
		</div>
	);
}
