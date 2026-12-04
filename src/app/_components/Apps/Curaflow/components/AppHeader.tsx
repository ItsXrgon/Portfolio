import { Flex, Image, Label } from "@/components";

export default function AppHeader() {
	return (
		<Flex
			align="center"
			gap="4"
			className="mb-6 flex-col p-4 text-center @lg:flex-row @lg:p-6 @lg:text-start bg-linear-to-r from-blue-50 to-sky-50 rounded-xl border border-blue-100 shadow-sm"
		>
			<Image
				src="/assets/curaflow/curaflow-logo.svg"
				width={200}
				height={200}
				alt="Curaflow"
				className="h-auto w-40 shrink-0 @lg:w-50"
			/>
			<Flex isColumn gap="2">
				<Label
					as="h1"
					size="2xl"
					weight="Bold"
					className="text-xl text-blue-700 font-curaflow @lg:text-2xl"
				>
					Customer Relation Management System
				</Label>
				<Label className="text-blue-600 text-sm">
					Comprehensive clinic management solution
				</Label>
			</Flex>
		</Flex>
	);
}
