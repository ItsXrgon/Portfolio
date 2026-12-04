import { Flex, Label } from "@/components";
import { AppIcon } from "@/components/AppIcon";
import { cn } from "@/lib/utils";
import { useWindowManagement } from "@/store";
import { DesktopWindow } from "@/store/types";

import { WindowTheme } from "../windowThemes";
import Close from "./Buttons/Close";
import Minimize from "./Buttons/Minimize";
import Restore from "./Buttons/Restore";
import { TitleBarContextMenu } from "./TitleBarContextMenu";

export default function TitleBar({
	window,
	theme,
}: {
	window: DesktopWindow;
	theme: WindowTheme;
}) {
	const windowId = window.id;
	const isMaximized = window.isMaximized;
	const { toggleMinMax } = useWindowManagement(windowId);

	return (
		<TitleBarContextMenu appId={window.id}>
			<Flex
				align="center"
				justify="between"
				className={cn(
					"dragHandle h-9 shrink-0 overflow-hidden relative",
					theme.light ? "text-white" : "text-slate-900",
				)}
			>
				<AppIcon
					icon={window.icon}
					width={32}
					height={32}
					alt=""
					className="ml-1"
					onContextMenu={(e) => e.stopPropagation()}
				/>
				<Label
					id={`window-title-${windowId}`}
					className="min-w-0 flex-1 truncate px-2 text-center"
				>
					{window.name}
				</Label>
				<Flex
					align="center"
					className="h-full"
					onContextMenu={(e) => e.stopPropagation()}
				>
					<Minimize windowId={windowId} />
					<Restore
						handleMinMax={toggleMinMax}
						isMaximized={isMaximized}
					/>
					<Close windowId={windowId} />
				</Flex>
			</Flex>
		</TitleBarContextMenu>
	);
}
