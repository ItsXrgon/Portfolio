import {
	JestPlain,
	NextjsOriginal,
	NpmOriginal,
	ReactOriginal,
	TailwindcssOriginal,
	TypescriptOriginal,
} from "devicons-react";
import { ComponentType, ReactNode } from "react";

import { Flex, Label } from "@/components";

import AppHeader from "./AppHeader";
import Section from "./Section";
import "./index.css";

const EXAMPLE = `import MultiUnitConverter from "multi-unit-converter";

const muc = new MultiUnitConverter();

muc.convertText("I ran 2km in 20min");
// "I ran 2000 m in 1200 s"

muc.convertText("I was driving at 60 km/h", { precision: 4 });
// "I was driving at 16.67 m/s"

muc.convert(32, "°F", "°C"); // 0`;

const CATEGORIES = [
	"Length",
	"Mass",
	"Time",
	"Temperature",
	"Area",
	"Volume",
	"Liquid volume",
	"Current",
	"Pressure",
	"Energy",
	"Frequency",
	"Speed",
	"Acceleration",
	"Density",
];

const STEPS = [
	{
		icon: "🔍",
		title: "parse()",
		text: "Finds every number and unit in the text, including compounds",
		border: "border-indigo-200",
		color: "text-indigo-700",
	},
	{
		icon: "⚙️",
		title: "convert()",
		text: "Converts each match with js-quantities, or through SI for custom units",
		border: "border-cyan-200",
		color: "text-cyan-700",
	},
	{
		icon: "✨",
		title: "convertText()",
		text: "Writes the converted values back into the original string",
		border: "border-orange-200",
		color: "text-orange-700",
	},
];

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

function Tech({
	Icon,
	name,
	role,
	colors,
}: {
	Icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
	name: string;
	role: string;
	colors: string;
}) {
	return (
		<li
			className={`flex items-center gap-3 border p-4 rounded-lg ${colors}`}
		>
			<Icon size={40} aria-hidden />
			<span className="flex flex-col">
				<span className="text-sm font-semibold text-gray-800">
					{name}
				</span>
				<span className="text-sm text-gray-600">{role}</span>
			</span>
		</li>
	);
}

export default function MUC() {
	return (
		<Flex className="h-full w-full rounded-lg muc-scrollbar font-muc overflow-hidden">
			<Flex
				isColumn
				gap="6"
				className="w-full h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-indigo-400 p-4 sm:p-14 rounded-xl shadow-lg border font-muc muc-scrollbar"
			>
				<AppHeader />
				<Section title="Project Overview">
					<Flex isColumn gap="4">
						<Label as="p" className="text-gray-700 leading-relaxed">
							Most unit converters take one value and one unit at
							a time. I wanted something that reads normal text,
							like a recipe or a trip log, finds every measurement
							in it, and converts all of them in place.
						</Label>
						<div className="bg-gradient-to-r from-cyan-50 to-indigo-50 p-4 rounded-lg border-l-4 border-cyan-500">
							<Label
								as="p"
								className="text-gray-700 leading-relaxed"
							>
								multi-unit-converter is a TypeScript library on
								npm. It converts to SI by default, or to metric,
								imperial, US or recipe presets, or to whatever
								unit you pick per category. You can also define
								your own units.
							</Label>
						</div>
						<Label as="p" className="text-gray-700 leading-relaxed">
							There is also a small website,{" "}
							<ExternalLink
								href="https://unitconverter.xrgon.com/"
								className="text-indigo-700 underline hover:text-indigo-900 font-medium"
							>
								unitconverter.xrgon.com
							</ExternalLink>
							, where you can paste text and try it without
							installing anything. It still runs the 1.x version
							of the library.
						</Label>
						<ul className="flex flex-wrap gap-2">
							<li>
								<ExternalLink
									href="https://www.npmjs.com/package/multi-unit-converter"
									className="inline-flex items-center gap-2 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors font-medium"
								>
									<span aria-hidden="true">📦</span>
									npm
								</ExternalLink>
							</li>
							<li>
								<ExternalLink
									href="https://github.com/ItsXrgon/multi-unit-converter"
									className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
								>
									<span aria-hidden="true">🔗</span>
									Library Repository
								</ExternalLink>
							</li>
							<li>
								<ExternalLink
									href="https://github.com/ItsXrgon/multi-unit-converter-site"
									className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800 transition-colors font-medium"
								>
									<span aria-hidden="true">🌐</span>
									Website Repository
								</ExternalLink>
							</li>
						</ul>
					</Flex>
				</Section>
				<Section title="Usage">
					<pre className="w-full overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
						<code>{EXAMPLE}</code>
					</pre>
				</Section>
				<Section title="How It Works">
					<ol className="flex flex-wrap gap-4 w-full">
						{STEPS.map((step) => (
							<li
								key={step.title}
								className={`flex flex-col items-center bg-white p-4 rounded-lg border min-w-[200px] flex-1 ${step.border}`}
							>
								<span
									aria-hidden="true"
									className="text-2xl mb-2"
								>
									{step.icon}
								</span>
								<Label
									as="h3"
									size="lg"
									weight="SemiBold"
									className={`text-center font-mono ${step.color}`}
								>
									{step.title}
								</Label>
								<Label className="text-sm text-gray-600 text-center">
									{step.text}
								</Label>
							</li>
						))}
					</ol>
				</Section>
				<Section title="Features">
					<Flex isColumn gap="4">
						<ul className="list-disc space-y-2 ps-5 text-gray-700">
							<li>
								Compound units like km/h, kg/m³, ft/s² and
								&quot;miles per hour&quot;
							</li>
							<li>
								Numbers written the way people write them: 2,500
								· 5e3 · 1.2×10³ · ½ · 2 1/2
							</li>
							<li>
								Ambiguity handling (is &quot;5 in&quot; a
								length?), with a strict mode
							</li>
							<li>
								Precision as significant figures, and short or
								long unit names
							</li>
							<li>
								Structured output from parse(), with positions,
								so you can highlight or validate matches
							</li>
						</ul>
						<div>
							<Label
								as="h3"
								size="lg"
								weight="SemiBold"
								className="text-indigo-700 mb-2 block"
							>
								14 categories, about 75 units
							</Label>
							<ul className="flex flex-wrap gap-2">
								{CATEGORIES.map((category) => (
									<li
										key={category}
										className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm text-indigo-800"
									>
										{category}
									</li>
								))}
							</ul>
						</div>
					</Flex>
				</Section>
				<Section title="Tech Stack">
					<Flex isColumn gap="6" className="w-full">
						<div>
							<Label
								as="h3"
								size="lg"
								weight="SemiBold"
								className="text-indigo-700 mb-3 flex items-center gap-2"
							>
								<span aria-hidden="true">📦</span>
								Library
							</Label>
							<ul className="flex flex-wrap gap-2">
								<Tech
									Icon={TypescriptOriginal}
									name="TypeScript"
									role="Language"
									colors="bg-blue-50 border-blue-200"
								/>
								<Tech
									Icon={JestPlain}
									name="Jest"
									role="Tests"
									colors="bg-red-50 border-red-200"
								/>
								<Tech
									Icon={NpmOriginal}
									name="npm"
									role="Published on every push"
									colors="bg-rose-50 border-rose-200"
								/>
							</ul>
						</div>
						<div>
							<Label
								as="h3"
								size="lg"
								weight="SemiBold"
								className="text-cyan-700 mb-3 flex items-center gap-2"
							>
								<span aria-hidden="true">🌐</span>
								Website
							</Label>
							<ul className="flex flex-wrap gap-2">
								<Tech
									Icon={NextjsOriginal}
									name="Next.js"
									role="Framework"
									colors="bg-gray-50 border-gray-200"
								/>
								<Tech
									Icon={ReactOriginal}
									name="React"
									role="UI"
									colors="bg-cyan-50 border-cyan-200"
								/>
								<Tech
									Icon={TailwindcssOriginal}
									name="Tailwind"
									role="Styling"
									colors="bg-teal-50 border-teal-200"
								/>
							</ul>
						</div>
					</Flex>
				</Section>
				<Section title="Project Status">
					<Label as="p" className="text-gray-700 leading-relaxed">
						Active. The library is at version 2.0.0 and MIT
						licensed. The website still needs moving to 2.x.
					</Label>
				</Section>
			</Flex>
		</Flex>
	);
}
