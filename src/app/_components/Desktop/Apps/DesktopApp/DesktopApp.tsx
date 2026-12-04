import { useDraggable } from "@dnd-kit/core";
import { CSS, Transform } from "@dnd-kit/utilities";
import {
	KeyboardEvent,
	PointerEvent,
	useCallback,
	useMemo,
	useRef,
} from "react";

import { Flex, Label } from "@/components";
import { AppIcon } from "@/components/AppIcon";
import { cn } from "@/lib/utils";
import { useApp, useWindow, useWindowManagement } from "@/store/hooks";

/**
 * Represents a desktop app that can be dragged and dropped.
 * It displays the app's icon and name, and handles double-clicks to open the app.
 */
export default function DesktopApp({ appId }: { appId: string }) {
	const { openWindow, unMinimizeWindow } = useWindowManagement(appId);
	const app = useApp(appId);
	const isWindowOpen = !!useWindow(appId);

	const { setNodeRef, isDragging, attributes, listeners, transform } =
		useDraggable({
			id: appId,
			attributes: {
				role: "button",
			},
		});

	const style = useMemo(
		() => ({
			transform: CSS.Transform.toString({
				...transform,
				scaleX: 1,
				scaleY: 1,
			} as Transform),
		}),
		[transform],
	);

	const onDoubleClick = useCallback(() => {
		if (isWindowOpen) {
			unMinimizeWindow();
		} else {
			openWindow();
		}
	}, [isWindowOpen, unMinimizeWindow, openWindow]);

	// Enter opens; other keys (Space starts a keyboard move) go to dnd-kit
	const onKeyDown = useCallback(
		(e: KeyboardEvent<HTMLElement>) => {
			if (e.key === "Enter") {
				e.preventDefault();
				onDoubleClick();
				return;
			}
			listeners?.onKeyDown?.(e);
		},
		[listeners, onDoubleClick],
	);

	// Touch: a tap (not a drag) opens, since double-tap is unreliable on phones
	const touchStart = useRef<{ x: number; y: number } | null>(null);
	const onPointerDown = useCallback(
		(e: PointerEvent<HTMLElement>) => {
			touchStart.current =
				e.pointerType === "touch"
					? { x: e.clientX, y: e.clientY }
					: null;
			listeners?.onPointerDown?.(e);
		},
		[listeners],
	);
	const onPointerUp = useCallback(
		(e: PointerEvent<HTMLElement>) => {
			const start = touchStart.current;
			touchStart.current = null;
			if (
				start &&
				Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8
			) {
				onDoubleClick();
			}
		},
		[onDoubleClick],
	);

	if (!app) {
		return null;
	}

	return (
		<Flex
			ref={setNodeRef}
			onDoubleClick={onDoubleClick}
			style={style}
			isColumn
			align="center"
			justify="start"
			gap="2"
			className={cn(
				"h-[90%] shrink-0 grow-0 w-[90%] px-2 py-4 text-desktop-app-text cursor-pointer",
				"focus-visible:outline-2 focus-visible:outline-white",
				"hover:bg-white/60 hover:backdrop-blur-md rounded-sm hover:text-desktop-app-hover-text",
				{ "opacity-70 bg-desktop-app-drag-background ": isDragging },
			)}
			{...attributes}
			{...listeners}
			onKeyDown={onKeyDown}
			onPointerDown={onPointerDown}
			onPointerUp={onPointerUp}
		>
			<AppIcon icon={app.icon} width={48} height={48} alt="" />
			<Label
				size="sm"
				weight="Normal"
				className="text-center text-desktop-text"
			>
				{app.name}
			</Label>
		</Flex>
	);
}
