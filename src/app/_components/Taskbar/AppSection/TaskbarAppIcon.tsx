import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo } from "react";

import { Flex } from "@/components";
import { AppIcon } from "@/components/AppIcon";
import { useTaskbarApp, useWindow, useWindowManagement } from "@/store/hooks";

import { TaskbarAppContextMenu } from "./TaskbarAppContextMenu";
import { useTaskbarAppAnimation } from "./useTaskbarAppAnimation";

const hoverSpring = { type: "spring", stiffness: 500, damping: 30 } as const;

export function TaskbarAppIcon({ appId }: { appId: string }) {
	const { openWindow, minimizeWindow, unMinimizeWindow } =
		useWindowManagement(appId);
	const window = useWindow(appId);
	const taskbarApp = useTaskbarApp(appId);
	const isWindowOpen = !!window;
	const isMinimized = !!window?.isMinimized;

	const animateProps = useTaskbarAppAnimation(isWindowOpen, isMinimized);

	const onAppIconClick = useCallback(() => {
		if (isWindowOpen) {
			if (isMinimized) {
				unMinimizeWindow();
			} else {
				minimizeWindow();
			}
		} else {
			openWindow();
		}
	}, [
		isWindowOpen,
		isMinimized,
		unMinimizeWindow,
		minimizeWindow,
		openWindow,
	]);

	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({
			id: appId,
			attributes: {
				role: "button",
				tabIndex: 0,
			},
		});

	const style = useMemo(() => {
		return {
			transform: CSS.Transform.toString(transform),
			transition,
		};
	}, [transform, transition]);

	if (!taskbarApp) {
		return null;
	}

	const state = !isWindowOpen ? "" : isMinimized ? ", minimized" : ", open";

	return (
		<TaskbarAppContextMenu appId={appId}>
			<Flex
				key={appId}
				ref={setNodeRef}
				id={`taskbar-app-${appId}`}
				style={style}
				{...listeners}
				{...attributes}
				onClick={() => onAppIconClick()}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						onAppIconClick();
					}
				}}
				aria-label={`${taskbarApp.name}${state}`}
				isColumn
				align="center"
				gap="1"
				className="group relative cursor-pointer items-center rounded-md px-1.5 py-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
			>
				<AnimatePresence>
					{!isMinimized && isWindowOpen && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.18 }}
							className="absolute inset-0 z-0 rounded-md border border-white/10 bg-white/10"
						/>
					)}
				</AnimatePresence>
				{/* Pops in when the app is added to the taskbar */}
				<motion.div
					initial={{ scale: 0.4, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ type: "spring", stiffness: 500, damping: 28 }}
					className="z-10 flex"
				>
					<motion.div
						key={
							isWindowOpen && !isMinimized
								? `open-${appId}`
								: isMinimized
									? `minimized-${appId}`
									: `closed-${appId}`
						}
						initial={{ scale: 1, y: 0 }}
						animate={animateProps}
						transition={{
							duration: 0.38,
							times: [0, 0.3, 0.7, 1],
							type: "tween",
							ease: "easeInOut",
						}}
						whileHover={{ y: -3, transition: hoverSpring }}
						whileTap={{ scale: 0.88, transition: hoverSpring }}
						className="flex"
					>
						<AppIcon
							icon={taskbarApp.icon}
							width={40}
							height={40}
							alt=""
						/>
					</motion.div>
				</motion.div>
				<AnimatePresence>
					{isWindowOpen && (
						<motion.div
							initial={{ width: 0, opacity: 0 }}
							animate={{
								width: isMinimized ? 12 : 24,
								backgroundColor: isMinimized
									? "var(--taskbar-indicator-minimised)"
									: "var(--taskbar-indicator-open)",
								opacity: 1,
							}}
							exit={{ width: 0, opacity: 0 }}
							transition={{
								type: "spring",
								stiffness: 300,
								damping: 25,
							}}
							className="absolute left-1/2 -translate-x-1/2"
							style={{
								height: 4,
								borderRadius: 2,
								bottom: -2,
							}}
						/>
					)}
				</AnimatePresence>
			</Flex>
		</TaskbarAppContextMenu>
	);
}
