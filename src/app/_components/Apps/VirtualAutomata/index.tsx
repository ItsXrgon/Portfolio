import application_structure from "@assets/VirtualAutomata/application_structure.png";
import { ReactNode } from "react";

import { Flex, Label } from "@/components";

import Figure from "./components/Figure";
import Section from "./components/Section";
import "./index.css";

const AUTOMATA = ["DFA", "NFA", "DPDA", "NPDA", "DTM", "NTM"];

const STACK = [
	"C++17",
	"CMake",
	"GoogleTest",
	"C API / DLL",
	"C#",
	"P/Invoke",
	"Unity 6",
	"XR Interaction Toolkit",
	"OpenXR",
	"Meta Quest 3",
];

const RESULTS = [
	{ value: "78.4", label: "mean SUS score (benchmark 68)" },
	{ value: "85.7%", label: "would use it while studying" },
	{ value: "78.6%", label: "found the interface clear" },
	{ value: "0", label: "enjoyment ratings below 3/5" },
];

const LINKS = [
	{
		href: "https://github.com/ItsXrgon/AutomataSimulator",
		label: "AutomataSimulator: C++ engine",
	},
	{
		href: "https://github.com/ItsXrgon/AutomataSimulatorVR",
		label: "AutomataSimulatorVR: Unity app",
	},
];

// Decorative DFA: q0 -a-> q1 (accepting), with a b-loop on q0
function StateDiagram() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 -4 220 74"
			className="mx-auto mb-4 h-14 w-auto text-slate-700"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
		>
			<defs>
				<marker
					id="va-arrow"
					viewBox="0 0 10 10"
					refX="9"
					refY="5"
					markerWidth="6"
					markerHeight="6"
					orient="auto"
				>
					<path d="M0 0 10 5 0 10z" fill="currentColor" />
				</marker>
			</defs>
			<path d="M4 45h26" markerEnd="url(#va-arrow)" />
			<circle cx="55" cy="45" r="22" />
			<path d="M45 24c-4-20 24-20 20 0" markerEnd="url(#va-arrow)" />
			<path d="M78 45h86" markerEnd="url(#va-arrow)" />
			<circle cx="190" cy="45" r="22" />
			<circle cx="190" cy="45" r="17" />
			<g
				fill="currentColor"
				stroke="none"
				fontSize="13"
				fontFamily="serif"
			>
				<text x="47" y="50">
					q₀
				</text>
				<text x="182" y="50">
					q₁
				</text>
				<text x="117" y="39">
					a
				</text>
				<text x="52" y="8">
					b
				</text>
			</g>
		</svg>
	);
}

function Divider() {
	return <hr className="my-8 border-black/40" />;
}

function Chip({ children }: { children: ReactNode }) {
	return (
		<li className="rounded border border-slate-400 bg-white/80 px-2 py-0.5 font-mono text-sm text-slate-800">
			{children}
		</li>
	);
}

export default function VirtualAutomata() {
	return (
		<div className="relative w-full h-full paper-bg rounded-lg font-automata automata-scrollbar">
			<Flex
				isColumn
				className="@container w-full h-full overflow-y-auto relative p-4 sm:p-14"
			>
				<header className="mb-8 text-center">
					<StateDiagram />
					<Label
						as="p"
						size="sm"
						className="uppercase tracking-widest text-slate-600"
					>
						Bachelor thesis · German University in Cairo · 2025
					</Label>
					<Label
						as="h1"
						size="4xl"
						weight="Bold"
						className="mt-2 block text-3xl sm:text-4xl tracking-normal text-black"
					>
						Virtual Automata
					</Label>
					<Label as="p" size="lg" className="mt-2 text-slate-700">
						Building and simulating automata in virtual reality
					</Label>
					<Label as="p" size="sm" className="mt-2 text-slate-600">
						Supervised by Dr. Haytham Ismail · Graded A+
					</Label>
				</header>

				<Section
					title="Introduction"
					subtitle="Background and motivation"
				>
					Automata theory is one of those courses that feels abstract
					when all you have is a textbook and a 2D diagram. For my
					bachelor thesis I wanted to see if letting students build
					and step through automata with their own hands, in VR, makes
					the topic more engaging and easier to understand.
				</Section>

				<Divider />

				<div className="flex flex-col gap-8 @2xl:flex-row @2xl:items-start">
					<Section
						title="Architecture"
						subtitle="A native engine behind a VR front end"
					>
						The project has four layers, and each one only talks to
						its neighbours. The VR app (presentation and app logic)
						sends simulation requests through an interop layer to a
						core engine written in C++.
						<br />
						<br />
						The engine is built as a DLL with a flat C API: opaque
						handles, error structs instead of exceptions, and
						explicit create and destroy calls. Unity loads it
						through P/Invoke, with a C# wrapper per automaton type
						that handles marshalling and cleanup.
					</Section>
					<Figure
						src={application_structure}
						alt="Layer diagram: the VR presentation layer and VR application logic layer form the VR application; the interop layer and core engine layer form the native engine. User actions and simulation requests flow down, simulation results and UI updates flow back up."
						caption="Figure 1: Application structure"
					/>
				</div>

				<Divider />

				<Section title="The Engine" subtitle="C++17, CMake, GoogleTest">
					It supports all six classic machines:
					<ul className="my-3 flex flex-wrap gap-2">
						{AUTOMATA.map((a) => (
							<Chip key={a}>{a}</Chip>
						))}
					</ul>
					Every machine can be run step by step or all at once to get
					an accept or reject, with a depth limit so a non-halting run
					can&apos;t hang the app. There is also a check that lets you
					guess the next state before the engine moves.
					Nondeterministic runs memoise configuration hashes, and the
					Turing machine tape is a doubly linked list. Each automaton
					type has its own GoogleTest suite.
				</Section>

				<Divider />

				<Section
					title="The VR App"
					subtitle="Unity 6 and the XR Interaction Toolkit on a Meta Quest 3"
				>
					<ul className="list-disc space-y-2 ps-6">
						<li>
							Three circular canvases, each holding its own
							automaton, so you can compare machines side by side
							(for example an NFA next to its DFA).
						</li>
						<li>
							States are spheres you place in space. You draw a
							transition by dragging from one state&apos;s anchor
							to another&apos;s, then edit it on a small panel.
						</li>
						<li>
							Alphabets are picked from dropdowns instead of a
							virtual keyboard, which is much faster in a headset.
						</li>
						<li>
							Simulate mode lets you edit the input tape, step
							through a run, and guess the next state or
							stack/tape operation. Active states, the start state
							and the current symbol are all highlighted.
						</li>
						<li>
							A PDA&apos;s stack is an arch of glass spheres; a
							Turing machine&apos;s tape scrolls with its head.
						</li>
					</ul>
				</Section>

				<Divider />

				<Section
					title="Evaluation"
					subtitle="User study with 14 students who had taken the course"
				>
					Each participant built a finite automaton, a PDA and a
					Turing machine on a Quest 3, then filled in a feedback form
					and the System Usability Scale (SUS).
					<ul className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
						{RESULTS.map((r) => (
							<li
								key={r.label}
								className="rounded-lg border border-slate-300 bg-white/80 p-3"
							>
								<span className="block text-2xl font-bold text-blue-700">
									{r.value}
								</span>
								<span className="text-base text-slate-700">
									{r.label}
								</span>
							</li>
						))}
					</ul>
					The sample was small and from one session, so the next steps
					would be a longer study, a guided tutorial mode, undo/redo,
					and batch string testing.
				</Section>

				<Divider />

				<Section title="Tech Stack" subtitle="What it is built with">
					<ul className="flex flex-wrap gap-2">
						{STACK.map((s) => (
							<Chip key={s}>{s}</Chip>
						))}
					</ul>
				</Section>

				<Divider />

				<Section title="Links" subtitle="Source code">
					<ul className="space-y-2">
						{LINKS.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="text-blue-700 underline hover:text-blue-900"
								>
									{link.label}
									<span className="sr-only">
										{" "}
										(opens in a new tab)
									</span>
								</a>
							</li>
						))}
					</ul>
				</Section>
			</Flex>
		</div>
	);
}
