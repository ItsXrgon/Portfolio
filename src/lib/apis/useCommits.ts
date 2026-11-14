import { useQuery } from "@tanstack/react-query";

import { TGithubCommit } from "./types";

export function useCommits() {
	const {
		data: commits,
		isLoading: isCommitsLoading,
		isError: isCommitsError,
	} = useQuery({
		queryKey: ["commits_data"],
		queryFn: () =>
			fetch(
				"https://api.github.com/repos/itsXrgon/portfolio/commits",
			).then((res) => {
				if (!res.ok) {
					throw new Error(
						`GitHub commits request failed: ${res.status}`,
					);
				}
				return res.json() as Promise<TGithubCommit[]>;
			}),
	});

	return {
		commits,
		isCommitsLoading,
		isCommitsError,
	};
}
