import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import hi from "./locales/hi.json";
import te from "./locales/te.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import de from "./locales/de.json";
import ta from "./locales/ta.json";
import kn from "./locales/kn.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",

    interpolation: {
      escapeValue: false,
    },

    resources: {
  en: {
    translation: en,
  },

  hi: {
    translation: hi,
  },

  te: {
    translation: te,
  },

  es: {
    translation: es,
  },

  fr: {
    translation: fr,
  },

  de: {
    translation: de,
  },

  ta: {
    translation: ta,
  },

  kn: {
    translation: kn,
  },
},
  });

export default i18n;