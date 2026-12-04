import {
	DockerOriginal,
	GithubactionsOriginal,
	PostgresqlOriginal,
	RustOriginal,
} from "devicons-react";
import { ReactNode } from "react";

import { Flex, Image, Label } from "@/components";

import "./index.css";

function Section({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="rounded-xl border border-teal-500/20 bg-slate-900/70 p-4 sm:p-6">
			<Label
				as="h2"
				size="xl"
				weight="Bold"
				className="mb-4 block tracking-normal text-teal-300"
			>
				{title}
			</Label>
			<div className="text-slate-300 leading-relaxed">{children}</div>
		</section>
	);
}

function Card({
	title,
	tag,
	children,
}: {
	title: string;
	tag: string;
	children: ReactNode;
}) {
	return (
		<div className="min-w-0 flex-1 basis-72 rounded-lg border border-slate-700 bg-slate-800/80 p-4">
			<Flex align="center" justify="between" gap="2" isWrapped>
				<Label
					as="h3"
					size="lg"
					weight="SemiBold"
					className="text-white"
				>
					{title}
				</Label>
				<span className="rounded-full bg-teal-500/15 px-2 py-0.5 font-mono text-xs text-teal-300">
					{tag}
				</span>
			</Flex>
			<div className="mt-3 text-sm text-slate-300">{children}</div>
		</div>
	);
}

function ExternalLink({
	href,
	children,
}: {
	href: string;
	children: ReactNode;
}) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 font-medium text-white transition-colors hover:bg-teal-500"
		>
			{children}
			<span className="sr-only"> (opens in a new tab)</span>
		</a>
	);
}

const RANGES = [
	{ label: "< 54", name: "very low", className: "bg-red-600" },
	{ label: "54–69", name: "low", className: "bg-orange-400" },
	{ label: "70–180", name: "in range", className: "bg-teal-500" },
	{ label: "181–250", name: "high", className: "bg-yellow-400" },
	{ label: "> 250", name: "very high", className: "bg-amber-600" },
];

const ENDPOINTS = [
	["POST", "/api/auth/signup", "account + first CGM credential"],
	["POST", "/api/auth/login", "returns a JWT"],
	["*", "/api/cgm", "manage LibreLinkUp credentials"],
	["POST", "/api/sync", "sync now (with a cooldown)"],
	["GET", "/api/glucose", "readings in a time range, paginated"],
	["GET", "/api/insights", "stats for the last 14–90 days"],
	["GET", "/api/account/export", "export everything"],
	["DELETE", "/api/account", "delete everything"],
];

const STACK = [
	{ Icon: RustOriginal, name: "Rust", note: "axum + tokio" },
	{ Icon: PostgresqlOriginal, name: "PostgreSQL", note: "sqlx" },
	{ Icon: DockerOriginal, name: "Docker", note: "Fly.io" },
	{ Icon: GithubactionsOriginal, name: "GitHub Actions", note: "CI/CD" },
];

export default function CgmInsights() {
	return (
		<div className="h-full w-full overflow-hidden rounded-lg bg-slate-950 font-cgm cgm-scrollbar">
			<Flex
				isColumn
				gap="6"
				className="h-full w-full overflow-y-auto bg-gradient-to-b from-slate-900 to-slate-950 p-4 sm:p-14"
			>
				<header className="rounded-xl border border-teal-500/30 bg-gradient-to-br from-teal-900/60 to-cyan-900/40 p-4 sm:p-6">
					<Flex align="center" gap="4" isWrapped>
						<Image
							src="/assets/appicons/cgm-insights.svg"
							width={56}
							height={56}
							alt=""
						/>
						<div>
							<Label
								as="h1"
								size="3xl"
								weight="Bold"
								className="block tracking-normal text-white text-2xl sm:text-3xl"
							>
								CGM Insights
							</Label>
							<Label as="p" className="text-teal-200">
								A Rust API for FreeStyle Libre data, and the
								LibreLinkUp client it runs on
							</Label>
						</div>
					</Flex>
					<svg
						aria-hidden="true"
						viewBox="0 0 400 60"
						preserveAspectRatio="none"
						className="mt-4 h-12 w-full"
					>
						<rect
							x="0"
							y="18"
							width="400"
							height="24"
							fill="#14b8a6"
							fillOpacity="0.15"
						/>
						<polyline
							points="0,40 40,34 70,44 110,20 150,30 190,26 230,12 270,28 310,36 350,24 400,30"
							fill="none"
							stroke="#5eead4"
							strokeWidth="3"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</header>

				<Section title="Overview">
					<p>
						Abbott&apos;s LibreLinkUp app lets people share
						FreeStyle Libre glucose readings, but there&apos;s no
						official API for it. I wrote an async Rust client for
						its private API and published it as a crate, then built
						CGM Insights on top: a backend that keeps readings
						synced into Postgres and turns them into the standard
						glucose statistics.
					</p>
				</Section>

				<Section title="Two Projects">
					<Flex isWrapped gap="4">
						<Card title="cgm-insights-api" tag="v0.2.1">
							<ul className="list-disc space-y-1 ps-5">
								<li>JWT auth with argon2-hashed passwords</li>
								<li>
									Hourly background sync, claimed in the
									database so several instances can run safely
								</li>
								<li>
									Per-user CGM credentials with sync status
									and errors
								</li>
								<li>
									Rate limiting, security headers, Swagger
									docs, and Sentry with PII left out
								</li>
								<li>Account export and deletion</li>
							</ul>
						</Card>
						<Card
							title="libre_link_up_api_client"
							tag="crates.io v0.4.1"
						>
							<ul className="list-disc space-y-1 ps-5">
								<li>Async client built on tokio and reqwest</li>
								<li>
									Login and token handling, including the
									&quot;accept new terms&quot; step
								</li>
								<li>
									Regional endpoints (US, EU, AP, AU and more)
								</li>
								<li>
									Current reading with history, averaged
									polling, logbook and account data
								</li>
								<li>Typed errors, MIT licensed</li>
							</ul>
						</Card>
					</Flex>
				</Section>

				<Section title="Insights">
					<p className="mb-4">
						<code className="text-teal-300">/api/insights</code>{" "}
						returns the mean, standard deviation, coefficient of
						variation and GMI (glucose management indicator), plus
						time in each of the consensus ranges (mg/dL):
					</p>
					<ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
						{RANGES.map((range) => (
							<li
								key={range.name}
								className="rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-center"
							>
								<span
									aria-hidden="true"
									className={`mx-auto mb-2 block h-1.5 w-10 rounded-full ${range.className}`}
								/>
								<span className="block font-mono text-white">
									{range.label}
								</span>
								<span className="text-xs text-slate-400">
									{range.name}
								</span>
							</li>
						))}
					</ul>
				</Section>

				<Section title="API">
					<div className="overflow-x-auto">
						<table className="w-full min-w-[480px] text-left text-sm">
							<caption className="sr-only">
								CGM Insights API endpoints
							</caption>
							<thead className="text-slate-400">
								<tr>
									<th scope="col" className="py-2 pe-3">
										Method
									</th>
									<th scope="col" className="py-2 pe-3">
										Path
									</th>
									<th scope="col" className="py-2">
										Purpose
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-800">
								{ENDPOINTS.map(([method, path, purpose]) => (
									<tr key={path}>
										<td className="py-2 pe-3 font-mono text-teal-300">
											{method}
										</td>
										<td className="py-2 pe-3 font-mono text-white">
											{path}
										</td>
										<td className="py-2">{purpose}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Section>

				<Section title="Tech Stack">
					<ul className="flex flex-wrap gap-3">
						{STACK.map(({ Icon, name, note }) => (
							<li
								key={name}
								className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-800/80 p-3"
							>
								<Icon size={36} aria-hidden="true" />
								<span>
									<span className="block font-semibold text-white">
										{name}
									</span>
									<span className="text-xs text-slate-400">
										{note}
									</span>
								</span>
							</li>
						))}
					</ul>
					<p className="mt-4 text-sm">
						Every push runs rustfmt, clippy with warnings as errors,
						and the unit, HTTP and database tests against a real
						Postgres, then deploys to Fly.io.
					</p>
				</Section>

				<Section title="Status">
					<p>
						Both are active. The client is on crates.io and the API
						runs on Fly.io. Dexcom support isn&apos;t built yet, and
						I&apos;ve started researching a second CGM vendor.
					</p>
				</Section>

				<Section title="Links">
					<Flex isWrapped gap="3">
						<ExternalLink href="https://github.com/ItsXrgon/cgm-insights-api">
							<span aria-hidden="true">🔗</span> API on GitHub
						</ExternalLink>
						<ExternalLink href="https://github.com/ItsXrgon/libre-link-up-api-client">
							<span aria-hidden="true">🔗</span> Client on GitHub
						</ExternalLink>
						<ExternalLink href="https://crates.io/crates/libre_link_up_api_client">
							<span aria-hidden="true">📦</span> crates.io
						</ExternalLink>
						<ExternalLink href="https://docs.rs/libre_link_up_api_client">
							<span aria-hidden="true">📖</span> docs.rs
						</ExternalLink>
					</Flex>
				</Section>
			</Flex>
		</div>
	);
}
