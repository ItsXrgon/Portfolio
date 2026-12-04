import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Cairo } from "next/font/google";
import Script from "next/script";
import React, { ReactNode } from "react";

import Taskbar from "@/app/_components/Taskbar/Taskbar";
import { metadata } from "@/lib/metadata";
import MotionProvider from "@/providers/MotionProvider";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import ReduxProvider from "@/providers/ReduxProvider";
import SentryInit from "@/providers/SentryInit";

import "../styles/globals.css";

const cairo = Cairo({
	subsets: ["latin", "arabic", "latin-ext"],
});

export { metadata };

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className={cairo.className}>
			<body>
				<Script
					src="https://tinylytics.app/embed/bXzCJ2LkasASM6jD1SBg.js?kudos&hits&webring&countries&uptime"
					strategy="afterInteractive"
				/>
				<SentryInit />
				<div id="root">
					<Analytics />
					<SpeedInsights />
					<React.StrictMode>
						<ReactQueryProvider>
							<ReduxProvider>
								<MotionProvider>
									<main
										style={{
											height: "calc(100dvh - 4rem)",
										}}
									>
										{children}
									</main>
									<Taskbar />
								</MotionProvider>
							</ReduxProvider>
						</ReactQueryProvider>
					</React.StrictMode>
				</div>
			</body>
		</html>
	);
}
