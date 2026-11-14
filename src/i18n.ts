import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import ar from "public/locales/ar.json";
import de from "public/locales/de.json";
import en from "public/locales/en.json";
import fr from "public/locales/fr.json";
import { initReactI18next } from "react-i18next";

export const languageOptions = [
	{ value: "en", label: "English" },
	{ value: "ar", label: "عربي" },
	{ value: "fr", label: "Français" },
	{ value: "de", label: "Deutsch" },
] as const;

i18n.use(initReactI18next)
	.use(LanguageDetector)
	.init({
		detection: {
			// Map e.g. "fr-FR" -> "fr"; anything unsupported falls back to English
			convertDetectedLanguage: (lng: string) => {
				const base = lng?.split("-")[0]?.toLowerCase() ?? "";
				return languageOptions.some((option) => option.value === base)
					? base
					: "en";
			},
			order: ["localStorage", "navigator"],
			caches: ["localStorage"],
		},
		fallbackLng: "en",
		interpolation: {
			escapeValue: false,
		},
		resources: {
			en: {
				translation: en,
			},
			ar: {
				translation: ar,
			},
			fr: {
				translation: fr,
			},
			de: {
				translation: de,
			},
		},
	});

// Sync <html lang>. dir is set per window (Content.tsx); a global rtl breaks the shell
function syncDocumentLanguage(lng: string) {
	if (typeof document === "undefined" || !lng) return;
	document.documentElement.lang = lng;
}

i18n.on("languageChanged", syncDocumentLanguage);
syncDocumentLanguage(i18n.language);

export function changeLanguage(language: string) {
	i18n.changeLanguage(language);
}

export default i18n;
