import { TGithubRepo } from "@/lib/apis/types";

export interface LanguageShare {
	language: string;
	percent: number;
}

export function totalStars(repos: TGithubRepo[]) {
	return repos.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0);
}

// Share of repositories by primary language, largest first
export function topLanguages(repos: TGithubRepo[], limit = 5): LanguageShare[] {
	const counts = new Map<string, number>();
	for (const { language } of repos) {
		if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
	}
	const total = [...counts.values()].reduce((a, b) => a + b, 0);
	if (!total) return [];
	return [...counts]
		.sort((a, b) => b[1] - a[1])
		.slice(0, limit)
		.map(([language, count]) => ({
			language,
			percent: Math.round((count / total) * 100),
		}));
}
