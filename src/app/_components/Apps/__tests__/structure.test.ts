/// <reference types="bun-types" />
import { describe, expect, it } from "bun:test";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const APPS_DIR = join(import.meta.dir, "..");
const TOP_LEVEL_FILES = new Set(["index.tsx", "index.css", "types.ts"]);
const SUBFOLDERS = new Set([
	"components",
	"services",
	"hooks",
	"data",
	"store",
]);

const apps = readdirSync(APPS_DIR, { withFileTypes: true }).filter(
	(entry) => entry.isDirectory() && entry.name !== "__tests__",
);

describe("app folder structure", () => {
	it("finds the apps", () => {
		expect(apps.length).toBeGreaterThan(0);
	});

	for (const app of apps) {
		it(`${app.name} follows the layout`, () => {
			const entries = readdirSync(join(APPS_DIR, app.name), {
				withFileTypes: true,
			});
			const files = entries.filter((e) => e.isFile()).map((e) => e.name);
			const folders = entries
				.filter((e) => e.isDirectory())
				.map((e) => e.name);

			expect(files).toContain("index.tsx");
			expect(files.filter((f) => !TOP_LEVEL_FILES.has(f))).toEqual([]);
			expect(folders.filter((f) => !SUBFOLDERS.has(f))).toEqual([]);
		});
	}
});
