import enTranslations from './en.json';
import frTranslations from './fr.json';
import nlTranslations from './nl.json';
import arTranslations from './ar.json';

const translations = {
  en: enTranslations,
  fr: frTranslations,
  nl: nlTranslations,
  ar: arTranslations,
};

export const languageDirections = {
  en: 'ltr',
  fr: 'ltr',
  nl: 'ltr',
  ar: 'rtl',
};

export const availableLanguages = [
  { code: 'en', name: 'English', flag: 'https://flagcdn.com/w40/gb.png' },
  { code: 'nl', name: 'Nederlands', flag: 'https://flagcdn.com/w40/nl.png' },
  { code: 'fr', name: 'Français', flag: 'https://flagcdn.com/w40/fr.png' },
  { code: 'ar', name: 'العربية', flag: 'https://flagcdn.com/w40/sa.png' },
];

export default translations;