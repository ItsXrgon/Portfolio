// Title bar colour per app id; `light` picks the text/icon colour for contrast
export interface WindowTheme {
	header: string;
	light: boolean;
}

const defaultTheme: WindowTheme = {
	header: "var(--window-frame)",
	light: true,
};

const windowThemes: Record<string, WindowTheme> = {
	terminal: { header: "#101415", light: true },
	github: { header: "#1a0033", light: true },
	settings: { header: "#183153", light: true },
	curaflow: { header: "#0369a1", light: true },
	"multi-unit-converter": { header: "#4338ca", light: true },
	xrbot: { header: "#23272a", light: true },
	"haskell-chess-game": { header: "#5e5086", light: true },
	"virtual-automata": { header: "#334155", light: true },
	"cgm-insights": { header: "#0f766e", light: true },
	"guc-room-finder": { header: "#b45309", light: true },
	"mini-projects": { header: "#e2e8f0", light: false },
};

export const getWindowTheme = (appId: string) =>
	windowThemes[appId] ?? defaultTheme;
