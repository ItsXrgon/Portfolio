import { describe, expect, it } from "bun:test";

import { TGithubRepo } from "@/lib/apis/types";

import { topLanguages, totalStars } from "../stats";

const repo = (language: string | null, stars = 0) =>
	({ language, stargazers_count: stars }) as TGithubRepo;

describe("github stats", () => {
	it("sums stars", () => {
		expect(totalStars([repo("TS", 2), repo(null, 3)])).toBe(5);
	});

	it("ranks primary languages and ignores repos without one", () => {
		expect(
			topLanguages([repo("TS"), repo("TS"), repo("Rust"), repo(null)]),
		).toEqual([
			{ language: "TS", percent: 67 },
			{ language: "Rust", percent: 33 },
		]);
	});

	it("handles no languages", () => {
		expect(topLanguages([repo(null)])).toEqual([]);
	});
});
