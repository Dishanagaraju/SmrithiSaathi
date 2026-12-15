import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';
import { loadData, saveData } from '../utils/storage';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => loadData('lang', 'en'));

  useEffect(() => {
    saveData('lang', lang);
  }, [lang]);

  const t = (key) => {
    const langDict = translations[lang] || translations.en;
    return langDict[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
