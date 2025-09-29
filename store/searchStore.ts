import { create } from 'zustand';

export interface SearchProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string | null;
}

export interface SearchStore {
  isOpen: boolean;
  query: string;
  results: SearchProduct[];
  isLoading: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  setQuery: (query: string) => void;
  setResults: (results: SearchProduct[]) => void;
  setLoading: (loading: boolean) => void;
  clearSearch: () => void;
}

export const useSearchStore = create<SearchStore>((set) => ({
  isOpen: false,
  query: '',
  results: [],
  isLoading: false,
  
  openSearch: () => set({ isOpen: true }),
  closeSearch: () => set({ isOpen: false, query: '', results: [] }),
  setQuery: (query) => set({ query }),
  setResults: (results) => set({ results }),
  setLoading: (isLoading) => set({ isLoading }),
  clearSearch: () => set({ query: '', results: [] })
}));
