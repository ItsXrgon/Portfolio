import { useSyncExternalStore } from "react";

interface ScreenSize {
	width: number;
	height: number;
}

const SERVER_SNAPSHOT: ScreenSize = { width: 1920, height: 1080 };

// Shared across all consumers: one resize listener, one update per frame
let snapshot: ScreenSize | null = null;
const listeners = new Set<() => void>();
let frame = 0;

function readSize(): ScreenSize {
	return { width: window.innerWidth, height: window.innerHeight };
}

function onResize() {
	cancelAnimationFrame(frame);
	frame = requestAnimationFrame(() => {
		const next = readSize();
		if (
			snapshot &&
			snapshot.width === next.width &&
			snapshot.height === next.height
		) {
			return;
		}
		snapshot = next;
		listeners.forEach((listener) => listener());
	});
}

function subscribe(listener: () => void) {
	if (listeners.size === 0) {
		window.addEventListener("resize", onResize);
	}
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
		if (listeners.size === 0) {
			window.removeEventListener("resize", onResize);
			cancelAnimationFrame(frame);
			snapshot = null;
		}
	};
}

function getSnapshot(): ScreenSize {
	if (!snapshot) {
		snapshot = readSize();
	}
	return snapshot;
}

function getServerSnapshot(): ScreenSize {
	return SERVER_SNAPSHOT;
}

export function useScreenSize(): ScreenSize {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
