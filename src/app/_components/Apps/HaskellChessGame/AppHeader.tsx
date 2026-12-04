import { HaskellOriginal } from "devicons-react";

import { Flex, Label } from "@/components";

export default function AppHeader() {
	return (
		<Flex
			align="center"
			gap="3"
			className="mb-4 bg-white/90 backdrop-blur-md rounded-lg p-4 shadow-lg"
		>
			<span style={{ fontSize: 40 }} aria-hidden="true">
				♞
			</span>
			<HaskellOriginal size={40} aria-hidden="true" />
			<Label
				as="h1"
				className="text-xl sm:text-2xl font-bold"
				style={{ color: "#5e5086" }}
			>
				Haskell Chess Engine: A Functional Approach to Chess AI
			</Label>
		</Flex>
	);
}
