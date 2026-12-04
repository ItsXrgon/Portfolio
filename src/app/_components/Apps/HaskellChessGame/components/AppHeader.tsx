import { HaskellOriginal } from "devicons-react";

import { Flex, Label } from "@/components";

export default function AppHeader() {
	return (
		<Flex
			align="center"
			gap="3"
			className="mb-4 bg-white/60 backdrop-blur-lg rounded-lg p-4 shadow-lg"
		>
			<span style={{ fontSize: 40 }} aria-hidden="true">
				♞
			</span>
			<HaskellOriginal size={40} aria-hidden="true" />
			<Label
				as="h1"
				className="text-xl @lg:text-2xl font-bold"
				style={{ color: "#5e5086" }}
			>
				Haskell Chess Game: Chess in Pure Functions
			</Label>
		</Flex>
	);
}
