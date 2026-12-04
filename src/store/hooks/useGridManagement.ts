import { useCallback, useMemo } from "react";

import { relocateApp as relocateAppAction } from "../slices/appsSlice";
import { useAppDispatch } from "../store";
import { useApps } from "./useApps";

/**
 * Hook to manage desktop app grid positioning and layout
 *
 * @returns An object containing grid management functions
 */
export function useGridManagement() {
	const dispatch = useAppDispatch();
	const apps = useApps();

	/**
	 * Relocate an app to a new grid position
	 */
	const relocateApp = useCallback(
		(appId: string, position: number) => {
			dispatch(relocateAppAction({ appId, position }));
		},
		[dispatch],
	);

	/**
	 * Get an app by its grid position
	 */
	const getAppByPosition = useCallback(
		(position: number) => {
			return apps.find((app) => !app.folder && app.position === position)
				?.id;
		},
		[apps],
	);

	return useMemo(
		() => ({
			relocateApp,
			getAppByPosition,
		}),
		[relocateApp, getAppByPosition],
	);
}
