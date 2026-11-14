import { useCallback, useMemo } from "react";

import { reorderTaskbar } from "../slices/taskbarSlice";
import { useAppDispatch } from "../store";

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

	return useMemo(
		() => ({
			reorderTaskbarApps,
		}),
		[reorderTaskbarApps],
	);
}
