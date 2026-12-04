import { Flex, Image, Label } from "@/components";

export default function AppHeader() {
	return (
		<Flex
			isColumn
			align="center"
			gap="4"
			className="shrink-0 overflow-hidden p-4 pb-0 @lg:p-6 @lg:pb-0 bg-linear-to-br from-indigo-50 to-cyan-50 rounded-xl border border-indigo-200 shadow-lg"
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
			<div
				aria-hidden="true"
				className="muc-ruler -mx-4 @lg:-mx-6 h-10 self-stretch"
			/>
		</Flex>
	);
}
