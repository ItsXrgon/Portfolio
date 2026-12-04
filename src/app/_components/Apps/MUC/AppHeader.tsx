import { Flex, Image, Label } from "@/components";

export default function AppHeader() {
	return (
		<Flex
			isColumn
			align="center"
			gap="4"
			className="p-4 sm:p-6 bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-xl border border-indigo-200 shadow-lg"
		>
			<Flex align="center" gap="4" isWrapped justify="center">
				<Image
					src="/assets/appicons/multi-unit-converter.svg"
					width={80}
					height={80}
					alt=""
					className="drop-shadow-lg"
				/>
				<Flex isColumn>
					<Label
						as="h1"
						className="text-2xl font-bold text-indigo-700 mb-1"
					>
						Multi Unit Converter
					</Label>
					<Label
						as="p"
						className="text-sm text-indigo-600 font-medium"
					>
						Find and convert every measurement in a piece of text
					</Label>
				</Flex>
			</Flex>
			<Flex align="center" gap="2" className="text-indigo-600">
				<span aria-hidden="true" className="text-lg">
					∑
				</span>
				<Label as="p" className="text-sm font-medium">
					2km in 20min → 2000 m in 1200 s
				</Label>
				<span aria-hidden="true" className="text-lg">
					∫
				</span>
			</Flex>
		</Flex>
	);
}
