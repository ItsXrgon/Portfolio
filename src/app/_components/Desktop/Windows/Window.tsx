"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DraggableData, Rnd, RndResizeCallback } from "react-rnd";

import { cn } from "@/lib/utils";
import { useWindow, useWindowManagement } from "@/store";

import Content from "./Content/Content";
import TitleBar from "./TitleBar/TitleBar";
import { useResponsiveWindow } from "./useResponsiveWindow";
import { getWindowTheme } from "./windowThemes";

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

const windowVariants = {
	open: { opacity: 1, scale: 1, y: 0, transition: spring },
	minimized: { opacity: 0, scale: 0.6, y: 160, transition: spring },
	closed: { opacity: 0, scale: 0.9, y: 16, transition: { duration: 0.15 } },
};

export default function Window({
	windowId,
	autoFocus = false,
}: {
	windowId: string;
	autoFocus?: boolean;
}) {
	// Keep the last state so the window can animate out after it's closed
	const stored = useWindow(windowId);
	const [snapshot, setSnapshot] = useState(stored!);
	if (stored && stored !== snapshot) setSnapshot(stored);
	const window = stored ?? snapshot;
	const theme = getWindowTheme(window.id);

	const [dragging, setDragging] = useState(false);
	const [resizing, setResizing] = useState(false);
	const [localSize, setLocalSize] = useState(window.size);
	const [localPosition, setLocalPosition] = useState(window.position);
	const rndRef = useRef<Rnd>(null);
	const dialogRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (autoFocus) dialogRef.current?.focus({ preventScroll: true });
	}, [autoFocus]);

	const { bringToFront, relocateWindow } = useWindowManagement(windowId);
	const isMaximized = useMemo(() => window.isMaximized, [window]);
	const isMinimized = useMemo(() => window.isMinimized, [window]);
	// Hidden only once the minimize animation ends; shown as soon as it's restored
	const [hidden, setHidden] = useState(isMinimized);
	if (hidden && !isMinimized) setHidden(false);

	const { responsiveConfig } = useResponsiveWindow({
		windowId,
		localPosition,
		localSize,
		setLocalPosition,
		setLocalSize,
	});

	// Re-sync local state when the stored geometry changes (adjust during render)
	const [synced, setSynced] = useState({
		size: window.size,
		position: window.position,
		isMaximized,
	});
	if (
		synced.size !== window.size ||
		synced.position !== window.position ||
		synced.isMaximized !== isMaximized
	) {
		setSynced({
			size: window.size,
			position: window.position,
			isMaximized,
		});
		if (!isMaximized) {
			setLocalSize(window.size);
			setLocalPosition(window.position);
		}
	}

	const onDragStart = useCallback(() => {
		setDragging(true);
		bringToFront();
	}, [bringToFront]);

	const onDrag = useCallback((_: unknown, { x, y }: DraggableData) => {
		setLocalPosition({ x, y });
	}, []);

	const onDragStop = useCallback(() => {
		bringToFront();
		setDragging(false);
		relocateWindow(localPosition, localSize);
	}, [bringToFront, relocateWindow, localPosition, localSize]);

	const onResize: RndResizeCallback = useCallback(
		(_, __, ref: HTMLElement) => {
			setLocalSize({
				width: ref.offsetWidth,
				height: ref.offsetHeight,
			});
		},
		[],
	);

	const onResizeStart = useCallback(() => setResizing(true), []);

	const onResizeStop = useCallback(() => {
		setResizing(false);
		relocateWindow(localPosition, localSize);
	}, [localPosition, localSize, relocateWindow]);

	return (
		<Rnd
			ref={rndRef}
			style={{
				zIndex: dragging ? 998 : window.zIndex,
				pointerEvents: isMinimized ? "none" : undefined,
				// Animate maximize/restore, not live drags or resizes
				transition:
					dragging || resizing
						? "none"
						: "transform 220ms ease, width 220ms ease, height 220ms ease",
			}}
			size={isMaximized ? { width: "100%", height: "100%" } : localSize}
			position={isMaximized ? { x: 0, y: 0 } : localPosition}
			onMouseDown={bringToFront}
			onDragStart={onDragStart}
			onDrag={onDrag}
			onDragStop={onDragStop}
			dragHandleClassName="dragHandle"
			enableResizing={!isMaximized && !isMinimized}
			minHeight={responsiveConfig.MIN_SIZE.height}
			minWidth={responsiveConfig.MIN_SIZE.width}
			bounds={"parent"}
			onResizeStart={onResizeStart}
			onResize={onResize}
			onResizeStop={onResizeStop}
			key={window.id}
			disableDragging={isMaximized}
		>
			<motion.div
				ref={dialogRef}
				role="dialog"
				aria-labelledby={`window-title-${window.id}`}
				tabIndex={-1}
				className={cn(
					"flex h-full w-full flex-col overflow-hidden outline-none shadow-2xl ring-1 ring-black/20",
					{ "rounded-lg": !isMaximized },
				)}
				style={{
					background: theme.header,
					transformOrigin: "50% 100%",
					visibility: hidden ? "hidden" : undefined,
				}}
				variants={windowVariants}
				initial={autoFocus ? "closed" : false}
				animate={isMinimized ? "minimized" : "open"}
				exit="closed"
				onAnimationComplete={(name) => {
					if (name === "minimized") setHidden(true);
				}}
			>
				<TitleBar
					window={window}
					theme={theme}
					localPosition={localPosition}
					localSize={localSize}
					setLocalPosition={setLocalPosition}
					setLocalSize={setLocalSize}
				/>
				<div className="min-h-0 flex-1 bg-white">
					<Content name={window.name} windowId={window.id} />
				</div>
			</motion.div>
		</Rnd>
	);
}
