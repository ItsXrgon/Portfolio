import { initialApps } from "./data";
import { AppsState } from "./types";

/**
 * Reconcile persisted apps with the apps defined in code: new apps are added,
 * removed ones dropped, and only the user's desktop position is kept.
 */
export function syncWithInitialApps(persisted: AppsState): AppsState {
	// Apps inside a folder don't occupy a desktop slot
	const taken = new Set(
		Object.keys(initialApps)
			.filter((id) => persisted[id] && !initialApps[id]!.folder)
			.map((id) => persisted[id]!.position),
	);
	let next = 0;
	const freePosition = () => {
		while (taken.has(next)) next++;
		taken.add(next);
		return next;
	};

	const synced: AppsState = {};
	for (const [id, app] of Object.entries(initialApps)) {
		const saved = persisted[id];
		if (saved) {
			synced[id] = { ...app, position: saved.position };
		} else if (app.folder) {
			synced[id] = { ...app };
		} else {
			const position = taken.has(app.position)
				? freePosition()
				: app.position;
			taken.add(position);
			synced[id] = { ...app, position };
		}
	}
	return synced;
}
