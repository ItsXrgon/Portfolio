import { Flex, Image, Label } from "@/components";
import { useProfile } from "@/lib/apis/useProfile";
import { useRepositories } from "@/lib/apis/useRepositories";

import { topLanguages, totalStars } from "../services/stats";

export default function Profile() {
	const { profile } = useProfile();
	const { repos } = useRepositories();
	const languages = topLanguages(repos ?? []);
	const stats = [
		{ label: "Repos", value: profile?.public_repos ?? repos?.length ?? 0 },
		{ label: "Stars", value: totalStars(repos ?? []) },
		{ label: "Followers", value: profile?.followers ?? 0 },
	];

	return (
		<Flex
			isColumn
			gap="4"
			className="w-full shrink-0 grow-0 p-4 @2xl:p-6 bg-black/70 border-b-4 @2xl:border-b-0 @2xl:border-r-4 border-[#ff00cc] shadow-[0_0_24px_4px_#ff00cc99] @2xl:w-1/3 @2xl:h-full @2xl:overflow-y-auto"
		>
			<Flex
				isColumn
				gap="6"
				className="w-full"
				align="center"
				justify="center"
			>
				<Image
					src={profile?.avatar_url}
					alt=""
					draggable={false}
					width={92}
					height={92}
					priority
					className="rounded-full outline-4 outline-[#0ff0fc] shadow-[0_0_32px_8px_#0ff0fc99]"
				/>
				<Flex isColumn gap="2" justify="center">
					<Label
						size="2xl"
						className="font-bold text-[#ff00cc] drop-shadow-cyberpunk text-center"
					>
						{profile?.html_url && (
							<a
								className="hover:underline"
								href={profile?.html_url}
								target="_blank"
								rel="noopener noreferrer"
							>
								{profile?.name || profile?.login}
								<span className="sr-only">
									{" "}
									(opens in a new tab)
								</span>
							</a>
						)}
					</Label>
					{profile?.name && (
						<Label className="text-[#0ff0fc] opacity-80 text-center">
							{profile?.login}
						</Label>
					)}
					<Label className="text-[#f8f8ff] opacity-80 text-center">
						{profile?.bio}
					</Label>
				</Flex>
			</Flex>
			<div className="w-full border-b-2 border-dashed border-[#ff00cc]" />
			<Flex isColumn gap="3">
				<dl className="grid grid-cols-3 gap-2 text-center">
					{stats.map(({ label, value }) => (
						<div
							key={label}
							className="rounded-lg border border-[#0ff0fc]/40 bg-[#0f0026]/70 p-2"
						>
							<dd className="text-xl font-bold text-[#ff00cc]">
								{value}
							</dd>
							<dt className="text-xs text-[#f8f8ff]/80">
								{label}
							</dt>
						</div>
					))}
				</dl>
				{languages.length > 0 && (
					<div>
						<h3 className="mb-2 text-sm text-[#0ff0fc]">
							Top languages
						</h3>
						<ul className="flex flex-col gap-1.5">
							{languages.map(({ language, percent }) => (
								<li
									key={language}
									className="text-xs text-[#f8f8ff]"
								>
									<div className="flex justify-between">
										<span>{language}</span>
										<span>{percent}%</span>
									</div>
									<div className="mt-0.5 h-1.5 rounded-full bg-white/10">
										<div
											className="h-full rounded-full bg-linear-to-r from-[#0ff0fc] to-[#ff00cc]"
											style={{ width: `${percent}%` }}
										/>
									</div>
								</li>
							))}
						</ul>
					</div>
				)}
			</Flex>
		</Flex>
	);
}
