import { HaskellOriginal } from "devicons-react";
import { ReactNode, useRef } from "react";

import { Flex, Label } from "@/components";

import AppHeader from "./components/AppHeader";
import Chessboard from "./components/Chessboard";
import Section from "./components/Section";
import "./index.css";

function Block({
	icon,
	title,
	children,
}: {
	icon: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="pl-4 border-l-2 border-amber-900">
			<Label
				as="h3"
				size="lg"
				weight="SemiBold"
				className="text-amber-900 mb-3 block text-lg"
			>
				<span aria-hidden="true">{icon}</span> {title}
			</Label>
			{children}
		</div>
	);
}

function List({ items }: { items: string[] }) {
	return (
		<ul className="list-disc list-inside space-y-2 text-gray-700 ml-2">
			{items.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	);
}

function Chip({ children }: { children: ReactNode }) {
	return (
		<li className="bg-amber-50 border border-amber-900 p-2 rounded-lg text-amber-800 font-medium">
			{children}
		</li>
	);
}

const SESSION = `ghci> let b = setBoard
ghci> suggestMove (N ('g',1)) b
[('f',3),('h',3)]
ghci> let b2 = move (P ('e',2)) ('e',4) b
ghci> putStr (visualizeBoard b2)`;

export default function HaskellChessGame() {
	const ref = useRef<HTMLDivElement | null>(null);

	return (
		<div
			className="w-full h-full relative bg-white font-chess chessboard-scrollbar rounded-lg overflow-hidden"
			ref={ref}
		>
			<Chessboard appRef={ref} />
			<Flex
				isColumn
				gap="10"
				className="w-full h-full p-4 sm:p-14 overflow-y-auto chessboard-scrollbar relative"
			>
				<AppHeader />
				<Section title="Project Overview">
					A two-player chess engine I wrote in Haskell for a
					university course on functional programming. The whole game
					is one module of pure functions: every move takes a board
					and returns a new one, and illegal moves are caught before
					they ever reach the board.
					<br />
					<br />
					There is no GUI. You play it from GHCi by calling the
					engine&apos;s functions, and the board is printed as text.
				</Section>
				<Section title="Project Status">
					Finished in 2023 as coursework. It covers how every piece
					moves and captures, but not the special rules: castling, en
					passant, promotion, check and checkmate were outside the
					assignment&apos;s scope.
				</Section>
				<Section title="Features">
					<Flex isColumn gap="6">
						<Block icon="♔" title="Rules">
							<List
								items={[
									"Moves for all six pieces: pawn, knight, bishop, rook, queen and king",
									"Pawn single and double pushes, and diagonal captures",
									"Sliding pieces can't jump over others",
									"Captures, and no landing on your own pieces",
									"Strict turn order, White first",
								]}
							/>
						</Block>
						<Block icon="♖" title="API">
							<ul className="space-y-2 text-gray-700 ml-2">
								<li>
									<code>setBoard</code>: a new game in the
									starting position
								</li>
								<li>
									<code>visualizeBoard</code>: the board as
									text
								</li>
								<li>
									<code>isLegal</code>: whether a piece can
									move to a square
								</li>
								<li>
									<code>suggestMove</code>: every legal square
									for a piece
								</li>
								<li>
									<code>move</code>: the next board, or an
									error for an illegal move or the wrong turn
								</li>
							</ul>
						</Block>
						<Block icon="♕" title="A session in GHCi">
							<pre className="overflow-x-auto rounded-lg bg-amber-50 border border-amber-900 p-3 text-sm text-amber-900">
								<code>{SESSION}</code>
							</pre>
						</Block>
					</Flex>
				</Section>
				<Section title="How It Works">
					<Flex isColumn gap="6">
						<Block icon="🏗️" title="Data Model">
							<Label
								as="p"
								className="text-gray-700 leading-relaxed"
							>
								A square is a <code>(Char, Int)</code> pair like{" "}
								<code>(&apos;e&apos;, 4)</code>. Each piece is a
								constructor that carries its square, and a board
								is a tuple of the player to move and the white
								and black piece lists.
							</Label>
						</Block>
						<Block icon="⚡" title="Move Validation">
							<Label
								as="p"
								className="text-gray-700 leading-relaxed"
							>
								Legality is pattern matching on the piece type,
								plus recursive walks along diagonals, ranks and
								files to check that the path is clear.{" "}
								<code>suggestMove</code> is just{" "}
								<code>isLegal</code> filtered over all 64
								squares.
							</Label>
						</Block>
					</Flex>
				</Section>
				<Section title="Tech Stack">
					<Flex isColumn gap="6">
						<Block icon="💻" title="Language">
							<Flex
								gap="2"
								align="center"
								className="w-fit bg-amber-50 border border-amber-900 p-3 rounded-lg"
							>
								<HaskellOriginal aria-hidden="true" />
								<Label className="text-lg font-semibold text-amber-800">
									Haskell
								</Label>
							</Flex>
						</Block>
						<Block icon="🔧" title="Concepts">
							<ul className="flex flex-wrap gap-3">
								<Chip>Algebraic Data Types</Chip>
								<Chip>Pattern Matching</Chip>
								<Chip>Recursion</Chip>
								<Chip>Pure Functions</Chip>
								<Chip>Immutable State</Chip>
							</ul>
						</Block>
					</Flex>
				</Section>
				<Section title="Links & Resources">
					<a
						href="https://github.com/ItsXrgon/Haskell-Chess-Game"
						target="_blank"
						rel="noopener noreferrer"
						className="text-blue-700 underline"
					>
						<span aria-hidden="true">🔗</span> View on GitHub
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
				</Section>
			</Flex>
		</div>
	);
}
