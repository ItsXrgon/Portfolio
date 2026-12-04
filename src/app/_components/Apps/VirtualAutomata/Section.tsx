import { ReactNode } from "react";

import { Flex, Label } from "@/components";

export default function Section({
	title,
	subtitle,
	children,
}: {
	title: string;
	subtitle: string;
	children: ReactNode;
}) {
	return (
		<Flex isColumn gap="2" className="min-w-0 flex-1">
			<Label
				as="h2"
				size="2xl"
				weight="Bold"
				className="text-black tracking-normal border-b border-black/20 pb-1"
			>
				{title}
			</Label>
			<Label as="p" size="lg" weight="Medium" className="text-slate-700">
				{subtitle}
			</Label>
			<div className="text-slate-900 leading-relaxed text-lg break-words">
				{children}
			</div>
		</Flex>
	);
}
