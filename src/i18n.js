import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { cardsData } from "../data/cardsData";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          discord: "Join our Discord",
          online: "{{count}} online on Discord",
          filter: "Filter by author",
          all: "All",
          intro: "Open source software, scripts and Discord bots",
          code: "Code",
          demo: "Demo",
        },
      },
      fr: {
        translation: {
          discord: "Rejoignez notre Discord",
          online: "{{count}} en ligne sur Discord",
          filter: "Filtrer par auteur",
          all: "Tous",
          intro: "Logiciels, scripts et bots Discord open source",
          code: "Code",
          demo: "Démo",
        },
      },

      es: {
        translation: {
          discord: "Únete a nuestro Discord",
          online: "{{count}} en línea en Discord",
          filter: "Filtrar por autor",
          all: "Todos",
          intro: "Software, scripts y bots de Discord de código abierto",
          code: "Código",
          demo: "Demo",
        },
      },
    },
    fallbackLng: "en",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

function fillTranslations(cardsData) {
  // console.log("Populate translations object...");
  cardsData.forEach((card) => {
    card.translations.forEach((translation) => {
      const { lang, description } = translation;
      i18n.addResourceBundle(
        lang,
        "app.card",
        {
          [card.project]: {
            description,
          },
        },
        true,
        true,
      );
    });
  });
}

fillTranslations(cardsData);

i18n.on("languageChanged", (lang) => {
  document.documentElement.lang = lang;
});
// console.log("Translations injected👍");

export default i18n;
