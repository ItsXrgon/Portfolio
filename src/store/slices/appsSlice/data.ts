import { DesktopApp } from "@/store/types";

/**
 * Initial desktop apps. Position is the grid cell index (column-major).
 * Apps with a `folder` are listed inside that folder app instead of the desktop.
 * IDs must not be integer-like: JS sorts those keys numerically.
 */
export const initialApps: Record<string, DesktopApp> = {
	terminal: {
		id: "terminal",
		name: "Terminal",
		icon: "terminal",
		position: 0,
	},
	github: {
		id: "github",
		name: "Github",
		icon: "github",
		position: 1,
	},
	settings: {
		id: "settings",
		name: "Settings",
		icon: "settings",
		position: 2,
	},
	curaflow: {
		id: "curaflow",
		name: "Curaflow",
		icon: "curaflow",
		position: 3,
	},
	"multi-unit-converter": {
		id: "multi-unit-converter",
		name: "Multi Unit Converter",
		icon: "multi_unit_converter",
		position: 4,
	},
	xrbot: {
		id: "xrbot",
		name: "Xrbot - Discord Bot",
		icon: "xrbot",
		position: 5,
		folder: "mini-projects",
	},
	"haskell-chess-game": {
		id: "haskell-chess-game",
		name: "Haskell Chess Game",
		icon: "haskell_chess_game",
		position: 6,
		folder: "mini-projects",
	},
	"virtual-automata": {
		id: "virtual-automata",
		name: "Virtual Automata",
		icon: "virtual_automata",
		position: 7,
	},
	"cgm-insights": {
		id: "cgm-insights",
		name: "CGM Insights",
		icon: "cgm_insights",
		position: 8,
	},
	"guc-room-finder": {
		id: "guc-room-finder",
		name: "GUC Room Finder",
		icon: "guc_room_finder",
		position: 6,
	},
	"mini-projects": {
		id: "mini-projects",
		name: "Mini Projects",
		icon: "folder",
		position: 5,
	},
} as const;
