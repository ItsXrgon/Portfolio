import {
	GithubactionsOriginal,
	NextjsOriginal,
	PostgresqlOriginal,
	PrismaOriginal,
	PuppeteerOriginal,
	TailwindcssOriginal,
	TrpcOriginal,
} from "devicons-react";
import { Fragment, ReactNode } from "react";

import { Flex, Image, Label } from "@/components";

import "./index.css";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"];
const SLOTS = 8;

// Decorative timetable; same pattern every render
const isFree = (day: number, slot: number) => (day * 3 + slot * 5) % 7 < 2;

function Section({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="rounded-xl border border-amber-200 bg-white p-4 sm:p-6 shadow-sm">
			<Label
				as="h2"
				size="xl"
				weight="Bold"
				className="mb-3 block tracking-normal text-slate-900"
			>
				{title}
			</Label>
			<div className="leading-relaxed text-slate-700">{children}</div>
		</section>
	);
}

function ExternalLink({
	href,
	className,
	children,
}: {
	href: string;
	className: string;
	children: ReactNode;
}) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className={className}
		>
			{children}
			<span className="sr-only"> (opens in a new tab)</span>
		</a>
	);
}

const STEPS = [
	{
		title: "Scrape",
		text: "A Puppeteer script logs into the student portal and opens the schedule of every course, in batches of 15.",
	},
	{
		title: "Store",
		text: "Each class becomes a slot (room, day, time) in Postgres. A fresh scrape fills a temporary table that is swapped in at the end, so the site never shows half a scrape.",
	},
	{
		title: "Query",
		text: "Pick a day and a range of slots, and a tRPC query returns every room with no class in that range, grouped by campus area.",
	},
];

const STACK = [
	{ Icon: NextjsOriginal, name: "Next.js" },
	{ Icon: TrpcOriginal, name: "tRPC" },
	{ Icon: PrismaOriginal, name: "Prisma" },
	{ Icon: PostgresqlOriginal, name: "PostgreSQL (Neon)" },
	{ Icon: PuppeteerOriginal, name: "Puppeteer" },
	{ Icon: TailwindcssOriginal, name: "Tailwind + shadcn/ui" },
	{ Icon: GithubactionsOriginal, name: "GitHub Actions" },
];

export default function GucRoomFinder() {
	return (
		<div className="h-full w-full overflow-hidden rounded-lg bg-amber-50 font-room-finder room-finder-scrollbar">
			<Flex
				isColumn
				gap="6"
				className="h-full w-full overflow-y-auto p-4 sm:p-14"
			>
				<header className="rounded-xl bg-slate-800 p-4 sm:p-6 text-white shadow-lg">
					<Flex align="center" gap="4" isWrapped>
						<Image
							src="/assets/appicons/guc-room-finder.svg"
							width={56}
							height={56}
							alt=""
						/>
						<div>
							<Label
								as="h1"
								size="3xl"
								weight="Bold"
								className="block tracking-normal text-2xl sm:text-3xl text-white"
							>
								GUC Empty Room Finder
							</Label>
							<Label as="p" className="text-amber-200">
								Find a free room on campus, right now
							</Label>
						</div>
					</Flex>
					<div
						aria-hidden="true"
						className="mt-5 grid gap-1 overflow-x-auto text-[10px] text-slate-300"
						style={{
							gridTemplateColumns: `2.5rem repeat(${SLOTS}, minmax(1rem, 1fr))`,
						}}
					>
						<span />
						{Array.from({ length: SLOTS }, (_, slot) => (
							<span key={slot} className="text-center">
								{slot + 1}
							</span>
						))}
						{DAYS.map((day, d) => (
							<Fragment key={day}>
								<span>{day}</span>
								{Array.from({ length: SLOTS }, (_, slot) => (
									<span
										key={slot}
										className={`h-4 rounded-sm ${
											isFree(d, slot)
												? "bg-emerald-400"
												: "bg-slate-600"
										}`}
									/>
								))}
							</Fragment>
						))}
					</div>
				</header>

				<Section title="Overview">
					<p>
						Finding an empty room to study in between lectures at
						GUC usually means checking rooms one by one. The student
						portal has every course&apos;s schedule, so I scraped it
						and built a site that works out which rooms are free for
						any day and slot.
					</p>
					<p className="mt-3">
						It opens on the current day and slot by default, so most
						of the time you just open it and go.
					</p>
					<Flex isWrapped gap="3" className="mt-4">
						<ExternalLink
							href="https://gucroomfinder.xrgon.com/"
							className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
						>
							<span aria-hidden="true">🌐</span> Open the site
						</ExternalLink>
						<ExternalLink
							href="https://github.com/ItsXrgon/guc-empty-room-finder"
							className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 font-medium text-white hover:bg-slate-900"
						>
							<span aria-hidden="true">🔗</span> View on GitHub
						</ExternalLink>
					</Flex>
				</Section>

				<Section title="Features">
					<ul className="list-disc space-y-2 ps-5">
						<li>
							List the empty rooms for a day and a range of slots
						</li>
						<li>See the full schedule of any room for a day</li>
						<li>Searchable room picker, grouped by area</li>
						<li>
							Detects the current day and slot from your device
						</li>
						<li>Light and dark themes, works on phones</li>
					</ul>
				</Section>

				<Section title="How It Works">
					<ol className="grid gap-3 sm:grid-cols-3">
						{STEPS.map((step, i) => (
							<li
								key={step.title}
								className="rounded-lg border border-amber-200 bg-amber-50 p-4"
							>
								<Label
									as="h3"
									size="lg"
									weight="SemiBold"
									className="mb-1 block text-amber-800"
								>
									{i + 1}. {step.title}
								</Label>
								<p className="text-sm">{step.text}</p>
							</li>
						))}
					</ol>
				</Section>

				<Section title="Tech Stack">
					<ul className="flex flex-wrap gap-3">
						{STACK.map(({ Icon, name }) => (
							<li
								key={name}
								className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
							>
								<Icon size={28} aria-hidden="true" />
								{name}
							</li>
						))}
					</ul>
				</Section>

				<Section title="Status">
					<p>
						It does what I needed, so I&apos;m not actively
						maintaining it. The data is only as good as the last
						scrape: some course pages are broken, rooms that never
						appear on a schedule are missing, and changes made by
						staff after a scrape don&apos;t show up.
					</p>
					<p className="mt-3">
						Still on the list: a &quot;closest empty room&quot;
						search (the database already models how campus areas
						connect) and running the scraper on a schedule.
					</p>
				</Section>
			</Flex>
		</div>
	);
}
