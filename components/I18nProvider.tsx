'use client';

import { useEffect, useState } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { useLanguageStore } from '@/store/languageStore';
import { resources } from '@/lib/i18n';

interface I18nProviderProps {
  children: React.ReactNode;
}


if (typeof window !== 'undefined' && !i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: 'en',
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
    });
}

export default function I18nProvider({ children }: I18nProviderProps) {
  const { selectedLanguage } = useLanguageStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (i18n.isInitialized) {
      setIsInitialized(true);
      if (i18n.language !== selectedLanguage) {
        i18n.changeLanguage(selectedLanguage);
      }
    } else {
      i18n.on('initialized', () => {
        setIsInitialized(true);
        if (i18n.language !== selectedLanguage) {
          i18n.changeLanguage(selectedLanguage);
        }
      });
    }
  }, [selectedLanguage]);

  if (!isInitialized) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
