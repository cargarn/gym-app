import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en';
import es from './locales/es';

export type SupportedLanguage = 'en' | 'es';

function getInitialLanguage(): SupportedLanguage {
  const savedLanguage = window.localStorage.getItem('gym-app-language');
  if (savedLanguage === 'en' || savedLanguage === 'es') {
    return savedLanguage;
  }
  return window.navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

const initialLanguage = getInitialLanguage();

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

document.documentElement.lang = initialLanguage;
i18n.on('languageChanged', (language) => {
  const selectedLanguage = language || 'en';
  document.documentElement.lang = selectedLanguage;
  window.localStorage.setItem('gym-app-language', selectedLanguage);
});

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: typeof en;
    };
  }
}

export default i18n;
