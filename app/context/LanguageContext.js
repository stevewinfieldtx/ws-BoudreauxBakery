'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations';

export const LANGUAGES = [
  { code: 'en', label: 'EN', flag: '🇬🇧', name: 'English' },
  { code: 'fr', label: 'FR', flag: '🇫🇷', name: 'Français' },
  { code: 'vn', label: 'VN', flag: '🇻🇳', name: 'Tiếng Việt' },
  { code: 'kr', label: 'KR', flag: '🇰🇷', name: '한국어' },
  { code: 'ru', label: 'RU', flag: '🇷🇺', name: 'Русский' },
];

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('lb_lang');
      if (saved && translations[saved]) { setLang(saved); return; }
    } catch {}
    const browserLang = navigator.language?.slice(0, 2).toLowerCase();
    const map = { fr: 'fr', vi: 'vn', ko: 'kr', ru: 'ru' };
    if (map[browserLang]) setLang(map[browserLang]);
  }, []);

  const switchLang = (code) => {
    setLang(code);
    try { localStorage.setItem('lb_lang', code); } catch {}
  };

  const t = translations[lang] || translations['en'];

  return (
    <LanguageContext.Provider value={{ lang, switchLang, t, LANGUAGES, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
