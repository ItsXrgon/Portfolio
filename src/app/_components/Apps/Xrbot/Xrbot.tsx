import xrbot_flag_guesser from "@assets/xrbot/xrbot_flag_guesser.png";
import xrbot_tic_tac_toe from "@assets/xrbot/xrbot_tic_tac_toe.png";
import {
	FlaskOriginal,
	PandasOriginal,
	PythonOriginal,
	ReplitOriginal,
} from "devicons-react";
import { ComponentType, ReactNode } from "react";

import { Flex, Image, Label } from "@/components";

import "./index.css";

function Heading({ icon, children }: { icon: string; children: ReactNode }) {
	return (
		<Label
			as="h2"
			size="lg"
			weight="Bold"
			className="text-white flex items-center gap-2"
		>
			<span aria-hidden="true">{icon}</span>
			{children}
		</Label>
	);
}

const FEATURES = [
	{
		icon: "🏁",
		title: "Flag Guesser",
		text: "Guess the country from its flag: start, guess, end",
		border: "border-[#FEE75C]/30 hover:border-[#FEE75C]",
	},
	{
		icon: "🎯",
		title: "Tic Tac Toe",
		text: "Play against a friend or against the bot",
		border: "border-[#57F287]/30 hover:border-[#57F287]",
	},
	{
		icon: "📰",
		title: "Reddit",
		text: "Top, hot or new posts from a subreddit, and user profiles with karma",
		border: "border-[#5865F2]/30 hover:border-[#5865F2]",
	},
	{
		icon: "🌦️",
		title: "Lyrics & Weather",
		text: "Song lyrics and weather forecasts, scraped from the web",
		border: "border-[#57F287]/30 hover:border-[#57F287]",
	},
	{
		icon: "🎲",
		title: "Mini Commands",
		text: "Coinflip, random numbers, moving or purging messages, memos",
		border: "border-[#5865F2]/30 hover:border-[#5865F2]",
	},
	{
		icon: "❓",
		title: "Help",
		text: "x!help lists every command, grouped by category",
		border: "border-[#FEE75C]/30 hover:border-[#FEE75C]",
	},
];

const STACK: {
	Icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
	name: string;
	role: string;
}[] = [
	{ Icon: PythonOriginal, name: "Python", role: "Language" },
	{ Icon: PythonOriginal, name: "discord.py", role: "Bot framework" },
	{ Icon: PandasOriginal, name: "pandas + BeautifulSoup", role: "Scraping" },
	{ Icon: FlaskOriginal, name: "Flask", role: "Keep-alive server" },
	{ Icon: ReplitOriginal, name: "Replit", role: "Hosting" },
];

const SCREENSHOTS = [
	{
		src: xrbot_tic_tac_toe,
		title: "Tic Tac Toe",
		alt: "Discord chat: a player sends x!tictactoe play 4, and Xrbot replies with the updated board image, then plays slot 6",
	},
	{
		src: xrbot_flag_guesser,
		title: "Flag Guesser",
		alt: "Discord chat: Xrbot shows flag #1 of 10, the Greek flag, and asks players to pick Christmas Island, Cuba or Greece",
	},
];

export default function Xrbot() {
	return (
		<Flex className="h-full w-full rounded-lg xrbot-scrollbar font-xrbot overflow-hidden">
			<Flex
				isColumn
				gap="6"
				className="w-full h-full overflow-y-auto bg-gradient-to-br from-[#2C2F33] to-[#23272A] p-4 sm:p-14 rounded-xl shadow-2xl border border-[#5865F2]/20 font-xrbot xrbot-scrollbar"
			>
				<Flex isColumn gap="4" align="center" className="text-center">
					<Flex align="center" justify="center" gap="3">
						<div
							aria-hidden="true"
							className="w-12 h-12 bg-gradient-to-br from-[#5865F2] to-[#57F287] rounded-full flex items-center justify-center text-xl"
						>
							🤖
						</div>
						<div>
							<Label
								as="h1"
								size="2xl"
								weight="Bold"
								className="text-white"
							>
								Xrbot
							</Label>
							<Flex align="center" gap="2" justify="center">
								<span
									aria-hidden="true"
									className="w-2 h-2 bg-[#99AAB5] rounded-full"
								/>
								<Label className="text-[#99AAB5] text-sm">
									Retired · 2022–2024
								</Label>
							</Flex>
						</div>
					</Flex>
					<Label
						as="p"
						className="text-[#B9BBBE] leading-relaxed max-w-2xl"
					>
						A Discord bot I wrote in Python with discord.py, with
						minigames, Reddit lookups and web scraping. Commands
						work with the <code className="text-[#FEE75C]">x!</code>{" "}
						prefix or as slash commands.
					</Label>
					<a
						href="https://github.com/ItsXrgon/XrBot-DiscordBot"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 px-4 py-2 bg-[#5865F2] text-white rounded-lg hover:bg-[#4752C4] transition-colors font-medium"
					>
						<span aria-hidden="true">🔗</span>
						View on GitHub
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
				</Flex>

				<Flex isColumn gap="4">
					<Heading icon="🎮">Game Screenshots</Heading>
					<Flex
						gap="4"
						justify="around"
						align="center"
						isWrapped
						className="bg-[#23272A]/50 p-4 rounded-lg border border-[#5865F2]/20"
					>
						{SCREENSHOTS.map((shot) => (
							<figure key={shot.title} className="max-w-full">
								<Image
									src={shot.src}
									width={400}
									height={400}
									alt={shot.alt}
									className="h-auto max-w-full rounded-lg shadow-lg border-2 border-[#5865F2]/30"
								/>
								<figcaption className="text-center text-[#99AAB5] mt-2">
									{shot.title}
								</figcaption>
							</figure>
						))}
					</Flex>
				</Flex>

				<Flex isColumn gap="4">
					<Heading icon="⚡">Features</Heading>
					<ul className="flex flex-wrap gap-3">
						{FEATURES.map((feature) => (
							<li
								key={feature.title}
								className={`bg-[#23272A] p-3 rounded-lg border transition-colors flex-1 min-w-[200px] ${feature.border}`}
							>
								<Label
									as="h3"
									className="text-[#FEE75C] font-semibold mb-2 block"
								>
									<span aria-hidden="true">
										{feature.icon}
									</span>{" "}
									{feature.title}
								</Label>
								<Label className="text-[#B9BBBE] text-sm">
									{feature.text}
								</Label>
							</li>
						))}
					</ul>
				</Flex>

				<Flex isColumn gap="4">
					<Heading icon="🔧">How It Works</Heading>
					<div className="bg-gradient-to-r from-[#23272A] to-[#2C2F33] p-4 rounded-lg border-l-4 border-[#5865F2]">
						<Label
							as="p"
							className="text-[#B9BBBE] leading-relaxed"
						>
							Each feature is its own discord.py cog, so I could
							switch parts of the bot on and off. The music player
							and a few older commands are still in the repo but
							no longer loaded.
						</Label>
						<Label
							as="p"
							className="text-[#B9BBBE] leading-relaxed mt-4"
						>
							Games are tracked by channel ID, so several games
							can run at once in different channels. The bot ran
							on Replit, with a small Flask server that kept it
							awake.
						</Label>
					</div>
				</Flex>

				<Flex isColumn gap="4">
					<Heading icon="💻">Tech Stack</Heading>
					<ul className="flex flex-wrap gap-4 bg-[#23272A]/50 p-4 rounded-lg border border-[#5865F2]/20">
						{STACK.map(({ Icon, name, role }) => (
							<li
								key={name}
								className="flex items-center gap-3 bg-[#23272A] p-3 rounded-lg border border-[#5865F2]/30"
							>
								<Icon size={40} aria-hidden />
								<span className="flex flex-col">
									<span className="text-sm font-semibold text-white">
										{name}
									</span>
									<span className="text-xs text-[#B9BBBE]">
										{role}
									</span>
								</span>
							</li>
						))}
					</ul>
				</Flex>

				<Flex isColumn gap="4">
					<Heading icon="📊">Project Status</Heading>
					<div className="bg-gradient-to-r from-[#57F287]/10 to-[#5865F2]/10 p-4 rounded-lg border border-[#57F287]/30">
						<Label
							as="p"
							className="text-[#B9BBBE] leading-relaxed"
						>
							This was my{" "}
							<span className="text-[#FEE75C] font-semibold">
								first project ever
							</span>
							. It&apos;s no longer maintained; the last update
							was in 2024.
						</Label>
					</div>
				</Flex>
			</Flex>
		</Flex>
	);
}
