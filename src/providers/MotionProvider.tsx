"use client";

import { MotionConfig } from "framer-motion";
import { PropsWithChildren } from "react";

// Honour the OS "reduce motion" setting for all framer-motion animations
export default function MotionProvider({ children }: PropsWithChildren) {
	return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
