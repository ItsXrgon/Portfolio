import { useCallback, useMemo } from "react";

import { reorderTaskbar } from "../slices/taskbarSlice";
import { minimizeAllWindows as minimizeAll } from "../slices/windowsSlice/slice";
import { useAppDispatch } from "../store";
import { closeAllApps } from "../thunks";

/**
 * Hook to manage taskbar-wide operations
 *
 * @returns An object containing taskbar management functions
 */
export function useTaskbarManagement() {
	const dispatch = useAppDispatch();

	/**
	 * Reorder apps in the taskbar
	 */
	const reorderTaskbarApps = useCallback(
		(oldIndex: number, newIndex: number) => {
			dispatch(reorderTaskbar({ oldIndex, newIndex }));
		},
		[dispatch],
	);

	/**
	 * Minimize every window ("Show desktop")
	 */
	const minimizeAllWindows = useCallback(() => {
		dispatch(minimizeAll());
	}, [dispatch]);

	/**
	 * Close every open window
	 */
	const closeAllWindows = useCallback(() => {
		dispatch(closeAllApps());
	}, [dispatch]);

	return useMemo(
		() => ({
			reorderTaskbarApps,
			minimizeAllWindows,
			closeAllWindows,
		}),
		[reorderTaskbarApps, minimizeAllWindows, closeAllWindows],
	);
}
