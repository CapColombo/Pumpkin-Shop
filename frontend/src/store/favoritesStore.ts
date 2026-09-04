import { favoritesApi } from "@/api";
import { create } from "zustand";

interface FavoritesState {
  favorites: number[];
  loading: boolean;
  loadFavorites: () => Promise<void>;
  toggleFavorite: (productId: number) => Promise<void>;
  isFavorite: (productId: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  loading: false,

  loadFavorites: async () => {
    set({ loading: true });
    try {
      const data = await favoritesApi.list();
      const ids = data.map((item) => item.productId);
      set({ favorites: ids, loading: false });
    } catch {
      set({ favorites: [], loading: false });
    }
  },

  toggleFavorite: async (productId: number) => {
    try {
      const response = await favoritesApi.toggle(productId);
      set((state) => ({
        favorites: response.isFavorite
          ? [...state.favorites, productId]
          : state.favorites.filter((id) => id !== productId),
      }));
    } catch (error) {
      console.error("Ошибка при обновлении избранного:", error);
    }
  },

  isFavorite: (productId: number) => {
    return get().favorites.includes(productId);
  },
}));
