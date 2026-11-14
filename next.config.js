import { dirname } from "path";
import { fileURLToPath } from "url";

/** @type {import('next').NextConfig} */
const nextConfig = {
	output: "export",
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				hostname: "avatars.githubusercontent.com",
			},
		],
	},
	// Pin the root; a lockfile higher up would otherwise be picked
	turbopack: {
		root: dirname(fileURLToPath(import.meta.url)),
	},
	// devicons-react's barrel isn't tree-shakable; import icons individually
	modularizeImports: {
		"devicons-react": {
			transform: "devicons-react/icons/{{member}}",
		},
	},
};

export default nextConfig;
