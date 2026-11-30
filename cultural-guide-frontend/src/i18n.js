import i18n from "i18next";
import { initReactI18next } from 'react-i18next';


import en from './locales/en.json';
import de from './locales/de.json';
import it from './locales/it.json';
import fr from './locales/fr.json';


const initialLang = (typeof window !== "undefined" && localStorage.getItem("lang")) || "en";

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            de: { translation: de },
            it: { translation: it },
            fr: { translation: fr },
        },
        lng: initialLang,
        // English is the reference language: missing keys fall back to it
        fallbackLng: "en",
        supportedLngs: ["en", "it", "de", "fr"],
        // Keys are flat ("chatbot.subtitle" is one key, not a nested path)
        keySeparator: false,
        interpolation: {
            escapeValue: false,
            formatSeparator: ",",
        }
    });
export default i18n;
