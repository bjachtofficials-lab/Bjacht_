import React, { createContext, useState, useContext, useEffect } from 'react';
import translations, { languageDirections, availableLanguages } from '../i18n';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem('preferredLanguage') || 'en';
  });
  
  const [currentTranslations, setCurrentTranslations] = useState(
    translations[currentLang] || translations.en
  );

  useEffect(() => {
    setCurrentTranslations(translations[currentLang] || translations.en);
    localStorage.setItem('preferredLanguage', currentLang);
    document.documentElement.dir = languageDirections[currentLang];
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const changeLanguage = (langCode) => {
    setCurrentLang(langCode);
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = currentTranslations;
    
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        console.warn(`Translation key "${key}" not found for language "${currentLang}"`);
        return key;
      }
    }
    
    return value;
  };

  return (
    <LanguageContext.Provider value={{
      currentLang,
      changeLanguage,
      t,
      availableLanguages,
      isRTL: languageDirections[currentLang] === 'rtl'
    }}>
      {children}
    </LanguageContext.Provider>
  );
};