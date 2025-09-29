import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export interface LanguageStore {
  selectedLanguage: string;
  languages: Language[];
  setLanguage: (languageCode: string) => void;
  getCurrentLanguage: () => Language;
}

const languages: Language[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English'
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা'
  }
];

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set, get) => ({
      selectedLanguage: 'en',
      languages,
      
      setLanguage: (languageCode: string) => {
        set({ selectedLanguage: languageCode });
      },
      
      getCurrentLanguage: () => {
        const { selectedLanguage, languages } = get();
        return languages.find(l => l.code === selectedLanguage) || languages[0];
      }
    }),
    {
      name: 'language-storage',
    }
  )
);
