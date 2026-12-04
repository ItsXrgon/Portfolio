import {
	Dispatch,
	SetStateAction,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";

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
	localPosition,
	localSize,
	setLocalPosition,
	setLocalSize,
}: {
	window: DesktopWindow;
	theme: WindowTheme;
	localPosition: { x: number; y: number };
	setLocalPosition: Dispatch<SetStateAction<{ x: number; y: number }>>;
	localSize: { width: number; height: number };
	setLocalSize: Dispatch<SetStateAction<{ width: number; height: number }>>;
}) {
	const windowId = window.id;

	const [previousState, setPreviousState] = useState({
		size: window.size,
		position: window.position,
	});

	const { maximizeWindow, unMaximizeWindow } = useWindowManagement(windowId);
	const isMaximized = useMemo(() => window.isMaximized, [window]);

	useEffect(() => {
		if (!isMaximized) {
			setLocalSize(window.size);
			setLocalPosition(window.position);
		}
	}, [
		window.size,
		window.position,
		isMaximized,
		setLocalSize,
		setLocalPosition,
	]);

	const handleMaximize = useCallback(() => {
		setPreviousState({ size: localSize, position: localPosition });
		maximizeWindow();
	}, [localSize, localPosition, maximizeWindow]);

	const handleRestore = useCallback(() => {
		unMaximizeWindow();
		setLocalSize(previousState.size);
		setLocalPosition(previousState.position);
	}, [
		unMaximizeWindow,
		setLocalSize,
		previousState.size,
		previousState.position,
		setLocalPosition,
	]);

	const handleMinMax = useCallback(() => {
		if (isMaximized) {
			handleRestore();
		} else {
			handleMaximize();
		}
	}, [isMaximized, handleMaximize, handleRestore]);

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
						handleMinMax={handleMinMax}
						isMaximized={isMaximized}
					/>
					<Close windowId={windowId} />
				</Flex>
			</Flex>
		</TitleBarContextMenu>
	);
}
