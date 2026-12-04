/// <reference types="bun-types" />
import { describe, expect, it } from "bun:test";

import { initialApps } from "../data";
import { syncWithInitialApps } from "../sync";
import { AppsState } from "../types";

describe("syncWithInitialApps", () => {
	it("returns the initial apps for an empty state", () => {
		expect(syncWithInitialApps({})).toEqual(initialApps);
	});

	it("keeps saved positions and adds missing apps", () => {
		const persisted: AppsState = {
			terminal: { ...initialApps.terminal!, position: 40 },
		};
		const synced = syncWithInitialApps(persisted);

		expect(synced.terminal!.position).toBe(40);
		expect(Object.keys(synced)).toEqual(Object.keys(initialApps));
	});

	it("drops apps that no longer exist", () => {
		const persisted: AppsState = {
			removed: { ...initialApps.terminal!, id: "removed", position: 50 },
		};
		expect(syncWithInitialApps(persisted).removed).toBeUndefined();
	});

	it("moves a new app off a slot the user already filled", () => {
		const [first, second] = Object.values(initialApps);
		const persisted: AppsState = {
			[first!.id]: { ...first!, position: second!.position },
		};
		const synced = syncWithInitialApps(persisted);
		const positions = Object.values(synced).map((app) => app.position);

		expect(synced[first!.id]!.position).toBe(second!.position);
		expect(new Set(positions).size).toBe(positions.length);
	});
});
