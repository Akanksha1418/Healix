import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      welcome: "Welcome to Healix",
      logout: "Logout",
    },
  },
  hi: {
    translation: {
      welcome: "हीलिक्स में आपका स्वागत है",
      logout: "लॉगआउट",
    },
  },
  mr: {
    translation: {
      welcome: "हेलिक्समध्ये आपले स्वागत आहे",
      logout: "लॉगआउट",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // Default language
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
