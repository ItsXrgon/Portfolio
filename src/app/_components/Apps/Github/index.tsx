import { Flex } from "@/components";

import Profile from "./components/Profile";
import Repositories from "./components/Repositories";
import "./index.css";

export default function Github() {
	return (
		<div className="cyberpunk-scrollbar relative w-full h-full overflow-hidden font-cyberpunk text-[#0ff0fc]">
			<div
				className="absolute inset-0 z-0 bg-linear-to-br from-[#0f0026] via-[#1a0033] to-[#0ff0fc] bg-size-[400%_400%]"
				style={{ filter: "brightness(0.8)" }}
			/>
			{/* Stacked and scrolling as one in narrow windows, side by side when wide */}
			<Flex className="relative w-full h-full flex-col overflow-y-auto @2xl:flex-row @2xl:overflow-hidden">
				<Profile />
				<Repositories />
			</Flex>
		</div>
	);
}
