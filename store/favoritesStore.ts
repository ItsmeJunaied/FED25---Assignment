import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoriteItem {
  id: number;
  name: string;
  description: string;
  price: number; 
  image: string;
}

export interface FavoritesStore {
  items: FavoriteItem[];
  addToFavorites: (item: FavoriteItem) => void;
  removeFromFavorites: (id: number) => void;
  isFavorite: (id: number) => boolean;
  getTotalFavorites: () => number;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addToFavorites: (item) => {
        const { items } = get();
        const existingItem = items.find(i => i.id === item.id);
        
        if (!existingItem) {
          set({
            items: [...items, item]
          });
        }
      },
      
      removeFromFavorites: (id) => {
        const { items } = get();
        set({
          items: items.filter(item => item.id !== id)
        });
      },
      
      isFavorite: (id) => {
        const { items } = get();
        return items.some(item => item.id === id);
      },
      
      getTotalFavorites: () => {
        const { items } = get();
        return items.length;
      },
      
      clearFavorites: () => {
        set({ items: [] });
      }
    }),
    {
      name: 'favorites-storage',
    }
  )
);
